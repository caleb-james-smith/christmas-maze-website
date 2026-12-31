// Makes single tones with the Web Audio API, for both sound effects and music. See docs/SPEC.md §7.6.

const ATTACK_SECONDS = 0.005; // starting or stopping instantly makes a click
const RELEASE_SECONDS = 0.03;
const SILENCE = 0.0001; // exponential fades can't reach zero

/**
 * Schedules one tone to start at `start`, in the context's own time.
 *   wave: "square", "triangle", "sawtooth" or "noise"    length: in seconds
 *   pitch: in Hz (not used by noise)                     gain: loudness, 0 to 1
 *   slideTo: pitch to glide to by the end (optional)
 *   sustain: how much of the loudness is left at the end, 0 to 1. Without it the tone dies away.
 *   filter: { type, frequency } to soften or thin the sound (optional)
 */
export function playTone(context, output, tone, start) {
  const end = start + tone.length;
  const source = tone.wave === "noise" ? createNoise(context, tone.length) : createOscillator(context, tone, start, end);

  const envelope = context.createGain();
  envelope.gain.setValueAtTime(SILENCE, start);
  envelope.gain.exponentialRampToValueAtTime(tone.gain, start + ATTACK_SECONDS);
  if (tone.sustain) {
    const release = Math.max(start + ATTACK_SECONDS, end - RELEASE_SECONDS);
    envelope.gain.linearRampToValueAtTime(tone.gain * tone.sustain, release);
  }
  envelope.gain.exponentialRampToValueAtTime(SILENCE, end);
  envelope.connect(output);

  if (tone.filter) {
    const filter = context.createBiquadFilter();
    filter.type = tone.filter.type;
    filter.frequency.value = tone.filter.frequency;
    source.connect(filter).connect(envelope);
  } else {
    source.connect(envelope);
  }
  source.start(start);
  source.stop(end);
}

function createOscillator(context, { wave, pitch, slideTo }, start, end) {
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
