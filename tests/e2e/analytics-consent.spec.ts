import { test, expect, type Page } from '@playwright/test';

// Google Analytics loading rules (src/components/ConsentDefaults.astro). Cloudflare's country lookup
// and Google's consent API are mocked, and every request to another host is blocked.
const GRANTED = 1;
const DENIED = 2;
const NOT_APPLICABLE = 3;

type Lookup = { loc: string } | 'missing' | 'network error' | 'hangs';

async function open(page: Page, opts: { lookup: Lookup; consent?: number; gpc?: boolean }) {
  const seen = { analytics: 0, lookups: 0, errors: [] as string[] };
  page.on('pageerror', (err) => seen.errors.push(err.message));

  await page.route((url) => !['127.0.0.1', 'localhost'].includes(url.hostname), (route) => {
    if (route.request().url().includes('googletagmanager.com/gtag/js')) seen.analytics++;
    return route.abort();
  });
  await page.route('**/cdn-cgi/trace', (route) => {
    seen.lookups++;
    if (opts.lookup === 'hangs') return;
    if (opts.lookup === 'network error') return route.abort();
    if (opts.lookup === 'missing') return route.fulfill({ status: 404, contentType: 'text/html', body: 'loc=US' });
    return route.fulfill({ contentType: 'text/plain', body: `fl=1\nip=192.0.2.1\nloc=${opts.lookup.loc}\ntls=TLSv1.3\n` });
  });

  await page.addInitScript(({ consent, gpc }) => {
    const w = window as any;
    w.consentCallbacks = 0;
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: gpc, configurable: true });
    w.googlefc = {
      callbackQueue: {
        push(item: any) {
          w.consentCallbacks++;
          if (consent === undefined) return; // Google never answers
          item.CONSENT_MODE_DATA_READY();
          item.CONSENT_MODE_DATA_READY(); // a second answer must not load Analytics twice
        },
      },
      getGoogleConsentModeValues: () => ({ analyticsStoragePurposeConsentStatus: consent }),
    };
  }, { consent: opts.consent, gpc: opts.gpc ?? false });

  await page.goto('/');
  return seen;
}

const askedGoogle = (page: Page) => page.evaluate(() => (window as any).consentCallbacks as number);

async function expectLoadedOnce(page: Page, seen: { analytics: number; errors: string[] }) {
  await expect.poll(() => seen.analytics, { timeout: 10_000 }).toBe(1);
  await page.waitForTimeout(500);
  expect(seen.analytics).toBe(1);
  expect(seen.errors).toEqual([]);
}

/** Waits until the loader has asked Google for consent, then checks Analytics stayed away. */
async function expectNotLoaded(page: Page, seen: { analytics: number; errors: string[] }) {
  await expect.poll(() => askedGoogle(page), { timeout: 10_000 }).toBe(1);
  await page.waitForTimeout(500);
  expect(seen.analytics).toBe(0);
  await page.evaluate(() => (window as any).gtag('event', 'test_event'));
  expect(seen.errors).toEqual([]);
}

test.describe('Google Analytics loading', () => {
  test('United States: loads without waiting for Google consent', async ({ page }) => {
    const seen = await open(page, { lookup: { loc: 'US' } });
    await expectLoadedOnce(page, seen);
    expect(await askedGoogle(page)).toBe(0);
  });

  test('Germany, consent granted: loads once', async ({ page }) => {
    await expectLoadedOnce(page, await open(page, { lookup: { loc: 'DE' }, consent: GRANTED }));
  });

  test('Germany, consent not applicable: loads once', async ({ page }) => {
    await expectLoadedOnce(page, await open(page, { lookup: { loc: 'DE' }, consent: NOT_APPLICABLE }));
  });

  for (const [name, consent] of [['unknown', 0], ['denied', DENIED], ['not configured', 4]] as const) {
    test(`Germany, consent ${name}: does not load`, async ({ page }) => {
      await expectNotLoaded(page, await open(page, { lookup: { loc: 'DE' }, consent }));
    });
  }

  test('Germany, Google never answers: does not load', async ({ page }) => {
    await expectNotLoaded(page, await open(page, { lookup: { loc: 'DE' } }));
  });

  for (const lookup of ['missing', 'network error', 'hangs', { loc: 'XX' }, { loc: 'T1' }] as Lookup[]) {
    const name = typeof lookup === 'string' ? lookup : lookup.loc;
    test(`country lookup ${name}: does not load without consent`, async ({ page }) => {
      await expectNotLoaded(page, await open(page, { lookup }));
    });
  }

  test('country lookup missing, consent granted: loads once', async ({ page }) => {
    await expectLoadedOnce(page, await open(page, { lookup: 'missing', consent: GRANTED }));
  });

  test('Global Privacy Control: never loads, and signals are denied', async ({ page }) => {
    const seen = await open(page, { lookup: { loc: 'US' }, consent: GRANTED, gpc: true });
    await page.waitForTimeout(5_000); // longer than any site's idle delay
    expect(seen).toEqual({ analytics: 0, lookups: 0, errors: [] });
    expect(await askedGoogle(page)).toBe(0);

    const state = await page.evaluate(() => {
      const w = window as any;
      w.gtag('event', 'test_event');
      const update = w.dataLayer.map((a: any) => Array.from(a)).find((a: any) => a[0] === 'consent' && a[1] === 'update');
      return { update: update?.[2], nonPersonalised: w.adsbygoogle?.requestNonPersonalizedAds };
    });
    expect(state).toEqual({
      update: { ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' },
      nonPersonalised: 1,
    });
  });
});
