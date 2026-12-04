# LLC Field Guide: start here

Read this file before doing anything in this repo. It's written for any AI agent (Claude, Codex, Cursor, Gemini and others) and for people. The owner works with different agents on different days, so **the repo is the memory**. If something isn't written in these docs, the next agent won't know it.

## What this is

- **Site:** https://llcfieldguide.me, live since December 3, 2026. It covers US LLC fees, deadlines and rules by state, plus guides for founders outside the US (EIN without an SSN, Form 5472, US bank accounts).
- **How it earns:** affiliate links to formation and registered-agent services, plus a newsletter (planned). None of the affiliate programs are active yet.
- **What makes it different:** every fact is cited to an official source with the date we checked it, and we say plainly that we research and don't test ("researched, not tested").
- **Stack:** Astro 7 static site, no backend, $0 running cost. Code is at https://github.com/MdZakiAfzal/llcfieldguide. Cloudflare Pages builds and deploys every push to `main` in about a minute.
- **Owner:** the publisher. They read every new guide and state before it goes live, and they own every account.

## Where we are now

**`docs/07-status.md`** is the living status: what's live, what's next and what's waiting on the owner. Read it at the start of every session.

## Rules that never bend

1. **Cite every fact.** Use official sources: IRS, FinCEN, state agencies and statutes. A company's own page can be cited only for that company's own prices and terms. If no source says it, don't write it.
2. **Researched, not tested.** No ratings, stars, reviews, testimonials, "we tried it" claims or invented experience, anywhere.
3. **Pushing to `main` publishes.** The site rebuilds within about a minute. Before every push:
   - run `npm run build` and `npm run check:links`, and both must pass;
   - don't push half-finished work;
   - keep new states and guides as `status: draft` until they're verified and the owner has read them.
4. **Pace: 2 new pieces a week.** A new state counts as one piece, even though it makes three pages. This was the owner's decision on December 4, 2026. Fixes and updates to existing pages aren't limited.
5. **The owner does anything that needs their identity or money:**
   - signing in, passwords, creating accounts and granting app access;
   - affiliate applications and anything with payout or tax details;
   - payments. We don't buy anything.

   Agents prepare the work, and the owner clicks.
6. **Ask before anything outward-facing.** Examples:
   - DNS changes in Cloudflare: show the exact records and wait for an OK;
   - emails, posts and form submissions;
   - deleting anything outside the repo.

   Commits and pushes are fine once a piece of work is finished and checked.
7. **Keep the owner's personal details private.** Never put the owner's personal email or other details into a request to an outside service. The site's public address is hello@llcfieldguide.me.
8. **Don't get around blocks.** If a site blocks automated access, don't disguise the client or route around it. Read it in the owner's browser with their permission, or record that it was blocked and ask.

## Working with the owner

- Ask only when a decision really needs the owner. Otherwise make a sensible choice and say what you chose.
- Explain in plain English: what happened, what it means, and what's next.
- Say what's done, what isn't and why. Don't claim something worked without checking it (build output, a screenshot, the live page).
- The owner reads the pages before publishing, so point them to exactly which pages to read.

## Every session

**Start:**
1. Read `docs/07-status.md` (status and next steps).
2. Run `git log --oneline -15` to see what changed recently.

**Before changing anything:** read the doc for that kind of work (see the map below).

**End:**
1. Update `docs/07-status.md`: what you did (dated), what's next and what's waiting on the owner.
2. If you learned something about how we work (a new routine, a limit, a gotcha), add it to the right doc. Usually that's `docs/08-operations.md`.
3. Commit the docs with the work.

## Docs map

| Doc | Read it when |
|---|---|
| `docs/07-status.md` | Every session: status, next steps, owner to-dos, content queue |
| `docs/08-operations.md` | Doing any routine: publishing, indexing, price checks, affiliate activation, browser work, accounts |
| `README.md` | Commands, where code and data live, adding or re-verifying a state |
| `docs/06-guide-format.md` | Writing or editing a guide (frontmatter, citations, figures) |
| `docs/05-brand.md` | Anything visual or in the copy: colours, fonts, voice, layout, accessibility rules |
| `docs/03-architecture.md` | URL structure, page templates, data schema, internal linking |
| `docs/02-keyword-research.md` | Deciding what to write next |
| `docs/01-affiliate-programs.md` | Affiliate programs, payouts, application order, newsletter choice |
| `docs/04-launch-plan.md` | Historical: the original launch plan. `07-status.md` wins where they differ |

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`. The same works for `astro preview --background` after a build.

Astro documentation: https://docs.astro.build. Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
