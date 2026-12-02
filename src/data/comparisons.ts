/**
 * Curated state comparisons (template D). Only pairs people actually search for get a page;
 * generating every pair would be a doorway-page pattern. A comparison builds only when all its states are verified.
 */
export const COMPARISONS = [
  { slug: 'wyoming-vs-delaware-vs-new-mexico-llc', states: ['wyoming', 'delaware', 'new-mexico'] },
  { slug: 'wyoming-vs-delaware-llc', states: ['wyoming', 'delaware'] },
  { slug: 'wyoming-vs-new-mexico-llc', states: ['wyoming', 'new-mexico'] },
  { slug: 'wyoming-vs-nevada-llc', states: ['wyoming', 'nevada'] },
] as const;
