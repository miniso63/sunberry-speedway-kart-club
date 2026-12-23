# Sunberry Speedway — Kart Club

An original, fully offline kart racer built for the make.fun bounty
"Make the best kart racer game". Everything — art, names, sounds, code —
is original and drawn/generated in code; there are no external assets and
no network requests.

## Play

Open `game/index.html` in a desktop browser (Chrome recommended). It runs
from static files, offline.

- **Drive:** W A S D or arrow keys
- **Use item:** Space
- **Drift:** Shift + steer (gives a small boost)
- **Mouse:** click menu buttons and kart colours; hold to accelerate
- **Restart:** R · **Mute:** M

## The race

8 karts (you + 7 AI rivals) on a sunny spline circuit with a pond,
grandstand, hot-air balloons and a start arch. 3 laps, live standings,
minimap, lap/position/time/speed HUD, countdown start lights and a
results podium.

Item boxes (★) grant one of:

- 🍓 **Turbo Berry** — a burst of speed
- 🫧 **Bubble Shield** — blocks jam blobs
- 🍇 **Jam Blob** — drop a sticky trap behind you
- ☄️ **Comet Star** — rare: speed + invincibility

Boost pads, off-road slowdown, kart-to-kart bumps and gentle
rubber-banding keep the pack close.

## Entry layout

- `main.ts` — Node 22 entrypoint; copies the game + screenshots to `out/`
  and writes `out/dossier.json`
- `game/index.html` — the complete game (single static file)
- `screenshots/` — real renders of the game (menu, grid, race, results)
- `LICENSE` — MIT

## Submission status

- Screenshots in `screenshots/` are real renders of this game's own canvas
  code (menu, starting grid, mid-race, results), 1280×720.
- `.makefun/owner.json` names the entrant's payout wallet.
- `vendor/makefun-game.ts` is copied unchanged from the bounty kit and
  `main.ts` hands the dossier in through its `buildDossier`
  (`MAKEFUN_OUTPUT_DIR=out node main.ts`).
- Still to do before submitting: attach the AI transcript bundle.

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600) [![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/miniso63/sunberry-speedway-kart-club/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600) [![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/miniso63/sunberry-speedway-kart-club/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
