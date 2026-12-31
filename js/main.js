// Entry point: connects input, game state, HUD, screens and drawing in one loop.

import { LEVELS } from "./levels.js";
import { createGame, movePlayer, requestRestart, togglePause, updateGame, STATUS } from "./game.js";
import { validateMaze } from "./maze.js";
import { validateEnemies } from "./enemies.js";
import { createRenderer } from "./render.js";
import { createSnow } from "./snow.js";
import { createInput } from "./input.js";
import { connectTouchControls } from "./touch.js";
import { createHud } from "./hud.js";
import { createScreens } from "./screens.js";
import { createAudio } from "./audio.js";
import { createSfx } from "./sfx.js";
import { createMusic } from "./music.js";
import { createSoundPanel } from "./sound-panel.js";

// Browsers stop animation frames in hidden tabs. Capping the step means the
// clock pauses while the player is away instead of jumping on return.
const MAX_STEP_SECONDS = 0.25;

const canvas = document.getElementById("maze");
const stage = document.getElementById("stage");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const game = createGame(LEVELS);
const renderer = createRenderer(canvas, stage);
const snow = createSnow(document.getElementById("snow"));
const hud = createHud();
const screens = createScreens(game);
const audio = createAudio();
const sfx = createSfx(audio, game);
const music = createMusic(audio, game);
const soundPanel = createSoundPanel({
  audio,
  sfx,
  onOpen: () => {
    if (game.status === STATUS.PLAYING) togglePause(game);
  },
});
const actions = {
  onMove: (direction) => movePlayer(game, direction),
  onRestart: () => requestRestart(game),
  onPause: () => togglePause(game),
  onMute: soundPanel.toggleMute,
};
const input = createInput(actions);
connectTouchControls({ input, ...actions });

// The tree twinkles over time, unless the player prefers reduced motion.
function drawMaze() {
  renderer.draw(game, reducedMotion.matches ? null : performance.now() / 1000);
}

function fitMaze() {
  renderer.resize(game.maze);
  drawMaze(); // resizing clears the canvas
}
window.addEventListener("resize", fitMaze);
window.addEventListener("resize", snow.resize);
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
  // Also holds a "Caught!" or "Time's up!" message, so the level can't restart behind the panel.
  if (!soundPanel.isOpen()) updateGame(game, seconds);
  // Drop held keys so the player doesn't run off as soon as play resumes.
  if (game.status !== STATUS.PLAYING) input.clear();

  if (game.levelIndex !== drawnLevel) {
    renderer.resize(game.maze); // levels have different sizes
    drawnLevel = game.levelIndex;
    checkLevel();
  }
  hud.update(game);
  screens.update();
  sfx.update();
  music.update({ fullVolume: soundPanel.isOpen() });
  snow.update(seconds, reducedMotion.matches);
  drawMaze();
  requestAnimationFrame(frame);
}

checkLevel();
hud.update(game);
screens.update();
renderer.resize(game.maze);
requestAnimationFrame(frame);
