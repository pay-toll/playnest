(() => {
  const cover = document.querySelector('#clawCover');
  const svg = cover || document.querySelector('#machine');
  const animals = [
    ['小橘猫','#ffbd66'], ['小兔子','#fffafa'], ['小熊','#e7a269'],
    ['小青蛙','#9ce193'], ['小企鹅','#7baadc'], ['小猪','#ffaac1'],
    ['熊猫','#fffdf1'], ['小狮子','#ffd064'], ['小鸡','#ffdf47'],
    ['考拉','#adb9d2'], ['小狗','#f3bc80'], ['小象','#a3a3f9']
  ];
  const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const pair = draw => [-1,1].map(s => `<g transform="scale(${s} 1)">${draw}</g>`).join('');
  const star = '<path d="M0 -10 3 -3 10 0 3 3 0 10 -3 3 -10 0 -3 -3Z"/>';
  function plush(i) {
    const color = animals[i][1];
    const ears = [
      '<path d="M10 -23 Q32 -49 33 -33 L34 -7"/><path fill="#ff9186" stroke="none" d="M19 -23 29 -33 30 -19Z"/>',
      '<ellipse cx="15" cy="-33" rx="9" ry="23" transform="rotate(10 15 -33)"/><ellipse cx="17" cy="-38" rx="4" ry="13" fill="#ffbbce" stroke="none"/>',
      '<circle cx="26" cy="-22" r="13"/><circle cx="26" cy="-22" r="7" fill="#995d47" stroke="none"/>',
      '<circle cx="19" cy="-20" r="15"/>',
      '',
      '<path d="M12 -21 Q43 -48 33 -5Z"/>'
    ][i];
    return `<g fill="${color}" stroke="#613b46" stroke-width="2.6">
      <ellipse cy="19" rx="26" ry="23"/>
      <ellipse cy="24" rx="15" ry="16" fill="#fff5de" stroke="none"/>
      ${pair('<ellipse cx="27" cy="21" rx="8" ry="12" transform="rotate(-24 27 21)"/><ellipse cx="18" cy="36" rx="11" ry="10"/>'+ears)}
      <path d="M-37 0 Q-37 -28 0 -28 T37 0 Q37 25 0 25 T-37 0Z"/>
      ${i===0 ? '<path d="M-10 -25v6 M0 -26v10 M10 -25v6" stroke="#de7738" stroke-width="5"/>' : ''}
      ${i===4 ? '<path d="M0 -11 C-27 -34 -49 22 0 22 C49 22 27 -34 0 -11" fill="white" stroke="none"/>' : ''}
      ${i===2 ? '<ellipse cy="9" rx="13" ry="11" fill="#fff2cd" stroke="none"/>' : ''}
      ${pair(`<g stroke="none"><ellipse cx="23" cy="9" rx="7" ry="4" fill="#ff8292" opacity=".74"/>
        <g transform="translate(${i===3?'19 -21':'16 0'})">
          ${i===3?'<circle r="12" fill="#9ce193"/><circle r="9" fill="white"/>':''}
          <ellipse rx="4.5" ry="6" fill="#452c3a"/><circle cx="-1" cy="-2" r="1.7" fill="white"/></g></g>`)}
      ${i===5 ? '<ellipse cy="9" rx="12" ry="8" fill="#ff789f"/>'+pair('<circle cx="4" cy="9" r="1"/>')
        : i===4 ? '<path d="M-7 6 Q0 0 7 6 L0 12Z" fill="#ffb932"/>'
        : '<path d="M-7 8 Q-4 14 0 8 Q4 14 7 8" fill="none"/>'}
      ${i===2||i===0 ? '<ellipse cy="5" rx="4" ry="2" fill="#613b46"/>' : ''}
      <path d="M-6 29 Q-10 21 0 25 Q10 21 6 29 L0 34Z" fill="#ff597b" stroke="none"/>
    </g>`;
  }

  const sky = `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#65c5e2"/><stop offset="1" stop-color="#d6fbf2"/></linearGradient>
    <linearGradient id="pink" x2="0" y2="1"><stop stop-color="#ff9c9f"/><stop offset="1" stop-color="#ff627e"/></linearGradient>
    </defs>
    <rect x="18" y="75" width="364" height="383" rx="18" fill="url(#sky)" stroke="#ab405f" stroke-width="8"/>
    <path fill="#fff" opacity=".6" d="M22 210 Q42 170 62 202 Q102 197 107 228 H22 M378 156 Q345 115 327 155 Q296 148 290 175 H378"/>
    <g fill="#fffbd5">${repeat(17,i=>`<g transform="translate(${40+i*97%325} ${120+i*79%290}) scale(${.35+i%3*.28})">${star}</g>`)}</g>
    <path fill="#fff" opacity=".36" d="M34 113h16l-18 72Z M361 315l10 -40v103l-10 30Z"/>`;
  const claw = `<g stroke="#563d58" stroke-width="4">
    <path id="wire" d="M200 96V146" stroke-width="9"/>
    <g id="hand" transform="translate(200 146)">
      ${pair('<g class="arm"><path d="M8 0L39 29 30 54" fill="none" stroke-width="14"/><path d="M8 0L39 29 30 54" fill="none" stroke="#f7f4ff" stroke-width="7"/></g>')}
      <rect x="-24" y="-16" width="48" height="31" rx="13" fill="#ff7895"/>
      <circle r="12" fill="#fff19c" stroke-width="3"/><g fill="#f59039" stroke="none" transform="scale(.8)">${star}</g>
    </g></g>`;
  if (cover) {
    svg.innerHTML = sky + '<g transform="translate(-100 -78) scale(1.5)">'+plushAt(0,200,193)+claw+'</g>'+plushAt(1,87,316)+plushAt(2,313,316);
    return;
  }
  function plushAt(i,x,y) { return `<g transform="translate(${x} ${y})">${plush(i)}</g>`; }
  const count = document.querySelector('#count');
  const sound = document.querySelector('#sound');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let muted = false, audio, busy, caught;
  function beep(freq, meow = false) {
    if (muted || !window.AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    const oscillator = audio.createOscillator(), gain = audio.createGain();
    const now = audio.currentTime;
    oscillator.frequency.value = freq;
    if (meow) {
      oscillator.type = 'triangle';
      oscillator.frequency.exponentialRampToValueAtTime(940, now+.1);
      oscillator.frequency.exponentialRampToValueAtTime(470, now+.42);
      gain.gain.setValueAtTime(.001,now);
      gain.gain.linearRampToValueAtTime(.08,now+.08);
      gain.gain.linearRampToValueAtTime(.05,now+.29);
    } else {
      gain.gain.value = .08;
    }
    const end = now + (meow ? .46 : .2);
    gain.gain.exponentialRampToValueAtTime(.001,end);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(end+.01);
  }
  sound.onclick = () => {
    muted = !muted;
    sound.textContent = muted ? '🔇' : '🔊';
    sound.setAttribute('aria-pressed',String(!muted));
    if (muted && audio) audio.suspend();
    beep(640);
  };
  const drop = document.querySelector('#drop');
  const colors = animals.map(([,color])=>color);
  function globe(id,color) {
    return `<radialGradient id="${id}" cx=".32" cy=".22" r=".82">
      <stop stop-color="white"/><stop offset=".23" stop-color="${color}" />
      <stop offset=".6" stop-color="${color}"/><stop offset="1" stop-color="#51284c"/>
    </radialGradient>`;
  }
  function model(i) {
    const fur = 'url(#fur'+i+')';
    const ball = (x,y,w,h,c=fur,angle=0)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" transform="rotate(${angle} ${x} ${y})"/>`;
    const cream='url(#cream)', blush='url(#blush)', dark='url(#eye)';
    const ear = [
      '<path d="M9 -15 Q30 -43 30 -29 L29 -4Z" fill="'+fur+'"/><path d="M16 -17 26 -29 26 -12" fill="#fa8a82"/>',
      ball(13,-29,8,20,fur,12)+ball(14,-31,4,13,blush,12),
      ball(21,-18,12,12)+ball(21,-18,7,7,blush),
      ball(16,-17,12,12),
      '',
      ball(24,-18,8,13,fur,42)+ball(25,-18,4,8,blush,42),
      ball(22,-19,11,11,dark),
      ball(20,-16,10,10,'url(#fur2)'),
      ball(5,-24,5,10,'url(#fur0)',32),
      ball(25,-13,14,15)+ball(25,-13,10,11,cream),
      ball(27,-4,10,20,'url(#fur2)',-23),
      ball(26,0,14,21)+ball(28,0,9,15,blush)
    ][i];
    return (i===7 ? repeat(12,k=>`<g transform="scale(1 .88) rotate(${30*k})">${ball(0,-26,12,12,'url(#fur2)')}</g>`):'')+
      ball(0,17,23,22)+ball(0,21,16,16,cream)+
      pair(ball(22,19,8,12,fur,-26)+ball(15,32,11,9,fur)+ball(15,33,6,5,blush)+ear)+
      ball(0,0,32,24)+
      (i===4 ? pair(ball(10,3,16,17,cream,20)) : '')+
      (i===0 ? '<path d="M-8 -21v5 M0 -22v8 M8 -21v5" stroke="#bd5a22" stroke-width="4"/>' : '')+
      (i===6 ? pair(ball(14,0,9,11,'#3b3644',-32)):'')+
      (i===10 ? ball(-14,-4,11,12,'url(#fur2)'):'')+
      ([2,7,10].includes(i) ? ball(0,8,12,10,cream):'')+
      pair(ball(20,8,6,3.6,'#fb8690')+(i===3?ball(16,-16,9,9,cream):'')+
      ball(14,i===3?-15:0,4,5,dark)+ball(13,i===3?-17:-2,1.5,1.5,'white'))+
      (i===5 ? ball(0,8,11,8,blush)+pair(ball(4,8,1.7,3,dark)) :
        i===9 ? ball(0,6,7,9,dark) :
        i===11 ? '<path d="M0 6 Q-3 26 10 17" fill="none" stroke="#7773c2" stroke-width="10"/>'+ball(10,17,5,4,fur) :
        i===4 || i===8 ? ball(0,7,8,5,'url(#fur0)') :
        '<path d="M-6 8 Q-3 13 0 8 Q3 13 6 8" fill="none" stroke="#592939" stroke-width="2"/>'+ball(0,5,3,2,dark));
  }
  // Floor coordinates are independent of the projected height of the claw.
  function project(u,v) {
    const s = .76/(1-.24*v);
    return {x:200+u*s, y:174+336*v*s, s};
  }
  function point(u,v) {
    const {x,y}=project(u,v);
    return x+','+y;
  }
  function room() {
    return `<defs>
      ${colors.map((c,i)=>globe('fur'+i,c)).join('')}
      ${globe('cream','#fff9df')}${globe('eye','#392331')}${globe('blush','#ff90a1')}
      <radialGradient id="shade"><stop stop-color="#542646" stop-opacity=".65"/><stop offset="1" stop-color="#623040" stop-opacity="0"/></radialGradient>
      <linearGradient id="steel"><stop stop-color="#23465e"/><stop offset=".3" stop-color="#ebfdff"/><stop offset=".55" stop-color="#8fb5c5"/><stop offset="1" stop-color="#25445c"/></linearGradient>
      <linearGradient id="gold"><stop stop-color="#b75827"/><stop offset=".32" stop-color="#fff7ac"/><stop offset=".6" stop-color="#ffbd42"/><stop offset="1" stop-color="#aa481b"/></linearGradient>
      <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#112f49"/><stop offset=".72" stop-color="#268899"/><stop offset="1" stop-color="#124257"/></linearGradient>
      <linearGradient id="deck" x2="0" y2="1"><stop stop-color="#95664f"/><stop offset=".17" stop-color="#e5ae76"/><stop offset=".65" stop-color="#ffdfa0"/><stop offset="1" stop-color="#df9c65"/></linearGradient>
      <linearGradient id="console" x2="0" y2="1"><stop stop-color="#388697"/><stop offset=".18" stop-color="#215872"/><stop offset="1" stop-color="#102d4a"/></linearGradient>
    </defs>
    <rect x="3" y="4" width="394" height="652" rx="31" fill="#122b42"/>
    <rect x="9" y="10" width="382" height="626" rx="26" fill="url(#wall)" stroke="#65c2c3" stroke-width="4"/>
    <path d="M60 22H340V174H60Z" fill="url(#wall)"/>
    <g transform="translate(200 0)">${pair(`
      <path d="M140 174V24L190 64V510L183 510Z" fill="#16435e"/>
      <path d="M140 174V24L178 67V430Z" fill="url(#wall)"/>
      <path d="M140 174V24L188 70V471" fill="none" stroke="#608a9b" stroke-width="5"/>
      <path d="M136 36V166L181 503" fill="none" stroke="#91fff4" stroke-width="4"/>
      <path d="M153 52L168 73V278L153 182Z" fill="#abfff8" opacity=".19"/>
      ${repeat(4,k=>`<circle cx="119" cy="${89+k*20}" r="5" fill="#fff4a3" stroke="#ef9b42" stroke-width="2"/>`)}
    `)}</g>
    <path d="M60 170H340" stroke="#87f8e9" stroke-width="5"/>
    <path d="M60 174H340L384 510H16Z" fill="url(#deck)"/>
    ${repeat(6,r=>repeat(6,c=>{
      const a=-184+c*368/6,b=a+368/6,z=r/6,w=(r+1)/6;
      return `<polygon points="${point(a,z)} ${point(b,z)} ${point(b,w)} ${point(a,w)}" fill="${(r+c)%2?'#fff6df':'#ab5734'}" opacity=".12" stroke="#915035"/>`;
    }))}
    <path d="M16 510L60 174H340L384 510" fill="none" stroke="#603525" stroke-width="8" opacity=".23"/>
    <rect x="80" y="20" width="240" height="45" rx="20" fill="#122e47" stroke="url(#gold)" stroke-width="4"/>
    <text x="200" y="51" font-size="24" letter-spacing="4" fill="#fff4bc" text-anchor="middle">抓娃娃机</text>
    <g fill="#ffca55" transform="translate(200 42)">${pair('<g transform="translate(91 0)">'+star+'</g>')}</g>
    <g transform="translate(0 60)">
    <path d="M10 450H390V563Q390 587 364 587H36Q10 587 10 563Z" fill="url(#console)"/>
    <path d="M13 451H387" stroke="url(#gold)" stroke-width="8"/>
    <text id="hint" x="130" y="491" font-size="19" fill="#fff6cf" text-anchor="middle">圈变绿就按！</text>
    ${repeat(positions.length,i=>`<circle cx="${slotX(i)}" cy="${slotY(i)-60}" r="20" fill="#102b43" stroke="url(#gold)" stroke-width="2"/>`)}
    </g>
    <g id="toys"></g>
    <g id="guide" fill="none" stroke-width="4">
      <ellipse rx="39" ry="21" stroke="#253745" stroke-width="7" opacity=".5"/>
      <ellipse rx="39" ry="21"/>
      <path d="M-47 0h15M32 0h15M0 -26v10M0 16v10"/>
    </g>
    <path id="beam" stroke="white" stroke-dasharray="4 6" stroke-width="2.5"/>
    <g id="rig">
      <path d="M32 73H368" stroke="#102a42" stroke-width="10"/>
      <path d="M32 71H368" stroke="url(#steel)" stroke-width="4"/>
      <path id="wire" stroke="#142a3a" stroke-width="8"/>
      <path id="glint" stroke="#7697aa" stroke-width="3"/>
      <g id="hand">
        ${pair(`<g class="arm" stroke-linejoin="round">
          <path d="M10 6L36 27 30 50 22 55" stroke="#122638" stroke-width="13" fill="none"/>
          <path d="M10 6L36 27 30 50 22 55" stroke="url(#steel)" stroke-width="8" fill="none"/>
          <circle cx="36" cy="27" r="7" fill="url(#gold)" stroke="#513b31" stroke-width="2"/>
          <circle cx="36" cy="27" r="3" fill="#17384a"/>
        </g>`)}
        <rect x="-13" y="-23" width="26" height="25" rx="5" fill="url(#steel)" stroke="#142c40" stroke-width="3"/>
        <rect x="-25" y="-11" width="50" height="26" rx="10" fill="url(#gold)" stroke="#3d2e33" stroke-width="3"/>
        <ellipse cy="-8" rx="21" ry="6" fill="#ffdd88"/>
        <circle cy="4" r="9" fill="#14394d"/>
        <circle id="lamp" cy="4" r="5"/>
      </g>
    </g>`;
  }
  // The paired runners in each outer row share a phase so they never collide.
  const runners = [
    null, {range:25, rate:2.3, phase:0}, {range:25, rate:2.3, phase:0}, null,
    {range:45, rate:1.29, phase:0}, {range:45, rate:.99, phase:1.2},
    null, {range:25, rate:2.05, phase:2}, {range:25, rate:2.05, phase:2}, null
  ];
  const positions = [[-132,.21],[-44,.21],[44,.21],[132,.21],[-85,.54],[85,.54],
    [-132,.86],[-44,.86],[44,.86],[132,.86]];
  const slotX = i=>38+i*36;
  const slotY = i=>i%2 ? 624 : 591;
  function updateScore() {
    count.textContent = `⭐ ${caught} / ${positions.length}`;
  }
  let walkTime;
  let toys, hand, guide, beam, lamp, wire, glint, lastTime, cursor, direction, pos, target;
  function set(node,transform) { node.setAttribute('transform',transform); }
  function place(node,x,y,s) { set(node,`translate(${x} ${y}) scale(${s})`); }
  function start() {
    caught = 0;
    busy = false;
    drop.hidden = false;
    drop.removeAttribute('aria-disabled');
    updateScore();
    svg.innerHTML = room();
    [hand,guide,beam,lamp,wire,glint] = ['hand','guide','beam','lamp','wire','glint'].map(id=>svg.querySelector('#'+id));
    walkTime = 0;
    const order = animals.map((_,i)=>i).slice(1);
    for(let i=order.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [order[i],order[j]] = [order[j],order[i]];
    }
    const row = () => Math.random()<.5 ? [1.17,.7,.96,.89] : [.89,.96,.7,1.17];
    const sizes = [...row(),...(Math.random()<.5 ? [.78,1.09] : [1.09,.78]),...row()];
    order.splice(4,0,0,0);
    toys = positions.map(([u,v],k)=>{
      const {x,y,s:depth} = project(u,v);
      const s = depth*sizes[k];
      const i = order[k];
      const base = document.createElementNS(svg.namespaceURI,'g');
      base.innerHTML = `<ellipse rx="47" ry="19" fill="url(#shade)"/><g transform="translate(0 -36)">${model(i)}</g>`;
      place(base,x,y,s);
      svg.querySelector('#toys').append(base);
      if (i===0) {
        base.classList.add('walking-cat');
        base.lastElementChild.insertAdjacentHTML('afterbegin',
          '<path d="M14 27 Q42 32 37 8 Q34 -2 40 -7" fill="none" stroke="url(#fur0)" stroke-width="10"/>');
      }
      return {u,v,i,base,x,y,s,home:u,runner:runners[k],stop:[0,1,2,3,5,4,6,7,8,9][k]};
    });
    walk(0);
    cursor = {u:-132,v:.21,stop:0};
    direction = 1;
    aim();
  }
  function move(x,y,s) {
    wire.setAttribute('d',`M${x} 73V${y}`);
    glint.setAttribute('d',`M${x-1} 73V${y}`);
    place(hand,x,y,s);
  }
  // Visit the remaining animals in winding row order, even if they move.
  function advance(dt) {
    let goal = toys.find(toy=>toy.stop===cursor.stop);
    const distance = toy=>Math.hypot(toy.u-cursor.u,(toy.v-cursor.v)*355);
    if (!goal || (toys.length>1 && distance(goal)<2)) {
      const next = ()=>toys.filter(toy=>(toy.stop-cursor.stop)*direction>0)
        .sort((a,b)=>direction*(a.stop-b.stop))[0];
      goal = next();
      if (!goal) {
        direction *= -1;
        goal = next();
      }
      cursor.stop = goal.stop;
    }
    const gap = distance(goal);
    const speed = (reduced ? 68 : 105)*(gap>110 ? 1.8 : 1);
    const t = Math.min(1,speed*dt/Math.max(.001,gap));
    cursor.u += (goal.u-cursor.u)*t;
    cursor.v += (goal.v-cursor.v)*t;
  }
  function aim() {
    const {u,v} = cursor;
    pos = project(u,v);
    const {x,y,s} = pos;
    target = toys.find(toy=>Math.hypot(toy.u-u,(toy.v-v)*355)<=(toys.length<=3 ? 35 : 29));
    const color = target?'#54ff86':'#fffbea';
    lamp.setAttribute('fill',color);
    guide.setAttribute('stroke',color);
    place(guide,x,y,s);
    beam.setAttribute('d',`M${x} ${y-137*s}V${y-13*s}`);
    beam.setAttribute('stroke',color);
    move(x,y-168*s,s);
  }
  function walk(dt) {
    walkTime += dt*(reduced ? .6 : 1);
    for (const toy of toys) {
      if (!toy.runner || (busy && toy===target)) continue;
      const {range,rate,phase} = toy.runner;
      const step = walkTime*rate + phase;
      toy.u = toy.home + range*Math.sin(step);
      toy.x = project(toy.u,toy.v).x;
      place(toy.base,toy.x,toy.y,toy.s);
      const stride = reduced ? 0 : Math.sin(walkTime*12+phase)*Math.cos(step);
      set(toy.base.lastElementChild,`translate(0 ${-36-4*Math.abs(stride)}) rotate(${stride*6})`);
    }
  }
  function sweep(now) {
    const dt = Math.min(50,now-(lastTime ?? now))/1000;
    lastTime = now;
    if (toys.length) walk(dt);
    if (!busy && toys.length) {
      advance(dt);
      aim();
    }
    requestAnimationFrame(sweep);
  }
  function tween(ms,draw) {
    return new Promise(resolve=>{
      const startTime = performance.now();
      function frame(now) {
        const t = Math.min(1,(now-startTime)/(reduced?ms*.32:ms));
        draw(t*t*(3-2*t));
        if(t<1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }
  function collect(prize,i,x,y) {
    const friend = document.createElementNS(svg.namespaceURI,'g');
    friend.setAttribute('class','friend');
    friend.setAttribute('role','button');
    friend.setAttribute('tabindex','0');
    friend.setAttribute('aria-label','摸摸'+animals[i][0]);
    friend.innerHTML = `<circle cx="${x}" cy="${y}" r="23" fill="transparent"/>`;
    friend.append(prize);
    svg.append(friend);
    function pet() {
      beep(i===0 ? 570 : 510+i*36,i===0);
      const heart = document.createElementNS(svg.namespaceURI,'path');
      heart.setAttribute('d','M0 6C-23 -8 -7 -18 0 -10C7 -18 23 -8 0 6');
      heart.setAttribute('fill','#ff517f');
      heart.setAttribute('stroke','white');
      heart.setAttribute('stroke-width','2');
      heart.style.pointerEvents = 'none';
      svg.append(heart);
      tween(680,t=>{
        place(heart,x,y-22-40*t,1);
        heart.style.opacity = 1-t*t;
        place(prize,x,y-7*Math.sin(t*Math.PI),.42+.1*Math.sin(t*Math.PI));
      }).then(()=>heart.remove());
    }
    friend.onclick = pet;
    friend.onkeydown = event=>{
      if (event.key==='Enter' || event.code==='Space') {
        event.stopPropagation();
        event.preventDefault();
        if (!event.repeat) pet();
      }
    };
  }
  async function grab() {
    if (busy || !toys.length) return;
    busy = true;
    guide.style.display = beam.style.display = 'none';
    drop.setAttribute('aria-disabled','true');
    beep(420);
    const arms = svg.querySelectorAll('.arm');
    const hint = svg.querySelector('#hint');
    const {x,y,s} = pos;
    const top = y-168*s;
    const bottom = target ? target.y-36*target.s-42*s : y-54*s;
    hint.textContent = '抓抓看…';
    function open(angle) {
      arms.forEach(arm=>set(arm,`rotate(${angle})`));
    }
    await tween(500,t=>{
      move(x,top+(bottom-top)*t,s);
      open(-15*t);
    });
    await tween(180,t=>{
      open(-15+15*t);
      if (target) {
        place(target.base,target.x+(x-target.x)*t,target.y,target.s);
        if (target.runner) set(target.base.lastElementChild,'translate(0 -36)');
      }
    });
    if (!target) {
      beep(250);
      hint.textContent = '差一点，再试试！';
      await tween(450,t=>move(x,bottom+(top-bottom)*t,s));
      guide.style.display = beam.style.display = '';
      drop.removeAttribute('aria-disabled');
      busy = false;
      return;
    }
    const {base,i,s:prizeSize} = target;
    toys.splice(toys.indexOf(target),1);
    const prize = base.lastElementChild;
    svg.insertBefore(prize,svg.querySelector('#rig'));
    if (i===0) beep(570,true);
    else beep(710);
    await tween(460,t=>{
      const h = bottom+(top-bottom)*t;
      move(x,h,s);
      place(prize,x,h+42*s,prizeSize);
      base.style.opacity = 1-t;
    });
    base.remove();
    const slot = slotX(caught), landing = slotY(caught);
    await tween(500,t=>{
      const a=x+(slot-x)*t, b=top+(295-top)*t, size=s+(1-s)*t;
      move(a,b,size);
      place(prize,a,b+42*size,prizeSize+(1-prizeSize)*t);
    });
    await tween(460,t=>{
      open(-18*Math.sin(t*Math.PI));
      move(slot+(x-slot)*t,295+(top-295)*t,1+(s-1)*t);
      place(prize,slot,337+(landing-337)*t*t,1-.58*t);
    });
    caught++;
    updateScore();
    beep(880);
    hint.textContent = i===0 ? '喵！抓到小猫啦！' : '抓到'+animals[i][0]+'啦！';
    await tween(230,t=>place(prize,slot,landing-9*Math.sin(t*Math.PI),.42));
    collect(prize,i,slot,landing);
    if (toys.length) {
      guide.style.display = beam.style.display = '';
      aim();
      if (toys.length===1) hint.textContent = '最后一只啦！';
      else if (caught===2) hint.textContent = '摸摸下面的娃娃！';
    } else {
      hint.textContent = '全抓到啦！再来一轮';
      hint.setAttribute('x','200');
      drop.hidden = true;
      if (!reduced) {
        const sparks = document.createElementNS(svg.namespaceURI,'g');
        sparks.innerHTML = repeat(35,k=>`<g fill="${['#ffee75','#fb628e','#ffffff'][k%3]}" transform="translate(${28+k*83%345} ${-k*13%230})">${star}</g>`);
        svg.append(sparks);
        sparks.style.pointerEvents = 'none';
        await tween(1350,t=>sparks.setAttribute('transform',`translate(0 ${850*t})`));
        sparks.remove();
      }
      await new Promise(resolve=>setTimeout(resolve,reduced ? 1250 : 500));
      start();
      return;
    }
    drop.removeAttribute('aria-disabled');
    busy = false;
  }
  for (const control of [drop,svg]) {
    control.addEventListener('pointerdown',event=>{
      if (event.button===0 && event.isPrimary && !event.target.closest('.friend')) grab();
    });
    control.addEventListener('click',event=>{ if(event.detail===0 && !event.target.closest('.friend')) grab(); });
  }
  document.addEventListener('keydown',event=>{
    if (event.code==='Space' && !event.target.closest('button,a')) {
      event.preventDefault();
      if (!event.repeat) grab();
    }
  });
  requestAnimationFrame(sweep);
  start();
})();
