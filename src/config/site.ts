/**
 * Site-wide settings. Change the name or domain here and every page, canonical URL,
 * sitemap entry and JSON-LD block follows.
 */
export const SITE = {
  name: 'LLC Field Guide',
  url: 'https://llcfieldguide.me', // register this before first deploy (GitHub Student Pack → Namecheap .me)
  locale: 'en-US',
  description:
    'State-by-state LLC filing fees, annual report deadlines and registered agent rules, cited to official Secretary of State sources.',
  /** Shown as the publisher in JSON-LD and the footer. */
  publisher: 'LLC Field Guide',
  /** Days after which a state's `lastVerified` date is flagged as stale at build time. */
  staleAfterDays: 180,
} as const;

// Add '/non-resident/', '/guides/' and '/tools/' here once those sections have pages (no links to pages that don't exist).
export const NAV = [
  { href: '/llc/', label: 'States' },
  { href: '/methodology/', label: 'How we verify' },
  { href: '/about/', label: 'About' },
] as const;

/** Header call-to-action (the red pill). */
export const NAV_CTA = { href: '/llc/', label: 'Compare fees' } as const;
