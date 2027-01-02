"use strict";

const lake = document.querySelector("#lake");
const canvas = document.querySelector("#scene");
const ctx = canvas.getContext("2d");
const castButton = document.querySelector("#cast");
const notice = document.querySelector("#notice");
const totalLabel = document.querySelector("#total");
const list = document.querySelector("#fish-list");

const species = [
  { name: "Sunny", pace: "Small · Slow", size: 18, speed: 33, color: "#ffc85f", fin: "#e98938" },
  { name: "Zip", pace: "Small · Fast", size: 17, speed: 89, color: "#a9e484", fin: "#55ad75" },
  { name: "Bubbles", pace: "Big · Slow", size: 32, speed: 28, color: "#f7a195", fin: "#c96b89" },
  { name: "Skipper", pace: "Big · Fast", size: 29, speed: 75, color: "#91d9fa", fin: "#559ec8" },
  { name: "Puff", pace: "Big · Slow", size: 35, speed: 23, color: "#fadc69", fin: "#ed9935", tall: .82 },
  { name: "Stripe", pace: "Medium · Fast", size: 24, speed: 68, color: "#ff874d", fin: "#ba4741" },
  { name: "Flash", pace: "Small · Fast", size: 16, speed: 108, color: "#65f3dc", fin: "#4096b0", tall: .38 },
  { name: "Luna", pace: "Medium · Slow", size: 26, speed: 40, color: "#cea6ff", fin: "#9566cc", tall: .75 },
];

const height = 520;
const surface = 156;
const pivotY = 109;
let width = 900;
let elapsed = 0;
let previousTime;
let angle = 0;
let shot = null;
let total = 0;
const buddy = fishingBuddy();

function makeFish(type, x, y, direction) {
  return { type, x, y, direction, phase: Math.random() * Math.PI * 2 };
}

const fish = [
  makeFish(0, .38, 217, 1), makeFish(1, .57, 253, -1),
  makeFish(2, .72, 339, -1), makeFish(3, .26, 401, 1),
  makeFish(5, .79, 289, -1), makeFish(6, .17, 310, 1),
  makeFish(4, .49, 445, 1), makeFish(7, .88, 386, -1),
];

function ellipse(context, x, y, rx, ry, color, rotation = 0) {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  context.fill();
}

function polygon(context, color, points) {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  context.closePath();
  context.fill();
}

function line(color, weight, points) {
  ctx.strokeStyle = color;
  ctx.lineWidth = weight;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.stroke();
}

function drawFish(context, type, x, y, size, direction, wag = 0) {
  const { color, fin } = species[type];
  const tall = species[type].tall ?? (type === 2 ? .65 : type === 1 ? .43 : .53);
  context.save();
  context.translate(x, y);
  context.scale(direction * size, size);
  polygon(context, fin, [[-.7, 0], [-1.54 + wag, -.49], [-1.42 + wag, 0], [-1.54 + wag, .49]]);
  if (type === 4) {
    for (let i = 0; i < 12; i++) {
      context.rotate(Math.PI / 6);
      polygon(context, fin, [[-.13,-.71],[0,-1.05],[.13,-.71]]);
    }
  } else if (type === 7) {
    for (const side of [-1,1]) {
      polygon(context, fin, [[-.7,0],[-.48,side*1.19],[.4,side*.43]]);
    }
  } else {
    ellipse(context, -.14, -.36, .48, .23, fin, -.28);
  }
  ellipse(context, 0, 0, 1, tall, color);
  if (type === 5 || type === 7) {
    for (const a of [-.62, -.18, .25]) {
      ellipse(context, a, 0, .1, tall * Math.sqrt(1-a*a), type === 5 ? "#fff4de" : "#8058ad", .1);
    }
  } else if (type === 4) {
    ellipse(context, 0, .46, .67, .32, "#fff3c5");
    for (const a of [-.65,-.32,0]) ellipse(context, a, -.33, .09, .09, fin);
  } else if (type === 6) {
    ellipse(context, -.2, 0, .78, .095, "#195680");
  }
  ellipse(context, -.19, .15, .34, .13, fin, -.37);
  for (let i = 0; i < 2; i++) {
    ellipse(context, -.42 + i * .26, -.23, .085, .055, "#ffffff70", -.25);
  }
  ellipse(context, .56, -.1, .183, .195, "#fff9e9");
  ellipse(context, .61, -.08, .089, .106, "#1f3b46");
  ellipse(context, .85, .14, .075, .047, fin);
  context.restore();
}

const counts = species.map((kind, type) => {
  const card = document.createElement("li");
  card.className = "fish-card";
  card.innerHTML = `<canvas width="86" height="64" aria-hidden="true"></canvas>
    <div><strong>${kind.name}</strong><small>${kind.pace}</small></div>
    <output aria-label="${kind.name} caught">0</output>`;
  list.append(card);
  drawFish(card.querySelector("canvas").getContext("2d"), type, 47, 32, 23, 1);
  return card.querySelector("output");
});

function tree(x, y, scale, shade) {
  ctx.fillStyle = "#657759";
  ctx.fillRect(x - 2 * scale, y - 38 * scale, 4 * scale, 40 * scale);
  for (let i = 0; i < 3; i++) {
    const tip = y - (75 - i * 15) * scale;
    const spread = (12 + i * 5) * scale;
    polygon(ctx, shade, [[x, tip], [x + spread, tip + 33 * scale], [x - spread, tip + 33 * scale]]);
  }
}

function drawScenery() {
  const sky = ctx.createLinearGradient(0, 0, 0, surface);
  sky.addColorStop(0, "#a7dacc");
  sky.addColorStop(1, "#e9ecd0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, surface);
  ellipse(ctx, width * .82, 54, 28, 28, "#fff0ad");
  for (const [x, y] of [[.13, 49], [.35, 35], [.68, 55]]) {
    ellipse(ctx, width * x, y + 6, 39, 8, "#f9f7dbad");
    ellipse(ctx, width * x - 8, y, 18, 10, "#f9f7db");
  }
  ellipse(ctx, width * .10, surface, width * .37, 67, "#9dbb91");
  ellipse(ctx, width * .91, surface, width * .39, 66, "#9dbb91");
  ellipse(ctx, width * .03, surface + 3, width * .31, 43, "#7fa27b");
  ellipse(ctx, width * .97, surface, width * .30, 39, "#7fa27b");
  for (const [x, scale] of [[.025, .95], [.09, 1.19], [.15, .77], [.21, .56], [.76, .64], [.82, .88], [.9, 1.08], [.97, 1.2]]) {
    tree(width * x, surface - 8, scale, scale > 1 ? "#426f5d" : "#557f66");
  }

  const water = ctx.createLinearGradient(0, surface, 0, height);
  water.addColorStop(0, "#50adab");
  water.addColorStop(.38, "#267d88");
  water.addColorStop(1, "#174f67");
  ctx.fillStyle = water;
  ctx.fillRect(0, surface, width, height - surface);
  polygon(ctx, "#b5f4d911", [[width * .14, surface], [width * .23, surface], [width * .56, height], [width * .33, height]]);
  polygon(ctx, "#b5f4d90d", [[width * .67, surface], [width * .76, surface], [width * .96, height], [width * .82, height]]);
  for (let i = 0; i < 24; i++) {
    const x = ((i * .381 + .13) % 1) * width;
    const y = surface + 7 + (i * 47) % 333;
    const offset = Math.sin(elapsed * .9 + i) * 7;
    line(i < 7 ? "#a7e6cf68" : "#8bd6d12a", 2, [[x + offset, y], [x + offset + 12 + i % 6 * 5, y]]);
  }
  ellipse(ctx, width * .11, height + 7, width * .31, 41, "#19495d");
  ellipse(ctx, width * .9, height + 4, width * .32, 31, "#19495d");
  for (let i = 0; i < 13; i++) {
    const x = width * (i < 7 ? .012 + i * .022 : .87 + (i - 7) * .022);
    const reach = 31 + (i * 17) % 37;
    line(i % 2 ? "#348482" : "#479590", 4, [[x, height], [x - 4, height - reach * .55], [x + 3, height - reach]]);
    ellipse(ctx, x + 2, height - reach + 9, 4, 12, "#348482", .32);
  }
}

function drawDock() {
  const x = width / 2;
  const end = 184 * buddy.scale();
  ellipse(ctx, x + (end-53)/2, surface + 8, (end+75)/2, 10, "#164c6550");
  ctx.fillStyle = "#7b5645";
  ctx.fillRect(x - 45, surface - 13, 8, 31);
  ctx.fillRect(x + end - 18, surface - 13, 8, 31);
  polygon(ctx, "#d8a977", [[x - 53, surface - 10], [x - 38, surface - 25], [x + end - 12, surface - 25], [x + end, surface - 10]]);
  ctx.fillStyle = "#99684c";
  ctx.fillRect(x - 53, surface - 10, end+53, 8);
  line("#ae7952", 1.5, [[x - 46, surface - 16], [x + end-7, surface - 16]]);

  line("#435064", 8, [[x - 18, 118], [x - 17, 136], [x - 9, 136]]);
  line("#435064", 8, [[x - 30, 118], [x - 31, 136], [x - 26, 136]]);
  ellipse(ctx, x - 24, 110, 14, 17, "#e68b65");
  ellipse(ctx, x - 22, 87, 13, 15, "#f2ba8f");
  ellipse(ctx, x - 27, 82, 15, 10, "#6f4a3e");
  ellipse(ctx, x - 24, 75, 14, 9, "#f7cf6b");
  ellipse(ctx, x - 22, 81, 21, 4, "#ffdb85");
  ellipse(ctx, x - 14, 88, 1.5, 2, "#3b3640");
  line("#bc6250", 8, [[x - 23, 105], [x - 12, 113], [x - 2, pivotY]]);
  ellipse(ctx, x - 2, pivotY, 4, 4, "#f2ba8f");
}

function hookAt(length, aim) {
  return { x: width / 2 + Math.sin(aim) * length, y: pivotY + Math.cos(aim) * length };
}

function drawRod() {
  const aim = shot?.angle ?? angle;
  const tip = hookAt(56, aim);
  const hook = hookAt(shot?.length ?? 78, aim);
  if (!shot) {
    const target = hookAt(500, aim);
    ctx.setLineDash([2, 9]);
    line("#d4f2df68", 2, [[hook.x, hook.y + 8], [target.x, target.y]]);
    ctx.setLineDash([]);
  }
  line("#f7edcf", 1.4, [[tip.x, tip.y], [hook.x, hook.y]]);
  line("#503f36", 5, [[width / 2, pivotY], [tip.x, tip.y]]);
  line("#f8c66f", 2, [[width / 2, pivotY - 1], [tip.x, tip.y - 1]]);
  ellipse(ctx, hook.x, hook.y, 5.5, 5.5, "#ffdaab");
  ellipse(ctx, hook.x, hook.y + 1.5, 4.9, 3.6, "#f27c65");
  line("#fff1cc", 2, [[hook.x, hook.y + 3], [hook.x, hook.y + 10], [hook.x + 5, hook.y + 11], [hook.x + 8, hook.y + 7]]);
  if (shot?.caught) {
    drawFish(ctx, shot.caught.type, hook.x + 4, hook.y + 18, species[shot.caught.type].size, shot.caught.direction);
  }
}

function fishY(swimmer) {
  return swimmer.y + Math.sin(elapsed * 1.8 + swimmer.phase) * 6;
}

function cast() {
  if (shot || buddy.rescue()) return;
  KidsControls.cast();
  shot = { angle, length: 78, returning: false, caught: null };
  castButton.setAttribute("aria-disabled", "true");
  castButton.textContent = "Fishing…";
  notice.textContent = "Hook away!";
}

function update(dt) {
  elapsed += dt;
  buddy.step(dt);
  if (!shot) angle = Math.sin(elapsed * 1.28) * Math.min(.86, Math.atan(width * .51 / 340));

  for (const swimmer of fish) {
    if (swimmer === shot?.caught) continue;
    swimmer.x += swimmer.direction * species[swimmer.type].speed * dt / width;
    const margin = 55 / width;
    if (swimmer.x > 1 + margin) swimmer.x = -margin;
    if (swimmer.x < -margin) swimmer.x = 1 + margin;
  }
  if (!shot) return;

  shot.length += dt * (shot.returning ? -350 : 425);
  const hook = hookAt(shot.length, shot.angle);
  if (!shot.returning) {
    shot.caught = fish.find(swimmer => {
      const horizontal = (hook.x - swimmer.x * width) / (species[swimmer.type].size + 13);
      const kind = species[swimmer.type];
      const vertical = (hook.y + 5 - fishY(swimmer)) / (kind.size * (kind.tall ?? .62) + 12);
      return horizontal ** 2 + vertical ** 2 <= 1;
    });
    if (shot.caught || hook.y >= height - 33 || hook.x < 8 || hook.x > width - 8) {
      shot.returning = true;
    }
  }
  if (shot.returning && shot.length <= 78) {
    if (shot.caught) {
      const { type, direction } = shot.caught;
      KidsControls.caught();
      totalLabel.textContent = ++total;
      counts[type].value = Number(counts[type].value) + 1;
      buddy.caught(type);
      shot.caught.x = direction > 0 ? -55 / width : 1 + 55 / width;
    } else {
      notice.textContent = "The fish got away. Try again!";
    }
    shot = null;
    if (!buddy.airborne()) {
      castButton.removeAttribute("aria-disabled");
      castButton.textContent = "Cast hook";
    }
  }
}

function frame(now) {
  const dt = Math.min(.035, (now - (previousTime ?? now)) / 1000);
  previousTime = now;
  update(dt);
  ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  drawScenery();
  for (const swimmer of fish) {
    if (swimmer === shot?.caught) continue;
    drawFish(ctx, swimmer.type, swimmer.x * width, fishY(swimmer), species[swimmer.type].size,
      swimmer.direction, Math.sin(elapsed * 8 + swimmer.phase) * .14);
  }
  drawDock();
  if (!buddy.airborne()) drawRod();
  buddy.draw();
  requestAnimationFrame(frame);
}

GameUI.fitCanvas(canvas, (cssWidth, cssHeight) => {
  width = cssWidth * height / cssHeight;
});

lake.addEventListener("click", event => {
  const box = canvas.getBoundingClientRect();
  const x = (event.clientX-box.left)*width/box.width;
  const y = (event.clientY-box.top)*height/box.height;
  if (buddy.hit(x,y)) buddy.pet();
  else cast();
});
castButton.addEventListener("click", cast);
document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]")) return;
  if (event.code !== "Space" && event.code !== "KeyC") return;
  event.preventDefault();
  if (event.repeat) return;
  if (event.code === "KeyC") buddy.pet();
  else cast();
});
requestAnimationFrame(frame);
