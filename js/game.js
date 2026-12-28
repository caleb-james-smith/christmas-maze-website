// Rules and state for a playthrough. Has no DOM code, so it can be tested directly.
// See docs/SPEC.md §2 and §3.

import { parseMaze, tileAt, TILE } from "./maze.js";
import { createPlayer, tryMove } from "./player.js";

// The clock runs and the player can move only while PLAYING.
export const STATUS = Object.freeze({
  TITLE: "title",
  PLAYING: "playing",
  TIME_UP: "time-up", // the "Time's up!" message is showing; the level restarts after it
  LEVEL_COMPLETE: "level-complete",
  WON: "won",
});

export const MESSAGE_SECONDS = 1.5;
export const DOOR_NOTICE_SECONDS = 2;

/** Creates a game showing the title screen, with the first level ready behind it. */
export function createGame(levels) {
  const game = { levels, attempts: 0 };
  loadLevel(game, 0);
  game.status = STATUS.TITLE;
  return game;
}

/** Starts from level 1: used by both Start and Play Again. */
export function startGame(game) {
  loadLevel(game, 0);
}

/** Leaves the level complete screen for the next level, or the win screen after the last one. */
export function continueGame(game) {
  if (game.status !== STATUS.LEVEL_COMPLETE) return;
  if (isLastLevel(game)) game.status = STATUS.WON;
  else loadLevel(game, game.levelIndex + 1);
}

/** Restarts the level at the player's request. Ignored unless the level is in play. */
export function requestRestart(game) {
  if (game.status === STATUS.PLAYING) resetLevel(game);
}

export function isLastLevel(game) {
  return game.levelIndex === game.levels.length - 1;
}

function loadLevel(game, index) {
  game.levelIndex = index;
  game.level = game.levels[index];
  resetLevel(game);
}

// Puts everything in the level back to how it began, including the full time limit.
function resetLevel(game) {
  game.maze = parseMaze(game.level.map);
  game.player = createPlayer(game.maze.start);
  game.itemsLeft = [...game.maze.items];
  game.moves = 0;
  game.timeLeft = game.level.timeLimit;
  game.status = STATUS.PLAYING;
  game.messageLeft = 0;
  game.doorNoticeLeft = 0;
  game.attempts += 1;
}

/** How many items the player has picked up so far. */
export function itemsCollected(game) {
  return game.maze.items.length - game.itemsLeft.length;
}

/** The door unlocks once every item has been collected. */
export function isDoorOpen(game) {
  return game.itemsLeft.length === 0;
}

/**
 * Moves the player if the level is in play, picking up any item on the new tile
 * and completing the level at the tree. Only successful moves are counted.
 */
export function movePlayer(game, direction) {
  if (game.status !== STATUS.PLAYING) return false;
  const wasOpen = isDoorOpen(game);
  if (!tryMove(game.player, game.maze, direction, wasOpen)) return false;
  game.moves += 1;

  const { col, row } = game.player;
  game.itemsLeft = game.itemsLeft.filter((item) => item.col !== col || item.row !== row);
  if (!wasOpen && isDoorOpen(game)) game.doorNoticeLeft = DOOR_NOTICE_SECONDS;
  if (tileAt(game.maze, col, row) === TILE.TREE) game.status = STATUS.LEVEL_COMPLETE;
  return true;
}

/** Advances the game clock by `seconds`. */
export function updateGame(game, seconds) {
  if (game.status === STATUS.TIME_UP) {
    game.messageLeft -= seconds;
    if (game.messageLeft <= 0) resetLevel(game);
    return;
  }
  if (game.status !== STATUS.PLAYING) return;

  game.doorNoticeLeft = Math.max(0, game.doorNoticeLeft - seconds);
  game.timeLeft = Math.max(0, game.timeLeft - seconds);
  if (game.timeLeft === 0) {
    game.status = STATUS.TIME_UP;
    game.messageLeft = MESSAGE_SECONDS;
  }
}
