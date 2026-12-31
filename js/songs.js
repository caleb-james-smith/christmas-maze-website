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

// Drum bars with three beats.
const WALTZ_BARS = { light: "K H H", full: "K H:.5 H:.5 S:.5 H:.5" };

// O Tannenbaum (German, 1824 or earlier), in F, with three beats to a bar.
// Like God Rest Ye, it and the next three songs start partway through a bar, after an opening bar.
const TANNENBAUM_RIPPLES = {
  F: "A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5",
  C7: "Bb3:.5 E4:.5 G4:.5 E4:.5 Bb3:.5 E4:.5",
  "C7-F": "Bb3:.5 E4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  "F-Bb": "A3:.5 F4:.5 Bb3:.5 D4:.5 F4:.5 D4:.5",
  Gm: "Bb3:.5 D4:.5 G4:.5 D4:.5 Bb3:.5 D4:.5",
};
const TANNENBAUM_BASS = { F: "F2 C3 C3", C7: "C3 G2 G2", "C7-F": "C3 F2 F2", "F-Bb": "F2 Bb2 Bb2", Gm: "G2 D3 D3" };
const TANNENBAUM_CHORDS = "F  F F C7 C7-F  F F C7 C7-F  F-Bb Gm C7 F  F F C7 C7-F";
const tannenbaum = {
  tune: `-:2 C4 | F4:.75 F4:.25 F4 G4 | A4:.75 A4:.25 A4:1.5 A4:.5 | G4:.5 A4:.5 Bb4 E4 | G4 F4 C4 |
    F4:.75 F4:.25 F4 G4 | A4:.75 A4:.25 A4:1.5 A4:.5 | G4:.5 A4:.5 Bb4 E4 | G4 F4:1.5 C5:.5 |
    C5:.75 A4:.25 D5:1.5 C5:.5 | C5:.75 Bb4:.25 Bb4:1.5 Bb4:.5 | Bb4:.75 G4:.25 C5:1.5 Bb4:.5 | Bb4:.75 A4:.25 A4 C4 |
    F4:.75 F4:.25 F4 G4 | A4:.75 A4:.25 A4:1.5 A4:.5 | G4:.5 A4:.5 Bb4 E4 | G4 F4 -`,
  harmony: `-:2 A3 | C4:.75 C4:.25 C4 E4 | F4:.75 F4:.25 F4:1.5 F4:.5 | E4:.5 F4:.5 G4 C4 | E4 C4 A3 |
    C4:.75 C4:.25 C4 E4 | F4:.75 F4:.25 F4:1.5 F4:.5 | E4:.5 F4:.5 G4 C4 | E4 C4:1.5 F4:.5 |
    A4:.75 F4:.25 F4:1.5 F4:.5 | G4:.75 G4:.25 G4:1.5 G4:.5 | E4:.75 E4:.25 G4:1.5 G4:.5 | G4:.75 F4:.25 F4 A3 |
    C4:.75 C4:.25 C4 E4 | F4:.75 F4:.25 F4:1.5 F4:.5 | E4:.5 F4:.5 G4 C4 | E4 C4 -`,
  ripple: bars(TANNENBAUM_RIPPLES, TANNENBAUM_CHORDS),
  bass: bars(TANNENBAUM_BASS, TANNENBAUM_CHORDS),
  lightDrums: bars(WALTZ_BARS, "light  light light light light  light light light light  light light light light  light light light light"),
  fullDrums: bars(WALTZ_BARS, "full  full full full full  full full full full  full full full full  full full full full"),
};

// Hark! The Herald Angels Sing (Felix Mendelssohn, 1840), in F.
const HARK_RIPPLES = {
  F: "A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  "F-C-F": "A3:.5 C4:.5 Bb3:.5 E4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  C: "G3:.5 C4:.5 E4:.5 C4:.5 G3:.5 C4:.5 E4:.5 C4:.5",
  "C-G-C": "G3:.5 C4:.5 B3:.5 F4:.5 E4:.5 C4:.5 Bb3:.5 C4:.5",
  "C-F-C": "Bb3:.5 E4:.5 A3:.5 C4:.5 A3:.5 C4:.5 Bb3:.5 E4:.5",
  Bb: "Bb3:.5 D4:.5 F4:.5 D4:.5 Bb3:.5 D4:.5 F4:.5 D4:.5",
  "Gm-D-Gm": "Bb3:.5 D4:.5 A3:.5 F#4:.5 Bb3:.5 D4:.5 G4:.5 D4:.5",
  "C-F": "Bb3:.5 E4:.5 G4:.5 E4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
};
const HARK_BASS = {
  F: "F2 C3 F2 C3",
  "F-C-F": "F2 C3 F2 F2",
  C: "C3 G2 C3 G2",
  "C-G-C": "C3 G2 C3 C3",
  "C-F-C": "C3 F2 F2 C3",
  Bb: "Bb2 F2 Bb2 F2",
  "Gm-D-Gm": "G2 D3 G2 G2",
  "C-F": "C3 C3 F2 F2",
};
const HARK_CHORDS = "F F F F-C-F  F F C C-G-C  F C-F-C F C-F-C  Bb Gm-D-Gm C-F F-C-F  Bb Gm-D-Gm C-F F-C-F";
const hark = {
  tune: `C4 F4 F4:1.5 E4:.5 | F4 A4 A4 G4 | C5 C5 C5:1.5 Bb4:.5 | A4 G4 A4:2 |
    C4 F4 F4:1.5 E4:.5 | F4 A4 A4 G4 | C5 G4 G4:1.5 E4:.5 | E4 D4 C4:2 |
    C5 C5 C5 F4 | Bb4 A4 A4 G4 | C5 C5 C5 F4 | Bb4 A4 A4 G4 |
    D5 D5 D5 C5 | Bb4 A4 Bb4:2 | G4 A4:.5 Bb4:.5 C5:1.5 F4:.5 | F4 G4 A4:2 |
    D5:1.5 D5:.5 D5 C5 | Bb4 A4 Bb4:2 | G4 A4:.5 Bb4:.5 C5:1.5 F4:.5 | F4 G4 F4:2`,
  harmony: `A3 C4 C4:1.5 C4:.5 | C4 F4 F4 E4 | F4 F4 F4:1.5 G4:.5 | F4 E4 F4:2 |
    A3 C4 C4:1.5 C4:.5 | C4 F4 F4 E4 | E4 E4 E4:1.5 C4:.5 | C4 B3 G3:2 |
    A4 A4 A4 C4 | E4 F4 F4 E4 | A4 A4 A4 C4 | E4 F4 F4 E4 |
    F4 F4 F4 F4 | G4 F#4 G4:2 | E4 F4:.5 G4:.5 A4:1.5 C4:.5 | C4 E4 F4:2 |
    F4:1.5 F4:.5 F4 F4 | G4 F#4 G4:2 | E4 F4:.5 G4:.5 A4:1.5 C4:.5 | C4 C4 A3:2`,
  ripple: bars(HARK_RIPPLES, HARK_CHORDS),
  bass: bars(HARK_BASS, HARK_CHORDS),
  lightDrums: bars(DRUM_BARS, "light light light light  light light light light  light light light light  light light light light  light light light fill"),
  fullDrums: bars(DRUM_BARS, "full full full full  full full full fill  full full full full  full full full full  full full full fill"),
};

// Auld Lang Syne (Scottish), in F.
const AULD_RIPPLES = {
  F: "A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  C7: "Bb3:.5 C4:.5 E4:.5 C4:.5 Bb3:.5 C4:.5 E4:.5 C4:.5",
  Bb: "Bb3:.5 D4:.5 F4:.5 D4:.5 Bb3:.5 D4:.5 F4:.5 D4:.5",
  "Bb-C": "Bb3:.5 D4:.5 F4:.5 D4:.5 Bb3:.5 D4:.5 Bb3:.5 E4:.5",
};
const AULD_BASS = { F: "F2 C3 F2 C3", C7: "C3 G2 C3 G2", Bb: "Bb2 F2 Bb2 F2", "Bb-C": "Bb2 F2 Bb2 C3" };
const AULD_CHORDS = "F  F C7 F Bb  F C7 Bb-C F  F C7 F Bb  F C7 Bb-C F";
const auldLang = {
  tune: `-:3 C4 | F4:1.5 F4:.5 F4 A4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 F4:.5 A4 C5 | D5:3 D5 |
    C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 D4:.5 D4 C4 | F4:3 D5 |
    C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 D5 | C5:1.5 A4:.5 A4 C5 | D5:3 D5 |
    C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 D4:.5 D4 C4 | F4:3 -`,
  harmony: `-:3 A3 | C4:1.5 C4:.5 C4 F4 | E4:1.5 C4:.5 E4 E4 | C4:1.5 C4:.5 F4 A4 | F4:3 Bb4 |
    A4:1.5 F4:.5 F4 C4 | E4:1.5 C4:.5 E4 E4 | D4:1.5 Bb3:.5 Bb3 Bb3 | A3:3 Bb4 |
    A4:1.5 F4:.5 F4 C4 | E4:1.5 C4:.5 E4 Bb4 | A4:1.5 F4:.5 F4 A4 | F4:3 Bb4 |
    A4:1.5 F4:.5 F4 C4 | E4:1.5 C4:.5 E4 E4 | D4:1.5 Bb3:.5 Bb3 Bb3 | A3:3 -`,
  ripple: bars(AULD_RIPPLES, AULD_CHORDS),
  bass: bars(AULD_BASS, AULD_CHORDS),
  lightDrums: bars(DRUM_BARS, "light  light light light light  light light light light  light light light light  light light light fill"),
  fullDrums: bars(DRUM_BARS, "full  full full full full  full full full fill  full full full full  full full full fill"),
};

// What Child Is This (tune "Greensleeves", English), in E minor, with three beats to a bar.
// A harmony follows the tune in the refrain only.
const CHILD_RIPPLES = {
  Em: "B3:.5 E4:.5 G4:.5 E4:.5 B3:.5 E4:.5",
  G: "B3:.5 D4:.5 G4:.5 D4:.5 B3:.5 D4:.5",
  D: "A3:.5 D4:.5 F#4:.5 D4:.5 A3:.5 D4:.5",
  B: "B3:.5 D#4:.5 F#4:.5 D#4:.5 B3:.5 F#4:.5",
};
const CHILD_BASS = { Em: "E3 B2 B2", G: "G2 D3 D3", D: "D3 A2 A2", B: "B2 F#2 F#2" };
const CHILD_VERSE = "Em  Em Em D D  Em Em B B  Em Em D D  Em B Em Em";
const CHILD_REFRAIN = "G G D D  Em Em B B  G G D D  Em B Em";
const whatChild = {
  verseTune: `-:2 E4 | G4:2 A4 | B4:1.5 C5:.5 B4 | A4:2 F#4 | D4:1.5 E4:.5 F#4 |
    G4:2 E4 | E4:1.5 D#4:.5 E4 | F#4:2 D#4 | B3:2 E4 |
    G4:2 A4 | B4:1.5 C5:.5 B4 | A4:2 F#4 | D4:1.5 E4:.5 F#4 |
    G4:1.5 F#4:.5 E4 | D#4:1.5 C#4:.5 D#4 | E4:3 | E4:3`,
  refrainTune: `D5:3 | D5:1.5 C#5:.5 B4 | A4:2 F#4 | D4:1.5 E4:.5 F#4 |
    G4:2 E4 | E4:1.5 D#4:.5 E4 | F#4:2 D#4 | B3:3 |
    D5:3 | D5:1.5 C#5:.5 B4 | A4:2 F#4 | D4:1.5 E4:.5 F#4 |
    G4:1.5 F#4:.5 E4 | D#4:1.5 C#4:.5 D#4 | E4:3`,
  refrainHarmony: `B4:3 | B4:1.5 A4:.5 G4 | F#4:2 D4 | A3:1.5 A3:.5 D4 |
    E4:2 B3 | B3:1.5 B3:.5 B3 | D#4:2 B3 | F#3:3 |
    B4:3 | B4:1.5 A4:.5 G4 | F#4:2 D4 | A3:1.5 A3:.5 D4 |
    E4:1.5 D4:.5 B3 | B3:1.5 B3:.5 B3 | B3:3`,
  verseHarmony: bars(CHILD_RIPPLES, CHILD_VERSE),
  bass: bars(CHILD_BASS, `${CHILD_VERSE} ${CHILD_REFRAIN}`),
  verseDrums: bars(WALTZ_BARS, "light  light light light light  light light light light  light light light light  light light light light"),
  refrainDrums: bars(WALTZ_BARS, "full full full full  full full full full  full full full full  full full full"),
};

// O Holy Night (Adolphe Adam, 1847), in C. The drums wait for "Fall on your knees".
const HOLY_RIPPLES = {
  C: "G3:.5 C4:.5 E4:.5 C4:.5 G3:.5 C4:.5 E4:.5 C4:.5",
  "C-F": "G3:.5 C4:.5 E4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  "C-G7": "G3:.5 C4:.5 E4:.5 C4:.5 G3:.5 B3:.5 D4:.5 F4:.5",
  "C-Em": "G3:.5 C4:.5 E4:.5 C4:.5 G3:.5 B3:.5 E4:.5 B3:.5",
  "Em-B": "G3:.5 B3:.5 E4:.5 B3:.5 F#3:.5 B3:.5 D#4:.5 B3:.5",
  Em: "G3:.5 B3:.5 E4:.5 B3:.5 G3:.5 B3:.5 E4:.5 B3:.5",
  G7: "G3:.5 B3:.5 D4:.5 F4:.5 D4:.5 B3:.5 D4:.5 F4:.5",
  Am: "A3:.5 C4:.5 E4:.5 C4:.5 A3:.5 C4:.5 E4:.5 C4:.5",
  Dm: "A3:.5 D4:.5 F4:.5 D4:.5 A3:.5 D4:.5 F4:.5 D4:.5",
};
const HOLY_BASS = {
  C: "C3:2 G2:2",
  "C-F": "C3:2 F2:2",
  "C-G7": "G2:2 G2:2",
  "C-Em": "C3:2 E3:2",
  "Em-B": "B2:2 B2:2",
  Em: "E3:2 B2:2",
  G7: "G2:2 D3:2",
  Am: "A2:2 E3:2",
  Dm: "D3:2 A2:2",
};
const HOLY_CHORDS = "C  C-F C C-G7 C  C-F C-Em Em-B Em  G7 C G7 C  Am Em Dm Am  C-G7 C-F C-F C  G7 C C-G7 C";
const holyNight = {
  tune: `-:2 E4 E4:.75 E4:.25 | G4:1.75 G4:.25 A4:.75 A4:.25 F4:.75 A4:.25 | C5:2 G4:.5 -:.25 G4:.25 E4:.75 D4:.25 |
    C4 E4:.75 F4:.25 G4 F4:.75 D4:.25 | C4:2 E4 E4:.75 E4:.25 |
    G4:1.75 G4:.25 A4:.75 A4:.25 F4:.75 A4:.25 | C5:2 G4:.5 -:.25 G4:.25 F#4:.75 E4:.25 |
    B4 G4:.75 A4:.25 B4 C5:.75 B4:.25 | E4:3.5 -:.25 G4:.25 |
    G4 A4 D4 G4 | A4:.75 G4:.25 C5:.75 E4:.25 A4 G4:.5 -:.25 G4:.25 | G4 A4 D4 G4 | A4:.75 G4:.25 C5:.75 E4:.25 G4:1.5 -:.5 |
    C5:3 B4:.75 A4:.25 | B4:3 B4 | D5:2.75 A4:.25 A4:.75 A4:.25 | C5:2 C5:1.5 -:.25 C5:.25 |
    E5:2 D5:1.75 G4:.25 | C5:3 B4:.75 A4:.25 | G4:2.75 G4:.25 A4:.75 G4:.25 | G4:3.5 -:.25 C5:.25 |
    D5:3.75 G4:.25 | E5:3 D5 | C5:2 B4:.75 B4:.25 C5:.75 D5:.25 | C5:4`,
  ripple: bars(HOLY_RIPPLES, HOLY_CHORDS),
  bass: bars(HOLY_BASS, HOLY_CHORDS),
  drums: bars({ ...DRUM_BARS, rest: "-:4" }, "rest  rest rest rest rest  rest rest rest rest  rest rest rest fill  light light light light  light light light light  light light light light"),
};

// Here We Come A-wassailing (English), in D. It changes from a lilting six to a steady four, so a beat
// here is an eighth note of the lilting part: six to a bar, with 1.5 to each step of the steady part.
const WASSAIL_RIPPLES = {
  "lilt-D": "A3 D4 F#4 A3 D4 F#4",
  "lilt-D-A": "A3 D4 F#4 A3 C#4 G4",
  "lilt-G-D": "B3 D4 G4 A3 D4 F#4",
  "lilt-A": "A3 C#4 E4 A3 C#4 E4",
  D: "A3:.75 D4:.75 F#4:.75 D4:.75 A3:.75 D4:.75 F#4:.75 D4:.75",
  Em: "B3:.75 E4:.75 G4:.75 E4:.75 B3:.75 E4:.75 B3:.75 D4:.75",
  A: "A3:.75 C#4:.75 E4:.75 C#4:.75 A3:.75 C#4:.75 E4:.75 C#4:.75",
  "D-G": "A3:.75 D4:.75 F#4:.75 D4:.75 B3:.75 D4:.75 G4:.75 D4:.75",
  "D-A": "A3:.75 D4:.75 F#4:.75 D4:.75 A3:.75 C#4:.75 G4:.75 C#4:.75",
  "D-B": "A3:.75 D4:.75 F#4:.75 D4:.75 B3:.75 D#4:.75 F#4:.75 D#4:.75",
  "Em-A": "B3:.75 E4:.75 G4:.75 E4:.75 A3:.75 D4:.75 C#4:.75 E4:.75",
};
const WASSAIL_BASS = {
  "lilt-D": "D3:3 A2:3",
  "lilt-D-A": "D3:3 A2:3",
  "lilt-G-D": "G2:3 D3:3",
  "lilt-A": "A2:3 E3:3",
  D: "D3:3 A2:3",
  Em: "E3:3 B2:3",
  A: "A2:3 E3:3",
  "D-G": "D3:3 G2:3",
  "D-A": "D3:3 A2:3",
  "D-B": "D3:3 B2:3",
  "Em-A": "E3:3 A2:3",
};
const WASSAIL_DRUMS = {
  lightLilt: "K:2 H S:2 H",
  light: "K:1.5 H:1.5 S:1.5 H:1.5",
  fullLilt: "K H H S H H",
  full: "K:.75 H:.75 H:.75 H:.75 S:.75 H:.75 H:.75 H:.75",
  fill: "K:1.5 S:1.5 S:.75 S:.75 S:1.5",
};
const WASSAIL_CHORDS =
  "lilt-D lilt-D lilt-D-A lilt-D lilt-G-D lilt-A  Em A  D-G D-A D-G D-A  D-B Em-A D Em-A  D-B Em-A D";
const wassail = {
  tune: `D4:2 E4 F#4:2 E4 | D4:2 E4 F#4:2 E4 | D4:2 A4 A4:2 A4 | A4:6 |
    B4:2 B4 A4:2 F#4 | A4:3 G4:2 F#4 | E4:1.5 D4:1.5 E4:1.5 F#4:1.5 | G4:3 F#4:1.5 G4:1.5 |
    A4:3 D5:1.5 B4:1.5 | A4:3 F#4:1.5 G4:1.5 | A4:1.5 A4:1.5 D5:1.5 B4:1.5 | A4:3 F#4:1.5 G4:1.5 |
    A4:3 B4:1.5 F#4:1.5 | G4:1.5 E4:1.5 D4:1.5 C#4:1.5 | D4:2.25 E4:.75 F#4:1.5 D4:1.5 | G4:3 F#4:1.5 G4:1.5 |
    A4:3 B4:1.5 F#4:1.5 | G4:1.5 E4:1.5 D4:1.5 C#4:1.5 | D4:3 -:3`,
  harmony: `A3:2 A3 D4:2 A3 | A3:2 A3 D4:2 A3 | A3:2 F#4 E4:2 E4 | F#4:6 |
    G4:2 G4 F#4:2 D4 | E4:3 E4:2 D4 | B3:1.5 B3:1.5 B3:1.5 D4:1.5 | E4:3 D4:1.5 E4:1.5 |
    F#4:3 G4:1.5 G4:1.5 | F#4:3 D4:1.5 E4:1.5 | F#4:1.5 F#4:1.5 G4:1.5 G4:1.5 | F#4:3 D4:1.5 E4:1.5 |
    F#4:3 D#4:1.5 D#4:1.5 | E4:1.5 B3:1.5 A3:1.5 A3:1.5 | A3:2.25 C#4:.75 D4:1.5 A3:1.5 | E4:3 C#4:1.5 E4:1.5 |
    F#4:3 D#4:1.5 D#4:1.5 | E4:1.5 B3:1.5 A3:1.5 A3:1.5 | A3:3 -:3`,
  ripple: bars(WASSAIL_RIPPLES, WASSAIL_CHORDS),
  bass: bars(WASSAIL_BASS, WASSAIL_CHORDS),
  lightDrums: bars(WASSAIL_DRUMS, "lightLilt lightLilt lightLilt lightLilt lightLilt lightLilt  light light  light light light light  light light light light  light light fill"),
  fullDrums: bars(WASSAIL_DRUMS, "fullLilt fullLilt fullLilt fullLilt fullLilt fullLilt  full full  full full full full  full full full full  full full fill"),
};

// Angels We Have Heard on High (French, "Gloria"), in F.
const ANGELS_RIPPLES = {
  F: "A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  "C7-F": "Bb3:.5 C4:.5 E4:.5 C4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  "F-C-F": "A3:.5 C4:.5 C4:.5 E4:.5 A3:.5 C4:.5 F4:.5 C4:.5",
  "F-D7": "A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5 F#4:.5 C4:.5",
  "Gm-C7": "Bb3:.5 D4:.5 G4:.5 D4:.5 Bb3:.5 C4:.5 E4:.5 C4:.5",
  "F-Bb": "A3:.5 C4:.5 F4:.5 C4:.5 Bb3:.5 D4:.5 F4:.5 D4:.5",
  C: "G3:.5 C4:.5 E4:.5 C4:.5 G3:.5 C4:.5 E4:.5 C4:.5",
  "F-C-F-Bb": "A3:.5 C4:.5 G3:.5 E4:.5 A3:.5 C4:.5 Bb3:.5 D4:.5",
  "F-C": "A3:.5 C4:.5 F4:.5 C4:.5 G3:.5 C4:.5 E4:.5 C4:.5",
};
const ANGELS_BASS = {
  F: "F2 C3 F2 C3",
  "C7-F": "C3 C3 F2 C3",
  "F-C-F": "F2 C3 F2 C3",
  "F-D7": "F2 F2 D3 D3",
  "Gm-C7": "G2 G2 C3 C3",
  "F-Bb": "F2 F2 Bb2 Bb2",
  C: "C3 G2 C3 G2",
  "F-C-F-Bb": "F2 C3 F2 Bb2",
  "F-C": "C3 C3 C3 C3",
};
const ANGELS_CHORDS = `F C7-F F-C-F F-C-F  F C7-F F-C-F F-C-F
  F-D7 Gm-C7 F-Bb C F-C-F-Bb F-C  F-D7 Gm-C7 F-Bb C F-C-F-Bb F-C  F`;
const angels = {
  tune: `A4 A4 A4 C5 | C5:1.5 Bb4:.5 A4:2 | A4 G4 A4 C5 | A4:1.5 G4:.5 F4:2 |
    A4 A4 A4 C5 | C5:1.5 Bb4:.5 A4:2 | A4 G4 A4 C5 | A4:1.5 G4:.5 F4:2 |
    C5:2 D5:.5 C5:.5 Bb4:.5 A4:.5 | Bb4:2 C5:.5 Bb4:.5 A4:.5 G4:.5 | A4:2 Bb4:.5 A4:.5 G4:.5 F4:.5 | G4:1.5 C4:.5 C4:2 |
    F4 G4 A4 Bb4 | A4:2 G4:2 |
    C5:2 D5:.5 C5:.5 Bb4:.5 A4:.5 | Bb4:2 C5:.5 Bb4:.5 A4:.5 G4:.5 | A4:2 Bb4:.5 A4:.5 G4:.5 F4:.5 | G4:1.5 C4:.5 C4:2 |
    F4 G4 A4 Bb4 | A4:2 G4:2 | F4:4`,
  harmony: `F4 F4 F4 A4 | G4:1.5 G4:.5 F4:2 | F4 E4 F4 A4 | F4:1.5 E4:.5 C4:2 |
    F4 F4 F4 A4 | G4:1.5 G4:.5 F4:2 | F4 E4 F4 A4 | F4:1.5 E4:.5 C4:2 |
    A4:2 F#4:2 | G4:2 E4:2 | F4:2 D4:2 | E4:1.5 G3:.5 G3:2 | C4 C4 F4 F4 | F4:2 E4:2 |
    A4:2 F#4:2 | G4:2 E4:2 | F4:2 D4:2 | E4:1.5 G3:.5 G3:2 | C4 C4 F4 F4 | F4:2 E4:2 | C4:4`,
  ripple: bars(ANGELS_RIPPLES, ANGELS_CHORDS),
  bass: bars(ANGELS_BASS, ANGELS_CHORDS),
  lightDrums: bars(DRUM_BARS, "light light light light  light light light light  light light light light light light  light light light light light light  fill"),
  fullDrums: bars(DRUM_BARS, "full full full full  full full full fill  full full full full full full  full full full full full full  fill"),
};

// The First Noel (English), in C, with three beats to a bar. A harmony follows the tune in the refrain.
const NOEL_RIPPLES = {
  C: "G3:.5 C4:.5 E4:.5 C4:.5 G3:.5 C4:.5",
  F: "A3:.5 C4:.5 F4:.5 C4:.5 A3:.5 C4:.5",
  "F-G-F": "A3:.5 C4:.5 B3:.5 D4:.5 A3:.5 C4:.5",
  "C-F-G": "G3:.5 C4:.5 A3:.5 C4:.5 B3:.5 D4:.5",
  "C-G7": "G3:.5 C4:.5 E4:.5 C4:.5 B3:.5 D4:.5",
  "Am-Em-F": "A3:.5 C4:.5 G3:.5 B3:.5 A3:.5 C4:.5",
  G7: "B3:.5 D4:.5 F4:.5 D4:.5 B3:.5 D4:.5",
};
const NOEL_BASS = {
  C: "C3 G2 G2",
  F: "F2 C3 C3",
  "F-G-F": "F2 G2 F2",
  "C-F-G": "C3 F2 G2",
  "C-G7": "C3 C3 G2",
  "Am-Em-F": "A2 E3 F2",
  G7: "G2 D3 G2",
};
const NOEL_VERSE = "C C F-G-F C  F-G-F C-F-G C-G7 C";
const NOEL_REFRAIN = "C C F C  Am-Em-F G7 C-G7 C";
const noel = {
  opening: "-:2 E4:.5 D4:.5",
  verseTune: `C4:1.5 D4:.5 E4:.5 F4:.5 | G4:2 A4:.5 B4:.5 | C5 B4 A4 | G4:2 A4:.5 B4:.5 |
    C5 B4 A4 | G4 A4 B4 | C5 G4 F4 | E4:2 E4:.5 D4:.5`,
  refrainTune: `C4:1.5 D4:.5 E4:.5 F4:.5 | G4:2 C5:.5 B4:.5 | A4:2 A4 | G4:3 |
    C5 B4 A4 | G4 A4 B4 | C5 G4 F4 | E4:2 -`,
  refrainHarmony: `G3:1.5 B3:.5 C4:.5 D4:.5 | E4:2 E4 | F4:2 F4 | E4:3 |
    E4 G4 F4 | D4 F4 F4 | E4 E4 D4 | C4:2 -`,
  verseRipple: bars(NOEL_RIPPLES, NOEL_VERSE),
  verseBass: bars(NOEL_BASS, NOEL_VERSE),
  refrainBass: bars(NOEL_BASS, NOEL_REFRAIN),
  lightDrums: bars(WALTZ_BARS, "light light light light  light light light light"),
  fullDrums: bars(WALTZ_BARS, "full full full full  full full full full"),
};

// Up on the Housetop (Benjamin Hanby, 1864), in G. It shares most of its chords with Jingle Bells.
const HOUSETOP_RIPPLES = {
  ...JINGLE_RIPPLES,
  "C-G": "C4:.5 E4:.5 G4:.5 E4:.5 B3:.5 D4:.5 G4:.5 D4:.5",
  "D7-G": "C4:.5 D4:.5 F#4:.5 D4:.5 B3:.5 D4:.5 G4:.5 D4:.5",
};
const HOUSETOP_BASS = { ...JINGLE_BASS, "C-G": "C3 G2 G2 D3", "D7-G": "D3 A2 G2 G2" };
const HOUSETOP_CHORDS = "G G C-G D7  G G C-G D7-G  C G D7 G  G C G D7-G";
const housetop = {
  tune: `D5 D5:.5 E5:.5 D5 B4:.5 A4:.5 | G4 B4 D5:2 | E5 E5 D5 B4 | A4 D5 D5:2 |
    D5 D5:.5 E5:.5 D5 B4:.5 A4:.5 | G4 B4 D5:2 | E5 E5:.5 E5:.5 D5:.5 D5:.5 B4 | A4 D5 G4:2 |
    C5 C5 E5:2 | D5 D5:.5 D5:.5 B4:2 | A4 C5 C5:2 | B4 D5:.5 D5:.5 G4 B4 |
    D5 D5:.5 E5:.5 D5 B4 | C5 D5 E5 - | D5 D5:.5 E5:.5 D5:.5 D5:.5 B4 | A4 D5 G4 -`,
  harmony: `B4 B4:.5 C5:.5 B4 G4:.5 F#4:.5 | D4 G4 B4:2 | G4 G4 G4 G4 | F#4 A4 A4:2 |
    B4 B4:.5 C5:.5 B4 G4:.5 F#4:.5 | D4 G4 B4:2 | G4 G4:.5 G4:.5 G4:.5 G4:.5 G4 | F#4 F#4 D4:2 |
    E4 E4 G4:2 | B4 B4:.5 B4:.5 G4:2 | F#4 A4 A4:2 | G4 B4:.5 B4:.5 D4 G4 |
    B4 B4:.5 C5:.5 B4 G4 | E4 G4 G4 - | B4 B4:.5 C5:.5 B4:.5 B4:.5 G4 | F#4 F#4 D4 -`,
  ripple: bars(HOUSETOP_RIPPLES, HOUSETOP_CHORDS),
  bass: bars(HOUSETOP_BASS, HOUSETOP_CHORDS),
  lightDrums: bars(DRUM_BARS, "light light light light  light light light light  light light light light  light light light fill"),
  fullDrums: bars(DRUM_BARS, "full full full full  full full full fill  full full full full  full full full fill"),
};

// Carol of the Bells (Mykola Leontovych, "Shchedryk", 1916), in G minor, with three beats to a bar.
// One bell-like bar repeats almost throughout. This is the tune only: the English words are newer.
const BELL_BARS = {
  bells: "Bb4 A4:.5 Bb4:.5 G4",
  high: "D5 C5:.5 D5:.5 Bb4",
  low: "G4 G4:.5 G4:.5 G4",
  rest: "-:3",
  G4: "G4:3",
  F4: "F4:3",
  Eb4: "Eb4:3",
  D4: "D4:3",
};
const BELL_BASS = { rest: "-:3", G3: "G3:3", F3: "F3:3", Eb3: "Eb3:3", D3: "D3:3", C3: "C3:3", G2: "G2:3" };
const bells = {
  tune: `${bars(BELL_BARS, "bells bells bells bells  bells bells bells bells  bells bells bells bells  high high high high")} |
    G5 G5:.5 G5:.5 F5:.5 Eb5:.5 | D5 D5:.5 D5:.5 C5:.5 Bb4:.5 | C5 C5:.5 C5:.5 D5:.5 C5:.5 | G4 G4:.5 G4:.5 G4 |
    D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 Bb4:.5 | C5:.5 D5:.5 C5 Bb4 |
    D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 Bb4:.5 | C5:.5 D5:.5 C5 Bb4 |
    ${bars(BELL_BARS, "bells bells bells bells")}`,
  harmony: `${bars(BELL_BARS, "rest rest rest rest  G4 F4 Eb4 D4  G4 F4 Eb4 D4  bells bells bells bells  low low low low")} |
    A3:3 | F#4:2 G4 | A3:3 | F#4:2 G4 | ${bars(BELL_BARS, "rest rest rest rest")}`,
  bass: bars(BELL_BASS, "rest rest rest rest  rest rest rest rest  G3 F3 Eb3 D3  G3 F3 Eb3 D3  Eb3 G2 C3 G2  D3 D3 D3 D3  G2 G2 G2 G2"),
  lightDrums: bars({ ...WALTZ_BARS, rest: "-:3" }, "rest rest rest rest  rest rest rest rest  light light light light  light light light light  light light light light  light light light light  light light light light"),
  fullDrums: bars(WALTZ_BARS, "light light light light  full full full full  full full full full  full full full full  full full full full  full full full full  light light light light"),
};

// We Wish You a Merry Christmas (English), in G, with three beats to a bar.
const WISH_RIPPLES = {
  G: "B3:.5 D4:.5 G4:.5 D4:.5 B3:.5 D4:.5",
  C: "C4:.5 E4:.5 G4:.5 E4:.5 C4:.5 E4:.5",
  A7: "C#4:.5 E4:.5 G4:.5 E4:.5 C#4:.5 E4:.5",
  D7: "D4:.5 F#4:.5 A3:.5 D4:.5 C4:.5 D4:.5",
  B7: "B3:.5 D#4:.5 F#4:.5 D#4:.5 B3:.5 D#4:.5",
  Em: "B3:.5 E4:.5 B3:.5 D4:.5 B3:.5 E4:.5",
  "C-D7": "C4:.5 E4:.5 C4:.5 E4:.5 C4:.5 D4:.5",
};
const WISH_BASS = {
  G: "G2 D3 D3",
  C: "C3 G2 G2",
  A7: "A2 E3 E3",
  D7: "D3 A2 A2",
  B7: "B2 F#2 F#2",
  Em: "E3 B2 B2",
  "C-D7": "C3 A2 D3",
};
const WISH_CHORDS = "G  G C A7 D7  B7 Em C-D7 G  G D7 Em D7  D7 G C-D7 G";
const wish = {
  tune: `-:2 D4 | G4 G4:.5 A4:.5 G4:.5 F#4:.5 | E4 E4 E4 | A4 A4:.5 B4:.5 A4:.5 G4:.5 | F#4 D4 D4 |
    B4 B4:.5 C5:.5 B4:.5 A4:.5 | G4 E4 D4:.5 D4:.5 | E4 A4 F#4 | G4:2 D4 |
    G4 G4 G4 | F#4:2 F#4 | G4 F#4 E4 | D4:2 B4 |
    C5 B4 A4 | D5 D4 D4:.5 D4:.5 | E4 A4 F#4 | G4:2 -`,
  harmony: `-:2 B3 | D4 D4:.5 E4:.5 D4:.5 C4:.5 | C4 C4 C4 | E4 E4:.5 G4:.5 E4:.5 C#4:.5 | D4 A3 A3 |
    F#4 F#4:.5 A4:.5 F#4:.5 D#4:.5 | E4 B3 B3:.5 B3:.5 | C4 E4 D4 | D4:2 B3 |
    D4 D4 D4 | D4:2 D4 | E4 D4 B3 | A3:2 G4 |
    A4 G4 F#4 | G4 B3 B3:.5 B3:.5 | C4 E4 D4 | B3:2 -`,
  ripple: bars(WISH_RIPPLES, WISH_CHORDS),
  bass: bars(WISH_BASS, WISH_CHORDS),
  lightDrums: bars(WALTZ_BARS, "light  light light light light  light light light light  light light light light  light light light light"),
  fullDrums: bars(WALTZ_BARS, "full  full full full full  full full full full  full full full full  full full full full"),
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
  oTannenbaum: {
    title: "O Tannenbaum",
    beatsPerMinute: 108,
    beatsPerBar: 3,
    voices: {
      melody: [tannenbaum.tune, tannenbaum.tune],
      harmony: [tannenbaum.ripple, tannenbaum.harmony],
      bass: [tannenbaum.bass, tannenbaum.bass],
      drums: [tannenbaum.lightDrums, tannenbaum.fullDrums],
    },
  },
  harkTheHerald: {
    title: "Hark! The Herald Angels Sing",
    beatsPerMinute: 126,
    beatsPerBar: 4,
    voices: {
      melody: [hark.tune, hark.tune],
      harmony: [hark.ripple, hark.harmony],
      bass: [hark.bass, hark.bass],
      drums: [hark.lightDrums, hark.fullDrums],
    },
  },
  auldLangSyne: {
    title: "Auld Lang Syne",
    beatsPerMinute: 108,
    beatsPerBar: 4,
    voices: {
      melody: [auldLang.tune, auldLang.tune],
      harmony: [auldLang.ripple, auldLang.harmony],
      bass: [auldLang.bass, auldLang.bass],
      drums: [auldLang.lightDrums, auldLang.fullDrums],
    },
  },
  whatChildIsThis: {
    title: "What Child Is This",
    beatsPerMinute: 132,
    beatsPerBar: 3,
    voices: {
      melody: [whatChild.verseTune, whatChild.refrainTune],
      harmony: [whatChild.verseHarmony, whatChild.refrainHarmony],
      bass: [whatChild.bass],
      drums: [whatChild.verseDrums, whatChild.refrainDrums],
    },
  },
  oHolyNight: {
    title: "O Holy Night",
    beatsPerMinute: 82,
    beatsPerBar: 4,
    voices: {
      melody: [holyNight.tune],
      harmony: [holyNight.ripple],
      bass: [holyNight.bass],
      drums: [holyNight.drums],
    },
  },
  hereWeCome: {
    title: "Here We Come A-wassailing",
    beatsPerMinute: 330,
    beatsPerBar: 6,
    voices: {
      melody: [wassail.tune, wassail.tune],
      harmony: [wassail.ripple, wassail.harmony],
      bass: [wassail.bass, wassail.bass],
      drums: [wassail.lightDrums, wassail.fullDrums],
    },
  },
  angelsWeHaveHeard: {
    title: "Angels We Have Heard on High",
    beatsPerMinute: 132,
    beatsPerBar: 4,
    voices: {
      melody: [angels.tune, angels.tune],
      harmony: [angels.ripple, angels.harmony],
      bass: [angels.bass, angels.bass],
      drums: [angels.lightDrums, angels.fullDrums],
    },
  },
  firstNoel: {
    title: "The First Noel",
    beatsPerMinute: 112,
    beatsPerBar: 3,
    voices: {
      melody: [noel.opening, noel.verseTune, noel.verseTune, noel.refrainTune],
      harmony: [NOEL_RIPPLES.C, noel.verseRipple, noel.verseRipple, noel.refrainHarmony],
      bass: [NOEL_BASS.C, noel.verseBass, noel.verseBass, noel.refrainBass],
      drums: [WALTZ_BARS.light, noel.lightDrums, noel.lightDrums, noel.fullDrums],
    },
  },
  upOnTheHousetop: {
    title: "Up on the Housetop",
    beatsPerMinute: 168,
    beatsPerBar: 4,
    voices: {
      melody: [housetop.tune, housetop.tune],
      harmony: [housetop.ripple, housetop.harmony],
      bass: [housetop.bass, housetop.bass],
      drums: [housetop.lightDrums, housetop.fullDrums],
    },
  },
  carolOfTheBells: {
    title: "Carol of the Bells",
    beatsPerMinute: 168,
    beatsPerBar: 3,
    voices: {
      melody: [bells.tune, bells.tune],
      harmony: [bells.harmony, bells.harmony],
      bass: [bells.bass, bells.bass],
      drums: [bells.lightDrums, bells.fullDrums],
    },
  },
  weWishYou: {
    title: "We Wish You a Merry Christmas",
    beatsPerMinute: 150,
    beatsPerBar: 3,
    voices: {
      melody: [wish.tune, wish.tune],
      harmony: [wish.ripple, wish.harmony],
      bass: [wish.bass, wish.bass],
      drums: [wish.lightDrums, wish.fullDrums],
    },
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
