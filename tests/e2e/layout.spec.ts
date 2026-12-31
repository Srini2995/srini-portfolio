import { expect, test } from '@playwright/test';

declare global {
  interface Window {
    movement: number;
  }
}

test('the home page stays still while its demos load', async ({ page }) => {
  await page.addInitScript(() => {
    window.movement = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as (PerformanceEntry & {
        value: number;
        hadRecentInput: boolean;
      })[]) {
        if (!entry.hadRecentInput) window.movement += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height * 1.5; y += 400) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(100);
  }
  await expect(page.getByRole('table', { name: 'Program lines' })).toBeAttached();
  expect(await page.evaluate(() => window.movement)).toBeLessThan(0.05);
});
