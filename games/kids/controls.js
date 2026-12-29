"use strict";

const game = document.querySelector(".game");
const fullscreenButton = document.querySelector("#fullscreen");
const soundButton = document.querySelector("#sound");
const music = new Audio("lake.mp3");
const castingSound = new Audio("cast.mp3");
const catchSound = new Audio("catch.mp3");
music.loop = true;
music.volume = .22;
castingSound.volume = .55;
catchSound.volume = .55;
let soundOn = true;
let started = false;

function playSound(clip) {
  if (!soundOn || document.hidden) return;
  if (clip !== music) clip.currentTime = 0;
  clip.play().catch(() => {}); // A browser may defer playback until another tap.
}

function updateAudio() {
  if (soundOn && started && !document.hidden) {
    playSound(music);
  } else {
    for (const clip of [music, castingSound, catchSound]) clip.pause();
  }
}

soundButton.addEventListener("click", () => {
  soundOn = !soundOn;
  started = true;
  soundButton.textContent = soundOn ? "Sound on" : "Sound off";
  soundButton.setAttribute("aria-pressed", String(soundOn));
  updateAudio();
});
document.addEventListener("visibilitychange", updateAudio);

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
