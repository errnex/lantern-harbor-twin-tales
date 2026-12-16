// audio.js — tiny WebAudio synth: no audio files, every sound is a few oscillators.
// A bright two-note chime per find (rising with the streak), a soft thud for a
// miss, a harp arpeggio on level clear, and a gentle hint shimmer.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
export function unlockAudio() { ensure(); }

export function sfxFind(streak = 0) {
  const base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
}

export function sfxMiss() {
  tone(160, 0, 0.22, 'triangle', 0.16, 110);
  tone(90, 0.02, 0.24, 'sine', 0.12, 70);
}

export function sfxHint() {
  for (let i = 0; i < 5; i++) tone(1180 + i * 190, i * 0.055, 0.24, 'sine', 0.07);
}

export function sfxClick() { tone(880, 0, 0.08, 'triangle', 0.08); }

export function sfxClear() {
  [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.15));
  tone(262, 0, 0.9, 'sine', 0.08);
}

export function sfxTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.14));
}
