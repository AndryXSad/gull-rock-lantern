// Tiny sounds, synthesized with WebAudio: a click, a chime when a puzzle lands, and a
// low horn when the game is won. No audio files, no network — and silence when the
// browser has no audio context yet.
let audioContext = null;

function context() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
    return audioContext;
  } catch {
    return null;
  }
}

function tone(frequency, seconds, type, gainValue, delay = 0) {
  const ctx = context();
  if (!ctx) return;
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + seconds);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(ctx.currentTime + delay);
    oscillator.stop(ctx.currentTime + delay + seconds);
  } catch {
    // Sound is garnish: a failure here never stops the game.
  }
}

/** A soft click for walking and picking things up. */
export function playClick() {
  tone(620, 0.07, 'triangle', 0.06);
}

/** A two-note chime when a puzzle step lands. */
export function playChime() {
  tone(523, 0.25, 'sine', 0.08);
  tone(784, 0.35, 'sine', 0.08, 0.12);
}

/** A low ship's horn for the ending. */
export function playHorn() {
  tone(196, 0.9, 'sawtooth', 0.05);
  tone(147, 0.9, 'sawtooth', 0.05, 0.1);
}
