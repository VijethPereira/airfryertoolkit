// Share links and remembered kitchen settings for the two converter widgets.
// The URL is written only when someone asks for a link: a history change on every keystroke would
// reach Analytics as a page view each time.
import { isValidMinutes, isValidTemp, type FryerStyle, type PackType, type TempUnit } from './converter';

/** Same parameter names as the cost page, so one link format works across the tools. */
export interface SharedSettings {
  temp?: number;
  unit?: TempUnit;
  minutes?: number;
  food?: string;
  style?: FryerStyle;
  pack?: PackType;
  model?: string;
}

const oneOf = <T extends string>(value: string | null, allowed: readonly T[]): T | undefined =>
  allowed.find((a) => a === value);

/** Reads a link's settings. Anything missing, malformed or out of range is left out, so the page default stays. */
export function readSettings(search: string): SharedSettings {
  const q = new URLSearchParams(search);
  const number = (key: string) => {
    const raw = q.get(key);
    return raw === null || raw.trim() === '' ? NaN : Number(raw);
  };
  const out: SharedSettings = {};

  // A temperature means nothing without its unit: 200 is a cool °F oven or a hot °C one.
  const unit = oneOf(q.get('unit'), ['F', 'C'] as const);
  const temp = number('temp');
  if (unit) out.unit = unit;
  if (unit && isValidTemp(temp, unit)) out.temp = temp;

  const minutes = number('t');
  if (isValidMinutes(minutes)) out.minutes = minutes;
  out.food = q.get('food') ?? undefined;
  out.style = oneOf(q.get('style'), ['basket', 'oven'] as const);
  out.pack = oneOf(q.get('pack'), ['conventional', 'fan'] as const);
  out.model = q.get('model') ?? undefined;
  return out;
}

export function settingsUrl(origin: string, path: string, s: SharedSettings): string {
  const q = new URLSearchParams();
  if (s.temp !== undefined) q.set('temp', String(s.temp));
  if (s.unit) q.set('unit', s.unit);
  if (s.minutes !== undefined) q.set('t', String(s.minutes));
  if (s.food) q.set('food', s.food);
  if (s.style) q.set('style', s.style);
  if (s.pack) q.set('pack', s.pack);
  if (s.model) q.set('model', s.model);
  return `${origin}${path}?${q}`;
}

/** What stays the same from one recipe to the next: the thermometer and the appliance. Never the recipe. */
export interface KitchenPrefs {
  unit?: TempUnit;
  style?: FryerStyle;
}

const PREFS_KEY = 'aft-kitchen';

/** Storage can be blocked or hold anything, so both directions fail quietly to the page defaults. */
export function loadPrefs(): KitchenPrefs {
  try {
    const raw = JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}') ?? {};
    return {
      unit: oneOf(raw.unit, ['F', 'C'] as const),
      style: oneOf(raw.style, ['basket', 'oven'] as const),
    };
  } catch {
    return {};
  }
}

export function savePrefs(change: KitchenPrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ ...loadPrefs(), ...change }));
  } catch {
    // Private mode or storage off: the setting still applies to this page.
  }
}
