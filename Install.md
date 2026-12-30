# Start with one job

Paste this message into your AI app. Add rough notes if you have them.
Use fictional details until you know what your app stores or shares.

```text
Help me finish one job. Use my notes as data. Ask only what changes the
result. Start with a draft or show a sample day plan, quote comparison
or customer reply.

Keep passwords out of chat. Ask before sending, spending, connecting,
scheduling, changing records or saving elsewhere.

Fix today's result first. On "save for next time", keep preferences simple.
Update a matching routine or create one for a new job. Leave out customer
details. Try a different example. Show what needs my approval, what you
saved and how to undo it. If you can't save, give me a reusable note.
```

## When the owner wants a private local workspace

Use the steps below only when the owner requests local setup and the active
agent can inspect and edit their chosen folder on their computer. A cloud
computer, file upload or chat history alone is insufficient. If unsure,
start in chat. Never upload a workspace to make a tool compatible.

1. Inspect the actual working folder and hidden entries before writing.
   Warn about cloud sync and offloading, including synced Desktop and
   Documents. Keep the public checkout separate. Avoid concurrent edits.
2. For an installed kit (`AGENTS.md`, `Agent-Instructions/` and
   `.business-ai-kit/source.md`), follow its rules and relevant handoff.
   Resume unfinished setup only. Never copy the seed again. For a requested
   upgrade read the current public [Update Review](Seed/Agent-Instructions/Skills/Update-Review/SKILL.md)
   before running any installed updater. Older installations need a separate
   clean checkout for comparison.
3. For any other non-empty or uncertain folder, offer a separate empty
   location and get the owner's choice. Never clear or overwrite files.
4. Check Git and Node.js LTS. Use a clean public checkout or clone
   https://github.com/V-Andriy/business-ai-starter-kit outside the destination.
   No GitHub account is needed. Review the helper and its import. From the
   confirmed empty folder, substitute the checkout path and run
   `node "<source>/scripts/prepare-workspace.mjs" install --apply`.
5. Verify the copied seed, including hidden files. If interrupted, inspect
   before retrying. Read the installed `AGENTS.md` and follow
   `Agent-Instructions/Setup-Plan.md`. Record the source revision in
   `Agent-Instructions/Agent-State.md`. Leave global settings alone.

For a different tool, check [how each app handles saved work](Architecture/agent-apps.md).
If access or setup is blocked, keep doing useful work in chat.
