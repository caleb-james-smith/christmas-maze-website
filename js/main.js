// Entry point: connects input, game state, HUD, screens and drawing in one loop.

import { LEVELS } from "./levels.js";
import { createGame, movePlayer, requestRestart, updateGame, STATUS } from "./game.js";
import { validateMaze } from "./maze.js";
import { validateEnemies } from "./enemies.js";
import { createRenderer } from "./render.js";
import { createInput } from "./input.js";
import { createHud } from "./hud.js";
import { createScreens } from "./screens.js";

// Browsers stop animation frames in hidden tabs. Capping the step means the
// clock pauses while the player is away instead of jumping on return.
const MAX_STEP_SECONDS = 0.25;

const canvas = document.getElementById("maze");
const stage = document.getElementById("stage");

const game = createGame(LEVELS);
const renderer = createRenderer(canvas, stage);
const hud = createHud();
const screens = createScreens(game);
const input = createInput({
  onMove: (direction) => movePlayer(game, direction),
  onRestart: () => requestRestart(game),
});

function fitMaze() {
  renderer.resize(game.maze);
  renderer.draw(game); // resizing clears the canvas
}
window.addEventListener("resize", fitMaze);
// The stage also changes size when the HUD wraps onto another line.
new ResizeObserver(fitMaze).observe(stage);

// Reports mistakes in the level data to the console. See docs/SPEC.md §6.3.
function checkLevel() {
  const problems = [...validateMaze(game.maze), ...validateEnemies(game.level, game.maze)];
  for (const problem of problems) console.error(`Level ${game.level.id}: ${problem}`);
}

let lastTime = performance.now();
let drawnLevel = game.levelIndex;
function frame(now) {
  const seconds = Math.min(Math.max(0, now - lastTime) / 1000, MAX_STEP_SECONDS);
  lastTime = now;

  input.update(seconds);
  updateGame(game, seconds);
  // Drop held keys so the player doesn't run off as soon as play resumes.
  if (game.status !== STATUS.PLAYING) input.clear();

  if (game.levelIndex !== drawnLevel) {
    renderer.resize(game.maze); // levels have different sizes
    drawnLevel = game.levelIndex;
    checkLevel();
  }
  hud.update(game);
  screens.update();
  renderer.draw(game);
  requestAnimationFrame(frame);
}

checkLevel();
hud.update(game);
screens.update();
renderer.resize(game.maze);
requestAnimationFrame(frame);
