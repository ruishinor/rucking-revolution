const CONSENT_KEY = 'cookie_consent';
const CONSENT_TIMESTAMP_KEY = 'cookie_consent_timestamp';
const PREFERENCES_KEY = 'cookie_preferences';
const CONSENT_EXPIRY_DAYS = 365;
const DEFAULT_PREFERENCES = {
  essential: true,
  analytics: false,
  marketing: false,
};
const TRACKING_PATTERNS = [
  '_ga',
  '_gid',
  '_gat',
  '_fbp',
  '_fb',
  '_pixel',
  'analytics',
  'tracking',
  'hotjar',
  '_hj',
  'mixpanel',
  '__utm',
  'gclid',
  'fbclid',
  'tt',
  '_tt',
  'snaptr',
];

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  const secure = window.location.protocol === 'https:' ? ';Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)};${expires};path=/;SameSite=Strict${secure}`;
}

function getCookie(name) {
  const nameEq = `${name}=`;
  for (const cookie of document.cookie.split(';')) {
    const normalized = cookie.trim();
    if (normalized.startsWith(nameEq)) {
      return decodeURIComponent(normalized.slice(nameEq.length));
    }
  }
  return null;
}

function removeCookie(name) {
  const secure = window.location.protocol === 'https:' ? ';Secure' : '';
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;SameSite=Strict${secure}`;
}

function safeStorage(method, key, value) {
  try {
    if (method === 'get') {
      return window.localStorage.getItem(key);
    }
    if (method === 'set') {
      window.localStorage.setItem(key, value);
      return null;
    }
    if (method === 'remove') {
      window.localStorage.removeItem(key);
    }
  } catch {
    return null;
  }
  return null;
}

function normalizePreferences(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ...DEFAULT_PREFERENCES };
  }

  return {
    essential: true,
    analytics: Boolean(value.analytics),
    marketing: Boolean(value.marketing),
  };
}

function parsePreferences(value) {
  if (!value) {
    return { ...DEFAULT_PREFERENCES };
  }

  try {
    return normalizePreferences(JSON.parse(value));
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

function getStoredConsent() {
  return safeStorage('get', CONSENT_KEY) || getCookie(CONSENT_KEY);
}

function getStoredTimestamp() {
  return safeStorage('get', CONSENT_TIMESTAMP_KEY) || getCookie(CONSENT_TIMESTAMP_KEY);
}

function getStoredPreferences() {
  const stored = safeStorage('get', PREFERENCES_KEY) || getCookie(PREFERENCES_KEY);
  return parsePreferences(stored);
}

function isConsentExpired() {
  const timestamp = getStoredTimestamp();
  if (!timestamp) {
    return true;
  }

  const consentDate = new Date(timestamp);
  if (Number.isNaN(consentDate.getTime())) {
    return true;
  }

  const expiryDate = new Date(consentDate.getTime() + CONSENT_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
  return Date.now() > expiryDate.getTime();
}

function summarizeConsent(preferences) {
  return preferences.analytics || preferences.marketing ? 'accepted' : 'rejected';
}

function blockNonEssentialCookies() {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0]?.trim();
    if (!name) {
      return;
    }
    const isTracking = TRACKING_PATTERNS.some((pattern) => name.includes(pattern));
    if (isTracking) {
      removeCookie(name);
    }
  });
}

function initializeAnalytics() {
  // Reserved for future consent-aware analytics bootstrapping.
}

function applyPreferences(preferences) {
  if (preferences.analytics || preferences.marketing) {
    initializeAnalytics();
  } else {
    blockNonEssentialCookies();
  }
}

function persistConsent(preferences) {
  const normalized = normalizePreferences(preferences);
  const consent = summarizeConsent(normalized);
  const timestamp = new Date().toISOString();
  const serializedPreferences = JSON.stringify(normalized);

  setCookie(CONSENT_KEY, consent, CONSENT_EXPIRY_DAYS);
  setCookie(CONSENT_TIMESTAMP_KEY, timestamp, CONSENT_EXPIRY_DAYS);
  setCookie(PREFERENCES_KEY, serializedPreferences, CONSENT_EXPIRY_DAYS);

  safeStorage('set', CONSENT_KEY, consent);
  safeStorage('set', CONSENT_TIMESTAMP_KEY, timestamp);
  safeStorage('set', PREFERENCES_KEY, serializedPreferences);

  applyPreferences(normalized);
  return { consent, preferences: normalized };
}

function getElements() {
  return {
    banner: document.getElementById('cookie-consent'),
    panel: document.getElementById('cookie-preferences-panel'),
    status: document.getElementById('cookie-consent-status'),
    analytics: document.getElementById('cookie-analytics'),
    marketing: document.getElementById('cookie-marketing'),
    customize: document.getElementById('cookie-customize'),
    reject: document.getElementById('cookie-reject'),
    accept: document.getElementById('cookie-accept'),
    save: document.getElementById('cookie-save'),
    cancel: document.getElementById('cookie-cancel'),
  };
}

function setStatus(message) {
  const { status } = getElements();
  if (status) {
    status.textContent = message;
  }
}

function showBanner({ expandPreferences = false } = {}) {
  const { banner, panel } = getElements();
  if (!banner) {
    return;
  }

  banner.classList.remove('hidden');
  banner.setAttribute('aria-hidden', 'false');

  if (panel) {
    panel.classList.toggle('hidden', !expandPreferences);
  }

  syncPreferenceInputs();
}

function hideBanner() {
  const { banner, panel } = getElements();
  if (!banner) {
    return;
  }

  banner.classList.add('hidden');
  banner.setAttribute('aria-hidden', 'true');
  if (panel) {
    panel.classList.add('hidden');
  }
}

function syncPreferenceInputs() {
  const preferences = getStoredPreferences();
  const { analytics, marketing } = getElements();
  if (analytics instanceof HTMLInputElement) {
    analytics.checked = preferences.analytics;
  }
  if (marketing instanceof HTMLInputElement) {
    marketing.checked = preferences.marketing;
  }
}

function readPreferenceInputs() {
  const { analytics, marketing } = getElements();
  return {
    essential: true,
    analytics: analytics instanceof HTMLInputElement ? analytics.checked : false,
    marketing: marketing instanceof HTMLInputElement ? marketing.checked : false,
  };
}

function notifyConsentSaved(sourceLabel, preferences) {
  setStatus(`${sourceLabel} saved.`);
  window.dispatchEvent(
    new CustomEvent('cookiePreferencesSaved', {
      detail: {
        consent: summarizeConsent(preferences),
        preferences,
      },
    }),
  );
}

function handleAcceptAll() {
  const preferences = {
    essential: true,
    analytics: true,
    marketing: true,
  };
  persistConsent(preferences);
  hideBanner();
  notifyConsentSaved('Cookie preferences', preferences);
}

function handleRejectOptional() {
  const preferences = { ...DEFAULT_PREFERENCES };
  persistConsent(preferences);
  hideBanner();
  notifyConsentSaved('Essential-only preference', preferences);
}

function handleSavePreferences() {
  const preferences = readPreferenceInputs();
  persistConsent(preferences);
  hideBanner();
  notifyConsentSaved('Cookie preferences', preferences);
}

function attachCookieConsent() {
  const {
    customize,
    reject,
    accept,
    save,
    cancel,
  } = getElements();

  customize?.addEventListener('click', () => showBanner({ expandPreferences: true }));
  reject?.addEventListener('click', handleRejectOptional);
  accept?.addEventListener('click', handleAcceptAll);
  save?.addEventListener('click', handleSavePreferences);
  cancel?.addEventListener('click', () => {
    if (!getStoredConsent() || isConsentExpired()) {
      showBanner();
    } else {
      hideBanner();
    }
  });

  window.addEventListener('showCookieBanner', () => showBanner());
  window.addEventListener('openCookiePreferences', () => showBanner({ expandPreferences: true }));

  const storedConsent = getStoredConsent();
  const preferences = getStoredPreferences();

  if (!storedConsent || isConsentExpired()) {
    const schedule = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 800));
    schedule(() => showBanner());
    return;
  }

  applyPreferences(preferences);
  syncPreferenceInputs();
}

function resetConsentStorage() {
  [CONSENT_KEY, CONSENT_TIMESTAMP_KEY, PREFERENCES_KEY].forEach((key) => {
    safeStorage('remove', key);
    removeCookie(key);
  });
}

window.RRCookieConsent = {
  DEFAULT_PREFERENCES,
  getConsentRecord() {
    return {
      consent: getStoredConsent(),
      timestamp: getStoredTimestamp(),
      preferences: getStoredPreferences(),
      expired: isConsentExpired(),
    };
  },
  resetConsentStorage,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', attachCookieConsent, { once: true });
} else {
  attachCookieConsent();
}
