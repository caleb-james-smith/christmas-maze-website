// The sound panel: volume sliders and Mute all, opened from the speaker button. See docs/SPEC.md §7.6.

export function createSoundPanel({ audio, sfx, onOpen }) {
  const openButton = document.getElementById("sound-button");
  const panel = document.getElementById("sound-panel");
  const muteButton = document.getElementById("mute-button");
  const announcer = document.getElementById("announcer");
  const screenButton = document.getElementById("screen-button");
  const sliders = {
    music: document.getElementById("music-volume"),
    effects: document.getElementById("effects-volume"),
  };

  function render() {
    const { muted } = audio.settings;
    openButton.textContent = muted ? "🔇" : "🔊";
    openButton.setAttribute("aria-label", muted ? "Sound settings (muted)" : "Sound settings");
    muteButton.textContent = muted ? "Unmute all" : "Mute all";
    for (const [name, slider] of Object.entries(sliders)) {
      const percent = Math.round(audio.settings[name] * 100);
      slider.value = percent;
      slider.setAttribute("aria-valuetext", `${percent}%`);
      document.getElementById(`${slider.id}-value`).textContent = `${percent}%`;
    }
  }

  function toggleMute() {
    audio.toggleMute();
    render();
    announcer.textContent = audio.settings.muted ? "All sound muted." : "Sound on.";
  }

  for (const [name, slider] of Object.entries(sliders)) {
    slider.addEventListener("input", () => {
      audio.setVolume(name, slider.value / 100);
      render();
    });
  }
  sliders.effects.addEventListener("change", () => sfx.play("item")); // hear the new volume
  muteButton.addEventListener("click", toggleMute);

  openButton.addEventListener("click", () => {
    onOpen();
    panel.showModal();
  });
  // The browser puts focus back on the speaker button, where Enter would open the panel again.
  // Moving it lets Enter carry on with the game instead.
  panel.addEventListener("close", () => {
    openButton.blur();
    screenButton.focus(); // does nothing if no screen is showing
  });

  render();
  return { toggleMute, isOpen: () => panel.open };
}
