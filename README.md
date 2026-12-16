# lantern-harbor-twin-tales

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/errnex/lantern-harbor-twin-tales/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/errnex/lantern-harbor-twin-tales/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Lantern Harbor: Twin Tales** — a spot-the-difference tour of eight hand-painted
scenes with 72 differences in all: a dusk harbor, a rainy market, a coral reef,
an alpine village, a desert caravan, a neon night market, an autumn camp and a
dawn skyport. Every scene is drawn twice from the same canvas brushes; the twin
quietly flips 7–11 details (a crescent moon, a sleeping owl, a seahorse that
turned around). Click either picture to mark a find — gold rings and sparkles
land on both panels, the "still hiding" counter ticks down, misses cost five
seconds, hints pulse a ring, streaks raise the score, and holding Shift raises
a magnifier lens. Keyboard play included (arrows + Enter, H hint, P pause).

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The game is plain static files under `game/` (no build step, no network).
`main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`/output` and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
