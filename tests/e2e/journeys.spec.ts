import { expect, test } from '@playwright/test';

test.describe('desktop', () => {
  test.skip(({ isMobile }) => isMobile, 'Desktop navigation only');

  test('mega-menu → category → product → prefilled enquiry → errors → sent', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Products' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const panel = page.locator('#nav-products-panel');
    await expect(panel).toBeVisible();

    await panel.getByRole('link', { name: 'Drying Equipment' }).click();
    await expect(page).toHaveURL(/\/products\/drying\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Drying Equipment');
    await expect(panel).toBeHidden();

    await page.getByRole('main').getByRole('link', { name: 'Vacuum Dryer', exact: true }).click();
    await expect(page).toHaveURL(/\/products\/drying\/vacuum-dryer\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vacuum Dryer');

    const form = page.locator('#enquiry form');
    await expect(form.getByLabel('Product')).toHaveValue('Vacuum Dryer');

    // Empty submit: an error summary takes focus and links to each field.
    await form.getByRole('button', { name: 'Send enquiry' }).click();
    const summary = page.getByRole('group', { name: 'There is a problem' });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('link', { name: 'Enter your name' })).toHaveAttribute('href', '#enquiry-name');
    await expect(page.locator('#enquiry-email')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#enquiry-email')).toHaveAttribute('aria-describedby', 'enquiry-email-error');

    // The product choice survives the failed attempt.
    await expect(form.getByLabel('Product')).toHaveValue('Vacuum Dryer');

    await form.getByLabel('Name').fill('Test Person');
    await form.getByLabel('Email').fill('not-an-email');
    await form.getByLabel('Message').fill('Please send details.');
    await form.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByRole('link', { name: /correct format/ })).toBeVisible();

    await form.getByLabel('Email').fill('test@example.com');
    await form.getByRole('button', { name: 'Send enquiry' }).click();
    const done = page.getByRole('status').filter({ hasText: 'Your enquiry has been sent' });
    await expect(done).toBeVisible();
    await expect(done).toBeFocused();
  });

  test('menus close with Escape and return focus to their button', async ({ page }) => {
    await page.goto('/about-us/');
    const company = page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Company' });
    await company.focus();
    await page.keyboard.press('Enter');
    await expect(company).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#nav-company-panel').getByRole('link', { name: 'Our Clients' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(company).toHaveAttribute('aria-expanded', 'false');
    await expect(company).toBeFocused();
  });

  test('header search goes to the filtered product list', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Search products' }).click();
    const input = page.locator('#header-search');
    await expect(input).toBeFocused();
    await input.fill('dryer');
    await input.press('Enter');
    await expect(page).toHaveURL(/\/products\/\?q=dryer$/);
    await expect(page.getByRole('status')).toContainText('of 21 products match “dryer”');
  });
});

test.describe('mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'Mobile only');

  test('menu dialog opens, navigates and closes', async ({ page }) => {
    await page.goto('/');
    const open = page.getByRole('button', { name: 'Menu' });
    await open.click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    await dialog.getByText('Products', { exact: true }).click();
    await dialog.getByText('Sterilization & Fumigation', { exact: true }).click();
    await dialog.getByRole('link', { name: 'ETO Sterilizer' }).click();
    await expect(page).toHaveURL(/\/products\/sterilization-fumigation\/eto-sterilizer\/$/);
    await expect(dialog).toBeHidden();

    await open.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('product pages keep Call and Enquire within reach', async ({ page }) => {
    await page.goto('/products/mixing-blending-cooking/cone-mixture/');
    const bar = page.locator('[data-sticky-actions]');
    await expect(bar).toBeVisible();
    await expect(bar.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+917922200977');
    await page.mouse.wheel(0, 3000);
    await expect(bar).toBeInViewport();
    await bar.getByRole('link', { name: 'Enquire' }).click();
    await expect(page.locator('#enquiry')).toBeInViewport();
  });
});

test('product finder filters and keeps the query in the address', async ({ page }) => {
  await page.goto('/products/');
  const status = page.locator('#finder-count');
  await expect(status).toHaveText('21 products in 6 categories');
  const search = page.locator('#finder-q');
  await search.fill('sterilizer');
  await expect(status).toContainText('of 21 products match “sterilizer”');
  await expect(page).toHaveURL(/\?q=sterilizer$/);
  await expect(page.getByRole('main').getByRole('link', { name: 'ETO Sterilizer' })).toBeVisible();
  await expect(page.getByRole('main').getByRole('link', { name: 'Walk-in Cold Room' })).toHaveCount(0);

  await search.fill('zzzz');
  await expect(page.getByRole('heading', { name: 'No products match “zzzz”' })).toBeVisible();
  await page.getByRole('button', { name: 'Show all products' }).click();
  await expect(status).toHaveText('21 products in 6 categories');
});

test('finder reads ?q= from a shared link', async ({ page }) => {
  await page.goto('/products/?q=pump');
  await expect(page.locator('#finder-count')).toContainText('match “pump”');
  await expect(page.getByRole('main').getByRole('link', { name: 'S. S. Centrifugal Pump' })).toBeVisible();
});

test('gallery lightbox works from the keyboard', async ({ page }) => {
  await page.goto('/gallery/');
  const first = page.locator('main ul[data-stagger] button').first();
  await first.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Gallery photos' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('1 / 19', { exact: false })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText('2 / 19', { exact: false })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test('company video loads only when played', async ({ page }) => {
  await page.goto('/gallery/');
  await expect(page.locator('video')).toHaveCount(0);
  await page.getByRole('button', { name: /Play JB Brothers company video/ }).click();
  const video = page.locator('video');
  await expect(video).toHaveCount(1);
  await expect(video).toHaveAttribute('controls', '');
  await expect(video).toHaveAttribute('src', /jb_brothers\.mp4$/);
});

test('client list filter', async ({ page }) => {
  await page.goto('/our-clients/');
  const table = page.getByRole('table', { name: /Client list/ });
  await expect(table.getByRole('row')).toHaveCount(106);
  await page.getByLabel('Filter by name or city').fill('ahmedabad mills');
  await expect(page.locator('#clients-count')).toContainText('of 105 clients shown');
  const rows = await table.getByRole('row').count();
  expect(rows).toBeGreaterThan(1);
  expect(rows).toBeLessThan(106);
});

test('unknown pages return 404 with ways forward', async ({ page }) => {
  const res = await page.goto('/no-such-page/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await expect(page.getByRole('main').getByRole('search')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Product categories' }).getByRole('link')).toHaveCount(7);
});

test('legacy URLs redirect permanently, in one hop', async ({ request }) => {
  const cases: [string, string][] = [
    ['/batch-steam-sterilizer-2/', '/products/sterilization-fumigation/batch-steam-sterilizer/'],
    ['/semi-continues-steam-sterllizer/', '/products/sterilization-fumigation/semi-continuous-steam-sterilizer/'],
    ['/our-service/', '/products/'],
    ['/wp-content/uploads/2018/01/logo.png', '/media/2018/01/logo.png'],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    const location = new URL(res.headers()['location']!, 'http://localhost');
    expect(location.pathname, from).toBe(to);
    const next = await request.get(location.pathname, { maxRedirects: 0 });
    expect(next.status(), `${to} is a final page`).toBe(200);
  }
  // WordPress search becomes the product finder (Next.js passes the original query along too).
  const search = await request.get('/?s=steam', { maxRedirects: 0 });
  expect(search.status()).toBe(308);
  const target = new URL(search.headers()['location']!, 'http://localhost');
  expect(target.pathname).toBe('/products/');
  expect(target.searchParams.get('q')).toBe('steam');
});
