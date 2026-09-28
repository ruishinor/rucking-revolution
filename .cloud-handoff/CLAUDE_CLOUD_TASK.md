# Rucking Revolution — autonomous Cloud Claude bounded completion/integration task

## Goal

Starting from the dedicated Cloud seed branch whose product ancestor is exact commit `0c8e988a61ae6e99e7b545748e84c76c6b9bf2dd`, finish the remaining **bounded website remediation needed for a review-ready full-site candidate**, port/integrate the supplied storefront prototype into the existing Astro product/Library architecture, validate comprehensively, and stop with a reviewable Cloud branch/PR.

Do not publish the full site, merge to `main`, alter the Production alias/domain, or make any currently gated commercial/comic content public without an explicit owner decision.

## Direct authorization boundary

The owner must directly authorize this Cloud task in the Claude Code session. This prompt alone is not authorization to publish or merge.

Authorized when the owner says so directly:

- inspect broadly;
- edit the Cloud working branch;
- make coherent local/cloud commits;
- push the Cloud task branch as required by Claude Code;
- run tests/build/E2E;
- allow ordinary Vercel Preview deployments created by feature-branch pushes.

Not authorized:

- merge to `main`;
- Production deployment/promotion/alias changes;
- changing the Coming Soon production state;
- activating real purchases or publishing hidden products by assumption;
- adding secrets;
- broad backend/account/subscription/cart/payment infrastructure;
- incorporating the owner's excluded local Astro-7 dirty worktree.

## Start-state proof

Read `.cloud-handoff/CURRENT_STATE.md` and the live repository first.

Verify:

- `0c8e988a61ae6e99e7b545748e84c76c6b9bf2dd` is an ancestor of HEAD;
- every commit between `0c8e988` and the selected Cloud seed HEAD changes only `.cloud-handoff/**`;
- the working tree is clean before implementation;
- the current branch is not `main` and is not the Production Coming Soon branch.

If any condition fails, STOP and report rather than repairing history.

Treat `.cloud-handoff/**` as read-only task input. Do not modify, stage, delete or reformat it in implementation commits.

## Authority and interpretation

1. live repository bytes/tests;
2. `.cloud-handoff/CURRENT_STATE.md` for reconciled starting identities;
3. `.cloud-handoff/reference/UX-UI-AUDIT-2026-08-07.md` for issue definitions, constraints and acceptance checks;
4. `.cloud-handoff/reference/storefront-prototype/**` as a prototype to mine/port, not an architecture to copy wholesale.

The untracked historical `remediation-roadmap-plan.md` is intentionally absent because its `NEXT = UX-001` state is stale relative to later commits.

## Governing implementation principles

- Inspection may be broad. Modification remains targeted and surgical.
- Verify actual runtime/source ownership before changing shared code.
- Preserve current Product/Library and Red Rucker publication boundaries.
- Fail closed on unknown publication intent, invalid product data, placeholder commerce links or ambiguous routes.
- Prefer the host site's existing Astro layout, components, tokens, data model, accessibility conventions and routing.
- Do not introduce React or a parallel Vite application merely because the prototype used React. Add `@astrojs/react`, React runtime dependencies or client hydration only if actual repository evidence proves that is materially smaller/safer than an Astro port; document the reason if so.
- Do not create a third canonical `/store` surface. The repository already has `/library` and `/learn/library`, and UX-009 explicitly leaves their eventual canonical relationship unresolved. Preserve both until that owner/IA decision is made.
- Do not silently consolidate those two Library routes.
- No repository-wide neutral-color or component-library rewrite.
- Do not revive the excluded local Astro-7/toolchain migration.

## Phase 1 — baseline and current issue reconciliation

Install with the lockfile and use the repository's native commands. Cloud setup may use:

`npm ci`

and, when E2E is needed:

`npx playwright install --with-deps chromium`

Before product edits:

1. inspect `package.json`, CI, Astro config, feature flags, Product/Library routes/data, Red Rucker routes/data, shared Layout/Header/Footer and relevant tests;
2. map the commit sequence after `32136a3` to the audit issues, then verify actual current behavior/source rather than trusting commit subjects;
3. run the smallest useful baseline checks for the already-addressed P0 areas;
4. classify UX-016, UX-001, UX-002, UX-003 and UX-005 as CLOSED / PARTIAL / OPEN based on current bytes/tests;
5. determine whether UX-007 is still open. It is the next release blocker unless current evidence proves otherwise.

Do not reopen a green issue merely to refactor it.

If the baseline has an unrelated environment/tooling failure, classify it and do not mutate product code to hide it.

## Phase 2 — finish remaining release blockers and protected Product QA

Work issue-by-issue with concern-scoped commits and targeted tests.

### UX-007 — publication-state boundaries

If still open, enforce the audit's settled intent:

- Episode 1 artwork may be a homepage preview only;
- availability/CTA language must not imply unpublished episodes are available;
- unpublished episode content must not be publicly consumable/discoverable;
- disabled Routes, Events and Field Notes cards must not appear as normal Learn entry points while their existing flags are disabled;
- preserve underlying review/QA content.

Do not invent replacement status cards unless existing product intent supports them.

### UX-004 + UX-006 — protected Product QA

Keep Product non-public while correcting only the audit-confirmed Product theme and narrow-mobile defects. Preserve Product data, real Gumroad configuration, structured-data implementation and publication state.

Verify Light, Dark and Classic; 320/360/390px; zoom/text-spacing where practicable; purchase/share layout; no accidental public Product route/listing/metadata exposure.

UX-010 should be reverified after Product and Red Rucker theme work and closed with no extra code if no independent defect remains.

## Phase 3 — integrate the storefront prototype into the host architecture

Read the prototype completely before implementing.

Treat it as **product/source material**, not something to copy directory-for-directory.

### Preserve useful prototype behavior

Retain or adapt where appropriate:

- resource/product status semantics;
- categories/tags;
- concise listing cards;
- detail information including format/delivery, included items, outcomes and FAQ;
- external checkout/download model only;
- civilian-first and education-first language hierarchy.

### Do not carry prototype defects/assumptions

- no placeholder Stripe URL may become clickable or public;
- no placeholder download URL may become public;
- no standalone header/footer;
- no history-based client router;
- no new standalone Vite deployment;
- no duplicate `/store` route without an explicit owner IA decision;
- no backend/accounts/subscriptions/cart/Stripe SDK/webhooks/secrets;
- no analytics/tracking expansion.

### Publication rule

New/prototype-derived resources have **no implicit publication approval**.

If a real fulfillment URL and explicit current publication intent are not already established in repository authority, represent the item as hidden/non-public or clearly non-actionable `coming-soon` according to the host model. Never expose a placeholder as `available`.

No Product/Offer JSON-LD, price/purchase CTA, sitemap discovery or public detail route may leak for an item whose publication state is non-public.

### Host integration preference

Prefer evolving/reusing the existing Astro `src/data/products.ts`, ProductCard/Library/detail surfaces and shared Layout/theme over adding a second storefront system.

If the prototype contains fields the host model lacks, add only the fields actually used by the integrated experience and keep backwards compatibility for current Product data/tests.

Keep `/library` and `/learn/library` behavior compatible. Shared rendering/data extraction is allowed if it reduces duplication without prematurely choosing a canonical route.

## Phase 4 — finish the remaining bounded audit work that does not require an owner decision

After blockers/storefront integration are stable, continue through the remaining audit items where the audit already defines a bounded correction:

- UX-017 — approved homepage Red Rucker preview, without publishing episodes;
- UX-008 — Start Here / workout catalogue discoverability at the specified local recovery points;
- UX-009 — parent-route orientation only; DO NOT choose/consolidate the Library canonical without owner decision;
- UX-010 — verification-only unless a residual independently confirmed defect remains;
- UX-011 — mobile article taxonomy dominance;
- UX-012 — minimal 404 recovery;
- UX-013 — make the mail-client behavior explicit, not a new contact backend;
- UX-014 — correct confirmed encoding only; DO NOT invent missing/zero-value semantics where unresolved;
- UX-015 — local interaction/accessibility refinements after remeasurement.

If a finding requires a genuine owner product/IA/content decision, record it as an unresolved decision and continue with independent work. Do not guess.

## Testing and QA discipline

For each concern:

- create/update a discriminating test where practical before relying on the fix;
- test the actual route/component/state, not only a helper;
- run the affected focused suite;
- run `git diff --check`;
- inspect staged files before each commit.

At final implementation candidate, run the repository's broad gates, including at minimum:

- `npm run typecheck`
- `npm run lint`
- `npm run test:run`
- `npm run check-contrast`
- `npm run build`
- `npm run verify:static`
- `npm run test:e2e`

Also run `npm run verify:full` if its audit/network portion is usable in the Cloud environment. If `npm audit` alone fails because of external advisory state while all product gates pass, report it distinctly; do not change unrelated product code merely to silence advisory drift.

Check responsive behavior and accessibility for changed public-facing surfaces. Use Playwright/axe where already supported by the repository.

## Adversarial final review

Before declaring ready, critically inspect:

- publication leakage through HTML, static paths, sitemap, JSON-LD, newsletter/backstage CTA assembly and direct routes;
- placeholder checkout/download links;
- accidental third Library/store route;
- new React/Vite runtime/dependency creep;
- Light/Dark/Classic regressions;
- mobile overflow/order;
- hidden Red Rucker episode consumption;
- feature-flag bypasses;
- accessibility/focus/current-state regressions;
- accidental Production/main changes;
- accidental incorporation of `.cloud-handoff/**` or excluded Astro-7 dirty-worktree changes.

Repeat review only while a new material finding is being added. Do not generate ceremonial review prose.

## Commit / PR discipline

Use small coherent commits grouped by concern. Keep `.cloud-handoff/**` untouched and out of all task diffs relative to the Cloud seed base.

Claude Code may push its own task branch and create a PR against the selected Cloud seed branch. Do not merge it.

Do not target `main` as the PR base if the product task started from the Cloud seed branch.

A Vercel Preview caused by the Cloud task branch is allowed. Production promotion is not.

## Maximum successful state

`FULL_SITE_AND_STOREFRONT_CANDIDATE_READY_FOR_OWNER_REVIEW`

This does NOT mean:

- full site published;
- Product published;
- episodes published;
- Library canonical decision made;
- Production changed;
- PR merged.

## Final report

Return a compact evidence report containing:

1. verified start/base identities;
2. audit issue disposition UX-001..UX-017 (closed / intentionally unresolved / not applicable), with commit/evidence for work done in this run;
3. exact storefront integration architecture and why it fits the Astro host;
4. publication states of every prototype-derived resource and whether any real external URL is active;
5. changed paths and concern commits;
6. focused and final validation results, including failures/skips/retries;
7. Vercel Preview URL if available to the session, clearly marked Preview;
8. unresolved owner decisions, especially Library canonical IA or content/publication questions;
9. explicit proof that Production/main were not changed and `.cloud-handoff/**` was not modified;
10. PR/task-branch identity for independent owner review.

STOP. Do not merge or publish.
