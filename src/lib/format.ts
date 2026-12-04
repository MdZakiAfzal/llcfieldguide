import type { Obligation, StateData } from '../content.config';
import { SITE } from '../config/site';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const usd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);

/** "2026-12-02" -> "December 2, 2026" (parsed as a calendar date, no timezone drift). */
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

export const monthYear = (iso: string) => {
  const [y, m] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

const every = (o: Obligation) => (o.frequency === 'biennial' ? 'every two years' : o.frequency === 'quarterly' ? 'each quarter' : 'each year');

/** Short, consistent wording for a due rule. Official wording stays in `dueText`. */
export function dueSummary(o: Obligation): string {
  const rule = o.due;
  switch (rule.type) {
    case 'fixed':
      return `${MONTHS[rule.month - 1]} ${rule.day} ${every(o)}`;
    case 'anniversary-month':
      return rule.day === 'last'
        ? `Last day of the month the LLC was formed, ${every(o)}`
        : `${ordinal(rule.day)} day of the month the LLC was formed, ${every(o)}`;
    case 'window':
      return `Between ${MONTHS[rule.start.month - 1]} ${rule.start.day} and ${MONTHS[rule.end.month - 1]} ${rule.end.day}${o.frequency === 'biennial' ? ', every two years' : ''}`;
    case 'other':
      return o.dueShort ?? 'See the rule below';
  }
}

/** Compact due date for cards and stat tiles: "June 1", "Anniversary month", "Jan 1 – May 1". */
export function shortDue(o: Obligation): string {
  const rule = o.due;
  const mon = (m: number) => MONTHS[m - 1].slice(0, 3);
  const two = o.frequency === 'biennial' ? ', every 2 years' : o.frequency === 'quarterly' ? ', quarterly' : '';
  switch (rule.type) {
    case 'fixed':
      return `${MONTHS[rule.month - 1]} ${rule.day}${two}`;
    case 'anniversary-month':
      return `Anniversary month${two}`;
    case 'window':
      return `${mon(rule.start.month)} ${rule.start.day} – ${mon(rule.end.month)} ${rule.end.day}${two}`;
    case 'other':
      return o.dueShort ?? 'See below';
  }
}

export const freqText = (o: Obligation) => (o.frequency === 'biennial' ? 'every two years' : o.frequency === 'quarterly' ? 'per quarter' : 'per year');

export function feeLabel(o: Obligation): string {
  if (o.fee.basis === 'conditional') return o.fee.amount > 0 ? `${usd(o.fee.amount)}+ if it applies` : 'Varies, if it applies';
  return o.fee.basis === 'minimum' ? `${usd(o.fee.amount)} minimum` : usd(o.fee.amount);
}

/** Splits a state's recurring obligations into what everyone pays and what applies only in some cases. */
export function recurringBreakdown(s: StateData) {
  const fixed = s.llc.recurring.filter((o) => o.fee.basis !== 'conditional');
  const conditional = s.llc.recurring.filter((o) => o.fee.basis === 'conditional');
  const annual = fixed.filter((o) => o.frequency !== 'biennial').reduce((n, o) => n + o.fee.amount * (o.frequency === 'quarterly' ? 4 : 1), 0);
  const biennial = fixed.filter((o) => o.frequency === 'biennial').reduce((n, o) => n + o.fee.amount, 0);
  const canBeHigher = conditional.length > 0 || fixed.some((o) => o.fee.basis === 'minimum');
  return { fixed, conditional, annual, biennial, canBeHigher };
}

/** Plain-English recurring cost for a state page: "$800 a year + $20 every two years (more in some cases)". */
export function recurringSummary(s: StateData): string {
  const r = recurringBreakdown(s);
  const parts = [
    ...(r.annual > 0 ? [`${usd(r.annual)}${r.fixed.some((o) => o.fee.basis === 'minimum') ? ' minimum' : ''} a year`] : []),
    ...(r.biennial > 0 ? [`${usd(r.biennial)} every two years`] : []),
  ];
  const base = parts.length ? parts.join(' + ') : 'no yearly state fee';
  return r.conditional.length ? `${base} (more in some cases)` : base;
}

/** Cheapest standard formation fee across filing methods. */
/** Cheapest fee to file the formation document itself. */
export const filingFee = (s: StateData) => Math.min(...s.llc.formation.fees.map((f) => f.amount));
/** Name reservation fee when the state requires one before you file (Alabama does), else 0. */
export const requiredReservationFee = (s: StateData) => (s.llc.nameReservation?.required ? (s.llc.nameReservation.fee ?? 0) : 0);
/** Least you pay the state to form the LLC: the cheapest filing plus any required name reservation. Rankings, tables and the calculator use this. */
export const formationFee = (s: StateData) => filingFee(s) + requiredReservationFee(s);
/** "a" or "an" before a state name, by sound (Utah takes "a"). */
export const an = (word: string) => (/^[AEIO]/i.test(word) ? 'an' : 'a');

/** Minimum state cost per year to keep the LLC in good standing (biennial fees averaged; conditional fees excluded). */
export const yearlyStateCost = (s: StateData) =>
  s.llc.recurring
    .filter((o) => o.fee.basis !== 'conditional')
    .reduce((sum, o) => sum + (o.frequency === 'biennial' ? o.fee.amount / 2 : o.frequency === 'quarterly' ? o.fee.amount * 4 : o.fee.amount), 0);

export const isStale = (iso: string, now = new Date()) =>
  (now.getTime() - new Date(iso + 'T00:00:00Z').getTime()) / 86_400_000 > SITE.staleAfterDays;

export const methodLabel: Record<string, string> = {
  online: 'Online',
  mail: 'By mail',
  'in-person': 'In person',
  fax: 'By fax',
  email: 'By email',
};

/** Yearly state cost for comparison tables/charts: "$60+", "$400", "$4.50+" (biennial fees averaged). "+" = can be higher. */
export const yearlyLabel = (s: StateData) => `${usd(yearlyStateCost(s))}${recurringBreakdown(s).canBeHigher ? '+' : ''}`;

/** "Online, by mail or in person" (capitalised first word) or "online, by mail or in person". */
export function methodsText(methods: string[], capitalise = true): string {
  const words = methods.map((m) => methodLabel[m].toLowerCase());
  const text = words.length <= 2 ? words.join(' or ') : `${words.slice(0, -1).join(', ')} or ${words.at(-1)}`;
  return capitalise ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

/** True when the state doesn't require a registered agent (New York: none needed; Minnesota: optional, office still required). */
export const agentOptional = (s: StateData) => !!s.llc.registeredAgent.agentOptional || !s.llc.registeredAgent.physicalAddressRequired;
