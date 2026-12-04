/** Share images for every page type, generated from the same data as the pages. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg, type OgProps } from '../../lib/og';
import { COMPARISONS } from '../../data/comparisons';
import { SERVICES, serviceBySlug } from '../../data/services';
import { SERVICE_COMPARISONS } from '../../data/service-comparisons';
import { usd, formationFee, yearlyStateCost, recurringBreakdown, longDate } from '../../lib/format';

export const getStaticPaths = (async () => {
  const states = (await getCollection('states', (s) => s.data.status === 'verified')).map((e) => e.data);
  const bySlug = new Map(states.map((s) => [s.slug, s]));
  // Per-state images also for drafts on the dev server, so a draft state page previews complete.
  const pageStates = (await getCollection('states', (s) => s.data.status === 'verified' || import.meta.env.DEV)).map((e) => e.data);
  const guides = await getCollection('guides', (g) => g.data.status === 'verified' || import.meta.env.DEV);
  const cheapest = [...states].sort((a, b) => formationFee(a) - formationFee(b)).slice(0, 3);
  const year = states.map((s) => s.lastVerified).sort().at(-1)?.slice(0, 4) ?? '';

  const items: { path: string; props: OgProps }[] = [
    { path: 'default', props: { title: 'LLC fees, deadlines and rules for every state', eyebrow: 'Cited to official sources', chips: ['Every fee cited', 'Dated checks', 'No paid rankings'] } },
    { path: 'llc', props: { title: 'LLC fees by state', eyebrow: 'All states', chips: [`${states.length} states verified`, 'Fee to form', 'Yearly fees'] } },
    { path: 'llc/cheapest-states', props: { title: `Cheapest states to form an LLC (${year})`, eyebrow: 'Compare states', chips: cheapest.map((s) => `${s.name} ${usd(formationFee(s))}`) } },
    { path: 'tools/llc-cost-calculator', props: { title: 'LLC cost calculator', eyebrow: 'Free tool', chips: ['State fees from official sources', '1–5 year totals'] } },
    ...pageStates.map((s) => {
      const rb = recurringBreakdown(s);
      const yearly = rb.annual > 0 || !rb.biennial ? `${usd(yearlyStateCost(s))}${rb.canBeHigher ? '+' : ''} a year` : `${usd(rb.biennial)} every 2 years`;
      return {
        path: `llc/${s.slug}`,
        props: { title: `How to form an LLC in ${s.name}`, eyebrow: `${s.name} · LLC guide`, chips: [`${usd(formationFee(s))} to form`, yearly, `Verified ${longDate(s.lastVerified)}`] },
      };
    }),
    ...COMPARISONS.filter((c) => c.states.every((x) => bySlug.has(x))).map((c) => {
      const ss = c.states.map((x) => bySlug.get(x)!);
      return { path: `compare/${c.slug}`, props: { title: `${ss.map((s) => s.name).join(' vs ')} LLC`, eyebrow: 'Compare states', chips: ss.map((s) => `${s.name} ${usd(formationFee(s))}`) } };
    }),
    ...SERVICE_COMPARISONS.filter((c) => c.status === 'verified' || import.meta.env.DEV).map((c) => {
      const ss = [c.a, c.b].map((id) => serviceBySlug(id)!);
      return { path: `compare/${c.slug}`, props: { title: `${ss[0].name} vs ${ss[1].name}`, eyebrow: 'Compare services', chips: ss.map((x) => `${x.name} ${usd(x.cost.year1)} in year 1`) } };
    }),
    { path: 'services', props: { title: 'LLC formation services compared', eyebrow: 'Formation services', chips: ['Published prices', 'Year 1 and year 2', 'Not tested, not ranked'] } },
    ...SERVICES.map((x) => ({
      path: `services/${x.id}`,
      props: { title: `${x.name} LLC pricing`, eyebrow: 'Formation services', chips: [`${usd(x.cost.year1)} in year 1`, `${usd(x.cost.year2)} a year after`, `Checked ${longDate(x.checked)}`] },
    })),
    ...guides.map((g) => ({
      path: `${g.data.section}/${g.id}`,
      props: { title: g.data.title.replace(/\s*\(\d{4}\)$/, ''), eyebrow: g.data.eyebrow ?? 'Guide', chips: [`Verified ${longDate(g.data.lastVerified)}`, 'Cited to official sources'] },
    })),
  ];
  return items.map((i) => ({ params: { path: i.path }, props: i.props }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg(props as OgProps), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
