import { test, expect, type Page } from '@playwright/test';

// The contact page's own handling of /api/contact replies (code review AFK-4 and AFK-5, 2026-12-08).
// The API is routed in the browser, so nothing is sent and no Turnstile check runs.

async function fillForm(page: Page) {
  await page.route('**/challenges.cloudflare.com/**', (r) => r.abort());
  await page.goto('/contact');
  await page.fill('#cf-name', 'Test');
  await page.fill('#cf-email', 'test@example.test');
  const subject = page.locator('#cf-subject');
  if ((await subject.evaluate((el) => el.tagName)) === 'SELECT') {
    await subject.selectOption({ index: 1 });
  } else {
    await subject.fill('Test');
  }
  await page.fill('#cf-message', 'A test message long enough for any length check.');
  // Stand in for the Turnstile widget's token field.
  await page.evaluate(() => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'cf-turnstile-response';
    input.value = 'test-token';
    document.getElementById('contact-form')!.appendChild(input);
  });
}

test('a non-JSON error reply shows the generic message, not a parser error (AFK-4)', async ({ page }) => {
  await page.route('**/api/contact', (r) => r.fulfill({ status: 502, contentType: 'text/html', body: '<!doctype html><title>502</title>Bad gateway' }));
  await fillForm(page);
  const generic = (await page.locator('#form-error').textContent())!.trim();
  await page.click('#submit-btn');
  const error = page.locator('#form-error');
  await expect(error).toBeVisible();
  await expect(error).toHaveText(generic);
  await expect(error).not.toContainText(/Unexpected token|JSON/);
  // AFK-5: the message is announced.
  await expect(error).toHaveAttribute('role', 'alert');
  await expect(page.locator('#submit-btn')).toBeEnabled();
});

test('a JSON error reply still shows the server message', async ({ page }) => {
  await page.route('**/api/contact', (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'Please enter a valid email.' }) }));
  await fillForm(page);
  const generic = (await page.locator('#form-error').textContent())!.trim();
  await page.click('#submit-btn');
  const error = page.locator('#form-error');
  await expect(error).toBeVisible();
  // Sites that translate the form show their own generic text instead of the API's English message.
  await expect(error).toHaveText(new RegExp(`^(Please enter a valid email\\.|${generic.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})$`));
});

test('success is announced and takes focus (AFK-5)', async ({ page }) => {
  await page.route('**/api/contact', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) }));
  await fillForm(page);
  await page.click('#submit-btn');
  const banner = page.locator('#success-banner');
  await expect(banner).toBeVisible();
  await expect(banner).toHaveAttribute('role', 'status');
  await expect(banner).toBeFocused();
});
