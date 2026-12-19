import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SCHOLARS } from '../data/portfolioData';
import { ScholarProfile } from '../types/portfolio';

export function ScholarsSection() {
  const [selected, setSelected] = useState<ScholarProfile | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="scholars"
      className="scroll-mt-20 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            06. Mentored B.Tech Rank Holders
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
            Student Success &amp; Academic Distinctions
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-muted)] max-w-sm">
          Click any student dossier to inspect their university rank, GATE result,
          and academic progress story.
        </p>
      </div>

      {/* Clean 3-column horizontal row with typographic monogram dossiers */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SCHOLARS.map((scholar) => (
          <button
            key={scholar.id}
            type="button"
            onClick={() => setSelected(scholar)}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] font-display text-2xl font-medium text-[var(--accent)]"
                >
                  {scholar.initials}
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-display text-xl font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                {scholar.name}
              </h3>

              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                <span>{scholar.cohort}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{scholar.discipline}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                “{scholar.thesisTitle}”
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--ink-muted)]">
              {scholar.currentAffiliation}
            </div>
          </button>
        ))}
      </div>

      {/* Scholar Profile Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="scholar-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] font-display text-xl font-medium text-[var(--accent)] shrink-0"
                >
                  {selected.initials}
                </div>
                <div>
                  <h3
                    id="scholar-modal-title"
                    className="font-display text-2xl font-medium text-[var(--ink-primary)]"
                  >
                    {selected.name}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {selected.status} · {selected.cohort}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close scholar profile"
                onClick={() => setSelected(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                Academic Achievement Highlight
              </p>
              <p className="mt-1 font-display text-lg text-[var(--ink-primary)]">
                {selected.thesisTitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {selected.abstract}
              </p>
            </div>

            <dl className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Current Path</dt>
                <dd className="text-right text-xs font-medium text-[var(--ink-primary)]">
                  {selected.currentAffiliation}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Recognition</dt>
                <dd className="text-right text-xs font-medium text-[var(--accent)]">
                  {selected.recognition}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Core Subject Score</dt>
                <dd className="font-mono-data text-xs font-medium text-[var(--ink-primary)]">
                  {selected.papersCount} / 100
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
