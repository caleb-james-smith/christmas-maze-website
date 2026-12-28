// Enemy patrols. See docs/SPEC.md §3.3.

import { isBlocked } from "./maze.js";

/**
 * Creates one enemy per path in the level. Paths and `E` tiles pair up in reading
 * order (top to bottom, left to right), and each enemy starts on its `E` tile.
 */
export function createEnemies(level, maze) {
  return (level.enemyPaths ?? []).map((waypoints, i) => {
    const path = expandPath(waypoints);
    const { col, row } = maze.enemySpawns[i];
    const index = path.findIndex((tile) => tile.col === col && tile.row === row);
    return { col, row, path, index, step: 1, progress: 0 };
  });
}

/**
 * Moves an enemy along its path, turning back at each end. `onStep` runs after
 * every tile, and returning true from it stops the enemy there.
 */
export function updateEnemy(enemy, seconds, speed, onStep) {
  if (enemy.path.length < 2) return;
  enemy.progress += seconds * speed;
  while (enemy.progress >= 1) {
    enemy.progress -= 1;
    if (!enemy.path[enemy.index + enemy.step]) enemy.step = -enemy.step;
    enemy.index += enemy.step;
    ({ col: enemy.col, row: enemy.row } = enemy.path[enemy.index]);
    if (onStep()) return;
  }
}

/** Checks a level's enemy paths. Returns a list of problems; empty means they are valid. */
export function validateEnemies(level, maze) {
  const paths = level.enemyPaths ?? [];
  const spawns = maze.enemySpawns;
  if (paths.length !== spawns.length) {
    return [`${spawns.length} enemy spawns (E) but ${paths.length} enemy paths.`];
  }
  const problems = [];
  paths.forEach((waypoints, i) => {
    const straight = waypoints.every(
      ([col, row], n) => n === 0 || col === waypoints[n - 1][0] || row === waypoints[n - 1][1]
    );
    if (!straight) {
      problems.push(`Enemy path ${i + 1} has a diagonal section.`);
      return;
    }
    const path = expandPath(waypoints);
    if (path.some(({ col, row }) => isBlocked(maze, col, row, false))) {
      problems.push(`Enemy path ${i + 1} goes through a wall or the door.`);
    }
    if (!path.some(({ col, row }) => col === spawns[i].col && row === spawns[i].row)) {
      problems.push(`Enemy ${i + 1} doesn't start on its path.`);
    }
  });
  return problems;
}

// Turns waypoints ([col, row] corners joined by straight lines) into every tile along the way.
function expandPath(waypoints) {
  let [col, row] = waypoints[0];
  const path = [{ col, row }];
  for (const [toCol, toRow] of waypoints.slice(1)) {
    while (col !== toCol || row !== toRow) {
      col += Math.sign(toCol - col);
      row += Math.sign(toRow - row);
      path.push({ col, row });
    }
  }
  return path;
}
