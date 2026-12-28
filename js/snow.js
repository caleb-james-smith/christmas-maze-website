// Falling snow behind the maze. See docs/SPEC.md §7.4.

const PIXELS_PER_FLAKE = 12000; // so the snow looks equally thick on any screen
const MAX_FLAKES = 160;

export function createSnow(canvas) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(MAX_FLAKES, Math.round((width * height) / PIXELS_PER_FLAKE));
    flakes = Array.from({ length: count }, createFlake);
  }

  function createFlake() {
    const size = 1 + Math.random() * 2.5;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size,
      speed: 15 + size * 12, // bigger flakes look closer, so they fall faster
      sway: Math.random() * 2 * Math.PI,
    };
  }

  /** Moves and draws the snow. With reduced motion, leaves the background plain. */
  function update(seconds, reducedMotion) {
    ctx.clearRect(0, 0, width, height);
    if (reducedMotion) return;
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    for (const flake of flakes) {
      flake.y += flake.speed * seconds;
      flake.sway += seconds;
      if (flake.y > height + flake.size) {
        flake.y = -flake.size;
        flake.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(flake.x + Math.sin(flake.sway) * 8, flake.y, flake.size, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  resize();
  return { resize, update };
}
