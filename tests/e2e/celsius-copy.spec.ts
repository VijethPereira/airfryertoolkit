// Visitors in es, pt, fr and de cook in °C: no copy may give them a temperature in °F alone.
import { expect, test } from '@playwright/test';
import { getDictionary } from '../../src/i18n/dictionaries';
import { getBrandsDictionary } from '../../src/i18n/dictionaries/brands';
import { FOODS, dFToC, formatTempAdjustment } from '../../src/lib/converter';

const strings = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);

const FIGURE = String.raw`(?:\{[A-Za-z_0-9]+\}|(?<![\d{])\d+)`;
// The °C comes in brackets or after a slash, behind the whole word in a German compound ("425°F-Ofen (220°C)"),
// or as the sentence's own subject ("350°F sind 175°C", "400°F in °C").
const MENTION = new RegExp(`(${FIGURE}(?:[-–]${FIGURE})?) ?°F(?:-\\p{L}+)?(\\s*[(/] ?[\\w{}–−+-]+°C|(?: [^°,.(:;]{0,22}| )\\{(?:OVEN_C(?:_EXACT)?|AF_C)\\}°C| (?:in|en|em) °C)?`, 'gu');
const CELSIUS_BEFORE = /°C(?: ?[(/] ?| \p{L}+ (?:\p{L}+ )?)$/u;

for (const code of ['es', 'pt', 'fr', 'de'] as const) {
  test(`${code}: every °F in the copy comes with its °C at the first mention`, () => {
    const copy = strings([getDictionary(code), getBrandsDictionary(code)]).filter((t) => t.includes('°F'));
    expect(copy.length).toBeGreaterThan(400);
    for (const text of copy) {
      const seen = new Set<string>();
      for (const m of text.matchAll(MENTION)) {
        const [, figure, celsius] = m;
        // "200°C is 392°F (US recipes round that to 400°F)": the page's own °C is what is being explained.
        const paired = celsius !== undefined || CELSIUS_BEFORE.test(text.slice(0, m.index)) || figure === '{NEAREST_F}';
        expect(paired || seen.has(figure), `${figure}°F in "${text}"`).toBe(true);
        seen.add(figure);
      }
    }
  });

  test(`${code}: every typed pair is the same temperature, and a difference is converted as a difference`, () => {
    for (const text of strings([getDictionary(code), getBrandsDictionary(code)])) {
      for (const [pair, f1, f2, c1, c2] of text.matchAll(/(?<![\d–])(?:(\d+)–)?(\d+)°F(?:-\p{L}+)? (?:\(|\/ )[−+]?(?:(\d+)–)?(\d+)°C/gu)) {
        for (const [f, c] of [[f1, c1], [f2, c2]]) {
          if (f === undefined) continue;
          if (Number(f) < 32) expect(Number(c), pair).toBe(dFToC(Number(f)));
          // An air fryer's 400°F limit is 200°C on its dial; anything else is within half a 5° step.
          else if (!(f === '400' && c === '200')) expect(Math.abs(((Number(f) - 32) * 5) / 9 - Number(c)), pair).toBeLessThanOrEqual(2.5);
        }
      }
    }
  });
}

test('the food table gives each adjustment as a difference in °C too', () => {
  expect(formatTempAdjustment(25)).toBe('−25°F');
  expect(formatTempAdjustment(25, 'C')).toBe('−14°C');
  expect(formatTempAdjustment(0, 'C')).toBe('0°C');
  expect(formatTempAdjustment(-10, 'C')).toBe('+6°C');
  for (const { dT } of Object.values(FOODS)) expect(formatTempAdjustment(dT, 'C')).not.toContain('NaN');
});

for (const [path, scope, text] of [
  ['/de/chart', 'table', '350°F / 175°C'],
  ['/es/chart', 'table', '−25°F / −14°C'],
  ['/fr', 'main', '400°F / 205°C'],
  ['/pt/350-to-air-fryer', 'main', '350°F (175°C)'],
  ['/de/200c-to-air-fryer', 'main', '400°F (205°C)'],
  ['/de/frozen', 'main', '425°F (220°C)'],
] as const) {
  test(`${path} shows ${text}, and nothing is wider than a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(path);
    await expect(page.locator(scope).filter({ hasText: text }).first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
