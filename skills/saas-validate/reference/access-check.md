# Access check

Do this first: it costs nothing and can change what the landing page is allowed
to promise. Start from the PRD's "Outside dependencies and access risks".

For each platform or API the product needs, read the **current official
developer docs** (not blog posts or memory; these rules change often) and fill
one row:

| Platform | What we need | Access required | Typical wait | Cost tier | Blocking terms | Fallback |
|---|---|---|---|---|---|---|
| e.g. a social network | post on behalf of users | app review + business verification | weeks | free / paid API tier | e.g. no scheduling of certain formats | interim provider X |

Things to look for:
- **App review / permissions** needed to act for other users, and what the
  review asks for (a working demo, privacy policy, screencast). A landing page
  can exist before review; the product can't.
- **Paid API tiers** and their limits (posts per month, rate limits). Put the
  monthly cost into the price check: a price below API cost per user is a
  problem the test should know about.
- **Formats and features the API doesn't support** (some content types, some
  account types). Don't promise them on the landing page.
- **An interim provider** (a third-party service that already has access) to
  launch or validate before your own approvals. Read its terms for reselling or
  white-labeling, its price per account compared with the product's price per
  customer (a fallback that costs more than the customer pays breaks the
  price), and what happens if it changes. Note it
  as a dependency to replace later.

Output: the table in the PRD's dependencies section (update it in place), and
one line per blocker in the log. If a blocker removes part of the promise,
update the PRD's promise **before** building the landing page.
