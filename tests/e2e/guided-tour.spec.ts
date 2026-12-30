import { expect, test, type Page } from '@playwright/test';
import { getDictionary } from '../../src/i18n/dictionaries';
import { LOCALES } from '../../src/i18n/locales';
import { localizedPath } from '../../src/i18n/utils';

/** The homepage has two tours: "tool" explains the converter, "site" the website. */
type Kind = 'tool' | 'site';
const dialog = (page: Page, kind: Kind = 'tool') => page.locator(`dialog[data-tour="${kind}"]`);
const next = (page: Page, kind: Kind = 'tool') => dialog(page, kind).locator('[data-tour-next]');
const box = (page: Page, selector: string) =>
  page.locator(selector).locator('visible=true').evaluate((e) => {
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
        await expect(dialog(page).locator('[data-tour-count]')).toHaveText(tour.stepTemplate.replace('{n}', String(n)).replace('{total}', String(steps)));
        await expect(dialog(page).locator('[data-tour-step]:visible')).toHaveCount(1);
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
      await expect(dialog(page).locator('.tour-link')).toHaveAttribute('href', code === 'en' ? '/presets' : `/${code}/presets`);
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

  for (const { code } of LOCALES) {
    test(`${code}: the homepage tour shows the main parts of the site, from its own button`, async ({ page, request }) => {
      const { home, widgetTools, presets } = getDictionary(code);
      const { tour } = widgetTools;
      const parts = [
        { ...home.tour.converter, target: '.hero-converter', path: '/oven-to-air-fryer', label: home.ctaLabel },
        { ...home.tour.chart, target: '#reverse a[href$="/chart"]', path: '/chart', label: home.reverseCards[3].title },
        { ...home.tour.frozen, target: '#frozen .teaser-action', path: '/frozen', label: home.frozenCallout.cta },
        { ...home.tour.foods, target: '#presets .teaser-action', path: '/presets', label: presets.relatedIndexLink },
        { ...home.tour.brands, target: '#brands .brand-grid', path: '/model-max-temp', label: home.brandCards.modelMaxTemp.title },
      ];
      for (const size of [{ width: 375, height: 667 }, { width: 1280, height: 800 }]) {
        await page.setViewportSize(size);
        await page.goto(localizedPath(code, '/'));
        await expect(dialog(page, 'site')).toBeHidden();
        const opener = page.getByRole('button', { name: home.tour.open, exact: true });
        await opener.click();
        await expect(dialog(page, 'tool')).toBeHidden();
        for (const [i, part] of parts.entries()) {
          const where = `${size.width}px, step ${i + 1}`;
          await expect(dialog(page, 'site').locator('[data-tour-count]')).toHaveText(tour.stepTemplate.replace('{n}', String(i + 1)).replace('{total}', '5'));
          await expect(dialog(page, 'site')).toHaveAccessibleName(part.title);
          await expect(dialog(page, 'site').locator('.tour-text:visible')).toHaveText(part.text.replace('{go}', home.presetsTeaser.goLabel));
          const link = dialog(page, 'site').locator('.tour-link:visible');
          await expect(link).toHaveText(part.label);
          await expect(link).toHaveAttribute('href', localizedPath(code, part.path));
          await expect(next(page, 'site')).toBeFocused();
          // Phones used to show a tall empty gap under the food pickers.
          if (part.target.endsWith('.teaser-action')) expect((await box(page, part.target)).bottom - (await box(page, part.target)).top, where).toBeLessThan(60);
          // The ring is on the part, and the card is on screen and clear of the ring.
          const target = await box(page, part.target);
          const spot = await box(page, 'dialog[open] [data-tour-spot]');
          const card = await box(page, 'dialog[open] [data-tour-card]');
          expect(Math.abs(spot.left - (target.left - 6)), where).toBeLessThan(1);
          expect(Math.abs(spot.top - (target.top - 6)), where).toBeLessThan(1);
          expect(spot.bottom - spot.top, where).toBeGreaterThanOrEqual(Math.min(92, target.bottom - target.top + 11));
          expect(card.left >= 0 && card.right <= size.width && card.top >= 0 && card.bottom <= size.height, `${where}: card off screen`).toBe(true);
          expect(card.top >= spot.bottom || card.bottom <= spot.top || card.left >= spot.right || card.right <= spot.left, `${where}: card covers its part`).toBe(true);
          if (i === parts.length - 1) await expect(next(page, 'site')).toHaveText(tour.finish);
          await next(page, 'site').click();
        }
        await expect(dialog(page, 'site')).toBeHidden();
        await expect(opener).toBeFocused();
      }
      for (const { path } of parts) expect((await request.get(localizedPath(code, path))).status(), path).toBe(200);
    });

    test(`${code}: both tour buttons are easy to see and tell apart, in light and dark`, async ({ page }) => {
      const { home, widgetTools } = getDictionary(code);
      expect(home.tour.open).not.toBe(widgetTools.tour.open);
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(localizedPath(code, '/'));
      for (const dark of [false, true]) {
        await page.evaluate((d) => document.documentElement.classList.toggle('dark', d), dark);
        const looks = await page.locator('[data-tour-open]').evaluateAll((all) =>
          all.map((e) => {
            const style = getComputedStyle(e);
            let under: Element = e.parentElement!;
            while (getComputedStyle(under).backgroundColor === 'rgba(0, 0, 0, 0)') under = under.parentElement!;
            const light = (colour: string) => {
              const [r, g, b] = colour.match(/[\d.]+/g)!.slice(0, 3).map((v) => (+v / 255 <= 0.04045 ? +v / 255 / 12.92 : ((+v / 255 + 0.055) / 1.055) ** 2.4));
              return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const [hi, lo] = [light(style.borderTopColor), light(getComputedStyle(under).backgroundColor)].sort((a, b) => b - a);
            return { height: e.getBoundingClientRect().height, right: e.getBoundingClientRect().right, border: style.borderTopColor, contrast: (hi + 0.05) / (lo + 0.05) };
          }),
        );
        expect(looks).toHaveLength(2);
        for (const look of looks) {
          expect(look.height).toBeGreaterThanOrEqual(44);
          expect(look.right).toBeLessThanOrEqual(375);
          expect(look.contrast).toBeGreaterThanOrEqual(3);
        }
        expect(looks[0].border).not.toBe(looks[1].border);
      }
    });
  }
});
