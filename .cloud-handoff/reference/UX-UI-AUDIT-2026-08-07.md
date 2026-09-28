# Rucking Revolution UX/UI Audit — Authoritative Implementation Brief

**Site:** <https://ruckingrevolution.org>  
**Original live-audit date:** 2026-08-07  
**Consolidation date:** 2026-08-07  
**Status:** Authoritative audit and remediation implementation brief  
**Issue set:** UX-001 through UX-017  
**Scope:** Live UX/UI, responsive behaviour, themes, accessibility indicators, information architecture, publication state, content state, historical deployment evidence, and relevant implementation evidence

**Current production state:** <https://ruckingrevolution.org> intentionally serves the Coming Soon deployment. The full-site deployment and codebase are the remediation target. Unless a finding states otherwise, “release blocker” means a blocker for full-site republication; it does not claim that the defect is exposed on the current Coming Soon production page.

This document supersedes the earlier version of this audit and the subsequent historical-comparison discussion. An implementer should not need the conversation transcript to understand the confirmed findings, their order, their evidence boundaries, or what must remain unchanged.

## Executive assessment

Rucking Revolution does not need a broad redesign. The Learn–Train–Lead structure, global shell, article reading layout, responsive stacking, theme controls, and beige-canvas/warm-surface Light concept remain viable.

The final evidence identifies six immediate release-state or release-blocking areas:

1. **UX-016:** Unreviewed Product and Library material was unintentionally made public.
2. **UX-001:** The later-added Dark theme makes major headings unreadable across representative page families.
3. **UX-002:** The workout generator cannot perform its primary task because its runtime asset is missing from deployment.
4. **UX-003:** Settings tabs and FAQ, Privacy, and Terms deep links do not expose the requested content.
5. **UX-005:** Public Red Rucker surfaces contain fixed neutral colors that become unreadable or visually incorrect in enabled themes.
6. **UX-007:** Intended publication boundaries are not consistently enforced for Red Rucker episodes and disabled Routes, Events, and Field Notes entry points.

The confirmed deployment-A-to-deployment-B regressions are UX-002, UX-003, UX-016, and UX-017. Other findings have different histories and must not be mislabeled as regressions:

- UX-007, UX-008, UX-009, UX-011, UX-012, UX-013, UX-014, and relevant parts of UX-015 are historical defects or historical defects relative to the confirmed intended product state.
- UX-001, UX-004, UX-005, UX-006, and UX-010 are later-added user-visible defects or theme-integration defects. Deployment A did not provide a working Light/Dark or public Product state that should be restored wholesale.
- UX-004 and UX-006 are genuine Product QA findings, but the Product must first return to its intended non-public state under UX-016. They become pre-republication acceptance requirements rather than reasons to polish accidentally public material first.

The minimum effective intervention is targeted release-state restoration followed by targeted defect repair. It is not a rollback, redesign, theme rewrite, Product deletion, or content-governance programme.

## Historical comparison and amendments

The original audit inspected the full-site deployment associated with commit `32136a3d7a640af0c87d458f414aa130236b592c` and recorded UX-001 through UX-015. A later controlled comparison used:

- **Deployment A:** `dpl_3wULp4jP7ExuMpodoPpkYQm83wFz`, commit `0c6800ddf3fa026a5c75ea0fea348e3a51ecf08b`.
- **Deployment B:** `dpl_31xQnQ3LdGzidpK2sCKc8zLAJHs2`, commit `32136a3d7a640af0c87d458f414aa130236b592c`.

Vercel history established deployment B as the last production full-site deployment before the Coming Soon gate. The comparison did not promote, roll back, redeploy, or alias either deployment.

The comparison and confirmed product intent produced these material amendments:

- Deployment A had no comparable Light or Dark user theme. UX-001 is a defect in B's later-added Dark state, not evidence that an older working Dark system should be restored.
- The generator worked in A. B excluded its required script through `.vercelignore`, confirming UX-002 as a regression.
- A exposed usable standalone FAQ, Privacy, and Terms pages. B redirected them into a Settings controller that is incompatible with B's enforced Content Security Policy, confirming UX-003 as a regression with Very High root-cause confidence.
- Product publication in B was accidental. Product content, price, Gumroad action, Product/offer structured metadata, and Library/store listings were intended to remain non-public pending review and QA. This adds UX-016 and places it before Product theme or mobile polishing.
- The Product theme and narrow-mobile defects remain valid under UX-004 and UX-006, but they are pre-republication QA requirements.
- Red Rucker episode publication was intended to remain gated. An approved Episode 1 homepage preview may remain visible; availability messaging, calls to action, and actual episode access are separate states.
- B replaced the intended Episode 1 homepage preview with a generic placeholder. This adds UX-017.
- Routes, Events, and Field Notes were intended to be hidden from normal Learn entry points while their existing flags are disabled. Their underlying routes may remain where required for QA or backwards compatibility.
- A populated Library catalogue is not an improvement to preserve. Underlying Product implementation and data remain valuable QA work, but their public exposure does not.

Historical deployment evidence is evidence for behaviour and implementation boundaries. It is not a patch source and does not authorize copying old files, restoring an old build, or reverting a range of commits.

## Assessment framework

Severity and release priority are separate:

- **Critical severity:** Prevents a core task or makes substantial content unusable for a broad user group.
- **High severity:** Seriously degrades an important task, exposes material contrary to release intent, or prevents access to important information.
- **Medium severity:** Creates meaningful friction, inconsistency, or reduced comprehension without broadly preventing use.
- **Low severity:** Limited usability, semantic, content-quality, or visual refinement.

Release priority asks whether a defect should block full-site republication, a specifically identified present public state, or a later feature republication. It does not automatically follow severity. In this brief, P0 identifies a full-site republication blocker unless the row explicitly defines a narrower release boundary.

Technical conclusions use three evidence levels:

1. **Confirmed behaviour:** Reproduced in a running deployment.
2. **Confirmed implementation fact:** Directly observed in source, deployment output, network behaviour, response headers, build configuration, or repository history.
3. **Root-cause inference:** A causal explanation connecting those facts, with stated confidence.

Explicit product and release intent is authoritative for deciding whether exposure is correct. Public availability in a historical deployment does not prove that publication was intended.

## Governing implementation constraint

**Inspection may be broad enough to understand shared dependencies. Modification must remain targeted and surgical.**

For every issue:

1. Record the exact affected route, component or file, selector, token, flag, viewport, theme, and state where established.
2. Separate confirmed behaviour, confirmed implementation facts, and causal inference.
3. Determine whether the defect is genuinely shared or only produces similar symptoms in separate implementations.
4. Make the smallest change that resolves the confirmed defect or restores the confirmed visibility boundary.
5. Verify the affected route and state first, then directly adjacent or shared behaviour, then the broader regression set justified by the dependency.
6. Preserve unaffected Light, Dark, and Classic behaviour, existing route compatibility, approved public content, and protected QA material.

Do not:

- perform repository-wide search-and-replace;
- replace every `text-secondary`, `bg-white`, gray utility, or neutral hex value;
- perform a broad neutral-color migration or theme rewrite;
- refactor a component library to solve a local defect;
- copy historical files or components wholesale;
- revert broad commits because one older behaviour was desirable;
- delete underlying Product, comic, or Under Review QA content to restore publication boundaries;
- weaken Content Security Policy to make an inline controller run;
- redesign Product, Library, Red Rucker, navigation, or the homepage unless a confirmed dependency makes a local structural change necessary.

Before changing a shared token, enumerate its materially different consumers and classify them as foreground, background, button, brand, decorative, or unrelated. Change a shared token only if those consumers support the same semantic correction. Otherwise introduce the narrowest dedicated token or local semantic mapping required by the confirmed failing component family.

Before changing a publication flag or record state, enumerate every public consumer driven by that state. Verify visible HTML, direct routes, structured metadata, sitemap or discovery output, and other confirmed public representations. Do not assume one flag reaches every consumer without testing it.

## Audit and comparison coverage

The live audit covered:

- Homepage; Learn, Train, and Lead hubs
- Articles index, tag route, and representative article detail
- Library routes and Product detail
- Workout generator, full workout catalogue, and representative workout detail
- Ruck Clubs, Red Rucker, Settings, Contact, Newsletter, and Start Here
- AAR overview/archive, Routes, Events, Field Notes, Recommended Reading, and International Events
- Footer, primary navigation, mobile navigation, theme controls, forms, tabs, selectors, buttons, error states, and internal transitions
- Light, Dark, and Classic themes
- Desktop, conventional mobile, and narrow-mobile stress widths

The historical comparison directly retested representative desktop routes, themes, generator behaviour, Settings deep links, Product and Library availability, Red Rucker, secondary navigation, content-state entry points, Contact, AAR data, and 404 behaviour.

Historical mobile comparison is limited. A temporary browser viewport override did not produce a reliable 320px CSS viewport for deployment A. B's original mobile measurements remain valid, while claims of A/B mobile equivalence rely only on unchanged source or DOM evidence and are marked accordingly.

The audit did not complete a purchase, create a real newsletter subscription, invoke a local email client, or complete a full physical-screen-reader session. It makes no claim of overall WCAG conformance.

## Classification and sequencing ledger

| ID | Final classification | Severity | P0–P3 | Release condition | Estimated complexity | Implementation sequence |
|---|---|---|---|---|---|---|
| UX-001 | Later-added Dark-theme defect | Critical | P0 | Full-site republication blocker: enabled Dark hierarchy | Medium | Immediate blocker work after UX-016 |
| UX-002 | Confirmed regression | High | P0 | Full-site republication blocker: generator task | Low | Immediate blocker work |
| UX-003 | Confirmed regression | High | P0 | Full-site republication blocker: legal/help navigation | Medium | Immediate blocker work |
| UX-004 | Later-visible Product QA defect | High | P1 | Blocker before Product republication | Medium | Pre-republication Product QA after UX-016 |
| UX-005 | Later-visible theme-integration defect | High | P0 | Full-site republication blocker: enabled Red Rucker themes | Low | Immediate public-surface repair |
| UX-006 | Later-visible Product QA defect | High | P1 | Blocker before Product republication | Medium | Pre-republication Product QA after UX-016 |
| UX-007 | Historical defect relative to intended product state | High | P0 | Full-site republication blocker: disabled Red Rucker episode states and disabled Routes, Events, and Field Notes entry points | Medium | Immediate visibility-boundary work |
| UX-008 | Historical defect | Medium | P2 | Important discoverability refinement | Low | Subsequent targeted improvement |
| UX-009 | Historical defect | Medium | P2 | Important orientation and IA refinement | Medium | Subsequent targeted improvement; Library decision required |
| UX-010 | Later-added Light-theme integration defect | Medium | P2 | Post-UX-004/UX-005 Light-theme verification checkpoint | Low | Reverify after UX-004 and UX-005; no presumed code change |
| UX-011 | Historical defect; mobile A/B magnitude partly unverified | Medium | P2 | Important mobile discoverability refinement | Medium | Subsequent targeted improvement |
| UX-012 | Historical defect | Low/Medium | P3 | Recovery polish | Low | Subsequent targeted improvement |
| UX-013 | Historical defect | Low/Medium | P3 | Interaction-clarity polish unless Contact is product-critical | Low | Subsequent targeted improvement |
| UX-014 | Historical encoding defect; zero semantics unresolved | Low | P3 | Content-integrity polish with unresolved data decision | Medium | Subsequent targeted improvement |
| UX-015 | Historical residual interaction-state defects with later partial improvements | Low | P3 | Interaction and target polish | Low | Subsequent targeted improvement |
| UX-016 | Confirmed regression | High | P0 | Full-site republication blocker: Product and Library release state | Medium | First release-state correction |
| UX-017 | Confirmed regression | Medium | P2 | Confirmed visual regression | Low | After UX-007, or in the same narrowly scoped Red Rucker module if safer |

Complexity estimates describe implementation and verification breadth, not elapsed time.

## P0/P1 and confirmed-regression evidence register

| ID | Route or surface | State, theme, or viewport | Observed result | Intended or expected result | Implementation evidence | Classification | Severity | Release priority | Root-cause confidence |
|---|---|---|---|---|---|---|---|---|---|
| UX-016 | `/`, `/library`, `/learn/library`, `/library/ruck-your-way-out`, public metadata and discovery surfaces | Full-site publication state | Unreviewed Product content, price, Gumroad action, listings, detail route, and Product/offer JSON-LD are public in the full-site target | Unapproved Product and store material remains non-public while underlying QA work is retained | `src/data/products.ts` changed `ruck-your-way-out` from `published: false` to `published: true`; B removed relevant homepage and detail feature-gate checks | Confirmed regression | High | P0 — full-site republication blocker | Very high |
| UX-001 | `/`, `/learn`, `/train`, `/lead`, `/settings`, `/learn/articles` | Full-site Dark; desktop and representative mobile states | Heading foreground is approximately `#0f1418` over `#14191d`–`#1b2228`, approximately 1.05:1–1.15:1 | Tested headings meet the applicable contrast threshold and preserve hierarchy | Dark `--rr-color-secondary` reaches foregrounds through `.hero-title`, `.rr-section-heading`, and route `text-secondary` usages in `src/pages/learn/index.astro`, `src/pages/train/index.astro`, `src/pages/lead/index.astro`, `src/pages/settings/index.astro`, and `src/pages/learn/articles/index.astro`; `.proof-strip` and `.recruit-section` are protected background consumers | Later-added Dark-theme defect | Critical | P0 — full-site republication blocker | Very high |
| UX-002 | `/train/workouts` | Full-site desktop and representative mobile states | No generated cards; controls do not change output; live-region instruction remains unchanged | Generate the requested workouts, randomise when requested, and announce the result | Required `/scripts/wow-generator-v9.js` returns 404; `.vercelignore:19` excludes `public/scripts/wow-generator-v9.js` | Confirmed regression | High | P0 — full-site republication blocker | Very high |
| UX-003 | `/settings?tab=faq`, `?tab=privacy`, `?tab=terms`; redirects from `/faq`, `/privacy`, `/terms` | Full-site pointer, keyboard, and query-string states | About remains selected and visible; requested tab state stays false | Requested panel becomes visible and ARIA, URL, focus, and history state stay synchronized | Inline controller in `src/pages/settings/index.astro`; enforced `script-src 'self'` CSP in `vercel.json` has no inline allowance, nonce, or matching hash | Confirmed regression | High | P0 — full-site republication blocker | Very high |
| UX-005 | `/red-rucker` | Full-site Light and Dark | Fixed white/gray surfaces and headings do not adapt and can become inconsistent or unreadable | Public gated landing state remains readable in every enabled theme | `bg-white`, `text-gray-900`, `text-gray-700`, `text-gray-600`, and `text-gray-500` bypass theme roles across the page canvas, headings, Coming Soon panel, and cross-reference cards in `src/pages/red-rucker/index.astro` | Later-visible theme-integration defect | High | P0 — full-site republication blocker | High |
| UX-007 | Homepage Red Rucker state, `/red-rucker`, `/red-rucker/[episode]`, Learn cards for `/routes`, `/events`, `/field-notes` | Full-site disabled or under-review publication state | Homepage availability language implies live issues; direct episode routes remain consumable; disabled Learn destinations remain normal links | Approved preview may remain, but unpublished episodes are not consumable or discoverable and disabled Learn cards are absent | `showComics` / `PUBLIC_SHOW_COMICS`, `showRoutesContent` / `PUBLIC_ROUTES_ENABLED`, `showEventsContent` / `PUBLIC_EVENTS_ENABLED`, and `showFieldNotesContent` / `PUBLIC_FIELD_NOTES_ENABLED` are defined in `src/lib/featureFlags.ts`; affected consumers are in `src/pages/index.astro`, `src/pages/red-rucker/[episode].astro`, and `src/pages/learn/index.astro`; B's `src/lib/routeVisibility.mjs` already gates useful sitemap output | Historical defect relative to intended product state | High | P0 — full-site republication blocker; route mechanism unresolved | Very high for observed exposure; final route-handling method unresolved |
| UX-004 | `/library/ruck-your-way-out` | Dark; desktop and mobile | Fixed dark neutral text remains dark on Dark surfaces | Product is theme-correct before intentional republication | `text-gray-900`, `text-gray-700`, `text-gray-600`, `text-gray-500`, and `bg-white` bypass theme roles across the title, description, benefits, included-file cards, price, and related-Product area in `src/pages/library/[slug].astro` | Later-visible Product QA defect | High | P1 — blocker before Product republication | High |
| UX-006 | `/library/ruck-your-way-out` | Audited 320px stress width | Media precedes decision information; Share row extends beyond viewport | Decision information appears early and no horizontal overflow occurs | Product layout in `src/pages/library/[slug].astro`; Share row in `src/components/ShareButtons.astro` | Later-visible Product QA defect | High | P1 — blocker before Product republication | High; deployment A had no comparable public Product state |
| UX-017 | Homepage Red Rucker preview | Default homepage state | Actual Episode 1 artwork is replaced by a generic placeholder while the rendered caption remains `EPISODE 1: FIRST MISSION` | Approved Episode 1 artwork remains the public preview without publishing episodes | `src/data/comics.ts` changed the image from `/assets/sample-webcomic-01.png` to `/images/comics/red-rucker-placeholder.svg`; `.vercelignore` excludes `public/assets/sample-webcomic-*.png`; homepage renderer remained materially intact | Confirmed regression | Medium | P2 — confirmed visual regression | Very high |

Do not invent screenshot IDs. Add screenshot or visual-regression identifiers only when implementation work captures them.

## Findings and implementation boundaries

### UX-001 — Systemic Dark-theme hierarchy failure

**Classification:** Later-added Dark-theme defect. Deployment A had no comparable Dark user state.

**Affected routes and state:** `/`, `/learn`, `/train`, `/lead`, `/settings`, and `/learn/articles` in Dark, with representative desktop and mobile states.

**Confirmed behaviour:** Primary headings and section labels become effectively unreadable. Measured examples were approximately 1.05:1–1.15:1, below the 3:1 large-text and 4.5:1 normal-text thresholds.

**Confirmed implementation facts:** Dark sets `--rr-color-secondary` near black. That token reaches confirmed foreground failures through `.hero-title` in `src/styles/home.css`, `.rr-section-heading` in `src/styles/global.css`, and route-level `text-secondary` usages in `src/pages/learn/index.astro`, `src/pages/train/index.astro`, `src/pages/lead/index.astro`, `src/pages/settings/index.astro`, and `src/pages/learn/articles/index.astro`. The same token also has materially different, legitimate background consumers including `.proof-strip` and `.recruit-section` in `src/styles/home.css`.

**Causal assessment:** Semantic overloading is the confirmed implementation relationship. A global change to `--rr-color-secondary` could repair foregrounds while breaking bands, buttons, or other background uses. Root-cause confidence is Very High.

**Impact:** Users lose page titles, section structure, card labels, and orientation.

**Severity:** Critical  
**Release priority:** Blocker for full-site republication  
**Scope:** Theme-wide across confirmed component families

**Narrow correction:** Map each confirmed failing foreground consumer to its selector and token chain. Use a shared-token change only if every materially different consumer supports it. Otherwise add the narrowest heading or foreground semantic role and migrate one confirmed component family at a time.

**Must remain untouched:** Legitimate dark-band uses of `secondary`, Light and Classic output, intentional brand colors, and untested `text-secondary` consumers.

**Regression checks:** Record foreground, background, font size, and weight on each representative route; verify applicable contrast; inspect bands and buttons that retain `secondary` as a background; test Light, Dark, Classic, hover, focus, active, selected, visited, and disabled states where present.

### UX-002 — Workout generator runtime failure

**Classification:** Confirmed A-to-B regression.

**Affected route and files:** `/train/workouts`, `src/components/WorkoutGenerator.astro`, `public/scripts/wow-generator-v9.js`, `.vercelignore`, and the extracted `src/styles/wow-generator-v9.css`.

**Confirmed behaviour:** A generated a workout on load, changed output on reroll, and updated the status region. B produces no cards or status change.

**Confirmed implementation facts:** A served `/scripts/wow-generator-v9.js`. B returns 404. B added `.vercelignore:19`, which excludes the exact required public script. The component still references that path.

**Causal assessment:** Missing deployment output is the overwhelmingly likely and sufficiently bounded cause. Confidence is Very High.

**Impact:** Users cannot complete the advertised primary Train task.

**Severity:** High  
**Release priority:** Blocker for full-site republication while the generator remains a primary Train destination  
**Scope:** Workout generator and deployment packaging

**Narrow correction:** Remove only the exclusion affecting `public/scripts/wow-generator-v9.js`, or otherwise ensure that exact referenced asset is emitted. Add a build or smoke assertion that fails when the runtime path is absent.

**Must remain untouched:** Extracted generator CSS, current generator markup, workout data, print styling, other `.vercelignore` entries, and unrelated scripts.

**Regression checks:** Confirm asset 200 response in clean build and deployed output; initial generation; count, filter, and selector behaviour; reroll changes output; live-region update; keyboard activation; desktop and mobile rendering. Browse All Workouts is a separate UX-008 resilience improvement, not part of the causal regression patch.

### UX-003 — Settings and compliance navigation failure

**Classification:** Confirmed A-to-B regression.

**Affected routes and files:** `/settings?tab=faq`, `?tab=privacy`, `?tab=terms`, redirects from `/faq`, `/privacy`, `/terms`, `src/pages/settings/index.astro`, the three redirect pages, and `vercel.json`.

**Confirmed behaviour:** Query-string deep links and tab activation leave About selected and visible. A's standalone FAQ, Privacy, and Terms routes exposed usable content. B redirects those routes into the non-functional Settings state.

**Confirmed implementation facts:** The Settings controller is inline. The deployed enforced CSP allows same-origin and Cloudflare scripts but does not allow arbitrary inline scripts through `unsafe-inline`, a nonce, or a matching hash.

**Causal assessment:** The markup/header incompatibility is deterministic and raises root-cause confidence to Very High. A separate deployed console report is not required to establish that the inline controller is disallowed.

**Impact:** Important support, privacy, and legal content is not exposed through the intended navigation. No equivalent usable B route was found.

**Severity:** High  
**Release priority:** Blocker for full-site republication  
**Scope:** Settings and global footer flows

**Narrow correction:** Move only the tab-switching controller into a same-origin external module permitted by the existing CSP.

**Must remain untouched:** Strict CSP, unified Settings content, redirects, FAQ search, privacy tools, cookie controls, and unrelated Settings panels.

**Regression checks:** Pointer and keyboard activation; FAQ, Privacy, and Terms query deep links; redirects; `aria-selected`; tab and panel relationships; focus placement; browser history; panel visibility; direct refresh; no new CSP violation; Light, Dark, and Classic output.

### UX-004 — Product theme QA before republication

**Classification:** Later-visible Product QA defect. It is not evidence that Product publication was intended.

**Affected route and state:** `/library/ruck-your-way-out` in Dark, across desktop and mobile. Primary file: `src/pages/library/[slug].astro`.

**Confirmed behaviour:** Fixed dark neutral headings and text remain dark on Dark surfaces. Literal-white areas do not participate in theme adaptation.

**Confirmed implementation facts:** Product uses `text-gray-900`, `text-gray-700`, `text-gray-600`, `text-gray-500`, and `bg-white` rather than the active semantic surface and foreground roles. Confirmed regions include the title, description, benefits, included-file cards, price, and related-Product area in `src/pages/library/[slug].astro`. The template existed before B but was not a comparable public A state.

**Causal assessment:** Fixed theme-bypassing neutrals explain the tested states with High confidence.

**Impact:** Product cannot be intentionally republished with Dark enabled while important information is unreadable.

**Severity:** High  
**Release priority:** Blocker before Product republication; UX-016 gating comes first  
**Scope:** Product detail

**Narrow correction:** After UX-016 restores the visibility boundary, replace only the fixed neutral declarations proven to produce wrong Product theme results. Reuse an existing semantic role only where its meaning matches.

**Must remain untouched:** Product publication state, underlying Product data, price logic, Gumroad configuration, artwork, structured-data logic, other neutral utilities, and unrelated Library components.

**Regression checks:** Product QA environment only until publication is approved; Light, Dark, and Classic; headings, body text, price, benefits, purchase region, Share controls, related Product area, focus and hover states; confirm no public Product exposure during QA.

### UX-005 — Red Rucker theme adaptation failure

**Classification:** Later-visible theme-integration defect. Fixed neutrals existed historically, but A had no comparable Light/Dark state.

**Affected route and state:** `/red-rucker` in Light and Dark. Primary file: `src/pages/red-rucker/index.astro`.

**Confirmed behaviour:** Fixed white and gray combinations do not adapt. Headings or content can become inconsistent or unreadable when the active theme changes.

**Confirmed implementation facts:** The page contains `bg-white`, `text-gray-900`, `text-gray-700`, `text-gray-600`, and `text-gray-500` across the page canvas, headings, explanatory copy, episode cards, Coming Soon panel, and cross-reference cards in `src/pages/red-rucker/index.astro`. Those declarations are unchanged across theme transitions.

**Causal assessment:** Component-level theme bypass is the confirmed relationship. Confidence is High.

**Impact:** The public gated landing state remains visually broken in enabled themes even when episode publication is handled correctly.

**Severity:** High  
**Release priority:** Blocker for full-site republication while the affected Red Rucker state remains included in enabled themes  
**Scope:** Red Rucker landing page

**Narrow correction:** Change only the specific fixed neutral declarations that fail in confirmed Light or Dark states.

**Must remain untouched:** Episode publication state, homepage preview asset, intentional comic colors, artwork, logos, and unrelated Red Rucker layout or copy.

**Regression checks:** Public gated landing in Light, Dark, and Classic; headings, Coming Soon panel, explanatory text, cross-reference surfaces, links, focus, and hover; verify that no episode becomes public.

### UX-006 — Product narrow-mobile hierarchy and reflow

**Classification:** Later-visible Product QA defect. B's accidental publication exposed an older dormant layout; A had no comparable public Product route.

**Affected route, viewport, and files:** `/library/ruck-your-way-out` at the audited 320px stress width; `src/pages/library/[slug].astro` and `src/components/ShareButtons.astro`.

**Confirmed behaviour:** Large media precedes title, price, value proposition, and action. The Share area caused horizontal overflow. Some visible controls measured below 24px in one dimension.

**Confirmed implementation facts:** Product renders media before decision information in the mobile flow. The Share container uses a single flex row without confirmed narrow-width wrapping.

**Causal assessment:** Layout and wrapping causes are confirmed. Historical A mobile comparison was unavailable because Product was not public and the attempted A viewport override was unreliable.

**Impact:** Decision information is delayed and narrow-screen operation becomes awkward.

**Severity:** High  
**Release priority:** High and blocker before Product republication  
**Scope:** Product detail

**Narrow correction:** After UX-016, show one cover followed by title, price, value, primary action, and key benefits on mobile. Place previews later. Permit the Product Share controls to wrap without changing unrelated Share consumers.

**Must remain untouched:** Public gating, desktop order unless a verified shared rule requires a minimal adjustment, unrelated Share instances, Product content, and broader Library layout.

**Regression checks:** Protected Product QA at 320px, 360px, and 390px; 200% zoom; increased text spacing; long title; no horizontal overflow; action visibility; Share wrapping; target-size evaluation including WCAG 2.5.8 exceptions; unchanged desktop and theme states.

### UX-007 — Intended content visibility boundaries are not enforced

**Classification:** Historical defect relative to confirmed intended product state.

**Affected routes, components, and flags:** Homepage Red Rucker section; `/red-rucker`; `/red-rucker/[episode]`; Learn cards for `/routes`, `/events`, and `/field-notes`; `src/pages/index.astro`; `src/pages/red-rucker/index.astro`; `src/pages/red-rucker/[episode].astro`; `src/pages/learn/index.astro`; `src/lib/featureFlags.ts`; and `src/lib/routeVisibility.mjs`. The confirmed flag pairs are `showComics` / `PUBLIC_SHOW_COMICS`, `showRoutesContent` / `PUBLIC_ROUTES_ENABLED`, `showEventsContent` / `PUBLIC_EVENTS_ENABLED`, and `showFieldNotesContent` / `PUBLIC_FIELD_NOTES_ENABLED`.

**Confirmed behaviour:** Homepage messaging claims available issues and regular updates while the landing reports hidden episodes. Direct episode routes return consumable 200 responses in both A and B even when listing state is gated. Routes, Events, and Field Notes remain normal Learn links while their flags and destination copy identify them as under review.

**Confirmed product intent:** The Episode 1 preview visual may remain public. Availability messaging and calls to action must not imply that unpublished episodes are live. Unreviewed episode content must not be publicly consumable or discoverable. Disabled Routes, Events, and Field Notes cards must be absent from normal public Learn entry points.

**Confirmed implementation facts:** Homepage preview, homepage availability copy, and episode access share related data but represent different states. `src/pages/red-rucker/[episode].astro` builds routes from comic records and shows a warning when disabled rather than enforcing non-consumability. Learn already reads the three feature flags but still renders normal anchor cards. B's route-visibility helper already provides useful sitemap exclusions for the disabled route families.

**Causal assessment:** Visibility-state conflation is confirmed. The exact unpublished direct-route behaviour remains a required implementation decision because URL and backwards-compatibility requirements are unresolved.

**Impact:** Users and crawlers can reach material contrary to confirmed review state, and public entry points misrepresent availability.

**Severity:** High  
**Release priority:** Blocker for full-site republication for both the confirmed disabled Red Rucker episode states and the disabled Routes, Events, and Field Notes normal public entry points  
**Scope:** Red Rucker publication state and three Learn entry points

**Narrow correction:** Separate three states:

- Keep the approved homepage preview visual public.
- When episodes are unpublished, suppress availability claims and normal episode calls to action that imply live content.
- Before selecting a route mechanism, inspect the existing unpublished-route pattern. Enforce non-consumability and non-discoverability while preserving URL and backwards-compatibility behaviour where appropriate.
- When the existing Routes, Events, and Field Notes flags are disabled, suppress only those confirmed Learn cards.

Do not create replacement non-navigable or status cards unless separately requested.

**Must remain untouched:** Approved Episode 1 preview, underlying episode and Under Review content, useful sitemap gating, unrelated Learn cards, unrelated feature flags, and QA or compatibility routes that can remain without exposing unpublished content.

**Regression checks:** Disabled and enabled flag states; homepage image, caption, availability language, CTA target, and link behaviour; direct episode URL response and content exposure; canonical, sitemap, and discoverability output; Learn card presence for each individual flag; unaffected Learn cards; backwards-compatible URL behaviour agreed during pre-implementation inspection.

### UX-008 — Available resources are poorly prioritised

**Classification:** Historical defect.

**Affected routes and files:** Homepage, `/start-here`, `/train/workouts`, `/train/workouts/all`, `src/pages/start-here/index.astro`, `src/pages/train/workouts/index.astro`, and `src/pages/train/workouts/all/index.astro`.

**Confirmed behaviour:** Start Here and the 39-workout catalogue exist but receive weak inbound exposure. The generator does not present the catalogue as recovery.

**Confirmed implementation facts:** A and B both contain the resources. Repository search found no meaningful source link to `/train/workouts/all` and no inbound Start Here source link beyond its own metadata at the time of comparison.

**Causal assessment:** This is an information-priority and recovery-path defect, not evidence that unavailable content should be published.

**Impact:** The site underuses existing reviewed material and provides poor recovery from UX-002.

**Severity:** Medium  
**Release priority:** Medium  
**Scope:** Homepage and Train information architecture

**Narrow correction:** Add Browse All Workouts inside the generator flow and test one existing first-time entry point for a direct Start Here link.

**Must remain untouched:** Global navigation and homepage structure unless task testing proves the local links insufficient; Product and Under Review publication state.

**Regression checks:** Link visibility, destination correctness, keyboard focus, mobile placement, generator failure/recovery state, and absence of new navigation duplication.

### UX-009 — Weak parent orientation and duplicate Library routes

**Classification:** Historical defect.

**Affected routes and files:** Representative tested secondary families `/learn/articles/[slug]`, `/train/workouts`, and `/lead/ruck-clubs`; both `/library` and `/learn/library`; `src/components/Layout.astro`; `src/pages/library/index.astro`; and `src/pages/learn/library/index.astro`.

**Confirmed behaviour:** Secondary routes often leave all primary navigation items inactive. Both Library routes exist with distinct canonicals.

**Confirmed implementation facts:** Shared navigation uses exact `currentPage === link` matching. B improved exact-route `aria-current`, but it did not add parent-family mappings. Both Library routes existed in A and B.

**Causal assessment:** Exact matching explains the confirmed orientation loss. The final conceptual position of Library is unresolved.

**Impact:** Returning users lose section context, and duplicate Library routes complicate maintenance and discovery.

**Severity:** Medium  
**Release priority:** Medium  
**Scope:** Multiple secondary routes and Library IA

**Narrow correction:** Add parent-state mappings only for the confirmed route families. Decide Library's conceptual position before selecting one canonical route. Inventory inbound links and define a backwards-compatible redirect before consolidating.

**Must remain untouched:** B's top-level `aria-current`, unrelated route states, Product public gating under UX-016, and both Library routes until the canonical decision and compatibility plan exist.

**Regression checks:** Every confirmed secondary family, exact top-level routes, mobile and desktop navigation, `aria-current`, inbound Library links, canonical metadata, redirect behaviour, and absence of unapproved Product exposure.

### UX-010 — Light-theme surface rules are incompletely enforced

**Classification:** Later-added Light-theme integration defect within an otherwise valid later theme improvement.

**Affected state and files:** Light-theme continuity across representative core pages, Product detail, and Red Rucker after UX-004 and UX-005 are corrected; evidence files are `src/styles/tokens.css`, `src/pages/library/[slug].astro`, and `src/pages/red-rucker/index.astro`.

**Confirmed behaviour:** Core pages use a coherent beige canvas and warm-white surface, while literal-white components create discontinuity.

**Confirmed implementation facts:** Light uses approximately `#f5f1e8` for canvas and `#fffdf8` for semantic surface. Literal white is concentrated in confirmed fixed-color components rather than representing a site-wide white system.

**Causal assessment:** The core system is valid. The confirmed local theme bypasses are already owned by UX-004 for Product and UX-005 for Red Rucker; no independent UX-010 implementation cause is established.

**Impact:** Transitions into affected components feel like movement between partially connected visual systems.

**Severity:** Medium  
**Release priority:** Medium  
**Scope:** Light-theme enforcement

**Narrow correction:** Apply no separate UX-010 code change initially. Complete UX-004 and UX-005, then reverify Light-theme continuity across the representative page types. If the confirmed discontinuity has disappeared, close UX-010 with verification evidence. If a residual exception remains, establish its exact route, component, selector, and cause before authorizing a separate narrow correction.

**Must remain untouched:** Core warm Light tokens, Classic, intentional fixed artwork white, and untested literal-white uses.

**Regression checks:** After UX-004 and UX-005, verify representative core pages plus Product QA and Red Rucker; canvas/surface distinction; borders, cards, inset panels, shadows, focus, and theme persistence. Confirm whether UX-010 requires no additional code change.

### UX-011 — Article taxonomy dominates mobile discovery

**Classification:** Historical defect. Source and desktop DOM were equivalent across A and B; direct A mobile magnitude was not reproduced.

**Affected routes and files:** `/learn/articles`, article tag routes, `src/pages/learn/articles/index.astro`, and `src/pages/learn/articles/tag/[tag]/index.astro`.

**Confirmed behaviour:** Approximately two dozen topic controls precede article content and occupy most of the initial mobile content area.

**Confirmed implementation facts:** A and B exposed the same topic count and materially equivalent article-index markup. The page-family source did not change between the compared commits.

**Causal assessment:** Control volume and mobile ordering explain the discovery burden. The exact A/B mobile visual magnitude remains unverified.

**Impact:** Users encounter taxonomy before content and must scroll further to browse.

**Severity:** Medium  
**Release priority:** Medium/Low  
**Scope:** Article index and tag pages

**Narrow correction:** Expose common topics plus an All Topics disclosure or a compact mobile selector. Programmatic current-state semantics are owned separately by UX-015.

**Must remain untouched:** Existing article reading width, article body typography, desktop topic access unless the selected control pattern requires a shared minimal change, and article content.

**Regression checks:** Mobile topic height and disclosure/selector behaviour; tag navigation; desktop topic access; article cards and pagination. UX-015 separately verifies programmatic current-state semantics.

### UX-012 — Generic 404 recovery

**Classification:** Historical defect.

**Affected state:** Invalid routes in A and B.

**Confirmed behaviour:** Invalid URLs return a generic `404: Not found` response without the site shell or useful recovery actions.

**Confirmed implementation fact:** No branded recovery state was present in either deployment.

**Causal assessment:** Absence of a site-specific 404 is confirmed; no deeper framework failure is inferred.

**Impact:** Users reach an avoidable dead end.

**Severity:** Low/Medium  
**Release priority:** Low  
**Scope:** Global error state

**Narrow correction:** Add a minimal branded 404 with Home, Learn, Train, and the most useful reviewed browse destination.

**Must remain untouched:** Global route handling, unpublished route visibility rules, and unrelated error responses.

**Regression checks:** Invalid static and dynamic URLs, shell navigation, keyboard focus, status code, mobile layout, theme states, and no accidental disclosure of gated content through recovery links.

### UX-013 — Ambiguous Contact action

**Classification:** Historical defect.

**Affected route and file:** `/contact` and `src/pages/contact/index.astro`.

**Confirmed behaviour:** “Send Message” invokes a `mailto:` workflow rather than completing an in-page submission. No in-page delivery result is provided.

**Confirmed implementation fact:** Both A and B use a mailto form action.

**Causal assessment:** The mismatch between label and delivery mechanism is confirmed. Actual abandonment or delivery failure was not observed.

**Impact:** Users may expect an in-page submission that does not occur.

**Severity:** Low/Medium  
**Release priority:** Low unless Contact is a primary conversion path  
**Scope:** Contact page

**Narrow correction:** Label the action “Open email app” and explain that the user completes sending in their local mail client. Introduce an endpoint only if Contact is confirmed as product-critical and in-page delivery is required.

**Must remain untouched:** Form fields, support address, and broader Contact architecture unless a separately approved endpoint is introduced.

**Regression checks:** Accessible label, explanatory text, generated mailto subject/body, keyboard activation, mobile layout, and no false in-page success message.

### UX-014 — Archive encoding and missing-value semantics

**Classification:** Historical encoding defect; zero-value interpretation unresolved.

**Affected route and file:** AAR archive and `src/pages/learn/after-action-reviews/archive/index.astro`.

**Confirmed behaviour:** A malformed temperature string is visible. Distance and load records also contain zero values.

**Confirmed implementation facts:** The encoding defect and zero-valued records are present in both deployments. The evidence does not establish whether zero means measured zero, unknown, or missing.

**Causal assessment:** Encoding corruption is confirmed. Missing-value semantics require a domain decision and must not be inferred from display alone.

**Impact:** Corruption reduces trust. Incorrectly rewriting zero values could falsify data.

**Severity:** Low  
**Release priority:** Low  
**Scope:** AAR archive

**Narrow correction:** Correct the confirmed encoding defect. Review the data model and decide how genuine zero, unknown, and missing values are represented before changing any zero-valued record.

**Must remain untouched:** Zero-valued data until semantics are confirmed, other archive records, and unrelated typography.

**Regression checks:** Correct character rendering under UTF-8, unchanged unaffected records, explicit display for any approved missing state, sorting/filtering, mobile table or card presentation, and data snapshot comparison.

### UX-015 — Smaller interaction-state refinements

**Classification:** Historical residual defects with later partial improvements.

**Affected components and files:** Mobile menu in `src/components/Layout.astro` and `public/scripts/layout.js`; active tag links on `/learn/articles/tag/[tag]` in `src/pages/learn/articles/tag/[tag]/index.astro`; footer and social targets in `src/components/Footer.astro`.

**Confirmed behaviour:** The mobile menu continues to be labelled “Open main menu” when expanded. On `/learn/articles/tag/[tag]`, the matching tag link receives selected visual classes but no programmatic current-state attribute. Some footer/social targets are smaller than preferred.

**Confirmed implementation facts:** The static mobile label exists in A and B. B added useful exact-route `aria-current` and more structured shared interaction binding, but did not resolve every control in this finding. The audit evidence maps the footer portion to social and footer anchors in `src/components/Footer.astro`, but it does not preserve an exact per-anchor target measurement; implementation must re-measure and identify each failing anchor before any edit.

**Causal assessment:** These are separate local state and target issues, not one systemic component failure.

**Impact:** Touch and assistive-technology clarity is reduced.

**Severity:** Low  
**Release priority:** Low  
**Scope:** Multiple controls

**Narrow correction:** Synchronise the mobile menu accessible name with expansion state; add current-state semantics to confirmed tag controls; re-measure footer/social anchors and enlarge only the specifically confirmed undersized hit areas after evaluating WCAG 2.5.8 exceptions.

**Must remain untouched:** B's improved top-level `aria-current`, Escape/outside-click/link-close behaviour, unrelated footer layout, and controls that already meet their target and spacing requirements.

**Regression checks:** Mobile open/close names and `aria-expanded`; Escape, outside click, and link activation; tag current state; footer keyboard order; target-size and spacing exceptions; Light, Dark, and Classic.

### UX-016 — Unintended Product and Library public release

**Classification:** Confirmed A-to-B regression.

**Affected routes, data, and discovery surfaces:** Homepage; `/library`; `/learn/library`; `/library/ruck-your-way-out`; `src/data/products.ts`; `src/pages/index.astro`; both Library index pages; `src/pages/library/[slug].astro`; Product and offer JSON-LD; static path generation; sitemap or discovery output; and other confirmed consumers driven by Product publication state.

**Confirmed behaviour:** B publicly presents unreviewed Product content, price, Gumroad purchase action, Library listings, detail content, and structured Product/offer metadata. A kept the Product detail non-public and did not expose the same public release state.

**Confirmed implementation facts:** `ruck-your-way-out` changed from `published: false` to `published: true`. B removed relevant Product feature-gate checks from homepage selection and Product detail/static-path handling. Listing, teaser, pricing, purchase, and structured-data consumers use the resulting publication state.

**Confirmed product intent:** Product content, pricing, purchase action, structured Product metadata, and Library/store items were intended to remain non-public pending review and QA.

**Causal assessment:** The publication-state change and removed checks explain the observed exposure with Very High confidence. The existing Product publication state is the narrow first candidate, but every public consumer must be verified individually.

**Impact:** Unreviewed commercial and editorial material is publicly consumable and discoverable, including machine-readable offer data.

**Severity:** High  
**Release priority:** Blocker for full-site republication  
**Scope:** Product and Library public visibility boundary

**Narrow correction:** Restore `ruck-your-way-out` to the existing non-public publication state without deleting its data. Verify homepage, both Library listings, Product detail/static paths, visible price and Gumroad actions, Product/offer JSON-LD, sitemap/discovery output, and other confirmed publication-state consumers. Add or reapply a local existing gate only where a verified consumer bypasses the record state.

Inspect every other currently public Library/store record individually against its own current publication state and known intended QA state. Do not automatically alter it. If publication intent is not established, record a decision requirement rather than changing exposure by assumption.

**Must remain untouched:** Underlying Product copy, price configuration, Gumroad URL, media, components, structured-data implementation, and QA material for the gated Product. Unrelated records must not be altered without individual evidence and intent review.

**Regression checks:** Public HTML contains no unapproved card, title, price, purchase action, or Product offer; Product detail is not publicly consumable; JSON-LD contains no unapproved Product or offer; sitemap and other discovery outputs contain no unapproved Product route; protected QA retains the underlying data and component capability; approved public records, if any, remain unchanged after individual verification.

### UX-017 — Red Rucker homepage preview replaced by placeholder

**Classification:** Confirmed A-to-B regression.

**Affected surface and files:** Homepage Red Rucker preview; `src/pages/index.astro`; `src/data/comics.ts`; `.vercelignore`; and the approved Episode 1 preview asset.

**Confirmed behaviour:** A displayed the actual Episode 1 webcomic artwork with the rendered uppercase caption `EPISODE 1: FIRST MISSION`. B displays a generic framed placeholder while retaining that rendered caption; the source title text may remain title case before presentation styling.

**Confirmed implementation facts:** The Episode 1 image reference changed from `/assets/sample-webcomic-01.png` to `/images/comics/red-rucker-placeholder.svg`. B also excluded `public/assets/sample-webcomic-*.png`. The homepage renderer remained materially intact apart from unrelated maintenance changes.

**Confirmed product intent:** The actual Episode 1 artwork was approved to remain as the public homepage preview even while episode publication remained gated.

**Causal assessment:** Media-reference replacement plus deployment exclusion explains the regression with Very High confidence.

**Impact:** The intended visual preview is lost and replaced by a generic incomplete-state treatment.

**Severity:** Medium  
**Release priority:** Medium  
**Scope:** Homepage Red Rucker preview

**Narrow correction:** Restore only the approved Episode 1 homepage preview reference and ensure only the approved preview asset is deployed. Prefer a homepage-specific approved asset reference if reusing the global comic record would affect unpublished episode surfaces.

**Must remain untouched:** Homepage layout, Episode 1 caption, unrelated homepage improvements, episode publication state, unapproved comic assets, Red Rucker theme styling under UX-005, and unrelated `.vercelignore` entries. Do not remove the wildcard exclusion if that would deploy other unapproved comic assets.

**Regression checks:** Approved preview asset returns 200; correct artwork and caption render at desktop and mobile sizes; image alt remains meaningful; link and CTA follow UX-007's gated state; direct unpublished episodes remain non-consumable and non-discoverable; no other comic asset becomes public.

## Accessibility conclusions

Confirmed findings relevant to specific WCAG success criteria:

- UX-001 fails WCAG 1.4.3 regardless of whether the measured headings qualify as normal or large text.
- UX-003 exposes incorrect state and behaviour relevant to WCAG 4.1.2.
- UX-006 produced horizontal reflow at the audited 320px width.

Additional measurement or assistive-technology testing remains necessary before formal classification:

- Red links measured approximately 3.44:1–3.64:1. Record computed size and weight for each affected style before selecting the 4.5:1 or 3:1 threshold.
- Sub-24px controls require evaluation against WCAG 2.5.8 exceptions.
- A full physical-keyboard and NVDA/VoiceOver pass remains necessary.

Automated and manual checks in this brief are acceptance criteria for identified defects. They do not establish overall WCAG conformance.

## Cross-page consistency matrix

| Area | Homepage | Main/section pages | Content/detail pages | Product detail | Settings | Red Rucker |
|---|---|---|---|---|---|---|
| Light background and surfaces | Beige canvas and warm local surfaces form the clearest Light expression | Warm semantic surfaces are mostly coherent | Mostly coherent, with isolated literal-white exceptions | Fixed white surfaces bypass the intended system; QA only | Shared semantic canvas is coherent | Fixed white canvas and cards bypass the theme |
| Dark background and surfaces | Shared Dark surfaces adapt; intentional `.proof-strip` and `.recruit-section` bands must be protected | Shared surfaces adapt | Shared surfaces mostly adapt | Literal-white regions do not adapt | Shared canvas adapts | Fixed white cards and panels do not adapt |
| Header and navigation | Shared shell; exact homepage state is clear | Shared shell; exact hub state is clear | Parent section often inactive | Parent context is inactive when the protected route is inspected | Shared shell works; panel navigation is broken | Shared shell works; publication CTA state is misleading |
| Typography | Established display/body system is usable | Generally consistent with the homepage system | Article reading typography is usable | Fixed neutral utilities create a one-off text system | Dense but recognisably shared | Fixed neutral utilities create a one-off text system |
| Heading colors | Fails in Dark through confirmed shared foreground chains | Fails in Dark on tested hubs | Representative article/index headings fail in Dark | Fixed gray headings fail Product Dark QA | Shared heading role fails in Dark | Fixed gray headings fail enabled themes |
| Content width | Homepage sections use established containers | Hub widths are consistent but some pages are sparse | Article reading width is generally appropriate | Desktop container is usable; narrow-mobile priority fails | Dense content remains inside the shared container | Landing width is usable; theme output is the primary defect |
| Cards | Warm/semantic cards mostly fit the Light system | Shared cards are mostly consistent | Content cards are generally consistent | Included-file and related-Product cards use fixed white/gray values | Settings uses panels rather than the same card pattern | Episode, Coming Soon, and cross-reference cards use fixed white/gray values |
| Buttons and links | Primary patterns are understandable; Red CTA state needs gating | Links are discoverable, but disabled Learn cards should be absent | Parent orientation is weak on secondary routes | Purchase and Share controls require protected theme/mobile QA | Tab controls do not update state because the controller is blocked | Links and CTAs must reflect gated availability; theme states require verification |
| Spacing and vertical rhythm | Generally usable; no whole-layout restoration justified | Consistent but sometimes under-filled | Reading rhythm is generally usable; taxonomy dominates mobile article discovery | Mobile order delays decision information and Share can overflow | Dense but functional once navigation works | Existing layout can remain; local theme correction is sufficient |
| Footer | Shared footer is visually consistent; exact target sizing must be re-measured | Same shared footer | Same shared footer | Same shared footer in QA | Same shared footer | Same shared footer |
| Theme behavior | Light, Dark, and Classic selection persists; Dark headings fail | Persistence works; Dark headings fail | Persistence works; representative Dark headings fail | Persistence alone works, but fixed colors do not adapt | Persistence works; shared headings fail in Dark | Persistence works; local fixed colors fail |
| Publication/content state | Product exposure and Red availability representation need gating | Disabled Routes, Events, and Field Notes cards remain visible | Direct unpublished episodes remain consumable | Must be non-public pending QA | Not implicated | Preview may remain; availability and episodes remain gated |

No comparable systemic defect was observed in Classic on tested routes. Classic was not tested deeply enough to claim that it is the site's most coherent theme.

## Later improvements and protected work

Preserve these independently established later improvements where the affected fix does not directly require a local adjustment:

- Light, Dark, and Classic controls and persistence.
- Classic compatibility with A's original visual treatment.
- Beige canvas plus warm-white Light surface relationship.
- Strict Content Security Policy.
- Improved exact-route top-level `aria-current`.
- Privacy and cookie controls.
- Generator CSS extraction and component modularity.
- Existing useful feature-aware sitemap exclusions.
- Underlying Product data, price configuration, purchase configuration, components, media, and structured-data capability for protected QA.
- Unrelated homepage layout and component improvements.

Do not describe unintended Product/store publication or public episode availability as improvements. More exposed content is not inherently better.

## Prioritised remediation order

### P0–P3 remediation matrix

| Priority | ID | Issue → proposed change | Affected area | Expected impact | Complexity |
|---|---|---|---|---|---|
| P0 | UX-016 | Unreviewed Product/store exposure → restore the affected record's existing non-public state and verify each public consumer | Homepage, Library listings, Product route, commerce UI, JSON-LD, sitemap/discovery | Restores intended release boundary without deleting QA work | Medium |
| P0 | UX-001 | Unreadable Dark headings → map confirmed foreground chains and correct only failing semantic consumers | Homepage, Learn, Train, Lead, Settings, Articles | Restores hierarchy and readable contrast while protecting legitimate dark bands | Medium |
| P0 | UX-002 | Missing generator runtime → restore the exact script to deployment output and add an asset smoke assertion | Workout generator | Restores the site's primary workout-generation task | Low |
| P0 | UX-003 | CSP-blocked Settings controller → move only the controller to a same-origin external module | Settings tabs and legal/help deep links | Restores pointer, keyboard, URL, ARIA, and redirect behaviour while retaining strict CSP | Medium |
| P0 | UX-005 | Fixed Red Rucker neutrals → replace only confirmed theme-bypassing neutral declarations | Public gated Red Rucker landing | Restores readable Light, Dark, and Classic output without changing episode state | Low |
| P0 | UX-007 | Publication-state conflation → separate preview, availability/CTA, episode access, and disabled Learn-card states using existing flags | Homepage Red section, Red landing and episode routes, Learn cards | Prevents public consumption/discovery of unpublished material and removes misleading entry points | Medium |
| P1 | UX-004 | Fixed Product neutrals → correct only confirmed Product foreground/surface failures in protected QA | Product detail | Makes the gated Product theme-correct before any approved republication | Medium |
| P1 | UX-006 | Weak Product mobile order and overflow → reorder only the narrow flow and wrap the Product Share row | Product detail at narrow widths | Brings decision information forward and removes horizontal overflow | Medium |
| P2 | UX-017 | Approved comic preview replaced by placeholder → restore only the approved homepage asset/rendering | Homepage Red Rucker preview | Restores the intended preview without publishing episodes or other assets | Low |
| P2 | UX-008 | Reviewed resources are buried → expose the confirmed Start Here and workout-catalogue paths at existing high-value recovery points | Homepage and workout generator | Improves first-time comprehension and recovery from generator failure | Low |
| P2 | UX-009 | Parent state is lost and Library routes duplicate → add confirmed route-family mappings, then decide Library IA before consolidation | Secondary navigation and Library routes | Improves orientation without premature route removal | Medium |
| P2 | UX-010 | Light-theme discontinuity → reverify after UX-004 and UX-005; make no additional change if resolved | Representative core, Product QA, and Red Rucker pages | Confirms cross-page continuity without duplicating Product or Red Rucker implementation ownership | Low |
| P2 | UX-011 | Mobile taxonomy precedes useful article discovery → reduce only the confirmed taxonomy dominance | Articles index on narrow screens | Surfaces content sooner without widening article reading measures | Medium |
| P3 | UX-012 | Generic 404 recovery → add minimal routes back to the primary site structure | 404 page | Reduces dead ends with a local content change | Low |
| P3 | UX-013 | Contact looks like an in-site action but opens a mail client → label the behaviour explicitly; reassess only if Contact becomes product-critical | Contact action | Prevents surprise and failed expectations without inventing a form | Low |
| P3 | UX-014 | Mojibake and ambiguous zero values → fix confirmed encoding only, then resolve zero semantics before data changes | AAR/archive content | Restores content integrity without guessing missing-data meaning | Medium |
| P3 | UX-015 | Residual accessible-name, current-state, and target issues → fix each confirmed local control after re-measurement | Mobile menu, article tags, footer/social anchors | Improves assistive and touch clarity without component refactoring | Low |

### Stage 0 — Evidence baseline without product changes

1. Record UX-001 through UX-017 in tickets and test names.
2. Capture production-equivalent baseline states for every immediate blocker.
3. Record exact public URLs, HTML, JSON-LD, sitemap/discovery output, computed styles, asset responses, CSP headers, overflow measurements, and current flag states relevant to the planned module.
4. Inventory existing route-compatibility behaviour before changing any publication gate.

This stage is read-only. It must not delay UX-016 once the baseline is recorded.

### Immediate release-state and blocker work

1. **UX-016 — Restore Product and Library gating.** Use the existing Product publication state as the narrow first candidate, verify every public consumer, and retain underlying QA material.
2. **UX-001 — Repair confirmed Dark foreground roles.** Do not globally change `secondary` without classifying its background consumers.
3. **UX-002 — Restore the generator runtime asset.** Preserve the CSS extraction and other ignore rules.
4. **UX-003 — Restore Settings navigation.** Externalise the controller and preserve strict CSP.
5. **UX-005 — Repair public Red Rucker theme failures.** Change only confirmed fixed-neutral failures.
6. **UX-007 — Restore intended visibility boundaries.** Keep the approved preview, gate availability and episode consumption, and suppress the three disabled Learn cards.

### Pre-republication Product QA

7. **UX-004 — Product theme QA.** Verify all enabled themes in protected QA.
8. **UX-006 — Product mobile QA.** Verify hierarchy, overflow, wrapping, zoom, and target ergonomics.

Do not intentionally republish a Product until UX-004 and UX-006 pass their complete acceptance checks and its publication intent is explicitly approved.

### Subsequent targeted improvements

9. **UX-017 — Restore the approved homepage comic preview.** Implement after UX-007 unless one narrowly scoped Red Rucker module is demonstrably safer; keep separate issue evidence and tests either way.
10. **UX-008 — Improve access to reviewed Start Here and workout-catalogue resources.**
11. **UX-009 — Add confirmed parent mappings; decide Library IA before canonical consolidation.**
12. **UX-010 — Reverify Light-theme continuity after UX-004 and UX-005; close without additional code if the discontinuity is resolved.**
13. **UX-011 — Reduce mobile taxonomy dominance while preserving article reading width.**
14. **UX-012 — Add minimal 404 recovery.**
15. **UX-013 — Clarify the mail-client Contact action.**
16. **UX-014 — Correct encoding; decide zero semantics before data changes.**
17. **UX-015 — Correct the confirmed local interaction states and targets.**

## Sequential implementation modules

### Module 1 — Product and Library release boundary

1. Inventory every public consumer of the affected Product's publication state.
2. Inspect each currently public Library/store record individually. Record its publication state and known intent; do not alter records with unresolved intent.
3. Restore the confirmed unapproved Product to a non-public state without deleting data.
4. Verify homepage, both Library listings, Product detail, visible commerce, JSON-LD, sitemap, discovery, and other confirmed consumers.
5. Confirm protected QA retains the underlying Product implementation.

Proceed to Module 2 only after one clean deterministic Module 1 pass plus targeted manual verification. Block progression on unapproved public exposure, loss of protected QA material, or a relevant backwards-compatibility regression.

### Module 2 — Targeted Dark hierarchy repair

1. Map each confirmed failing foreground family and its token chain.
2. Classify every materially different `secondary` consumer before changing a token.
3. Apply the smallest safe foreground mapping to one component family.
4. Verify that family and its directly shared backgrounds before migrating the next confirmed family.
5. Confirm Light, Dark, and Classic remain correct on representative routes.

Proceed to Module 3 only after one clean deterministic Module 2 pass plus targeted manual verification. Block progression on an applicable contrast failure or a relevant regression in protected Light, Classic, background, button, or adjacent shared consumers.

### Module 3 — Workout generator regression

1. Restore the exact runtime asset to deployment output.
2. Verify asset response, initial generation, filtering, count, randomisation, and live-region feedback.
3. Add the missing-asset build or smoke assertion.
4. Keep Browse All Workouts as separately traceable UX-008 recovery work.

Proceed to Module 4 only after one clean deterministic Module 3 pass plus targeted manual verification. Block progression if the required asset is missing, a defined generator acceptance check fails, or a relevant functional regression appears.

### Module 4 — Settings regression

1. Move only the Settings switching controller to a CSP-compatible external module.
2. Verify pointer, keyboard, query-string, focus, history, ARIA, panel visibility, and legacy redirects.
3. Confirm strict CSP remains unchanged and produces no new violation.

Proceed to Module 5 only after one clean deterministic Module 4 pass plus targeted manual verification. Block progression on a CSP violation caused by the change, a defined Settings acceptance failure, or a relevant navigation, ARIA, focus, URL, or history regression.

### Module 5 — Red Rucker landing theme repair

1. Confirm the failing `bg-white` and gray-foreground instances on the public gated landing in each enabled theme.
2. Correct only those confirmed fixed-neutral failures under UX-005.
3. Verify headings, explanatory copy, episode cards, Coming Soon panel, cross-reference cards, links, focus, and hover.
4. Confirm that episode publication, homepage media, layout, and intentional comic colors remain unchanged.

Proceed to Module 6 only after one clean deterministic Module 5 pass plus targeted manual verification. Block progression on a defined theme acceptance failure, an unintended publication-state change, or a relevant adjacent regression.

### Module 6 — Red Rucker and disabled-content visibility boundaries

1. Separate homepage preview, availability/CTA, and episode-publication states under UX-007.
2. Inspect the existing unpublished-route pattern and agree the narrow route/compatibility behaviour before implementation.
3. Enforce non-consumability and non-discoverability without deleting episode data.
4. Suppress the Routes, Events, and Field Notes Learn cards when their existing flags are disabled.
5. Preserve useful sitemap gating, approved preview media, and all unrelated Learn cards.

Proceed to Product QA only after one clean deterministic Module 6 pass plus targeted manual verification. Block progression if unpublished episodes remain consumable or discoverable, availability or CTA state remains misleading, any disabled Learn card remains a normal public entry point, or the agreed compatibility behaviour regresses.

### Module 7 — Pre-republication Product QA

1. Keep Product non-public.
2. Correct only confirmed Product theme failures under UX-004.
3. Correct Product mobile ordering, Share wrapping, overflow, and target ergonomics under UX-006.
4. Verify protected QA at required themes, widths, zoom, text-spacing, and interaction states.
5. Record explicit publication approval separately from technical QA completion.

Product must not be intentionally republished until one clean deterministic Module 7 pass plus targeted manual verification satisfies the defined Product acceptance checks and explicit publication approval is recorded. Block republication on unapproved public exposure, a defined theme or mobile acceptance failure, overflow, or a relevant interaction regression.

### Module 8 — Approved homepage preview

1. Restore only the approved Episode 1 homepage preview reference.
2. Ensure deployment includes only the approved preview asset.
3. Preserve gated CTA and episode behaviour from Module 6.
4. Verify no unapproved comic asset becomes public.

Proceed to subsequent refinements only after one clean deterministic Module 8 pass plus targeted manual verification. Block progression if the approved preview is missing or incorrect, unpublished episodes become exposed, an unapproved comic asset becomes public, or a relevant homepage regression appears.

### Module 9 — Subsequent IA, content, and accessibility refinements

Implement UX-008 through UX-015 in the prioritised order. Keep each issue in a separate evidence-bounded change unless a confirmed shared dependency makes one combined change smaller and safer. Close each issue after one clean deterministic issue-specific pass plus targeted manual verification satisfies its defined acceptance checks. Repeat only where nondeterminism is plausible or existing project governance explicitly requires it.

## Validation protocol

Every module requires:

- one clean deterministic pass of the relevant unit, integration, route, security, accessibility, UI, UX, and end-to-end checks from a clean production build;
- targeted manual verification of the affected flow against production-equivalent output;
- verification in the actual deployed environment for asset packaging, CSP, headers, structured metadata, sitemap/discovery, redirects, and publication-state behaviour after deployment is separately authorized;
- backwards-compatibility checks for existing routes, inbound links, themes, approved public records, and shared component consumers;
- repetition only where nondeterminism is plausible or existing project governance explicitly requires it;
- separate physical keyboard and assistive-technology testing before any accessibility-conformance claim.

Block progression only on a defined acceptance failure, a relevant regression, or a defined issue-specific warning. Generic unrelated warnings or flags are not progression gates. Record them separately without expanding the current issue unless evidence establishes a direct dependency.

## Known unknowns and decisions still required

- **Red Rucker unpublished direct routes:** Determine the existing intended unpublished-route pattern before selecting redirect, unavailable response, authenticated QA, or another compatibility-preserving mechanism. The required outcome is non-consumability and non-discoverability, not a predetermined static-path deletion.
- **Other currently public Library/store records:** Inspect each record individually. Publication intent is not established merely because a record is public or marked published. Record unresolved cases for decision instead of changing them automatically.
- **Library information architecture:** Decide whether Library belongs under Learn or is a first-class resource/store area before canonical consolidation.
- **AAR zero values:** Determine whether zero means measured zero, unknown, or missing before changing the data or presentation.
- **Historical mobile comparison:** Deployment A could not be directly reproduced at the requested narrow CSS viewport. Do not claim pixel-level A/B mobile equivalence from source similarity alone.
- **Contact role:** Confirm whether Contact is a product-critical conversion path before replacing mailto with an in-page submission endpoint.
- **Product republication approval:** Passing UX-004 and UX-006 technical QA does not itself authorize publication.

## Final verdict

1. **What works well enough and should remain:** Learn–Train–Lead, the shared shell, article reading layout, ordinary responsive stacking, theme controls and persistence, the warm Light concept, strict CSP, privacy controls, useful sitemap gating, and underlying QA work do not need redesign.
2. **The five most important UX/UI problems:** UX-016 exposes material that was not approved for release; UX-001 makes major Dark headings unreadable; UX-002 breaks workout generation; UX-003 breaks Settings and legal/help deep links; UX-007 exposes or advertises content contrary to its intended review state. UX-005 is the next immediate full-site republication blocker because the gated Red Rucker landing remains theme-broken.
3. **Systemic versus isolated:** UX-001 is cross-cutting semantic-role ambiguity, but its edits still require incremental consumer mapping. Generator packaging, Settings controller loading, Product publication state, Red Rucker fixed neutrals, homepage preview media, and individual Learn entry cards have narrower causes. No evidence supports a site-wide rewrite.
4. **Design-system coherence:** The system is partially coherent. The shared shell, typography, containers, warm Light surfaces, and theme persistence establish a recognisable system; overloaded foreground/background semantics and fixed Product/Red neutrals show local design-system bypass and drift. It is maintainable through targeted corrections, not a redesign.
5. **Desktop versus mobile:** Desktop is generally usable outside the confirmed blockers. Mobile reflow usually fits, but Product decision hierarchy and Share overflow, article-taxonomy prominence, and some target/state details make mobile materially weaker. Historical deployment-A mobile comparison remains incomplete, so no pixel-level A/B equivalence is claimed.
6. **Dark versus Light:** Dark is materially worse because UX-001 destroys core hierarchy across multiple page families and fixed Red/Product neutrals compound the problem. Light has a defensible beige/warm-white concept; its problem is local enforcement at confirmed exceptions, not the concept itself. Classic showed no comparable systemic failure in sampled routes but was not audited deeply enough to rank as fully coherent.
7. **What to fix first:** Restore UX-016's intended Product/Library release boundary first. Then fix UX-001, UX-002, UX-003, UX-005, and UX-007 in the documented modular order. Product UX work under UX-004 and UX-006 follows in protected QA and does not authorize republication.
8. **Greatest improvement for least effort after essentials:** UX-017 is the smallest confirmed visual repair—restore one approved homepage preview without changing episode availability. UX-008's Browse All Workouts recovery path is the next low-complexity usability gain. Neither justifies adjacent redesign.
