// Regenerates tests/fixtures/no-model-baseline.json: every page-level number the engine produces today
// (preset values, round trips and size rows; temperature-page values and rows; chart grid; raw engine grid).
// Committed once before the optional maxF input landed; engine-baseline.spec.ts requires it to stay identical.
// Regenerated 2026-11-09 (row 15) when preheat left the engine for src/lib/preheat.ts: the only differences were
// the removed preheatMinutes / OS_PREHEAT fields and PREHEAT 3 -> 4 at basket settings of 345°F and up.
// Regenerated 2026-11-16 after the holiday batch (row 7 batch 4): the only differences were 7 added presets
// (turkey-breast, reheat-turkey, stuffing, dinner-rolls, roast-potatoes, pigs-in-blankets, reheat-ham);
// no existing preset, temperature page or grid number changed.
// Regenerated 2026-11-17 (10.13): turkey-breast re-timed from sourced recipes (50 min, flip 25, sizes 55/50/60);
// the 23 changed values are all under presets/turkey-breast.
// Regenerated 2026-12-10 (code review AFK-1): a basket result held at the 400°F ceiling now reads 200°C, not
// 205°C (400°F is 204.4°C, above a 200°C dial). The 499 changed values are all outC/AF_C/EX_C 205 -> 200.
// Regenerated 2026-12-28: the preset converters now open on the page's exact setting instead of the 25°F-rounded
// equivalent run back. Only the round trips (basket, oven) and OS_F / OS_MIN of 20 presets changed.
// Regenerated 2026-12-30: a preset's own 400°F setting reads 200°C, as its converter does. AF_C and the size rows'
// tempC changed, all 205 -> 200. Steak, pork-chops, shrimp, pork-tenderloin and white-fish open on 420°F with the page's own
// oven minutes, not 425°F held at the limit: only their round trips and OS_F / OS_MIN changed.
// Regenerated 2026-12-30 (second time): presets gained OS_C, the oven-style setting in °C for translated copy. The 48 added
// OS_C values are the only difference; no existing number changed.
// Regenerated 2026-12-30 (third time): temperature pages gained CEILING_C, OS_CEILING_C and EX_OS_C for translated copy.
// The 15 added values are the only difference; no existing number changed.
import { writeFileSync } from 'node:fs';
import { PRESETS } from '../../src/data/presets';
import { presetValues, presetRoundTrip, presetSizeRows, presetOven, presetFan } from '../../src/lib/presets';
import { TEMP_LANDINGS, tempLandingValues, tempLandingRows } from '../../src/lib/temp-landings';
import { TEMP_STEPS } from '../../src/lib/chart-data';
import {
  FOODS, FROZEN_FOODS, computeAirFryerSetting, computeAirFryerSettingFromConvection, computeAirFryerSettingFromFrozen,
  type FoodKey, type FrozenFoodKey,
} from '../../src/lib/converter';

const styles = ['basket', 'oven'] as const;
export function buildBaseline() {
const out = {
  presets: Object.fromEntries(PRESETS.map((p) => [p.slug, {
    values: presetValues(p, 'en'), basket: presetRoundTrip(p, 'basket'), oven: presetRoundTrip(p, 'oven'),
    sizes: presetSizeRows(p), ovenEq: presetOven(p), fanEq: presetFan(p),
  }])),
  temps: Object.fromEntries(TEMP_LANDINGS.map((l) => [l.tempF, { values: tempLandingValues(l, 'en'), rows: tempLandingRows(l.tempF) }])),
  grid: [] as unknown[],
};
for (const food of Object.keys(FOODS) as FoodKey[]) for (const style of styles) for (const t of [...TEMP_STEPS, 500, 550]) for (const m of [10, 25, 45]) {
  const input = { ovenTemp: t, unit: 'F' as const, ovenMinutes: m, food, style };
  out.grid.push([food, style, t, m, computeAirFryerSetting(input), computeAirFryerSettingFromConvection(input)]);
}
for (const food of Object.keys(FROZEN_FOODS) as FrozenFoodKey[]) for (const style of styles) for (const t of TEMP_STEPS) for (const m of [10, 25, 45]) {
  out.grid.push([food, style, t, m, computeAirFryerSettingFromFrozen({ ovenTemp: t, unit: 'F', ovenMinutes: m, food, pack: 'conventional', style })]);
}
return out;
}

// Run directly (npx tsx tests/fixtures/make-baseline.ts) to rewrite the fixture.
if (process.argv[1]?.endsWith('make-baseline.ts')) {
  writeFileSync(new URL('./no-model-baseline.json', import.meta.url), JSON.stringify(buildBaseline()));
}
