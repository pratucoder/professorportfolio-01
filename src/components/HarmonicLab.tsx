import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import {
  computeResonantFrequency,
  playHarmonicPulse,
  sampleDampedWave,
} from '../utils/soundEngine';

interface HarmonicLabProps {
  soundEnabled: boolean;
  onTriggerPulseFeedback: () => void;
}

const PRESETS = [
  { label: 'Low Beam', stiffness: 1200, mass: 0.004, damping: 0.14 },
  { label: 'Tuning Fork', stiffness: 4200, mass: 0.0022, damping: 0.08 },
  { label: 'Damped Frame', stiffness: 2600, mass: 0.003, damping: 0.42 },
];

export function HarmonicLab({
  soundEnabled,
  onTriggerPulseFeedback,
}: HarmonicLabProps) {
  const [stiffness, setStiffness] = useState(2600);
  const [mass, setMass] = useState(0.0024);
  const [damping, setDamping] = useState(0.16);
  const [phase, setPhase] = useState(0);
  const [isStruck, setIsStruck] = useState(false);

  const strikeTimeRef = useRef<number>(0);
  const isStruckRef = useRef<boolean>(false);

  const freqHz = useMemo(
    () => computeResonantFrequency(stiffness, mass),
    [stiffness, mass]
  );

  // Subtle audible pitch scaled gracefully so human ears love every slider value
  const visualCycles = useMemo(() => Math.max(2, Math.min(7, freqHz / 58)), [freqHz]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const animate = (now: number) => {
      if (isStruckRef.current && now - strikeTimeRef.current > 2400) {
        isStruckRef.current = false;
        setIsStruck(false);
      }
      setPhase(now / 1000);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const width = 680;
  const height = 210;
  const midY = height / 2;
  const samples = 110;
  const totalTime = 2.6;

  const wavePath = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = (i / samples) * totalTime;
      const x = (i / samples) * width;
      const dynamicAmp = isStruck ? 82 : 66;
      const animatedVal = sampleDampedWave(
        t,
        visualCycles / totalTime,
        damping,
        dynamicAmp
      );
      const travelingOffset = Math.sin(phase * 3.1 - i * 0.14) * (isStruck ? 14 : 5);
      const y = midY - (animatedVal * 0.86 + travelingOffset * Math.exp(-damping * 2 * t));
      parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return parts.join(' ');
  }, [visualCycles, damping, phase, isStruck, midY]);

  const envelopeTop = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const t = (i / 50) * totalTime;
      const x = (i / 50) * width;
      const env = Math.exp(-damping * 2.2 * t) * 70;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(midY - env).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [damping, midY]);

  const handleStrike = () => {
    strikeTimeRef.current = performance.now();
    isStruckRef.current = true;
    setIsStruck(true);
    playHarmonicPulse(freqHz, damping, soundEnabled);
    onTriggerPulseFeedback();
  };

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-[var(--surface)]/70"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              02. Interactive Classroom Aid
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
              Harmonic Oscillator &amp; Acoustic Resonance Demo
            </h2>
          </div>

          <p className="text-sm text-[var(--ink-muted)] max-w-sm">
            Used during B.Tech Physics and Signals lectures to help students visualize
            and hear natural frequency response in real time.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Oscilloscope Wave Visualization */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                <span>Live Damped Response</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-data text-[var(--ink-primary)]">
                  f₀ = (1/2π)√(k/m)
                </span>
              </div>
              <span className="font-mono-data text-sm font-medium text-[var(--accent)]">
                {freqHz.toFixed(1)} Hz
              </span>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 md:p-4 overflow-hidden">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-auto"
                role="img"
                aria-label={`Animated damped harmonic wave oscillating at ${freqHz.toFixed(
                  1
                )} Hertz`}
              >
                {/* Engineering drafting grid */}
                {[0.25, 0.5, 0.75].map((ratio) => (
                  <line
                    key={`h-${ratio}`}
                    x1="0"
                    x2={width}
                    y1={height * ratio}
                    y2={height * ratio}
                    stroke="var(--border-hairline)"
                    strokeDasharray={ratio === 0.5 ? 'none' : '3 5'}
                  />
                ))}
                {[0.2, 0.4, 0.6, 0.8].map((ratio) => (
                  <line
                    key={`v-${ratio}`}
                    x1={width * ratio}
                    x2={width * ratio}
                    y1="0"
                    y2={height}
                    stroke="var(--border-hairline)"
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Decay envelope dashed guide */}
                <path
                  d={envelopeTop}
                  fill="none"
                  stroke="var(--ink-muted)"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* Animated resonant wave */}
                <path
                  d={wavePath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={isStruck ? '3' : '2.4'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Live moving mass probe */}
                <circle
                  cx={48}
                  cy={
                    midY -
                    sampleDampedWave(
                      0.18,
                      visualCycles / totalTime,
                      damping,
                      isStruck ? 78 : 60
                    ) -
                    Math.sin(phase * 3.1) * (isStruck ? 14 : 6)
                  }
                  r={isStruck ? 6.5 : 5}
                  fill="var(--accent)"
                />
              </svg>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setStiffness(preset.stiffness);
                      setMass(preset.mass);
                      setDamping(preset.damping);
                      const f = computeResonantFrequency(preset.stiffness, preset.mass);
                      strikeTimeRef.current = performance.now();
                      isStruckRef.current = true;
                      setIsStruck(true);
                      playHarmonicPulse(f, preset.damping, soundEnabled);
                      onTriggerPulseFeedback();
                    }}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleStrike}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-transform duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play Tone ({freqHz.toFixed(0)} Hz)</span>
              </button>
            </div>
          </div>

          {/* Interactive Parameter Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <label htmlFor="slider-stiffness" className="font-medium text-[var(--ink-primary)]">
                    Spring Stiffness (k)
                  </label>
                  <span className="font-mono-data text-[var(--ink-muted)]">
                    {stiffness.toLocaleString()} N/m
                  </span>
                </div>
                <input
                  id="slider-stiffness"
                  type="range"
                  min={800}
                  max={6000}
                  step={100}
                  value={stiffness}
                  onChange={(e) => setStiffness(Number(e.target.value))}
                  className="eng-slider w-full"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <label htmlFor="slider-mass" className="font-medium text-[var(--ink-primary)]">
                    Effective Mass (m)
                  </label>
                  <span className="font-mono-data text-[var(--ink-muted)]">
                    {(mass * 1000).toFixed(1)} g
                  </span>
                </div>
                <input
                  id="slider-mass"
                  type="range"
                  min={0.001}
                  max={0.006}
                  step={0.0002}
                  value={mass}
                  onChange={(e) => setMass(Number(e.target.value))}
                  className="eng-slider w-full"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <label htmlFor="slider-damping" className="font-medium text-[var(--ink-primary)]">
                    Damping Ratio (ζ)
                  </label>
                  <span className="font-mono-data text-[var(--ink-muted)]">
                    {damping.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-damping"
                  type="range"
                  min={0.04}
                  max={0.75}
                  step={0.02}
                  value={damping}
                  onChange={(e) => setDamping(Number(e.target.value))}
                  className="eng-slider w-full"
                />
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--border-hairline)] pt-5 flex items-center justify-between gap-4">
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {soundEnabled
                  ? 'Web Audio synthesizer active — tap Play Tone or any preset to hear damped pitch decay.'
                  : 'Audio is muted. Enable Sound On in the header to hear resonant frequencies.'}
              </p>

              <button
                type="button"
                aria-label="Reset harmonic lab parameters"
                onClick={() => {
                  setStiffness(2600);
                  setMass(0.0024);
                  setDamping(0.16);
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
