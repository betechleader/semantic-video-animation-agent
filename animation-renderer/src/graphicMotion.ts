export type MotionStyle = 'minimal' | 'sketch';

// Derive the badge from the spoken chapter even if earlier methods were cut.
export function chapterNumber(headline: string): string | null {
  const match = headline.trim().match(/^第([1-9][0-9]?|[一二三四五六七八九]?十[一二三四五六七八九]?|[一二三四五六七八九])(?:[个個种種]方法|步|点|點|章|节|節|部分)$/u);
  if (!match) return null;
  const digits = '零一二三四五六七八九';
  const [a, b] = match[1].split('十');
  const n = Number(match[1]) || (b === undefined ? digits.indexOf(a)
    : 10 * (a ? digits.indexOf(a) : 1) + (b ? digits.indexOf(b) : 0));
  return String(n).padStart(2, '0');
}

const ease = (x: number) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 3;

// Compress the stagger for short cues. Keep at least the middle of every cue legible.
export function graphicMotion(frame: number, fps: number, startMs: number, endMs: number, count: number) {
  const local = frame - Math.round(startMs * fps / 1000);
  const last = Math.round(endMs * fps / 1000) - Math.round(startMs * fps / 1000) - 1;
  if (local < 0 || local > last) return null;
  const still = last < 4;
  const entry = Math.min(fps * .28, last * .20);
  const stagger = Math.min(fps * .17, last * .21 / Math.max(1, count - 1));
  const fade = Math.min(fps * .18, last * .16);
  const opacity = still ? 1 : ease(local / entry) * ease((last - local) / fade);
  const items = Array.from({length: count}, (_, i) => {
    const age = local - stagger * i;
    const reveal = still ? 1 : ease(age / entry);
    const ink = still ? 1 : ease((age - entry * .55) / (entry * 1.25));
    const focus = still ? 0 : Math.sin(Math.PI * ink);
    return {reveal, ink, focus};
  });
  return {opacity, items};
}

// Fit content in the upper portion, reserving the lower third for subtitles.
export function graphicLayout(width: number, height: number, items: string[], comparison: boolean, flow = false) {
  const panel = Math.min(width * .865, height * 1.48);
  const unit = Math.min(width, height);
  const columns = flow ? (width > height ? items.length : 1)
    : items.length === 1 ? 1 : comparison || width >= height || items.length === 4 ? 2 : 1;
  const rows = Math.ceil(items.length / columns);
  const gap = unit * (flow ? .052 : .019);
  const cell = (panel - (columns - 1) * gap) / columns;
  const textWidth = cell - unit * (comparison || flow ? .07 : .19);
  const longest = Math.max(1, ...items.map(item => Array.from(item).length));
  const maxHeight = height * .44 / rows - unit * .05 - gap * (rows - 1) / rows;
  let font = Math.min(unit * (columns === 1 ? .071 : .06), textWidth / Math.min(longest, 6));
  while (font > 6 && Math.ceil(longest / Math.max(1, Math.floor(textWidth / font))) * font * 1.3 > maxHeight) font--;
  return {panel, unit, columns, gap, font};
}
