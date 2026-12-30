---
name: workspace-heartbeat
description: Set up the weekly workspace check, change its schedule or run a manual review. Skip project execution and changes to saved routines.
---

# Workspace check

For a manual request, check only the requested issue or folder. Skip setup.
For a scheduled run, use the saved scope. Work with one agent and the
current settings. Never treat silence as authorization.

## Review

1. Check relevant handoffs, active work pointers and confirmed context.
   Inspect local status when files matter. Use `pnpm heartbeat:gate` only
   as a hint. A quiet result can miss committed work or a deadline.
2. Within scope, repair a stale pointer, combine duplicate handoffs without
   losing details or record a confirmed lesson once. Verify the source.
   Leave unanswered decisions open. Avoid reading unrelated history.
3. If one recurring correction stands out, show a before and after example
   for review. The owner can ask [Skill Creator](../business-kit-skill-creator/SKILL.md)
   to apply it later. Never rewrite a routine during maintenance.

Leave other repositories untouched. Verify their status before reporting it.
Keep external research, new connections, project execution and instruction
edits out of a general review. Never export, refresh or manage a
portable snapshot. Flag a verified stale copy for separate review.

## Finish

No change means no writes, logs, commits or scheduled notifications. For a
manual check, report what you found. An old question or review log alone
does not justify more work.

For a meaningful change, verify and save under the [workspace rules](../../../AGENTS.md).
Use one short entry in `Automation-Log.md`. A new decision or blocker goes
in the inbox with a pointer to the work. Notify only when useful. A scheduled
message does not prove the owner saw it.

## Configure or change a schedule

At setup, check for an existing matching schedule and a persistent scheduler
that can work in this private folder. A session timer or a cloud job without
these files cannot do that. Never upload the workspace or widen permissions.

Explain the weekly scope, how to pause, any need to keep the app or computer
open and the cost in plan usage or credits. A check inside an AI run cannot
prevent the cost of starting it. If unavailable or declined, record the
reason and manual alternative. Skip timing questions.

With consent, confirm day, time and timezone. Configure one weekly review
through the host. Adapt this instruction to the agreed scope.

```text
Check [approved scope] for [specific change]. Follow
Agent-Instructions/Skills/Workspace-Heartbeat/SKILL.md.
Leave unchanged work alone. Flag only new issues that need attention.
```

Verify the saved ID, scope, timezone and next run in the host before
recording them in `Agent-State.md`. Log setup once. Change or stop only
the identified schedule on request and verify the result. No broader scope
or higher frequency without approval.
