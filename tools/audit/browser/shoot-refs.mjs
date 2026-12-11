// Capture design references (techniques only): first viewports + loaded libraries.
// Usage: node shoot-refs.mjs <outDir>
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const refs = {
  qran: 'https://preview.themeforest.net/item/qran-digital-agency-personal-portfolio-html-template/full_screen_preview/65534628',
  orisa: 'https://orisa-html-demo.pages.dev/index-dark',
  azurio: 'https://azurio-agency-template.vercel.app/index-branding-studio',
  flst: 'https://mixdesign.dev/themeforest/flst/index-studio-multipage.html',
};
let browser;
try { browser = await chromium.launch({ channel: 'chrome' }); } catch { browser = await chromium.launch(); }
const report = {};
for (const [name, url] of Object.entries(refs)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    let target = page;
    // ThemeForest preview wraps the demo in an iframe; follow it.
    const frameSrc = await page.evaluate(() => document.querySelector('iframe.full-screen-preview__frame, iframe')?.src || null);
    if (name === 'qran' && frameSrc) {
      await page.goto(frameSrc, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
      report[name + '_frame'] = frameSrc;
    }
    await page.waitForTimeout(4000);
    const info = await target.evaluate(() => {
      const scripts = [...document.scripts].map((s) => s.src).filter(Boolean).map((s) => s.split('/').slice(-2).join('/'));
      const globals = ['gsap', 'ScrollTrigger', 'Lenis', 'lenis', 'Swiper', 'SplitText', 'SplitType', 'LocomotiveScroll', 'barba', 'THREE', 'anime', 'Splitting', 'ScrollSmoother'].filter((g) => g in window);
      const fonts = [...new Set([...document.querySelectorAll('h1,h2,h3,p,a,body')].slice(0, 60).map((e) => getComputedStyle(e).fontFamily.split(',')[0].trim() + ' ' + getComputedStyle(e).fontWeight))];
      const h1 = document.querySelector('h1');
      return {
        title: document.title, scripts: scripts.slice(0, 40), globals, fonts: fonts.slice(0, 12),
        h1: h1 ? { text: h1.innerText.slice(0, 80), size: getComputedStyle(h1).fontSize, weight: getComputedStyle(h1).fontWeight, ls: getComputedStyle(h1).letterSpacing } : null,
        height: document.body.scrollHeight,
      };
    });
    report[name] = info;
    for (let i = 0; i < 4; i++) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), i * 900);
      await page.waitForTimeout(1800);
      await page.screenshot({ path: path.join(out, `${name}-${i}.png`) });
    }
  } catch (e) {
    report[name] = { error: String(e).slice(0, 200) };
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, 'refs.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
