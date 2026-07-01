# Coming-Soon Gate Runbook

This runbook controls the temporary full-site coming-soon gate for `ruckingrevolution.org`.
It is a reversible launch gate for the existing Astro/Vercel website. It is not a
storefront launch, checkout project, redesign, analytics change, CMS change, or newsletter
backend replacement.

## Current State

- Repository: `website-rucking-revolution`
- Production branch: `main`
- Working branch: `launch/coming-soon-gate`
- Safety branch before cleanup: `safety/coming-soon-gate-before-cleanup`
- Pull request: `https://github.com/ruishinor/rucking-revolution/pull/1`
- Preview URL already validated before cleanup: `https://rucking-revolution-j5g6i6g86-ruishinors-projects-56981c73.vercel.app`
- Earlier preview URL: `https://rucking-revolution-qqs928ux6-ruishinors-projects-56981c73.vercel.app`
- Pre-change commit: `32136a3d7a640af0c87d458f414aa130236b592c`
- Pre-change tag: `pre-coming-soon-gate-2026-06-30`
- Production status: normal live site, not gated
- Storefront prototype status: intentionally uninvolved

Dirty working tree preservation from cleanup:

- `C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\_working-tree-preservation\website-rucking-revolution-dirty-20260701-131302`

## DNS / Hosting Model

- Cloudflare is intentionally the DNS provider.
- Vercel is intentionally the website host.
- Do not enable Vercel DNS.
- Do not change nameservers.
- Do not upload certificates.
- Do not change Cloudflare DNS from code.
- Do not proxy Vercel web records through Cloudflare unless that is explicitly chosen later.

Confirmed DNS model:

- `ruckingrevolution.org` A `76.76.21.21`
- `www.ruckingrevolution.org` CNAME `e2072a7f5b0e5f51.vercel-dns-017.com`

## Scope

Allowed for this gate:

- `public/maintenance.html`
- `public/styles/maintenance.css`
- `public/scripts/launch-newsletter.js`
- `vercel.json` temporary redirects and headers
- `test/comingSoonGate.test.ts`
- narrow `/api/newsletter` compatibility tests
- operational docs and checklist updates
- syntax-only build fixes in existing pages when required for validation

Not allowed:

- storefront integration
- checkout, cart, accounts, entitlements, payments, analytics, CMS, or database work
- broad redesign
- unrelated copy edits
- newsletter provider replacement
- broad dependency upgrades
- generated screenshot churn

Included validation-only compatibility fixes:

- `src/pages/learn/after-action-reviews/submit/index.astro`
- `src/pages/newsletter/index.astro`

These restore missing closing tags required by `npm run build`; they do not change visible copy or launch-gate behavior.

## Public Coming-Soon Page

Direct URL:

- `/maintenance.html`

Required visible message:

- `Rucking Revolution is being rebuilt for launch.`

Required bullets:

- `Beginner-friendly rucking guides.`
- `Training notes, tools, and practical field resources.`
- `Early updates when the first digital resources go live.`

Requirements:

- email-only signup form
- honeypot field named `website`
- consent and privacy link
- noindex/nofollow metadata
- no inline JavaScript
- no inline CSS
- accessible labels and visible focus
- practical, civilian, grounded tone

## Newsletter Integration

Existing endpoint:

- `/api/newsletter`

Protections that must remain unchanged:

- same-origin request check
- 3 per hour rate limit
- honeypot field named `website`
- optional Turnstile verification when both newsletter Turnstile env vars are present
- email validation
- webhook URL validation
- no unnecessary personal data logging

Launch page payload:

- required: `{ email }`
- optional when present on the form: `{ "cf-turnstile-response": token }`
- not sent: `name`
- not sent: `interests`

Expected production environment variables:

- `NEWSLETTER_WEBHOOK_URL`
- `SITE_DOMAIN=ruckingrevolution.org`
- `NEWSLETTER_TURNSTILE_SITE_KEY`
- `NEWSLETTER_TURNSTILE_SECRET_KEY`

Environment status:

- `.env.example` documents these values.
- Production values are not confirmed locally.
- Vercel CLI is not installed, so `vercel env pull`, `vercel deploy`, and `vercel logs` are unavailable from this machine.
- Production launch must not claim operational lead capture until webhook and Turnstile behavior are confirmed.

## Temporary Routing Model

Use temporary redirects only. Do not add permanent redirects for the launch gate.

Existing permanent redirects in `vercel.json` must remain unchanged:

- `/articles` -> `/learn/articles`
- `/articles/:slug((?!tag)[^/]+)` -> `/learn/articles/:slug`
- `/articles/:page(\d+)` -> `/learn/articles/:page`
- `/articles/tag/:tag` -> `/learn/articles/tag/:tag`
- `/articles/tag/:tag/:page` -> `/learn/articles/tag/:tag/:page`
- `/lead/ruck-clubs-on-social-media` -> `/lead/ruck-clubs/social-media`

Implemented temporary redirects:

```json
{ "source": "/", "destination": "/maintenance.html", "statusCode": 307 }
```

```json
{
  "source": "/:path((?!maintenance\\.html$|api/|styles/|scripts/|images/|assets/|ruckrev-brand-logo-navy-r\\.png$|favicon\\.svg$|favicon\\.png$|apple-touch-icon\\.png$|robots\\.txt$|sitemap-index\\.xml$|sitemap-0\\.xml$|privacy/?$|terms/?$|contact/?$|settings/?$).*)",
  "destination": "/maintenance.html",
  "statusCode": 307
}
```

Required exclusions:

- `/maintenance.html`
- `/api/*`
- `/styles/*`
- `/scripts/*`
- `/images/*`
- `/assets/*`
- `/ruckrev-brand-logo-navy-r.png`
- `/favicon.svg`
- `/favicon.png`
- `/apple-touch-icon.png`
- `/robots.txt`
- `/sitemap-index.xml`
- `/sitemap-0.xml`
- `/privacy`
- `/terms`
- `/contact`
- `/settings`

Reason for `/settings`: `/privacy` and `/terms` depend on the settings page.

## Headers

The coming-soon page should have:

- `X-Robots-Tag: noindex, nofollow`
- `Cache-Control: no-store, no-cache, must-revalidate, proxy-revalidate`
- `Pragma: no-cache`

Do not block `/maintenance.html` in `robots.txt`; crawlers must be able to see noindex.

## Validation Protocol

Three consecutive local validation passes completed on July 1, 2026:

```powershell
npm run typecheck
npm run lint
npm run test:run
npm run build
npm run verify:static
```

Result:

- typecheck passed
- lint passed with 0 errors, 0 warnings, 0 hints
- unit tests passed, 12 files and 54 tests
- build passed
- static verification passed for 173 HTML files

Then validate the fresh Vercel Preview URL after the corrected branch is force-pushed:

- `/maintenance.html` -> `200 OK`
- `/` -> `307` to `/maintenance.html`
- `/learn` -> `307` to `/maintenance.html`
- `/train` -> `307` to `/maintenance.html`
- `/store` -> `307` to `/maintenance.html`
- `/styles/maintenance.css` -> `200 OK`
- `/scripts/launch-newsletter.js` -> `200 OK`
- `/privacy` -> `200 OK`
- `/terms` -> `200 OK`
- `/contact` -> `200 OK`

Also confirm `/maintenance.html` response headers include noindex and no-store controls.

Newsletter validation must be conservative:

- Do not spam `/api/newsletter`; it is rate limited to 3/hour.
- After reset, run one valid signup test only.
- Treat `200 OK` as API success, not proof of lead delivery.
- Confirm the lead destination separately if `NEWSLETTER_WEBHOOK_URL` is configured.

## Package Decision

The route test originally imported `path-to-regexp`, but the package was not a direct dependency.
The test now avoids that undeclared import and uses a narrow local helper for the constrained
Vercel catch-all route pattern.

No `package.json` or `package-lock.json` changes are required for the gate.

## Branch Provenance

Original branch commits were authored as:

- `copilot-bot <devnull@example.com>`

The branch must be squashed/recommitted before merge or production promotion with:

- `ruishinor <ruishinor@gmail.com>`

Do not rewrite `main` history.

## Rollback

Rollback should be small:

1. Remove only the temporary coming-soon redirects from `vercel.json`.
2. Remove coming-soon-specific `/maintenance.html` headers only if no longer needed.
3. Keep existing permanent redirects intact.
4. Redeploy through the normal Vercel production workflow.
5. Verify `/`, `/learn`, `/train`, `/privacy`, `/terms`, `/contact`, `/settings`, `/api/newsletter`, CSS, JS, images, and favicons.

Reference rollback point:

```bash
git checkout pre-coming-soon-gate-2026-06-30
```

Use the tag as a reference, not as an automatic destructive reset.
