// Keyboard input. See docs/SPEC.md §5.
// A key press moves once right away; holding it repeats the move at a fixed rate.
// R restarts the level, and P or Esc pauses it.

const KEY_DIRECTIONS = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  // Physical key positions, so WASD keeps its shape on other keyboard layouts.
  KeyW: "up",
  KeyS: "down",
  KeyA: "left",
  KeyD: "right",
};

const FIRST_REPEAT_SECONDS = 0.2; // long enough that a tap moves exactly one tile
const REPEAT_SECONDS = 0.11;

export function createInput({ onMove, onRestart, onPause }) {
  let held = []; // key codes, most recently pressed last
  let untilRepeat = 0;

  function clear() {
    held = [];
  }

  window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return; // leave Ctrl/Cmd+R alone
    if (event.code === "KeyR" && !event.repeat) onRestart();
    if ((event.code === "KeyP" || event.code === "Escape") && !event.repeat) onPause();
    const direction = KEY_DIRECTIONS[event.code];
    if (!direction) return;
    event.preventDefault(); // stop the arrow keys scrolling the page
    if (event.repeat) return; // we do our own repeating
    held = held.filter((code) => code !== event.code);
    held.push(event.code);
    untilRepeat = FIRST_REPEAT_SECONDS;
    onMove(direction);
  });

  window.addEventListener("keyup", (event) => {
    held = held.filter((code) => code !== event.code);
  });

  // Key-up events are missed while the page is unfocused, so let go of everything.
  window.addEventListener("blur", clear);

  function update(seconds) {
    if (held.length === 0) return;
    untilRepeat -= seconds;
    while (untilRepeat <= 0 && held.length > 0) {
      untilRepeat += REPEAT_SECONDS;
      onMove(KEY_DIRECTIONS[held[held.length - 1]]);
    }
  }

  return { update, clear };
}
