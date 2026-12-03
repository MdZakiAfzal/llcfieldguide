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
    }),
  ],
});
