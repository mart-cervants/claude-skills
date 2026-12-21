# Identity with impeccable

impeccable is the design engine for the kit's web surfaces. Call it and follow
its own steps; don't re-implement or shortcut them. The kit maps onto its files
like this:

| File | Owner | Holds |
|---|---|---|
| `docs/PRD.md` | saas-prd | Product truth: the source |
| `PRODUCT.md` | impeccable `init` | The product facts impeccable needs, taken from the PRD, plus brand commitments |
| `DESIGN.md` (seed, then full) | impeccable `document --seed`, later its finish | The visual world: seed now, real tokens after the landing page is built |
| surface brief | impeccable | The locked direction for the landing page |
| brand kit `voice.md`, `visual-identity.md`, `assets/`, later `tokens.json` | saas-brand via social-brand-kit's new-brand path | Voice for all copy; what social-visuals needs for ads |

## Steps

1. **Collect brand commitments before init**, because init records them but
   won't ask for colors or feel itself: the chosen name, a wordmark logo set in
   the display face (a designed logo waits for "go"), any color, mood or
   reference the user insists on (only if they volunteer it; don't fish), the
   markets and languages, and which language the page leads with (usually the
   PRD's first market).
2. **`/impeccable init`.** Tell it `docs/PRD.md` is the product source, so it
   reads instead of re-interviewing, and pass the commitments from step 1 as the
   user's volunteered constraints. Expect its own short question round:
   - Stack: "landing page: static, disposable; app stack not chosen yet".
   - Build path, if it asks: explain the trade plainly and let the user pick.
     **Comp-first** = image comps set the bar before code (bolder, slower, uses
     image generation). **Code-first** = build directly from a written
     direction (leaner, faster). For a disposable test page, code-first is
     usually enough; it's the user's call.
3. **`/impeccable document --seed`**, first surface = the landing page
   (Persuade mode). This is impeccable's sanctioned "choose the world, don't
   build yet" path: it runs the direction workshop, shows the directions on its
   decision page in the browser (palette, type, materials, first viewport,
   honest risk for each), the user locks one, and it writes a **seed DESIGN.md**
   and the surface brief, then stops. Give it real content for the first
   viewport: the PRD's promise as the headline and the core features, in the
   page's lead language, so the direction is judged on the real message.
4. **Record** in PROGRESS: the locked direction's name and one line on its
   palette and type, and the build path chosen.
5. **Brand kit**: `brand-profile.md` (from the PRD, every language listed),
   `voice.md` (the tone the user wants, per language), `guardrails.md` (what
   must never be claimed), and `visual-identity.md` describing the seed
   direction in words. Don't create `tokens.json` yet: the seed has no real
   tokens, and social-visuals can't use placeholders.
6. **After the landing page is built** (saas-validate): impeccable's finish
   writes DESIGN.md with real tokens. Then create the kit's `tokens.json` and
   finish `visual-identity.md` from it (colors, font families and files, logo
   path), and export the wordmark to `assets/logo.svg` + `assets/logo.png`.
   From then on, colors and fonts change in DESIGN.md first and tokens.json in
   the same change.

If impeccable isn't installed, stop at step 1 and tell the user; don't
improvise a design system without it, or the project ends up with two.
