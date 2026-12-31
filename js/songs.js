// Song data: the notes only. How each voice sounds is set in js/music.js. See docs/SPEC.md §7.6.
//
// Each voice is a list of sections, written as notes separated by spaces:
//   F4       a note, one beat long            F4:1.5   the same note for a beat and a half
//   Bb3 C#5  flats and sharps                 -        a rest
//   K S H    kick, snare and hi-hat (drums)   |        a bar line, used to check the rhythm
//
// Where an accompaniment repeats a pattern for each chord, bars() builds it from the chord names.
//
// The tunes are traditional and in the public domain, and the arrangements are our own.

const NOTE_STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const DRUMS = ["K", "S", "H"];

// Joins one bar per name: bars({ C: "C3 G2", F: "F2 C3" }, "C F") gives "C3 G2 | F2 C3".
function bars(patterns, names) {
  return names.trim().split(/\s+/).map((name) => patterns[name]).join(" | ");
}

// Drum bars with four beats: light, full, and a fill to end a verse.
const DRUM_BARS = {
  light: "K H S H",
  full: "K:.5 H:.5 S:.5 H:.5 K:.5 H:.5 S:.5 H:.5",
  fill: "K:.5 H:.5 S:.5 H:.5 K:.5 S:.5 S:.5 S:.5",
};

// Deck the Halls (Welsh, "Nos Galan"), in F. Its sections go A A B C.
// The first verse has a rippling accompaniment. In the second, a harmony follows the tune.
const deck = {
  tuneA: "C5:1.5 Bb4:.5 A4 G4 | F4 G4 A4 F4 | G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 | F4 E4 F4:2",
  tuneB: "G4:1.5 A4:.5 Bb4 G4 | A4:1.5 Bb4:.5 C5 G4 | A4:.5 B4:.5 C5 D5:.5 E5:.5 F5 | E5 D5 C5:2",
  tuneC: "C5:1.5 Bb4:.5 A4 G4 | F4 G4 A4 F4 | D5:.5 D5:.5 D5:.5 D5:.5 C5:1.5 Bb4:.5 | A4 G4 F4:2",

  rippleA: `A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 Bb3:.5 E4:.5 | A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5 |
    Bb3:.5 C4:.5 E4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5 | A3:.5 C4:.5 Bb3:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5`,
  rippleB: `Bb3:.5 C4:.5 E4:.5 C4:.5 Bb3:.5 C4:.5 E4:.5 C4:.5 | A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 Bb3:.5 E4:.5 |
    A3:.5 C4:.5 E4:.5 C4:.5 B3:.5 D4:.5 F4:.5 D4:.5 | G3:.5 C4:.5 B3:.5 D4:.5 E4:.5 C4:.5 Bb3:.5 C4:.5`,
  rippleC: `A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 Bb3:.5 E4:.5 | A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5 |
    Bb3:.5 D4:.5 F4:.5 D4:.5 A3:.5 C4:.5 F4:.5 C4:.5 | A3:.5 C4:.5 Bb3:.5 C4:.5 A3:.5 C4:.5 F4`,

  harmonyA: "A4:1.5 G4:.5 F4 E4 | C4 E4 F4 C4 | E4:.5 F4:.5 G4:.5 E4:.5 F4:1.5 E4:.5 | C4 Bb3 A3:2",
  harmonyB: "E4:1.5 F4:.5 G4 E4 | F4:1.5 G4:.5 A4 E4 | F4:.5 G4:.5 A4 B4:.5 C5:.5 D5 | C5 B4 G4:2",
  harmonyC: "A4:1.5 G4:.5 F4 E4 | C4 E4 F4 C4 | Bb4:.5 Bb4:.5 Bb4:.5 Bb4:.5 A4:1.5 G4:.5 | F4 E4 C4:2",

  bassA: "F2 C3 F2 C3 | F2 C3 F2 C3 | C3 G2 F2 A2 | C3 C3 F2 F2",
  bassB: "C3 G2 C3 G2 | F2 C3 F2 C3 | F2 A2 G2 B2 | G2 G2 C3 Bb2",
  bassC: "F2 C3 F2 C3 | F2 C3 F2 C3 | Bb2 F2 F2 A2 | C3 C3 F2:2",

  lightDrums: bars(DRUM_BARS, "light light light light"),
  fullDrums: bars(DRUM_BARS, "full full full fill"),
};

// Jingle Bells (James Lord Pierpont, 1857), in G. The chorus comes first, then the verse.
const JINGLE_RIPPLES = {
  G: "B3:.5 D4:.5 G4:.5 D4:.5 B3:.5 D4:.5 G4:.5 D4:.5",
  C: "C4:.5 E4:.5 G4:.5 E4:.5 C4:.5 E4:.5 G4:.5 E4:.5",
  Am: "C4:.5 E4:.5 A4:.5 E4:.5 E4:.5 A4:.5 C4:.5 E4:.5",
  D7: "C4:.5 D4:.5 F#4:.5 D4:.5 C4:.5 D4:.5 F#4:.5 D4:.5",
};
const JINGLE_BASS = {
  G: "G2 D3 G2 D3",
  C: "C3 G2 C3 G2",
  Am: "A2 E3 A2 E3",
  A7: "A2 E3 C#3 E3",
  D7: "D3 A2 D3 A2",
};
const jingle = {
  chorusTune: `B4 B4 B4:2 | B4 B4 B4:2 | B4 D5 G4:1.5 A4:.5 | B4:4 |
    C5 C5 C5:1.5 C5:.5 | C5 B4 B4 B4:.5 B4:.5 | B4 A4 A4 B4 | A4:2 D5:2 |
    B4 B4 B4:2 | B4 B4 B4:2 | B4 D5 G4:1.5 A4:.5 | B4:4 |
    C5 C5 C5:1.5 C5:.5 | C5 B4 B4 B4:.5 B4:.5 | D5 D5 C5 A4 | G4:4`,
  verseTune: `D4 B4 A4 G4 | D4:3 D4:.5 D4:.5 | D4 B4 A4 G4 | E4:4 |
    E4 C5 B4 A4 | F#4:4 | D5 D5 C5 A4 | B4:4 |
    D4 B4 A4 G4 | D4:4 | D4 B4 A4 G4 | E4:3 E4 |
    E4 C5 B4 A4 | D5 D5 D5 D5 | E5 D5 C5 A4 | G4:2 D5:2`,
  chorusHarmony: `G4 G4 G4:2 | G4 G4 G4:2 | G4 B4 D4:1.5 D4:.5 | G4 D4 G4 D4 |
    G4 G4 G4:1.5 G4:.5 | G4 G4 G4 G4:.5 G4:.5 | G4 E4 E4 G4 | F#4:2 A4:2 |
    G4 G4 G4:2 | G4 G4 G4:2 | G4 B4 D4:1.5 D4:.5 | G4 D4 G4 D4 |
    G4 G4 G4:1.5 G4:.5 | G4 G4 G4 G4:.5 G4:.5 | A4 A4 F#4 F#4 | D4:4`,
  verseHarmony: bars(JINGLE_RIPPLES, "G G G C  Am D7 D7 G  G G G C  Am D7 D7 G"),
  chorusBass: bars(JINGLE_BASS, "G G G G  C G A7 D7  G G G G  C G D7 G"),
  verseBass: bars(JINGLE_BASS, "G G G C  Am D7 D7 G  G G G C  Am D7 D7 G"),
  chorusDrums: bars(DRUM_BARS, "full full full full  full full full fill  full full full full  full full full fill"),
  verseDrums: bars(DRUM_BARS, "light light light light  light light light light  light light light light  light light light fill"),
};

// Joy to the World (tune "Antioch", arranged by Lowell Mason, 1839), in D, with two beats to a bar.
const JOY_RIPPLES = {
  D: "A3:.5 D4:.5 F#4:.5 D4:.5",
  G: "B3:.5 D4:.5 G4:.5 D4:.5",
  A: "A3:.5 C#4:.5 E4:.5 C#4:.5",
  "D-A": "A3:.5 D4:.5 C#4:.5 G4:.5",
  "D-G": "A3:.5 F#4:.5 B3:.5 G4:.5",
};
const JOY_BASS = { D: "D3 A2", G: "G2 D3", A: "A2 E3", "D-A": "A2 A2", "D-G": "D3 G2" };
const JOY_DRUMS = { light: "K H", full: "K:.5 H:.5 S:.5 H:.5", fill: "K:.5 S:.5 S:.5 S:.5" };
const JOY_CHORDS = "D D D-A D  G A D D  D D D D  D A A D-G  D D-A D D";
const joy = {
  tune: `D5 C#5:.75 B4:.25 | A4:1.5 G4:.5 | F#4 E4 | D4:1.5 A4:.5 |
    B4:1.5 B4:.5 | C#5:1.5 C#5:.5 | D5:1.5 D5:.5 | D5:.5 C#5:.5 B4:.5 A4:.5 |
    A4:.75 G4:.25 F#4:.5 D5:.5 | D5:.5 C#5:.5 B4:.5 A4:.5 | A4:.75 G4:.25 F#4:.5 F#4:.5 | F#4:.5 F#4:.5 F#4:.5 F#4:.25 G4:.25 |
    A4:1.5 G4:.25 F#4:.25 | E4:.5 E4:.5 E4:.5 E4:.25 F#4:.25 | G4:1.5 F#4:.25 E4:.25 | D4:.5 D5 B4:.5 |
    A4:.75 G4:.25 F#4:.5 G4:.5 | F#4 E4 | D4:2 | -:2`,
  harmony: `F#4 E4:.75 D4:.25 | F#4:1.5 E4:.5 | D4 C#4 | D4:1.5 F#4:.5 |
    G4:1.5 G4:.5 | A4:1.5 A4:.5 | A4:1.5 A4:.5 | F#4:.5 A4:.5 G4:.5 F#4:.5 |
    F#4:.75 E4:.25 D4:.5 F#4:.5 | F#4:.5 A4:.5 G4:.5 F#4:.5 | F#4:.75 E4:.25 D4:.5 D4:.5 | D4:.5 D4:.5 D4:.5 D4:.25 E4:.25 |
    F#4:1.5 E4:.25 D4:.25 | C#4:.5 C#4:.5 C#4:.5 C#4:.25 D4:.25 | E4:1.5 D4:.25 C#4:.25 | D4:.5 F#4:.5 G4:.5 G4:.5 |
    F#4:.75 E4:.25 D4:.5 E4:.5 | D4 C#4 | A3:2 | -:2`,
  ripple: bars(JOY_RIPPLES, JOY_CHORDS),
  bass: bars(JOY_BASS, JOY_CHORDS),
  lightDrums: bars(JOY_DRUMS, "light light light light  light light light light  light light light light  light light light light  light light light fill"),
  fullDrums: bars(JOY_DRUMS, "full full full full  full full full full  full full full full  full full full full  full full full fill"),
};

// God Rest Ye Merry, Gentlemen (English), in E minor. The tune starts on the last beat of a bar,
// so each verse opens with a bar of accompaniment.
const REST_RIPPLES = {
  Em: "B3:.5 E4:.5 G4:.5 E4:.5 B3:.5 E4:.5 G4:.5 E4:.5",
  "Em-G": "B3:.5 E4:.5 B3:.5 D4:.5 B3:.5 E4:.5 G3:.5 B3:.5",
  C: "C4:.5 G4:.5 E4:.5 G4:.5 C4:.5 G4:.5 E4:.5 G4:.5",
  B: "B3:.5 D#4:.5 F#4:.5 D#4:.5 B3:.5 D#4:.5 F#4:.5 B3:.5",
  Am: "C4:.5 E4:.5 A4:.5 E4:.5 E4:.5 A4:.5 C4:.5 E4:.5",
  G: "B3:.5 D4:.5 G4:.5 D4:.5 B3:.5 D4:.5 G4:.5 D4:.5",
  D: "A3:.5 D4:.5 F#4:.5 D4:.5 A3:.5 D4:.5 F#4:.5 D4:.5",
  "Em-B": "B3:.5 E4:.5 G4:.5 E4:.5 B3:.5 E4:.5 D#4:.5 F#4:.5",
};
const REST_BASS = {
  Em: "E3 B2 E3 B2",
  "Em-G": "E3 B2 E3 G2",
  C: "C3 E3 G2 D3",
  B: "B2 F#2 B2 F#2",
  Am: "A2 E3 A2 E3",
  G: "G2 D3 G2 D3",
  D: "D3 A2 D3 A2",
  "Em-B": "E3 E3 B2 B2",
};
const REST_CHORDS = "Em  Em Em-G C B  Em Em-G C B  Am G Em D  G Em-B Em D  G Em-B Em";
const rest = {
  tune: `-:3 E4 | E4 B4 B4 A4 | G4 F#4 E4 D4 | E4 F#4 G4 A4 | B4:3 E4 |
    E4 B4 B4 A4 | G4 F#4 E4 D4 | E4 F#4 G4 A4 | B4:3 B4 |
    C5 A4 B4 C5 | D5 E5 B4 A4 | G4 E4 F#4 G4 | A4:2 G4 A4 |
    B4:2 C5 B4 | B4 A4 G4 F#4 | E4:2 G4:.5 F#4:.5 E4 | A4:2 G4 A4 |
    B4 C5 D5 E5 | B4 A4 G4 F#4 | E4:3 -`,
  harmony: `-:3 B3 | B3 G4 G4 F#4 | E4 D4 B3 B3 | C4 D4 E4 F#4 | F#4:3 B3 |
    B3 G4 G4 F#4 | E4 D4 B3 B3 | C4 D4 E4 F#4 | F#4:3 G4 |
    A4 E4 E4 A4 | B4 B4 G4 F#4 | E4 B3 D4 E4 | F#4:2 E4 F#4 |
    G4:2 A4 G4 | G4 F#4 E4 D#4 | B3:2 E4:.5 D4:.5 B3 | F#4:2 E4 F#4 |
    G4 A4 B4 C5 | G4 F#4 E4 D#4 | B3:3 -`,
  ripple: bars(REST_RIPPLES, REST_CHORDS),
  bass: bars(REST_BASS, REST_CHORDS),
  lightDrums: bars(DRUM_BARS, "light  light light light light  light light light light  light light light light  light light light light  light light fill"),
  fullDrums: bars(DRUM_BARS, "full  full full full fill  full full full fill  full full full full  full full full full  full full fill"),
};

// Silent Night (Franz Xaver Gruber, 1818), in C, with three beats to a bar. It is gentle, so has no drums.
const SILENT_RIPPLES = {
  C: "G3:.5 C4:.5 E4:.5 G4:.5 E4:.5 C4:.5",
  F: "A3:.5 C4:.5 F4:.5 A4:.5 F4:.5 C4:.5",
  G7: "G3:.5 B3:.5 D4:.5 F4:.5 D4:.5 B3:.5",
};
const SILENT_BASS = { C: "C3:2 G2", F: "F2:2 C3", G7: "G2:2 D3" };
const SILENT_CHORDS = "C C C C  G7 G7 C C  F F C C  F F C C  G7 G7 C C  C G7 C C";
const silent = {
  tune: `G4:1.5 A4:.5 G4 | E4:3 | G4:1.5 A4:.5 G4 | E4:3 | D5:2 D5 | B4:3 | C5:2 C5 | G4:3 |
    A4:2 A4 | C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 | E4:3 | A4:2 A4 | C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 | E4:3 |
    D5:2 D5 | F5:1.5 D5:.5 B4 | C5:3 | E5:3 | C5 G4 E4 | G4:1.5 F4:.5 D4 | C4:3 | -:3`,
  ripple: bars(SILENT_RIPPLES, SILENT_CHORDS),
  bass: bars(SILENT_BASS, SILENT_CHORDS),
};

export const SONGS = {
  jingleBells: {
    title: "Jingle Bells",
    beatsPerMinute: 176,
    beatsPerBar: 4,
    voices: {
      melody: [jingle.chorusTune, jingle.verseTune],
      harmony: [jingle.chorusHarmony, jingle.verseHarmony],
      bass: [jingle.chorusBass, jingle.verseBass],
      drums: [jingle.chorusDrums, jingle.verseDrums],
    },
  },
  deckTheHalls: {
    title: "Deck the Halls",
    beatsPerMinute: 138,
    beatsPerBar: 4,
    voices: {
      melody: [deck.tuneA, deck.tuneA, deck.tuneB, deck.tuneC, deck.tuneA, deck.tuneA, deck.tuneB, deck.tuneC],
      harmony: [
        deck.rippleA, deck.rippleA, deck.rippleB, deck.rippleC,
        deck.harmonyA, deck.harmonyA, deck.harmonyB, deck.harmonyC,
      ],
      bass: [deck.bassA, deck.bassA, deck.bassB, deck.bassC, deck.bassA, deck.bassA, deck.bassB, deck.bassC],
      drums: [
        deck.lightDrums, deck.lightDrums, deck.lightDrums, deck.lightDrums,
        deck.fullDrums, deck.fullDrums, deck.fullDrums, deck.fullDrums,
      ],
    },
  },
  joyToTheWorld: {
    title: "Joy to the World",
    beatsPerMinute: 112,
    beatsPerBar: 2,
    voices: {
      melody: [joy.tune, joy.tune],
      harmony: [joy.ripple, joy.harmony],
      bass: [joy.bass, joy.bass],
      drums: [joy.lightDrums, joy.fullDrums],
    },
  },
  godRestYe: {
    title: "God Rest Ye Merry, Gentlemen",
    beatsPerMinute: 140,
    beatsPerBar: 4,
    voices: {
      melody: [rest.tune, rest.tune],
      harmony: [rest.ripple, rest.harmony],
      bass: [rest.bass, rest.bass],
      drums: [rest.lightDrums, rest.fullDrums],
    },
  },
  silentNight: {
    title: "Silent Night",
    beatsPerMinute: 96,
    beatsPerBar: 3,
    voices: { melody: [silent.tune], harmony: [silent.ripple], bass: [silent.bass] },
  },
};

/** The frequency in Hz of a note such as "A4" or "Bb3", or null if it isn't one. */
export function pitchOf(name) {
  const match = /^([A-G])([#b]?)([0-8])$/.exec(name);
  if (!match) return null;
  const [, letter, accidental, octave] = match;
  const shift = { "": 0, "#": 1, b: -1 }[accidental];
  const stepsFromA4 = NOTE_STEPS[letter] + shift - NOTE_STEPS.A + 12 * (octave - 4);
  return 440 * 2 ** (stepsFromA4 / 12);
}

// Splits a voice into bars of { name, beats }.
function readBars(sections) {
  return sections.flatMap((section) => section.split("|")).map((bar) =>
    bar.trim().split(/\s+/).map((note) => {
      const [name, beats = "1"] = note.split(":");
      return { name, beats: Number(beats) };
    })
  );
}

/**
 * Lines up all the voices of a song for playing.
 * Returns its length in beats, and its notes as { voice, name, at, beats } in playing order.
 */
export function arrange(song) {
  const notes = [];
  let length = 0;
  for (const [voice, sections] of Object.entries(song.voices)) {
    let at = 0;
    for (const { name, beats } of readBars(sections).flat()) {
      if (name !== "-") notes.push({ voice, name, at, beats });
      at += beats;
    }
    length = Math.max(length, at);
  }
  notes.sort((a, b) => a.at - b.at);
  return { length, notes };
}

/** Describes any mistakes in a song's data. An empty list means it is ready to play. */
export function validateSong(song) {
  const problems = [];
  const barCounts = new Set();
  for (const [voice, sections] of Object.entries(song.voices)) {
    const bars = readBars(sections);
    barCounts.add(bars.length);
    bars.forEach((bar, i) => {
      const where = `${voice}, bar ${i + 1}`;
      const beats = bar.reduce((sum, note) => sum + note.beats, 0);
      if (beats !== song.beatsPerBar) problems.push(`${where}: has ${beats} beats, not ${song.beatsPerBar}.`);
      for (const { name } of bar) {
        const known = name === "-" || (voice === "drums" ? DRUMS.includes(name) : pitchOf(name) !== null);
        if (!known) problems.push(`${where}: unknown note "${name}".`);
      }
    });
  }
  if (barCounts.size > 1) problems.push(`The voices have different numbers of bars: ${[...barCounts].join(", ")}.`);
  return problems;
}
