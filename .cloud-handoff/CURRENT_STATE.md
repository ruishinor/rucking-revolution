# Rucking Revolution — Cloud handoff current state

Date: 2026-09-28

## Authority

For implementation truth use, in order:

1. live Git bytes in the selected Cloud Claude repository/branch;
2. this current-state note for the independently reconciled starting identities;
3. `reference/UX-UI-AUDIT-2026-08-07.md` for issue definitions, constraints and acceptance intent;
4. the storefront prototype only as source material to port/adapt, not as the host architecture.

Do not use the old `remediation-roadmap-plan.md` as current-state authority. Its sequencing header is stale relative to later commits.

## Local repository evidence

Repository: `ruishinor/rucking-revolution`

Local working directory used by the owner:
`C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution`

Current local feature branch at handoff review:
`fix/revert-library-red-rucker-content`

Last committed local product state:
`0c8e988a61ae6e99e7b545748e84c76c6b9bf2dd`

Commit subject:
`fix: make Red Rucker landing theme-adaptive`

Remote feature branch at review time:
`origin/fix/revert-library-red-rucker-content` -> `a6bacb286641c167e106078f9b96728a2f5e919c`

Therefore local committed state was one commit ahead of that remote branch.

`main` / `origin/main` at review time:
`32136a3d7a640af0c87d458f414aa130236b592c`

Relevant lineage visible locally:

- `2d66d92` — repair pre-existing Astro wrapper markup
- `a72b4da` — restore product publication boundary
- `b50a3cf` — restore dark theme heading contrast
- `23b75e4` — restore workout generator runtime
- `ffa226d` — restore settings tab navigation
- `bccac05` — complete dark theme semantic migration
- `a6bacb2` — complete dark theme contrast remediation
- `0c8e988` — make Red Rucker landing theme-adaptive

These subjects are implementation evidence, not by themselves proof of issue acceptance. Reconcile against source/tests/audit before declaring any issue closed.

## Vercel evidence

Vercel project: `rucking-revolution`.

The most recent observed Preview for the remote feature branch was READY at commit `a6bacb2`; branch deployments on this repository therefore do create Vercel Preview deployments.

Observed Production remains the intentional Coming Soon deployment from branch `launch/coming-soon-gate`, commit `f850790ddd9c705651996bb381001f4174a34583`.

Do not promote, alias, merge or deploy the full site to Production in this task.

## Local dirty worktree — deliberately excluded from Cloud baseline

The owner's original working tree contains uncommitted changes after `0c8e988`. They are NOT part of this Cloud storefront baseline.

The tracked source/config changes are a distinct toolchain-maintenance workstream, including an Astro 6 -> Astro 7 dependency migration, Vercel adapter/Tailwind updates, `vitest.config.ts` -> `.mts`, compatibility changes and a longer E2E timeout. The same dirty worktree also contains expected deleted/untracked UX/reference images and the untracked authoritative audit.

Do not recreate, merge or infer these changes during the storefront/remediation task. They will be reconciled separately after the Cloud candidate is reviewed.

## Storefront prototype status

`reference/storefront-prototype/` is a standalone React/Vite prototype. It is reference/source material only.

Its useful product concepts include:

- resource listing/detail information architecture;
- typed status (`available`, `coming-soon`, `hidden`);
- categories, tags, included items, outcomes and FAQs;
- external checkout/download only;
- civilian-first, education-first framing.

Known prototype limitations that MUST NOT leak into production:

- placeholder Stripe checkout URLs;
- placeholder community-download URL;
- standalone header/footer;
- standalone client-side routing;
- React/Vite runtime assumptions;
- no tests;
- a new `/store` route that would add another overlapping Library/store surface.

The host is Astro and already owns `/library`, `/learn/library`, product data, publication gating, shared layout/theme and Vercel deployment.
