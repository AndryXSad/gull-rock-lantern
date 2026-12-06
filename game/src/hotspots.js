// What happens when Mira clicks a hotspot, with or without an item in hand. The
// puzzles follow the story, not brute force: the cat points at the cellar, the key
// opens it, the wick and the oil wake the lantern, and only a lit lantern opens the
// lighthouse. Wrong combinations answer in character instead of failing silently.
import { HOTSPOTS } from './config.js';
import { addItem, removeItem, say, ITEM_KEY, ITEM_OIL, ITEM_WICK } from './state.js';
import {
  CELLAR_EMPTY, CELLAR_LOCKED, CELLAR_OPENED, LIGHTHOUSE_DARK, LIGHTHOUSE_OPEN,
  catLine, lanternLine, radioLine, talkToCat,
} from './dialogue.js';

/** The hotspot whose circle holds (x, y), or null. */
export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    const dx = x - spot.x;
    const dy = y - spot.y;
    if (dx * dx + dy * dy <= spot.r * spot.r) return spot;
  }
  return null;
}

/** Click a hotspot with empty hands: look, listen, talk, or try the door. */
export function clickHotspot(state, id) {
  state.steps += 1;
  if (id === 'cat') {
    talkToCat(state);
    return;
  }
  if (id === 'radio') {
    say(state, 'Radio', radioLine(state));
    state.radioHeard = true;
    return;
  }
  if (id === 'lantern') {
    say(state, 'Mira', lanternLine(state));
    return;
  }
  if (id === 'cellar') {
    if (state.cellarOpen) say(state, 'Mira', CELLAR_EMPTY);
    else say(state, 'Mira', CELLAR_LOCKED);
    return;
  }
  if (id === 'lighthouse') {
    if (state.lanternLit) {
      say(state, 'Mira', LIGHTHOUSE_OPEN);
      state.won = true;
    } else {
      say(state, 'Mira', LIGHTHOUSE_DARK);
    }
  }
}

/** Use the selected inventory item on a hotspot. Returns true when it did something. */
export function useItemOnHotspot(state, item, id) {
  state.steps += 1;
  if (id === 'cellar' && item === ITEM_KEY && !state.cellarOpen) {
    state.cellarOpen = true;
    state.hasWick = true;
    addItem(state, ITEM_WICK);
    say(state, 'Mira', CELLAR_OPENED);
    return true;
  }
  if (id === 'lantern' && item === ITEM_WICK && !state.wickFitted) {
    state.wickFitted = true;
    removeItem(state, ITEM_WICK);
    say(state, 'Mira', 'Mira: "The spare wick slides in, clean and white. Now the oil — one careful pour."');
    return true;
  }
  if (id === 'lantern' && item === ITEM_OIL && state.wickFitted && !state.lanternLit) {
    state.lanternLit = true;
    removeItem(state, ITEM_OIL);
    say(state, 'Mira', 'Mira: "It catches! Warm gold light, spilling over the whole rock. Now — the lighthouse door!"');
    return true;
  }
  if (id === 'lantern' && item === ITEM_OIL && !state.wickFitted) {
    say(state, 'Mira', 'Mira: "Oil with no wick would just puddle. The lantern needs a fresh wick first — Barnaby said the cellar keeps spares."');
    return true;
  }
  if (id === 'cat' && item) {
    say(state, 'Barnaby', 'Barnaby: "Mrrp? That is not fish, girl. Talk to me, do not feed me tools."');
    return true;
  }
  if (id === 'lighthouse' && item === ITEM_KEY) {
    say(state, 'Mira', 'Mira: "No keyhole on this door — the lamp room opens only to its own light. The lantern first."');
    return true;
  }
  say(state, 'Mira', 'Mira: "That does nothing here."');
  return false;
}
