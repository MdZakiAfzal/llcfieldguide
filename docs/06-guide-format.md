# Writing a guide

Guides live in `src/content/guides/<slug>.md`. The slug becomes the URL: `/non-resident/<slug>/` or `/guides/<slug>/` depending on `section`. The schema is in `src/content.config.ts` (collection `guides`); the build fails if the frontmatter is wrong or a citation points at an unknown source.

## Frontmatter

```yaml
---
title: How to Get an EIN Without an SSN or ITIN (2026)   # H1. Put the year in brackets at the end if it matters.
seoTitle: EIN Without an SSN: Form SS-4 for Foreign Owners (2026)   # optional <title>
description: One or two sentences, max 200 characters. Shown under the H1 and as the meta description.
section: non-resident          # or: guides
eyebrow: Non-resident founders # small label above the H1
status: draft                  # becomes "verified" only after review
lastVerified: "2026-12-03"
order: 20                      # position on hub pages (lower = first)
takeaways:                     # 3–5 one-sentence key points; citations allowed
  - The IRS doesn't charge for an EIN. [[irs-ein]]
sources:                       # every source cited anywhere on the page
  - id: irs-ein                # lowercase-kebab, unique on this page
    title: Get an employer identification number
    publisher: Internal Revenue Service
    url: https://www.irs.gov/...
    accessed: "2026-12-03"
    kind: agency-page          # fee-schedule | form | statute | agency-page | faq | instructions | provider-page
faq:                           # 3–6 real questions people search; answers may cite
  - q: How long does it take to get an EIN by fax?
    a: The IRS says ... [[irs-ss4]]
---
```

## Body

- Markdown with `##` sections (they become the "On this page" list) and `###` subsections. Don't add an H1; the title is the H1.
- **Cite every fact** right after the sentence it supports: `[[irs-ss4]]` or `[[irs-ss4, irs-ein]]`. Numbers, deadlines, penalties, phone/fax numbers, form names and eligibility rules all need a citation.
- **Sources:** official government sources only (IRS, FinCEN, state agencies, statutes). A company's own page (`provider-page`) may be cited only for that company's own terms or prices.
- **Link our own pages** where they help: `/llc/wyoming/`, `/llc/`, `/non-resident/ein-without-ssn/`, `/methodology/`. Link only pages that exist.
- **Voice:** plain English, second person, short sentences, US spelling. No filler intros ("In today's world…"), no hype, no invented experience, reviews or ratings.
- **Uncertainty:** say what the source says and no more. Where the right answer depends on someone's situation (tax treatment, treaty, residency), say so and suggest a licensed tax professional. Don't give personalised tax or legal advice.
- **Length:** as long as the question needs. Typically 900–1,800 words; the pillar guide can run longer.

## Review before publishing

1. Every `[[id]]` resolves (the build checks this).
2. Each cited fact matches the source text. Save the quotes in `research/<slug>.md` while researching (see `research/README.md`).
3. The owner reads it and says OK. Show it on the dev server, where draft guides are visible.
4. Set `status: verified` and today's `lastVerified`, then publish and get it indexed (`08-operations.md`, "Publishing a new piece").
