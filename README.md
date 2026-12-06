# Wordwell

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/doblemonk/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/doblemonk/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Wordwell — the well of falling letters. A small, complete word game: tap letter tiles to spell words in a 6×6 well. Every word you spell reshapes the board — its tiles vanish, the letters above fall, and fresh letters rain in from the top. A word that shares a letter with the last one scores double (the weave). Reach 200 points in 120 seconds to win.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No install, no network — the game is plain static files under `game/`.

## Rules

- Tap tiles to spell a word of 3 or more letters, then press Enter (or SPELL IT) to submit it.
- Letters score like Scrabble (common letters 1 point, rare ones up to 10); longer words earn a length bonus.
- **Weave:** a word sharing a letter with the previous word scores ×2 — chain your words.
- Spelled tiles vanish; the well refills from above, so the board never stays the same.
- **Win:** reach 200 points before the 120-second clock runs out. **Lose:** time runs out below 200.

## Controls

- Mouse: tap tiles to add them to your word (tap a selected tile to peel it back off); click SPELL IT or CLEAR.
- Keyboard: Enter spells the word, Backspace undoes the last tile, Esc clears, R starts a new round.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mc0tmh8p&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
