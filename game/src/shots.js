// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh game for a fixed number of steps, steered by a simple autopilot that finds
// real words on the board, so the frame is what a short game really looks like and the same
// seed always gives the same frame.
import { findWord, locateWord } from './board.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, dictionaryWords, startRound, submitWord, tapTile, tick } from './game.js';

const STEP = 1 / 60;
const START_STEPS = 0;
const PLAY_SECONDS = 16;
const END_SECONDS = 130;

/** Play one word: find the best word the board allows and tap it out, then submit. */
function playOneWord(game, minLen, maxLen) {
  const word = findWord(game.board, dictionaryWords(), game.random, minLen, maxLen);
  if (word === null) return false;
  const positions = locateWord(game.board, word);
  if (positions === null) return false;
  for (const position of positions) tapTile(game, position.row, position.col);
  return submitWord(game);
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'end') {
    for (let i = 0; i < START_STEPS; i += 1) tick(game, STEP);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  startRound(game);
  const seconds = name === 'end' ? END_SECONDS : PLAY_SECONDS;
  const minLen = name === 'end' ? 3 : 4;
  const maxLen = name === 'end' ? 3 : 6;
  // One word every ~1.2 seconds of play; the end scene's pilot only takes short words,
  // so it runs out of time below the target, as a hurried player does.
  const stepsPerWord = Math.round(1.2 / STEP);
  for (let step = 0; step < seconds / STEP; step += 1) {
    if (step % stepsPerWord === 0) playOneWord(game, minLen, maxLen);
    tick(game, STEP);
    if (game.screen === SCREEN_OVER) break;
  }
  if (name === 'play' && game.screen === SCREEN_PLAY) {
    // Leave a word half-tapped, so the frame shows a word in progress.
    const word = findWord(game.board, dictionaryWords(), game.random, 3, 5);
    if (word !== null) {
      const positions = locateWord(game.board, word);
      if (positions !== null) {
        const half = positions.slice(0, Math.max(1, Math.floor(positions.length / 2)));
        for (const position of half) tapTile(game, position.row, position.col);
      }
    }
  }
  return { screen: game.screen, best: game.score };
}
