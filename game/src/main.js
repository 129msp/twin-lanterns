// The Twin Lanterns — game state, rendering, input and shot modes.
// Two panels show the same scene; the right one carries seven differences.
// Find them all to relight the festival, chapter by chapter.

import { scenesA } from './scenes1.js';
import { scenesB } from './scenes2.js';
import { SoundBank } from './audio.js';
import { W, H, lantern, roundRect, glow } from './art.js';
import { TAU, clamp } from './rng.js';

const LEVELS = [...scenesA, ...scenesB];
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const PANEL = { leftX: 24, rightX: 656, y: 24 };
const sound = new SoundBank();

const el = {
  found: document.getElementById('foundCount'),
  timer: document.getElementById('timer'),
  score: document.getElementById('score'),
  hintBtn: document.getElementById('hintBtn'),
  mapBtn: document.getElementById('mapBtn'),
  soundBtn: document.getElementById('soundBtn'),
  levelName: document.getElementById('levelName'),
  dots: document.getElementById('dots'),
  message: document.getElementById('message'),
};

const state = {
  mode: 'play',            // play | map | complete
  level: 0,
  found: new Set(),
  hints: 3,
  score: 0,
  mistakes: 0,
  startedAt: performance.now(),
  elapsed: 0,
  penalty: 0,
  hintPulse: null,         // {index, until}
  missMark: null,          // {x, y, panel, until}
  shakeUntil: 0,
  sparkles: [],
  unlocked: 1,
  stars: {},
  frozen: false,           // shot modes freeze the clock
  buttons: [],             // clickable rects drawn this frame {x,y,w,h,action}
};

function saveProgress() {
  try {
    localStorage.setItem('twin-lanterns', JSON.stringify({
      unlocked: state.unlocked, stars: state.stars, score: state.score,
    }));
  } catch { /* private mode: progress simply does not persist */ }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem('twin-lanterns');
    if (!raw) return;
    const data = JSON.parse(raw);
    state.unlocked = clamp(data.unlocked || 1, 1, LEVELS.length);
    state.stars = data.stars || {};
    state.score = data.score || 0;
  } catch { /* ignore */ }
}

// ---- panel prerendering -------------------------------------------------
// Scenes are rich; render each panel once to an offscreen canvas and blit
// it every frame, drawing only animated overlays (markers, sparkles) live.
let panelCache = { left: null, right: null, level: -1 };

function renderPanel(levelIndex, variant) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  LEVELS[levelIndex].draw(g, variant);
  // inner frame line
  g.strokeStyle = 'rgba(255,233,189,.35)';
  g.lineWidth = 3;
  g.strokeRect(1.5, 1.5, W - 3, H - 3);
  return c;
}

function ensurePanels() {
  if (panelCache.level === state.level) return;
  const all = new Set(LEVELS[state.level].diffs.map((_, i) => i));
  panelCache = {
    left: renderPanel(state.level, new Set()),
    right: renderPanel(state.level, all),
    level: state.level,
  };
}

// ---- HUD -----------------------------------------------------------------
function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function syncHud() {
  const level = LEVELS[state.level];
  el.found.textContent = `${state.found.size} / ${level.diffs.length}`;
  el.score.textContent = state.score.toLocaleString('en-US');
  el.hintBtn.textContent = `💡 Hint · ${state.hints}`;
  el.hintBtn.disabled = state.hints <= 0 || state.mode !== 'play';
  el.levelName.innerHTML = `<span class="chapter">${level.chapter}</span>${level.name}`;
  el.dots.innerHTML = '';
  level.diffs.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (state.found.has(i) ? ' found' : '');
    el.dots.appendChild(d);
  });
}

function say(html) { el.message.innerHTML = html; }

// ---- level flow ------------------------------------------------------------
function startLevel(index, { keepScore = true } = {}) {
  state.level = clamp(index, 0, LEVELS.length - 1);
  state.found = new Set();
  state.hints = 3;
  state.mistakes = 0;
  state.penalty = 0;
  state.elapsed = 0;
  state.startedAt = performance.now();
  state.hintPulse = null;
  state.missMark = null;
  state.sparkles = [];
  state.mode = 'play';
  if (!keepScore) state.score = 0;
  panelCache.level = -1;
  const level = LEVELS[state.level];
  say(level.story);
  syncHud();
}

function levelStars() {
  const t = state.elapsed + state.penalty;
  if (t <= 100 && state.mistakes <= 1) return 3;
  if (t <= 210 && state.mistakes <= 4) return 2;
  return 1;
}

function completeLevel() {
  state.mode = 'complete';
  const bonus = Math.max(0, 600 - Math.floor(state.elapsed + state.penalty) * 2);
  state.score += bonus;
  const stars = levelStars();
  state.stars[state.level] = Math.max(state.stars[state.level] || 0, stars);
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.level + 2));
  saveProgress();
  sound.complete();
  for (let i = 0; i < 90; i++) spawnSparkle(Math.random() * 1280, 120 + Math.random() * 380, true);
  say(state.level === LEVELS.length - 1
    ? 'Both lanterns burn together again. <b>The festival is whole.</b>'
    : `Chapter complete — time bonus <b>+${bonus}</b>. The trail continues.`);
  syncHud();
}

function spawnSparkle(x, y, big = false) {
  state.sparkles.push({
    x, y,
    vx: (Math.random() - 0.5) * (big ? 130 : 70),
    vy: -30 - Math.random() * (big ? 130 : 80),
    born: performance.now(),
    life: 900 + Math.random() * 900,
    r: big ? 2.6 + Math.random() * 2.6 : 1.8 + Math.random() * 2,
    hue: ['#ffd98a', '#ff9db0', '#a8e8b0', '#fff3cf'][Math.floor(Math.random() * 4)],
  });
}

// ---- input -----------------------------------------------------------------
function canvasPoint(evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (canvas.width / rect.width),
    y: (evt.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function panelLocal(p) {
  for (const [name, ox] of [['left', PANEL.leftX], ['right', PANEL.rightX]]) {
    if (p.x >= ox && p.x < ox + W && p.y >= PANEL.y && p.y < PANEL.y + H) {
      return { panel: name, x: p.x - ox, y: p.y - PANEL.y };
    }
  }
  return null;
}

function onClick(evt) {
  sound.ensure();
  const p = canvasPoint(evt);
  for (const b of state.buttons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      sound.click();
      b.action();
      return;
    }
  }
  if (state.mode !== 'play') return;
  const local = panelLocal(p);
  if (!local) return;
  const level = LEVELS[state.level];
  let best = -1, bestDist = Infinity;
  level.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(local.x - d.x, local.y - d.y);
    if (dist < d.r + 14 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.score += 150;
    if (state.hintPulse && state.hintPulse.index === best) state.hintPulse = null;
    sound.found(state.found.size - 1);
    const d = level.diffs[best];
    for (const ox of [PANEL.leftX, PANEL.rightX]) {
      for (let i = 0; i < 16; i++) spawnSparkle(ox + d.x, PANEL.y + d.y);
    }
    say(`Found — <b>${d.label}</b>. ${level.diffs.length - state.found.size} to go.`);
    syncHud();
    if (state.found.size === level.diffs.length) {
      setTimeout(completeLevel, 650);
    }
  } else {
    state.mistakes++;
    state.penalty += 5;
    state.score = Math.max(0, state.score - 25);
    state.missMark = { ...local, until: performance.now() + 650 };
    state.shakeUntil = performance.now() + 260;
    sound.miss();
    say('Not there — the pictures agree. <b>+5s</b> penalty.');
    syncHud();
  }
}

function useHint() {
  if (state.mode !== 'play' || state.hints <= 0) return;
  const level = LEVELS[state.level];
  const remaining = level.diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return;
  sound.ensure();
  sound.hint();
  state.hints--;
  const index = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintPulse = { index, until: performance.now() + 2400 };
  say('A lantern flickers near something that changed…');
  syncHud();
}

canvas.addEventListener('click', onClick);
el.hintBtn.addEventListener('click', useHint);
el.mapBtn.addEventListener('click', () => { sound.ensure(); sound.click(); state.mode = state.mode === 'map' ? 'play' : 'map'; });
el.soundBtn.addEventListener('click', () => {
  sound.ensure();
  sound.setEnabled(!sound.enabled);
  el.soundBtn.textContent = sound.enabled ? '🔊' : '🔇';
});
window.addEventListener('keydown', (evt) => {
  const key = evt.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'm' || key === 'escape') state.mode = state.mode === 'map' ? 'play' : 'map';
  else if (key === 'r') startLevel(state.level);
  else if (key === 'arrowright' && state.level + 1 < state.unlocked) startLevel(state.level + 1);
  else if (key === 'arrowleft' && state.level > 0) startLevel(state.level - 1);
  else if (key === 'enter' && state.mode === 'complete') {
    if (state.level + 1 < LEVELS.length) startLevel(state.level + 1);
    else state.mode = 'map';
  }
});

// ---- drawing -----------------------------------------------------------------
function drawMarker(x, y, t, colour = '#ffd98a') {
  const pulse = 1 + Math.sin(t / 280) * 0.07;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 4;
  ctx.shadowColor = 'rgba(255,184,77,.9)';
  ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(0, 0, 35, 0, TAU); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,243,207,.95)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 29, 0, TAU); ctx.stroke();
  ctx.restore();
}

function drawPlay(t) {
  ensurePanels();
  const shake = performance.now() < state.shakeUntil
    ? Math.sin(performance.now() / 22) * 5 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  // panel backings
  for (const ox of [PANEL.leftX, PANEL.rightX]) {
    ctx.fillStyle = 'rgba(10,8,28,.55)';
    roundRect(ctx, ox - 7, PANEL.y - 7, W + 14, H + 14, 14);
    ctx.fill();
  }
  ctx.drawImage(panelCache.left, PANEL.leftX, PANEL.y);
  ctx.drawImage(panelCache.right, PANEL.rightX, PANEL.y);
  // centre divider lanterns
  lantern(ctx, 640, 150, 17, '#ffb84d');
  lantern(ctx, 640, 320, 13, '#ff9db0');
  lantern(ctx, 640, 490, 17, '#ffd98a');
  const level = LEVELS[state.level];
  for (const i of state.found) {
    const d = level.diffs[i];
    drawMarker(PANEL.leftX + d.x, PANEL.y + d.y, t);
    drawMarker(PANEL.rightX + d.x, PANEL.y + d.y, t);
  }
  if (state.hintPulse && performance.now() < state.hintPulse.until) {
    const d = level.diffs[state.hintPulse.index];
    const grow = 34 + Math.sin(t / 160) * 12;
    for (const ox of [PANEL.leftX, PANEL.rightX]) {
      ctx.strokeStyle = 'rgba(168,232,176,.95)';
      ctx.lineWidth = 4;
      ctx.setLineDash([9, 8]);
      ctx.beginPath(); ctx.arc(ox + d.x, PANEL.y + d.y, grow, 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (state.missMark && performance.now() < state.missMark.until) {
    const ox = state.missMark.panel === 'left' ? PANEL.leftX : PANEL.rightX;
    const x = ox + state.missMark.x, y = PANEL.y + state.missMark.y;
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 14); ctx.lineTo(x + 14, y + 14);
    ctx.moveTo(x + 14, y - 14); ctx.lineTo(x - 14, y + 14);
    ctx.stroke();
  }
  ctx.restore();
}

function drawButton(x, y, w, h, label, action, primary = true) {
  ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  if (primary) { g.addColorStop(0, '#ffd98a'); g.addColorStop(1, '#f5b84e'); }
  else { g.addColorStop(0, 'rgba(255,240,214,.16)'); g.addColorStop(1, 'rgba(255,240,214,.08)'); }
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = primary ? '#c98a2d' : 'rgba(255,214,150,.5)';
  ctx.lineWidth = 1.6;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.stroke();
  ctx.fillStyle = primary ? '#2a1c07' : '#ffe9bd';
  ctx.font = '700 18px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.restore();
  state.buttons.push({ x, y, w, h, action });
}

function dimBackground() {
  ctx.fillStyle = 'rgba(10,8,28,.68)';
  ctx.fillRect(0, 0, 1280, 640);
}

function drawMap(t) {
  drawPlay(t);
  dimBackground();
  ctx.save();
  ctx.fillStyle = 'rgba(26,22,54,.96)';
  roundRect(ctx, 150, 56, 980, 528, 22); ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,150,.45)'; ctx.lineWidth = 2;
  roundRect(ctx, 150, 56, 980, 528, 22); ctx.stroke();
  ctx.fillStyle = '#ffe9bd';
  ctx.font = '700 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Festival Trail', 640, 116);
  ctx.fillStyle = '#b9b3d9';
  ctx.font = '15px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('Follow the twin lanterns through eight chapters. Click a lit lantern to play.', 640, 146);
  // winding path
  const nodes = LEVELS.map((_, i) => ({
    x: 262 + (i % 4) * 252 + (Math.floor(i / 4) % 2 ? 30 : -10),
    y: 232 + Math.floor(i / 4) * 180 + (i % 2 ? 24 : -12),
  }));
  ctx.strokeStyle = 'rgba(255,214,150,.4)';
  ctx.lineWidth = 4; ctx.setLineDash([3, 13]); ctx.lineCap = 'round';
  ctx.beginPath();
  nodes.forEach((n, i) => {
    if (i === 0) ctx.moveTo(n.x, n.y);
    else {
      const p = nodes[i - 1];
      ctx.quadraticCurveTo((p.x + n.x) / 2, Math.min(p.y, n.y) - 56, n.x, n.y);
    }
  });
  ctx.stroke();
  ctx.setLineDash([]);
  nodes.forEach((n, i) => {
    const unlocked = i < state.unlocked;
    const done = (state.stars[i] || 0) > 0;
    glow(ctx, n.x, n.y - 18, 58, unlocked ? '#ffb84d' : '#5a5588', unlocked ? 0.55 : 0.25);
    lantern(ctx, n.x, n.y - 18, 27, unlocked ? (done ? '#ffb84d' : '#ff9db0') : '#6e6898', unlocked);
    ctx.fillStyle = unlocked ? '#ffe9bd' : '#8f89b8';
    ctx.font = '700 16px Georgia, serif';
    ctx.fillText(LEVELS[i].name.replace(/^The /, ''), n.x, n.y + 42);
    ctx.font = '13px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#b9b3d9';
    ctx.fillText(unlocked ? LEVELS[i].chapter : '🔒 locked', n.x, n.y + 63);
    const stars = state.stars[i] || 0;
    ctx.font = '17px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#ffd98a';
    ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), n.x, n.y + 86);
    if (unlocked) {
      state.buttons.push({
        x: n.x - 92, y: n.y - 66, w: 184, h: 158,
        action: () => startLevel(i),
      });
    }
  });
  drawButton(560, 526, 160, 44, 'Back to game', () => { state.mode = 'play'; }, false);
  ctx.restore();
}

function drawComplete(t) {
  drawPlay(t);
  dimBackground();
  const level = LEVELS[state.level];
  const last = state.level === LEVELS.length - 1;
  ctx.save();
  ctx.fillStyle = 'rgba(26,22,54,.97)';
  roundRect(ctx, 390, 108, 500, 424, 24); ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,150,.55)'; ctx.lineWidth = 2;
  roundRect(ctx, 390, 108, 500, 424, 24); ctx.stroke();
  lantern(ctx, 560, 196, 30, '#ffb84d');
  lantern(ctx, 720, 196, 30, '#ff9db0');
  glow(ctx, 640, 196, 110, '#ffca7a', 0.4);
  ctx.fillStyle = '#ffe9bd';
  ctx.font = '700 32px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(last ? 'The Lanterns Reunited' : 'Chapter Complete', 640, 292);
  ctx.fillStyle = '#cfc9ec';
  ctx.font = '16px "Segoe UI", system-ui, sans-serif';
  const lines = last
    ? ['Both lanterns burn together again,', 'and the festival is whole.']
    : [`${level.name} — all seven differences found.`, 'The trail of light continues…'];
  lines.forEach((line, i) => ctx.fillText(line, 640, 326 + i * 24));
  const stars = state.stars[state.level] || levelStars();
  ctx.font = '52px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#ffd98a';
  ctx.shadowColor = 'rgba(255,184,77,.8)';
  ctx.shadowBlur = 18;
  ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), 640, 428);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#b9b3d9';
  ctx.font = '16px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(
    `Time ${fmtTime(state.elapsed + state.penalty)} · Mistakes ${state.mistakes} · Score ${state.score.toLocaleString('en-US')}`,
    640, 466,
  );
  if (!last) drawButton(486, 486, 308, 50, `Next: ${LEVELS[state.level + 1].name} →`, () => startLevel(state.level + 1));
  else drawButton(486, 486, 308, 50, 'Walk the trail again', () => { state.mode = 'map'; });
  ctx.restore();
}

function drawSparkles(now) {
  state.sparkles = state.sparkles.filter((s) => now - s.born < s.life);
  for (const s of state.sparkles) {
    const age = (now - s.born) / 1000;
    const fade = 1 - (now - s.born) / s.life;
    const x = s.x + s.vx * age;
    const y = s.y + s.vy * age + 60 * age * age;
    ctx.globalAlpha = Math.max(0, fade);
    ctx.fillStyle = s.hue;
    ctx.beginPath(); ctx.arc(x, y, s.r, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function frame(t) {
  state.buttons = [];
  if (state.mode === 'play' && !state.frozen) {
    state.elapsed = (performance.now() - state.startedAt) / 1000;
  }
  el.timer.textContent = fmtTime(state.elapsed + state.penalty);
  ctx.clearRect(0, 0, 1280, 640);
  if (state.mode === 'map') drawMap(t);
  else if (state.mode === 'complete') drawComplete(t);
  else drawPlay(t);
  drawSparkles(performance.now());
  requestAnimationFrame(frame);
}

// ---- shot modes & QA hooks ---------------------------------------------------
function applyShotMode() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  state.frozen = true;
  const presets = {
    play: { level: 0, found: [0, 1, 3], elapsed: 74, score: 450 },
    harbor: { level: 1, found: [0, 1, 5], elapsed: 96, score: 1350 },
    cafe: { level: 2, found: [0, 4, 5], elapsed: 61, score: 2250 },
    observatory: { level: 3, found: [0, 1, 6], elapsed: 88, score: 3150 },
    post: { level: 4, found: [0, 2, 4], elapsed: 79, score: 4050 },
    station: { level: 5, found: [0, 3, 5], elapsed: 92, score: 4950 },
    bakery: { level: 6, found: [0, 4, 6], elapsed: 68, score: 5850 },
    forest: { level: 7, found: [0, 2, 5], elapsed: 83, score: 6750 },
  };
  if (shot === 'map') {
    state.unlocked = 8;
    state.stars = { 0: 3, 1: 3, 2: 2, 3: 3, 4: 2, 5: 3, 6: 2 };
    state.score = 7200;
    startLevel(7);
    state.mode = 'map';
    state.elapsed = 83;
    syncHud();
    return true;
  }
  if (shot === 'complete') {
    state.unlocked = 8;
    startLevel(7);
    state.found = new Set(LEVELS[7].diffs.map((_, i) => i));
    state.elapsed = 118;
    state.score = 7950;
    state.stars[7] = 3;
    state.mode = 'complete';
    say('Both lanterns burn together again. <b>The festival is whole.</b>');
    syncHud();
    return true;
  }
  const preset = presets[shot] || presets.play;
  state.unlocked = 8;
  startLevel(preset.level);
  state.found = new Set(preset.found);
  state.elapsed = preset.elapsed;
  state.score = preset.score;
  say(`Found — <b>${LEVELS[preset.level].diffs[preset.found[preset.found.length - 1]].label}</b>. ${7 - preset.found.length} to go.`);
  syncHud();
  return true;
}

window.render_game_to_text = () => JSON.stringify({
  mode: state.mode,
  level: state.level,
  levelName: LEVELS[state.level].name,
  found: [...state.found],
  remaining: LEVELS[state.level].diffs.length - state.found.size,
  hints: state.hints,
  score: state.score,
  mistakes: state.mistakes,
  elapsed: Math.round(state.elapsed + state.penalty),
  unlocked: state.unlocked,
  stars: state.stars,
});
window.__twinLanterns = { state, startLevel, LEVELS };

loadProgress();
if (!applyShotMode()) startLevel(0);
requestAnimationFrame(frame);
