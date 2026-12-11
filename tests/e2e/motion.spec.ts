// Motion is an enhancement: it starts after load, never hides content for good, never takes over
// scrolling, cleans up on route changes and switches off under reduced motion.
import { expect, test, type Page } from '@playwright/test';

declare global {
  interface Window {
    __jbMotion?: { ready: boolean; pathname: string; triggers: () => number };
  }
}

async function motionReady(page: Page, pathname: string) {
  await page.waitForFunction((p) => window.__jbMotion?.ready === true && window.__jbMotion.pathname === p, pathname, { timeout: 20_000 });
  // Let the engine's double requestAnimationFrame and the first ScrollTrigger refresh settle.
  await page.waitForTimeout(250);
}

const triggers = (page: Page) => page.evaluate(() => window.__jbMotion!.triggers());

test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('the engine starts after load and drives scroll animations', async ({ page }) => {
    await page.goto('/');
    await motionReady(page, '/');
    expect(await triggers(page)).toBeGreaterThan(5);
  });

  test('client-side navigation cleans up ScrollTriggers', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Uses the desktop header link');
    await page.goto('/');
    await motionReady(page, '/');
    const home = await triggers(page);

    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Gallery' }).click();
    await expect(page).toHaveURL(/\/gallery\/$/);
    await motionReady(page, '/gallery/');

    await page.getByRole('link', { name: 'JB Brothers, home' }).click();
    await expect(page).toHaveURL(/\/$/);
    await motionReady(page, '/');
    expect(await triggers(page)).toBe(home);
  });

  test('scrolling stays native (no scroll-jacking)', async ({ page }) => {
    await page.goto('/');
    await motionReady(page, '/');
    await page.mouse.wheel(0, 1200);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  });

  test('everything revealed on scroll ends fully visible', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('/');
    await motionReady(page, '/');
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 300) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await page.waitForTimeout(1500);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger] > *, [data-split]')]
        .filter((el) => Number(getComputedStyle(el).opacity) < 1)
        .map((el) => el.outerHTML.slice(0, 120)),
    );
    expect(hidden).toEqual([]);
  });

  test('the client logo loop can be paused', async ({ page }) => {
    await page.goto('/');
    await motionReady(page, '/');
    const marquee = page.locator('[data-marquee]:not([data-kinetic])');
    await marquee.scrollIntoViewIfNeeded();
    await expect(marquee).toHaveAttribute('data-running', '');
    await page.getByRole('button', { name: 'Pause logos' }).click();
    await expect(marquee).toHaveAttribute('data-paused', '');
    await expect(page.getByRole('button', { name: 'Play logos' })).toBeVisible();
    // Clones are hidden from assistive technology and the tab order.
    const clones = marquee.locator('[aria-hidden="true"][inert]');
    expect(await clones.count()).toBeGreaterThan(0);
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no scroll animations are set up and nothing is hidden', async ({ page }) => {
    await page.goto('/');
    await motionReady(page, '/');
    expect(await triggers(page)).toBe(0);
    const state = await page.evaluate(() => ({
      hidden: [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger] > *, [data-hero-rise]')].filter((el) => Number(getComputedStyle(el).opacity) < 1).length,
      marqueeRunning: document.querySelector('[data-marquee]')?.hasAttribute('data-running'),
      smoothScroll: getComputedStyle(document.documentElement).scrollBehavior,
    }));
    expect(state).toEqual({ hidden: 0, marqueeRunning: false, smoothScroll: 'auto' });
  });
});
