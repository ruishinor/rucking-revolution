export const PRIVACY_SUPPORT_EMAIL = 'info@ruckingrevolution.org';

export const PRIVACY_CLIENT_STORAGE_KEYS = [
  'theme',
  'cookie_consent',
  'cookie_consent_timestamp',
  'cookie_preferences',
] as const;

export const PRIVACY_CLIENT_COOKIE_NAMES = [
  'cookie_consent',
  'cookie_consent_timestamp',
  'cookie_preferences',
] as const;

type SnapshotBucket = Record<string, unknown>;

export interface PrivacySnapshot {
  localStorage?: SnapshotBucket;
  sessionStorage?: SnapshotBucket;
  cookies?: SnapshotBucket;
}

function readKnownValues(source: unknown, allowedKeys: readonly string[]): Record<string, string> {
  if (!source || typeof source !== 'object' || Array.isArray(source)) {
    return {};
  }

  const input = source as SnapshotBucket;
  const output: Record<string, string> = {};

  for (const key of allowedKeys) {
    const value = input[key];
    if (typeof value === 'string') {
      output[key] = value.slice(0, 4096);
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      output[key] = String(value);
    }
  }

  return output;
}

export function createPrivacyExportPackage(snapshot: PrivacySnapshot) {
  return {
    generatedAt: new Date().toISOString(),
    controller: 'Rucking Revolution',
    supportEmail: PRIVACY_SUPPORT_EMAIL,
    legalBasis: 'GDPR Article 20 access and portability request',
    scope: 'Known browser-side state submitted by the requester. Server-side records require human review.',
    data: {
      localStorage: readKnownValues(snapshot.localStorage, PRIVACY_CLIENT_STORAGE_KEYS),
      sessionStorage: readKnownValues(snapshot.sessionStorage, PRIVACY_CLIENT_STORAGE_KEYS),
      cookies: readKnownValues(snapshot.cookies, PRIVACY_CLIENT_COOKIE_NAMES),
    },
  };
}

export function createPrivacyErasurePackage() {
  return {
    generatedAt: new Date().toISOString(),
    controller: 'Rucking Revolution',
    supportEmail: PRIVACY_SUPPORT_EMAIL,
    legalBasis: 'GDPR Article 17 erasure request',
    clientSideDeletion: {
      localStorageKeys: [...PRIVACY_CLIENT_STORAGE_KEYS],
      sessionStorageKeys: [...PRIVACY_CLIENT_STORAGE_KEYS],
      cookieNames: [...PRIVACY_CLIENT_COOKIE_NAMES],
    },
    serverSideRecords: {
      status: 'human_review_required',
      instruction: `Contact ${PRIVACY_SUPPORT_EMAIL} for deletion of records not stored in the browser.`,
    },
  };
}
