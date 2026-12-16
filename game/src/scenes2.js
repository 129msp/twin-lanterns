// Chapters 5–8. Same contract as scenes1.js: draw(ctx, variantSet) renders
// one panel, applying whichever difference indices the set contains.

import { rng, mix, TAU } from './rng.js';
import { W, H, sky, stars, moon, hills, glow, lantern, bulbString, cat, tree, house, finish, roundRect } from './art.js';

export const scenesB = [
  {
    name: 'The Underwater Post Office',
    chapter: 'Chapter 5',
    story: 'A letter arrived addressed to the missing lantern, postmarked from the bottom of the sea. The clerk stamped it twice.',
    diffs: [
      { x: 118, y: 150, r: 44, label: 'a turtle joined the mail route' },
      { x: 468, y: 312, r: 40, label: 'the mailbox flag went up' },
      { x: 300, y: 114, r: 42, label: 'a jellyfish drifted in' },
      { x: 180, y: 452, r: 38, label: 'a starfish vanished' },
      { x: 520, y: 478, r: 42, label: 'the treasure chest opened' },
      { x: 84, y: 330, r: 36, label: 'a fish changed colour' },
      { x: 379, y: 206, r: 36, label: 'the post office sign lost its stamp' },
    ],
    draw(ctx, v) {
      const water = ctx.createLinearGradient(0, 0, 0, H);
      water.addColorStop(0, '#1f6f8b');
      water.addColorStop(0.45, '#175a7d');
      water.addColorStop(1, '#0d3355');
      ctx.fillStyle = water;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 6; i++) {
        const x = 40 + i * 104;
        const ray = ctx.createLinearGradient(x, 0, x + 90, H);
        ray.addColorStop(0, 'rgba(160,230,255,.20)');
        ray.addColorStop(1, 'rgba(160,230,255,0)');
        ctx.fillStyle = ray;
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x + 44, 0); ctx.lineTo(x + 150, H); ctx.lineTo(x + 60, H);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = 'rgba(13,51,85,.75)';
      ctx.beginPath();
      ctx.moveTo(0, H); ctx.lineTo(0, 300);
      ctx.quadraticCurveTo(90, 210, 170, 300);
      ctx.quadraticCurveTo(240, 380, 210, H);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(600, H); ctx.lineTo(600, 260);
      ctx.quadraticCurveTo(510, 190, 440, 280);
      ctx.quadraticCurveTo(390, 360, 420, H);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d9c08a';
      ctx.beginPath();
      ctx.moveTo(0, 514);
      ctx.quadraticCurveTo(180, 488, 330, 506);
      ctx.quadraticCurveTo(470, 522, 600, 500);
      ctx.lineTo(600, H); ctx.lineTo(0, H);
      ctx.closePath(); ctx.fill();
      const sandNext = rng(149);
      for (let i = 0; i < 34; i++) {
        ctx.fillStyle = `rgba(160,125,70,${0.2 + sandNext() * 0.3})`;
        ctx.beginPath();
        ctx.ellipse(sandNext() * W, 514 + sandNext() * 72, 8 + sandNext() * 20, 3, 0, 0, TAU);
        ctx.fill();
      }
      // shell-roof cottage
      ctx.fillStyle = '#e8dcc2';
      roundRect(ctx, 238, 332, 196, 178, 18); ctx.fill();
      ctx.fillStyle = '#c96f4a';
      ctx.beginPath(); ctx.arc(336, 338, 118, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(122,52,26,.55)'; ctx.lineWidth = 3;
      for (let i = 0; i <= 6; i++) {
        const a = Math.PI + i / 6 * Math.PI;
        ctx.beginPath();
        ctx.moveTo(336, 338);
        ctx.lineTo(336 + Math.cos(a) * 116, 338 + Math.sin(a) * 116);
        ctx.stroke();
      }
      ctx.fillStyle = '#e0a458';
      ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.arc(336, 338, 118, Math.PI * 1.32, Math.PI * 1.62); ctx.lineTo(336, 338); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      for (const wx of [278, 394]) {
        glow(ctx, wx, 406, 42, '#ffca7a', 0.55);
        ctx.fillStyle = '#ffd98a';
        ctx.beginPath(); ctx.arc(wx, 406, 21, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(wx, 406, 21, 0, TAU); ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(wx - 21, 406); ctx.lineTo(wx + 21, 406); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx, 385); ctx.lineTo(wx, 427); ctx.stroke();
      }
      ctx.fillStyle = '#1f7a72';
      roundRect(ctx, 314, 430, 46, 80, 20); ctx.fill();
      ctx.fillStyle = '#bfe8ff';
      ctx.beginPath(); ctx.arc(337, 458, 11, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#0f4a44'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(337, 458, 11, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(350, 478, 4, 0, TAU); ctx.fill();
      // sign (diff 6: stamp)
      ctx.fillStyle = '#7a4a2a';
      roundRect(ctx, 272, 186, 128, 48, 10); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.6;
      roundRect(ctx, 278, 192, 116, 36, 8); ctx.stroke();
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 19px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✉ POST', 328, 211);
      if (!v.has(6)) {
        ctx.fillStyle = '#d8433a';
        ctx.fillRect(368, 192, 22, 26);
        ctx.strokeStyle = '#fff3cf'; ctx.lineWidth = 1.6;
        ctx.setLineDash([3, 3]); ctx.strokeRect(368, 192, 22, 26); ctx.setLineDash([]);
        ctx.fillStyle = '#fff3cf';
        ctx.font = '700 13px Georgia, serif';
        ctx.fillText('1', 379, 206);
      }
      ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(296, 234); ctx.lineTo(296, 264); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(376, 234); ctx.lineTo(376, 264); ctx.stroke();
      // mailbox (diff 1: flag)
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(446, 358, 10, 108);
      ctx.fillStyle = '#b9372a';
      roundRect(ctx, 420, 294, 64, 46, 20); ctx.fill();
      ctx.fillStyle = '#9c2f24';
      ctx.beginPath(); ctx.arc(452, 317, 23, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#2c1c10';
      ctx.fillRect(432, 308, 40, 7);
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 12px Georgia, serif';
      ctx.fillText('MAIL', 452, 332);
      ctx.save();
      ctx.translate(486, 332);
      ctx.rotate(v.has(1) ? -1.35 : 0.25);
      ctx.fillStyle = '#f39c3c';
      ctx.fillRect(0, -4, 30, 9);
      ctx.fillRect(22, -13, 9, 18);
      ctx.restore();
      // letter sack
      ctx.fillStyle = '#b8a888';
      ctx.beginPath(); ctx.ellipse(392, 502, 30, 24, 0, 0, TAU); ctx.fill();
      for (const [lx, ly, rot] of [[378, 478, -0.3], [402, 474, 0.25], [390, 464, 0.05]]) {
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(rot);
        ctx.fillStyle = '#fff8e8';
        ctx.fillRect(-17, -11, 34, 22);
        ctx.strokeStyle = '#c9b8a8'; ctx.lineWidth = 1.6;
        ctx.strokeRect(-17, -11, 34, 22);
        ctx.beginPath();
        ctx.moveTo(-17, -11); ctx.lineTo(0, 2); ctx.lineTo(17, -11);
        ctx.stroke();
        ctx.fillStyle = '#d8433a'; ctx.fillRect(8, -9, 7, 8);
        ctx.restore();
      }
      const coral = (x, y, s, colour) => {
        ctx.strokeStyle = colour; ctx.lineCap = 'round';
        const branch = (bx, by, a, len, wdt, depth) => {
          if (depth === 0 || len < 7) return;
          const ex = bx + Math.cos(a) * len, ey = by + Math.sin(a) * len;
          ctx.lineWidth = wdt;
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
          branch(ex, ey, a - 0.42, len * 0.74, wdt * 0.72, depth - 1);
          branch(ex, ey, a + 0.38, len * 0.78, wdt * 0.72, depth - 1);
        };
        branch(x, y, -Math.PI / 2, 40 * s, 9 * s, 4);
      };
      coral(66, 542, 1.05, '#ff7a8a');
      coral(558, 550, 0.9, '#ff9d6e');
      coral(196, 558, 0.7, '#c97ab8');
      const weed = (x, y, h, colour, seed) => {
        const next = rng(seed);
        ctx.strokeStyle = colour; ctx.lineWidth = 7; ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const bx = x + (i - 1.5) * 13;
          ctx.beginPath();
          ctx.moveTo(bx, y);
          ctx.bezierCurveTo(bx - 16, y - h * 0.4, bx + 16, y - h * 0.7, bx + (next() - 0.5) * 22, y - h);
          ctx.stroke();
        }
      };
      weed(122, 558, 118, '#2f9a6e', 151);
      weed(500, 562, 96, '#27855e', 153);
      weed(30, 550, 84, '#35aa7a', 157);
      const fish = (x, y, s, colour, dir = 1) => {
        ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
        ctx.fillStyle = colour;
        ctx.beginPath(); ctx.ellipse(0, 0, 17, 9.5, 0, 0, TAU); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-14, 0); ctx.lineTo(-27, -10); ctx.lineTo(-27, 10);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        ctx.beginPath(); ctx.ellipse(3, -3, 9, 4, -0.3, 0, TAU); ctx.fill();
        ctx.fillStyle = '#10233a';
        ctx.beginPath(); ctx.arc(9, -2, 2.6, 0, TAU); ctx.fill();
        ctx.restore();
      };
      fish(84, 330, 1.15, v.has(5) ? '#b8a9e8' : '#ffb35c');
      fish(142, 368, 0.9, '#ff9db0');
      fish(98, 404, 0.8, '#7ad0c9');
      fish(508, 168, 0.95, '#ffd98a', -1);
      fish(548, 208, 0.75, '#ff7a59', -1);
      fish(240, 108, 0.7, '#a8d97a');
      // turtle postman (diff 0)
      if (v.has(0)) {
        ctx.save(); ctx.translate(118, 150);
        ctx.fillStyle = '#3f8a5a';
        for (const [fx, fy, rot] of [[-26, 16, 0.7], [24, 18, -0.6], [-24, -14, -0.7], [26, -12, 0.6]]) {
          ctx.save(); ctx.translate(fx, fy); ctx.rotate(rot);
          ctx.beginPath(); ctx.ellipse(0, 0, 17, 8, 0, 0, TAU); ctx.fill();
          ctx.restore();
        }
        ctx.beginPath(); ctx.ellipse(0, 0, 42, 30, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#57a86e';
        ctx.beginPath(); ctx.ellipse(0, -3, 34, 23, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(20,60,36,.55)'; ctx.lineWidth = 2.4;
        for (const t of [-0.55, 0, 0.55]) {
          ctx.beginPath();
          ctx.ellipse(0, -3, Math.abs(t) * 34 + 9, 23, 0, 0, TAU);
          ctx.stroke();
        }
        ctx.fillStyle = '#7ac98e';
        ctx.beginPath(); ctx.arc(50, -6, 12, 0, TAU); ctx.fill();
        ctx.fillStyle = '#10233a';
        ctx.beginPath(); ctx.arc(55, -9, 2.6, 0, TAU); ctx.fill();
        ctx.fillStyle = '#b9372a';
        ctx.beginPath(); ctx.arc(50, -13, 10, Math.PI, 0); ctx.fill();
        ctx.fillRect(42, -14, 22, 4);
        ctx.restore();
      }
      // jellyfish (diff 2)
      if (v.has(2)) {
        ctx.save(); ctx.translate(300, 104);
        glow(ctx, 0, 6, 54, '#ff9db0', 0.55);
        const dome = ctx.createRadialGradient(0, -8, 4, 0, 0, 34);
        dome.addColorStop(0, 'rgba(255,214,232,.95)');
        dome.addColorStop(1, 'rgba(255,140,190,.75)');
        ctx.fillStyle = dome;
        ctx.beginPath(); ctx.arc(0, 0, 32, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,170,210,.85)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const x = -24 + i * 10;
          ctx.beginPath();
          ctx.moveTo(x, 2);
          ctx.bezierCurveTo(x - 7, 22, x + 7, 36, x - 3, 58);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255,255,255,.8)';
        ctx.beginPath(); ctx.arc(-11, -16, 4, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(9, -20, 3, 0, TAU); ctx.fill();
        ctx.restore();
      }
      const starfish = (x, y, s, colour) => {
        ctx.fillStyle = colour;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * TAU - Math.PI / 2;
          const r = i % 2 ? s * 0.48 : s;
          const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.beginPath(); ctx.arc(x, y, s * 0.16, 0, TAU); ctx.fill();
      };
      if (!v.has(3)) starfish(180, 452, 24, '#ff9d4d');
      starfish(264, 550, 18, '#ff7a8a');
      starfish(66, 502, 15, '#c97ab8');
      // treasure chest (diff 4)
      ctx.save(); ctx.translate(520, 502);
      if (v.has(4)) glow(ctx, 0, -26, 64, '#ffd98a', 0.8);
      ctx.fillStyle = '#7a4a2a';
      ctx.fillRect(-40, -16, 80, 40);
      ctx.strokeStyle = '#4a2c14'; ctx.lineWidth = 3;
      ctx.strokeRect(-40, -16, 80, 40);
      ctx.fillStyle = '#8a5a34';
      ctx.save();
      ctx.translate(-40, -16);
      ctx.rotate(v.has(4) ? -0.85 : 0);
      ctx.beginPath(); ctx.arc(40, 0, 40, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4a2c14';
      ctx.beginPath(); ctx.arc(40, 0, 40, Math.PI, 0); ctx.stroke();
      ctx.restore();
      if (v.has(4)) {
        const coinNext = rng(163);
        for (let i = 0; i < 16; i++) {
          ctx.fillStyle = i % 3 ? '#ffd98a' : '#fff3cf';
          ctx.beginPath();
          ctx.arc(-30 + coinNext() * 60, -20 - coinNext() * 16, 5 + coinNext() * 4, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = '#7ad0c9';
        ctx.beginPath(); ctx.arc(-12, -30, 6, 0, TAU); ctx.fill();
        ctx.fillStyle = '#ff9db0';
        ctx.beginPath(); ctx.arc(14, -34, 5.4, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#d9a85e';
      ctx.fillRect(-7, -24, 14, 20);
      ctx.fillStyle = '#7a4a1a';
      ctx.beginPath(); ctx.arc(0, -16, 4, 0, TAU); ctx.fill();
      ctx.restore();
      const bubbleNext = rng(167);
      for (let i = 0; i < 30; i++) {
        const x = bubbleNext() * W, y = bubbleNext() * 500, r = 2 + bubbleNext() * 6;
        ctx.strokeStyle = `rgba(210,240,255,${0.3 + bubbleNext() * 0.45})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.7)';
        ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.24, 0, TAU); ctx.fill();
      }
      finish(ctx, 173);
    },
  },

  {
    name: 'Autumn Train Station',
    chapter: 'Chapter 6',
    story: 'The last train of autumn carried one passenger too many. The conductor counted twice and still got seven.',
    diffs: [
      { x: 300, y: 228, r: 42, label: 'the station clock changed its mind' },
      { x: 138, y: 352, r: 40, label: 'a suitcase disappeared' },
      { x: 553, y: 356, r: 38, label: 'the train gained a window light' },
      { x: 84, y: 178, r: 38, label: 'a crow landed on the sign' },
      { x: 520, y: 448, r: 40, label: 'the bench cat moved on' },
      { x: 352, y: 446, r: 38, label: 'a pumpkin joined the platform' },
      { x: 196, y: 250, r: 40, label: 'the departure board flipped a line' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#3d3a6e'], [0.5, '#8a5570'], [0.78, '#d98a5a'], [1, '#5c3a4e']]);
      stars(ctx, 179, 42, 190, 0.7);
      moon(ctx, 542, 76, 24, '#ffe4c2');
      hills(ctx, { seed: 181, base: 362, amp: 40, colour: '#5c3a55' });
      hills(ctx, { seed: 191, base: 406, amp: 26, colour: '#472c46' });
      tree(ctx, 52, 422, 1.25, ['#d97a3c', '#c95a3c', '#e8a04a', '#b84a3a'], 193);
      tree(ctx, 568, 430, 1.1, ['#c95a3c', '#e8a04a', '#d97a3c', '#a83a3a'], 197);
      tree(ctx, 150, 416, 0.85, ['#e8a04a', '#d97a3c', '#c95a3c'], 199);
      // station house
      ctx.fillStyle = '#7a4a3f';
      ctx.fillRect(196, 252, 208, 168);
      ctx.fillStyle = '#5c342c';
      ctx.beginPath();
      ctx.moveTo(180, 254); ctx.lineTo(300, 180); ctx.lineTo(420, 254);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8a5a48';
      ctx.fillRect(196, 252, 208, 12);
      // gable clock (diff 0)
      ctx.fillStyle = '#f3ead8';
      ctx.beginPath(); ctx.arc(300, 228, 34, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(300, 228, 34, 0, TAU); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * TAU;
        ctx.fillStyle = '#3a2418';
        ctx.beginPath();
        ctx.arc(300 + Math.sin(a) * 26, 228 - Math.cos(a) * 26, i % 3 ? 1.8 : 3, 0, TAU);
        ctx.fill();
      }
      const hourA = (v.has(0) ? 6 : 5) / 12 * TAU;
      const minA = (v.has(0) ? 55 : 58) / 60 * TAU;
      ctx.strokeStyle = '#2c1c10'; ctx.lineCap = 'round'; ctx.lineWidth = 5.4;
      ctx.beginPath(); ctx.moveTo(300, 228);
      ctx.lineTo(300 + Math.sin(hourA) * 17, 228 - Math.cos(hourA) * 17); ctx.stroke();
      ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.moveTo(300, 228);
      ctx.lineTo(300 + Math.sin(minA) * 24, 228 - Math.cos(minA) * 24); ctx.stroke();
      ctx.fillStyle = '#2e2a4a';
      roundRect(ctx, 226, 270, 148, 34, 8); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.4;
      roundRect(ctx, 226, 270, 148, 34, 8); ctx.stroke();
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 17px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('MAPLE HALT', 300, 288);
      for (const wx of [222, 344]) {
        glow(ctx, wx + 17, 350, 38, '#ffca7a', 0.5);
        ctx.fillStyle = '#ffd98a';
        roundRect(ctx, wx, 324, 34, 52, 14); ctx.fill();
        ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 3.4;
        roundRect(ctx, wx, 324, 34, 52, 14); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx + 17, 324); ctx.lineTo(wx + 17, 376); ctx.stroke();
      }
      ctx.fillStyle = '#3a2a4a';
      roundRect(ctx, 282, 332, 38, 88, 16); ctx.fill();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(312, 380, 3.6, 0, TAU); ctx.fill();
      // departure board (diff 6)
      ctx.fillStyle = '#22203a';
      roundRect(ctx, 158, 216, 76, 68, 8); ctx.fill();
      ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 4;
      roundRect(ctx, 158, 216, 76, 68, 8); ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.font = '700 10.5px Georgia, serif';
      ctx.fillText('DEPARTURES', 196, 232);
      ctx.strokeStyle = 'rgba(255,243,207,.8)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      const rows = v.has(6) ? [0.9, 0.55, 0.8, 0.4] : [0.9, 0.8, 0.55, 0.4];
      rows.forEach((wdt, i) => {
        const y = 248 + i * 10;
        ctx.beginPath(); ctx.moveTo(168, y); ctx.lineTo(168 + 56 * wdt, y); ctx.stroke();
      });
      if (v.has(6)) {
        ctx.fillStyle = '#ff9db0';
        ctx.font = '700 11px Georgia, serif';
        ctx.fillText('DELAYED', 196, 262);
      }
      ctx.fillStyle = '#3a2418';
      ctx.fillRect(190, 284, 8, 62);
      // platform sign + crow (diff 3)
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(84, 302); ctx.lineTo(84, 196); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(84, 196); ctx.lineTo(130, 196); ctx.stroke();
      ctx.fillStyle = '#2e2a4a';
      roundRect(ctx, 86, 196, 88, 30, 7); ctx.fill();
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 13px Georgia, serif';
      ctx.fillText('PLATFORM 1', 130, 212);
      if (v.has(3)) {
        ctx.save(); ctx.translate(84, 196);
        ctx.fillStyle = '#1d1a2e';
        ctx.beginPath(); ctx.ellipse(0, -12, 17, 11, -0.25, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(15, -20, 8.4, 0, TAU); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(22, -20); ctx.lineTo(34, -16); ctx.lineTo(22, -13);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-14, -14); ctx.lineTo(-34, -4); ctx.lineTo(-30, 4); ctx.lineTo(-12, -4);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#1d1a2e'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(-3, -2); ctx.lineTo(-3, 4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(5, -2); ctx.lineTo(5, 4); ctx.stroke();
        ctx.fillStyle = '#ffd98a';
        ctx.beginPath(); ctx.arc(17, -22, 2, 0, TAU); ctx.fill();
        ctx.restore();
      }
      // platform and tracks
      ctx.fillStyle = '#6e5a5e';
      ctx.fillRect(0, 420, W, 66);
      ctx.fillStyle = '#8a7478';
      ctx.fillRect(0, 420, W, 10);
      ctx.strokeStyle = 'rgba(40,26,34,.4)'; ctx.lineWidth = 2;
      for (let i = 0; i < 10; i++) {
        ctx.beginPath(); ctx.moveTo(i * 64, 430); ctx.lineTo(i * 64, 486); ctx.stroke();
      }
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(0, 464, W, 5);
      ctx.fillStyle = '#3a3038';
      ctx.fillRect(0, 486, W, H - 486);
      const trackNext = rng(211);
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(200,180,190,${0.1 + trackNext() * 0.2})`;
        ctx.beginPath();
        ctx.ellipse(trackNext() * W, 494 + trackNext() * 92, 6 + trackNext() * 12, 3, 0, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = '#54381f';
      for (let x = 6; x < W; x += 42) ctx.fillRect(x, 514, 26, 9);
      for (const ry of [510, 528]) {
        ctx.fillStyle = '#b8bcc9';
        ctx.fillRect(0, ry, W, 5);
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.fillRect(0, ry, W, 1.8);
      }
      // train (diff 2: third window)
      const trainX = 428;
      ctx.fillStyle = '#274156';
      roundRect(ctx, trainX, 302, 196, 118, 16); ctx.fill();
      ctx.fillStyle = '#1d3247';
      roundRect(ctx, trainX, 302, 196, 26, 16); ctx.fill();
      ctx.fillStyle = '#c96f4a';
      ctx.fillRect(trainX, 390, 196, 12);
      for (let i = 0; i < 4; i++) {
        const wx = trainX + 16 + i * 47;
        const lit = i !== 2 || v.has(2);
        if (lit) glow(ctx, wx + 17, 358, 34, '#ffca7a', 0.5);
        ctx.fillStyle = lit ? '#ffd98a' : '#2c3a55';
        roundRect(ctx, wx, 338, 34, 40, 9); ctx.fill();
        ctx.strokeStyle = '#16222f'; ctx.lineWidth = 3;
        roundRect(ctx, wx, 338, 34, 40, 9); ctx.stroke();
        if (i === 1) {
          ctx.fillStyle = 'rgba(44,28,16,.8)';
          ctx.beginPath(); ctx.arc(wx + 17, 358, 8, 0, TAU); ctx.fill();
          ctx.beginPath(); ctx.ellipse(wx + 17, 376, 11, 8, 0, Math.PI, 0); ctx.fill();
        }
      }
      ctx.fillStyle = '#16222f';
      for (const wx of [trainX + 34, trainX + 96, trainX + 158]) {
        ctx.beginPath(); ctx.arc(wx, 432, 17, 0, TAU); ctx.fill();
        ctx.fillStyle = '#8a94a8';
        ctx.beginPath(); ctx.arc(wx, 432, 7, 0, TAU); ctx.fill();
        ctx.fillStyle = '#16222f';
      }
      ctx.fillStyle = 'rgba(245,240,250,.55)';
      for (const [sx, sy, sr] of [[452, 284, 15], [438, 258, 20], [420, 230, 26], [398, 204, 32]]) {
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
      }
      // suitcases (diff 1)
      const suitcase = (x, y, w, h, colour) => {
        ctx.fillStyle = colour;
        roundRect(ctx, x, y, w, h, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(30,18,10,.55)'; ctx.lineWidth = 3;
        roundRect(ctx, x, y, w, h, 7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + w * 0.3, y); ctx.lineTo(x + w * 0.3, y + h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + w * 0.7, y); ctx.lineTo(x + w * 0.7, y + h); ctx.stroke();
        ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x + w * 0.36, y); ctx.lineTo(x + w * 0.36, y - 10);
        ctx.lineTo(x + w * 0.64, y - 10); ctx.lineTo(x + w * 0.64, y);
        ctx.stroke();
      };
      suitcase(96, 374, 64, 46, '#8a5a34');
      if (!v.has(1)) suitcase(112, 332, 52, 40, '#5c7a8a');
      suitcase(176, 388, 48, 34, '#a84a5e');
      // bench + cat (diff 4)
      ctx.fillStyle = '#54381f';
      for (const by of [450, 464]) ctx.fillRect(468, by, 116, 8);
      ctx.fillRect(468, 478, 116, 9);
      ctx.fillRect(476, 487, 9, 30); ctx.fillRect(566, 487, 9, 30);
      ctx.fillRect(476, 440, 8, 40); ctx.fillRect(568, 440, 8, 40);
      if (!v.has(4)) cat(ctx, 520, 478, 0.72, '#2c2a4a');
      // pumpkin (diff 5)
      if (v.has(5)) {
        ctx.save(); ctx.translate(352, 464);
        glow(ctx, 0, -14, 42, '#ff9d4d', 0.5);
        ctx.fillStyle = '#e07a2e';
        ctx.beginPath(); ctx.ellipse(0, -14, 27, 21, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(140,66,16,.6)'; ctx.lineWidth = 2.6;
        for (const t of [-0.55, 0, 0.55]) {
          ctx.beginPath();
          ctx.ellipse(0, -14, Math.abs(t) * 27 + 7, 21, 0, 0, TAU);
          ctx.stroke();
        }
        ctx.fillStyle = '#3f7a3a';
        ctx.fillRect(-3, -42, 7, 11);
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath();
        ctx.moveTo(-14, -20); ctx.lineTo(-5, -20); ctx.lineTo(-10, -11);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(5, -20); ctx.lineTo(14, -20); ctx.lineTo(10, -11);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-13, -2);
        ctx.quadraticCurveTo(0, 7, 13, -2);
        ctx.quadraticCurveTo(0, 1, -13, -2);
        ctx.fill();
        ctx.restore();
      }
      for (const lx of [40, 560]) {
        ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 4.4;
        ctx.beginPath(); ctx.moveTo(lx, 420); ctx.lineTo(lx, 318); ctx.stroke();
        lantern(ctx, lx, 302, 16, '#ffb35c');
      }
      const leafNext = rng(223);
      for (let i = 0; i < 34; i++) {
        const x = leafNext() * W, y = leafNext() * 470;
        ctx.save(); ctx.translate(x, y); ctx.rotate(leafNext() * TAU);
        ctx.fillStyle = ['#e8a04a', '#d97a3c', '#c95a3c', '#e8c05a'][i % 4];
        ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, TAU); ctx.fill();
        ctx.restore();
      }
      finish(ctx, 227);
    },
  },

  {
    name: 'Bakery at Dawn',
    chapter: 'Chapter 7',
    story: 'The baker found two lanterns warming by her oven at dawn. By sunrise only one was still there — and the bread had risen twice.',
    diffs: [
      { x: 300, y: 138, r: 44, label: 'the sun climbed higher' },
      { x: 222, y: 384, r: 38, label: 'a croissant left the window' },
      { x: 214, y: 350, r: 40, label: 'the awning stripes swapped' },
      { x: 92, y: 480, r: 40, label: 'the flour sack tipped over' },
      { x: 520, y: 472, r: 38, label: 'a cat claimed the doorstep' },
      { x: 354, y: 402, r: 38, label: 'the open sign flipped to closed' },
      { x: 196, y: 152, r: 38, label: 'a bird took the chimney perch' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#4a4a7d'], [0.45, '#b87a7d'], [0.72, '#f2b27a'], [1, '#7a4a55']]);
      stars(ctx, 229, 26, 150, 0.55);
      const sunY = v.has(0) ? 108 : 168;
      glow(ctx, 300, sunY, 175, '#ffca7a', 0.8);
      ctx.fillStyle = '#ffe3a8';
      ctx.beginPath(); ctx.arc(300, sunY, 40, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath(); ctx.arc(300, sunY, 31, 0, TAU); ctx.fill();
      const cloudNext = rng(233);
      for (let i = 0; i < 8; i++) {
        const x = cloudNext() * W, y = 56 + cloudNext() * 190, w = 110 + cloudNext() * 180;
        ctx.fillStyle = `rgba(255,214,190,${0.3 + cloudNext() * 0.3})`;
        ctx.beginPath(); ctx.ellipse(x, y, w / 2, 13 + cloudNext() * 10, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(122,74,100,.35)';
        ctx.beginPath(); ctx.ellipse(x, y + 11, w / 2.2, 8, 0, 0, TAU); ctx.fill();
      }
      hills(ctx, { seed: 239, base: 394, amp: 30, colour: '#6e4a63' });
      house(ctx, 6, 454, 104, 118, '#7a5570', '#4a3050', [1, 0, 1, 0]);
      house(ctx, 492, 448, 100, 108, '#6e4a63', '#42304e', [0, 1, 1, 1]);
      // bakery
      ctx.fillStyle = '#f0dcbc';
      ctx.fillRect(150, 270, 300, 204);
      ctx.fillStyle = '#e4cba4';
      for (let i = 0; i < 6; i++) ctx.fillRect(150, 294 + i * 32, 300, 3);
      ctx.fillStyle = '#a84a3f';
      ctx.beginPath();
      ctx.moveTo(132, 274); ctx.lineTo(300, 184); ctx.lineTo(468, 274);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(90,36,28,.5)'; ctx.lineWidth = 3;
      for (let i = 1; i < 5; i++) {
        const t = i / 5;
        ctx.beginPath();
        ctx.moveTo(132 + 168 * t, 274 - 90 * t);
        ctx.lineTo(468 - 168 * t, 274 - 90 * t);
        ctx.stroke();
      }
      // chimney + bird (diff 6)
      ctx.fillStyle = '#8a5a48';
      ctx.fillRect(182, 178, 28, 52);
      ctx.fillStyle = '#6e4636';
      ctx.fillRect(177, 170, 38, 11);
      ctx.fillStyle = 'rgba(250,244,238,.6)';
      for (const [sx, sy, sr] of [[196, 152, 11], [206, 130, 15], [222, 110, 19]]) {
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
      }
      if (v.has(6)) {
        ctx.save(); ctx.translate(196, 170);
        ctx.fillStyle = '#3a6ea8';
        ctx.beginPath(); ctx.ellipse(0, -11, 15, 10.5, -0.3, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(13, -19, 8, 0, TAU); ctx.fill();
        ctx.fillStyle = '#f2b27a';
        ctx.beginPath(); ctx.ellipse(3, -6, 9, 6, -0.3, 0, TAU); ctx.fill();
        ctx.fillStyle = '#f39c3c';
        ctx.beginPath();
        ctx.moveTo(20, -20); ctx.lineTo(31, -16); ctx.lineTo(20, -13);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2c5a8a';
        ctx.beginPath();
        ctx.moveTo(-12, -14); ctx.lineTo(-30, -6); ctx.lineTo(-26, 2); ctx.lineTo(-10, -5);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1d1a2e';
        ctx.beginPath(); ctx.arc(15, -21, 2, 0, TAU); ctx.fill();
        ctx.restore();
      }
      glow(ctx, 300, 250, 36, '#ffca7a', 0.5);
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(300, 250, 19, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.arc(300, 250, 19, 0, TAU); ctx.stroke();
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(281, 250); ctx.lineTo(319, 250); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(300, 231); ctx.lineTo(300, 269); ctx.stroke();
      ctx.fillStyle = '#5c3428';
      roundRect(ctx, 196, 288, 208, 42, 10); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.6;
      roundRect(ctx, 196, 288, 208, 42, 10); ctx.stroke();
      ctx.fillStyle = '#ffe9bd';
      ctx.font = '700 20px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🥐 SUNRISE BAKERY', 300, 310);
      // awning (diff 2: stripes swap)
      const stripeA = v.has(2) ? '#f3e2c2' : '#b9372a';
      const stripeB = v.has(2) ? '#b9372a' : '#f3e2c2';
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = i % 2 ? stripeA : stripeB;
        const x = 158 + i * 32;
        ctx.beginPath();
        ctx.moveTo(x, 358); ctx.lineTo(x + 10, 332); ctx.lineTo(x + 42, 332); ctx.lineTo(x + 32, 358);
        ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(x + 16, 358, 16, 0, Math.PI); ctx.fill();
      }
      // display window (diff 1: croissant)
      glow(ctx, 228, 416, 98, '#ffca7a', 0.5);
      ctx.fillStyle = '#ffe0ae';
      roundRect(ctx, 166, 368, 124, 96, 10); ctx.fill();
      ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 5;
      roundRect(ctx, 166, 368, 124, 96, 10); ctx.stroke();
      ctx.fillStyle = '#c98a4a';
      ctx.fillRect(166, 414, 124, 7);
      const loaf = (x, y, s) => {
        ctx.fillStyle = '#e0a458';
        ctx.beginPath(); ctx.ellipse(x, y, 21 * s, 12 * s, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(122,72,20,.65)'; ctx.lineWidth = 2.2;
        for (const t of [-0.4, 0, 0.4]) {
          ctx.beginPath();
          ctx.moveTo(x + t * 30 * s - 4, y - 8 * s);
          ctx.lineTo(x + t * 30 * s + 3, y - 2 * s);
          ctx.stroke();
        }
      };
      loaf(196, 402, 1); loaf(252, 402, 0.92);
      loaf(200, 448, 0.95); loaf(254, 450, 0.85);
      if (!v.has(1)) {
        ctx.save(); ctx.translate(222, 386);
        ctx.strokeStyle = '#d98a3c'; ctx.lineWidth = 13; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, 0, 17, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
        ctx.strokeStyle = 'rgba(140,80,26,.7)'; ctx.lineWidth = 2.4;
        for (const a of [1.25, 1.55, 1.85]) {
          ctx.beginPath();
          ctx.moveTo(Math.cos(a * Math.PI) * 10, Math.sin(a * Math.PI) * 10);
          ctx.lineTo(Math.cos(a * Math.PI) * 24, Math.sin(a * Math.PI) * 24);
          ctx.stroke();
        }
        ctx.restore();
      }
      // door + sign (diff 5)
      ctx.fillStyle = '#7a4a2a';
      roundRect(ctx, 322, 368, 64, 106, 12); ctx.fill();
      ctx.fillStyle = '#ffe0ae';
      roundRect(ctx, 334, 380, 40, 44, 8); ctx.fill();
      ctx.strokeStyle = '#5c3428'; ctx.lineWidth = 3.4;
      roundRect(ctx, 334, 380, 40, 44, 8); ctx.stroke();
      ctx.save();
      ctx.translate(354, 402); ctx.rotate(v.has(5) ? 0.06 : -0.05);
      ctx.fillStyle = v.has(5) ? '#8a3d3d' : '#2f7a4a';
      roundRect(ctx, -27, -13, 54, 26, 6); ctx.fill();
      ctx.fillStyle = '#fff3cf';
      ctx.font = '700 13px Georgia, serif';
      ctx.fillText(v.has(5) ? 'CLOSED' : 'OPEN', 0, 1);
      ctx.restore();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(376, 436, 4.4, 0, TAU); ctx.fill();
      glow(ctx, 424, 416, 46, '#ffca7a', 0.45);
      ctx.fillStyle = '#ffd98a';
      roundRect(ctx, 402, 382, 44, 62, 9); ctx.fill();
      ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 4;
      roundRect(ctx, 402, 382, 44, 62, 9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(424, 382); ctx.lineTo(424, 444); ctx.stroke();
      // street
      ctx.fillStyle = '#5c4455';
      ctx.fillRect(0, 474, W, H - 474);
      const paveNext = rng(241);
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(255,214,180,${0.06 + paveNext() * 0.1})`;
        ctx.beginPath();
        ctx.ellipse(paveNext() * W, 486 + paveNext() * 100, 15 + paveNext() * 22, 5, 0, 0, TAU);
        ctx.fill();
      }
      glow(ctx, 300, 502, 235, '#ffb35c', 0.22);
      // flour sacks (diff 3)
      const sack = (x, y, tipped) => {
        ctx.save(); ctx.translate(x, y);
        if (tipped) ctx.rotate(1.25);
        ctx.fillStyle = '#e8dcc2';
        ctx.beginPath();
        ctx.moveTo(-24, 0);
        ctx.quadraticCurveTo(-28, -44, -13, -56);
        ctx.lineTo(13, -56);
        ctx.quadraticCurveTo(28, -44, 24, 0);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#c9b896';
        ctx.fillRect(-14, -62, 28, 10);
        ctx.fillStyle = '#a84a3f';
        ctx.font = '700 12px Georgia, serif';
        ctx.fillText('FLOUR', 0, -26);
        ctx.restore();
        if (tipped) {
          ctx.fillStyle = 'rgba(250,246,238,.9)';
          ctx.beginPath(); ctx.ellipse(x + 46, y - 2, 34, 9, 0, 0, TAU); ctx.fill();
          ctx.beginPath(); ctx.ellipse(x + 32, y - 9, 20, 7, 0, 0, TAU); ctx.fill();
        }
      };
      sack(92, 514, v.has(3));
      sack(142, 518, false);
      ctx.fillStyle = '#7a5230';
      ctx.fillRect(448, 488, 66, 42);
      ctx.strokeStyle = 'rgba(40,22,8,.6)'; ctx.lineWidth = 3;
      ctx.strokeRect(448, 488, 66, 42);
      loaf(466, 484, 0.9); loaf(496, 482, 0.95);
      // bicycle
      ctx.strokeStyle = '#2c2a4a'; ctx.lineWidth = 3.4;
      for (const wx of [238, 292]) {
        ctx.beginPath(); ctx.arc(wx, 526, 21, 0, TAU); ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(238, 526); ctx.lineTo(262, 496); ctx.lineTo(292, 526);
      ctx.moveTo(262, 496); ctx.lineTo(258, 526);
      ctx.moveTo(262, 496); ctx.lineTo(286, 492);
      ctx.stroke();
      ctx.fillStyle = '#8a5a34';
      ctx.fillRect(250, 488, 24, 7);
      ctx.strokeStyle = '#2c2a4a';
      ctx.beginPath(); ctx.moveTo(286, 492); ctx.lineTo(282, 480); ctx.stroke();
      if (v.has(4)) cat(ctx, 520, 502, 0.78, '#8a5a3a');
      lantern(ctx, 318, 350, 13, '#ffb35c');
      lantern(ctx, 396, 350, 13, '#ff9db0');
      finish(ctx, 251);
    },
  },

  {
    name: 'Firefly Forest',
    chapter: 'Chapter 8',
    story: 'On the last night of the festival, both lanterns were seen together again — floating over the firefly forest, exactly where they began.',
    diffs: [
      { x: 324, y: 202, r: 44, label: 'the second lantern returned' },
      { x: 128, y: 445, r: 38, label: 'a mushroom grew a friend' },
      { x: 470, y: 404, r: 38, label: 'the tent window lit up' },
      { x: 96, y: 140, r: 38, label: 'an owl opened its eyes' },
      { x: 520, y: 140, r: 40, label: 'a shooting star crossed' },
      { x: 216, y: 500, r: 40, label: 'the campfire flared green' },
      { x: 392, y: 490, r: 36, label: 'a hedgehog wandered in' },
    ],
    draw(ctx, v) {
      sky(ctx, [[0, '#0d1f33'], [0.55, '#173d3a'], [1, '#0e2a2c']]);
      stars(ctx, 257, 125, 330, 0.9);
      moon(ctx, 88, 78, 26, '#eaffea');
      if (v.has(4)) {
        const grad = ctx.createLinearGradient(452, 96, 560, 168);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(1, 'rgba(255,255,255,.95)');
        ctx.strokeStyle = grad; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(452, 96); ctx.lineTo(556, 164); ctx.stroke();
        glow(ctx, 556, 164, 23, '#ffffff', 0.9);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(556, 164, 3.6, 0, TAU); ctx.fill();
      }
      const treeline = (base, colour, seed, s) => {
        const next = rng(seed);
        ctx.fillStyle = colour;
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 26) {
          const hgt = (46 + next() * 66) * s;
          ctx.lineTo(x + 13, base - hgt);
          ctx.lineTo(x + 26, base - hgt * 0.32);
        }
        ctx.lineTo(W, H);
        ctx.closePath(); ctx.fill();
      };
      treeline(432, '#14403c', 263, 1);
      treeline(480, '#0f332f', 269, 1.15);
      ctx.fillStyle = '#123b32';
      ctx.beginPath();
      ctx.moveTo(0, 488);
      ctx.quadraticCurveTo(300, 454, 600, 488);
      ctx.lineTo(600, H); ctx.lineTo(0, H);
      ctx.closePath(); ctx.fill();
      const grassNext = rng(271);
      for (let i = 0; i < 62; i++) {
        const x = grassNext() * W, y = 494 + grassNext() * 92;
        ctx.strokeStyle = `rgba(90,200,150,${0.25 + grassNext() * 0.4})`;
        ctx.lineWidth = 2; ctx.lineCap = 'round';
        for (let b = -1; b <= 1; b++) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + b * 5, y - 9, x + b * 8, y - 15 - grassNext() * 6);
          ctx.stroke();
        }
      }
      tree(ctx, 36, 542, 1.7, ['#14503f', '#1a6350', '#0f4234', '#22755c'], 277);
      tree(ctx, 572, 550, 1.55, ['#14503f', '#1a6350', '#0f4234'], 281);
      tree(ctx, 150, 502, 0.95, ['#1a6350', '#22755c', '#14503f'], 283);
      // owl (diff 3: eyes)
      ctx.save(); ctx.translate(96, 140);
      ctx.fillStyle = '#6e4a3a';
      ctx.beginPath(); ctx.ellipse(0, 0, 19, 24, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#8a5f48';
      ctx.beginPath(); ctx.ellipse(0, 8, 13, 15, 0, 0, TAU); ctx.fill();
      for (const e of [-1, 1]) {
        ctx.fillStyle = '#6e4a3a';
        ctx.beginPath();
        ctx.moveTo(e * 15, -16); ctx.lineTo(e * 19, -30); ctx.lineTo(e * 5, -21);
        ctx.closePath(); ctx.fill();
      }
      if (v.has(3)) {
        for (const e of [-8, 8]) {
          ctx.fillStyle = '#fff3cf';
          ctx.beginPath(); ctx.arc(e, -9, 7.4, 0, TAU); ctx.fill();
          ctx.fillStyle = '#1d1a2e';
          ctx.beginPath(); ctx.arc(e, -9, 3.6, 0, TAU); ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(e + 1.4, -10.6, 1.3, 0, TAU); ctx.fill();
        }
      } else {
        ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
        for (const e of [-8, 8]) {
          ctx.beginPath(); ctx.arc(e, -11, 6.4, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
        }
      }
      ctx.fillStyle = '#f39c3c';
      ctx.beginPath();
      ctx.moveTo(-4, -2); ctx.lineTo(4, -2); ctx.lineTo(0, 4);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      // the twin lanterns (diff 0)
      lantern(ctx, 252, 196, 30, '#ffb35c');
      if (v.has(0)) {
        lantern(ctx, 348, 210, 30, '#ff9db0');
        glow(ctx, 300, 204, 132, '#ffca7a', 0.4);
        ctx.fillStyle = 'rgba(255,157,176,.92)';
        ctx.save(); ctx.translate(300, 196); ctx.scale(0.9, 0.9);
        ctx.beginPath();
        ctx.moveTo(0, 12);
        ctx.bezierCurveTo(-20, -4, -11, -20, 0, -9);
        ctx.bezierCurveTo(11, -20, 20, -4, 0, 12);
        ctx.fill();
        ctx.restore();
      } else {
        glow(ctx, 252, 196, 92, '#ffca7a', 0.3);
      }
      bulbString(ctx, 60, 252, 300, 294, 44, 9, 293, ['#ffd98a', '#a8e8b0', '#ffca7a']);
      bulbString(ctx, 300, 294, 548, 246, 44, 9, 307, ['#a8e8b0', '#ffd98a', '#ffca7a']);
      // tent (diff 2: window)
      ctx.save(); ctx.translate(470, 472);
      ctx.fillStyle = '#c96f4a';
      ctx.beginPath();
      ctx.moveTo(-86, 0); ctx.lineTo(0, -118); ctx.lineTo(86, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b85a38';
      ctx.beginPath();
      ctx.moveTo(0, -118); ctx.lineTo(86, 0); ctx.lineTo(30, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#7a3b26';
      ctx.beginPath();
      ctx.moveTo(-30, 0); ctx.lineTo(0, -74); ctx.lineTo(30, 0);
      ctx.closePath(); ctx.fill();
      if (v.has(2)) glow(ctx, 0, -68, 34, '#ffca7a', 0.65);
      ctx.fillStyle = v.has(2) ? '#ffd98a' : '#4a2c20';
      ctx.beginPath(); ctx.arc(0, -68, 13, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#7a3b26'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -68, 13, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(90,44,26,.7)';
      ctx.beginPath(); ctx.moveTo(-86, 0); ctx.lineTo(0, -118); ctx.lineTo(86, 0); ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath();
      ctx.moveTo(0, -118); ctx.lineTo(26, -108); ctx.lineTo(0, -98);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      // campfire (diff 5: green flame)
      ctx.save(); ctx.translate(216, 530);
      glow(ctx, 0, -26, 86, v.has(5) ? '#5ae8a0' : '#ff9d4d', 0.55);
      ctx.fillStyle = '#5a4a42';
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * TAU;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 40, 6 + Math.sin(a) * 9, 13, 9, a, 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = '#6e4a2a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-30, 4); ctx.lineTo(28, -8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30, 4); ctx.lineTo(-28, -8); ctx.stroke();
      const flame = (s, colour, dx) => {
        ctx.fillStyle = colour;
        ctx.beginPath();
        ctx.moveTo(dx - 17 * s, 0);
        ctx.bezierCurveTo(dx - 20 * s, -30 * s, dx - 6 * s, -44 * s, dx, -72 * s);
        ctx.bezierCurveTo(dx + 8 * s, -46 * s, dx + 20 * s, -30 * s, dx + 17 * s, 0);
        ctx.quadraticCurveTo(dx, 9 * s, dx - 17 * s, 0);
        ctx.fill();
      };
      if (v.has(5)) {
        flame(1, '#2fbf71', 0); flame(0.68, '#7ae8b0', -3); flame(0.4, '#eaffea', 2);
      } else {
        flame(1, '#e86a2e', 0); flame(0.68, '#ffb35c', -3); flame(0.4, '#fff3cf', 2);
      }
      const emberNext = rng(311);
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = `rgba(255,190,100,${0.5 + emberNext() * 0.5})`;
        ctx.beginPath();
        ctx.arc((emberNext() - 0.5) * 70, -30 - emberNext() * 80, 1.8 + emberNext() * 1.8, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#6e4a2a';
      roundRect(ctx, 118, 542, 84, 20, 9); ctx.fill();
      roundRect(ctx, 252, 548, 76, 19, 9); ctx.fill();
      ctx.fillStyle = '#c9a86e';
      ctx.beginPath(); ctx.ellipse(118, 552, 9, 10, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(328, 557, 9, 9.5, 0, 0, TAU); ctx.fill();
      // mushrooms (diff 1)
      const mushroom = (x, y, s, cap) => {
        ctx.fillStyle = '#f3ead8';
        ctx.beginPath();
        ctx.moveTo(x - 8 * s, y);
        ctx.quadraticCurveTo(x - 6 * s, y - 26 * s, x, y - 30 * s);
        ctx.quadraticCurveTo(x + 6 * s, y - 26 * s, x + 8 * s, y);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = cap;
        ctx.beginPath(); ctx.arc(x, y - 28 * s, 24 * s, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.85)';
        for (const [dx, dy, r] of [[-11, -40, 4.4], [6, -48, 5.4], [15, -36, 3.6]]) {
          ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill();
        }
        glow(ctx, x, y - 34 * s, 30 * s, cap, 0.3);
      };
      mushroom(104, 480, 1.15, '#d8433a');
      mushroom(154, 494, 0.8, '#ff9d4d');
      if (v.has(1)) mushroom(128, 472, 0.62, '#7ad0c9');
      mushroom(66, 514, 0.66, '#c97ab8');
      // hedgehog (diff 6)
      if (v.has(6)) {
        ctx.save(); ctx.translate(392, 506);
        ctx.fillStyle = '#8a6a4a';
        ctx.beginPath(); ctx.ellipse(0, -13, 27, 17, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#5c4630'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        const spikeNext = rng(313);
        for (let i = 0; i < 26; i++) {
          const a = Math.PI + spikeNext() * Math.PI;
          const bx = Math.cos(a) * 24, by = -13 + Math.sin(a) * 15;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(a) * 10, by + Math.sin(a) * 10);
          ctx.stroke();
        }
        ctx.fillStyle = '#e8d0b0';
        ctx.beginPath(); ctx.ellipse(26, -11, 12, 9, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#1d1a2e';
        ctx.beginPath(); ctx.arc(37, -12, 3, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(28, -15, 2.4, 0, TAU); ctx.fill();
        ctx.fillStyle = '#d8433a';
        ctx.beginPath(); ctx.arc(14, -30, 6, 0, TAU); ctx.fill();
        ctx.restore();
      }
      const flyNext = rng(317);
      for (let i = 0; i < 48; i++) {
        const x = 24 + flyNext() * 552, y = 240 + flyNext() * 320;
        const a = 0.35 + flyNext() * 0.65;
        glow(ctx, x, y, 11, '#d8f79a', a * 0.65);
        ctx.fillStyle = `rgba(240,255,190,${a})`;
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, TAU); ctx.fill();
      }
      finish(ctx, 331);
    },
  },
];
