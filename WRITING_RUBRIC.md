# Sparky Notes Writing Rubric

Every piece of guide prose on this site — summaries, deep-dive sections, timeline
beats, memorable entries, quote notes, hooks, highlights — is held to this rubric.
The goal is simple: it should read like a real author wrote it.

## 1. Full sentences, full paragraphs
- Complete grammar everywhere. No fragments, no telegraphic labels
  ("Turning point: the trial."), no bullet thinking disguised as prose.
- Paragraphs develop one idea across several sentences; a paragraph is not a
  list wearing prose clothing.

## 2. Variety and rhythm
- Mix long and short sentences. Never three same-shaped sentences in a row.
- Vary how sections and paragraphs open within a book. Two sections must not
  both start with the book's title, "The novel…", or the same stock move.
- Entries across a collection (timelines, memorable sections) must not share
  one template opener.

## 3. Banned tells (rewrite the sentence, don't swap synonyms)
- "serves as", "stands as", "acts as", "functions as" → say what it does.
- "is a testament to", "underscores", "highlights", "delves into",
  "explores the depths".
- "It is not X but Y" / "not just X — it's Y" reversals: at most one per book,
  and only where it earns its place.
- Em-dash chains: no more than about two em-dashes in a paragraph.
- Reflexive triplets ("X, Y, and Z" in every paragraph).
- Empty intensifiers: "masterfully", "beautifully", "poignant", "powerful",
  "profound", "timeless", "iconic", "groundbreaking", "transformative".
- Stock openers: "In a world where…", "Few books…", "At its core…".

## 4. Concrete over abstract
Name the scene, the object, the line, the study, the number. Significance
follows from specifics; it is never asserted instead of them.

## 5. Facts are sacred
Never alter quoted material, factual claims, hedges ("reportedly"), safety
framing (prevention-first mental-health content, no method detail, 988
references), or load-bearing strings (the timeline stages "The dilemma" and
"The climax" appear exactly once each per book).

## 6. Editing posture
Line edits keep length roughly level. Fix the worst sentences decisively and
leave good ones alone; polish is not padding, and a cut is not an edit.

## 7. Depth over brevity
When writing new content, never trim substance to hit a length target: include
whatever a reader needs to genuinely understand the idea — state it, then
unpack how the book makes the case. Limits on sentence shape serve rhythm;
they never cap explanation.

## Checking
Run `npm run prose-lint` to flag banned tells in `src/data`. Hits inside real
book quotes are acceptable; everything else gets rewritten.
