import type { DueRule, Obligation, StateData } from '../content.config';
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

/** Short, consistent wording for a due rule. Official wording stays in `dueText`. */
export function dueSummary(rule: DueRule): string {
  switch (rule.type) {
    case 'fixed':
      return `${MONTHS[rule.month - 1]} ${rule.day} each year`;
    case 'anniversary-month':
      return rule.day === 'last'
        ? 'Last day of the month the LLC was formed, each year'
        : `${ordinal(rule.day)} day of the month the LLC was formed, each year`;
    case 'window':
      return `Between ${MONTHS[rule.start.month - 1]} ${rule.start.day} and ${MONTHS[rule.end.month - 1]} ${rule.end.day}`;
    case 'other':
      return 'See rule below';
  }
}

export function feeLabel(o: Obligation): string {
  return o.fee.basis === 'minimum' ? `${usd(o.fee.amount)} minimum` : usd(o.fee.amount);
}

/** Cheapest standard formation fee across filing methods. */
export const formationFee = (s: StateData) => Math.min(...s.llc.formation.fees.map((f) => f.amount));

/** Minimum state cost per year to keep the LLC in good standing (biennial fees annualised). */
export const yearlyStateCost = (s: StateData) =>
  s.llc.recurring.reduce((sum, o) => sum + (o.frequency === 'biennial' ? o.fee.amount / 2 : o.fee.amount), 0);

export const isStale = (iso: string, now = new Date()) =>
  (now.getTime() - new Date(iso + 'T00:00:00Z').getTime()) / 86_400_000 > SITE.staleAfterDays;

export const methodLabel: Record<string, string> = {
  online: 'Online',
  mail: 'By mail',
  'in-person': 'In person',
  fax: 'By fax',
  email: 'By email',
};

/** Compact due date for cards and stat tiles: "June 1", "Anniversary month", "Jan 1 – May 1". */
export function shortDue(rule: DueRule): string {
  const mon = (m: number) => MONTHS[m - 1].slice(0, 3);
  switch (rule.type) {
    case 'fixed':
      return `${MONTHS[rule.month - 1]} ${rule.day}`;
    case 'anniversary-month':
      return 'Anniversary month';
    case 'window':
      return `${mon(rule.start.month)} ${rule.start.day} – ${mon(rule.end.month)} ${rule.end.day}`;
    case 'other':
      return 'See guide';
  }
}

/** Yearly state cost as shown in tables/cards: "$60+", "$400", "$0". "+" marks a minimum that can be higher. */
export const yearlyLabel = (s: StateData) =>
  s.llc.recurring.length ? `${usd(yearlyStateCost(s))}${s.llc.recurring.some((r) => r.fee.basis === 'minimum') ? '+' : ''}` : '$0';
