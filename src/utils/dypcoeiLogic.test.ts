import test from 'node:test';
import assert from 'node:assert/strict';
import { computeArcDashoffset, computeCardTilt } from './dypcoeiLogic';

test('computeArcDashoffset computes exact circumference offsets and clamps percentage', () => {
  const r = 100;
  const circ = 2 * Math.PI * r;
  assert.equal(Math.round(computeArcDashoffset(0, r)), Math.round(circ));
  assert.equal(Math.round(computeArcDashoffset(50, r)), Math.round(circ / 2));
  assert.equal(computeArcDashoffset(100, r), 0);
  assert.equal(computeArcDashoffset(150, r), 0);
  assert.equal(Math.round(computeArcDashoffset(-10, r)), Math.round(circ));
});

test('computeCardTilt returns centered neutral angles and bounded edge tilts', () => {
  const center = computeCardTilt(0.5, 0.5, 5);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);

  const corner = computeCardTilt(1, 0, 5);
  assert.equal(corner.rotateX, 5);
  assert.equal(corner.rotateY, 5);

  const clamped = computeCardTilt(3, -2, 4);
  assert.equal(clamped.rotateX, 4);
  assert.equal(clamped.rotateY, 4);
});
