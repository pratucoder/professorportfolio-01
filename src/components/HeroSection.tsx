import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { PROFESSOR_INFO } from '../data/portfolioData';
import { useAnimatedCounter } from '../hooks/useReveal';
import { ThemeMode } from '../types/portfolio';
import { SafeImage } from './SafeImage';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';

type OrbitMode = 'all' | 'dial' | 'pulse' | 'orbits' | 'sweep';

interface HeroSectionProps {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundPulsing: boolean;
  onThemeChange: (next: ThemeMode) => void;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
  onUiClick: () => void;
}

function AnimatedMetric({
  label,
  numeric,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  label: string;
  numeric: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const display = useAnimatedCounter(numeric, 900, decimals);
  return (
    <div>
      <p className="font-display tabular-nums text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-1 text-xs md:text-sm text-[var(--ink-muted)]">{label}</p>
    </div>
  );
}

const DEGREE_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

const ORBIT_MODES: { id: OrbitMode; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dial', label: 'Dial' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'orbits', label: 'Orbits' },
  { id: 'sweep', label: 'Sweep' },
];

export function HeroSection({
  theme,
  soundEnabled,
  soundPulsing,
  onThemeChange,
  onToggleSound,
  onOpenOfficeHours,
  onUiClick,
}: HeroSectionProps) {
  const [orbitMode, setOrbitMode] = useState<OrbitMode>('all');

  const showDial = orbitMode === 'all' || orbitMode === 'dial';
  const showPulse = orbitMode === 'all' || orbitMode === 'pulse';
  const showOrbits = orbitMode === 'all' || orbitMode === 'orbits';
  const showSweep = orbitMode === 'all' || orbitMode === 'sweep';

  return (
    <section
      id="top"
      className="mx-auto max-w-[1240px] px-6 pt-6 pb-8 md:px-10 md:pt-7 md:pb-10"
    >
      {/* Clean workspace theme & sound control row above the fold */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="text-xs text-[var(--ink-muted)] truncate min-w-0">
          <span>{PROFESSOR_INFO.department}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{PROFESSOR_INFO.institution}</span>
        </p>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <SoundToggle
            enabled={soundEnabled}
            isPulsing={soundPulsing}
            onToggle={onToggleSound}
            idPrefix="hero"
          />
          <ThemeToggle theme={theme} onChange={onThemeChange} idPrefix="hero" />
        </div>
      </div>

      {/* Split-screen editorial hero with Multi-Animation Circular Portrait */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between lg:col-span-6 animate-hero-enter">
          <div>
            <p className="text-sm font-medium text-[var(--accent)] mb-3">
              {PROFESSOR_INFO.role}
            </p>
            <h1 className="font-display text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)]">
              Teaching clarity, subject mastery, and academic excellence.
            </h1>
            <p className="mt-5 max-w-[52ch] text-base leading-[1.65] text-[var(--ink-secondary)]">
              Faculty educator at Dr. D. Y. Patil College of Engineering and Innovation,
              Varale—recognized for core subject specialties, teaching course awards,
              and consistent student pass rates.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#position"
              onClick={onUiClick}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>View Post &amp; Specialties</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenOfficeHours}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] hover:decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span>Book Student Advising</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Circular Portfolio Portrait with Multi-Layer Orbit Animations */}
        <div className="flex flex-col items-center justify-center lg:col-span-6 animate-hero-enter-delayed">
          <div
            className="portrait-stage relative flex h-[320px] w-[320px] sm:h-[388px] sm:w-[388px] items-center justify-center"
            data-orbit-mode={orbitMode}
          >
            {/* Layer 1: Concentric expanding acoustic pulse wave rings */}
            {showPulse && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span className="absolute h-[290px] w-[290px] sm:h-[346px] sm:w-[346px] rounded-full border border-[var(--accent)]/45 animate-pulse-ring" />
                <span className="absolute h-[290px] w-[290px] sm:h-[346px] sm:w-[346px] rounded-full border border-[var(--accent)]/35 animate-pulse-ring-delay-1" />
                <span className="absolute h-[290px] w-[290px] sm:h-[346px] sm:w-[346px] rounded-full border border-[var(--accent)]/25 animate-pulse-ring-delay-2" />
              </div>
            )}

            {/* Layer 2: Soft organic rotating perimeter halo (compositor-only) */}
            {(showSweep || showPulse) && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[258px] w-[258px] sm:h-[306px] sm:w-[306px] rounded-[54%_46%_48%_52%/48%_54%_46%_52%] border border-[var(--accent)]/35 animate-morph-ring"
              />
            )}

            {/* Layers 3–6: Precision SVG compass dial, sweeping arc, and tilted orbital nodes */}
            <svg
              viewBox="0 0 420 420"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full text-[var(--border-hairline)] overflow-visible"
            >
              {/* Layer 3: Outer slow degree dial */}
              {showDial && (
                <g className="animate-orbit-slow">
                  <circle
                    cx="210"
                    cy="210"
                    r="192"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 8"
                  />
                  {DEGREE_TICKS.map((deg) => {
                    const isMajor = deg % 90 === 0;
                    const isMid = deg % 30 === 0 && !isMajor;
                    const rad = (deg * Math.PI) / 180;
                    const r1 = isMajor ? 174 : isMid ? 179 : 184;
                    const r2 = 192;
                    return (
                      <line
                        key={deg}
                        x1={210 + r1 * Math.cos(rad)}
                        y1={210 + r1 * Math.sin(rad)}
                        x2={210 + r2 * Math.cos(rad)}
                        y2={210 + r2 * Math.sin(rad)}
                        stroke={isMajor ? 'var(--accent)' : 'currentColor'}
                        strokeWidth={isMajor ? 2 : 1}
                        strokeOpacity={isMajor ? 0.9 : isMid ? 0.75 : 0.45}
                      />
                    );
                  })}
                </g>
              )}

              {/* Layer 4: Inner counter-rotating segmented engineering arc */}
              {showDial && (
                <g className="animate-orbit-reverse">
                  <circle
                    cx="210"
                    cy="210"
                    r="164"
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.4"
                    strokeWidth="1.4"
                    strokeDasharray="76 140 38 96 18 82"
                    strokeLinecap="round"
                  />
                  {/* Small cardinal anchor triangles/dots on counter ring */}
                  <circle cx="210" cy="46" r="3.5" fill="var(--accent)" />
                  <circle cx="374" cy="210" r="2.8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.6" />
                  <circle cx="210" cy="374" r="3.5" fill="var(--accent)" fillOpacity="0.7" />
                </g>
              )}

              {/* Layer 5: Sweeping gauge highlight arc tracing portrait rim */}
              {showSweep && (
                <g className="animate-orbit-sweep">
                  <circle
                    cx="210"
                    cy="210"
                    r="150"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeDasharray="135 810"
                    strokeOpacity="0.88"
                  />
                </g>
              )}

              {/* Layer 6: Tilted orbital tracks carrying traveling academic beads */}
              {showOrbits && (
                <>
                  {/* Tilted ellipse 1 */}
                  <g transform="rotate(-24 210 210)">
                    <ellipse
                      cx="210"
                      cy="210"
                      rx="188"
                      ry="136"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.24"
                      strokeWidth="1.1"
                      strokeDasharray="4 6"
                    />
                  </g>

                  {/* Tilted ellipse 2 */}
                  <g transform="rotate(28 210 210)">
                    <ellipse
                      cx="210"
                      cy="210"
                      rx="186"
                      ry="128"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Fast orbiting solid accent satellite + paired ring satellite */}
                  <g className="animate-orbit-fast">
                    <circle cx="210" cy="30" r="5" fill="var(--accent)" />
                    <circle
                      cx="210"
                      cy="30"
                      r="9.5"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <circle
                      cx="382"
                      cy="262"
                      r="3.2"
                      fill="var(--surface)"
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                    />
                  </g>

                  {/* Counter-orbiting twinkling vertex nodes */}
                  <g className="animate-orbit-reverse">
                    <circle
                      cx="56"
                      cy="128"
                      r="4"
                      fill="var(--accent)"
                      className="animate-particle-twinkle"
                    />
                    <circle
                      cx="346"
                      cy="332"
                      r="3.2"
                      fill="var(--ink-primary)"
                      fillOpacity="0.65"
                      className="animate-particle-twinkle"
                    />
                  </g>
                </>
              )}
            </svg>

            {/* Subtle floating educational credential callouts on sm+ screens */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/95 px-3 py-2 text-xs text-[var(--ink-primary)] backdrop-blur-sm absolute left-0 top-11 animate-badge-float-a z-10"
            >
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
              <span className="font-medium whitespace-nowrap">DYPCOEI · Varale</span>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/95 px-3 py-2 text-xs text-[var(--ink-primary)] backdrop-blur-sm absolute right-0 bottom-12 animate-badge-float-b z-10"
            >
              <Award className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
              <span className="font-medium whitespace-nowrap">3× Best Teacher</span>
            </div>

            {/* Circular Portfolio Photo with gentle float */}
            <figure className="relative h-[228px] w-[228px] sm:h-[268px] sm:w-[268px] overflow-hidden rounded-full border-2 border-[var(--border-hairline)] bg-[var(--surface)] ring-8 ring-[var(--surface)]/75 animate-float-gentle transition-transform duration-500 hover:scale-[1.03]">
              <SafeImage
                src={PROFESSOR_INFO.portraitUrl}
                alt={PROFESSOR_INFO.portraitAlt}
                title={PROFESSOR_INFO.fullTitle}
                loading="eager"
                className="h-full w-full rounded-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </figure>
          </div>

          <div className="mt-1 text-center">
            <p className="font-display text-base font-medium text-[var(--ink-primary)]">
              {PROFESSOR_INFO.fullTitle}
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              Associate Professor · Cabin A-208 · DYPCOEI, Varale
            </p>

            {/* Interactive orbit style selector */}
            <div
              role="tablist"
              aria-label="Choose circular portrait animation style"
              className="mt-2.5 inline-flex items-center gap-3 text-xs"
            >
              <span className="text-[var(--ink-muted)] hidden sm:inline">Orbit:</span>
              {ORBIT_MODES.map((mode) => {
                const isActive = orbitMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setOrbitMode(mode.id);
                      onUiClick();
                    }}
                    className={`cursor-pointer pb-0.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'font-semibold text-[var(--accent)] border-b border-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border-b border-transparent'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column animated educational KPI strip below hero split */}
      <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-[var(--border-hairline)] py-5 md:grid-cols-4">
        {PROFESSOR_INFO.metrics.map((metric) => (
          <AnimatedMetric
            key={metric.label}
            label={metric.label}
            numeric={metric.numeric}
            prefix={metric.prefix}
            suffix={metric.suffix}
            decimals={metric.decimals}
          />
        ))}
      </div>
    </section>
  );
}
