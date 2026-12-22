const clamp = (x: number) => Math.min(1, Math.max(0, x));
const out = (x: number) => 1 - (1 - clamp(x)) ** 3;
const smooth = (x: number) => x * x * (3 - 2 * x);

// The indices encode spatial order, not the order of the spoken phrases.
export function timelineMotion(
  frame: number, fps: number, startMs: number, endMs: number, anchors: [number, number],
) {
  const now = frame * 1000 / fps;
  const first = Math.min(...anchors);
  if (now < Math.max(startMs, first) || now >= endMs) return null;
  const age = now - first;
  const remaining = endMs - Math.max(...anchors);
  const fade = Math.min(240, remaining * .26);
  const sweep = Math.min(920, (endMs - first) * .54);
  const draw = smooth(clamp(age / sweep));
  return {
    opacity: out(age / 160) * smooth(clamp((endMs - now) / fade)),
    draw,
    ticks: Array.from({length: 11}, (_, i) => out((draw - (i + 1) / 12) * 13)),
    nodes: anchors.map(time => ({
      reveal: out((now - time) / Math.min(260, (endMs - time) * .24)),
      pulse: out((now - time) / 720),
    })),
  };
}
