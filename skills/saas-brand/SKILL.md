---
name: saas-brand
description: Use when a new SaaS or product needs a name, a domain or a look before it goes public, for example "help me name my app", "is this domain available", "check if postpilot.com is free", "we need a brand / logo / colors / typography for the landing page", or right after a one-page PRD is confirmed. Generates and screens names (languages, platform trademarks), checks domains through Cloudflare (the user's registrar) plus social handles and trademark searches, and sets the visual identity through impeccable, saved in the brand kit so the landing page and the ads share it. Part of the SaaS dev kit, between saas-prd and saas-validate. Never buys a domain without an explicit yes.
---

# SaaS Brand

## Overview

Gives a product what it needs before anything public exists: a **name** people
can say and type, a **domain** on Cloudflare, **handles** on the networks it
targets, a **voice**, and a **visual identity**. The landing page, the ads and
later the app all use the same identity, so it's set once here and stored
where the other skills read it.

Inputs: `docs/PRD.md` (at least the one-page part, confirmed). If it's missing,
say so and suggest `saas-prd` first: a name chosen before the promise is clear
tends to describe the wrong product.

## Reference files

| File | Read when |
|---|---|
| `reference/naming.md` | Generating and screening names |
| `reference/domain-check.md` | Checking domains (Cloudflare MCP), handles and trademarks; before anyone buys |
| `reference/identity.md` | Setting voice and visual identity with impeccable and the brand kit |
| `social-brand-kit` skill | Its new-brand path creates the kit files (voice, visual identity, tokens) |
| impeccable skill | The design engine for the identity and every web surface |

## Workflow

1. **Name** (`reference/naming.md`). Generate wide, screen hard, keep a
   shortlist of 5–8 with one line each on fit and risk. If the user already has
   a name, screen just that one and skip to checks.
2. **Checks** (`reference/domain-check.md`) on the whole shortlist at once:
   domains through Cloudflare (`domain-check`, up to 20 per call), handles,
   trademark search links. Present one table so the user chooses with facts.
3. **User picks the name.** Then the domain: tell them the exact domain and
   price to buy in the Cloudflare dashboard, after one more availability check.
   Register through the API only if they explicitly ask, naming the domain and
   price, because registration charges their saved card and can't be refunded.
4. **Brand kit, voice first** (`reference/identity.md`, social-brand-kit's
   new-brand path): create the kit at `marketing/social/` (or the path in the
   project's CLAUDE.md), with the brand profile from the PRD, `voice.md`, and
   `guardrails.md` (what must never be claimed).
5. **Visual identity** (`reference/identity.md`): impeccable `init` (from the
   PRD), then its direction round for the landing page's first viewport. The
   user locks one direction in the browser. The rest of the landing page and
   `DESIGN.md` get built in `saas-validate`. Once DESIGN.md exists, the kit's
   `visual-identity.md` and `tokens.json` are filled from it.
6. **Log** in `docs/PROGRESS.md`: the name, the domain and its status (bought /
   to buy), handles found, the locked direction. Update the project name in the
   CLAUDE.md kit block and the PRD title if it changed. Next step:
   `saas-validate`.

## Rules

- Never register a domain, create accounts or claim handles on the user's
  behalf without an explicit yes naming what and how much.
- Report "couldn't verify" instead of guessing when a check can't be done.
- Trademark checks are a screen, not legal advice; say so once.
- The identity has one source: impeccable's DESIGN.md for the web, mirrored in
  the brand kit's tokens for ads. Never design a second system beside it.
