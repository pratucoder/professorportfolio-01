import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, BadgeCheck, GraduationCap, Sparkles, X } from 'lucide-react';
import { TEACHING_AWARDS, TeachingAward } from '../data/dypcoeiData';
import { computeCardTilt } from '../utils/dypcoeiLogic';

interface AwardsVaultSectionProps {
  onOpenAwardSound: () => void;
  onCloseAwardSound: () => void;
}

function AwardIcon({
  icon,
  className = 'h-6 w-6 text-[var(--accent)]',
}: {
  icon: TeachingAward['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'badge':
      return <BadgeCheck className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Award className={className} aria-hidden="true" />;
  }
}

function TiltAwardCard({
  award,
  onSelect,
}: {
  award: TeachingAward;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt(computeCardTilt(nx, ny, 4.5));
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      aria-label={`Inspect award certificate: ${award.title}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="sheen-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 text-left transition-transform duration-200 ease-out hover:border-[var(--accent)]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <AwardIcon icon={award.icon} />
          </div>

          <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
            {award.metricBadge}
          </span>
        </div>

        <p className="mt-5 text-xs text-[var(--ink-muted)] tabular-nums">
          <span>{award.index}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>{award.category}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>{award.year}</span>
        </p>

        <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
          {award.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {award.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--ink-muted)]">
        <span>{award.issuer}</span>
        <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
          Certificate
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

export function AwardsVaultSection({
  onOpenAwardSound,
  onCloseAwardSound,
}: AwardsVaultSectionProps) {
  const [selected, setSelected] = useState<TeachingAward | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        onCloseAwardSound();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, onCloseAwardSound]);

  return (
    <section
      id="awards"
      className="scroll-mt-20 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            03. Teaching Course Awards
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
            Honors Earned in Classroom &amp; Faculty Courses
          </h2>
        </div>

        <p className="text-sm text-[var(--ink-muted)] max-w-xs">
          Hover to tilt cards, or open any honor to inspect its seal certificate.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {TEACHING_AWARDS.map((award) => (
          <TiltAwardCard
            key={award.id}
            award={award}
            onSelect={() => {
              setSelected(award);
              onOpenAwardSound();
            }}
          />
        ))}
      </div>

      {/* Minimalist Award Certificate Modal with Rotating Seal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => {
            setSelected(null);
            onCloseAwardSound();
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="award-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-enter w-full max-w-lg rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 md:p-8 text-[var(--ink-primary)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="relative flex h-20 w-20 items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 90 90"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full text-[var(--accent)]"
                >
                  <circle
                    cx="45"
                    cy="45"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    className="animate-orbit-slow"
                  />
                  <circle
                    cx="45"
                    cy="45"
                    r="33"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeOpacity="0.25"
                  />
                </svg>
                <AwardIcon icon={selected.icon} className="h-7 w-7 text-[var(--accent)]" />
              </div>

              <button
                type="button"
                aria-label="Close award certificate"
                onClick={() => {
                  setSelected(null);
                  onCloseAwardSound();
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 font-mono-data text-xs text-[var(--accent)]">
              {selected.category} · {selected.year}
            </p>
            <h3
              id="award-modal-title"
              className="mt-1 font-display text-2xl md:text-3xl font-medium text-[var(--ink-primary)]"
            >
              {selected.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {selected.summary}
            </p>

            <dl className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] text-sm">
              {selected.details.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <dt className="text-xs text-[var(--ink-muted)]">{row.label}</dt>
                  <dd className="text-right text-xs font-medium text-[var(--ink-primary)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
