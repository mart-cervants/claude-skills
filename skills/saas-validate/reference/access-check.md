# Access check

Do this first: it costs nothing and can change what the landing page is allowed
to promise. Start from the PRD's "Outside dependencies and access risks".

`saas-prd` already filled a dependencies table. If it was checked in the last
~2 weeks, reuse it and re-check only rows marked uncertain or that the promise
leans on; otherwise re-check every row against the **current official developer
docs** (not blog posts or memory; these rules change often). Keep the PRD's
columns, so there's one table:

| Platform | What we need | Access required (approval, review time if documented, paid tier) | Risk | Source |
|---|---|---|---|---|

Then one line for the fallback: terms and cost per customer vs the price.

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

A **blocker** is a dependency that can't be ready at launch as promised (e.g.
an app review with no known end, a platform that only allows private posts
until audited). On a waitlist page everything is "coming", so the question is
whether the page can honestly promise it at launch.

Output: the table updated in place in the PRD, one line per blocker in the log,
and a decision with the user for each blocker before the page is built:
- **Promise affected:** label it "coming after <platform>'s review" on the page,
  or drop it from the promise. A confirmed promise changes only with their yes.
- **Fallback costs more per customer than the price:** raise the price, test the
  current price anyway knowing the plan must change, or plan to launch on your
  own approvals only. Record which, under Decisions in force.
