---
name: saas-validate
description: Use when deciding whether a SaaS or product idea is worth building before writing the product, for example a landing page with a waitlist, a fake-door or pre-order test, a Meta ads demand test, "will people pay for this?", "how many signups do we need?", "should we keep the campaign running?", or after saas-brand when the next step is validation. Checks platform/API access risks, sets lead capture with the price visible, fixes go/stop numbers (break-even cost per signup) before spending, builds a disposable landing page with impeccable, hands the ads to meta-campaigns, and records the verdict. Part of the SaaS dev kit, between saas-brand and the full PRD.
---

# SaaS Validate

## Overview

Answers one question with behavior instead of opinions: **will enough of the
right people sign up (or pay) at this price, at a cost per signup the business
can afford?** The answer is **go**, **stop** or **inconclusive**, and the numbers
that decide it are written down before any money is spent.

Nothing here builds the product. The landing page is disposable; the stack is
chosen only after "go".

Inputs: `docs/PRD.md` with `Status: one-page confirmed`, and the name, brand
kit and seed DESIGN.md from `saas-brand`. Steps 1–3 need only the PRD; the
design is needed from step 4. Missing something → say which and point to the
skill that makes it.

## Reference files

| File | Read when |
|---|---|
| `reference/access-check.md` | Step 1: what each platform/API requires |
| `reference/lead-capture.md` | Step 2: waitlist, founding spot, forms, consent, tracking |
| `reference/decision-numbers.md` | Step 3: the go/stop numbers, reading and recording the result |
| `reference/landing-checklist.md` | Step 4: hosting requirements, content, design and the pre-launch check |
| `meta-campaigns` skill | Step 5: the campaign itself (ads.md, account check, approvals) |
| `social-visuals` skill | Step 5: the ad creatives, from the brand kit |

## Workflow

1. **Access check** (`reference/access-check.md`). Usually a re-check of the
   PRD's dependencies table. If a blocker removes part of the promise, or the
   fallback costs more per customer than the price, decide with the user before
   step 2 (their confirmed promise and price only change with their yes).
2. **Lead capture** (`reference/lead-capture.md`). Default: landing page +
   waitlist with the price visible; ask whether to add a refundable founding
   spot.
3. **Decision numbers** (`reference/decision-numbers.md`). Set them with the
   user and write them into `ads.md` (create it via meta-campaigns' template;
   conversion event = landing-page signup). No spend until they're written.
4. **Landing page** (`reference/landing-checklist.md`), Feature lane. Content
   approved first, then impeccable builds it in the seed world and runs its own
   finish (DESIGN.md with real tokens), then the pre-launch check. Deploy only on
   the user's yes. Then sync the brand kit's tokens (saas-brand's identity
   step 6).
5. **Run the test.** Hand over to `meta-campaigns` (it confirms the ad account
   and gets approval for every change that spends money) with creatives from
   `social-visuals`. Angles come from the PRD's promise and problem.
6. **Decide.** At the end of the window, or when the cap is spent, read the
   numbers against the rules written in step 3, and give the verdict with the
   3–4 numbers behind it. Inconclusive is a valid outcome.
7. **Record** (`reference/decision-numbers.md`, last section): PRD Validation,
   PROGRESS log + Current state + Decisions in force. Next step: on **go**,
   `saas-prd` in full mode; on **stop**, what was learned and whether a changed
   promise or audience is worth one more test.

## Rules

- No money moves without the user's explicit yes naming what and how much:
  ads, a deposit product in Paddle, a paid tool or a domain. meta-campaigns
  enforces this for ads; apply the same to everything else.
- Judge only by the numbers fixed in step 3. If the user wants to change a rule
  mid-test, record it as a change with the reason, not as a reinterpretation.
- Claims on the page and in ads must be true today; coming features are labeled
  as coming.
