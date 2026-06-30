# Rucking Revolution Gumroad Launch, Footer, Newsletter, And Security

Updated: 2026-05-20

## Implementation Checklist

- [x] Make `Footer.astro` the canonical five-column footer and render it from `Layout.astro`.
- [x] Move footer content into `site.ts` and remove the visible YouTube footer link.
- [x] Publish `Ruck Your Way Out` as the lead Gumroad product at $2.99 USD.
- [x] Keep draft/future products hidden and remove fake published purchase paths.
- [x] Add the Gumroad launch kit documentation.
- [x] Add the protected weekly newsletter assembler.
- [x] Add newsletter assembler defaults and pure export helpers.
- [x] Upgrade vulnerable production dependencies.
- [x] Fix the duplicated CI workflow.
- [x] Make `/api/health` fail closed when `HEALTH_CHECK_SECRET` is unset.
- [x] Add `SITE_DOMAIN=ruckingrevolution.org` to `.env.example` and align Turnstile host validation.
- [x] Add size/rate limits to `/api/csp-report`.
- [x] Add focused tests for product visibility, newsletter exports, health auth, webhook validation, and HTML escaping.
- [x] Run the full validation loop until clean.
- [x] Run final adversarial pass and document review results.

## Review

- Implemented the canonical five-column footer through `Footer.astro`, `Layout.astro`, and `site.ts`; visible footer YouTube is removed and the footer uses the current live site styling.
- Published `Ruck Your Way Out` as the lead Gumroad product at `$2.99 USD`, with the approved title, Gumroad URL, CTA, and hidden draft/future products.
- Added `docs/gumroad/launch-kit.md` with paste-ready Gumroad profile copy, PAS product copy, storefront organization, CTA variants, tags, and a 2026-05-20 competitive scan.
- Added protected `/backstage/newsletter` assembler with pure helpers, defaults, local draft storage, source filtering, section assignment, preview, and Markdown/plain text/Beehiiv-ready HTML exports.
- Closed security items: dependency upgrades/audit cleanup, CI duplicate-key fix, fail-closed health internals, `SITE_DOMAIN=ruckingrevolution.org`, Turnstile hostname alignment, and CSP-report size/rate limits.
- Validation passed: `npm audit --audit-level=moderate --omit=dev`, `npm audit --audit-level=moderate`, `npm run typecheck`, `npm run lint`, `npx vitest run` (24 tests), `npm run build`, `npm run check-contrast`.
- Route smoke passed on the local dev server for `/`, `/library`, `/library/ruck-your-way-out`, `/learn/library`, `/newsletter`, `/backstage/newsletter`, `/privacy`, and `/terms`.
- Adversarial pass found and fixed ignored launch docs/tests plus old discarded style wording in token comments. Follow-up scans found no old style phrase, unrelated business references, or footer YouTube references in the touched source surface.
