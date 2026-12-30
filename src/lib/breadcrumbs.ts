/**
 * BreadcrumbList JSON-LD for every translated page below the homepage, derived from its slug:
 * preset → Home › Presets › Food, temperature page → Home › Chart › 350°F, tool, brand page or
 * the model table → Home › Page.
 * Names come from each page's own dictionary heading, URLs are absolute apex URLs.
 */
import { getDictionary } from '../i18n/dictionaries';
import { RECIPE_UNIT, type LocaleCode } from '../i18n/locales';
import { localizedUrl } from '../i18n/utils';
import { PRESETS } from '../data/presets';
import { PRESETS_INDEX_PATH, presetCard, presetPath } from './presets';
import { TEMP_LANDINGS, tempLandingSlug, C_TEMP_LANDINGS, cTempLandingSlug } from './temp-landings';
import { BRANDS, MODEL_MAX_TEMP_PATH } from './brands';
import { getBrandsDictionary } from '../i18n/dictionaries/brands';
import { convertTempUnit } from './converter';
import { COST_PATH } from './cost';
import { PREHEAT_PATH } from './preheat';

type Crumb = { name: string; path: string };

export function breadcrumbTrail(locale: LocaleCode, slug: string): Crumb[] | null {
  const dict = getDictionary(locale);
  const home: Crumb = { name: dict.nav.home, path: '/' };
  const presetsIndex: Crumb = { name: dict.presetsIndex.heading, path: PRESETS_INDEX_PATH };
  const chart: Crumb = { name: dict.chart.heading, path: '/chart' };
  const tools: Record<string, string> = {
    '/oven-to-air-fryer': dict.tool.heading,
    '/air-fryer-to-oven': dict.reverseTool.heading,
    '/convection-to-air-fryer': dict.convectionTool.heading,
    '/air-fryer-to-convection': dict.reverseConvectionTool.heading,
    '/frozen': dict.frozenTool.heading,
    '/chart': dict.chart.heading,
    [COST_PATH]: dict.cost.heading,
    [PREHEAT_PATH]: dict.preheat.heading,
  };

  if (slug === '/') return null;
  if (slug === PRESETS_INDEX_PATH) return [home, presetsIndex];
  if (slug in tools) return [home, { name: tools[slug], path: slug }];
  const preset = PRESETS.find((p) => presetPath(p.slug) === slug);
  if (preset) return [home, presetsIndex, { name: presetCard(preset, locale).label, path: slug }];
  const landing = TEMP_LANDINGS.find((l) => tempLandingSlug(l.tempF) === slug);
  if (landing) return [home, chart, { name: RECIPE_UNIT[locale] === 'C' ? `${landing.tempF}°F (${convertTempUnit(landing.tempF, 'F')}°C)` : `${landing.tempF}°F`, path: slug }];
  const cLanding = C_TEMP_LANDINGS.find((l) => cTempLandingSlug(l.tempC) === slug);
  if (cLanding) return [home, chart, { name: `${cLanding.tempC}°C`, path: slug }];
  if (slug === MODEL_MAX_TEMP_PATH) return [home, { name: getBrandsDictionary(locale).maxTemp.heading, path: slug }];
  const brand = BRANDS.find((b) => b.path === slug);
  if (brand) return [home, { name: getBrandsDictionary(locale).pages[brand.key]!.heading, path: slug }];
  throw new Error(`breadcrumbs: no trail for ${slug}`);
}

export function breadcrumbJsonLd(locale: LocaleCode, slug: string): Record<string, unknown> | null {
  const trail = breadcrumbTrail(locale, slug);
  if (!trail) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: localizedUrl(locale, c.path) })),
  };
}
