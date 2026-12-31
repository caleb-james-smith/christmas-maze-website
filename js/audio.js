// Audio setup: the Web Audio context, the volume settings and muting. See docs/SPEC.md §7.6.
// Sound effects and music each have their own volume, and both feed one master volume:
//   effects ─┐
//            ├─ master ─ speakers
//   music ───┘

const STORAGE_KEY = "christmas-maze-audio";
const FADE_SECONDS = 0.02; // changing a volume instantly makes a click
const LATE_MS = 300; // a sound that would start later than this is dropped

export const DEFAULT_SETTINGS = Object.freeze({ music: 0.5, effects: 0.5, muted: false });

/** Reads saved settings from JSON, using the default for anything missing or invalid. */
export function parseSettings(json) {
  let saved = null;
  try {
    saved = JSON.parse(json);
  } catch {
    // Damaged data: use the defaults.
  }
  const volume = (name) => {
    const value = saved?.[name];
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : DEFAULT_SETTINGS[name];
  };
  return { music: volume("music"), effects: volume("effects"), muted: saved?.muted === true };
}

/** Loudness as we hear it isn't linear, so squaring makes the sliders feel even. */
export function volumeToGain(volume) {
  return volume * volume;
}

// Storage can be blocked by browser settings. The game then just forgets the volumes.
function load() {
  try {
    return parseSettings(localStorage.getItem(STORAGE_KEY));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function save(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // See load().
  }
}

export function createAudio() {
  const settings = load();
  let context = null;
  let buses = null; // { master, music, effects } gain nodes

  // Browsers allow sound only after a key press, click or tap, so the context is made then.
  function unlock() {
    if (!window.AudioContext) return;
    if (!context) {
      context = new AudioContext();
      buses = { master: context.createGain(), music: context.createGain(), effects: context.createGain() };
      buses.music.connect(buses.master);
      buses.effects.connect(buses.master);
      buses.master.connect(context.destination);
      for (const [name, gain] of Object.entries(targetGains())) buses[name].gain.value = gain;
    }
    if (context.state !== "running") context.resume().catch(() => {});
  }
  // These stay connected, because phones can stop the audio again, such as during a call.
  for (const type of ["keydown", "pointerup", "click"]) window.addEventListener(type, unlock, true);

  document.addEventListener("visibilitychange", () => {
    if (!context) return;
    (document.hidden ? context.suspend() : context.resume()).catch(() => {});
  });

  function targetGains() {
    return {
      master: settings.muted ? 0 : 1,
      music: volumeToGain(settings.music),
      effects: volumeToGain(settings.effects),
    };
  }

  function applySettings() {
    save(settings);
    if (!context) return;
    for (const [name, gain] of Object.entries(targetGains())) {
      buses[name].gain.setTargetAtTime(gain, context.currentTime, FADE_SECONDS);
    }
  }

  /** Sets the "music" or "effects" volume, from 0 to 1. */
  function setVolume(name, volume) {
    settings[name] = volume;
    applySettings();
  }

  /** Mutes or unmutes everything, leaving the two volumes as they were. */
  function toggleMute() {
    settings.muted = !settings.muted;
    applySettings();
  }

  /** Calls `play(context, output)` with the named bus, if sound is available. */
  function withBus(name, play) {
    if (!context || document.hidden) return;
    if (context.state === "running") {
      play(context, buses[name]);
      return;
    }
    // The first press both starts the audio and plays a sound, so wait briefly for it.
    const asked = performance.now();
    context.resume().then(() => {
      if (performance.now() - asked < LATE_MS) play(context, buses[name]);
    }).catch(() => {});
  }

  /** The audio context and the named bus, or null unless sound is playing right now. */
  function runningBus(name) {
    return context?.state === "running" ? { context, output: buses[name] } : null;
  }

  return { settings, setVolume, toggleMute, withBus, runningBus };
}
