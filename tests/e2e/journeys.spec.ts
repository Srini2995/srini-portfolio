import { expect, test } from '@playwright/test';

test('a shopper buys something without an account', async ({ page }) => {
  await page.goto('/store');
  await page.getByRole('link', { name: /Peaberry/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Peaberry, dark roast');

  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('link', { name: 'Cart (1)' })).toBeVisible();

  await page.getByRole('link', { name: 'Go to cart' }).click();
  await expect(page.getByTestId('cart-total')).toHaveText('₹480');
  await page.getByRole('button', { name: 'One more' }).click();
  await expect(page.getByTestId('cart-total')).toHaveText('₹900');

  await page.getByRole('link', { name: 'Check out' }).click();
  await page.getByRole('button', { name: /Place order/ }).click();
  await expect(page.getByLabel('Full name')).toBeFocused();
  await expect(page.getByText('Enter a 10-digit mobile number')).toBeVisible();

  await page.getByLabel('Full name').fill('Asha Rao');
  await page.getByLabel(/Mobile number/).fill('98450 12345');
  await page.getByLabel('PIN code').fill('560003');
  await expect(page.getByText(/Bengaluru, Karnataka/)).toBeVisible();
  await page.getByLabel(/House number/).fill('14, 3rd Cross');
  await page.getByRole('button', { name: 'Place order, ₹900' }).click();

  await expect(page.getByRole('heading', { name: 'Order placed' })).toBeVisible();
  await expect(page.getByRole('definition').filter({ hasText: '₹900' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart (0)' })).toBeVisible();
});

test('product filters can be shared as links', async ({ page }) => {
  await page.goto('/store?type=coffee&sort=price');
  const names = page.getByRole('main').getByRole('listitem').getByRole('link');
  await expect(names).toHaveCount(2);
  await expect(names.first()).toContainText('Eighty twenty blend');
});

test('the checkout race times both rounds', async ({ page }) => {
  await page.goto('/store/race');
  await page.getByRole('button', { name: 'Start the long checkout' }).click();
  for (const button of ['Create account', 'Save address', 'Continue', 'Place order']) {
    for (const input of await page.locator('form input').all()) await input.press('a');
    await page.getByRole('button', { name: button }).click();
  }
  await expect(page.getByText('the price went up twice')).toBeVisible();
  await page.getByRole('button', { name: 'Start the short checkout' }).click();
  for (const input of await page.locator('form input').all()) await input.press('a');
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('row', { name: 'Fields 15 4' })).toBeVisible();
  await expect(page.getByRole('row', { name: 'What you paid ₹545 ₹510' })).toBeVisible();
});

test('a clinic visit can be booked with the keyboard only', async ({ page }) => {
  await page.goto('/health');
  const day = page.getByRole('grid').locator('button[tabindex="0"]');
  const start = await day.getAttribute('data-day');
  const focused = () => page.evaluate(() => document.activeElement?.getAttribute('data-day'));
  // Retried, because keys pressed before the page is ready do nothing.
  await expect(async () => {
    await day.focus();
    await page.keyboard.press('PageDown');
    await page.keyboard.press('ArrowDown');
    expect((await focused()) ?? '').toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(await focused()).not.toBe(start);
  }).toPass();

  await page.getByRole('button', { name: 'Book the visit' }).press('Enter');
  await expect(page.getByText('Pick a time to finish booking.')).toBeVisible();
  await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Book the visit' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'You’re booked' })).toBeFocused();
});

test('a failed payment can be retried', async ({ page }) => {
  await page.goto('/payments');
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('button', { name: 'Failed', exact: true }).click();
  const retries = page.getByRole('button', { name: /^Retry payment/ });
  const before = await retries.count();
  await retries.first().click();
  await expect(retries).toHaveCount(before - 1);
  await expect(page.getByText(/went through\.$/)).toBeVisible();
});

test('demos on the home page load only when needed', async ({ page }) => {
  const scripts: string[] = [];
  page.on('response', (response) => {
    if (response.url().endsWith('.js')) scripts.push(response.url());
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const atStart = scripts.length;

  const field = page.locator('#lineage').getByRole('button', { name: 'RPT-TAX' }).first();
  await page.locator('#lineage').scrollIntoViewIfNeeded();
  await expect.poll(() => scripts.length).toBeGreaterThan(atStart);
  await expect(async () => {
    await field.click();
    await expect(page.getByText('RPT-TAX comes from')).toBeVisible({ timeout: 1000 });
  }).toPass();
});

test('a shipment travels its whole route', async ({ page }) => {
  await page.goto('/#logistics');
  const area = page.locator('#logistics');
  await expect(async () => {
    await area.getByRole('button', { name: 'Cold chain' }).click();
    await expect(area.getByText('6 services, 10 days.')).toBeVisible({ timeout: 1000 });
  }).toPass();
  await area.getByRole('button', { name: 'Send the shipment' }).click();
  await expect(area.getByText('Delivered after 10 days.')).toBeVisible({ timeout: 10_000 });
});

test('the X-ray view shows live measurements', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'X-ray this page' }).click();
  const panel = page.getByRole('region', { name: 'X-ray results' });
  await expect(panel).toContainText(/Main content shown after\s*\d+\.\d\d s/);
  await expect(panel).toContainText(/JavaScript so far\s*\d+ KB/);
});
