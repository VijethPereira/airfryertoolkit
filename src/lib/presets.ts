/**
 * Everything derived from src/data/presets.ts: paths, oven / fan-oven equivalents,
 * sizing rows, cross-links and the {KEY} placeholder values for preset copy. The data
 * file stores the authored air fryer baseline only; every other number comes from here.
 */
import { basketPreheatMinutes } from './preheat';
import { PRESETS, type FoodPreset, type PresetCategory, type PresetSlug } from '../data/presets';
import { getDictionary } from '../i18n/dictionaries';
import { DEFAULT_LOCALE, OVEN_MARK_SCALE, type LocaleCode } from '../i18n/locales';
import { localizedPath } from '../i18n/utils';
import {
  CONVECTION_FOODS,
  FOODS,
  FROZEN_FOODS,
  STYLE_CEILING_F,
  airFryerC,
  computeAirFryerSetting,
  computeAirFryerSettingFromFrozen,
  computeConvectionSetting,
  computeOvenSetting,
  computePackSetting,
  convertTempUnit,
  fToC,
  gasMarkFor,
  ovenMarkFor,
  type ConversionResult,
  type FoodKey,
  type FrozenConversionInput,
  type FrozenFoodKey,
  type FryerStyle,
  type ReverseConversionResult,
  type TempUnit,
  type TurnPlan,
} from './converter';
import { TEMP_LANDINGS, fillPlaceholders, type TempLanding } from './temp-landings';

import { presetPath } from './preset-paths';
export { PRESETS_INDEX_PATH, PRESET_PATHS, presetPath } from './preset-paths';

/** Index page grouping order. */
export const PRESET_CATEGORY_ORDER: PresetCategory[] = ['poultry', 'meat', 'fish', 'veg', 'baked', 'reheat', 'frozen'];

/** The engine food a preset converts through: a FOODS key, or a FROZEN_FOODS key for frozen presets. */
export function presetFood(preset: FoodPreset): FoodKey | FrozenFoodKey {
  return preset.engine.food;
}

const REHEAT_DIAL_STEP = 25;

/**
 * Reheat presets: the stored oven reheat, scaled to a sizing row (same temperature offset,
 * minutes in proportion). The fan oven is the setting the engine treats as equivalent to it:
 * the FOODS vs CONVECTION_FOODS temperature gap (snapped to a 25°F dial step) and time ratio.
 */
function reheatEquivalent(
  preset: FoodPreset,
  engine: { food: FoodKey; ovenF: number; ovenMinutes: number },
  tempF: number,
  minutes: number,
  target: 'oven' | 'convection',
): ReverseConversionResult {
  let outF = engine.ovenF + (tempF - preset.tempF);
  let outMinutes = Math.round((engine.ovenMinutes * minutes) / preset.minutes);
  if (target === 'convection') {
    const oven = FOODS[engine.food];
    const fan = CONVECTION_FOODS[engine.food];
    outF = Math.round((outF - (oven.dT - fan.dT)) / REHEAT_DIAL_STEP) * REHEAT_DIAL_STEP;
    outMinutes = Math.round((outMinutes * oven.f) / fan.f);
  }
  return { outF, outC: convertTempUnit(outF, 'F'), outMinutes, gasMark: gasMarkFor(outF), ceiling: 400, ceilingAmbiguous: false };
}

/**
 * The "equivalent" a preset's air fryer setting converts back to. Oven presets: the
 * oven recipe (conventional or fan). Frozen presets: the pack instruction (conventional
 * or fan pack), through computePackSetting. Reheat presets: the stored oven reheat.
 */
const reverse = (preset: FoodPreset, tempF: number, minutes: number, target: 'oven' | 'convection'): ReverseConversionResult => {
  const { engine } = preset;
  if (engine.kind === 'reheat') return reheatEquivalent(preset, engine, tempF, minutes, target);
  if (engine.kind === 'frozen') {
    return computePackSetting({ tempF, minutes, food: engine.food, pack: target === 'oven' ? 'conventional' : 'fan', style: 'basket' });
  }
  return (target === 'oven' ? computeOvenSetting : computeConvectionSetting)({
    airFryerTemp: tempF,
    unit: 'F',
    airFryerMinutes: minutes,
    food: engine.food,
    style: 'basket',
  });
};

/** Conventional-oven equivalent of the preset's air fryer baseline (a frozen preset: the conventional-oven pack). */
export const presetOven = (preset: FoodPreset) => reverse(preset, preset.tempF, preset.minutes, 'oven');
/** Fan / convection-oven equivalent (a frozen preset: the fan-oven pack). */
export const presetFan = (preset: FoodPreset) => reverse(preset, preset.tempF, preset.minutes, 'convection');

/** An oven recipe (or pack instruction) run forward through the preset's own converter. */
const forward = (preset: FoodPreset, ovenTemp: number, ovenMinutes: number, style: FryerStyle, unit: TempUnit = 'F'): ConversionResult => {
  const { engine } = preset;
  const input = { ovenTemp, unit, ovenMinutes, style };
  return engine.kind === 'frozen'
    ? computeAirFryerSettingFromFrozen({ ...input, food: engine.food, pack: 'conventional', turnOverride: presetTurnOverride(preset) })
    : computeAirFryerSetting({ ...input, food: engine.food });
};

/** 0, -step, step, -2 step, 2 step … up to `max` either side: nearest first. */
const outward = (step: number, max: number) =>
  Array.from({ length: (2 * max) / step + 1 }, (_, i) => (i % 2 ? -1 : 1) * Math.ceil(i / 2) * step);

/**
 * The oven recipe the widget opens on. The equivalent the page prints is rounded to a 25°F dial step,
 * so converting it back can miss the preset's own setting. This is the printed recipe when it converts
 * to exactly the setting the page gives, else the closest one that does: minutes are kept before the
 * temperature, and a recipe within the basket's limit comes before one that is held at it (that would
 * open on a "runs hotter" note with a shortened oven time: steak at 425°F for 11 min, not 420°F for 13).
 */
export function presetWidgetStart(preset: FoodPreset): { tempF: number; minutes: number } {
  const printed = presetOven(preset);
  const nearest = outward(1, 10).flatMap((dMin) => outward(5, 25).map((dF) => ({ tempF: printed.outF! + dF, minutes: printed.outMinutes! + dMin })));
  const exact = nearest
    .map((start) => ({ start, back: forward(preset, start.tempF, start.minutes, 'basket') }))
    .filter(({ back }) => back.outF === preset.tempF && back.outMinutes === preset.minutes);
  const isPrinted = ({ start }: (typeof exact)[number]) => start.tempF === printed.outF && start.minutes === printed.outMinutes;
  const best = exact.find(isPrinted) ?? exact.find(({ back }) => !back.capped) ?? exact[0];
  if (best) return best.start;
  throw new Error(`${preset.slug}: no oven recipe converts to ${preset.tempF}°F for ${preset.minutes} min`);
}

/**
 * The same opening recipe in °C: the 5° dial step when it converts to the same setting, else the whole
 * degree (425°F is 218°C: the 220°C step is 428°F, which can run a basket into its limit and add time).
 */
export function presetWidgetStartC(preset: FoodPreset): { tempC: number; minutes: number } {
  const { tempF, minutes } = presetWidgetStart(preset);
  const want = forward(preset, tempF, minutes, 'basket');
  const same = (got: ConversionResult) => got.outF === want.outF && got.outMinutes === want.outMinutes && got.capped === want.capped;
  for (const tempC of [convertTempUnit(tempF, 'F'), fToC(tempF)]) {
    if (same(forward(preset, tempC, minutes, 'basket', 'C'))) return { tempC, minutes };
  }
  throw new Error(`${preset.slug}: ${tempF}°F has no whole °C that converts to the same setting`);
}

/**
 * The widget's opening recipe run through the forward converter — what the pre-filled widget
 * shows. Reheat presets have no cooking recipe to run back, so the engine is fed the oven input that
 * yields the reheat setting itself: basket returns it unchanged, oven-style gets the usual style shift.
 */
export function presetRoundTrip(preset: FoodPreset, style: FryerStyle = 'basket'): ConversionResult {
  const { engine } = preset;
  if (engine.kind === 'reheat') {
    const { dT, f } = FOODS[engine.food];
    return computeAirFryerSetting({ ovenTemp: preset.tempF + dT, unit: 'F', ovenMinutes: preset.minutes / f, food: engine.food, style });
  }
  const start = presetWidgetStart(preset);
  return forward(preset, start.tempF, start.minutes, style);
}

/**
 * A frozen preset's own flip/shake, as the frozen engine's turn override (undefined when
 * it inherits FROZEN_FOODS'): shakes set the type to shake, flipAt to a single flip.
 */
export function presetTurnOverride(preset: FoodPreset): FrozenConversionInput['turnOverride'] {
  if (preset.engine.kind !== 'frozen') return undefined;
  if (preset.shakes !== undefined) return { turn: 'shake', turns: preset.shakes };
  if (preset.flipAt !== undefined) return { turn: 'flip', turns: 1 };
  return undefined;
}

/**
 * The converter widget a preset page embeds, pre-filled in either unit so it opens on the page's own setting.
 * The widget converts cooking recipes, not reheats, so a reheat preset gets it in its default state.
 */
export function presetWidget(preset: FoodPreset) {
  if (preset.engine.kind === 'reheat') return { source: 'oven' as const };
  const start = presetWidgetStart(preset);
  return {
    source: preset.engine.kind === 'frozen' ? ('frozen' as const) : ('oven' as const),
    initialFood: preset.engine.food,
    initialTemps: { F: start.tempF, C: presetWidgetStartC(preset).tempC },
    initialTime: start.minutes,
    initialTurn: presetTurnOverride(preset),
    initialTurnPlan: presetTurnPlan(preset),
  };
}

/** The full converter a preset page links to: /frozen with its food preselected, or the flagship. */
export function presetToolLink(preset: FoodPreset): { path: string; query: string } {
  return preset.engine.kind === 'frozen' ? { path: '/frozen', query: `?food=${preset.engine.food}` } : { path: '/oven-to-air-fryer', query: '' };
}

/** The frozen profile behind a frozen preset, or null for an oven preset. */
const frozenProfile = (preset: FoodPreset) => (preset.engine.kind === 'frozen' ? FROZEN_FOODS[preset.engine.food] : null);

/**
 * Flip point / shake count: the preset's own, else (frozen presets) from FROZEN_FOODS —
 * a flip lands at the halfway mark, shakes are counted.
 */
export function presetTurns(preset: FoodPreset): { flipAt?: number; shakes?: number } {
  if (preset.flipAt !== undefined || preset.shakes !== undefined) return { flipAt: preset.flipAt, shakes: preset.shakes };
  const profile = frozenProfile(preset);
  if (!profile || profile.turns === 0) return {};
  return profile.turn === 'flip'
    ? { flipAt: Math.max(1, Math.round(preset.minutes / (profile.turns + 1))) }
    : { shakes: profile.turns };
}

/** The page's own flip or shakes, for the cook timer in its converter. No turn is a plan too: it overrides the food's. */
export function presetTurnPlan(preset: FoodPreset): TurnPlan {
  const { flipAt, shakes = 0 } = presetTurns(preset);
  return flipAt !== undefined
    ? { turn: 'flip', at: [flipAt / preset.minutes] }
    : { turn: 'shake', at: Array.from({ length: shakes }, (_, i) => (i + 1) / (shakes + 1)) };
}

/** Internal temperature, °F: the preset's own, else (frozen presets) FROZEN_FOODS'. */
export function presetInternalF(preset: FoodPreset): number | undefined {
  return preset.internalF ?? frozenProfile(preset)?.internalF ?? undefined;
}

/** True for a frozen preset sold raw: the page shows the frozen converter's thermometer warning. */
export const presetRaw = (preset: FoodPreset) => (frozenProfile(preset)?.raw ?? false) && presetInternalF(preset) !== undefined;

export interface PresetSizeRow {
  id: FoodPreset['sizes'][number]['id'];
  tempF: number;
  tempC: number;
  minutes: number;
  oven: ReverseConversionResult;
}

export function presetSizeRows(preset: FoodPreset): PresetSizeRow[] {
  return preset.sizes.map((s) => {
    const tempF = 'tempF' in s && s.tempF ? s.tempF : preset.tempF;
    return { id: s.id, tempF, tempC: basketC(tempF), minutes: s.minutes, oven: reverse(preset, tempF, s.minutes, 'oven') };
  });
}

/** The temperature landing page whose oven temperature is nearest this preset's oven equivalent. */
export function presetTempLanding(preset: FoodPreset): TempLanding {
  const ovenF = presetOven(preset).outF!;
  return [...TEMP_LANDINGS].sort((a, b) => Math.abs(a.tempF - ovenF) - Math.abs(b.tempF - ovenF))[0];
}

/** `n` related presets: a reheat preset's fresh version first, then same category, then the rest in PRESETS order. */
export function relatedPresets(preset: FoodPreset, n = 3): FoodPreset[] {
  const others = PRESETS.filter((p) => p.slug !== preset.slug) as readonly FoodPreset[];
  const fresh = others.filter((p) => p.slug === preset.fresh);
  const rest = others.filter((p) => p.slug !== preset.fresh);
  return [...fresh, ...rest.filter((p) => p.category === preset.category), ...rest.filter((p) => p.category !== preset.category)].slice(0, n);
}

const toC = fToC;
/** A preset's own (basket) setting in °C, the same figure its converter shows. */
const basketC = (tempF: number) => airFryerC(tempF, STYLE_CEILING_F.basket);

/** Placeholder values for one preset's copy, in `locale` (sets the oven-dial scale of {OVEN_MARK}). */
export function presetValues(preset: FoodPreset, locale: LocaleCode = DEFAULT_LOCALE): Record<string, string> {
  const oven = presetOven(preset);
  const fan = presetFan(preset);
  const ovenStyle = presetRoundTrip(preset, 'oven');
  const values: Record<string, string> = {
    AF_F: String(preset.tempF),
    AF_C: String(basketC(preset.tempF)),
    MIN: String(preset.minutes),
    OVEN_F: String(oven.outF),
    OVEN_C: String(oven.outC),
    OVEN_MIN: String(oven.outMinutes),
    OVEN_MARK: String(ovenMarkFor(oven.outF, OVEN_MARK_SCALE[locale]) ?? '—'),
    FAN_F: String(fan.outF),
    FAN_C: String(fan.outC),
    FAN_MIN: String(fan.outMinutes),
    OS_F: String(ovenStyle.outF),
    OS_C: String(ovenStyle.outC),
    OS_MIN: String(ovenStyle.outMinutes),
    PREHEAT: String(basketPreheatMinutes(preset.tempF)),
  };
  const { flipAt, shakes } = presetTurns(preset);
  if (flipAt !== undefined) values.FLIP = String(flipAt);
  if (shakes !== undefined) values.SHAKES = String(shakes);
  const internalF = presetInternalF(preset);
  if (internalF !== undefined) {
    values.INT_F = String(internalF);
    values.INT_C = String(toC(internalF));
  }
  if (preset.internalAlt !== undefined) {
    values.INT_ALT_F = String(preset.internalAlt.f);
    values.INT_ALT_C = String(toC(preset.internalAlt.f));
    if (preset.internalAlt.toF !== undefined) {
      values.INT_ALT_TO_F = String(preset.internalAlt.toF);
      values.INT_ALT_TO_C = String(toC(preset.internalAlt.toF));
    }
  }
  if (preset.precooked !== undefined) {
    values.PRE_F = String(preset.precooked.tempF);
    values.PRE_C = String(basketC(preset.precooked.tempF));
    values.PRE_MIN = String(preset.precooked.minutes);
  }
  for (const row of presetSizeRows(preset)) {
    const id = row.id.toUpperCase();
    values[`${id}_MIN`] = String(row.minutes);
    values[`${id}_F`] = String(row.tempF);
    values[`${id}_OVEN_MIN`] = String(row.oven.outMinutes);
  }
  return values;
}

/** A preset's own copy plus a filler bound to its engine values. */
export function presetCopy(preset: FoodPreset, locale: LocaleCode = DEFAULT_LOCALE) {
  const dict = getDictionary(locale).presets;
  const values = presetValues(preset, locale);
  const copy = dict.pages[preset.slug as PresetSlug];
  // A frozen preset's equivalent is the pack instruction and a reheat preset's the oven reheat, so each
  // reads its own labels (reheat adds the widget intro); every other key is shared.
  const kind = preset.engine.kind;
  const labels: typeof dict & Partial<typeof dict.reheat> =
    kind === 'frozen' ? { ...dict, ...dict.frozen } : kind === 'reheat' ? { ...dict, ...dict.reheat } : dict;
  return { dict, labels, copy, values: { ...values, LABEL: copy.label }, fill: (text: string) => fillPlaceholders(text, { ...values, LABEL: copy.label }) };
}

/** The direct-answer line: "{food} in the air fryer: 375°F / 190°C for 16 min, flip at 8 min". */
export function presetAnswer(preset: FoodPreset, locale: LocaleCode = DEFAULT_LOCALE): string {
  const { dict, fill } = presetCopy(preset, locale);
  const { flipAt, shakes } = presetTurns(preset);
  const suffix = flipAt !== undefined ? dict.answerFlipSuffix : shakes !== undefined ? dict.answerShakeSuffix : '';
  return fill(dict.answerTemplate + suffix);
}

/** Short "375°F · 16 min · flip at 8" spec used on cards. */
export function presetSpec(preset: FoodPreset, locale: LocaleCode = DEFAULT_LOCALE): string {
  const { dict, fill } = presetCopy(preset, locale);
  const { flipAt, shakes } = presetTurns(preset);
  const suffix = flipAt !== undefined ? dict.specFlipSuffix : shakes !== undefined ? dict.specShakeSuffix : '';
  return fill(dict.specTemplate + suffix);
}

/** Card data for the homepage and /presets: label, spec and one-line description, all engine-filled. */
export function presetCard(preset: FoodPreset, locale: LocaleCode = DEFAULT_LOCALE) {
  const { copy, fill } = presetCopy(preset, locale);
  return { slug: preset.slug, path: presetPath(preset.slug), href: localizedPath(locale, presetPath(preset.slug)), label: copy.label, spec: presetSpec(preset, locale), desc: fill(copy.cardDesc) };
}
