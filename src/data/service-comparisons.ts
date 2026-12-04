/**
 * Provider-vs-provider comparisons (template F2), at /compare/<slug>/.
 *
 * Prices, plans, agent, EIN, address and non-US facts come from src/data/services.ts, so a price change there
 * updates these pages too. What lives here is only what's specific to the pair: extra table rows, the written
 * "where they differ" section, and the FAQ.
 *
 * Text may use [[source ids]] from either company's `sources` in services.ts, or from `extraSources` below.
 * Simple inline HTML (<a>, <strong>) is allowed. Facts only: no ratings, no "we tried it", no winner.
 *
 * `status: 'draft'` pages build only on the dev server, for the owner to read before they go live.
 * Only pairs people search for get a page (docs/02-keyword-research.md, section F).
 */
import type { Source } from '../content.config';

export interface ServiceComparison {
  slug: string;
  /** Service ids from services.ts, in the order shown. */
  a: string;
  b: string;
  status: 'draft' | 'verified';
  /** When the pair-specific facts below were last read on both companies' pages. */
  checked: string;
  /** Extra table rows: [label, company a, company b]. */
  rows: [string, string, string][];
  differences: string[];
  faq: { q: string; a: string }[];
  extraSources?: Source[];
}

export const SERVICE_COMPARISONS: ServiceComparison[] = [
  {
    slug: 'zenbusiness-vs-legalzoom',
    a: 'zenbusiness',
    b: 'legalzoom',
    status: 'draft',
    checked: '2026-12-04',
    rows: [
      [
        'Filing speed',
        'Starter: submitted to the state within 7 to 10 business days, or 1 business day for $79 more. Pro and Premium: 1 business day. The state\'s own processing time is extra. [[zb-plans]]',
        'Not stated on its pricing page.',
      ],
      [
        'Annual report filing for you',
        'In Pro and Premium: state-required annual report filings and up to 2 amendments a year. [[zb-plans]] The page doesn\'t say whether the state\'s own fee is included.',
        'Not listed in any package. Its registered agent service includes email reminders about annual report deadlines. [[lz-ra]]',
      ],
      [
        'Refunds and guarantees',
        '60-day money-back guarantee, minus state and other third-party fees, plus a 100% accuracy guarantee. [[zb-plans]]',
        'A 100% Accurate Filing Guarantee: if a filing is rejected or wrong because of LegalZoom\'s error, it corrects it at no extra cost. [[lz-pricing]]',
      ],
    ],
    differences: [
      '<strong>Neither includes a registered agent in a package.</strong> ZenBusiness adds one for $199 a year on any package. [[zb-llc]] LegalZoom\'s is $249 a year, renews at the purchase rate (which can change), and that price is for first-time registered agent customers. [[lz-ra]]',
      '<strong>How the paid plans bill.</strong> ZenBusiness Pro and Premium are yearly plans that renew at $199 and $299, before any registered agent. [[zb-plans]] LegalZoom shows Pro ($249) and Premium ($299) as package prices, with included subscriptions that renew monthly unless you cancel: attorney consultations at $49 a month after 30 days, and Premium\'s bookkeeping tools at $9.99 a month after 6 months. [[lz-pricing]]',
      '<strong>Annual reports.</strong> ZenBusiness Pro and Premium include filing your state-required annual reports. [[zb-plans]] LegalZoom\'s packages don\'t list annual report filing; its registered agent service sends deadline reminders. [[lz-ra]]',
      '<strong>EIN.</strong> Both include an EIN from Pro up. [[zb-plans, lz-pricing]] ZenBusiness also sells it on Starter for $99. [[zb-plans]] The IRS itself doesn\'t charge for an EIN. [[irs-ein]]',
      '<strong>Attorney access.</strong> LegalZoom Pro and Premium include 30 days of unlimited 30-minute attorney consultations on new topics. [[lz-pricing]] ZenBusiness\'s plans don\'t list attorney consultations; Premium includes a business advisor consultation. [[zb-plans]]',
    ],
    faq: [
      {
        q: 'Is ZenBusiness cheaper than LegalZoom?',
        a: 'On published prices, for the cheapest setup with a registered agent, yes: $199 a year for ZenBusiness Starter plus its agent, against $249 a year for LegalZoom Basic plus its agent, before state fees. [[zb-llc, lz-pricing, lz-ra]] The paid plans with an EIN are $199 a year for ZenBusiness Pro and $249 for LegalZoom Pro. [[zb-plans, lz-pricing]]',
      },
      {
        q: 'Does ZenBusiness or LegalZoom include a registered agent?',
        a: 'Not in any package. ZenBusiness charges $199 a year [[zb-llc]] and LegalZoom $249 a year. [[lz-ra]]',
      },
      {
        q: 'Do they get an EIN for me?',
        a: 'Both include one in Pro and Premium, and ZenBusiness sells it on Starter for $99. [[zb-plans, lz-pricing]] You can also get one from the IRS, which doesn\'t charge for it. [[irs-ein]]',
      },
      {
        q: 'Can I use ZenBusiness or LegalZoom if I live outside the US?',
        a: 'Neither company\'s pricing pages say. Ask before you pay. Our <a href="/non-resident/form-us-llc/">guide for non-residents</a> covers the steps that apply whichever service you use.',
      },
    ],
    extraSources: [
      {
        id: 'irs-ein',
        title: 'Get an employer identification number',
        publisher: 'Internal Revenue Service',
        url: 'https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number',
        accessed: '2026-12-03',
        kind: 'agency-page',
      },
    ],
  },
];
