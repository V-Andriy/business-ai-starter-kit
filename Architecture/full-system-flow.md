# Full System Flow

The public source and private workspace remain separate. Each task loads only the context it needs.

```mermaid
flowchart TD
  Public["Public source repo"] --> Install["Install.md folder checks"]
  Install -- "Confirmed empty folder" --> Seed["Copy tracked Seed files"]
  Install -- "Existing kit" --> Request
  Seed --> Safety["Local tools, Git, scanner, skills links"]
  Seed --> Work["Useful first output"]
  Work --> Onboard["Confirm short profile"]
  Safety --> Onboard
  Onboard --> Weekly["One verified weekly schedule or documented manual fallback"]
  Work --> Request{"Current request"}
  Request -- "One-off" --> Draft["Answer or draft"]
  Request -- "Save or refine a job" --> Skill["Find match, try a second case and verify local skill"]
  Request -- "Repeat" --> Rerun["Use saved method with new inputs and current approvals"]
  Rerun --> Draft
  Request -- "Ongoing" --> Brief["Project brief and output"]
  Request -- "Portable context" --> Bridge["Exact preview and approval for snapshot only"]
  Request -- "Credentials" --> Secrets["Native sign-in or redacted input"]
  Request -- "Update" --> Update["Review relevant source changes"]
  Request -- "Maintenance" --> Manual["Scoped manual check"]
  Weekly --> Manual
  Manual --> Stop["Finish scoped review; no-op means no writes"]
  Draft --> External{"External or destructive action?"}
  Brief --> External
  External -- "Yes" --> Approval["Require authorization"]
  External -- "No" --> Local["Validate and save coherent local work"]
```

See [workspace rules](../Seed/AGENTS.md) for canonical behavior and the
[architecture index](README.md) for related flows.
