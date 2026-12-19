export function computeArcDashoffset(percent: number, radius: number): number {
  const clamped = Math.max(0, Math.min(100, percent));
  const circumference = 2 * Math.PI * radius;
  return circumference * (1 - clamped / 100);
}

export function computeCardTilt(
  normX: number,
  normY: number,
  maxDeg = 5
): { rotateX: number; rotateY: number } {
  const cx = Math.max(-0.5, Math.min(0.5, normX - 0.5));
  const cy = Math.max(-0.5, Math.min(0.5, normY - 0.5));
  return {
    rotateX: Number((-cy * maxDeg * 2).toFixed(2)),
    rotateY: Number((cx * maxDeg * 2).toFixed(2)),
  };
}
