import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Code review AFK-2 (2026-12-08): the 404 and 500 pages declared the homepage as canonical and were indexable.

test('the 404 page is noindex and declares no canonical or og:url', async ({ page }) => {
  const res = await page.goto('/no-such-page-afk2');
  expect(res?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
});

test('404.astro and 500.astro both pass noindex to the layout', () => {
  for (const file of ['src/pages/404.astro', 'src/pages/500.astro']) {
    expect(readFileSync(file, 'utf8'), file).toMatch(/<Layout[^>]*\bnoindex\b/);
  }
});

test('an indexable page keeps index, follow and its own canonical', async ({ page }) => {
  await page.goto('/oven-to-air-fryer');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://airfryertoolkit.com/oven-to-air-fryer');
});
