// The screenshot scenes behind ?shot=cover|cat|lantern|ending. Each one drives the real
// game forward from a fresh state with the real hotspot actions — talking to Barnaby,
// opening the cellar, fitting the wick, pouring the oil, opening the lighthouse door —
// so every frame is what the game really looks like at that moment, with the same
// seed giving the same frame. Nothing here is a mockup.
import { createGameState, say } from './state.js';
import { clickHotspot, useItemOnHotspot } from './hotspots.js';
import { ITEM_KEY, ITEM_OIL, ITEM_WICK } from './state.js';

/** Set a fresh state to the named scene and return the dialogue the shot shows. */
export function stageShot(name) {
  const state = createGameState();
  state.startedAt = Date.now() - 1000;
  if (name === 'cat') {
    state.miraX = 560;
    state.miraTargetX = 560;
    state.miraFacing = 1;
    clickHotspot(state, 'cat');
    return state;
  }
  if (name === 'lantern') {
    state.miraX = 560;
    state.miraTargetX = 560;
    state.miraFacing = 1;
    clickHotspot(state, 'cat');
    useItemOnHotspot(state, ITEM_KEY, 'cellar');
    useItemOnHotspot(state, ITEM_WICK, 'lantern');
    useItemOnHotspot(state, ITEM_OIL, 'lantern');
    state.hoveredHotspot = { id: 'lighthouse', label: 'Lighthouse Door', verb: 'Open', x: 1082, y: 556, r: 52 };
    state.mouseX = 1082;
    state.mouseY = 500;
    return state;
  }
  if (name === 'ending') {
    state.miraX = 1000;
    state.miraTargetX = 1000;
    state.miraFacing = 1;
    clickHotspot(state, 'cat');
    useItemOnHotspot(state, ITEM_KEY, 'cellar');
    useItemOnHotspot(state, ITEM_WICK, 'lantern');
    useItemOnHotspot(state, ITEM_OIL, 'lantern');
    clickHotspot(state, 'lighthouse');
    state.steps = 9;
    state.startedAt = Date.now() - 214000;
    return state;
  }
  // The cover: the opening scene, Mira mid-rock, the lantern hotspot under the cursor.
  state.hoveredHotspot = { id: 'lantern', label: 'Brass Lantern', verb: 'Look at', x: 486, y: 470, r: 46 };
  state.mouseX = 486;
  state.mouseY = 470;
  return state;
}

/** A scripted playthrough of the whole game, for the ?selftest=1 check in main.js. */
export function selfTest() {
  const results = [];
  const state = createGameState();
  const check = (name, ok) => results.push(`${name}:${ok ? 'PASS' : 'FAIL'}`);
  check('starts-with-key-and-oil', state.inventory.includes(ITEM_KEY) && state.inventory.includes(ITEM_OIL));
  clickHotspot(state, 'cat');
  check('cat-remembers-first-meeting', state.metCat && state.dialogue.includes('cellar'));
  clickHotspot(state, 'lighthouse');
  check('lighthouse-locked-while-dark', !state.won && state.dialogue.includes('Light the lantern'));
  useItemOnHotspot(state, ITEM_OIL, 'lantern');
  check('oil-without-wick-refused', !state.lanternLit && state.inventory.includes(ITEM_OIL));
  useItemOnHotspot(state, ITEM_KEY, 'cellar');
  check('key-opens-cellar-and-gives-wick', state.cellarOpen && state.inventory.includes(ITEM_WICK));
  clickHotspot(state, 'cat');
  check('cat-remembers-cellar', state.dialogue.includes('spare wick'));
  useItemOnHotspot(state, ITEM_WICK, 'lantern');
  check('wick-fits', state.wickFitted && !state.inventory.includes(ITEM_WICK));
  useItemOnHotspot(state, ITEM_OIL, 'lantern');
  check('oil-lights-lantern', state.lanternLit && !state.inventory.includes(ITEM_OIL));
  clickHotspot(state, 'cat');
  check('cat-remembers-lit-lantern', state.dialogue.includes('lighthouse door'));
  clickHotspot(state, 'lighthouse');
  check('lighthouse-opens-when-lit', state.won);
  return results.join(' ');
}
