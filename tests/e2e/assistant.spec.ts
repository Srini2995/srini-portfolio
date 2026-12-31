import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, path = '/') {
  await page.goto(path);
  await page.getByRole('button', { name: 'Ask about my work' }).click();
  await expect(page.getByLabel(/Ask a question/)).toBeVisible();
}

async function ask(page: Page, question: string) {
  await page.getByLabel(/Ask a question/).fill(question);
  await page.keyboard.press('Enter');
}

test('it works the rewards demo from another page', async ({ page }) => {
  await open(page, '/payments');
  await ask(page, 'Show the rewards app in French');
  await expect(page.getByRole('log')).toContainText('Here’s the rewards app for France');
  await expect(page).toHaveURL('/');
  await expect(page.getByText('Bonjour Maya, vous avez')).toBeInViewport({ timeout: 15_000 });

  // The home page may be kept, hidden, after leaving it. It has to work a second time as well.
  await page.getByRole('link', { name: 'Payments' }).first().click();
  await expect(page).toHaveURL('/payments');
  await ask(page, 'switch rewards to the US');
  await expect(page).toHaveURL('/');
  await expect(page.getByText('Hi Maya, you have')).toBeInViewport({ timeout: 15_000 });
});

test('it traces a field and sends a shipment', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Where does RPT-TAX come from?' }).click();
  await expect(page.locator('#lineage').getByText('RPT-TAX comes from')).toBeVisible({
    timeout: 15_000,
  });
  // It has to stop at the top of the demo, just under the header.
  await expect
    .poll(async () => (await page.locator('[data-island="lineage"]').boundingBox())?.y)
    .toBeCloseTo(80, -1);
  await ask(page, 'send a cold chain shipment');
  await expect(page.locator('#logistics').getByText('Delivered after 10 days.')).toBeVisible({
    timeout: 20_000,
  });
});

test('it checks a job description, is accessible, and closes with Escape', async ({ page }) => {
  await open(page, '/resume');
  await page
    .getByLabel(/Ask a question/)
    .fill('We need 6+ years of React, Next.js, TypeScript, Angular and Kubernetes. '.repeat(5));
  await page.getByRole('button', { name: 'Ask', exact: true }).click();
  const log = page.getByRole('log');
  await expect(log).toContainText('It asks for 6 years. I have 9.');
  await expect(log.getByRole('heading', { name: 'Not on my resume' })).toBeVisible();

  const { violations } = await new AxeBuilder({ page }).include('#ask-panel').analyze();
  expect(violations.map((violation) => violation.id)).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Ask about my work' })).toBeFocused();
});

test('it sends nothing over the network', async ({ page }) => {
  await open(page, '/resume');
  await page.waitForLoadState('networkidle');
  const sent: string[] = [];
  page.on('request', (request) => sent.push(request.url()));
  await ask(page, 'what is your notice period');
  await expect(page.getByRole('log')).toContainText('better discussed directly');
  await page.waitForTimeout(500);
  expect(sent).toEqual([]);
});
