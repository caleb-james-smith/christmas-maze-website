// Player movement and collision with walls and the locked door. See docs/SPEC.md §3.4.

import { isBlocked } from "./maze.js";

export const DIRECTIONS = Object.freeze({
  up: { dc: 0, dr: -1 },
  down: { dc: 0, dr: 1 },
  left: { dc: -1, dr: 0 },
  right: { dc: 1, dr: 0 },
});

export function createPlayer(start) {
  return { col: start.col, row: start.row };
}

/** Moves the player one tile. Returns false, without moving, if the way is blocked. */
export function tryMove(player, maze, direction, doorOpen) {
  const { dc, dr } = DIRECTIONS[direction];
  const col = player.col + dc;
  const row = player.row + dr;
  if (isBlocked(maze, col, row, doorOpen)) return false;
  player.col = col;
  player.row = row;
  return true;
}
