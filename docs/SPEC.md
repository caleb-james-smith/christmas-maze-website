# Christmas Maze — Game Specification

> Status: **Draft v0.1**. Items and enemies for each level are still to be decided (marked *TBD*).
> Open questions are listed at the end of this document.

## 1. Overview

Christmas Maze is a browser game played on a grid-based maze. In each level the player controls a
Christmas character, collects every item in the maze while avoiding enemies, and then reaches the
**Christmas tree** at the end. The tree sits behind a **locked door** that opens only when all items
have been collected.

- **Platform:** desktop and mobile web browsers
- **Tech stack:** plain HTML, CSS, and JavaScript in separate files — no frameworks, no build step
- **Run:** open `index.html` in a browser (or serve the folder with any static file server)

## 2. Core Game Loop

1. **Title screen:** game name, short instructions, and a Start button.
2. **Level intro:** shows the level number, the character, the item to collect, and the enemy to avoid.
3. **Play:** the player moves through the maze and collects items while avoiding enemies.
4. **Door unlocks:** when the last item is collected, the door opens and a "Door unlocked!" message appears.
5. **Reach the tree:** stepping onto the Christmas tree completes the level.
6. **Level complete screen:** shows stats (time and moves), with Next Level and Replay buttons.
7. After the final level, a **win screen** congratulates the player and offers Play Again.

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
- Default v1 behavior: enemies **patrol** a fixed path defined in the level data, moving one tile per tick.
- **Caught:** if an enemy and the player share a tile (or swap tiles), the player is caught.
- Default consequence when caught: the level restarts, so the player returns to the start, all items
  reappear, and the door locks again. *(Open question, see §9.)*

### 3.4 Movement
- Movement is tile-based, in 4 directions only (no diagonals).
- Walls and the locked door block movement.
- Holding a key repeats the move at a fixed rate.

## 4. Level Roster

Each row is one level. The character, item, and enemy in a row are all used together in that level.

| Level | Character         | Item              | Enemy         |
|------:|-------------------|-------------------|---------------|
| 1    | Mouse              | Cheese            | Cat           |
| 2    | Charlie Brown      | Ornament          | Football      |
| 3    | Linus              | Blanket           | Girl          |
| 4    | Frosty the Snowman | Snowflake         | Sun           |
| 5    | Rudolph            | Candy cane        | Yeti          |
| 6    | Buddy the Elf      | Bottle of syrup   | Taxi          |
| 7    | George Bailey      | Train             | Dollar sign   |
| 8    | Mr. Potter         | Dollar bill       | Heart         |
| 9    | Tiny Tim           | Orange            | Dog           |
| 10   | Ebenezer Scrooge   | Coin              | Ghost         |
| 11   | Cindy-Lou Who      | Chocolate         | Vegetable     |
| 12   | The Grinch         | Present           | Heart         |
| 13   | Mrs. Claus         | Milk              | Wolf          |
| 14   | Santa Claus        | Cookie            | Dragon        |

Levels should get harder as they go, with larger mazes, more items, and more or faster enemies.

## 5. Controls

| Input                    | Action                    |
|--------------------------|---------------------------|
| Arrow keys / W A S D     | Move                      |
| P or Esc                 | Pause / resume            |
| R                        | Restart level             |
| On-screen D-pad (mobile) | Move                      |
| Swipe (mobile)           | Move one tile per swipe   |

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
  character: "Santa Claus",
  item: "TBD",
  enemy: "TBD",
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

## 7. Presentation

### 7.1 HUD
The HUD shows the level number and character name, items collected out of the total, a timer, and a move counter.

### 7.2 Screens
The game has a title screen, level intro, gameplay, pause overlay, level complete screen, and final win screen.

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

## 8. Out of Scope for v1 (Later Ideas)

- Sound effects and music
- Saving progress (localStorage)
- Procedurally generated mazes
- Lives, scoring, and leaderboards
- Character-specific abilities

## 9. Open Questions

1. **Items and enemies:** the lists will come from the project owner, and then the roster in §4 gets filled in.
2. **Caught by an enemy:** restart the level (current default), lose a life, or drop items?
3. **Villain characters:** Mr. Potter and The Grinch are playable characters as listed. Should either
   one also appear as an enemy?
4. **Level order:** keep the list order, or reorder by difficulty or story?
5. **Timer:** is it for display only (current default), or a time limit that ends the level?
6. **Rights:** several characters are trademarked or copyrighted (for example The Grinch, Cindy-Lou Who,
   Charlie Brown, Linus, Buddy the Elf, Rudolph, and Frosty). This is fine for a personal project. If the
   site is made public, use only original artwork, and review whether to keep those characters.
