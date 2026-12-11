// Render contact sheets of media-library images for visual classification.
// Usage: node contact-sheet.mjs <media_inventory.json> <outDir>
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const inv = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const rows = inv.media.filter((r) => r.folder >= '2018' && r.folder < '2020').sort((a, b) => a.id - b.id);
const isBanner = (r) => r.width === 1920 && r.height === 600;
const groups = {
  banners: rows.filter(isBanner),
  other: rows.filter((r) => !isBanner(r)),
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let browser;
try { browser = await chromium.launch({ channel: 'chrome' }); } catch { browser = await chromium.launch(); }
for (const [name, list] of Object.entries(groups)) {
  const w = name === 'banners' ? 380 : 230;
  const h = name === 'banners' ? 119 : 230;
  const html = `<!doctype html><meta charset=utf-8><style>
  body{margin:8px;font:12px/1.2 system-ui;background:#fff}
  .g{display:flex;flex-wrap:wrap;gap:8px}
  figure{margin:0;width:${w}px}
  img{width:${w}px;height:${h}px;object-fit:contain;background:#e9e9e9;display:block}
  figcaption{padding:2px 0 0;word-break:break-all;color:#111}
  </style><div class=g>${list.map((r) => {
    // prefer a medium-size derivative if present to keep sheet light
    const src = r.url;
    return `<figure><img src="${esc(src)}"><figcaption>#${r.id} ${esc(r.url.split('/').slice(-2).join('/'))} ${r.width}x${r.height}</figcaption></figure>`;
  }).join('')}</div>`;
  const file = path.join(out, `sheet-${name}.html`);
  fs.writeFileSync(file, html);
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  await page.goto('file:///' + file.replace(/\\/g, '/'), { waitUntil: 'networkidle', timeout: 180000 });
  await page.waitForTimeout(1000);
  // split into chunks of ~1400px tall for legibility
  const total = await page.evaluate(() => document.body.scrollHeight);
  let i = 0;
  for (let y = 0; y < total; y += 1400, i++) {
    await page.screenshot({ path: path.join(out, `sheet-${name}-${i}.png`), clip: { x: 0, y, width: 1600, height: Math.min(1400, total - y) }, fullPage: true });
  }
  console.log(name, list.length, 'items ->', i, 'image(s)');
  await page.close();
}
await browser.close();
