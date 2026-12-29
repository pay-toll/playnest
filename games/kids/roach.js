"use strict";

const sky = document.querySelector("#sky");
const context = sky.getContext("2d");
const score = document.querySelector("#score");
const pilot = { x: .5, y: .84 };
const keys = new Set();
const bubbles = [];
const sparks = [];
const bugs = [];
let width, height, size;
let stars = 0;
let time = 0;
let nextShot = 0;
let previousFrame;

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function steer(event) {
  const area = sky.getBoundingClientRect();
  pilot.x = (event.clientX - area.left) / area.width;
  pilot.y = (event.clientY - area.top) / area.height;
  if (!started || (event.type === "pointerdown" && music.paused)) {
    started = true;
    updateAudio();
  }
}

sky.addEventListener("pointermove", steer);
sky.addEventListener("pointerdown", event => {
  sky.setPointerCapture(event.pointerId);
  steer(event);
});
window.addEventListener("keydown", event => {
  if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  keys.add(event.key);
  started = true;
  if (music.paused) updateAudio();
});
window.addEventListener("keyup", event => keys.delete(event.key));
window.addEventListener("blur", () => keys.clear());

function newBug(index, initial) {
  return {
    x: (index + .5) / bugs.length,
    y: initial ? .12 + (index * .19) % .37 : -.1,
    speed: .11 + Math.random() * .09,
    phase: Math.random() * Math.PI * 2,
  };
}

new ResizeObserver(() => {
  width = sky.clientWidth;
  height = sky.clientHeight;
  const density = Math.min(devicePixelRatio, 2);
  sky.width = Math.round(width * density);
  sky.height = Math.round(height * density);
  context.setTransform(density, 0, 0, density, 0, 0);
  size = Math.min(93, width * .19, height * .24);
  const count = clamp(Math.round(width / 139), 4, 9);
  if (count !== bugs.length) {
    bugs.length = count;
    for (let i = 0; i < count; i++) bugs[i] = newBug(i, true);
  }
}).observe(sky);

function drawSky() {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#fff6d7ac";
  for (let i = 1; i <= 66; i++) {
    const x = (i * .618 % 1) * width;
    const y = (i * 83 + time * (12 + i % 3 * 8)) % height;
    context.fillRect(x, y, 2 + i % 3, 2 + i % 3);
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!width || !height) return;
  const dt = Math.min(.04, (now - (previousFrame ?? now)) / 1000);
  previousFrame = now;
  time += dt;
  drawSky();

  pilot.x += (keys.has("ArrowRight") - keys.has("ArrowLeft")) * dt * .8;
  pilot.y += (keys.has("ArrowDown") - keys.has("ArrowUp")) * dt * .8;
  const margin = size * .56 / width;
  pilot.x = clamp(pilot.x, margin, 1 - margin);
  pilot.y = clamp(pilot.y, .58, 1 - size * .55 / height);
  if (time >= nextShot) {
    bubbles.push({ x: pilot.x, y: pilot.y - size * .4 / height });
    nextShot = time + .23;
  }
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const bubble = bubbles[i];
    bubble.y -= dt * 1.2;
    if (bubble.y < -.05) bubbles.splice(i, 1);
    else drawPatrolSprite(context, "bubble", bubble.x * width, bubble.y * height, size * .29);
  }

  bugs.forEach((bug, index) => {
    bug.y += bug.speed * dt;
    const sway = Math.sin(time * 2.8 + bug.phase);
    const x = clamp(bug.x * width + sway * size * .42, size * .42, width - size * .42);
    const y = bug.y * height;
    const hit = bubbles.findIndex(bubble =>
      Math.hypot(bubble.x * width - x, bubble.y * height - y) < size * .51);
    if (hit >= 0 && y > 0) {
      bubbles.splice(hit, 1);
      sparks.push({ x, y, born: time });
      score.textContent = "⭐ " + ++stars;
      if (started) playSound(catchSound);
      bugs[index] = newBug(index, false);
    } else if (bug.y > 1.12) {
      bugs[index] = newBug(index, false);
    } else {
      drawPatrolSprite(context, "bug", x, y, size * .9, sway * .25);
    }
  });
  drawPatrolSprite(context, "cat", pilot.x * width, pilot.y * height + Math.sin(time * 5) * 3, size * 1.14);
  context.font = "bold " + size * .55 + "px system-ui";
  context.textAlign = "center";
  context.fillStyle = "#ffe477";
  while (sparks.length && time - sparks[0].born > .55) sparks.shift();
  for (const spark of sparks) {
    const progress = (time - spark.born) / .55;
    context.globalAlpha = 1 - progress;
    context.fillText("★", spark.x, spark.y + 12 - progress * 45);
  }
  context.globalAlpha = 1;
}
requestAnimationFrame(frame);
