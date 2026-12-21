# claude-skills

Personal collection of [Claude Code](https://docs.claude.com/en/docs/claude-code) skills, packaged as a plugin.

## Install

```
/plugin marketplace add <this-repo-url>
/plugin install claude-skills
```

Or, for local development without publishing anywhere, symlink individual skills into `~/.claude/skills/`:

```
ln -s "$(pwd)/skills/<skill-name>" ~/.claude/skills/<skill-name>
```

**Every new skill needs its own symlink** (or a plugin install); a skill added to this repo is invisible to Claude Code until then.

## Skills

| Skill | What it does |
|---|---|
| `saas-kit-setup` | SaaS dev kit, step 0: sets a new project up with always-on working rules in `CLAUDE.md` (task-size lanes, memory rules), `docs/PROGRESS.md` + `docs/TODO.md`, a session-start hook that prints where the work stands, and superpowers turned off for that project. |
| `handoff` | End-of-session update of `docs/PROGRESS.md` (log entry, current state, decisions) and `docs/TODO.md`, so the next session starts where this one stopped. Works in any repo. |
| `saas-prd` | One file, `docs/PRD.md`: a one-page PRD before validation, the full PRD (stories with acceptance criteria, metrics, non-functional needs) only after "go". Detailed interview, no invented facts. |
| `saas-brand` | Name ideas screened for languages and platform trademarks, domain checks through Cloudflare's Registrar API (never buys without an explicit yes), handle and trademark checks, and the visual identity via impeccable, stored in the brand kit. |
| `saas-validate` | Demand test before building: platform access check, landing page + waitlist with the price visible, go/stop numbers (break-even cost per signup) fixed before spending, a disposable landing page built with impeccable, ads via `meta-campaigns`, verdict recorded. |
| `social-brand-kit` | Set up and locate the per-project brand kit (brand profile, voice, guardrails, pillars, visual tokens, inspiration) by reading a website, social page or description; shared anti-slop quality rules (general + per-language packs). |
| `content-ideas` | Build a sourced, scored, format-aware backlog of post ideas for any brand from the user's raw inputs, conversations, guided research and analyzed inspiration (no ideas without a source; patterns, never copied content). |
| `facebook-page-content` | Plan, write, review and schedule Facebook Page posts for any brand (monthly calendar, copy in the brand voice and language, anti-slop gate) via the Metricool MCP; nothing goes out unapproved. |
| `social-visuals` | On-brand social images for any brand from its kit tokens: Playwright-rendered HTML cards (exact text and logo) plus optional text-free AI artwork via an image MCP such as Higgsfield. |
| `meta-campaigns` | Plan, launch, review, scale and retarget Meta (Facebook/Instagram) ad campaigns for any brand: decide with numbers fixed before spending (CAC, LTV:CAC, break-even ROAS, cost per conversation), one ad set per angle, ad-account check and spend confirmation before any change via the Meta Ads MCP. Brand specifics live in the project's `ads.md`. |
| `google-ads-manager` | Create, update, report on, and manage Google Ads campaigns/ad groups/keywords/budgets via the official API client, with a mandatory dry-run-before-spend safety gate. |
| `saleshandy-account-health` | Check Saleshandy email account/domain warmup status and deliverability readiness before sending. |
| `saleshandy-build-sequence` | Create and configure Saleshandy outreach sequences with cold-email best practices baked in. |
| `saleshandy-check-inbox` | Triage the Saleshandy unified inbox and draft/send replies with explicit confirmation. |
| `saleshandy-find-leads` | Find prospects/companies matching an ICP via Saleshandy Lead Finder. |
| `saleshandy-review-metrics` | Diagnose underperforming sequences from stats and recommend a concrete fix. |
| `saleshandy-verify-emails` | Verify/reveal lead emails and check DNC suppression before outreach. |
| `trulyinbox-manager` | Read-only warmup/deliverability/DNS health reporting for TrulyInbox-managed email accounts. |

### SaaS dev kit

Order: `saas-kit-setup` → `saas-prd` (one page) → `saas-brand` → `saas-validate` → on "go", `saas-prd` (full) → architecture and building (stage 2, not built yet). `handoff` closes any session. Small daily work runs on the lanes the setup writes into the project's `CLAUDE.md`, not on a skill. Design: [`docs/saas-dev-kit-design.md`](docs/saas-dev-kit-design.md). Relies on the impeccable plugin (design) and the Cloudflare MCP (domains).

Each skill's `SKILL.md` documents its own setup (API keys, config file locations, etc.) — none of that lives in this README to avoid duplication drift.
