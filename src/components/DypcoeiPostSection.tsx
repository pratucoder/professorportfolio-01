import { useRef, useState } from 'react';
import { Building2, MapPin } from 'lucide-react';
import { DYPCOEI_INFO, DYPCOEI_TABS } from '../data/dypcoeiData';

interface DypcoeiPostSectionProps {
  onUiClick: () => void;
}

export function DypcoeiPostSection({ onUiClick }: DypcoeiPostSectionProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const cardRef = useRef<HTMLDivElement | null>(null);

  const active = DYPCOEI_TABS[activeTabIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <section
      id="position"
      className="scroll-mt-20 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            01. Post at DYPCOEI
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
            {DYPCOEI_INFO.collegeName}
          </h2>
        </div>

        <p className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] shrink-0">
          <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span>{DYPCOEI_INFO.campusLocation}</span>
        </p>
      </div>

      {/* Interactive role showcase card with ambient pointer spotlight & rotating emblem */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
        className="relative mt-10 overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 md:p-10 transition-colors"
      >
        {/* Subtle cursor-following radial tint (calm & architectural) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, color-mix(in srgb, var(--accent) 11%, transparent), transparent 70%)`,
          }}
        />

        <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Rotating minimalist campus crest */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <svg
                viewBox="0 0 180 180"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full text-[var(--accent)]"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="82"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  className="animate-orbit-slow"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeDasharray="54 390"
                  strokeLinecap="round"
                  className="animate-orbit-reverse"
                />
              </svg>

              <div className="flex flex-col items-center justify-center px-4">
                <Building2 className="h-6 w-6 text-[var(--accent)] mb-1.5" aria-hidden="true" />
                <span className="font-display text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                  DYPCOEI
                </span>
                <span className="mt-0.5 text-[11px] font-mono-data text-[var(--ink-muted)]">
                  VARALE · PUNE
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-[var(--accent)]">
              {DYPCOEI_INFO.postTitle}
            </p>
          </div>

          {/* Right: Animated sliding underline tab switcher + crisp role info */}
          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Inspect post and duties at DYPCOEI"
              className="relative grid grid-cols-3 border-b border-[var(--border-hairline)]"
            >
              {DYPCOEI_TABS.map((tab, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTabIdx(idx);
                      onUiClick();
                    }}
                    className={`py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              {/* Animated sliding active underline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-1/3 bg-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: `translateX(${activeTabIdx * 100}%)` }}
              />
            </div>

            <div key={active.id} className="mt-7 animate-panel-enter">
              <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--ink-primary)]">
                {active.heading}
              </h3>
              <p className="mt-3 max-w-[60ch] text-sm md:text-base leading-relaxed text-[var(--ink-secondary)]">
                {active.summary}
              </p>

              <dl className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {active.details.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)]/70 px-4 py-3.5 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <dt className="text-xs text-[var(--ink-muted)]">{item.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
