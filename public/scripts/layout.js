const THEME_KEY = 'theme';
const DEFAULT_THEME = 'classic';
const VALID_THEMES = ['light', 'dark', 'classic'];

function normalizeTheme(theme) {
  return VALID_THEMES.includes(theme) ? theme : DEFAULT_THEME;
}

function currentTheme() {
  return normalizeTheme(document.documentElement.getAttribute('data-theme') || DEFAULT_THEME);
}

function persistTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Local storage can be blocked in hardened browsers.
  }
}

function applyTheme(theme, persist = true) {
  const normalizedTheme = normalizeTheme(theme);
  document.documentElement.setAttribute('data-theme', normalizedTheme);
  document.documentElement.style.colorScheme = normalizedTheme === 'dark' ? 'dark' : 'light';
  if (persist) {
    persistTheme(normalizedTheme);
  }
  syncThemeControls(normalizedTheme);
  window.dispatchEvent(
    new CustomEvent('rr:themechange', {
      detail: { theme: normalizedTheme },
    }),
  );
}

function syncThemeControls(theme = currentTheme()) {
  document.querySelectorAll('[data-theme-option]').forEach((element) => {
    if (!(element instanceof HTMLButtonElement)) {
      return;
    }
    const pressed = element.dataset.themeOption === theme;
    element.setAttribute('aria-pressed', String(pressed));
  });
}

function attachThemeControls() {
  syncThemeControls();

  document.querySelectorAll('[data-theme-option]').forEach((element) => {
    if (!(element instanceof HTMLButtonElement) || element.dataset.themeBound === 'true') {
      return;
    }

    element.addEventListener('click', () => {
      const nextTheme = normalizeTheme(element.dataset.themeOption || DEFAULT_THEME);
      applyTheme(nextTheme);
    });

    element.dataset.themeBound = 'true';
  });

  if (window.__rrThemeStorageBound !== true) {
    window.addEventListener('storage', (event) => {
      if (event.key === THEME_KEY) {
        applyTheme(normalizeTheme(event.newValue || DEFAULT_THEME), false);
      }
    });
    window.__rrThemeStorageBound = true;
  }
}

function attachMobileMenu() {
  const button = document.getElementById('mobile-menu-button');
  const menu = document.getElementById('mobile-menu');

  if (
    !(button instanceof HTMLButtonElement) ||
    !(menu instanceof HTMLElement) ||
    button.dataset.mobileMenuBound === 'true'
  ) {
    return;
  }

  const hamburgerIcon = button.querySelector('.icon-hamburger');
  const closeIcon = button.querySelector('.icon-close');
  const label = document.getElementById('mobile-menu-button-label');

  function setLabel(expanded) {
    if (label) {
      label.textContent = expanded ? 'Close main menu' : 'Open main menu';
    }
  }

  function closeMenu() {
    button.setAttribute('aria-expanded', 'false');
    menu.classList.add('hidden');
    hamburgerIcon?.classList.remove('hidden');
    closeIcon?.classList.add('hidden');
    setLabel(false);
  }

  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('hidden');
    hamburgerIcon?.classList.toggle('hidden');
    closeIcon?.classList.toggle('hidden');
    setLabel(!expanded);
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Node)) {
      return;
    }

    if (!button.contains(event.target) && !menu.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
      closeMenu();
      button.focus();
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  button.dataset.mobileMenuBound = 'true';
}

function attachCookiePreferenceTriggers() {
  document.querySelectorAll('[data-cookie-preferences-trigger]').forEach((element) => {
    if (!(element instanceof HTMLButtonElement) || element.dataset.cookiePrefBound === 'true') {
      return;
    }

    element.addEventListener('click', () => {
      window.dispatchEvent(new Event('showCookieBanner'));
      window.dispatchEvent(new Event('openCookiePreferences'));
    });
    element.dataset.cookiePrefBound = 'true';
  });
}

function attachPrintTriggers() {
  if (document.body?.dataset.printTriggerBound === 'true') {
    return;
  }

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLElement)) {
      return;
    }

    const printTrigger = event.target.closest('[data-print-trigger]');
    if (printTrigger instanceof HTMLElement) {
      event.preventDefault();
      window.print();
    }
  });
  if (document.body) {
    document.body.dataset.printTriggerBound = 'true';
  }
}

function attachImageFallbacks() {
  if (document.body?.dataset.imageFallbackBound === 'true') {
    return;
  }

  document.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) {
        return;
      }

      if (target.dataset.hideOnError === 'true') {
        target.classList.add('hidden');
      }

      if (target.dataset.imageFallback === 'next' && target.nextElementSibling instanceof HTMLElement) {
        target.classList.add('hidden');
        target.nextElementSibling.classList.remove('hidden');
        target.nextElementSibling.classList.add('flex');
      }
    },
    true,
  );
  if (document.body) {
    document.body.dataset.imageFallbackBound = 'true';
  }
}

function initLayoutInteractions() {
  attachThemeControls();
  attachMobileMenu();
  attachCookiePreferenceTriggers();
  attachPrintTriggers();
  attachImageFallbacks();
}

if (history.scrollRestoration) {
  history.scrollRestoration = 'manual';
}

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

document.addEventListener('astro:page-load', () => {
  initLayoutInteractions();
  scrollToTop();
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initLayoutInteractions();
    syncThemeControls();
  }, { once: true });
} else {
  initLayoutInteractions();
  syncThemeControls();
}

window.addEventListener('load', scrollToTop);
