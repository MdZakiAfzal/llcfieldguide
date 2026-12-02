# Launch plan: now → live → first month (updated December 3, 2026)

**Brand:** LLC Field Guide · **Domain:** llcfieldguide.me (free for year 1 via GitHub Student Pack → Namecheap) · **Hosting:** Cloudflare (free) · **Spend:** $0

**Go-live target: Monday, December 14, 2026** with about 25 substantial pages. **End of the first month (January 10, 2027):** about 75 pages.

## The content mix: states are one cluster out of seven

The keyword research (`02-keyword-research.md`) has seven clusters. State pages are the biggest by page count, but the topic clusters carry the highest value per page, especially the non-resident set (EIN without SSN, Form 5472, ITIN vs EIN, bank accounts). Those readers buy formation + registered agent + EIN as a bundle, and the competition is thin.

| Cluster | Pages | Built how |
|---|---|---|
| A. State formation guide `/llc/[state]/` | 1 per state | Programmatic from `src/data/states/*.json` |
| B. Annual report `/llc/[state]/annual-report/` | 1 per state | Same data, second template |
| C. Registered agent `/llc/[state]/registered-agent/` | 1 per state | Same data, third template |
| D. Comparisons `/compare/...` and "cheapest state" | ~10 | Data-driven pages plus a written verdict |
| E. Non-resident guides `/non-resident/...` | ~10 | Hand-written guides citing IRS and bank sources |
| F. Providers `/services/...` | ~6 | Public pricing only, dated. No invented experience |
| G. Tools `/tools/...` | 3–4 | Client-side, fed by the same JSON |

So one verified state = 3 pages, and the topic guides are written alongside the states, not after them.

## Phase 0: decisions and setup (now → Sunday, Dec 6)

| Who | Task |
|---|---|
| **You** | Pick the look (A, B or C on `design/brand-options.html`, or a mix) |
| **You** | Search USPTO for "LLC Field Guide" (free: tmsearch.uspto.gov). Then register **llcfieldguide.me** through the GitHub Student Pack → Namecheap offer (nc.me). Free, 1 year |
| **You** | Create free accounts: Cloudflare and GitHub (private repo for the code) |
| **You** | Decide what goes on the About page: your real name and photo (strongest trust signal for a money/legal topic and for affiliate approvals), or first name + a short bio |
| **Claude** | Apply the chosen look site-wide: one fixed theme (no automatic light/dark switching), logo, favicons, fonts, new home page (hero, state search, 50-state tile map, cards), redesigned state page, share images |
| **Claude** | Review and publish the 6 states being researched now: Florida, Texas, Nevada, California, New York, Georgia |

## Phase 1: build to launch (Mon Dec 7 → Sun Dec 13)

| Day | Claude builds | You do |
|---|---|---|
| Mon–Tue | Guide template (markdown guides with the same citation system), `/non-resident/` hub, `/guides/` index, contact page | Point the domain's nameservers to Cloudflare |
| Tue–Thu | 6 launch guides (below) with diagrams | Read every guide before it goes live (30–45 min each). This is a YMYL site, so you're the publisher |
| Fri | LLC cost calculator v1 (`/tools/llc-cost-calculator/`), "Cheapest state to form an LLC" (generated from verified data) | Write your About page text (Claude can draft it from your notes) |
| Sat–Sun | Deploy to Cloudflare on the real domain; final checks (links, speed, mobile, structured data) | Set up hello@llcfieldguide.me with Cloudflare Email Routing (free, forwards to your Gmail) |

**Launch set of guides** (all cite IRS or other official sources):
1. How to form a US LLC as a non-resident (pillar)
2. How to get an EIN without an SSN (Form SS-4 for foreign owners)
3. Form 5472 + pro forma 1120 for foreign-owned single-member LLCs (deadline, penalty)
4. ITIN vs EIN
5. Wyoming vs Delaware vs New Mexico LLC (data-driven)
6. Cheapest state to form an LLC (data-driven)

**Pages at launch (~25):** 9 state guides, 6 topic guides, 4 hubs (home, all states, non-resident, guides), 1 tool, 6 trust pages (about, how we verify, disclosure, not legal advice, privacy, contact).

## Launch day: Monday, Dec 14

- Site live on https://llcfieldguide.me over HTTPS
- Google Search Console + Bing Webmaster Tools verified; sitemap submitted
- Cloudflare Web Analytics on (free, no cookies, so no cookie banner needed)
- Request indexing for the home page, pillar guide and top state pages

## Phase 2: first month live (Dec 14 → Jan 10)

| Week | Content | Business |
|---|---|---|
| **1** (Dec 14–20) | Registered agent template (C) → 9 pages. Guides: "How much does a registered agent cost?", "Can I be my own registered agent?" | **Apply to affiliates** in this order: ZenBusiness, Northwest, doola, Firstbase, Registered Agents Inc. You fill in the applications (they need your personal and payout details) |
| **2** (Dec 21–27) | Annual report template (B) → 9 pages. "LLC annual fees by state" hub. Guide: opening a US bank account as a non-resident | Start community answers, 30 min/week (rules below) |
| **3** (Dec 28–Jan 3) | States batch: North Carolina, Pennsylvania, Ohio, Michigan, Illinois, New Jersey, Virginia, Washington, Arizona, Colorado (×3 pages each). January is peak season for new LLCs | Spot-check 2–3 of the new states yourself |
| **4** (Jan 4–10) | Comparisons: WY vs DE, WY vs NM, best state for non-residents. "Which state?" quiz. Downloadable fee dataset (CSV) as a link magnet. First Search Console review | Re-apply or follow up on pending affiliate programs; add approved links |

**End of month 1: ~75 pages** = 19 states × 3 + ~12 guides/comparisons + tools and hubs.

## Images (where they earn their place)

- **Own diagrams in the brand style (SVG):** step flows ("From abroad to a US LLC in 6 steps"), timelines (EIN by fax vs mail), "what you pay in year 1 vs year 2" bars. They're fast, sharp on every screen and unique to us
- **Charts generated from the data:** formation fee and yearly cost by state, rebuilt automatically when the data changes
- **Share images (1200×630)** for every page, generated at build with the logo and page title. These show up on WhatsApp, LinkedIn, X and Reddit
- **Free illustrations** (e.g. unDraw: free for commercial use, recolourable to the brand) only for hubs and empty states, never as filler
- **No** stock photos of handshakes or laptops, no state seals, flags or anything that looks official

## Promotion on a $0 budget (30–60 min/week from week 1 live)

1. **Helpful answers, not link drops:** r/LLC, r/smallbusiness, r/IndieHackers, r/digitalnomad, the Indie Hackers forum, Quora. Answer fully, link the official source and our page only where it adds something. Never post affiliate links in communities
2. **Linkable assets:** the all-states fee table, the calculator and the CSV dataset are what bloggers and journalists cite
3. **Expert-source platforms** (Qwoted, Featured.com): answer data-backed questions about fees and deadlines only. You're not a lawyer or CPA, so don't pose as one

## Realistic expectations

- **Month 1:** pages get indexed, impressions start, few clicks. Some affiliate programs may wait for traffic; re-apply at month 2–3
- **Months 2–4:** long-tail state and non-resident pages start ranking (positions 5–20). First commissions are possible but not guaranteed
- **Months 4–12:** compounding, if the data stays accurate and new states and guides keep coming

## Later (only if and when it makes sense)

- Transfer the domain to Cloudflare Registrar any time after day 60 and before the 1-year expiry (about $16.56/yr at Cloudflare's at-cost price, a third-party estimate). Turn off auto-renew at Namecheap first
- Buy llcfieldguide.com (~$10/yr, unregistered as of Dec 3, 2026) once the site earns, and point it at the .me
- First-hand experience: form a real New Mexico LLC and document it with screenshots. It costs money, so only once there's revenue

## Maintenance (~1–2 h/week after month 1)

- **Re-verification:** pages flip to "Re-verification due" after 180 days. Many states change fees on January 1 or July 1, so check those first
- **Monthly price check** on provider pricing
- **Search Console monthly:** add an FAQ or section for any query a page gets impressions for but doesn't answer
