/// <reference types="vitest" />
import { readFileSync } from 'node:fs';

function readText(path: string) {
  return readFileSync(path, 'utf8');
}

function compileVercelCatchAll(source: string) {
  const prefix = '/:path(';
  expect(source.startsWith(prefix)).toBe(true);
  expect(source.endsWith(')')).toBe(true);

  return new RegExp(`^/${source.slice(prefix.length, -1)}$`);
}

describe('coming-soon gate static assets', () => {
  test('maintenance page contains required launch copy and privacy controls', () => {
    const html = readText('public/maintenance.html');

    expect(html).toContain('Rucking Revolution is being rebuilt for launch.');
    expect(html).toContain('Beginner-friendly rucking guides.');
    expect(html).toContain('Training notes, tools, and practical field resources.');
    expect(html).toContain('Early updates when the first digital resources go live.');
    expect(html).toContain('<meta name="robots" content="noindex,nofollow">');
    expect(html).toContain('href="/styles/maintenance.css"');
    expect(html).toContain('src="/scripts/launch-newsletter.js"');
    expect(html).toContain('name="website"');
    expect(html).toContain('name="email"');
    expect(html).toContain('Read the <a href="/privacy">privacy policy</a>');
    expect(html).not.toContain('name="name"');
  });

  test('launch newsletter script posts JSON to the existing newsletter endpoint', () => {
    const script = readText('public/scripts/launch-newsletter.js');

    expect(script).toContain("fetch('/api/newsletter'");
    expect(script).toContain("'Content-Type': 'application/json'");
    expect(script).toContain('const body = { email };');
    expect(script).toContain("body: JSON.stringify(body)");
    expect(script).toContain("input[name=\"cf-turnstile-response\"], textarea[name=\"cf-turnstile-response\"]");
    expect(script).toContain("body['cf-turnstile-response'] = turnstileToken");
    expect(script).not.toContain('body.name');
    expect(script).not.toContain('body.interests');
    expect(script).toContain('Signup failed. Try again, or contact us directly.');
    expect(script).toContain("You're on the list. We'll send launch and resource updates when they are ready.");
  });
});

describe('coming-soon gate vercel routing', () => {
  test('preserves permanent redirects before temporary launch gate redirects', () => {
    const config = JSON.parse(readText('vercel.json'));
    const redirects = config.redirects as Array<Record<string, string | number>>;

    expect(redirects).toEqual(
      expect.arrayContaining([
        { source: '/articles', destination: '/learn/articles', statusCode: 301 },
        { source: '/lead/ruck-clubs-on-social-media', destination: '/lead/ruck-clubs/social-media', statusCode: 301 },
      ]),
    );

    const rootGate = redirects.find((redirect) => redirect.source === '/');
    expect(rootGate).toEqual({
      source: '/',
      destination: '/maintenance.html',
      statusCode: 307,
    });
  });

  test('temporary catch-all redirects public routes while excluding required assets and legal routes', () => {
    const config = JSON.parse(readText('vercel.json'));
    const redirects = config.redirects as Array<Record<string, string | number>>;
    const gate = redirects.find((redirect) => String(redirect.source).startsWith('/:path((?!'));

    expect(gate?.destination).toBe('/maintenance.html');
    expect(gate?.statusCode).toBe(307);

    const gatePattern = compileVercelCatchAll(String(gate?.source));

    for (const gatedPath of ['/learn', '/train', '/store', '/library/ruck-your-way-out']) {
      expect(gatePattern.test(gatedPath)).toBe(true);
    }

    for (const excludedPath of [
      '/maintenance.html',
      '/api/newsletter',
      '/styles/maintenance.css',
      '/scripts/launch-newsletter.js',
      '/images/hero-rucking-1.png',
      '/assets/sample-webcomic-01.png',
      '/ruckrev-brand-logo-navy-r.png',
      '/favicon.svg',
      '/favicon.png',
      '/apple-touch-icon.png',
      '/robots.txt',
      '/sitemap-index.xml',
      '/sitemap-0.xml',
      '/privacy',
      '/privacy/',
      '/terms',
      '/contact',
      '/settings',
    ]) {
      expect(gatePattern.test(excludedPath)).toBe(false);
    }
  });

  test('maintenance page receives noindex and no-store headers', () => {
    const config = JSON.parse(readText('vercel.json'));
    const headers = config.headers as Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
    const maintenanceHeaders = headers.find((entry) => entry.source === '/maintenance.html')?.headers ?? [];

    expect(maintenanceHeaders).toEqual(
      expect.arrayContaining([
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate, proxy-revalidate' },
        { key: 'Pragma', value: 'no-cache' },
      ]),
    );
  });
});
