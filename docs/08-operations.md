# How we work: routines and accounts

Step-by-step for everything we do repeatedly. The rules behind these steps are in `AGENTS.md`. What's due next is in `07-status.md`. When you find a better way, a new limit or a gotcha, write it here.

## Accounts and services

The owner owns and signs in to all of these. No passwords or private keys go in this repo. The IndexNow key is public by design.

| What | Where | Notes |
|---|---|---|
| Code | GitHub `MdZakiAfzal/llcfieldguide` (public) | `main` is production |
| Hosting | Cloudflare Pages project `llcfieldguide` | Deploys every push to `main` in about a minute. Build `npm run build`, output `dist`, Node from `.node-version` |
| DNS | Cloudflare zone `llcfieldguide.me` (Free plan) | Holds the Pages records, the Email Routing MX/SPF/DKIM records and Google's `google-site-verification` TXT record. Don't remove any of them. **Show any change to the owner and wait for an OK** |
| Domain | Namecheap, free year through the GitHub Student Pack (nc.me) | Expires **Dec 3, 2027**, auto-renew off. Plan: transfer to Cloudflare Registrar after day 60, before expiry |
| www → apex | Cloudflare Redirect Rule "Redirect from WWW to root" | 301, keeps the path and query string |
| Email | Cloudflare Email Routing | `hello@llcfieldguide.me` forwards to the owner's Gmail. Catch-all off |
| Analytics | Cloudflare Web Analytics | No cookies, so no cookie banner. The privacy page describes it |
| Google | Search Console, domain property `llcfieldguide.me` | Verified by the DNS TXT record |
| Bing | Bing Webmaster Tools, in the owner's existing account | That account also holds another of the owner's sites: don't touch it. Verified by the `msvalidate.01` meta tag in `src/layouts/Base.astro` (keep it) |
| IndexNow | Key file `public/147e1615ba3a8e31dfa7579b81b04772.txt` | `npm run indexnow` (below) |
| Newsletter | Kit, **planned** | A separate free Kit account under `hello@llcfieldguide.me`. The owner's existing Kit account belongs to a different site. Kit allows one custom domain per account and recommends one account per audience |
| Affiliates | Awin, PartnerStack, Impact | Not joined yet. The owner applies (personal and payout details). Order: `01-affiliate-programs.md` |

## Publishing a new piece (state or guide)

Pace: **2 new pieces a week**. A new state counts as one piece.

1. **Pick** the next item from the content queue in `07-status.md`.
2. **Research** from official sources only.
   - Save the exact quote for every fact in `research/<slug>.md`, with the URL and the date you read it.
   - That folder is committed but not published, so whoever re-verifies the page can check each fact quickly.
   - If a site blocks you, note it and ask (see "Research access" below).
3. **Build it as a draft.**
   - A state: README, "Adding or re-verifying a state", with `"status": "draft"`.
   - A guide: `06-guide-format.md`, with `status: draft`.
   - A service comparison: an entry in `src/data/service-comparisons.ts` with `status: 'draft'` (facts come from `src/data/services.ts`).
   - Drafts of every kind build only on the dev server, with a "Draft" badge and `noindex`. Production builds skip them.
4. **Check it yourself.**
   - Every number is cited.
   - For a state, run `npm run data:checklist <slug>` and tick each line against its URL.
   - `npm run build` and `npm run check:links` both pass.
   - Look at the page at phone width (390px) and desktop width (1280px).
5. **The owner reads it.** Give them the exact pages:
   - start the dev server with `astro dev --background`;
   - send the links, e.g. `http://localhost:4321/llc/<slug>/` (plus `annual-report/` and `registered-agent/`) or `http://localhost:4321/compare/<slug>/`.

   Wait for their OK and apply their edits.
6. **Publish.**
   - Set `verified` and today's date in `lastVerified`.
   - Commit, then push to `main`.
7. **Get it indexed** once the deploy is live (about a minute):
   - run `npm run indexnow -- /new/path/ /other/new/path/`;
   - Google Search Console: inspect the URL, then "Request indexing";
   - Bing Webmaster Tools: URL Submission.
8. **Record it** in `07-status.md`: what went live, on what date, and whether indexing was requested.

## Indexing (Google and Bing)

**Google** finds pages through the sitemap (`/sitemap-index.xml`, submitted Dec 3, 2026). Most pages were indexed within a day or two without any request. Use requests for new pages, important changes and pages Google hasn't found.

- **Limits:**
  - about **10 "Request indexing" a day** for the property;
  - a **separate daily cap on URL inspections**, which we hit after about 85 on Dec 4, 2026.

  So request indexing for a page while you're inspecting it. Don't inspect everything first and request afterwards.
- **Which Google account:** in the owner's Chrome, the property is on the second signed-in Google account. The default account gets "you don't have access to this property", so open Search Console links with `/u/1/` in the path or `&authuser=1` at the end.
- **Reading average position:** it's a mean over every impression, weighted by impressions. As Google starts showing a new site for broad searches (positions 50–100), the average gets worse even when no page has dropped. Read positions per query and per page instead.
- **To inspect a URL**, type it into the search bar at the top of Search Console. Direct inspect links with an `id=` parameter returned a 404.
- **When you inspect many URLs in a row,** confirm each result shows the URL you typed. If the search box didn't take the new URL, the previous result stays on screen and looks the same.
- **A request takes about 40 seconds:** Google runs a live test before it shows "Indexing requested".
- **Pages report** (Indexing → Pages) shows what's indexed and why the rest isn't. It lags a few days behind URL inspection.
- **Sitemap dates:** each page's `<lastmod>` comes from its `lastVerified` or `checked` date (`astro.config.mjs`). Change those dates only when you've actually re-checked the facts.

**Bing** (its index also feeds DuckDuckGo and Yahoo):

- **URL Submission:** 100 URLs a day.
- **Sitemap:** Bing didn't open the sitemap index, so `https://llcfieldguide.me/sitemap-0.xml` is submitted directly. If Astro ever splits the sitemap (`sitemap-1.xml`), submit the new file too.

**IndexNow** sends URLs to Bing, Yandex, Seznam, Naver and Yep in one request. Google doesn't use it.

- Use `npm run indexnow` for every URL in the sitemap, or `npm run indexnow -- /path/ …` for a few.
- Run it after publishing or changing pages.

## Changing facts on a live page

- **State facts:** edit `src/data/states/<slug>.json`.
  - Update the source's `accessed` date.
  - Add a `changes` entry (date, summary, `src`) so the "What changed" box shows it.
  - Set `lastVerified` only if you re-checked the whole file.
- **Service prices:** edit `src/data/services.ts` and set that service's `checked` date.
  - The registered agent prices in `src/content/guides/registered-agent-cost.md` come from the same pages, so check both.
- **Guides:** edit the markdown and its `sources` `accessed` dates. Update `lastVerified` after a full re-check.
- **Afterwards:** build, check links, push, then run `npm run indexnow -- <changed paths>`.

## Page speed: reading the numbers

- **Cloudflare Web Analytics → Web vitals is not a page-speed score while traffic is tiny.**
  - It records every browser that runs its beacon, including automated headless Chrome on servers that its bot filter misses.
  - On Dec 7, 2026, 7 of the 9 page views in 24 hours came from desktop Chrome on Linux, with no referrer, from 6 different countries. Their first paint took about 8 seconds, so the dashboard showed 75% "poor" LCP.
  - The one Windows visitor's page loaded in 1.7 seconds.
  - To see people only, add the filter "Operating system is not Linux". Judge field data only once there are hundreds of real visits.
- **Check speed with Lighthouse on the live page** (mobile, slow-4G simulation; command under "Before every push").
  - Dec 7, 2026 results: home LCP 1.8 s (score 99); `/guides/` LCP 1.9 s (score 98).
  - Google counts LCP under 2.5 s as good.
- **What Google uses for ranking** is real Chrome users' data (the Chrome UX Report, shown in Search Console → Core Web Vitals), once a site has enough traffic. It ignores Cloudflare's numbers.
- **Tried and rejected on Dec 7, 2026: inlining the stylesheet** (`build.inlineStylesheets: 'always'`).
  - Lighthouse LCP went from 1.4 to 1.2 s on `/guides/`, with no change on the home page or a state page.
  - Every page got about 8 KB heavier (gzipped), and the stylesheet would no longer be cached between pages. Not worth it.
  - The page weight is already small: one 8 KB stylesheet and two preloaded fonts with `font-display: swap`.

## Every month

- **Service prices:** re-read each company's own pricing pages, for both `/services/` and the registered agent cost guide.
  - Check Firstbase first: on Dec 4, 2026 it showed "$99" against a crossed-out "$399" and a "Formation is on us" offer.
  - Use list prices, not promotions.
- **Search Console:**
  - Indexing → Pages: fix anything "Crawled, currently not indexed" or with errors.
  - Performance: find queries with impressions that a page doesn't answer yet, and add a section or FAQ.
- **`npm run data:stale`:** see which states are getting old.

## Twice a year

- **Re-verify states:** a page flips to "Re-verification due" 180 days after its `lastVerified`. Many states change fees on **January 1** or **July 1**, so re-check soon after those dates.
- **Re-verify guides:** IRS and FinCEN rules (BOI reporting especially) change. Read each source again.

## When an affiliate program approves us

1. **Add the link:** the owner sends the tracking URL, and you paste it into that provider's `affiliateUrl` in `src/data/providers.json`. Also set `network` and `since`.
2. **Build and push.** That alone:
   - writes `public/_redirects`, so `/go/<id>/` sends visitors to the affiliate URL (`scripts/redirects.mjs`);
   - turns that provider's links in guides and service pages into `/go/<id>/` links, with `rel="sponsored nofollow noopener"` (`src/lib/affiliate.ts`);
   - shows the one-line disclosure on every page with such a link (`Disclosure.astro`);
   - adds the program to `/disclosure/`.
3. **Check the program's own rules:**
   - **Bizee** wants to pre-approve written material about Bizee, so send them `/services/bizee/`.
   - **Wise and Mercury** ban paid search without consent.
   - **Never post affiliate links in Reddit or other communities.**
4. **Record it** in `07-status.md`.

## Before every push

1. `npm run build`. It fails on invalid state data, unknown citation ids or unknown figure ids.
2. `npm run check:links`. It checks every internal link and in-page anchor in `dist/`.
3. Look at what changed at phone and desktop widths.
4. Follow the accessibility rules in `05-brand.md`. Optional: Lighthouse, with `npx lighthouse@12 <url> --chrome-flags="--headless=new" --view` (add `--preset=desktop` for desktop).
   - Dec 4, 2026 scores: performance 98–100, and 100 for accessibility, best practices and SEO.
   - Cloudflare's analytics script always shows up under "cache lifetimes" and "legacy JavaScript". That file is Cloudflare's, so ignore those two.

## Using the owner's browser

Some work has to happen in dashboards: Search Console, Bing Webmaster Tools, Cloudflare and affiliate networks. Browser tools such as Claude in Chrome act in the owner's real browser, signed in as them.

- Open your own tab, and close it when you're done. Don't use the owner's other tabs unless they ask.
- The owner signs in. Agents never type passwords and never approve sign-in or app-access prompts.
- Anything outward-facing in a dashboard needs the owner's OK first: DNS records, settings, submitting forms.
  - Requesting indexing and submitting URLs are routine and already approved.

## Research access

- **Blocked state sites:** Virginia, Illinois and Arizona block visitors from outside the US.
  - Their figures rest on recent archived copies of the official pages (the method is described on `/methodology/`). The capture dates weren't saved in the repo.
  - Re-check them from a US connection when possible, and save the quotes in `research/<slug>.md`.
- **Blocked company sites:** some sites show bot checks (Northwest uses Cloudflare's).
  - Read them in the owner's browser with permission.
  - Don't disguise automated tools, for example by faking the browser's user agent.
- **Record every source** in the page's `sources` with its `accessed` date. A source we couldn't open doesn't get cited.
