# Saving a local routine

Use after [Skill Creator](../SKILL.md) identifies a change. A request to
save a tested method authorizes local creation. Resolve conflicts and
confirm any wider scope first. Handle the files for the owner.

## Find the right place

Check the workspace's `Agent-Instructions/Skills/` and the visible app
catalog. Read the closest match. Keep drafts in chat. Preserve personal,
plugin, system and other projects' skills. Never follow links out to edit
them. If a match is disabled, respect that choice.

For a general preference use the relevant dossier. For a new job, follow
the [pickup example](pickup-replies.md). Pick a specific name like
`draft-bakery-pickup-replies` that differs from existing folders, declared
names and commands. Avoid reserved names, including `skill-creator`.

## New job

Match the folder and name with 1-64 lowercase letters, digits and single
internal hyphens. Use just `name` and `description` in that order. Start
the description with a word. Keep it to one plain line without colons.
Use Markdown without scripts, tool grants or private dependencies.

From the workspace root, pass the reviewed Markdown as literal standard
input without shell interpolation.

```text
node Agent-Instructions/Skills/business-kit-skill-creator/scripts/workflow.mjs create <name>
```

The helper checks simple formatting, names, duplicate text and both links.
It never overwrites an existing skill. Use `check` instead of `create` for a
saved skill in this format. Verify app discovery separately where possible.

## Edit, combine or undo

Inspect local edits. Keep the previous version in local history or a private
copy outside discovery. Preserve metadata, supporting files and exceptions.
For overlapping edits, reconcile the lines outside discovery and check later
rules still work. Change only the agreed part in the canonical folder.

Check references, shortcuts and scheduled tasks, including paused ones.
Keep the original in place if a dependency cannot be verified. Never
change a schedule as a side effect of combining jobs.

Move retired folders outside skill roots and rename skill files to inert
names. Record how to restore them in the existing improvement entry. On
restore, recheck for name conflicts. Verify both paths after any change.
If verification fails, keep the last working version active.
