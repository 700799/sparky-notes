#!/usr/bin/env node
// Repetition check for Sparky Notes guide pages. For each built page in
// out/books/*/index.html, strips scripts and tags, then reports any 10-word
// phrase that appears more than once on the same page — the signal that two
// sections are repeating information. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const OUT = new URL('../out/books', import.meta.url).pathname;
if (!existsSync(OUT)) {
  console.error('out/books not found — run `npm run build` first.');
  process.exit(1);
}

const SHINGLE = 10;
let flaggedPages = 0;

for (const slug of readdirSync(OUT).sort()) {
  const file = join(OUT, slug, 'index.html');
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9’' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text.split(' ');
  const seen = new Map();
  for (let i = 0; i + SHINGLE <= words.length; i++) {
    const sh = words.slice(i, i + SHINGLE).join(' ');
    seen.set(sh, (seen.get(sh) ?? 0) + 1);
  }
  // Collapse overlapping shingles: keep a repeat only if the previous shingle
  // (shifted by one word) wasn't already reported.
  const repeats = [];
  let prev = '';
  for (const [sh, n] of seen) {
    if (n > 1 && !prev.endsWith(sh.split(' ').slice(0, SHINGLE - 1).join(' '))) {
      repeats.push(sh);
    }
    if (n > 1) prev = sh;
  }
  if (repeats.length > 0) {
    flaggedPages++;
    console.log(`\n${slug} — ${repeats.length} repeated phrase(s):`);
    for (const r of repeats.slice(0, 5)) console.log(`  "…${r}…"`);
  }
}

console.log(
  flaggedPages === 0
    ? '\nrepeat-check: no repeated 10-word phrases on any page ✓'
    : `\nrepeat-check: ${flaggedPages} page(s) with repeats — vary or cut the duplicates.`,
);
