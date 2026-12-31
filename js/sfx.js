// Sound effects: what each one sounds like, and which game events set them off. See docs/SPEC.md §7.6.

import { STATUS, itemsCollected, isDoorOpen } from "./game.js";

const TICK_SECONDS = 10; // a tick for each of the last seconds, as the HUD timer turns red
const ATTACK_SECONDS = 0.005;
const SILENCE = 0.0001; // exponential fades can't reach zero

// Each effect is a list of tones. Times are in seconds and pitches in Hz.
//   wave: "square", "triangle", "sawtooth" or "noise"    at: when it starts
//   slideTo: pitch to glide to by the end (optional)      gain: loudness, 0 to 1
export const EFFECTS = {
  button: [{ wave: "triangle", pitch: 440, at: 0, length: 0.08, gain: 0.25 }],
  tick: [{ wave: "triangle", pitch: 660, at: 0, length: 0.06, gain: 0.25 }],
  item: melody("square", 0.3, [[988, 0.07], [1319, 0.18]]),
  doorUnlocked: melody("square", 0.3, [[523, 0.08], [659, 0.08], [784, 0.08], [1047, 0.08], [1319, 0.3]]),
  caught: [
    { wave: "noise", at: 0, length: 0.15, gain: 0.3 },
    { wave: "square", pitch: 440, slideTo: 90, at: 0, length: 0.45, gain: 0.3 },
  ],
  timeUp: melody("square", 0.3, [[440, 0.18], [440, 0.18], [294, 0.5]]),
  levelComplete: [
    ...melody("square", 0.28, [[523, 0.12], [523, 0.12], [659, 0.12], [784, 0.24], [659, 0.12], [784, 0.5]]),
    ...melody("triangle", 0.35, [[262, 0.36], [392, 0.36], [262, 0.5]]),
  ],
  gameOver: [
    ...melody("square", 0.28, [[523, 0.25], [494, 0.25], [440, 0.25], [330, 0.8]]),
    ...melody("triangle", 0.35, [[262, 0.5], [220, 0.25], [165, 0.8]]),
  ],
  win: [
    ...melody("square", 0.28, [[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.24], [784, 0.12], [1047, 0.12], [1319, 0.8]]),
    ...melody("triangle", 0.35, [[262, 0.36], [330, 0.36], [392, 0.12], [523, 0.8]]),
  ],
};

// Turns [pitch, length] pairs into tones played one after another.
function melody(wave, gain, notes) {
  let at = 0;
  return notes.map(([pitch, length]) => {
    const tone = { wave, pitch, at, length, gain };
    at += length;
    return tone;
  });
}

const STATUS_EFFECTS = {
  [STATUS.CAUGHT]: "caught",
  [STATUS.TIME_UP]: "timeUp",
  [STATUS.LEVEL_COMPLETE]: "levelComplete",
  [STATUS.GAME_OVER]: "gameOver",
  [STATUS.WON]: "win",
};

/** The parts of the game state that can set off a sound, copied so two frames can be compared. */
export function soundState(game) {
  return {
    status: game.status,
    attempts: game.attempts,
    collected: itemsCollected(game),
    doorOpen: isDoorOpen(game),
    secondsLeft: Math.ceil(game.timeLeft), // rounded as the HUD shows it
  };
}

/** The names of the effects to play for what changed between two sound states. */
export function effectsFor(before, now) {
  if (now.status !== before.status) {
    const effect = STATUS_EFFECTS[now.status];
    return effect ? [effect] : [];
  }
  if (now.status !== STATUS.PLAYING || now.attempts !== before.attempts) return [];

  const effects = [];
  if (now.collected > before.collected) effects.push(now.doorOpen ? "doorUnlocked" : "item");
  if (now.secondsLeft < before.secondsLeft && now.secondsLeft <= TICK_SECONDS) effects.push("tick");
  return effects;
}

/** Schedules one effect on an audio context, starting now. */
export function playEffect(context, output, name) {
  for (const tone of EFFECTS[name]) {
    const start = context.currentTime + tone.at;
    const end = start + tone.length;

    const envelope = context.createGain();
    envelope.gain.setValueAtTime(SILENCE, start);
    envelope.gain.exponentialRampToValueAtTime(tone.gain, start + ATTACK_SECONDS);
    envelope.gain.exponentialRampToValueAtTime(SILENCE, end);
    envelope.connect(output);

    const source = tone.wave === "noise" ? createNoise(context, tone.length) : createTone(context, tone, start, end);
    source.connect(envelope);
    source.start(start);
    source.stop(end);
  }
}

function createTone(context, { wave, pitch, slideTo }, start, end) {
  const oscillator = context.createOscillator();
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(pitch, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, end);
  return oscillator;
}

function createNoise(context, seconds) {
  const buffer = context.createBuffer(1, Math.ceil(seconds * context.sampleRate), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = context.createBufferSource();
  source.buffer = buffer;
  return source;
}

/** Plays the effects for the game's events and for button presses. */
export function createSfx(audio, game) {
  let last = soundState(game);

  function play(name) {
    audio.withBus("effects", (context, output) => playEffect(context, output, name));
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button && !button.closest("#d-pad")) play("button"); // the pad is for moving
  });

  /** Call once a frame, after the game has been updated. */
  function update() {
    const now = soundState(game);
    for (const name of effectsFor(last, now)) play(name);
    last = now;
  }

  return { play, update };
}
