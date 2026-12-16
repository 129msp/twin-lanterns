// Shared storybook drawing helpers. One art direction across all eight
// chapters: flat shapes, warm lantern light, deep blue-violet nights,
// layered silhouettes, soft glows, grain and a vignette to finish.

import { rng, ridge, mix, rgba, TAU } from './rng.js';

export const W = 600;   // panel width, logical px
export const H = 592;   // panel height

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function stars(ctx, seed, count, maxY = 340, bright = 1) {
  const next = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = next() * W, y = next() * maxY;
    const r = 0.6 + next() * 1.8;
    const a = (0.3 + next() * 0.7) * bright;
    ctx.fillStyle = `rgba(255,246,222,${a})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    if (r > 1.95) {
      ctx.strokeStyle = `rgba(255,246,222,${a * 0.45})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - r * 3.4, y); ctx.lineTo(x + r * 3.4, y);
      ctx.moveTo(x, y - r * 3.4); ctx.lineTo(x, y + r * 3.4);
      ctx.stroke();
    }
  }
}

export function glow(ctx, x, y, r, colour, alpha = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(colour, alpha));
  g.addColorStop(1, rgba(colour, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function moon(ctx, x, y, r, colour = '#ffedb8') {
  glow(ctx, x, y, r * 3.6, colour, 0.5);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(205,165,95,.32)';
  for (const [dx, dy, cr] of [[-0.34, -0.18, 0.17], [0.3, 0.3, 0.12], [0.08, -0.46, 0.1], [-0.12, 0.42, 0.09]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, cr * r, 0, TAU); ctx.fill();
  }
}

// Silhouette ridge across the panel (hills, rooftops, dunes).
export function hills(ctx, { seed, base, amp, colour, points = 9, roughness = 1 }) {
  const shape = ridge(seed, points, roughness);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(-4, H + 4);
  for (let x = -4; x <= W + 4; x += 8) ctx.lineTo(x, base + shape((x + 4) / (W + 8)) * amp);
  ctx.lineTo(W + 4, H + 4);
  ctx.closePath();
  ctx.fill();
}

// The signature paper lantern: ribbed body, wooden caps, red tassel.
export function lantern(ctx, x, y, r, colour = '#ffb35c', lit = true) {
  if (lit) glow(ctx, x, y, r * 3.2, colour, 0.5);
  ctx.save();
  ctx.translate(x, y);
  const body = ctx.createRadialGradient(-r * 0.32, -r * 0.38, r * 0.12, 0, 0, r * 1.18);
  body.addColorStop(0, mix(colour, '#ffffff', lit ? 0.58 : 0.08));
  body.addColorStop(0.62, colour);
  body.addColorStop(1, mix(colour, '#6e2a10', 0.48));
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, r * 0.84, r, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(110,42,16,.42)';
  ctx.lineWidth = Math.max(1, r * 0.05);
  for (const t of [-0.58, -0.3, 0, 0.3, 0.58]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.abs(t) * r * 0.84 + r * 0.1, r * 0.99, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.fillStyle = '#7c421c';
  ctx.fillRect(-r * 0.36, -r * 1.16, r * 0.72, r * 0.2);
  ctx.fillRect(-r * 0.36, r * 0.97, r * 0.72, r * 0.18);
  ctx.strokeStyle = '#b9372a';
  ctx.lineWidth = Math.max(1.2, r * 0.07);
  ctx.beginPath(); ctx.moveTo(0, r * 1.15); ctx.lineTo(0, r * 1.48); ctx.stroke();
  ctx.fillStyle = '#d8433a';
  ctx.beginPath();
  ctx.moveTo(-r * 0.14, r * 1.48); ctx.lineTo(r * 0.14, r * 1.48); ctx.lineTo(0, r * 1.94);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// Sagging string of festival bulbs between two points.
export function bulbString(ctx, x1, y1, x2, y2, sag, count, seed, palette) {
  const next = rng(seed);
  const cx = (x1 + x2) / 2, cy = Math.max(y1, y2) + sag;
  ctx.strokeStyle = 'rgba(18,14,38,.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    const colour = palette[Math.floor(next() * palette.length)];
    glow(ctx, x, y + 8, 18, colour, 0.5);
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.arc(x, y + 8, 4.8, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.beginPath(); ctx.arc(x - 1.5, y + 6.2, 1.6, 0, TAU); ctx.fill();
  }
}

// Sitting cat, feet at (x, y). dir=-1 faces left.
export function cat(ctx, x, y, s = 1, colour = '#1e1b3d', dir = 1, eyes = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * s, s);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(0, -17, 17.5, 20, 0, 0, TAU); ctx.fill();      // body
  ctx.beginPath(); ctx.arc(3, -43, 13.5, 0, TAU); ctx.fill();                 // head
  for (const e of [-1, 1]) {                                                  // ears
    ctx.beginPath();
    ctx.moveTo(3 + e * 11, -51);
    ctx.lineTo(3 + e * 14, -66);
    ctx.lineTo(3 + e * 2, -55);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = colour;                                                   // tail curl
  ctx.lineWidth = 6.5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.quadraticCurveTo(-35, -2, -31, -24);
  ctx.stroke();
  ctx.beginPath(); ctx.ellipse(9, -3, 5, 9.5, 0, 0, TAU); ctx.fill();         // forelegs
  ctx.beginPath(); ctx.ellipse(-3, -3, 5, 9.5, 0, 0, TAU); ctx.fill();
  if (eyes) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.ellipse(8.5, -44, 2.1, 3.1, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-2.5, -44, 2.1, 3.1, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

// Round-canopy tree from layered foliage blobs; base at (x, y).
export function tree(ctx, x, y, s, palette, seed = 7) {
  const next = rng(seed);
  ctx.fillStyle = '#38264a';
  ctx.beginPath();
  ctx.moveTo(x - 7 * s, y);
  ctx.quadraticCurveTo(x - 3 * s, y - 56 * s, x - 17 * s, y - 86 * s);
  ctx.lineTo(x - 8 * s, y - 90 * s);
  ctx.quadraticCurveTo(x, y - 64 * s, x + 9 * s, y - 92 * s);
  ctx.lineTo(x + 18 * s, y - 86 * s);
  ctx.quadraticCurveTo(x + 4 * s, y - 54 * s, x + 8 * s, y);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + next() * 0.5;
    const d = (17 + next() * 27) * s;
    const bx = x + Math.cos(a) * d;
    const by = y - 110 * s + Math.sin(a) * d * 0.62;
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath(); ctx.arc(bx, by, (23 + next() * 18) * s, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = palette[0];
  ctx.beginPath(); ctx.arc(x, y - 114 * s, 35 * s, 0, TAU); ctx.fill();
}

// House with pitched roof and a 2x2 window grid; base-left at (x, y).
export function house(ctx, x, y, w, h, wall, roof, litWindows = [1, 1, 0, 1]) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.1, y - h);
  ctx.lineTo(x + w / 2, y - h - w * 0.36);
  ctx.lineTo(x + w * 1.1, y - h);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i++) {
    const wx = x + w * (0.16 + (i % 2) * 0.44);
    const wy = y - h + h * (0.18 + Math.floor(i / 2) * 0.42);
    const lit = litWindows[i % litWindows.length];
    if (lit) glow(ctx, wx + w * 0.11, wy + h * 0.13, w * 0.32, '#ffca7a', 0.34);
    ctx.fillStyle = lit ? '#ffd98a' : '#2c2a55';
    ctx.fillRect(wx, wy, w * 0.22, h * 0.26);
    ctx.strokeStyle = 'rgba(18,14,38,.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx, wy, w * 0.22, h * 0.26);
    ctx.beginPath();
    ctx.moveTo(wx + w * 0.11, wy); ctx.lineTo(wx + w * 0.11, wy + h * 0.26);
    ctx.stroke();
  }
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Fine warm grain plus a soft vignette: the finish on every panel.
export function finish(ctx, seed = 99) {
  const next = rng(seed);
  ctx.fillStyle = 'rgba(255,244,220,.05)';
  for (let i = 0; i < 850; i++) ctx.fillRect(next() * W, next() * H, 1.4, 1.4);
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.88);
  v.addColorStop(0, 'rgba(8,6,24,0)');
  v.addColorStop(1, 'rgba(8,6,24,.44)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
