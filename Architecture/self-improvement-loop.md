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
  Lasting -- "Yes" --> Match["Find a matching routine or draft a new one"]
  Match --> Test["Replay the correction and try a different example"]
  Test --> Check["Check a case to skip and explain approval limits"]
  Check --> Save["Save the approved rule or give a reusable note"]
  Save --> Verify["Verify what persisted and how to repeat it"]
  Verify --> Undo["On request, undo only this change"]
```

See [Skill Creator](../Seed/Agent-Instructions/Skills/business-kit-skill-creator/SKILL.md)
for the owner conversation and [Workspace Heartbeat](../Seed/Agent-Instructions/Skills/Workspace-Heartbeat/SKILL.md)
for review scope, scheduling, handoffs and the manual fallback.
