// The painted scene of Gull Rock, drawn with canvas shapes alone: a dusk sky, a
// restless sea, the keeper's cottage, the lighthouse, Mira in her yellow raincoat,
// Barnaby the cat, and the brass lantern on its table. Every hotspot is a real object
// in the painting, so the scene reads the same in a screenshot as in play.
import {
  GROUND_Y, SCENE_HEIGHT, SKY_HORIZON, SKY_MID, SKY_TOP, VIEW_WIDTH,
} from './config.js';

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** A soft brush dab: a translucent blob that gives the painting its texture. */
function dab(ctx, x, y, rx, ry, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ellipse(ctx, x, y, rx, ry);
  ctx.globalAlpha = 1;
}

/** The dusk sky: indigo at the top, violet in the middle, ember orange at the sea. */
export function paintSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, SKY_TOP);
  sky.addColorStop(0.55, SKY_MID);
  sky.addColorStop(1, SKY_HORIZON);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, 470);
  // Early stars, only high up where the sky is dark.
  ctx.fillStyle = '#f5eeda';
  const stars = [
    [60, 40], [150, 90], [240, 30], [330, 70], [430, 45], [520, 80], [610, 35],
    [700, 70], [790, 40], [880, 85], [960, 30], [1050, 65], [1140, 40], [1220, 80],
    [100, 140], [290, 130], [480, 150], [660, 120], [850, 140], [1100, 130],
  ];
  for (const [x, y] of stars) {
    ctx.globalAlpha = 0.5 + ((x * 7 + y * 3) % 5) / 10;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  // The moon, low and pale over the sea.
  ctx.fillStyle = '#f2e7c8';
  ellipse(ctx, 1060, 120, 34, 34);
  ctx.fillStyle = '#e3d3a4';
  ellipse(ctx, 1048, 112, 8, 7);
  ellipse(ctx, 1072, 132, 6, 5);
  // Slow clouds catching the last orange light, each a cluster of soft puffs.
  const cloudPuffs = [
    [180, 150, 60, 16], [230, 138, 70, 20], [290, 152, 62, 16], [250, 162, 80, 14],
    [720, 110, 70, 16], [780, 98, 80, 20], [850, 112, 66, 16], [800, 122, 90, 14],
  ];
  for (const [x, y, rx, ry] of cloudPuffs) {
    dab(ctx, x, y, rx, ry, '#6b4a68', 0.9);
    dab(ctx, x, y - 4, rx * 0.8, ry * 0.8, '#e08a4e', 0.18);
  }
}

/** The sea: dark bands with pale wave crests, and the moon's path on the water. */
export function paintSea(ctx, time) {
  const sea = ctx.createLinearGradient(0, 460, 0, 560);
  sea.addColorStop(0, '#3a3f66');
  sea.addColorStop(1, '#1c2340');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 460, VIEW_WIDTH, 100);
  ctx.fillStyle = '#e8c98a';
  ctx.globalAlpha = 0.25;
  ctx.fillRect(1020, 460, 80, 100);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#8fa3c8';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = 478 + row * 20;
    ctx.globalAlpha = 0.55 - row * 0.1;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_WIDTH; x += 16) {
      const wave = Math.sin((x + time * 30 + row * 90) / 55) * 3;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** The cliff top Mira walks on, with grass tufts and a worn path. */
export function paintGround(ctx) {
  const ground = ctx.createLinearGradient(0, 540, 0, SCENE_HEIGHT);
  ground.addColorStop(0, '#5d5a3a');
  ground.addColorStop(0.4, '#4a4630');
  ground.addColorStop(1, '#2e2c1e');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 540, VIEW_WIDTH, SCENE_HEIGHT - 540);
  ctx.fillStyle = '#6d6a45';
  for (let x = 20; x < VIEW_WIDTH; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, 556);
    ctx.lineTo(x + 4, 544);
    ctx.lineTo(x + 8, 556);
    ctx.fill();
  }
  // The worn path between cottage and lighthouse.
  ctx.fillStyle = '#7a6a4a';
  ctx.beginPath();
  ctx.moveTo(420, SCENE_HEIGHT);
  ctx.lineTo(470, 560);
  ctx.lineTo(1020, 560);
  ctx.lineTo(1080, SCENE_HEIGHT);
  ctx.closePath();
  ctx.fill();
  dab(ctx, 700, 600, 260, 10, '#8a7a55', 0.35);
}

/** The keeper's cottage: stone walls, a slate roof, a lit window, and the cellar door. */
export function paintCottage(ctx, state) {
  // Walls and roof.
  ctx.fillStyle = '#8d8578';
  ctx.fillRect(90, 380, 300, 180);
  ctx.fillStyle = '#7a7266';
  for (let y = 390; y < 550; y += 22) {
    ctx.fillRect(90, y, 300, 2);
  }
  ctx.fillStyle = '#4a3a34';
  ctx.beginPath();
  ctx.moveTo(70, 384);
  ctx.lineTo(240, 300);
  ctx.lineTo(410, 384);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d4a42';
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(120 + i * 52, 330 + (i % 2) * 18, 46, 4);
  }
  // The window, warm inside, with the old radio on its sill.
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(196, 408, 84, 72);
  ctx.fillStyle = state.lanternLit ? '#ffd98a' : '#e8a54e';
  ctx.fillRect(202, 414, 72, 60);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(238, 414);
  ctx.lineTo(238, 474);
  ctx.moveTo(202, 444);
  ctx.lineTo(274, 444);
  ctx.stroke();
  // The cellar door, low in the cottage wall, with a brass lock.
  ctx.fillStyle = state.cellarOpen ? '#14100c' : '#5a3d28';
  ctx.fillRect(318, 500, 62, 60);
  ctx.strokeStyle = '#3a2818';
  ctx.lineWidth = 3;
  ctx.strokeRect(318, 500, 62, 60);
  if (!state.cellarOpen) {
    ctx.fillStyle = '#c9a13a';
    ellipse(ctx, 372, 532, 6, 6);
    ctx.fillRect(370, 532, 4, 10);
  } else {
    ctx.fillStyle = '#0d0a07';
    ctx.fillRect(322, 504, 54, 52);
    ctx.fillStyle = '#e8c98a';
    ctx.font = '11px Georgia, serif';
    ctx.fillText('wick', 336, 534);
  }
  // The cottage door, and the chimney with a wisp of smoke.
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(120, 470, 56, 90);
  ctx.fillStyle = '#c9a13a';
  ellipse(ctx, 168, 516, 4, 4);
  ctx.fillStyle = '#6e6258';
  ctx.fillRect(330, 300, 34, 52);
  ctx.strokeStyle = 'rgba(220, 220, 220, 0.5)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(347, 296);
  ctx.quadraticCurveTo(360, 270, 352, 246);
  ctx.quadraticCurveTo(344, 226, 356, 208);
  ctx.stroke();
}

/** The radio on the cottage window sill, with its brass dial and aerial. */
export function paintRadio(ctx) {
  ctx.strokeStyle = '#3a3a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(238, 408);
  ctx.lineTo(258, 372);
  ctx.stroke();
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(214, 396, 48, 26);
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(214, 396, 48, 8);
  ctx.fillStyle = '#e8c98a';
  ellipse(ctx, 228, 412, 7, 7);
  ellipse(ctx, 250, 412, 5, 5);
}

/** The table by the cottage steps, holding the brass lantern. */
export function paintLanternTable(ctx, state) {
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(452, 500, 90, 10);
  ctx.fillRect(460, 510, 8, 50);
  ctx.fillRect(526, 510, 8, 50);
  paintLantern(ctx, 497, 478, state.lanternLit);
}

/** The brass lantern itself, dark or burning with a warm glow. */
export function paintLantern(ctx, x, y, lit) {
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 90);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.55)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = glow;
    ellipse(ctx, x, y, 90, 90);
  }
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(x - 16, y - 26, 32, 6);
  ctx.fillStyle = lit ? '#ffe9a8' : '#c9b98a';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 20);
  ctx.lineTo(x + 13, y - 20);
  ctx.lineTo(x + 10, y + 14);
  ctx.lineTo(x - 10, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6a4d1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 20);
  ctx.lineTo(x - 10, y + 14);
  ctx.moveTo(x + 13, y - 20);
  ctx.lineTo(x + 10, y + 14);
  ctx.stroke();
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(x - 12, y + 14, 24, 5);
  if (lit) {
    ctx.fillStyle = '#fff3c8';
    ellipse(ctx, x, y - 2, 5, 9);
  }
  // The handle.
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 26, 10, Math.PI, 0);
  ctx.stroke();
}

/** The lighthouse on the right cliff: striped tower, lamp room, and its beam. */
export function paintLighthouse(ctx, state, time) {
  const baseX = 1010;
  const baseY = 560;
  // The beam sweeps only once the lantern is lit and the game is won.
  if (state.lanternLit) {
    const angle = state.won ? -0.9 + Math.sin(time * 0.7) * 0.55 : -0.35;
    ctx.save();
    ctx.translate(baseX + 72, 168);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 420, 0);
    beam.addColorStop(0, 'rgba(255, 240, 180, 0.75)');
    beam.addColorStop(1, 'rgba(255, 240, 180, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(420, -70);
    ctx.lineTo(420, 70);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Tower: white and rust-red bands.
  ctx.fillStyle = '#e8e0d0';
  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.lineTo(baseX + 18, 210);
  ctx.lineTo(baseX + 126, 210);
  ctx.lineTo(baseX + 144, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a83a2a';
  ctx.beginPath();
  ctx.moveTo(baseX + 8, 440);
  ctx.lineTo(baseX + 136, 440);
  ctx.lineTo(baseX + 130, 380);
  ctx.lineTo(baseX + 14, 380);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(baseX + 14, 300);
  ctx.lineTo(baseX + 130, 300);
  ctx.lineTo(baseX + 124, 250);
  ctx.lineTo(baseX + 20, 250);
  ctx.closePath();
  ctx.fill();
  // Lamp room and cap.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(baseX + 22, 168, 100, 44);
  ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#3a3a44';
  ctx.fillRect(baseX + 30, 174, 84, 32);
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(baseX + 30, 174);
  ctx.lineTo(baseX + 30, 206);
  ctx.moveTo(baseX + 58, 174);
  ctx.lineTo(baseX + 58, 206);
  ctx.moveTo(baseX + 86, 174);
  ctx.lineTo(baseX + 86, 206);
  ctx.stroke();
  ctx.fillStyle = '#a83a2a';
  ctx.beginPath();
  ctx.moveTo(baseX + 14, 168);
  ctx.lineTo(baseX + 72, 138);
  ctx.lineTo(baseX + 130, 168);
  ctx.closePath();
  ctx.fill();
  // The door at the tower's foot.
  ctx.fillStyle = '#3a2a1e';
  ctx.fillRect(baseX + 56, 500, 32, 60);
  ctx.fillStyle = '#c9a13a';
  ellipse(ctx, baseX + 82, 532, 3, 3);
  if (state.lanternLit) {
    const glow = ctx.createRadialGradient(baseX + 72, 190, 4, baseX + 72, 190, 110);
    glow.addColorStop(0, 'rgba(255, 230, 150, 0.5)');
    glow.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = glow;
    ellipse(ctx, baseX + 72, 190, 110, 110);
  }
}

/** Mira: a yellow raincoat, a red scarf, and dark hair — readable by silhouette. */
export function paintMira(ctx, state) {
  const x = state.miraX;
  const y = GROUND_Y;
  const bob = state.miraWalking ? Math.sin(state.walkBob * 10) * 2 : 0;
  const dir = state.miraFacing;
  ctx.save();
  ctx.translate(x, y + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ellipse(ctx, 0, 2 - bob, 26, 6);
  // Legs and boots.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(-10, -26, 8, 24);
  ctx.fillRect(3, -26, 8, 24);
  ctx.fillStyle = '#1c1c22';
  ctx.fillRect(-12, -6, 12, 6);
  ctx.fillRect(1, -6, 12, 6);
  // The yellow raincoat.
  ctx.fillStyle = '#e8b820';
  ctx.beginPath();
  ctx.moveTo(-16, -24);
  ctx.lineTo(-13, -72);
  ctx.lineTo(13, -72);
  ctx.lineTo(16, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c99a10';
  ctx.fillRect(-16, -40, 32, 4);
  // Arms: one swings while she walks.
  const swing = state.miraWalking ? Math.sin(state.walkBob * 10) * 6 : 0;
  ctx.fillStyle = '#d9a91c';
  ctx.beginPath();
  ctx.moveTo(-13, -68);
  ctx.lineTo(-22, -40 + swing);
  ctx.lineTo(-16, -38 + swing);
  ctx.lineTo(-8, -64);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(13, -68);
  ctx.lineTo(22, -40 - swing);
  ctx.lineTo(16, -38 - swing);
  ctx.lineTo(8, -64);
  ctx.closePath();
  ctx.fill();
  // Head, hair, and the red scarf.
  ctx.fillStyle = '#e8b98a';
  ellipse(ctx, 0, -84, 11, 12);
  ctx.fillStyle = '#3a2a1e';
  ctx.beginPath();
  ctx.arc(0, -86, 12, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-12, -88, 5, 22);
  ctx.fillRect(7, -88, 5, 22);
  ctx.fillStyle = '#a83a2a';
  ctx.fillRect(-13, -72, 26, 7);
  ctx.fillRect(dir * 4, -66, 6, 14);
  ctx.restore();
}

/** Barnaby: a grey tabby cat, sitting upright by the cottage steps, tail curled. */
export function paintCat(ctx, state, time) {
  const x = 636;
  const y = GROUND_Y - 4;
  const blink = (time % 4) < 0.12 ? 0.2 : 1;
  ctx.save();
  ctx.translate(x, y);
  // Tail, swaying slowly.
  ctx.strokeStyle = '#6a6a72';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-16, -6);
  ctx.quadraticCurveTo(-34, -10 + Math.sin(time * 1.4) * 5, -30, -28);
  ctx.stroke();
  // Body and haunches.
  ctx.fillStyle = '#7a7a84';
  ellipse(ctx, 0, -18, 16, 20);
  ellipse(ctx, -12, -6, 12, 8);
  // Head, ears, and stripes.
  ellipse(ctx, 2, -44, 13, 12);
  ctx.beginPath();
  ctx.moveTo(-8, -52);
  ctx.lineTo(-6, -62);
  ctx.lineTo(-1, -53);
  ctx.closePath();
  ctx.moveTo(8, -54);
  ctx.lineTo(12, -63);
  ctx.lineTo(15, -52);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a5a62';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -34);
  ctx.lineTo(10, -34);
  ctx.moveTo(-9, -28);
  ctx.lineTo(11, -28);
  ctx.stroke();
  // Eyes: green, blinking now and then; pink nose.
  ctx.fillStyle = '#7ac74f';
  ellipse(ctx, -3, -46, 3, 3 * blink);
  ellipse(ctx, 7, -46, 3, 3 * blink);
  ctx.fillStyle = '#d98a8a';
  ellipse(ctx, 2, -40, 2, 2);
  // Whiskers.
  ctx.strokeStyle = '#d8d8d8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-8, -40);
  ctx.lineTo(-20, -43);
  ctx.moveTo(-8, -38);
  ctx.lineTo(-20, -36);
  ctx.moveTo(12, -40);
  ctx.lineTo(24, -43);
  ctx.moveTo(12, -38);
  ctx.lineTo(24, -36);
  ctx.stroke();
  ctx.restore();
}

/** Small icons for the inventory strip, drawn the same way as the scene objects. */
export function paintItemIcon(ctx, item, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (item === 'key') {
    ctx.strokeStyle = '#e8c95a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-4, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.lineTo(18, 0);
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 6);
    ctx.moveTo(18, 0);
    ctx.lineTo(18, 6);
    ctx.stroke();
  } else if (item === 'oil') {
    ctx.fillStyle = '#b8b8c0';
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.lineTo(10, -8);
    ctx.lineTo(12, 10);
    ctx.lineTo(-12, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a8a94';
    ctx.fillRect(-6, -16, 8, 8);
    ctx.strokeStyle = '#8a8a94';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, -4);
    ctx.lineTo(18, -12);
    ctx.stroke();
    ctx.fillStyle = '#e8b820';
    ellipse(ctx, 0, 2, 4, 5);
  } else if (item === 'wick') {
    ctx.strokeStyle = '#f0e8d0';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.quadraticCurveTo(0, -14, 12, -6);
    ctx.stroke();
    ctx.fillStyle = '#c9a13a';
    ellipse(ctx, 12, -6, 3, 3);
  }
  ctx.restore();
}
