/**
 * Diagrams and charts for guides. In a guide's Markdown, put `{{fig:<id>}}` on a line of its own; GuidePage swaps
 * it for the HTML below before citations are resolved, so `[[source-id]]` tokens work here and must exist in that
 * guide's `sources` (an unknown id fails the build, like everywhere else).
 *
 * Rule: a figure only restates facts the guide's text already gives, with the same sources. No new claims here.
 * Styles: "figures" in src/styles/global.css. Plain HTML/CSS (not images), so they use the site fonts, stay sharp,
 * reflow on phones and are read out by screen readers.
 */
import { getEntry } from 'astro:content';
import { formationFee, yearlyStateCost, yearlyLabel, usd } from './format';

type Html = string;

const head = (title: string, sub?: string) =>
  `<figcaption><span class="fig-title">${title}</span>${sub ? `<span class="fig-sub">${sub}</span>` : ''}</figcaption>`;
const note = (text?: string) => (text ? `<p class="fig-note">${text}</p>` : '');
const pct = (v: number, max: number) => `${Math.max(0, Math.min(100, (v / max) * 100)).toFixed(2)}%`;

/* ---------- durations: how long things take, on one time axis ---------- */
interface DurRow {
  label: string;
  text: Html;
  /** End of the bar in axis units. 0 draws a dot ("same day"). */
  to: number;
  /** Start of a range (e.g. 9 to 11 weeks): drawn solid from here, faint before it. */
  from?: number;
  /** Greyed out: the route exists but probably isn't for this reader. */
  muted?: boolean;
}
function durations(o: { title: string; sub?: string; max: number; ticks: [number, string][]; rows: DurRow[]; note?: Html }): Html {
  const rows = o.rows
    .map((r) => {
      const mark =
        r.to === 0
          ? `<span class="dur-dot"></span>`
          : (r.from ? `<span class="dur-bar lead" style="width:${pct(r.from, o.max)}"></span>` : '') +
            `<span class="dur-bar" style="left:${pct(r.from ?? 0, o.max)};width:${pct(r.to - (r.from ?? 0), o.max)}"></span>`;
      return `<div class="dur-row${r.muted ? ' muted' : ''}"><div class="dur-label"><strong>${r.label}</strong> <span>${r.text}</span></div><div class="dur-track" aria-hidden="true">${mark}</div></div>`;
    })
    .join('');
  const axis = o.ticks.map(([v, l]) => `<span style="left:${pct(v, o.max)}">${l}</span>`).join('');
  return `<figure class="fig">${head(o.title, o.sub)}<div class="dur" style="--ticks:${o.ticks.length - 1}">${rows}<div class="dur-row dur-axis-row" aria-hidden="true"><div></div><div class="fig-axis">${axis}</div></div></div>${note(o.note)}</figure>`;
}

/* ---------- stops: a sequence (dates, or who hands what to whom) ---------- */
interface Stop {
  kicker?: string;
  title: string;
  text: Html;
  hot?: boolean;
  /** Label on the connector to the next stop. */
  next?: Html;
}
const stopList = (items: Stop[], cols = items.length) =>
  `<ol class="stops" style="--n:${cols}">${items
    .map(
      (s) =>
        `<li class="stop${s.hot ? ' hot' : ''}">${s.kicker ? `<span class="stop-k">${s.kicker}</span>` : ''}<strong>${s.title}</strong><span class="stop-t">${s.text}</span>${s.next ? `<span class="via">${s.next}</span>` : ''}</li>`,
    )
    .join('')}</ol>`;
function stops(o: { title: string; sub?: string; items: Stop[]; note?: Html }): Html {
  return `<figure class="fig">${head(o.title, o.sub)}${stopList(o.items)}${note(o.note)}</figure>`;
}
function stopRows(o: { title: string; sub?: string; rows: { label: string; items: Stop[] }[]; note?: Html }): Html {
  const cols = Math.max(...o.rows.map((r) => r.items.length));
  const rows = o.rows.map((r) => `<div class="stop-row"><p class="stop-row-label">${r.label}</p>${stopList(r.items, cols)}</div>`).join('');
  return `<figure class="fig">${head(o.title, o.sub)}${rows}${note(o.note)}</figure>`;
}

/* ---------- bars: amounts per row, one or two series ---------- */
export interface BarRow {
  label: Html;
  /** One entry per series, same order as `series`. */
  values: { v: number; text: Html }[];
  aside?: Html;
}
/** Also used outside guides (e.g. /services/); run the result through withCitations with that page's citer. */
export function bars(o: { title: string; sub?: string; series: string[]; max: number; ticks: [number, string][]; rows: BarRow[]; note?: Html }): Html {
  const legend =
    o.series.length > 1
      ? `<p class="bars-legend" aria-hidden="true">${o.series.map((s, i) => `<span class="key s${i}">${s}</span>`).join('')}</p>`
      : '';
  const rows = o.rows
    .map(
      (r) =>
        `<div class="bars-row"><div class="bars-label">${r.label}${r.aside ? `<small>${r.aside}</small>` : ''}</div><div class="bars-vals">${r.values
          .map(
            (x, i) =>
              `<div class="bars-line"><span class="bars-bar s${i}" style="--w:${pct(x.v, o.max)}" aria-hidden="true"></span><span class="bars-val">${o.series.length > 1 ? `<span class="sr-only">${o.series[i]}: </span>` : ''}${x.text}</span></div>`,
          )
          .join('')}</div></div>`,
    )
    .join('');
  const axis = o.ticks.map(([v, l]) => `<span style="--x:${pct(v, o.max)}">${l}</span>`).join('');
  return `<figure class="fig">${head(o.title, o.sub)}${legend}<div class="bars${o.series.length === 1 ? ' solo' : ''}">${rows}<div class="bars-row bars-axis-row" aria-hidden="true"><div></div><div class="fig-axis bars-axis">${axis}</div></div></div>${note(o.note)}</figure>`;
}

/* ---------- panel: who does what ---------- */
function panel(o: { title: string; sub?: string; cells: { kicker: string; title: string; items: Html[] }[]; note?: Html }): Html {
  const cells = o.cells
    .map((c) => `<div class="panel-cell"><span class="stop-k">${c.kicker}</span><strong>${c.title}</strong><ul>${c.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`)
    .join('');
  return `<figure class="fig">${head(o.title, o.sub)}<div class="panel">${cells}</div>${note(o.note)}</figure>`;
}

/* ================= the figures ================= */

const FIGURES: Record<string, () => Html | Promise<Html>> = {
  /** /non-resident/ein-without-ssn/ */
  'ein-routes': () =>
    durations({
      title: 'How long each route takes',
      sub: 'What the IRS says for applicants outside the US',
      max: 5,
      ticks: [[0, '0'], [1, '1 week'], [2, '2'], [3, '3'], [4, '4'], [5, '5 weeks']],
      rows: [
        { label: 'Fax', to: 0.8, text: 'Generally within 4 business days [[irs-ss4]]' },
        { label: 'Mail', to: 4, text: 'Approximately 4 weeks [[irs-ss4]]' },
        {
          label: 'Phone',
          to: 0,
          muted: true,
          text: 'Assigned during the call [[irs-ss4]], but the IRS manual lists phone applications only for businesses organized outside the US [[irs-irm-ein]]',
        },
      ],
      note: 'Current times can run longer. The IRS update of November 27, 2026 showed faxed SS-4s processed 5 business days after receipt and paper SS-4s within 30 days. [[irs-processing-status]]',
    }),

  /** /non-resident/itin-vs-ein/ */
  'itin-ein-time': () =>
    durations({
      title: 'Time to get each number from abroad',
      sub: 'IRS figures',
      max: 12,
      ticks: [[0, '0'], [4, '4 weeks'], [8, '8'], [12, '12 weeks']],
      rows: [
        { label: 'EIN by fax', to: 0.8, text: 'Generally within 4 business days [[irs-ss4]]' },
        { label: 'EIN by mail', to: 4, text: 'About 4 weeks [[irs-ss4]]' },
        { label: 'ITIN', from: 9, to: 11, text: '9 to 11 weeks [[irs-itin-apply]]' },
      ],
      note: "Your LLC needs the EIN. You personally need an ITIN only if you have a federal tax purpose, such as filing a US return, and can't get an SSN. [[irs-ein-info, irs-itin]]",
    }),

  /** /non-resident/form-5472/ */
  '5472-calendar': () =>
    stops({
      title: 'When Form 5472 is due',
      sub: 'For an LLC on the calendar year',
      items: [
        {
          kicker: 'Jan 1 to Dec 31',
          title: 'Tax year',
          text: "The LLC uses its owner's US tax year, or the calendar year if the owner has none. [[irs-i5472]]",
          next: '15th day of the 4th month [[irs-i1120]]',
        },
        {
          kicker: 'April 15',
          title: 'Due date',
          hot: true,
          text: 'Fax or mail Form 5472 with the pro forma Form 1120. Or file Form 7004 by this date to extend. [[irs-i5472]]',
          next: 'Automatic extension, generally 6 months [[irs-i7004]]',
        },
        {
          kicker: 'October 15',
          title: 'Extended due date',
          text: 'If you filed Form 7004 in time. The IRS writes only if it disallows the extension. [[irs-i7004]]',
        },
      ],
      note: 'A due date on a weekend or legal holiday moves to the next business day. [[irs-i1120]] The penalty for not filing is $25,000. [[irs-i5472]]',
    }),

  /** /non-resident/form-us-llc/ */
  'llc-who': () =>
    panel({
      title: 'Who you deal with',
      sub: 'The nine steps, grouped by who handles them',
      cells: [
        {
          kicker: 'The state',
          title: 'Forming and keeping the LLC',
          items: [
            '<a href="#step-2-choose-a-state">2. Choose a state</a>',
            '<a href="#step-3-appoint-a-registered-agent">3. Registered agent</a>',
            '<a href="#step-4-file-the-formation-document">4. Formation document</a>',
            '<a href="#state-filings">8. Annual report or tax</a>',
          ],
        },
        {
          kicker: 'The IRS',
          title: 'Federal tax',
          items: [
            '<a href="#step-5-get-an-ein">5. EIN</a>',
            '<a href="#form-5472-and-the-pro-forma-form-1120">8. Form 5472</a>',
            '<a href="#step-9-understand-your-us-tax-position">9. Your US tax position</a>',
          ],
        },
        { kicker: 'FinCEN', title: 'Ownership reporting', items: ['<a href="#step-6-check-boi-reporting-with-fincen">6. Check BOI reporting</a>'] },
        { kicker: 'A bank', title: 'Money in and out', items: ['<a href="#step-7-open-a-us-bank-account">7. US bank account</a>'] },
      ],
    }),

  /** /guides/what-is-a-registered-agent/ */
  'ra-relay': () =>
    stops({
      title: 'What a registered agent does with your mail',
      items: [
        {
          kicker: 'Someone sends',
          title: 'Legal papers or state notices',
          text: 'Papers starting a lawsuit, or official mail from the state, such as the annual report Illinois sends. [[wy-ra-guide, il-llc-online, il-guide-c334]]',
          next: 'Served on, or mailed to',
        },
        {
          kicker: 'In the state',
          title: 'Your registered agent',
          hot: true,
          text: 'Receives service of process and other official communication on the LLC\'s behalf (Georgia calls it the "mailbox"). [[ga-faq]]',
          next: 'Forwarded to',
        },
        {
          kicker: 'Anywhere',
          title: 'You',
          text: 'In North Carolina\'s words, the agent\'s duty is to forward any notice, process or demand to the last known address of the entity. [[nc-ra-info]]',
        },
      ],
      note: 'If you live abroad, the agent is how these papers reach you, so keep its record of your contact details up to date. [[nc-ra-info]]',
    }),

  /** /non-resident/us-bank-account/ */
  'fdic-paths': () =>
    stopRows({
      title: 'Where FDIC insurance applies',
      sub: 'Bank account vs an account through a nonbank (fintech)',
      rows: [
        {
          label: 'Account at an FDIC-insured bank',
          items: [
            { kicker: 'You', title: 'Your deposit', text: 'Goes straight into the bank.', next: 'Deposited at' },
            {
              kicker: 'Insured',
              title: 'FDIC-insured bank',
              hot: true,
              text: 'Covered up to at least $250,000: per depositor, per bank, per ownership category. [[fdic-third-party-apps, fdic-understanding-di]]',
            },
          ],
        },
        {
          label: 'Account through a nonbank company',
          items: [
            { kicker: 'You', title: 'Your money', text: 'Sent to the nonbank company first.', next: 'Sent to' },
            {
              kicker: 'Never insured',
              title: 'Nonbank company',
              text: '"Nonbank companies themselves are never FDIC-insured," and insurance doesn\'t cover the company failing. [[fdic-third-party-apps]]',
              next: 'Placed with',
            },
            {
              kicker: 'Maybe insured',
              title: 'Partner bank',
              text: 'You may get pass-through coverage if this bank fails, but only once the money is deposited here and other conditions are met. [[fdic-third-party-apps]]',
            },
          ],
        },
      ],
      note: "The FDIC suggests finding out which bank holds your money and checking it's FDIC-insured with its BankFind tool. [[fdic-third-party-apps]]",
    }),

  /** /guides/registered-agent-cost/ */
  'ra-prices': () => {
    const rows: [string, number, Html, string?][] = [
      ['Northwest Registered Agent', 125, '$125 [[northwest-ra]]', '$100 a year per state for five or more states'],
      ['Bizee', 149, '$149 [[bizee-ra]]', 'First year included if you form through Bizee'],
      ['Harbor Compliance', 159, '$159 [[harbor-ra]]', 'New customers pay $99 the first year'],
      ['ZenBusiness', 199, '$199 [[zenbusiness-ra]]', '$99 the first year if you switch or form there'],
      ['Registered Agents Inc.', 200, '$200 [[rai-ra]]', 'Includes filing your annual report'],
      ['LegalZoom', 249, '$249 [[legalzoom-ra]]', 'For first-time registered agent customers'],
      ['doola', 297, '$297 [[doola-ra]]', "Page doesn't say if per state"],
      ['Firstbase', 299, '$299 [[firstbase-ra]]', 'Per state'],
    ];
    return bars({
      title: 'Published yearly price, after any first-year offer',
      sub: "Each company's published price, per year, lowest first",
      series: ['Per year'],
      max: 300,
      ticks: [[0, '$0'], [100, '$100'], [200, '$200'], [300, '$300']],
      rows: rows.map(([label, v, text, aside]) => ({ label: `<strong>${label}</strong>`, aside, values: [{ v, text }] })),
      note: 'Prices as published on December 3, 2026 (Northwest: an archived copy from November 13, 2026). Being your own agent costs nothing where the state allows it. State fees are separate.',
    });
  },

  /** /non-resident/best-state-non-resident/ (numbers come from the same state data as the state pages) */
  'state-costs': async () => {
    const picks: [string, string, string][] = [
      ['new-mexico', '[[nm-statute]]', '[[nm-statute]]'],
      ['wyoming', '[[wy-fee-schedule]]', '[[wy-fee-schedule]]'],
      ['delaware', '[[de-fee-schedule]]', '[[de-tax-instructions]]'],
      ['florida', '[[fl-llc-fees]]', '[[fl-llc-fees]]'],
      ['texas', '[[tx-fee-schedule]]', '[[tx-cpa-pir, tx-cpa-franchise]]'],
    ];
    const rows: BarRow[] = [];
    for (const [slug, formCite, yearCite] of picks) {
      const s = (await getEntry('states', slug))?.data;
      if (!s) throw new Error(`figures: state ${slug} not found`);
      const year = yearlyStateCost(s);
      rows.push({
        label: `<a href="/llc/${slug}/"><strong>${s.name}</strong></a>`,
        values: [
          { v: formationFee(s), text: `${usd(formationFee(s))} ${formCite}` },
          { v: year, text: `${year === 0 ? '$0' : yearlyLabel(s)} ${yearCite}` },
        ],
      });
    }
    return bars({
      title: 'The fee to form and the yearly state cost',
      sub: 'Five states non-residents often compare',
      series: ['To form (once)', 'Each year'],
      max: 400,
      ticks: [[0, '$0'], [100, '$100'], [200, '$200'], [300, '$300'], [400, '$400']],
      rows,
      note: "Yearly cost is the main state filing or tax at its minimum. Wyoming's can be higher if the LLC has more Wyoming assets; Texas charges franchise tax only above its no-tax-due threshold. A commercial registered agent, if you hire one, is extra.",
    });
  },
};

const TOKEN = /<p>\{\{fig:([a-z0-9-]+)\}\}<\/p>/g;

/** Replaces `{{fig:id}}` paragraphs in rendered guide HTML. Unknown ids fail the build. Run before withCitations. */
export async function withFigures(html: string): Promise<string> {
  const ids = [...html.matchAll(TOKEN)].map((m) => m[1]);
  const out = new Map<string, string>();
  for (const id of ids) {
    const make = FIGURES[id];
    if (!make) throw new Error(`Unknown figure "{{fig:${id}}}". Add it to src/lib/figures.ts.`);
    out.set(id, await make());
  }
  return html.replace(TOKEN, (_, id: string) => out.get(id)!);
}
