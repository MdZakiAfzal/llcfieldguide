import type { Source, StateData } from '../content.config';

/**
 * Collects official sources from several states for one page (rankings, comparisons).
 * Ids are prefixed with the state slug so they stay unique, titles with the state name,
 * and only sources that are actually cited end up in the page's source list.
 */
export function sourceCollector() {
  const used = new Map<string, Source>();
  return {
    /** Registers a state's source ids and returns the prefixed ids to cite. */
    add(state: StateData, ids: string[] | undefined): string[] {
      return (ids ?? []).map((id) => {
        const key = `${state.slug}--${id}`;
        const src = state.sources.find((x) => x.id === id);
        if (!src) throw new Error(`${state.slug}: unknown source id "${id}"`);
        if (!used.has(key)) used.set(key, { ...src, id: key, title: `${state.name}: ${src.title}` });
        return key;
      });
    },
    list: () => [...used.values()],
  };
}

/** Source ids behind a state's cheapest formation fee. */
export const formationFeeSrc = (s: StateData) => {
  const f = s.llc.formation;
  const cheapest = f.fees.reduce((a, b) => (b.amount < a.amount ? b : a));
  // A required name reservation is part of the fee to form, so cite it too.
  return [...(cheapest.src ?? f.src), ...(s.llc.nameReservation?.required ? s.llc.nameReservation.src : [])];
};

/** Primary source of each recurring obligation (or the "no annual report" note). */
export const recurringSrc = (s: StateData) =>
  s.llc.recurring.length ? s.llc.recurring.map((o) => o.src[0]) : (s.llc.recurringNote?.src ?? s.llc.formation.src);
