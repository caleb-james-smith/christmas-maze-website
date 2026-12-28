// Maze parsing and tile queries. See docs/SPEC.md §6.

export const TILE = Object.freeze({
  WALL: "#",
  FLOOR: ".",
  START: "S",
  ITEM: "*",
  DOOR: "D",
  TREE: "T",
  ENEMY: "E",
});

const KNOWN_SYMBOLS = new Set(Object.values(TILE));

/**
 * Turn a level's map (an array of equal-length strings) into a maze object.
 * Throws an Error with a readable message if the map is malformed.
 *
 * @param {string[]} rows
 * @returns {{
 *   width: number, height: number, grid: string[][],
 *   start: {col:number,row:number} | null, tree: {col:number,row:number} | null,
 *   doors: {col:number,row:number}[], items: {col:number,row:number}[],
 *   enemySpawns: {col:number,row:number}[]
 * }}
 */
export function parseMaze(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("Maze map must be a non-empty array of strings.");
  }

  const width = rows[0].length;
  if (width === 0) throw new Error("Maze rows must not be empty.");

  const maze = {
    width,
    height: rows.length,
    grid: [],
    start: null,
    tree: null,
    doors: [],
    items: [],
    enemySpawns: [],
  };

  rows.forEach((line, row) => {
    if (line.length !== width) {
      throw new Error(
        `Maze row ${row} has length ${line.length}; expected ${width}.`
      );
    }
    const cells = [...line];
    cells.forEach((symbol, col) => {
      if (!KNOWN_SYMBOLS.has(symbol)) {
        throw new Error(`Unknown maze symbol "${symbol}" at col ${col}, row ${row}.`);
      }
      const pos = { col, row };
      switch (symbol) {
        case TILE.START:
          if (maze.start) throw new Error("Maze has more than one start (S).");
          maze.start = pos;
          break;
        case TILE.TREE:
          if (maze.tree) throw new Error("Maze has more than one tree (T).");
          maze.tree = pos;
          break;
        case TILE.DOOR:
          maze.doors.push(pos);
          break;
        case TILE.ITEM:
          maze.items.push(pos);
          break;
        case TILE.ENEMY:
          maze.enemySpawns.push(pos);
          break;
      }
    });
    maze.grid.push(cells);
  });

  return maze;
}

/** The symbol at (col, row), or a wall if the position is outside the maze. */
export function tileAt(maze, col, row) {
  if (row < 0 || row >= maze.height || col < 0 || col >= maze.width) {
    return TILE.WALL;
  }
  return maze.grid[row][col];
}

export function isWall(maze, col, row) {
  return tileAt(maze, col, row) === TILE.WALL;
}

/** Whether a tile stops movement: walls always do, and the door does while it is locked. */
export function isBlocked(maze, col, row, doorOpen) {
  const tile = tileAt(maze, col, row);
  return tile === TILE.WALL || (tile === TILE.DOOR && !doorOpen);
}

/**
 * Checks that a level can be finished and that the door really guards the tree.
 * See docs/SPEC.md §6.3. Returns a list of problems; an empty list means the maze is valid.
 */
export function validateMaze(maze) {
  if (!maze.start) return ["Maze has no start (S)."];
  const problems = [];
  if (!maze.tree) problems.push("Maze has no tree (T).");
  if (maze.items.length === 0) problems.push("Maze has no items (*).");

  const key = ({ col, row }) => `${col},${row}`;
  const doorClosed = reachableFrom(maze, false);
  const doorOpen = reachableFrom(maze, true);
  for (const item of maze.items) {
    if (!doorClosed.has(key(item))) {
      problems.push(`Item at ${key(item)} can't be reached while the door is locked.`);
    }
  }
  if (maze.tree) {
    if (doorClosed.has(key(maze.tree))) problems.push("Tree can be reached without the door.");
    if (!doorOpen.has(key(maze.tree))) problems.push("Tree can't be reached with the door open.");
  }
  return problems;
}

// Every "col,row" that can be walked to from the start.
function reachableFrom(maze, doorOpen) {
  const seen = new Set([`${maze.start.col},${maze.start.row}`]);
  const queue = [maze.start];
  while (queue.length > 0) {
    const { col, row } = queue.pop();
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = { col: col + dc, row: row + dr };
      const key = `${next.col},${next.row}`;
      if (isBlocked(maze, next.col, next.row, doorOpen) || seen.has(key)) continue;
      seen.add(key);
      queue.push(next);
    }
  }
  return seen;
}
