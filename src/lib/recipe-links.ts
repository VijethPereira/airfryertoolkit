import { RECIPE_PREVIEW_URL } from '../site.config';
import type { PresetSlug } from '../data/presets';

/**
 * Food presets that have a full recipe on the recipe site (the owner's sister project, still on
 * its preview address: RECIPE_PREVIEW_URL). The recipe site links back from those recipes with
 * an "air fryer" card, so keep this list and its FOOD_GUIDES in step. Titles stay in English on
 * every locale: the recipes are only written in English, and each dictionary says so.
 */
export const PRESET_RECIPES: Partial<Record<PresetSlug, { slug: string; title: string }>> = {
  'chicken-wings': { slug: 'air-fryer-chicken-wings', title: 'Air Fryer Chicken Wings' },
  salmon: { slug: 'air-fryer-salmon', title: 'Air Fryer Salmon' },
  'turkey-breast': { slug: 'herb-roasted-turkey-breast', title: 'Herb-Roasted Turkey Breast' },
  cookies: { slug: 'chewy-chocolate-chip-cookies', title: 'Chewy Chocolate Chip Cookies' },
};

/** The recipe link for a preset, tagged so the recipe site's analytics can count the visits. */
export function presetRecipeLink(slug: string): { href: string; title: string } | null {
  const recipe = PRESET_RECIPES[slug as PresetSlug];
  if (!recipe) return null;
  const url = new URL(`/recipes/${recipe.slug}`, RECIPE_PREVIEW_URL);
  url.searchParams.set('utm_source', 'airfryertoolkit');
  url.searchParams.set('utm_medium', 'referral');
  url.searchParams.set('utm_campaign', 'preset-recipe-link');
  return { href: url.toString(), title: recipe.title };
}
