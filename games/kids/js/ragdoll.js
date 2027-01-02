"use strict";

// Draw once per expression, then reuse the images while the cat moves.
function ragdollPortrait(happy, batting) {
  const image = new Image();
  const eye = happy
    ? '<path d="M-36-12q11-14 22 0" fill="none" stroke-width="5"/>'
    : `<ellipse cx="-25" cy="-15" rx="12" ry="14" fill="#58d5ff"/>
       <ellipse cx="-25" cy="-18" rx="8" ry="10" fill="#19365e" stroke="none"/>
       <circle cx="-29" cy="-22" r="4" fill="white" stroke="none"/>
       <circle cx="-20" cy="-11" r="2" fill="white" stroke="none"/>`;
  const side = `<path d="M-58-24Q-67-84-53-83Q-43-85-18-55Z" fill="#70504d"/>
    <path d="M-53-39L-52-68L-32-51Z" fill="#edaaaa" stroke="none"/>`;
  const pair = body => body + '<g transform="scale(-1 1)">' + body + '</g>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="400" viewBox="-110 -100 220 200" stroke="#493337" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#fff9ed">
    <defs>
      <linearGradient id="fur" x2="0" y2="1"><stop stop-color="#fffef5"/><stop offset="1" stop-color="#ebd8ca"/></linearGradient>
      <linearGradient id="mask" x2="0" y2="1"><stop stop-color="#735150"/><stop offset="1" stop-color="#ac8271"/></linearGradient>
    </defs>
    <path d="M25 58Q60 60 60 28C60-12 102-10 96 24L103 21Q101 54 86 60L95 61Q82 89 33 79Z" fill="#8d6860"/>
    <path d="M67 29Q72 6 87 10M66 48L84 38" stroke="#b88c76" stroke-width="6" fill="none"/>
    <ellipse cy="49" rx="51" ry="39" fill="url(#fur)"/>
    ${pair('<ellipse cx="-30" cy="77" rx="19" ry="11"/>')}
    <path d="M-51 17L-59 46L-41 41L-45 59L-22 51L0 69L23 51L43 58L40 41L56 46L49 14Z"/>
    ${pair(side)}
    <path d="M-61-15Q-61-60-13-62L-18-69L3-63L13-72L18-61Q59-57 61-15L71-1L60-2L69 11L53 12Q48 39 0 36Q-48 39-53 12L-69 11L-60-2L-71-1Z" fill="url(#fur)"/>
    ${pair('<path d="M-56-16Q-53-49-26-53Q-10-52-2-35Q-13-20-13-6Q-24 15-46 7L-56 0L-49-2Z" fill="url(#mask)" stroke="none"/>'+eye+
      '<ellipse cx="-41" cy="6" rx="10" ry="5" fill="#ffa8a4" stroke="none"/><path d="M-48 4L-72 1M-47 10L-68 17" stroke-width="2.5"/>')}
    <path d="M-8 11Q0 31 8 11" fill="#ef8996" stroke-width="2"/>
    <path d="M-6 0Q0-4 6 0L0 5Z" fill="#e88d98" stroke-width="2.5"/>
    <path d="M0 5q-4 11-13 5M0 5q4 11 13 5" fill="none" stroke-width="3"/>
    <path d="M0 45Q-30 27-24 51Q-29 67 0 53Q29 67 24 51Q30 27 0 45" fill="#5ac9c6"/>
    <circle cy="50" r="8" fill="#ffda65"/>
    <ellipse cx="-33" cy="51" rx="12" ry="16"/>
    <g transform="${batting?'translate(59 18) rotate(36)':'translate(34 51)'}">
      <ellipse rx="14" ry="17"/><g stroke="none" fill="#f09ea4">
      <ellipse cy="5" rx="8" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cy="-9" r="3"/><circle cx="7" cy="-4" r="3"/></g>
    </g>
  </svg>`;
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  return image;
}


function fishingBuddy() {
  const poses = [ragdollPortrait(false, false), ragdollPortrait(true, false), ragdollPortrait(true, true)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const bucket = [];
  let mode = "idle", time = 0, taps = 0, lastTap = -5;
  let nextTrick = 18, snack, spilled = [], tipOver = false;
  const center = () => width / 2;
  const scale = () => Math.min(1, width / 379);
  const home = () => center() + 81 * scale();
  const pail = () => center() + 151 * scale();
  const waterX = () => center() + Math.min(width * .31, 180);
  const waterY = () => 206 + Math.sin(elapsed * 4) * 4;
  const progress = duration => Math.min(1, time / duration);
  const airborne = () => ["tug", "fall", "float", "reel"].includes(mode);

  function start(action, message) {
    mode = action;
    time = 0;
    if (message) notice.textContent = message;
    if (action === "idle") {
      nextTrick = elapsed + 17 + Math.random() * 9;
      if (!shot) {
        castButton.textContent = "Cast hook";
        castButton.removeAttribute("aria-disabled");
      }
    } else if (action === "float") {
      castButton.textContent = "Rescue kitty!";
      castButton.removeAttribute("aria-disabled");
    } else if (airborne()) {
      castButton.textContent = action === "reel" ? "Reeling in…" : "Splash!";
      castButton.setAttribute("aria-disabled", "true");
    }
  }

  function spill() {
    spilled = bucket.splice(0);
    tipOver = false;
    start("spill", spilled.length ? "Fish everywhere!" : "Splash! There goes the bucket!");
    KidsControls.cast();
  }

  function caught(type) {
    bucket.push(type);
    if (bucket.length > 6) bucket.shift();
    if (species[type].size >= 29) {
      snack = bucket.pop();
      start("tug", "The big fish is pulling kitty in!");
    } else if (mode === "dash") {
      // Finish the zoomies even when a cast lands mid-run.
      return;
    } else if ((tipOver && bucket.length >= 2) || bucket.length >= 4) {
      spill();
    } else if (tipOver) {
      start("idle", "You caught " + species[type].name + "!");
    } else {
      start("peek", "You caught " + species[type].name + "!");
    }
  }

  function rescue() {
    if (!airborne()) return false;
    if (mode === "float") {
      KidsControls.cast();
      start("reel", "Hang on, kitty!");
    }
    return true;
  }

  function pet() {
    if (rescue()) return;
    KidsControls.start();
    if (mode === "dash" || mode === "spill") return;
    taps = elapsed - lastTap < 1.6 ? taps + 1 : 1;
    lastTap = elapsed;
    if (taps === 3) {
      taps = 0;
      start("dash", "Zoomies!");
      KidsControls.cast();
    } else {
      notice.textContent = taps === 1 ? "Purr… tap again!" : "One more tap!";
      // Catch the thief in the act to keep this fish in the bucket.
      if (mode === "peek") start("idle", "You saved the fish!");
    }
  }

  function step(dt) {
    time += dt;
    if (mode === "idle" && !shot && elapsed > nextTrick) {
      if (bucket.length) spill();
      else start("fall", "Oops! Kitty slipped!");
    } else if (mode === "peek" && time > 1.7 && !shot) {
      snack = bucket.pop();
      tipOver = true;
      start("eat", "Kitty stole a snack!");
    } else if (mode === "eat" && time > 1.65) {
      start("idle");
    } else if (mode === "dash" && time > 1.35) {
      spill();
    } else if (mode === "spill" && time > 2.2) {
      start("idle");
    } else if ((mode === "tug" && time > 1.65) || (mode === "fall" && time > .75)) {
      KidsControls.cast();
      start("float", "Tap to reel kitty in!");
    } else if (mode === "reel" && time > 1.55) {
      KidsControls.caught();
      start("idle", "Safe and fluffy!");
    }
  }

  function location() {
    const s = scale();
    let x = home(), y = 139 - 44 * s, tilt = 0;
    if (mode === "peek" || mode === "eat") {
      const lean = mode === "peek" ? progress(1.7) : 1 - progress(.48);
      x += 28 * s * lean;
      tilt = .36 * lean;
      y += lean * 9;
    } else if (mode === "dash") {
      const wave = Math.sin(progress(1.35) * Math.PI * 5);
      x += wave * 56 * s;
      y -= Math.abs(wave) * 25 * s;
      tilt = wave * .4;
    } else if (mode === "spill") {
      const reach = Math.sin(progress(.45) * Math.PI);
      x += 32 * s * reach;
      tilt = reach * .45;
    } else if (airborne()) {
      let p = 1;
      if (mode === "tug") p = progress(1.65) ** 2;
      if (mode === "fall") p = progress(.75);
      if (mode === "reel") p = 1 - Math.max(0, (progress(1.45) - .3) / .7);
      x += (waterX() - x) * p;
      y += (waterY() - y) * p - Math.sin(p * Math.PI) * (mode === "tug" ? 4 : 67);
      tilt = Math.sin(p * Math.PI) * (mode === "reel" ? -.22 : .55);
    } else if (elapsed - lastTap < .45) {
      y -= 12 * Math.sin((elapsed - lastTap) * Math.PI / .45);
    } else {
      y += Math.sin(elapsed * 3) * 1.6;
    }
    return { x, y, tilt: reduced.matches ? 0 : tilt };
  }

  function drawPail() {
    const s = scale();
    ctx.save();
    ctx.translate(pail(), 139);
    ctx.scale(s, s);
    if (mode === "spill") ctx.rotate(-1.44 * Math.max(0, Math.min(1, (time-.16) * 4, (2.2 - time) * 3)));
    line("#774939", 3, [[-21,-36],[-15,-54],[13,-54],[21,-36]]);
    polygon(ctx, "#aa5246", [[-25,-38],[25,-38],[18,0],[-18,0]]);
    polygon(ctx, "#ff9073", [[-22,-37],[22,-37],[15,-3],[-15,-3]]);
    ellipse(ctx, 0,-37,26,8,"#ffcf94");
    ellipse(ctx, 0,-37,22,5,"#74dbde");
    drawFish(ctx, 0, 1,-18,9,1);
    bucket.slice(-3).forEach((type,i) => drawFish(ctx,type,-9+9*i,-43-i*3,12,i%2?-1:1));
    ctx.restore();
  }

  function drawSpill() {
    const s = scale();
    const p = progress(2.2);
    for (let i = 0; i < 12; i++) {
      const t = Math.min(1, p * 2.4);
      ellipse(ctx,pail()-s*t*(16+i*11),106+36*t-55*Math.sin(t*Math.PI+i*.09),4*(1-t),7*(1-t),"#94efff");
    }
    spilled.forEach((type,i) => {
      const t = Math.max(0, Math.min(1, (p - .08 - .035*i) * 1.38));
      const x = pail() - (110 + 116 * ((i * .61 + .34) % 1)) * t * s;
      const y = 102 + 31 * t - (68 - t*41) * Math.abs(Math.sin(t*Math.PI*(3+i%2)))
        + 48 * Math.max(0, (t-.91)/.09);
      drawFish(ctx,type,x,y,19*s,-1,.2*Math.sin(time*30));
    });
  }


  function draw() {
    drawPail();
    const {x,y,tilt} = location();
    const s = scale();
    const swimming = mode === "float" || mode === "reel" && time < .45;
    if (mode === "tug") {
      const t = progress(1.65);
      const fx = home() + (waterX()-home())*t + 22*s;
      const fy = 180 + 129*t + 9*Math.sin(time*17);
      line("#fff5cb", 3, [[x+18*s,y+21*s],[fx,fy]]);
      drawFish(ctx,snack,fx,fy,36*s,1,.27*Math.sin(time*24));
    }
    if (swimming) {
      ellipse(ctx,x,y+35*s,66*s,11*s,"#83dfdb");
      ellipse(ctx,x,y+32*s,57*s,14*s,"#ff874a");
      ellipse(ctx,x,y+31*s,43*s,9*s,"#387b89");
      if (mode === "float") {
        const lift = 6*Math.sin(time*5);
        line("#fff7bc",6,[[x-11,y-62+lift],[x,y-51+lift],[x+11,y-62+lift]]);
        for (let i=0; i<9; i++) {
          const p = Math.min(1,time*1.4);
          ellipse(ctx,x+Math.cos(i*2.4)*74*p,y+29-66*Math.sin(Math.PI*p)*(i%3+1)/3,4*(1-p),7*(1-p),"#c6ffff");
        }
      }
    }
    if (mode === "reel") {
      const reach = progress(.435);
      line("#fff4cf",3,[[center(),pivotY],[center()+(x-center())*reach,pivotY+(y+26*s-pivotY)*reach]]);
    }
    const smiling = elapsed-lastTap < .5 || mode === "reel" || mode === "eat";
    const batting = mode === "dash" || mode === "spill" && time < .6 || mode === "peek" && time > 1;
    const portrait = poses[batting ? 2 : smiling ? 1 : 0];
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(tilt);
    ctx.scale(s,s);
    if (portrait.naturalWidth) ctx.drawImage(portrait,-55,-50,110,100);
    if (mode === "eat") {
      const size = 23 * (1 - progress(1.25));
      if (size > 0) drawFish(ctx,snack,0,8+Math.sin(time*24)*3,size,-1);
      for (let i=0;i<6;i++) ellipse(ctx,Math.sin(i*7)*19,10+(time*55+i*9)%35,2,2,"#ffd588");
    }
    if (swimming) {
      line("#ff8446",12,[[-49,33],[-28,41],[28,41],[49,33]]);
      line("white",12,[[-29,41],[-22,41]]);
      line("white",12,[[22,41],[29,41]]);
    }
    if (elapsed-lastTap < .65) {
      const h = 1 - (elapsed-lastTap)/.65;
      ellipse(ctx,-39,-35-15*(1-h),5,9,"#ff6286",-.6);
      ellipse(ctx,-32,-35-15*(1-h),5,9,"#ff6286",.6);
    }
    ctx.restore();
    if (mode === "spill") drawSpill();
  }

  function hit(x,y) {
    const pos = location();
    return Math.hypot(x-pos.x,y-pos.y) < 53*scale();
  }

  return { step, draw, pet, caught, rescue, hit, airborne, scale };
}
