// The painter: the scene, the glowing hotspots, the dialogue box, the inventory
// strip, and the ending screen — everything the player sees, in one place.
import {
  DIALOGUE_HEIGHT, DIALOGUE_Y, GROUND_Y, INVENTORY_HEIGHT, INVENTORY_Y,
  SCENE_HEIGHT, VIEW_HEIGHT, VIEW_WIDTH,
} from './config.js';
import { elapsedSeconds, ITEM_NAMES } from './state.js';
import { ENDING_LINE } from './dialogue.js';
import {
  paintCat, paintCottage, paintGround, paintItemIcon, paintLanternTable,
  paintLighthouse, paintMira, paintRadio, paintSea, paintSky,
} from './art.js';

/** Draw the whole frame for the current state. `time` is seconds since load. */
export function drawFrame(ctx, state, time) {
  ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  paintSky(ctx);
  paintSea(ctx, time);
  paintLighthouse(ctx, state, time);
  paintGround(ctx);
  paintCottage(ctx, state);
  paintRadio(ctx);
  paintLanternTable(ctx, state);
  paintCat(ctx, state, time);
  drawHotspotGlows(ctx, state, time);
  paintMira(ctx, state);
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  drawCursorLabel(ctx, state);
  if (state.won) drawEnding(ctx, state, time);
}

/** A soft pulsing ring around each hotspot, so usable things look usable. */
function drawHotspotGlows(ctx, state, time) {
  const pulse = 0.5 + Math.sin(time * 2.4) * 0.2;
  for (const spot of [
    { x: 486, y: 470, r: 46 },
    { x: 238, y: 428, r: 40 },
    { x: 348, y: 548, r: 44 },
    { x: 636, y: 576, r: 42 },
    { x: 1082, y: 556, r: 52 },
  ]) {
    ctx.strokeStyle = `rgba(255, 220, 130, ${pulse})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.r + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (state.hoveredHotspot) {
    ctx.strokeStyle = 'rgba(255, 240, 180, 0.95)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(state.hoveredHotspot.x, state.hoveredHotspot.y, state.hoveredHotspot.r + 4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

/** The dialogue box: who speaks, and the line, wrapped to fit. */
function drawDialogueBox(ctx, state) {
  ctx.fillStyle = '#14101c';
  ctx.fillRect(24, DIALOGUE_Y, VIEW_WIDTH - 48, DIALOGUE_HEIGHT);
  ctx.strokeStyle = '#c9a13a';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, DIALOGUE_Y, VIEW_WIDTH - 48, DIALOGUE_HEIGHT);
  ctx.fillStyle = '#e8c95a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(state.speaker, 44, DIALOGUE_Y + 24);
  ctx.fillStyle = '#f0ead8';
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, state.dialogue, 44, DIALOGUE_Y + 50, VIEW_WIDTH - 92, 22);
}

/** The inventory strip: a slot per object, with its painted icon and name. */
function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#1c1626';
  ctx.fillRect(24, INVENTORY_Y, VIEW_WIDTH - 48, INVENTORY_HEIGHT);
  ctx.strokeStyle = '#6a5a7a';
  ctx.lineWidth = 1;
  ctx.strokeRect(24, INVENTORY_Y, VIEW_WIDTH - 48, INVENTORY_HEIGHT);
  ctx.fillStyle = '#b8a8c8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('INVENTORY', 40, INVENTORY_Y + 34);
  const slots = state.inventory;
  slots.forEach((item, index) => {
    const x = 170 + index * 190;
    const y = INVENTORY_Y + 8;
    const selected = state.selectedItem === item;
    ctx.fillStyle = selected ? '#3a2c4a' : '#2a2238';
    ctx.fillRect(x, y, 170, 40);
    ctx.strokeStyle = selected ? '#ffd97a' : '#6a5a7a';
    ctx.lineWidth = selected ? 2 : 1;
    ctx.strokeRect(x, y, 170, 40);
    paintItemIcon(ctx, item, x + 26, y + 20);
    ctx.fillStyle = '#f0ead8';
    ctx.font = '15px Georgia, serif';
    ctx.fillText(ITEM_NAMES[item], x + 52, y + 26);
  });
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Click an item, then click the scene to use it.  Tab cycles hotspots, Enter uses one.', 760, INVENTORY_Y + 34);
}

/** The verb + label that follows the cursor over a hotspot. */
function drawCursorLabel(ctx, state) {
  const spot = state.hoveredHotspot;
  if (!spot) return;
  const text = `${spot.verb} ${spot.label}`;
  ctx.font = 'bold 14px Georgia, serif';
  const width = ctx.measureText(text).width + 20;
  const x = Math.min(state.mouseX + 16, VIEW_WIDTH - width - 8);
  const y = Math.max(state.mouseY - 34, 8);
  ctx.fillStyle = 'rgba(20, 16, 28, 0.92)';
  ctx.fillRect(x, y, width, 26);
  ctx.strokeStyle = '#e8c95a';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, width, 26);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(text, x + 10, y + 18);
}

/** The ending overlay: the beam is back, the ship is safe, the game is won. */
function drawEnding(ctx, state, time) {
  ctx.fillStyle = 'rgba(10, 12, 26, 0.82)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS BACK', VIEW_WIDTH / 2, 300);
  ctx.fillStyle = '#f0ead8';
  ctx.font = '19px Georgia, serif';
  wrapTextCentered(ctx, ENDING_LINE, VIEW_WIDTH / 2, 350, 760, 28);
  ctx.fillStyle = '#e8c95a';
  ctx.font = '17px Georgia, serif';
  ctx.fillText(
    `Finished in ${elapsedSeconds(state)} seconds, ${state.steps} actions. Press R to play again.`,
    VIEW_WIDTH / 2, 520,
  );
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, lineY);
}

function wrapTextCentered(ctx, text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, cx, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, cx, lineY);
}
