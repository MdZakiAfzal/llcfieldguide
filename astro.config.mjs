// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // Heading font. Downloaded at build time and self-hosted from /_astro (no third-party requests for visitors).
  // Astro generates metric-matched fallbacks so the swap doesn't shift layout. Body text uses system fonts.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Source Serif 4',
      cssVariable: '--font-serif',
      weights: [600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
  // Fully static output: Cloudflare serves /dist as static assets, no adapter or backend.
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Keep noindex/utility pages out of the sitemap; they're linked from the footer anyway.
      filter: (page) => !/\/(privacy|about|404)\/?$/.test(page),
    }),
  ],
});
