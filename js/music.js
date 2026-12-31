// Background music: chooses the song, and plays it in a chiptune style. See docs/SPEC.md §7.6.

import { STATUS } from "./game.js";
import { playTone } from "./synth.js";
import { SONGS, arrange, pitchOf } from "./songs.js";

const LOOKAHEAD_SECONDS = 0.25; // notes are scheduled this early, so a slow frame can't delay them
const FADE_SECONDS = 0.1;
const STOP_SECONDS = 0.5; // long enough for the fade to finish
const LOUDNESS = 0.7; // keeps the music under the sound effects when both sliders match
const QUIET = 0.35; // share of that loudness while the music is in the background

const TITLE_SONG = "jingleBells";
const WIN_SONG = "joyToTheWorld";
const START_SECONDS = 0.3; // lets the last song fade first
const WIN_START_SECONDS = 1.8; // lets the win jingle finish

// The chiptune style: how each voice sounds. The filters take the harsh edge off the square waves.
const VOICES = {
  melody: { wave: "square", gain: 0.14, sustain: 0.6, filter: { type: "lowpass", frequency: 2800 } },
  harmony: { wave: "square", gain: 0.06, sustain: 0.5, filter: { type: "lowpass", frequency: 1800 } },
  bass: { wave: "triangle", gain: 0.22, sustain: 0.7 },
};
const DRUMS = {
  K: { wave: "triangle", pitch: 150, slideTo: 45, length: 0.12, gain: 0.3 },
  S: { wave: "noise", length: 0.1, gain: 0.08, filter: { type: "highpass", frequency: 1500 } },
  H: { wave: "noise", length: 0.04, gain: 0.04, filter: { type: "highpass", frequency: 7000 } },
};
const NOTE_FILL = 0.92; // leaves a small gap, so repeated notes stay separate

/** The song for the game's current state, or null where a jingle plays instead. */
export function songFor(game) {
  if (game.status === STATUS.TITLE) return TITLE_SONG;
  if (game.status === STATUS.WON) return WIN_SONG;
  if (game.status === STATUS.LEVEL_COMPLETE || game.status === STATUS.GAME_OVER) return null;
  return game.level.song;
}

/** Whether the music should drop into the background. */
export function isQuiet(game) {
  return [STATUS.PAUSED, STATUS.CAUGHT, STATUS.TIME_UP].includes(game.status);
}

/**
 * Starts a song on an audio context after `delay` seconds, looping until stopped.
 * `schedule` must be called often: each call adds the notes that are coming up.
 */
export function createPlayer(context, output, song, delay = START_SECONDS) {
  const { length, notes } = arrange(song);
  const secondsPerBeat = 60 / song.beatsPerMinute;
  const volume = context.createGain();
  volume.gain.value = LOUDNESS;
  volume.connect(output);
  let loopStart = context.currentTime + delay;
  let next = 0; // index of the next note to schedule

  function schedule() {
    const now = context.currentTime;
    while (true) {
      const note = notes[next];
      const start = loopStart + note.at * secondsPerBeat;
      if (start > now + LOOKAHEAD_SECONDS) return;
      // After a long stall, skip what was missed rather than playing it all at once.
      if (start >= now) playNote(note, start);
      next += 1;
      if (next === notes.length) {
        next = 0;
        loopStart += length * secondsPerBeat;
      }
    }
  }

  function playNote({ voice, name, beats }, start) {
    const tone =
      voice === "drums"
        ? DRUMS[name]
        : { ...VOICES[voice], pitch: pitchOf(name), length: beats * secondsPerBeat * NOTE_FILL };
    playTone(context, volume, tone, start);
  }

  /** Sets the volume as a share of the song's normal loudness. */
  function setVolume(share) {
    volume.gain.setTargetAtTime(share * LOUDNESS, context.currentTime, FADE_SECONDS);
  }

  function stop() {
    setVolume(0);
    setTimeout(() => volume.disconnect(), STOP_SECONDS * 1000);
  }

  return { schedule, setVolume, stop };
}

/** Plays the right song for the game as it changes. */
export function createMusic(audio, game) {
  let playing = null; // the name of the current song
  let player = null;
  let quiet = false;

  /** Call once a frame. `fullVolume` stops the music softening, so its volume can be judged. */
  function update({ fullVolume }) {
    const bus = audio.runningBus("music");
    if (!bus) return; // no sound yet, or the tab is hidden

    const wanted = songFor(game);
    if (wanted !== playing) {
      player?.stop();
      const delay = game.status === STATUS.WON ? WIN_START_SECONDS : START_SECONDS;
      player = wanted && createPlayer(bus.context, bus.output, SONGS[wanted], delay);
      playing = wanted;
      quiet = false;
    }
    if (!player) return;

    const wantQuiet = isQuiet(game) && !fullVolume;
    if (wantQuiet !== quiet) {
      quiet = wantQuiet;
      player.setVolume(quiet ? QUIET : 1);
    }
    player.schedule();
  }

  return { update };
}
