# Lead capture

## Options

| Option | How it works | Signal strength | When |
|---|---|---|---|
| **Landing page + waitlist** (default) | Ad → page with the promise, how it works and the **price**, then a signup form | Medium: they chose after seeing the price | Default for every test |
| **+ Founding spot** (optional second step) | After signup, offer a refundable deposit for a founding price (e.g. first months at a discount), through Paddle | Strong: they paid | When the user wants proof of willingness to pay |
| **Meta Instant Form** | Form inside Facebook/Instagram, email pre-filled | Weak: one tap, no price seen | Only as a cheap directional read on an angle, labeled as such |

Asking "how much would you pay?" in a form is weak evidence; people overstate.
Signing up with the price in view, or paying, is behavior.

## Every form, whatever the option
- **Consent and privacy:** a plain checkbox (unticked) to receive launch emails,
  a link to a short privacy notice (what's collected, why, who processes it,
  how to be removed). Ads platforms require a privacy policy for lead
  collection, and EU/UK visitors bring GDPR rules.
- **Minimum fields:** email (+ optionally one qualifying question that the PRD
  cares about, e.g. "how many accounts do you manage?"). Each extra field costs
  conversions.
- **Export:** signups must be exportable (CSV) for the launch invite.
- **Tracking:** the Meta Pixel (and Conversions API if available) fires a
  `Lead` event on a successful signup only, not on page view, so the campaign
  optimizes for signups. UTM parameters are kept with each signup.

## Founding spot specifics
- Real money: refundable, clearly stated ("full refund any time before
  launch"), and the refund path tested once before the ads run.
- The amount and what it buys come from the PRD's price guess; confirm with the
  user before creating anything in Paddle (it's their account and money).
