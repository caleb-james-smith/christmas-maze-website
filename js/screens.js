// Full-screen panels: title, level intro, pause, level complete, game over and win. See docs/SPEC.md §7.2.

import { STATUS, startGame, beginLevel, togglePause, continueGame, isLastLevel } from "./game.js";
import { formatTime } from "./hud.js";
import { isTouchDevice } from "./touch.js";

// What each screen shows. `action` runs when its button is pressed.
const SCREENS = {
  [STATUS.TITLE]: () => ({
    title: "Christmas Maze",
    lines: [
      "Collect every item to unlock the door, then reach the Christmas tree before time runs out.",
      "Watch out for enemies: getting caught costs a life.",
      isTouchDevice()
        ? "Move with the arrow pad, or swipe on the maze."
        : "Move with the arrow keys or W, A, S, D. Press P to pause, R to restart the level or M to mute.",
    ],
    button: "Start",
    action: startGame,
  }),
  [STATUS.INTRO]: ({ level }) => ({
    title: `Level ${level.id}`,
    lines: [
      `${level.characterIcon}\u2002You are: ${level.character}`,
      `${level.itemIcon}\u2002Collect: ${level.item}`,
      `${level.enemyIcon}\u2002Avoid: ${level.enemy}`,
    ],
    button: "Go!",
    action: beginLevel,
  }),
  [STATUS.PAUSED]: () => ({
    title: "Paused",
    lines: isTouchDevice() ? [] : ["Press P or Esc to carry on."],
    button: "Resume",
    action: togglePause,
  }),
  [STATUS.LEVEL_COMPLETE]: (game) => ({
    title: `Level ${game.level.id} complete!`,
    lines: [`Time remaining: ${formatTime(game.timeLeft)}`, `Moves: ${game.moves}`, `Lives left: ${game.lives}`],
    button: isLastLevel(game) ? "Finish" : "Next Level",
    action: continueGame,
  }),
  [STATUS.GAME_OVER]: (game) => ({
    title: "Game Over",
    lines: [`You ran out of lives on level ${game.level.id}.`],
    button: "Try Again",
    action: startGame,
  }),
  [STATUS.WON]: () => ({
    title: "You win!",
    lines: ["You reached every Christmas tree. Merry Christmas!"],
    button: "Play Again",
    action: startGame,
  }),
};

export function createScreens(game) {
  const screen = document.getElementById("screen");
  const title = document.getElementById("screen-title");
  const text = document.getElementById("screen-text");
  const button = document.getElementById("screen-button");
  const touchControls = document.getElementById("touch-controls");
  let shown = null;
  let action = null;

  button.addEventListener("click", () => action?.(game));

  /** Shows the panel for the game's current status, or hides it during play. */
  function update() {
    if (game.status === shown) return;
    shown = game.status;
    const content = SCREENS[shown]?.(game);
    screen.hidden = !content;
    touchControls.classList.toggle("inactive", Boolean(content));
    action = content?.action ?? null;
    if (!content) return;

    title.textContent = content.title;
    text.replaceChildren(
      ...content.lines.map((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        return p;
      })
    );
    button.textContent = content.button;
    button.focus(); // so Enter or Space continues
  }

  return { update };
}
