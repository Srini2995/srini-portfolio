import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/resume',
  '/store',
  '/store/brass-filter',
  '/store/cart',
  '/store/race',
  '/payments',
  '/health',
  '/no-such-page',
];

for (const path of pages) {
  test(`${path} is accessible, fits the screen and logs no errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && !message.text().includes('404')) {
        problems.push(message.text());
      }
    });

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);

    // Walk down the page so every lazy section draws and loads.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(60);
    }
    await page.waitForLoadState('networkidle');

    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    const summary = violations.map((violation) => ({
      rule: violation.id,
      where: violation.nodes.slice(0, 4).map((node) => node.target.join(' ')),
    }));
    expect(summary).toEqual([]);

    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sideways).toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });
}

test('every public page has complete and unique search tags', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1] ?? '');
  expect(urls.length).toBeGreaterThan(10);

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const url of urls) {
    const { pathname } = new URL(url);
    await page.goto(pathname);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');

    expect(title.length, `title of ${pathname}`).toBeGreaterThan(10);
    expect(title.length, `title of ${pathname}`).toBeLessThanOrEqual(65);
    expect(description?.length ?? 0, `description of ${pathname}`).toBeGreaterThanOrEqual(70);
    expect(description?.length ?? 999, `description of ${pathname}`).toBeLessThanOrEqual(165);
    expect(new URL(canonical ?? '').pathname).toBe(pathname);
    await expect(page.locator('h1')).toHaveCount(1);
    const area = ['/store', '/payments', '/health'].find((path) => pathname.startsWith(path)) ?? '';
    const image = await page.locator('meta[property="og:image"]').first().getAttribute('content');
    const { pathname: imagePath } = new URL(image ?? '');
    expect(imagePath, `share picture of ${pathname}`).toBe(`${area}/opengraph-image`);
    expect((await request.get(imagePath)).headers()['content-type']).toBe('image/png');
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);

    titles.add(title);
    descriptions.add(description ?? '');
  }
  expect(titles.size).toBe(urls.length);
  expect(descriptions.size).toBe(urls.length);
});

test('private pages stay out of search results', async ({ page }) => {
  for (const path of ['/store/cart', '/store/checkout', '/store/order']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  }
});

test('security headers are sent', async ({ request }) => {
  const headers = (await request.get('/')).headers();
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['strict-transport-security']).toContain('max-age=');
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['permissions-policy']).toContain('camera=()');
  expect(headers['x-powered-by']).toBeUndefined();
});

test('every internal link goes somewhere', async ({ page, request }) => {
  const found = new Set<string>();
  for (const path of pages.slice(0, -1)) {
    await page.goto(path);
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
    for (const link of links) found.add(link.split('#')[0] || '/');
  }
  for (const link of found) expect((await request.get(link)).status(), link).toBe(200);
});
