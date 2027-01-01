#!/usr/bin/env node
// Prose lint for Sparky Notes content. Flags banned "LLM tell" phrases from
// WRITING_RUBRIC.md inside src/data. Hits inside real book quotes are fine;
// everything else gets rewritten. Exit code 0 always — this is a report, not a gate.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../src/data', import.meta.url).pathname;

const TELLS = [
  /\bserves as\b/i,
  /\bstands as\b/i,
  /\bacts as a\b/i,
  /\bfunctions as\b/i,
  /\btestament to\b/i,
  /\bunderscores\b/i,
  /\bdelves\b/i,
  /\bexplores the depths\b/i,
  /\bnot just [^.]{3,40} — it'?s\b/i,
  /\bmasterfully\b/i,
  /\bpoignant\b/i,
  /\bgroundbreaking\b/i,
  /\btransformative\b/i,
  /\bIn a world where\b/i,
  /\bAt its core\b/i,
  /\bFew books\b/,
];

function* tsFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* tsFiles(p);
    else if (name.endsWith('.ts')) yield p;
  }
}

let hits = 0;
for (const file of tsFiles(ROOT)) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const re of TELLS) {
      const m = line.match(re);
      if (m) {
        hits++;
        const rel = file.slice(file.indexOf('src/data'));
        console.log(`${rel}:${i + 1}: "${m[0]}"`);
      }
    }
  });
}
console.log(hits === 0 ? '\nprose-lint: clean ✓' : `\nprose-lint: ${hits} possible tell(s) — rewrite unless inside a real book quote.`);
