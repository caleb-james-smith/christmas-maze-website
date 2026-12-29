// Rules and state for a playthrough. Has no DOM code, so it can be tested directly.
// See docs/SPEC.md §2 and §3.

import { parseMaze, tileAt, TILE } from "./maze.js";
import { createPlayer, tryMove } from "./player.js";
import { createEnemies, updateEnemy } from "./enemies.js";

// The clock runs and the player can move only while PLAYING.
export const STATUS = Object.freeze({
  TITLE: "title",
  INTRO: "intro", // introduces the level before play begins
  PLAYING: "playing",
  PAUSED: "paused",
  TIME_UP: "time-up", // the "Time's up!" message is showing; the level restarts after it
  CAUGHT: "caught", // the "Caught!" message is showing; then a restart or Game Over
  GAME_OVER: "game-over",
  LEVEL_COMPLETE: "level-complete",
  WON: "won",
});

export const STARTING_LIVES = 5;
export const MESSAGE_SECONDS = 1.5;
export const DOOR_NOTICE_SECONDS = 2;

/** Creates a game showing the title screen, with the first level ready behind it. */
export function createGame(levels) {
  const game = { levels, lives: STARTING_LIVES, attempts: 0 };
  loadLevel(game, 0);
  game.status = STATUS.TITLE;
  return game;
}

/** Starts from level 1 with full lives: used by Start, Try Again and Play Again. */
export function startGame(game) {
  game.lives = STARTING_LIVES;
  loadLevel(game, 0);
}

/** Leaves the level intro and begins play. */
export function beginLevel(game) {
  if (game.status === STATUS.INTRO) game.status = STATUS.PLAYING;
}

/** Pauses the level, or resumes it if already paused. Ignored on other screens. */
export function togglePause(game) {
  if (game.status === STATUS.PLAYING) game.status = STATUS.PAUSED;
  else if (game.status === STATUS.PAUSED) game.status = STATUS.PLAYING;
}

/** Leaves the level complete screen for the next level, or the win screen after the last one. */
export function continueGame(game) {
  if (game.status !== STATUS.LEVEL_COMPLETE) return;
  if (isLastLevel(game)) game.status = STATUS.WON;
  else loadLevel(game, game.levelIndex + 1);
}

/** Restarts the level at the player's request, at no cost in lives. Ignored unless the level is in play. */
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
  game.status = STATUS.INTRO;
}

// Puts everything in the level back to how it began, including the full time limit.
// Lives are left alone: they carry over between levels and attempts.
function resetLevel(game) {
  game.maze = parseMaze(game.level.map);
  game.player = createPlayer(game.maze.start);
  game.enemies = createEnemies(game.level, game.maze);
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
 *
 * The player and enemies move one at a time, and every move checks for a catch, so
 * two that try to swap tiles always meet instead of slipping past each other.
 */
export function movePlayer(game, direction) {
  if (game.status !== STATUS.PLAYING) return false;
  const wasOpen = isDoorOpen(game);
  if (!tryMove(game.player, game.maze, direction, wasOpen)) return false;
  game.moves += 1;
  if (checkCaught(game)) return true;

  const { col, row } = game.player;
  game.itemsLeft = game.itemsLeft.filter((item) => item.col !== col || item.row !== row);
  if (!wasOpen && isDoorOpen(game)) game.doorNoticeLeft = DOOR_NOTICE_SECONDS;
  if (tileAt(game.maze, col, row) === TILE.TREE) game.status = STATUS.LEVEL_COMPLETE;
  return true;
}

// Takes a life if an enemy is on the player's tile.
function checkCaught(game) {
  const { col, row } = game.player;
  if (!game.enemies.some((enemy) => enemy.col === col && enemy.row === row)) return false;
  game.lives -= 1;
  game.status = STATUS.CAUGHT;
  game.messageLeft = MESSAGE_SECONDS;
  return true;
}

/** Advances the clock and the enemies by `seconds`. */
export function updateGame(game, seconds) {
  if (game.status === STATUS.TIME_UP || game.status === STATUS.CAUGHT) {
    game.messageLeft -= seconds;
    if (game.messageLeft > 0) return;
    if (game.lives === 0) game.status = STATUS.GAME_OVER;
    else resetLevel(game);
    return;
  }
  if (game.status !== STATUS.PLAYING) return;

  for (const enemy of game.enemies) {
    updateEnemy(enemy, seconds, game.level.enemySpeed, () => checkCaught(game));
    if (game.status === STATUS.CAUGHT) return;
  }

  game.doorNoticeLeft = Math.max(0, game.doorNoticeLeft - seconds);
  game.timeLeft = Math.max(0, game.timeLeft - seconds);
  if (game.timeLeft === 0) {
    game.status = STATUS.TIME_UP;
    game.messageLeft = MESSAGE_SECONDS;
  }
}
