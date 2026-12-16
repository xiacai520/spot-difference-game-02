// Lantern Row — game state, input, timer, markers and screens.
// Panels are pre-rendered once per scene to offscreen canvases; every
// frame then composites the picture with found rings, hint pulses,
// mistake ripples, the keyboard crosshair and the magnifier lens.
import { LEVELS, PICTURE_W, PICTURE_H, levelByIndex } from "./levels.js";
import { paintScene, finishPicture } from "./scene.js";
import {
  setSoundEnabled, soundEnabled, playFound, playMistake, playHint,
  playWin, playLose, playClick,
} from "./audio.js";
import { loadProgress, saveProgress, recordWin, totalStars } from "./storage.js";

const $ = (id) => document.getElementById(id);
const panelA = $("panel-a");
const panelB = $("panel-b");
const SCALE = 2;

const progress = loadProgress();
setSoundEnabled(progress.sound);

const state = {
  levelIndex: 0,
  level: LEVELS[0],
  found: new Set(),
  mistakes: 0,
  hintsLeft: LEVELS[0].hints,
  hintsUsed: 0,
  score: 0,
  combo: 0,
  lastFindAt: 0,
  timeLeft: LEVELS[0].seconds,
  playing: false,
  paused: false,
  finished: false,
  hintId: null,
  hintUntil: 0,
  ripples: [],
  sparks: [],
  crosshair: { x: PICTURE_W / 2, y: PICTURE_H / 2, visible: false },
  lens: { on: false, x: PICTURE_W / 2, y: PICTURE_H / 2, panel: "b" },
  baseA: null,
  baseB: null,
  messageKind: "",
};

function renderBase(twin) {
  const canvas = document.createElement("canvas");
  canvas.width = PICTURE_W * SCALE;
  canvas.height = PICTURE_H * SCALE;
  const ctx = canvas.getContext("2d");
  ctx.scale(SCALE, SCALE);
  paintScene(ctx, state.level, twin);
  finishPicture(ctx);
  return canvas;
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function setMessage(text, kind = "") {
  const el = $("message");
  el.textContent = text;
  el.className = kind;
  state.messageKind = kind;
}

function remaining() {
  return state.level.diffs.length - state.found.size;
}

function syncHud() {
  $("hud-scene").textContent = `${state.levelIndex + 1} · ${state.level.name}`;
  $("hud-left").textContent = String(remaining());
  $("hud-total").textContent = ` / ${state.level.diffs.length}`;
  $("hud-time").textContent = formatTime(state.timeLeft);
  $("hud-score").textContent = String(state.score);
  $("hud-mistakes").textContent = String(state.mistakes);
  $("hint-count").textContent = String(state.hintsLeft);
  $("btn-hint").disabled = state.hintsLeft <= 0 || !state.playing || state.finished;
  const comboEl = $("hud-combo");
  comboEl.textContent = `combo ×${1 + Math.min(state.combo, 5)}`;
  comboEl.className = state.combo >= 2 ? "combo hot" : "combo";
  const fill = $("time-fill");
  const pct = Math.max(0, Math.min(100, (state.timeLeft / state.level.seconds) * 100));
  fill.style.width = `${pct}%`;
  fill.className = state.timeLeft <= 30 ? "low" : "";
  fill.id = "time-fill";
  const pips = $("pips");
  pips.replaceChildren();
  state.level.diffs.forEach((diff) => {
    const pip = document.createElement("i");
    if (state.found.has(diff.id)) pip.className = "found";
    pips.appendChild(pip);
  });
  $("btn-sound").textContent = soundEnabled() ? "Sound on" : "Sound off";
  $("btn-lens").setAttribute("aria-pressed", String(state.lens.on));
  $("btn-pause").textContent = state.paused ? "Resume" : "Pause";
}

function drawPanel(canvas, base, panelKey, now) {
  const ctx = canvas.getContext("2d");
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.drawImage(base, 0, 0, PICTURE_W, PICTURE_H);
  // Found rings on both panels, with a soft halo and a tick badge.
  for (const diff of state.level.diffs) {
    if (!state.found.has(diff.id)) continue;
    const pulse = 1 + Math.sin(now / 320 + diff.x) * 0.04;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.92 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(63,208,201,0.35)";
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.92 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "#3fd0c9";
    ctx.lineWidth = 3.6;
    ctx.stroke();
    const bx = diff.x + diff.r * 0.66;
    const by = diff.y - diff.r * 0.66;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#3fd0c9";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx - 4.6, by + 0.4);
    ctx.lineTo(bx - 1.2, by + 4);
    ctx.lineTo(bx + 5, by - 4.2);
    ctx.strokeStyle = "#0d2b33";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }
  // Hint pulse: three expanding rings around one unfound difference.
  if (state.hintId && now < state.hintUntil) {
    const diff = state.level.diffs.find((d) => d.id === state.hintId);
    if (diff && !state.found.has(diff.id)) {
      for (let i = 0; i < 3; i += 1) {
        const phase = ((now / 700) + i / 3) % 1;
        ctx.beginPath();
        ctx.arc(diff.x, diff.y, diff.r * (0.7 + phase * 0.9), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,200,87,${0.85 * (1 - phase)})`;
        ctx.lineWidth = 3.4;
        ctx.stroke();
      }
    }
  }
  // Mistake ripples.
  state.ripples = state.ripples.filter((r) => now - r.at < 650);
  for (const ripple of state.ripples) {
    if (ripple.panel !== panelKey) continue;
    const phase = (now - ripple.at) / 650;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, 8 + phase * 30, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,107,94,${0.9 * (1 - phase)})`;
    ctx.lineWidth = 3.4;
    ctx.stroke();
    const s = 7;
    ctx.beginPath();
    ctx.moveTo(ripple.x - s, ripple.y - s);
    ctx.lineTo(ripple.x + s, ripple.y + s);
    ctx.moveTo(ripple.x + s, ripple.y - s);
    ctx.lineTo(ripple.x - s, ripple.y + s);
    ctx.strokeStyle = `rgba(255,107,94,${1 - phase})`;
    ctx.stroke();
  }
  // Celebration sparks on a find.
  state.sparks = state.sparks.filter((s) => now - s.at < 800);
  for (const spark of state.sparks) {
    const phase = (now - spark.at) / 800;
    const x = spark.x + spark.vx * phase * 46;
    const y = spark.y + spark.vy * phase * 46 + phase * phase * 26;
    ctx.beginPath();
    ctx.arc(x, y, 3.4 * (1 - phase) + 0.6, 0, Math.PI * 2);
    ctx.fillStyle = spark.colour;
    ctx.globalAlpha = 1 - phase;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  // Keyboard crosshair.
  if (state.crosshair.visible && state.playing && !state.finished) {
    const { x, y } = state.crosshair;
    ctx.strokeStyle = "rgba(255,200,87,0.95)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    for (const [dx, dy] of [[-26, 0], [26, 0], [0, -26], [0, 26]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.62, y + dy * 0.62);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffc857";
    ctx.fill();
  }
  // Magnifier lens: a 2.1x circular crop of this panel's own picture.
  if (state.lens.on && state.lens.panel === panelKey) {
    const { x, y } = state.lens;
    const radius = 74;
    const zoom = 2.1;
    const src = (radius * 2) / zoom;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      base,
      (x - src / 2) * SCALE, (y - src / 2) * SCALE, src * SCALE, src * SCALE,
      x - radius, y - radius, radius * 2, radius * 2,
    );
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffc857";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + radius * 0.72, y + radius * 0.72);
    ctx.lineTo(x + radius * 1.22, y + radius * 1.22);
    ctx.strokeStyle = "#8a5a1e";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.stroke();
  }
}

function draw(now) {
  if (state.baseA && state.baseB) {
    drawPanel(panelA, state.baseA, "a", now);
    drawPanel(panelB, state.baseB, "b", now);
  }
}

function burst(x, y) {
  const colours = ["#ffc857", "#3fd0c9", "#ff8fab", "#fff3c4"];
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    state.sparks.push({
      x, y, at: performance.now(),
      vx: Math.cos(angle), vy: Math.sin(angle) - 0.35,
      colour: colours[i % colours.length],
    });
  }
}

function starsForWin() {
  let stars = 1;
  if (state.mistakes <= 3 && state.timeLeft >= state.level.seconds * 0.22) stars += 1;
  if (state.mistakes <= 1 && state.hintsUsed === 0 && state.timeLeft >= state.level.seconds * 0.4) stars += 1;
  return stars;
}

function showOverlay(title, text, stars, primaryLabel, onPrimary) {
  $("overlay-title").textContent = title;
  $("overlay-text").textContent = text;
  const starsEl = $("overlay-stars");
  starsEl.replaceChildren();
  if (stars !== null) {
    for (let i = 0; i < 3; i += 1) {
      const span = document.createElement("span");
      span.textContent = "★";
      if (i >= stars) span.className = "dim";
      starsEl.appendChild(span);
    }
  }
  const primary = $("overlay-primary");
  primary.textContent = primaryLabel;
  primary.onclick = () => { hideOverlay(); onPrimary(); };
  $("overlay-secondary").onclick = () => { hideOverlay(); openLevelMap(); };
  $("overlay").hidden = false;
  primary.focus();
}

function hideOverlay() {
  $("overlay").hidden = true;
}

function winLevel() {
  state.finished = true;
  state.playing = false;
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  const stars = starsForWin();
  recordWin(progress, state.levelIndex, state.level.id, stars, state.score, LEVELS.length);
  playWin();
  syncHud();
  const isLast = state.levelIndex >= LEVELS.length - 1;
  setMessage(`Scene clear! Every difference found with ${formatTime(state.timeLeft)} to spare.`, "good");
  showOverlay(
    `${state.level.name} — clear!`,
    `Score ${state.score} (time bonus +${timeBonus}) · ${state.mistakes} mistakes · ` +
      `${state.hintsUsed} hints used. Total stars: ${totalStars(progress)} / ${LEVELS.length * 3}.`,
    stars,
    isLast ? "Play again" : "Next scene",
    () => startLevel(isLast ? 0 : state.levelIndex + 1),
  );
}

function loseLevel() {
  state.finished = true;
  state.playing = false;
  playLose();
  syncHud();
  const left = remaining();
  setMessage(`Time is up — ${left} difference${left === 1 ? "" : "s"} still hiding.`, "bad");
  showOverlay(
    "The lanterns dim…",
    `You found ${state.found.size} of ${state.level.diffs.length} in ${state.level.name}. ` +
      "Hints ring one hiding spot, and quick finds build a combo worth more points.",
    null,
    "Try again",
    () => startLevel(state.levelIndex),
  );
}

function markAt(x, y, panelKey) {
  if (!state.playing || state.paused || state.finished) return;
  const hit = state.level.diffs.find((diff) => {
    if (state.found.has(diff.id)) return false;
    const dx = x - diff.x;
    const dy = y - diff.y;
    return dx * dx + dy * dy <= diff.r * diff.r;
  });
  if (hit) {
    const now = performance.now();
    state.combo = now - state.lastFindAt < 9000 && state.found.size > 0 ? state.combo + 1 : 0;
    state.lastFindAt = now;
    state.found.add(hit.id);
    const gained = 100 * (1 + Math.min(state.combo, 5));
    state.score += gained;
    if (state.hintId === hit.id) state.hintId = null;
    burst(hit.x, hit.y);
    playFound(state.combo);
    const left = remaining();
    setMessage(
      left > 0
        ? `Found it — ${hit.label}. +${gained} points, ${left} to go.`
        : `Found it — ${hit.label}. That was the last one!`,
      "good",
    );
    syncHud();
    if (left === 0) winLevel();
  } else {
    state.mistakes += 1;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.ripples.push({ x, y, panel: panelKey, at: performance.now() });
    playMistake();
    setMessage("Nothing differs there — five seconds drift away. Compare the same spot on both panels.", "bad");
    syncHud();
    if (state.timeLeft <= 0) loseLevel();
  }
}

function useHint() {
  if (!state.playing || state.paused || state.finished) return;
  if (state.hintsLeft <= 0) {
    setMessage("No hints left in this scene — trust your eyes.", "bad");
    return;
  }
  const unfound = state.level.diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 4200;
  playHint();
  setMessage("A golden ring pulses around one hiding difference — on both panels.", "");
  syncHud();
}

function startLevel(index) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.level = levelByIndex(state.levelIndex);
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = state.level.hints;
  state.hintsUsed = 0;
  state.score = 0;
  state.combo = 0;
  state.lastFindAt = 0;
  state.timeLeft = state.level.seconds;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.hintId = null;
  state.ripples = [];
  state.sparks = [];
  state.crosshair.visible = false;
  state.baseA = renderBase(false);
  state.baseB = renderBase(true);
  hideOverlay();
  $("level-map").hidden = true;
  setMessage(
    `${state.level.place}. Find ${state.level.diffs.length} differences before the clock runs out.`,
    "",
  );
  syncHud();
  draw(performance.now());
}

function togglePause(force) {
  if (!state.playing || state.finished) return;
  state.paused = force !== undefined ? force : !state.paused;
  if (state.paused) {
    showOverlay("Paused", "Take a breath. The lanterns wait, and the clock is frozen.", null,
      "Resume", () => togglePause(false));
  } else {
    hideOverlay();
  }
  syncHud();
}

function buildLevelMap() {
  const grid = $("level-grid");
  grid.replaceChildren();
  LEVELS.forEach((level, index) => {
    const locked = index + 1 > progress.unlocked;
    const card = document.createElement("button");
    card.type = "button";
    card.className = locked ? "level-card locked" : "level-card";
    card.disabled = locked;
    const stars = progress.stars[level.id] || 0;
    const starRow = [0, 1, 2]
      .map((i) => `<span class="${i < stars ? "" : "dim"}">★</span>`)
      .join("");
    card.innerHTML =
      `<span class="lv-num">Scene ${index + 1}${locked ? " · locked" : ""}</span>` +
      `<span class="lv-name">${level.name}</span>` +
      `<span class="lv-meta">${level.place}<br>${level.diffs.length} differences · ` +
      `${formatTime(level.seconds)} · ${level.hints} hints` +
      `${progress.bestScore[level.id] ? `<br>Best score ${progress.bestScore[level.id]}` : ""}</span>` +
      `<span class="lv-stars">${starRow}</span>`;
    card.addEventListener("click", () => { playClick(); startLevel(index); });
    grid.appendChild(card);
  });
}

function openLevelMap() {
  buildLevelMap();
  $("level-map").hidden = false;
}

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PICTURE_W,
    y: ((event.clientY - rect.top) / rect.height) * PICTURE_H,
  };
}

for (const [canvas, key] of [[panelA, "a"], [panelB, "b"]]) {
  canvas.addEventListener("pointerdown", (event) => {
    const point = panelPoint(event, canvas);
    state.crosshair.x = point.x;
    state.crosshair.y = point.y;
    markAt(point.x, point.y, key);
  });
  canvas.addEventListener("pointermove", (event) => {
    const point = panelPoint(event, canvas);
    state.lens.x = point.x;
    state.lens.y = point.y;
    state.lens.panel = key;
  });
}

$("btn-hint").addEventListener("click", useHint);
$("btn-restart").addEventListener("click", () => { playClick(); startLevel(state.levelIndex); });
$("btn-pause").addEventListener("click", () => togglePause());
$("btn-menu").addEventListener("click", () => { playClick(); openLevelMap(); });
$("btn-close-map").addEventListener("click", () => { $("level-map").hidden = true; });
$("btn-lens").addEventListener("click", () => {
  state.lens.on = !state.lens.on;
  playClick();
  setMessage(state.lens.on
    ? "Magnifier on — move over either panel to inspect details up close."
    : "Magnifier off.", "");
  syncHud();
});
$("btn-sound").addEventListener("click", () => {
  progress.sound = setSoundEnabled(!soundEnabled());
  saveProgress(progress);
  syncHud();
  if (progress.sound) playClick();
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (!$("level-map").hidden) {
    if (key === "escape") $("level-map").hidden = true;
    return;
  }
  const step = event.shiftKey ? 26 : 11;
  if (key.startsWith("arrow")) {
    event.preventDefault();
    state.crosshair.visible = true;
    if (key === "arrowleft") state.crosshair.x -= step;
    if (key === "arrowright") state.crosshair.x += step;
    if (key === "arrowup") state.crosshair.y -= step;
    if (key === "arrowdown") state.crosshair.y += step;
    state.crosshair.x = Math.max(0, Math.min(PICTURE_W, state.crosshair.x));
    state.crosshair.y = Math.max(0, Math.min(PICTURE_H, state.crosshair.y));
    state.lens.x = state.crosshair.x;
    state.lens.y = state.crosshair.y;
  } else if (key === "enter" || key === " ") {
    event.preventDefault();
    if (state.crosshair.visible) markAt(state.crosshair.x, state.crosshair.y, "b");
  } else if (key === "h") useHint();
  else if (key === "m") $("btn-lens").click();
  else if (key === "p") togglePause();
  else if (key === "r") startLevel(state.levelIndex);
  else if (key === "s") $("btn-sound").click();
  else if (key === "escape") openLevelMap();
  else if (/^[1-6]$/.test(key)) {
    const index = Number(key) - 1;
    if (index + 1 <= progress.unlocked) startLevel(index);
    else setMessage(`Scene ${index + 1} is still locked — clear the scene before it first.`, "bad");
  }
});

// Countdown loop; rendering runs on the same frame clock.
let lastTick = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.playing && !state.paused && !state.finished) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      syncHud();
      loseLevel();
    } else if (Math.ceil(state.timeLeft) !== Math.ceil(state.timeLeft + dt)) {
      syncHud();
    }
  }
  draw(now);
  requestAnimationFrame(frame);
}

// Demo / screenshot staging and a self-test hook, driven by URL params.
// Normal play never sets them; they only pre-arrange honest game state.
function applyDemoParams() {
  const params = new URLSearchParams(window.location.search);
  if (params.has("autotest")) return runAutotest();
  if (!params.has("demo")) return false;
  const index = Math.max(0, Math.min(LEVELS.length - 1, Number(params.get("demo")) || 0));
  progress.unlocked = LEVELS.length;
  startLevel(index);
  const foundCount = Math.max(0, Math.min(state.level.diffs.length - 1, Number(params.get("found")) || 0));
  state.level.diffs.slice(0, foundCount).forEach((diff, i) => {
    state.found.add(diff.id);
    state.score += 100 * (1 + Math.min(i, 5));
  });
  state.combo = Math.max(0, foundCount - 1);
  state.mistakes = Number(params.get("mistakes")) || 0;
  if (params.has("time")) state.timeLeft = Number(params.get("time"));
  if (params.has("hint")) {
    const next = state.level.diffs[foundCount];
    if (next) {
      state.hintId = next.id;
      state.hintUntil = performance.now() + 60000;
      state.hintsLeft -= 1;
      state.hintsUsed += 1;
    }
  }
  if (params.has("lens")) {
    state.lens.on = true;
    state.lens.panel = params.get("lens") === "a" ? "a" : "b";
    const target = state.level.diffs[Math.min(foundCount + 1, state.level.diffs.length - 1)];
    state.lens.x = target.x;
    state.lens.y = target.y;
  }
  if (params.has("crosshair")) state.crosshair.visible = true;
  setMessage(
    `${state.found.size} found, ${remaining()} still hiding in ${state.level.name}. ` +
      "Click a difference on either panel.",
    "good",
  );
  syncHud();
  draw(performance.now());
  return true;
}

function runAutotest() {
  const results = [];
  const check = (name, ok) => results.push(`${name}:${ok ? "pass" : "FAIL"}`);
  startLevel(0);
  check("level1-diffs", state.level.diffs.length === 7);
  const first = state.level.diffs[0];
  markAt(first.x, first.y, "b");
  check("find-registers", state.found.has(first.id) && remaining() === 6);
  const scoreAfterFind = state.score;
  markAt(280, 400, "a");
  check("mistake-penalty", state.mistakes === 1 && state.score === scoreAfterFind);
  const hintsBefore = state.hintsLeft;
  useHint();
  check("hint-rings", state.hintsLeft === hintsBefore - 1 && state.hintId !== null);
  for (const diff of state.level.diffs.slice(1)) markAt(diff.x, diff.y, "a");
  check("level1-clear", state.finished && remaining() === 0);
  check("unlock-next", progress.unlocked >= 2);
  startLevel(5);
  check("level6-diffs", state.level.diffs.length === 10);
  togglePause(true);
  check("pause", state.paused === true);
  togglePause(false);
  check("resume", state.paused === false);
  const summary = `AUTOTEST ${results.join(" ")}`;
  document.title = summary;
  document.body.dataset.autotest = summary;
  setMessage(summary, results.some((r) => r.includes("FAIL")) ? "bad" : "good");
  syncHud();
  return true;
}

if (!applyDemoParams()) startLevel(0);
requestAnimationFrame(frame);
