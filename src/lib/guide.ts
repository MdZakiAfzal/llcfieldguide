import type { CiteRef } from './cite';

/** [[id]] or [[id-1, id-2]] citation tokens in guide Markdown, takeaways and FAQ answers. */
const TOKEN = /\[\[\s*([a-z0-9-]+(?:\s*,\s*[a-z0-9-]+)*)\s*\]\]/g;

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Same markup as components/Cite.astro, for HTML strings. */
export const citeHtml = (refs: CiteRef[]) =>
  refs.length
    ? `<sup class="${refs.length > 4 ? 'cite long' : 'cite'}">[${refs
        .map((r) => `<a href="#src-${r.id}" title="${escapeHtml(r.title)}" aria-label="Source ${r.n}: ${escapeHtml(r.title)}">${r.n}</a>`)
        .join(', ')}]</sup>`
    : '';

/** Replaces citation tokens in already-safe HTML. Unknown ids throw (via the citer), failing the build. */
export const withCitations = (html: string, cite: (ids: string[]) => CiteRef[]) =>
  html.replace(TOKEN, (_, ids: string) => citeHtml(cite(ids.split(/\s*,\s*/))));

/** Plain text with tokens removed (meta tags, JSON-LD). */
export const stripCitations = (text: string) => text.replace(TOKEN, '').replace(/\s+([.,;:!?])/g, '$1').trim();

/**
 * Markdown tables: adds class="stack" and gives every body cell after the first a data-label with its column
 * heading, so on phones each row shows as a labelled block instead of a squeezed, sideways-scrolling table
 * (CSS: `table.stack` in src/styles/global.css). Wide screens are unchanged. Run before withCitations.
 */
export const stackTables = (html: string) =>
  html.replace(/<table(\s[^>]*)?>([\s\S]*?)<\/table>/g, (_m, attrs: string = '', inner: string) => {
    const head = inner.match(/<thead[^>]*>([\s\S]*?)<\/thead>/)?.[1] ?? '';
    const labels = [...head.matchAll(/<th(?:\s[^>]*)?>([\s\S]*?)<\/th>/g)].map((m) =>
      stripCitations(m[1].replace(/<[^>]+>/g, '')).replace(/"/g, '&quot;'),
    );
    const body = inner.replace(/<tbody[^>]*>[\s\S]*?<\/tbody>/g, (tbody) =>
      tbody.replace(/<tr(?:\s[^>]*)?>[\s\S]*?<\/tr>/g, (tr) => {
        let i = 0;
        return tr.replace(/<(td|th)(\s[^>]*)?>/g, (cell, tag: string, a: string = '') => {
          const n = i++;
          return n > 0 && labels[n] ? `<${tag}${a} data-label="${labels[n]}">` : cell;
        });
      }),
    );
    return `<table class="stack"${attrs}>${body}</table>`;
  });
