# Sparky Notes — agent notes

Deep reading guides (94 books) built with Next.js 15 static export, deployed to
GitHub Pages under `basePath: '/sparky-notes'`.

## Content rules
- Depth over brevity: never trim content to hit a length target — include
  whatever a student needs to genuinely understand. Length limits apply to
  sentences (rhythm), never to substance.
- ALL guide prose must follow `WRITING_RUBRIC.md`: full sentences and developed
  paragraphs, varied rhythm, no LLM tells, concrete specifics, facts sacred.
  Run `npm run prose-lint` after writing or editing any content in `src/data`.
- A book = one `Book` record (`src/data/books/*.ts`) + one `BookDeepDive`
  (`src/data/deepdives-*.ts`) + a memorable entry (`controversial*.ts`) + a
  timeline (`timelines*.ts`, first beat "The setting", exactly one
  "The dilemma" and one "The climax" stage) + a central idea with key
  insights (`insights*.ts`) + a pathway assignment (`src/data/pathways.ts`).
  All merge in `src/data/books.ts`.
- Mental-health titles are prevention-first: no suicide method or means detail
  anywhere, keep 988 references and gentle factual framing.

## Build & verify
- `npm run build` must exit 0; `ls out/books | wc -l` must equal the book count.
- Every guide page should render "Story timeline", "Memorable &" and
  "Important quotes" sections.
