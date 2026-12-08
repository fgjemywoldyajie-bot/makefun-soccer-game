# Make the best soccer game

[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/fgjemywoldyajie-bot/makefun-soccer-game/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/fgjemywoldyajie-bot/makefun-soccer-game/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)

make.fun bounty entry for @jemy-woldy-ajie.

- Competition: [Bounty page](https://make.fun/bounty/best-soccer-game-20261207-1600)
- Prize: $100.00 — deadline 2026-12-08T16:00:00Z
- Game: `game/index.html` — "Neon Street Soccer", an original 5v5 HTML5 canvas game.
  Pitch, two goals, two teams (blue = player, red = AI), ball physics, scoreboard,
  2-minute clock, full-time result screen. Controls: WASD/arrows to move the
  highlighted player, Space to shoot, click the pitch to send your player there,
  R restart, P pause. Sounds are tiny WebAudio beeps; no network, no assets.
- Program: `main.ts` (Node 22, no dependencies) copies `game/` to `/output/game/`.
- License: MIT (OSI-approved), see LICENSE.

Still to add before submission (parent step):
- `vendor/makefun-game.ts`, copied unchanged from the competition kit.
- `screenshots/` — 3 or 4 real renders of the game in desktop Chrome.

Run locally: `OUTPUT_DIR=./out node main.ts`, then open `out/game/index.html` in Chrome.
