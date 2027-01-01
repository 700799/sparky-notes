import type { Book } from './types';
import { classics1 } from './books/classics-1';
import { classics2 } from './books/classics-2';
import { classics3 } from './books/classics-3';
import { classics4 } from './books/classics-4';
import { modern } from './books/modern';
import { contemporary } from './books/contemporary';
import { awardWinners } from './books/award-winners';
import { awardFiction } from './books/award-fiction';
import { wisdom } from './books/wisdom';
import { wisdom2 } from './books/wisdom-2';
import { thinkers } from './books/thinkers';
import { stories } from './books/stories';
import { growth } from './books/growth';
import { spirit } from './books/spirit';
import { mind } from './books/mind';
import type { BookDeepDive } from './types';
import { deepDives } from './deepdives';
import { deepDives2 } from './deepdives-2';
import { deepDives3 } from './deepdives-3';
import { deepDives4 } from './deepdives-4';
import { deepDives5 } from './deepdives-5';
import { deepDives6 } from './deepdives-6';
import { deepDives7 } from './deepdives-7';
import { deepDives8 } from './deepdives-8';
import { deepDives9 } from './deepdives-9';
import { deepDives10 } from './deepdives-10';
import { deepDives11 } from './deepdives-11';
import { deepDives12 } from './deepdives-12';
import { deepDives13 } from './deepdives-13';
import { deepDives14 } from './deepdives-14';
import { deepDives15 } from './deepdives-15';
import { deepDives16 } from './deepdives-16';
import { memorableBySlug } from './controversial';
import { memorableBySlug2 } from './controversial-2';
import { timelinesBySlug } from './timelines';
import { timelinesBySlug2 } from './timelines-2';
import { insightsBySlug } from './insights';
import { insightsBySlug2 } from './insights-2';
import { pathwayBySlug } from './pathways';

export type { Book, GuideSection, Quote, Highlight } from './types';

// Deep-dive guides are authored in batches; merge them into one lookup keyed by slug.
const allDeepDives: Record<string, BookDeepDive> = {
  ...deepDives,
  ...deepDives2,
  ...deepDives3,
  ...deepDives4,
  ...deepDives5,
  ...deepDives6,
  ...deepDives7,
  ...deepDives8,
  ...deepDives9,
  ...deepDives10,
  ...deepDives11,
  ...deepDives12,
  ...deepDives13,
  ...deepDives14,
  ...deepDives15,
  ...deepDives16,
};

// "Memorable & controversial" sections and story timelines are authored in
// their own per-slug maps and merged onto each book's deep dive here.
const allMemorable: Record<string, string> = { ...memorableBySlug, ...memorableBySlug2 };
const allTimelines = { ...timelinesBySlug, ...timelinesBySlug2 };
const allInsights = { ...insightsBySlug, ...insightsBySlug2 };

// Award backfill for notable existing winners, so award pills and the
// "Decorated Reader" badge are meaningful across the established canon too.
// (Newer books carry their own `awards` field directly.)
const awardBackfill: Record<string, string[]> = {
  'to-kill-a-mockingbird': ['Pulitzer Prize'],
  'the-grapes-of-wrath': ['Pulitzer Prize', 'National Book Award'],
  beloved: ['Pulitzer Prize'],
  'their-eyes-were-watching-god': ['Modern Library 100 Best Novels'],
  'things-fall-apart': ['Man Booker International Honoree'],
};

/** The full collection, sorted alphabetically by title for stable browsing. */
export const books: Book[] = [
  ...classics1,
  ...classics2,
  ...classics3,
  ...classics4,
  ...modern,
  ...contemporary,
  ...awardWinners,
  ...awardFiction,
  ...wisdom,
  ...wisdom2,
  ...thinkers,
  ...stories,
  ...growth,
  ...spirit,
  ...mind,
]
  .map((b) => {
    const base = allDeepDives[b.slug];
    const controversial = allMemorable[b.slug];
    const timeline = allTimelines[b.slug];
    const insights = allInsights[b.slug];
    const deepDive = base
      ? {
          ...base,
          ...(controversial ? { controversial } : {}),
          ...(timeline ? { timeline } : {}),
          ...(insights ?? {}),
        }
      : undefined;
    const awards = b.awards ?? awardBackfill[b.slug];
    const pathway = pathwayBySlug[b.slug];
    return {
      ...b,
      ...(deepDive ? { deepDive } : {}),
      ...(awards ? { awards } : {}),
      ...(pathway ? { pathway } : {}),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

export function getBook(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export const bookCount = books.length;
