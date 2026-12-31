// Keyboard input, and repeating moves while a key or the D-pad is held. See docs/SPEC.md §5.
// A press moves once right away; holding it repeats the move at a fixed rate.
// R restarts the level, P or Esc pauses it, and M mutes all sound.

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

export function createInput({ onMove, onRestart, onPause, onMute }) {
  let held = []; // { source, direction } for each key or pad held, most recent last
  let untilRepeat = 0;

  function clear() {
    held = [];
  }

  function release(source) {
    held = held.filter((press) => press.source !== source);
  }

  function press(source, direction) {
    release(source);
    held.push({ source, direction });
    untilRepeat = FIRST_REPEAT_SECONDS;
    onMove(direction);
  }

  window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return; // leave Ctrl/Cmd+R alone
    if (event.code === "KeyM" && !event.repeat) onMute();
    if (event.target.closest?.("dialog")) return; // the sound panel needs the arrows and Esc
    if (event.code === "KeyR" && !event.repeat) onRestart();
    if ((event.code === "KeyP" || event.code === "Escape") && !event.repeat) onPause();
    const direction = KEY_DIRECTIONS[event.code];
    if (!direction) return;
    event.preventDefault(); // stop the arrow keys scrolling the page
    if (event.repeat) return; // we do our own repeating
    press(event.code, direction);
  });

  window.addEventListener("keyup", (event) => release(event.code));

  // Key-up events are missed while the page is unfocused, so let go of everything.
  window.addEventListener("blur", clear);

  function update(seconds) {
    if (held.length === 0) return;
    untilRepeat -= seconds;
    while (untilRepeat <= 0 && held.length > 0) {
      untilRepeat += REPEAT_SECONDS;
      onMove(held[held.length - 1].direction);
    }
  }

  return { press, release, update, clear };
}
