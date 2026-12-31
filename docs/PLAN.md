# Christmas Maze — Project Plan

> Status: **Draft v0.2**. The game itself is defined in [SPEC.md](SPEC.md).

## Approach

The docs come first. No code is written until SPEC.md is reviewed and agreed. After that, the game is
built in small phases, and each phase ends with a game that runs and can be played in the browser.

## Tech Stack

- Plain HTML, CSS, and JavaScript in separate files
- No frameworks, no bundler, and no build step
- JavaScript is split into ES modules (`<script type="module">`), so serve the folder locally with any
  static server (for example `python3 -m http.server`) rather than opening it as `file://`

## Proposed File Layout

```
christmas-maze-website/
├── index.html          # Page shell: canvas, HUD, screens
├── css/
│   └── style.css       # Layout, theme, overlays, mobile controls
├── js/
│   ├── main.js         # Entry point and game loop
│   ├── levels.js       # Level data (roster + maps), see SPEC §6
│   ├── maze.js         # Parsing maps, tile queries, validation
│   ├── game.js         # Level state and rules: moves, lives, timer, restart
│   ├── player.js       # Player movement and collision
│   ├── enemies.js      # Enemy patrol logic
│   ├── render.js       # Canvas drawing
│   ├── snow.js         # Falling snow background
│   ├── input.js        # Keyboard, and repeating held moves
│   ├── touch.js        # D-pad, swipes, pause and restart buttons
│   ├── screens.js      # Title, intro, pause, level complete, game over, and win screens
│   ├── hud.js          # HUD and aria-live updates
│   ├── audio.js        # Web Audio setup, volumes, mute
│   ├── sfx.js          # Sound effects and the events that play them
│   ├── sound-panel.js  # Volume sliders and Mute all
│   ├── music.js        # Chooses the song and plays it
│   ├── songs.js        # Song note data, and checking it
│   └── synth.js        # Single tones, shared by music and effects
├── tests/
│   └── maze.test.html  # Browser-run checks for maze logic and level validation
└── docs/
    ├── PLAN.md
    └── SPEC.md
```

## Phases

### Phase 0 — Documentation ✅
- [x] Draft SPEC.md and PLAN.md
- [x] Add the character list to the level roster
- [x] Fill in items and enemies for each level, and set the level order
- [x] Resolve the open questions in SPEC

### Phase 1 — Skeleton and static maze ✅
- [x] `index.html`, `style.css`, and `main.js` wired together
- [x] Parse one level map and draw walls and floor on the canvas
- [x] Scale the canvas to fit the viewport

### Phase 2 — Player movement ✅
- [x] Keyboard input (arrow keys and WASD)
- [x] Tile-based movement with wall collision
- [x] Move counter and countdown timer in the HUD (60s for level 1, +10s for each level after)
- [x] Time running out restarts the level and resets the timer (no life lost)

### Phase 3 — Items ✅
- [x] Draw items, and collect one when the player steps on it
- [x] Show collected out of total in the HUD, announced through `aria-live`

### Phase 4 — Locked door and Christmas tree ✅
- [x] The door blocks movement while items remain
- [x] The door unlocks on the last item, and the "Door unlocked!" message appears
- [x] Reaching the tree completes the level
- [x] Title, level complete, and win screens, plus restart

### Phase 5 — Enemies ✅
- [x] Patrol movement along the waypoints in the level data, at each level's `enemySpeed`
- [x] Detect when the player is caught, including when they swap tiles
- [x] Being caught costs 1 life and restarts the level
- [x] Lives (starting at 5) carry over between levels and show in the HUD
- [x] Game Over screen at 0 lives, which restarts from level 1 with full lives

### Phase 6 — All levels and polish ✅
- [x] Build all 14 levels from the roster, getting harder as they go
  (for example, level 12 has more and faster hearts than level 7)
- [x] Level validation runs when each level loads (the tests already check every level)
- [x] Level intro screen showing the character, item, and enemy
- [x] Falling snow (respecting reduced motion), twinkling tree, pause
- [x] Mobile D-pad and swipe controls

### Phase 7 — Audio
- [x] Audio setup, with separate music and effects volumes, Mute all, and saved settings
- [x] Sound effects
- [x] Music sequencer, with one song (Deck the Halls) to settle the sound
- [x] The public-domain songs, assigned to the title, levels, and win screen
- [ ] Decide what to do about the seven roster songs still under copyright (stand-ins play for now)
- [ ] Listening checks in Chrome, Firefox, Safari, and on a phone

## Testing

- **Automated:** `tests/maze.test.html` runs the maze logic checks in the browser, covering map parsing,
  collision, door locking, and the level validation rules in SPEC §6.3 for every level.
- **Manual:** at the end of each phase, play it in Chrome, Firefox, and Safari, plus one mobile browser.
- **Per-phase checklist:** each phase is done when its boxes are ticked, nothing errors in the console,
  and the game is still playable from the title screen through the last finished feature.

## Definition of Done (v1)

- All 14 levels are playable from start to finish, each with its own character, item, and enemy.
- No level can be finished without collecting every item.
- Lives, game over, and per-level time limits work as described in SPEC §3.5 and §3.6.
- The game can be played with the keyboard and on touch screens.
- SPEC.md matches what was built.
