#!/usr/bin/env node
/**
 * Checks every internal link and in-page anchor in the built site (dist/). Run after `npm run build`:
 *   npm run check:links
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); });
walk(dist);

const ids = new Map(pages.map((p) => [p, new Set([...readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const urlOf = (p) => '/' + relative(dist, p).replace(/index\.html$/, '');
const fileFor = (path) => {
  const clean = decodeURIComponent(path.split('?')[0]);
  for (const c of [join(dist, clean), join(dist, clean, 'index.html')]) if (existsSync(c) && statSync(c).isFile()) return c;
  return null;
};

let broken = 0;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:|#$)/.test(href) || href.startsWith('/go/')) continue;
    const [path, hash] = href.split('#');
    const target = path ? fileFor(path) : p;
    if (!target) { broken++; console.log(`BROKEN  ${urlOf(p)} -> ${href}`); continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(decodeURIComponent(hash))) { broken++; console.log(`ANCHOR  ${urlOf(p)} -> ${href}`); }
  }
}
console.log(`${pages.length} pages checked, ${broken} broken link${broken === 1 ? '' : 's'}.`);
process.exit(broken ? 1 : 0);
