# First visit or return

The owner can get a draft while setup is unfinished. The public installer
checks for an existing workspace before considering a copy.

```mermaid
sequenceDiagram
  participant Owner
  participant Agent
  participant Workspace
  Owner->>Agent: Open a folder and ask for help
  Agent->>Workspace: Inspect folder, hidden entries and sync risk
  alt Existing kit
    Agent->>Workspace: Read installed rules and relevant handoff
    Agent->>Owner: Continue current job or review a requested update
  else Unrelated files or unclear destination
    Agent->>Owner: Offer a separate empty folder and wait for approval
  else Confirmed empty folder
    Agent->>Workspace: Copy tracked Seed files from reviewed source
    Agent->>Workspace: Read installed instructions
    Agent->>Owner: Deliver first result or ask for the crucial missing input
  end
  opt New or unfinished setup in a verified workspace
    Agent->>Workspace: Check local tools, history, hook, skills and ignored cache
    Agent->>Owner: Confirm short profile from the job
    Agent->>Owner: Explain weekly check and ask before scheduling
    Agent->>Workspace: Verify local schedule or record manual fallback
    Agent->>Workspace: Close completed setup or keep unfinished steps
  end
```

See [Install](../Install.md) for the external handoff and
[Setup Plan](../Seed/Agent-Instructions/Setup-Plan.md) for the private checklist.
