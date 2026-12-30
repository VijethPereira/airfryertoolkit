import { expect, test, type Page } from '@playwright/test';
import { getDictionary } from '../../src/i18n/dictionaries';

const dialog = (page: Page) => page.locator('dialog[data-tour]');
const next = (page: Page) => page.locator('[data-tour-next]');
const box = (page: Page, selector: string) =>
  page.locator(selector).evaluate((e) => {
    const { left, top, right, bottom } = e.getBoundingClientRect();
    return { left, top, right, bottom };
  });

test.describe('guided tour', () => {
  for (const [path, code, steps] of [
    ['/', 'en', 5],
    ['/es/frozen', 'es', 5],
    ['/pt/air-fryer/salmon', 'pt', 5],
    ['/fr/air-fryer-to-oven', 'fr', 4],
    ['/de/convection-to-air-fryer', 'de', 5],
  ] as const) {
    test(`${path}: opens only from its button, walks ${steps} steps and gives the focus back`, async ({ page }) => {
      const { tour } = getDictionary(code).widgetTools;
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(path);
      await expect(dialog(page)).toBeHidden();
      const opener = page.getByRole('button', { name: tour.open, exact: true });
      await opener.click();

      for (let n = 1; n <= steps; n++) {
        await expect(page.locator('[data-tour-count]')).toHaveText(tour.stepTemplate.replace('{n}', String(n)).replace('{total}', String(steps)));
        await expect(page.locator('[data-tour-step]:visible')).toHaveCount(1);
        await expect(dialog(page)).toHaveAccessibleName((await page.locator('.tour-title:visible').textContent())!);
        await expect(dialog(page)).not.toContainText('{');
        await expect(next(page)).toBeFocused();
        await expect(next(page)).toHaveText(n === steps ? tour.finish : tour.next);
        // The card stays on screen and off the part it explains, and every button is 44px to tap.
        const card = await box(page, '[data-tour-card]');
        const spot = await box(page, '[data-tour-spot]');
        expect(card.left).toBeGreaterThanOrEqual(0);
        expect(card.right).toBeLessThanOrEqual(375);
        expect(card.bottom).toBeLessThanOrEqual(667);
        expect(card.top >= spot.bottom || card.bottom <= spot.top, `step ${n} covers its own part`).toBe(true);
        for (const h of await page.locator('[data-tour-card] :is(button, a):visible').evaluateAll((e) => e.map((x) => x.getBoundingClientRect().height)))
          expect(h).toBeGreaterThanOrEqual(44);
        if (n < steps) await next(page).click();
      }
      await expect(page.locator('.tour-link')).toHaveAttribute('href', code === 'en' ? '/presets' : `/${code}/presets`);
      await next(page).click();
      await expect(dialog(page)).toBeHidden();
      await expect(opener).toBeFocused();
    });
  }

  test('Back, Close and Escape work, it starts over each time, and it leaves the figures alone', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    await page.locator('#afk-temp').fill('350');
    const before = await page.locator('.result-panel').innerText();
    const opener = page.locator('[data-tour-open]');
    const count = page.locator('[data-tour-count]');
    await opener.click();
    await expect(page.locator('[data-tour-back]')).toBeHidden();
    await next(page).click();
    await page.locator('[data-tour-back]').click();
    await expect(count).toContainText('1');
    await expect(next(page)).toBeFocused();
    await next(page).click();
    await page.keyboard.press('Escape');
    await expect(dialog(page)).toBeHidden();
    await expect(opener).toBeFocused();
    await opener.click();
    await expect(count).toHaveText('Step 1 of 5');
    await page.locator('[data-tour-close]').click();
    await expect(dialog(page)).toBeHidden();
    expect(await page.locator('.result-panel').innerText()).toBe(before);
  });

  test('the timer step points at the running timer, and is left out when there is nothing to time', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    await page.locator('#afk-timer-start').click();
    await page.locator('[data-tour-open]').click();
    for (let i = 0; i < 3; i++) await next(page).click();
    await expect(page.locator('.tour-title:visible')).toHaveText(getDictionary('en').widgetTools.tour.timer.title);
    const timer = await box(page, '#afk-timer');
    expect((await box(page, '[data-tour-spot]')).top).toBeCloseTo(timer.top - 6, 0);
    await page.keyboard.press('Escape');
    await page.locator('#afk-timer-stop').click();

    await page.locator('#afk-time').fill('');
    await page.locator('[data-tour-open]').click();
    await expect(page.locator('[data-tour-count]')).toHaveText('Step 1 of 4');
  });

  test('on a phone held sideways the buttons stay on screen', async ({ page }) => {
    await page.setViewportSize({ width: 667, height: 375 });
    await page.goto('/oven-to-air-fryer');
    await page.locator('[data-tour-open]').click();
    for (let n = 1; n <= 5; n++) {
      const card = await box(page, '[data-tour-card]');
      expect(card.top).toBeGreaterThanOrEqual(0);
      expect(card.bottom).toBeLessThanOrEqual(375);
      await next(page).click();
    }
    await expect(dialog(page)).toBeHidden();
  });
});
