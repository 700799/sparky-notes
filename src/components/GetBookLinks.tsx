import { amazonBookLink, bookshopLink } from '@/lib/affiliate';

/**
 * Outbound "Get the book" buttons for a guide, styled for the colored guide
 * header. Links are store searches for the title/author; when affiliate IDs
 * are configured in src/lib/affiliate.ts they carry the affiliate tag.
 */
export default function GetBookLinks({ title, author }: { title: string; author: string }) {
  const linkClass =
    'inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-ink shadow-sm transition hover:bg-white';
  return (
    <>
      <a
        href={amazonBookLink(title, author)}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className={linkClass}
      >
        🛒 Get it on Amazon
      </a>
      <a
        href={bookshopLink(title, author)}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className={linkClass}
      >
        📚 Bookshop.org
      </a>
    </>
  );
}
