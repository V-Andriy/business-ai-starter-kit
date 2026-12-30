# Installed Workspace Model

Files are available for continuity, not a requirement to read or update all of them at startup.

```mermaid
flowchart TD
  Root["Private workspace"] --> Rules["AGENTS.md canonical; CLAUDE.md import"]
  Root --> Context["Agent-Instructions read on demand"]
  Root --> Scripts["Local scanner, links, update, activity hint"]
  Root --> Cache["Ignored .business-ai-kit/source"]
  Root --> Env["Native sign-in and local safety checks"]
  Context --> Portable["Portable-Context.md optional approved export source"]
  Portable -. "Preview and explicit approval" .-> Snapshot["Detached user-level consumer snapshot"]
  Context --> Skills["Relevant business or maintenance skill"]
  Skills --> Creator["Workspace Skill Creator"]
  Creator --> Saved["One local workflow shared by both tools"]
  Context --> Memory["Dossiers, memory, decisions as needed"]
  Context --> Handoff["Inbox and ongoing-work pointers"]
  Root --> Ongoing["Ongoing project only"]
  Ongoing --> Brief["Project Brief.md"]
  Ongoing --> Output["Actual output"]
  Ongoing -. "Only when warranted" .-> Extra["Sources, trackers, project rules"]
```

See [workspace rules](../Seed/AGENTS.md) for canonical behavior and the
[architecture index](README.md) for related flows.
