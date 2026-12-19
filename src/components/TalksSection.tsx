import { Bookmark, BookmarkCheck } from 'lucide-react';
import { LECTURE_TALKS } from '../data/portfolioData';

interface TalksSectionProps {
  savedTalkIds: string[];
  onToggleSaveTalk: (talkId: string) => void;
}

export function TalksSection({
  savedTalkIds,
  onToggleSaveTalk,
}: TalksSectionProps) {
  return (
    <section
      id="talks"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[var(--surface)]/55"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              07. FDPs, Seminars &amp; Workshops
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
              Faculty Programs &amp; Student Induction Talks
            </h2>
          </div>

          <p className="text-xs md:text-sm text-[var(--ink-muted)] tabular-nums">
            {savedTalkIds.length} bookmarked to reading list
          </p>
        </div>

        <div className="mt-10 border-t border-[var(--border-hairline)]">
          {LECTURE_TALKS.map((talk) => {
            const isSaved = savedTalkIds.includes(talk.id);
            return (
              <article
                key={talk.id}
                className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] py-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <p className="font-mono-data text-sm font-medium text-[var(--ink-primary)]">
                    {talk.date}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    <span>{talk.city}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{talk.upcoming ? 'Upcoming' : 'Archive'}</span>
                  </p>
                </div>

                <div className="md:col-span-7">
                  <h3 className="font-display text-lg md:text-xl font-medium text-[var(--ink-primary)]">
                    {talk.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    <span>{talk.institution}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{talk.format}</span>
                  </p>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    {talk.abstract}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    onClick={() => onToggleSaveTalk(talk.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isSaved
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Bookmark</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
