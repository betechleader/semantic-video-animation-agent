// One timeline for the opaque sheet, the type and the return to the source.
// Derive every value from the frame, including when rendering in parallel.
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
const ease = (x: number) => 1 - (1 - clamp(x)) ** 4;

export function pageMotion(frame: number, fps: number, startMs: number, endMs: number) {
  const start = Math.round(startMs * fps / 1000);
  const end = Math.round(endMs * fps / 1000);
  if (frame < start || frame >= end) return null;
  const last = end - start - 1;
  const local = frame - start;
  const still = last < 5;
  const ramp = Math.min(fps * .2, last * .145);
  const enter = still ? 1 : smooth(clamp(local / ramp));
  const exit = still ? 0 : 1 - smooth(clamp((last - local) / ramp));
  const travel = local / Math.max(last, 1);
  // delay=1 for the last letter. All type settles before the halfway point.
  const step = (delay: number) => still ? 1 :
    ease((local - (0.06 + .2 * clamp(delay)) * Math.min(last, fps * 1.65)) / Math.min(fps * .36, last * .225));
  return {enter, exit, travel, step};
}

export function pageLines(title: string, portrait: boolean): string[] {
  const text = title.trim();
  // Keep words with digits, Latin letters and punctuation intact.
  if (!portrait || !/^[一-鿿]{4,12}$/u.test(text)) return [text];
  if (text.length === 4) return [text.slice(0, 2), text.slice(2)];
  if (text.length === 6 && /^(检查|明确|找出|选择|准备|调整|保护|保持|学会|记住|理解|避免|提升|减少)/u.test(text)) {
    return [text.slice(0, 2), text.slice(2)];
  }
  if (text.length <= 6) return [text];
  const split = text.length <= 9 ? 4 : 6;
  return [text.slice(0, split), text.slice(split)];
}

// Use a conservative full-width glyph estimate for CJK and reserve caption space.
export function fitPageType(text: string, w: number, h: number, cap: number) {
  const length = Math.max(1, Array.from(text).length);
  let best = 0;
  for (let lines = 1; lines <= length; lines++) {
    best = Math.max(best, Math.min(w / (Math.ceil(length / lines) * 1.06), h / (lines * 1.22)));
  }
  return Math.min(best, cap);
}
