/// <reference types="vitest" />
import {
  getRequesterKey,
  getRequesterIp,
  hasAcceptableContentLength,
  isSameOriginRequest,
  readBytesWithSizeLimit,
  readWithSizeLimit,
  validateWebhookUrl,
} from '../src/lib/api-utils';

function makeReader(chunks: Uint8Array[]) {
  let i = 0;
  return {
    read: async () => {
      if (i >= chunks.length) return { done: true, value: undefined };
      const value = chunks[i++];
      return { done: false, value };
    },
  };
}

describe('adversarial checks', () => {
  test('readWithSizeLimit throws on oversized payload', async () => {
    const chunk = new Uint8Array(1024); // 1KB
    const chunks = [chunk, chunk, chunk]; // 3KB total
    const req: any = {
      body: {
        getReader: () => makeReader(chunks),
      },
    };

    await expect(readWithSizeLimit(req as Request, 1024)).rejects.toThrow(/maximum size/);
  });

  test('isSameOriginRequest detects cross-origin correctly', () => {
    const req: any = {
      url: 'https://ruckingrevolution.org/api/newsletter',
      headers: {
        get: (k: string) => (k === 'origin' ? 'https://evil.com' : null),
      },
    };

    expect(isSameOriginRequest(req as unknown as Request)).toBe(false);

    const okReq: any = {
      headers: {
        get: (k: string) => (k === 'origin' ? 'https://ruckingrevolution.org' : null),
      },
      url: 'https://ruckingrevolution.org/api/newsletter',
    };

    expect(isSameOriginRequest(okReq as unknown as Request)).toBe(true);
  });

  test('validateWebhookUrl rejects non-https and private addresses', () => {
    expect(validateWebhookUrl('http://example.com/webhook')).toBe(false);
    expect(validateWebhookUrl('https://127.0.0.1/hook')).toBe(false);
    expect(validateWebhookUrl('https://127.12.34.56/hook')).toBe(false);
    expect(validateWebhookUrl('https://localhost/hook')).toBe(false);
    expect(validateWebhookUrl('https://169.254.169.254/latest/meta-data')).toBe(false);
    expect(validateWebhookUrl('https://[::1]/hook')).toBe(false);
    expect(validateWebhookUrl('https://[fd00::1]/hook')).toBe(false);
    expect(validateWebhookUrl('https://fcdn.example.com/hook')).toBe(true);
    expect(validateWebhookUrl('https://api.example.com/hook')).toBe(true);
  });

  test('readBytesWithSizeLimit throws on oversized streamed payload', async () => {
    const chunk = new Uint8Array(2048);
    const req: any = {
      body: {
        getReader: () => makeReader([chunk, chunk]),
      },
    };

    await expect(readBytesWithSizeLimit(req as Request, 3072)).rejects.toThrow(/maximum size/);
  });

  test('getRequesterIp returns only the forwarded IP, not rate-limit key material', () => {
    const req = new Request('https://ruckingrevolution.org/api/newsletter', {
      headers: {
        'x-forwarded-for': '203.0.113.7, 10.0.0.1',
        'user-agent': 'test-agent',
      },
    });

    expect(getRequesterIp(req)).toBe('203.0.113.7');
  });

  test('getRequesterKey hashes requester material instead of exposing raw IP or user-agent', () => {
    const req = new Request('https://ruckingrevolution.org/api/newsletter', {
      headers: {
        'x-forwarded-for': '203.0.113.99',
        'user-agent': 'privacy-test-agent',
      },
    });

    const requesterKey = getRequesterKey(req);

    expect(requesterKey).toMatch(/^rk_[a-f0-9]{32}$/);
    expect(requesterKey).not.toContain('203.0.113.99');
    expect(requesterKey).not.toContain('privacy-test-agent');
    expect(getRequesterKey(req)).toBe(requesterKey);
  });

  test('hasAcceptableContentLength rejects oversized and malformed lengths', () => {
    expect(
      hasAcceptableContentLength(
        new Request('https://ruckingrevolution.org/api/aar', {
          headers: { 'content-length': '32769' },
        }),
        32768,
      ),
    ).toBe(false);
    expect(
      hasAcceptableContentLength(
        new Request('https://ruckingrevolution.org/api/aar', {
          headers: { 'content-length': 'abc' },
        }),
        32768,
      ),
    ).toBe(false);
  });
});
