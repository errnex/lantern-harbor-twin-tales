// paint.js — shared canvas painters: every scene in Twin Tales is drawn from these
// small, composable brushes (sky, houses, lanterns, trees, people, boats...), so
// both panels share one rich, hand-painted look and a difference is just one
// brush called with a different argument on the right-hand panel.

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function sky(c, w, h, stops) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [p, col] of stops) g.addColorStop(p, col);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
}

export function glow(c, x, y, r, col, alpha = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.restore();
}

export function stars(c, seed, w, h, n = 70, col = '#fff7d6') {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = 0.8 + r() * 1.9;
    c.globalAlpha = 0.35 + r() * 0.65;
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
    if (s > 2.2) { c.fillRect(x - s * 2.4, y - 0.6, s * 4.8, 1.2); c.fillRect(x - 0.6, y - s * 2.4, 1.2, s * 4.8); }
  }
  c.globalAlpha = 1;
}

export function moon(c, x, y, r, col = '#ffeec2', crescent = false, bite = '#2c2a55') {
  glow(c, x, y, r * 3.1, 'rgba(255,232,170,0.9)', 0.5);
  c.fillStyle = col;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(210,180,110,0.35)';
  for (const [dx, dy, s] of [[-0.35, -0.2, 0.18], [0.25, 0.3, 0.13], [0.05, -0.45, 0.1]]) {
    c.beginPath(); c.arc(x + dx * r, y + dy * r, s * r, 0, 7); c.fill();
  }
  if (crescent) {
    c.fillStyle = bite;
    c.beginPath(); c.arc(x + r * 0.55, y - r * 0.25, r * 0.85, 0, 7); c.fill();
  }
}

export function cloud(c, x, y, s, col, alpha = 0.9) {
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = col;
  for (const [dx, dy, r] of [[0, 0, 26], [26, 4, 20], [-27, 5, 18], [8, -11, 19], [-10, -8, 15]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
  }
  rr(c, x - 44 * s, y - 2 * s, 88 * s, 18 * s, 9 * s); c.fill();
  c.restore();
}

export function hills(c, w, base, amp, col, seed) {
  const r = rng(seed);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(0, base);
  let x = 0;
  while (x < w) {
    const nx = x + 60 + r() * 90;
    c.quadraticCurveTo(x + 40, base - amp * (0.4 + r()), nx, base - amp * r() * 0.5);
    x = nx;
  }
  c.lineTo(w, base + 400); c.lineTo(0, base + 400);
  c.closePath(); c.fill();
}

export function pine(c, x, y, s, col = '#14532d', trunk = '#5b3a22', snow = false) {
  c.fillStyle = trunk;
  c.fillRect(x - 3 * s, y - 14 * s, 6 * s, 14 * s);
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, top = y - (58 - i * 16) * s, bot = y - (10 + i * 15) * s;
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x - w / 2, bot); c.lineTo(x, top); c.lineTo(x + w / 2, bot);
    c.closePath(); c.fill();
    if (snow) {
      c.fillStyle = 'rgba(255,255,255,0.85)';
      c.beginPath();
      c.moveTo(x - w * 0.22, top + (bot - top) * 0.42); c.lineTo(x, top); c.lineTo(x + w * 0.22, top + (bot - top) * 0.42);
      c.closePath(); c.fill();
    }
  }
}

export function roundTree(c, x, y, s, cols, trunk = '#6b4429') {
  c.fillStyle = trunk;
  c.beginPath();
  c.moveTo(x - 4 * s, y); c.quadraticCurveTo(x - 2 * s, y - 34 * s, x - 12 * s, y - 48 * s);
  c.lineTo(x - 6 * s, y - 52 * s); c.quadraticCurveTo(x, y - 40 * s, x + 7 * s, y - 54 * s);
  c.lineTo(x + 13 * s, y - 49 * s); c.quadraticCurveTo(x + 3 * s, y - 32 * s, x + 5 * s, y);
  c.closePath(); c.fill();
  const blobs = [[0, -72, 30], [-26, -56, 21], [26, -58, 22], [-12, -86, 20], [14, -88, 19], [0, -52, 22]];
  blobs.forEach(([dx, dy, r], i) => {
    c.fillStyle = cols[i % cols.length];
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
  });
  c.fillStyle = 'rgba(255,255,255,0.16)';
  c.beginPath(); c.arc(x - 10 * s, y - 84 * s, 15 * s, 0, 7); c.fill();
}

export function house(c, x, y, w, h, wall, roof, opts = {}) {
  const { lit = '#ffd98a', windows = 2, door = '#7c4a2d', roofStyle = 'gable', sign = null, signCol = '#b33a3a' } = opts;
  c.fillStyle = 'rgba(0,0,0,0.18)';
  c.beginPath(); c.ellipse(x + w / 2, y + 3, w * 0.58, 7, 0, 0, 7); c.fill();
  c.fillStyle = wall;
  rr(c, x, y - h, w, h, 4); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.14)';
  c.fillRect(x, y - h, w * 0.22, h);
  c.fillStyle = 'rgba(0,0,0,0.13)';
  c.fillRect(x + w * 0.8, y - h, w * 0.2, h);
  // plaster/brick texture + base shadow so walls stop reading as flat blocks
  c.strokeStyle = 'rgba(120,80,50,0.20)'; c.lineWidth = 1.4;
  for (let yy = y - h + 12; yy < y - 6; yy += 13) {
    c.beginPath(); c.moveTo(x + 3, yy); c.lineTo(x + w - 3, yy); c.stroke();
  }
  c.fillStyle = 'rgba(0,0,0,0.20)'; c.fillRect(x, y - 7, w, 7);
  // chimney (no smoke here: one scene's difference IS chimney smoke)
  c.fillStyle = '#8a5a4a'; c.fillRect(x + w * 0.68, y - h - h * 0.44, 13, h * 0.34);
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x + w * 0.68, y - h - h * 0.44, 13, 5);
  // roof
  c.fillStyle = roof;
  if (roofStyle === 'gable') {
    c.beginPath();
    c.moveTo(x - 7, y - h + 2); c.lineTo(x + w / 2, y - h - h * 0.52); c.lineTo(x + w + 7, y - h + 2);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2;
    for (let i = 1; i < 4; i++) {
      const t = i / 4;
      c.beginPath();
      c.moveTo(x - 7 + (w / 2 + 7) * t, y - h + 2 - h * 0.52 * t);
      c.lineTo(x + w + 7 - (w / 2 + 7) * t, y - h + 2 - h * 0.52 * t);
      c.stroke();
    }
  } else {
    rr(c, x - 6, y - h - 12, w + 12, 16, 5); c.fill();
  }
  // windows with warm light, frames and cross bars
  for (let i = 0; i < windows; i++) {
    const wx = x + w * (windows === 1 ? 0.5 : 0.24 + i * (0.52 / Math.max(1, windows - 1))) - 9;
    const wy = y - h + 16;
    glow(c, wx + 9, wy + 11, 26, 'rgba(255,205,110,0.85)', 0.35);
    c.fillStyle = lit; rr(c, wx, wy, 18, 22, 3); c.fill();
    c.strokeStyle = 'rgba(70,40,20,0.8)'; c.lineWidth = 2; rr(c, wx, wy, 18, 22, 3); c.stroke();
    c.beginPath(); c.moveTo(wx + 9, wy); c.lineTo(wx + 9, wy + 22); c.moveTo(wx, wy + 11); c.lineTo(wx + 18, wy + 11); c.stroke();
  }
  // door + step
  c.fillStyle = door;
  rr(c, x + w / 2 - 10, y - 34, 20, 34, 8); c.fill();
  c.fillStyle = '#ffd98a';
  c.beginPath(); c.arc(x + w / 2 + 5, y - 17, 2.4, 0, 7); c.fill();
  if (sign) {
    c.fillStyle = signCol;
    rr(c, x + w / 2 - 26, y - h - 2, 52, 17, 4); c.fill();
    c.fillStyle = '#fff6e0';
    c.font = 'bold 11px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(sign, x + w / 2, y - h + 7);
  }
}

export function lantern(c, x, y, s, col = '#ffb84d', shape = 'round') {
  glow(c, x, y, 30 * s, 'rgba(255,190,90,0.9)', 0.5);
  c.strokeStyle = 'rgba(40,25,15,0.85)'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(x, y - 20 * s); c.lineTo(x, y - 11 * s); c.stroke();
  c.fillStyle = col;
  if (shape === 'round') { c.beginPath(); c.ellipse(x, y, 11 * s, 13 * s, 0, 0, 7); c.fill(); }
  else if (shape === 'box') { rr(c, x - 10 * s, y - 13 * s, 20 * s, 26 * s, 4 * s); c.fill(); }
  else { c.beginPath(); c.moveTo(x, y - 15 * s); c.lineTo(x + 11 * s, y + 10 * s); c.lineTo(x - 11 * s, y + 10 * s); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(120,60,10,0.55)'; c.lineWidth = 1.2;
  for (const t of [-0.55, 0, 0.55]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(t) * 11 * s + 2, 13 * s, 0, 0, 7); c.stroke();
  }
  c.fillStyle = '#8a4b16';
  c.fillRect(x - 6 * s, y - 15 * s, 12 * s, 4 * s);
  c.fillRect(x - 6 * s, y + 11 * s, 12 * s, 4 * s);
  c.strokeStyle = '#d64545'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x, y + 15 * s); c.lineTo(x, y + 24 * s); c.stroke();
}

export function lanternString(c, x1, y1, x2, y2, sag, n, cols, seed = 1, skip = -1) {
  c.strokeStyle = 'rgba(30,20,30,0.75)'; c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.stroke();
  for (let i = 0; i < n; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    lantern(c, x, y + 22, 0.82, cols[(i + seed) % cols.length]);
  }
}

export function person(c, x, y, s, coat, hat = '#334155', skin = '#f2c49b', bag = null) {
  s = s * 1.34; // revision: characters read at thumbnail scale, not as specks
  c.fillStyle = 'rgba(0,0,0,0.28)';
  c.beginPath(); c.ellipse(x, y + 2, 13 * s, 4 * s, 0, 0, 7); c.fill();
  c.fillStyle = '#2f3548';
  c.fillRect(x - 7 * s, y - 20 * s, 5.5 * s, 20 * s);
  c.fillRect(x + 2 * s, y - 20 * s, 5.5 * s, 20 * s);
  c.fillStyle = coat;
  rr(c, x - 10 * s, y - 46 * s, 20 * s, 29 * s, 8 * s); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.22)';
  c.fillRect(x - 10 * s, y - 46 * s, 6 * s, 29 * s);
  c.strokeStyle = coat; c.lineWidth = 6 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 9 * s, y - 40 * s); c.lineTo(x - 15 * s, y - 24 * s); c.stroke();
  c.beginPath(); c.moveTo(x + 9 * s, y - 40 * s); c.lineTo(x + 15 * s, y - 26 * s); c.stroke();
  if (bag) { c.fillStyle = bag; rr(c, x + 12 * s, y - 28 * s, 11 * s, 13 * s, 3 * s); c.fill(); }
  c.fillStyle = skin;
  c.beginPath(); c.arc(x, y - 54 * s, 9 * s, 0, 7); c.fill();
  c.fillStyle = hat;
  c.beginPath(); c.arc(x, y - 57 * s, 10 * s, Math.PI, 0); c.fill();
  c.fillRect(x - 13 * s, y - 58 * s, 26 * s, 3.5 * s);
  c.fillStyle = '#26303f';
  c.beginPath(); c.arc(x - 3 * s, y - 53 * s, 1.3 * s, 0, 7); c.arc(x + 3.5 * s, y - 53 * s, 1.3 * s, 0, 7); c.fill();
}

export function boat(c, x, y, s, hull = '#8a4b2a', sail = '#fff3d6', stripe = '#d64545', flag = '#ffd166') {
  c.fillStyle = 'rgba(0,0,0,0.22)';
  c.beginPath(); c.ellipse(x, y + 16 * s, 46 * s, 7 * s, 0, 0, 7); c.fill();
  c.strokeStyle = '#5b3a22'; c.lineWidth = 3.4 * s;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 74 * s); c.stroke();
  c.fillStyle = sail;
  c.beginPath(); c.moveTo(x + 3 * s, y - 72 * s); c.quadraticCurveTo(x + 34 * s, y - 44 * s, x + 3 * s, y - 12 * s); c.closePath(); c.fill();
  c.fillStyle = stripe;
  c.beginPath(); c.moveTo(x + 3 * s, y - 40 * s); c.quadraticCurveTo(x + 22 * s, y - 30 * s, x + 3 * s, y - 20 * s); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,240,210,0.92)';
  c.beginPath(); c.moveTo(x - 3 * s, y - 66 * s); c.quadraticCurveTo(x - 28 * s, y - 42 * s, x - 3 * s, y - 12 * s); c.closePath(); c.fill();
  if (flag) {
    c.fillStyle = flag;
    c.beginPath(); c.moveTo(x, y - 74 * s); c.lineTo(x + 20 * s, y - 68 * s); c.lineTo(x, y - 62 * s); c.closePath(); c.fill();
  }
  c.fillStyle = hull;
  c.beginPath();
  c.moveTo(x - 48 * s, y); c.lineTo(x + 48 * s, y); c.lineTo(x + 34 * s, y + 17 * s); c.lineTo(x - 32 * s, y + 17 * s);
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.25)';
  c.fillRect(x - 48 * s, y, 96 * s, 4 * s);
  lantern(c, x - 38 * s, y - 16 * s, 0.62 * s, '#ffc46b');
}

export function bird(c, x, y, s, col = '#1f2a44') {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 11 * s, y); c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  c.stroke();
}

export function crate(c, x, y, s, col = '#a9743f', fruit = '#e4572e') {
  c.fillStyle = col; rr(c, x, y, 38 * s, 26 * s, 3 * s); c.fill();
  c.strokeStyle = 'rgba(70,40,15,0.65)'; c.lineWidth = 2;
  rr(c, x, y, 38 * s, 26 * s, 3 * s); c.stroke();
  c.beginPath(); c.moveTo(x, y + 9 * s); c.lineTo(x + 38 * s, y + 9 * s); c.moveTo(x, y + 18 * s); c.lineTo(x + 38 * s, y + 18 * s); c.stroke();
  if (fruit) {
    for (let i = 0; i < 5; i++) {
      c.fillStyle = fruit;
      c.beginPath(); c.arc(x + (7 + i * 6.5) * s, y - 2 * s, 5 * s, 0, 7); c.fill();
      c.fillStyle = '#3f7d3a';
      c.beginPath(); c.ellipse(x + (9 + i * 6.5) * s, y - 7 * s, 3.4 * s, 1.8 * s, -0.5, 0, 7); c.fill();
    }
  }
}

export function barrel(c, x, y, s, col = '#7c4a2d') {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 15 * s, 20 * s, 0, 0, 7); c.fill();
  c.fillStyle = '#96603a';
  c.beginPath(); c.ellipse(x, y - 19 * s, 13 * s, 5 * s, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(40,25,15,0.7)'; c.lineWidth = 2.4 * s;
  for (const dy of [-11, 2, 13]) { c.beginPath(); c.ellipse(x, y + dy * s, 15 * s, 5 * s, 0, 0.15, Math.PI - 0.15); c.stroke(); }
}

export function flagPole(c, x, y, h, col, emblem = 'star') {
  c.strokeStyle = '#4a3421'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y - h);
  c.quadraticCurveTo(x + 26, y - h + 4, x + 48, y - h + 10);
  c.quadraticCurveTo(x + 26, y - h + 17, x, y - h + 24);
  c.closePath(); c.fill();
  c.fillStyle = '#fff6e0';
  if (emblem === 'star') star(c, x + 17, y - h + 12, 7);
  else if (emblem === 'moon') { c.beginPath(); c.arc(x + 17, y - h + 12, 6.5, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x + 20, y - h + 10, 5.5, 0, 7); c.fill(); }
  else { c.beginPath(); c.arc(x + 17, y - h + 12, 6, 0, 7); c.fill(); }
}

export function star(c, x, y, r, col = '#fff6e0') {
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}

export function flower(c, x, y, s, petal = '#ff8fab', center = '#ffd166') {
  c.strokeStyle = '#2e7d46'; c.lineWidth = 2.4 * s;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 3 * s, y - 12 * s, x, y - 22 * s); c.stroke();
  c.fillStyle = '#3f9d58';
  c.beginPath(); c.ellipse(x - 6 * s, y - 9 * s, 6 * s, 3 * s, -0.6, 0, 7); c.fill();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    c.fillStyle = petal;
    c.beginPath(); c.ellipse(x + Math.cos(a) * 7 * s, y - 26 * s + Math.sin(a) * 7 * s, 6 * s, 4 * s, a, 0, 7); c.fill();
  }
  c.fillStyle = center;
  c.beginPath(); c.arc(x, y - 26 * s, 4.6 * s, 0, 7); c.fill();
}

export function mushroom(c, x, y, s, cap = '#d64545', spots = true) {
  c.fillStyle = '#f3e5cf';
  rr(c, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 4 * s); c.fill();
  c.fillStyle = cap;
  c.beginPath(); c.arc(x, y - 14 * s, 15 * s, Math.PI, 0); c.closePath(); c.fill();
  if (spots) {
    c.fillStyle = '#fff6e0';
    for (const [dx, dy, r] of [[-7, -21, 3], [4, -26, 3.6], [9, -18, 2.4]]) {
      c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
    }
  }
}

export function signPost(c, x, y, s, text, col = '#8a5a33', flip = false) {
  c.fillStyle = '#5b3a22';
  c.fillRect(x - 3 * s, y - 62 * s, 6 * s, 62 * s);
  c.save();
  c.translate(x, y - 56 * s);
  if (flip) c.scale(-1, 1);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(-6 * s, -11 * s); c.lineTo(44 * s, -11 * s); c.lineTo(56 * s, 0); c.lineTo(44 * s, 11 * s); c.lineTo(-6 * s, 11 * s);
  c.closePath(); c.fill();
  c.fillStyle = '#fff6e0';
  c.font = `bold ${12 * s}px Georgia, serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  if (flip) c.scale(-1, 1);
  c.fillText(text, flip ? -22 * s : 22 * s, 0);
  c.restore();
}

// Painterly grain + soft top light, laid identically over both panels so it
// adds texture/depth without ever becoming a difference itself.
export function grain(c, seed, w, h, n = 900) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = 0.7 + r() * 2.1;
    c.globalAlpha = 0.04 + r() * 0.10;
    c.fillStyle = r() > 0.5 ? '#ffffff' : '#10102e';
    c.beginPath(); c.ellipse(x, y, s * 1.8, s * 0.7, r() * 3, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(255,244,214,0.13)');
  g.addColorStop(0.45, 'rgba(255,244,214,0)');
  g.addColorStop(1, 'rgba(6,8,32,0.20)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}

// Foreground fringe: dark silhouetted leaves/grass along the bottom edge,
// framing every scene like a storybook plate (identical on both panels).
export function foreground(c, seed, w, h, col = 'rgba(10,14,38,0.55)') {
  const r = rng(seed);
  c.fillStyle = col;
  for (let x = -10; x < w + 10; x += 14) {
    const bh = 14 + r() * 30;
    c.beginPath();
    c.moveTo(x, h);
    c.quadraticCurveTo(x + 5, h - bh, x + 11 + r() * 6, h - bh - 8 - r() * 12);
    c.quadraticCurveTo(x + 10, h - bh * 0.5, x + 15, h);
    c.closePath(); c.fill();
  }
  for (const cx of [0, w]) {
    for (let i = 0; i < 7; i++) {
      const y = h - 6 - i * 13, len = 34 - i * 3.4;
      c.beginPath();
      c.ellipse(cx + (cx ? -len / 2 : len / 2), y, len / 2, 6.5, cx ? 0.5 : -0.5, 0, 7);
      c.fill();
    }
  }
}

export function sparkleField(c, seed, w, h, n, col) {
  const r = rng(seed);
  c.fillStyle = col;
  for (let i = 0; i < n; i++) {
    c.globalAlpha = 0.25 + r() * 0.6;
    const x = r() * w, y = r() * h, s = 1 + r() * 2.4;
    c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
}
