# Account access and local safety checks

Work from the material the owner already supplied. If more access is needed,
say which service, why and the smallest permission that will do. A short
redacted excerpt is often enough.

## Sign in safely

- Prefer an approved existing connection. For a new connection, ask first
  and let the owner use the service's sign-in page, system password manager
  or a verified private credential control in the active app.
- Never ask for passwords, keys or verification codes in chat. Never copy
  them into notes, skills, commands, logs or replies. If the app has no
  suitable control, let the owner finish sign-in directly or work without
  access. Do not invent a vault or request a wider permission.
- Existing storage belongs to the owner. Do not read values to verify access,
  move secrets, change providers or delete old records during setup or updates.
  Verify only the approved capability. Signing in does not authorize sending.
- If a value is exposed, identify the location and type without repeating it.
  Stop the affected handoff. Recommend revocation or rotation with the
  provider, get approval for cleanup and check the corrected material again.

## Local checkpoints

Routine reads, startup and ordinary tool calls need no scan.

- The pre-commit hook scans staged content once. If unavailable, run
  `pnpm secret:scan:staged` before committing. Never duplicate a successful
  check of the same staged snapshot.
- Check likely secret-bearing imports or edits before they enter history or
  leave the workspace. Use `pnpm secret:scan -- path/to/file` for specific
  material. Before sharing, pushing or publishing, review the actual payload
  for private data and scan relevant unverified changes. A clean result
  cannot authorize sharing or identify all client information.
- Keep `.env` ignored and `.env.example` limited to fake placeholders.
  `pnpm secret:scan` checks changed files. Use `pnpm secret:scan:all` only
  for an explicit audit of tracked and non-ignored files.
- If a check fails, keep the material out of history or the handoff until
  corrected and rechecked. Never erase owner work or rewrite history to pass.
