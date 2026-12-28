// Touch controls: D-pad, swiping, and the pause and restart buttons. See docs/SPEC.md §5.

const SWIPE_PIXELS = 24; // shorter movements are treated as taps
const PAD_DEAD_ZONE = 0.12; // the middle of the D-pad does nothing (fraction of its width)

/** True when the main way of pointing at the screen is a finger. */
export function isTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches;
}

/** The main direction of a movement, or null if it is shorter than `minimum` pixels. */
export function directionOf(dx, dy, minimum) {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < minimum) return null;
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? "right" : "left";
  return dy > 0 ? "down" : "up";
}

export function connectTouchControls({ input, onMove, onRestart, onPause }) {
  document.getElementById("pause-button").addEventListener("click", onPause);
  document.getElementById("restart-button").addEventListener("click", onRestart);
  connectPad(document.getElementById("d-pad"), input, onMove);
  connectSwipes(document.getElementById("stage"), onMove);
}

// The pad follows the finger, so a thumb can slide from one arrow to another without lifting.
function connectPad(pad, input, onMove) {
  let pointerId = null;
  let direction = null;

  function follow(event) {
    const box = pad.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    const next = directionOf(dx, dy, box.width * PAD_DEAD_ZONE);
    if (next === direction) return;
    direction = next;
    if (direction) input.press("d-pad", direction);
    else input.release("d-pad");
  }

  function letGo(event) {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    direction = null;
    input.release("d-pad");
  }

  pad.addEventListener("pointerdown", (event) => {
    if (pointerId !== null) return;
    event.preventDefault();
    pointerId = event.pointerId;
    pad.setPointerCapture(pointerId);
    follow(event);
  });
  pad.addEventListener("pointermove", (event) => {
    if (event.pointerId === pointerId) follow(event);
  });
  pad.addEventListener("pointerup", letGo);
  pad.addEventListener("pointercancel", letGo);
  pad.addEventListener("contextmenu", (event) => event.preventDefault()); // long press

  // Clicks with no pointer behind them come from a keyboard or assistive technology.
  pad.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button && event.detail === 0) onMove(button.dataset.direction);
  });
}

// One swipe moves one tile.
function connectSwipes(area, onMove) {
  let start = null;

  area.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    // A second finger means a pinch, not a swipe.
    start = event.isPrimary ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  });
  area.addEventListener("pointermove", (event) => {
    if (event.pointerId !== start?.id) return;
    const direction = directionOf(event.clientX - start.x, event.clientY - start.y, SWIPE_PIXELS);
    if (!direction) return;
    start = null;
    onMove(direction);
  });
  for (const type of ["pointerup", "pointercancel"]) {
    area.addEventListener(type, () => (start = null));
  }
}
