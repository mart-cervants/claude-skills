# Decision numbers

Write these into the project's `ads.md` (meta-campaigns' file, in the brand
kit) **before any money is spent**, with the user. Judging after the fact, by
feel, is how a test turns into "it's still growing, let's keep going". The
method and the minimum-data rules are meta-campaigns'
(`reference/metrics-and-thresholds.md`, section "Pre-launch products"); this
file is the SaaS checklist.

| Number | How to set it |
|---|---|
| **Budget cap** | The most the user is willing to lose on learning this. Total, not daily. |
| **Window** | Whole weeks (7 or 14 days), as meta-campaigns requires, long enough to reach the minimum data. |
| **Break-even cost per signup** | price/month × gross margin × months a customer stays × waitlist→paid rate. Gross profit, not revenue, matching meta-campaigns' max CAC. SaaS margin is often ~70–85%; until the costs are known (API and provider fees per customer!) it's an assumption, written as one. |
| **Target cost per signup** | At or below break-even. |
| **Page conversion floor** | Signups ÷ landing views. Below it, fix the page before judging the idea. |
| **Minimum data** | Enough landing views and signups per angle to judge (meta-campaigns' minimums). If the budget can't reach it, say so up front: the result will be directional. |
| **Go** | ≥ N signups at ≤ target cost, page conversion ≥ floor (and founding spots ≥ M if used). Set N so it's both judgeable (roughly 20–30 signups per ad set, meta-campaigns' minimum) and reachable (no more than the round's budget ÷ target cost). If those can't both hold, the result will be directional; say so before spending. |
| **Stop** | The budget of the current round spent (the cap, or the first round if part is held in reserve), minimum data reached, cost per signup well above break-even across ad sets. |
| **Inconclusive** | Minimum data not reached. A valid result: change one thing (angle, offer, page) or stop; don't call it a win. |

## Markets and languages
Several markets or languages: each is its own ad set only if every ad set can
reach the minimum data; otherwise test the lead market first and keep the other
for a second round. Same angle across markets, so the market is the only
difference.

## Reading the result
- Cost per signup, not the signup total: totals grow with spend.
- Check page conversion before blaming the idea: lots of landing views and few
  signups is a page or offer problem.
- Read a sample of the actual signups (the qualifying answer) for fit, not just
  the count.
- "Go" ends the test. Continuing to spend is a separate growth decision with its
  own cap.

## Recording the verdict
- Campaign detail and numbers stay in `ads.md` / `results.md` (meta-campaigns).
- `docs/PRD.md` → Validation (in the one-page part, so it exists for any
  verdict): verdict, date, the 3–4 numbers that decided it, and a link to
  `ads.md`. Nothing else from the campaign.
- `docs/PROGRESS.md`: a log entry, the phase in Current state, and the verdict
  under Decisions in force.
