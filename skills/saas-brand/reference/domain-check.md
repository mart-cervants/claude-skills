# Domain, handle and trademark checks

## Domains: Cloudflare Registrar (the user's registrar)

The Cloudflare Registrar API (beta) is reachable through the Cloudflare MCP
server. Tool names on that server vary and change; find the registrar
operations it exposes (search its API catalog for "registrar") rather than
assuming a name. All paths are under
`https://api.cloudflare.com/client/v4/accounts/{account_id}/registrar/`.

| Step | Call | Notes |
|---|---|---|
| Ideas | `GET …/domain-search?q=<keyword>&limit=<n>` | Cached, **not authoritative**. Good for spotting free variants and prices. |
| Check | `POST …/domain-check` with `{"domains": ["name.com", …]}` | Authoritative, straight from the registries. 1–20 names per call, each with its extension. |
| Register | `POST …/registrations` | **Not done by this skill** (see below). |

Check response, per domain: `name`, `registrable` (true/false), `tier`
(`standard` / `premium`), `pricing` (`currency`, `registration_cost`,
`renewal_cost`, as strings; only when registrable), and `reason` when not
registrable:

| `reason` | Tell the user |
|---|---|
| `domain_unavailable` | Taken. |
| `domain_premium` | Premium name; can't be bought through the API, price is set by the registry. Show it as an option only if they'd pay premium in the dashboard. |
| `extension_not_supported_via_api` / `extension_not_supported` | Cloudflare can't sell this extension (here or at all). |
| `extension_disallows_registration` | The extension has its own rules (e.g. local presence). |

Procedure:
1. Account: ask which Cloudflare account to use the first time, and confirm
   its id from the MCP. A token needs "Registrar Domains Read" to check.
2. For each shortlisted name, check `.com` plus the 1–3 extensions that fit the
   markets (e.g. `.io`, `.app`, `.co`, a country code like `.mx`): one
   `domain-check` call covers up to 20.
3. Report a table: name, each extension → available (price / renewal) / taken /
   premium / not sold. Mention that renewal price can differ from the first year.
4. Right before the user buys, check the chosen name once more: availability
   changes fast.

### Buying is the user's step
Registration bills the account's default payment method and **is
non-refundable**; auto-renew is off by default. So:
- Default: the user buys it in the Cloudflare dashboard. Tell them the exact
  name and the price you saw, and to turn on auto-renew if they want it.
- Only if the user explicitly says to register it here, naming the domain and
  the price, may you call registration; then poll
  `GET …/registrations/{domain_name}/registration-status` until `succeeded`,
  `failed`, `action_required` or `blocked`, and report exactly that.
- Registration needs a default registrant contact and the registration
  agreement accepted in the dashboard; if it fails for those, send the user
  there.

### Fallback when the MCP isn't connected
Say so, then use RDAP, which asks the registry directly:
1. Find the extension's RDAP server in IANA's bootstrap file
   (`https://data.iana.org/rdap/dns.json`: each entry lists extensions and
   their server URL). **No server listed → "couldn't verify"** for that
   extension (common for country codes like `.co` or `.mx`); never read a
   missing server as "free".
2. Query the registry's server directly, following redirects:
   `curl -sL -o /dev/null -w '%{http_code}' '<server>domain/<name.tld>'`
   → `404` = not registered, `200` = taken, anything else = couldn't verify.
3. Space requests out (a second apart) and stop on `429`: public RDAP servers
   rate-limit. Avoid the `rdap.org` redirector for bulk checks for that reason.
RDAP gives no price: say the price is unknown until the user looks the name up
in the Cloudflare dashboard. Don't type candidate names into registrar search
boxes on random sites; some log searches, and the ideas aren't the user's to
leak.

## Handles
After domains narrow the list to 2–3 finalists, check the handle on every network the PRD targets by opening
the public profile URL (e.g. `instagram.com/<handle>`, `tiktok.com/@<handle>`,
`x.com/<handle>`, `linkedin.com/company/<handle>`, `facebook.com/<handle>`).
Many pages need a login or block automated reads, and some (Instagram,
TikTok) return the same page for real and non-existent handles, so a `200` is
not evidence either way. Then report **"couldn't verify"** for that network instead of guessing, and ask the user to check those
in their app. Suggest one consistent fallback pattern (`get<name>`,
`<name>app`, `<name>hq`) if the exact handle is taken.

## Trademarks
Not legal advice, and say so. Give direct search links for the markets in the
PRD and let the user look; mention obvious conflicts you spot:
- United States: USPTO trademark search (tmsearch.uspto.gov)
- European Union: EUIPO eSearch / TMview (tmdn.org/tmview)
- Mexico: IMPI's MARCia search
- Worldwide: WIPO Global Brand Database (branddb.wipo.int)
A live mark in the same class (software, Nice class 9/42) is a reason to drop
the name before buying anything.
