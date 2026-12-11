// Lighthouse 13 audit of a running production build, mobile and desktop.
//
//   npm run build && npm run start          (or any origin serving the production build)
//   node scripts/lighthouse.mjs [origin] [--runs=3]
//
// Run it against a build made with NEXT_PUBLIC_SITE_URL set to the origin being tested, so canonical
// URLs point at the same host as they will in production. Each page is audited `runs` times per form
// factor and the median performance run is kept. Full JSON reports go to reports/lighthouse/ (git-ignored);
// the summary table is written to reports/lighthouse/summary.md and printed.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';

const args = process.argv.slice(2);
const origin = (args.find((a) => !a.startsWith('--')) ?? 'http://localhost:3100').replace(/\/$/, '');
const runs = Number(args.find((a) => a.startsWith('--runs='))?.split('=')[1] ?? 1);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'reports', 'lighthouse');

const PAGES = [
  ['home', '/'],
  ['products', '/products/'],
  ['category', '/products/sterilization-fumigation/'],
  ['product-semi-continuous', '/products/sterilization-fumigation/semi-continuous-steam-sterilizer/'],
  ['product-batch', '/products/sterilization-fumigation/batch-steam-sterilizer/'],
  ['product-tray-dryer', '/products/drying/tray-dryer/'],
  ['about-us', '/about-us/'],
  ['gallery', '/gallery/'],
  ['contact', '/contact/'],
];
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const score = (lhr, id) => Math.round((lhr.categories[id]?.score ?? 0) * 100);

await mkdir(outDir, { recursive: true });
const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-first-run', '--disable-extensions'] });
const rows = [];
try {
  for (const formFactor of ['mobile', 'desktop']) {
    for (const [name, pagePath] of PAGES) {
      const results = [];
      for (let i = 0; i < runs; i++) {
        const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: CATEGORIES };
        const result = await lighthouse(`${origin}${pagePath}`, flags, formFactor === 'desktop' ? desktopConfig : undefined);
        results.push(result.lhr);
      }
      const perf = median(results.map((l) => score(l, 'performance')));
      const lhr = results.find((l) => score(l, 'performance') === perf);
      await writeFile(path.join(outDir, `${name}-${formFactor}.json`), JSON.stringify(lhr));
      const a = lhr.audits;
      const failing = Object.values(a)
        .filter((x) => x.scoreDisplayMode === 'binary' && x.score === 0)
        .map((x) => x.id);
      rows.push({
        page: pagePath,
        formFactor,
        performance: perf,
        accessibility: score(lhr, 'accessibility'),
        bestPractices: score(lhr, 'best-practices'),
        seo: score(lhr, 'seo'),
        lcp: a['largest-contentful-paint']?.displayValue ?? '',
        cls: a['cumulative-layout-shift']?.displayValue ?? '',
        tbt: a['total-blocking-time']?.displayValue ?? '',
        failing,
      });
      const r = rows.at(-1);
      console.log(`${formFactor.padEnd(7)} ${pagePath.padEnd(72)} P ${r.performance}  A ${r.accessibility}  BP ${r.bestPractices}  SEO ${r.seo}  LCP ${r.lcp}  CLS ${r.cls}  TBT ${r.tbt}${failing.length ? `  failing: ${failing.join(', ')}` : ''}`);
    }
  }
} finally {
  await chrome.kill();
}

const md = [
  `Lighthouse ${(await import('lighthouse/package.json', { with: { type: 'json' } })).default.version} · ${origin} · ${new Date().toISOString()} · median of ${runs} run(s) per page`,
  '',
  '| Page | Form factor | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Failing binary audits |',
  '|---|---|---|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| \`${r.page}\` | ${r.formFactor} | ${r.performance} | ${r.accessibility} | ${r.bestPractices} | ${r.seo} | ${r.lcp} | ${r.cls} | ${r.tbt} | ${r.failing.join(', ') || '–'} |`),
  '',
].join('\n');
await writeFile(path.join(outDir, 'summary.md'), md);
console.log(`\nSummary written to ${path.relative(root, path.join(outDir, 'summary.md'))}`);
