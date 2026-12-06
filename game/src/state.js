// The game's state: where Mira is, what she carries, what she has done, and the one
// line of dialogue the box at the bottom shows. Nothing here touches the screen.
import { MIRA_START_X } from './config.js';

export const ITEM_KEY = 'key';
export const ITEM_OIL = 'oil';
export const ITEM_WICK = 'wick';

export const ITEM_NAMES = {
  [ITEM_KEY]: 'Brass Key',
  [ITEM_OIL]: 'Oil Can',
  [ITEM_WICK]: 'Spare Wick',
};

/** A fresh game: Mira starts with the brass key and the oil can, the lamp dark. */
export function createGameState() {
  return {
    miraX: MIRA_START_X,
    miraTargetX: MIRA_START_X,
    miraFacing: -1,
    miraWalking: false,
    walkBob: 0,
    inventory: [ITEM_KEY, ITEM_OIL],
    selectedItem: null,
    metCat: false,
    cellarOpen: false,
    hasWick: false,
    wickFitted: false,
    lanternLit: false,
    radioHeard: false,
    won: false,
    steps: 0,
    startedAt: Date.now(),
    speaker: 'Mira',
    dialogue: 'The lamp is dark, the storm is coming, and the supply ship reaches the rocks by midnight.',
    hoveredHotspot: null,
    mouseX: 0,
    mouseY: 0,
    beamAngle: -0.5,
    beamSweep: 0,
  };
}

/** Say a line out loud: who speaks, and what the dialogue box shows. */
export function say(state, speaker, line) {
  state.speaker = speaker;
  state.dialogue = line;
}

/** Take an item out of the inventory (it was used up). */
export function removeItem(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
  if (state.selectedItem === item) state.selectedItem = null;
}

/** Add an item, once, and announce it in the dialogue box. */
export function addItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

/** Seconds since the game started, for the ending screen. */
export function elapsedSeconds(state) {
  return Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
}
