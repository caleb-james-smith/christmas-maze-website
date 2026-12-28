// HUD, short messages and screen-reader announcements. See docs/SPEC.md §7.1 and §7.5.

import { STATUS, itemsCollected, isDoorOpen } from "./game.js";

const LOW_TIME_SECONDS = 10;

// Short messages shown over the maze before the level restarts.
const MESSAGES = {
  [STATUS.TIME_UP]: "Time's up!",
  [STATUS.CAUGHT]: "Caught! −1 life",
};

/** Formats seconds as m:ss, rounding up so 0:00 appears only when time is really out. */
export function formatTime(seconds) {
  const whole = Math.ceil(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function createHud() {
  const levelLabel = document.getElementById("level-label");
  const items = document.getElementById("items");
  const lives = document.getElementById("lives");
  const time = document.getElementById("time");
  const moves = document.getElementById("moves");
  const message = document.getElementById("message");
  const notice = document.getElementById("notice");
  const announcer = document.getElementById("announcer");
  // What was last announced, to spot changes between frames.
  let last = { levelIndex: -1, attempts: 0, collected: 0, low: false, status: null };

  function setText(element, text) {
    if (element.textContent !== text) element.textContent = text;
  }

  function update(game) {
    const collected = itemsCollected(game);
    const total = game.maze.items.length;
    const low = game.timeLeft <= LOW_TIME_SECONDS;

    setText(levelLabel, `Level ${game.level.id}: ${game.level.character}`);
    // An en space (\u2002), because emoji can be drawn wider than their text width.
    setText(items, `${game.level.itemIcon}\u2002${collected} / ${total}`);
    setText(lives, `❤️\u2002${game.lives}`);
    setText(time, formatTime(game.timeLeft));
    setText(moves, String(game.moves));
    time.classList.toggle("low", low);
    message.hidden = !(game.status in MESSAGES);
    if (!message.hidden) setText(message, MESSAGES[game.status]);
    notice.hidden = game.status !== STATUS.PLAYING || game.doorNoticeLeft <= 0;

    announce(game, collected, total, low);
  }

  function announce(game, collected, total, low) {
    const { status, levelIndex, attempts } = game;
    if (status === STATUS.TIME_UP && last.status !== status) {
      setText(announcer, "Time's up! Restarting the level.");
    }
    if (status === STATUS.CAUGHT && last.status !== status) {
      const left = game.lives === 1 ? "1 life left" : `${game.lives} lives left`;
      setText(announcer, `Caught! ${left}.`);
    }
    if (status !== STATUS.PLAYING) {
      last.status = status;
      return;
    }

    if (levelIndex !== last.levelIndex) {
      setText(announcer, `Level ${game.level.id}: ${game.level.character}`);
    } else if (attempts !== last.attempts) {
      setText(announcer, "Level restarted.");
    } else if (collected > last.collected) {
      const door = isDoorOpen(game) ? ". Door unlocked!" : "";
      setText(announcer, `${game.level.item}: ${collected} of ${total} collected${door}`);
    } else if (low && !last.low) {
      setText(announcer, `${LOW_TIME_SECONDS} seconds left`);
    }
    last = { levelIndex, attempts, collected, low, status };
  }

  return { update };
}
