// Entry point: connects input, game state, HUD and drawing in one loop.

import { LEVELS } from "./levels.js";
import { createGame, movePlayer, updateGame, STATUS } from "./game.js";
import { createRenderer } from "./render.js";
import { createInput } from "./input.js";
import { createHud } from "./hud.js";

// Browsers stop animation frames in hidden tabs. Capping the step means the
// clock pauses while the player is away instead of jumping on return.
const MAX_STEP_SECONDS = 0.25;

const canvas = document.getElementById("maze");
const stage = document.getElementById("stage");

const game = createGame(LEVELS[0]);
const renderer = createRenderer(canvas, stage);
const hud = createHud();
const input = createInput((direction) => movePlayer(game, direction));

window.addEventListener("resize", () => renderer.resize(game.maze));

let lastTime = performance.now();
function frame(now) {
  const seconds = Math.min(Math.max(0, now - lastTime) / 1000, MAX_STEP_SECONDS);
  lastTime = now;

  input.update(seconds);
  updateGame(game, seconds);
  // Drop held keys so the player doesn't run off as soon as the level restarts.
  if (game.status !== STATUS.PLAYING) input.clear();

  hud.update(game);
  renderer.draw(game);
  requestAnimationFrame(frame);
}

hud.update(game);
renderer.resize(game.maze);
requestAnimationFrame(frame);
