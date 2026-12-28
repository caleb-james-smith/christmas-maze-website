// Player movement and wall collision. See docs/SPEC.md §3.4.

import { isWall } from "./maze.js";

export const DIRECTIONS = Object.freeze({
  up: { dc: 0, dr: -1 },
  down: { dc: 0, dr: 1 },
  left: { dc: -1, dr: 0 },
  right: { dc: 1, dr: 0 },
});

export function createPlayer(start) {
  return { col: start.col, row: start.row };
}

/** Moves the player one tile. Returns false, without moving, if a wall is in the way. */
export function tryMove(player, maze, direction) {
  const { dc, dr } = DIRECTIONS[direction];
  const col = player.col + dc;
  const row = player.row + dr;
  if (isWall(maze, col, row)) return false;
  player.col = col;
  player.row = row;
  return true;
}
