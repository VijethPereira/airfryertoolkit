import { test, expect } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';

// Runs against the built Worker under wrangler dev (playwright.urls.config.ts): npm run test:urls.
// Every token here is fake, so nothing is ever sent.

const ORIGIN = 'http://127.0.0.1:8788';
const VALID = { name: 'Test', email: 'test@example.com', subject: 'Other', message: 'Hello', turnstileToken: 'x' };

function post(request: APIRequestContext, data: unknown, headers: Record<string, string> = {}) {
  return request.post('/api/contact', {
    data: typeof data === 'string' ? Buffer.from(data) : Buffer.from(JSON.stringify(data)),
    headers: { 'Content-Type': 'application/json', Origin: ORIGIN, ...headers },
  });
}

test.describe('/api/contact', () => {
  test('refuses other origins, missing origins and non-JSON bodies', async ({ request }) => {
    expect((await post(request, VALID, { Origin: 'https://evil.example' })).status()).toBe(403);
    expect((await post(request, VALID, { Origin: 'null' })).status()).toBe(403);
    expect((await post(request, VALID, { 'Content-Type': 'text/plain' })).status()).toBe(415);
  });

  test('answers malformed input with a 4xx, never a 500', async ({ request }) => {
    for (const body of ['x', '', 'null', '[]', '"a"', '1', '{}']) {
      expect((await post(request, body)).status(), body).toBe(400);
    }
    for (const bad of [{ name: 1 }, { email: {} }, { message: ['a'] }, { subject: {} }, { turnstileToken: null }, { name: '   ' }]) {
      expect((await post(request, { ...VALID, ...bad })).status(), JSON.stringify(bad)).toBe(400);
    }
  });

  test('enforces length limits', async ({ request }) => {
    for (const bad of [{ name: 'a'.repeat(201) }, { subject: 'a'.repeat(201) }, { message: 'a'.repeat(5001) }, { turnstileToken: 'a'.repeat(2049) }]) {
      expect((await post(request, { ...VALID, ...bad })).status()).toBe(400);
    }
    expect((await post(request, { ...VALID, message: 'a'.repeat(40_000) })).status()).toBe(413);
  });

  test('rejects addresses that could inject headers or extra recipients', async ({ request }) => {
    for (const email of ['a', 'a@b', 'a@b.co\r\nBcc: c@d.co', 'a@b.co,c@d.co', 'A <a@b.co>', 'a@b.co;c@d.co', 'a@b.co\x00', '"x"@b.co']) {
      expect((await post(request, { ...VALID, email })).status(), email).toBe(400);
    }
  });

  test('a full-length message in a non-Latin script passes validation', async ({ request }) => {
    // Anything past validation answers 503 (no Turnstile secret) or 403 (token refused).
    const res = await post(request, { ...VALID, message: 'न'.repeat(5000) });
    expect([403, 503]).toContain(res.status());
  });

  test('never sends without a verified Turnstile token', async ({ request }) => {
    const res = await post(request, VALID);
    expect([403, 503]).toContain(res.status());
    expect(await res.json()).not.toHaveProperty('ok');
  });

  test('sends security headers and no CORS headers', async ({ request }) => {
    const h = (await post(request, '{}')).headers();
    expect(h['cache-control']).toBe('no-store');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['strict-transport-security']).toContain('max-age=31536000');
    expect(h['content-security-policy']).toContain("default-src 'none'");
    expect(h['access-control-allow-origin']).toBeUndefined();
  });
});
