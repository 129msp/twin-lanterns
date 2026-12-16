// Chapters 1–4. Each scene draws itself twice: once plain (left panel) and
// once with its seven differences applied (right panel). The variant set
// holds the difference indices active for that panel; coordinates in
// `diffs` are where the player clicks, in panel space (600×592).

import { mulberry32, mix, rgba, TAU } from './rng.js';
import { W, H, sky, stars, moon, hills, glow, lantern, bulbString, cat, tree, house, grainAndVignette, roundRect } from './art.js';

function figure(ctx, x, y, s, cloak, hat) {
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y);
  ctx.quadraticCurveTo(x - 14 * s, y - 52 * s, x, y - 58 * s);
  ctx.quadraticCurveTo(x + 14 * s, y - 52 * s, x + 16 * s, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2c99a';
  ctx.beginPath(); ctx.arc(x, y - 64 * s, 10 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = hat;
  ctx.beginPath(); ctx.ellipse(x, y - 70 * s, 17 * s, 5 * s, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 72 * s, 10 * s, Math.PI, 0); ctx.fill();
}

function stall(ctx, x, w, awningY, stripeA, stripeB, counter = '#6b4226') {
  // posts
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(x + 6, awningY, 8, 470 - awningY);
  ctx.fillRect(x + w - 14, awningY, 8, 470 - awningY);
  // goods shelf glow
  glow(ctx, x + w / 2, awningY + 95, w * 0.62, '#ffca7a', 0.32);
  // awning with scalloped edge
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? stripeA : stripeB;
    const sx = x - 8 + (w + 16) * (i / stripes);
    ctx.beginPath();
    ctx.moveTo(sx, awningY + 34);
    ctx.lineTo(sx + (w + 16) / stripes * 0.42, awningY - 26);
    ctx.lineTo(sx + (w + 16) / stripes * 1.42, awningY - 26);
    ctx.lineTo(sx + (w + 16) / stripes, awningY + 34);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = stripeA;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 8 + (w + 16) * ((i + 0.5) / stripes);
    ctx.beginPath(); ctx.arc(sx, awningY + 34, (w + 16) / stripes / 2, 0, Math.PI); ctx.fill();
  }
  // counter
  ctx.fillStyle = counter;
  ctx.fillRect(x, 462, w, 16);
  ctx.fillStyle = mix(counter, '#000000', 0.25);
  ctx.fillRect(x + 8, 478, w - 16, 62);
  ctx.strokeStyle = 'rgba(0,0,0,.25)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 8 + (w - 16) * i / 4, 480);
    ctx.lineTo(x + 8 + (w - 16) * i / 4, 538);
    ctx.stroke();
  }
}

function basket(ctx, x, y, fruit, count = 7, seed = 5) {
  const rnd = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const fx = x - 26 + (i % 4) * 17 + rnd() * 5;
    const fy = y - 16 - Math.floor(i / 4) * 14 + rnd() * 4;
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
  ctx.lineTo(x + 29, y + 26); ctx.lineTo(x - 29, y + 26);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,42,16,.55)'; ctx.lineWidth = 2;
  for (const t of [0.3, 0.62]) {
    ctx.beginPath();
    ctx.moveTo(x - 38 + 9 * t, y - 8 + 34 * t);
    ctx.lineTo(x + 38 - 9 * t, y - 8 + 34 * t);
    ctx.stroke();
  }
  ctx.fillStyle = '#b07f42';
  ctx.fillRect(x - 40, y - 13, 80, 8);
}

export const scenesA = [
  {
    name: 'The Lantern Market',
    chapter: 'Chapter 1',
    story: 'The twin lanterns were lit together every festival night. This year, one of them is missing — and the market remembers.',
    diffs: [
      { x: 505, y: 105, r: 40, label: 'the great lantern changed colour' },
      { x: 120, y: 322, r: 36, label: 'the roof cat wandered off' },
      { x: 322, y: 318, r: 36, label: 'the noodle sign became a tea sign' },
      { x: 88, y: 84, r: 38, label: 'something took a bite of the moon' },
      { x: 455, y: 500, r: 40, label: 'a basket of oranges is gone' },
      { x: 330, y: 128, r: 38, label: 'a kite appeared over the stalls' },
      { x: 472, y: 308, r: 34, label: 'a window went dark' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#191c47'], [0.45, '#3d2560'], [0.72, '#8a3d5c'], [1, '#2a1e3f']]);
      stars(ctx, 11, 95, 300);
      moon(ctx, 88, 84, 30);
      if (v.has(3)) {
        ctx.fillStyle = '#232055';
        ctx.beginPath(); ctx.arc(104, 72, 25, 0, TAU); ctx.fill();
      }
      hills(ctx, { seed: 21, base: 408, amp: 30, colour: '#2c2350' });
      house(ctx, 8, 432, 92, 104, '#3a2c5c', '#241a42', [1, 0, 1, 1]);
      house(ctx, 445, 415, 105, 150, '#413064', '#281c48', v.has(6) ? [0, 1, 1, 0] : [1, 1, 1, 0]);
      bulbString(ctx, -6, 148, 606, 116, 64, 13, 31, ['#ffb84d', '#ff7a59', '#ffd98a', '#7ad0c9']);
      bulbString(ctx, -6, 216, 606, 246, 52, 11, 37, ['#ffd98a', '#ff9db0', '#ffb84d']);
      if (v.has(5)) { // kite
        ctx.save(); ctx.translate(330, 128); ctx.rotate(0.28);
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(21, 0); ctx.lineTo(0, 38); ctx.lineTo(-21, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffd98a';
        ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(21, 0); ctx.lineTo(0, 0); ctx.lineTo(-21, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,240,214,.7)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, 38); ctx.quadraticCurveTo(-14, 66, 4, 92); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 ? '#7ad0c9' : '#ff9db0';
          ctx.beginPath(); ctx.arc(-4 + i * 3, 52 + i * 12, 4, 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
      // ground
      ctx.fillStyle = '#33254d';
      ctx.fillRect(0, 468, W, H - 468);
      const rnd = mulberry32(41);
      for (let i = 0; i < 46; i++) {
        const x = rnd() * W, y = 482 + rnd() * 100, r = 13 + rnd() * 20;
        ctx.fillStyle = `rgba(255,214,160,${0.05 + rnd() * 0.07})`;
        ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.34, 0, 0, TAU); ctx.fill();
      }
      glow(ctx, 140, 520, 150, '#ff9d4d', 0.20);
      glow(ctx, 480, 520, 150, '#ff9d4d', 0.20);
      // stalls
      stall(ctx, 40, 190, 330, '#c0392b', '#f3e2c2');
      stall(ctx, 245, 155, 345, '#1f7a72', '#f3e2c2');
      stall(ctx, 415, 155, 335, '#7d3c98', '#f3e2c2');
      // goods on counters
      basket(ctx, 95, 448, '#e74c3c', 7, 51);
      basket(ctx, 180, 450, '#f39c3c', 6, 53);
      for (let i = 0; i < 5; i++) { // jars, middle stall
        const x = 268 + i * 27;
        ctx.fillStyle = ['#7ad0c9', '#ff9db0', '#ffd98a', '#a8d97a', '#ff7a59'][i];
        roundRect(ctx, x, 428, 19, 34, 6); ctx.fill();
        ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x + 3, 422, 13, 8);
      }
      for (let i = 0; i < 4; i++) { // bread, right stall
        const x = 438 + i * 34;
        ctx.fillStyle = '#e0a458';
        ctx.beginPath(); ctx.ellipse(x + 14, 450, 16, 10, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(122,72,20,.6)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x + 6, 444); ctx.lineTo(x + 12, 450); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 14, 443); ctx.lineTo(x + 20, 449); ctx.stroke();
      }
      // steam over the noodle stall
      ctx.strokeStyle = 'rgba(255,246,230,.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (const sx of [292, 322, 352]) {
        ctx.beginPath();
        ctx.moveTo(sx, 414);
        ctx.bezierCurveTo(sx - 8, 396, sx + 8, 384, sx - 3, 364);
        ctx.stroke();
      }
      // hanging sign (difference 2)
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(322, 282); ctx.lineTo(322, 296); ctx.stroke();
      ctx.fillStyle = v.has(2) ? '#1f7a72' : '#c0392b';
      roundRect(ctx, 288, 296, 68, 44, 8); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.4;
      roundRect(ctx, 293, 301, 58, 34, 6); ctx.stroke();
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 17px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(v.has(2) ? 'TEA' : '麺', 322, 319);
      // lanterns
      lantern(ctx, 505, 105, 34, v.has(0) ? '#2ec4b6' : '#e74c3c');
      lantern(ctx, 150, 186, 23, '#ffb84d');
      lantern(ctx, 388, 168, 18, '#ff9db0');
      lantern(ctx, 66, 262, 15, '#ffd98a');
      lantern(ctx, 556, 252, 16, '#ffb84d');
      lantern(ctx, 238, 258, 13, '#ff7a59');
      if (!v.has(1)) cat(ctx, 120, 338, 0.85);
      figure(ctx, 222, 552, 1.05, '#274156', '#c98a2d');
      figure(ctx, 398, 558, 0.95, '#5c2a4a', '#7ad0c9');
      basket(ctx, 88, 548, '#a8d97a', 7, 57);
      if (!v.has(4)) basket(ctx, 455, 528, '#f39c3c', 8, 59);
      // crates
      ctx.fillStyle = '#7a5230';
      ctx.fillRect(282, 520, 52, 40);
      ctx.strokeStyle = 'rgba(40,22,8,.6)'; ctx.lineWidth = 3;
      ctx.strokeRect(282, 520, 52, 40);
      ctx.beginPath(); ctx.moveTo(282, 520); ctx.lineTo(334, 560); ctx.moveTo(334, 520); ctx.lineTo(282, 560); ctx.stroke();
      grainAndVignette(ctx, 61);
    },
  },

  {
    name: 'Harbor at Dusk',
    chapter: 'Chapter 2',
    story: 'Sailors swear the second lantern crossed the water by itself. The harbor master only shrugs and points at the tide.',
    diffs: [
      { x: 512, y: 200, r: 42, label: 'the lighthouse woke up' },
      { x: 168, y: 322, r: 40, label: 'a sail turned striped' },
      { x: 300, y: 116, r: 36, label: 'one more gull joined the sky' },
      { x: 420, y: 478, r: 36, label: 'the buoy drifted away' },
      { x: 74, y: 252, r: 36, label: 'the pier flag changed colour' },
      { x: 250, y: 524, r: 38, label: 'a lantern reflection appeared' },
      { x: 338, y: 398, r: 34, label: 'a cabin window lit up' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#2b2a5e'], [0.42, '#7a3d63'], [0.62, '#d96f4e'], [0.72, '#f2a65a'], [1, '#3a2a55']]);
      stars(ctx, 71, 55, 210, 0.8);
      // low sun
      glow(ctx, 300, 398, 150, '#ffb84d', 0.65);
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(300, 398, 42, 0, TAU); ctx.fill();
      // cloud bands
      const rnd = mulberry32(73);
      for (let i = 0; i < 9; i++) {
        const y = 70 + rnd() * 240, x = rnd() * W, w = 90 + rnd() * 190;
        ctx.fillStyle = `rgba(58,38,84,${0.35 + rnd() * 0.3})`;
        ctx.beginPath(); ctx.ellipse(x, y, w / 2, 11 + rnd() * 9, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,170,110,.20)';
        ctx.beginPath(); ctx.ellipse(x, y + 9, w / 2.2, 6, 0, 0, TAU); ctx.fill();
      }
      hills(ctx, { seed: 79, base: 402, amp: 34, colour: '#3d2a5c' });
      // sea
      const sea = ctx.createLinearGradient(0, 408, 0, H);
      sea.addColorStop(0, '#7a4a63');
      sea.addColorStop(0.25, '#4a3468');
      sea.addColorStop(1, '#1d1a42');
      ctx.fillStyle = sea;
      ctx.fillRect(0, 408, W, H - 408);
      // sun path on water
      const rnd2 = mulberry32(83);
      for (let i = 0; i < 42; i++) {
        const y = 416 + rnd2() * 160;
        const spread = 26 + (y - 408) * 0.55;
        const x = 300 + (rnd2() - 0.5) * spread * 2;
        ctx.fillStyle = `rgba(255,190,100,${0.25 + rnd2() * 0.5})`;
        ctx.beginPath(); ctx.ellipse(x, y, 8 + rnd2() * 22, 2.2, 0, 0, TAU); ctx.fill();
      }
      for (let i = 0; i < 30; i++) { // general sparkle
        const x = rnd2() * W, y = 414 + rnd2() * 168;
        ctx.fillStyle = `rgba(200,210,255,${0.12 + rnd2() * 0.25})`;
        ctx.beginPath(); ctx.ellipse(x, y, 5 + rnd2() * 13, 1.8, 0, 0, TAU); ctx.fill();
      }
      if (v.has(5)) { // lantern reflection
        glow(ctx, 250, 524, 46, '#ffb84d', 0.75);
        ctx.fillStyle = 'rgba(255,214,140,.9)';
        for (let i = 0; i < 7; i++) {
          ctx.beginPath();
          ctx.ellipse(250 + (i % 3 - 1) * 9, 500 + i * 9, 15 - i * 1.2, 2.6, 0, 0, TAU);
          ctx.fill();
        }
        lantern(ctx, 250, 486, 13, '#ffb84d');
      }
      // lighthouse on rocks
      ctx.fillStyle = '#2c2350';
      ctx.beginPath();
      ctx.moveTo(452, 452); ctx.lineTo(492, 398); ctx.lineTo(548, 398); ctx.lineTo(592, 452);
      ctx.lineTo(600, 500); ctx.lineTo(440, 500);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#241a42';
      ctx.beginPath(); ctx.ellipse(520, 486, 84, 26, 0, 0, TAU); ctx.fill();
      // tower
      ctx.fillStyle = '#f3ead8';
      ctx.beginPath();
      ctx.moveTo(494, 402); ctx.lineTo(502, 216); ctx.lineTo(538, 216); ctx.lineTo(546, 402);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c0392b';
      for (const [ty, th] of [[356, 34], [282, 32]]) {
        const t0 = (402 - ty) / 186, t1 = (402 - ty + th) / 186;
        ctx.beginPath();
        ctx.moveTo(494 + 8 * t0, ty); ctx.lineTo(546 - 8 * t0, ty);
        ctx.lineTo(546 - 8 * t1, ty - th); ctx.lineTo(494 + 8 * t1, ty - th);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#2c2350';
      ctx.fillRect(496, 196, 48, 22);
      ctx.fillStyle = v.has(0) ? '#ffe9a8' : '#8a86b8';
      ctx.fillRect(506, 200, 28, 15);
      ctx.fillStyle = '#1d1a38';
      ctx.beginPath(); ctx.moveTo(492, 196); ctx.lineTo(520, 168); ctx.lineTo(548, 196); ctx.closePath(); ctx.fill();
      if (v.has(0)) { // beam
        const beam = ctx.createLinearGradient(506, 207, 120, 300);
        beam.addColorStop(0, 'rgba(255,233,168,.55)');
        beam.addColorStop(1, 'rgba(255,233,168,0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(506, 200); ctx.lineTo(110, 268); ctx.lineTo(140, 352); ctx.lineTo(506, 215);
        ctx.closePath(); ctx.fill();
        glow(ctx, 520, 207, 60, '#ffe9a8', 0.8);
      }
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(514, 318, 12, 16);
      // boats
      const boat = (x, y, s, hull, sailColour, striped) => {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 3.4 * s;
        ctx.beginPath(); ctx.moveTo(x, y - 96 * s); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = sailColour;
        ctx.beginPath();
        ctx.moveTo(x + 3 * s, y - 94 * s);
        ctx.quadraticCurveTo(x + 46 * s, y - 52 * s, x + 40 * s, y - 8 * s);
        ctx.lineTo(x + 3 * s, y - 8 * s);
        ctx.closePath(); ctx.fill();
        if (striped) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x + 3 * s, y - 94 * s);
          ctx.quadraticCurveTo(x + 46 * s, y - 52 * s, x + 40 * s, y - 8 * s);
          ctx.lineTo(x + 3 * s, y - 8 * s);
          ctx.closePath(); ctx.clip();
          ctx.fillStyle = '#c0392b';
          for (let i = 0; i < 4; i++) ctx.fillRect(x, y - 84 * s + i * 22 * s, 52 * s, 10 * s);
          ctx.restore();
        }
        ctx.fillStyle = mix(sailColour, '#8a6a9a', 0.35);
        ctx.beginPath();
        ctx.moveTo(x - 3 * s, y - 84 * s);
        ctx.quadraticCurveTo(x - 34 * s, y - 48 * s, x - 30 * s, y - 8 * s);
        ctx.lineTo(x - 3 * s, y - 8 * s);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = hull;
        ctx.beginPath();
        ctx.moveTo(x - 44 * s, y);
        ctx.lineTo(x + 48 * s, y);
        ctx.lineTo(x + 34 * s, y + 20 * s);
        ctx.lineTo(x - 30 * s, y + 20 * s);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.25)';
        ctx.fillRect(x - 44 * s, y, 92 * s, 4 * s);
      };
      boat(168, 398, 0.92, '#7a3b2e', '#f3ead8', v.has(1));
      boat(338, 424, 0.66, '#274156', '#ffd9c2', false);
      // cabin window on the nearer boat (difference 6)
      ctx.fillStyle = v.has(6) ? '#ffe9a8' : '#2c2a55';
      if (v.has(6)) glow(ctx, 338, 398, 26, '#ffca7a', 0.7);
      ctx.fillRect(330, 390, 16, 15);
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 2; ctx.strokeRect(330, 390, 16, 15);
      boat(452, 446, 0.5, '#3d5a3a', '#e8f0e2', false);
      // pier
      ctx.fillStyle = '#4a2c17';
      ctx.fillRect(0, 452, 196, 14);
      for (const px of [18, 74, 130, 182]) ctx.fillRect(px, 466, 11, 74);
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2;
      for (let i = 0; i < 7; i++) {
        ctx.beginPath(); ctx.moveTo(i * 30, 452); ctx.lineTo(i * 30, 466); ctx.stroke();
      }
      // crates and barrels on pier
      ctx.fillStyle = '#7a5230'; ctx.fillRect(24, 414, 40, 38);
      ctx.strokeStyle = 'rgba(40,22,8,.6)'; ctx.strokeRect(24, 414, 40, 38);
      ctx.fillStyle = '#8a5f36'; ctx.fillRect(30, 384, 32, 30);
      ctx.strokeRect(30, 384, 32, 30);
      ctx.fillStyle = '#6b4226';
      ctx.beginPath(); ctx.ellipse(112, 434, 15, 19, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#3a2410';
      ctx.beginPath(); ctx.ellipse(112, 424, 15, 5, 0, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(112, 444, 15, 5, 0, 0, Math.PI); ctx.stroke();
      // flag pole (difference 4)
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(74, 452); ctx.lineTo(74, 232); ctx.stroke();
      ctx.fillStyle = v.has(4) ? '#2ec4b6' : '#e74c3c';
      ctx.beginPath();
      ctx.moveTo(74, 234);
      ctx.quadraticCurveTo(104, 240, 126, 232);
      ctx.quadraticCurveTo(104, 252, 74, 258);
      ctx.closePath(); ctx.fill();
      lantern(ctx, 74, 286, 14, '#ffb84d');
      cat(ctx, 158, 452, 0.72, '#241a42');
      // gulls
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
      // buoy (difference 3)
      if (!v.has(3)) {
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.moveTo(420, 452); ctx.lineTo(438, 492); ctx.lineTo(402, 492);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f3ead8'; ctx.fillRect(409, 472, 22, 8);
        glow(ctx, 420, 448, 20, '#ff7a59', 0.6);
        ctx.fillStyle = '#ffb84d';
        ctx.beginPath(); ctx.arc(420, 448, 5, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(420, 496, 30, 6, 0, 0, TAU); ctx.stroke();
      }
      grainAndVignette(ctx, 89);
    },
  },

  {
    name: 'The Cat Café',
    chapter: 'Chapter 3',
    story: 'The café cats know where the lantern went. They will trade the secret for seven small truths.',
    diffs: [
      { x: 470, y: 118, r: 38, label: 'the clock jumped an hour' },
      { x: 196, y: 196, r: 38, label: 'a shelf cat slipped away' },
      { x: 322, y: 482, r: 36, label: 'a teapot changed colour' },
      { x: 96, y: 330, r: 38, label: 'the menu gained a special' },
      { x: 528, y: 330, r: 36, label: 'the plant bloomed' },
      { x: 300, y: 92, r: 38, label: 'a hanging lamp went out' },
      { x: 196, y: 120, r: 36, label: 'the moon moved in the window' },
    ],
    draw(ctx, v) {
      // warm interior wall
      sky(ctx, [[0, '#5c3a4e'], [0.6, '#6e4453'], [1, '#4a2c40']]);
      const rnd = mulberry32(97);
      ctx.fillStyle = 'rgba(255,230,200,.05)';
      for (let i = 0; i < 26; i++) { // wallpaper dots
        const x = rnd() * W, y = rnd() * 430;
        ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill();
      }
      // floor
      ctx.fillStyle = '#4a2e22';
      ctx.fillRect(0, 470, W, H - 470);
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        ctx.beginPath(); ctx.moveTo(i * 76 - 30, 470); ctx.lineTo(i * 76 - 70, H); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(0, 512); ctx.lineTo(W, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 556); ctx.lineTo(W, 556); ctx.stroke();
      // rug
      ctx.fillStyle = '#8a3d5c';
      ctx.beginPath(); ctx.ellipse(300, 548, 215, 38, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(300, 548, 192, 30, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,217,138,.5)';
      ctx.beginPath(); ctx.ellipse(300, 548, 150, 21, 0, 0, TAU); ctx.stroke();
      // arched window with night sky (difference 6: moon position)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(128, 300); ctx.lineTo(128, 150);
      ctx.arc(196, 150, 68, Math.PI, 0);
      ctx.lineTo(264, 300);
      ctx.closePath(); ctx.clip();
      const wg = ctx.createLinearGradient(0, 60, 0, 300);
      wg.addColorStop(0, '#1d1e4b'); wg.addColorStop(1, '#4a2a63');
      ctx.fillStyle = wg; ctx.fillRect(120, 60, 160, 250);
      stars(ctx, 101, 40, 280);
      moon(ctx, v.has(6) ? 228 : 168, v.has(6) ? 140 : 118, 21);
      hills(ctx, { seed: 103, base: 292, amp: 16, colour: '#241a42' });
      ctx.restore();
      ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(128, 300); ctx.lineTo(128, 150);
      ctx.arc(196, 150, 68, Math.PI, 0);
      ctx.lineTo(264, 300);
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(196, 84); ctx.lineTo(196, 300); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(128, 212); ctx.lineTo(264, 212); ctx.stroke();
      ctx.fillStyle = '#3a2418'; ctx.fillRect(118, 300, 156, 12);
      cat(ctx, 226, 300, 0.62, '#1d1a38');
      // curtains
      ctx.fillStyle = '#a84a6e';
      for (const cx of [118, 262]) {
        ctx.beginPath();
        ctx.moveTo(cx, 92);
        ctx.quadraticCurveTo(cx + (cx < 200 ? 26 : -26), 190, cx + (cx < 200 ? 8 : -8), 306);
        ctx.lineTo(cx + (cx < 200 ? -14 : 14), 306);
        ctx.quadraticCurveTo(cx + (cx < 200 ? -8 : 8), 190, cx, 92);
        ctx.closePath(); ctx.fill();
      }
      // shelves with cups and jars, right wall
      for (const sy of [216, 292]) {
        ctx.fillStyle = '#5a3a22';
        ctx.fillRect(356, sy, 214, 10);
        ctx.fillStyle = '#3a2418';
        ctx.fillRect(372, sy + 10, 8, 18); ctx.fillRect(540, sy + 10, 8, 18);
      }
      const jarColours = ['#7ad0c9', '#ff9db0', '#ffd98a', '#a8d97a', '#ff7a59', '#b8a9e8'];
      for (let i = 0; i < 6; i++) {
        const x = 368 + i * 34;
        ctx.fillStyle = jarColours[i];
        roundRect(ctx, x, 182, 24, 34, 7); ctx.fill();
        ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x + 4, 176, 16, 8);
        ctx.fillStyle = 'rgba(255,255,255,.4)';
        ctx.fillRect(x + 4, 188, 5, 20);
      }
      for (let i = 0; i < 5; i++) { // cups on lower shelf
        const x = 372 + i * 40;
        ctx.fillStyle = jarColours[(i + 2) % 6];
        ctx.beginPath();
        ctx.moveTo(x, 264); ctx.lineTo(x + 26, 264); ctx.lineTo(x + 22, 290); ctx.lineTo(x + 4, 290);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = jarColours[(i + 2) % 6]; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(x + 29, 276, 7, -1.2, 1.2); ctx.stroke();
      }
      // shelf cat (difference 1) sits among the jars
      if (!v.has(1)) cat(ctx, 196, 216, 0.66, '#8a5a3a', 1, true);
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(96, 216, 128, 10);
      for (let i = 0; i < 3; i++) {
        const x = 104 + i * 30;
        ctx.fillStyle = jarColours[(i + 4) % 6];
        roundRect(ctx, x, 188, 20, 28, 6); ctx.fill();
      }
      // menu board (difference 3)
      ctx.fillStyle = '#2e2a33';
      roundRect(ctx, 44, 268, 104, 128, 10); ctx.fill();
      ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 5;
      roundRect(ctx, 44, 268, 104, 128, 10); ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.font = '700 16px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('MENU', 96, 294);
      ctx.strokeStyle = 'rgba(255,243,207,.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      const lines = v.has(3) ? 5 : 4;
      for (let i = 0; i < lines; i++) {
        const y = 316 + i * 17;
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(108 + (i % 2) * 14, y); ctx.stroke();
        ctx.fillStyle = '#fff3cf';
        ctx.beginPath(); ctx.arc(130, y - 1, 3, 0, TAU); ctx.fill();
      }
      if (v.has(3)) {
        ctx.fillStyle = '#ff9db0';
        ctx.font = '700 13px Georgia, serif';
        ctx.fillText('★ latte', 96, 316 + 4 * 17 + 4);
      }
      // wall clock (difference 0)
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
      const minA = 0.0;
      ctx.strokeStyle = '#2c1c10'; ctx.lineCap = 'round';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(470, 118);
      ctx.lineTo(470 + Math.sin(hourA) * 20, 118 - Math.cos(hourA) * 20); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(470, 118);
      ctx.lineTo(470 + Math.sin(minA) * 29, 118 - Math.cos(minA) * 29); ctx.stroke();
      ctx.fillStyle = '#c0392b';
      ctx.beginPath(); ctx.arc(470, 118, 4.4, 0, TAU); ctx.fill();
      // hanging lamps (difference 5: middle lamp out)
      const lamp = (x, lit) => {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 58); ctx.stroke();
        if (lit) glow(ctx, x, 92, 74, '#ffca7a', 0.55);
        ctx.fillStyle = lit ? '#ffb84d' : '#6e5a6e';
        ctx.beginPath();
        ctx.moveTo(x - 30, 96); ctx.lineTo(x + 30, 96); ctx.lineTo(x + 13, 58); ctx.lineTo(x - 13, 58);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = lit ? '#fff3cf' : '#9a8aa0';
        ctx.beginPath(); ctx.arc(x, 98, 9, 0, TAU); ctx.fill();
      };
      lamp(140, true);
      lamp(300, !v.has(5));
      lamp(460, true);
      // counter
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(330, 420, 252, 16);
      ctx.fillStyle = '#46301f';
      ctx.fillRect(342, 436, 228, 66);
      ctx.strokeStyle = 'rgba(255,214,150,.25)'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) ctx.strokeRect(356 + i * 72, 446, 58, 46);
      // cake dome on counter
      glow(ctx, 520, 396, 44, '#ffca7a', 0.3);
      ctx.fillStyle = '#ff9db0';
      ctx.beginPath(); ctx.ellipse(520, 408, 30, 15, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fff3cf';
      ctx.beginPath(); ctx.ellipse(520, 396, 30, 9, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath(); ctx.arc(520, 384, 6, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(220,240,255,.65)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(520, 412, 38, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#c9b8a8'; ctx.fillRect(478, 412, 84, 7);
      cat(ctx, 392, 420, 0.7, '#3a3a55', -1);
      // tables with teapots
      const table = (x, y, potColour) => {
        ctx.fillStyle = '#6e4a2a';
        ctx.beginPath(); ctx.ellipse(x, y, 74, 15, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#54381f';
        ctx.fillRect(x - 7, y + 8, 14, 58);
        ctx.beginPath(); ctx.ellipse(x, y + 68, 34, 8, 0, 0, TAU); ctx.fill();
        // teapot
        ctx.fillStyle = potColour;
        ctx.beginPath(); ctx.ellipse(x - 18, y - 18, 24, 18, 0, 0, TAU); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x - 40, y - 22);
        ctx.quadraticCurveTo(x - 56, y - 30, x - 52, y - 12);
        ctx.quadraticCurveTo(x - 46, y - 8, x - 38, y - 12);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = potColour; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(x + 10, y - 20, 11, -1.1, 1.1); ctx.stroke();
        ctx.fillStyle = mix(potColour, '#000000', 0.25);
        ctx.beginPath(); ctx.arc(x - 18, y - 37, 6, 0, TAU); ctx.fill();
        // cup + steam
        ctx.fillStyle = '#f3ead8';
        ctx.beginPath();
        ctx.moveTo(x + 26, y - 12); ctx.lineTo(x + 48, y - 12); ctx.lineTo(x + 44, y + 2); ctx.lineTo(x + 30, y + 2);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,246,230,.55)'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x + 37, y - 18);
        ctx.bezierCurveTo(x + 31, y - 30, x + 43, y - 36, x + 37, y - 50);
        ctx.stroke();
      };
      table(150, 486, '#7ad0c9');
      table(340, 500, v.has(2) ? '#e74c3c' : '#b8a9e8');
      cat(ctx, 238, 540, 0.8, '#c98a5a');
      cat(ctx, 470, 552, 0.66, '#2c2a4a', -1);
      // plant (difference 4: bloom)
      ctx.fillStyle = '#a85a3a';
      ctx.beginPath();
      ctx.moveTo(502, 420); ctx.lineTo(554, 420); ctx.lineTo(546, 462); ctx.lineTo(510, 462);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      const leafRnd = mulberry32(107);
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI / 2 + (leafRnd() - 0.5) * 1.7;
        const len = 44 + leafRnd() * 42;
        const ex = 528 + Math.cos(a) * len, ey = 420 + Math.sin(a) * len;
        ctx.beginPath();
        ctx.moveTo(528, 420);
        ctx.quadraticCurveTo(528 + Math.cos(a) * len * 0.5, 420 + Math.sin(a) * len * 0.7, ex, ey);
        ctx.stroke();
        ctx.fillStyle = i % 2 ? '#4a9a5a' : '#35704a';
        ctx.beginPath(); ctx.ellipse(ex, ey, 13, 7, a, 0, TAU); ctx.fill();
      }
      if (v.has(4)) {
        for (const [fx, fy] of [[528, 330], [500, 352], [556, 348]]) {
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
      const bunt = mulberry32(109);
      ctx.strokeStyle = 'rgba(30,20,30,.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 150); ctx.quadraticCurveTo(300, 196, 600, 140); ctx.stroke();
      for (let i = 0; i < 13; i++) {
        const t = (i + 0.5) / 13;
        const x = t * 600;
        const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 196 + t * t * 140;
        ctx.fillStyle = jarColours[Math.floor(bunt() * 6)];
        ctx.beginPath();
        ctx.moveTo(x - 11, y); ctx.lineTo(x + 11, y); ctx.lineTo(x, y + 24);
        ctx.closePath(); ctx.fill();
      }
      grainAndVignette(ctx, 113);
    },
  },

  {
    name: 'Mountain Observatory',
    chapter: 'Chapter 4',
    story: 'The astronomer charted a new star the night the lantern vanished. She insists it is still up there, waiting.',
    diffs: [
      { x: 408, y: 238, r: 42, label: 'the telescope swung to a new star' },
      { x: 150, y: 128, r: 38, label: 'a constellation gained a star' },
      { x: 118, y: 330, r: 36, label: 'the chimney smoke curled differently' },
      { x: 300, y: 516, r: 38, label: 'the fox slipped away' },
      { x: 452, y: 352, r: 34, label: 'the observatory window lit up' },
      { x: 212, y: 452, r: 34, label: 'a path lantern went out' },
      { x: 516, y: 92, r: 38, label: 'the moon lost a piece' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#0e1038'], [0.5, '#232055'], [0.78, '#3d2a63'], [1, '#241a42']]);
      stars(ctx, 127, 170, 400);
      // milky way band
      ctx.save();
      ctx.translate(300, 170); ctx.rotate(-0.5);
      const mw = ctx.createLinearGradient(0, -70, 0, 70);
      mw.addColorStop(0, 'rgba(200,210,255,0)');
      mw.addColorStop(0.5, 'rgba(200,210,255,.16)');
      mw.addColorStop(1, 'rgba(200,210,255,0)');
      ctx.fillStyle = mw;
      ctx.fillRect(-420, -70, 840, 140);
      const mwr = mulberry32(131);
      for (let i = 0; i < 130; i++) {
        ctx.fillStyle = `rgba(230,238,255,${0.25 + mwr() * 0.6})`;
        ctx.beginPath();
        ctx.arc((mwr() - 0.5) * 800, (mwr() - 0.5) * 110, 0.7 + mwr() * 1.3, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      moon(ctx, 516, 92, 34);
      if (v.has(6)) {
        ctx.fillStyle = '#171840';
        ctx.beginPath(); ctx.arc(534, 80, 28, 0, TAU); ctx.fill();
      }
      // constellation (difference 1: extra star + line)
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
        glow(ctx, 150, 82, 16, '#ffd98a', 0.85);
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath(); ctx.arc(150, 82, 4.2, 0, TAU); ctx.fill();
      }
      // snow peaks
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
      peak(90, 430, 300, 230, '#2e2a5e', '#dfe8ff');
      peak(300, 440, 340, 190, '#38306a', '#e8efff');
      peak(540, 430, 300, 250, '#2a2656', '#dfe8ff');
      // snowy ground
      ctx.fillStyle = '#cdd8f2';
      ctx.beginPath();
      ctx.moveTo(0, 470);
      ctx.quadraticCurveTo(180, 438, 340, 462);
      ctx.quadraticCurveTo(480, 482, 600, 458);
      ctx.lineTo(600, H); ctx.lineTo(0, H);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(140,160,220,.35)';
      const srnd = mulberry32(137);
      for (let i = 0; i < 26; i++) {
        ctx.beginPath();
        ctx.ellipse(srnd() * W, 478 + srnd() * 104, 18 + srnd() * 34, 4.5, 0, 0, TAU);
        ctx.fill();
      }
      // winding path
      ctx.strokeStyle = '#aabce4'; ctx.lineWidth = 26; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(96, H);
      ctx.bezierCurveTo(170, 540, 250, 520, 322, 500);
      ctx.bezierCurveTo(380, 484, 420, 470, 448, 448);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3;
      ctx.setLineDash([2, 16]);
      ctx.beginPath();
      ctx.moveTo(96, H);
      ctx.bezierCurveTo(170, 540, 250, 520, 322, 500);
      ctx.bezierCurveTo(380, 484, 420, 470, 448, 448);
      ctx.stroke();
      ctx.setLineDash([]);
      // cabin with chimney (difference 2: smoke)
      house(ctx, 52, 470, 118, 96, '#5a4030', '#3a2a3f', [1, 1, 0, 1]);
      ctx.fillStyle = '#e8efff'; // snow on roof
      ctx.beginPath();
      ctx.moveTo(40, 376); ctx.lineTo(111, 336); ctx.lineTo(182, 376);
      ctx.lineTo(168, 376); ctx.lineTo(111, 348); ctx.lineTo(54, 376);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6e4a3a';
      ctx.fillRect(138, 318, 20, 40);
      ctx.fillStyle = '#e8efff'; ctx.fillRect(135, 312, 26, 9);
      ctx.fillStyle = 'rgba(240,244,255,.75)';
      const puffs = v.has(2)
        ? [[148, 296, 13], [162, 272, 17], [184, 246, 22], [212, 224, 27]]
        : [[148, 296, 12], [140, 270, 16], [128, 242, 21], [112, 216, 26]];
      for (const [x, y, r] of puffs) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
      // observatory: drum + dome + telescope (difference 0: angle)
      ctx.fillStyle = '#4a4478';
      ctx.fillRect(372, 356, 168, 104);
      ctx.fillStyle = '#3a3464';
      for (let i = 0; i < 6; i++) ctx.fillRect(372 + i * 28, 356, 3, 104);
      ctx.fillStyle = '#5c5490';
      ctx.beginPath(); ctx.arc(456, 356, 88, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = 'rgba(20,16,48,.45)'; ctx.lineWidth = 3;
      for (const a of [0.35, 0.7, 1.05, 1.4]) {
        ctx.beginPath();
        ctx.arc(456, 356, 88, Math.PI + a, Math.PI + a + 0.02);
        ctx.stroke();
      }
      ctx.fillStyle = '#e8efff';
      ctx.beginPath(); ctx.arc(456, 356, 88, Math.PI * 1.08, Math.PI * 1.42); ctx.lineTo(456, 356); ctx.closePath();
      ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
      // dome slit + telescope
      ctx.save();
      ctx.translate(456, 330);
      ctx.rotate(v.has(0) ? -0.95 : -0.55);
      ctx.fillStyle = '#1d1a38';
      ctx.fillRect(-13, -118, 26, 60);
      const tube = ctx.createLinearGradient(-11, 0, 11, 0);
      tube.addColorStop(0, '#8a6a42'); tube.addColorStop(0.5, '#d9a85e'); tube.addColorStop(1, '#8a6a42');
      ctx.fillStyle = tube;
      roundRect(ctx, -11, -128, 22, 96, 8); ctx.fill();
      ctx.fillStyle = '#2c2350';
      ctx.beginPath(); ctx.ellipse(0, -128, 11, 5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#bfe0ff';
      ctx.beginPath(); ctx.ellipse(0, -129, 8, 3.6, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(-5, -36, 10, 22);
      ctx.restore();
      glow(ctx, 456, 330, 40, '#ffca7a', 0.25);
      // observatory window (difference 4)
      if (v.has(4)) glow(ctx, 452, 398, 34, '#ffca7a', 0.7);
      ctx.fillStyle = v.has(4) ? '#ffd98a' : '#2c2a55';
      roundRect(ctx, 438, 382, 28, 34, 12); ctx.fill();
      ctx.strokeStyle = '#2c2350'; ctx.lineWidth = 3;
      roundRect(ctx, 438, 382, 28, 34, 12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(452, 382); ctx.lineTo(452, 416); ctx.stroke();
      // door
      ctx.fillStyle = '#33254d';
      roundRect(ctx, 492, 398, 34, 62, 14); ctx.fill();
      lantern(ctx, 540, 420, 13, '#ffb84d');
      // pines
      const pine = (x, y, s) => {
        ctx.fillStyle = '#3a2748';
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
      pine(226, 486, 1.0); pine(268, 500, 0.78); pine(40, 540, 1.15);
      pine(566, 520, 0.95); pine(332, 470, 0.62);
      // path lantern posts (difference 5: one out)
      const post = (x, y, lit) => {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 44); ctx.stroke();
        lantern(ctx, x, y - 56, 12, '#ffb84d', lit);
      };
      post(150, 548, true);
      post(212, 506, !v.has(5));
      post(392, 486, true);
      // fox (difference 3)
      if (!v.has(3)) {
        ctx.save(); ctx.translate(300, 528);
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
      grainAndVignette(ctx, 139);
    },
  },
];
