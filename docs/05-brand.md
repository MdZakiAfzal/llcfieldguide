# Brand guide: LLC Field Guide

**Domain:** llcfieldguide.me · **Direction:** C "Editorial" (chosen December 3, 2026 from `design/brand-options.html`)

## Idea

A premium, magazine-style reference: black ink on warm paper, one red-pen accent, a big elegant serif. It should feel like serious journalism (Wirecutter, Stripe Press), not a SaaS landing page, and it must **not look like a government site**. No seals, eagles, flags, red-white-blue state outlines or ".gov-style" banners. Looking official while being an affiliate site is a trust problem and arguably deceptive.

The site's edge is that every fact traces back to an official source, with a date. The design makes that visible: red citation markers, "Verified" badges, and dated checks.

## One fixed theme

The site looks the same for every visitor. There is no automatic light/dark switching (`color-scheme: light`). Dark "night" bands (header, home hero, footer, call-to-action) give contrast instead.

## Voice

- Plain and specific: "$100, then $60/yr", not "affordable fees".
- Every number cites a source. If we don't know something, we say so ("the state doesn't publish this").
- No hype, no fake urgency, no "best ever", no invented experience or ratings.
- Second person ("you file…"), short sentences, US spelling.
- No em dashes in site copy. Use a period, comma, colon or parentheses instead.

## Colour

Tokens live in `src/styles/global.css` (`:root`). Every text/background pair passes WCAG AA.

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#141414` | Body text, headings |
| `--ink-2` | `#5e5a53` | Secondary text, captions, table headers |
| `--bg` (warm white) | `#fbfaf6` | Page |
| `--paper` (sand) | `#f1ede4` | Page header bands, table heads, note boxes |
| `--card` | `#ffffff` | Cards, tables, stat tiles |
| `--line` | `#e3ded3` | Borders, rules |
| `--red` (red pen) | `#d13f26` | Buttons, step numerals, lit map tiles, large italic accents. **Not for small text on light backgrounds** |
| `--red-text` | `#b8361f` | Links, eyebrows, citation markers (small red text on light backgrounds) |
| `--red-soft` | `#fbe6e0` | Highlighted source (`:target`), selection, citation hover |
| `--night` | `#141414` | Header, hero, footer, CTA band |
| `--on-night` / `--on-night-2` | `#fbfaf6` / `#b9b3a8` | Text on night |
| `--red-on-night` | `#f0836b` | Small red text on night (eyebrows, ticks) |
| `--warn` / `--warn-bg` | `#6b4a00` / `#fbe3a6` | "Re-verification due" badge |

## Typography

- **Headings, wordmark, card titles, step numerals:** Instrument Serif 400 (normal + italic). Italic red is reserved for one emphasised word in a headline ("the *official* numbers").
- **Data values** (stat tiles such as "$400" or "Online or by mail", chart figures, the calculator total): Inter 600 with tabular figures. The condensed serif reads too thin for numbers people scan.
- **Body, UI, tables, h3:** Inter 400 and 600. Bold is 600.
- Both are Open Font License, downloaded at build time and self-hosted (no third-party requests): four woff2 files, about 91 KB total, preloaded with metric-matched fallbacks. Configured in `astro.config.mjs` → `fonts`.
- **Numbers** in tables, cards and stat tiles use tabular figures so columns line up.

## Logo

- **Mark:** a red-pen bookmark with a four-point north star cut into it, on an ink rounded square. It reads as "the page you marked in the guide" and "the direction to go". It has no lettering, so a rename only touches `SITE.name`.
- **On dark backgrounds** the ink square disappears into the background, leaving the bookmark. On light backgrounds and as an app icon, the square frames it.
- **Wordmark:** "LLC Field Guide" in Instrument Serif, beside the mark.
- **Files:** `src/components/LogoMark.astro` (inline, header and footer), `public/favicon.svg` (master), `public/favicon.ico` and `public/apple-touch-icon.png` (generate with `npm run icons`).
- **Don'ts:** don't recolour the mark per page, don't add state shapes or flags, don't put it inside other companies' logos.

## Signature details

- **Citations:** a small grey superscript `[1, 4]` links each number to the source list. It turns red on hover, and the cited source lights up in soft red. Keep it on every fact. (Red was too loud with a citation in nearly every sentence.)
- **Verified badge + date** in every guide's header band.
- **Stat tiles** in the header band answer the money question before the reader scrolls.
- **Big red serif step numerals** (01, 02, 03) for step-by-step sections.
- **50-state tile map:** verified states lit red and linked. It updates automatically as states are verified.
- **Sand note boxes with a red left rule** for changes and gotchas. Use them sparingly.
- **Key points** open each guide as a plain list with no box, fill or rule above it, so the page doesn't start with a box or a stray line. A thin line below separates them from the guide text.
- **Affiliate disclosure:** one quiet line above the content, only on pages that contain an affiliate link (`Disclosure` with `show`; guides detect it automatically). "Not legal or tax advice" sits in each page's Sources section and the footer.
- **Breadcrumbs** leave out the current page when it's the third level or deeper; the H1 right below names it.

## Layout on phones and desktops

Styles are in `src/styles/global.css`. The breakpoints are 640px (phones), 880px (header nav) and 1000px ("On this page" sidebar).

- **Header:** on desktop, a single row with a red underline on the current section. On phones, the logo and a "Menu" button that opens a full-width panel with large serif links and a short description under each.
- **On this page:** a sticky list beside the article on desktop. On phones and tablets, a slim bar pinned to the top of the screen. It names the current section, shows a red reading-progress line, and opens the jump list on tap. Component: `src/components/Toc.astro`.
- **Fewer boxes on phones:** the stat tiles become one panel with hairline dividers (2×2 on phones). Card grids become ruled lists with an arrow. The state cards show the name on the left and the two fees on the right.
- **Tables on phones:**
  - `table.stack` rows become labelled blocks. Each cell needs a `data-label`; guide Markdown tables get it automatically through `stackTables()` in `src/lib/guide.ts`.
  - `table.stack.kv` puts the label and value on one line, for comparisons.
  - `table.fees` is the state fee layout.
  - `.hide-sm` / `.only-sm` drop secondary columns.
  - Nothing should scroll sideways.
- **Sources:** lists longer than 8 collapse behind "All N sources" on phones; lists longer than 30 collapse everywhere. A citation link opens the list and highlights its source.

## Images

- **Own diagrams and charts in this palette** (SVG or CSS), generated from the data where possible, e.g. the fee bar chart on the home page.
- **Guide figures:** put `{{fig:<id>}}` on its own line in a guide; the figure lives in `src/lib/figures.ts`. Four kinds: time bars (how long things take), stops (dates or hand-offs, vertical on phones), amount bars (fees and prices) and a who-does-what panel. They're HTML and CSS, not image files, so they use the site fonts and reflow on phones. A figure only restates what the guide already says, with the same `[[source]]` citations.
- **Share images (1200×630):** generated at build for every page type (`src/pages/og/[...path].png.ts`, `src/lib/og.ts`): ink background, bookmark mark, wordmark, eyebrow, Instrument Serif title and fee chips from the data.
- **Free illustrations** only where they explain something, recoloured to ink/red/sand.
- **No** stock photos of handshakes or laptops, and nothing that looks official (seals, flags, capitol buildings).

## Accessibility checks (Lighthouse)

Every page scored 100 for accessibility after the December 4, 2026 fixes. Keep it there:

- **Links inside running text need an underline,** not only a different colour (footer legal line, for example). Links in menus and lists don't.
- **Small text needs 4.5:1 contrast,** even when it's decorative. The "coming soon" map tiles use `#9a958b` on the dark map and `#6b665e` on the light one.
- **A link's accessible name must contain its visible text:** the map tiles read "WA: Washington LLC guide", not just "Washington LLC guide".
- **Inside a `<dl>`, only `<dt>`, `<dd>` and wrapping `<div>`s:** the small line under a stat is a second `<dd class="note">`, not a `<p>`.

To re-run: `npx lighthouse@12 <url> --chrome-flags="--headless=new" --view` (add `--preset=desktop` for desktop). Cloudflare's analytics script always shows up under "cache lifetimes" and "legacy JavaScript"; that file is Cloudflare's, not ours.
