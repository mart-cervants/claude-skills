# Landing page

The landing page is **disposable**: it exists to test demand. It is not the
start of the app, and it doesn't choose the app's stack (that happens in
architecture after "go"). What carries over: the domain, the signup list, the
design world (DESIGN.md) and the brand kit.

Lane: **Feature** (it adds outside services: a form/signup store and the Meta
Pixel), so it gets its own `docs/features/landing-page.md` with the content,
acceptance checks and status.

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

## Content (approved before any design work)
Propose the sections and copy from the PRD and the brand kit's voice, and get a
yes. Copy is written in each market's language (the docs language only governs
the project docs). Several languages: one page per language (e.g. `/` in the
lead language, `/en`) with a visible switch, and an ad set per language only if
the budget reaches minimum data for each (decision-numbers.md).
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
- The world is already chosen: `saas-brand` locked a direction and impeccable
  wrote a seed DESIGN.md. Ask impeccable to build the landing page (Persuade
  mode) with the approved content; it inherits the seed world. If there's no
  seed yet, run saas-brand's identity step first.
- Follow impeccable's own path for the build path recorded in the project
  (comp-first shows comps to approve; code-first builds from the written
  direction) and its own **finish**: its review rounds and its documenter, which
  writes DESIGN.md with real tokens. Don't add extra critique or audit passes
  on top; its finish already bounds them.
- If the approved content changed the headline after the seed was made, tell
  impeccable so the hero matches the approved copy.
- Then sync the brand kit (saas-brand's `reference/identity.md`, step 6):
  `tokens.json`, `visual-identity.md`, logo files, so ad creatives match the page.

## Before the ads run
- Real phone, inside the Facebook/Instagram in-app browser: page loads fast,
  form submits, `Lead` fires once (Meta's test events tool), the thank-you state
  is clear, every language version works.
- Privacy notice live; consent checkbox unticked by default.
- A test signup exported and then deleted.
