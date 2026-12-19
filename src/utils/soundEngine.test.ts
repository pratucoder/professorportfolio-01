import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeResonantFrequency,
  getThemeChimeFrequencies,
  resolveInitialSound,
  sampleDampedWave,
} from './soundEngine';

test('computeResonantFrequency follows f = (1 / 2pi) * sqrt(k / m)', () => {
  const freq = computeResonantFrequency(4 * Math.PI * Math.PI * 100, 1);
  assert.equal(freq, 10);

  const clamped = computeResonantFrequency(-50, 0);
  assert.ok(clamped > 0 && Number.isFinite(clamped));
});

test('sampleDampedWave starts at zero, oscillates, and decays over time', () => {
  assert.equal(sampleDampedWave(-0.1, 2, 0.2), 0);
  assert.equal(sampleDampedWave(0, 2, 0.2), 0);

  const earlyPeak = Math.abs(sampleDampedWave(0.125, 2, 0.4, 1));
  const latePeak = Math.abs(sampleDampedWave(2.125, 2, 0.4, 1));
  assert.ok(earlyPeak > 0.7);
  assert.ok(latePeak < earlyPeak);
});

test('getThemeChimeFrequencies returns brighter triad for faint and deeper triad for dark', () => {
  const faint = getThemeChimeFrequencies('faint');
  const dark = getThemeChimeFrequencies('dark');
  assert.equal(faint.length, 3);
  assert.equal(dark.length, 3);
  assert.ok(faint[0] > dark[0]);
});

test('resolveInitialSound defaults enabled unless explicitly muted', () => {
  assert.equal(resolveInitialSound(null), true);
  assert.equal(resolveInitialSound('on'), true);
  assert.equal(resolveInitialSound('off'), false);
});
