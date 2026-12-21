# Landing page

The landing page is **disposable**: it exists to test demand. It is not the
start of the app, and it doesn't choose the app's stack (that happens in
architecture after "go"). What carries over: the domain, the signup list, the
design direction and DESIGN.md.

## Setup requirements (pick the cheapest that meets all)
- Free or near-free, and its terms allow commercial use.
- Fast on a phone (most ad traffic is mobile, in the platform's in-app browser).
- Can run the Meta Pixel and fire `Lead` on signup.
- Stores signups with consent, exportable to CSV.
- Works with the Cloudflare domain.

Preferred: a static page on **Cloudflare Pages** (the domain and DNS are already
on Cloudflare), with signups stored by a small form endpoint or form service.
Check the current terms and free limits of whatever you pick, and tell the user
what you chose and why in two lines. Deploying it is the user's yes.

## Content (proposed before any design)
Propose the sections and the copy first, in the docs language, from the PRD and
the brand kit's voice; get a yes, then design.
1. Headline = the PRD's promise; one supporting line on who it's for.
2. The problem in the audience's words, and today's workaround.
3. How it works: 3 steps, matching the core features.
4. **Price** (the PRD's price guess), visible.
5. Signup form (+ founding spot if used), with consent and privacy link.
6. Short FAQ: the 3–4 objections the audience will have.
7. Footer: privacy notice, contact, company or person behind it.
Only true claims: no invented customers, logos, numbers or testimonials.
Features that aren't built yet are described as coming, not as available.

## Design and build (impeccable)
- Persuade mode, from the direction the user locked in `saas-brand`.
- 1–2 layout options shown in the browser; the user picks before the build.
- After the build: one `critique` pass and one `audit` pass (accessibility,
  speed, mobile), fix everything found in one batch, confirm once, stop.
- impeccable writes `DESIGN.md` at the end. Then fill the brand kit's
  `visual-identity.md` and `tokens.json` from it (saas-brand's
  `reference/identity.md`, step 6) so ad creatives match the page.

## Before the ads run
- Real phone, inside the Facebook/Instagram in-app browser: page loads fast,
  form submits, `Lead` fires once (Meta's test events tool), the thank-you state
  is clear.
- Privacy notice live; consent checkbox unticked by default.
- A test signup exported and then deleted.
