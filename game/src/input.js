// Mouse and keyboard: click the ground to walk, click a hotspot to use it, click an
// inventory item to pick it up, Tab to cycle hotspots, Enter to use the one under the
// cursor, R to start over. Coordinates are translated into the canvas's own 1280x800.
import {
  DIALOGUE_Y, GROUND_Y, HOTSPOTS, INVENTORY_Y, INVENTORY_HEIGHT, VIEW_HEIGHT, VIEW_WIDTH,
  WALK_MAX_X, WALK_MIN_X,
} from './config.js';
import { createGameState } from './state.js';
import { clickHotspot, hotspotAt, useItemOnHotspot } from './hotspots.js';

export function createInput(canvas, state, onAction) {
  const input = { state, selectedSlot: -1 };

  function toCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT,
    };
  }

  function inventorySlotAt(x, y) {
    if (y < INVENTORY_Y || y > INVENTORY_Y + INVENTORY_HEIGHT) return -1;
    if (x < 170) return -1;
    const slot = Math.floor((x - 170) / 190);
    if (slot < 0 || slot >= state.inventory.length) return -1;
    if (x > 170 + slot * 190 + 170) return -1;
    return slot;
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = toCanvas(event);
    state.mouseX = point.x;
    state.mouseY = point.y;
    state.hoveredHotspot = point.y < DIALOGUE_Y ? hotspotAt(point.x, point.y) : null;
    canvas.style.cursor = state.hoveredHotspot ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (event) => {
    const point = toCanvas(event);
    if (state.won) return;
    const slot = inventorySlotAt(point.x, point.y);
    if (slot >= 0) {
      const item = state.inventory[slot];
      state.selectedItem = state.selectedItem === item ? null : item;
      onAction();
      return;
    }
    if (point.y >= DIALOGUE_Y) return;
    const spot = hotspotAt(point.x, point.y);
    if (spot) {
      if (state.selectedItem) useItemOnHotspot(state, state.selectedItem, spot.id);
      else clickHotspot(state, spot.id);
      onAction();
      return;
    }
    // Empty ground: walk there.
    state.miraTargetX = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, point.x));
    state.steps += 1;
    onAction();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
      const fresh = createGameState();
      Object.assign(state, fresh);
      onAction();
      return;
    }
    if (state.won) return;
    if (event.key === 'Tab') {
      event.preventDefault();
      cycleHotspot(state);
      onAction();
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const spot = state.hoveredHotspot;
      if (spot) {
        if (state.selectedItem) useItemOnHotspot(state, state.selectedItem, spot.id);
        else clickHotspot(state, spot.id);
        onAction();
      }
      return;
    }
    if (event.key === 'ArrowLeft' || event.key === 'a') {
      state.miraTargetX = Math.max(WALK_MIN_X, state.miraX - 60);
      onAction();
    }
    if (event.key === 'ArrowRight' || event.key === 'd') {
      state.miraTargetX = Math.min(WALK_MAX_X, state.miraX + 60);
      onAction();
    }
    if (event.key === 'Escape') {
      state.selectedItem = null;
      onAction();
    }
  });

  return input;
}

/** Tab cycles the hotspots left to right, putting the cursor label on each in turn. */
function cycleHotspot(state) {
  const spots = [...HOTSPOTS].sort((a, b) => a.x - b.x);
  const current = state.hoveredHotspot
    ? spots.findIndex((spot) => spot.id === state.hoveredHotspot.id)
    : -1;
  const next = spots[(current + 1) % spots.length];
  state.hoveredHotspot = next;
  state.mouseX = next.x;
  state.mouseY = next.y - next.r - 10;
}
