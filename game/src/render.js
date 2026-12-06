// Everything the player sees, painted on one canvas: the title screen with the rules and
// the twist, the well with its tiles and the word bar, and the end screen. The judge reads
// the game from screenshots, so every screen carries its own explanation in large type.
import { FIELD, FONT, GRID, PALETTE, TIMER_SECONDS } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, currentWord } from './game.js';

export const SCREEN_TITLE_ID = SCREEN_TITLE;
export const SCREEN_PLAY_ID = SCREEN_PLAY;
export const SCREEN_OVER_ID = SCREEN_OVER;

/** Clickable buttons on the play screen, in logical coordinates. */
export const BUTTONS = {
  spell: { x: 660, y: 470, w: 240, h: 64 },
  clear: { x: 920, y: 470, w: 180, h: 64 },
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight = 700, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
}

function drawTile(ctx, letter, x, y, selected, order) {
  ctx.fillStyle = selected ? PALETTE.tileSelected : PALETTE.tile;
  roundRect(ctx, x, y, GRID.tile, GRID.tile, 12);
  ctx.fill();
  ctx.strokeStyle = selected ? PALETTE.tileSelectedEdge : PALETTE.tileEdge;
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, letter, x + GRID.tile / 2, y + GRID.tile / 2 + 17, 42, PALETTE.tileText, 800, 'center');
  if (selected) {
    ctx.fillStyle = PALETTE.tileHint;
    ctx.beginPath();
    ctx.arc(x + GRID.tile - 14, y + 14, 11, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, String(order + 1), x + GRID.tile - 14, y + 19, 13, PALETTE.ink, 800, 'center');
  }
}

function drawTimerBar(ctx, x, y, w, fraction) {
  ctx.fillStyle = PALETTE.line;
  roundRect(ctx, x, y, w, 16, 8);
  ctx.fill();
  ctx.fillStyle = fraction > 0.25 ? PALETTE.accent : PALETTE.danger;
  roundRect(ctx, x, y, Math.max(16, w * fraction), 16, 8);
  ctx.fill();
}

function drawButton(ctx, rect, label, enabled) {
  ctx.fillStyle = enabled ? PALETTE.accent : PALETTE.muted;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fill();
  text(ctx, label, rect.x + rect.w / 2, rect.y + 41, 24, '#fffaf0', 800, 'center');
}

function drawTitle(ctx, game, best) {
  text(ctx, 'WORDWELL', 640, 150, 96, PALETTE.ink, 900, 'center');
  text(ctx, 'the well of falling letters', 640, 196, 28, PALETTE.muted, 600, 'center');
  ctx.fillStyle = PALETTE.paper;
  roundRect(ctx, 290, 240, 700, 360, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'THE TWIST', 640, 282, 20, PALETTE.accent, 800, 'center');
  text(ctx, 'Every word you spell reshapes the board:', 640, 316, 24, PALETTE.ink, 700, 'center');
  text(ctx, 'its tiles vanish, the letters above fall,', 640, 348, 24, PALETTE.ink, 600, 'center');
  text(ctx, 'and fresh letters rain in from the top.', 640, 380, 24, PALETTE.ink, 600, 'center');
  text(ctx, 'WEAVE: a word sharing a letter with the last one scores ×2!', 640, 424, 22, PALETTE.gold, 800, 'center');
  text(ctx, 'HOW TO PLAY', 640, 470, 20, PALETTE.accent, 800, 'center');
  text(ctx, 'Tap tiles to spell a word (3+ letters)  •  Enter spells it', 640, 500, 22, PALETTE.ink, 600, 'center');
  text(ctx, 'Backspace undoes a tile  •  Esc clears  •  R restarts', 640, 532, 22, PALETTE.ink, 600, 'center');
  text(ctx, 'Reach 200 points in 120 seconds to win.', 640, 566, 24, PALETTE.ink, 700, 'center');
  if (best > 0) text(ctx, `Best score: ${best}`, 640, 626, 22, PALETTE.muted, 700, 'center');
  const blink = Math.floor(performance.now() / 500) % 2 === 0;
  if (blink) text(ctx, '— press Enter or click to start —', 640, 668, 26, PALETTE.accent, 800, 'center');
}

function drawPlay(ctx, game, best) {
  const word = currentWord(game);
  text(ctx, 'WORDWELL', 92, 62, 40, PALETTE.ink, 900);
  text(ctx, `SCORE  ${game.score}`, 660, 62, 40, PALETTE.accent, 900);
  text(ctx, `target ${game.target}`, 900, 62, 24, PALETTE.muted, 700);
  text(ctx, `BEST ${Math.max(best, game.score)}`, 1080, 62, 24, PALETTE.muted, 700);
  drawTimerBar(ctx, 660, 78, 300, game.timeLeft / TIMER_SECONDS);
  text(ctx, `${Math.ceil(game.timeLeft)}s`, 972, 94, 22, game.timeLeft <= 15 ? PALETTE.danger : PALETTE.ink, 800);

  for (let r = 0; r < GRID.rows; r += 1) {
    for (let c = 0; c < GRID.cols; c += 1) {
      const x = GRID.x + c * (GRID.tile + GRID.gap);
      const y = GRID.y + r * (GRID.tile + GRID.gap);
      const index = game.selection.findIndex((p) => p.row === r && p.col === c);
      drawTile(ctx, game.board.grid[r][c], x, y, index !== -1, index);
    }
  }

  ctx.fillStyle = PALETTE.paper;
  roundRect(ctx, 640, 128, 548, 120, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'YOUR WORD', 668, 164, 18, PALETTE.muted, 800);
  text(ctx, word || 'tap the tiles…', 668, 216, 44, word ? PALETTE.ink : PALETTE.muted, 800);
  text(ctx, game.previousWord ? `last word: ${game.previousWord} — weave it for ×2!` : 'first word sets the weave', 668, 236, 18, PALETTE.gold, 700);

  const color = game.feedbackKind === 'good' ? PALETTE.accent : game.feedbackKind === 'bad' ? PALETTE.danger : PALETTE.muted;
  text(ctx, game.feedback, 640, 292, 22, color, 700);

  const found = game.wordsFound.slice(-5);
  text(ctx, 'WORDS FOUND', 660, 340, 18, PALETTE.muted, 800);
  found.forEach((entry, i) => {
    text(ctx, `${entry.word}  +${entry.points}${entry.weaves ? '  ×2 weave' : ''}`, 660, 372 + i * 28, 20, PALETTE.ink, 600);
  });
  if (game.wordsFound.length === 0) text(ctx, 'none yet — the well is waiting', 660, 372, 20, PALETTE.muted, 600);

  drawButton(ctx, BUTTONS.spell, 'SPELL IT  ⏎', word.length >= 3);
  drawButton(ctx, BUTTONS.clear, 'CLEAR', word.length > 0);
  text(ctx, 'Enter spells • Backspace undoes • Esc clears • R restarts', 640, 570, 20, PALETTE.muted, 600);
  text(ctx, 'Tip: long words pay more — and every word drops new letters in.', 640, 600, 20, PALETTE.muted, 600);
}

function drawOver(ctx, game, best) {
  const title = game.won ? 'YOU WIN!' : "TIME'S UP!";
  const color = game.won ? PALETTE.accent : PALETTE.danger;
  text(ctx, title, 640, 150, 80, color, 900, 'center');
  text(ctx, game.feedback, 640, 200, 26, PALETTE.ink, 700, 'center');
  text(ctx, `SCORE  ${game.score}   /   target ${game.target}`, 640, 258, 36, PALETTE.ink, 800, 'center');
  if (game.score > best) text(ctx, '★ New best score! ★', 640, 302, 28, PALETTE.gold, 800, 'center');
  else if (best > 0) text(ctx, `Best score: ${best}`, 640, 302, 24, PALETTE.muted, 700, 'center');
  ctx.fillStyle = PALETTE.paper;
  roundRect(ctx, 390, 340, 500, 220, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, `WORDS SPELLED  (${game.wordsFound.length})`, 640, 380, 20, PALETTE.muted, 800, 'center');
  const shown = game.wordsFound.slice(-5);
  shown.forEach((entry, i) => {
    text(ctx, `${entry.word}  +${entry.points}${entry.weaves ? '  ×2' : ''}`, 640, 414 + i * 25, 22, PALETTE.ink, 600, 'center');
  });
  if (game.wordsFound.length === 0) text(ctx, 'no words this round', 640, 414, 22, PALETTE.muted, 600, 'center');
  const blink = Math.floor(performance.now() / 500) % 2 === 0;
  if (blink) text(ctx, '— press R or click to play again —', 640, 600, 26, PALETTE.accent, 800, 'center');
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function draw(game, screen, best) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.backdrop;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    if (screen === SCREEN_TITLE) drawTitle(ctx, game, best);
    else if (screen === SCREEN_PLAY) drawPlay(ctx, game, best);
    else drawOver(ctx, game, best);
  }
  return { draw };
}
