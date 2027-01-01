import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { books, getBook } from '@/data/books';
import SectionBlock from '@/components/SectionBlock';
import HighlightCard, { type HighlightPost } from '@/components/HighlightCard';
import MarkReadButton from '@/components/MarkReadButton';
import GetBookLinks from '@/components/GetBookLinks';
import { em } from '@/lib/richtext';

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return { title: 'Guide not found' };
  return {
    title: `${book.title} by ${book.author} — Study Guide`,
    description: `${book.hook} Plot summary, character & theme analysis, key quotes, and 2026 connections for ${book.title}.`,
  };
}

function Prose({ text }: { text: string }) {
  return (
    <div className="prose-guide mt-3">
      {text.split('\n\n').map((p, i) => (
        <p key={i}>{em(p)}</p>
      ))}
    </div>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 font-serif text-2xl font-black text-ink">
      {children}
    </h2>
  );
}

export default async function BookGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const year = book.year < 0 ? `${Math.abs(book.year)} BCE` : book.year;
  const dd = book.deepDive;
  const highlightPosts: HighlightPost[] = book.highlights.map((h) => ({
    ...h,
    bookTitle: book.title,
    bookSlug: book.slug,
    accent: book.accent,
    emoji: book.emoji,
  }));

  // Quick-nav anchors, only for the rich deep-dive layout.
  const toc = dd
    ? [
        ['famous', 'Why it’s famous'],
        ...(dd.centralIdea ? [['idea', 'Big idea']] : []),
        ['plot', 'Plot summary'],
        ...(dd.timeline?.length ? [['timeline', 'Timeline']] : []),
        ['characters', 'Characters'],
        ['themes', 'Themes'],
        ['motifs', 'Symbols & motifs'],
        ['style', 'Literary analysis'],
        ['quotes', 'Quotes'],
        ['today', 'Today (2026)'],
        ...(dd.controversial ? [['memorable', 'Memorable']] : []),
        ['study', 'Study questions'],
        ['author', 'The author'],
      ]
    : [];

  return (
    <article className="pb-10">
      {/* Guide header */}
      <header className="text-white" style={{ backgroundColor: book.accent }}>
        <div className="mx-auto max-w-4xl px-4 py-10">
          <Link href="/#browse" className="text-sm font-medium text-white/80 hover:text-white">
            ← Back to library
          </Link>
          <div className="mt-4 flex items-start gap-4">
            <span className="text-5xl drop-shadow" aria-hidden>
              {book.emoji}
            </span>
            <div>
              <h1 className="font-serif text-4xl font-black leading-tight">{book.title}</h1>
              <p className="mt-1 text-lg text-white/85">
                {book.author} · {year} · {book.region}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{book.hook}</p>
          {book.awards && book.awards.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {book.awards.map((award) => (
                <span
                  key={award}
                  className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-ink shadow-sm"
                >
                  🏆 {award}
                </span>
              ))}
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {book.pathway && (
              <span className="rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-ink shadow-sm">
                🧭 {book.pathway}
              </span>
            )}
            {book.themes.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MarkReadButton slug={book.slug} title={book.title} />
            <GetBookLinks title={book.title} author={book.author} />
          </div>
        </div>
      </header>

      {/* Quick nav (deep-dive only) */}
      {toc.length > 0 && (
        <nav className="sticky top-[76px] z-30 border-b border-ink/10 bg-parchment/90 backdrop-blur">
          <div className="no-scrollbar mx-auto flex max-w-4xl gap-2 overflow-x-auto px-4 py-2">
            {toc.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium text-ink/60 hover:bg-ink/5 hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}

      <div className="mx-auto max-w-4xl space-y-12 px-4 py-10">
        {/* Overview only for books without the rich guide — "What makes it
            famous" plus the plot summary cover it on deep-dive pages. */}
        {!dd && (
          <section>
            <SectionHeading id="overview">Overview</SectionHeading>
            <Prose text={book.summary} />
          </section>
        )}

        {dd ? (
          <>
            {/* 1. What makes it famous */}
            <section>
              <SectionHeading id="famous">⭐ What makes it famous</SectionHeading>
              <Prose text={dd.whatMakesItFamous} />
            </section>

            {/* 1b. The central idea + key takeaways */}
            {(dd.centralIdea || (dd.keyInsights && dd.keyInsights.length > 0)) && (
              <section>
                <SectionHeading id="idea">🎯 The central idea</SectionHeading>
                {dd.centralIdea && <Prose text={dd.centralIdea} />}
                {dd.keyInsights && dd.keyInsights.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {dd.keyInsights.map((insight, i) => (
                      <li
                        key={i}
                        className="flex gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-ink/5"
                      >
                        <span aria-hidden className="mt-0.5 font-bold text-spark-deep">
                          ✦
                        </span>
                        <p className="text-[17px] leading-relaxed text-ink/85">{em(insight)}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* 2. Plot summary */}
            <section>
              <SectionHeading id="plot">📖 Plot summary</SectionHeading>
              <div className="mt-4 space-y-6">
                {dd.plotSummary.map((s) => (
                  <SectionBlock key={s.heading} section={s} />
                ))}
              </div>
            </section>

            {/* 2b. Story timeline — the arc beat by beat, dilemma + climax marked */}
            {dd.timeline && dd.timeline.length > 0 && (
              <section>
                <SectionHeading id="timeline">🧭 Story timeline</SectionHeading>
                <ol className="ml-2 mt-6 border-l-2 border-spark/30">
                  {dd.timeline.map((t, i) => {
                    const key = t.stage.toLowerCase();
                    const hot = key.includes('climax') || key.includes('dilemma');
                    return (
                      <li key={i} className="relative pb-7 pl-7 last:pb-0">
                        <span
                          aria-hidden
                          className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full ring-4 ring-parchment ${
                            hot ? 'bg-spark-deep' : 'bg-spark/70'
                          }`}
                        />
                        <p
                          className={`text-sm font-bold uppercase tracking-wide ${
                            hot ? 'text-spark-deep' : 'text-ink/50'
                          }`}
                        >
                          {t.stage}
                        </p>
                        <p className="mt-1 text-[17px] leading-relaxed text-ink/85">{em(t.beat)}</p>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* 3. Character analysis */}
            <section>
              <SectionHeading id="characters">👥 Character analysis</SectionHeading>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {dd.characters.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-ink/5"
                  >
                    <h3 className="font-serif text-lg font-bold text-ink">{c.name}</h3>
                    <p className="text-base font-medium text-spark-deep">{c.role}</p>
                    <p className="mt-2 text-base text-ink/75">
                      <span className="font-semibold text-ink">Motivation: </span>
                      {em(c.motivation)}
                    </p>
                    <p className="mt-1.5 text-base text-ink/75">
                      <span className="font-semibold text-ink">Arc: </span>
                      {em(c.arc)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Themes */}
            <section>
              <SectionHeading id="themes">💡 Themes</SectionHeading>
              <div className="mt-4 space-y-6">
                {dd.themeAnalysis.map((s) => (
                  <SectionBlock key={s.heading} section={s} />
                ))}
              </div>
            </section>

            {/* 5. Symbols & motifs */}
            <section>
              <SectionHeading id="motifs">🔑 Symbols &amp; motifs</SectionHeading>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {dd.motifs.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-2xl border border-ink/10 bg-white/70 p-4"
                  >
                    <h3 className="font-serif text-lg font-bold text-ink">{m.name}</h3>
                    <p className="mt-1 text-base text-ink/75">{em(m.meaning)}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Literary analysis (style) */}
            <section>
              <SectionHeading id="style">✍️ Literary analysis</SectionHeading>
              <div className="mt-4 space-y-6">
                {dd.style.map((s) => (
                  <SectionBlock key={s.heading} section={s} />
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Legacy layout for books not yet upgraded */
          <section>
            <SectionHeading id="analysis">Literary analysis</SectionHeading>
            <div className="mt-4 space-y-6">
              {book.literaryAnalysis.map((section) => (
                <SectionBlock key={section.heading} section={section} />
              ))}
            </div>
          </section>
        )}

        {/* 7. Important quotes */}
        <section>
          <SectionHeading id="quotes">❝ Important quotes</SectionHeading>
          <div className="mt-4 space-y-4">
            {book.quotes.map((q, i) => (
              <figure key={i} className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-ink/5">
                <blockquote className="border-l-4 border-spark pl-4 font-serif text-xl italic leading-relaxed text-ink">
                  &ldquo;{q.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3 pl-4 text-base text-ink/70">
                  {q.speaker && <span className="font-semibold text-ink">— {q.speaker}. </span>}
                  {em(q.significance)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Current events */}
        <section>
          <SectionHeading id="today">
            🌍 How it connects to today <span className="text-spark-deep">(2026)</span>
          </SectionHeading>
          <div className="mt-4 space-y-6">
            {book.currentEvents.map((section) => (
              <SectionBlock key={section.heading} section={section} />
            ))}
          </div>
        </section>

        {/* 8. Memorable & controversial + study questions + author (deep-dive only) */}
        {dd && (
          <>
            {dd.controversial && (
              <section>
                <SectionHeading id="memorable">🔥 Memorable &amp; controversial</SectionHeading>
                <Prose text={dd.controversial} />
              </section>
            )}

            <section>
              <SectionHeading id="study">✏️ Study questions</SectionHeading>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink/50">
                    Discussion
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {dd.studyQuestions
                      .filter((q) => q.type === 'discussion')
                      .map((q, i) => (
                        <li
                          key={i}
                          className="rounded-xl bg-white/70 p-3 text-base text-ink/80 ring-1 ring-ink/5"
                        >
                          {q.prompt}
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink/50">
                    Sample essay topics
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {dd.studyQuestions
                      .filter((q) => q.type === 'essay')
                      .map((q, i) => (
                        <li
                          key={i}
                          className="rounded-xl bg-white/70 p-3 text-base text-ink/80 ring-1 ring-ink/5"
                        >
                          {q.prompt}
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <SectionHeading id="author">🖋️ About the author</SectionHeading>
              <Prose text={dd.aboutAuthor} />
            </section>
          </>
        )}

        {/* Key highlights (cards) */}
        <section>
          <SectionHeading id="highlights">Key highlights</SectionHeading>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {highlightPosts.map((post, i) => (
              <HighlightCard key={i} post={post} />
            ))}
          </div>
        </section>

        <div className="flex justify-center pt-4">
          <MarkReadButton slug={book.slug} title={book.title} />
        </div>
      </div>
    </article>
  );
}
