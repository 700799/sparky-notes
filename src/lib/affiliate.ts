// Affiliate configuration for "Get the book" links.
//
// The links work without any IDs (plain store searches). To earn commissions,
// join the programs and paste your IDs below — nothing else needs to change:
//   - Amazon Associates (https://affiliate-program.amazon.com), e.g. 'sparkynotes-20'
//   - Bookshop.org affiliates (https://bookshop.org/affiliate-profile), numeric ID
export const AMAZON_ASSOCIATES_TAG = '';
export const BOOKSHOP_AFFILIATE_ID = '';

/** Amazon book-search link for a title/author, tagged when an ID is configured. */
export function amazonBookLink(title: string, author: string): string {
  const q = encodeURIComponent(`${title} ${author}`);
  const tag = AMAZON_ASSOCIATES_TAG ? `&tag=${AMAZON_ASSOCIATES_TAG}` : '';
  return `https://www.amazon.com/s?k=${q}&i=stripbooks${tag}`;
}

/** Bookshop.org search link for a title/author, tagged when an ID is configured. */
export function bookshopLink(title: string, author: string): string {
  const q = encodeURIComponent(`${title} ${author}`);
  const aff = BOOKSHOP_AFFILIATE_ID ? `&affiliate=${BOOKSHOP_AFFILIATE_ID}` : '';
  return `https://bookshop.org/search?keywords=${q}${aff}`;
}
