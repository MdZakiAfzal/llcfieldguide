import type { CiteRef } from './cite';

/** [[id]] or [[id-1, id-2]] citation tokens in guide Markdown, takeaways and FAQ answers. */
const TOKEN = /\[\[\s*([a-z0-9-]+(?:\s*,\s*[a-z0-9-]+)*)\s*\]\]/g;

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Same markup as components/Cite.astro, for HTML strings. */
export const citeHtml = (refs: CiteRef[]) =>
  refs.length
    ? `<sup class="cite">[${refs
        .map((r) => `<a href="#src-${r.id}" title="${escapeHtml(r.title)}" aria-label="Source ${r.n}: ${escapeHtml(r.title)}">${r.n}</a>`)
        .join(', ')}]</sup>`
    : '';

/** Replaces citation tokens in already-safe HTML. Unknown ids throw (via the citer), failing the build. */
export const withCitations = (html: string, cite: (ids: string[]) => CiteRef[]) =>
  html.replace(TOKEN, (_, ids: string) => citeHtml(cite(ids.split(/\s*,\s*/))));

/** Plain text with tokens removed (meta tags, JSON-LD). */
export const stripCitations = (text: string) => text.replace(TOKEN, '').replace(/\s+([.,;:!?])/g, '$1').trim();
