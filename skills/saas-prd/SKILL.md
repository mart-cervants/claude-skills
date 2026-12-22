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

Template: `templates/PRD.md`. On first use copy its **One page** part to
`docs/PRD.md`; the Full PRD sections are added only in full mode. The title
uses the working name; `saas-brand` updates it if the name changes.

One marker for anything not confirmed by the user: `(unconfirmed)`. That
covers your proposals, your inferences and lists you built from a blanket
answer ("anything else is out of scope"). The read-back in step 4 is where
the user confirms them and the markers come off.

## Interview

- Ask **one question at a time**, each built on the last answer or on something
  you found. Say why you're asking when it isn't obvious ("this decides whether
  the landing page talks to agencies or to solo creators").
- Cover, in roughly this order: the idea in one sentence → the problem and
  today's workaround → who it's
  for (narrow; markets and languages) → the promise → core features → what's
  out → price → outside dependencies and access risks → open questions.
- Push gently on vague answers: "everyone who posts on social media" becomes a
  reachable first audience; "lots of features" becomes the 3–5 the promise
  needs; a price "per account" gets a definition (a client? one social
  profile? a seat?), since that's ambiguous in almost every SaaS.
- When the user says "you decide" or "what do you think?", propose something
  concrete with your reason, and mark it `(unconfirmed)` until they accept.
- You may research (competitors, platform rules, typical prices) to make better
  proposals. Never present a guess as a fact. Sources go in chat, except the
  dependencies table, which keeps one link per row so a later session can
  re-check it.

### Outside dependencies get a real check

Products built on other platforms (social networks, payment providers, AI APIs)
live or die by access. For each one, find out from current official docs what
it takes: an app review, how long reviews usually take, a paid API tier, rate
limits, terms that forbid the use case. Official docs rarely state review
times: if they don't, write it as an open question, not a number from a forum.
Write the fallback too (e.g. an interim third-party provider that already has
access): whether its terms allow reselling, and **its cost per customer
compared with the price guess**. A fallback that costs more per customer than
the product charges isn't a fallback, and that changes the price or the plan. A blocker here can change the promise, so it belongs in the PRD
before the landing page exists.

## One-page mode

1. If `docs/PRD.md` exists, read it and continue from it instead of starting
   over.
2. Interview until every one-page section has a confirmed answer or a clearly
   marked open question.
3. Write the **One page** part only, with `(unconfirmed)` where it applies.
   Set `Status: one-page draft`.
4. Read it back as a short summary and ask what's wrong or missing, including
   every `(unconfirmed)` item. When they confirm, remove the markers and set
   `Status: one-page confirmed`. If they can't confirm now, it stays a draft;
   the next session starts from this read-back.
5. Update memory:
   - `docs/PROGRESS.md`: today's log entry (extend it if one exists), with key
     findings such as access blockers under Done or Decided; and the `Next:` in
     Current state.
   - `docs/TODO.md`: the PRD item to Done when confirmed (or Now while waiting),
     and a new item `· Name, domain and look · Product · run saas-brand`.
   Point to the next step: `saas-brand`.

## Full mode

Only after validation has a recorded verdict. If there's no verdict, say so and
ask whether to run `saas-validate` first; writing a full PRD for an unvalidated
idea is the cost the kit is designed to avoid.

1. Check that **Validation** (in the one-page part) holds a "go" verdict from
   `saas-validate`; it's written there, not here.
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
