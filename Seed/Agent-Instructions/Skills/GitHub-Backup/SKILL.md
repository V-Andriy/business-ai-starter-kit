---
name: github-backup
description: Set up or change a requested private GitHub backup. Skip local saves and ordinary maintenance.
---

# Private GitHub backup

Local history is the default. Offer no setup reminders unless requested.
A cloud copy sends the workspace and its history to the approved account.

## Before connecting

Confirm the owner wants a private backup, where it will go and who can see
it. Inspect local status, history and existing destinations. Preserve other
work and remotes. Never make a private workspace public.

Use approved access if available. If needed, check the current
[GitHub CLI guidance](https://cli.github.com/manual/gh_auth_login).
Ask before installing tools or signing in. Use a verified secure credential
store. Stop if the tool would save credentials in plain text.

## Before uploading

1. Review the actual outgoing files and history for sensitive material.
   Follow [Access and safety](../../Access-and-Safety.md). Keep private
   exports, credentials and caches out. Stop on any unresolved finding.
2. Confirm the account and repository name before creation or changing a
   destination. Verify the remote is private and matches the agreed target.
3. Get approval for the first push. Later transfers need authorization for
   that scope. A weekly check never implies permission.
4. Verify the expected revision reached the private destination. Record its
   credential-free address and verified status once in `Agent-State.md`.
   If blocked, report what remains local and what, if anything, was sent.
