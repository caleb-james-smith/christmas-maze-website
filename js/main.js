// Entry point. Phase 1: parse one level and draw it, scaled to the viewport.

import { LEVELS } from "./levels.js";
import { parseMaze } from "./maze.js";
import { createRenderer } from "./render.js";

const canvas = document.getElementById("maze");
const stage = document.getElementById("stage");
const levelLabel = document.getElementById("level-label");

const level = LEVELS[0];
const maze = parseMaze(level.map);
const renderer = createRenderer(canvas, stage);

levelLabel.textContent = `Level ${level.id}: ${level.character}`;

function render() {
  renderer.resize(maze);
  renderer.draw(maze);
}

let resizeFrame = 0;
window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(render);
});

render();
