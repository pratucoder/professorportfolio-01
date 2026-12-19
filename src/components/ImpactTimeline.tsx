import { useState } from 'react';
import { TIMELINE_MILESTONES } from '../data/portfolioData';

export function ImpactTimeline() {
  const [activeIndex, setActiveIndex] = useState(TIMELINE_MILESTONES.length - 1);
  const active = TIMELINE_MILESTONES[activeIndex];

  const width = 760;
  const height = 230;
  const padLeft = 44;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxCitations = 600;

  const points = TIMELINE_MILESTONES.map((milestone, i) => {
    const x = padLeft + (i / (TIMELINE_MILESTONES.length - 1)) * plotW;
    const y = padTop + plotH - (milestone.annualCitations / maxCitations) * plotH;
    return { x, y, milestone, i };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + plotH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const yTicks = [0, 200, 400, 600];

  return (
    <section
      id="chronology"
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-[var(--surface)]/65"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              03. Academic Journey &amp; Milestones
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
              Teaching Growth &amp; Student Reach (2012–2026)
            </h2>
          </div>

          <p className="text-sm text-[var(--ink-muted)] max-w-sm">
            Select any year node or selector below to inspect degrees, honors,
            certifications, and annual B.Tech students taught.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive SVG Chart */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 md:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                B.Tech Students Mentored per Academic Year
              </span>
              <span className="font-mono-data text-xs text-[var(--ink-muted)]">
                {active.year}: {active.annualCitations} students
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-auto min-w-[460px]"
                role="img"
                aria-label="Annual B.Tech students mentored chart from 2012 to 2026"
              >
                <defs>
                  <linearGradient id="citationAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {yTicks.map((tick) => {
                  const y = padTop + plotH - (tick / maxCitations) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padLeft}
                        x2={width - padRight}
                        y1={y}
                        y2={y}
                        stroke="var(--border-hairline)"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={padLeft - 10}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="11"
                        fill="var(--ink-muted)"
                        className="font-mono-data"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                <path d={areaPath} fill="url(#citationAreaGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {points.map(({ x, y, milestone, i }) => {
                  const isActive = i === activeIndex;
                  return (
                    <g key={milestone.year}>
                      {isActive && (
                        <line
                          x1={x}
                          x2={x}
                          y1={y}
                          y2={padTop + plotH}
                          stroke="var(--accent)"
                          strokeOpacity="0.4"
                          strokeDasharray="2 3"
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 7 : 4.5}
                        fill={isActive ? 'var(--accent)' : 'var(--surface)'}
                        stroke="var(--accent)"
                        strokeWidth={isActive ? 2.5 : 2}
                        className="cursor-pointer transition-all duration-150"
                        onClick={() => setActiveIndex(i)}
                      />
                      <text
                        x={x}
                        y={height - 12}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight={isActive ? '600' : '400'}
                        fill={isActive ? 'var(--ink-primary)' : 'var(--ink-muted)'}
                        className="font-mono-data cursor-pointer"
                        onClick={() => setActiveIndex(i)}
                      >
                        {milestone.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible button row for keyboard & screen reader selection */}
            <div
              role="tablist"
              aria-label="Select milestone year"
              className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4"
            >
              {TIMELINE_MILESTONES.map((m, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={m.year}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-md px-3 py-1.5 font-mono-data text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {m.year}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Detail Panel */}
          <aside className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                <span className="font-mono-data text-[var(--accent)] font-medium">
                  {active.year}
                </span>
                <span aria-hidden="true">·</span>
                <span>{active.discipline}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-[var(--ink-primary)]">
                {active.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {active.summary}
              </p>
            </div>

            <dl className="mt-8 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] text-sm">
              <div className="py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Institution / Venue</dt>
                <dd className="mt-1 text-xs font-medium text-[var(--ink-primary)]">
                  {active.venue}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Degree / Honor</dt>
                <dd className="mt-1 text-xs font-medium text-[var(--ink-primary)]">
                  {active.grant}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Cumulative Students</dt>
                <dd className="font-mono-data text-xs font-medium text-[var(--ink-primary)]">
                  {active.cumulativePapers.toLocaleString()} mentored
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Students That Year</dt>
                <dd className="font-mono-data text-xs font-medium text-[var(--accent)]">
                  {active.annualCitations} students
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
