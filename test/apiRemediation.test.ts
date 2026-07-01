/// <reference types="vitest" />
import { vi } from 'vitest';
import { POST as newsletterPost } from '../src/pages/api/newsletter';
import { POST as workoutPost } from '../src/pages/api/workout-generator';
import { POST as aarPost } from '../src/pages/api/aar';

const sameOrigin = 'https://ruckingrevolution.org';

function callPost(handler: typeof newsletterPost, request: Request) {
  return handler({ request } as any);
}

function jsonRequest(path: string, body: Record<string, unknown>, headers: HeadersInit = {}) {
  return new Request(`${sameOrigin}${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': `203.0.113.${Math.floor(Math.random() * 100) + 1}`,
      'user-agent': `api-remediation-${Math.random()}`,
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

function restoreEnv(original: Record<string, string | undefined>) {
  for (const [key, value] of Object.entries(original)) {
    if (typeof value === 'string') {
      process.env[key] = value;
    } else {
      delete process.env[key];
    }
  }
}

describe('API remediation gates', () => {
  test('newsletter blocks headerless POST before validation or rate limiting', async () => {
    const response = await callPost(
      newsletterPost,
      jsonRequest('/api/newsletter', { email: 'test@example.com' }),
    );
    const body = await response.json();

    expect(response.status).toBe(403);
    expect(body.success).toBe(false);
  });

  test('newsletter accepts same-origin valid JSON when integrations are not configured', async () => {
    const original = {
      NEWSLETTER_WEBHOOK_URL: process.env.NEWSLETTER_WEBHOOK_URL,
      NEWSLETTER_TURNSTILE_SITE_KEY: process.env.NEWSLETTER_TURNSTILE_SITE_KEY,
      NEWSLETTER_TURNSTILE_SECRET_KEY: process.env.NEWSLETTER_TURNSTILE_SECRET_KEY,
    };

    try {
      delete process.env.NEWSLETTER_WEBHOOK_URL;
      delete process.env.NEWSLETTER_TURNSTILE_SITE_KEY;
      delete process.env.NEWSLETTER_TURNSTILE_SECRET_KEY;

      const response = await callPost(
        newsletterPost,
        jsonRequest('/api/newsletter', { email: 'same-origin@example.com' }, { origin: sameOrigin }),
      );
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
    } finally {
      restoreEnv(original);
    }
  });

  test('newsletter returns field-level validation for parsed invalid email JSON', async () => {
    const original = {
      NEWSLETTER_WEBHOOK_URL: process.env.NEWSLETTER_WEBHOOK_URL,
      NEWSLETTER_TURNSTILE_SITE_KEY: process.env.NEWSLETTER_TURNSTILE_SITE_KEY,
      NEWSLETTER_TURNSTILE_SECRET_KEY: process.env.NEWSLETTER_TURNSTILE_SECRET_KEY,
    };

    try {
      delete process.env.NEWSLETTER_WEBHOOK_URL;
      delete process.env.NEWSLETTER_TURNSTILE_SITE_KEY;
      delete process.env.NEWSLETTER_TURNSTILE_SECRET_KEY;

      const response = await callPost(
        newsletterPost,
        jsonRequest('/api/newsletter', { email: 'not-an-email' }, { origin: sameOrigin }),
      );
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body).toEqual({
        success: false,
        error: 'A valid email address is required.',
      });
    } finally {
      restoreEnv(original);
    }
  });

  test('newsletter sanitizes names and does not log submitted email on success', async () => {
    const original = {
      NEWSLETTER_WEBHOOK_URL: process.env.NEWSLETTER_WEBHOOK_URL,
      NEWSLETTER_TURNSTILE_SITE_KEY: process.env.NEWSLETTER_TURNSTILE_SITE_KEY,
      NEWSLETTER_TURNSTILE_SECRET_KEY: process.env.NEWSLETTER_TURNSTILE_SECRET_KEY,
    };
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 200 }));
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    try {
      process.env.NEWSLETTER_WEBHOOK_URL = 'https://hooks.example.com/newsletter';
      delete process.env.NEWSLETTER_TURNSTILE_SITE_KEY;
      delete process.env.NEWSLETTER_TURNSTILE_SECRET_KEY;

      const response = await callPost(
        newsletterPost,
        jsonRequest(
          '/api/newsletter',
          { email: 'pii@example.com', name: '<strong>Ada</strong>\x00<script>alert(1)</script>' },
          { origin: sameOrigin },
        ),
      );

      expect(response.status).toBe(200);
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      const upstreamBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
      expect(upstreamBody.name).toBe('Ada');

      const logs = logSpy.mock.calls.flat().join('\n');
      expect(logs).not.toContain('pii@example.com');
    } finally {
      fetchSpy.mockRestore();
      logSpy.mockRestore();
      restoreEnv(original);
    }
  });

  test('workout generator blocks headerless POST', async () => {
    const response = await callPost(
      workoutPost,
      jsonRequest('/api/workout-generator', { difficulty: 'beginner' }),
    );
    const body = await response.json();

    expect(response.status).toBe(403);
    expect(body.success).toBe(false);
  });

  test('workout generator accepts same-origin valid JSON', async () => {
    const response = await callPost(
      workoutPost,
      jsonRequest('/api/workout-generator', { difficulty: 'beginner' }, { origin: sameOrigin }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.workout).toBeDefined();
  });

  test('AAR rejects oversized streamed bodies without relying on content-length', async () => {
    const original = {
      AAR_PUBLIC_SUBMISSIONS_ENABLED: process.env.AAR_PUBLIC_SUBMISSIONS_ENABLED,
      AAR_SUBMISSIONS_WEBHOOK_URL: process.env.AAR_SUBMISSIONS_WEBHOOK_URL,
      AAR_TURNSTILE_SITE_KEY: process.env.AAR_TURNSTILE_SITE_KEY,
      AAR_TURNSTILE_SECRET_KEY: process.env.AAR_TURNSTILE_SECRET_KEY,
    };

    try {
      process.env.AAR_PUBLIC_SUBMISSIONS_ENABLED = 'true';
      process.env.AAR_SUBMISSIONS_WEBHOOK_URL = 'https://hooks.example.com/aar';
      process.env.AAR_TURNSTILE_SITE_KEY = 'site-key';
      process.env.AAR_TURNSTILE_SECRET_KEY = 'secret-key';

      const oversized = `eventName=${'x'.repeat(40 * 1024)}`;
      const response = await callPost(
        aarPost,
        new Request(`${sameOrigin}/api/aar`, {
          method: 'POST',
          headers: {
            origin: sameOrigin,
            'content-type': 'application/x-www-form-urlencoded',
            'x-forwarded-for': '203.0.113.201',
            'user-agent': 'aar-oversized-test',
          },
          body: oversized,
        }),
      );
      const body = await response.json();

      expect(response.status).toBe(413);
      expect(body.success).toBe(false);
    } finally {
      restoreEnv(original);
    }
  });
});
