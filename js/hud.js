// HUD and screen-reader announcements. See docs/SPEC.md §7.1 and §7.5.

import { STATUS, itemsCollected } from "./game.js";

const LOW_TIME_SECONDS = 10;

/** Formats seconds as m:ss, rounding up so 0:00 appears only when time is really out. */
export function formatTime(seconds) {
  const whole = Math.ceil(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function createHud() {
  const levelLabel = document.getElementById("level-label");
  const items = document.getElementById("items");
  const time = document.getElementById("time");
  const moves = document.getElementById("moves");
  const message = document.getElementById("message");
  const announcer = document.getElementById("announcer");
  let wasLow = false;
  let lastCollected = 0;
  let lastStatus = STATUS.PLAYING;

  function setText(element, text) {
    if (element.textContent !== text) element.textContent = text;
  }

  function update(game) {
    setText(levelLabel, `Level ${game.level.id}: ${game.level.character}`);
    const collected = itemsCollected(game);
    const total = game.maze.items.length;
    // An en space (\u2002), because emoji can be drawn wider than their text width.
    setText(items, `${game.level.itemIcon}\u2002${collected} / ${total}`);
    if (collected > lastCollected) {
      setText(announcer, `${game.level.item}: ${collected} of ${total} collected`);
    }
    lastCollected = collected;

    setText(time, formatTime(game.timeLeft));
    setText(moves, String(game.moves));

    const isLow = game.timeLeft <= LOW_TIME_SECONDS;
    time.classList.toggle("low", isLow);
    if (isLow && !wasLow) setText(announcer, `${LOW_TIME_SECONDS} seconds left`);
    wasLow = isLow;

    if (game.status !== lastStatus) {
      const timeUp = game.status === STATUS.TIME_UP;
      message.hidden = !timeUp;
      setText(message, timeUp ? "Time's up!" : "");
      setText(announcer, timeUp ? "Time's up! Restarting the level." : "Level restarted.");
      lastStatus = game.status;
    }
  }

  return { update };
}
