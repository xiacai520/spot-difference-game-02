// Tiny WebAudio chimes, synthesised live so the game ships no audio
// files and makes no network requests.
let context = null;
let enabled = true;

function ensureContext() {
  if (!context) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    context = new Factory();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, start, length, type, gainPeak) {
  const ctx = ensureContext();
  if (!ctx || !enabled) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function setSoundEnabled(value) {
  enabled = Boolean(value);
  return enabled;
}

export function soundEnabled() {
  return enabled;
}

export function playFound(combo) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.22, "sine", 0.16);
  tone(base * 1.5, 0.07, 0.3, "sine", 0.13);
  tone(base * 2, 0.14, 0.34, "triangle", 0.08);
}

export function playMistake() {
  tone(196, 0, 0.24, "triangle", 0.14);
  tone(147, 0.09, 0.3, "triangle", 0.12);
}

export function playHint() {
  tone(880, 0, 0.18, "sine", 0.1);
  tone(1175, 0.1, 0.26, "sine", 0.09);
}

export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((freq, i) => {
    tone(freq, i * 0.11, 0.42, "triangle", 0.14);
  });
}

export function playLose() {
  [392, 330, 262, 196].forEach((freq, i) => {
    tone(freq, i * 0.16, 0.4, "triangle", 0.12);
  });
}

export function playClick() {
  tone(740, 0, 0.09, "sine", 0.06);
}
