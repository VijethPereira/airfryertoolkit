import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { EmailMessage } from 'cloudflare:email';
import { createMimeMessage, Mailbox } from 'mimetext';

const SENDER = 'contact@airfryertoolkit.com';
const RECIPIENT = 'pereiravijeth@gmail.com';
const MAX_PER_HOUR = 5;
// Roomy enough for a 5000-character message in any script (up to 4 bytes a character in UTF-8).
const MAX_BODY_BYTES = 32 * 1024;
// An oversized body is read to its end and thrown away up to here, then cut off.
const MAX_DRAIN_BYTES = 1024 * 1024;
// Must match data-action on the widget in src/pages/contact.astro.
const TURNSTILE_ACTION = 'turnstile-spin-v1';
// RATE_KV is shared with quickmeasuretool, so every key carries this site's prefix.
const KV_PREFIX = 'afk:';

// One plain address only: no list separators, quotes or brackets that could add Reply-To recipients.
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:".]{2,}$/;

// Strip line breaks and control characters so free-text fields can't inject extra MIME headers.
const clean = (s: string) => s.replace(/[\x00-\x1f\x7f-\x9f\p{Zl}\p{Zp}]+/gu, ' ').trim();
// The message keeps its line breaks and tabs, and loses every other control character.
const cleanMessage = (s: string) =>
  s.replace(/\r\n?/g, '\n').replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]+/g, '').trim();

export const POST: APIRoute = async ({ request }) => {
  // Read (capped) before any rejection: wrangler dev 4.124 crashes when a POST is answered unread.
  const raw = await readBounded(request, MAX_BODY_BYTES);

  // Same-origin JSON only. Other sites, plain HTML forms and no-CORS requests stop here.
  if (request.headers.get('origin') !== new URL(request.url).origin) return json({ error: 'Forbidden' }, 403);
  const contentType = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') return json({ error: 'Unsupported content type' }, 415);
  if (raw === null) return json({ error: 'Too long' }, 413);

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const client = clientKey(ip);

  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return json({ error: 'Bad request' }, 400); }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return json({ error: 'Bad request' }, 400);

  const { name, email, subject = '', message, turnstileToken } = parsed as Record<string, unknown>;
  if (typeof name !== 'string' || typeof email !== 'string' || typeof subject !== 'string' ||
      typeof message !== 'string' || typeof turnstileToken !== 'string') {
    return json({ error: 'Missing fields' }, 400);
  }
  if (name.length > 200 || email.length > 200 || subject.length > 200 || message.length > 5000 ||
      turnstileToken.length > 2048) {
    return json({ error: 'Too long' }, 400);
  }
  const fields = { name: clean(name), email: email.trim(), subject: clean(subject), message: cleanMessage(message) };
  if (!fields.name || !fields.email || !fields.message || !turnstileToken) return json({ error: 'Missing fields' }, 400);
  if (!EMAIL_RE.test(fields.email) || clean(fields.email) !== fields.email) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  // Verify Turnstile server-side. Without the secret nothing can be verified, so nothing is sent.
  if (!env.TURNSTILE_SECRET) return json({ error: 'Contact form unavailable' }, 503);
  let verified = false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: turnstileToken, remoteip: ip }),
      signal: AbortSignal.timeout(5000),
    });
    const outcome = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    verified = turnstileOk(outcome, env.TURNSTILE_SECRET, new URL(request.url).hostname);
  } catch {
    return json({ error: 'CAPTCHA check unavailable. Please retry.' }, 502);
  }
  if (!verified) return json({ error: 'CAPTCHA failed. Please retry.' }, 403);

  // Hourly limit, counted only for verified visitors so junk can't use up the daily KV writes.
  // Skipped when KV is unbound or down: Turnstile still applies.
  if (env.RATE_KV) {
    const key = `${KV_PREFIX}rl:${client}`;
    try {
      const count = parseInt((await env.RATE_KV.get(key)) ?? '0', 10);
      if (count >= MAX_PER_HOUR) return json({ error: 'Too many requests. Try again later.' }, 429);
      await env.RATE_KV.put(key, String(count + 1), { expirationTtl: 3600 });
    } catch { /* KV unavailable */ }
  }

  // Send directly through Cloudflare Email Routing — avoids relying on a
  // third-party relay that may block/flag Workers' egress IPs.
  try {
    const mime = createMimeMessage();
    mime.setSender({ name: 'Air Fryer Toolkit Contact Form', addr: SENDER });
    mime.setRecipient(RECIPIENT);
    mime.setHeader('Reply-To', new Mailbox({ addr: fields.email }));
    mime.setSubject(`Air Fryer Toolkit Contact — ${fields.subject || 'General'}`);
    mime.addMessage({
      contentType: 'text/plain',
      data: `Name: ${fields.name}\nEmail: ${fields.email}\nSubject: ${fields.subject || '—'}\n\n${fields.message}`,
    });
    await env.EMAIL.send(new EmailMessage(SENDER, RECIPIENT, mime.asRaw()));
    return json({ ok: true });
  } catch {
    return json({ error: 'Delivery failed' }, 502);
  }
};

// Turnstile must have been solved on this site's own page for this form: a token minted on
// another hostname, or for another widget action, is refused. Cloudflare's always-pass test
// secrets (1x/2x/3x000...AA) report a placeholder hostname, so those skip the two checks.
const TURNSTILE_TEST_SECRET = /^[123]x0{33}AA$/;
function turnstileOk(
  outcome: { success?: boolean; hostname?: string; action?: string },
  secret: string,
  hostname: string,
): boolean {
  if (outcome.success !== true) return false;
  if (TURNSTILE_TEST_SECRET.test(secret)) return true;
  return outcome.hostname === hostname && outcome.action === TURNSTILE_ACTION;
}

// Rate-limit key. One IPv6 customer usually controls a whole /64, so those count as one client.
function clientKey(ip: string): string {
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip.split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - left.length - right.length);
  return [...left, ...Array<string>(zeros).fill('0'), ...right].slice(0, 4).join(':');
}

// Reads the body, keeping at most maxBytes (null past that), whatever Content-Length claimed.
async function readBounded(request: Request, maxBytes: number): Promise<string | null> {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return total > maxBytes ? null : text + decoder.decode();
    total += value.byteLength;
    if (total > MAX_DRAIN_BYTES) {
      await reader.cancel();
      return null;
    }
    if (total <= maxBytes) text += decoder.decode(value, { stream: true });
  }
}

function json(obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    },
  });
}
