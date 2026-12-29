# Save a workflow in this workspace

Use the [Skill Creator](../SKILL.md) for the conversation and test. The
owner does not need to see technical names or commands.

Check the canonical `Agent-Instructions/Skills/` folder and visible host
catalog before creating anything. Read the closest match. Keep a general
skill useful for other jobs. Never edit personal, bundled system, plugin or
other projects' skills, or follow a link outside the workspace to edit one.

## New workflow

A clear request to save the tested method authorizes a new local skill.
Keep proposals in chat until ready. Use the [pickup example](pickup-replies.md)
for the exact format. The folder and name must match. Use 1-64 lowercase
letters, digits and single internal hyphens. Prefer a specific action such
as `draft-bakery-pickup-replies`. Check both folder and declared names.
Avoid reserved names and qualify a collision by task. Never use `skill-creator`.

Use just `name` then `description` in the header. Start the description with
a word and keep it to a plain line without colons. Use Markdown instructions
without shell substitutions, tool grants or private dependencies.

From the workspace root run the following with the chosen name. Supply the
reviewed Markdown as literal standard input, without shell interpolation.

```text
node Agent-Instructions/Skills/business-kit-skill-creator/scripts/workflow.mjs create <name>
```

The helper checks this format, workspace names and both links before
creating a folder. It never overwrites a skill. A saved job needs no script.
Use `check` instead of `create` to verify a saved skill in this format.

## Change or undo

Inspect local edits. Preserve the old version in local history or a private
copy outside discovery. Edit only the agreed step in the canonical file.
Keep support files and richer metadata intact. Check the file through both
host paths. A file check alone cannot prove a host loaded the skill.

For undo, compare later edits first. Reverse only the requested change.
If the lines overlap, reconcile them outside discovery. Check that later
rules still work before replacing the current version. Ask only if the
owner needs to decide which rule wins. On failure, keep the last working
version active and the proposal outside discovery.

To retire a new job, move its folder outside skill roots and give its
instructions an inert filename. Verify the result and follow workspace
rules for local history.
