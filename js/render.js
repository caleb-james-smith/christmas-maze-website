// Canvas drawing. See docs/SPEC.md §7.3–7.4.
// Draws walls, floor, door, tree, items, the player and enemies.

import { isWall } from "./maze.js";
import { isDoorOpen } from "./game.js";

const COLORS = {
  floor: "#13314f",
  floorAlt: "#163858",
  wall: "#e8f1fa",
  wallShade: "#b9cde0",
  wallHighlight: "#ffffff",
  door: "#8a4b22",
  doorFrame: "#f2c14e",
};

/**
 * Creates a renderer bound to a canvas inside a container element.
 * The canvas is sized to the largest whole-pixel square tile that lets the
 * maze fit the container.
 */
export function createRenderer(canvas, container) {
  const ctx = canvas.getContext("2d");
  let tileSize = 0;

  function resize(maze) {
    // clientWidth/Height include padding, so take it off to get the usable area.
    const style = getComputedStyle(container);
    const availWidth =
      container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availHeight =
      container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    tileSize = Math.max(
      4,
      Math.floor(Math.min(availWidth / maze.width, availHeight / maze.height))
    );

    const cssWidth = tileSize * maze.width;
    const cssHeight = tileSize * maze.height;
    const dpr = window.devicePixelRatio || 1;

    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(game) {
    const { maze, itemsLeft, player, enemies, level } = game;
    const t = tileSize;
    for (let row = 0; row < maze.height; row++) {
      for (let col = 0; col < maze.width; col++) {
        const x = col * t;
        const y = row * t;
        if (isWall(maze, col, row)) {
          drawWall(ctx, x, y, t);
        } else {
          ctx.fillStyle = (col + row) % 2 === 0 ? COLORS.floor : COLORS.floorAlt;
          ctx.fillRect(x, y, t, t);
        }
      }
    }
    for (const { col, row } of maze.doors) drawDoor(ctx, col, row, t, isDoorOpen(game));
    if (maze.tree) drawIcon(ctx, "🎄", maze.tree.col, maze.tree.row, t);
    for (const { col, row } of itemsLeft) drawIcon(ctx, level.itemIcon, col, row, t);
    drawIcon(ctx, level.characterIcon, player.col, player.row, t);
    for (const { col, row } of enemies) drawIcon(ctx, level.enemyIcon, col, row, t);
  }

  return { resize, draw, get tileSize() { return tileSize; } };
}

// Locked: a solid door with a padlock. Open: only the frame posts, so the shape differs too.
function drawDoor(ctx, col, row, t, open) {
  const x = col * t;
  const y = row * t;
  const post = Math.max(2, Math.round(t / 10));
  if (!open) {
    ctx.fillStyle = COLORS.door;
    ctx.fillRect(x, y, t, t);
    drawIcon(ctx, "🔒", col, row, t);
  }
  ctx.fillStyle = COLORS.doorFrame;
  ctx.fillRect(x, y, post, t);
  ctx.fillRect(x + t - post, y, post, t);
}

// An emoji centred in its tile, with a light glow so dark ones show up on the floor.
function drawIcon(ctx, icon, col, row, t) {
  ctx.font = `${Math.round(t * 0.72)}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.save();
  ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
  ctx.shadowBlur = t * 0.2 * (window.devicePixelRatio || 1); // canvas shadows ignore scaling
  ctx.fillText(icon, (col + 0.5) * t, (row + 0.54) * t);
  ctx.restore();
}

// A snowy block: light face, shaded bottom edge, bright top edge.
function drawWall(ctx, x, y, t) {
  const edge = Math.max(1, Math.round(t / 8));
  ctx.fillStyle = COLORS.wall;
  ctx.fillRect(x, y, t, t);
  ctx.fillStyle = COLORS.wallShade;
  ctx.fillRect(x, y + t - edge, t, edge);
  ctx.fillStyle = COLORS.wallHighlight;
  ctx.fillRect(x, y, t, edge);
}
