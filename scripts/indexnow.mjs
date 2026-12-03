#!/usr/bin/env node
/**
 * Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver, Yep) that pages are new or changed.
 * Google does not use IndexNow; it reads the sitemap.
 *
 *   npm run indexnow                      every URL in the live sitemap
 *   npm run indexnow -- /llc/texas/ /guides/form-5472/   only these paths
 *
 * The key file public/<key>.txt must be live on the site first (deploy, then run this).
 */
import { readdirSync } from 'node:fs';

const HOST = 'llcfieldguide.me';
const ORIGIN = `https://${HOST}`;
const keyFile = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters + .txt) in public/');
const key = keyFile.slice(0, -4);

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

async function sitemapUrls() {
  const index = await (await fetch(`${ORIGIN}/sitemap-index.xml`)).text();
  const urls = [];
  for (const sm of locs(index)) urls.push(...locs(await (await fetch(sm)).text()));
  return urls;
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((p) => new URL(p, ORIGIN).href) : await sitemapUrls();
if (!urlList.length) throw new Error('No URLs to submit');

const live = await fetch(`${ORIGIN}/${keyFile}`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error(`Key file is not live at ${ORIGIN}/${keyFile}; deploy first`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${ORIGIN}/${keyFile}`, urlList }),
});
// 200 = accepted, 202 = accepted, key check pending. Anything else is an error.
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URL(s)`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
