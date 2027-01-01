import type { ReactNode } from 'react';

/**
 * Renders inline `*emphasis*` markers in guide text as real italics —
 * used for book titles (*The Great Gatsby*) throughout src/data prose.
 * Unpaired asterisks pass through unchanged.
 */
export function em(text: string): ReactNode[] {
  return text
    .split(/\*([^*\n]+)\*/g)
    .map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}
