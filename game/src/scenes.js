// scenes.js — the eight Twin Tales scenes. Each level paints the same rich picture
// twice; variant 1 (the right panel) flips exactly the listed differences, so the
// click targets in `diffs` always match what the player's eye can verify.
// Panel space is 596 x 500 for every scene.

import {
  rng, rr, sky, glow, stars, moon, cloud, hills, pine, roundTree, house, lantern,
  lanternString, person, boat, bird, crate, barrel, flagPole, star, flower,
  mushroom, signPost, sparkleField, grain, foreground,
} from './paint.js';

export const PANEL_W = 596;
export const PANEL_H = 500;
const D = (x, y, r, label) => ({ x, y, r, label });

function water(c, y, h, top, deep, seed, glints = '#ffd98a') {
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top); g.addColorStop(1, deep);
  c.fillStyle = g; c.fillRect(0, y, PANEL_W, h);
  const r = rng(seed);
  for (let i = 0; i < 90; i++) {
    const x = r() * PANEL_W, yy = y + 6 + r() * (h - 12), w = 8 + r() * 34;
    c.globalAlpha = 0.12 + r() * 0.4;
    c.fillStyle = r() > 0.72 ? glints : '#bfe6ff';
    rr(c, x, yy, w, 2.6, 1.3); c.fill();
  }
  c.globalAlpha = 1;
}

function dock(c, y) {
  c.fillStyle = '#6e4525'; c.fillRect(0, y, PANEL_W, 500 - y);
  c.fillStyle = '#855830';
  for (let x = 0; x < PANEL_W; x += 46) c.fillRect(x + 2, y, 42, 500 - y);
  c.strokeStyle = 'rgba(40,22,10,0.55)'; c.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 46) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, 500); c.stroke(); }
  c.fillStyle = 'rgba(255,220,160,0.16)'; c.fillRect(0, y, PANEL_W, 5);
  c.fillStyle = '#4a2f18';
  for (const x of [30, 180, 330, 480, 565]) c.fillRect(x, y - 26, 12, 30);
}

function lighthouse(c, x, y, s, lampCol = '#ffe9a8') {
  c.fillStyle = '#f4ead8';
  c.beginPath(); c.moveTo(x - 20 * s, y); c.lineTo(x - 13 * s, y - 118 * s); c.lineTo(x + 13 * s, y - 118 * s); c.lineTo(x + 20 * s, y); c.closePath(); c.fill();
  c.fillStyle = '#d64545';
  for (const t of [0.18, 0.48, 0.78]) {
    const yy = y - 118 * s * t, w = (20 - 7 * t) * s;
    c.fillRect(x - w, yy - 13 * s, w * 2, 15 * s);
  }
  c.fillStyle = '#334155'; c.fillRect(x - 16 * s, y - 132 * s, 32 * s, 15 * s);
  glow(c, x, y - 124 * s, 52 * s, 'rgba(255,230,160,0.95)', 0.75);
  c.fillStyle = lampCol; c.beginPath(); c.arc(x, y - 124 * s, 8 * s, 0, 7); c.fill();
  c.fillStyle = '#1f2a44';
  c.beginPath(); c.moveTo(x - 19 * s, y - 132 * s); c.lineTo(x, y - 152 * s); c.lineTo(x + 19 * s, y - 132 * s); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,240,190,0.20)';
  c.beginPath(); c.moveTo(x + 8 * s, y - 124 * s); c.lineTo(x + 190 * s, y - 168 * s); c.lineTo(x + 190 * s, y - 92 * s); c.closePath(); c.fill();
}

function harbor(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#1b2450'], [0.42, '#4a3a78'], [0.68, '#c65d7b'], [0.82, '#f2a65a']]);
  stars(c, 11, PANEL_W, 210, 80);
  moon(c, 502, 68, 30, '#ffeec2', v === 1, '#2a2f5e');
  cloud(c, 120, 66, 0.9, '#3d3670', 0.85);
  cloud(c, 330, 44, 0.7, '#4a4080', 0.8);
  cloud(c, 452, 128, 0.62, '#6b4a7d', 0.75);
  hills(c, PANEL_W, 318, 66, '#2c2a55', 7);
  hills(c, PANEL_W, 340, 40, '#232044', 9);
  lighthouse(c, 52, 338, 0.92);
  house(c, 92, 342, 86, 92, '#f2d5a0', '#a63d40', { sign: v ? 'FISH' : 'TEA', windows: 2 });
  house(c, 192, 342, 96, 112, '#f6e3c5', '#31597f', { sign: 'INN', signCol: '#31597f', windows: 3 });
  house(c, 302, 342, 84, 84, '#eec9a3', '#7a4a8c', { windows: 2 });
  house(c, 398, 342, 94, 104, '#f2d5a0', '#2e7d6b', { sign: 'BAKERY', signCol: '#2e7d6b', windows: 2, lit: v ? '#5a6b8c' : '#ffd98a' });
  house(c, 504, 342, 80, 88, '#e8b4a0', '#8c3b54', { windows: 2 });
  lanternString(c, 84, 196, 300, 178, 26, 7, ['#ffb84d', '#ff7b7b', '#ffd166', '#7bd3c3'], 0, v ? 3 : -1);
  lanternString(c, 300, 178, 560, 192, 24, 7, ['#ffd166', '#ff8fab', '#ffb84d', '#8ecae6'], 2);
  bird(c, 250, 104, 1); bird(c, 292, 88, 0.8); bird(c, 212, 124, 0.7);
  if (!v) bird(c, 362, 112, 1.05);
  water(c, 342, 158, '#3a5a8c', '#16264d', 21);
  // moon + lantern reflections
  for (let i = 0; i < 9; i++) {
    c.globalAlpha = 0.35 - i * 0.03; c.fillStyle = '#ffe9a8';
    rr(c, 478 + (i % 3) * 12 - i * 2, 352 + i * 15, 44 - i * 3, 4, 2); c.fill();
  }
  c.globalAlpha = 1;
  boat(c, 150, 402, 1.05, '#8a4b2a', '#fff3d6', '#d64545', v ? null : '#ffd166');
  boat(c, 392, 420, 0.82, '#31597f', '#ffe8ec', '#2e7d6b', '#ff8fab');
  boat(c, 522, 392, 0.58, '#7a4a8c', '#fff3d6', '#f2a65a', '#7bd3c3');
  dock(c, 452);
  crate(c, 452, 452, 1.05, '#a9743f', v ? '#8e5bb5' : '#e4572e');
  crate(c, 66, 458, 0.9, '#96603a', '#f4b942');
  barrel(c, 128, 472, 0.95); barrel(c, 540, 474, 0.85, '#5f7d8c');
  person(c, 252, 492, 0.92, '#d64545', '#f2a65a', '#f2c49b', '#ffd166');
  person(c, 306, 494, 0.84, '#2e7d6b', '#1f2a44');
  person(c, 356, 490, 0.78, '#7a4a8c', '#ffd166', '#c68642', '#ff8fab');
  lantern(c, 36, 430, 1.05, '#ffc46b');
  lantern(c, 566, 426, 0.95, '#ff9e7b');
  // revision density: bunting, dock clutter, ropes and two foreground figures
  // (identical on both panels; none of it covers a difference target)
  lanternString(c, 20, 150, 240, 132, 20, 6, ['#ff8fab', '#ffd166', '#7bd3c3', '#ffb84d'], 1);
  crate(c, 186, 464, 0.95, '#8a5a33', '#7bd3c3');
  crate(c, 410, 466, 0.9, '#a9743f', '#ff8fab');
  barrel(c, 96, 480, 1.0, '#a63d40'); barrel(c, 500, 482, 0.95, '#2e7d6b');
  c.strokeStyle = 'rgba(240,220,180,0.75)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [rx, ry] of [[150, 486], [392, 488], [548, 462]]) {
    c.beginPath(); c.ellipse(rx, ry, 20, 7, 0, 0, 7); c.stroke();
    c.beginPath(); c.ellipse(rx, ry - 3, 13, 5, 0, 0, 7); c.stroke();
  }
  person(c, 586, 496, 0.98, '#31597f', '#ffd166', '#8d5524', '#ff8fab');
  person(c, 40, 494, 0.9, '#e4572e', '#1f2a44', '#f2c49b', null);
  sparkleField(c, 31, PANEL_W, 500, 40, '#ffe9a8');
  grain(c, 101, PANEL_W, PANEL_H, 800);
  foreground(c, 102, PANEL_W, PANEL_H, 'rgba(12,16,44,0.50)');
}

function stall(c, x, y, w, awning, awning2, sign, goods) {
  c.fillStyle = 'rgba(0,0,0,0.22)';
  c.beginPath(); c.ellipse(x + w / 2, y + 4, w * 0.56, 8, 0, 0, 7); c.fill();
  c.fillStyle = '#5b3a22';
  c.fillRect(x + 4, y - 96, 7, 96); c.fillRect(x + w - 11, y - 96, 7, 96);
  c.fillStyle = '#7c4a2d'; rr(c, x, y - 52, w, 52, 4); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(x, y - 52, w, 7);
  // striped awning with scalloped edge
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? awning : awning2;
    const ax = x - 8 + (i * (w + 16)) / 8;
    c.beginPath();
    c.moveTo(ax, y - 118); c.lineTo(ax + (w + 16) / 8, y - 118);
    c.lineTo(ax + (w + 16) / 8 + 5, y - 92); c.lineTo(ax + 5, y - 92);
    c.closePath(); c.fill();
    c.beginPath(); c.arc(ax + (w + 16) / 16 + 5, y - 92, (w + 16) / 16, 0, Math.PI); c.fill();
  }
  c.fillStyle = '#fff6e0';
  c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(sign, x + w / 2, y - 128);
  // goods: rows of colourful jars / fruit / cloth
  const r = rng(x * 3 + w);
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 7; i++) {
      c.fillStyle = goods[(i + row * 3) % goods.length];
      const gx = x + 14 + i * ((w - 28) / 6), gy = y - 66 + row * 17;
      if (row === 0) { c.beginPath(); c.arc(gx, gy, 8 + r() * 2.5, 0, 7); c.fill(); }
      else { rr(c, gx - 7, gy - 8, 14, 16, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(gx - 7, gy - 8, 14, 4); }
    }
  }
  lantern(c, x + 16, y - 78, 0.66, '#ffc46b');
  lantern(c, x + w - 16, y - 78, 0.66, '#ff9e7b');
}

function umbrella(c, x, y, s, col, col2) {
  c.strokeStyle = '#2b2b3a'; c.lineWidth = 3 * s;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 44 * s); c.stroke();
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? col : col2;
    c.beginPath();
    c.moveTo(x, y - 74 * s);
    c.arc(x, y - 44 * s, 42 * s, Math.PI + (i * Math.PI) / 6, Math.PI + ((i + 1) * Math.PI) / 6);
    c.closePath(); c.fill();
  }
  c.fillStyle = '#ffd166';
  c.beginPath(); c.arc(x, y - 76 * s, 3.4 * s, 0, 7); c.fill();
}

function market(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#5b7fa6'], [0.5, '#93aec9'], [0.78, '#d9c9a8']]);
  cloud(c, 110, 54, 1.15, '#e8eef4', 0.95);
  cloud(c, 360, 40, 1.3, '#dfe8f0', 0.95);
  cloud(c, 520, 76, 0.9, '#eef3f7', 0.9);
  // back buildings
  const walls = ['#e8b4a0', '#f2d5a0', '#b7c9d9', '#f6e3c5', '#d9a7b8', '#cfe0c3'];
  for (let i = 0; i < 6; i++) {
    house(c, i * 100 + 2, 300, 92, 150 + (i % 3) * 26, walls[i], ['#8c3b54', '#31597f', '#7a4a8c', '#a63d40', '#2e7d6b', '#8a5a33'][i],
      { windows: 2, lit: i === 4 && v ? '#5a6b8c' : '#ffe2a0' });
  }
  lanternString(c, 10, 150, 300, 132, 30, 8, ['#ffb84d', '#ff7b7b', '#7bd3c3', '#ffd166'], 1, v ? 5 : -1);
  lanternString(c, 300, 132, 588, 150, 30, 8, ['#ff8fab', '#ffd166', '#8ecae6', '#ffb84d'], 0);
  // wet street
  const g = c.createLinearGradient(0, 300, 0, 500);
  g.addColorStop(0, '#6b7c93'); g.addColorStop(1, '#43536b');
  c.fillStyle = g; c.fillRect(0, 300, PANEL_W, 200);
  c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 2;
  for (let y = 322; y < 500; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(PANEL_W, y); c.stroke(); }
  for (let x = -40; x < PANEL_W + 40; x += 74) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x - 30, 500); c.stroke(); }
  // puddles with lantern reflections
  for (const [px, py, pw] of [[120, 452, 130], [330, 470, 160], [500, 438, 110], [210, 408, 90]]) {
    c.fillStyle = 'rgba(190,220,245,0.5)';
    c.beginPath(); c.ellipse(px, py, pw / 2, 13, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,200,110,0.65)';
    for (let i = 0; i < 4; i++) { rr(c, px - pw / 3 + i * 16, py - 6 + (i % 2) * 7, 22, 3.4, 1.7); c.fill(); }
  }
  if (!v) { glow(c, 330, 470, 44, 'rgba(255,180,90,0.9)', 0.5); lantern(c, 330, 462, 0.7, '#ffc46b'); }
  stall(c, 26, 392, 158, v ? '#2e7d6b' : '#d64545', '#fff3d6', v ? 'SOUP' : 'NOODLES', ['#e4572e', '#f4b942', '#7fb069', '#d64545']);
  stall(c, 222, 398, 158, '#31597f', '#ffe8ec', 'TEA HOUSE', ['#8ecae6', '#ffd166', '#ff8fab', '#7bd3c3']);
  stall(c, 416, 392, 158, '#7a4a8c', '#ffd166', 'SPICES', ['#e4572e', '#b33a3a', '#f4b942', '#5a9367']);
  crate(c, 196, 438, 0.95, '#a9743f', v ? '#8e5bb5' : '#e4572e');
  crate(c, 386, 446, 0.9, '#96603a', '#7fb069');
  barrel(c, 566, 452, 0.9, v ? '#2e7d6b' : '#7c4a2d');
  person(c, 206, 486, 0.98, '#31597f', '#ffd166');
  umbrella(c, 206, 452, 1, v ? '#7a4a8c' : '#d64545', '#fff3d6');
  person(c, 404, 490, 0.92, '#e4572e', '#1f2a44', '#c68642', '#7bd3c3');
  umbrella(c, 404, 458, 0.92, '#2e7d6b', '#ffd166');
  person(c, 118, 494, 0.8, '#f4b942', '#8c3b54');
  // cat on a crate
  if (!v) {
    c.fillStyle = '#334155';
    c.beginPath(); c.ellipse(452, 424, 17, 10, 0, 0, 7); c.fill();
    c.beginPath(); c.arc(466, 414, 8.5, 0, 7); c.fill();
    c.beginPath(); c.moveTo(460, 408); c.lineTo(461, 399); c.lineTo(466, 406); c.moveTo(468, 406); c.lineTo(472, 399); c.lineTo(473, 408); c.fill();
    c.strokeStyle = '#334155'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(436, 422); c.quadraticCurveTo(424, 410, 430, 398); c.stroke();
    c.fillStyle = '#ffd166';
    c.beginPath(); c.arc(463, 413, 1.6, 0, 7); c.arc(469, 413, 1.6, 0, 7); c.fill();
  }
  // rain
  const r = rng(77);
  c.strokeStyle = 'rgba(220,238,255,0.5)'; c.lineWidth = 1.6; c.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const x = r() * PANEL_W, y = r() * 470;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 13); c.stroke();
  }
}

function fish(c, x, y, s, col, stripe, flip = false) {
  c.save(); c.translate(x, y); if (flip) c.scale(-1, 1);
  c.fillStyle = col;
  c.beginPath(); c.ellipse(0, 0, 24 * s, 12 * s, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-20 * s, 0); c.lineTo(-36 * s, -13 * s); c.lineTo(-36 * s, 13 * s); c.closePath(); c.fill();
  c.fillStyle = stripe;
  c.beginPath(); c.ellipse(2 * s, 0, 6 * s, 11.4 * s, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(-13 * s, 0, 4.4 * s, 9.5 * s, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)';
  c.beginPath(); c.ellipse(6 * s, -5 * s, 12 * s, 4.4 * s, -0.2, 0, 7); c.fill();
  c.fillStyle = '#10233b';
  c.beginPath(); c.arc(14 * s, -3 * s, 3 * s, 0, 7); c.fill();
  c.fillStyle = '#fff';
  c.beginPath(); c.arc(15 * s, -4 * s, 1.2 * s, 0, 7); c.fill();
  c.restore();
}

function coral(c, x, y, s, col, col2) {
  c.strokeStyle = col; c.lineCap = 'round';
  const branch = (bx, by, ang, len, wdt, depth) => {
    if (!depth) { c.fillStyle = col2; c.beginPath(); c.arc(bx, by, wdt * 0.9, 0, 7); c.fill(); return; }
    const nx = bx + Math.cos(ang) * len, ny = by + Math.sin(ang) * len;
    c.lineWidth = wdt;
    c.beginPath(); c.moveTo(bx, by); c.lineTo(nx, ny); c.stroke();
    branch(nx, ny, ang - 0.42, len * 0.74, wdt * 0.72, depth - 1);
    branch(nx, ny, ang + 0.38, len * 0.74, wdt * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 30 * s, 9 * s, 4);
}

function reef(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#2a9db8'], [0.45, '#177e9e'], [1, '#0b4a6e']]);
  // god rays
  c.fillStyle = 'rgba(255,246,200,0.13)';
  for (const x of [60, 190, 330, 470]) {
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 54, 0); c.lineTo(x + 130, 430); c.lineTo(x + 30, 430); c.closePath(); c.fill();
  }
  sparkleField(c, 41, PANEL_W, 430, 90, '#dff6ff');
  hills(c, PANEL_W, 452, 60, '#0e5a7d', 13);
  // sand
  const g = c.createLinearGradient(0, 428, 0, 500);
  g.addColorStop(0, '#f2ddae'); g.addColorStop(1, '#dfc084');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(0, 452);
  c.quadraticCurveTo(150, 428, 300, 448); c.quadraticCurveTo(450, 466, 596, 444);
  c.lineTo(596, 500); c.lineTo(0, 500); c.closePath(); c.fill();
  const r = rng(55);
  c.fillStyle = 'rgba(180,140,80,0.5)';
  for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(r() * PANEL_W, 452 + r() * 44, 1.6 + r() * 2.4, 0, 7); c.fill(); }
  // seaweed
  for (const [x, hgt, col] of [[36, 150, '#2e9e6b'], [70, 110, '#37b57f'], [520, 160, '#2e9e6b'], [556, 118, '#37b57f'], [300, 92, '#2e9e6b']]) {
    c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 478);
    c.bezierCurveTo(x - 16, 478 - hgt * 0.4, x + 16, 478 - hgt * 0.7, x - 4, 478 - hgt);
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 2, 478); c.bezierCurveTo(x - 18, 478 - hgt * 0.4, x + 12, 478 - hgt * 0.7, x - 6, 478 - hgt); c.stroke();
  }
  coral(c, 112, 478, 1.15, v ? '#7a4a8c' : '#ff7b7b', '#ffd166');
  coral(c, 452, 484, 1.3, '#ff9e5e', '#ffe29e');
  coral(c, 238, 488, 0.85, '#ff8fab', '#fff0f5');
  // anemone puffs + shells + starfish
  for (const [x, y, col] of [[170, 472, '#b388eb'], [392, 478, '#7bd3c3'], [70, 486, '#ffb84d']]) {
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); c.stroke();
      c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(x + Math.cos(a) * 21, y + Math.sin(a) * 21, 3.4, 0, 7); c.fill();
    }
  }
  if (!v) star(c, 330, 478, 17, '#ff9e5e');
  star(c, 150, 490, 12, '#e4572e');
  for (const [x, col] of [[210, '#ffe8ec'], [500, '#fff3d6'], [286, '#ffd6e0']]) {
    c.fillStyle = col;
    c.beginPath(); c.arc(x, 490, 13, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(180,120,130,0.6)'; c.lineWidth = 2;
    for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x + i * 6, 478); c.stroke(); }
  }
  // treasure chest
  c.fillStyle = '#7c4a2d'; rr(c, 404, 430, 84, 44, 6); c.fill();
  c.fillStyle = '#96603a';
  c.beginPath(); c.arc(446, 432, 42, Math.PI, 0); c.closePath(); c.fill();
  c.fillStyle = '#ffd166'; c.fillRect(440, 396, 12, 78);
  c.fillStyle = '#f4b942'; c.beginPath(); c.arc(446, 446, 10, 0, 7); c.fill();
  c.fillStyle = '#7c4a2d'; c.beginPath(); c.arc(446, 444, 3.6, 0, 7); c.fill(); c.fillRect(444.4, 444, 3.2, 8);
  for (let i = 0; i < (v ? 3 : 6); i++) {
    c.fillStyle = ['#ff5d8f', '#7bd3c3', '#b388eb'][i % 3];
    star(c, 416 + i * 13, 404 - (i % 2) * 7, 6.5, c.fillStyle);
  }
  // turtle
  const tx = 196, ty = 196;
  c.fillStyle = '#5a9367';
  c.beginPath(); c.ellipse(tx - 52, ty + 22, 26, 11, 0.7, 0, 7); c.fill();
  c.beginPath(); c.ellipse(tx + 44, ty + 26, 26, 11, -0.6, 0, 7); c.fill();
  c.beginPath(); c.arc(tx + 74, ty - 6, 17, 0, 7); c.fill();
  c.fillStyle = '#10233b'; c.beginPath(); c.arc(tx + 80, ty - 10, 3.4, 0, 7); c.fill();
  c.strokeStyle = '#2e5d3a'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(tx + 82, ty + 2, 6, 0.2, 1.7); c.stroke();
  c.fillStyle = '#3f7d4e';
  c.beginPath(); c.ellipse(tx, ty, 66, 42, -0.08, 0, 7); c.fill();
  c.fillStyle = '#67a86b';
  c.beginPath(); c.ellipse(tx - 6, ty - 8, 50, 30, -0.08, 0, 7); c.fill();
  c.strokeStyle = 'rgba(30,70,40,0.65)'; c.lineWidth = 3;
  for (const [dx, dy, rad] of [[-30, -12, 15], [2, -20, 17], [30, -6, 14], [-12, 8, 15], [18, 12, 12]]) {
    if (v && dx === 2) continue;
    c.beginPath(); c.arc(tx + dx, ty + dy, rad, 0, 7); c.stroke();
  }
  // fish school + hero fish
  fish(c, 92, 108, 1.05, '#ff9e5e', v ? '#31597f' : '#fff3d6');
  fish(c, 168, 74, 0.72, '#ffd166', '#e4572e');
  fish(c, 430, 96, 0.9, '#7bd3c3', '#0b4a6e', true);
  fish(c, 502, 150, 0.68, '#ff8fab', '#fff0f5', true);
  fish(c, 330, 300, 0.8, '#b388eb', '#fff3d6');
  fish(c, 96, 300, 0.62, '#8ecae6', '#31597f');
  fish(c, 452, 330, 0.74, '#ffd166', '#e4572e', true);
  fish(c, 196, 356, 0.66, '#ff8fab', '#fff0f5');
  fish(c, 356, 196, 0.58, '#7bd3c3', '#0b4a6e');
  const sr = rng(9);
  for (let i = 0; i < 12; i++) fish(c, 250 + sr() * 300, 40 + sr() * 90, 0.34, '#dff6ff', '#8ecae6', sr() > 0.5);
  // seahorse
  c.save(); c.translate(540, 300); if (v) c.scale(-1, 1);
  c.strokeStyle = '#f4b942'; c.lineWidth = 13; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(22, -18, 8, 12); c.quadraticCurveTo(-4, 38, 16, 44); c.stroke();
  c.fillStyle = '#f4b942';
  c.beginPath(); c.ellipse(6, -52, 15, 11, 0.4, 0, 7); c.fill();
  c.fillRect(16, -56, 16, 7);
  c.fillStyle = '#e4572e';
  c.beginPath(); c.moveTo(-8, -30); c.lineTo(-26, -44); c.lineTo(-20, -18); c.closePath(); c.fill();
  c.fillStyle = '#10233b'; c.beginPath(); c.arc(9, -55, 3, 0, 7); c.fill();
  c.restore();
  // bubbles
  const br = rng(23);
  for (let i = 0; i < (v ? 16 : 26); i++) {
    const x = 40 + br() * 520, y = 30 + br() * 380, rad = 3 + br() * 8;
    c.strokeStyle = 'rgba(230,248,255,0.75)'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(x, y, rad, 0, 7); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.beginPath(); c.arc(x - rad * 0.35, y - rad * 0.35, rad * 0.24, 0, 7); c.fill();
  }
  // jellyfish
  for (const [x, y, col] of [[v ? 432 : 470, 236, '#ff8fab'], [64, 196, '#b388eb']]) {
    glow(c, x, y, 44, 'rgba(255,180,220,0.8)', 0.4);
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, 24, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(x + i * 9, y);
      c.quadraticCurveTo(x + i * 9 + 7, y + 24, x + i * 9 - 3, y + 46);
      c.stroke();
    }
    c.fillStyle = '#10233b';
    c.beginPath(); c.arc(x - 7, y - 9, 2.6, 0, 7); c.arc(x + 7, y - 9, 2.6, 0, 7); c.fill();
  }
  // revision density: rock arch, extra reef life and plankton fill the old
  // empty water (identical on both panels, clear of every difference target)
  c.fillStyle = 'rgba(14,70,96,0.85)';
  c.beginPath(); c.ellipse(16, 300, 34, 130, 0.12, 0, 7); c.fill();
  c.beginPath(); c.ellipse(584, 120, 30, 96, -0.1, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.14)';
  c.beginPath(); c.ellipse(8, 250, 12, 70, 0.12, 0, 7); c.fill();
  coral(c, 58, 492, 0.95, '#ff8fab', '#ffe29e');
  coral(c, 196, 496, 0.62, '#7bd3c3', '#fff6e0');
  coral(c, 566, 494, 0.9, '#b388eb', '#ffd166');
  for (const [x, hgt] of [[150, 84], [262, 66], [408, 78], [492, 60]]) {
    c.strokeStyle = '#37b57f'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 486);
    c.bezierCurveTo(x - 14, 486 - hgt * 0.4, x + 14, 486 - hgt * 0.7, x - 3, 486 - hgt);
    c.stroke();
  }
  fish(c, 268, 258, 0.72, '#ffd166', '#31597f');
  fish(c, 150, 402, 0.64, '#ff9e5e', '#fff3d6', true);
  fish(c, 508, 404, 0.6, '#8ecae6', '#0b4a6e', true);
  fish(c, 386, 150, 0.55, '#ff8fab', '#fff0f5');
  const pr = rng(77);
  for (let i = 0; i < 130; i++) {
    c.globalAlpha = 0.18 + pr() * 0.5;
    c.fillStyle = pr() > 0.6 ? '#dff6ff' : '#ffe9a8';
    c.beginPath(); c.arc(pr() * PANEL_W, pr() * 440, 0.8 + pr() * 1.9, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  grain(c, 303, PANEL_W, PANEL_H, 700);
  foreground(c, 304, PANEL_W, PANEL_H, 'rgba(6,44,64,0.45)');
}

function alpine(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#8ecae6'], [0.55, '#cfe8f7'], [0.8, '#ffe8d6']]);
  const sunX = 516, sunY = 66;
  glow(c, sunX, sunY, 92, 'rgba(255,230,160,0.95)', 0.8);
  c.fillStyle = '#ffd166'; c.beginPath(); c.arc(sunX, sunY, 30, 0, 7); c.fill();
  c.fillStyle = '#ffe29e'; c.beginPath(); c.arc(sunX, sunY, v ? 14 : 23, 0, 7); c.fill();
  cloud(c, 120, 60, 0.95, '#ffffff', 0.95);
  cloud(c, 330, 44, 0.75, '#ffffff', 0.9);
  // mountains
  const peak = (x, w, hgt, col) => {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x, 330); c.lineTo(x + w / 2, 330 - hgt); c.lineTo(x + w, 330); c.closePath(); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.moveTo(x + w / 2 - w * 0.16, 330 - hgt * 0.68);
    c.lineTo(x + w / 2, 330 - hgt);
    c.lineTo(x + w / 2 + w * 0.16, 330 - hgt * 0.68);
    c.lineTo(x + w / 2 + w * 0.07, 330 - hgt * 0.6);
    c.lineTo(x + w / 2, 330 - hgt * 0.66);
    c.lineTo(x + w / 2 - w * 0.07, 330 - hgt * 0.58);
    c.closePath(); c.fill();
  };
  peak(-40, 300, 238, '#7d9bbd');
  peak(180, 320, 272, '#6888ad');
  peak(400, 280, 214, '#7d9bbd');
  hills(c, PANEL_W, 356, 42, '#eaf4fb', 17);
  // ski lift
  c.strokeStyle = '#334155'; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(-6, 128); c.quadraticCurveTo(300, 176, 602, 108); c.stroke();
  c.beginPath(); c.moveTo(-6, 140); c.quadraticCurveTo(300, 188, 602, 120); c.stroke();
  const cabin = (t, col) => {
    const x = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * 300 + t * t * 602;
    const y = (1 - t) * (1 - t) * 128 + 2 * (1 - t) * t * 176 + t * t * 108;
    c.strokeStyle = '#334155'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 20); c.stroke();
    c.fillStyle = col; rr(c, x - 24, y + 20, 48, 38, 8); c.fill();
    c.fillStyle = '#dff2ff'; rr(c, x - 18, y + 27, 36, 18, 4); c.fill();
    c.fillStyle = '#334155'; c.fillRect(x - 2, y + 27, 4, 18);
    person(c, x - 8, y + 52, 0.34, '#d64545', '#ffd166');
  };
  cabin(0.22, '#d64545');
  cabin(0.52, v ? '#2e7d6b' : '#f4b942');
  cabin(0.82, '#31597f');
  // snow ground
  const g = c.createLinearGradient(0, 340, 0, 500);
  g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfe4f5');
  c.fillStyle = g; c.fillRect(0, 344, PANEL_W, 156);
  c.fillStyle = 'rgba(150,190,225,0.35)';
  for (const [x, y, w] of [[90, 420, 150], [330, 462, 190], [500, 408, 130]]) {
    c.beginPath(); c.ellipse(x, y, w / 2, 12, 0, 0, 7); c.fill();
  }
  // chalets with snowy roofs + chimney smoke
  const chalet = (x, y, w, h, wall, roof, smokeN) => {
    house(c, x, y, w, h, wall, roof, { windows: 2, lit: '#ffd98a' });
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.moveTo(x - 9, y - h); c.lineTo(x + w / 2, y - h - h * 0.52 - 5); c.lineTo(x + w + 9, y - h);
    c.lineTo(x + w - 4, y - h + 3); c.lineTo(x + w / 2, y - h - h * 0.52 + 8); c.lineTo(x + 4, y - h + 3);
    c.closePath(); c.fill();
    for (const wx of [x + 14, x + w - 32]) {
      glow(c, wx + 9, y - 52, 24, 'rgba(255,205,110,0.85)', 0.35);
      c.fillStyle = '#ffd98a'; rr(c, wx, y - 63, 18, 22, 3); c.fill();
      c.strokeStyle = 'rgba(70,40,20,0.8)'; c.lineWidth = 2; rr(c, wx, y - 63, 18, 22, 3); c.stroke();
      c.beginPath(); c.moveTo(wx + 9, y - 63); c.lineTo(wx + 9, y - 41); c.stroke();
    }
    c.fillStyle = '#8a5a44'; c.fillRect(x + w - 26, y - h - h * 0.44, 13, 30);
    for (let i = 0; i < smokeN; i++) {
      c.globalAlpha = 0.75 - i * 0.13;
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(x + w - 19 + i * 9, y - h - h * 0.44 - 12 - i * 15, 7 + i * 3.4, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  };
  chalet(36, 404, 104, 86, '#a9743f', '#6e4525', v ? 2 : 4);
  chalet(196, 412, 118, 98, '#96603a', '#5b3a22', 4);
  chalet(372, 404, 104, 84, '#b07a45', '#6e4525', 3);
  chalet(498, 412, 88, 78, '#a9743f', '#5b3a22', 3);
  for (const [x, y, s] of [[24, 452, 1.15], [164, 440, 0.95], [344, 448, 1.05], [486, 442, 0.9], [578, 456, 1.1], [120, 478, 0.8], [430, 482, 0.85]]) {
    pine(c, x, y, s, '#1d5c3f', '#5b3a22', !(v && x === 344));
  }
  flagPole(c, 318, 470, 86, '#d64545', v ? 'moon' : 'star');
  // snowman
  const sx = 252, sy = 478;
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(sx, sy - 16, 24, 0, 7); c.fill();
  c.beginPath(); c.arc(sx, sy - 52, 17, 0, 7); c.fill();
  c.beginPath(); c.arc(sx, sy - 80, 12.5, 0, 7); c.fill();
  c.strokeStyle = 'rgba(150,190,225,0.8)'; c.lineWidth = 2;
  c.beginPath(); c.arc(sx, sy - 16, 24, 0, 7); c.stroke();
  c.fillStyle = v ? '#2e7d6b' : '#d64545';
  rr(c, sx - 14, sy - 70, 28, 9, 4); c.fill();
  c.fillRect(sx + 6, sy - 64, 9, 24);
  c.fillStyle = '#334155';
  c.fillRect(sx - 13, sy - 96, 26, 5);
  c.fillRect(sx - 9, sy - 110, 18, 15);
  c.fillStyle = '#e4572e';
  c.beginPath(); c.moveTo(sx, sy - 81); c.lineTo(sx + 17, sy - 78); c.lineTo(sx, sy - 76); c.closePath(); c.fill();
  c.fillStyle = '#1f2a44';
  c.beginPath(); c.arc(sx - 4.5, sy - 84, 1.9, 0, 7); c.arc(sx + 4.5, sy - 84, 1.9, 0, 7); c.fill();
  c.beginPath(); c.arc(sx, sy - 52, 2.6, 0, 7); c.arc(sx, sy - 42, 2.6, 0, 7); c.arc(sx, sy - 20, 2.6, 0, 7); c.fill();
  c.strokeStyle = '#6e4525'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(sx - 15, sy - 56); c.lineTo(sx - 36, sy - 74); c.stroke();
  c.beginPath(); c.moveTo(sx + 15, sy - 56); c.lineTo(sx + 34, sy - 70); c.stroke();
  // sled + skiers + lanterns
  if (!v) {
    c.strokeStyle = '#a63d40'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(120, 486); c.lineTo(176, 486); c.quadraticCurveTo(190, 486, 188, 474); c.stroke();
    c.fillStyle = '#c65d3b'; rr(c, 126, 472, 52, 9, 4); c.fill();
    c.fillStyle = '#8a5a33'; c.fillRect(134, 480, 6, 7); c.fillRect(164, 480, 6, 7);
  }
  person(c, 548, 486, 0.9, v ? '#e4572e' : '#31597f', '#d64545');
  if (v) { c.fillStyle = '#5a6b8c'; rr(c, 277, 330, 18, 22, 3); c.fill(); }
  c.strokeStyle = '#d64545'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(524, 490); c.lineTo(576, 490); c.stroke();
  person(c, 66, 492, 0.82, '#7a4a8c', '#ffd166', '#c68642', '#ff8fab');
  lantern(c, 180, 452, 0.85, '#ffc46b');
  lantern(c, 466, 456, 0.85, '#ff9e7b');
  // falling snow
  const r = rng(63);
  c.fillStyle = '#ffffff';
  for (let i = 0; i < 110; i++) {
    c.globalAlpha = 0.5 + r() * 0.5;
    c.beginPath(); c.arc(r() * PANEL_W, r() * PANEL_H, 1.4 + r() * 2.6, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  bird(c, 150, 96, 0.85, '#334155'); bird(c, 196, 78, 0.65, '#334155');
}

export const LEVELS_A = [
  {
    id: 'harbor', name: 'Lantern Harbor', sub: 'Dusk on the water', time: 150, paint: harbor,
    diffs: [
      D(502, 68, 38, 'The moon turned crescent'),
      D(192, 168, 34, 'A lantern went dark'),
      D(362, 112, 30, 'A gull flew away'),
      D(135, 248, 34, 'The tea sign now says FISH'),
      D(160, 326, 32, 'The sail flag is gone'),
      D(445, 316, 36, 'Bakery windows went dark'),
      D(471, 444, 32, 'Oranges became grapes'),
    ],
  },
  {
    id: 'market', name: 'Rainy Market', sub: 'Noodles, tea and puddles', time: 165, paint: market,
    diffs: [
      D(442, 196, 38, 'A string lantern is missing'),
      D(446, 168, 36, 'A window went dark'),
      D(105, 282, 44, 'The noodle awning changed colour and name'),
      D(330, 460, 38, 'The puddle lantern vanished'),
      D(215, 440, 36, 'Oranges became grapes'),
      D(206, 412, 44, 'The umbrella turned purple'),
      D(452, 414, 36, 'The cat slipped away'),
      D(566, 452, 36, 'The barrel turned green'),
    ],
  },
  {
    id: 'reef', name: 'Coral Reef Cove', sub: 'A turtle, a chest, a seahorse', time: 165, paint: reef,
    diffs: [
      D(92, 108, 42, 'The hero fish lost its cream stripe'),
      D(198, 176, 40, 'A shell pattern vanished from the turtle'),
      D(446, 402, 40, 'Gems spilled from the chest'),
      D(112, 440, 44, 'The coral turned purple'),
      D(330, 468, 30, 'The starfish is gone'),
      D(540, 292, 42, 'The seahorse turned around'),
      D(300, 120, 52, 'Half the bubbles popped'),
      D(470, 248, 40, 'The jellyfish drifted'),
    ],
  },
  {
    id: 'alpine', name: 'Alpine Village', sub: 'Snow, lifts and a snowman', time: 180, paint: alpine,
    diffs: [
      D(300, 196, 44, 'The middle lift cabin changed colour'),
      D(121, 300, 40, 'Chimney smoke thinned out'),
      D(344, 398, 42, 'A pine lost its snow'),
      D(318, 396, 36, 'The flag emblem became a moon'),
      D(252, 410, 42, 'The snowman scarf turned green'),
      D(152, 480, 40, 'The sled is gone'),
      D(516, 66, 40, 'The sun shrank'),
      D(286, 341, 34, 'A chalet window went dark'),
      D(548, 448, 40, 'The skier changed coat'),
    ],
  },
];

// ---- second half of the tour: desert, neon street, autumn camp, skyport ----

function camel(c, x, y, s, blanket = '#d64545', saddle = '#f4b942') {
  c.fillStyle = 'rgba(120,70,20,0.25)';
  c.beginPath(); c.ellipse(x, y + 4, 52 * s, 8 * s, 0, 0, 7); c.fill();
  c.strokeStyle = '#c68b4e'; c.lineWidth = 9 * s; c.lineCap = 'round';
  for (const dx of [-34, -20, 24, 38]) {
    c.beginPath(); c.moveTo(x + dx * s, y - 44 * s); c.lineTo(x + dx * s + (dx < 0 ? -3 : 3) * s, y); c.stroke();
  }
  c.fillStyle = '#d9a05b';
  c.beginPath(); c.ellipse(x, y - 58 * s, 48 * s, 24 * s, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(x - 8 * s, y - 82 * s, 20 * s, 16 * s, 0, 0, 7); c.fill();
  c.strokeStyle = '#d9a05b'; c.lineWidth = 15 * s;
  c.beginPath(); c.moveTo(x + 40 * s, y - 66 * s); c.quadraticCurveTo(x + 62 * s, y - 92 * s, x + 66 * s, y - 112 * s); c.stroke();
  c.fillStyle = '#d9a05b';
  c.beginPath(); c.ellipse(x + 74 * s, y - 114 * s, 16 * s, 10 * s, 0.25, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x + 60 * s, y - 122 * s); c.lineTo(x + 64 * s, y - 134 * s); c.lineTo(x + 69 * s, y - 121 * s); c.closePath(); c.fill();
  c.fillStyle = '#3a2a18';
  c.beginPath(); c.arc(x + 72 * s, y - 117 * s, 2.6 * s, 0, 7); c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 3 * s;
  c.beginPath(); c.moveTo(x + 84 * s, y - 108 * s); c.quadraticCurveTo(x + 78 * s, y - 103 * s, x + 72 * s, y - 106 * s); c.stroke();
  c.strokeStyle = '#b57e42'; c.lineWidth = 5 * s;
  c.beginPath(); c.moveTo(x - 47 * s, y - 66 * s); c.quadraticCurveTo(x - 58 * s, y - 44 * s, x - 52 * s, y - 26 * s); c.stroke();
  // patterned blanket + saddle + tassels
  c.fillStyle = blanket;
  rr(c, x - 30 * s, y - 88 * s, 46 * s, 34 * s, 6 * s); c.fill();
  c.fillStyle = saddle;
  for (let i = 0; i < 4; i++) star(c, x + (-20 + i * 12) * s, y - 72 * s, 4.6 * s, saddle);
  c.strokeStyle = saddle; c.lineWidth = 3 * s;
  for (let i = 0; i < 6; i++) {
    c.beginPath(); c.moveTo(x + (-27 + i * 8.4) * s, y - 55 * s); c.lineTo(x + (-27 + i * 8.4) * s, y - 46 * s); c.stroke();
  }
  c.fillStyle = '#7c4a2d'; rr(c, x - 16 * s, y - 98 * s, 26 * s, 13 * s, 5 * s); c.fill();
}

function palm(c, x, y, s, dates = true) {
  c.strokeStyle = '#8a5a33'; c.lineWidth = 10 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10 * s, y - 70 * s, x + 26 * s, y - 118 * s); c.stroke();
  c.strokeStyle = 'rgba(90,55,25,0.6)'; c.lineWidth = 3 * s;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    c.beginPath(); c.moveTo(x + 22 * s * t * t, y - 118 * s * t); c.lineTo(x + 22 * s * t * t + 9 * s, y - 118 * s * t - 3 * s); c.stroke();
  }
  const tx = x + 26 * s, ty = y - 118 * s;
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * (0.08 + i * 0.12);
    c.strokeStyle = i % 2 ? '#2e9e6b' : '#37b57f'; c.lineWidth = 6.5 * s;
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 44 * s - 8 * s, tx + Math.cos(a) * 78 * s, ty - Math.sin(a) * 30 * s + 22 * s);
    c.stroke();
  }
  if (dates) {
    for (const dx of [-13, 12]) {
      for (let i = 0; i < 7; i++) {
        c.fillStyle = i % 2 ? '#e4572e' : '#f4b942';
        c.beginPath(); c.arc(tx + dx * s + (i % 3 - 1) * 6 * s, ty + (12 + Math.floor(i / 3) * 9) * s, 4.6 * s, 0, 7); c.fill();
      }
    }
  }
}

function tent(c, x, y, w, h, col, stripe) {
  c.fillStyle = 'rgba(120,70,20,0.25)';
  c.beginPath(); c.ellipse(x + w / 2, y + 4, w * 0.56, 8, 0, 0, 7); c.fill();
  c.fillStyle = col;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + w / 2, y - h); c.lineTo(x + w, y); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.2)';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + w / 2, y - h); c.lineTo(x + w / 2, y); c.closePath(); c.fill();
  c.fillStyle = stripe;
  c.beginPath();
  c.moveTo(x + w * 0.22, y - h * 0.44); c.lineTo(x + w * 0.78, y - h * 0.44);
  c.lineTo(x + w * 0.86, y - h * 0.3); c.lineTo(x + w * 0.14, y - h * 0.3);
  c.closePath(); c.fill();
  c.fillStyle = '#4a2f18';
  c.beginPath(); c.moveTo(x + w / 2 - 17, y); c.lineTo(x + w / 2, y - h * 0.52); c.lineTo(x + w / 2 + 17, y); c.closePath(); c.fill();
  glow(c, x + w / 2, y - h * 0.2, 30, 'rgba(255,200,110,0.9)', 0.45);
  c.fillStyle = '#ffd98a';
  c.beginPath(); c.moveTo(x + w / 2 - 9, y); c.lineTo(x + w / 2, y - h * 0.4); c.lineTo(x + w / 2 + 9, y); c.closePath(); c.fill();
  c.strokeStyle = '#6e4525'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x + w / 2, y - h); c.lineTo(x + w / 2, y - h - 20); c.stroke();
}

function desert(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#2b2a63'], [0.45, '#8c4a7d'], [0.72, '#e07a5f'], [0.88, '#f2cc8f']]);
  stars(c, 19, PANEL_W, 170, 60);
  const sunX = 110, sunY = 118;
  glow(c, sunX, sunY, 120, 'rgba(255,190,110,0.95)', 0.85);
  if (!v) {
    c.strokeStyle = 'rgba(255,210,140,0.85)'; c.lineWidth = 5; c.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.beginPath();
      c.moveTo(sunX + Math.cos(a) * 52, sunY + Math.sin(a) * 52);
      c.lineTo(sunX + Math.cos(a) * 68, sunY + Math.sin(a) * 68);
      c.stroke();
    }
  }
  c.fillStyle = '#ffb84d'; c.beginPath(); c.arc(sunX, sunY, 44, 0, 7); c.fill();
  c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(sunX, sunY, 35, 0, 7); c.fill();
  cloud(c, 360, 66, 0.85, '#7a4a7d', 0.8);
  cloud(c, 520, 110, 0.65, '#8c557f', 0.75);
  bird(c, 300, 104, 0.9, '#2b2a44'); bird(c, 348, 84, 0.7, '#2b2a44');
  if (!v) bird(c, 428, 122, 0.95, '#2b2a44');
  // dunes
  const dune = (base, amp, col, seed) => {
    const r = rng(seed);
    c.fillStyle = col;
    c.beginPath(); c.moveTo(0, base);
    let x = 0;
    while (x < PANEL_W) {
      const nx = x + 130 + r() * 120;
      c.quadraticCurveTo(x + 70, base - amp * (0.5 + r()), nx, base - amp * r() * 0.4);
      x = nx;
    }
    c.lineTo(PANEL_W, 500); c.lineTo(0, 500); c.closePath(); c.fill();
  };
  dune(330, 74, '#d99a5b', 3);
  camel(c, 452, 348, 0.34, '#8c4a6e', '#ffd166');
  camel(c, 512, 356, 0.28, '#31597f', '#ffd166');
  tent(c, 352, 352, 74, 54, '#e8d3ae', '#b5533c');
  bird(c, 238, 168, 0.8, '#2b2a44'); bird(c, 282, 150, 0.62, '#2b2a44'); bird(c, 196, 186, 0.66, '#2b2a44');
  dune(392, 58, '#e8b06e', 5);
  dune(462, 44, '#f2cc8f', 8);
  c.strokeStyle = 'rgba(160,100,40,0.35)'; c.lineWidth = 2.4;
  const r = rng(29);
  for (let i = 0; i < 26; i++) {
    const x = r() * 540, y = 380 + r() * 108;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 6, x + 46, y); c.stroke();
  }
  // oasis
  c.fillStyle = '#3a9db8';
  c.beginPath(); c.ellipse(478, 468, v ? 58 : 96, v ? 15 : 24, 0, 0, 7); c.fill();
  c.fillStyle = '#7bd3e8';
  c.beginPath(); c.ellipse(462, 462, 62, 14, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,240,200,0.75)';
  for (let i = 0; i < 5; i++) { rr(c, 420 + i * 22, 460 + (i % 2) * 9, 26, 3.4, 1.7); c.fill(); }
  palm(c, 528, 462, 1.05, !v);
  palm(c, 404, 470, 0.78, true);
  tent(c, 52, 448, 168, 128, '#f2e3c9', v ? '#2e7d6b' : '#d64545');
  flagPole(c, 136, 302, 34, '#ffd166', 'sun');
  tent(c, 238, 430, 128, 98, '#e8d3ae', '#31597f');
  camel(c, 330, 486, 0.92, v ? '#7a4a8c' : '#d64545');
  camel(c, 168, 494, 0.72, '#2e7d6b', '#ffd166');
  // cactus with flower
  const cx = 566, cy = 420;
  c.strokeStyle = '#2e8b57'; c.lineCap = 'round';
  c.lineWidth = 17;
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy - 74); c.stroke();
  c.lineWidth = 12;
  c.beginPath(); c.moveTo(cx - 4, cy - 42); c.quadraticCurveTo(cx - 30, cy - 42, cx - 30, cy - 66); c.stroke();
  c.beginPath(); c.moveTo(cx + 4, cy - 54); c.quadraticCurveTo(cx + 28, cy - 54, cx + 28, cy - 80); c.stroke();
  if (!v) flower(c, cx, cy - 62, 0.9, '#ff8fab', '#ffd166');
  // pots, crates, lanterns, people
  for (const [x, y, col] of [[96, 472, v ? '#31597f' : '#b5533c'], [126, 480, '#c97b4a'], [452, 428, '#b5533c']]) {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(x, y, 15, 18, 0, 0, 7); c.fill();
    c.fillRect(x - 8, y - 24, 16, 9);
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(x - 8, y - 24, 16, 3.4);
    c.strokeStyle = '#ffd166'; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(x, y - 2, 15, 6, 0, 0.2, Math.PI - 0.2); c.stroke();
  }
  crate(c, 258, 452, 0.9, '#a9743f', '#f4b942');
  lanternString(c, 120, 322, 330, 338, 22, 6, ['#ffb84d', '#ff7b7b', '#ffd166'], 0, v ? 2 : -1);
  person(c, 222, 492, 0.9, '#31597f', '#fff3d6', '#c68642', '#d64545');
  person(c, 432, 494, 0.84, '#d64545', '#f2cc8f');
  sparkleField(c, 37, PANEL_W, 300, 22, '#ffe9a8');
}

function neonSign(c, x, y, w, h, text, col, vertical = false) {
  glow(c, x + w / 2, y + h / 2, Math.max(w, h) * 0.85, col, 0.4);
  c.fillStyle = 'rgba(10,12,34,0.92)';
  rr(c, x, y, w, h, 8); c.fill();
  c.strokeStyle = col; c.lineWidth = 3;
  rr(c, x, y, w, h, 8); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.2;
  rr(c, x + 3.5, y + 3.5, w - 7, h - 7, 6); c.stroke();
  c.fillStyle = '#ffffff';
  c.shadowColor = col; c.shadowBlur = 13;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  if (vertical) {
    c.font = 'bold 21px Georgia, serif';
    [...text].forEach((ch, i) => c.fillText(ch, x + w / 2, y + 24 + i * 25));
  } else {
    c.font = `bold ${Math.min(24, (w / Math.max(4, text.length)) * 1.7)}px Georgia, serif`;
    c.fillText(text, x + w / 2, y + h / 2 + 1);
  }
  c.shadowBlur = 0;
}

function neon(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#0d1233'], [0.6, '#1d2452'], [1, '#33204f']]);
  stars(c, 43, PANEL_W, 150, 46);
  moon(c, 546, 52, 22, '#ffeec2', false);
  // tower blocks with lit windows
  const r = rng(71);
  for (let bx = 0; bx < 6; bx++) {
    const bw = 104, bh = 250 + (bx % 3) * 44, x = bx * 100 - 4;
    c.fillStyle = ['#232a52', '#1c2247', '#2a2150'][bx % 3];
    c.fillRect(x, 330 - bh, bw, bh);
    for (let wy = 330 - bh + 16; wy < 312; wy += 27) {
      for (let wx = x + 12; wx < x + bw - 16; wx += 26) {
        const lit = r() > 0.42;
        c.fillStyle = lit ? ['#ffd98a', '#8ecae6', '#ff8fab'][Math.floor(r() * 3)] : 'rgba(90,110,160,0.4)';
        c.globalAlpha = lit ? 0.95 : 0.7;
        rr(c, wx, wy, 15, 18, 2); c.fill();
      }
    }
    c.globalAlpha = 1;
  }
  neonSign(c, 26, 92, 128, 46, v ? 'RAMEN' : 'NOODLE', '#ff5d8f');
  neonSign(c, 196, 66, 44, 150, 'ARCADE', '#37e0c8', true);
  neonSign(c, 286, 104, 132, 46, 'KARAOKE', '#b388eb');
  neonSign(c, 452, 128, 118, 44, v ? 'HOTEL' : 'CAFE 24H', '#ffd166');
  neonSign(c, 66, 196, 104, 40, v ? 'PRIZES' : 'GAMES', v ? '#ffd166' : '#4cc9f0');
  // street
  const g = c.createLinearGradient(0, 330, 0, 500);
  g.addColorStop(0, '#2a2f57'); g.addColorStop(1, '#171b3d');
  c.fillStyle = g; c.fillRect(0, 330, PANEL_W, 170);
  for (const [x, col] of [[90, '#ff5d8f'], [218, '#37e0c8'], [352, '#b388eb'], [510, '#ffd166']]) {
    c.globalAlpha = 0.3; c.fillStyle = col;
    c.beginPath(); c.ellipse(x, 452, 58, 15, 0, 0, 7); c.fill();
    c.globalAlpha = 0.5;
    for (let i = 0; i < 4; i++) { rr(c, x - 34 + i * 8, 396 + i * 24, 68 - i * 12, 4.4, 2.2); c.fill(); }
    c.globalAlpha = 1;
  }
  lanternString(c, 6, 262, 300, 244, 26, 8, ['#ff5d8f', '#ffd166', '#37e0c8', '#b388eb'], 0, v ? 4 : -1);
  lanternString(c, 300, 244, 592, 262, 26, 8, ['#4cc9f0', '#ff8fab', '#ffd166', '#7bd3c3'], 2);
  stall(c, 20, 438, 150, '#33204f', v ? '#37e0c8' : '#ff5d8f', 'TAKOYAKI', ['#ffb84d', '#ff8fab', '#7bd3c3', '#ffd166']);
  stall(c, 424, 438, 150, '#1d3557', '#37e0c8', v ? 'MILK TEA' : 'BUBBLE TEA', ['#b388eb', '#ff8fab', '#8ecae6', '#ffd166']);
  // arcade cabinet
  const ax = 238, ay = 452;
  c.fillStyle = '#232a52'; rr(c, ax, ay - 118, 76, 118, 8); c.fill();
  c.strokeStyle = '#37e0c8'; c.lineWidth = 3; rr(c, ax, ay - 118, 76, 118, 8); c.stroke();
  c.fillStyle = v ? '#123a5c' : '#3a1450'; rr(c, ax + 10, ay - 104, 56, 52, 5); c.fill();
  if (!v) {
    star(c, ax + 38, ay - 80, 15, '#ffd166');
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.arc(ax + 22, ay - 64, 5, 0, 7); c.fill();
    c.fillStyle = '#37e0c8'; c.beginPath(); c.arc(ax + 54, ay - 94, 5, 0, 7); c.fill();
  } else {
    c.fillStyle = '#4cc9f0';
    for (let i = 0; i < 3; i++) c.fillRect(ax + 16, ay - 96 + i * 14, 44 - i * 9, 6);
  }
  c.fillStyle = '#171b3d'; rr(c, ax + 8, ay - 42, 60, 16, 4); c.fill();
  for (let i = 0; i < 4; i++) {
    c.fillStyle = ['#ff5d8f', '#ffd166', '#37e0c8', '#b388eb'][i];
    c.beginPath(); c.arc(ax + 20 + i * 13, ay - 34, 4.6, 0, 7); c.fill();
  }
  // vending machine
  const vx = 336, vy = 452;
  c.fillStyle = '#a63d40'; rr(c, vx, vy - 112, 62, 112, 7); c.fill();
  c.fillStyle = '#dff2ff'; rr(c, vx + 8, vy - 102, 34, 76, 4); c.fill();
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 3; i++) {
      c.fillStyle = ['#ff5d8f', '#ffd166', '#37e0c8'][(i + row) % 3];
      if (v && row === 1 && i === 1) c.fillStyle = '#334155';
      rr(c, vx + 12 + i * 10, vy - 96 + row * 25, 7.5, 17, 2); c.fill();
    }
  }
  c.fillStyle = '#171b3d'; rr(c, vx + 8, vy - 20, 34, 13, 3); c.fill();
  glow(c, vx + 31, vy - 64, 52, 'rgba(160,220,255,0.9)', 0.35);
  signPost(c, 196, 470, 0.95, 'EAT', '#8a5a33', v);
  person(c, 206, 492, 0.95, '#ff5d8f', '#ffd166', '#f2c49b', '#37e0c8');
  person(c, 402, 494, 0.9, '#37b57f', '#1f2a44', '#c68642');
  person(c, 96, 494, 0.82, '#b388eb', '#ffe8ec');
  if (!v) {
    c.fillStyle = '#f4f1ea';
    c.beginPath(); c.ellipse(500, 472, 16, 9.5, 0, 0, 7); c.fill();
    c.beginPath(); c.arc(514, 463, 8, 0, 7); c.fill();
    c.beginPath(); c.moveTo(508, 457); c.lineTo(509, 449); c.lineTo(514, 455); c.moveTo(516, 455); c.lineTo(520, 449); c.lineTo(521, 457); c.fill();
    c.strokeStyle = '#f4f1ea'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(485, 470); c.quadraticCurveTo(474, 458, 480, 446); c.stroke();
    c.fillStyle = '#334155';
    c.beginPath(); c.arc(511, 462, 1.5, 0, 7); c.arc(517, 462, 1.5, 0, 7); c.fill();
  }
  sparkleField(c, 47, PANEL_W, 500, 30, '#ffe9a8');
}

function fox(c, x, y, s) {
  c.fillStyle = 'rgba(0,0,0,0.2)';
  c.beginPath(); c.ellipse(x, y + 3, 34 * s, 6 * s, 0, 0, 7); c.fill();
  c.fillStyle = '#e07a3f';
  c.beginPath(); c.ellipse(x, y - 20 * s, 32 * s, 17 * s, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(x + 34 * s, y - 34 * s, 15 * s, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x + 24 * s, y - 44 * s); c.lineTo(x + 26 * s, y - 60 * s); c.lineTo(x + 34 * s, y - 47 * s); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x + 38 * s, y - 47 * s); c.lineTo(x + 44 * s, y - 61 * s); c.lineTo(x + 48 * s, y - 44 * s); c.closePath(); c.fill();
  c.fillStyle = '#fff3e0';
  c.beginPath(); c.ellipse(x + 42 * s, y - 28 * s, 11 * s, 8 * s, 0.3, 0, 7); c.fill();
  c.fillStyle = '#2b2118';
  c.beginPath(); c.arc(x + 51 * s, y - 30 * s, 3.2 * s, 0, 7); c.fill();
  c.beginPath(); c.arc(x + 36 * s, y - 37 * s, 2.6 * s, 0, 7); c.fill();
  c.strokeStyle = '#e07a3f'; c.lineWidth = 15 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 28 * s, y - 26 * s); c.quadraticCurveTo(x - 56 * s, y - 34 * s, x - 62 * s, y - 12 * s); c.stroke();
  c.strokeStyle = '#fff3e0'; c.lineWidth = 13 * s;
  c.beginPath(); c.moveTo(x - 58 * s, y - 20 * s); c.quadraticCurveTo(x - 62 * s, y - 14 * s, x - 62 * s, y - 10 * s); c.stroke();
  c.strokeStyle = '#c45f28'; c.lineWidth = 7 * s;
  for (const dx of [-20, -8, 16, 26]) {
    c.beginPath(); c.moveTo(x + dx * s, y - 14 * s); c.lineTo(x + dx * s, y); c.stroke();
  }
}

function autumn(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#2c2a55'], [0.5, '#7a4a6e'], [0.8, '#e08a5f']]);
  stars(c, 53, PANEL_W, 190, 66);
  moon(c, 84, 64, 27, '#ffeec2', v === 1, '#35305e');
  cloud(c, 300, 54, 0.9, '#4a3a68', 0.85);
  cloud(c, 500, 92, 0.7, '#5d4474', 0.8);
  hills(c, PANEL_W, 348, 70, '#4a2f4a', 23);
  for (const [x, y, sc] of [[232, 356, 0.9], [300, 362, 1.05], [392, 358, 0.85], [118, 360, 0.8]]) pine(c, x, y, sc, '#33243e');
  sparkleField(c, 83, PANEL_W, 380, 42, '#ffe9a8');
  const autumnCols = ['#e07a3f', '#d64545', '#f4b942', '#c65d3b'];
  roundTree(c, 60, 386, 1.25, autumnCols);
  roundTree(c, 168, 368, 1.0, ['#f4b942', '#e07a3f', '#d64545']);
  roundTree(c, 470, 374, 1.15, v ? ['#7fb069', '#5a9367', '#a7c957'] : autumnCols);
  roundTree(c, 562, 392, 1.3, ['#c65d3b', '#f4b942', '#e07a3f']);
  pine(c, 262, 382, 1.25, '#1d4a3a');
  pine(c, 356, 376, 1.05, '#1d4a3a');
  // owl on a branch
  c.strokeStyle = '#5b3a22'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(96, 252); c.quadraticCurveTo(150, 240, 196, 250); c.stroke();
  const ox = 150, oy = 218;
  c.fillStyle = '#8a5a44';
  c.beginPath(); c.ellipse(ox, oy, 21, 27, 0, 0, 7); c.fill();
  c.fillStyle = '#e8d3ae';
  c.beginPath(); c.ellipse(ox, oy + 8, 13, 17, 0, 0, 7); c.fill();
  c.fillStyle = '#8a5a44';
  c.beginPath(); c.moveTo(ox - 17, oy - 20); c.lineTo(ox - 12, oy - 34); c.lineTo(ox - 4, oy - 23); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(ox + 17, oy - 20); c.lineTo(ox + 12, oy - 34); c.lineTo(ox + 4, oy - 23); c.closePath(); c.fill();
  c.fillStyle = '#fff6e0';
  c.beginPath(); c.arc(ox - 8, oy - 12, 8.5, 0, 7); c.arc(ox + 8, oy - 12, 8.5, 0, 7); c.fill();
  if (v) {
    c.strokeStyle = '#2b2118'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(ox - 13, oy - 12); c.quadraticCurveTo(ox - 8, oy - 8, ox - 3, oy - 12); c.stroke();
    c.beginPath(); c.moveTo(ox + 3, oy - 12); c.quadraticCurveTo(ox + 8, oy - 8, ox + 13, oy - 12); c.stroke();
  } else {
    c.fillStyle = '#2b2118';
    c.beginPath(); c.arc(ox - 8, oy - 12, 3.6, 0, 7); c.arc(ox + 8, oy - 12, 3.6, 0, 7); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(ox - 9.4, oy - 13.6, 1.3, 0, 7); c.arc(ox + 6.6, oy - 13.6, 1.3, 0, 7); c.fill();
  }
  c.fillStyle = '#f4b942';
  c.beginPath(); c.moveTo(ox - 4, oy - 4); c.lineTo(ox + 4, oy - 4); c.lineTo(ox, oy + 3); c.closePath(); c.fill();
  // ground + leaf litter
  const g = c.createLinearGradient(0, 356, 0, 500);
  g.addColorStop(0, '#6e4525'); g.addColorStop(1, '#452a18');
  c.fillStyle = g; c.fillRect(0, 356, PANEL_W, 144);
  const r = rng(59);
  for (let i = 0; i < 150; i++) {
    c.fillStyle = autumnCols[i % 4];
    c.globalAlpha = 0.5 + r() * 0.5;
    c.beginPath(); c.ellipse(r() * PANEL_W, 366 + r() * 128, 5 + r() * 6, 2.6 + r() * 3, r() * 3, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  // falling leaves
  for (let i = 0; i < 34; i++) {
    c.fillStyle = autumnCols[i % 4];
    c.globalAlpha = 0.75;
    c.beginPath(); c.ellipse(r() * PANEL_W, 120 + r() * 300, 6, 3.4, r() * 3, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  tent(c, 58, 462, 178, 126, v ? '#31597f' : '#e07a3f', v ? '#ffd166' : '#fff3d6');
  flagPole(c, 147, 322, 30, '#d64545', 'star');
  // campfire
  const fx = 330, fy = 462;
  glow(c, fx, fy - 26, 96, 'rgba(255,160,70,0.95)', 0.65);
  c.fillStyle = '#8a8f98';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    c.beginPath(); c.ellipse(fx + Math.cos(a) * 44, fy + Math.sin(a) * 11, 11, 7.5, a, 0, 7); c.fill();
  }
  c.strokeStyle = '#5b3a22'; c.lineWidth = 10; c.lineCap = 'round';
  const logs = v ? 3 : 5;
  for (let i = 0; i < logs; i++) {
    const a = -0.5 + i * (1 / Math.max(1, logs - 1));
    c.beginPath(); c.moveTo(fx - Math.cos(a) * 34, fy + 4); c.lineTo(fx + Math.cos(a) * 30, fy - 8 - Math.abs(a) * 8); c.stroke();
  }
  const flame = (w, h, col, dx = 0) => {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(fx + dx - w, fy - 4);
    c.quadraticCurveTo(fx + dx - w * 0.7, fy - h * 0.55, fx + dx, fy - h);
    c.quadraticCurveTo(fx + dx + w * 0.8, fy - h * 0.5, fx + dx + w, fy - 4);
    c.quadraticCurveTo(fx + dx, fy + 6, fx + dx - w, fy - 4);
    c.fill();
  };
  flame(30, 86, '#e4572e');
  flame(21, 66, '#f4a03c', -3);
  flame(12, 44, '#ffd166', 2);
  sparkleField(c, 61, PANEL_W, 500, 18, '#ffc46b');
  // log bench, mugs, kettle
  c.fillStyle = '#7c4a2d'; rr(c, 252, 478, 156, 17, 8); c.fill();
  c.fillStyle = '#a9743f';
  c.beginPath(); c.arc(258, 486, 8, 0, 7); c.arc(402, 486, 8, 0, 7); c.fill();
  for (const [x, col] of [[286, v ? '#37b57f' : '#d64545'], [366, '#4cc9f0']]) {
    c.fillStyle = col; rr(c, x, 462, 17, 16, 3); c.fill();
    c.strokeStyle = col; c.lineWidth = 3;
    c.beginPath(); c.arc(x + 20, 470, 6, -1.2, 1.2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(x + 5, 458); c.quadraticCurveTo(x + 2, 450, x + 6, 443); c.stroke();
    c.beginPath(); c.moveTo(x + 12, 458); c.quadraticCurveTo(x + 9, 450, x + 13, 443); c.stroke();
  }
  person(c, 452, 492, 0.92, '#31597f', '#f4b942', '#f2c49b', '#d64545');
  person(c, 246, 494, 0.84, '#7a4a8c', '#ffd166', '#c68642');
  if (!v) fox(c, 516, 486, 0.92);
  mushroom(c, 40, 492, 1.05, '#d64545', !v);
  mushroom(c, 72, 496, 0.75, '#e07a3f', true);
  mushroom(c, 566, 494, 0.9, '#b388eb', true);
  lanternString(c, 120, 300, 470, 286, 30, 7, ['#ffb84d', '#ff8fab', '#ffd166', '#7bd3c3'], 1, v ? 3 : -1);
  signPost(c, 520, 428, 0.9, 'CAMP', '#8a5a33', v);
  flower(c, 210, 494, 0.8, '#ff8fab');
  flower(c, 428, 496, 0.7, '#ffd166', '#e4572e');
}

function balloon(c, x, y, s, cols, basketCol = '#8a5a33', flag = null) {
  glow(c, x, y - 20 * s, 76 * s, 'rgba(255,220,170,0.9)', 0.35);
  for (let i = 0; i < 7; i++) {
    c.fillStyle = cols[i % cols.length];
    c.beginPath();
    c.ellipse(x, y - 34 * s, (46 - Math.abs(i - 3) * 9) * s, 52 * s, 0, 0, 7);
    if (i === 0) c.fill();
    else {
      c.save();
      c.beginPath(); c.ellipse(x, y - 34 * s, 46 * s, 52 * s, 0, 0, 7); c.clip();
      c.fillRect(x + (-46 + i * 13.2) * s, y - 88 * s, 13.2 * s, 108 * s);
      c.restore();
    }
  }
  c.fillStyle = 'rgba(255,255,255,0.28)';
  c.beginPath(); c.ellipse(x - 18 * s, y - 58 * s, 13 * s, 26 * s, 0.35, 0, 7); c.fill();
  c.strokeStyle = 'rgba(70,45,25,0.8)'; c.lineWidth = 2 * s;
  for (const dx of [-30, -12, 12, 30]) {
    c.beginPath(); c.moveTo(x + dx * s, y + 8 * s); c.lineTo(x + dx * 0.42 * s, y + 34 * s); c.stroke();
  }
  c.fillStyle = basketCol;
  rr(c, x - 17 * s, y + 34 * s, 34 * s, 25 * s, 4 * s); c.fill();
  c.strokeStyle = 'rgba(70,40,15,0.65)'; c.lineWidth = 2 * s;
  for (const dy of [42, 50]) { c.beginPath(); c.moveTo(x - 17 * s, y + dy * s); c.lineTo(x + 17 * s, y + dy * s); c.stroke(); }
  person(c, x - 6 * s, y + 44 * s, 0.42 * s, '#d64545', '#ffd166');
  if (flag) {
    c.strokeStyle = '#4a3421'; c.lineWidth = 2.4 * s;
    c.beginPath(); c.moveTo(x + 14 * s, y + 36 * s); c.lineTo(x + 14 * s, y + 8 * s); c.stroke();
    c.fillStyle = flag;
    c.beginPath(); c.moveTo(x + 14 * s, y + 8 * s); c.lineTo(x + 36 * s, y + 14 * s); c.lineTo(x + 14 * s, y + 20 * s); c.closePath(); c.fill();
  }
}

function skyport(c, v) {
  sky(c, PANEL_W, PANEL_H, [[0, '#3a6ea8'], [0.42, '#8ecae6'], [0.74, '#f7d9a8'], [1, '#f2b880']]);
  glow(c, 70, 452, 190, 'rgba(255,200,130,0.95)', 0.7);
  c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(70, 452, 40, 0, 7); c.fill();
  stars(c, 67, PANEL_W, 120, 26, '#ffffff');
  cloud(c, 110, 84, 1.0, '#ffffff', 0.95);
  cloud(c, 420, 60, 1.2, '#ffffff', 0.92);
  cloud(c, 540, 150, 0.8, '#fff3e0', 0.9);
  cloud(c, 180, 300, 0.85, '#ffffff', 0.75);
  cloud(c, 480, 330, 0.95, '#fff3e0', 0.8);
  if (!v) cloud(c, 262, 128, 0.6, '#ffffff', 0.85);
  balloon(c, 150, 196, 1.12, v ? ['#37b57f', '#fff3d6', '#37b57f', '#ffd166'] : ['#d64545', '#fff3d6', '#d64545', '#ffd166'], '#8a5a33', v ? null : '#37e0c8');
  balloon(c, 372, 140, 0.92, ['#7a4a8c', '#ffd6e0', '#b388eb', '#fff3d6'], '#7c4a2d', '#ffd166');
  balloon(c, 512, 252, 0.78, v ? ['#e4572e', '#ffd166', '#fff3d6', '#ff8fab'] : ['#31597f', '#8ecae6', '#fff3d6', '#4cc9f0'], '#8a5a33', '#ff8fab');
  balloon(c, 66, 330, 0.55, ['#f4b942', '#fff3d6', '#e4572e'], '#7c4a2d');
  if (!v) balloon(c, 238, 262, 0.5, ['#37b57f', '#eaffea', '#ffd166'], '#8a5a33');
  balloon(c, 452, 318, 0.34, ['#ff8fab', '#fff3d6', '#b388eb'], '#8a5a33');
  balloon(c, 120, 420, 0.3, ['#4cc9f0', '#fff3d6', '#ffd166'], '#8a5a33');
  bird(c, 250, 84, 0.95, '#24405e'); bird(c, 296, 66, 0.75, '#24405e');
  if (!v) bird(c, 452, 196, 0.9, '#24405e');
  bird(c, 96, 140, 0.7, '#24405e');
  // rooftops + clock tower
  const roofRow = (x, w, h, wall, roof) => {
    c.fillStyle = wall; c.fillRect(x, 500 - h, w, h);
    c.fillStyle = roof;
    c.beginPath(); c.moveTo(x - 6, 500 - h); c.lineTo(x + w / 2, 500 - h - 34); c.lineTo(x + w + 6, 500 - h); c.closePath(); c.fill();
    const r = rng(x + 3);
    for (let wy = 500 - h + 16; wy < 484; wy += 26) {
      for (let wx = x + 12; wx < x + w - 14; wx += 28) {
        c.fillStyle = r() > 0.4 ? '#ffd98a' : 'rgba(70,90,120,0.55)';
        rr(c, wx, wy, 14, 17, 2); c.fill();
      }
    }
  };
  roofRow(-8, 130, 92, '#e8b4a0', '#8c3b54');
  roofRow(128, 118, 74, '#f2d5a0', '#31597f');
  roofRow(392, 124, 84, '#f6e3c5', '#7a4a8c');
  roofRow(516, 96, 100, '#d9a7b8', '#a63d40');
  // clock tower centre
  const tx = 298;
  c.fillStyle = '#e8d3ae'; c.fillRect(tx - 34, 330, 68, 170);
  c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(tx - 34, 330, 18, 170);
  c.fillStyle = '#31597f';
  c.beginPath(); c.moveTo(tx - 44, 334); c.lineTo(tx, 272); c.lineTo(tx + 44, 334); c.closePath(); c.fill();
  flagPole(c, tx, 276, 34, v ? '#37b57f' : '#d64545', 'star');
  glow(c, tx, 376, 54, 'rgba(255,230,170,0.9)', 0.5);
  c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(tx, 376, 30, 0, 7); c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 4; c.beginPath(); c.arc(tx, 376, 30, 0, 7); c.stroke();
  c.fillStyle = '#334155';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath(); c.arc(tx + Math.cos(a) * 24, 376 + Math.sin(a) * 24, i % 3 ? 1.8 : 3, 0, 7); c.fill();
  }
  c.strokeStyle = '#1f2a44'; c.lineCap = 'round';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(tx, 376); c.lineTo(tx + (v ? -13 : 13), 376 - 12); c.stroke();
  c.lineWidth = 3.6;
  c.beginPath(); c.moveTo(tx, 376); c.lineTo(tx + 4, 376 - 21); c.stroke();
  c.fillStyle = '#d64545'; c.beginPath(); c.arc(tx, 376, 4.4, 0, 7); c.fill();
  c.fillStyle = '#7c4a2d'; rr(c, tx - 13, 452, 26, 48, 11); c.fill();
  // banner between towers + windsock
  c.strokeStyle = 'rgba(50,35,60,0.8)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(112, 408); c.quadraticCurveTo(196, 438, 264, 414); c.stroke();
  const bannerCols = ['#d64545', '#f4b942', '#37b57f', '#4cc9f0', '#b388eb', '#ff8fab'];
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    const x = (1 - t) * (1 - t) * 112 + 2 * (1 - t) * t * 196 + t * t * 264;
    const y = (1 - t) * (1 - t) * 408 + 2 * (1 - t) * t * 438 + t * t * 414;
    c.fillStyle = bannerCols[(i + (v ? 3 : 0)) % 6];
    c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x + 11, y); c.lineTo(x, y + 24); c.closePath(); c.fill();
  }
  const wx = 452, wy = 392;
  c.strokeStyle = '#4a3421'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(wx, wy + 44); c.lineTo(wx, wy - 26); c.stroke();
  c.save(); c.translate(wx, wy - 22); if (v) c.scale(-1, 1);
  for (let i = 0; i < 4; i++) {
    c.fillStyle = i % 2 ? '#ffffff' : '#e4572e';
    c.beginPath();
    c.moveTo(i * 13, -9 + i * 1.8); c.lineTo(i * 13 + 13, -7.2 + i * 1.8);
    c.lineTo(i * 13 + 13, 7.2 - i * 1.8); c.lineTo(i * 13, 9 - i * 1.8);
    c.closePath(); c.fill();
  }
  c.restore();
  person(c, 168, 492, 0.8, '#d64545', '#ffd166');
  person(c, 420, 494, 0.76, '#31597f', '#ff8fab', '#c68642', '#ffd166');
  lanternString(c, 330, 430, 560, 416, 20, 6, ['#ffb84d', '#ff8fab', '#ffd166'], 0, v ? 2 : -1);
  sparkleField(c, 73, PANEL_W, 420, 24, '#fff6e0');
}

export const LEVELS = [
  ...LEVELS_A,
  {
    id: 'desert', name: 'Desert Caravan', sub: 'Oasis at sundown', time: 180, paint: desert,
    diffs: [
      D(110, 118, 62, 'The sun lost its rays'),
      D(428, 122, 32, 'A bird flew off'),
      D(136, 386, 46, 'The big tent stripe turned green'),
      D(225, 346, 36, 'A caravan lantern is missing'),
      D(330, 414, 48, 'The camel blanket turned purple'),
      D(566, 346, 40, 'The cactus flower vanished'),
      D(96, 466, 36, 'A clay pot turned blue'),
      D(548, 356, 44, 'The palm dates are gone'),
      D(478, 468, 52, 'The oasis shrank'),
    ],
  },
  {
    id: 'neon', name: 'Neon Night Market', sub: 'Arcade glow and bubble tea', time: 195, paint: neon,
    diffs: [
      D(90, 115, 52, 'The noodle sign now says RAMEN'),
      D(511, 150, 52, 'The cafe sign became a hotel'),
      D(276, 382, 52, 'The arcade screen changed game'),
      D(367, 392, 44, 'A vending drink went dark'),
      D(196, 424, 40, 'The EAT sign flipped'),
      D(500, 456, 34, 'The white cat vanished'),
      D(170, 276, 40, 'A string lantern is missing'),
      D(118, 216, 46, 'The GAMES sign changed'),
      D(95, 372, 52, 'The takoyaki stall changed'),
      D(499, 372, 52, 'The bubble-tea stall changed'),
    ],
  },
  {
    id: 'autumn', name: 'Autumn Forest Camp', sub: 'Campfire, owl and a fox', time: 195, paint: autumn,
    diffs: [
      D(150, 212, 40, 'The owl fell asleep'),
      D(470, 300, 52, 'A tree turned spring-green'),
      D(147, 400, 54, 'The tent turned blue'),
      D(330, 424, 52, 'Campfire logs burned down'),
      D(293, 470, 34, 'A mug turned green'),
      D(516, 462, 48, 'The fox slipped away'),
      D(40, 474, 34, 'Mushroom spots vanished'),
      D(298, 316, 40, 'A string lantern is missing'),
      D(520, 390, 40, 'The CAMP sign flipped'),
      D(84, 64, 38, 'The moon changed'),
    ],
  },
  {
    id: 'skyport', name: 'Skyport Balloons', sub: 'Dawn over the clock tower', time: 210, paint: skyport,
    diffs: [
      D(150, 162, 58, 'The big balloon turned green'),
      D(186, 218, 36, 'The basket flag is gone'),
      D(298, 376, 42, 'The clock hands moved'),
      D(298, 252, 36, 'The tower flag turned green'),
      D(452, 196, 32, 'A bird flew off'),
      D(238, 238, 44, 'A small balloon vanished'),
      D(262, 128, 40, 'A cloud drifted away'),
      D(188, 428, 48, 'The bunting colours rotated'),
      D(478, 370, 42, 'The windsock flipped'),
      D(445, 446, 40, 'A string lantern is missing'),
      D(512, 222, 48, 'The blue balloon changed'),
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((n, l) => n + l.diffs.length, 0);
