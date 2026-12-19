import { ThemeMode } from '../types/portfolio';

export type SoundEffect =
  | 'click'
  | 'tab'
  | 'theme-faint'
  | 'theme-dark'
  | 'modal-open'
  | 'modal-close'
  | 'bookmark'
  | 'success';

export const SOUND_STORAGE_KEY = 'jv-portfolio-sound';

export function resolveInitialSound(rawStored: string | null): boolean {
  if (rawStored === 'off') return false;
  return true;
}

export function getThemeChimeFrequencies(theme: ThemeMode): number[] {
  // Subtle major ninth voicing for Faint (bright airy) vs warm minor ninth for Dark (deep calm)
  return theme === 'faint' ? [523.25, 659.25, 783.99] : [220.0, 261.63, 329.63];
}

export function computeResonantFrequency(stiffness: number, mass: number): number {
  const safeK = Math.max(100, stiffness);
  const safeM = Math.max(0.0001, mass);
  const hz = (1 / (2 * Math.PI)) * Math.sqrt(safeK / safeM);
  return Math.round(hz * 10) / 10;
}

export function sampleDampedWave(
  timeSec: number,
  frequencyHz: number,
  dampingRatio: number,
  amplitude = 1
): number {
  if (timeSec < 0) return 0;
  const clampedDamping = Math.max(0, Math.min(0.95, dampingRatio));
  const omega = 2 * Math.PI * frequencyHz;
  const envelope = Math.exp(-clampedDamping * 2.2 * timeSec);
  return amplitude * envelope * Math.sin(omega * timeSec);
}

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function triggerTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine'
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (effect) {
      case 'click':
        triggerTone(ctx, 420, 0, 0.055, 0.032, 'triangle');
        break;
      case 'tab':
        triggerTone(ctx, 560, 0, 0.07, 0.036, 'sine');
        triggerTone(ctx, 840, 0.02, 0.07, 0.018, 'sine');
        break;
      case 'theme-faint': {
        const notes = getThemeChimeFrequencies('faint');
        notes.forEach((n, i) => triggerTone(ctx, n, i * 0.055, 0.36, 0.038, 'sine'));
        break;
      }
      case 'theme-dark': {
        const notes = getThemeChimeFrequencies('dark');
        notes.forEach((n, i) => triggerTone(ctx, n, i * 0.06, 0.42, 0.04, 'sine'));
        break;
      }
      case 'modal-open':
        triggerTone(ctx, 330, 0, 0.18, 0.03, 'sine');
        triggerTone(ctx, 495, 0.04, 0.24, 0.026, 'sine');
        break;
      case 'modal-close':
        triggerTone(ctx, 392, 0, 0.12, 0.024, 'sine');
        triggerTone(ctx, 293.66, 0.035, 0.16, 0.02, 'sine');
        break;
      case 'bookmark':
        triggerTone(ctx, 660, 0, 0.12, 0.034, 'sine');
        triggerTone(ctx, 880, 0.055, 0.18, 0.03, 'sine');
        break;
      case 'success':
        triggerTone(ctx, 523.25, 0, 0.18, 0.04, 'sine');
        triggerTone(ctx, 659.25, 0.07, 0.22, 0.04, 'sine');
        triggerTone(ctx, 783.99, 0.14, 0.34, 0.045, 'sine');
        break;
    }
  } catch {
    // Gracefully ignore audio errors in restricted environments
  }
}

export function playHarmonicPulse(
  frequencyHz: number,
  dampingRatio: number,
  enabled: boolean
): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const audibleFreq = Math.max(110, Math.min(880, frequencyHz));
    const decayDuration = Math.max(0.45, Math.min(2.4, 2.2 - dampingRatio * 1.9));
    // Fundamental + subtle overtone mimicking a struck engineering tuning beam
    triggerTone(ctx, audibleFreq, 0, decayDuration, 0.075, 'sine');
    triggerTone(ctx, audibleFreq * 2, 0, decayDuration * 0.55, 0.022, 'sine');
  } catch {
    // Gracefully ignore audio errors
  }
}
