import { test, expect } from '@playwright/test';

// The sister recipe site is live as "All Servings" at https://allservings.com. Guard against the old
// preview address and "in development" wording coming back on any page that links to it.
const PAGES = ['/', '/about', '/contact', '/es', '/pt', '/fr', '/de', '/air-fryer-to-oven'];

test.describe('All Servings link', () => {
  test('the footer card links to https://allservings.com with the normal Open call to action', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('footer .maker-card', { hasText: 'All Servings' });
    await expect(card).toHaveAttribute('href', 'https://allservings.com');
    await expect(card.locator('.maker-cta')).toContainText('Open');
  });

  for (const path of PAGES) {
    test(`${path} has no workers.dev link and no "in development" wording`, async ({ page }) => {
      await page.goto(path);
      const html = await page.content();
      expect(html).not.toContain('recipe-platform');
      expect(html).not.toContain('workers.dev');
      expect(html.toLowerCase()).not.toContain('in development');
      await expect(page.locator('.maker-badge')).toHaveCount(0);
    });
  }
});
