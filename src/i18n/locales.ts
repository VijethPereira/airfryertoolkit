import type { OvenMarkScale, TempUnit } from '../lib/converter';

export const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
] as const;

export type LocaleCode = (typeof LOCALES)[number]['code'];

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const OG_LOCALE_MAP: Record<LocaleCode, string> = {
  en: 'en_US',
  es: 'es_ES',
  pt: 'pt_BR',
  fr: 'fr_FR',
  de: 'de_DE',
};

/** The unit a locale's recipes and packs are written in, which is how the converters open there. */
export const RECIPE_UNIT: Record<LocaleCode, TempUnit> = { en: 'F', es: 'C', pt: 'C', fr: 'C', de: 'C' };

/** Oven-dial scale shown beside every °F/°C result: French readers get the thermostat (°C ÷ 30), everyone else the UK gas mark. */
export const OVEN_MARK_SCALE: Record<LocaleCode, OvenMarkScale> = {
  en: 'gasMark',
  es: 'gasMark',
  pt: 'gasMark',
  fr: 'thermostat',
  de: 'gasMark',
};

/** The locales served under a /{code} prefix: every locale but the unprefixed default. */
// 'en' rather than typeof DEFAULT_LOCALE: that constant is typed LocaleCode, which would exclude everything.
export type PrefixedLocale = Exclude<LocaleCode, 'en'>;
export const PREFIXED_LOCALES = LOCALES.map((l) => l.code).filter((c): c is PrefixedLocale => c !== DEFAULT_LOCALE);

export const isPrefixedLocale = (value: unknown): value is PrefixedLocale =>
  typeof value === 'string' && (PREFIXED_LOCALES as readonly string[]).includes(value);

/** getStaticPaths for a src/pages/[locale]/ route with no other parameter: one page per prefixed locale. */
export const localeStaticPaths = () => PREFIXED_LOCALES.map((locale) => ({ params: { locale }, props: { locale } }));
