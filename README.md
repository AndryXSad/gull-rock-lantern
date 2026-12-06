# The Last Light of Gull Rock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/AndryXSad/gull-rock-lantern/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/AndryXSad/gull-rock-lantern/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point and click adventure that plays offline in a desktop browser from static files — no network requests, no libraries, just canvas and JavaScript.

**The story:** the lamp of Gull Rock lighthouse is dark, a storm is coming, and the supply ship *Maren Due* reaches the rocks by midnight. Mira, the keeper's daughter in her yellow raincoat, must relight the light. Her only company is Barnaby, a grey tabby cat who remembers everything she has done — ask him, and his answers change as the night goes on.

**How it plays:** click the ground to walk, click glowing hotspots to look, listen, and talk. The brass key opens the swollen cellar door; a spare wick and a careful pour of oil wake the brass lantern; only a lit lantern opens the lighthouse door. Keyboard works too: arrows/WASD to walk, Tab to cycle hotspots, Enter to use one, R to start over.

**The puzzles, in story order:**

1. Talk to Barnaby — he points at the cellar and its spare wicks.
2. Use the Brass Key on the Cellar Door — gain the Spare Wick.
3. Use the Spare Wick on the Brass Lantern, then the Oil Can — the lantern burns.
4. Open the Lighthouse Door with the lantern lit — the beam turns again, and the ship is safe.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Screenshots live in `screenshots/` (the first by name is the cover); `main.ts` hands the game in by copying `game/` and `screenshots/` to `/output` and writing `/output/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html` — the page; `game/style.css` — page chrome
- `game/src/config.js` — canvas size, hotspot positions, walk bounds
- `game/src/state.js` — game state, inventory, dialogue line
- `game/src/dialogue.js` — every spoken line; Barnaby remembers
- `game/src/hotspots.js` — hotspot clicks and the puzzle chain
- `game/src/art.js` — the painted scene, drawn with canvas shapes alone
- `game/src/render.js` — the frame: scene, hotspots, dialogue, inventory, ending
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — synthesized WebAudio clicks, chimes, and the ship's horn
- `game/src/shots.js` — staged screenshot scenes and the scripted self-test
- `game/src/main.js` — boot and the game loop

---

<sub>Entered on [make.fun](https://make.fun/?ref=anzzz&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
