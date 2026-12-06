# Status and next steps

**Last updated: December 7, 2026.** Update this file at the end of every working session:
- change the date;
- add what you did to the log at the bottom;
- rewrite "Next up" and "Waiting on the owner".

How to do each routine: `08-operations.md`. Rules: `AGENTS.md`.

## The site today

- **Live** at https://llcfieldguide.me since December 3, 2026. **112 URLs** in the sitemap.
- **27 verified states**, 3 pages each (formation guide, annual report, registered agent): Arizona, California, Colorado, Delaware, Florida, Georgia, Illinois, Indiana, Maryland, Massachusetts, Michigan, Minnesota, Missouri, Nevada, New Jersey, New Mexico, New York, North Carolina, Ohio, Pennsylvania, South Carolina, Tennessee, Texas, Virginia, Washington, Wisconsin and Wyoming.
- **8 guides:**
  - six for non-resident founders: forming a US LLC (the pillar), EIN without an SSN, ITIN vs EIN, Form 5472, a US bank account, the best state for non-residents;
  - two general: what a registered agent is, what a registered agent costs.
- **Formation services:** `/services/`, plus pages for Bizee, Northwest, ZenBusiness, LegalZoom, doola and Firstbase. Published prices only, cited, read Dec 3–4, 2026.
- **Also:** 4 state comparisons, the cheapest-states ranking, the LLC cost calculator, hubs and trust pages (about, methodology, disclosure, disclaimer, privacy, terms).
- **Money:** no affiliate program is active yet, and the newsletter isn't set up. All affiliate plumbing is built; see `08-operations.md`, "When an affiliate program approves us".
- **Quality:** Lighthouse on Dec 4, 2026 gave performance 98–100, and 100 for accessibility, best practices and SEO.

## Next up, in order

1. **Indexing: done (Dec 5).** Every live URL is indexed by Google or in its priority crawl queue, and all 112 were submitted to Bing.
   - Check again around Dec 12: inspect the 10 pages requested on Dec 5 (list below). Request again only if one is still "unknown to Google".
   - From now on, new pages get indexed with the routine in `08-operations.md`.
2. **Newsletter.** The owner first, then an agent.
   - **Owner:** create a free Kit account with `hello@llcfieldguide.me`. Don't use the existing Kit account, which belongs to another site. Tell the agent when it exists.
   - **Agent:** build a sign-up form in the site's style, with double opt-in. Place it in the footer, at the end of guides and on annual report pages, where a deadline reminder fits naturally.
   - **Agent:** add a newsletter section to the privacy page.
   - **Agent:** set up Kit's sender-domain DNS records and a DMARC record. **Show them to the owner before adding them.**
   - **Agent:** draft the first issue: a monthly "LLC deadlines and fee changes" email.
   - Lead magnet idea (`01-affiliate-programs.md`): an LLC compliance calendar with annual report reminders.
3. **Affiliate applications.** The owner fills these in, because they need personal and payout details. This is the main thing between the site and revenue.
   - Order (`01-affiliate-programs.md`): ZenBusiness (Awin), Northwest (Awin or direct), doola (PartnerStack), Firstbase (PartnerStack), then Registered Agents Inc and Zenind (Awin).
   - The site already meets the bar those programs look for: real pages, About, disclosure and privacy.
4. **New content: 2 pieces a week,** from the queue below. The owner reads each one before it goes live.
   - **This week (Dec 4–10): ZenBusiness vs LegalZoom and Alabama,** chosen by the owner on Dec 4. Both are drafts on the dev server, waiting for the owner to read them. Next week's two start only after these are live.

## Content queue (proposed, the owner can reorder)

From `02-keyword-research.md`. ">100" means more than 100 US searches a month (Ahrefs' bucket). "Easy" is Ahrefs' difficulty label.

| # | Piece | Why | Notes |
|---|---|---|---|
| 1 | ZenBusiness vs LegalZoom | ">100, Easy"; buyers comparing two services | **Draft, Dec 4.** F2 template built |
| 2 | Alabama (state, 3 pages) | "how much does an llc cost in alabama": ">100, Easy" | **Draft, Dec 4. Checks done Dec 5:** waiting for the owner to read it |
| 3 | ZenBusiness vs Northwest | ">100, Easy"; registered agent buyers | Reuses the F2 template: only a new entry in `service-comparisons.ts` |
| 4 | Louisiana (state) | On the P2 state list | |
| 5 | US address for your LLC (non-resident) | Commercial: mail and virtual address services | Cite each service's own terms |
| 6 | Kentucky or Oregon (state) | Autocomplete ("how to form an llc in kentucky"); "oregon llc filing fee" | |
| 7 | "Which state?" quiz (tool) | P2; uses the verified data | |

## Waiting on the owner

- [ ] **Read the draft Alabama pages:** http://localhost:4321/llc/alabama/, `/llc/alabama/annual-report/` and `/llc/alabama/registered-agent/`.
- [ ] **Read the draft ZenBusiness vs LegalZoom page** at http://localhost:4321/compare/zenbusiness-vs-legalzoom/ (start the dev server with `npx astro dev --background` if it isn't running).
- [ ] **Create the Kit account** with `hello@llcfieldguide.me` (newsletter, above).
- [ ] **Apply to affiliate programs** (above).
- [ ] **Read the pages published on Dec 4:**
  - `/services/` and the six service pages;
  - the guide changes: new figures and shorter openings in all 8 guides.
- [ ] Send a test email to hello@llcfieldguide.me from another address and check it arrives.
- [ ] Free trademark search for "LLC Field Guide" at https://tmsearch.uspto.gov/ (live marks in classes 35, 36 or 41).
- [ ] Optional: delete the GitHub repo `MdZakiAfzal.github.io` that the nc.me sign-up created, or its `CNAME` file. It still redirects `mdzakiafzal.github.io` to this domain. Phones on some mobile carriers showed a "not secure" warning on Dec 4 because the carrier's DNS still pointed there; that clears on its own.
- [ ] Optional: a photo for the About page.

## Search Console: December 6, 2026 read (data for Dec 2–4)

- **Totals:** 89 impressions, 1 click, average position 51.1.
- **By day:** Dec 3 had 8 impressions (position 28); Dec 4 had 81 (position 53.4). The average fell because Google started showing state pages for broad searches, not because anything dropped.
- **Pages already in the top 10:**
  - `/llc/arizona/`: position 2.5, and the first click;
  - `/non-resident/ein-without-ssn/`: position 7;
  - `/llc/delaware/registered-agent/`: position 8.5.
- **Queries:** 48 different ones.
  - 3 are in the top 10: "ssn" (6.3), "how to check my itin status online" (9), and a New Mexico LLC lookup (2).
  - 6 are at positions 11–50, for example "virginia registered agent" (31) and "annual report arizona" (48).
  - 39 are at positions 51–100. These are broad searches such as "registered agent" (70), "delaware llc" (95) and "llc new york" (59).
- **Biggest drag:** `/guides/what-is-a-registered-agent/`, with 12 impressions at position 67.5 for "registered agent" searches. Big sites hold that term, and we don't expect to rank for it soon.
- **The owner asked on Dec 6 whether we chose the wrong niche.** Answer: too early to tell. Judge it at the checkpoint below, not on the average position.
- **Niche checkpoint: early March 2027, about 90 days live.** Look at the last 4 weeks against the 4 before.
  - **Good:** impressions rising, and a fair share of the state annual-report and registered-agent pages and the non-resident guides reaching positions 1–20.
  - **Worry:** impressions flat for 6–8 weeks, or those long-tail pages still past position 50.

## Search Console: first data (December 5, 2026)

The Performance report covers Dec 2–3 only, because Search Console runs about two days behind:
- **8 impressions, 0 clicks, average position 28.**
- **Queries:** "ssn" (3 impressions, position 6.3), "how to check my itin status online" (1, position 9), "start llc wyoming" (1, position 90).
- **Pages:** `/non-resident/ein-without-ssn/` (4 impressions, position 7), `/non-resident/form-us-llc/` (1, position 4), home (1, position 6), `/llc/wyoming/` (1, position 90), `/non-resident/best-state-non-resident/` (1, position 96).
- **Indexing → Pages report:** still "Processing data".
- **Too early to act on.** Review weekly. Make content changes only once a page has a few weeks of impressions.
- **Watch:** "how to check my itin status online" found the EIN guide at position 9. If more ITIN-status searches show up, consider a short section or guide on checking ITIN status (IRS sources only).

## Indexing status (December 5, 2026)

**Google:**
- **Requested on Dec 5 (10, today's quota):**
  - `/llc/massachusetts/`, `/llc/massachusetts/annual-report/`, `/llc/massachusetts/registered-agent/`
  - `/llc/new-jersey/`, `/llc/tennessee/`
  - `/llc/minnesota/annual-report/`, `/llc/minnesota/registered-agent/`
  - `/llc/missouri/annual-report/`, `/llc/north-carolina/annual-report/`, `/llc/new-mexico/annual-report/`
- **Already indexed:** every other annual report and registered agent page checked on Dec 5, plus `/services/` and `/services/zenbusiness/`. The services pages were found from the sitemap within a day.

**Bing:** the last 12 URLs were submitted on Dec 5 ("Success: 12 URLs submitted"), so all 112 are submitted.

## Indexing status (December 4, 2026, superseded above)

**Google** (URL inspection, 85 of 112 pages checked before the daily inspection cap):
- **77 indexed already,** found through the sitemap without requests.
- **Not yet known to Google. Request these first:**
  - `/llc/massachusetts/`, `/llc/massachusetts/annual-report/`, `/llc/massachusetts/registered-agent/`
  - `/llc/new-jersey/`
  - `/llc/tennessee/`
  - `/llc/minnesota/annual-report/`, `/llc/minnesota/registered-agent/`
  - `/llc/missouri/annual-report/`
- **Not checked yet:**
  - the annual report and registered agent pages of New Mexico, New York, North Carolina, Ohio, Pennsylvania, South Carolina, Texas, Virginia, Washington and Wisconsin;
  - `/llc/tennessee/registered-agent/` and `/llc/wyoming/registered-agent/`.
- **Indexing requested so far** (Dec 3): home, `/llc/`, `/llc/cheapest-states/`, `/non-resident/form-us-llc/`, `/llc/wyoming/`, `/llc/delaware/`, `/non-resident/ein-without-ssn/`, `/non-resident/form-5472/`, `/non-resident/best-state-non-resident/`, `/non-resident/itin-vs-ein/`, `/compare/wyoming-vs-delaware-vs-new-mexico-llc/`.

**Bing:**
- `sitemap-0.xml`: 112 URLs discovered, status Success.
- **URL Submission:** 100 pages submitted on Dec 4. **Still to submit (12):**
  - `/about/`, `/compare/` and its four state comparisons;
  - `/disclaimer/`, `/disclosure/`, `/guides/`, `/methodology/`, `/non-resident/`, `/tools/`.
- IndexNow received every URL on Dec 3 and 4.

## Owner decisions (keep these; they explain why things are the way they are)

| Date | Decision |
|---|---|
| Dec 3, 2026 | Brand direction C, "Editorial" (`05-brand.md`) |
| Dec 3, 2026 | Email through Cloudflare Email Routing, not Zoho (Zoho's free plan allows one domain, already used) |
| Dec 3, 2026 | The GitHub repo is public |
| Dec 4, 2026 | Affiliate disclosure: one short line, only on pages that contain affiliate links. The legal wording lives in the footer, the source list and `/disclosure/` |
| Dec 4, 2026 | **Publish 2 new pieces a week**, not 10–15; the owner reads each first |
| Dec 4, 2026 | Index everything first, then set up the newsletter |
| Dec 4, 2026 | Newsletter on a separate free Kit account under hello@llcfieldguide.me |
| Dec 4, 2026 | Everything we do is documented in the repo so any AI agent can continue (`AGENTS.md`) |

## Log

### December 7, 2026
- The owner saw 75% "poor" LCP in Cloudflare Web Analytics. Checked it:
  - 7 of 9 page views were automated Linux desktop Chrome with no referrer;
  - live Lighthouse on mobile: home 1.8 s, `/guides/` 1.9 s (good).
- Tested inlining the stylesheet and rejected it: the gain was small and pages got heavier.
- Notes are in `08-operations.md` under "Page speed: reading the numbers". No site changes.

### December 6, 2026
- Read Search Console again (data for Dec 2–4) after the owner asked whether an average position around 60 means we chose the wrong niche. Recorded the breakdown and a March 2027 checkpoint under "Search Console: December 6, 2026 read". No site changes.

### December 4, 2026 (evening)
- Owner chose this week's two pieces: ZenBusiness vs LegalZoom, and Alabama.
- Built the provider-vs-provider template (F2): `/compare/<a>-vs-<b>/` from `services.ts` plus `service-comparisons.ts`. ZenBusiness vs LegalZoom is a draft.
- Re-read both companies' pricing pages for it. ZenBusiness's plans page contradicts itself on the registered agent:
  - its price table and most answers say $199 a year;
  - one FAQ answer says "$99 for the first year, then renews at $199 a year".

  We use $199 and note the $99 answer on `/services/zenbusiness/`. Re-check this at the monthly price check.
- Draft states now build on the dev server (badge "Draft", noindex), like draft guides, so the owner can read a new state before it goes live.
- **Alabama built as a draft:** `src/data/states/alabama.json`, with quotes in `research/alabama.md`. The lead re-checked every fee and tax rule against the official files.
  - Alabama requires a name reservation before filing. A new `nameReservation.required` field adds it to the fee to form, so Alabama shows **$225**: $200 filing plus the $25 reservation.
  - Alabama has no annual report for LLCs. Its business privilege tax applies only when it comes to more than $100.
- **Dec 5: Alabama checks done.** The statute says an owner can be the agent only if they live in Alabama (page updated, statute cited). The business search host doesn't load outside the US, so the page links to the SOS records page instead.
- *(Done Dec 5)* Before publishing Alabama, an agent with browser access must:
  - read Code of Alabama §10A-1-5.31 on alaleg.gov to confirm the "be your own agent" condition. The site's data feed refuses automated requests, so we don't use it.
  - check that the business search link (arc-sos.state.al.us) loads.
  - Details are at the end of `research/alabama.md`.
- **Template fixes, live:** "an Arizona/Illinois/Indiana/Ohio street address" (was "a"); no double period after processing times; the `/llc/` table column now reads "Fee to form".

### December 4, 2026
- **Formation services pages:** `/services/` and six company pages, every price cited to the company's own page.
- **Guides:**
  - a figure in each guide (HTML/CSS, `src/lib/figures.ts`);
  - shorter openings that no longer repeat the summary and key points;
  - provider names linked.
- **Layout:**
  - taller home hero;
  - unboxed key points, with no rule above them;
  - grey citations;
  - shorter breadcrumbs;
  - no repeated numbers in state quick facts;
  - the disclosure only where affiliate links exist.
- **Sitemap:** each URL's `<lastmod>` comes from its last-verified date.
- **Indexing:**
  - Google URL inspection of 85 pages; the cap was hit, so no requests that day;
  - Bing sitemap-0 submitted, plus 100 URLs.
- **Lighthouse:** accessibility fixes, so every tested page scores 100.
  - underlined footer links;
  - map tile contrast and link names;
  - valid stat lists.
- **Docs:** `AGENTS.md` became the start-here file; added `08-operations.md`, this status file and `research/`.

### December 3, 2026: launch
- **Domain:** llcfieldguide.me registered free through the GitHub Student Pack (Namecheap), expires Dec 3, 2027. WithheldForPrivacy on, auto-renew off.
- **Cloudflare zone** on the Free plan. Nameservers `aaden.ns.cloudflare.com` and `kristina.ns.cloudflare.com`.
- **Cloudflare Pages** project `llcfieldguide`, connected to GitHub, auto-deploying `main`.
  - Custom domains apex and www; www sends a 301 to the apex.
  - HTTP redirects to HTTPS.
- **Email Routing:** hello@ goes to the owner's Gmail.
  - To reply *as* hello@ later: Gmail → "Send mail as" with an app password, and add `include:_spf.google.com` to SPF.
- **Cloudflare Web Analytics** on, without cookies.
- **Search engines:**
  - Google Search Console verified by DNS TXT; sitemap submitted; 11 indexing requests, until the 12th hit "Quota exceeded";
  - Bing Webmaster Tools verified by meta tag;
  - IndexNow set up, and the first run sent 105 URLs (202 Accepted).

## Later

- Transfer the domain to Cloudflare Registrar any time after day 60 and before the Dec 3, 2027 expiry. Turn off auto-renew at Namecheap first.
- Buy llcfieldguide.com (about $10 a year) once the site earns, and point it at the .me.
- First-hand experience: form a real New Mexico LLC and document it. It costs money, so only once there's revenue.
