// Canvas drawing. See docs/SPEC.md §7.3–7.4.
// Draws walls, floor, items and the player. The door, tree and enemies still look like floor.

import { isWall } from "./maze.js";

const COLORS = {
  floor: "#13314f",
  floorAlt: "#163858",
  wall: "#e8f1fa",
  wallShade: "#b9cde0",
  wallHighlight: "#ffffff",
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

  function draw({ maze, itemsLeft, player, level }) {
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
    for (const { col, row } of itemsLeft) drawIcon(ctx, level.itemIcon, col, row, t);
    drawIcon(ctx, level.characterIcon, player.col, player.row, t);
  }

  return { resize, draw, get tileSize() { return tileSize; } };
}

// An emoji centred in its tile.
function drawIcon(ctx, icon, col, row, t) {
  ctx.font = `${Math.round(t * 0.72)}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(icon, (col + 0.5) * t, (row + 0.54) * t);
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
