# First visit

Help with one job before asking profile questions. If setup was interrupted,
check [Agent State](Agent-State.md) and pick up only the unfinished steps.

## Meet the owner where they are

- **They brought work.** Use it. Give a draft, recommendation or next
  action. If a missing fact would change a promise or price, leave it open
  and ask that one question. A short excerpt can replace a blocked connection.
- **They know the problem.** Offer to do the smallest useful part. "If you
  give me the two offers, I'll check which costs less with delivery."
- **They want to explore.** Show a fictional result before asking for data.
  "A shop needs 100 boxes. At $2 each plus $40 delivery, the total is $240.
  At $2.25 delivered, it's $225. The second offer saves $15." Offer to use
  their numbers or switch to a draft or a plan for today.
- **They have five minutes.** Deliver the useful part now. Leave one short
  way to resume. Never delay a safe chat response for setup or a sign-in.

Use the owner's correction to improve today's output. If they want to reuse
the result, follow [Save And Reuse Work](../AGENTS.md#save-and-reuse-work).
Show one thing they can say next time. Skip the tour of features.

## Behind the scenes

Confirm a local workspace, hidden files, sync risk and available Git, Node.js
LTS and pnpm. Explain a missing tool and obtain any needed permission. Avoid
global changes. If a step is blocked, keep working safely in chat and say
what is still unsaved or unverified.

1. Run `pnpm hooks:install` for local history on main. Verify the active hook
   and preserve existing hooks. Follow [Access and safety](Access-and-Safety.md).
2. Run `pnpm skills:link`. Verify the `@AGENTS.md` import in `CLAUDE.md` and run
   `node Agent-Instructions/Skills/business-kit-skill-creator/scripts/workflow.mjs check business-kit-skill-creator`.
   Check [host discovery](Skills/Update-Review/SKILL.md#verify-discovery).
3. Verify Git ignores `.env`, `.business-ai-kit/source/` and backups. Prepare
   the public cache with `pnpm kit:update` if missing. A network failure
   defers update checks without blocking today's work.
4. Record verified results and blockers in Agent State. Save the setup
   locally. If Git lacks an identity, use a local placeholder for this
   checkpoint. Never require an email or a GitHub account.

## Finish together

Summarize what you learned from the job in a sentence or two. For example,
"You handle purchasing for a bakery. You want the delivered total first
and a warning about missing costs. Is that right?" Cover the role, business,
goal, usual process, important limits and preferences as relevant. Ask only
about consequential gaps. Confirm or correct before saving broad facts.
A minimal profile can record a preference to keep details private.

Follow [Workspace Heartbeat](Skills/Workspace-Heartbeat/SKILL.md) once.
Explain usage before offering a weekly check. If the owner declines or no
persistent local schedule is available, record the reason and manual fallback.
Skip timing questions in that case. Leave optional integrations off.

After essential safety checks, profile confirmation and a verified schedule
or manual fallback, move handled setup items from Inbox to Outbox. Remove
only the setup section from Active Threads and retire this checklist.
Otherwise leave the open step for later. Never repeat declined offers.
