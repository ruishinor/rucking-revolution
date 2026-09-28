# Owner start — minimal Cloud Claude handoff

The original local working tree is dirty and must remain untouched. The Cloud baseline therefore uses a separate Git worktree from exact committed product state `0c8e988a61ae6e99e7b545748e84c76c6b9bf2dd`.

## Model

Use **Claude Sonnet 5, High effort** (or the newest Sonnet 5.x shown in the Cloud Claude UI).

This task is broad but conventional Astro/product integration with strong acceptance constraints; Sonnet High is the defensible cost/performance choice. Escalate to Opus only if Sonnet stops on a genuine cross-cutting architecture conflict rather than for routine implementation/testing.

## One-time local seed

Download the complete handoff ZIP into Downloads first.

Then run these commands one at a time in PowerShell:

```powershell
$Repo  = 'C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution'
$Cloud = 'C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution-cloud'

git -C $Repo worktree add -b cloud/storefront-integration-20260928 $Cloud 0c8e988a61ae6e99e7b545748e84c76c6b9bf2dd

New-Item -ItemType Directory -Force -Path "$Cloud\.cloud-handoff" | Out-Null
Expand-Archive -LiteralPath "$HOME\Downloads\RuckingRevolution_CloudClaude_Handoff_2026-09-28.zip" -DestinationPath "$Cloud\.cloud-handoff" -Force

git -C $Cloud add .cloud-handoff
git -C $Cloud commit -m "chore: seed Cloud Claude storefront handoff"
git -C $Cloud push -u origin cloud/storefront-integration-20260928
```

These commands do not stage or modify the original dirty worktree. The push is expected to create a Vercel **Preview**; it must not change Production.

After the push, confirm only:

```powershell
git -C $Cloud status --short --branch
git -C $Cloud log --oneline -3
```

Expected: clean seed worktree; the handoff commit on top of `0c8e988`.

## Start Cloud Claude

Open Claude Code Cloud / web and select:

- repository: `ruishinor/rucking-revolution`
- base branch: `cloud/storefront-integration-20260928`
- model: Sonnet 5 / High

Type this direct authorization as the first message:

> As owner, I authorize autonomous work on the dedicated Cloud seed branch for the bounded Rucking Revolution remediation and storefront integration task described in `.cloud-handoff/CLAUDE_CLOUD_TASK.md`. You may create coherent commits, push your Cloud task branch, run validation, and allow ordinary feature-branch Vercel Preview deployments. Do not merge to main, promote or alter Production, publish gated Product or Red Rucker content by assumption, incorporate the excluded local Astro-7 dirty worktree, or modify `.cloud-handoff/**`. Stop at a review-ready branch/PR.

Then:

> Read `.cloud-handoff/CLAUDE_CLOUD_TASK.md` and execute it autonomously to its defined hard stop.

## Important

Do not select `main` as the Cloud base branch. Do not use the original dirty local branch as a source of uncommitted files. The uncommitted Astro-7/toolchain changes remain a separate later reconciliation task.
