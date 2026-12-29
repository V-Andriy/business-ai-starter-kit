# Business AI Starter Kit Architecture

The public repo supplies a chat starter, standalone business skills and a
seed for a private local folder. Only the local setup uses Git and the
ignored source cache. [App compatibility](Architecture/agent-apps.md)
describes what can carry over with the owner's approval.

```mermaid
flowchart TD
  Public["Public source repo"] --> Install["Install.md safety checks"]
  Public --> Chat["Plain chat starter and reusable note"]
  Public --> Personal["Selected public instructions for supported personal skills"]
  Public --> Seed["Seed starter files"]
  Install --> Private["Private local workspace"]
  Seed --> Private
  Private --> Rules["AGENTS.md and Claude Code import"]
  Private --> Context["Context and skills loaded on demand"]
  Private --> History["Local Git and secret scanner"]
  Private --> Output["Useful first output"]
  Output --> Save["On request, test and save the job as a reusable skill"]
  Output --> Ongoing["Brief only for ongoing work"]
  Private --> Cache["Ignored source cache for reviewed updates"]
  Private --> Weekly["One small weekly check; verified schedule or manual fallback"]
  Private -. "Explicit opt-in" .-> Optional["Hook, backup, delegation"]
```

## Operating Defaults

One agent uses the current model and relevant sources. Deliver a useful
result before completing the short profile and weekly review setup. One-off
work needs no project folder. Ongoing work starts with a brief and output.
The [Skill Creator](Seed/Agent-Instructions/Skills/business-kit-skill-creator/SKILL.md)
turns a job the owner wants to repeat into a shared local workflow.

Setup includes one small weekly maintenance check with confirmed timing and
host consent, or a documented blocker and manual weekly fallback. Reviews
inspect a narrow scope. No meaningful change means no status edits,
log, commit, or scheduled notification. An activity hint is not a complete
change record and does not prevent the cost of starting an AI run.

Codex and Claude Code share instruction and skill files. Cowork and other
harnesses need a separate check of current documentation. Avoid simultaneous
edits to shared files.

## Detailed Flows

- [Full system](Architecture/full-system-flow.md)
- [Repository responsibilities](Architecture/repository-responsibilities.md)
- [Installed workspace](Architecture/installed-workspace-model.md)
- [First setup](Architecture/first-setup-flow.md)
- [Owner corrections and weekly suggestions](Architecture/self-improvement-loop.md)
- [Templates](Architecture/templates-flow.md)
- [Updates](Architecture/update-and-migration-flow.md)
- [Safety](Architecture/safety-gates.md)
- [Mind map](Architecture/architecture-mindmap.md)
- [Model and skill review](Architecture/model-and-skill-review.md)

Keep diagrams aligned with [Seed/AGENTS.md](Seed/AGENTS.md). Use one logical
Mermaid diagram per file and link new documents from the architecture index.

## Validation And Boundaries

`pnpm check` audits files and scans for secrets. `pnpm check:context` tests
bounded hook output, read-only behavior, and workspace activity hints in an
isolated fixture. `pnpm test:workspace` checks setup, selective upgrades,
skill creation and recovery. See the host review for the manual scenarios.

The optional startup hook emits metadata and navigation pointers, not file
contents. The gate inspects workspace evidence, not home session histories.
Neither helper installs a schedule or authorizes external actions.

There is no UI, SaaS backend, or automatic project execution. Project and app
templates remain deferred; the optional startup hook is the current exception.
Private data never belongs in this public repo.

## Optional Cross-Project Work

- [Portable context bridge](Architecture/portable-context-bridge.md): exact-preview approval, detached snapshots, explicit consumer invocation, and revocation limits.
- [Orchestrated work](Architecture/orchestrated-work-flow.md): one-agent default with approved bounded workers, exclusive ownership, evidence, and integration.
