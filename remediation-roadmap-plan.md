

======================================================================
1. PROJECT
======================================================================

Repository:

C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution

Site:

https://ruckingrevolution.org/

IMPORTANT PRODUCTION STATE:

`ruckingrevolution.org` intentionally serves the Coming Soon deployment.

The full-site codebase is being repaired before republication.

Do NOT:

- promote the full site to production;
- alter the production alias;
- change the production domain;
- merge to `main`;
- push directly to `main`;
- replace the Coming Soon deployment.

“Release blocker” in the audit means blocker before restoring the FULL SITE to production.

======================================================================
2. AUTHORITATIVE AUDIT
======================================================================

Authoritative file:

UX-UI-AUDIT-2026-08-07.md

Expected SHA-256 from the established baseline:

8C849F2ACEB6A65F53157E16C6F5B26E7FCF0BBA63032C4DFF31540E43B537D5

The file is intentionally untracked.

Treat it as the authoritative remediation brief.

Read it before modifying implementation code.

Do not edit it.
Do not stage it.
Do not commit it.

The audit covers stable issue IDs:

UX-001 through UX-017.

Governing audit principle:

INSPECTION MAY BE BROAD ENOUGH TO UNDERSTAND SHARED DEPENDENCIES.

MODIFICATION MUST REMAIN TARGETED AND SURGICAL.

Do not perform:

- repository-wide search-and-replace;
- broad token migrations;
- broad neutral-color replacement;
- theme rewrites;
- component-library refactors;
- historical file restoration;
- broad commit reverts;
- unrelated cleanup;
- route redesign;
- Product redesign;
- Red Rucker redesign;
- Library redesign;
- general accessibility cleanup.

======================================================================
3. CURRENT REMEDIATION ROADMAP
======================================================================

The authoritative sequence is:

COMPLETED:
- Stage 0 — evidence baseline
- Module 1 / UX-016 — Product and Library publication boundary

NEXT:
- Module 2 / UX-001 — Dark-theme hierarchy

THEN, BUT NOT IN THIS TASK:
- Module 3 / UX-002 — workout generator runtime
- Module 4 / UX-003 — Settings/CSP
- Module 5 / UX-005 — Red Rucker landing theme
- Module 6 / UX-007 — Red Rucker and disabled-content visibility boundaries
- Module 7 / UX-004 + UX-006 — Product protected QA
- Module 8 / UX-017 — approved homepage-only Red Rucker preview
- Module 9 / UX-008 through UX-015 — remaining bounded refinements

Do not skip ahead.

======================================================================
4. ESTABLISHED GIT / DEPLOYMENT STATE
======================================================================

Expected current branch:

fix/revert-library-red-rucker-content

Expected approved commits already completed:

1.
2d66d921e4cbad61e17b999fffd60008ddd9b59d
fix: repair pre-existing Astro wrapper markup

Files:
- src/pages/learn/after-action-reviews/submit/index.astro
- src/pages/newsletter/index.astro

This was an isolated prerequisite build repair.

2.
a72b4da048075bb60895e03a4d118a7cfd14fdba
fix: restore product publication boundary

Files:
- public/scripts/backstage-newsletter.js
- src/data/products.ts
- src/lib/newsletterAssembler.ts
- src/pages/backstage/newsletter.astro
- test/newsletterAssembler.test.ts
- test/newsletterClient.test.ts
- test/productLaunch.test.ts

Remote feature branch:

origin/fix/revert-library-red-rucker-content

Expected remote `main` base at the time UX-016 was completed:

32136a3d7a640af0c87d458f414aa130236b592c

Do NOT assume remote state has remained unchanged without inspecting it.

Do not automatically rebase, merge, reset, or force-push if remote state has materially changed.

If a meaningful branch divergence is found:

STOP and report it.

======================================================================
5. UX-016 IS COMPLETE
======================================================================

Do not reopen UX-016 unless UX-001 directly regresses it.

UX-016 has been:

- implemented;
- locally tested;
- successfully built;
- committed;
- pushed to the feature branch;
- deployed to a Vercel Preview;
- verified against that Preview.

Verified Preview:

Deployment:
dpl_Fw8USAFtBa3rQ6WxpZu7fyARTzQu

Commit:
a72b4da048075bb60895e03a4d118a7cfd14fdba

Preview URL:
https://rucking-revolution-ad4m3ftip-ruishinors-projects-56981c73.vercel.app

Verified behaviour:

- homepage contains no unpublished Product;
- `/library` contains no unpublished Product;
- `/learn/library` contains no unpublished Product;
- `/library/ruck-your-way-out` returns 404;
- no Product/Offer JSON-LD is exposed;
- no public Gumroad action is exposed;
- sitemap/discovery does not expose the Product;
- Product data, price, Gumroad configuration, media and QA implementation remain preserved.

UX-016 state:

DEPLOYMENT VERIFIED.

Backstage authorized rendering remains a separate administrative verification question and does NOT keep UX-016 open.

Do not turn this task into a Backstage/CMS/CRM project.

======================================================================
6. BACKSTAGE — PARKED CONTEXT
======================================================================

Existing Backstage has been inspected.

Current characterization:

PROTECTED LIGHTWEIGHT ADMIN/EDITOR

It is not currently a CMS or CRM.

Known routes:

- `/backstage`
- `/backstage/newsletter`

Production application-layer protection uses:

- BACKSTAGE_ENABLED
- BACKSTAGE_SECRET
- server-side authorization
- timingSafeEqual
- 404/403/503 outcomes
- noindex/noarchive/no-cache response behaviour

Newsletter Backstage supports:

- local weekly drafts;
- content candidates;
- preview;
- Markdown export;
- plain-text export;
- HTML/Beehiiv-ready export;
- localStorage persistence.

Do not expand or redesign Backstage during UX-001.

A previous authenticated `vercel curl` preview verification raised a question about a possible generated protection-bypass credential.

There is no established evidence in this task that this is a persistent security problem.

Do not allow that question to derail UX-001.

If a read-only inspection trivially establishes that a persistent credential unexpectedly exists, report it separately.

Do not change Vercel protection settings, secrets or tokens as part of UX-001.

======================================================================
7. PRE-EXISTING DIRTY WORKTREE MATERIAL
======================================================================

The repository has known pre-existing deleted/untracked reference/audit material that must remain untouched.

Expected known deleted files:

- front-changes-1-hero.png
- front-changes-2-pillars.png
- front-changes-3-fieldnotes-v2.png
- front-changes-3-fieldnotes.png
- front-changes-4-digital-library-v2.png
- front-changes-4-digital-library.png
- front-changes-5-footer.png
- ruckrev-brand-logo-rr-800-mineral.png
- ruckrev-brand-logo-rr-800.png
- ruckrev-brand-logo-rr.png
- ruckrev-brand-thumbnail 1200x630-smaller.png
- ruckrev-brand-thumbnail 1200x630px.png

Expected untracked material:

- UX-UI-AUDIT-2026-08-07.md
- front-changes-1-hero_red-is-bad_green-is-good.png
- front-changes-2-pillars_red-is-bad_green-is-good.png
- front-changes-3-fieldnotes-v2_red-is-bad_green-is-good.png
- front-changes-3-fieldnotes_red-is-bad_green-is-good.png
- front-changes-4-digital-library-v2_red-is-bad_green-is-good.png
- front-changes-4-digital-library_red-is-bad_green-is-good.png
- front-changes-5-footer_red-is-bad_green-is-good.png

Do not:

- restore them;
- delete them;
- stage them;
- commit them;
- rename them;
- clean them;
- stash them.

If additional unexpected dirty source files are present:

STOP before editing and report the collision.

======================================================================
8. IMPORTANT FUTURE PRODUCT INTENT — DO NOT ALTER NOW
======================================================================

These constraints are settled and must be preserved even though they are not part of UX-001.

PRODUCT

`ruck-your-way-out` remains NON-PUBLIC.

Do not:

- republish it;
- expose its price;
- expose Gumroad actions;
- expose Product JSON-LD;
- expose Library/store entries.

Underlying Product data remains preserved for protected QA.

RED RUCKER

Red Rucker remains under review.

Controlling target state for later modules:

- approved Episode 1 artwork is allowed publicly ONLY as the Red Rucker preview at the bottom of the homepage;
- it must not appear elsewhere as public Red Rucker content;
- actual episodes remain unpublished;
- unpublished episodes must not be publicly consumable or discoverable;
- homepage availability language/CTA must not imply episodes are live;
- Routes, Events and Field Notes cards must be absent from normal Learn entry points when their existing feature flags are disabled;
- do not invent disabled/status replacement cards;
- underlying review/QA content remains preserved;
- future publication requires explicit manual approval.

Do not touch any of this during UX-001.

======================================================================
9. NEXT TASK — UX-001 ONLY
======================================================================

Implement:

UX-001 — SYSTEMIC DARK-THEME HIERARCHY FAILURE

This is a Critical / P0 full-site republication blocker.

Do not begin UX-002 after completing it.

======================================================================
10. UX-001 — CONFIRMED PROBLEM
======================================================================

Dark theme currently establishes approximately:

--rr-color-secondary: #0f1418

The same semantic/color role is used for materially different purposes.

Confirmed problem:

some consumers use `secondary` as FOREGROUND / HEADING TEXT while other consumers legitimately use it as a DARK BACKGROUND.

In Dark theme, confirmed heading foreground examples are approximately:

#0f1418

over backgrounds approximately:

#14191d – #1b2228

Historical audit measurements were approximately:

1.05:1 – 1.15:1

This destroys heading hierarchy and fails applicable WCAG contrast requirements.

Deployment A had no comparable Light/Dark theme.

Therefore this is NOT a request to restore an old theme.

It is a correction to the later-added Dark theme integration.

======================================================================
11. KNOWN CURRENT UX-001 IMPLEMENTATION EVIDENCE
======================================================================

Previously confirmed:

Dark token:

src/styles/tokens.css

`--rr-color-secondary: #0f1418`

Known foreground chains include:

- `.hero-title`
  in:
  src/styles/home.css

- route-level `text-secondary` heading/title uses on representative pages including:
  src/pages/index.astro
  src/pages/learn/index.astro
  src/pages/train/index.astro
  src/pages/lead/index.astro
  src/pages/settings/index.astro
  src/pages/learn/articles/index.astro

Known legitimate background consumers include at least:

- `.proof-strip`
- `.recruit-section`

in:

src/styles/home.css

IMPORTANT BASELINE AMENDMENT:

`.rr-section-heading` exists in `src/styles/global.css`, but the previous repository baseline found NO CURRENT SOURCE CONSUMER.

Do not modify `.rr-section-heading` merely because the audit originally mentioned it.

First confirm whether it has a live/current consumer.

If it still has no consumer, leave it alone.

======================================================================
12. UX-001 GOVERNING CONSTRAINT
======================================================================

Do NOT solve UX-001 by blindly changing:

--rr-color-secondary

globally.

Before changing any shared token, enumerate its materially different current consumers.

Classify actual consumers as:

- foreground text;
- heading;
- background;
- button;
- brand;
- decorative;
- unrelated.

A shared token may be changed only if all materially different consumers support the same semantic correction.

If they do not, use the narrowest appropriate semantic foreground/heading role.

Preferred implementation logic:

1. Use an EXISTING correct semantic foreground/heading token if one already exists.

2. If no appropriate role exists, introduce the smallest dedicated semantic role necessary.

3. Migrate only confirmed failing foreground component families.

4. Do not migrate untested `text-secondary` consumers.

5. Do not change legitimate `secondary` background consumers.

The goal is semantic correctness, not visual sweeping.

======================================================================
13. PHASE A — RESTART BASELINE
======================================================================

Before editing:

Run and inspect:

git branch --show-current
git status --short
git status -sb
git log --oneline --decorate -5

Verify the audit exists and hash it.

Inspect:

git diff
git diff --cached

Confirm:

- branch is the expected feature branch;
- UX-016 commits are present;
- no staged files exist;
- remaining dirty paths match the known pre-existing material;
- no unexpected source modification exists.

Inspect remote branch state without automatically rewriting local history.

Do NOT automatically:

- rebase;
- merge;
- reset;
- checkout another branch;
- force push.

If baseline does not match expectations:

STOP and report.

======================================================================
14. PHASE B — READ THE AUDIT AND INSPECT UX-001
======================================================================

Read the authoritative UX-001 finding and governing constraints.

Then inspect actual current source.

Build a CURRENT consumer map.

For each relevant consumer record:

Route / component
→ selector or utility
→ token/value chain
→ semantic role
→ current Dark foreground
→ current Dark background
→ font size
→ font weight
→ applicable contrast threshold
→ measured contrast
→ whether it actually fails
→ whether it shares implementation with another confirmed failing family.

Inspect at minimum representative states for:

- `/`
- `/learn`
- `/train`
- `/lead`
- `/settings`
- `/learn/articles`

Also inspect materially different consumers of `secondary`, especially:

- `.proof-strip`
- `.recruit-section`

and any button/background/brand/decorative consumers that could be affected by a token-level change.

Do not assume every `text-secondary` occurrence is wrong.

Do not modify anything until this map is sufficiently established.

======================================================================
15. PHASE C — DETERMINE THE SMALLEST CORRECTION
======================================================================

Choose the smallest implementation that:

- restores readable Dark headings;
- preserves hierarchy;
- meets applicable contrast;
- preserves legitimate `secondary` backgrounds;
- preserves Light;
- preserves Classic;
- preserves brand colors;
- does not migrate unrelated consumers.

If an existing semantic foreground role is correct, prefer it.

If a new role is required, keep it narrowly scoped and semantically named.

Do not create a design-system rewrite.

Do not perform repo-wide class replacement.

Do not “clean up” unrelated token usage.

If the only safe implementation appears to require a broad token migration or architectural refactor:

STOP before editing and report why.

======================================================================
16. PHASE D — IMPLEMENT UX-001
======================================================================

Apply only the confirmed UX-001 correction.

Modification may span multiple files ONLY when they are confirmed members of the same failing foreground family or need the minimal semantic role introduced for that family.

After editing, inspect the path-scoped diff immediately.

Confirm:

- no Product publication change;
- no Red Rucker change;
- no generator change;
- no Settings-controller/CSP change;
- no IA change;
- no audit/reference material change.

======================================================================
17. PHASE E — TARGETED REGRESSION TESTING
======================================================================

Inspect current test architecture before adding tests.

Known prior test limitation:

`scripts/check-contrast.js` did not previously verify the failing `secondary` foreground/page-surface combinations.

Existing theme E2E coverage switched themes and captured screenshots but did not establish the failed heading contrast itself.

Add or adjust ONLY bounded regression coverage if it materially prevents UX-001 from recurring.

Do not redesign the testing architecture.

Test the confirmed representative foreground families.

For each relevant heading record:

- computed foreground;
- computed background;
- font size;
- font weight;
- applicable 3:1 or 4.5:1 threshold;
- resulting contrast ratio.

WCAG interpretation:

- normal text: 4.5:1 minimum;
- qualifying large text: 3:1 minimum.

Do not assume heading markup automatically qualifies as large text.

Use actual computed size/weight.

Verify:

DARK:
- confirmed headings pass;
- hierarchy remains visually appropriate.

LIGHT:
- unchanged/valid.

CLASSIC:
- unchanged/valid.

PROTECTED SECONDARY BACKGROUNDS:
- `.proof-strip`;
- `.recruit-section`;
- any other confirmed materially different consumers.

Also inspect relevant:

- hover;
- focus;
- active;
- selected;
- visited;
- disabled

states where those states exist on affected elements.

======================================================================
18. PHASE F — BUILD / VALIDATION
======================================================================

Run ONE clean deterministic relevant validation cycle.

Do not run tests three times merely for repetition.

Run:

- the relevant targeted UX-001 tests/checks;
- existing directly affected theme/accessibility tests where appropriate;
- `npm run build`.

The build must complete through:

- Astro compilation;
- prerendering;
- Vercel adapter;
- sitemap generation;
- harden:dist.

Repeat only if:

- actual nondeterminism is observed; or
- existing repository governance explicitly requires repetition.

Do not block progression on unrelated generic warnings.

If an unrelated pre-existing failure appears:

do not fix it automatically.

Report it and STOP unless it directly prevents verification and the correction is obviously prerequisite/syntactic, in which case report before modifying it.

======================================================================
19. PHASE G — MANUAL / VISUAL PRODUCTION-EQUIVALENT CHECK
======================================================================

Using local production-equivalent output or appropriate browser tooling, verify representative:

- homepage Dark;
- Learn Dark;
- Train Dark;
- Lead Dark;
- Settings Dark;
- Articles Dark;

and corresponding Light/Classic preservation.

Capture objective evidence where practical:

- selector;
- computed colors;
- contrast;
- route;
- theme.

Do not claim overall WCAG conformance.

UX-001 is about the confirmed contrast/hierarchy defect only.

======================================================================
20. UX-001 LOCAL ACCEPTANCE GATE
======================================================================

UX-001 passes locally only if:

1. all confirmed current failing heading families are corrected;

2. applicable contrast thresholds are met;

3. legitimate `secondary` background consumers remain correct;

4. Light remains correct;

5. Classic remains correct;

6. no unrelated token consumer regresses;

7. tests pass;

8. full build passes;

9. UX-016 Product gating remains intact;

10. no unrelated source changes were introduced.

If any gate fails:

STOP.

Do not stage or commit.

======================================================================
21. PHASE H — LOCAL UX-001 COMMIT
======================================================================

Only after the local acceptance gate passes:

Identify the EXACT UX-001 file set.

Stage those paths explicitly.

Do not use:

git add .
git add -A
git commit -a

Before committing, show:

git diff --cached --name-only
git diff --cached --stat

Inspect the staged semantic diff sufficiently to confirm it contains only UX-001.

Do not include:

- audit file;
- deleted reference images;
- annotated images;
- Product changes;
- Red Rucker changes;
- unrelated cleanup.

If staged scope is correct, create ONE focused commit:

fix: repair dark theme heading hierarchy

Do not combine future UX issues into this commit.

If a Git hook fails:

STOP.

Do not use `--no-verify`.

Record the commit SHA.

======================================================================
22. PHASE I — PUSH FEATURE BRANCH ONLY
======================================================================

If the commit succeeds:

Verify remote state again.

Push only:

fix/revert-library-red-rucker-content

to its same-name origin branch.

Do NOT:

- push main;
- merge main;
- force push;
- promote;
- change alias.

If a rebase/merge/reset would be necessary:

STOP and report.

After successful push, confirm remote feature branch head equals the UX-001 commit.

======================================================================
23. PHASE J — NON-PRODUCTION PREVIEW VERIFICATION
======================================================================

Identify the automatic Vercel Preview corresponding EXACTLY to the UX-001 commit.

Confirm:

- commit SHA;
- branch;
- deployment ID;
- target = preview;
- state = Ready;
- not production.

Do not create/promote a production deployment.

The Preview may be protected by Vercel Authentication.

Authenticated read-only CLI access may be used if already available.

Do not:

- weaken Deployment Protection;
- expose the preview publicly;
- create a long-lived automation bypass secret merely for this test;
- alter protection configuration;
- alter aliases.

If authenticated preview verification would require uncertain configuration changes:

STOP and report instead.

======================================================================
24. DEPLOYED UX-001 VERIFICATION
======================================================================

Against the exact Preview deployment, verify representative routes:

- `/`
- `/learn`
- `/train`
- `/lead`
- `/settings`
- `/learn/articles`

in Dark.

Verify:

- headings are readable;
- confirmed foreground/background pairs meet their applicable threshold;
- no legitimate dark `secondary` band/background is broken.

Also verify representative Light and Classic preservation.

If browser-level computed-style verification is available, use it.

Do not rely only on source inference when deployed output can be measured.

Also smoke-check that UX-016 remains preserved:

- no `ruck-your-way-out` public Product on homepage;
- no public Product listing;
- direct Product route remains unavailable;
- no accidental Product metadata exposure.

Do not reopen UX-016 unless it actually regressed.

======================================================================
25. PRODUCTION NON-INTERFERENCE
======================================================================

After Preview verification, confirm read-only:

- `ruckingrevolution.org` still serves Coming Soon;
- production alias unchanged;
- no production promotion occurred;
- `main` was not modified by this task.

Do not modify production while checking.

======================================================================
26. STOP CONDITIONS
======================================================================

STOP immediately without broadening scope if:

- repository baseline materially differs from expected;
- unexpected source modifications collide with UX-001;
- remote divergence requires merge/rebase/reset;
- safe fix requires broad token migration;
- an untested component family would need speculative modification;
- Product publication changes;
- Red Rucker changes;
- another UX issue becomes necessary;
- targeted tests fail for an unresolved reason;
- build fails on a new unrelated issue that is not already authorized;
- Preview does not correspond to the UX-001 commit;
- production configuration would need modification;
- deployment verification exposes a relevant regression.

Do not “keep going” by fixing whatever appears next.

======================================================================
27. OUTPUT FORMAT
======================================================================

Return one concise but complete report in this exact order:

1. RESTART BASELINE
   - branch
   - HEAD
   - remote state
   - audit hash
   - dirty-state classification

2. UX-001 CURRENT CONSUMER MAP
   For each confirmed relevant consumer:
   - route/component
   - selector/class
   - semantic role
   - token/value
   - foreground/background
   - size/weight
   - contrast
   - classification

3. ROOT CAUSE
   - confirmed implementation relationship
   - why a global `secondary` change is or is not safe

4. IMPLEMENTATION
   - exact strategy
   - exact files changed
   - exact semantic mapping/change

5. PROTECTED CONSUMERS
   - `.proof-strip`
   - `.recruit-section`
   - other materially different secondary consumers
   - result after correction

6. CONTRAST / THEME VALIDATION
   - Dark results
   - Light preservation
   - Classic preservation

7. TESTS
   - exact tests/checks run
   - exact results

8. BUILD
   - Astro
   - prerender
   - Vercel adapter
   - sitemap
   - harden:dist
   - exit code

9. LOCAL ACCEPTANCE
   - PASS / FAIL

10. UX-001 COMMIT
   - file set
   - commit SHA

11. FEATURE-BRANCH PUSH
   - remote branch
   - remote SHA

12. PREVIEW
   - deployment ID
   - URL
   - commit SHA
   - target

13. DEPLOYED UX-001 MATRIX
   - homepage
   - Learn
   - Train
   - Lead
   - Settings
   - Articles
   - Dark contrast
   - Light
   - Classic
   - protected secondary backgrounds
   - UX-016 regression smoke check

14. PRODUCTION NON-INTERFERENCE
   - Coming Soon unchanged
   - alias unchanged
   - main unchanged

15. FINAL STATUS

State exactly one:

`UX-001 DEPLOYMENT VERIFIED`

or

`UX-001 LOCALLY COMPLETE — DEPLOYMENT VERIFICATION REMAINS`

or

`STOP — UX-001 ACCEPTANCE FAILURE`

16. REMAINING ROADMAP

State only:

- UX-002 — next
- UX-003 — pending
- UX-005 — pending
- UX-007 — pending
- UX-004/UX-006 — protected Product QA later
- UX-017 — homepage-only approved Red Rucker preview later
- UX-008–UX-015 — subsequent bounded refinements

17. NEXT ACTION

Recommend exactly ONE next action.

Then STOP.

DO NOT begin UX-002.