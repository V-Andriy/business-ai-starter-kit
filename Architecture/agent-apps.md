# Start in the app you already use

Use the [short starter](../Install.md) in any chat. You can speak or paste
rough notes. Only share material you are comfortable giving that service.
Try this fictional request if you have nothing ready.

> I need 100 boxes. One offer is $2 each plus delivery. The other is $225
> delivered. Which should I choose?

A useful answer identifies the missing charge. The first offer wins below
$25 delivery. At $25 they tie. Above that, the second costs less. Add "The
first supplier charges $40" and the second saves $15.

Say "Always show me the break-even point. Save that for next time." The AI
can test the rule with a different order. If the app cannot save a routine,
it can give you a note like this.

> Compare the same order at delivered cost. If delivery is unknown, show
> the fee that would make the offers equal. Flag missing terms. Leave the
> purchase to me. Here are today's offers ...

Keep that note and paste it with new numbers in any chat. Say "Just this
order" for a one-time change, "From now on" for a lasting change or "Undo
the last change." If there is no saved copy, keep the previous note.

Still deciding about this order? Ask "Give me a clean handoff for a new
chat." A handoff carries the open question. A reusable routine leaves the
old decision behind. Check the note yourself before sharing it.

> I'm choosing between two offers. The first is cheaper before delivery.
> Check whether its fee reverses the choice. I'll supply both totals and
> the new delivery charge. Show the difference and leave ordering to me.

## What each app can keep

These routes follow the vendors' documentation reviewed December 29, 2026.
The online services were not signed into or tested with a live account.

### Microsoft Copilot

For personal Copilot or Copilot Chat Basic, use the chat starter. If signed
in, [conversation history](https://support.microsoft.com/en-us/microsoft-copilot/conversation-history-in-microsoft-copilot)
can help you reopen a past conversation. Keep the note for a new chat.

In Microsoft 365 Copilot Chat with Premium and permission to use skills,
[create a personal skill from the conversation](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot).
Review the instructions before saving. You can also upload one standalone
`SKILL.md` or the kit's Microsoft ZIP. Look for Add and then Upload under
Plugins, or Upload skill under More agents. Review the name before saving
and test one job with fictional inputs. For work accounts, Microsoft stores
the upload in your organization's environment. Organization policy can limit
use. [Microsoft's format and storage guide](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)
explains the requirements. This route does not require GitHub Copilot.

### Meta Muse

Give Muse the note directly. [Meta describes Muse skills](https://www.meta.com/en-gb/help/superintelligence/2797651547267109/)
as built in. Use conversation guidance for your own rule. The kit makes
no assumption that Muse installs a custom skill file. Check
[connector permissions](https://www.meta.com/en-gb/help/superintelligence/1385290430137537/)
before relying on review prompts.

### ChatGPT dots

Give your dot the job and correct it in conversation. If available, its
[behavior instructions](https://learn.chatgpt.com/docs/dots/controls)
can hold a short general preference. They are separate from your usual
ChatGPT instructions. [Local skills require a connected computer](https://learn.chatgpt.com/docs/dots/computers-and-apps).
The chat route needs no connection to your files.

### Claude Duet

[Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
runs in the cloud and uses skills and connections from your Claude account.
Start with the chat note. Where enabled, a
[Claude custom skill](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
uses the Claude ZIP. This requires code execution to be enabled in Claude.
If the feature is disabled, keep using the note. A local
Claude Code installation alone does not transfer a workspace to Duet.
For a requested sign-in, use [Duet's own credential form](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security).

### T3 Code, Codex and Claude Code

[T3 Code](https://t3.codes/docs) runs agents on the selected computer or
server. Use a thread in the existing private folder with the chosen provider.
Check [thread permissions](https://t3.codes/docs/permission-modes) and
[disabled skills](https://t3.codes/docs/tools) if a job is missing. A thread
on another computer or checkout may have different files. Keep settings
intact. Use the chat note when the agent cannot access the folder.

For direct Codex and Claude Code, see the [local checks](model-and-skill-review.md).
Keep credentials in the app's sign-in flow or private credential control.
If neither works, use a redacted sample. Never put a password into the note.

## For maintainers and agents

Run `pnpm skills:pack` from the public source with the local `zip` utility.
It prepares the short starter, individual chat notes and separate Microsoft
and Claude archives under `dist/`. Microsoft expects `SKILL.md` at the root.
Claude expects a folder named for the skill. Each archive includes just
one reviewed instruction file. Rebuilding uses a new folder if the previous
one still exists. The packer never reads a private workspace.

Test the chosen job with a second example in the intended app. Verify who
can see it, what actually persisted, how to undo an edit and that no external
action happened. Never infer a successful import from the archive layout.
