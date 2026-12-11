import { TEMP_LANDING_SLUGS, C_TEMP_LANDING_SLUGS } from './lib/temp-landings';
import { PRESETS_INDEX_PATH, PRESET_PATHS } from './lib/preset-paths';
import { BRAND_PATHS, MODEL_MAX_TEMP_PATH } from './lib/brands';
import { COST_PATH } from './lib/cost';
import { PREHEAT_PATH } from './lib/preheat';

export const RECIPE_PREVIEW_URL = 'https://recipe-platform.pereiravijeth.workers.dev';

const siteConfig = {
  siteName: 'Air Fryer Toolkit',
  domain: 'https://airfryertoolkit.com',
  tagline:
    'Free, no sign-up oven-to-air-fryer conversion, adjusted for food type and basket vs. oven-style — not a flat 25° rule.',
  primaryColor: '#ee884f',
  gaId: 'G-6Q4VTZQ021',
  adsenseId: 'ca-pub-9882918126611424',
  // Manual <AdSlot> units render only when true. The slot IDs in the components are still placeholders;
  // set this once they are real AdSense unit IDs. Auto ads (on in AdSense) need no code change.
  adsReady: false,
  navLinks: [
    { key: 'convert', href: '/#convert' },
    { key: 'reverse', href: '/#reverse' },
    { key: 'foodPresets', href: '/presets' },
    { key: 'brands', href: '/#brands' },
    { key: 'chart', href: '/chart' },
    { key: 'guide', href: '/#guide' },
  ],
  tools: [
    {
      name: 'Oven → Air Fryer',
      href: '/oven-to-air-fryer',
      description:
        'Enter the oven temperature and time. Get the air fryer setting, adjusted for food type and basket vs. oven-style.',
      badge: 'Free',
    },
    {
      name: 'Conversion Chart',
      href: '/chart',
      description:
        'Printable oven-to-air-fryer temperature, time, and food-multiplier tables — one page, no email, no popup.',
      badge: 'Free',
    },
  ],
  /** Sister sites and the recipe preview, shown by MakerSites in the footer and on the contact page.
   *  The recipe site has no domain yet: when it gets one, change RECIPE_PREVIEW_URL here, in
   *  imagetoolkit, quickmeasuretool and portfolio. */
  sisterSites: [
    { id: 'quickmeasure', label: 'Quick Measure', href: 'https://quickmeasuretool.com', title: 'Quick Measure: free online ruler, protractor and measuring calculators' },
    { id: 'snapimage', label: 'SnapImageTools', href: 'https://snapimagetools.com', title: 'SnapImageTools: free in-browser image compressor, resizer and converter' },
    { id: 'recipe', label: 'Recipe Platform', href: RECIPE_PREVIEW_URL, title: 'Recipe Platform (in development): recipes that rescale every ingredient exactly', preview: true },
  ],
} as const;

export default siteConfig;

/**
 * Single source of truth for which internal pages exist and won't 404.
 * Every internal link-gating check (homepage cards, cross-links, etc.)
 * must read from this set — never hand-roll a second list. When a page
 * ships, adding its slug here is the only change needed to re-enable
 * every link that already points at it.
 */
export const LIVE_PAGES = new Set<string>([
  '/',
  '/oven-to-air-fryer',
  '/air-fryer-to-oven',
  '/convection-to-air-fryer',
  '/air-fryer-to-convection',
  '/frozen',
  ...TEMP_LANDING_SLUGS,
  ...C_TEMP_LANDING_SLUGS,
  PRESETS_INDEX_PATH,
  ...PRESET_PATHS,
  '/chart',
  COST_PATH,
  PREHEAT_PATH,
  // Brand pages and the model table are translated (TRANSLATED_PAGES).
  ...BRAND_PATHS,
  MODEL_MAX_TEMP_PATH,
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
]);

/**
 * Pages with real translated content at /es, /pt, /fr, /de as well as the English root.
 * Read by sitemap.xml.ts (one <url> per locale + hreflang) and by HomeBody (which
 * localizes a card's href only when the slug is listed here).
 */
export const TRANSLATED_PAGES: { slug: string }[] = [
  { slug: '/' },
  { slug: '/oven-to-air-fryer' },
  { slug: '/air-fryer-to-oven' },
  { slug: '/convection-to-air-fryer' },
  { slug: '/air-fryer-to-convection' },
  { slug: '/frozen' },
  ...TEMP_LANDING_SLUGS.map((slug) => ({ slug })),
  ...C_TEMP_LANDING_SLUGS.map((slug) => ({ slug })),
  { slug: PRESETS_INDEX_PATH },
  ...PRESET_PATHS.map((slug) => ({ slug })),
  { slug: '/chart' },
  { slug: COST_PATH },
  // /es … /de carry the model picker and per-model table too, EU models first.
  { slug: PREHEAT_PATH },
  // Brand pages and the model table: /es … /de list the EU models first, in °C.
  ...BRAND_PATHS.map((slug) => ({ slug })),
  { slug: MODEL_MAX_TEMP_PATH },
];
