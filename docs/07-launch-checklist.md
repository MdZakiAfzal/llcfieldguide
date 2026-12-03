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

- [x] Google Search Console: domain property `llcfieldguide.me`, verified by the DNS TXT record (`google-site-verification=…`, keep it in Cloudflare DNS or verification is lost). Sitemap `https://llcfieldguide.me/sitemap-index.xml` submitted (status: Success). Indexing requested on Dec 3, 2026 for: home, `/llc/`, `/llc/cheapest-states/`, `/non-resident/form-us-llc/`, `/llc/wyoming/`, `/llc/delaware/`.
- [ ] **You**: Bing Webmaster Tools (https://www.bing.com/webmasters) → sign in → *Import from Google Search Console*. This also covers DuckDuckGo and Yahoo, which use Bing's index.
- [ ] **You**: free trademark search for "LLC Field Guide" at https://tmsearch.uspto.gov/ (look for live marks in classes 35, 36 or 41).
- [ ] Send a test email to hello@llcfieldguide.me from a different address and check it arrives.
- [ ] Optional: a DMARC record (Cloudflare → Email → DMARC Management can create it).
- [ ] In about a week: Search Console → *Pages* to see what's indexed, and *URL inspection* → *Request indexing* for a few more state guides (Google allows a limited number of requests each day).

## After launch

- Affiliate applications (week 1): see `01-affiliate-programs.md` for the order. You fill them in, since they need your personal and payout details.
- Domain transfer to Cloudflare Registrar: any time after day 60 and before the 1-year expiry.
- Lighthouse / PageSpeed Insights on the live domain: https://pagespeed.web.dev/
