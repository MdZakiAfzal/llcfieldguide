// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { SITE } from './src/config/site.ts';

// Sections that have at least one verified guide. Empty hub pages stay out of the sitemap (and are noindex).
const guideDir = new URL('./src/content/guides/', import.meta.url);
const liveSections = new Set(
  readdirSync(guideDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => readFileSync(new URL(f, guideDir), 'utf8'))
    .filter((t) => /^status:\s*["']?verified/m.test(t))
    .map((t) => t.match(/^section:\s*["']?([a-z-]+)/m)?.[1]),
);

// <lastmod> for the sitemap: the date each page's facts were last checked, so Google can tell what changed.
// Pages without a dated source of truth (about, methodology...) get no lastmod rather than a made-up one.
const lastmod = new Map();
const later = (a, b) => (!a || b > a ? b : a);
let newestState = '';
const stateDir = new URL('./src/data/states/', import.meta.url);
for (const f of readdirSync(stateDir).filter((f) => f.endsWith('.json'))) {
  const s = JSON.parse(readFileSync(new URL(f, stateDir), 'utf8'));
  if (s.status !== 'verified') continue;
  for (const sub of ['', 'annual-report/', 'registered-agent/']) lastmod.set(`/llc/${s.slug}/${sub}`, s.lastVerified);
  newestState = later(newestState, s.lastVerified);
}
for (const p of ['/llc/', '/llc/cheapest-states/', '/compare/']) lastmod.set(p, newestState);
let newestGuide = '';
for (const f of readdirSync(guideDir).filter((f) => f.endsWith('.md'))) {
  const t = readFileSync(new URL(f, guideDir), 'utf8');
  const section = t.match(/^section:\s*["']?([a-z-]+)/m)?.[1];
  const date = t.match(/^lastVerified:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  if (section && date && /^status:\s*["']?verified/m.test(t)) {
    lastmod.set(`/${section}/${f.replace(/\.md$/, '')}/`, date);
    newestGuide = later(newestGuide, date);
  }
}
for (const p of ['/guides/', '/non-resident/']) lastmod.set(p, newestGuide);
// services.ts: each top-level entry is "  {\n    id: '<id>'" ... "checked: '<date>'".
const servicesSrc = readFileSync(new URL('./src/data/services.ts', import.meta.url), 'utf8');
let newestService = '';
for (const block of servicesSrc.split(/\n  \{\n/).slice(1)) {
  const id = block.match(/^    id: '([a-z0-9-]+)'/)?.[1];
  const date = block.match(/checked: '(\d{4}-\d{2}-\d{2})'/)?.[1];
  if (id && date) {
    lastmod.set(`/services/${id}/`, date);
    newestService = later(newestService, date);
  }
}
if (newestService) lastmod.set('/services/', newestService);
// service-comparisons.ts: each entry has "slug: '<slug>'" ... "checked: '<date>'". Only verified ones are built.
const pairsSrc = readFileSync(new URL('./src/data/service-comparisons.ts', import.meta.url), 'utf8');
for (const m of pairsSrc.matchAll(/slug: '([a-z0-9-]+)',[\s\S]*?checked: '(\d{4}-\d{2}-\d{2})'/g)) lastmod.set(`/compare/${m[1]}/`, m[2]);
lastmod.set('/', [newestState, newestGuide, newestService].sort().at(-1));

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // Brand fonts (direction C "Editorial"). Downloaded at build time and self-hosted from /_astro, so visitors make
  // no third-party requests. Astro generates metric-matched fallbacks so the swap doesn't shift layout.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Instrument Serif', // headings, wordmark, big numbers
      cssVariable: '--font-serif',
      weights: [400],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter', // body, UI, tables
      cssVariable: '--font-sans',
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  // Fully static output: Cloudflare serves /dist as static assets, no adapter or backend.
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Keep noindex/utility pages out of the sitemap; they're linked from the footer anyway.
      filter: (page) =>
        !/\/(privacy|terms|404)\/?$/.test(page) &&
        !(/\/guides\/$/.test(page) && liveSections.size === 0) &&
        !(/\/non-resident\/$/.test(page) && !liveSections.has('non-resident')),
      serialize(item) {
        const path = new URL(item.url).pathname;
        // State comparisons are generated from state data, so they change when a state does.
        const d = lastmod.get(path) ?? (path.startsWith('/compare/') ? newestState : undefined);
        if (d) item.lastmod = d;
        return item;
      },
    }),
  ],
});
