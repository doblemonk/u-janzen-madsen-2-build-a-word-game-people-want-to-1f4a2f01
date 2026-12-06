// The well: a 6x6 grid of letter tiles. It deals letters from the bag, checks whether the
// letters on the board can form a word, and reshapes itself after every word — tiles above
// fall, fresh letters rain in from the top.
import { GRID, LETTER_BAG } from './config.js';
import { isWord } from './words.js';

function bagLetters() {
  const out = [];
  for (const [letter, count] of Object.entries(LETTER_BAG)) {
    for (let i = 0; i < count; i += 1) out.push(letter);
  }
  return out;
}

export function createBoard(random) {
  const bag = bagLetters();
  const deal = () => bag[random.int(bag.length)];
  const grid = [];
  for (let r = 0; r < GRID.rows; r += 1) {
    const row = [];
    for (let c = 0; c < GRID.cols; c += 1) row.push(deal());
    grid.push(row);
  }
  return { grid, deal };
}

/** The letters on the board, as a flat multiset of counts. */
function boardCounts(board) {
  const counts = {};
  for (const row of board.grid) {
    for (const letter of row) counts[letter] = (counts[letter] ?? 0) + 1;
  }
  return counts;
}

/** Can the letters currently on the board spell `word`? (Any tiles, any order.) */
export function canForm(board, word) {
  const counts = boardCounts(board);
  for (const letter of word) {
    if (!counts[letter]) return false;
    counts[letter] -= 1;
  }
  return true;
}

/**
 * Find a word the board can spell, preferring longer ones when `minLen`/`maxLen` allow.
 * Scans the dictionary in shuffled order so the same board gives different words.
 */
export function findWord(board, words, random, minLen = 3, maxLen = 7) {
  const shuffled = words.slice();
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = random.int(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  let best = null;
  for (const word of shuffled) {
    if (word.length < minLen || word.length > maxLen) continue;
    if (!canForm(board, word.toUpperCase())) continue;
    if (best === null || word.length > best.length) best = word.toUpperCase();
    if (best !== null && best.length >= maxLen) break;
  }
  return best;
}

/**
 * The tile positions that spell `word` on this board, in order — first unused tile of
 * each letter, scanning top to bottom, left to right.
 */
export function locateWord(board, word) {
  const used = new Set();
  const positions = [];
  for (const letter of word) {
    let found = false;
    for (let r = 0; r < GRID.rows && !found; r += 1) {
      for (let c = 0; c < GRID.cols && !found; c += 1) {
        if (used.has(`${r},${c}`)) continue;
        if (board.grid[r][c] === letter) {
          used.add(`${r},${c}`);
          positions.push({ row: r, col: c });
          found = true;
        }
      }
    }
    if (!found) return null;
  }
  return positions;
}

/**
 * Remove the tiles at `positions`, let the tiles above fall, and rain fresh letters in
 * from the top. Returns the new letters that dropped in, for the renderer's cascade.
 */
export function applyWord(board, positions) {
  const removed = new Set(positions.map((p) => `${p.row},${p.col}`));
  for (let c = 0; c < GRID.cols; c += 1) {
    const kept = [];
    for (let r = GRID.rows - 1; r >= 0; r -= 1) {
      if (!removed.has(`${r},${c}`)) kept.push(board.grid[r][c]);
    }
    let r = GRID.rows - 1;
    for (const letter of kept) board.grid[r][c] = letter, r -= 1;
    for (; r >= 0; r -= 1) board.grid[r][c] = board.deal();
  }
}

/** Is `word` a real word in the dictionary? */
export function validWord(word) {
  return isWord(word);
}

/**
 * Guarantee the well never dead-ends: if no word of 3+ letters can be spelled from the
 * letters on the board, re-deal the whole grid (up to 20 tries). A random deal almost
 * always has a word, but a player must never be stuck with a board that has none.
 */
export function ensurePlayable(board, words, random) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    if (findWord(board, words, random, 3, 7) !== null) return;
    for (let r = 0; r < GRID.rows; r += 1) {
      for (let c = 0; c < GRID.cols; c += 1) board.grid[r][c] = board.deal();
    }
  }
}
