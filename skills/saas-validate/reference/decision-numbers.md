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
| **Window** | Usually 7–14 days; long enough to reach the minimum data. |
| **Break-even cost per signup** | price/month × months a customer stays × waitlist→paid rate. All three are assumptions; write them down as such. |
| **Target cost per signup** | At or below break-even. |
| **Page conversion floor** | Signups ÷ landing views. Below it, fix the page before judging the idea. |
| **Minimum data** | Enough landing views and signups per angle to judge (meta-campaigns' minimums). If the budget can't reach it, say so up front: the result will be directional. |
| **Go** | e.g. ≥ N signups at ≤ target cost, page conversion ≥ floor (and founding spots ≥ M if used). |
| **Stop** | Budget spent, minimum data reached, cost per signup well above break-even across angles. |
| **Inconclusive** | Minimum data not reached. A valid result: change one thing (angle, offer, page) or stop; don't call it a win. |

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
- `docs/PRD.md` → Validation: verdict, date, the 3–4 numbers that decided it,
  and a link to `ads.md`.
- `docs/PROGRESS.md`: a log entry, the phase in Current state, and the verdict
  under Decisions in force.
