# Coming-Soon Gate Checklist

Last updated: July 1, 2026, Europe/Oslo

## Current Phase

Phase 7 - branch cleanup, provenance correction, and revalidation.

Current status:

- The coming-soon page has been visually approved on Vercel Preview.
- DNS is fixed and is no longer a blocker.
- Cloudflare is intentionally the DNS provider.
- Vercel is intentionally the website host.
- Production still serves the normal live site and is not gated.
- Dirty working tree state was preserved before cleanup.
- Safety branch exists before history rewrite.
- Branch author/provenance cleanup is in progress.
- Fresh post-cleanup local validation passed three consecutive times.
- Force-push and preview revalidation are still pending.

## Scope Lock

This is a temporary full-site coming-soon gate for `ruckingrevolution.org`.

This is not:

- a storefront launch
- checkout, cart, account, payment, analytics, CMS, or database work
- a redesign
- a broad copy-editing pass
- a newsletter provider replacement
- a DNS, Cloudflare, nameserver, certificate, or Vercel DNS change

The separate storefront prototype remains intentionally uninvolved:

- `C:\00 DEV\In Progress\rucking-revolution-digital-storefront`

## Completed

### Phase 0 - Freeze and tag

- Confirmed production branch locally: `main`
- Confirmed clean baseline tag exists:
  - `pre-coming-soon-gate-2026-06-30`
- Confirmed tag target:
  - `32136a3d7a640af0c87d458f414aa130236b592c`
- Confirmed corrected tagger identity:
  - `ruishinor <ruishinor@gmail.com>`
- Decision: do not rewrite `main` history.

### Phase 1 - Baseline and scope

- Confirmed existing coming-soon candidate page:
  - `public/maintenance.html`
- Confirmed existing stylesheet:
  - `public/styles/maintenance.css`
- Confirmed newsletter endpoint:
  - `src/pages/api/newsletter.ts`
- Confirmed legal/contact/settings routes intended to stay reachable:
  - `/privacy`
  - `/terms`
  - `/contact`
  - `/settings`
- Confirmed existing permanent redirects in `vercel.json`.
- Confirmed `/api/newsletter` has same-origin checks, rate limiting, honeypot handling, optional Turnstile handling, validation, and webhook handling.
- Removed unused `dataCategories` constant from `src/pages/settings/index.astro`; this is behavior-neutral lint cleanup only.

### Phase 2 - Coming-soon page

- Updated `public/maintenance.html`.
- Updated `public/styles/maintenance.css`.
- Approved core message is present:
  - `Rucking Revolution is being rebuilt for launch.`
- Approved bullets are present:
  - `Beginner-friendly rucking guides.`
  - `Training notes, tools, and practical field resources.`
  - `Early updates when the first digital resources go live.`
- Added email-only signup form.
- Added honeypot field named `website`.
- Added consent language and privacy/contact/support links.
- Added direct email fallback for no-JavaScript users.
- Added noindex/nofollow metadata.
- Existing site content was not broadly rewritten.

### Phase 3 - Launch signup behavior

- Added dedicated launch script:
  - `public/scripts/launch-newsletter.js`
- Script submits JSON to `/api/newsletter`.
- Script sends minimal compatible body:
  - `{ email }`
- Script optionally includes:
  - `{ "cf-turnstile-response": token }`
- Script does not send `name`.
- Script does not send `interests`.
- Script handles invalid email, loading, success, and generic failure states.
- Script preserves the honeypot.
- Existing shared newsletter forms were not modified.
- `/api/newsletter` validation and rate limiting were not weakened.

### Phase 4 - Preview setup

- Working branch:
  - `launch/coming-soon-gate`
- PR:
  - `https://github.com/ruishinor/rucking-revolution/pull/1`
- Preview URL used for validated gate:
  - `https://rucking-revolution-j5g6i6g86-ruishinors-projects-56981c73.vercel.app`
- Earlier preview URL:
  - `https://rucking-revolution-qqs928ux6-ruishinors-projects-56981c73.vercel.app`
- Production remained unchanged.

### Phase 5 - Vercel route gate

- Added temporary redirect:
  - `/` -> `/maintenance.html` with `statusCode: 307`
- Added constrained catch-all redirect:
  - public routes -> `/maintenance.html` with `statusCode: 307`
- Preserved existing permanent redirects.
- Excluded required routes/assets from the temporary gate:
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
- Added `/maintenance.html` headers:
  - `X-Robots-Tag: noindex, nofollow`
  - `Cache-Control: no-store, no-cache, must-revalidate, proxy-revalidate`
  - `Pragma: no-cache`

### Phase 6 - Preview route/API validation

Previously passed on preview URL:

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

Preview API validation:

- `/api/newsletter` is reachable.
- `/api/newsletter` is not redirected to `/maintenance.html`.
- `/api/newsletter` returns API JSON.
- Rate limiting is active and confirmed.
- Last observed rate-limit response:
  - `HTTP/1.1 429 Too Many Requests`
  - `X-Ratelimit-Limit: 3`
  - `X-Ratelimit-Remaining: 0`
  - `Retry-After` around `3529` seconds

Valid preview signup remains pending because the rate limit was triggered before one clean valid request could complete.

### Phase 7 - Cleanup and provenance

- Preserved dirty working tree outside the repo:
  - `C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\_working-tree-preservation\website-rucking-revolution-dirty-20260701-131302`
- Restored dirty tracked files after preservation.
- Confirmed no untracked files were present in the preserved dirty state.
- Created safety branch:
  - `safety/coming-soon-gate-before-cleanup`
- Excluded/restored unrelated dirty files from this branch:
  - `package.json`
  - `package-lock.json`
  - `test-results/*.png`
- Reapplied syntax-only build fixes from the preserved dirty patch:
  - `src/pages/learn/after-action-reviews/submit/index.astro`
  - `src/pages/newsletter/index.astro`
- Reason:
  - `npm run build` failed without the missing closing tags
  - the fixes do not alter visible copy or coming-soon behavior
- Reapplied only the narrow relevant test changes from the preserved patch:
  - parsed invalid newsletter email JSON returns field-level validation
  - launch script test verifies minimal compatible request body
- Dependency decision:
  - no `package.json` or `package-lock.json` changes are required
  - `test/comingSoonGate.test.ts` no longer imports undeclared `path-to-regexp`
  - the route test uses a small local helper for the constrained Vercel catch-all pattern

## Validation Status

Previously passed before cleanup:

- `npm run typecheck`
- `npm run lint` with 0 errors, 0 warnings, 0 hints
- `npm run test:run`
- `npm run build`
- `npm run verify:static`

Current post-cleanup validation:

- Passed three consecutive local validation sequences on July 1, 2026.
- Each sequence ran:
  - `npm run typecheck` - pass
  - `npm run lint` - pass, 0 errors, 0 warnings, 0 hints
  - `npm run test:run` - pass, 12 test files and 54 tests
  - `npm run build` - pass
  - `npm run verify:static` - pass, 173 HTML files

Required before production release:

- Fresh Vercel preview after force-push.
- Preview route validation against the fresh URL.
- One valid preview signup after rate-limit reset.
- Confirmation that the lead reaches the configured destination if `NEWSLETTER_WEBHOOK_URL` is configured.
- Production environment confirmation:
  - `NEWSLETTER_WEBHOOK_URL`
  - `SITE_DOMAIN=ruckingrevolution.org`
  - `NEWSLETTER_TURNSTILE_SITE_KEY`
  - `NEWSLETTER_TURNSTILE_SECRET_KEY`

## Known Issues / Risks

- Branch commits currently need to be squashed/recommitted with author `ruishinor <ruishinor@gmail.com>`.
- Valid preview signup remains pending due to rate limiting.
- Production newsletter environment values are not confirmed locally.
- If Turnstile env vars are enabled but the coming-soon page does not render a Turnstile widget/token, signup may fail.
- If `NEWSLETTER_WEBHOOK_URL` is missing, the API may return safe success without sending leads.
- Vercel CLI is not installed, so `vercel env pull`, `vercel deploy`, and `vercel logs` are unavailable locally.
- Preview protection may block curl validation; Vercel SSO redirects must not be mistaken for app route behavior.

## Remaining Tasks

1. Squash branch into one clean commit with correct author.
2. Push corrected branch with `--force-with-lease`.
3. Locate fresh Vercel Preview URL.
4. Revalidate preview routes and headers.
5. Run one valid newsletter signup after rate-limit reset.
6. Update this checklist and `maintenance-mode.md` with final validation results.
7. Stop before production release and wait for explicit user confirmation.

## Rollback Note

Rollback should remove only:

- temporary gate redirects in `vercel.json`
- coming-soon-specific `/maintenance.html` headers if no longer needed

Rollback should not remove:

- existing permanent redirects
- newsletter endpoint
- legal/contact/settings routes
- DNS records
- Cloudflare DNS setup
- Vercel domain setup
- email records
- `_vercel` TXT records

Reference tag:

- `pre-coming-soon-gate-2026-06-30`

Rollback procedure:

1. Remove temporary launch-gate redirects from `vercel.json`.
2. Keep existing permanent redirects.
3. Redeploy.
4. Verify public routes render normally.
5. Verify `/api/newsletter` still works.
6. Verify privacy/terms/contact/settings remain reachable.

## Adversarial Review Notes

- A broad catch-all redirect would break API, CSS, JS, images, favicons, and legal routes.
- Excluding `/privacy` and `/terms` alone is insufficient because they depend on `/settings`.
- A visually approved page is not proof that lead capture works.
- A successful API JSON response is not proof that the lead reached the destination.
- Package upgrades in the dirty tree were unrelated to the gate and would add avoidable release risk.
- Generated screenshots in `test-results` should not be committed as part of this gate.

## Retrospective Notes

- The dedicated launch script kept risk lower than modifying shared newsletter forms.
- The route gate is reversible because it is isolated to temporary redirects and headers.
- The strongest remaining bottleneck is not UI polish; it is production-safe validation of signup delivery and environment state.
