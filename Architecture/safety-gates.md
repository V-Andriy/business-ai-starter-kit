# Safety Gates

This diagram shows when to ask and how to handle access without collecting
passwords or keys.

```mermaid
flowchart TD
  Action["Proposed agent action"] --> Risk{"Any safety trigger?"}
  Risk -- "No" --> SafeDefault["Proceed with sensible default"]
  SafeDefault --> LowRiskLog{"Meaningful workspace change?"}
  LowRiskLog -- "Yes" --> LogSafe["Update state files or log briefly"]
  LowRiskLog -- "No" --> Done["Done"]

  Risk -- "Yes" --> TriggerType{"Trigger type"}
  TriggerType -- "Secret or credential" --> SecretsSkill["Check existing approved connection"]
  TriggerType -- "Private or sensitive context leaving workspace" --> Explain["Explain practical consequence"]
  TriggerType -- "Publishing, deploy, email, post, share" --> Explain
  TriggerType -- "Paid service or signup" --> Explain
  TriggerType -- "Delete, overwrite, or destructive edit" --> Explain
  TriggerType -- "External account or broad permission" --> Explain
  TriggerType -- "User-level skill install or context leaving workspace" --> PortablePreview["Show exact Portable-Context snapshot and targets"]
  TriggerType -- "Project-specific autonomous execution" --> Explain
  TriggerType -- "Change AGENTS, privacy, secret behavior, or communication preference" --> Explain

  SecretsSkill --> Access["Ask before a new sign-in or work from a redacted excerpt"]
  Access --> Explain
  Scanner["Review actual payload and apply relevant local checks"] --> Explain
  PortablePreview --> Scanner

  Explain --> Approval["Ask for explicit user approval"]
  Approval --> Approved{"Approved?"}
  Approved -- "Yes" --> Proceed["Proceed within approved scope"]
  Approved -- "No" --> Safer["Stop or propose safer alternative"]
  Proceed --> Audit["Record decision, update state, or log action"]
  Safer --> Audit
  LogSafe --> Done
  Audit --> Done
```

Must ask first:

- publishing, deploying, emailing, posting, sharing, or making work public
- spending money or signing up for paid services
- deleting or overwriting user work
- moving private notes into public or client-facing outputs
- changing `AGENTS.md`, privacy rules, secret behavior, or communication preferences
- connecting external accounts or granting broad permissions
- installing user-level skills or copying an approved context snapshot outside the workspace
- storing, exposing, rotating, or migrating raw credentials
- autonomous project-specific work beyond explicit authorization
