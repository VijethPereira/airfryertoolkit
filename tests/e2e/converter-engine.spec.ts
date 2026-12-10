import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  computeAirFryerSetting,
  computeAirFryerSettingFromConvection,
  computeAirFryerSettingFromFrozen,
  convertTempUnit,
  cToF,
  fToC,
  fToCDial,
  fToCDialFloor,
  fToCExact,
  FOODS,
  FROZEN_FOODS,
  switchTempInput,
  type FoodKey,
  type FrozenFoodKey,
  type FryerStyle,
} from '../../src/lib/converter';
import { MODELS } from '../../src/data/models';

test.describe('a clamped result never reads hotter in °C than its ceiling (AFK-1)', () => {
  test('250°C oven recipe in a basket fryer gives 400°F / 200°C, not 205°C', () => {
    const r = computeAirFryerSetting({ ovenTemp: 250, unit: 'C', ovenMinutes: 20, food: 'general', style: 'basket' });
    expect(r.capped).toBe(true);
    expect(r.outF).toBe(400);
    expect(r.outC).toBe(200);
  });

  test('a 200°C (392°F) EU model still reads 200°C at its limit, not 195°C', () => {
    const r = computeAirFryerSetting({ ovenTemp: 250, unit: 'C', ovenMinutes: 20, food: 'general', style: 'basket', maxF: (200 * 9) / 5 + 32 });
    expect(r.capped).toBe(true);
    expect(r.outC).toBe(200);
  });

  test('every food, style, engine and model ceiling: outC ≤ the ceiling in °C', () => {
    // Distinct limits only; violations are collected and asserted once (an expect per case is slow).
    const ceilings: (number | undefined)[] = [undefined, ...new Set(MODELS.map((m) => m.maxF))];
    const bad: string[] = [];
    for (const style of ['basket', 'oven'] as FryerStyle[]) {
      for (const maxF of ceilings) {
        for (let ovenF = 300; ovenF <= 550; ovenF += 5) {
          const base = { ovenTemp: ovenF, unit: 'F' as const, ovenMinutes: 20, style, maxF };
          const results = [
            ...(Object.keys(FOODS) as FoodKey[]).flatMap((food) => [
              computeAirFryerSetting({ ...base, food }),
              computeAirFryerSettingFromConvection({ ...base, food }),
            ]),
            ...(Object.keys(FROZEN_FOODS) as FrozenFoodKey[]).map((food) =>
              computeAirFryerSettingFromFrozen({ ...base, food, pack: 'conventional' }),
            ),
          ];
          // The limit in °C is the model's stated maximum (a 200°C EU dial is 392°F), else the style ceiling.
          for (const r of results) {
            if (r.outC! > fToCExact(maxF ?? r.ceiling) + 1e-9) bad.push(`${style} maxF=${maxF} oven=${ovenF}°F → ${r.outF}°F/${r.outC}°C`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });
});

// Engine rules found by the 2026-12-08 code review. Each test would have caught its bug.

test.describe('"check at" always falls before the end of the cook (AFK-6)', () => {
  test('every food and oven time from 1 to 120 minutes', () => {
    const bad: string[] = [];
    for (const food of Object.keys(FOODS) as FoodKey[]) {
      for (let ovenMinutes = 1; ovenMinutes <= 120; ovenMinutes++) {
        const r = computeAirFryerSetting({ ovenTemp: 400, unit: 'F', ovenMinutes, food, style: 'basket' });
        const ok = r.outMinutes! < 2 ? r.checkAtMinutes === null : r.checkAtMinutes !== null && r.checkAtMinutes < r.outMinutes!;
        if (!ok) bad.push(`${food} ${ovenMinutes} min → ${r.outMinutes} min, check at ${r.checkAtMinutes}`);
      }
    }
    expect(bad).toEqual([]);
  });

  test('the widget shows a dash, not "null", for a 1-minute cook', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    await page.fill('#afk-time', '1');
    await expect(page.locator('#afk-check-at')).toHaveText('—');
  });
});

test.describe('°F/°C switch keeps the typed temperature (AFK-9)', () => {
  test('switchTempInput restores the figure typed in the unit being switched back to', () => {
    for (const f of ['350', '325', '425']) {
      const typed = { value: f, unit: 'F' as const };
      const asC = switchTempInput(f, 'F', typed);
      expect(asC).toBe(String(convertTempUnit(Number(f), 'F')));
      expect(switchTempInput(asC, 'C', typed)).toBe(f);
    }
    // Without a typed figure in the target unit it converts; a blank box stays blank.
    expect(switchTempInput('180', 'C', { value: '180', unit: 'C' })).toBe(String(convertTempUnit(180, 'C')));
    expect(switchTempInput('', 'F', null)).toBe('');
  });

  for (const [path, prefix] of [
    ['/oven-to-air-fryer', 'afk'],
    ['/air-fryer-to-oven', 'afo'],
  ] as const) {
    test(`${path}: °F → °C → °F gives back 350, 325 and 425 unchanged`, async ({ page }) => {
      await page.goto(path);
      for (const f of ['350', '325', '425']) {
        await page.fill(`#${prefix}-temp`, f);
        await page.click(`#${prefix}-unit-c`);
        await expect(page.locator(`#${prefix}-temp`)).toHaveValue(String(convertTempUnit(Number(f), 'F')));
        await page.click(`#${prefix}-unit-f`);
        await expect(page.locator(`#${prefix}-temp`)).toHaveValue(f);
      }
    });

    test(`${path}: a value typed in °C is converted to °F and restored on the way back`, async ({ page }) => {
      await page.goto(path);
      await page.click(`#${prefix}-unit-c`);
      await page.fill(`#${prefix}-temp`, '185');
      await page.click(`#${prefix}-unit-f`);
      await expect(page.locator(`#${prefix}-temp`)).toHaveValue(String(convertTempUnit(185, 'C')));
      await page.click(`#${prefix}-unit-c`);
      await expect(page.locator(`#${prefix}-temp`)).toHaveValue('185');
    });
  }
});

test.describe('one °F/°C formula, in the engine (AFK-10)', () => {
  test('the helpers give the probe targets and dial steps the copy relies on', () => {
    expect(fToC(165)).toBe(74);
    expect(fToC(145)).toBe(63);
    expect(fToCDial(350)).toBe(175);
    expect(fToCDialFloor(400)).toBe(200);
    expect(fToCDialFloor(cToF(200))).toBe(200);
    expect(cToF(200)).toBe(392);
  });

  test('no file outside src/lib/converter.ts writes the conversion itself', () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(ts|astro|mjs|js)$/.test(name)) files.push(p);
      }
    };
    walk('src');
    // (f - 32) * 5 / 9 and c * 9 / 5 + 32, in any spacing or bracketing.
    const formula = /\*\s*5\s*\)\s*\/\s*9|\*\s*9\s*\)\s*\/\s*5|\*\s*9\s*\/\s*5|\*\s*5\s*\/\s*9|-\s*32\s*\)\s*\*/;
    const offenders = files
      .filter((p) => p.replace(/\\/g, '/') !== 'src/lib/converter.ts')
      .filter((p) => formula.test(readFileSync(p, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
