# Comparison Analysis: Implementation Prompt vs. Design System Reference

**Document A** — [ruckrev-page-redesign-prompt.md](file:///C:/Users/alex_/.gemini/antigravity/brain/730b99b9-5f10-44e6-b4f4-73d69c9574d2/ruckrev-page-redesign-prompt.md) (my generated prompt, 1,047 lines)
**Document B** — [rucking_revolution_design (1).md](file:///C:/Users/alex_/Downloads/rucking_revolution_design%20(1).md) (the design system reference, 76 lines)

---

## Executive Verdict

The implementation prompt (A) is a **mechanical build spec** — it tells a developer *what to code and where*. The design system (B) is a **philosophical guardrail document** — it tells a developer *how things should feel*. They operate at different abstraction layers and are complementary, but there are **14 specific divergences** where the implementation prompt either contradicts, ignores, or insufficiently addresses the design system's intent.

> [!IMPORTANT]
> The design system explicitly exists to prevent the very kind of visual drift that the implementation prompt risks introducing. Without embedding Document B's principles, an executor could build something that looks "right" pixel-for-pixel but **feels wrong** tonally.

---

## Divergence Table

| # | Area | Design System (B) Says | Implementation Prompt (A) Does | Severity |
|---|------|------------------------|-------------------------------|----------|
| 1 | **Brand Tone** | "Civilian-First: Approachable endurance over tactical aggression" | Uses military vocabulary throughout: `.btn-military`, `.card-military`, "FIELD MANUAL", "operational readiness" | 🔴 High |
| 2 | **Font Loading** | Implied — Google Fonts needed for Archivo Narrow, IBM Plex Sans | No mention of Google Fonts preconnect or `<link>` tags for loading these fonts | 🔴 High |
| 3 | **Nav Behavior** | "Sticky top, transparent → solid transition on scroll, `backdrop-blur-md`" | No scroll-based transparency transition; static `bg-secondary` always | 🟡 Medium |
| 4 | **Visual Never List** | "NO tactical black", "NO faux-military jargon" (e.g., "Join the Crew" vs "Deploy to Sector") | Uses `.btn-military`, `.card-military`, "FIELD MANUAL" stamp, "operational readiness" | 🔴 High |
| 5 | **Photography Direction** | "High-quality, **natural-light** photography emphasizing **people in outdoor environments**" | Image specs describe "moody lighting", "tactical rucksack close-up", "rucker silhouette" — landscape-heavy, not people-first | 🟡 Medium |
| 6 | **Whitespace** | "Intentional whitespace: Large margins and stack spacing (`mt-stack-lg`)" | Tight spacing throughout: `py-12`, `gap-6`, `p-4` — no large-margin breathing room | 🟡 Medium |
| 7 | **Data Visualization** | Specifies "calendar grids with Heritage Red event blocks", "minimalist monochromatic stroke icons for duration/intensity/weight" | WOD and workout cards use plain bold text for metadata; no icon system specified | 🟡 Medium |

---

## Detailed Analysis by Section

### 1. Brand Vision & Identity — 🔴 Major Gap

**Document B establishes three Visual Guardrails:**
1. Civilian-First
2. Editorial Sophistication
3. Functional Clarity

**Document A violates guardrail #1 directly.** The existing codebase (which Document A preserves) uses CSS classes like `.btn-military`, `.card-military`, `.btn-military-primary`, `.btn-military-secondary`. The homepage uses a "FIELD MANUAL" stamp badge. The Train page says "operational readiness."

**The design system says:** *"NO faux-military jargon; use human-centric language (e.g., 'Join the Crew' vs 'Deploy to Sector')."*

> [!WARNING]
> **Substitution Required**: The implementation prompt should instruct the executor to **avoid** using `.btn-military` and `.card-military` classes on the four redesigned pages. Use `.btn-primary`, `.btn-secondary`, and `.card-border` instead. Replace "operational readiness" with "training foundations" or "fitness building." The "FIELD MANUAL" stamp should not appear on these pages.
>
> This does NOT require modifying global.css (those classes can remain for other pages) — it only requires the new page code to not reference them.

---

### 2. Color Palette — 🟡 Medium Gap

The design system defines five specific colors (below), BUT the design system color palette is an older version and should not be referenced!!

| Role | Design System (B) | Current Tokens (A references) | Delta |
|------|--------------------|-------------------------------|-------|
| Primary | `#8a1e1e` | `#8a1e1e` | ✅ Match |
| Surface | `#fbf9f5` (warm) | `#f7f9fa` (cool) | ⚠️ Different feel |
| On-Surface | `#1a1a1a` | `#11161a` | ⚠️ Minor |
| Container | `#f0f4f6` | `#eef2f4` | ⚠️ Minor |
| Outline | `#d6dbdd` | `#c9d3da` | ⚠️ Minor |

The primary brand color matches. The repo uses `#f7f9fa` which is a *cool white*. This is a deliberate design system choice: repo's cooler, more clinical tone.

> [!IMPORTANT]
> **Substitution NOT Required**
---

### 3. Typography — 🔴 Critical Gap

This may be deemed the **most significant divergence**, but the current live font types are deliberate. DO NOT CHANGE FONT TYPE. But do make sure the font injection is properly in place.
The design system names two specific fonts:
- **Headlines: Archivo Narrow** (Google Fonts)
- **Body: IBM Plex Sans** (Google Fonts)

The implementation prompt references the repo's tokens, which use system fallbacks:
- Headings: `"Arial Narrow", "Roboto Condensed", "Segoe UI"`
- Body: `"Segoe UI", system-ui`

**However**, looking at the live website's HTML (from the subagent research), the homepage *already* loads Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800
&family=IBM+Plex+Mono:wght@400;500;700
&family=IBM+Plex+Sans:wght@400;500;600;700
&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700
&display=swap" rel="stylesheet">
```

So the live site **does** load Archivo and IBM Plex Sans, but the `tokens.css` system font stacks are the fallbacks. The font loading happens in Layout.astro or via a separate mechanism (possibly in `<head>` via the SEO component or a direct `<link>` tag).


> [!CAUTION]
> **Addition Required**: The implementation prompt must:
> 1. Confirm that fonts are loaded via Google Fonts
> 2. If not, add a Google Fonts `<link>` for font type(s) in the page's frontmatter or head
> 3. Explicitly instruct the executor to verify the heading font renders as <chosen font>
>
---

### 4. Component Patterns — 🟡 Medium Gaps

#### Navigation
Design system says: **Sticky, transparent-to-solid on scroll, backdrop-blur-md** - this is a potential future enchancement
Implementation prompt says: Fixed `bg-secondary` header (matching current Layout.astro)

> **Addition**: Note this as a possible **future enhancement** in the prompt — the four pages should be *designed to work with* a future transparent nav by ensuring their hero sections have enough top padding and visual contrast even if the nav becomes transparent.

---

### 5. Visual "Never" List — 🔴 Critical Alignment Needed

The design system's "Never List" is a hard constraint that the implementation prompt needs to embed explicitly:

| Never | Prompt Status |
|-------|--------------|
| NO tactical black or "operator" aesthetics | ⚠️ Prompt uses `.card-military`, `.btn-military`|
| NO cyberpunk, neon, or glowing borders | ✅ Not present |
| NO generic card grids or decorative UI noise | ⚠️ Workout cards could feel generic without the photography-first approach |
| NO faux-military jargon | ⚠️ "FIELD MANUAL", "operational readiness" in existing copy |

> **Addition Required**: Add a "Visual Never List" section at the top of the implementation prompt (right after Critical Constraints) that reproduces Document B's guardrails verbatim. This ensures the executor has the guardrails visible before writing any code.

---

### 6. Layout Principles — 🟡 Medium Gaps

#### "Field Manual" Rhythm
Design system says: *"Content should feel structured but accessible, like a well-designed guide."*
The implementation prompt's section structure is good here — clear sections, headings, structured content.

#### Photography First
Design system says: *"High-quality, natural-light photography that emphasizes people in outdoor environments."*
The implementation prompt's image specs lean toward:
- Landscape/scenery shots (mountain sunsets, silhouettes)
- Object close-ups (tactical rucksack)
- Moody/dramatic lighting

> **Substitution**: Rewrite image descriptions to emphasize:
> - **People** (groups of diverse ruckers, smiling, natural light, outdoor trails)
> - **Natural light** (golden hour, daylight, avoid artificial light)
> - **Community activity** (people rucking together, not gear close-ups)
>
> The rucksack close-up in the About page should instead show **a person wearing the rucksack on a trail** — people, not products.

#### Intentional Whitespace - Possible future enhancement, user is unsure of the results, so no hard changes should be made on this.
Design system says: *"Large margins and stack spacing (`mt-stack-lg`)"*
The prompt uses tight spacing: `py-12`, `gap-6`, `p-4 md:p-5`

> **Possible Substitution**: Increase spacing throughout:
> - Section padding: `py-16 md:py-24` (not `py-12`)
> - Card gaps: `gap-8` (not `gap-6`)
> - Content padding: `p-6 md:p-8` (not `p-4 md:p-5`)
> - Between major sections: `mt-20 md:mt-28` dividers

---

## Concrete Additions to the Implementation Prompt

Based on this analysis, the following should be added or substituted:

### Addition 1: Design System Guardrails Section (new, top-level)

Insert immediately after "Critical Constraints":

```markdown
## Design System: Quiet Momentum & Practical Capability

### Visual Guardrails
1. **Civilian-First**: Approachable endurance over tactical aggression. No military aesthetics.
2. **Editorial Sophistication**: High-impact typography and generous whitespace.
3. **Functional Clarity**: Data-driven UI for performance tools.

### Visual Never List
- NO `.btn-military` or `.card-military` classes on these pages (buttons look fine, just swap out the naming convention)
- NO tactical/operator aesthetics
- NO faux-military jargon ("Deploy", "Sector", "Operational")

### Photography Direction
- People first, gear second - when gear, use real product images)
- Natural light (golden hour, daylight, avoid artificial lighting)
- Outdoor environments (trails, parks, urban paths, city streets, road)
- Diverse groups — mixed age, gender, fitness levels
- Community activity — people together, some solo hero shots

### Typography 
Inject Google Fonts link in page-scoped style if not already loaded.


```

### Addition 2: Replace Military-Class References

In every module's implementation instructions, replace:
- `.btn-military` / `.btn-military-primary` → `.btn-primary`
- `.btn-military-secondary` → `.btn-secondary`
- `.card-military` → `.card-border`
- `.stamp stamp-primary` → `.eyebrow` or plain label
- "FIELD MANUAL" → remove or replace with "GUIDE" / "ESSENTIALS"
- "operational readiness" → "training foundations"

### Addition 3, possible future addition: Whitespace Scaling

Update all spacing values:

| Current (A) | Replacement |
|-------------|-------------|
| `py-12` | `py-16 md:py-24` |
| `gap-6` | `gap-8 lg:gap-10` |
| `p-4 md:p-5` | `p-6 md:p-8` |
| `mb-6` | `mb-8 md:mb-12` |
| `py-8` | `py-12 md:py-16` |


### Addition 4: Data Visualization Icons

For the Train page workout cards metadata row, add:

```markdown
Use minimalist monochromatic SVG stroke icons:
- Clock icon (⏱) for TIME — 16×16, stroke-width 1.5, currentColor
- Weight icon (⚖) for LOAD — 16×16, stroke-width 1.5, currentColor  
- Intensity icon (a minimalist monochromatic svg stroke icon alternative to 📊) for INTENSITY — 16×16, stroke-width 1.5, currentColor

DO NOT use emoji. Use inline SVGs or a small icon set.
```

---

## Browser Verification Addendum

Browser verification adds release-gate evidence that should be reflected in the implementation prompt and follow-up hardening work:

- `npm run preview` starts, but serves all checked routes as 404. That makes the current preview command unreliable as a release gate for this adapter/output shape. See `package.json` line 16.
- Serving the static built output directly with `serve dist/client` loads key routes as 200, but `/train/workouts/` references `/scripts/wow-generator-v9.js`; that file is missing and produces a browser console 404. This confirms the existing hardening break between `src/components/WorkoutGenerator.astro` line 83 and `scripts/harden-dist.mjs` line 14.
- Dark-mode code exists, but the served pages do not contain actual `theme-toggle` or `theme-toggle-mobile` elements. The dark/light toggle is therefore not functionally available. See `src/components/Layout.astro` line 148.
- Served home/train output still exposes military-styled UI classes and language, so the brand override violation is user-visible, not just theoretical. See `src/pages/index.astro` line 143.

### Browser Results

- axe: 0 automated violations on static `/`, `/train/workouts/`, `/faq/`, `/terms/`, and `/privacy/`.
- Lighthouse static `/`: 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.
- Lighthouse static `/train/workouts/`: 100 Performance, 100 Accessibility, 96 Best Practices, 100 SEO, with the Best Practices reduction tied to the console error from missing `/scripts/wow-generator-v9.js`.

---

## Audit Result: External Draft Triage

The external draft is partially correct, but several claims are stale or overstated. Treat the GDPR items below as implementation risk flags, not legal advice. The official GDPR text ([Regulation (EU) 2016/679, Articles 17 and 20](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679)) establishes erasure and portability rights, but this code audit can only confirm whether the product implements mechanisms for handling them.

### Confirmed New Findings

- **Route availability / placeholder risk**: `/routes`, `/events`, and `/field-notes` render `UnderReviewNotice` by default because the corresponding feature flags default false. `/lead/crew-tactics` and `/lead/crew-tactics/generator` redirect to `/lead` unless `PUBLIC_SHOW_CREW_TACTICS=true`. This conflicts with sitemap/source descriptions that present these routes as functional content. `/gear` was not added as a finding because no current nav, sitemap, or source link promises `/gear`.
- **Newsletter and workout origin-header bypass**: `isSameOriginRequest()` returns false when both `Origin` and `Referer` are missing, but `/api/newsletter` and `/api/workout-generator` only block when at least one of those headers exists. Headerless POSTs can therefore proceed to validation and rate limiting. `/api/aar` does not share this bypass and blocks missing-origin submissions.
- **Newsletter Turnstile mismatch**: `/api/newsletter` verifies Turnstile only when both newsletter Turnstile keys are configured, while the newsletter forms do not render a Turnstile widget or submit `cf-turnstile-response`. Result: keys unset means no challenge is enforced; keys set means normal form submissions fail unless a token is injected by another client path.
- **Raw requester keys and PII in rate limiting/logs**: `getRequesterKey()` returns raw `ip:user-agent`; those keys are written to Upstash Redis or the in-memory fallback and also logged by AAR/newsletter rate-limit paths. Newsletter success logging also includes the submitted email address. Hash/minimize requester identifiers before persistence or logging.
- **AAR multipart size-limit gap**: `/api/aar` checks `content-length`, but if the header is absent it proceeds to `request.formData()` without a streaming byte cap. Chunked oversized `multipart/form-data` can bypass the preflight size check and allocate during parsing.
- **Privacy rights implementation gap**: The Privacy page lists erasure and portability rights, then directs users to email support. There is no `PrivacyTools` component, browser-state JSON export, or `/api/erasure` endpoint. If self-service privacy tooling is a release requirement, it remains unimplemented.
- **CSP hardening gap**: `vercel.json` allows `'unsafe-inline'` in `script-src`. This may be needed temporarily for inline Astro scripts, but it should be replaced with nonces or hashes before treating CSP as hardened.
- **Newsletter sanitization inconsistency**: Article bodies use `sanitizeArticleHtml()` and AAR fields use `sanitize-html`, but newsletter names still use ad hoc regex tag stripping before webhook delivery. Consolidate on `sanitize-html` or an equivalent allowlist sanitizer for all outbound user-provided fields.
- **Serverless rate-limit degradation**: If Upstash fails, `checkRateLimit()` falls back to process-local memory. In a serverless environment this is per-instance and cold-start reset, so it is not an equivalent abuse-control fallback.

### Draft Claims Not Confirmed / Not Added

- **`/gear` missing**: Not confirmed as a current broken route because `/gear` is not referenced by the active navigation, sitemap, or page source.
- **Article markdown XSS**: Not confirmed. Article bodies pass through `marked` and then `sanitizeArticleHtml()`, and inline Astro interpolations escape metadata by default. Static/generic author metadata and share widgets are product-quality issues, not a sanitization finding.
- **CrewTactics keyboard WCAG failure**: Not confirmed from source. The generator uses native buttons/selects, labels, and live-region status. The confirmed issue is route gating/redirect behavior, not keyboard failure.
- **AAR Turnstile bypass**: Not confirmed in the current code. AAR public submissions are disabled until webhook and Turnstile keys are configured, and `/api/aar` verifies Turnstile unconditionally once enabled. The optional/bypass issue applies to newsletter.
- **Cookie-consent race with analytics**: Not confirmed. The current cookie script has a reserved analytics initializer, but no active analytics bootstrap was found in the layout path.
- **Workout crash-recovery finding**: Not added separately. The stronger verified issue is that the public `/train/workouts/` page references `/scripts/wow-generator-v9.js`, while the hardening script removes that file from the build output.

---

## What Document B Does NOT Cover (but A does well)

The design system reference is intentionally silent on several things that the implementation prompt handles correctly:

| Topic | Design System (B) | Implementation Prompt (A) |
|-------|-------------------|---------------------------|
| Repo architecture | Silent | ✅ Comprehensive file map |
| CSP constraints | Silent | ✅ YouTube facade, map static image |
| GDPR/Norwegian law | Silent | [risk] Cookie/privacy copy exists, but no self-service export/erasure and API data-minimization risks remain |
| OWASP security | Silent | [risk] Security controls exist, but newsletter origin bypass, CSP `unsafe-inline`, and raw requester keys remain |
| SEO structured data | Silent | ✅ Schema.org, heading hierarchy |
| Feature flags | Silent | [risk] Conditional rendering exists, but default flags can serve under-review placeholders or redirects for routes listed as live |
| Verification protocol | Silent | ⚠️ Strong intent, but browser verification shows `npm run preview` is unreliable for this output shape |
| Deployment pipeline | Silent | ✅ Git → GitHub → Vercel checklist |
| Existing route preservation | Silent | [risk] Core files exist, but routes/events/field-notes are gated placeholders by default and CrewTactics redirects unless enabled |
| Responsive breakpoints | Silent | ✅ 375px → 1440px coverage |
| Dark mode compatibility | Silent | ⚠️ CSS variable strategy exists, but no served theme-toggle controls are present |

These are strengths of Document A that should be retained.

---

## Summary of Required Changes

| Priority | Change | Type |
|----------|--------|------|
| 🔴 Critical | Replace all `.btn-military`/`.card-military` references | Substitution |
| 🔴 Critical | Add font loading instructions | Addition |
| Critical | Fix route release gating: avoid public placeholders/redirects for routes listed as live | Substitution |
| Critical | Enforce strict origin/CSRF behavior for newsletter and workout APIs | Substitution |
| Critical | Align newsletter Turnstile frontend tokens with backend enforcement | Substitution |
| Critical | Hash/minimize requester identifiers before Redis storage or API logging | Substitution |
| Critical | Add streaming/body-size protection before AAR multipart parsing | Addition |
| 🟡 Medium | Rewrite image descriptions: people-first, natural light, avoid artificial lighting | Substitution |
| 🟡 Medium | Add monochromatic SVG icon specs for data visualization | Addition |
| 🟡 Medium | Note transparent nav as possible future enhancement | Addition |
| 🟡 Medium | Replace military jargon in copy text | Substitution |
| Medium | Add privacy export/erasure workflow if self-service privacy tooling is a release requirement | Addition |
| Medium | Replace `script-src 'unsafe-inline'` with nonces or hashes after inline script migration | Substitution |
| Medium | Consolidate newsletter input sanitization on `sanitize-html` or equivalent | Substitution |



Other Critical Findings
🔴 Critical: clean CI/deploy may fail. package.json calls scripts/harden-dist.mjs and scripts/check-contrast.js, but /scripts/ is ignored and those scripts are not tracked, while CI calls them. Evidence: package.json (line 14), .gitignore (line 65), .github/workflows/ci.yml (line 41).

🔴 Critical: build hardening removes a script still required by production UI. harden-dist.mjs removes scripts/wow-generator-v9.js, but WorkoutGenerator.astro loads it. Evidence: harden-dist.mjs (line 14), WorkoutGenerator.astro (line 83).

🔴 High: brand direction violates the project’s own civilian-first visual override. Production code still uses FIELD MANUAL, .btn-military, .card-military, and “operational readiness.” Evidence: index.astro (line 134), global.css (line 178), train/index.astro (line 11).

🔴 High: dark/light mode is effectively absent. Layout JS looks for missing toggle elements, and tokens are light-only. Evidence: Layout.astro (line 148), tokens.css (line 2). Must be fixed.

🔴 High: GDPR Article 17/20 are policy-only. Privacy text mentions erasure and portability, but no self-service erasure/export route or API was found. Evidence: privacy/index.astro (line 27), privacy/index.astro (line 34). Must be fixed.

🔴 High: CSP still allows inline execution. script-src 'unsafe-inline' and style-src 'unsafe-inline' remain active. Evidence: vercel.json (line 21). Must be fixed.

🔴 High: accessibility compliance is not proven and has blockers. Accent contrast fails real token pairings, some form controls lack labels, reduced motion is not handled, and current contrast tooling checks generic pairs instead of live components. Evidence: tokens.css (line 8), faq/index.astro (line 19), check-contrast.js (line 31). Must be remediated.

🟡 Medium: privacy minimization is weak. Newsletter logs raw email; CSP logs raw payload; AAR logs requester key material and forwards broad payloads upstream. Evidence: newsletter.ts (line 240), csp-report.ts (line 38), aar.ts (line 217). Must be remediated.

🟡 Medium: cookie consent overpromises. Privacy promises customizable preferences, but the UI only has accept/reject. Evidence: privacy/index.astro (line 155), CookieConsent.astro (line 15). Must be remediated.

🟡 Medium: release validation is incomplete. There is no three-pass CI gate, no E2E/browser smoke, no route crawl, no axe run in CI, no OWASP dynamic scan, and no redirect/backwards-compatibility tests.

Restart Checklist
Treat current dirty worktree as the audited target state.
Re-run clean verification before remediation planning: npm run typecheck, npm run lint, npx vitest run, npm run check-contrast, npm audit --audit-level=low --omit=dev, npm audit --audit-level=low.
Do not claim completion until three consecutive full verification cycles pass and all audit flags are resolved or formally waived.

What failed: existing QA/checklist artifacts are stale or contradictory, and local success does not equal CI/deploy success because important files are untracked/ignored.