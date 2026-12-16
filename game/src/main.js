// main.js — Lantern Harbor: Twin Tales, a spot-the-difference tour of eight
// hand-painted scenes (72 differences). Click either panel to mark a difference;
// found spots ring gold on BOTH pictures, misses cost 5 seconds, hints pulse a
// ring, streaks raise the score, and holding Shift raises a magnifier lens.
// Keyboard: arrows + Enter mark, Tab swaps panel, H hint, P pause, R restart.

import { LEVELS, TOTAL_DIFFS, PANEL_W, PANEL_H } from './scenes.js';
import { rr, glow, lantern, star, rng, grain, foreground } from './paint.js';
import { sfxFind, sfxMiss, sfxHint, sfxClick, sfxClear, sfxTimeUp, setMuted, isMuted, unlockAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const W = 1280, H = 720;
const PANELS = [
  { x: 24, y: 106, label: 'ORIGINAL' },
  { x: 660, y: 106, label: 'THE TWIN' },
];

const state = {
  level: 0, found: new Set(), score: 0, streak: 0, bestStreak: 0,
  mistakes: 0, hints: 3, timeLeft: LEVELS[0].time, paused: false,
  phase: 'play', message: '', messageT: 0, hintIdx: -1, hintT: 0,
  particles: [], wrongs: [], rings: [], shake: 0, totalFound: 0,
  cross: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, show: false },
  mouse: { x: -99, y: -99, panel: -1 }, zoom: false, startedAt: performance.now(),
};

// Panel bitmaps are painted once per level and blitted each frame, so the rich
// scenes stay at 60fps and only markers / particles / HUD animate on top.
const panelCache = new Map();
function panelBitmap(levelIdx, variant) {
  const key = `${levelIdx}:${variant}`;
  if (!panelCache.has(key)) {
    const off = document.createElement('canvas');
    off.width = PANEL_W; off.height = PANEL_H;
    const c = off.getContext('2d');
    c.save();
    rr(c, 0, 0, PANEL_W, PANEL_H, 18); c.clip();
    LEVELS[levelIdx].paint(c, variant);
    // revision: painterly grain + foreground fringe on every scene (harbor and
    // reef paint their own tinted versions inside scenes.js)
    if (levelIdx !== 0 && levelIdx !== 2) {
      grain(c, 500 + levelIdx * 17, PANEL_W, PANEL_H, 750);
      foreground(c, 600 + levelIdx * 17, PANEL_W, PANEL_H, 'rgba(10,14,38,0.42)');
    }
    // gentle vignette so both pictures feel like framed prints
    const g = c.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.86);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(8,8,28,0.26)');
    c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
    c.restore();
    panelCache.set(key, off);
  }
  return panelCache.get(key);
}

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;
const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

function say(msg) {
  state.message = msg;
  state.messageT = 4.2;
  statusEl.textContent = msg;
}

function startLevel(idx, keepScore = true) {
  state.level = Math.max(0, Math.min(LEVELS.length - 1, idx));
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hints = 3;
  state.timeLeft = level().time;
  state.paused = false;
  state.phase = 'play';
  state.hintIdx = -1;
  state.particles = [];
  state.wrongs = [];
  state.rings = [];
  if (!keepScore) { state.score = 0; state.totalFound = 0; state.bestStreak = 0; }
  say(`${level().name} — find ${level().diffs.length} differences. Click either picture!`);
}

function burst(px, py, col = '#ffd166') {
  const r = rng((px * 131 + py * 17) | 0);
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2, sp = 40 + r() * 150;
    state.particles.push({
      x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 46,
      life: 0.85 + r() * 0.5, t: 0, col: [col, '#fff3d6', '#7bd3c3', '#ff8fab'][i % 4],
      s: 2.4 + r() * 3.6, star: i % 5 === 0,
    });
  }
}

function markAt(panelIdx, x, y) {
  if (state.phase !== 'play' || state.paused) return;
  unlockAudio();
  const diffs = level().diffs;
  let best = -1, bestDist = 1e9;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < d.r + 16 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.totalFound++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    const d = diffs[best];
    for (const p of PANELS) {
      burst(p.x + d.x, p.y + d.y);
      state.rings.push({ x: p.x + d.x, y: p.y + d.y, r: d.r, t: 0 });
    }
    sfxFind(state.streak);
    if (remaining() === 0) {
      const bonus = Math.round(state.timeLeft) * 5;
      state.score += bonus;
      state.phase = state.level === LEVELS.length - 1 ? 'tour-clear' : 'clear';
      sfxClear();
      say(`Scene complete! +${bonus} time bonus.`);
    } else {
      say(`Found it — ${d.label.toLowerCase()}! +${gained} · ${remaining()} still hiding…`);
    }
  } else {
    state.mistakes++;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.shake = 0.32;
    const p = PANELS[panelIdx];
    state.wrongs.push({ x: p.x + x, y: p.y + y, t: 0 });
    sfxMiss();
    say('Not there — minus 5 seconds. Look again, slowly…');
    if (state.timeLeft <= 0) timeUp();
  }
}

function timeUp() {
  state.phase = 'timeup';
  sfxTimeUp();
  say(`Time! ${remaining()} differences stayed hidden in ${level().name}.`);
}

function useHint() {
  if (state.phase !== 'play' || state.paused) return;
  unlockAudio();
  if (state.hints <= 0) { say('No hints left this scene — trust your eyes!'); return; }
  const open = level().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hintIdx = open[Math.floor(Math.random() * open.length)];
  state.hintT = 2.8;
  state.hints--;
  state.score = Math.max(0, state.score - 50);
  sfxHint();
  say(`Hint: watch the pulsing ring on the twin… (−50)`);
}

// ---------- drawing ----------

function drawBackdrop(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141a3d');
  g.addColorStop(0.55, '#1d2452');
  g.addColorStop(1, '#2c1e4a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const r = rng(99);
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.25 + r() * 0.6;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.9 + r() * 1.7, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  glow(ctx, 90, 40, 190, 'rgba(255,184,77,0.8)', 0.32);
  glow(ctx, 1210, 690, 220, 'rgba(123,211,195,0.8)', 0.22);
  lantern(ctx, 34, 52, 0.9, '#ffb84d');
  lantern(ctx, 1246, 52, 0.9, '#ff8fab');
  void t;
}

function pill(x, y, w, h, fill = 'rgba(255,255,255,0.09)') {
  ctx.fillStyle = fill;
  rr(ctx, x, y, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,233,168,0.35)'; ctx.lineWidth = 1.4;
  rr(ctx, x, y, w, h, h / 2); ctx.stroke();
}

function text(str, x, y, size, col = '#fff6e0', align = 'left', weight = 'bold', font = 'Georgia, serif') {
  ctx.fillStyle = col;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawHeader() {
  text('LANTERN HARBOR', 66, 30, 27, '#ffe9a8');
  text('T W I N   T A L E S   ·   S P O T   T H E   D I F F E R E N C E', 67, 58, 12.5, '#b9c6e8', 'left', 'bold', 'Verdana, sans-serif');
  // level pill
  pill(430, 16, 420, 62, 'rgba(255,209,102,0.13)');
  text(`LEVEL ${state.level + 1} / ${LEVELS.length}`, 640, 33, 13, '#ffd166', 'center', 'bold', 'Verdana, sans-serif');
  text(`${level().name} — ${level().sub}`, 640, 58, 19, '#fff6e0', 'center');
  // remaining counter: the number the whole game is about
  pill(872, 16, 150, 62, 'rgba(255,93,143,0.18)');
  text(`${remaining()}`, 912, 47, 40, '#ffffff', 'center');
  text('STILL', 948, 36, 12, '#ffc2d4', 'left', 'bold', 'Verdana, sans-serif');
  text('HIDING', 948, 54, 12, '#ffc2d4', 'left', 'bold', 'Verdana, sans-serif');
  // score + streak
  pill(1036, 16, 196, 62, 'rgba(123,211,195,0.14)');
  text('SCORE', 1054, 32, 11.5, '#9fe8da', 'left', 'bold', 'Verdana, sans-serif');
  text(state.score.toLocaleString('en-US'), 1054, 57, 25, '#ffffff');
  if (state.streak >= 2) {
    text(`STREAK ×${state.streak}`, 1214, 57, 16, '#ffb84d', 'right', 'bold', 'Verdana, sans-serif');
    star(ctx, 1146, 32, 9, '#ffb84d');
  }
}

function drawPanels(t) {
  const shakeX = state.shake > 0 ? Math.sin(t * 70) * 5 * state.shake : 0;
  PANELS.forEach((p, variant) => {
    const x = p.x + shakeX, y = p.y;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#0d1233';
    rr(ctx, x - 5, y - 5, PANEL_W + 10, PANEL_H + 10, 22); ctx.fill();
    ctx.restore();
    ctx.drawImage(panelBitmap(state.level, variant), x, y);
    ctx.strokeStyle = variant ? '#ff8fab' : '#ffd166';
    ctx.lineWidth = 3;
    rr(ctx, x - 5, y - 5, PANEL_W + 10, PANEL_H + 10, 22); ctx.stroke();
    // corner label chip
    ctx.fillStyle = 'rgba(13,18,51,0.82)';
    rr(ctx, x + 12, y + 12, variant ? 104 : 118, 27, 13); ctx.fill();
    ctx.strokeStyle = variant ? 'rgba(255,143,171,0.8)' : 'rgba(255,209,102,0.8)';
    ctx.lineWidth = 1.4;
    rr(ctx, x + 12, y + 12, variant ? 104 : 118, 27, 13); ctx.stroke();
    text(p.label, x + (variant ? 64 : 71), y + 26, 13, '#fff6e0', 'center', 'bold', 'Verdana, sans-serif');
    // found markers ring both pictures
    for (const i of state.found) {
      const d = level().diffs[i];
      const mx = x + d.x, my = y + d.y;
      // revision: tighter ring + smaller badge so the found detail stays visible
      const ringR = Math.max(17, d.r * 0.74);
      glow(ctx, mx, my, ringR + 14, 'rgba(255,209,102,0.95)', 0.45);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(mx, my, ringR, 0, 7); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,246,224,0.95)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(mx, my, ringR + 4, 0, 7); ctx.stroke();
      ctx.fillStyle = '#2e9e6b';
      ctx.beginPath(); ctx.arc(mx + ringR * 0.72, my - ringR * 0.72, 9.5, 0, 7); ctx.fill();
      ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx + ringR * 0.72, my - ringR * 0.72, 9.5, 0, 7); ctx.stroke();
      ctx.lineWidth = 2.8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx + ringR * 0.72 - 4.5, my - ringR * 0.72);
      ctx.lineTo(mx + ringR * 0.72 - 1, my - ringR * 0.72 + 4);
      ctx.lineTo(mx + ringR * 0.72 + 5, my - ringR * 0.72 - 4.5);
      ctx.stroke();
    }
    // hint pulse on the twin only
    if (variant === 1 && state.hintT > 0 && state.hintIdx >= 0 && !state.found.has(state.hintIdx)) {
      const d = level().diffs[state.hintIdx];
      const pulse = 1 + Math.sin(t * 7) * 0.14;
      glow(ctx, x + d.x, y + d.y, (d.r + 30) * pulse, 'rgba(76,201,240,0.95)', 0.6);
      ctx.strokeStyle = '#4cc9f0'; ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -t * 46;
      ctx.beginPath(); ctx.arc(x + d.x, y + d.y, (d.r + 8) * pulse, 0, 7); ctx.stroke();
      ctx.setLineDash([]);
      text('HINT', x + d.x, y + d.y - d.r - 22, 14, '#aee6ff', 'center', 'bold', 'Verdana, sans-serif');
    }
  });
  // expanding rings + wrong X marks + particles
  for (const ring of state.rings) {
    ctx.globalAlpha = Math.max(0, 1 - ring.t * 1.6);
    ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(ring.x, ring.y, ring.r + ring.t * 64, 0, 7); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const w of state.wrongs) {
    ctx.globalAlpha = Math.max(0, 1 - w.t * 1.1);
    ctx.strokeStyle = '#ff5d5d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const s = 15;
    ctx.beginPath();
    ctx.moveTo(w.x - s, w.y - s); ctx.lineTo(w.x + s, w.y + s);
    ctx.moveTo(w.x + s, w.y - s); ctx.lineTo(w.x - s, w.y + s);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const pt of state.particles) {
    ctx.globalAlpha = Math.max(0, 1 - pt.t / pt.life);
    if (pt.star) star(ctx, pt.x, pt.y, pt.s * 2.1, pt.col);
    else { ctx.fillStyle = pt.col; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.s, 0, 7); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  // keyboard crosshair
  if (state.cross.show && state.phase === 'play') {
    const p = PANELS[state.cross.panel];
    const x = p.x + state.cross.x, y = p.y + state.cross.y;
    ctx.strokeStyle = '#4cc9f0'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x, y, 21, 0, 7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30, y); ctx.lineTo(x - 9, y); ctx.moveTo(x + 9, y); ctx.lineTo(x + 30, y);
    ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 9); ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 30);
    ctx.stroke();
  }
  // magnifier lens (hold Shift / right mouse)
  if (state.zoom && state.mouse.panel >= 0 && state.phase === 'play') {
    const p = PANELS[state.mouse.panel];
    const lx = state.mouse.x - p.x, ly = state.mouse.y - p.y;
    const R = 92, zoom = 2.1;
    ctx.save();
    ctx.beginPath(); ctx.arc(state.mouse.x, state.mouse.y, R, 0, 7); ctx.clip();
    ctx.drawImage(panelBitmap(state.level, state.mouse.panel),
      lx - R / zoom, ly - R / zoom, (2 * R) / zoom, (2 * R) / zoom,
      state.mouse.x - R, state.mouse.y - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(state.mouse.x, state.mouse.y, R, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(state.mouse.x + R * 0.72, state.mouse.y + R * 0.72);
    ctx.lineTo(state.mouse.x + R * 1.12, state.mouse.y + R * 1.12);
    ctx.stroke();
  }
}

const buttons = [];
function button(id, x, y, w, h, label, col = '#ffd166', enabled = true) {
  buttons.push({ id, x, y, w, h, enabled });
  ctx.fillStyle = enabled ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.04)';
  rr(ctx, x, y, w, h, 13); ctx.fill();
  ctx.strokeStyle = enabled ? col : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 13); ctx.stroke();
  text(label, x + w / 2, y + h / 2 + 1, 16, enabled ? '#fff6e0' : 'rgba(255,246,224,0.4)', 'center', 'bold', 'Verdana, sans-serif');
}

function drawBottom(t) {
  buttons.length = 0;
  const y = 626;
  // found pips
  text('FOUND', 28, y + 2, 12, '#9fe8da', 'left', 'bold', 'Verdana, sans-serif');
  const pipGap = Math.min(30, 292 / Math.max(1, level().diffs.length - 1));
  level().diffs.forEach((d, i) => {
    const x = 96 + i * pipGap;
    const got = state.found.has(i);
    if (got) glow(ctx, x, y + 2, 20, 'rgba(255,209,102,0.95)', 0.65);
    ctx.fillStyle = got ? '#ffd166' : 'rgba(255,255,255,0.14)';
    ctx.beginPath(); ctx.arc(x, y + 2, 11, 0, 7); ctx.fill();
    ctx.strokeStyle = got ? '#fff3d6' : 'rgba(255,246,224,0.45)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(x, y + 2, 11, 0, 7); ctx.stroke();
    if (got) {
      ctx.strokeStyle = '#7a4a00'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - 5, y + 2); ctx.lineTo(x - 1, y + 6); ctx.lineTo(x + 6, y - 4); ctx.stroke();
    } else {
      text('?', x, y + 3, 13, 'rgba(255,246,224,0.75)', 'center', 'bold', 'Verdana, sans-serif');
    }
    void d;
  });
  text(`${state.found.size} / ${level().diffs.length}`, 96 + (level().diffs.length - 1) * pipGap + 22, y + 2, 17, '#fff6e0', 'left', 'bold', 'Verdana, sans-serif');
  // timer bar
  const frac = Math.max(0, state.timeLeft / level().time);
  const low = state.timeLeft <= 30 && state.phase === 'play';
  text('TIME', 28, y + 40, 12, low ? '#ff9e9e' : '#b9c6e8', 'left', 'bold', 'Verdana, sans-serif');
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  rr(ctx, 84, y + 30, 330, 19, 9); ctx.fill();
  const tg = ctx.createLinearGradient(84, 0, 414, 0);
  tg.addColorStop(0, low ? '#ff5d5d' : '#37e0c8');
  tg.addColorStop(1, low ? '#ffb84d' : '#ffd166');
  ctx.fillStyle = tg;
  if (frac > 0.01) { rr(ctx, 84, y + 30, Math.max(19, 330 * frac), 19, 9); ctx.fill(); }
  text(fmtTime(state.timeLeft), 428, y + 40, 22, low && Math.sin(t * 8) > 0 ? '#ff9e9e' : '#ffffff', 'left', 'bold', 'Verdana, sans-serif');
  if (state.mistakes) text(`misses ${state.mistakes} (−5s each)`, 492, y + 40, 13, '#ffb3c2', 'left', 'bold', 'Verdana, sans-serif');
  // message line
  if (state.message) {
    ctx.globalAlpha = Math.min(1, state.messageT);
    text(state.message, 688, y + 2, 17.5, '#ffe9a8', 'center');
    ctx.globalAlpha = 1;
  }
  // level map dots
  LEVELS.forEach((l, i) => {
    const x = 512 + i * 37, cy = y + 40;
    const here = i === state.level;
    if (here) glow(ctx, x, cy, 24, 'rgba(255,209,102,0.95)', 0.6);
    ctx.fillStyle = here ? '#ffd166' : 'rgba(255,255,255,0.14)';
    ctx.beginPath(); ctx.arc(x, cy, 14, 0, 7); ctx.fill();
    ctx.strokeStyle = here ? '#fff3d6' : 'rgba(255,246,224,0.4)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(x, cy, 14, 0, 7); ctx.stroke();
    text(String(i + 1), x, cy + 1, 14, here ? '#5a3a00' : '#fff6e0', 'center', 'bold', 'Verdana, sans-serif');
    buttons.push({ id: `level:${i}`, x: x - 16, y: cy - 16, w: 32, h: 32, enabled: true });
    void l;
  });
  text(`${TOTAL_DIFFS} differences · 8 scenes`, 512 + 8 * 37 + 6, y + 40, 13, '#b9c6e8', 'left', 'bold', 'Verdana, sans-serif');
  // action buttons
  button('hint', 1036, y - 16, 104, 40, `HINT ×${state.hints}`, '#4cc9f0', state.hints > 0 && state.phase === 'play');
  button('pause', 1150, y - 16, 104, 40, state.paused ? 'RESUME' : 'PAUSE', '#b388eb');
  button('restart', 1036, y + 32, 104, 40, 'RESTART', '#ff8fab');
  button('sound', 1150, y + 32, 104, 40, isMuted() ? 'SOUND OFF' : 'SOUND ON', '#7bd3c3');
  text('click a difference · hold Shift = magnifier · H hint · P pause', 640, 710, 12.5, 'rgba(185,198,232,0.85)', 'center', 'bold', 'Verdana, sans-serif');
}

function drawOverlay(t) {
  if (state.paused && state.phase === 'play') {
    ctx.fillStyle = 'rgba(10,12,36,0.72)';
    ctx.fillRect(0, 92, W, 528);
    text('PAUSED', 640, 320, 54, '#ffe9a8', 'center');
    text('Press P or RESUME to keep hunting', 640, 372, 20, '#b9c6e8', 'center', 'bold', 'Verdana, sans-serif');
    return;
  }
  if (state.phase === 'play') return;
  ctx.fillStyle = 'rgba(10,12,36,0.58)';
  ctx.fillRect(0, 92, W, 528);
  const cx = 640, cy = 356;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12;
  const g = ctx.createLinearGradient(cx, cy - 170, cx, cy + 170);
  g.addColorStop(0, '#fff6e0'); g.addColorStop(1, '#ffe3ae');
  ctx.fillStyle = g;
  rr(ctx, cx - 300, cy - 168, 600, 336, 26); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#d99a3c'; ctx.lineWidth = 3.4;
  rr(ctx, cx - 300, cy - 168, 600, 336, 26); ctx.stroke();
  lantern(ctx, cx - 252, cy - 104, 1.05, '#ffb84d');
  lantern(ctx, cx + 252, cy - 104, 1.05, '#ff8fab');
  const title = state.phase === 'tour-clear' ? 'TOUR COMPLETE!' : state.phase === 'clear' ? 'SCENE COMPLETE!' : 'TIME UP!';
  text(title, cx, cy - 116, 40, '#7a3a1e', 'center');
  // stars by mistakes
  const starsEarned = state.phase === 'timeup' ? 0 : state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  for (let i = 0; i < 3; i++) {
    const sx = cx - 62 + i * 62, sy = cy - 62 + (i === 1 ? -12 : 0);
    if (i < starsEarned) glow(ctx, sx, sy, 40, 'rgba(255,190,70,0.95)', 0.8);
    star(ctx, sx, sy, i === 1 ? 30 : 24, i < starsEarned ? '#f4b942' : 'rgba(160,130,90,0.35)');
  }
  const lines = state.phase === 'tour-clear'
    ? [`All 8 scenes, ${TOTAL_DIFFS} differences, one sharp pair of eyes.`,
       `Final score ${state.score.toLocaleString('en-US')} · best streak ×${state.bestStreak}`]
    : state.phase === 'clear'
      ? [`${level().name}: every difference found with ${fmtTime(state.timeLeft)} to spare.`,
         `Score ${state.score.toLocaleString('en-US')} · misses ${state.mistakes} · next: ${LEVELS[state.level + 1].name}`]
      : [`${remaining()} of ${level().diffs.length} differences stayed hidden in ${level().name}.`,
         `Score ${state.score.toLocaleString('en-US')} · the twin keeps its secrets… this time.`];
  text(lines[0], cx, cy + 6, 19, '#5a4632', 'center');
  text(lines[1], cx, cy + 38, 17, '#8a6a44', 'center', 'bold', 'Verdana, sans-serif');
  const label = state.phase === 'tour-clear' ? 'PLAY AGAIN' : state.phase === 'clear' ? `NEXT: ${LEVELS[state.level + 1].name.toUpperCase()} →` : 'TRY AGAIN';
  buttons.push({ id: 'overlay-next', x: cx - 170, y: cy + 74, w: 340, h: 56, enabled: true });
  ctx.fillStyle = '#d64545';
  rr(ctx, cx - 170, cy + 74, 340, 56, 16); ctx.fill();
  ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 2.6;
  rr(ctx, cx - 170, cy + 74, 340, 56, 16); ctx.stroke();
  text(label, cx, cy + 103, 20, '#ffffff', 'center', 'bold', 'Verdana, sans-serif');
  void t;
}

function frame(now) {
  const dt = Math.min(0.05, (now - frame.last) / 1000 || 0.016);
  frame.last = now;
  const t = now / 1000;
  if (!state.paused) {
    if (state.phase === 'play' && !frame.frozen) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
    }
    state.messageT = Math.max(0, state.messageT - dt);
    state.hintT = Math.max(0, state.hintT - dt);
    state.shake = Math.max(0, state.shake - dt);
    for (const pt of state.particles) {
      pt.t += dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 190 * dt;
    }
    state.particles = state.particles.filter((pt) => pt.t < pt.life);
    for (const w of state.wrongs) w.t += dt;
    state.wrongs = state.wrongs.filter((w) => w.t < 1);
    for (const ring of state.rings) ring.t += dt;
    state.rings = state.rings.filter((ring) => ring.t < 0.7);
  }
  drawBackdrop(t);
  drawHeader();
  drawPanels(t);
  drawBottom(t);
  drawOverlay(t);
  requestAnimationFrame(frame);
}
frame.last = performance.now();
frame.frozen = false;

// ---------- input ----------

function toGame(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * W,
    y: ((e.clientY - rect.top) / rect.height) * H,
  };
}

function panelAt(x, y) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (x >= p.x && x <= p.x + PANEL_W && y >= p.y && y <= p.y + PANEL_H) return i;
  }
  return -1;
}

canvas.addEventListener('pointermove', (e) => {
  const { x, y } = toGame(e);
  state.mouse = { x, y, panel: panelAt(x, y) };
});

canvas.addEventListener('pointerdown', (e) => {
  unlockAudio();
  const { x, y } = toGame(e);
  if (e.button === 2) { state.zoom = true; state.mouse = { x, y, panel: panelAt(x, y) }; return; }
  for (const b of [...buttons].reverse()) {
    if (b.enabled && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  const pi = panelAt(x, y);
  if (pi >= 0) {
    state.cross = { panel: pi, x: x - PANELS[pi].x, y: y - PANELS[pi].y, show: false };
    markAt(pi, x - PANELS[pi].x, y - PANELS[pi].y);
  }
});

window.addEventListener('pointerup', () => { if (!keys.has('Shift')) state.zoom = false; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

function pressButton(id) {
  sfxClick();
  if (id === 'hint') useHint();
  else if (id === 'pause') { if (state.phase === 'play') state.paused = !state.paused; }
  else if (id === 'restart') startLevel(state.level);
  else if (id === 'sound') setMuted(!isMuted());
  else if (id === 'overlay-next') {
    if (state.phase === 'clear') startLevel(state.level + 1);
    else if (state.phase === 'tour-clear') startLevel(0, false);
    else startLevel(state.level);
  } else if (id.startsWith('level:')) startLevel(Number(id.slice(6)));
}

const keys = new Set();
window.addEventListener('keydown', (e) => {
  keys.add(e.key);
  if (e.key === 'Shift') state.zoom = true;
  const step = e.shiftKey ? 26 : 13;
  const move = (dx, dy) => {
    state.cross.show = true;
    state.cross.x = Math.max(8, Math.min(PANEL_W - 8, state.cross.x + dx));
    state.cross.y = Math.max(8, Math.min(PANEL_H - 8, state.cross.y + dy));
  };
  if (e.key === 'ArrowLeft') { move(-step, 0); e.preventDefault(); }
  else if (e.key === 'ArrowRight') { move(step, 0); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { move(0, -step); e.preventDefault(); }
  else if (e.key === 'ArrowDown') { move(0, step); e.preventDefault(); }
  else if (e.key === 'Tab') { state.cross.panel = 1 - state.cross.panel; state.cross.show = true; e.preventDefault(); }
  else if (e.key === 'Enter' || e.key === ' ') {
    if (state.phase !== 'play') pressButton('overlay-next');
    else if (state.cross.show) markAt(state.cross.panel, state.cross.x, state.cross.y);
    e.preventDefault();
  }
  else if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'p' || e.key === 'P') { if (state.phase === 'play') state.paused = !state.paused; }
  else if (e.key === 'r' || e.key === 'R') startLevel(state.level);
  else if (e.key === 'm' || e.key === 'M') setMuted(!isMuted());
  else if (/^[1-8]$/.test(e.key)) startLevel(Number(e.key) - 1);
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.key);
  if (e.key === 'Shift') state.zoom = false;
});

// Screenshot presets (?shot=1..4): real mid-game states — markers on the found
// differences, several still hiding, the counter and timer mid-hunt. The clock
// freezes so the cover shot is exactly the frame a player would see.
const SHOTS = {
  1: { level: 0, found: [0, 3, 4], score: 1240, streak: 3, time: 84, hints: 2, msg: 'Found it — the sail flag is gone! +150 · 4 still hiding…' },
  2: { level: 2, found: [0, 1, 4, 5], score: 2680, streak: 4, time: 97, hints: 3, msg: 'Found it — the seahorse turned around! +175 · 4 still hiding…' },
  3: { level: 5, found: [0, 2, 4, 5, 7], score: 4910, streak: 5, time: 121, hints: 2, hint: 1, msg: 'Hint: watch the pulsing ring on the twin… (−50)' },
  4: { level: 7, found: [0, 2, 4, 6, 8], score: 7360, streak: 6, time: 143, hints: 1, msg: 'Found it — the windsock flipped! +225 · 6 still hiding…' },
};
const params = new URLSearchParams(location.search);
if (params.has('shot') && SHOTS[params.get('shot')]) {
  const s = SHOTS[params.get('shot')];
  startLevel(s.level, false);
  state.found = new Set(s.found);
  state.totalFound = s.found.length;
  state.score = s.score;
  state.streak = s.streak;
  state.timeLeft = s.time;
  state.hints = s.hints;
  if (s.hint !== undefined) { state.hintIdx = s.hint; state.hintT = 99; }
  say(s.msg);
  state.messageT = 99;
  frame.frozen = true;
  // a fresh find's sparkle, frozen mid-burst on both panels
  const d = level().diffs[s.found[s.found.length - 1]];
  for (const p of PANELS) burst(p.x + d.x, p.y + d.y);
  for (const pt of state.particles) { pt.x += pt.vx * 0.22; pt.y += pt.vy * 0.22; pt.t = 0.22; }
} else if (params.has('level')) {
  startLevel(Number(params.get('level')) - 1, false);
} else {
  startLevel(0, false);
}

window.__twinTales = { state, startLevel, markAt, LEVELS, TOTAL_DIFFS };
requestAnimationFrame(frame);
