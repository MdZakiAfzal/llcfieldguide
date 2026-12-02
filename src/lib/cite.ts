import type { Source } from '../content.config';

export interface CiteRef {
  n: number;
  id: string;
  title: string;
}

/** Numbers sources by their order in the state's `sources` array and resolves ids to refs. */
export function citer(sources: Source[]) {
  const index = new Map(sources.map((s, i) => [s.id, { n: i + 1, id: s.id, title: s.title }]));
  /** Accepts one or more id lists; returns unique refs in ascending number order. */
  return (...lists: (string[] | undefined)[]): CiteRef[] =>
    [...new Set(lists.flat().filter((id): id is string => !!id))]
      .map((id) => {
        const ref = index.get(id);
        if (!ref) throw new Error(`Unknown source id "${id}"`); // schema already guards this
        return ref;
      })
      .sort((a, b) => a.n - b.n);
}

/** Text and citation ids of a note that is either a plain string or { text, src }. */
export const noteParts = (n: string | { text: string; src: string[] }, fallback: string[]) =>
  typeof n === 'string' ? { text: n, src: fallback } : n;
