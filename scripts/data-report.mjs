#!/usr/bin/env node
/**
 * Data maintenance helper.
 *   npm run data:stale              → list states whose lastVerified is older than the threshold
 *   npm run data:checklist wyoming  → print a verification checklist (every fact + the URL to check it against)
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = new URL('../src/data/states/', import.meta.url).pathname;
const STALE_DAYS = 180;
const [cmd, slug] = process.argv.slice(2);

const load = (file) => JSON.parse(readFileSync(join(DIR, file), 'utf8'));
const files = readdirSync(DIR).filter((f) => f.endsWith('.json'));

if (cmd === 'stale') {
  const now = Date.now();
  const rows = files.map(load).map((s) => ({
    state: s.name,
    status: s.status,
    lastVerified: s.lastVerified,
    ageDays: Math.floor((now - Date.parse(s.lastVerified + 'T00:00:00Z')) / 86_400_000),
  }));
  rows.sort((a, b) => b.ageDays - a.ageDays);
  console.table(rows);
  const stale = rows.filter((r) => r.ageDays > STALE_DAYS);
  console.log(stale.length ? `${stale.length} state(s) need re-verification.` : 'Nothing stale.');
  process.exit(0);
}

if (cmd === 'checklist') {
  if (!slug) throw new Error('usage: npm run data:checklist <state-slug>');
  const s = load(`${slug}.json`);
  const byId = Object.fromEntries(s.sources.map((x) => [x.id, x]));
  console.log(`# Verification checklist: ${s.name} (last verified ${s.lastVerified})\n`);
  const walk = (node, path) => {
    if (Array.isArray(node)) return node.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node.src)) {
      const facts = Object.entries(node)
        .filter(([k, v]) => k !== 'src' && (typeof v !== 'object' || v === null))
        .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
        .join(', ');
      console.log(`- [ ] **${path}**: ${facts}`);
      node.src.forEach((id) => console.log(`      ↳ ${byId[id]?.url ?? 'MISSING SOURCE ' + id}`));
    }
    for (const [k, v] of Object.entries(node)) if (k !== 'sources' && k !== 'src') walk(v, path ? `${path}.${k}` : k);
  };
  walk(s, '');
  process.exit(0);
}

console.log('usage: node scripts/data-report.mjs stale | checklist <slug>');
