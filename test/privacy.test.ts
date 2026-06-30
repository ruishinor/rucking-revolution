/// <reference types="vitest" />
import {
  PRIVACY_CLIENT_COOKIE_NAMES,
  PRIVACY_CLIENT_STORAGE_KEYS,
  createPrivacyErasurePackage,
  createPrivacyExportPackage,
} from '../src/lib/privacy';
import { POST as exportPost } from '../src/pages/api/privacy/export';
import { POST as erasurePost } from '../src/pages/api/privacy/erasure';

const sameOrigin = 'https://ruckingrevolution.org';

function callPost(handler: typeof exportPost, request: Request) {
  return handler({ request } as any);
}

function privacyRequest(path: string, body: Record<string, unknown>, headers: HeadersInit = {}) {
  return new Request(`${sameOrigin}${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

describe('privacy rights mechanics', () => {
  test('privacy helpers enumerate known client-side state keys', () => {
    expect(PRIVACY_CLIENT_STORAGE_KEYS).toEqual([
      'theme',
      'cookie_consent',
      'cookie_consent_timestamp',
      'cookie_preferences',
    ]);
    expect(PRIVACY_CLIENT_COOKIE_NAMES).toEqual([
      'cookie_consent',
      'cookie_consent_timestamp',
      'cookie_preferences',
    ]);
  });

  test('export package keeps only known client-side keys', () => {
    const pkg = createPrivacyExportPackage({
      localStorage: {
        theme: 'dark',
        cookie_preferences: '{"essential":true,"analytics":false,"marketing":false}',
        unrelated_tracking_id: 'do-not-export',
      },
      cookies: {
        cookie_consent: 'accepted',
        cookie_preferences: '{"essential":true,"analytics":false,"marketing":false}',
        _ga: 'do-not-export',
      },
    });

    expect(pkg.supportEmail).toBe('info@ruckingrevolution.org');
    expect(pkg.data.localStorage).toEqual({
      theme: 'dark',
      cookie_preferences: '{"essential":true,"analytics":false,"marketing":false}',
    });
    expect(pkg.data.cookies).toEqual({
      cookie_consent: 'accepted',
      cookie_preferences: '{"essential":true,"analytics":false,"marketing":false}',
    });
  });

  test('erasure package includes client-side deletion instructions and HITL server review', () => {
    const pkg = createPrivacyErasurePackage();

    expect(pkg.clientSideDeletion.localStorageKeys).toContain('theme');
    expect(pkg.serverSideRecords.status).toBe('human_review_required');
  });

  test('privacy export blocks headerless POST', async () => {
    const response = await callPost(
      exportPost,
      privacyRequest('/api/privacy/export', { localStorage: { theme: 'dark' } }),
    );

    expect(response.status).toBe(403);
  });

  test('privacy export returns machine-readable minimized JSON for same-origin POST', async () => {
    const response = await callPost(
      exportPost,
      privacyRequest(
        '/api/privacy/export',
        { localStorage: { theme: 'light', unknown: 'ignored' } },
        { origin: sameOrigin },
      ),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.export.data.localStorage).toEqual({ theme: 'light' });
  });

  test('privacy erasure blocks headerless POST and requires confirmation', async () => {
    const headerless = await callPost(
      erasurePost,
      privacyRequest('/api/privacy/erasure', { confirm: true }),
    );
    expect(headerless.status).toBe(403);

    const missingConfirmation = await callPost(
      erasurePost,
      privacyRequest('/api/privacy/erasure', {}, { origin: sameOrigin }),
    );
    expect(missingConfirmation.status).toBe(400);
  });

  test('privacy erasure returns deletion instructions for same-origin confirmed POST', async () => {
    const response = await callPost(
      erasurePost,
      privacyRequest('/api/privacy/erasure', { confirm: true }, { origin: sameOrigin }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.erasure.clientSideDeletion.cookieNames).toContain('cookie_consent');
    expect(body.erasure.clientSideDeletion.cookieNames).toContain('cookie_preferences');
  });
});
