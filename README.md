# LLC Field Guide (llcfieldguide.me)

Static Astro site: US LLC fees, deadlines and rules by state, every fact cited to an official source.
Hosted free on Cloudflare. No backend, no paid tools.

**New here (person or AI agent)? Read `AGENTS.md` first.** It has the rules, how we work and a map of the docs. Current status and next steps: `docs/07-status.md`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build static site to `dist/` (fails if any state data is invalid) |
| `npm run check` | Type-check templates |
| `npm run data:stale` | List states by verification age; flags anything older than 180 days |
| `npm run data:checklist wyoming` | Print a checklist of every fact in a state file plus the official URL to check it against |
| `npm run check:links` | After a build: check every internal link and in-page anchor in `dist/` |
| `npm run icons` | Regenerate `favicon.ico` and `apple-touch-icon.png` from `public/favicon.svg` |
| `npm run indexnow` | Send every sitemap URL to IndexNow (Bing and others); `npm run indexnow -- /path/ …` for a few |

Brand (colours, fonts, logo, voice): see `docs/05-brand.md`. Writing a guide: see `docs/06-guide-format.md`.
Share images (`/og/...png`) are generated at build from the same data, so there's nothing to update by hand.

## Where things live

```
src/data/states/<slug>.json      ← ALL state facts (one file per state). Edit here only.
src/data/federal.ts              ← IRS/federal facts shared by all state pages
src/content/state-notes/<slug>.md← optional hand-written tips + FAQ per state
src/content.config.ts            ← Zod schema that validates the data at build time
src/pages/llc/[state]/index.astro← state formation guide template (one page per verified state)
src/pages/llc/[state]/annual-report.astro, registered-agent.astro ← per-state templates B and C
src/pages/llc/index.astro        ← all-states table
src/pages/llc/cheapest-states.astro, src/pages/compare/ ← rankings and curated comparisons (src/data/comparisons.ts)
src/content/guides/<slug>.md     ← long-form guides (see docs/06-guide-format.md)
src/lib/figures.ts               ← guide figures (charts/diagrams in HTML+CSS), placed with {{fig:<id>}} in a guide
src/data/services.ts             ← formation services: plans, prices, renewals, sources (/services/ pages)
src/data/service-comparisons.ts  ← provider-vs-provider pages (/compare/<a>-vs-<b>/): pair-specific rows, differences, FAQ
src/lib/affiliate.ts             ← turns provider links into /go/<id>/ sponsored links once a program is active
src/pages/tools/                 ← client-side tools (cost calculator)
src/lib/format.ts                ← money/date/due-date formatting, cost helpers
src/config/site.ts               ← brand name, domain, nav, owner (About page)
src/data/providers.json          ← companies we mention; paste an approved affiliate URL here to activate /go/<id>/ links
docs/                            ← how we work, status, research and plans (see the map in AGENTS.md)
research/                        ← per-page source quotes for re-verification (committed, not published)
scripts/                         ← data reports, link checker, icons, IndexNow, /go/ redirects
```

## Adding or re-verifying a state

1. Copy an existing state file to `src/data/states/<slug>.json` and set `"status": "draft"`.
2. Fill every field from **official** sources only (Secretary of State, state revenue department, state statutes). Add each URL to `sources` with today's date as `accessed`, and reference it by id in the `src` arrays.
3. Save the exact quote for each fact in `research/<slug>.md`. Run `npm run data:checklist <slug>` and tick off each line against its URL.
4. The owner reviews it before it goes live (`docs/08-operations.md`, "Publishing a new piece").
5. Set `"status": "verified"` and `"lastVerified": "<today>"`, then run `npm run build`. The state's pages appear, and `/llc/` and the home page pick it up automatically.
6. Optional but recommended: add `src/content/state-notes/<slug>.md` with practical notes and FAQ.

## Deploy (Cloudflare, free)

Cloudflare Pages connected to the GitHub repo: framework preset Astro, build command `npm run build`, output directory `dist`, Node from `.node-version`. The domain is set in `src/config/site.ts` (drives canonical URLs, sitemap and share images). Accounts, routines and limits: `docs/08-operations.md`.
