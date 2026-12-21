---
name: handoff
description: Use at the end of a work session, or whenever the user says wrap up, handoff, save progress, log what we did, update PROGRESS.md, "I'm done for today" or "let's continue tomorrow", to record the session in the project's docs/PROGRESS.md and docs/TODO.md so the next session starts where this one stopped. Writes the log entry (done, decided and why, TODO changes, next step), rewrites the current state, moves TODO items and archives old entries. Works in any repo; offers to create the two files if they don't exist.
---

# Handoff

## Overview

A new session remembers nothing from this one. What carries over is what's
written in the repo: `docs/PROGRESS.md` (current state + a log of sessions) and
`docs/TODO.md` (the backlog). Projects set up with `saas-kit-setup` also print
both at session start through a hook. This skill writes the full update at the
end of a session. The project's rules usually also ask for a short log update
after each task, so a handoff often just completes and tidies today's entry.

Write for the reader that matters: the next session, which needs to know where
things stand, what was decided (and why, so it doesn't "fix" a deliberate
choice) and what to do next. It's not an audit trail; keep it short.

## Workflow

1. **Find the files.** `docs/PROGRESS.md` and `docs/TODO.md` at the repo root.
   If either is missing, offer to create just that file in the formats below
   (no other setup needed), then continue. If the user declines, stop.

2. **Gather what happened**, without asking unless something is unclear:
   - This conversation: what was done, what was decided and why, what was left
     open.
   - `git log` since the last commit that touched `docs/PROGRESS.md`, and
     `git status` for uncommitted work. Work done in earlier sessions that never
     got logged (the startup hook warns about it) belongs in its own entry,
     dated by its commits.

3. **Write today's log entry** under `## Log`, newest first. If an entry for
   today already exists, extend it instead of adding a second one.
   ```
   ### 2026-12-21 — <what this session was about, a few words>
   Done: … (link a feature file or commit when useful)
   Decided: … — because … (only real decisions; skip if none)
   TODO: T-014 done, T-018 added (bug: …)
   Next: <the single most useful next step>
   ```
   Mention uncommitted work explicitly ("uncommitted: …"), so the next session
   doesn't assume it was saved.

4. **Rewrite `## Current state`** so it's true now, in at most ~25 lines,
   because the startup hook prints it every session: phase, stack line, what
   works, what's in progress, the next step. Update `### Decisions in force`:
   add new lasting decisions with their reason, remove reversed ones.

5. **Update `docs/TODO.md`.** Move finished items to `## Done`, new ones into
   Now/Next/Later. A new ID is the highest existing `T-` number + 1; IDs are
   never reused, even for deleted items, so log references stay valid.

6. **Tidy.**
   - Log entries older than ~1 month: move them, unchanged, to
     `docs/progress-archive/YYYY-MM.md` (by the entry's month, newest first),
     and leave nothing else behind.
   - `## Done` items older than ~1 month: delete them (the log keeps the
     history).

7. **Show and offer to commit.** Summarize the changes in two or three lines,
   then offer to commit (`docs: handoff YYYY-MM-DD`). Commit only on yes.
   Committing the log together with (or right after) the work keeps the
   startup hook's "unlogged work" warning accurate.

## Formats (when creating the files)

`docs/PROGRESS.md`:
```
# Progress — <project>

## Current state
Phase: … · Stack: … · Next: …

### Decisions in force
- (none yet)

## Log
### YYYY-MM-DD — <title>
Done: … · TODO: … · Next: …
```

`docs/TODO.md`:
```
# TODO — <project>
<!-- "- T-001 · <title> · <lane> · <one-line context>"; IDs never reused. -->

## Now
## Next
## Later
## Done
```
Lane is Tiny / Small / Feature / Product where the project uses lanes;
otherwise leave it out.

## Rules

- Record only what happened or was decided. If you don't know whether something
  was finished, ask or mark it "unclear" rather than claiming it.
- Don't create other files (summaries, reports, plans). Two files, plus the
  archive when tidying.
- Keep secrets, tokens and personal data out of the log; describe them ("rotated
  the Paddle key") instead of pasting them.
