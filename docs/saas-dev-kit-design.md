# SaaS dev kit — design

Status: approved 2026-12-21 · stage 1 = saas-kit-setup, handoff, saas-prd, saas-brand, saas-validate

## 1. Intent

A set of Claude Code skills and project templates that takes a SaaS from a
one-page PRD, through demand validation (landing page, waitlist, Meta ads), to
architecture, building, audit, deploy and day-to-day maintenance — including
the many small tasks of normal development.

First user: a SaaS that publishes posts to several social networks. Later SaaS
products reuse the same kit. The user is a solo builder who wants low cost
first, scaling only once there are paying users.

Why: the previous SaaS (pdf-table-extractor) ended with ~45 loosely related
documents, a stack chosen by feel, hosting that cost money while idle, and
building before distribution. The kit should make the opposite the default:
distribution first, decisions written once, paperwork only where a future
session will read it.

## 2. Goals, non-goals, anti-goals

Goals
- Distribution first: no full PRD or architecture until a validation test says "go".
- Order before "go": one-page PRD → name, domain and visual identity → validation (landing page, waitlist, ads).
- Work scales with task size (tiny / small / feature / product); small work leaves no new documents.
- A new session knows where the project stands without being told (startup hook + PROGRESS.md + TODO.md).
- Stack-neutral kit; each project locks its stack once, early, in `ARCHITECTURE.md`.
- Reuse the repo's existing skills (`meta-campaigns`, `social-visuals`, `social-brand-kit`) instead of duplicating them.

Non-goals
- Idea discovery. Ideas come from the user; `saas-opportunity-finder` is not part of the kit.
- Parallel frontend/backend/QA subagents. One main agent; a fresh subagent only for the audit.
- GitHub Issues. Bugs and to-dos live only in `TODO.md`.
- Email marketing infrastructure (Resend etc.) before launch.

Anti-goals (failure even if it "works")
- A `docs/` folder that fills with plans and summaries nobody reads again.
- A process heavy enough that the user bypasses it for small fixes.
- Skills that hardcode one product, brand or stack (same rule as PR #7).
- Spending on ads without go/stop numbers written down first.

## 3. Constraints

- Repo conventions: one folder per skill under `skills/`, `SKILL.md` with a
  "Use when…" description, optional `reference/` and `templates/`, brand/project
  facts in project files, README skills table, `.claude-plugin/plugin.json`.
- Every new skill needs a symlink into `~/.claude/skills/` (README rule).
- Skills only load when their description matches; always-on behaviour must live
  in the project's `CLAUDE.md` or a hook.
- Hooks run commands; they can load memory but cannot write a session summary.
- Skills are written in English; project docs use the language chosen at setup.
- Personal GitHub account only (`mart-cervants`); never the work account.

## 4. Approaches considered

| | Shape | Trade-off | Verdict |
|---|---|---|---|
| A | One skill per phase including small tasks (~9–10 skills) | Small-task skills trigger unreliably and overlap; most to maintain | Rejected |
| B | One big `saas-lifecycle` skill with reference files | One description must cover everything; can't call a phase by name; one fragile file | Rejected |
| **C** | Setup skill + always-on project rules + skills only for big phases | Rules live where they load; phases callable by name; follows the repo's "method in skill, facts in project" pattern | **Chosen by the user** |

## 5. Design

### 5.1 What goes in this repo

```
skills/
  saas-kit-setup/   SKILL.md, templates/ (CLAUDE-block.md, PROGRESS.md, TODO.md, settings.json, session-start.sh)
  saas-prd/         SKILL.md, templates/PRD.md
  saas-brand/       SKILL.md, reference/ (naming.md, domain-check.md, identity.md)
  saas-validate/    SKILL.md, reference/ (lead-capture.md, decision-numbers.md, access-check.md, landing-checklist.md)
  saas-architect/   SKILL.md, templates/ARCHITECTURE.md, reference/ (default-stack.md, stack-criteria.md, saas-threats.md)
  saas-feature/     SKILL.md, templates/feature.md
  saas-audit/       SKILL.md, reference/audit-checklist.md
  saas-deploy/      SKILL.md, templates/RUNBOOK.md, reference/deploy-checklist.md
  handoff/          SKILL.md
```
Plus: README table rows, `plugin.json` description and version bump, symlinks.

### 5.2 What a project gets (created by `saas-kit-setup`)

```
CLAUDE.md                   kit block between <!-- saas-kit:start vN --> … <!-- saas-kit:end -->
docs/PROGRESS.md            current state + session log
docs/TODO.md                backlog with IDs
docs/PRD.md                 (saas-prd)
docs/ARCHITECTURE.md        (saas-architect)
docs/features/<slug>.md     (saas-feature, one per feature)
docs/RUNBOOK.md             (saas-deploy)
marketing/social/           brand kit + ads.md (existing social/ads skills' convention)
.claude/settings.json       SessionStart hook registration (committed)
.claude/hooks/session-start.sh
```
Nothing else is created by the kit. Any other file needs a reason a future session will read it.

Setup is idempotent: re-running it updates the CLAUDE.md block in place by its
version marker and never overwrites PROGRESS/TODO content.

### 5.3 Lanes (in the project's CLAUDE.md block)

Before working, the agent states the lane in one line; the user can override.

| Lane | Typical work | Interview | Leaves behind |
|---|---|---|---|
| Tiny | typo, config value, obvious one-line fix | none | one log line in PROGRESS.md |
| Small | bug fix, UI tweak, under a day | only questions that change the result | TODO item + log entry; plan stays in chat |
| Feature | a capability users notice | full, detailed (`saas-feature`) | one `docs/features/<slug>.md` |
| Product | new product or major module | full (`saas-prd`, `saas-architect`) | PRD.md, ARCHITECTURE.md |

Escalation rule: anything touching auth, billing, user data, deletion, database
migrations, secrets or a new external dependency is at least Feature, however
small the diff.

Every lane ends with a check proportional to its size (run it, test it, or show
it) before calling it done.

Precedence: inside a kit project, the lanes decide how much process a task gets;
general process skills (e.g. superpowers brainstorming/planning) are used only
when the lane is Feature or Product and only if the kit skill asks for them.

### 5.4 Memory

`docs/PROGRESS.md`
```
## Current state            (≤ ~25 lines, rewritten each handoff)
Phase: … · Stack: … · Next: …
Decisions in force: short bullets, each linking to its log entry or ARCHITECTURE.md
## Log                      (newest first)
### 2026-12-21 — <title>
Done: … · Decided: … (why) · TODO: T-012 done, T-015 added · Next: …
```
Entries older than ~1 month move to `docs/progress-archive/YYYY-MM.md` during handoff (the one extra folder the kit allows).

`docs/TODO.md`: sections Now / Next / Later / Done (recent), each item
`T-012 · <title> · lane · <one-line context>`. IDs never reused. Bugs reported by
users are pasted into chat and added here.

Startup hook (`session-start.sh`): prints Current state, Now + Next items, and the
last 3 log entries, capped at ~150 lines. If git has commits newer than the latest
log entry, it adds a warning so the agent reconstructs the missing entry from
`git log` before new work.

Writing: a CLAUDE.md rule says "after finishing a task, add or update the log
entry and TODO". The `handoff` skill does the full version at session end (entry,
Current state rewrite, TODO moves, archiving) and is the fallback when sessions
end abruptly.

### 5.5 Skills

**saas-kit-setup** — once per project (and to upgrade). Asks: project name, docs
language, stack if already known. Creates 5.2 files, `.gitignore` entries for env
and secrets files, and the CLAUDE.md block (lanes, memory rules, precedence, stack
line placeholder, escalation rule). Also checks the project can reach the tools
the kit relies on: the Cloudflare MCP (today configured only for another local
project, so it must be added for the new one) and the impeccable plugin; it
reports what's missing instead of failing later. In kit projects impeccable is
the one design skill: the block says so, so another installed design skill
(e.g. frontend-design) doesn't compete with it.

**saas-prd** — two modes in one file `docs/PRD.md`.
- One-page (before validation): problem, who it's for, the promise, 3–5 core
  features, out of scope, price hypothesis, external dependencies and access risks.
- Full (after "go"): adds user stories with acceptance criteria, success metrics,
  non-functional needs, MVP vs later, validation results.
Detailed interview (the user values it); never invents facts.

**saas-brand** — between the one-page PRD and validation. Gives the product a
name, a domain and a look before anything public exists.
1. Name ideas from the PRD's promise and audience: short, easy to say and spell
   in the target markets' languages, not tied to one network, not close to a
   competitor. For products built on other platforms, avoid their trademarks in
   the name (e.g. "Insta…", "Face…", "Tweet…"; Meta and X brand rules forbid it).
2. Checks for the shortlist:
   - Domains through **Cloudflare** (the user's registrar, fixed for now) via the
     Cloudflare MCP and its Registrar API (beta): `domain-search` for ideas and
     prices (cached, not authoritative), then `domain-check` (authoritative,
     up to 20 names per call) for the shortlist, re-checked right before the user
     buys. Premium names are flagged with their price. If the MCP isn't
     connected in the project, fall back to RDAP lookups and say so.
   - **Never registers.** Registration bills the account's saved payment method,
     so the user buys in the Cloudflare dashboard (or, only on an explicit yes
     naming the domain and price, the skill may call register).
   - Handles on the networks the product targets ("couldn't verify" when a page
     can't be read) and links to trademark searches for the user's markets.
3. Visual identity from scratch with the **impeccable** plugin as the design
   engine (called, not copied): its new-work flow proposes 2–3 directions
   (palette, font pairing from free web fonts, wordmark logo from the chosen
   font; a designed logo waits for "go"), shown in the browser for the user to
   pick. The pinned brand choices become impeccable's brief ("the brief wins").
4. One source per fact:
   - `DESIGN.md` (impeccable's file) is the design system for web surfaces.
   - The brand kit (`social-brand-kit` format: brand profile, voice,
     `visual-identity.md`, `tokens.json`) holds voice and the tokens that
     `social-visuals` needs for ads. The CLAUDE.md block says "colors/fonts
     change in DESIGN.md first, then tokens.json in the same change".
   - impeccable's `PRODUCT.md` is written by its `init` from `docs/PRD.md`,
     which stays the product source.
   - **Found while building and testing:** saas-brand uses impeccable's seed
     mode (`/impeccable document --seed`, first surface = the landing page): the
     user locks a direction in impeccable's decision page and it writes a seed
     DESIGN.md without building anything. saas-validate then builds the landing
     page in that world, and impeccable's own finish writes DESIGN.md with real
     tokens; only then is the brand kit's `tokens.json` created from it.
     Brand commitments are collected before impeccable's `init`, which records
     them but doesn't ask for visual preferences itself.
   `social-brand-kit` gains a "new brand, nothing to read yet" path for this.
5. Records name, domain status and identity choice in PROGRESS.

**saas-validate** — decides whether to build.
1. Access check: every external API/platform the product depends on — approval
   needed, timeline, cost tier, and the terms of any interim third-party provider
   (e.g. reselling an aggregator's access). Blockers go back into the PRD.
2. Lead capture: default is landing page + waitlist with the price visible, plus
   an optional refundable founding spot via Paddle; Meta Instant Forms only as a
   cheap directional test. Privacy notice and consent on every form.
3. Decision numbers written to `ads.md` before any spend: budget cap, window,
   break-even cost per signup (price × expected months × expected waitlist→paid
   rate), page conversion floor, go / stop / inconclusive rules, minimum data.
4. Builds a disposable landing page (see 5.7 for the criteria); it is not the
   start of the real app, and the stack is not chosen here. Built with
   impeccable in its Persuade mode from DESIGN.md: sections and copy proposed
   first, then 1–2 layout mockups approved in the browser, then built and
   checked with impeccable's `critique` and `audit` (one pass each, per its
   "bounded passes" rule). Cloudflare Pages is the preferred host, since the
   domain and DNS are already on Cloudflare (verify current terms).
5. Hands the campaign to `meta-campaigns` and creatives to `social-visuals`.
6. Records the result in PRD "Validation" and PROGRESS. "Go" ends the test; more
   spend afterwards is a separate waitlist-growth decision.

**saas-architect** — after "go".
- Compares 2–3 stacks against: debuggable by the user, reliability of AI agents in
  it, monthly cost and ops time, the product's real needs. Checks current pricing
  every time; never trusts cached numbers.
- Staged hosting plan (validate → MVP → paying users).
- External providers behind one adapter layer so they can be swapped.
- SaaS threat list (tenant isolation, OAuth token storage/refresh, webhook
  signatures and idempotency, secrets, rate limits, data deletion) — the audit
  checks against this list.
- Writes `ARCHITECTURE.md` (stack, hosting stages, data model, threats, decisions
  with reasons) and the stack line in the CLAUDE.md block.
- `reference/default-stack.md`: Next.js front end, Supabase (auth/db/storage; custom
  auth domain add-on deferred to launch), Paddle (merchant of record), PostHog,
  no email provider until launch, managed host with always-on worker for MVP,
  VPS only when the bill justifies it. Back-end language left to the comparison.
  Explicitly not pdf-table-extractor's Django + React SPA + Cloud Run setup.

**saas-feature** — the Feature lane. Detailed interview → `docs/features/<slug>.md`
(spec, acceptance criteria, checklist, status) → build step by step with a test
or check per acceptance criterion → update TODO/PROGRESS → mark Done. Long-term
decisions move to ARCHITECTURE.md; the feature file stays as a short record.

**saas-audit** — runs in a fresh subagent that receives only PRD.md,
ARCHITECTURE.md (threat list) and the code, never the build conversation. Covers
the threat list, a secret scan (tracked files and scripts), dependency issues and
the SaaS checklist. Output: findings in chat, one TODO item per fix, a summary
line in PROGRESS. No AUDIT.md. Run before launch and before risky releases.

**saas-deploy** — first and repeat deploys: env-var checklist, safe migrations,
rollback path, basic error alerts and uptime check. Writes/updates RUNBOOK.md
(deploy, rollback, rotate a secret, what to do when posting jobs fail).

**handoff** — generic (not SaaS-specific). Writes the log entry, rewrites Current
state, moves TODO items, archives old entries. Short; no questions unless the
session's outcome is unclear.

### 5.6 Testing the kit

Before the real project: a throwaway sample project run end to end — setup → PRD
one-page → validate (no spend) → architect → one Small task → one Feature →
handoff → new session (hook output checked). Trigger descriptions checked with a
few realistic prompts per skill, including prompts that should *not* trigger.

## 5.7 Calls made after the builder review (the user can change any)

- **meta-campaigns gets a small, brand-neutral extension**: "signup on a landing
  page / waitlist" as a conversion event and break-even cost per signup in
  `ads-template.md` and the metrics reference. Campaign numbers and results stay
  in `ads.md` / `results.md` as today; saas-validate writes only the verdict
  (go / stop / inconclusive, with a link) into PRD "Validation" and PROGRESS.
- **The stack stays open until saas-architect** (user, 2026-12-21). The landing
  page is disposable: saas-validate picks the cheapest setup that meets fixed
  criteria (free or near-free, commercial use allowed, fast page, Meta Pixel
  "Lead" event, consent checkbox, emails exportable) and says so. Only the domain
  and the email list carry over. saas-architect compares full stacks after "go",
  with Next.js-or-similar for SEO as the user's stated preference.
- **Built in two stages**: stage 1 = saas-kit-setup, handoff, saas-prd,
  saas-brand, saas-validate (+ the meta-campaigns extension and the
  social-brand-kit "new brand" path). Stage 2 = saas-architect,
  saas-feature, saas-audit, saas-deploy, built after stage 1 has been used on the
  real project. The end-to-end test in 5.6 is split the same way.
- **handoff outside a kit project**: if PROGRESS.md / TODO.md are missing, it
  offers to create just those two files from setup's templates; it never
  requires the full setup.
- **Fresh repos only in v1**: setup assumes a new project. An "adopt an existing
  project" path (merging an existing CLAUDE.md/settings, old docs) is later work.

### 5.8 Changes from testing (stage 1)

- **Validation** lives in the PRD's one-page part, so a "stop" verdict has a
  home: verdict, date, the 3–4 deciding numbers, a link to `ads.md`.
- **Landing page build** follows impeccable's own build path (comp-first shows
  three comps, code-first none) and its own finish review instead of the kit's
  "1–2 mockups" and separate critique/audit passes, which would have doubled
  its bounded review.
- **Break-even cost per signup** uses gross margin (price × margin × months ×
  waitlist→paid), matching meta-campaigns' max CAC.
- **Trigger checks**: skill-creator's run_eval counts only a first-step skill
  call, which kit projects never make (the hook points the agent at the memory
  files first). A turn-level probe with the skills installed triggered on 7 of
  10 positive prompts and 0 of 2 near-misses; the misses were one-step requests
  (a quick domain lookup, "log what we did"), now routed by the kit block.

## 6. Decided during review

1. ~~One PROGRESS.md vs. per-session files~~ — decided (user, 2026-12-21): one
   session per project at a time, so a single `docs/PROGRESS.md` as in 5.4.
2. ~~Superpowers in kit projects~~ — decided (user, 2026-12-21): turned off per
   project. saas-kit-setup writes the plugin-disable entry into the project's
   `.claude/settings.json`, saying so when it runs. saas-prd and saas-feature
   carry their own detailed interview and step-by-step method; they never call
   superpowers.

## 7. Left to the builder

Exact wording of SKILL.md bodies and descriptions; hook script language (bash
unless a reason appears); template section names; README/plugin.json wording;
the throwaway sample project's idea.
