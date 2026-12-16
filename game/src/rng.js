// Deterministic helpers. Every scene is drawn from fixed seeds, so the two
// panels match pixel-for-pixel except where a difference is applied.

export const TAU = Math.PI * 2;
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// mulberry32: small, fast, seedable PRNG with good-enough distribution.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 1-D ridge noise in [-1, 1] for hills, dunes and treelines.
export function ridge(seed, points = 9, roughness = 1) {
  const next = rng(seed);
  const vals = [];
  let y = 0;
  for (let i = 0; i <= points; i++) {
    y = y * 0.8 + (next() - 0.5) * roughness;
    vals.push(y);
  }
  return (x) => {
    const f = clamp(x, 0, 1) * points;
    const i = Math.min(points - 1, Math.floor(f));
    const t = f - i;
    const s = t * t * (3 - 2 * t);
    return lerp(vals[i], vals[i + 1], s);
  };
}

function hexParts(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

// Blend two #rrggbb colours; t=0 gives a, t=1 gives b.
export function mix(a, b, t) {
  const pa = hexParts(a), pb = hexParts(b);
  const c = pa.map((v, i) => Math.round(lerp(v, pb[i], t)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function rgba(hex, alpha) {
  const [r, g, b] = hexParts(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}
