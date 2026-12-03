/**
 * Site-wide settings. Change the name or domain here and every page, canonical URL,
 * sitemap entry and JSON-LD block follows.
 */
export const SITE = {
  name: 'LLC Field Guide',
  url: 'https://llcfieldguide.me', // registered Dec 3, 2026 (Namecheap via GitHub Student Pack; DNS and hosting on Cloudflare)
  locale: 'en-US',
  description:
    'State-by-state LLC filing fees, annual report deadlines and registered agent rules, cited to official Secretary of State sources.',
  /** Shown as the publisher in JSON-LD and the footer. */
  publisher: 'LLC Field Guide',
  /** Days after which a state's `lastVerified` date is flagged as stale at build time. */
  staleAfterDays: 180,
  /** Public contact address (Cloudflare Email Routing forwards it to the owner's inbox). */
  email: 'hello@llcfieldguide.me',
} as const;

/**
 * The person behind the site, shown on /about/. Leave `name` empty to hide the section.
 * A real name (and ideally a photo in /public) is the strongest trust signal for a money/legal topic.
 */
export const OWNER = {
  name: 'Muhammad Zaki',
  /** One or two sentences, first person: who you are and why you built this. */
  bio: "I'm an engineer and the founder of a SaaS company. I started LLC Field Guide because the LLC fees and deadlines I found online kept contradicting each other, so here every number links to the official page it came from, with the date it was checked. I research and verify; I'm not a lawyer or accountant.",
  /** e.g. '/about/photo.jpg' (put the file in public/about/). Optional. */
  photo: '',
  /** Optional public profile, e.g. LinkedIn. */
  link: '',
};

// Only link sections that have published pages. `desc` is shown under each link in the phone menu.
export const NAV = [
  { href: '/llc/', label: 'States', desc: 'Fees, deadlines and rules, state by state' },
  { href: '/non-resident/', label: 'Non-resident', desc: 'Forming a US LLC from outside the US' },
  { href: '/guides/', label: 'Guides', desc: 'Registered agents, EINs, bank accounts' },
  { href: '/compare/', label: 'Compare', desc: 'Popular states side by side' },
  { href: '/services/', label: 'Services', desc: 'What formation services charge, year 1 and after' },
  { href: '/tools/', label: 'Tools', desc: 'LLC cost calculator' },
] as const;

/** Header call-to-action (the red pill). */
export const NAV_CTA = { href: '/tools/llc-cost-calculator/', label: 'Cost calculator' } as const;
