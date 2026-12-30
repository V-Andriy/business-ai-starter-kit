# Changelog

## Unreleased

## 0.2.0 - 2026-12-29

Start with one job in [any chat](Install.md). When the result looks right,
say "Save what we just did so I can run it again next week."

### If you already use the kit

Open the same private workspace and use the [update message](README.md#coming-back).
The September updater can move the previous copy if a download fails.
Use a separate copy for the first review. You can [add Skill Creator separately](Seed/Agent-Instructions/Skills/Update-Review/SKILL.md#add-skill-creator-to-an-older-workspace).
Keep your skills, drafts, local rules, sign-in records and completed setup.
Never copy the whole starter folder over your workspace. Downloading the
latest source installs nothing. Review changes and record what you accept.

### New since the September update

- Get a draft before profile questions. Resume unfinished setup where you
  left off. Try a fictional order without connecting any accounts.
- Plan the day, compare delivered supplier costs or draft follow-ups for
  outstanding estimates. The kit includes [eight portable skills](INDEX.md)
  as source files. The [app guide](Architecture/agent-apps.md) covers chat
  notes, how to prepare Microsoft Copilot and Claude uploads, and when a
  local workspace is available.
- [Skill Creator](Seed/Agent-Instructions/Skills/business-kit-skill-creator/SKILL.md)
  learns from corrections, checks for an existing job and tries a second
  example. Keep one-time exceptions separate from preferences. Review,
  improve, combine or undo routines without granting permission to send,
  spend or schedule.
- Use the app's sign-in when available. New workspaces omit the Secrets
  Vault skill and inventory. Keep existing records in place. Local secret
  checks remain active.

### Fixes for local workspaces

- Setup checks hidden files and refuses to replace occupied skill paths or
  custom hooks. The 0.2.0 updater keeps the working copy if a fetch fails.
- The local skill helper catches conflicting names, duplicate instructions
  and unresolved edits. The optional profile no longer appears as an extra
  skill before installation. Upgrade its asset and packaging helper together.
- Offline checks covered local discovery in Codex and Claude Code. Account
  imports, automatic selection and scheduling still need live verification.

### Earlier changes included in 0.2.0

- [September](https://github.com/V-Andriy/business-ai-starter-kit/pull/7)
  introduced business writing, meeting actions, research and staff checklists,
  a shorter project brief and one weekly review with a manual fallback.
  Startup loads less context. Routine checks scan changed material and the
  commit hook scans the staged snapshot once.
- [July](https://github.com/V-Andriy/business-ai-starter-kit/pull/6)
  added an optional, separately approved profile for other projects and
  delegation with explicit scope. One agent remains the default.
- [June](https://github.com/V-Andriy/business-ai-starter-kit/pull/5)
  added shared local rules and skills for Codex and Claude Code. Earlier
  updates introduced the optional startup hook, cloud sync warnings and
  Node.js helpers in place of Python.

## 0.1.0

- Added MVP public repo shell.
- Added Codex-first setup instructions.
- Added private workspace seed.
- Added daily checkpoint heartbeat operating model.
- Added inbox/outbox continuity files.
- Added Secrets Vault skill with local `.env` and Doppler guidance.
- Added local secret scanner and pre-commit hook installer.
- Added support references for Andrii Veselov and Scalebound.
- Polished install flow for safer first setup and source-cache creation.
- Strengthened executive-facing workspace behavior, decision hygiene, and output standards.
- Added project-level executive briefing guidance.
- Tightened heartbeat, onboarding, and project planning workflows.
- Added Apache-2.0 license, security policy, and contribution guidance.
- Removed local planning notes and editor state from the public release tree.
