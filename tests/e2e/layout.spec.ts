// Responsive layout (320–1920 px), page structure, metadata and brand typography rules.
import { expect, test } from '@playwright/test';
import { SITE_PATHS } from '../../lib/routes';

const WIDTHS = [320, 375, 768, 1024, 1280, 1440, 1920];
const SAMPLE = [
  '/',
  '/products/',
  '/products/drying/',
  '/products/sterilization-fumigation/semi-continuous-steam-sterilizer/',
  '/products/sterilization-fumigation/continuous-steam-sterilizer-with-dryer/',
  '/products/drying/tray-dryer/',
  '/about-us/',
  '/our-clients/',
  '/export/',
  '/industries/',
  '/gallery/',
  '/contact/',
  '/feedback/',
];

test.describe('responsive', () => {
  test.skip(({ isMobile }) => isMobile, 'Viewport widths are set explicitly in the desktop project');

  for (const width of WIDTHS) {
    test(`no horizontal scrolling at ${width} px`, async ({ page }) => {
      test.setTimeout(180_000);
      await page.setViewportSize({ width, height: 900 });
      const paths = width === 320 || width === 1920 ? SITE_PATHS : SAMPLE;
      const failures: string[] = [];
      for (const path of paths) {
        await page.goto(path, { waitUntil: 'load' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (overflow > 0) failures.push(`${path}: ${overflow}px too wide`);
      }
      expect(failures).toEqual([]);
    });
  }
});

test.describe('every page', () => {
  test.skip(({ isMobile }) => isMobile, 'Structure is the same at every width');

  for (const path of SITE_PATHS) {
    test(`structure and metadata: ${path}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(path, { waitUntil: 'load' });

      // Load every lazy image, then check none is broken.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState('networkidle');

      const report = await page.evaluate(() => {
        const imgs = [...document.querySelectorAll('img')];
        const weights = new Set([...document.querySelectorAll('body *')].map((el) => Number(getComputedStyle(el).fontWeight)));
        return {
          h1: document.querySelectorAll('h1').length,
          missingAlt: imgs.filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
          broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
          maxWeight: Math.max(...weights),
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
          ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '',
          lang: document.documentElement.lang,
          skipLink: !!document.querySelector('a[href="#main"]'),
        };
      });

      expect(report.h1, 'exactly one H1').toBe(1);
      expect(report.missingAlt, 'every image has an alt attribute').toEqual([]);
      expect(report.broken, 'no broken images').toEqual([]);
      expect(report.maxWeight, 'no font weight above 500').toBeLessThanOrEqual(500);
      expect(report.title).toMatch(/JB Brothers/);
      expect(report.description.length).toBeGreaterThan(30);
      expect(report.description.length).toBeLessThanOrEqual(160);
      expect(new URL(report.canonical).pathname).toBe(path);
      expect(report.ogImage).toMatch(/^https?:\/\//);
      expect(report.lang).toBe('en-IN');
      expect(report.skipLink).toBe(true);
      expect(errors).toEqual([]);
    });
  }
});

test('sitemap lists every page and robots points to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
  expect(locs.sort()).toEqual([...SITE_PATHS].sort());
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);
  expect(robots).toMatch(/Disallow: \/api\//);
});

test('security headers are sent', async ({ request }) => {
  const res = await request.get('/');
  const h = res.headers();
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['x-powered-by']).toBeUndefined();
});

test('pages work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/products/');
  // Every product is listed in the static HTML.
  await expect(page.getByRole('main').getByRole('article')).toHaveCount(21);
  await page.goto('/our-clients/');
  await expect(page.getByRole('table').getByRole('row')).toHaveCount(106);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FOOD PROCESSING MACHINERY');
  await context.close();
});
