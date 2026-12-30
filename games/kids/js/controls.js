"use strict";

const KidsControls = (() => {
  const audioRoot = new URL("../../../assets/audio/kids/", document.currentScript.src);
  const score = document.querySelector("#score");
  let stars = 0;
  GameUI.bindFullscreen(document.querySelector(".game"), document.querySelector("#fullscreen"));

  const soundButton = document.querySelector("#sound");
  const music = new Audio(new URL("lake.mp3", audioRoot));
  let castingSound;
  const catchSound = new Audio(new URL("catch.mp3", audioRoot));
  music.loop = true;
  music.volume = .22;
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
      for (const clip of [music, castingSound, catchSound]) clip?.pause();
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

  function start(retry = true) {
    if (!started || (retry && music.paused)) {
      started = true;
      updateAudio();
    }
  }

  function cast() {
    start();
    if (!castingSound) {
      castingSound = new Audio(new URL("cast.mp3", audioRoot));
      castingSound.volume = .55;
    }
    playSound(castingSound);
  }

  function caught() {
    if (started) playSound(catchSound);
  }

  function addStar() {
    score.textContent = "⭐ " + ++stars;
    caught();
  }

  return { start, cast, caught, addStar };
})();
