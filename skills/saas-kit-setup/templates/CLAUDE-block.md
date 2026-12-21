<!-- saas-kit:start v1 -->
## How we work here (saas-kit v1)

Project: {{PROJECT_NAME}} · Docs language: {{DOCS_LANGUAGE}} · Stack: {{STACK}}
Social brand kit: marketing/social/

This block is managed by the `saas-kit-setup` skill. The Project / Docs
language / Stack line is the project's to edit (upgrades keep it); for the rules
below, change the skill and re-run setup, or know an upgrade replaces them.

### Memory
- At session start a hook prints where we left off (docs/PROGRESS.md current
  state and recent log, plus Now/Next from docs/TODO.md). Take it as the starting
  point. If it warns about unlogged commits, write the missing log entry from
  those commits before new work, so the history has no gaps.
- After finishing any task, update the log in PROGRESS.md (today's entry: Done ·
  Decided + why · TODO changes · Next) and move the TODO items. Short is fine: the
  reader is a future session that needs the state, not an audit trail.
- When the user signals the end of a session ("that's it for today", "wrap up",
  "log what we did"), run the `handoff` skill for the full update.
- Never put secrets, tokens or personal data in PROGRESS or TODO: the hook
  prints them into every session. Describe them instead ("rotated the Paddle
  key").
- Bugs and to-dos live only in docs/TODO.md (IDs T-001…, never reused). When the
  user pastes a bug report, add it there.
- A decision that should outlast the session goes under "Decisions in force" in
  PROGRESS.md with its reason. A rule about how to work goes in this file, but
  ask the user first: this file loads every session and bloat costs attention.

### Lanes
Before starting a task, say in one line which lane it's in and why; the user can
override. The lane decides how much process the task gets.

| Lane | Typical work | Questions first | Leaves behind |
|---|---|---|---|
| Tiny | typo, config value, obvious one-line fix | none | one log line |
| Small | bug fix, UI tweak, under a day | only the ones that change the result | TODO item + log entry; the plan stays in chat |
| Feature | a capability users notice | full interview | one docs/features/<slug>.md (spec, acceptance, checklist, status) |
| Product | new product, major module | full interview | docs/PRD.md, docs/ARCHITECTURE.md |

Escalation: anything touching sign-in, billing, user data, deletion, database
migrations, secrets or a new outside service is at least Feature, however small
the diff. Those are the changes that hurt users when they go wrong quietly.

Every lane ends with a check sized to it: run it, test it, or show it. Check in
bounded passes: build, inspect once, fix everything found in one batch, confirm
once, stop. Endless self-polishing costs more than it finds.

### Documents
The project keeps only: docs/PROGRESS.md (+ docs/progress-archive/), docs/TODO.md, docs/PRD.md,
docs/ARCHITECTURE.md, docs/features/<slug>.md, docs/RUNBOOK.md, DESIGN.md and
PRODUCT.md (impeccable), and the brand kit. Plans, summaries and reports go in
chat or the log, not new files: a file nobody will read again is noise for every
future session.

### Skills and tools in this project
- Order before "go": `saas-prd` (one-page) → `saas-brand` → `saas-validate`.
  After "go": `saas-prd` (full), then architecture and building.
- Superpowers is turned off here (.claude/settings.json). The kit skills carry
  their own interview and steps.
- impeccable is the design skill for every web surface (landing page, app UI);
  don't use other design skills here, so the design stays one system.
- Colors and fonts change in DESIGN.md first, then in the brand kit's
  tokens.json in the same change, so ads and the site never drift apart.
- Domains are checked through Cloudflare's Registrar API, following
  `saas-brand`'s domain check (also for a quick "is X available?"), and bought
  by the user in Cloudflare. Never register a domain,
  spend on ads or deploy without an explicit yes from the user naming what and
  how much.
<!-- saas-kit:end -->
