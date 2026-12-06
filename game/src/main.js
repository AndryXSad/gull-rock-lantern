// Boot and the one loop: input is read every frame, Mira walks toward where she was
// sent in fixed 1/60 s steps, and the renderer paints the scene. The game runs from a
// fresh state; ?shot=cover|cat|lantern|ending stages that scene instead, paints it
// twice and sets window.__shotReady for a screenshot; ?selftest=1 plays the whole
// game through its real actions and writes PASS/FAIL into #test-result.
import { GROUND_Y, VIEW_HEIGHT, VIEW_WIDTH, WALK_SPEED } from './config.js';
import { createGameState } from './state.js';
import { createInput } from './input.js';
import { drawFrame } from './render.js';
import { playChime, playClick, playHorn } from './audio.js';
import { selfTest, stageShot } from './shots.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const selftest = params.get('selftest') === '1';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const testResult = document.getElementById('test-result');

let state = shot ? stageShot(shot) : createGameState();
let soundOn = false;

window.addEventListener('error', (event) => {
  document.body.dataset.error = String(event.message || event.error || 'error');
});

function announce(message) {
  status.textContent = message;
}

/** Advance Mira one fixed step toward her target, with a walking bob. */
function stepWorld(dt) {
  const distance = state.miraTargetX - state.miraX;
  if (Math.abs(distance) < 2) {
    state.miraX = state.miraTargetX;
    state.miraWalking = false;
    return;
  }
  state.miraWalking = true;
  state.miraFacing = distance > 0 ? 1 : -1;
  state.miraX += Math.sign(distance) * Math.min(Math.abs(distance), WALK_SPEED * dt);
  state.walkBob += dt;
  if (state.won) state.beamSweep += dt;
}

function onAction() {
  if (!soundOn) {
    soundOn = true;
    return;
  }
  if (state.won) playHorn();
  else if (state.lanternLit || state.cellarOpen) playChime();
  else playClick();
  announce(`${state.speaker}: ${state.dialogue}`);
}

function runShot() {
  let painted = 0;
  function paint() {
    drawFrame(ctx, state, 1.5);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  createInput(canvas, state, onAction);
  let accumulator = 0;
  let last = performance.now();
  let announcedWon = false;
  function frame(now) {
    const elapsed = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    accumulator += elapsed;
    while (accumulator >= STEP) {
      stepWorld(STEP);
      accumulator -= STEP;
    }
    drawFrame(ctx, state, now / 1000);
    if (state.won && !announcedWon) {
      announcedWon = true;
      playHorn();
      announce('The light is back. The Maren Due is safe. The End.');
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (selftest) {
  const outcome = selfTest();
  testResult.textContent = outcome;
  testResult.hidden = false;
  document.title = outcome.includes('FAIL') ? 'SELFTEST FAIL' : 'SELFTEST PASS';
} else if (shot) {
  runShot();
} else {
  runGame();
}
