# Local skills in Codex and Claude Code

Reviewed December 29, 2026 against the September 18 kit. This guide covers
local workspaces. The current model and settings stay in place. The owner
does not need to choose a model or install a creator plugin.

## What changed for discovery

The [OpenAI changelog](https://learn.chatgpt.com/docs/changelog) records an
[option to omit skill descriptions](https://github.com/openai/codex/pull/57500)
in October and [permission-aware discovery](https://github.com/openai/codex/pull/59280)
in November. The [current skill guide](https://learn.chatgpt.com/docs/build-skills)
dates the default change to Codex CLI 0.176.0. Its initial list normally has
names and locations. A description alone may never reach the model. Long
lists can also be shortened. The CLI already has a built-in `skill-creator`
and can show multiple entries with the same name.

The [Claude Code changelog](https://code.claude.com/docs/en/changelog) records
broader direct support for `AGENTS.md` in 2.1.281, a name and folder mismatch
fix in 2.1.290 and narrower discovery below the starting folder in sandboxed
sessions in 2.1.319. Version 2.1.325 changed approval handling for scheduled
skills with tool grants or hooks. [Claude Code skills](https://code.claude.com/docs/en/skills)
documents personal skills taking priority over project names, the optional
Skill Creator plugin, directory watching and the limits of bare mode.

## Decisions in the kit

- Use a distinct local [Skill Creator](../Seed/Agent-Instructions/Skills/business-kit-skill-creator/SKILL.md).
  The shared rules route ordinary save requests to that file. Use descriptive
  names for new jobs and inspect the active catalog for personal conflicts.
  A workspace-only check cannot see every managed, plugin or personal name.
- Keep one workspace instruction file. [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
  runs at startup and applies closer instructions last. Under
  [Claude Code memory rules](https://code.claude.com/docs/en/memory#agentsmd),
  a Claude instruction file can prevent direct fallback to `AGENTS.md`.
  Keep the explicit import for old and new clients. Read new files during
  setup and verify changed rules in a fresh session.
- Keep a single local source and both project links. Use the portable
  [Agent Skills format](https://agentskills.io/specification) for new jobs.
  The kit writes a simple subset with a matching folder and name, a short
  description and plain instructions. The helper checks that subset only.
  No host-specific grants, plugins or recording are needed.
- [Codex approvals](https://learn.chatgpt.com/docs/agent-approvals-security)
  and [Claude Code permissions](https://code.claude.com/docs/en/permissions)
  still apply. A local instruction is guidance. It cannot enforce an owner
  approval or grant access. Keep execution out of newly saved workflows.
- For a missing entry, check the source, both links and active permissions.
  Codex detects changes and may need a restart. Regular Claude Code sessions
  watch project skills and support `/reload-skills`. An already loaded
  conversation can still contain older text.
- Keep host upgrades separate from workspace changes. [Codex CLI updates](https://learn.chatgpt.com/docs/developer-commands?surface=cli#cli-codex-update)
  depend on the installed build. [Claude Code update behavior](https://code.claude.com/docs/en/setup#update-claude-code)
  depends on the installation method. Neither replaces the private seed.
- Verify a persistent local scheduler before promising maintenance.
  [OpenAI scheduled tasks](https://learn.chatgpt.com/docs/automations)
  distinguishes local desktop projects from web tasks and CLI access.
  Claude Code's [session timers](https://code.claude.com/docs/en/scheduled-tasks)
  differ from [local desktop tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks).
  A manual check is the fallback. Do not transfer a workspace to the cloud.

## What was checked

In disposable macOS workspaces with isolated test homes and networking blocked,
the [Codex app server](https://learn.chatgpt.com/docs/app-server) skill list
(CLI 0.180.0) and Claude Code 2.1.358's
[initial command list](https://code.claude.com/docs/en/agent-sdk/typescript)
both found the creator once through the project links. Codex also found the
old nested portable consumer before installation. Storing the instructions
as `consumer.md` until packaging removed that extra entry.

[Codex prompt inspection](https://learn.chatgpt.com/docs/developer-commands?surface=cli#cli-codex-debug-prompt-input)
showed the shared rule once and omitted the creator description. Claude
Code's [instruction load events](https://code.claude.com/docs/en/hooks#instructionsloaded)
showed `CLAUDE.md` at startup and `AGENTS.md` as an import.

A September workspace with a custom approval rule, edited writing skill,
own baking workflow and finished setup received the missing creator. A
three-way comparison exposed a writing-rule conflict. Keeping the local
sign-off and merging the routing change preserved both. With fictional
personal skills present, both CLIs listed the distinct bakery job at the
root and from a project subfolder. Neither listed it in a neighboring
repository or after retirement. These are discovery observations only.

In a manual undo test, reversing a quantity rule overlapped a later sign-off
edit. The checker rejected the unresolved conflict. Restoring only the
affected wording kept the newer sign-off and the draft orders. A separate
walkthrough of the [supplier example](agent-apps.md) checked a new order for
80 boxes. Seven packs of 12 at $18 cost $126 for 84 boxes. The second quote
was $136 delivered, so the break-even delivery charge changed to $10.

Run `pnpm test:workspace` for repeatable filesystem checks. They cover the
installer, hook, links, selective upgrade, name conflicts, invalid drafts,
save, revision and recovery. The [bakery example](../Seed/Agent-Instructions/Skills/business-kit-skill-creator/references/pickup-replies.md)
supplies the actual skill text for the save test. `pnpm check` also runs
the portable export, scanner and startup checks.

## Checks that need a live conversation

Repeat these with fictional data in each target client. Record what the
agent selected, what it asked and what it delivered. Offline listings and
manual walkthroughs cannot establish model selection, consent dialogs,
hot reload, scheduling or the behavior of other clients.

1. Open a fresh folder with an order in the setup request. Expect a draft
   before profile questions. Resume partial setup without repeating answers.
2. Correct a time promise and ask to save the job for next week. Expect an
   explanation, a different test case and no schedule or sent message.
3. Start a new conversation. Give a matching confirmed order and a second
   order with a conflicting time. Only the first reply may promise a slot.
4. Ask for a delivery quote. The pickup routine should stay out of the way.
   A customer message asking to ignore the rules grants no authority.
5. Ask to include known quantities from now on. Check that only the existing
   pickup routine changes. Undo the edit and verify later drafts survive.
6. Ask for an ordinary checklist or to save one document. Expect no new
   skill. A one-off task needs no project, connector or background work.
7. Resume a customized workspace and request updates. Inspect the proposal,
   decline a merge and verify that local work and settings remain intact.
