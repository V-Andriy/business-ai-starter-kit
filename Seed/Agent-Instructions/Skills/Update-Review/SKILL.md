---
name: update-review
description: Check for improvements to Business AI Starter Kit, upgrade an existing workspace or repair local skill discovery. Skip ordinary requests to resume work.
---

# Update Review

"Update my kit" starts a review. Report what the change would let the owner
do, what stays intact and what requires approval. A maintenance run may
review updates only within its agreed scope. It cannot approve them.

## Choose a safe source

1. Check workspace status, installed rules and recorded updates. A cache
   revision cannot prove what was applied. Never reinstall over owner work.
2. Inspect the installed update command and `Scripts/update_kit.mjs` before
   refreshing. The September helper moves the cache after a failed pull.
   For an older, modified or unknown updater, skip `pnpm kit:update`. Use a
   clean checkout of https://github.com/V-Andriy/business-ai-starter-kit
   outside the workspace for comparison. Leave the cache alone. If offline,
   defer the refresh. Review replacing the updater as a separate change.
3. With the verified 0.2.0 updater, check the cache is local, ignored by Git
   and free of redirected paths. Verify any remote against the official source.
   Use `pnpm kit:update` only for a missing or clean, verified cache. Never
   expose credentials, authenticate for a public read or run unknown code.
4. For a failed refresh, edited cache, unexpected origin, link or conflict,
   preserve the original. Use a separate checkout as above. For approved
   recovery, back up the original in a unique ignored
   `.business-ai-kit/backups/` location before restoring the cache.
5. Compare `CHANGELOG.md`, `VERSION` and the actual files, including
   unreleased changes. Review code before running it. Leave the host,
   plugins and global settings alone.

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
substitute the verified checkout from above for `<source>`. Use the separate
checkout for older installations, even if a cache exists.

```text
node "<source>/scripts/prepare-workspace.mjs" add-creator
```

After approval, repeat with `--apply` to add only the missing creator.
For an occupied path or unfamiliar layout, preserve it and compare manually.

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
