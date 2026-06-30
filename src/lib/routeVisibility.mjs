const enabledValues = new Set(['true', 'show', 'enabled', 'on', '1']);

export const staticHiddenSitemapRoutes = new Set([
  '/backstage',
  '/style-guide',
  '/branding-mockup',
  '/learn/after-action-reviews/submit',
]);

export const gatedSitemapRouteGroups = [
  {
    flag: 'PUBLIC_ROUTES_ENABLED',
    prefixes: ['/routes'],
  },
  {
    flag: 'PUBLIC_EVENTS_ENABLED',
    prefixes: ['/events'],
  },
  {
    flag: 'PUBLIC_FIELD_NOTES_ENABLED',
    prefixes: ['/field-notes'],
  },
  {
    flag: 'PUBLIC_SHOW_CREW_TACTICS',
    prefixes: ['/lead/crew-tactics'],
  },
];

export function readPublicFlag(env, name, fallback = false) {
  const value = env?.[name];
  if (!value) {
    return fallback;
  }
  return enabledValues.has(String(value).trim().toLowerCase());
}

export function normalizeRoutePath(pathname) {
  const normalized = String(pathname || '/').replace(/\/$/, '') || '/';
  return normalized.startsWith('/') ? normalized : `/${normalized}`;
}

export function isRouteVisibleInSitemap(pathname, env = process.env) {
  const normalized = normalizeRoutePath(pathname);
  for (const hiddenRoute of staticHiddenSitemapRoutes) {
    if (normalized === hiddenRoute || normalized.startsWith(`${hiddenRoute}/`)) {
      return false;
    }
  }

  if (staticHiddenSitemapRoutes.has(normalized)) {
    return false;
  }

  return !gatedSitemapRouteGroups.some((group) => {
    if (readPublicFlag(env, group.flag, false)) {
      return false;
    }
    return group.prefixes.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`));
  });
}
