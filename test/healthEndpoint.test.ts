/// <reference types="vitest" />
import { validateWebhookUrl } from '../src/lib/api-utils';
import { GET } from '../src/pages/api/health';

async function callHealth(headers?: HeadersInit) {
  return GET({
    request: new Request('https://ruckingrevolution.org/api/health', { headers }),
  } as any);
}

describe('/api/health', () => {
  test('does not expose internal checks when HEALTH_CHECK_SECRET is unset', async () => {
    const originalSecret = process.env.HEALTH_CHECK_SECRET;
    delete process.env.HEALTH_CHECK_SECRET;

    try {
      const response = await callHealth({ 'x-vercel-protection-key': '' });
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.status).toBe('ok');
      expect(body.checks).toBeUndefined();
    } finally {
      if (originalSecret) {
        process.env.HEALTH_CHECK_SECRET = originalSecret;
      }
    }
  });

  test('exposes internal checks only with the configured secret', async () => {
    const originalSecret = process.env.HEALTH_CHECK_SECRET;
    process.env.HEALTH_CHECK_SECRET = 'test-secret';

    try {
      const denied = await callHealth({ Authorization: 'Bearer wrong' });
      const deniedBody = await denied.json();
      expect(deniedBody.checks).toBeUndefined();

      const allowed = await callHealth({ Authorization: 'Bearer test-secret' });
      const allowedBody = await allowed.json();
      expect(allowedBody.checks).toBeDefined();
      expect(allowedBody.checks.newsletter).toBeDefined();
    } finally {
      if (originalSecret) {
        process.env.HEALTH_CHECK_SECRET = originalSecret;
      } else {
        delete process.env.HEALTH_CHECK_SECRET;
      }
    }
  });
});

describe('webhook URL validation', () => {
  test('allows https public webhook URLs and rejects local or insecure URLs', () => {
    expect(validateWebhookUrl('https://hooks.example.com/newsletter')).toBe(true);
    expect(validateWebhookUrl('http://hooks.example.com/newsletter')).toBe(false);
    expect(validateWebhookUrl('https://localhost/newsletter')).toBe(false);
    expect(validateWebhookUrl('https://127.0.0.1/newsletter')).toBe(false);
  });
});
