---
name: saas-kit-setup
description: Use when starting a new SaaS or product project that should run on the SaaS dev kit, or when the user asks to set up the kit, initialize project memory (PROGRESS.md, TODO.md, the session-start hook), add the working rules (task-size lanes) to a project's CLAUDE.md, or upgrade an outdated saas-kit block. First step of the kit, before saas-prd. Creates the always-on rules, the memory files and the startup hook, and turns superpowers off for that project. Use it even if the user just says "new SaaS project" or "set this repo up the way we work".
---

# SaaS Kit Setup

## Overview

The SaaS dev kit has two layers:

- **Always-on rules** in the project's `CLAUDE.md`: task-size lanes, how memory
  is kept, which documents exist. They live there and not in a skill because
  skills only load when a request matches them, and these rules have to apply to
  every task, including a one-line fix.
- **Phase skills** called by name: `saas-prd` → `saas-brand` → `saas-validate`,
  then (after "go") the full PRD and the architecture and build skills.

This skill installs the first layer in a project, once, and upgrades it later.
It holds no project facts; everything it writes comes from the user's answers.

## What it creates

| Path in the project | From | Purpose |
|---|---|---|
| `CLAUDE.md` (kit block) | `templates/CLAUDE-block.md` | Lanes, memory rules, documents, tools |
| `docs/PROGRESS.md` | `templates/PROGRESS.md` | Current state + session log |
| `docs/TODO.md` | `templates/TODO.md` | Backlog with IDs |
| `docs/features/` | — (empty, with `.gitkeep`) | One file per feature, later |
| `.claude/hooks/session-start.sh` | `templates/session-start.sh` | Prints memory at session start |
| `.claude/settings.json` | `templates/settings.json` (merged) | Registers the hook; superpowers off |
| `.gitignore` (lines added) | list below | Keeps env and secret files out of git |

The block also names `marketing/social/` as the brand kit's location: that's the
kit's default, used by the social and brand skills. Nothing is created there now;
`saas-brand` creates the kit later.

Nothing else. If you're tempted to add a file, it needs a reader in a future
session; otherwise it goes in chat or the log.

## Workflow

1. **Look first.**
   - Is this a git repo? If not, offer `git init`.
   - Does `CLAUDE.md` already contain `<!-- saas-kit:start`? Then go to
     **Upgrade** below instead.
   - v1 assumes a new project. A README, license or `.gitignore` alone still
     counts as new. If the repo already has application code, project docs or
     its own `.claude/settings.json` hooks, say that adopting an existing project
     isn't supported yet, and ask whether to continue carefully (merge, never
     overwrite) or stop.

2. **Ask three things**, one message:
   - Project name (a working name is fine; `saas-brand` may change it later).
   - Language for the project's docs (e.g. English, Mexican Spanish). The kit's
     skills are in English; the project's documents follow the user. One
     exception: keep the section headings of PROGRESS.md and TODO.md in English
     (`## Current state`, `## Log`, `## Now`, `## Next`, …), because the startup
     hook finds sections by those exact headings. Everything under them is
     written in the docs language.
   - Stack, only if already decided. Default: `not chosen (decided after
     validation)`. Don't push for one: the kit decides the stack after demand is
     proven.

3. **Say what will happen, then do it after one yes.** List the files above, and
   say plainly that `.claude/settings.json` will turn the superpowers plugin off
   for this project (the kit's skills replace its interview and planning, and
   superpowers would otherwise take over small tasks). That setting changes the
   user's tools in this project, so it needs their yes. If they say no to that
   part only, set everything else up, leave `enabledPlugins` out of the
   settings, and change the two places that mention it (the block's
   "Superpowers is turned off here" line becomes "Superpowers stays on; the
   lanes in this block still decide how much process a task gets", and the
   first log entry drops "superpowers turned off").

4. **Create the files.** Copy each template and fill the placeholders:
   `{{PROJECT_NAME}}`, `{{DOCS_LANGUAGE}}`, `{{STACK}}`, `{{DATE}}` (today,
   YYYY-MM-DD).
   - `CLAUDE.md`: if it exists, append the block at the end; otherwise create the
     file with a `# <project name>` title and the block.
   - Copy the hook to `.claude/hooks/session-start.sh` and `chmod +x` it.
   - `.claude/settings.json`: if it doesn't exist, create it from the template.
     If it does, merge, never replace: add the SessionStart entry if
     no entry already runs `session-start.sh`; set
     `enabledPlugins["superpowers@claude-plugins-official"] = false`. Keep every
     other key as it was. Validate the result parses as JSON.
   - `.gitignore`: add whichever of these are missing:
     `.env`, `.env.*`, `!.env.example`, `*.pem`, `*.key`,
     `.claude/settings.local.json`, `.DS_Store`.

5. **Check the tools the kit relies on**, and report; don't fail.
   - **Cloudflare MCP** (domain checks in `saas-brand`): look first for tools
     named `*cloudflare*` in this session; if there are none, `claude mcp list`
     (it health-checks every server, so it can take 30s or more, and skips some
     in an untrusted folder). If no `cloudflare` server, give the command for the
     user to run:
     `claude mcp add --transport http --scope user cloudflare https://mcp.cloudflare.com/mcp`
     (or `--scope project` to keep it to this repo). The first use asks them to
     sign in to Cloudflare.
   - **impeccable plugin** (design in `saas-brand` and `saas-validate`): enabled
     in `~/.claude/settings.json` `enabledPlugins` (`impeccable@impeccable`)?
     If not, tell the user to install it with `/plugin` (marketplace
     `impeccable`, plugin `impeccable@impeccable`).
   - **The kit's own skills and the ones it hands work to**: `saas-prd`,
     `saas-brand`, `saas-validate`, `handoff`, `meta-campaigns`,
     `social-visuals`, `social-brand-kit`. Check the session's available skills
     list (most reliable), else `~/.claude/skills/` and the installed plugins.
     For any that's missing, say so and how to add it: install the
     `claude-skills` plugin, or symlink each skill folder from the user's
     claude-skills repo into `~/.claude/skills/`. A missing `saas-prd` matters
     most, since it's the next step.

6. **Prove the hook works.** Run
   `CLAUDE_PROJECT_DIR="$PWD" bash .claude/hooks/session-start.sh` and show the
   output. Hooks and plugin settings only take effect in a new session, so tell
   the user to start one to see it run automatically.

7. **Offer to commit** (`chore: set up saas-kit v1`). Commit only on yes.

8. **Report** in a few lines: what was created, what's missing from step 5, and
   the next step: `saas-prd` in one-page mode.

## Upgrade

When the kit block exists with an older version marker (e.g. `v1` → `v2`):

1. Read the current block's `Project / Docs language / Stack` line and its
   `Social brand kit:` line, and keep those values.
2. Replace everything between `<!-- saas-kit:start …-->` and
   `<!-- saas-kit:end -->` with the new template, values filled back in. Show
   the user a short diff of the rules that changed. If they edited the block by
   hand, point out which of their edits the upgrade would drop and ask.
3. Never rewrite `docs/PROGRESS.md` or `docs/TODO.md` content. Only add files
   that are missing, and refresh the hook script.
4. Add a log entry: `Kit upgraded to vN (what changed)`.

Same version → nothing to do; say so.

## Rules

- Never overwrite user content: merge settings, append to CLAUDE.md, add to
  `.gitignore`.
- Don't write project facts you weren't told. An unknown stack is written as
  `not chosen (decided after validation)`, never a guess.
- The hook must stay read-only and fast: it prints, it never edits or calls the
  network.
