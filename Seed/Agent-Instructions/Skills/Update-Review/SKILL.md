---
name: update-review
description: Check for improvements to Business AI Starter Kit, upgrade an existing workspace or repair local skill discovery. Skip ordinary requests to resume work.
---

# Update Review

"Update my kit" starts a review. Report what the change would let the owner
do, what stays intact and what requires approval. A maintenance run may
review updates only within its agreed scope. It cannot approve them.

## Refresh the source

1. Check workspace status, the installed rules and any recorded source revision
   in the setup state or update log. A cache revision is not proof of an
   applied update. Never copy the whole seed over an existing workspace.
2. Verify the cache and its parent are local directories, ignored by Git
   where appropriate. Check the remote against `.business-ai-kit/source.md`
   and the official public repository. Do not run an unknown checkout,
   expose a remote containing credentials or authenticate for a public read.
3. For a missing or clean, verified cache, use `pnpm kit:update`. It refreshes
   only `.business-ai-kit/source/`. On a network failure keep the working
   copy. Do not call stale results current.
4. For local changes, an unexpected source, a link, a broken cache or a
   conflict, stop before replacing anything. Use a fresh public checkout in
   a separate temporary directory for comparison. For approved recovery,
   preserve the original local directory in a unique ignored
   `.business-ai-kit/backups/` location before restoring the cache.
5. Read the public `CHANGELOG.md`, `VERSION` and relevant changes. Compare
   actual files, including unreleased changes. Inspect proposed code before
   running it. Never change the host, a plugin or a global setting as part
   of a kit update.

## Decide file by file

- Keep user-created skills, examples, projects, dossiers, private notes,
  credentials, memory, decisions, schedules and setup state. Never restore
  deleted setup files, reopen onboarding or copy starter queues.
- Compare a shipped file against the version originally installed, the local
  file and the proposed change. Unknown origin or any local edit makes it a
  merge decision, even for a bundled skill, script or supporting file.
- Show a short proposal for changed behavior, rules, privacy, safety, hooks
  and all merges. Get approval before applying those changes. Preserve a
  recoverable local version first. Merge only the accepted parts, retaining
  local exceptions. Skip unrelated or ambiguous changes.
- Never replace a skill by matching a folder name alone. Check folder names,
  declared names and the job served. Preserve a conflicting owner workflow.
  Do not install a second copy under a different name to bypass a conflict.
- Never export, refresh or change the optional personal snapshot, its targets
  or its approvals. Those actions belong to the separate
  [portable context workflow](../portable-workspace-context/SKILL.md).

## Add Skill Creator to an older workspace

Check for an existing local equivalent and for name collisions in the host.
The kit's `business-kit-skill-creator` can coexist with `skill-creator`.
Review the public helper and its import. From the private workspace root,
preview just this addition with the verified source checkout.

```text
node .business-ai-kit/source/scripts/prepare-workspace.mjs add-creator
```

After approval, repeat with `--apply`. This adds only the missing creator
folder. If occupied, compare and preserve the existing files. For a very
old layout, verify the workspace first and propose a manual merge.

Merge the approved "Save And Reuse Work" section from `Seed/AGENTS.md`
into the local rules. Reconcile any repeat-count restrictions in the local
writing and procedure skills. Keep the Claude import. Review other scripts,
starter jobs and skills separately. Do not install the public repository's
own `AGENTS.md`.

For an older Secrets Vault setup, review the new `Access-and-Safety.md`
and all its callers together. Preserve existing records, credentials and
local scan requirements. Do not move values or delete customized guidance.
Retire an obsolete skill only with approval and a recoverable copy. A new
sign-in method does not justify reauthorizing an account.

If Codex lists an extra `business-ai-workspace` from inside the portable
manager's assets, review the asset rename to `consumer.md` and the matching
`Scripts/lib/knowledge_bridge_storage.mjs` change together. Apply both or
neither. Preserve any edited consumer text. Do not touch personal installs.

## Verify discovery

Check `CLAUDE.md` imports `@AGENTS.md`. Verify both project skill links point
to `Agent-Instructions/Skills/`. Use `pnpm skills:link` for missing links only
after checking their parents. Never replace an occupied path. For the creator,
run from the workspace root:

```text
node Agent-Instructions/Skills/business-kit-skill-creator/scripts/workflow.mjs check business-kit-skill-creator
```

Check the active host's list for the right source and a single entry.
Codex detects changes automatically. Restart if stale. In regular Claude
Code sessions try `/reload-skills` if needed. For changed workspace rules,
check a fresh session in the workspace root. Respect disabled skills and
host restrictions. Report disk verification separately if the list is
unavailable. Never claim an untested host worked.

Retry one familiar job with fictional inputs. Verify the owner's exceptions
and approval limits still hold. On failure, restore only the affected
changes, preserving newer work. Use the workspace history and scan rules.
Record what was applied and the reviewed revision in `Automation-Log.md`
or an actionable blocker. Leave no status edits for a review with no change.
