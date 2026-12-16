// Seeded randomness and small math helpers shared by every scene.
// Both panels of a level draw with the same seed, so they are pixel-identical
// except where a difference deliberately changes something.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const TAU = Math.PI * 2;

// A tiny deterministic value-noise for hills, waves and rooftops.
export function ridge(seed, points, roughness = 1) {
  const rnd = mulberry32(seed);
  const pts = [];
  let y = 0;
  for (let i = 0; i <= points; i++) {
    y += (rnd() - 0.5) * roughness;
    y *= 0.82;
    pts.push(y);
  }
  return (x) => {
    const f = clamp(x, 0, 1) * points;
    const i = Math.min(points - 1, Math.floor(f));
    const t = f - i;
    const s = t * t * (3 - 2 * t);
    return lerp(pts[i], pts[i + 1], s);
  };
}

// Mix two hex colours; t=0 gives a, t=1 gives b.
export function mix(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(lerp(v, pb[i], t)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function rgba(hex, alpha) {
  const p = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${p[0]},${p[1]},${p[2]},${alpha})`;
}
