/**
 * LLC formation services: published prices only, read on each company's own pages (provider-page sources).
 * We haven't bought from or tested any of them. Quote the page; don't infer. When a page doesn't say
 * something, the field says "not stated" rather than guessing.
 *
 * `id` matches src/data/providers.json, so an approved affiliate URL there turns the outbound links on these
 * pages into /go/<id>/ links automatically.
 *
 * Re-check prices monthly (docs/04-launch-plan.md → Maintenance). Promotions change often, so list prices are
 * used and promotions aren't.
 */
import type { Source } from '../content.config';

export interface Plan {
  name: string;
  /** As the page shows it, e.g. "$0 + state fees". */
  price: string;
  /** "One-time", "Renews at $199/yr", "Per year". */
  billing: string;
  includes: string[];
  src: string[];
}

export interface Service {
  id: string;
  name: string;
  /** Where the outbound "Visit" link goes when no affiliate link is active. */
  site: string;
  /** One factual line for cards and the hub table. */
  summary: string;
  /** Cheapest way to get the LLC filed plus a registered agent through this company, service fees only. */
  cost: {
    plan: string;
    year1: number;
    year2: number;
    /** How the two figures add up, in plain words. */
    how: string;
    src: string[];
  };
  /** Registered agent price in the company's words. */
  agent: { text: string; src: string[] };
  ein: { short: string; text: string; src: string[] };
  address: { short: string; src?: string[] };
  /** What the company itself says about founders outside the US. Empty src = nothing found on the pages read. */
  nonUs: { short: string; text: string; src: string[] };
  plans: Plan[];
  /** Renewals, auto-renewing trials and paid extras to watch. */
  watch: { text: string; src: string[] }[];
  sources: Source[];
  checked: string;
}

const P = 'provider-page' as const;

export const SERVICES: Service[] = [
  {
    id: 'bizee',
    name: 'Bizee',
    site: 'https://bizee.com/llc',
    summary: 'Three one-time packages from $0. Every package includes the first year of registered agent service.',
    cost: {
      plan: 'Basic',
      year1: 0,
      year2: 149,
      how: 'Basic is $0 and includes the first year of registered agent service. The agent then renews at $149 a year.',
      src: ['bz-llc', 'bz-ra'],
    },
    agent: { text: 'First year included with every package, then "$149 per year at the current rate."', src: ['bz-llc', 'bz-ra'] },
    ein: { short: 'Standard and up', text: 'In Standard ($199) and Premium ($299), not Basic.', src: ['bz-order'] },
    address: { short: 'First month only', src: ['bz-order'] },
    nonUs: {
      short: 'Not stated',
      text: 'The pages we read don\'t say whether Bizee serves founders outside the US. Its free business phone offer is "only valid for US-based clients."',
      src: ['bz-order'],
    },
    plans: [
      {
        name: 'Basic',
        price: '$0 + state fee',
        billing: 'One-time payment',
        includes: ['LLC filing and state registration', 'Registered agent (first year included)', 'Virtual address (first month included)'],
        src: ['bz-llc', 'bz-order'],
      },
      {
        name: 'Standard',
        price: '$199 + state fee',
        billing: 'One-time payment',
        includes: ['Everything in Basic', 'EIN (federal tax ID)', 'Operating agreement', 'Lifetime compliance alerts', 'Phone and email support'],
        src: ['bz-llc', 'bz-order'],
      },
      {
        name: 'Premium',
        price: '$299 + state fee',
        billing: 'One-time payment',
        includes: ['Everything in Standard', 'Expedited filing', 'Ready-to-use business contracts', 'Domain name and business email'],
        src: ['bz-llc', 'bz-order'],
      },
    ],
    watch: [
      { text: 'The registered agent renews at $149 a year. To cancel, Bizee says you must appoint a new agent with the state and tell Bizee; without notice before it expires, the service may renew.', src: ['bz-ra'] },
      { text: 'The virtual address is included for the first month only.', src: ['bz-order'] },
      { text: "Expedited filing is included in Premium; on the other packages it's a paid add-on.", src: ['bz-order'] },
    ],
    sources: [
      { id: 'bz-llc', title: 'Form an LLC: Start a Business for $0 + State Fees', publisher: 'Bizee', url: 'https://bizee.com/llc', accessed: '2026-12-04', kind: P },
      { id: 'bz-order', title: 'Business formation packages (order page, LLC)', publisher: 'Bizee', url: 'https://orders.bizee.com/form-order-now.php?entityType=LLC', accessed: '2026-12-04', kind: P },
      { id: 'bz-ra', title: 'Registered Agent Service', publisher: 'Bizee', url: 'https://bizee.com/business-management/registered-agent', accessed: '2026-12-03', kind: P },
    ],
    checked: '2026-12-04',
  },
  {
    id: 'northwest',
    name: 'Northwest Registered Agent',
    site: 'https://www.northwestregisteredagent.com/incorporation-service',
    summary: 'One $39 package with the first year of registered agent service, a business address and mail scanning.',
    cost: {
      plan: 'Northwest LLC',
      year1: 39,
      year2: 125,
      how: 'The $39 formation includes the first year of registered agent service, then it\'s $125 a year.',
      src: ['nw-formation'],
    },
    agent: { text: '"Free for first year, just $125/yr after."', src: ['nw-formation'] },
    ein: { short: 'Not listed', text: 'Not listed in the $39 package. Northwest\'s own LLC guide notes the IRS issues EINs at no cost.', src: ['nw-formation', 'nw-llc'] },
    address: { short: 'Included', src: ['nw-formation'] },
    nonUs: { short: 'Not stated', text: "The pages we read don't say whether Northwest serves founders outside the US.", src: [] },
    plans: [
      {
        name: 'Northwest LLC',
        price: '$39 + state fees',
        billing: 'Formation fee',
        includes: [
          'LLC formation filing',
          'Registered agent (first year free, then $125/yr)',
          'Business address and mail scanning',
          'Domain, business email, phone number, website and hosting',
        ],
        src: ['nw-formation'],
      },
    ],
    watch: [{ text: 'After the first year, registered agent service is $125 a year.', src: ['nw-formation'] }],
    sources: [
      { id: 'nw-formation', title: 'Business Formation Services', publisher: 'Northwest Registered Agent', url: 'https://www.northwestregisteredagent.com/incorporation-service', accessed: '2026-12-04', kind: P },
      { id: 'nw-llc', title: 'Start Your LLC Right', publisher: 'Northwest Registered Agent', url: 'https://www.northwestregisteredagent.com/llc', accessed: '2026-12-04', kind: P },
    ],
    checked: '2026-12-04',
  },
  {
    id: 'zenbusiness',
    name: 'ZenBusiness',
    site: 'https://www.zenbusiness.com/pricing-llc/',
    summary: 'A $0 Starter plan plus Pro and Premium plans that renew yearly. Registered agent service is a $199/yr add-on.',
    cost: {
      plan: 'Starter',
      year1: 199,
      year2: 199,
      how: 'Starter is $0 and doesn\'t renew, but no package includes a registered agent. That\'s $199 a year on any package.',
      src: ['zb-llc', 'zb-plans'],
    },
    agent: { text: 'Not in any package. "Available on any package for $199 a year."', src: ['zb-llc'] },
    ein: { short: 'Pro and up', text: 'In Pro ($199/yr) and Premium ($299/yr). On Starter it\'s a $99 add-on.', src: ['zb-plans', 'zb-llc'] },
    address: { short: 'Not listed' },
    nonUs: { short: 'Not stated', text: "The pricing pages we read don't say whether ZenBusiness serves founders outside the US.", src: [] },
    plans: [
      {
        name: 'Starter',
        price: '$0 + state fees',
        billing: 'Does not renew',
        includes: ['Filing with the state, 7 to 10 business days to submit', '100% accuracy guarantee', 'One optional free year of Worry-Free Compliance'],
        src: ['zb-plans'],
      },
      {
        name: 'Pro',
        price: '$199 + state fees',
        billing: 'Renews at $199/yr',
        includes: ['1-day processing', 'Ongoing state compliance filings (annual reports, up to 2 amendments a year)', 'EIN', 'Operating agreement template', 'Logo builder'],
        src: ['zb-plans'],
      },
      {
        name: 'Premium',
        price: '$299 + state fees',
        billing: 'Renews at $299/yr',
        includes: ['Everything in Pro', 'Domain name with privacy and business email', 'Advanced Compliance Protection', 'Business documents library', 'Business advisor consultation'],
        src: ['zb-plans'],
      },
    ],
    watch: [
      { text: 'Pro renews every year at $199 (state fees don\'t apply to the renewal) and Premium at $299.', src: ['zb-plans'] },
      { text: "Starter's free year of Worry-Free Compliance is optional and renews at $199 a year.", src: ['zb-plans'] },
      { text: 'The Business Website Builder trial is preselected at checkout (you can remove it) and renews at $15 a month after 30 days unless you cancel.', src: ['zb-plans'] },
      { text: 'One answer on ZenBusiness\'s plans page says registered agent service is "$99 for the first year, then renews at $199 a year", billed after your LLC is approved. Its price table and its other answers say $199 a year, which is the figure we use. Check your invoice.', src: ['zb-plans'] },
      { text: 'Starter is submitted to the state within 7 to 10 business days; a 1-business-day rush is $79 more.', src: ['zb-plans'] },
      { text: "Processing times don't include the Secretary of State's own processing time.", src: ['zb-plans'] },
    ],
    sources: [
      { id: 'zb-llc', title: 'Start an LLC Online for $0 + State Fees', publisher: 'ZenBusiness', url: 'https://www.zenbusiness.com/pricing-llc/', accessed: '2026-12-04', kind: P },
      { id: 'zb-plans', title: 'ZenBusiness Formation Plans', publisher: 'ZenBusiness', url: 'https://www.zenbusiness.com/pricing-formation-plans/', accessed: '2026-12-04', kind: P },
    ],
    checked: '2026-12-04',
  },
  {
    id: 'legalzoom',
    name: 'LegalZoom',
    site: 'https://www.legalzoom.com/business/business-formation/llc-pricing.html',
    summary: 'Basic from $0, Pro $249 and Premium $299. Pro and Premium start subscriptions that auto-renew monthly.',
    cost: {
      plan: 'Basic',
      year1: 249,
      year2: 249,
      how: 'Basic is $0, and LegalZoom\'s registered agent service is $249 a year, for first-time registered agent customers.',
      src: ['lz-pricing', 'lz-ra'],
    },
    agent: { text: 'Sold separately: "$249/year", auto-renewing; the price is for first-time registered agent customers.', src: ['lz-ra'] },
    ein: { short: 'Pro and up', text: 'In Pro ($249) and Premium ($299), not Basic.', src: ['lz-pricing'] },
    address: { short: 'Not listed' },
    nonUs: { short: 'Not stated', text: "The pricing page we read doesn't say whether LegalZoom serves founders outside the US.", src: [] },
    plans: [
      { name: 'Basic', price: '$0 + state filing fees', billing: 'Package price', includes: ['Articles of organization', 'Name check', 'Tax consult from 1-800Accountant'], src: ['lz-pricing'] },
      {
        name: 'Pro',
        price: '$249 + state filing fees',
        billing: 'Package price',
        includes: ['Everything in Basic', 'Operating agreement', 'EIN', '30 days of attorney consultations', '150+ legal documents and eSignatures for 1 year', 'Website powered by Wix'],
        src: ['lz-pricing'],
      },
      {
        name: 'Premium',
        price: '$299 + state filing fees',
        billing: 'Package price',
        includes: ['Everything in Pro', '6 months of bookkeeping tools', 'Proposals, invoices, expense and mileage tracking'],
        src: ['lz-pricing'],
      },
    ],
    watch: [
      { text: 'The attorney consultations in Pro and Premium auto-renew at $49 a month after 30 days unless you cancel.', src: ['lz-pricing'] },
      { text: "Premium's bookkeeping tools auto-renew at $9.99 a month after 6 months unless you cancel.", src: ['lz-pricing'] },
      { text: 'Registered agent service auto-renews, and its renewal rate can change.', src: ['lz-ra'] },
    ],
    sources: [
      { id: 'lz-pricing', title: 'LLC pricing', publisher: 'LegalZoom', url: 'https://www.legalzoom.com/business/business-formation/llc-pricing.html', accessed: '2026-12-04', kind: P },
      { id: 'lz-ra', title: 'Registered agent services', publisher: 'LegalZoom', url: 'https://www.legalzoom.com/business/business-operations/registered-agent-overview.html', accessed: '2026-12-04', kind: P },
    ],
    checked: '2026-12-04',
  },
  {
    id: 'doola',
    name: 'doola',
    site: 'https://www.doola.com/pricing/',
    summary: 'Yearly plans for founders anywhere. Starter includes the filing, EIN, registered agent and a US mailing address.',
    cost: {
      plan: 'Starter',
      year1: 297,
      year2: 297,
      how: 'Starter is $297 a year and includes the registered agent, so the yearly price is the whole service cost.',
      src: ['doola-pricing', 'doola-formation'],
    },
    agent: { text: 'Included in every formation plan, starting with Starter.', src: ['doola-formation'] },
    ein: { short: 'Included', text: 'Included in Starter. Tax and Compliance gets it "up to 2 weeks faster."', src: ['doola-formation'] },
    address: { short: 'Included', src: ['doola-formation'] },
    nonUs: {
      short: 'Yes',
      text: 'Asked whether you need to be a US citizen, doola answers "No, you don\'t!" and says it works with entrepreneurs from around the world. It lists 4 to 6 weeks on average for business documents for non-US residents, against 1 to 2 business days for US residents.',
      src: ['doola-pricing', 'doola-formation'],
    },
    plans: [
      {
        name: 'Starter',
        price: '$297/yr + state fees',
        billing: 'Billed annually',
        includes: ['LLC filed in 1 to 2 business days', 'EIN', 'Registered agent', 'US mailing address', 'Guidance to apply for a US bank account (via Mercury)'],
        src: ['doola-pricing', 'doola-formation'],
      },
      {
        name: 'Tax and Compliance',
        price: '$1,999/yr + state fees',
        billing: 'Billed annually',
        includes: ['Everything in Starter', 'Federal (IRS) and state tax filing', '1:1 tax consultation', 'Bookkeeping and invoicing software'],
        src: ['doola-pricing', 'doola-formation'],
      },
      {
        name: 'Business-in-a-Box',
        price: '$2,999/yr or $329/mo + state fees',
        billing: 'Annual or monthly',
        includes: ['Everything in Tax and Compliance', 'Dedicated bookkeeper', 'Monthly financial statements', 'Estimated quarterly taxes'],
        src: ['doola-pricing', 'doola-formation'],
      },
    ],
    watch: [
      { text: 'Plans are yearly: Starter is $297 every year, not once.', src: ['doola-pricing'] },
      { text: 'IRS and state tax filing starts with Tax and Compliance ($1,999/yr), not Starter.', src: ['doola-formation'] },
      { text: 'State fees are extra and paid to the state through doola.', src: ['doola-pricing'] },
    ],
    sources: [
      { id: 'doola-pricing', title: 'Pricing', publisher: 'doola', url: 'https://www.doola.com/pricing/', accessed: '2026-12-04', kind: P },
      { id: 'doola-formation', title: 'Formation', publisher: 'doola', url: 'https://www.doola.com/formation/', accessed: '2026-12-04', kind: P },
    ],
    checked: '2026-12-04',
  },
  {
    id: 'firstbase',
    name: 'Firstbase',
    site: 'https://www.firstbase.io/pricing',
    summary: 'A one-time Start fee for Delaware or Wyoming. A registered agent and a US address are required and billed yearly.',
    cost: {
      plan: 'Start',
      year1: 713,
      year2: 614,
      how: 'Start is $99 one-time. The page says a registered agent ($299/yr per state) and a US address (Mailroom from $315/yr) are required.',
      src: ['fb-pricing'],
    },
    agent: { text: '"$299 Annually · Per state". "Registered agent services are required for incorporation."', src: ['fb-pricing'] },
    ein: { short: 'Included', text: 'Start includes "Expedited Tax ID (EIN) setup."', src: ['fb-pricing'] },
    address: { short: 'Required, $315/yr', src: ['fb-pricing'] },
    nonUs: {
      short: 'Yes',
      text: 'Its tax filing product has a tab for "Non-US owned Single-Member LLCs" that lists Forms 5472, and the page cites customers in "190+ Countries."',
      src: ['fb-pricing'],
    },
    plans: [
      {
        name: 'Start',
        price: '$99 one-time + state fee',
        billing: 'One-time fee (shown against a crossed-out $399)',
        includes: ['Company formation in Delaware or Wyoming', 'EIN setup', 'Essential company documents', 'Help opening a bank account with a banking partner'],
        src: ['fb-pricing'],
      },
      { name: 'Agent', price: '$299/yr per state', billing: 'Annually', includes: ['Registered agent in all 50 states', 'Compliance reminders', 'State annual report and franchise tax filings'], src: ['fb-pricing'] },
      { name: 'Mailroom', price: '$35/mo or $315/yr', billing: 'Monthly or yearly', includes: ['Physical business address in a state of your choice', 'Unlimited mail scans'], src: ['fb-pricing'] },
    ],
    watch: [
      { text: 'Start forms companies in Delaware or Wyoming only.', src: ['fb-pricing'] },
      { text: 'The registered agent and the US address are yearly costs on top of Start, and the agent is per state.', src: ['fb-pricing'] },
      { text: 'The page also shows the offer "Formation is on us. Pay only your state fee." next to the $99 price. Check the checkout total.', src: ['fb-pricing'] },
    ],
    sources: [{ id: 'fb-pricing', title: 'Pricing', publisher: 'Firstbase', url: 'https://www.firstbase.io/pricing', accessed: '2026-12-04', kind: P }],
    checked: '2026-12-04',
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.id === slug);
