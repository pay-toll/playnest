"use strict";

const mouseGame = new URLSearchParams(location.search).get("game") === "mouse";
const animal = mouseGame ? "mouse" : "hamster";
const field = document.querySelector("#field");
const target = document.querySelector("#target");
const score = document.querySelector("#score");
document.title = mouseGame ? "Mouse Chase" : "Hamster Pop";
document.querySelector("h1").textContent = document.title;
document.querySelector("#hint").textContent = mouseGame
  ? "Tap the little mouse to earn a star!"
  : "Tap to bonk the hamster back into its hole!";
field.classList.add(animal);
target.setAttribute("aria-label", "Catch the " + animal);
illustrate(target.querySelector("canvas"), animal);

if (!mouseGame) {
  const hammer = document.createElement("div");
  hammer.className = "hammer";
  hammer.hidden = true;
  field.append(hammer);
  function aim(event) {
    const area = field.getBoundingClientRect();
    hammer.hidden = false;
    hammer.style.left = event.clientX - area.left + "px";
    hammer.style.top = event.clientY - area.top + "px";
  }
  field.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") aim(event);
  });
  field.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") hammer.hidden = true;
  });
  field.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    aim(event);
    const swing = hammer.animate([
      { rotate: "55deg" }, { rotate: "0deg", offset: .33 }, { rotate: "38deg" }
    ], 280);
    swing.onfinish = () => {
      if (event.pointerType !== "mouse" && !hammer.getAnimations().length) hammer.hidden = true;
    };
  });
}

const positions = [];
for (const row of [0, 1, 2]) {
  for (const column of [0, 1, 2]) {
    const spot = {
      left: (18 + column * 32) + "%",
      top: ((mouseGame ? 19 : 28) + row * 31) + "%",
    };
    positions.push(spot);
    if (!mouseGame) {
      const hole = document.createElement("div");
      hole.className = "hole";
      Object.assign(hole.style, spot);
      field.append(hole);
    }
  }
}

let stars = 0;
let position = 4;
let timer;
let celebrating = false;

function appear() {
  Object.assign(target.style, positions[position]);
  target.hidden = false;
  celebrating = false;
  if (!mouseGame) {
    target.animate([{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], 180);
  }
  timer = setTimeout(move, mouseGame ? 2400 : 2600);
}

function move() {
  position = (position + 1 + Math.floor(Math.random() * (positions.length - 1))) % positions.length;
  appear();
}

function collect() {
  if (celebrating) return;
  celebrating = true;
  clearTimeout(timer);
  const bounds = target.getBoundingClientRect();
  const area = field.getBoundingClientRect();
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = "⭐";
  star.style.left = bounds.left - area.left + bounds.width / 2 + "px";
  star.style.top = bounds.top - area.top + bounds.height / 2 + "px";
  field.append(star);
  star.onanimationend = () => star.remove();
  score.textContent = "⭐ " + ++stars;
  started = true;
  if (music.paused) playSound(music);
  playSound(catchSound);
  if (mouseGame) {
    target.hidden = true;
  } else {
    const duck = target.animate([
      { transformOrigin: "50% 81%", scale: "1", opacity: 1 },
      { transformOrigin: "50% 81%", scale: "1.08 .65", opacity: 1, offset: .45 },
      { transformOrigin: "50% 81%", scale: ".65 0", opacity: 0 }
    ], { delay: 75, duration: 180 });
    duck.onfinish = () => { target.hidden = true; };
  }
  timer = setTimeout(move, 450);
}

// Register the catch at first contact, even if the mouse moves before release.
target.addEventListener("pointerdown", event => {
  if (event.button === 0) collect();
});
target.addEventListener("click", event => {
  if (event.detail === 0) collect();
});
appear();
