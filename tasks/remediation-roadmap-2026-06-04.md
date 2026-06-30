# Remediation Roadmap - Audit Findings From comparison-analysis.md

Date: 2026-06-04
Mode: BMAD/WDS brownfield product evolution with autonomous implementation
Visual freeze: Active. Do not change colors, typography, spacing, layout, component styling, imagery, or visible legal/contact copy in this pass.

## Restart Checklist

- [x] Audit loaded from `comparison-analysis.md` and parent-folder comparison file.
- [x] Latest user constraint recorded: no visually impacting UI changes for now.
- [x] Existing dirty worktree acknowledged. Do not revert unrelated user changes.
- [x] Module 1 complete: strict same-origin handling for newsletter/workout APIs.
- [x] Module 2 complete: hashed requester keys and minimized API logs.
- [x] Module 3 complete: AAR multipart/body-size hardening.
- [x] Module 4 complete: newsletter sanitization and non-visual Turnstile compatibility.
- [x] Module 5 complete: build hardening no longer removes a referenced runtime script.
- [x] Module 6 complete: route release-gating handled without changing visible pages.
- [x] Module 7 complete: non-visual Article 17/20 privacy mechanics added.
- [x] Module 8 complete: tests updated.
- [x] Module 9 complete: three consecutive clean verification passes.
- [x] Module 10 complete: adversarial review and retrospective recorded.

Completion note: All non-visual modules above passed the required three consecutive verification passes on 2026-06-04. Visual/design-system items remain deferred by explicit user instruction.

## BMAD Roles Used

- WDS Product Evolution: brownfield analyze, scope, specify, implement, acceptance-test cycle.
- BMAD Dev: small, scoped implementation in existing Astro/TypeScript patterns.
- BMAD QA/Test Architect: verification gates, regression coverage, repeatable pass criteria.
- BMAD Adversarial Reviewer: skeptical review after implementation to find what remains weak.
- Security/Privacy reviewer persona: OWASP Top 10, GDPR Article 17/20, DPIA, data minimization, and HITL handling.

## Audit Finding Triage

Implement now, non-visual:

- Headerless-origin bypass in `/api/newsletter` and `/api/workout-generator`.
- Raw requester identifiers in rate-limit keys and API logs.
- AAR body-size gap before `request.formData()`.
- Newsletter name sanitization inconsistency.
- Newsletter Turnstile backend/frontend mismatch, limited to non-visual token passthrough support.
- Static build hardening removes `wow-generator-v9.js` even though the page references it.
- Route availability mismatch, limited to sitemap/release metadata and tests so visible route output remains unchanged.
- Privacy rights mechanics, limited to API/helper groundwork so no visible privacy page changes are made.

Defer because visual or high-blast-radius:

- Colors, typography, spacing, card shadows, nav behavior, imagery, icons, and brand language changes.
- Adding visible dark/light toggle controls.
- Adding visible privacy tools to `/privacy`.
- Changing visible contact email text to `info@ruckingrevolution.org`.
- Removing `script-src 'unsafe-inline'` from enforced CSP. Current inline Astro scripts must be migrated first.

## Global Verification Rule

No module is compliant until it passes three consecutive clean verification rounds. A clean round means:

1. Unit tests pass with no failures.
2. Integration/API tests pass with no failures.
3. Security assertions pass with no known bypass left in the touched path.
4. UI/UX regression check confirms no intentional visual change in this pass.
5. End-to-end/static build check passes for affected public routes.
6. No new TypeScript, Astro check, build, console, or route warnings are introduced by the module.

If any pass fails, fix the issue and restart the three-pass counter for the affected module.

## Module 0 - Baseline And Visual Freeze

Goal: make the implementation restart-safe and prevent accidental design drift.

Steps:

1. Read `comparison-analysis.md`.
2. Read the parent-folder comparison file if active in the IDE.
3. Run `git status --short` and note that unrelated dirty files already exist.
4. Create or update this roadmap file.
5. Create/update `_bmad-output/_progress/00-design-log.md`.
6. Do not edit files whose only purpose would be visual output unless a later user message explicitly lifts the freeze.

Backwards compatibility:

- Existing UI must remain visually equivalent.
- Existing routes must continue to build.
- Existing form IDs and public script paths must stay stable.

Verification:

- Pass 1: confirm no CSS/token/layout files are touched by this module.
- Pass 2: confirm roadmap status reflects the latest user instruction.
- Pass 3: confirm no code behavior has changed yet.

## Module 1 - Strict Same-Origin Handling

Goal: close the headerless-origin CSRF bypass for newsletter and workout POST endpoints.

Files:

- `src/pages/api/newsletter.ts`
- `src/pages/api/workout-generator.ts`
- `test/adversarial.test.ts` or a new API-specific test file

Steps:

1. Locate the `if (!isSameOriginRequest(request))` blocks.
2. Remove the special allowance for requests with no `Origin` and no `Referer`.
3. Always return HTTP 403 when `isSameOriginRequest(request)` is false.
4. Keep the existing success path for same-origin POSTs.
5. Add tests that a headerless POST is blocked for both endpoints.
6. Add tests that a same-origin POST continues past the origin gate.

Backwards compatibility:

- Same-origin browser `fetch()` submissions remain valid.
- Error response shape remains `{ success: false, error: string }`.
- Method-not-allowed behavior remains unchanged.

Verification:

- Unit: helper tests for `isSameOriginRequest`.
- Integration: endpoint calls with same-origin, cross-origin, and headerless requests.
- Security: confirm no headerless POST reaches validation/rate limiting.
- UI/UX: no `.astro`, CSS, or visible text changes.
- E2E/static: build still emits the newsletter and workout pages.
- Repeat all checks three times.

## Module 2 - Data-Minimized Rate Limiting And Logging

Goal: avoid storing or logging raw IP/user-agent/email values.

Files:

- `src/lib/api-utils.ts`
- `src/pages/api/newsletter.ts`
- `src/pages/api/workout-generator.ts`
- `src/pages/api/aar.ts`
- `test/adversarial.test.ts`

Steps:

1. Update `getRequesterKey()` so it returns a deterministic SHA-256 based identifier with a short prefix, not raw `ip:user-agent`.
2. Keep `getRequesterIp()` available only for Turnstile remote IP checks.
3. Replace logs that include `email` with minimized metadata, such as requester key and optional email domain only if needed.
4. Keep rate-limit Redis key names stable except for the requester component.
5. Add tests proving `getRequesterKey()` does not contain the IP or user-agent.
6. Add tests proving different user-agent/IP pairs produce different keys.

Backwards compatibility:

- Rate limiting still works with Upstash and memory fallback.
- No public response payload changes.
- Existing Turnstile remote IP behavior remains available.

Verification:

- Unit: requester key hashing tests.
- Integration: rate-limit code accepts hashed key strings.
- Security: inspect logs and contexts for raw PII in touched routes.
- UI/UX: no visual files touched.
- E2E/static: build still succeeds.
- Repeat all checks three times.

## Module 3 - AAR Request Body Size Enforcement

Goal: enforce byte limits before parsing URL-encoded or multipart AAR form data.

Files:

- `src/lib/api-utils.ts`
- `src/pages/api/aar.ts`
- `test/adversarial.test.ts` or endpoint tests

Steps:

1. Add a helper that reads raw request bytes with a maximum byte limit.
2. Use that helper before calling `formData()` in `/api/aar`.
3. Reconstruct a new `Request` with the same URL, method, and headers using the bounded body bytes.
4. Call `formData()` on the reconstructed request.
5. Keep the existing content-length preflight check as a fast reject path.
6. Add tests where `content-length` is absent but the streamed body exceeds the limit.

Backwards compatibility:

- Valid `application/x-www-form-urlencoded` submissions still parse.
- Valid `multipart/form-data` submissions still parse.
- Existing 413 and 400 response shapes stay consistent.

Verification:

- Unit: raw byte helper rejects oversized streams.
- Integration: `/api/aar` rejects oversized no-content-length bodies before parsing.
- Security: confirm chunked multipart bypass is closed.
- UI/UX: no AAR page layout or form markup changes.
- E2E/static: AAR pages still build.
- Repeat all checks three times.

## Module 4 - Newsletter Sanitization And Turnstile Compatibility

Goal: consolidate user-provided newsletter field sanitization and prepare non-visual token passthrough.

Files:

- `src/pages/api/newsletter.ts`
- `public/scripts/newsletter-signup.js`
- `public/scripts/homepage-newsletter.js`
- `test/security.test.ts` or new newsletter API tests

Steps:

1. Use the same allowlist sanitizer style as AAR for newsletter name fields.
2. Remove ad hoc HTML tag regex stripping.
3. Keep maximum name and email lengths unchanged.
4. In public newsletter scripts, include `cf-turnstile-response` in JSON only if a matching form field exists.
5. Do not add visible Turnstile widgets in this pass.
6. Add tests proving script/backend payloads can carry the token without requiring UI changes.

Backwards compatibility:

- Forms without Turnstile fields still submit when Turnstile env vars are not configured.
- Forms with injected Turnstile tokens submit the token.
- Existing newsletter success/error response shapes stay unchanged.

Verification:

- Unit: sanitizer strips HTML/control characters from newsletter names.
- Integration: newsletter endpoint accepts same-origin valid JSON.
- Security: Turnstile remains enforced when both backend keys are set.
- UI/UX: no visible form markup changes.
- E2E/static: newsletter pages still build.
- Repeat all checks three times.

## Module 5 - Static Build Hardening Runtime Asset

Goal: stop the hardening step from deleting a script that the built page still references.

Files:

- `scripts/harden-dist.mjs`
- `test/productLaunch.test.ts` or a new hardening test

Steps:

1. Remove `scripts/wow-generator-v9.js` from the hardening removal list.
2. Keep removal of archived brand-build and sample webcomic assets.
3. Add a test or build assertion that any script referenced by `WorkoutGenerator.astro` is not listed for deletion.
4. Build and serve static output or inspect `dist/client/scripts/wow-generator-v9.js`.

Backwards compatibility:

- The WOW generator script path stays `/scripts/wow-generator-v9.js`.
- The hardening script still removes non-public archive/sample assets.

Verification:

- Unit: hardening list does not include referenced runtime scripts.
- Integration: `npm run build` preserves `dist/client/scripts/wow-generator-v9.js`.
- Security: confirm no archived brand-build directory is preserved by mistake.
- UI/UX: no component markup/style changes.
- E2E/static: `/train/workouts/` has no missing script 404 when served statically.
- Repeat all checks three times.

## Module 6 - Route Release-Gating Without Visual Changes

Goal: prevent public release metadata from presenting disabled placeholder/redirect routes as live functional content.

Files:

- `astro.config.mjs`
- `src/lib/featureFlags.ts` if shared route metadata becomes necessary
- route tests if available

Steps:

1. Keep visible route pages unchanged.
2. Update sitemap filtering so disabled feature-flag route prefixes are excluded from generated sitemap output by default.
3. Include `/routes`, `/events`, `/field-notes`, and `/lead/crew-tactics` route trees only when their matching public flags are enabled.
4. Keep `hiddenRoutes` behavior for backstage/style-guide/branding pages.
5. Add tests or build checks that disabled route prefixes do not appear in generated sitemap.
6. Add tests or build checks that enabling flags includes them again.

Backwards compatibility:

- Direct links to placeholder pages still resolve as before.
- The visible pages do not change.
- Sitemap no longer overpromises disabled content.

Verification:

- Unit: route visibility helper returns expected values for unset and enabled flags.
- Integration: generated sitemap excludes disabled gated routes.
- Security/SEO: no under-review placeholders are promoted by sitemap.
- UI/UX: pages remain visually unchanged.
- E2E/static: core routes `/`, `/learn`, `/train/workouts/`, `/privacy`, `/terms` still build.
- Repeat all checks three times.

## Module 7 - Article 17/20 Privacy Mechanics Without UI Wiring

Goal: add machine-readable privacy export/erasure mechanics without changing the privacy page UI.

Files:

- `src/lib/privacy.ts`
- `src/pages/api/privacy/export.ts`
- `src/pages/api/privacy/erasure.ts`
- `test/privacy.test.ts`

Steps:

1. Define the known client-side storage keys used by the site, including `theme`, `cookie_consent`, and `cookie_consent_timestamp`.
2. Add an Article 20 export endpoint that accepts a same-origin JSON snapshot from the browser and returns a structured export package.
3. Add an Article 17 erasure endpoint that accepts same-origin confirmation and returns a structured erasure instruction package for client-side state.
4. Do not persist submitted export data.
5. Do not add visible buttons or page text in this pass.
6. Add tests proving both endpoints block cross-origin and headerless POSTs.
7. Add tests proving exports are machine-readable JSON and minimized.

Backwards compatibility:

- No public page output changes.
- Endpoints are additive and do not affect existing routes.
- No new external provider or Google/Gemini dependency is introduced.

Verification:

- Unit: privacy helper includes known client-state keys.
- Integration: export/erasure endpoints enforce same-origin and JSON body limits.
- Security: no submitted data is logged or persisted.
- UI/UX: privacy page remains visually unchanged.
- E2E/static: API endpoints build under the Vercel adapter.
- Repeat all checks three times.

## Module 8 - Verification Harness

Goal: make the three-pass gate executable.

Commands per pass:

1. `npm test`
2. `npm run typecheck`
3. `npm run lint`
4. `npm run check-contrast`
5. `npm run build`

Additional manual/static checks:

- Confirm `git diff --name-only` does not include visual/token files except if touched by pre-existing unrelated changes.
- Confirm no new Google/Gemini APIs or model recommendations were introduced.
- Confirm generated static output retains `/scripts/wow-generator-v9.js`.
- Confirm `sitemap-index.xml` or `sitemap-0.xml` does not list disabled gated routes.

Three-pass rule:

- Run the full command set once.
- If clean, run it a second time without code changes.
- If clean, run it a third time without code changes.
- If any pass fails, fix the issue and restart from pass 1.

## Module 9 - Adversarial Review And Retrospective

Goal: close the audit loop with skeptical review and lessons learned.

Steps:

1. Review `git diff` as if looking for regressions, not just confirming success.
2. List at least ten potential issues or residual risks.
3. Mark each as fixed, deferred, or accepted with rationale.
4. Confirm no visual freeze violation occurred.
5. Record a short retrospective: what worked, what was risky, what should be done next.

Verification:

- Pass 1: adversarial review has concrete findings.
- Pass 2: each finding has a disposition.
- Pass 3: retrospective includes restart guidance for deferred modules.

## Deferred Visual/Legal UI Module

Do not implement until the user lifts the visual freeze.

Scope:

- Brand tone replacements.
- Color temperature changes.
- Typography/font loading changes.
- Card shadow, spacing, photography, data icon changes.
- Visible dark/light toggle controls.
- Visible privacy export/erasure tools on `/privacy`.
- Visible contact/legal email changes to `info@ruckingrevolution.org`.

Verification when later approved:

- Unit, integration, security, UI, UX, and end-to-end checks must pass three consecutive times.
- Browser screenshots must compare desktop and mobile states.
- Dark mode/light mode must be toggled and verified manually or through browser automation.
- WCAG contrast and axe checks must be clean.
- No tactical/cyberpunk/AI-SaaS visual drift may remain.
