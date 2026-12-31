# Christmas Maze — Game Specification

> Status: **Draft v0.2**. The level roster (characters, items, enemies) is complete.
> Open questions, if any, are listed at the end of this document.

## 1. Overview

Christmas Maze is a browser game played on a grid-based maze. In each level the player controls a
Christmas character, collects every item in the maze while avoiding enemies, and then reaches the
**Christmas tree** at the end. The tree sits behind a **locked door** that opens only when all items
have been collected.

- **Platform:** desktop and mobile web browsers
- **Tech stack:** plain HTML, CSS, and JavaScript in separate files — no frameworks, no build step
- **Run:** serve the folder with any static file server (e.g. `python3 -m http.server`) and open it in a
  browser. The JavaScript uses ES modules, which don't load over `file://`.

## 2. Core Game Loop

1. **Title screen:** game name, short instructions, and a Start button.
2. **Level intro:** shows the level number, the character, the item to collect, and the enemy to avoid.
3. **Play:** the player moves through the maze and collects items while avoiding enemies.
4. **Door unlocks:** when the last item is collected, the door opens and a "Door unlocked!" message appears.
5. **Reach the tree:** stepping onto the Christmas tree completes the level.
6. **Level complete screen:** shows stats (time remaining, moves, lives left) and a Next Level button
   (Finish on the last level).
7. After the final level, a **win screen** congratulates the player and offers Play Again.
8. **Setbacks:** being caught by an enemy costs a life and restarts the level. Running out of time
   restarts the level without costing a life. With no lives left, the **Game Over** screen appears and
   the game starts again from level 1.

## 3. Rules

### 3.1 Goal and win condition
- Every level ends at a **Christmas tree** tile.
- The player must collect **all** items in the level before reaching the tree.
- To enforce this, a **locked door** stands between the player and the tree:
  - While items remain, the door behaves like a wall.
  - When the last item is collected, the door unlocks and becomes passable.
  - The door looks different when locked and when unlocked (for example, a padlock icon, then an open doorway).
- **Level design rule:** every route to the tree must pass through the door. The level validator (see
  §6.3) checks this.

### 3.2 Items
- Each level has one item type, set in the Level Roster (§4).
- An item is collected when the player moves onto its tile, and the item then disappears.
- The HUD shows how many items have been collected out of the total (for example, `🎁 3 / 8`).

### 3.3 Enemies
- Each level has one enemy type, set in the Level Roster (§4). A level may contain several enemies of that type.
- Default v1 behavior: enemies **patrol** a fixed path defined in the level data, moving one tile per step.
- **Count and speed are set per level.** The number of enemies comes from the `E` tiles in the map, and
  `enemySpeed` in the level data sets how many tiles per second they move. Later levels generally have
  more and faster enemies.
- **Hearts (levels 7 and 12):** Hearts are the enemy in both Mr. Potter's level (7) and The Grinch's
  level (12). Level 12 has **more hearts** than level 7, and they **move faster**.
- Each `E` tile has one path in `enemyPaths`, paired in reading order (top to bottom, left to right).
  The enemy starts on its `E` tile and turns back at each end of the path.
- **Caught:** if an enemy and the player share a tile (or swap tiles), the player is caught and loses
  one life (see §3.5).

### 3.5 Lives
- The game starts with **5 lives**, set as one constant so it is easy to change.
- Being caught by an enemy costs **1 life**.
- Lives **carry over** between levels. They are not refilled when a new level starts.
- After losing a life with lives left, the level restarts: the player goes back to the start, all items
  reappear, the door locks again, enemies return to their spawn points, and the timer resets to the
  level's full limit.
- **Game over:** when lives reach 0, a Game Over screen appears. Continuing starts again from
  **level 1** with 5 lives.

### 3.6 Time limit
- Each level has a **time limit**, and the timer counts down.
- If time runs out, the level restarts in the same way as after losing a life (§3.5), and the timer goes
  back to the full limit.
- Running out of time does **not** cost a life.
- Level 1 has **60 seconds**, and each level after that gets **10 seconds more** than the one before,
  as the mazes get larger: `timeLimit = 60 + 10 × (level − 1)`.
- This gives 60s, 70s, 80s, 90s, … up to 190s (3 minutes 10 seconds) for level 14.
- Each level's limit is stored in its level data (`timeLimit`, in seconds), so a single level can still
  be adjusted after playtesting.

### 3.4 Movement
- Movement is tile-based, in 4 directions only (no diagonals).
- Walls and the locked door block movement.
- Holding a key repeats the move at a fixed rate.

## 4. Level Roster

Each row is one level. The character, item, enemy, and song in a row are all used together in that level.

| Level | Character         | Item              | Enemy         | Song                            |
|------:|-------------------|-------------------|---------------|---------------------------------|
| 1    | Mouse              | Cheese            | Cats          | O Tannenbaum                    |
| 2    | Charlie Brown      | Ornaments         | Footballs     | Christmas Is Coming             |
| 3    | Linus              | Blankets          | Girls         | Linus And Lucy                  |
| 4    | Frosty the Snowman | Snowflakes        | Suns          | Frosty the Snowman              |
| 5    | Rudolph            | Candy canes       | Yetis         | Rudolph the Red Nosed-Reindeer  |
| 6    | Buddy the Elf      | Bottles of syrup  | Taxis         | Santa Claus Is Comin' To Town   |
| 7    | Mr. Potter         | Dollar bills      | Hearts        | Hark the Herald Angels Sing     |
| 8    | George Bailey      | Trains            | Dollar signs  | Auld Lang Syne                  |
| 9    | Tiny Tim           | Oranges           | Dogs          | What Child Is This              |
| 10   | Ebenezer Scrooge   | Coins             | Ghosts        | God Rest Ye Merry Gentlemen     |
| 11   | Cindy-Lou Who      | Chocolates        | Vegetables    | Silent Night                    |
| 12   | The Grinch         | Presents          | Hearts        | You're a Mean One, Mr. Grinch   |
| 13   | Mrs. Claus         | Milk              | Wolves        | O Holy Night                    |
| 14   | Santa Claus        | Cookies           | Dragons       | Sleigh Ride                     |

Levels should get harder as they go, with larger mazes, more items, and more or faster enemies.

## 5. Controls

| Input                    | Action                    |
|--------------------------|---------------------------|
| Arrow keys / W A S D     | Move                      |
| P or Esc                 | Pause / resume            |
| R                        | Restart level             |
| M                        | Mute / unmute all sound   |
| Speaker button           | Open the sound panel      |
| On-screen D-pad (mobile) | Move                      |
| Swipe (mobile)           | Move one tile per swipe   |
| On-screen buttons (mobile) | Pause, restart level    |

## 6. Maze and Level Data

### 6.1 Tiles

| Symbol | Tile           | Notes                                     |
|:------:|----------------|-------------------------------------------|
| `#`    | Wall           | Blocks movement                           |
| `.`    | Floor          | Walkable                                  |
| `S`    | Start          | Player spawn (exactly one)                |
| `*`    | Item           | Collectible (at least one)                |
| `D`    | Door           | Locked until all items are collected      |
| `T`    | Christmas tree | Goal (exactly one)                        |
| `E`    | Enemy spawn    | Starting position of an enemy             |

### 6.2 Level format (in `js/levels.js`)

```js
{
  id: 1,
  character: "Mouse",
  characterIcon: "🐭", // emoji drawn for the player
  item: "Cheese",
  itemIcon: "🧀", // emoji drawn for each item
  enemy: "Cats",
  enemyIcon: "🐱", // emoji drawn for each enemy
  timeLimit: 60, // seconds: 60 + 10 × (level − 1)
  enemySpeed: 2, // tiles per second
  song: "oTannenbaum", // an entry in js/songs.js
  map: [
    "###########",
    "#S..*#...*#",
    "#.##.#.##.#",
    "#*.E....#.#",
    "#####D#####",
    "#....T....#",
    "###########"
  ],
  enemyPaths: [ [[3,3],[7,3]] ] // waypoints [col,row]; the enemy patrols back and forth
}
```

### 6.3 Level validation
A small check runs when each level loads (and can also be run as a test) and confirms that:
- There is exactly one `S` and exactly one `T`, and there is at least one `*`.
- Every item can be reached from `S` without passing through `D`.
- `T` cannot be reached from `S` when `D` is treated as a wall, so the door really guards the tree.
- `T` can be reached once `D` is open.
- Every enemy has a path that starts on its `E` tile and stays clear of walls and the door.

## 7. Presentation

### 7.1 HUD
The HUD shows the level number and character name, items collected out of the total, lives left
(for example, `❤️ × 5`), a countdown timer, and a move counter. The timer is highlighted, and announced
through `aria-live`, when 10 seconds remain.

### 7.2 Screens
The game has a title screen, level intro, gameplay, pause overlay, level complete screen, game over
screen, and final win screen. Short messages such as "Caught! −1 life" or "Time's up!" appear briefly
before a level restarts. The timer is paused while any overlay or screen is showing.

### 7.3 Rendering
- The maze is drawn on an HTML `<canvas>`, scaled to fit the viewport while keeping square tiles.
- Menus, the HUD, and overlays are normal HTML/CSS laid over the canvas.
- v1 art is simple shapes and emoji drawn in code, so no image files are needed. Sprites can replace them later.

### 7.4 Visual style
- The palette is snowy whites and deep night blue with Christmas red and green accents.
- Falling snow plays in the background. It is turned off when `prefers-reduced-motion` is set.
- The tree glows or twinkles once the door unlocks.

### 7.5 Accessibility
- The whole game can be played with the keyboard, and focus outlines stay visible on buttons.
- Text meets WCAG AA contrast.
- Item counts and status messages are announced through an `aria-live` region.
- Information is never shown by color alone. The locked and unlocked door use different shapes or icons.

### 7.6 Audio
- All sound is made in code with the browser's Web Audio API. There are no audio files or libraries.
- **Sound effects:** item collected, door unlocked, caught, time's up, level complete, game over, win,
  and button press, plus a tick for each of the last 10 seconds. Steps make no sound.
- **Music:** looping 8-bit chiptune arrangements of traditional, public-domain Christmas songs, both
  hymns and secular. Songs are stored as note data, separate from the instrument sounds.
- **Songs:** Jingle Bells on the title screen and Joy to the World on the win screen. Each level has the
  song in the Level Roster (§4). The songs for levels 2–6, 12, and 14 are still under copyright and have
  not been arranged, so until that is settled those levels play stand-ins, marked in `js/levels.js`.
- Each level's song starts at its intro. Music softens while paused and after being caught or running
  out of time, and carries on through a level restart. It stops for the level complete and game over jingles.
- **Sound panel:** the speaker button opens separate Music and Sound effects volume sliders and a
  Mute all button. Opening it pauses a level in progress, which stays paused until the player resumes.
- Muting keeps both slider positions. By default sound is on, with music and effects both at 50%.
- The volumes and mute are saved in `localStorage`.
- Browsers block sound until the first key press, click, or tap, so nothing plays before then.
- Sound stops while the tab is hidden. The game never relies on sound to give information.

## 8. Out of Scope for v1 (Later Ideas)

- More songs, and music styles other than chiptune
- Saving progress (localStorage)
- Procedurally generated mazes
- Scoring and leaderboards
- Extra lives as pickups
- Character-specific abilities

## 9. Notes

- **Rights:** this is a personal, non-commercial project. Several characters are trademarked or
  copyrighted (for example The Grinch, Cindy-Lou Who, Charlie Brown, Linus, Buddy the Elf, Rudolph,
  and Frosty), and they are kept for now. Artwork is drawn in code for this game, not copied. Revisit
  this if the site is ever made public.

## 10. Open Questions

None at the moment.
