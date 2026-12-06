// Boot and the one loop: input is read as it arrives, the clock advances in fixed 1/60 s
// steps, and the renderer paints what is there. The game moves between three screens:
// title, play and game over.
//
// ?seed=N fixes the dealt letters. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, FIELD, TIMER_SECONDS } from './config.js';
import { createRandom } from './random.js';
import { BUTTONS, createRenderer } from './render.js';
import { createGame, startRound, submitWord, tapTile, tick, undoTile, clearSelection, dictionaryWords, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './game.js';
import { findWord, locateWord } from './board.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';

const STEP = 1 / 60;
/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const game = createGame(createRandom(seed));
const renderer = createRenderer(canvas);

// A testing hook: automated play-tests drive the game through this handle, and it lets a
// player inspect the round in the console. It changes nothing about how the game plays.
window.__wordwell = game;
window.__wordwellPlan = () => {
  if (game.screen !== SCREEN_PLAY) return null;
  const word = findWord(game.board, dictionaryWords(), game.random, 3, 7);
  if (word === null) return null;
  const positions = locateWord(game.board, word);
  return positions === null ? null : { word, positions };
};

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

/** Fit the 1280x720 field into the window, letterboxed, and tell input the mapping. */
function fitView(input) {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  const offsetX = (window.innerWidth - FIELD.width * scale) / 2;
  const offsetY = (window.innerHeight - FIELD.height * scale) / 2;
  canvas.style.width = `${FIELD.width * scale}px`;
  canvas.style.height = `${FIELD.height * scale}px`;
  canvas.style.left = `${offsetX}px`;
  canvas.style.top = `${offsetY}px`;
  if (input) input.setView(scale, offsetX, offsetY);
  return { scale, offsetX, offsetY };
}

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const scene = stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(game, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, (action) => {
    if (action.type === 'tile') {
      if (game.screen === SCREEN_TITLE) {
        startRound(game);
        announce('Round started. Spell a word — tap the tiles!');
      } else if (game.screen === SCREEN_OVER) {
        startRound(game);
      } else {
        tapTile(game, action.row, action.col);
      }
      return;
    }
    if (action.type === 'tap') {
      if (game.screen === SCREEN_TITLE) {
        startRound(game);
        return;
      }
      if (game.screen === SCREEN_OVER) {
        startRound(game);
        return;
      }
      if (game.screen === SCREEN_PLAY && action.x !== undefined) {
        const { scale, offsetX, offsetY } = fitView(null);
        const lx = (action.x - offsetX) / scale;
        const ly = (action.y - offsetY) / scale;
        const inRect = (r) => lx >= r.x && lx <= r.x + r.w && ly >= r.y && ly <= r.y + r.h;
        if (inRect(BUTTONS.spell)) submitWord(game);
        else if (inRect(BUTTONS.clear)) clearSelection(game);
      }
      return;
    }
    if (action.type === 'submit') {
      if (game.screen === SCREEN_TITLE) startRound(game);
      else if (game.screen === SCREEN_PLAY) {
        const before = game.score;
        if (submitWord(game)) announce(`Word accepted. Score ${game.score}.`);
        else if (game.score === before) announce(game.feedback);
      }
    } else if (action.type === 'undo') {
      if (game.screen === SCREEN_PLAY) undoTile(game);
    } else if (action.type === 'clear') {
      if (game.screen === SCREEN_PLAY) clearSelection(game);
    } else if (action.type === 'restart') {
      if (game.screen !== SCREEN_TITLE) startRound(game);
    }
  });
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  fitView(input);
  window.addEventListener('resize', () => fitView(input));

  function frame(now) {
    const elapsed = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    if (game.screen === SCREEN_PLAY) {
      accumulator += elapsed;
      while (accumulator >= STEP) {
        tick(game, STEP);
        accumulator -= STEP;
      }
      if (game.screen === SCREEN_OVER && game.score > best) {
        best = game.score;
        saveBest(best);
      }
    }
    if (game.screen !== screen) {
      screen = game.screen;
      if (screen === SCREEN_PLAY) announce(`Round started. ${TIMER_SECONDS} seconds, target ${game.target} points.`);
      else if (screen === SCREEN_OVER) announce(game.feedback);
    }
    renderer.draw(game, game.screen, best);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

canvas.width = FIELD.width;
canvas.height = FIELD.height;
if (shot) runShot(shot);
else runGame();
