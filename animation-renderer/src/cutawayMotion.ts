// Keep the original framing. The defocused layer moves a little faster.
export function cutawayMotion(frame: number, duration: number, fps: number) {
  const last = Math.max(1, duration - 1);
  const ramp = Math.max(1, Math.min(last / 3, fps * 0.16));
  const smooth = (t: number) => {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  };
  const travel = smooth(frame / last);
  return {
    opacity: smooth(Math.min(frame, last - frame) / ramp),
    scale: 0.975 + 0.025 * travel,
    backgroundScale: 1.08 - 0.08 * travel,
  };
}
