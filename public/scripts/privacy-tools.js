const sameOriginHeaders = {
  'Content-Type': 'application/json',
};
const KNOWN_STORAGE_KEYS = ['theme', 'cookie_consent', 'cookie_consent_timestamp', 'cookie_preferences'];
const KNOWN_COOKIE_KEYS = ['cookie_consent', 'cookie_consent_timestamp', 'cookie_preferences'];

function setPrivacyStatus(message) {
  const status = document.getElementById('privacy-tools-status');
  if (status instanceof HTMLElement) {
    status.textContent = message;
  }
}

function readBrowserSnapshot() {
  const snapshot = {
    localStorage: {},
    sessionStorage: {},
    cookies: {},
  };

  try {
    KNOWN_STORAGE_KEYS.forEach((key) => {
      const value = window.localStorage.getItem(key);
      if (value !== null) {
        snapshot.localStorage[key] = value;
      }
    });
  } catch {
    snapshot.localStorage = {};
  }

  try {
    KNOWN_STORAGE_KEYS.forEach((key) => {
      const value = window.sessionStorage.getItem(key);
      if (value !== null) {
        snapshot.sessionStorage[key] = value;
      }
    });
  } catch {
    snapshot.sessionStorage = {};
  }

  document.cookie.split(';').forEach((entry) => {
    const trimmed = entry.trim();
    if (!trimmed) {
      return;
    }

    const separatorIndex = trimmed.indexOf('=');
    const key = separatorIndex >= 0 ? trimmed.slice(0, separatorIndex) : trimmed;
    const value = separatorIndex >= 0 ? trimmed.slice(separatorIndex + 1) : '';
    if (KNOWN_COOKIE_KEYS.includes(key)) {
      snapshot.cookies[key] = value;
    }
  });

  return snapshot;
}

function clearKnownBrowserState() {
  ['theme', 'cookie_consent', 'cookie_consent_timestamp', 'cookie_preferences'].forEach((key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Local storage may be blocked.
    }

    try {
      window.sessionStorage.removeItem(key);
    } catch {
      // Session storage may be blocked.
    }
  });

  if (window.RRCookieConsent?.resetConsentStorage) {
    window.RRCookieConsent.resetConsentStorage();
  }
}

function attachPrivacyTools() {
  const exportButton = document.getElementById('privacy-export-button');
  const exportPreview = document.getElementById('privacy-export-preview');
  const exportDownload = document.getElementById('privacy-export-download');
  const erasureButton = document.getElementById('privacy-erasure-button');
  const erasurePreview = document.getElementById('privacy-erasure-preview');
  const erasureConfirm = document.getElementById('privacy-erasure-confirm');

  if (!(exportButton instanceof HTMLButtonElement) || exportButton.dataset.bound === 'true') {
    return;
  }

  exportButton.addEventListener('click', async () => {
    exportButton.disabled = true;
    setPrivacyStatus('Generating privacy export.');

    try {
      const response = await fetch('/api/privacy/export', {
        method: 'POST',
        headers: sameOriginHeaders,
        body: JSON.stringify(readBrowserSnapshot()),
      });
      const payload = await response.json();

      if (!response.ok || !payload?.export) {
        throw new Error(payload?.error || 'Export failed');
      }

      const formatted = JSON.stringify(payload.export, null, 2);
      if (exportPreview instanceof HTMLElement) {
        exportPreview.textContent = formatted;
      }

      if (exportDownload instanceof HTMLAnchorElement) {
        const blob = new Blob([formatted], { type: 'application/json' });
        exportDownload.href = URL.createObjectURL(blob);
        exportDownload.classList.remove('hidden');
      }

      setPrivacyStatus('Privacy export generated.');
    } catch (error) {
      if (exportPreview instanceof HTMLElement) {
        exportPreview.textContent = String(error instanceof Error ? error.message : error);
      }
      setPrivacyStatus('Privacy export failed.');
    } finally {
      exportButton.disabled = false;
    }
  });

  if (erasureButton instanceof HTMLButtonElement) {
    erasureButton.addEventListener('click', async () => {
      if (!(erasureConfirm instanceof HTMLInputElement) || !erasureConfirm.checked) {
        setPrivacyStatus('Confirm erasure before submitting the request.');
        if (erasurePreview instanceof HTMLElement) {
          erasurePreview.textContent = 'Check the confirmation box before requesting erasure.';
        }
        return;
      }

      erasureButton.disabled = true;
      setPrivacyStatus('Submitting erasure request.');

      try {
        const response = await fetch('/api/privacy/erasure', {
          method: 'POST',
          headers: sameOriginHeaders,
          body: JSON.stringify({ confirm: true }),
        });
        const payload = await response.json();

        if (!response.ok || !payload?.erasure) {
          throw new Error(payload?.error || 'Erasure failed');
        }

        clearKnownBrowserState();
        const formatted = JSON.stringify(payload.erasure, null, 2);
        if (erasurePreview instanceof HTMLElement) {
          erasurePreview.textContent = formatted;
        }
        setPrivacyStatus('Known browser-side data has been cleared.');
      } catch (error) {
        if (erasurePreview instanceof HTMLElement) {
          erasurePreview.textContent = String(error instanceof Error ? error.message : error);
        }
        setPrivacyStatus('Erasure request failed.');
      } finally {
        erasureButton.disabled = false;
      }
    });
  }

  exportButton.dataset.bound = 'true';
}

document.addEventListener('astro:page-load', attachPrivacyTools);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', attachPrivacyTools, { once: true });
} else {
  attachPrivacyTools();
}
