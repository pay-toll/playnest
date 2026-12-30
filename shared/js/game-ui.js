"use strict";

// Classic script so games also work when opened directly from disk.
const GameUI = (() => {
  function fitCanvas(canvas, resize) {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      resize(width, height, density);
    });
    observer.observe(canvas);
    return observer;
  }

  function bindFullscreen(game, fullscreenButton) {
  function showExpanded(active) {
      game.classList.toggle("expanded", active);
      fullscreenButton.textContent = active ? "Exit full screen" : "Full screen";
    }

    fullscreenButton.addEventListener("click", async () => {
      if (document.fullscreenElement === game) {
        await document.exitFullscreen();
      } else if (game.classList.contains("expanded")) {
        showExpanded(false);
      } else {
        // Keep the game usable edge to edge on phones without native fullscreen.
        showExpanded(true);
        if (document.fullscreenEnabled) await game.requestFullscreen().catch(() => {});
      }
    });
    document.addEventListener("fullscreenchange", () => showExpanded(document.fullscreenElement === game));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !document.fullscreenElement) showExpanded(false);
    });
  }

  return { fitCanvas, bindFullscreen };
})();
