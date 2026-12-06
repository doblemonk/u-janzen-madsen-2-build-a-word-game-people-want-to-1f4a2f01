// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The 6x6 well of letter tiles. */
export const GRID = { cols: 6, rows: 6, tile: 76, gap: 10, x: 92, y: 128 };

/** Seconds on the clock, and the score that wins the round. */
export const TIMER_SECONDS = 120;
export const TARGET_SCORE = 200;

/** A word must be at least this long to count. */
export const MIN_WORD = 3;

/** Letter points, Scrabble-style: common letters are cheap, rare ones pay. */
export const LETTER_POINTS = {
  A: 1, E: 1, I: 1, O: 1, N: 1, R: 1, T: 1, L: 1, S: 1, U: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

/** How often each letter is dealt into the well (Scrabble-style bag). */
export const LETTER_BAG = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4,
  M: 2, N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1,
};

/** Length bonus on top of the letters' points. */
export function lengthBonus(len) {
  if (len >= 7) return 15;
  if (len === 6) return 10;
  if (len === 5) return 5;
  if (len === 4) return 2;
  return 0;
}

/** A word that shares a letter with the previous word scores double: the weave. */
export const WEAVE_MULTIPLIER = 2;

export const PALETTE = {
  backdrop: '#f7f0dd',
  paper: '#fffaf0',
  ink: '#22303c',
  muted: '#7a6f5d',
  tile: '#e2703a',
  tileEdge: '#b34d22',
  tileText: '#fffaf0',
  tileSelected: '#2e7d6b',
  tileSelectedEdge: '#1d5c4e',
  tileHint: '#f2c94c',
  accent: '#2e7d6b',
  danger: '#c0392b',
  gold: '#b8860b',
  panel: '#efe6cf',
  line: '#d8cbb0',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'wordwell.best';
