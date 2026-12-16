// Progress persistence: unlocked scenes, best stars and best score per
// scene, kept in localStorage under one versioned key.
const KEY = "lantern-row-progress-v1";

const EMPTY = { unlocked: 1, stars: {}, bestScore: {}, sound: true };

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    return {
      unlocked: Math.max(1, parsed.unlocked || 1),
      stars: parsed.stars || {},
      bestScore: parsed.bestScore || {},
      sound: parsed.sound !== false,
    };
  } catch {
    return { ...EMPTY };
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Private-mode storage failures must never break play.
  }
}

export function recordWin(progress, levelIndex, levelId, stars, score, levelCount) {
  progress.unlocked = Math.min(levelCount, Math.max(progress.unlocked, levelIndex + 2));
  progress.stars[levelId] = Math.max(progress.stars[levelId] || 0, stars);
  progress.bestScore[levelId] = Math.max(progress.bestScore[levelId] || 0, score);
  saveProgress(progress);
  return progress;
}

export function totalStars(progress) {
  return Object.values(progress.stars).reduce((sum, n) => sum + n, 0);
}
