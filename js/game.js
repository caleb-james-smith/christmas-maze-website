// Rules and state for the level being played. Has no DOM code, so it can be tested directly.
// See docs/SPEC.md §3.

import { parseMaze } from "./maze.js";
import { createPlayer, tryMove } from "./player.js";

export const STATUS = Object.freeze({
  PLAYING: "playing",
  TIME_UP: "time-up", // the "Time's up!" message is showing; the level restarts after it
});

export const MESSAGE_SECONDS = 1.5;

export function createGame(level) {
  const game = { level };
  restartLevel(game);
  return game;
}

/** Puts everything in the level back to how it began, including the full time limit. */
export function restartLevel(game) {
  game.maze = parseMaze(game.level.map);
  game.player = createPlayer(game.maze.start);
  game.moves = 0;
  game.timeLeft = game.level.timeLimit;
  game.status = STATUS.PLAYING;
  game.messageLeft = 0;
}

/** Moves the player if the level is in play. Only successful moves are counted. */
export function movePlayer(game, direction) {
  if (game.status !== STATUS.PLAYING) return false;
  if (!tryMove(game.player, game.maze, direction)) return false;
  game.moves += 1;
  return true;
}

/** Advances the game clock by `seconds`. */
export function updateGame(game, seconds) {
  if (game.status === STATUS.TIME_UP) {
    game.messageLeft -= seconds;
    if (game.messageLeft <= 0) restartLevel(game);
    return;
  }
  game.timeLeft = Math.max(0, game.timeLeft - seconds);
  if (game.timeLeft === 0) {
    game.status = STATUS.TIME_UP;
    game.messageLeft = MESSAGE_SECONDS;
  }
}
