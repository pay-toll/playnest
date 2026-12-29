"use strict";

function drawPatrolSprite(ctx, kind, x, y, size, tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(size / 100, size / 100);
  function dot(x, y, w, h, color, angle = 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  const dark = "#402337";
  ctx.lineCap = "round";
  ctx.strokeStyle = dark;
  ctx.lineWidth = 3;
  if (kind === "bug") {
    for (const side of [-1,1]) {
      ctx.save();
      ctx.scale(side,1);
      ctx.stroke(new Path2D("M12 23 Q37 19 43 44 M16 10 L32 6 L39 14 M16 -3 L35 -10 L41 -6 M15 -18 L27 -28 L30 -37"));
      ctx.restore();
    }
    dot(0,-5,24,37,dark);
    dot(-9,-9,12,28,"#ae593b",.18);
    dot(9,-9,12,28,"#ce7546",-.18);
    dot(12,-19,3,8,"#f0a463",-.25);
    dot(0,17,23,18,"#673345");
    for (const side of [-1,1]) {
      dot(10*side,18,9,10,"#fffae5");
      dot(9*side,21,4,5,dark);
    }
  } else if (kind === "cat") {
    dot(0,-6,34,35,"#c5f6ff");
    ctx.fillStyle = "#ffb34d";
    ctx.fill(new Path2D("M-24 0 L-21 -29 L-5 -18 H5 L21 -29 L24 0Z"));
    dot(0,0,25,20,"#ffb34d");
    dot(0,8,16,10,"#fff2d6");
    for (const side of [-1,1]) {
      dot(11*side,-3,3,4,dark);
      dot(17*side,4,4,2,"#f77b62");
    }
    dot(0,3,3,2,dark);
    dot(0,22,40,16,"#1f5373");
    dot(0,16,49,11,"#38d2ca");
    for (let i=-1;i<=1;i++) dot(i*27,17,5,4,"#ffef94");
  } else {
    dot(0,0,48,48,"#dcffff");
    dot(0,0,40,40,"#64dbfa");
    dot(-14,-18,15,9,"white",-.6);
  }
  ctx.restore();
}

function illustrate(canvas, animal, cover = false) {
  const pen = canvas.getContext("2d");
  pen.scale(2, 2);
  if (animal === "roach") {
    pen.fillStyle = "#8773cf";
    pen.fillRect(0,0,360,280);
    pen.fillStyle = "#fff0ab";
    for (let i=1; i<25; i++) pen.fillRect(i*57%360,i*73%280,4,4);
    drawPatrolSprite(pen,"bug",116,74,119,.4);
    drawPatrolSprite(pen,"bug",270,87,89,-.42);
    drawPatrolSprite(pen,"bubble",186,108,29);
    drawPatrolSprite(pen,"bubble",159,63,17);
    drawPatrolSprite(pen,"cat",190,200,176,-.14);
    return;
  }
  const ink = "#372838";
  const mouse = animal === "mouse";
  const fish = animal === "fish";
  function oval(x, y, rx, ry, fill, tilt = 0) {
    pen.fillStyle = fill;
    pen.beginPath();
    pen.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
    pen.fill();
  }
  function stroke(path, color, width) {
    pen.lineCap = "round";
    pen.strokeStyle = color;
    pen.lineWidth = width;
    pen.stroke(new Path2D(path));
  }
  function eye(x, y) {
    oval(x, y, 8, 10, ink);
    oval(x - 2, y - 4, 3, 3, "white");
  }
  if (cover) {
    pen.fillStyle = fish ? "#85dedf" : mouse ? "#ffda89" : "#b1e4ef";
    pen.fillRect(0, 0, 360, 280);
    if (fish) {
      for (const [x,y,r] of [[42,90,10],[69,57,6],[297,170,9],[313,141,5],[108,223,8]]) {
        oval(x,y,r,r,"#d4ffff");
        oval(x+1,y+2,r*.72,r*.72,"#8cdde2");
      }
      for (const x of [8,36,324,352]) {
        oval(x,260,15,62,"#299d9d",x < 180 ? .32 : -.32);
        oval(x,268,12,44,"#4ebbb0",x < 180 ? -.5 : .5);
      }
      stroke("M240 0 V50","#fffdf3",3);
      oval(240,52,13,17,"#fffdf3");
      oval(240,45,13,10,"#f46450");
    } else if (mouse) {
      for (let y = 5; y < 300; y += 62) {
        for (let x = y % 4 === 1 ? 0 : 44; x < 400; x += 88) {
          oval(x,y,13,13,"#f7bb62");
        }
      }
      oval(180,235,103,14,"#e7a448");
    } else {
      for (const x of [50,310]) {
        oval(x,63,45,12,"#ffffed");
        oval(x,55,23,20,"#ffffed");
      }
      oval(45,262,256,135,"#99d588");
      oval(321,275,234,155,"#82c875");
      oval(180,220,114,31,"#528d54");
      oval(180,216,106,25,"#614536");
      for (const [x,y] of [[36,174],[321,191],[282,250],[74,258]]) {
        for (let a=0; a<6; a++) oval(x+8*Math.cos(a*1.047),y+8*Math.sin(a*1.047),6,6,"#fffbe2");
        oval(x,y,6,6,"#ffbd42");
      }
    }
    pen.translate(180, mouse ? 141 : 145);
    pen.scale(1.12, 1.12);
  } else {
    pen.translate(100,100);
  }
  if (fish) {
    pen.rotate(-.16);
    oval(-79,-14,21,36,"#ed6744",-.62);
    oval(-79,16,21,36,"#ed6744",.62);
    oval(-8,-43,36,22,"#e9613d",-.25);
    oval(9,0,76,54,"#ff983c");
    oval(15,20,63,33,"#ffe2a0");
    oval(-17,8,26,15,"#f46c36",.42);
    for (const x of [-29,-8,13]) oval(x,-26,6,5,"#ffcc69");
    eye(47,-10);
    oval(37,8,10,6,"#fa8463");
    stroke("M56 9 Q63 20 71 9",ink,3);
    return;
  }
  const fur = mouse ? "#8a86b0" : "#e89443";
  const light = mouse ? "#bdb8d9" : "#ffb754";
  if (mouse) stroke("M38 58 C95 87 105 31 78 28","#ef8e87",7);
  oval(0,41,53,38,fur);
  oval(0,45,39,33,"#fff3da");
  for (const side of [-1,1]) {
    const x = side * 51;
    const radius = mouse ? 35 : 23;
    oval(x,-42,radius,radius,fur);
    oval(x,-42,radius*.73,radius*.73,"#ffaaa1");
  }
  oval(0,0,73,59,light);
  oval(0,24,69,39,"#fff3da");
  for (const side of [-1,1]) {
    eye(side * 31,-3);
    oval(side * 46,14,11,7,"#ffa291");
    oval(side * 42,59,15,10,"#ffb29a",side*.22);
    if (mouse) {
      pen.save();
      pen.scale(side,1);
      stroke("M51 21 L88 13 M54 27 L88 32",ink,2);
      pen.restore();
    }
  }
  stroke("M-12 21 Q-6 31 0 21 Q6 31 12 21",ink,3);
  oval(0,15,7,5,ink);
}

for (const card of document.querySelectorAll("[data-art]")) {
  illustrate(card, card.dataset.art, true);
}
