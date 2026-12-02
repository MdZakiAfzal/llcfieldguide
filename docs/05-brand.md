# Brand guide

## Idea: "the cited record"

The site's edge is that every fact traces back to an official source, with a date. The look is meant to feel like a well-kept reference book: ink on paper, one calm accent colour, and an amber highlighter that marks citations and notes. It should not look like a SaaS landing page, and it must **not look like a government site**. That means no seals, eagles, flags, state outlines in red-white-blue, or ".gov-style" banners. Looking official while being an affiliate site is a trust problem and arguably deceptive.

## Voice

- Plain and specific: "$100, or $60/yr after that", not "affordable fees".
- Every number cites a source. If we don't know something, we say so ("the state doesn't publish this").
- No hype, no fake urgency, no "best ever", no invented experience or ratings.
- Second person ("you file…"), short sentences, US spelling.

## Colour

All text/background pairs pass WCAG AA; most pass AAA. The tokens live in `src/styles/global.css` (`:root`). Dark mode switches automatically with the visitor's system setting.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ink` | `#14202a` | `#e6eaed` | Body text, headings |
| `--ink-2` | `#4c5a66` | `#a3afb9` | Secondary text, captions |
| `--bg` | `#ffffff` | `#10161b` | Page |
| `--bg-2` ("paper") | `#f6f4ef` | `#161e25` | Footer, table heads, subtle boxes |
| `--line` | `#e2ded5` | `#29343d` | Borders, rules |
| `--accent` (petrol) | `#0b5e70` | `#6cc6d8` | Links, step numbers, buttons, header rule |
| `--mark` (amber highlighter) | `#fff1b8` | `#3b3214` | Notes, "recent changes", highlighted source |
| `--ok` / `--ok-bg` | `#146b45` / `#e4f2ea` | `#7fd8a6` / `#12301f` | "Verified" badge |
| `--warn` / `--warn-bg` | `#8f4400` / `#fcefdc` | `#f3b46a` / `#372613` | "Re-verification due" badge |

Why petrol: competitors use purple (ZenBusiness), orange (LegalZoom, Bizee) and green (Northwest). Petrol is trustworthy without copying any of them, and it isn't a flag colour.

## Typography

- **Headings and wordmark:** Source Serif 4, weight 600 only (Open Font License, free). It's downloaded at build time and self-hosted, so visitors make no third-party requests. That's one 21 KB file, preloaded, with metric-matched fallbacks so nothing jumps when it loads. Configured in `astro.config.mjs` → `fonts`.
- **Body:** the visitor's system UI font (San Francisco, Segoe UI, Roboto…). There's nothing to download, and it's the fastest option for Core Web Vitals.
- **Numbers** in tables and fact boxes use tabular figures, so columns line up.

## Logo

- **Mark:** a petrol rounded square holding a white page with an amber folded corner and a check mark. It reads as "verified record". It has no lettering, so renaming the brand doesn't touch it.
- **Wordmark:** the brand name set in Source Serif 4 600, beside the mark. Change the name in `src/config/site.ts`, and the header, titles, footer and JSON-LD all update.
- **Files:** `src/components/LogoMark.astro` (inline, header), `public/favicon.svg` (master), `public/favicon.ico` and `public/apple-touch-icon.png` (generated with `npm run icons`).
- **Don'ts:** don't recolour the mark per page, don't add state shapes or flags, and don't put it inside other companies' logos.

## Signature details

- **Citations:** a superscript `[1, 4]` links each number to the source list, and the cited source lights up in amber. This is the brand's most visible detail, so keep it on every fact.
- **Verified badge + date** under every H1.
- **Amber note boxes** for changes and gotchas. Use them sparingly.

## Still to do (after the name is final)

- Default social share image (1200×630) with the wordmark. Generate it with the same `sharp` script so it stays in sync.
- Per-state social images (optional, later).
