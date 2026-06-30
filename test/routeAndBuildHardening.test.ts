/// <reference types="vitest" />

describe('route release metadata and hardening', () => {
  test('disabled feature-gated route groups are hidden from sitemap by default', async () => {
    const { isRouteVisibleInSitemap } = await import('../src/lib/routeVisibility.mjs');

    expect(isRouteVisibleInSitemap('/routes', {})).toBe(false);
    expect(isRouteVisibleInSitemap('/routes/beginner-loop', {})).toBe(false);
    expect(isRouteVisibleInSitemap('/events', {})).toBe(false);
    expect(isRouteVisibleInSitemap('/field-notes', {})).toBe(false);
    expect(isRouteVisibleInSitemap('/lead/crew-tactics', {})).toBe(false);
    expect(isRouteVisibleInSitemap('/backstage/newsletter', {})).toBe(false);
    expect(isRouteVisibleInSitemap('/learn/articles', {})).toBe(true);
  });

  test('feature-gated route groups can be included in sitemap when enabled', async () => {
    const { isRouteVisibleInSitemap } = await import('../src/lib/routeVisibility.mjs');
    const env = {
      PUBLIC_ROUTES_ENABLED: 'true',
      PUBLIC_EVENTS_ENABLED: '1',
      PUBLIC_FIELD_NOTES_ENABLED: 'enabled',
      PUBLIC_SHOW_CREW_TACTICS: 'show',
    };

    expect(isRouteVisibleInSitemap('/routes', env)).toBe(true);
    expect(isRouteVisibleInSitemap('/events/community-capability-weekend', env)).toBe(true);
    expect(isRouteVisibleInSitemap('/field-notes/load-check', env)).toBe(true);
    expect(isRouteVisibleInSitemap('/lead/crew-tactics/generator', env)).toBe(true);
  });

  test('hardening script does not remove runtime scripts referenced by pages', async () => {
    const { removeFromDist } = await import('../scripts/harden-dist.mjs');

    expect(removeFromDist).not.toContain('scripts/wow-generator-v9.js');
    expect(removeFromDist).toContain('brand-build');
  });
});
