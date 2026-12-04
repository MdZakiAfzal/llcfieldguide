# Site architecture

## Principles

1. **One source of truth per fact.** State facts live only in `src/data/states/<slug>.json`. Every page, table, calculator and comparison reads from there, so changing one number regenerates everything that uses it.
2. **The build fails on bad data.** A Zod schema (`src/content.config.ts`) checks every state file. Missing fields, bad URLs, or a citation pointing at a source that doesn't exist all stop the build.
3. **Only verified states get pages.** `"status": "draft"` states are skipped, so a half-researched state can never go live.
4. **Data plus a human layer.** Each programmatic page can be enriched with a hand-written `src/content/state-notes/<slug>.md` (tips, gotchas, FAQ). This is what separates the site from "scaled content". Google's spam policy targets pages produced at scale *without* added value.
5. **Static only.** Astro builds plain HTML to `dist/`, and Cloudflare serves it free with no adapter, server or database. Interactive tools are small client-side scripts that read JSON produced at build time.

## URL structure

Lowercase, hyphenated, trailing slash, no dates in URLs (dates go in titles, so they can change without breaking links).

```
/                                   Home (hubs + tools + latest updates)
/llc/                               All-states table: filing fee, yearly fee, due date   ← built
/llc/cheapest-states/               Ranking generated from verified data                ← built
/llc/wyoming/                       ★ State formation guide (template A)            ← built
/llc/wyoming/annual-report/         Annual report / annual tax (template B)          ← built (with .ics reminder)
/llc/wyoming/registered-agent/      Registered agent rules (template C)              ← built
/llc/wyoming/dissolve/              (phase 2) dissolution
/llc/wyoming/foreign-registration/  (phase 2) registering an out-of-state LLC

/compare/                           Index of comparisons
/compare/wyoming-vs-delaware-llc/   State vs state (template D, curated pairs only)   ← built (src/data/comparisons.ts)
/compare/zenbusiness-vs-bizee/      Provider vs provider (template F2)

/non-resident/                      Hub: forming a US LLC from abroad
/non-resident/form-us-llc/          Pillar guide, step by step
/non-resident/ein-without-ssn/
/non-resident/form-5472/
/non-resident/itin-vs-ein/
/non-resident/bank-account/
/non-resident/best-state/

/services/                          Provider comparison table (prices from public pricing pages)
/services/zenbusiness/              Provider review (template F1): public pricing/features only

/tools/                             Tools index
/tools/llc-cost-calculator/         State fees + optional provider + RA → first-year and yearly cost   ← built
/tools/which-state/                 "Which state should I form in?" quiz
/tools/annual-report-calendar/      Pick state + formation date → .ics reminder file

/guides/registered-agent/           Evergreen explainers ("do I need a registered agent")
/about/  /methodology/  /disclosure/  /disclaimer/  /privacy/
/go/<provider>/                     Affiliate redirects (Cloudflare _redirects, generated from data)
```

Why `/llc/wyoming/annual-report/` rather than `/wyoming-llc-annual-report/`: nesting gives a real hierarchy for breadcrumbs and internal links, and leaves room for `/corporation/wyoming/` later. The keyword match comes from titles and H1s, which matter far more than the URL.

## Page templates

| # | Template | Route file | Data in | Target intent |
|---|---|---|---|---|
| A | State formation guide | `src/pages/llc/[state]/index.astro` | state JSON + notes | "how to form / how much does an llc cost in X" |
| B | Annual report | `src/pages/llc/[state]/annual-report.astro` | `llc.recurring` | "X llc annual report fee / due date" |
| C | Registered agent | `src/pages/llc/[state]/registered-agent.astro` | `llc.registeredAgent` + providers | "can I be my own registered agent in X" |
| D | State comparison | `src/pages/compare/[slug].astro` → `src/components/StateComparison.astro` | 2–3 state JSONs (`comparisons.ts`) | "wyoming vs delaware llc" |
| E | Article / guide | `src/pages/non-resident/[slug].astro` | Markdown + frontmatter `sources[]` | non-resident, EIN, 5472 |
| F1 | Provider pricing page | `src/pages/services/[provider].astro` | `services.ts` | "zenbusiness review / pricing" |
| F2 | Provider comparison | `src/pages/compare/[slug].astro` → `src/components/ServiceComparison.astro` | `services.ts` + `service-comparisons.ts` (pair-specific rows, differences, FAQ) | "zenbusiness vs legalzoom" |
| G | Hub tables | `/llc/`, `/services/` | all states / `services.ts` | "llc fees by state" |
| H | Tools | `/tools/*` | build-time JSON | calculator / quiz / calendar |

**Comparison pairs are curated, not generated for every pair.** 50 × 49 auto pages would be a doorway-page pattern. `src/data/comparisons.ts` lists the pairs worth a page (WY–DE, WY–NM, DE–NM, WY–NV, plus big home states vs WY), and each gets a hand-written verdict.

## State data schema

Full source of truth: `src/content.config.ts`. Shape:

```jsonc
{
  "slug": "wyoming", "name": "Wyoming", "abbr": "WY",
  "status": "verified",              // "draft" = no pages generated
  "lastVerified": "2026-12-02",      // shown on every page; build flags it after 180 days
  "sources": [                        // every fact below cites one or more of these ids
    { "id": "fees", "title": "…Fee Schedule", "publisher": "Wyoming Secretary of State",
      "url": "https://…", "accessed": "2026-12-02", "kind": "fee-schedule" }
  ],
  "agency": { "name", "url", "onlineFilingUrl", "businessSearchUrl", "src": ["…"] },
  "llc": {
    "statute":   { "citation", "url", "src" },
    "formation": { "document", "formId", "formUrl", "methods": ["online","mail"],
                   "fees": [{ "method", "amount", "note" }],
                   "processing": [{ "method", "time" }],
                   "expedite": [{ "label", "amount", "time" }], "notes": [], "src" },
    "nameReservation":  { "available", "required", "fee", "duration", "src" },  // required: true (Alabama) adds it to the fee to form
    "registeredAgent":  { "physicalAddressRequired", "whoMayServe", "canBeOwnAgent",
                          "ownAgentConditions", "notes": [], "statute", "src" },
    "recurring": [                    // annual report, annual tax, biennial statement…
      { "id", "name", "agency", "frequency": "annual|biennial",
        "fee": { "amount", "basis": "flat|minimum", "formula" },
        "due": { "type": "fixed|anniversary-month|window|other", … },  // machine-readable
        "dueText", "firstDue", "late", "consequence", "howToFile", "filingUrl", "src" }
    ],
    "recurringNote":    { "text", "src" },        // e.g. "New Mexico has no annual report"
    "privacy":          { "membersListedInFormation", "details", "src" },
    "publication":      { "required", "details", "src" },
    "operatingAgreement": { "requiredByStatute", "details", "src" },
    "foreignRegistration": { "document", "fee", "note", "src" },
    "otherFees": [{ "item", "amount", "note", "src" }]
  },
  "changes": [{ "date", "summary", "src" }]       // "What changed" box
}
```

Design choices:
- **Citations at group level** (`src` on each object) rather than on every scalar. Precise enough for readers and reviewers without making the JSON unmanageable.
- **`due` is machine-readable** (`{ "type": "anniversary-month", "day": 1 }`), so the calendar tool and the "next deadline" text compute from the same field as the prose. `dueText` keeps the official wording.
- **Fees are numbers**, so the calculator and the all-states table do arithmetic instead of parsing strings. `basis: "minimum"` plus `formula` covers asset-based fees like Wyoming's.
- **Federal facts** (IRS EIN rules etc.) live in `src/data/federal.ts` with their own sources, shared by all state pages.

Other data files: `src/data/providers.json` (every company we mention, its site and, once approved, its `affiliateUrl`), `src/data/services.ts` (formation services' plans, prices and renewals, each cited, with a `checked` date) and `src/data/comparisons.ts` (the curated state comparisons).

## Internal linking

```
            Home
      ┌──────┼───────────┬──────────┐
    /llc/  /non-resident/ /services/  /tools/
      │          │             │          │
 /llc/[state]/ ◄─┼─────────────┼──────────┤ (calculator links to each state; state links to calculator ?state=wy)
   ├─ annual-report/ ◄── reminder newsletter CTA
   ├─ registered-agent/ ──► /services/ (RA price comparison)
   └─ "Compare with" ──► /compare/x-vs-y/ (only curated pairs that include this state)
```

Rules:
- **Breadcrumbs everywhere** (also emitted as BreadcrumbList JSON-LD).
- **Each state guide links to its own sub-pages, its comparisons, the calculator pre-filled for that state, and `/llc/`.** No "neighbouring states" link blocks; they add no value.
- **Non-resident articles form a cluster.** Each links to the pillar (`/non-resident/form-us-llc/`) and to the WY/DE/NM state pages. The pillar links to every article.
- **Commercial pages are reached from informational ones only where it helps the reader.** For example, registered-agent page → RA price comparison, and the formation guide's "Do it yourself vs use a service" section → `/services/`.
- **Affiliate links always go through `/go/<provider>/`** with `rel="sponsored nofollow noopener"`, added automatically by `src/lib/affiliate.ts`. When a program's URL changes, you edit one line.
- **Links only go to pages that exist.** Templates read which pages are built, so there are never links to unbuilt sub-pages.

## Compliance built into the templates

- A one-line FTC disclosure (`Disclosure.astro`) at the top of the article, shown only on pages that contain an affiliate link (the owner's decision, Dec 4, 2026). "Not legal or tax advice" sits in the source list and the footer on every page.
- "Verified" badge with date. It turns into "Re-verification due" automatically after 180 days.
- Numbered citations next to each fact, plus a full source list with access dates.
- No ratings, stars, testimonials or "we tried it" claims anywhere. Provider pages compare published prices and features only.
- `/methodology/` explains the verification process; `/disclosure/` lists every affiliate relationship.
