(function () {
  var THEME_KEY = 'theme';
  var DEFAULT_THEME = 'classic';
  var VALID = {
    light: true,
    dark: true,
    classic: true,
  };

  var theme = DEFAULT_THEME;
  try {
    var storedTheme = window.localStorage.getItem(THEME_KEY);
    if (storedTheme && VALID[storedTheme]) {
      theme = storedTheme;
    }
  } catch {
    theme = DEFAULT_THEME;
  }

  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'light';
})();
