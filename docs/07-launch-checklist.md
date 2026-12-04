# Launch checklist

Nothing here costs money. Steps marked **You** need your accounts.

## Done (December 3, 2026)

- [x] Domain **llcfieldguide.me** registered free through the GitHub Student Pack (Namecheap). Expires Dec 3, 2027. WithheldForPrivacy on, auto-renew off.
- [x] Cloudflare zone on the Free plan. Nameservers at Namecheap: `aaden.ns.cloudflare.com`, `kristina.ns.cloudflare.com`.
- [x] Cloudflare Pages project `llcfieldguide` connected to the GitHub repo. Build command `npm run build`, output `dist`, Node from `.node-version`. Every push to `main` deploys automatically. The Cloudflare Workers and Pages GitHub app has access to this repo.
- [x] Custom domains `llcfieldguide.me` and `www.llcfieldguide.me`. HTTP redirects to HTTPS. A Redirect Rule ("Redirect from WWW to root") sends www to the apex with a 301, keeping the path and query string.
- [x] Email: Cloudflare Email Routing. `hello@llcfieldguide.me` forwards to the owner's Gmail. Catch-all is off (other addresses are dropped). MX, SPF and DKIM records are managed by Email Routing.
  - We chose this over Zoho because Zoho's free plan allows one domain per account, and that account already uses it for another site.
  - Optional: to reply *as* hello@, add it in Gmail → Settings → Accounts → "Send mail as", using Gmail's SMTP with a Google app password. Then add `include:_spf.google.com` to the SPF record.
- [x] Cloudflare Web Analytics with automatic setup (no cookies). The privacy page describes it.
- [x] `SITE.email` set; the About, Terms and Privacy pages show it.

## Next

- [x] Google Search Console: domain property `llcfieldguide.me`, verified by the DNS TXT record (`google-site-verification=…`, keep it in Cloudflare DNS or verification is lost). Sitemap `https://llcfieldguide.me/sitemap-index.xml` submitted (status: Success). Indexing requested on Dec 3, 2026 for 11 URLs: home, `/llc/`, `/llc/cheapest-states/`, `/non-resident/form-us-llc/`, `/llc/wyoming/`, `/llc/delaware/`, `/non-resident/ein-without-ssn/`, `/non-resident/form-5472/`, `/non-resident/best-state-non-resident/`, `/non-resident/itin-vs-ein/`, `/compare/wyoming-vs-delaware-vs-new-mexico-llc/`. The 12th hit Google's daily quota ("Quota exceeded"). There is no bulk option: the sitemap is how Google finds the rest.
- [x] Bing Webmaster Tools: site added to the owner's existing account (Dec 3, 2026), verified by the `msvalidate.01` meta tag in `src/layouts/Base.astro` (keep it). Sitemap submitted. Bing's index also feeds DuckDuckGo and Yahoo.
- [x] IndexNow: key file `public/<key>.txt`; `npm run indexnow` sends every sitemap URL (or `npm run indexnow -- /path/ …` for a few) to Bing, Yandex, Seznam, Naver and Yep in one request. First run Dec 3, 2026: 105 URLs, 202 Accepted. Run it after publishing new or changed pages. Google doesn't use IndexNow.
- [ ] Optional cleanup, **you**: the nc.me sign-up created a GitHub Pages repo `MdZakiAfzal.github.io` with a `CNAME` file for llcfieldguide.me. DNS no longer points there, so it serves nothing useful; delete the repo or its `CNAME` file in GitHub so `mdzakiafzal.github.io` stops redirecting to this domain.
- [ ] **You**: free trademark search for "LLC Field Guide" at https://tmsearch.uspto.gov/ (look for live marks in classes 35, 36 or 41).
- [ ] Send a test email to hello@llcfieldguide.me from a different address and check it arrives.
- [ ] Optional: a DMARC record (Cloudflare → Email → DMARC Management can create it).
- [ ] In about a week: Search Console → *Pages* to see what's indexed, and *URL inspection* → *Request indexing* for the remaining guides and state pages, about 10 a day (that's Google's daily quota). Next in line: `/llc/florida/`, `/llc/texas/`, `/llc/california/`, `/llc/new-york/`, `/non-resident/us-bank-account/`, `/guides/what-is-a-registered-agent/`, `/guides/registered-agent-cost/`.

## Indexing status (December 4, 2026)

**Google** (URL inspection, 85 of 112 pages checked before the daily inspection quota ran out):
- 77 indexed already, found through the sitemap without requests.
- Not yet known to Google, request these first on Dec 5: `/llc/massachusetts/`, `/llc/massachusetts/annual-report/`, `/llc/massachusetts/registered-agent/`, `/llc/new-jersey/`, `/llc/tennessee/`, `/llc/minnesota/annual-report/`, `/llc/minnesota/registered-agent/`, `/llc/missouri/annual-report/`.
- Not checked yet: the annual-report and registered-agent pages of New Mexico, New York, North Carolina, Ohio, Pennsylvania, South Carolina, Texas, Virginia, Washington and Wisconsin, plus `/llc/tennessee/registered-agent/` and `/llc/wyoming/registered-agent/`.
- Limits: about 10 "Request indexing" a day, and a separate daily cap on URL inspections (hit after about 85). Request as you inspect, not after.
- The sitemap now carries `<lastmod>` dates from each page's last check.

**Bing**:
- `sitemap-0.xml` submitted directly (Bing hadn't expanded the sitemap index): 112 URLs discovered, status Success.
- URL Submission (100 a day): 100 pages submitted Dec 4. Submit the other 12 on Dec 5: `/about/`, `/compare/` and its four state comparisons, `/disclaimer/`, `/disclosure/`, `/guides/`, `/methodology/`, `/non-resident/`, `/tools/`.
- IndexNow already received every URL on Dec 3 and 4.

## Formation services pages (built December 4, 2026)

- `/services/` compares six services (Bizee, Northwest, ZenBusiness, LegalZoom, doola, Firstbase) on year 1 and every year after, registered agent included; `/services/<id>/` has each one's plans, renewals and what it says about non-US founders. Data: `src/data/services.ts`, every figure cited to the company's own page, read on Dec 4, 2026 (two registered agent prices from Dec 3).
- Provider links on these pages, in the registered agent cost guide and in the bank guide turn into `/go/<id>/` affiliate links as soon as `affiliateUrl` is set in `src/data/providers.json`. The one-line disclosure then appears on those pages automatically.
- **Re-check prices monthly** and whenever a provider runs a promotion; list prices are used, promotions aren't. Firstbase showed "$99" against a crossed-out "$399" plus an offer "Formation is on us"; re-check that first.
- **Bizee's affiliate terms** say written material about Bizee needs its pre-approval once you're an affiliate. If you join Bizee, send them `/services/bizee/` for approval.

## After launch

- Affiliate applications (week 1): see `01-affiliate-programs.md` for the order. You fill them in, since they need your personal and payout details.
- Domain transfer to Cloudflare Registrar: any time after day 60 and before the 1-year expiry.
- Lighthouse / PageSpeed Insights on the live domain: https://pagespeed.web.dev/
