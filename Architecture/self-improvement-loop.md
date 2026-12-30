# How a routine improves

The owner can change a routine while doing the job. A weekly check can
suggest one improvement for review. Only the owner can decide to adopt it.

```mermaid
flowchart TD
  Job["Owner corrects a result"] --> Fix["Fix today's draft"]
  Fix --> Lasting{"Use this rule again?"}
  Lasting -- "Just today" --> End["Leave the routine unchanged"]
  Weekly["Approved weekly or manual review"] --> Evidence{"Repeated problem in scope?"}
  Evidence -- "No" --> End
  Evidence -- "Yes" --> Suggest["Show one example before and after"]
  Suggest --> Lasting
  Lasting -- "Yes" --> Kind{"What should change?"}
  Kind -- "General preference" --> Preference["Use the approved profile or a note"]
  Kind -- "Job" --> Match{"Does a saved routine fit?"}
  Match -- "Already works" --> Reuse["Show how to reuse it"]
  Match -- "Needs a fix" --> Edit["Change the failing step"]
  Match -- "Distinct job" --> New["Draft a short routine"]
  Edit --> Test["Replay the correction and try a different example"]
  New --> Test
  Test --> Check["Check a case to skip and explain approval limits"]
  Check --> Save["Save the approved rule or give a reusable note"]
  Save --> Verify["Verify what persisted and how to repeat it"]
  Verify --> Undo["On request, undo only this change"]
```

See [Skill Creator](../Seed/Agent-Instructions/Skills/business-kit-skill-creator/SKILL.md)
for the owner conversation and [Workspace Heartbeat](../Seed/Agent-Instructions/Skills/Workspace-Heartbeat/SKILL.md)
for review scope, scheduling, handoffs and the manual fallback.

## What informed the design

This comparison covers public documentation and source reviewed on
December 29, 2026. It does not measure performance across products.

**Getting started.** [PBC's small business kit](https://github.com/pbc-os/smb-starter-kit)
describes a handoff from a chatbot to a local agent.
[Agentic Business OS](https://github.com/whatifitworks/agentic-business-os)
previews onboarding changes. Here the owner can continue in any chat
with a short, reviewed note. A handoff keeps an open question. A reusable
job omits the earlier answer. Neither needs access to an inbox.

**Learning from results.** [Founder OS](https://github.com/impactbrussels/FounderOS)
records what happened after the work. [ARCAS FounderOS](https://github.com/ARCASSystems/FounderOS)
separates tentative facts from confirmed ones. If a bakery reports a missed
pickup, check which order and confirmation the draft used. A missing
kitchen note calls for fresh input. A false promise despite a missing note
calls for a better rule. One incident cannot set a policy for every order.

**Keeping the library small.** [Agent Skills](https://agentskills.io/skill-creation/best-practices)
favors guidance that changes an agent's decisions.
[Superpowers](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md)
distinguishes reusable methods from one-off solutions.
[Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot)
supports revising an existing skill. The local helper rejects identical
plain instructions under another name. The agent checks meaning, including
which party buys or sells, before suggesting a merge.

**Keeping a way back.** [OpenClaw's workshop](https://github.com/openclaw/openclaw/blob/main/docs/tools/skill-workshop.md)
supports proposed edits and undo. [Hermes](https://hermesagent.com/docs/user-guide/features/curator)
uses recoverable archives and checks schedule dependencies. In this kit
the owner reviews changes in chat. A quiet seasonal job stays available.
No usage tracking, automatic pruning or extra background run is needed.

**Checking behavior.** [AIS-OS](https://github.com/nateherkai/AIS-OS) checks
whether a saved route actually works. [Anthropic](https://claude.com/resources/articles/improving-skill-creator-test-measure-and-refine-agent-skills)
tests whether edits improve outcomes. [n8n](https://docs.n8n.io/build/work-with-data/pin-and-mock-data)
separates sample inputs from live execution. Keep the original example
for comparison during review, change one fact, then test a nearby job
that should be skipped. Use fresh facts on a real run.

## Owner checks

Use the [bakery example](../Seed/Agent-Instructions/Skills/business-kit-skill-creator/references/pickup-replies.md)
and [local host checks](model-and-skill-review.md) to review future edits.

- "Just today" changes the draft. "Keep my replies short" changes one
  preference. Neither creates a job.
- "Always include the quantity" changes one pickup routine. Repeating
  the request leaves the same routine and the same rule.
- "Which quotes need a reply?" excludes customers who asked to wait.
  "Which quote is cheaper delivered?" uses supplier costs instead.
- "Simplify my routines" shows a proposal. Keep a paused schedule intact.
  Test both previous requests before retiring anything. Undo must preserve
  unrelated later edits.
