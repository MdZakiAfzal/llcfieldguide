# Launch weekend checklist

Do these in order. Nothing here costs money. Steps marked **You** need your accounts; Claude can do the rest once they exist.

## 1. Before registering (10 min)

- [ ] **You**: free trademark search for "LLC Field Guide" at https://tmsearch.uspto.gov/ (look for live marks in classes 35, 36 or 41 with the same name).
- [ ] **You**: make the GitHub repo **private** (Settings → General → Danger zone → Change visibility), or confirm you want it public. Cloudflare deploys from private repos too.

## 2. Domain (15 min)

- [ ] **You**: register **llcfieldguide.me** through the GitHub Student Pack → Namecheap offer (https://nc.me, sign in with GitHub). Turn **auto-renew off** if you plan to move it to Cloudflare before it expires.
- [ ] **You**: create a free Cloudflare account → *Add a domain* → `llcfieldguide.me` → Free plan. Cloudflare shows two nameservers.
- [ ] **You**: in Namecheap → Domain List → `llcfieldguide.me` → Nameservers → *Custom DNS* → paste Cloudflare's two nameservers. Propagation usually takes minutes to a few hours; Cloudflare emails you when it's active.

## 3. Deploy (15 min)

- [ ] **You** (or Claude with your go-ahead): Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → choose `llcfieldguide`.
  - Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
  - Node version comes from `.node-version` (24).
- [ ] After the first deploy: project → *Custom domains* → add `llcfieldguide.me` and `www.llcfieldguide.me` (Cloudflare creates the DNS records). Redirect `www` → apex with a Redirect Rule.
- [ ] Every push to `main` now redeploys automatically.

## 4. Email: hello@llcfieldguide.me with Zoho Mail (20 min)

- [ ] **You**: sign up for Zoho Mail's free plan with your own domain and add `llcfieldguide.me`.
- [ ] Zoho shows a **TXT verification record**, **MX records**, an **SPF** TXT record and a **DKIM** TXT record. Add each one in Cloudflare → DNS exactly as Zoho shows it. Accounts in India may get `zoho.in` hosts instead of `zoho.com`, so copy Zoho's values rather than a guide's.
- [ ] Create `hello@llcfieldguide.me`. Send a test to and from Gmail.
- [ ] Optional: add a DMARC record `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:hello@llcfieldguide.me`.
- [ ] Claude then adds the address to the About and contact pages.

## 5. Search engines and analytics (15 min)

- [ ] **You**: Google Search Console → *Add property* → *Domain* → `llcfieldguide.me` → verify via Cloudflare (one-click) or a DNS TXT record. Submit `https://llcfieldguide.me/sitemap-index.xml`.
- [ ] **You**: Bing Webmaster Tools → *Import from Google Search Console*.
- [ ] Cloudflare → *Analytics & Logs* → *Web Analytics* → enable for the site (free, no cookies, so no banner needed). Claude updates the privacy page.
- [ ] In Search Console, request indexing for: home, `/llc/`, `/llc/cheapest-states/`, `/non-resident/form-us-llc/` and the top state guides.

## 6. Final checks (Claude)

- [ ] Every page loads over HTTPS; `http://` and `www` redirect to `https://llcfieldguide.me/`.
- [ ] `robots.txt`, sitemap, canonical URLs and share images use the real domain.
- [ ] 404 page works; no broken internal links.
- [ ] Mobile layout and page speed spot checks.

## After launch

- Affiliate applications (week 1): see `01-affiliate-programs.md` for the order. You fill them in, since they need your personal and payout details.
- Domain transfer to Cloudflare Registrar: any time after day 60 and before the 1-year expiry. Turn off auto-renew at Namecheap first.
