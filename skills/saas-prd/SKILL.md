---
name: saas-prd
description: Use when the user wants to define, write or update the PRD (product requirements, product spec) for a SaaS, app or digital product, whether a one-page PRD to validate demand before building or the full PRD once validation says "go". Also use when the user describes a product idea and wants to pin down the problem, audience, promise, core features, scope, price or the platforms it depends on, even if they never say "PRD". Runs a detailed interview and keeps everything in one file, docs/PRD.md. Part of the SaaS dev kit, before saas-brand and saas-validate. Not for one feature inside an existing product.
---

# SaaS PRD

## Overview

One file, `docs/PRD.md`, that grows in two steps:

- **One-page mode**, before anything is built or spent: enough to name the
  product, design a landing page and write ads. If the idea fails validation,
  that's all it cost.
- **Full mode**, only after `saas-validate` says "go": user stories with
  acceptance criteria, metrics and non-functional needs, enough to design and
  build from.

The interview is the valuable part: the user wants every important detail asked
before anything is written. The document is short because the thinking was
done in the conversation.

Template: `templates/PRD.md`. Copy it to `docs/PRD.md` on first use.

## Interview

- Ask **one question at a time**, each built on the last answer or on something
  you found. Say why you're asking when it isn't obvious ("this decides whether
  the landing page talks to agencies or to solo creators").
- Cover, in roughly this order: the problem and today's workaround → who it's
  for (narrow; markets and languages) → the promise → core features → what's
  out → price → outside dependencies and access risks → open questions.
- Push gently on vague answers: "everyone who posts on social media" becomes a
  reachable first audience; "lots of features" becomes the 3–5 the promise
  needs.
- When the user says "you decide" or "what do you think?", propose something
  concrete with your reason, and mark it as your proposal until they accept.
- You may research (competitors, platform rules, typical prices) to make better
  proposals. Cite what you found; never present a guess as a fact.

### Outside dependencies get a real check

Products built on other platforms (social networks, payment providers, AI APIs)
live or die by access. For each one, find out from current official docs what
it takes: an app review, how long reviews usually take, a paid API tier, rate
limits, terms that forbid the use case. Write the fallback too (e.g. an interim
third-party provider that already has access, and whether its terms allow
reselling). A blocker here can change the promise, so it belongs in the PRD
before the landing page exists.

## One-page mode

1. If `docs/PRD.md` exists, read it and continue from it instead of starting
   over.
2. Interview until every one-page section has a confirmed answer or a clearly
   marked open question.
3. Write the **One page** part of the template only. Mark anything the user
   didn't confirm as `(inferred)`. Set `Status: one-page draft`.
4. Read it back as a short summary and ask what's wrong or missing. When they
   confirm, set `Status: one-page confirmed`.
5. Log it in `docs/PROGRESS.md` (see the project's CLAUDE.md) and point to the
   next step: `saas-brand` (name, domain, look).

## Full mode

Only after validation has a recorded verdict. If there's no verdict, say so and
ask whether to run `saas-validate` first; writing a full PRD for an unvalidated
idea is the cost the kit is designed to avoid.

1. Fill **Validation** from the verdict `saas-validate` recorded (link the
   details; don't copy campaign numbers).
2. Interview for users and jobs, user stories, MVP vs later, success metrics
   and non-functional needs. Every story gets acceptance criteria that a test or
   a check can prove, because the build lanes use them as the definition of
   done.
3. Update the one-page sections where validation taught something (a promise
   that didn't land, a price that scared people off) and note the change in the
   log.
4. Set `Status: full`, log it, and point to architecture as the next step.

## Changing the PRD later

Edit in place; don't create PRD-v2 files. A change that matters (scope, price,
audience) also gets a line in the log with the reason, and under "Decisions in
force" if it should hold from now on.

## Rules

- Never invent facts about the user's market, customers or numbers. Unknown is
  an open question, not a guess.
- Keep the one page to about one page. If a section grows long, the detail
  belongs in the conversation or a later phase.
- Write in the project's docs language (from the CLAUDE.md kit block).
