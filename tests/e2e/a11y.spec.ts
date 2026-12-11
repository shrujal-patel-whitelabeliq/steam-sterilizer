// Automated WCAG 2.2 A/AA checks with axe-core on every page, plus menus and dialogs in their open state.
// Automated checks find only part of the issues; the manual review list is in docs/test-report.md.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { SITE_PATHS } from '../../lib/routes';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function audit(page: Page, include?: string) {
  let builder = new AxeBuilder({ page }).withTags(TAGS);
  if (include) builder = builder.include(include);
  const { violations } = await builder.analyze();
  return violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')) }));
}

for (const path of [...SITE_PATHS, '/no-such-page/']) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' });
    expect(await audit(page)).toEqual([]);
  });
}

test('axe: mega-menu open', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop menu');
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Products' }).click();
  await expect(page.locator('#nav-products-panel')).toBeVisible();
  expect(await audit(page, 'header')).toEqual([]);
});

test('axe: mobile menu dialog open', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile menu');
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  expect(await audit(page, '#mobile-nav')).toEqual([]);
});

test('axe: lightbox open', async ({ page }) => {
  await page.goto('/products/sterilization-fumigation/batch-steam-sterilizer/');
  await page.getByRole('button', { name: /View larger/ }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  expect(await audit(page, 'dialog[open]')).toEqual([]);
});

test('axe: enquiry form with errors', async ({ page }) => {
  await page.goto('/contact/');
  await page.locator('#enquiry form').getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByRole('group', { name: 'There is a problem' })).toBeVisible();
  expect(await audit(page, '#enquiry')).toEqual([]);
});
