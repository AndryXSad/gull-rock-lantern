// Every line anyone says in Gull Rock. Barnaby the cat remembers what Mira has done:
// his greeting changes once she has opened the cellar, again once the wick is fitted,
// and once more when the lantern burns. The radio gives the one hint the story needs.
import { say } from './state.js';

export const CAT_FIRST_MEETING =
  'Barnaby: "Mrrp. The wick burned out last Tuesday, girl. Spare wicks sleep in the cellar — but that door sticks like a barnacle."';
export const CAT_AFTER_CELLAR =
  'Barnaby: "There it is — the spare wick. Fit it in the lantern, then give it oil. A lamp with no oil is just a pretty jar."';
export const CAT_AFTER_WICK =
  'Barnaby: "Good paws. Now the oil can. One careful pour, and the whole rock will glow again."';
export const CAT_AFTER_LIT =
  'Barnaby: "There she burns! Now the lighthouse door, quick — the ship is already past the outer buoy."';

export const RADIO_FIRST =
  'Radio: "...storm warning for Gull Rock... supply ship Maren Due... reaches the rocks by midnight... keep the light burning..."';
export const RADIO_AGAIN =
  'Radio: "...repeat, keep the light burning. The Maren Due is already past the outer buoy..."';

export const LANTERN_DARK =
  'Mira: "The brass lantern. Cold, empty, and the wick is a blackened stub. It needs a new wick — and oil."';
export const LANTERN_WICK_ONLY =
  'Mira: "The new wick sits snug in the lantern. Now it needs oil before it will burn."';
export const LANTERN_LIT_LINE =
  'Mira: "It catches! Warm gold light, spilling over the whole rock. Now — the lighthouse door!"';

export const CELLAR_LOCKED =
  'Mira: "The cellar door. Swollen shut with sea damp. It needs the brass key."';
export const CELLAR_OPENED =
  'Mira: "The key turns with a rusty groan... and there — a spare wick, wrapped in oilcloth. Just what Barnaby promised."';
export const CELLAR_EMPTY =
  'Mira: "The cellar is open. Dust, rope, and the smell of old storms. Nothing else I need down there."';

export const LIGHTHOUSE_DARK =
  'Mira: "The lighthouse door is barred from inside the lamp room. No light, no entry — the keeper\'s rule. Light the lantern first."';
export const LIGHTHOUSE_OPEN =
  'Mira: "The bolt slides back on its own — the lamp room knows its light is back. Up the stairs, and the beam will turn again!"';

export const ENDING_LINE =
  'The beam sweeps the storm. Far below, the Maren Due sounds her horn — safe. Gull Rock keeps its light, and Mira keeps her promise.';

/** Barnaby's line depends on how far Mira has come: he remembers. */
export function catLine(state) {
  if (state.lanternLit) return CAT_AFTER_LIT;
  if (state.wickFitted) return CAT_AFTER_WICK;
  if (state.cellarOpen) return CAT_AFTER_CELLAR;
  return CAT_FIRST_MEETING;
}

/** The radio's line, first time and after. */
export function radioLine(state) {
  return state.radioHeard ? RADIO_AGAIN : RADIO_FIRST;
}

/** What the lantern says when Mira looks at it. */
export function lanternLine(state) {
  if (state.lanternLit) return LANTERN_LIT_LINE;
  if (state.wickFitted) return LANTERN_WICK_ONLY;
  return LANTERN_DARK;
}

/** Speak Barnaby's remembered line and mark that they have met. */
export function talkToCat(state) {
  say(state, 'Barnaby', catLine(state));
  state.metCat = true;
}
