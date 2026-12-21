# Identity with impeccable

impeccable is the design engine for the kit's web surfaces. Call it; don't
re-implement it. It has its own files, and the kit maps onto them like this:

| File | Owner | Holds |
|---|---|---|
| `docs/PRD.md` | saas-prd | Product truth: the source |
| `PRODUCT.md` | impeccable `init` | The product facts impeccable needs, taken from the PRD |
| surface brief (impeccable) | impeccable `new-work` | The locked direction for the landing page |
| `DESIGN.md` | impeccable, at the end of the first build | The design system: palette, type, components |
| brand kit `voice.md`, `visual-identity.md`, `tokens.json`, `assets/` | saas-brand, via social-brand-kit's new-brand path | Voice for all copy; the tokens and logo social-visuals needs for ads |

## Steps

1. **PRODUCT.md.** Run impeccable `init`. Tell it `docs/PRD.md` is the product
   source, so it reads instead of re-interviewing; answer its remaining
   questions with the user. The platform is `web`. The stack question: say the
   landing page is disposable and the app stack isn't chosen yet (record
   "landing: static, disposable").
2. **Brand commitments.** Before any visual round, collect what the user wants
   pinned: the chosen name, a wordmark logo set in the display face (a designed
   logo waits for "go"), any color or feel they insist on, the markets and
   languages. impeccable honors pinned constraints ("the brief wins"); anything
   not pinned stays open for its direction round.
3. **Direction round.** Ask impeccable for the landing page (Persuade mode) as
   the first surface. Its new-work flow deals directions on a decision page in
   the browser: palette, type, materials, first viewport, honest risk for each.
   The user locks one. That locked direction *is* the visual identity. Don't
   skip impeccable's own steps (its concept roll and decision page are what keep
   the result from looking like every other SaaS).
4. **Record.** In PROGRESS: the direction's name and one line on its palette
   and type. Building the rest of the page and writing `DESIGN.md` happen in
   `saas-validate` (impeccable writes DESIGN.md from the built page, by design).
5. **Voice.** Write the brand kit's `voice.md` from the PRD's audience and the
   tone the user wants, through social-brand-kit's new-brand path. Ads and the
   landing copy both read it.
6. **After the landing page exists** (saas-validate tells you): fill the brand
   kit's `visual-identity.md` and `tokens.json` from DESIGN.md (colors, font
   families and files, logo path), and export the wordmark to
   `assets/logo.svg` + `assets/logo.png`. From then on, colors and fonts change
   in DESIGN.md first and tokens.json in the same change.

If impeccable isn't installed, stop at step 2 and tell the user; don't improvise
a design system without it, or the kit ends up with two competing ones.
