const clamp = (value: number) => Math.max(0, Math.min(1, value));
const easeOut = (progress: number) => 1 - (1 - progress) ** 2;

// All progress values are derived from the current frame so seeking and
// parallel rendering produce the same result as playing from the start.
export function keywordMotion(frame: number, fps: number, startMs: number, endMs: number) {
  const start = Math.round(startMs * fps / 1000);
  const end = Math.round(endMs * fps / 1000);
  if (frame < start || frame >= end) return null;

  const local = frame - start;
  const last = end - start - 1;
  if (last < 3) return {opacity: 1, offset: 0, ink: 1};

  // Reserve at least half the interval for a still, readable title.
  const compact = endMs - startMs < 800;
  const count = end - start;
  const enterFrames = Math.max(1, Math.floor(Math.min(fps * 0.30, count * 0.22)));
  const exitFrames = Math.max(1, Math.floor(Math.min(fps * 0.20, count * 0.18)));
  const enter = easeOut(clamp(local / enterFrames));
  const exit = clamp(1 - (last - local) / exitFrames) ** 2;
  const drawEnd = Math.min(fps * 0.55, Math.floor(count / 2) - exitFrames);
  const drawStart = enterFrames * 0.55;
  const ink = compact ? enter : easeOut(clamp((local - drawStart) / (drawEnd - drawStart)));

  return {
    opacity: enter * (1 - exit),
    offset: (1 - enter) * (compact ? 0.24 : 0.72) - 0.10 * exit,
    ink,
  };
}
