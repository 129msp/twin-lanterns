// Chapters 1–4. Each scene draws one 600×592 panel; the variant set holds
// the difference indices applied to that panel (empty = left picture,
// all seven = right picture). Diff coordinates are panel-local click spots.

import { rng, mix, TAU } from './rng.js';
import { W, H, sky, stars, moon, hills, glow, lantern, bulbString, cat, tree, house, finish, roundRect } from './art.js';

function figure(ctx, x, y, s, cloak, hat) {
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y);
  ctx.quadraticCurveTo(x - 15 * s, y - 52 * s, x, y - 58 * s);
  ctx.quadraticCurveTo(x + 15 * s, y - 52 * s, x + 16 * s, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.14)';
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y);
  ctx.quadraticCurveTo(x - 15 * s, y - 52 * s, x, y - 58 * s);
  ctx.quadraticCurveTo(x - 6 * s, y - 30 * s, x - 5 * s, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2c99a';
  ctx.beginPath(); ctx.arc(x, y - 64 * s, 10 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = hat;
  ctx.beginPath(); ctx.ellipse(x, y - 70 * s, 17 * s, 5 * s, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 72 * s, 10 * s, Math.PI, 0); ctx.fill();
}

function stall(ctx, x, w, awningY, stripeA, stripeB) {
  ctx.fillStyle = '#472a15';
  ctx.fillRect(x + 6, awningY, 8, 466 - awningY);
  ctx.fillRect(x + w - 14, awningY, 8, 466 - awningY);
  glow(ctx, x + w / 2, awningY + 96, w * 0.64, '#ffca7a', 0.3);
  const stripes = 7, sw = (w + 18) / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? stripeA : stripeB;
    const sx = x - 9 + i * sw;
    ctx.beginPath();
    ctx.moveTo(sx, awningY + 36);
    ctx.lineTo(sx + sw * 0.42, awningY - 28);
    ctx.lineTo(sx + sw * 1.42, awningY - 28);
    ctx.lineTo(sx + sw, awningY + 36);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = stripeA;
  for (let i = 0; i < stripes; i++) {
    ctx.beginPath();
    ctx.arc(x - 9 + (i + 0.5) * sw, awningY + 36, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(x, 464, w, 16);
  ctx.fillStyle = '#54341c';
  ctx.fillRect(x + 8, 480, w - 16, 62);
  ctx.strokeStyle = 'rgba(0,0,0,.28)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 8 + (w - 16) * i / 4, 482);
    ctx.lineTo(x + 8 + (w - 16) * i / 4, 540);
    ctx.stroke();
  }
}

function basket(ctx, x, y, fruit, count = 7, seed = 5) {
  const next = rng(seed);
  for (let i = 0; i < count; i++) {
    const fx = x - 26 + (i % 4) * 17 + next() * 5;
    const fy = y - 17 - Math.floor(i / 4) * 14 + next() * 4;
    ctx.fillStyle = fruit;
    ctx.beginPath(); ctx.arc(fx, fy, 10, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath(); ctx.arc(fx - 3, fy - 3, 3.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#3f7a3a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(fx, fy - 9); ctx.quadraticCurveTo(fx + 3, fy - 15, fx + 7, fy - 15); ctx.stroke();
  }
  ctx.fillStyle = '#9a6a35';
  ctx.beginPath();
  ctx.moveTo(x - 38, y - 8); ctx.lineTo(x + 38, y - 8);
  ctx.lineTo(x + 29, y + 27); ctx.lineTo(x - 29, y + 27);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,42,16,.55)'; ctx.lineWidth = 2;
  for (const t of [0.32, 0.64]) {
    ctx.beginPath();
    ctx.moveTo(x - 38 + 9 * t, y - 8 + 35 * t);
    ctx.lineTo(x + 38 - 9 * t, y - 8 + 35 * t);
    ctx.stroke();
  }
  ctx.fillStyle = '#b38043';
  ctx.fillRect(x - 40, y - 13, 80, 8);
}

export const scenesA = [
  {
    name: 'The Lantern Market',
    chapter: 'Chapter 1',
    story: 'The twin lanterns were lit together every festival night. This year one is missing — and the market remembers.',
    diffs: [
      { x: 505, y: 105, r: 42, label: 'the great lantern changed colour' },
      { x: 128, y: 310, r: 38, label: 'the roof cat wandered off' },
      { x: 325, y: 314, r: 38, label: 'the noodle sign became a tea sign' },
      { x: 88, y: 84, r: 40, label: 'something took a bite of the moon' },
      { x: 458, y: 504, r: 42, label: 'a basket of oranges is gone' },
      { x: 330, y: 128, r: 40, label: 'a kite appeared over the stalls' },
      { x: 476, y: 316, r: 36, label: 'a window went dark' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#191c47'], [0.45, '#3d2560'], [0.72, '#8a3d5c'], [1, '#2a1e3f']]);
      stars(ctx, 11, 100, 300);
      moon(ctx, 88, 84, 30);
      if (v.has(3)) {
        ctx.fillStyle = '#232055';
        ctx.beginPath(); ctx.arc(105, 71, 25, 0, TAU); ctx.fill();
      }
      hills(ctx, { seed: 21, base: 410, amp: 30, colour: '#2c2350' });
      house(ctx, 6, 436, 94, 106, '#3a2c5c', '#241a42', [1, 0, 1, 1]);
      house(ctx, 448, 418, 104, 148, '#413064', '#281c48', v.has(6) ? [0, 1, 1, 0] : [1, 1, 1, 0]);
      bulbString(ctx, -6, 150, 606, 118, 64, 13, 31, ['#ffb35c', '#ff7a59', '#ffd98a', '#7ad0c9']);
      bulbString(ctx, -6, 218, 606, 248, 52, 11, 37, ['#ffd98a', '#ff9db0', '#ffb35c']);
      if (v.has(5)) {
        ctx.save(); ctx.translate(330, 128); ctx.rotate(0.28);
        ctx.fillStyle = '#d8433a';
        ctx.beginPath(); ctx.moveTo(0, -31); ctx.lineTo(22, 0); ctx.lineTo(0, 39); ctx.lineTo(-22, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffd98a';
        ctx.beginPath(); ctx.moveTo(0, -31); ctx.lineTo(22, 0); ctx.lineTo(0, 0); ctx.lineTo(-22, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,240,214,.75)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, 39); ctx.quadraticCurveTo(-15, 68, 4, 94); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 ? '#7ad0c9' : '#ff9db0';
          ctx.beginPath(); ctx.arc(-4 + i * 3, 54 + i * 12, 4.2, 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
      // cobbled ground with warm light pools
      ctx.fillStyle = '#33254d';
      ctx.fillRect(0, 470, W, H - 470);
      const next = rng(41);
      for (let i = 0; i < 48; i++) {
        const x = next() * W, y = 484 + next() * 100, r = 13 + next() * 21;
        ctx.fillStyle = `rgba(255,214,160,${0.05 + next() * 0.07})`;
        ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.34, 0, 0, TAU); ctx.fill();
      }
      glow(ctx, 140, 522, 155, '#ff9d4d', 0.2);
      glow(ctx, 480, 522, 155, '#ff9d4d', 0.2);
      stall(ctx, 36, 196, 332, '#b9372a', '#f3e2c2');
      stall(ctx, 246, 158, 348, '#1f7a72', '#f3e2c2');
      stall(ctx, 418, 156, 338, '#7d3c98', '#f3e2c2');
      // counter goods
      basket(ctx, 92, 450, '#d8433a', 7, 51);
      basket(ctx, 178, 452, '#f39c3c', 6, 53);
      const jarColours = ['#7ad0c9', '#ff9db0', '#ffd98a', '#a8d97a', '#ff7a59'];
      for (let i = 0; i < 5; i++) {
        const x = 268 + i * 27;
        ctx.fillStyle = jarColours[i];
        roundRect(ctx, x, 430, 19, 34, 6); ctx.fill();
        ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x + 3, 424, 13, 8);
        ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(x + 4, 436, 4, 20);
      }
      for (let i = 0; i < 4; i++) {
        const x = 440 + i * 34;
        ctx.fillStyle = '#e0a458';
        ctx.beginPath(); ctx.ellipse(x + 14, 452, 16, 10, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(122,72,20,.6)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x + 6, 446); ctx.lineTo(x + 12, 452); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 14, 445); ctx.lineTo(x + 20, 451); ctx.stroke();
      }
      // steam over the middle stall
      ctx.strokeStyle = 'rgba(255,246,230,.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (const sx of [292, 322, 352]) {
        ctx.beginPath();
        ctx.moveTo(sx, 416);
        ctx.bezierCurveTo(sx - 8, 398, sx + 8, 386, sx - 3, 366);
        ctx.stroke();
      }
      // hanging sign (diff 2)
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(325, 278); ctx.lineTo(325, 292); ctx.stroke();
      ctx.fillStyle = v.has(2) ? '#1f7a72' : '#b9372a';
      roundRect(ctx, 291, 292, 68, 44, 8); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.4;
      roundRect(ctx, 296, 297, 58, 34, 6); ctx.stroke();
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 17px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(v.has(2) ? 'TEA' : '麺', 325, 315);
      lantern(ctx, 505, 105, 34, v.has(0) ? '#2ec4b6' : '#e05244');
      lantern(ctx, 150, 188, 23, '#ffb35c');
      lantern(ctx, 392, 170, 18, '#ff9db0');
      lantern(ctx, 64, 264, 15, '#ffd98a');
      lantern(ctx, 558, 254, 16, '#ffb35c');
      lantern(ctx, 238, 260, 13, '#ff7a59');
      if (!v.has(1)) cat(ctx, 128, 340, 0.85);
      figure(ctx, 224, 554, 1.05, '#274156', '#c98a2d');
      figure(ctx, 400, 560, 0.95, '#5c2a4a', '#7ad0c9');
      basket(ctx, 86, 550, '#a8d97a', 7, 57);
      if (!v.has(4)) basket(ctx, 458, 530, '#f39c3c', 8, 59);
      // crate
      ctx.fillStyle = '#7a5230';
      ctx.fillRect(282, 522, 52, 40);
      ctx.strokeStyle = 'rgba(40,22,8,.6)'; ctx.lineWidth = 3;
      ctx.strokeRect(282, 522, 52, 40);
      ctx.beginPath();
      ctx.moveTo(282, 522); ctx.lineTo(334, 562);
      ctx.moveTo(334, 522); ctx.lineTo(282, 562);
      ctx.stroke();
      finish(ctx, 61);
    },
  },

  {
    name: 'Harbor at Dusk',
    chapter: 'Chapter 2',
    story: 'Sailors swear the second lantern crossed the water by itself. The harbor master only shrugs and points at the tide.',
    diffs: [
      { x: 520, y: 200, r: 44, label: 'the lighthouse woke up' },
      { x: 186, y: 330, r: 42, label: 'a sail turned striped' },
      { x: 300, y: 116, r: 38, label: 'one more gull joined the sky' },
      { x: 420, y: 472, r: 38, label: 'the buoy drifted away' },
      { x: 100, y: 246, r: 38, label: 'the pier flag changed colour' },
      { x: 250, y: 512, r: 40, label: 'a lantern reflection appeared' },
      { x: 338, y: 400, r: 36, label: 'a cabin window lit up' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#2b2a5e'], [0.42, '#7a3d63'], [0.62, '#d96f4e'], [0.72, '#f2a65a'], [1, '#3a2a55']]);
      stars(ctx, 71, 55, 210, 0.8);
      glow(ctx, 300, 400, 155, '#ffb35c', 0.65);
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(300, 400, 42, 0, TAU); ctx.fill();
      const next = rng(73);
      for (let i = 0; i < 9; i++) {
        const y = 66 + next() * 245, x = next() * W, w = 95 + next() * 195;
        ctx.fillStyle = `rgba(58,38,84,${0.34 + next() * 0.3})`;
        ctx.beginPath(); ctx.ellipse(x, y, w / 2, 11 + next() * 9, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,170,110,.2)';
        ctx.beginPath(); ctx.ellipse(x, y + 9, w / 2.2, 6, 0, 0, TAU); ctx.fill();
      }
      hills(ctx, { seed: 79, base: 404, amp: 34, colour: '#3d2a5c' });
      const sea = ctx.createLinearGradient(0, 410, 0, H);
      sea.addColorStop(0, '#7a4a63');
      sea.addColorStop(0.25, '#4a3468');
      sea.addColorStop(1, '#1d1a42');
      ctx.fillStyle = sea;
      ctx.fillRect(0, 410, W, H - 410);
      const sparkle = rng(83);
      for (let i = 0; i < 44; i++) {
        const y = 418 + sparkle() * 160;
        const spread = 26 + (y - 410) * 0.55;
        const x = 300 + (sparkle() - 0.5) * spread * 2;
        ctx.fillStyle = `rgba(255,190,100,${0.25 + sparkle() * 0.5})`;
        ctx.beginPath(); ctx.ellipse(x, y, 8 + sparkle() * 22, 2.2, 0, 0, TAU); ctx.fill();
      }
      for (let i = 0; i < 30; i++) {
        ctx.fillStyle = `rgba(200,210,255,${0.12 + sparkle() * 0.25})`;
        ctx.beginPath();
        ctx.ellipse(sparkle() * W, 416 + sparkle() * 168, 5 + sparkle() * 13, 1.8, 0, 0, TAU);
        ctx.fill();
      }
      if (v.has(5)) {
        glow(ctx, 250, 524, 48, '#ffb35c', 0.75);
        ctx.fillStyle = 'rgba(255,214,140,.9)';
        for (let i = 0; i < 7; i++) {
          ctx.beginPath();
          ctx.ellipse(250 + (i % 3 - 1) * 9, 502 + i * 9, 15 - i * 1.2, 2.6, 0, 0, TAU);
          ctx.fill();
        }
        lantern(ctx, 250, 486, 13, '#ffb35c');
      }
      // lighthouse on its rock
      ctx.fillStyle = '#2c2350';
      ctx.beginPath();
      ctx.moveTo(452, 454); ctx.lineTo(492, 400); ctx.lineTo(548, 400); ctx.lineTo(592, 454);
      ctx.lineTo(600, 502); ctx.lineTo(440, 502);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#241a42';
      ctx.beginPath(); ctx.ellipse(520, 488, 84, 26, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#f3ead8';
      ctx.beginPath();
      ctx.moveTo(494, 404); ctx.lineTo(502, 218); ctx.lineTo(538, 218); ctx.lineTo(546, 404);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b9372a';
      for (const [ty, th] of [[358, 34], [284, 32]]) {
        const t0 = (404 - ty) / 186, t1 = (404 - ty + th) / 186;
        ctx.beginPath();
        ctx.moveTo(494 + 8 * t0, ty); ctx.lineTo(546 - 8 * t0, ty);
        ctx.lineTo(546 - 8 * t1, ty - th); ctx.lineTo(494 + 8 * t1, ty - th);
        ctx.closePath(); ctx.fill();
      }
      if (v.has(0)) {
        const beam = ctx.createLinearGradient(506, 209, 120, 302);
        beam.addColorStop(0, 'rgba(255,233,168,.55)');
        beam.addColorStop(1, 'rgba(255,233,168,0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(506, 202); ctx.lineTo(110, 270); ctx.lineTo(140, 354); ctx.lineTo(506, 217);
        ctx.closePath(); ctx.fill();
        glow(ctx, 520, 209, 62, '#ffe9a8', 0.8);
      }
      ctx.fillStyle = '#2c2350';
      ctx.fillRect(496, 198, 48, 22);
      ctx.fillStyle = v.has(0) ? '#ffe9a8' : '#8a86b8';
      ctx.fillRect(506, 202, 28, 15);
      ctx.fillStyle = '#1d1a38';
      ctx.beginPath(); ctx.moveTo(492, 198); ctx.lineTo(520, 170); ctx.lineTo(548, 198); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(514, 320, 12, 16);
      const boat = (x, y, s, hull, sailColour, striped) => {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 3.4 * s;
        ctx.beginPath(); ctx.moveTo(x, y - 98 * s); ctx.lineTo(x, y); ctx.stroke();
        const sailPath = () => {
          ctx.beginPath();
          ctx.moveTo(x + 3 * s, y - 96 * s);
          ctx.quadraticCurveTo(x + 47 * s, y - 53 * s, x + 41 * s, y - 8 * s);
          ctx.lineTo(x + 3 * s, y - 8 * s);
          ctx.closePath();
        };
        ctx.fillStyle = sailColour;
        sailPath(); ctx.fill();
        if (striped) {
          ctx.save(); sailPath(); ctx.clip();
          ctx.fillStyle = '#b9372a';
          for (let i = 0; i < 4; i++) ctx.fillRect(x, y - 86 * s + i * 22 * s, 54 * s, 10 * s);
          ctx.restore();
        }
        ctx.fillStyle = mix(sailColour, '#8a6a9a', 0.38);
        ctx.beginPath();
        ctx.moveTo(x - 3 * s, y - 86 * s);
        ctx.quadraticCurveTo(x - 35 * s, y - 49 * s, x - 31 * s, y - 8 * s);
        ctx.lineTo(x - 3 * s, y - 8 * s);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = hull;
        ctx.beginPath();
        ctx.moveTo(x - 45 * s, y); ctx.lineTo(x + 49 * s, y);
        ctx.lineTo(x + 35 * s, y + 20 * s); ctx.lineTo(x - 31 * s, y + 20 * s);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.25)';
        ctx.fillRect(x - 45 * s, y, 94 * s, 4 * s);
      };
      boat(168, 400, 0.92, '#7a3b2e', '#f3ead8', v.has(1));
      boat(338, 426, 0.66, '#274156', '#ffd9c2', false);
      if (v.has(6)) glow(ctx, 338, 400, 27, '#ffca7a', 0.7);
      ctx.fillStyle = v.has(6) ? '#ffe9a8' : '#2c2a55';
      ctx.fillRect(330, 392, 16, 15);
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 2;
      ctx.strokeRect(330, 392, 16, 15);
      boat(452, 448, 0.5, '#3d5a3a', '#e8f0e2', false);
      // pier
      ctx.fillStyle = '#472a15';
      ctx.fillRect(0, 454, 198, 14);
      for (const px of [18, 74, 130, 184]) ctx.fillRect(px, 468, 11, 74);
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2;
      for (let i = 0; i < 7; i++) {
        ctx.beginPath(); ctx.moveTo(i * 30, 454); ctx.lineTo(i * 30, 468); ctx.stroke();
      }
      ctx.fillStyle = '#7a5230'; ctx.fillRect(24, 416, 40, 38);
      ctx.strokeStyle = 'rgba(40,22,8,.6)'; ctx.strokeRect(24, 416, 40, 38);
      ctx.fillStyle = '#8a5f36'; ctx.fillRect(30, 386, 32, 30);
      ctx.strokeRect(30, 386, 32, 30);
      ctx.fillStyle = '#6e4525';
      ctx.beginPath(); ctx.ellipse(112, 436, 15, 19, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#3a2410';
      ctx.beginPath(); ctx.ellipse(112, 426, 15, 5, 0, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(112, 446, 15, 5, 0, 0, Math.PI); ctx.stroke();
      // flag pole (diff 4)
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(74, 454); ctx.lineTo(74, 232); ctx.stroke();
      ctx.fillStyle = v.has(4) ? '#2ec4b6' : '#d8433a';
      ctx.beginPath();
      ctx.moveTo(74, 234);
      ctx.quadraticCurveTo(104, 240, 127, 232);
      ctx.quadraticCurveTo(104, 252, 74, 258);
      ctx.closePath(); ctx.fill();
      lantern(ctx, 74, 288, 14, '#ffb35c');
      cat(ctx, 160, 454, 0.72, '#241a42');
      const gull = (x, y, s) => {
        ctx.strokeStyle = 'rgba(30,24,58,.85)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 14 * s, y);
        ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
        ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 14 * s, y);
        ctx.stroke();
      };
      gull(150, 130, 1); gull(212, 96, 0.8); gull(398, 140, 0.9); gull(452, 92, 0.7);
      if (v.has(2)) gull(300, 116, 1.05);
      if (!v.has(3)) {
        ctx.fillStyle = '#d8433a';
        ctx.beginPath();
        ctx.moveTo(420, 452); ctx.lineTo(438, 494); ctx.lineTo(402, 494);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f3ead8'; ctx.fillRect(409, 474, 22, 8);
        glow(ctx, 420, 448, 21, '#ff7a59', 0.6);
        ctx.fillStyle = '#ffb35c';
        ctx.beginPath(); ctx.arc(420, 448, 5, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(420, 498, 30, 6, 0, 0, TAU); ctx.stroke();
      }
      finish(ctx, 89);
    },
  },

  {
    name: 'The Cat Café',
    chapter: 'Chapter 3',
    story: 'The café cats know where the lantern went. They will trade the secret for seven small truths.',
    diffs: [
      { x: 470, y: 118, r: 42, label: 'the clock jumped an hour' },
      { x: 196, y: 188, r: 38, label: 'a shelf cat slipped away' },
      { x: 322, y: 484, r: 38, label: 'a teapot changed colour' },
      { x: 96, y: 332, r: 42, label: 'the menu gained a special' },
      { x: 528, y: 340, r: 40, label: 'the plant bloomed' },
      { x: 300, y: 84, r: 42, label: 'a hanging lamp went out' },
      { x: 198, y: 128, r: 40, label: 'the moon moved in the window' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#5c3a4e'], [0.6, '#6e4453'], [1, '#4a2c40']]);
      const next = rng(97);
      ctx.fillStyle = 'rgba(255,230,200,.05)';
      for (let i = 0; i < 28; i++) {
        ctx.beginPath(); ctx.arc(next() * W, next() * 430, 5, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#4a2e22';
      ctx.fillRect(0, 472, W, H - 472);
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        ctx.beginPath(); ctx.moveTo(i * 76 - 30, 472); ctx.lineTo(i * 76 - 70, H); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(0, 514); ctx.lineTo(W, 514); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 558); ctx.lineTo(W, 558); ctx.stroke();
      ctx.fillStyle = '#8a3d5c';
      ctx.beginPath(); ctx.ellipse(300, 550, 218, 38, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(300, 550, 195, 30, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,217,138,.5)';
      ctx.beginPath(); ctx.ellipse(300, 550, 152, 21, 0, 0, TAU); ctx.stroke();
      // arched window (diff 6: moon moves)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(128, 302); ctx.lineTo(128, 152);
      ctx.arc(196, 152, 68, Math.PI, 0);
      ctx.lineTo(264, 302);
      ctx.closePath(); ctx.clip();
      const wg = ctx.createLinearGradient(0, 60, 0, 302);
      wg.addColorStop(0, '#1d1e4b'); wg.addColorStop(1, '#4a2a63');
      ctx.fillStyle = wg; ctx.fillRect(120, 60, 160, 252);
      stars(ctx, 101, 42, 285);
      moon(ctx, v.has(6) ? 228 : 168, v.has(6) ? 142 : 118, 21);
      hills(ctx, { seed: 103, base: 294, amp: 16, colour: '#241a42' });
      ctx.restore();
      ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(128, 302); ctx.lineTo(128, 152);
      ctx.arc(196, 152, 68, Math.PI, 0);
      ctx.lineTo(264, 302);
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(196, 86); ctx.lineTo(196, 302); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(128, 214); ctx.lineTo(264, 214); ctx.stroke();
      ctx.fillStyle = '#3a2418'; ctx.fillRect(118, 302, 156, 12);
      cat(ctx, 228, 302, 0.62, '#1d1a38');
      ctx.fillStyle = '#a84a6e';
      for (const cx of [118, 262]) {
        const dir = cx < 200 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(cx, 92);
        ctx.quadraticCurveTo(cx + dir * 26, 192, cx + dir * 8, 308);
        ctx.lineTo(cx - dir * 14, 308);
        ctx.quadraticCurveTo(cx - dir * 8, 192, cx, 92);
        ctx.closePath(); ctx.fill();
      }
      // left shelf with jars and the shelf cat (diff 1)
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(96, 216, 128, 10);
      ctx.fillStyle = '#3a2418';
      ctx.fillRect(108, 226, 8, 16); ctx.fillRect(204, 226, 8, 16);
      const jarColours = ['#7ad0c9', '#ff9db0', '#ffd98a', '#a8d97a', '#ff7a59', '#b8a9e8'];
      for (let i = 0; i < 3; i++) {
        const x = 104 + i * 30;
        ctx.fillStyle = jarColours[(i + 4) % 6];
        roundRect(ctx, x, 188, 20, 28, 6); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(x + 4, 194, 4, 16);
      }
      if (!v.has(1)) cat(ctx, 196, 216, 0.66, '#8a5a3a');
      // right shelves
      for (const sy of [216, 292]) {
        ctx.fillStyle = '#5a3a22';
        ctx.fillRect(356, sy, 214, 10);
        ctx.fillStyle = '#3a2418';
        ctx.fillRect(372, sy + 10, 8, 18); ctx.fillRect(540, sy + 10, 8, 18);
      }
      for (let i = 0; i < 6; i++) {
        const x = 368 + i * 34;
        ctx.fillStyle = jarColours[i];
        roundRect(ctx, x, 182, 24, 34, 7); ctx.fill();
        ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x + 4, 176, 16, 8);
        ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(x + 4, 188, 5, 20);
      }
      for (let i = 0; i < 5; i++) {
        const x = 372 + i * 40;
        ctx.fillStyle = jarColours[(i + 2) % 6];
        ctx.beginPath();
        ctx.moveTo(x, 264); ctx.lineTo(x + 26, 264); ctx.lineTo(x + 22, 290); ctx.lineTo(x + 4, 290);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = jarColours[(i + 2) % 6]; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(x + 29, 276, 7, -1.2, 1.2); ctx.stroke();
      }
      // menu board (diff 3)
      ctx.fillStyle = '#2e2a33';
      roundRect(ctx, 44, 268, 104, 128, 10); ctx.fill();
      ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 5;
      roundRect(ctx, 44, 268, 104, 128, 10); ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.font = '700 16px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('MENU', 96, 296);
      ctx.strokeStyle = 'rgba(255,243,207,.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const y = 318 + i * 17;
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(106 + (i % 2) * 14, y); ctx.stroke();
        ctx.fillStyle = '#fff3cf';
        ctx.beginPath(); ctx.arc(131, y - 1, 3, 0, TAU); ctx.fill();
      }
      if (v.has(3)) {
        ctx.fillStyle = '#ff9db0';
        ctx.font = '700 14px Georgia, serif';
        ctx.fillText('★ latte', 96, 318 + 4 * 17 + 3);
      }
      // wall clock (diff 0)
      ctx.fillStyle = '#f3ead8';
      ctx.beginPath(); ctx.arc(470, 118, 40, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(470, 118, 40, 0, TAU); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * TAU;
        ctx.fillStyle = '#5a3a22';
        ctx.beginPath();
        ctx.arc(470 + Math.sin(a) * 31, 118 - Math.cos(a) * 31, i % 3 ? 2 : 3.4, 0, TAU);
        ctx.fill();
      }
      const hourA = (v.has(0) ? 8 : 7) / 12 * TAU;
      ctx.strokeStyle = '#2c1c10'; ctx.lineCap = 'round'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(470, 118);
      ctx.lineTo(470 + Math.sin(hourA) * 20, 118 - Math.cos(hourA) * 20); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(470, 118); ctx.lineTo(470, 89); ctx.stroke();
      ctx.fillStyle = '#b9372a';
      ctx.beginPath(); ctx.arc(470, 118, 4.4, 0, TAU); ctx.fill();
      // hanging lamps (diff 5)
      const lamp = (x, lit) => {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 58); ctx.stroke();
        if (lit) glow(ctx, x, 94, 76, '#ffca7a', 0.55);
        ctx.fillStyle = lit ? '#ffb35c' : '#6e5a6e';
        ctx.beginPath();
        ctx.moveTo(x - 30, 98); ctx.lineTo(x + 30, 98); ctx.lineTo(x + 13, 58); ctx.lineTo(x - 13, 58);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = lit ? '#fff3cf' : '#9a8aa0';
        ctx.beginPath(); ctx.arc(x, 100, 9, 0, TAU); ctx.fill();
      };
      lamp(140, true);
      lamp(300, !v.has(5));
      lamp(460, true);
      // counter with cake dome
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(330, 422, 252, 16);
      ctx.fillStyle = '#46301f';
      ctx.fillRect(342, 438, 228, 66);
      ctx.strokeStyle = 'rgba(255,214,150,.25)'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) ctx.strokeRect(356 + i * 72, 448, 58, 46);
      glow(ctx, 520, 398, 46, '#ffca7a', 0.3);
      ctx.fillStyle = '#ff9db0';
      ctx.beginPath(); ctx.ellipse(520, 410, 30, 15, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fff3cf';
      ctx.beginPath(); ctx.ellipse(520, 398, 30, 9, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#d8433a';
      ctx.beginPath(); ctx.arc(520, 386, 6, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(220,240,255,.65)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(520, 414, 38, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#c9b8a8'; ctx.fillRect(478, 414, 84, 7);
      cat(ctx, 392, 422, 0.7, '#3a3a55', -1);
      const table = (x, y, potColour) => {
        ctx.fillStyle = '#6e4a2a';
        ctx.beginPath(); ctx.ellipse(x, y, 74, 15, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#54381f';
        ctx.fillRect(x - 7, y + 8, 14, 58);
        ctx.beginPath(); ctx.ellipse(x, y + 68, 34, 8, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = potColour;
        ctx.beginPath(); ctx.ellipse(x - 18, y - 18, 24, 18, 0, 0, TAU); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x - 40, y - 22);
        ctx.quadraticCurveTo(x - 57, y - 30, x - 53, y - 12);
        ctx.quadraticCurveTo(x - 47, y - 8, x - 38, y - 12);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = potColour; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(x + 10, y - 20, 11, -1.1, 1.1); ctx.stroke();
        ctx.fillStyle = mix(potColour, '#000000', 0.25);
        ctx.beginPath(); ctx.arc(x - 18, y - 37, 6, 0, TAU); ctx.fill();
        ctx.fillStyle = '#f3ead8';
        ctx.beginPath();
        ctx.moveTo(x + 26, y - 12); ctx.lineTo(x + 48, y - 12);
        ctx.lineTo(x + 44, y + 2); ctx.lineTo(x + 30, y + 2);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,246,230,.55)'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x + 37, y - 18);
        ctx.bezierCurveTo(x + 31, y - 30, x + 43, y - 36, x + 37, y - 50);
        ctx.stroke();
      };
      table(150, 488, '#7ad0c9');
      table(340, 502, v.has(2) ? '#d8433a' : '#b8a9e8');
      cat(ctx, 240, 542, 0.8, '#c98a5a');
      cat(ctx, 472, 554, 0.66, '#2c2a4a', -1);
      // plant (diff 4: blooms)
      ctx.fillStyle = '#a85a3a';
      ctx.beginPath();
      ctx.moveTo(502, 422); ctx.lineTo(554, 422); ctx.lineTo(546, 464); ctx.lineTo(510, 464);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      const leafNext = rng(107);
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI / 2 + (leafNext() - 0.5) * 1.7;
        const len = 44 + leafNext() * 42;
        const ex = 528 + Math.cos(a) * len, ey = 422 + Math.sin(a) * len;
        ctx.beginPath();
        ctx.moveTo(528, 422);
        ctx.quadraticCurveTo(528 + Math.cos(a) * len * 0.5, 422 + Math.sin(a) * len * 0.7, ex, ey);
        ctx.stroke();
        ctx.fillStyle = i % 2 ? '#4a9a5a' : '#35704a';
        ctx.beginPath(); ctx.ellipse(ex, ey, 13, 7, a, 0, TAU); ctx.fill();
      }
      if (v.has(4)) {
        for (const [fx, fy] of [[528, 332], [500, 354], [556, 350]]) {
          for (let p = 0; p < 5; p++) {
            const a = p / 5 * TAU;
            ctx.fillStyle = '#ff9db0';
            ctx.beginPath();
            ctx.ellipse(fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 8, 5.4, a, 0, TAU);
            ctx.fill();
          }
          ctx.fillStyle = '#ffd98a';
          ctx.beginPath(); ctx.arc(fx, fy, 5, 0, TAU); ctx.fill();
        }
      }
      // bunting
      const bunt = rng(109);
      ctx.strokeStyle = 'rgba(30,20,30,.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 152); ctx.quadraticCurveTo(300, 198, 600, 142); ctx.stroke();
      for (let i = 0; i < 13; i++) {
        const t = (i + 0.5) / 13;
        const x = t * 600;
        const y = (1 - t) * (1 - t) * 152 + 2 * (1 - t) * t * 198 + t * t * 142;
        ctx.fillStyle = jarColours[Math.floor(bunt() * 6)];
        ctx.beginPath();
        ctx.moveTo(x - 11, y); ctx.lineTo(x + 11, y); ctx.lineTo(x, y + 24);
        ctx.closePath(); ctx.fill();
      }
      finish(ctx, 113);
    },
  },

  {
    name: 'Mountain Observatory',
    chapter: 'Chapter 4',
    story: 'The astronomer charted a new star the night the lantern vanished. She insists it is still up there, waiting.',
    diffs: [
      { x: 388, y: 240, r: 46, label: 'the telescope swung to a new star' },
      { x: 152, y: 104, r: 40, label: 'a constellation gained a star' },
      { x: 148, y: 260, r: 40, label: 'the chimney smoke curled differently' },
      { x: 300, y: 512, r: 40, label: 'the fox slipped away' },
      { x: 452, y: 400, r: 36, label: 'the observatory window lit up' },
      { x: 212, y: 452, r: 36, label: 'a path lantern went out' },
      { x: 516, y: 92, r: 40, label: 'the moon lost a piece' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#0e1038'], [0.5, '#232055'], [0.78, '#3d2a63'], [1, '#241a42']]);
      stars(ctx, 127, 175, 400);
      ctx.save();
      ctx.translate(300, 170); ctx.rotate(-0.5);
      const mw = ctx.createLinearGradient(0, -70, 0, 70);
      mw.addColorStop(0, 'rgba(200,210,255,0)');
      mw.addColorStop(0.5, 'rgba(200,210,255,.16)');
      mw.addColorStop(1, 'rgba(200,210,255,0)');
      ctx.fillStyle = mw;
      ctx.fillRect(-420, -70, 840, 140);
      const mwNext = rng(131);
      for (let i = 0; i < 130; i++) {
        ctx.fillStyle = `rgba(230,238,255,${0.25 + mwNext() * 0.6})`;
        ctx.beginPath();
        ctx.arc((mwNext() - 0.5) * 800, (mwNext() - 0.5) * 110, 0.7 + mwNext() * 1.3, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      moon(ctx, 516, 92, 34);
      if (v.has(6)) {
        ctx.fillStyle = '#171840';
        ctx.beginPath(); ctx.arc(535, 79, 28, 0, TAU); ctx.fill();
      }
      // constellation (diff 1)
      const cons = [[92, 168], [128, 128], [172, 142], [206, 102], [248, 118]];
      ctx.strokeStyle = 'rgba(180,200,255,.5)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      cons.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (v.has(1)) ctx.lineTo(150, 82);
      ctx.stroke();
      for (const [x, y] of cons) {
        glow(ctx, x, y, 13, '#cfe0ff', 0.7);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, TAU); ctx.fill();
      }
      if (v.has(1)) {
        glow(ctx, 150, 82, 17, '#ffd98a', 0.85);
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath(); ctx.arc(150, 82, 4.2, 0, TAU); ctx.fill();
      }
      const peak = (x, base, w, h, colour, snow) => {
        ctx.fillStyle = colour;
        ctx.beginPath();
        ctx.moveTo(x - w / 2, base); ctx.lineTo(x, base - h); ctx.lineTo(x + w / 2, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = snow;
        ctx.beginPath();
        ctx.moveTo(x - w * 0.16, base - h * 0.68);
        ctx.lineTo(x, base - h);
        ctx.lineTo(x + w * 0.16, base - h * 0.68);
        ctx.lineTo(x + w * 0.07, base - h * 0.74);
        ctx.lineTo(x, base - h * 0.66);
        ctx.lineTo(x - w * 0.07, base - h * 0.74);
        ctx.closePath(); ctx.fill();
      };
      peak(90, 432, 300, 232, '#2e2a5e', '#dfe8ff');
      peak(300, 442, 340, 192, '#38306a', '#e8efff');
      peak(542, 432, 300, 252, '#2a2656', '#dfe8ff');
      ctx.fillStyle = '#cdd8f2';
      ctx.beginPath();
      ctx.moveTo(0, 472);
      ctx.quadraticCurveTo(180, 440, 340, 464);
      ctx.quadraticCurveTo(480, 484, 600, 460);
      ctx.lineTo(600, H); ctx.lineTo(0, H);
      ctx.closePath(); ctx.fill();
      const snowNext = rng(137);
      ctx.fillStyle = 'rgba(140,160,220,.35)';
      for (let i = 0; i < 26; i++) {
        ctx.beginPath();
        ctx.ellipse(snowNext() * W, 480 + snowNext() * 104, 18 + snowNext() * 34, 4.5, 0, 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = '#aabce4'; ctx.lineWidth = 26; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(96, H);
      ctx.bezierCurveTo(170, 542, 250, 522, 322, 502);
      ctx.bezierCurveTo(380, 486, 420, 472, 448, 450);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3;
      ctx.setLineDash([2, 16]);
      ctx.beginPath();
      ctx.moveTo(96, H);
      ctx.bezierCurveTo(170, 542, 250, 522, 322, 502);
      ctx.bezierCurveTo(380, 486, 420, 472, 448, 450);
      ctx.stroke();
      ctx.setLineDash([]);
      // cabin (diff 2: smoke direction)
      house(ctx, 52, 472, 118, 98, '#5a4030', '#3a2a3f', [1, 1, 0, 1]);
      ctx.fillStyle = '#e8efff';
      ctx.beginPath();
      ctx.moveTo(40, 378); ctx.lineTo(111, 338); ctx.lineTo(182, 378);
      ctx.lineTo(168, 378); ctx.lineTo(111, 350); ctx.lineTo(54, 378);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6e4a3a';
      ctx.fillRect(138, 320, 20, 40);
      ctx.fillStyle = '#e8efff'; ctx.fillRect(135, 314, 26, 9);
      ctx.fillStyle = 'rgba(240,244,255,.75)';
      const puffs = v.has(2)
        ? [[148, 298, 13], [163, 274, 17], [186, 248, 22], [214, 226, 27]]
        : [[148, 298, 12], [140, 272, 16], [128, 244, 21], [112, 218, 26]];
      for (const [x, y, r] of puffs) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
      // observatory drum and dome
      ctx.fillStyle = '#4a4478';
      ctx.fillRect(372, 358, 168, 104);
      ctx.fillStyle = '#3a3464';
      for (let i = 0; i < 6; i++) ctx.fillRect(372 + i * 28, 358, 3, 104);
      ctx.fillStyle = '#5c5490';
      ctx.beginPath(); ctx.arc(456, 358, 88, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#e8efff';
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(456, 358, 88, Math.PI * 1.08, Math.PI * 1.42); ctx.lineTo(456, 358); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      // telescope (diff 0: swing angle)
      ctx.save();
      ctx.translate(456, 332);
      ctx.rotate(v.has(0) ? -0.95 : -0.55);
      ctx.fillStyle = '#1d1a38';
      ctx.fillRect(-13, -120, 26, 62);
      const tube = ctx.createLinearGradient(-11, 0, 11, 0);
      tube.addColorStop(0, '#8a6a42'); tube.addColorStop(0.5, '#d9a85e'); tube.addColorStop(1, '#8a6a42');
      ctx.fillStyle = tube;
      roundRect(ctx, -11, -130, 22, 98, 8); ctx.fill();
      ctx.fillStyle = '#2c2350';
      ctx.beginPath(); ctx.ellipse(0, -130, 11, 5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#bfe0ff';
      ctx.beginPath(); ctx.ellipse(0, -131, 8, 3.6, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(-5, -36, 10, 22);
      ctx.restore();
      glow(ctx, 456, 332, 42, '#ffca7a', 0.25);
      // observatory window (diff 4)
      if (v.has(4)) glow(ctx, 452, 400, 36, '#ffca7a', 0.7);
      ctx.fillStyle = v.has(4) ? '#ffd98a' : '#2c2a55';
      roundRect(ctx, 438, 384, 28, 34, 12); ctx.fill();
      ctx.strokeStyle = '#2c2350'; ctx.lineWidth = 3;
      roundRect(ctx, 438, 384, 28, 34, 12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(452, 384); ctx.lineTo(452, 418); ctx.stroke();
      ctx.fillStyle = '#33254d';
      roundRect(ctx, 492, 400, 34, 62, 14); ctx.fill();
      lantern(ctx, 542, 422, 13, '#ffb35c');
      const pine = (x, y, s) => {
        ctx.fillStyle = '#38264a';
        ctx.fillRect(x - 4 * s, y - 26 * s, 8 * s, 26 * s);
        for (let i = 0; i < 3; i++) {
          const w = (44 - i * 11) * s, ty = y - 22 * s - i * 30 * s;
          ctx.fillStyle = ['#1f4a44', '#266055', '#2f7263'][i];
          ctx.beginPath();
          ctx.moveTo(x - w, ty); ctx.lineTo(x, ty - 42 * s); ctx.lineTo(x + w, ty);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = 'rgba(232,239,255,.8)';
          ctx.beginPath();
          ctx.moveTo(x - w * 0.34, ty - 27 * s); ctx.lineTo(x, ty - 42 * s); ctx.lineTo(x + w * 0.34, ty - 27 * s);
          ctx.lineTo(x, ty - 33 * s);
          ctx.closePath(); ctx.fill();
        }
      };
      pine(226, 488, 1.0); pine(268, 502, 0.78); pine(40, 542, 1.15);
      pine(568, 522, 0.95); pine(332, 472, 0.62);
      const post = (x, y, lit) => {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 44); ctx.stroke();
        lantern(ctx, x, y - 56, 12, '#ffb35c', lit);
      };
      post(150, 550, true);
      post(212, 508, !v.has(5));
      post(392, 488, true);
      // fox (diff 3)
      if (!v.has(3)) {
        ctx.save(); ctx.translate(300, 530);
        ctx.fillStyle = '#d97a3c';
        ctx.beginPath(); ctx.ellipse(0, -14, 30, 15, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(30, -26, 13, 0, TAU); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(38, -22); ctx.lineTo(54, -16); ctx.lineTo(38, -12);
        ctx.closePath(); ctx.fill();
        for (const e of [22, 34]) {
          ctx.beginPath();
          ctx.moveTo(e, -36); ctx.lineTo(e + 3, -50); ctx.lineTo(e + 9, -37);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#f3ead8';
        ctx.beginPath(); ctx.ellipse(6, -6, 20, 8, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#d97a3c';
        ctx.beginPath();
        ctx.moveTo(-26, -18);
        ctx.quadraticCurveTo(-58, -26, -62, -4);
        ctx.quadraticCurveTo(-44, 6, -24, -4);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f3ead8';
        ctx.beginPath(); ctx.ellipse(-56, -8, 10, 8, 0.6, 0, TAU); ctx.fill();
        ctx.fillStyle = '#8a4b1d';
        for (const lx of [-18, -6, 14, 24]) ctx.fillRect(lx, -8, 6, 14);
        ctx.fillStyle = '#1d1a38';
        ctx.beginPath(); ctx.arc(34, -28, 2.4, 0, TAU); ctx.fill();
        ctx.restore();
      }
      finish(ctx, 139);
    },
  },
];
