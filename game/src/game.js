// The round: title → play → over. One round is 120 seconds; reach the target score to
// win. Every word reshapes the well, and a word that shares a letter with the previous
// word scores double — the weave.
import { MIN_WORD, TARGET_SCORE, TIMER_SECONDS, WEAVE_MULTIPLIER, lengthBonus, LETTER_POINTS } from './config.js';
import { applyWord, canForm, createBoard, ensurePlayable, locateWord, validWord } from './board.js';
import { WORDS } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** Points for a word: its letters' points plus a length bonus, doubled on a weave. */
export function scoreWord(word, previous) {
  let points = 0;
  for (const letter of word) points += LETTER_POINTS[letter] ?? 1;
  points += lengthBonus(word.length);
  const weaves = previous !== null && [...word].some((letter) => previous.includes(letter));
  return { points: weaves ? points * WEAVE_MULTIPLIER : points, weaves };
}

export function createGame(random) {
  const board = createBoard(random);
  const game = {
    screen: SCREEN_TITLE,
    board,
    random,
    selection: [],
    timeLeft: TIMER_SECONDS,
    score: 0,
    target: TARGET_SCORE,
    previousWord: null,
    wordsFound: [],
    feedback: '',
    feedbackKind: 'info',
    feedbackAt: 0,
    best: 0,
    won: false,
    elapsed: 0,
  };
  return game;
}

export function startRound(game) {
  game.screen = SCREEN_PLAY;
  game.selection = [];
  game.timeLeft = TIMER_SECONDS;
  game.score = 0;
  game.previousWord = null;
  game.wordsFound = [];
  game.feedback = 'Spell a word — tap the tiles!';
  game.feedbackKind = 'info';
  game.won = false;
  game.elapsed = 0;
}

/** The word the player has tapped so far, in tap order. */
export function currentWord(game) {
  return game.selection.map((p) => game.board.grid[p.row][p.col]).join('');
}

/** Tap a tile: add it to the word, or peel it (and any after it) back off. */
export function tapTile(game, row, col) {
  if (game.screen !== SCREEN_PLAY) return;
  const index = game.selection.findIndex((p) => p.row === row && p.col === col);
  if (index === -1) {
    game.selection.push({ row, col });
  } else {
    game.selection = game.selection.slice(0, index);
  }
}

/** Clear the current selection without submitting. */
export function clearSelection(game) {
  game.selection = [];
}

/** Undo the last tapped tile. */
export function undoTile(game) {
  game.selection.pop();
}

/** Submit the tapped word. Returns true when a word was accepted. */
export function submitWord(game) {
  if (game.screen !== SCREEN_PLAY) return false;
  const word = currentWord(game);
  if (word.length < MIN_WORD) {
    game.feedback = `"${word || '…'}" is too short — words need ${MIN_WORD}+ letters.`;
    game.feedbackKind = 'bad';
    return false;
  }
  if (!validWord(word)) {
    game.feedback = `"${word}" is not in the word list. Try another!`;
    game.feedbackKind = 'bad';
    game.selection = [];
    return false;
  }
  if (!canForm(game.board, word)) {
    game.feedback = 'Those letters are not on the board anymore.';
    game.feedbackKind = 'bad';
    game.selection = [];
    return false;
  }
  const positions = locateWord(game.board, word);
  if (positions === null) {
    game.feedback = 'Those letters are not on the board anymore.';
    game.feedbackKind = 'bad';
    game.selection = [];
    return false;
  }
  const { points, weaves } = scoreWord(word, game.previousWord);
  game.score += points;
  game.previousWord = word;
  game.wordsFound.push({ word, points, weaves });
  game.feedback = weaves
    ? `WEAVE ×2! "${word}" scores ${points}.`
    : `"${word}" scores ${points}.`;
  game.feedbackKind = 'good';
  applyWord(game.board, positions);
  ensurePlayable(game.board, dictionaryWords(), game.random);
  game.selection = [];
  return true;
}

/** Advance the clock; ends the round at zero. */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY) return;
  game.elapsed += dt;
  game.timeLeft = Math.max(0, TIMER_SECONDS - game.elapsed);
  if (game.timeLeft <= 0) {
    game.screen = SCREEN_OVER;
    game.won = game.score >= game.target;
    game.feedback = game.won
      ? `You beat the target with ${game.score} points!`
      : `Time! ${game.score} of ${game.target} — so close.`;
  }
}

/** The dictionary as an array, for the autopilot's word search. */
export function dictionaryWords() {
  return [...WORDS];
}
