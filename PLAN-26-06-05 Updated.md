# Sequential Remediation Plan

## Summary
Use `comparison-analysis.md` as the audit source of truth and treat `tasks/remediation-roadmap-2026-06-04.md` as prior non-visual hardening context. Work strictly in this order: CI/deploy, hardening, three-mode theme system, legal/privacy operations, CSP/log minimization, accessibility, brand realignment.

Do not advance past any module until it has three consecutive clean verification passes with no errors, warnings, console errors, axe violations, failed audits, or unwaived flags. BMAD operating model per module: WDS Product Evolution for brownfield scope, BMAD Architect for compatibility decisions, BMAD Dev for implementation, BMAD QA/Test Architect for gates, BMAD Code Review with Blind Hunter, Edge Case Hunter, and Acceptance Auditor, then a short retrospective before proceeding.

## Sequential Modules
1. **CI/Deploy Breakage**
   - Fix `.gitignore` so CI-required `scripts/*.mjs`, `scripts/*.js`, and required `test/*.ts` files are tracked; keep one-off `fix-*.js` utilities ignored.
   - Add deterministic scripts: `test:run`, `verify:static`, `test:e2e`, and `verify:full`; update CI to run Node 22, audits, typecheck, Astro check, unit tests, contrast, build, static route/asset verification, and Playwright smoke.
   - Do not use `npm run preview` as the release gate; verify built output and referenced assets directly.

2. **Broken Build Hardening**
   - Keep `scripts/wow-generator-v9.js` and every built HTML-referenced runtime asset out of the hardening removal list.
   - Harden only archived/sample/private build artifacts such as `brand-build` and sample webcomic assets.
   - Add a static asset-reference checker that fails if built HTML references missing scripts, styles, images, fonts, or module files.

3. **Three-Mode Theme System**
   - Replace the planned two-mode theme with `light`, `dark`, and `classic`.
   - `light`: accessible light theme, civilian-first, readable, not tactical.
   - `dark`: new calm dark theme with softer contrast than the current homepage; no premium-black, neon, glow, HUD, or command-panel styling.
   - `classic`: preserve the current homepage visual styling from the provided screenshots: charcoal background, red accents, sharp editorial contrast, section rhythm, button feel, borders, typography mood, and visual weight.
   - Do not overwrite the current homepage visual theme when adding calm dark mode. Extract the current look into `classic` and make it selectable alongside `light` and `dark`.
   - Move theme logic out of inline `Layout.astro` script into tracked external scripts, including a head-loaded `theme-init.js` to set `data-theme` before paint.
   - Render accessible desktop and mobile 3-way controls labeled `Light`, `Dark`, and `Classic`, with `aria-pressed`, visible focus states, 44px targets, and persistent `localStorage.theme = light|dark|classic`.
   - Language cleanup may change `FIELD MANUAL`, tactical phrasing, and class names, but must not change `classic` visual styling beyond text content itself.

4. **Legal/Privacy Operations**
   - Wire visible self-service Article 20 export and Article 17 erasure tools on `/privacy` to the existing `/api/privacy/export` and `/api/privacy/erasure` endpoints without server persistence.
   - Make sure visible support/contact addresses and mailto links use `info@ruckingrevolution.org` across privacy, terms, contact, footer/product CTAs, and legal modules.
   - Upgrade cookie consent from accept/reject only to accessible preferences while preserving `cookie_consent` compatibility; add `cookie_preferences` JSON for essential, analytics, and marketing categories.
   - Add a tracked DPIA/privacy-ops runbook covering data minimization, HITL server-side deletion review, retention, and third-party transfer notes.

5. **CSP/Log Minimization**
   - Remove executable inline scripts and inline style attributes from production pages; set Astro `build.inlineStylesheets: "never"` and disable/remediate Critters inline CSS before removing `style-src 'unsafe-inline'`.
   - Update `vercel.json` CSP to remove `script-src 'unsafe-inline'` and `style-src 'unsafe-inline'` only after build output proves no blocking violations.
   - Redact CSP report logging to category-level metadata only: directive, blocked origin if safe, document path, requester key, and request id. Never log raw report payloads, emails, IPs, user agents, form bodies, or full URLs with query strings.

6. **Accessibility**
   - Replace placeholder-only labels, unlabeled backstage controls, emoji-only affordances, insufficient focus states, and hard-coded contrast failures.
   - Add reduced-motion CSS, keyboard flows for nav/cookie/privacy/theme/workout tools, visible labels for newsletter forms, and live-region status for privacy actions.
   - Replace generic contrast checks with live token/component pair checks plus Playwright axe scans for `/`, `/train`, `/train/workouts/`, `/privacy`, `/terms`, `/contact`, `/faq`, and `/newsletter`.

7. **Brand Realignment**
   - Apply the visual override: civilian-first, editorial, practical, people/community-focused. Audience is rucking-curious civilians, beginners, community leaders, and returning exercisers; they may feel intimidated, skeptical, or privacy-conscious.
   - Production UI must not resemble tactical gear, military/operator styling, crypto dashboards, AI SaaS, neon/glassmorphism, fake HUDs, or generic card-grid templates.
   - Stop using `.btn-military`, `.card-military`, `FIELD MANUAL`, “operational readiness,” and faux-military copy in production UI. Keep legacy CSS aliases temporarily for backwards compatibility, but no production page may reference them.
   - Preserve `classic` as the current visual alternative while making copy and component naming civilian-first.
   - Keep current intended font families, but self-host non-system fonts if used; use readable parameters: body 16px minimum, 1.6-1.75 line height, 400/500/700 weights, open apertures, distinct glyphs, no cursive, no decorative faces, no negative letter spacing.

## Public Interfaces
- Preserve existing public routes and redirects; any renamed brand surface keeps backwards-compatible redirects.
- Preserve API response shapes for newsletter, workout, AAR, CSP report, privacy export, and privacy erasure.
- Public browser-state keys after remediation: `theme`, `cookie_consent`, `cookie_consent_timestamp`, and `cookie_preferences`.
- Valid `theme` values are `light`, `dark`, and `classic`; invalid or missing values default to `classic` until the user chooses otherwise.
- Do not add Google/Gemini models, APIs, telemetry, or new third-party analytics. Prefer local/static/client-side mechanics.

## Test Plan
Each module must pass three consecutive full cycles with no code changes between passes:

`npm ci` once from a clean checkout, then per pass:
`npm audit --audit-level=low --omit=dev`
`npm audit --audit-level=low`
`npm run typecheck`
`npm run lint`
`npm run test:run`
`npm run check-contrast`
`npm run build`
`npm run verify:static`
`npm run test:e2e`

Stage-specific checks: CSP header assertions, no missing built assets, no browser console errors, axe clean routes, cookie/privacy export/erasure flows, keyboard-only navigation, no unwaived OWASP/security findings, and brand banned-term/class scan excluding archived drafts and quoted historical data.

Theme verification must include:
- Homepage screenshots for `light`, calm `dark`, and `classic/current`.
- Mobile screenshots for all three modes.
- Contrast checks for all three modes.
- Reload persistence for all three modes.
- Keyboard operation of the 3-way theme control.
- Confirmation that language cleanup does not alter `classic` visual styling beyond text content itself.

## Assumptions And References
- The previous roadmap’s non-visual API work is treated as draft work in the dirty tree, not as completed release evidence until CI passes from tracked files.
- `classic` is the neutral name for the current screenshot-based homepage visual theme because it avoids tactical, military, or operator wording.
- Official external standards used: GDPR Regulation EU 2016/679, Datatilsynet Norway guidance, OWASP Top 10:2021, W3C WCAG, Norwegian universal design ICT regulations, and Astro’s documented `build.inlineStylesheets: "never"` option.
