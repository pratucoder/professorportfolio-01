import { useEffect, useState } from 'react';
import { Check, Copy, FileText, Search, X } from 'lucide-react';
import { DISCIPLINES, PUBLICATIONS } from '../data/portfolioData';
import {
  Publication,
  PublicationSort,
  ResearchDiscipline,
} from '../types/portfolio';
import {
  calculateCitationStats,
  filterAndSortPublications,
  formatBibtexEntry,
} from '../utils/portfolioLogic';

interface PublicationsSectionProps {
  highlightedPubId: string | null;
  onClearHighlight: () => void;
}

export function PublicationsSection({
  highlightedPubId,
  onClearHighlight,
}: PublicationsSectionProps) {
  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState<ResearchDiscipline>('All Honors');
  const [sort, setSort] = useState<PublicationSort>('newest');
  const [activeBibtex, setActiveBibtex] = useState<Publication | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!highlightedPubId) return;
    setQuery('');
    setDiscipline('All Honors');
    const match = PUBLICATIONS.find((p) => p.id === highlightedPubId);
    if (match) {
      setActiveBibtex(match);
    }
    const timer = window.setTimeout(() => {
      onClearHighlight();
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [highlightedPubId, onClearHighlight]);

  useEffect(() => {
    if (!activeBibtex) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBibtex(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeBibtex]);

  const filtered = filterAndSortPublications(PUBLICATIONS, query, discipline, sort);
  const stats = calculateCitationStats(PUBLICATIONS);

  const handleCopyBibtex = async () => {
    if (!activeBibtex) return;
    const entry = formatBibtexEntry(activeBibtex);
    try {
      await navigator.clipboard.writeText(entry);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="publications"
      className="scroll-mt-20 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            04. Academic Notes &amp; Textbooks
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
            Lecture Notes, Study Guides &amp; Reference Works
          </h2>
        </div>

        <p className="text-xs md:text-sm text-[var(--ink-muted)] tabular-nums">
          <span>{stats.paperCount} published resources</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{stats.totalCitations.toLocaleString()} student &amp; faculty citations</span>
        </p>
      </div>

      {/* Search, filter, and sort toolbar */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-5">
          <label htmlFor="pub-search" className="sr-only">
            Search publications
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            id="pub-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, venue, or year..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          />
        </div>

        <div className="md:col-span-4">
          <label htmlFor="pub-discipline" className="sr-only">
            Filter publications by discipline
          </label>
          <select
            id="pub-discipline"
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value as ResearchDiscipline)}
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {DISCIPLINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div
          role="group"
          aria-label="Sort publications"
          className="md:col-span-3 flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-1"
        >
          <button
            type="button"
            aria-pressed={sort === 'newest'}
            onClick={() => setSort('newest')}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              sort === 'newest'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Newest
          </button>
          <button
            type="button"
            aria-pressed={sort === 'cited'}
            onClick={() => setSort('cited')}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              sort === 'cited'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Most Cited
          </button>
        </div>
      </div>

      {/* Hairline-separated academic publication list */}
      <div className="mt-8 border-t border-[var(--border-hairline)]">
        {filtered.length === 0 ? (
          <div className="py-14 text-center">
            <p className="font-display text-xl text-[var(--ink-primary)]">
              No publications match your current filter.
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Try a broader term or reset the discipline filter to view all indexed works.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDiscipline('All Honors');
              }}
              className="mt-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map((pub) => {
            const isHighlighted = highlightedPubId === pub.id;
            return (
              <article
                key={pub.id}
                className={`grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] py-6 md:grid-cols-12 md:items-start transition-colors ${
                  isHighlighted ? 'bg-[var(--accent-soft)]/50 px-3 -mx-3 rounded-lg' : ''
                }`}
              >
                <div className="md:col-span-2 flex md:flex-col items-baseline gap-2 md:gap-1">
                  <span className="font-mono-data text-sm font-medium text-[var(--ink-primary)]">
                    {pub.year}
                  </span>
                  <span className="text-xs text-[var(--ink-muted)]">{pub.type}</span>
                </div>

                <div className="md:col-span-7">
                  <h3 className="font-display text-lg md:text-xl font-medium leading-snug text-[var(--ink-primary)]">
                    {pub.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    {pub.authors}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    <span>{pub.venue}</span>
                    {pub.volume && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{pub.volume}</span>
                      </>
                    )}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{pub.discipline}</span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Impact: {pub.keyFinding}
                  </p>
                </div>

                <div className="md:col-span-3 flex items-center md:flex-col md:items-end justify-between gap-3 pt-1">
                  <p className="font-mono-data text-xs text-[var(--ink-muted)]">
                    <span className="text-[var(--ink-primary)] font-medium">
                      {pub.citations}
                    </span>{' '}
                    citations
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setCopied(false);
                      setActiveBibtex(pub);
                    }}
                    aria-label={`View BibTeX citation for ${pub.title}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>BibTeX</span>
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* BibTeX Citation Modal */}
      {activeBibtex && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveBibtex(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bibtex-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 text-[var(--ink-primary)] md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--ink-muted)]">
                  Citation Record · {activeBibtex.type} · {activeBibtex.year}
                </p>
                <h3
                  id="bibtex-modal-title"
                  className="mt-1 font-display text-xl font-medium text-[var(--ink-primary)]"
                >
                  {activeBibtex.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close BibTeX citation dialog"
                onClick={() => setActiveBibtex(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeBibtex.abstract}
            </p>

            <pre className="mt-5 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 font-mono-data text-xs leading-relaxed text-[var(--ink-primary)]">
              {formatBibtexEntry(activeBibtex)}
            </pre>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-data text-xs text-[var(--ink-muted)]">
                DOI: {activeBibtex.doi}
              </span>

              <button
                type="button"
                onClick={handleCopyBibtex}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy BibTeX</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
