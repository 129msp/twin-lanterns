// Shared illustration helpers: skies, light, texture and recurring props.
// Every scene is drawn with these so the eight chapters share one art
// direction — warm lantern light against deep blue-violet nights, flat
// storybook shapes, soft grain, and a gentle vignette.

import { mulberry32, ridge, mix, rgba, TAU } from './rng.js';

export const W = 600;   // one panel, logical pixels
export const H = 592;

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function stars(ctx, seed, count, maxY = 340, bright = 1) {
  const rnd = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * W, y = rnd() * maxY;
    const r = 0.6 + rnd() * 1.7;
    const a = (0.35 + rnd() * 0.65) * bright;
    ctx.fillStyle = `rgba(255,246,220,${a})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    if (r > 1.9) {
      ctx.strokeStyle = `rgba(255,246,220,${a * 0.5})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - r * 3.2, y); ctx.lineTo(x + r * 3.2, y);
      ctx.moveTo(x, y - r * 3.2); ctx.lineTo(x, y + r * 3.2);
      ctx.stroke();
    }
  }
}

export function moon(ctx, x, y, r, colour = '#ffedb8') {
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.4);
  halo.addColorStop(0, rgba(colour, 0.5));
  halo.addColorStop(1, rgba(colour, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(214,178,110,.35)';
  for (const [dx, dy, cr] of [[-0.35, -0.2, 0.16], [0.3, 0.28, 0.12], [0.05, -0.45, 0.1]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, cr * r, 0, TAU); ctx.fill();
  }
}

// A layered silhouette ridge (hills, rooftops, dunes) across the panel.
export function hills(ctx, { seed, base, amp, colour, points = 9, roughness = 1 }) {
  const shape = ridge(seed, points, roughness);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, base + shape(x / W) * amp);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
}

export function glow(ctx, x, y, r, colour, alpha = 0.55) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(colour, alpha));
  g.addColorStop(1, rgba(colour, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// A paper lantern with ribs, cap and tassel. The game's signature prop.
export function lantern(ctx, x, y, r, colour = '#ffb84d', lit = true) {
  if (lit) glow(ctx, x, y, r * 3.1, colour, 0.5);
  ctx.save();
  ctx.translate(x, y);
  const body = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.15, 0, 0, r * 1.15);
  body.addColorStop(0, mix(colour, '#ffffff', lit ? 0.55 : 0.1));
  body.addColorStop(0.65, colour);
  body.addColorStop(1, mix(colour, '#7a2d12', 0.45));
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.82, r, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(122,45,18,.45)';
  ctx.lineWidth = Math.max(1, r * 0.05);
  for (const t of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.abs(t) * r * 0.82 + r * 0.1, r * 0.99, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a4b1d';
  ctx.fillRect(-r * 0.34, -r * 1.14, r * 0.68, r * 0.2);
  ctx.fillRect(-r * 0.34, r * 0.96, r * 0.68, r * 0.18);
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = Math.max(1.2, r * 0.07);
  ctx.beginPath();
  ctx.moveTo(0, r * 1.14); ctx.lineTo(0, r * 1.5);
  ctx.stroke();
  ctx.fillStyle = '#e74c3c';
  ctx.beginPath();
  ctx.moveTo(-r * 0.13, r * 1.5); ctx.lineTo(r * 0.13, r * 1.5); ctx.lineTo(0, r * 1.92);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// String of small festival bulbs sagging between two points.
export function bulbString(ctx, x1, y1, x2, y2, sag, count, seed, palette) {
  const rnd = mulberry32(seed);
  ctx.strokeStyle = 'rgba(20,16,40,.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const colour = palette[Math.floor(rnd() * palette.length)];
    glow(ctx, x, y + 7, 17, colour, 0.5);
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.arc(x, y + 7, 4.6, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath(); ctx.arc(x - 1.4, y + 5.4, 1.5, 0, TAU); ctx.fill();
  }
}

// Sitting cat silhouette with tail curl; flip with dir=-1.
export function cat(ctx, x, y, s, colour = '#1d1a38', dir = 1, eyes = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * s, s);
  ctx.fillStyle = colour;
  ctx.beginPath(); // body
  ctx.ellipse(0, -16, 17, 20, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath(); // head
  ctx.arc(3, -42, 13, 0, TAU);
  ctx.fill();
  for (const e of [-1, 1]) { // ears
    ctx.beginPath();
    ctx.moveTo(3 + e * 11, -50);
    ctx.lineTo(3 + e * 13, -64);
    ctx.lineTo(3 + e * 2, -54);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = colour; // tail
  ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.quadraticCurveTo(-34, -2, -30, -22);
  ctx.stroke();
  ctx.beginPath(); // front legs
  ctx.ellipse(9, -3, 5, 9, 0, 0, TAU);
  ctx.ellipse(-3, -3, 5, 9, 0, 0, TAU);
  ctx.fill();
  if (eyes) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.ellipse(8, -43, 2.1, 3, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-2, -43, 2.1, 3, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

// Round-canopy tree with layered foliage blobs.
export function tree(ctx, x, y, s, palette, seed = 7) {
  const rnd = mulberry32(seed);
  ctx.fillStyle = '#3a2748';
  ctx.beginPath();
  ctx.moveTo(x - 7 * s, y);
  ctx.quadraticCurveTo(x - 3 * s, y - 55 * s, x - 16 * s, y - 84 * s);
  ctx.lineTo(x - 8 * s, y - 88 * s);
  ctx.quadraticCurveTo(x, y - 62 * s, x + 9 * s, y - 90 * s);
  ctx.lineTo(x + 17 * s, y - 84 * s);
  ctx.quadraticCurveTo(x + 4 * s, y - 52 * s, x + 8 * s, y);
  ctx.closePath(); ctx.fill();
  const blobs = 9;
  for (let i = 0; i < blobs; i++) {
    const a = (i / blobs) * TAU + rnd() * 0.5;
    const d = (18 + rnd() * 26) * s;
    const bx = x + Math.cos(a) * d;
    const by = y - 108 * s + Math.sin(a) * d * 0.62;
    const r = (24 + rnd() * 17) * s;
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath(); ctx.arc(bx, by, r, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = palette[0];
  ctx.beginPath(); ctx.arc(x, y - 112 * s, 34 * s, 0, TAU); ctx.fill();
}

// Simple house with pitched roof and lit windows.
export function house(ctx, x, y, w, h, wall, roof, litWindows = [1, 1, 0, 1]) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.09, y - h);
  ctx.lineTo(x + w / 2, y - h - w * 0.34);
  ctx.lineTo(x + w * 1.09, y - h);
  ctx.closePath(); ctx.fill();
  const cols = 2, rows = 2;
  for (let i = 0; i < cols * rows; i++) {
    const wx = x + w * (0.16 + (i % cols) * 0.44);
    const wy = y - h + h * (0.18 + Math.floor(i / cols) * 0.42);
    const lit = litWindows[i % litWindows.length];
    if (lit) glow(ctx, wx + w * 0.11, wy + h * 0.13, w * 0.3, '#ffca7a', 0.35);
    ctx.fillStyle = lit ? '#ffd98a' : '#2c2a55';
    ctx.fillRect(wx, wy, w * 0.22, h * 0.26);
    ctx.strokeStyle = 'rgba(20,16,40,.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx, wy, w * 0.22, h * 0.26);
    ctx.beginPath();
    ctx.moveTo(wx + w * 0.11, wy); ctx.lineTo(wx + w * 0.11, wy + h * 0.26);
    ctx.stroke();
  }
}

export function grainAndVignette(ctx, seed = 99) {
  const rnd = mulberry32(seed);
  ctx.fillStyle = 'rgba(255,244,220,.05)';
  for (let i = 0; i < 900; i++) {
    ctx.fillRect(rnd() * W, rnd() * H, 1.4, 1.4);
  }
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.86);
  v.addColorStop(0, 'rgba(8,6,24,0)');
  v.addColorStop(1, 'rgba(8,6,24,.42)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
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
