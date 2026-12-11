// Screenshot live pages + probe gallery grid, fonts and console errors.
// Usage: node shoot-live.mjs <outDir>
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const BASE = 'https://www.steamsterilizer.in';
const pages = ['/', '/batch-steam-sterilizer-2/', '/semi-continues-steam-sterllizer/', '/about-us/', '/contact/', '/our-clients/', '/feedback/'];
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

let browser;
try { browser = await chromium.launch({ channel: 'chrome' }); }
catch { browser = await chromium.launch(); }

const report = {};
for (const vp of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, userAgent: UA, deviceScaleFactor: 1 });
  for (const p of pages) {
    if (vp.name === 'mobile' && !['/', '/batch-steam-sterilizer-2/'].includes(p)) continue;
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    page.on('requestfailed', (r) => errors.push('REQFAIL ' + r.url().slice(0, 160)));
    const t0 = Date.now();
    await page.goto(BASE + p, { waitUntil: 'networkidle', timeout: 90000 }).catch((e) => errors.push('GOTO ' + e.message.slice(0, 120)));
    const loadMs = Date.now() - t0;
    // scroll through to trigger lazy/appear animations
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(1500);
    const slug = (p === '/' ? 'home' : p.replace(/\//g, '')) + '-' + vp.name;
    await page.screenshot({ path: path.join(out, slug + '.png'), fullPage: true });
    const probe = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const grid = q('.vc_grid-container');
      const cs = (el) => el ? getComputedStyle(el) : null;
      const h = q('h1, h2'); const body = document.body; const nav = q('#mainnav > ul > li > a');
      return {
        gridItems: grid ? grid.querySelectorAll('.vc_grid-item').length : null,
        gridHTMLLen: grid ? grid.innerHTML.trim().length : null,
        headingFont: h ? [cs(h).fontFamily, cs(h).fontWeight, cs(h).fontSize] : null,
        bodyFont: [cs(body).fontFamily, cs(body).fontWeight, cs(body).fontSize, cs(body).color, cs(body).backgroundColor],
        navFont: nav ? [cs(nav).fontFamily, cs(nav).fontWeight, cs(nav).color] : null,
        headerBg: cs(q('#header') || q('header'))?.backgroundColor,
        docHeight: document.body.scrollHeight,
      };
    });
    report[slug] = { loadMs, errors: errors.slice(0, 15), probe };
    await page.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
