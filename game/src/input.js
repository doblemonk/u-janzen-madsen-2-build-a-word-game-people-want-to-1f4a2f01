// Mouse and keyboard: tap tiles, Enter to spell, Backspace to undo, Esc to clear,
// R to play again, Enter to start. All input is mapped here so the game logic never
// sees a raw event.
import { GRID } from './config.js';

export const ACTION_START = 'start';
export const ACTION_SUBMIT = 'submit';
export const ACTION_UNDO = 'undo';
export const ACTION_CLEAR = 'clear';
export const ACTION_RESTART = 'restart';

function tileAt(x, y, scale, offsetX, offsetY) {
  const lx = (x - offsetX) / scale;
  const ly = (y - offsetY) / scale;
  const col = Math.floor((lx - GRID.x) / (GRID.tile + GRID.gap));
  const row = Math.floor((ly - GRID.y) / (GRID.tile + GRID.gap));
  if (col < 0 || col >= GRID.cols || row < 0 || row >= GRID.rows) return null;
  const inX = lx - GRID.x - col * (GRID.tile + GRID.gap);
  const inY = ly - GRID.y - row * (GRID.tile + GRID.gap);
  if (inX < 0 || inX > GRID.tile || inY < 0 || inY > GRID.tile) return null;
  return { row, col };
}

export function createInput(canvas, onAction) {
  let scale = 1;
  let offsetX = 0;
  let offsetY = 0;

  function setView(nextScale, nextOffsetX, nextOffsetY) {
    scale = nextScale;
    offsetX = nextOffsetX;
    offsetY = nextOffsetY;
  }

  function handlePointer(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const tile = tileAt(x, y, scale, offsetX, offsetY);
    if (tile !== null) onAction({ type: 'tile', ...tile });
    else onAction({ type: 'tap', x, y });
  }

  function handleKey(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onAction({ type: ACTION_SUBMIT });
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      onAction({ type: ACTION_UNDO });
    } else if (event.key === 'Escape') {
      onAction({ type: ACTION_CLEAR });
    } else if (event.key === 'r' || event.key === 'R') {
      onAction({ type: ACTION_RESTART });
    }
  }

  canvas.addEventListener('pointerdown', handlePointer);
  window.addEventListener('keydown', handleKey);
  return { setView };
}
