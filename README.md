# Business AI Starter Kit

Bring a customer question, meeting notes or two supplier quotes to the AI
app you already use. Get a result you can check today. If the job comes up
often, show the AI what to change and ask it to save the method.

## Try it in a chat

Copy the [short starter message](Install.md) and add rough notes. You can
start without installing anything. Try fictional examples before sharing
business details. Each service has its own rules for storing conversations.

- [Plan my day](Seed/Agent-Instructions/Skills/plan-my-day/SKILL.md).
  "I have 30 minutes before a call. Which of these tasks should I start?"
- [Compare supplier quotes](Seed/Agent-Instructions/Skills/compare-supplier-quotes/SKILL.md).
  "Which offer costs less once we include delivery and minimum orders?"
- [Follow up on quotes](Seed/Agent-Instructions/Skills/follow-up-on-quotes/SKILL.md).
  "Which customers are due a reply? Draft the first one for me."

See [what your app can save](Architecture/agent-apps.md) for Microsoft
Copilot, Meta Muse, ChatGPT dots, Claude Duet and T3 Code. If the app can't
save a skill, keep the short note it gives you for the next chat.

## One job, then next week's job

Imagine you run a bakery. "Noor asked to pick up a lemon cake at noon on
Friday. The kitchen hasn't confirmed. Draft a reply."

> Hi Noor, thanks for asking about the lemon cake. We'll check whether Friday
> at noon works and get back to you.

Tell it what matters. "Only promise a time the kitchen has confirmed for
that order. Save what we just did so I can run it again next week."

The AI checks for a routine you already have, explains the rule and tries a
second order. You can see what it will draft and what still needs you.
The reusable instructions are called a skill. Saving the method gives no
permission to send a reply or set a timer.

Next week, say "Draft the pickup reply for Eli. Two rye loaves. The kitchen
confirmed his requested time of Saturday at 10."

> Hi Eli, your two rye loaves are confirmed for pickup Saturday at 10.
> See you then!

You can ask "What does this check?", "Always include the quantity when we
know it" or "Undo that change." The order and earlier replies stay intact.

## Keep it simple

Say "Just this order" for an exception. Say "Keep all my replies short"
for a general preference. Neither needs a new routine. When two jobs start
to look alike, ask "What could we combine?" The AI shows what would change
and checks that both requests would still work. You decide what to keep.

## Keep your work in a private folder

For local history and shared skills, open an empty folder in Codex or Claude
Code, directly or through a compatible local T3 Code thread. Give the AI this
one-time message and include today's job.

```text
Set up my private Business AI Starter Kit workspace here.
https://raw.githubusercontent.com/V-Andriy/business-ai-starter-kit/refs/heads/main/Install.md
```

The AI checks the folder before copying anything. If it finds unrelated
files, it offers a separate location. You can still get a draft during setup.

## Coming back

Open the same folder and describe what you need. "Where were we?" picks up
ongoing work. A single draft needs no project folder. You can also compare
supplier offers, pull actions out of a meeting or make a checklist for staff.

Already have the kit? Open your existing workspace and paste this message.

```text
Review the latest kit using a separate copy. Leave my current files alone.
Read this guide before running any updater. Show me how to add Skill Creator
and keep my changes. Ask before applying anything.
https://raw.githubusercontent.com/V-Andriy/business-ai-starter-kit/refs/heads/main/Seed/Agent-Instructions/Skills/Update-Review/SKILL.md
```

## What local setup includes

After the first result, confirm a short summary of your work and preferences.
Leave out anything private. The AI checks whether your app can review open
work in this folder once a week. It explains usage and asks before scheduling.
You can decline or ask for a review when you need one. AI runs use your
plan or credits.

## Tool compatibility

Codex reads `AGENTS.md`. Claude Code imports it from `CLAUDE.md`. Both tools
share one set of skills. Avoid editing the same files simultaneously.
Cowork, cloud sessions and other tools need separate compatibility checks.
See the [host review and acceptance checks](Architecture/model-and-skill-review.md).

## Use your preferences in another project

Ask for a [short profile](Seed/Agent-Instructions/Skills/portable-workspace-context/SKILL.md)
if another project needs your preferences. You review the exact text and
destination before each copy or refresh. Other projects get no live access
to this folder. Disabling the copy cannot erase what an app already received.

## Privacy And Recovery

Keep client files and notes in your private folder. Use the app's sign-in
screen for account access. Keep passwords and verification codes out of chat
and files. Review what you share even after a successful secret scan.

The kit adds no analytics, telemetry, or background reporting. Your chosen AI
tool and any explicitly connected service have their own data handling terms.
The agent asks before external sharing, publishing, account connections,
spending, or destructive actions. Feedback and private GitHub backup are optional.

## Repository Map

- [Install.md](Install.md): external setup instruction.
- [Seed/](Seed/README.md): real starter files copied to a private workspace.
- [INDEX.md](INDEX.md): file and workflow navigation.
- [ARCHITECTURE.md](ARCHITECTURE.md): system model and detailed diagrams.
- [Templates/](Templates/README.md): optional startup hook; project/app templates remain future work.
- [SECURITY.md](SECURITY.md): security reporting and secret handling.
- [CONTRIBUTING.md](CONTRIBUTING.md): contribution and release checks.

Maintainers use `pnpm check` for the file audit, full public-file secret scan
and fixture tests. Run `pnpm test:workspace` for installation, upgrades and
saved jobs alone. Ordinary `pnpm secret:scan` checks changed files. The
commit hook checks staged content once.

## Boundaries And Support

The kit focuses on useful business outputs, local continuity, safety, and
reviewed updates. It does not add a SaaS backend, UI, or unattended project
execution. Project and app templates remain outside the current scope.

For practical feedback or help, contact Andrii on
[LinkedIn](https://www.linkedin.com/in/andrii-veselov/) or
[scalebound.app](https://scalebound.app). Nothing is sent automatically.

Licensed under [Apache License 2.0](LICENSE). Copyright 2026 Andrii Veselov.
