import { test, expect } from '@playwright/test';
import siteConfig from '../../src/site.config';
import { presetPath } from '../../src/lib/presets';
import { PRESETS } from '../../src/data/presets';
import { tempLandingSlug } from '../../src/lib/temp-landings';
import { localizedPath } from '../../src/i18n/utils';

// Runs against the built site served by `wrangler dev` (playwright.urls.config.ts), because the
// trailing-slash behaviour lives in Cloudflare's asset handling and public/_redirects, which
// `astro dev` does not apply. Run with `npm run test:urls`.

const PERMANENT = [301, 308];

async function sitemapPaths(request: import('@playwright/test').APIRequestContext): Promise<string[]> {
  const res = await request.get('/sitemap.xml', { maxRedirects: 0 });
  expect(res.status()).toBe(200);
  const locs = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.length).toBeGreaterThan(0);
  for (const loc of locs) expect(loc.startsWith(siteConfig.domain)).toBe(true);
  return locs.map((loc) => loc.slice(siteConfig.domain.length) || '/');
}

test('every sitemap URL answers 200 without a redirect and canonicals to itself', async ({ request }) => {
  const paths = await sitemapPaths(request);
  // One sequential fetch per sitemap URL (360+ now): the default 30 s budget is too tight on a loaded
  // machine. Every URL is still checked; only the time allowed grows with the URL count.
  test.setTimeout(Math.max(30_000, paths.length * 500));
  const failures: string[] = [];
  for (const path of paths) {
    const res = await request.get(path, { maxRedirects: 0 });
    if (res.status() !== 200) {
      failures.push(`${path}: ${res.status()} ${res.headers()['location'] ?? ''}`);
      continue;
    }
    const canonical = (await res.text()).match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== `${siteConfig.domain}${path}`) failures.push(`${path}: canonical ${canonical}`);
  }
  expect(failures).toEqual([]);
});

test('no sitemap URL ends in a slash, except the root', async ({ request }) => {
  const paths = await sitemapPaths(request);
  expect(paths.filter((p) => p !== '/' && p.endsWith('/'))).toEqual([]);
});

const SLASHED_SAMPLES = [
  '/presets',
  presetPath(PRESETS[0].slug),
  localizedPath('de', '/chart'),
  localizedPath('fr', '/'),
  tempLandingSlug(350),
];

for (const path of SLASHED_SAMPLES) {
  test(`${path}/ permanently redirects once to ${path}`, async ({ request, baseURL }) => {
    const res = await request.get(`${path}/`, { maxRedirects: 0 });
    expect(PERMANENT).toContain(res.status());
    const location = new URL(res.headers()['location'], baseURL).pathname;
    expect(location).toBe(path);
    const target = await request.get(location, { maxRedirects: 0 });
    expect(target.status()).toBe(200);
  });
}

test('query strings survive the slash redirect', async ({ request, baseURL }) => {
  const res = await request.get('/frozen/?food=pizza', { maxRedirects: 0 });
  expect(PERMANENT).toContain(res.status());
  const location = new URL(res.headers()['location'], baseURL);
  expect(location.pathname + location.search).toBe('/frozen?food=pizza');
});

// Cloudflare dashboard settings (Always Use HTTPS + the www → apex redirect rule) live outside the repo,
// so these hit the live site. Each http URL must take exactly one 301 to the https apex, same path.
const HTTP_SAMPLES = [
  'http://airfryertoolkit.com/',
  'http://airfryertoolkit.com/presets',
  'http://www.airfryertoolkit.com/',
  'http://www.airfryertoolkit.com/de/presets',
];

test.describe('live http → https apex', () => {
  test.beforeAll(async ({ request }) => {
    const online = await request
      .head(`${siteConfig.domain}/robots.txt`, { maxRedirects: 0, timeout: 10_000 })
      .then(() => true, () => false);
    test.skip(!online, `${siteConfig.domain} is unreachable (offline?): live http → https checks skipped`);
  });

  for (const url of HTTP_SAMPLES) {
    test(`${url} answers one 301 to the https apex, then 200`, async ({ request }) => {
      const res = await request.get(url, { maxRedirects: 0 });
      expect(res.status()).toBe(301);
      const location = res.headers()['location'];
      expect(location).toBe(`${siteConfig.domain}${new URL(url).pathname}`);
      const target = await request.get(location, { maxRedirects: 0 });
      expect(target.status()).toBe(200);
    });
  }
});

// public/_redirects turns "/x/" into "/x" (308). A doubled leading slash must never turn that
// into a protocol-relative "//host" Location that sends visitors to another site. Ported from
// imagetoolkit (security audit 2026-12-06: the lead was ruled out; this keeps it covered).
test('the slash redirect never leaves this site', async ({ request }, testInfo) => {
  const origin = new URL(String(testInfo.project.use.baseURL)).origin;
  for (const path of ['//evil.example/', '///evil.example/', '/%2Fevil.example/', '/%5Cevil.example/', '//evil.example/a/']) {
    const res = await request.get(origin + path, { maxRedirects: 0 });
    const to = res.headers()['location'];
    if (to) expect(new URL(to, origin + '/').origin, path + ' -> ' + to).toBe(origin);
  }
});

// src/pages/[locale]/ (code review AFK-3): the rendered-on-request routes match any first segment, so only
// es/pt/fr/de may answer; /en/… (the English page lives unprefixed) and anything else must be a 404.
for (const path of ['/en/preheat', '/xx/preheat', '/en/model-max-temp', '/cosori/model-max-temp']) {
  test(`${path} is a 404, not a page`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status()).toBe(404);
    const html = await res.text();
    expect(html).toContain("Page Not Found");
    expect(html).not.toContain("rel=\"canonical\"");
  });
}
for (const path of ['/de/preheat', '/fr/model-max-temp']) {
  test(`${path} still renders in its locale`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain(`<html lang="${path.split('/')[1]}"`);
  });
}
