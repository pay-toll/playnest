const $ = id => document.getElementById(id)
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
ctx.scale(2,2)
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v))
const dist = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const angle = (a,b)=>Math.atan2(b.y-a.y,b.x-a.x)
const random = n=>Math.random()*n
const keys = new Set()
let mode='intro', stick, player, foes, shots, effects, wave, remaining, spawnIn, kills, time, combo, comboTime, peak
let drops=[], dropIn
const upgrades = [
  ['双翼散射','额外发射两枚斜向水弹',()=>player.spread++],
  ['高压喷嘴','每发水弹伤害 +2',()=>player.damage+=2],
  ['快速泵水','射击间隔缩短 25%',()=>player.interval*=.75],
  ['穿透水柱','水弹可多穿过一个敌人',()=>player.pierce++],
  ['鱼罐头','生命上限 +1，回复两点生命',()=>{player.max++;player.hp=Math.min(player.max,player.hp+2)}],
  ['涡流强化','水波弹冷却缩短 2 秒，伤害 +4',()=>{player.cooldown-=2;player.power+=4}]
]
function reset(){
  player={x:200,y:330,hp:5,max:5,immune:0,gun:0,interval:.32,damage:3,spread:0,pierce:0,blast:0,cooldown:8,power:8,aim:0}
  wave=kills=time=combo=comboTime=peak=0
  foes=[]; shots=[]; effects=[]
}
function change(state){
  mode=state
  keys.clear()
  stick=null
  $('overlay').hidden=mode==='play'
  $('pause').disabled=mode!=='play'&&mode!=='pause'
  $('pause').textContent=mode==='pause'?'继续':'暂停'
  updateBlast()
}
function panel(title,info,actions){
  const section=document.createElement('section')
  section.innerHTML='<h2>'+title+'</h2><p>'+info+'</p>'
  for(const [label,action,description] of actions){
    const button=document.createElement('button')
    button.textContent=label
    if(description){
      button.className='choice'
      const span=document.createElement('span')
      span.textContent=description
      button.append(span)
    }
    button.onclick=action
    section.append(button)
  }
  $('overlay').replaceChildren(section)
}
function begin(){
  reset()
  nextWave()
}
function nextWave(){
  wave++
  remaining=[0,12,18,24,30,16][wave]
  spawnIn=.45
  shots=[]; effects=[]; drops=[]; dropIn=3
  player.x=200;player.y=324;player.immune=1;player.blast=player.gun=0
  combo=comboTime=0
  if(wave===5)spawn('king')
  change('play')
  effects.push({x:200,y:240,text:wave===5?'鼠王来袭！':'第 '+wave+' 波',life:1.25})
}
function complete(){
  if(wave===5)return finish(true)
  change('upgrade')
  const pool=upgrades.filter(([name])=>!(name==='涡流强化'&&player.cooldown<=2))
  const choices=[]
  while(choices.length<3){
    const [name,desc,apply]=pool.splice(Math.floor(random(pool.length)),1)[0]
    choices.push([name,()=>{apply();nextWave()},desc])
  }
  panel('第 '+wave+' 波守住了！','挑一项强化，迎战下一波',choices)
}
function finish(won){
  change('done')
  panel(won?'厨房保卫成功！':'猫咪需要休息了', '第 '+wave+' 波 · 击退 '+kills+' 只 · 最高 '+peak+' 连击',[['再来一局',begin]])
}
function pause(){
  if(mode==='pause')change('play')
  else if(mode==='play'){
    change('pause')
    panel('行动暂停','第 '+wave+' 波 · 已击退 '+kills+' 只',[['继续战斗',pause],['重新开始',begin]])
  }
}
function spawn(kind){
  const [hp,speed,r]={
    mouse:[5+wave,46+wave*5,14],bug:[3,100+wave*5,10],
    brute:[17,42,21],king:[235,47,32]
  }[kind]
  let x=200,y=103
  if(kind!=='king'){
    do{
      const side=Math.floor(random(4))
      x=side<2?(side?386:14):20+random(360)
      y=side>=2?(side===2?72:580):80+random(490)
    }while(Math.hypot(x-player.x,y-player.y)<155)
  }
  foes.push({x,y,kind,hp,max:hp,speed,r,flash:0,charge:2.6,aim:0})
}
function hurt(f,amount){
  if(f.hp<=0)return
  f.hp-=amount
  f.flash=.09
  if(f.hp>0)return
  kills++
  combo=comboTime>0?combo+1:1
  comboTime=1.7
  peak=Math.max(peak,combo)
  for(let i=0;i<8;i++)effects.push({x:f.x,y:f.y,vx:random(180)-90,vy:random(180)-90,life:.32})
  if(combo>=3)effects.push({x:clamp(f.x,55,345),y:f.y,text:combo+' 连击',life:.65})
}
function updateBlast(){
  const left=player.blast
  $('blast').disabled=mode!=='play'||left>0
  const label=left>0?'水波弹 · '+Math.ceil(left)+' 秒':'释放水波弹'
  if($('blast').textContent!==label)$('blast').textContent=label
}
function blast(){
  if(mode!=='play'||player.blast>0)return
  player.blast=player.cooldown
  player.immune=Math.max(.5,player.immune)
  effects.push({x:player.x,y:player.y,ring:true,life:.38})
  for(const f of foes){
    if(dist(player,f)>155+f.r)continue
    hurt(f,player.power)
    if(f.kind!=='king'){
      const a=angle(player,f)
      f.x=clamp(f.x+Math.cos(a)*80,12,388)
      f.y=clamp(f.y+Math.sin(a)*80,70,588)
    }
  }
  foes=foes.filter(f=>f.hp>0)
  updateBlast()
}
function movePlayer(dt){
  const down=(a,b)=>Number(keys.has(a)||keys.has(b))
  let x=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
  let y=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
  if(stick){x=(stick.x-stick.ox)/32;y=(stick.y-stick.oy)/32}
  const speed=dt*173/Math.max(1,Math.hypot(x,y))
  player.x=clamp(player.x+x*speed,22,378)
  player.y=clamp(player.y+y*speed,82,574)
}
function shoot(){
  if(!foes.length)return
  const target=foes.reduce((a,b)=>dist(player,a)<dist(player,b)?a:b)
  player.aim=angle(player,target)
  if(player.gun>0)return
  player.gun=player.interval
  for(let i=-player.spread;i<=player.spread;i++){
    const a=player.aim+i*.22
    shots.push({x:player.x,y:player.y,vx:Math.cos(a)*495,vy:Math.sin(a)*495,hits:new Set()})
  }
}
function chase(f,dt){
  f.flash-=dt
  let speed=f.speed
  if(f.kind==='king'){
    f.charge-=dt
    if(f.charge>.85)f.aim=angle(f,player)
    else if(f.charge>0)speed=0
    else if(f.charge>-.5)speed=610
    else f.charge=3.6
  }else f.aim=angle(f,player)
  f.x=clamp(f.x+Math.cos(f.aim)*speed*dt,f.r,400-f.r)
  f.y=clamp(f.y+Math.sin(f.aim)*speed*dt,54+f.r,600-f.r)
  if(dist(f,player)<f.r+13)damagePlayer()
}
function damagePlayer(){
  if(player.immune<=0){
    player.hp--
    player.immune=1.25
    effects.push({x:player.x,y:player.y-15,text:'-1',life:.7})
  }
}
function fallingCans(dt){
  dropIn-=dt
  if(dropIn<=0){
    drops.push({x:player.x,y:player.y,wait:1.55})
    dropIn=5.4-wave*.55
  }
  for(const can of drops){
    can.wait-=dt
    if(can.wait>0)continue
    if(dist(can,player)<52)damagePlayer()
    effects.push({x:can.x,y:can.y,text:'砰！',life:.42})
  }
  drops=drops.filter(can=>can.wait>0)
}
function tick(dt){
  time+=dt
  comboTime-=dt
  player.gun-=dt
  player.immune-=dt
  player.blast=Math.max(0,player.blast-dt)
  updateBlast()
  movePlayer(dt)
  fallingCans(dt)
  spawnIn-=dt
  if(remaining&&spawnIn<=0){
    const kind=wave>=3&&remaining%5===0?'brute':wave>=2&&remaining%3===0?'bug':'mouse'
    spawn(kind)
    remaining--
    spawnIn=[0,.86,.66,.54,.44,.82][wave]
  }
  shoot()
  for(const s of shots){
    s.x+=s.vx*dt;s.y+=s.vy*dt
    for(const f of foes){
      if(f.hp<=0||s.hits.has(f)||dist(f,s)>f.r+5)continue
      s.hits.add(f)
      hurt(f,player.damage)
      if(s.hits.size>player.pierce)break
    }
  }
  shots=shots.filter(s=>s.hits.size<=player.pierce&&s.x>-5&&s.x<405&&s.y>48&&s.y<605)
  foes=foes.filter(f=>f.hp>0)
  for(const f of foes)chase(f,dt)
  for(const fx of effects){
    fx.life-=dt
    fx.x+=(fx.vx||0)*dt;fx.y+=(fx.vy??(fx.ring?0:-35))*dt
  }
  effects=effects.filter(fx=>fx.life>0)
  if(player.hp<=0)finish(false)
  else if(!remaining&&!foes.length)complete()
}
const ink='#273147'
function box(x,y,w,h,color,r=0){
  ctx.fillStyle=color
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
}
function dot(x,y,r,color,outline=false){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
  if(outline){ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke()}
}
function line(x,y,u,v,color,w){
  ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round'
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
}
function label(text,x,y,size,color='white'){
  ctx.fillStyle=color;ctx.textAlign='center';ctx.font='bold '+size+'px system-ui,sans-serif'
  ctx.fillText(text,x,y)
}
function kitchen(){
  box(0,0,400,600,'#e6c8a0')
  for(let i=0;i<8;i++)for(let j=1;j<12;j++){
    const x=i*50,y=j*50
    box(x+1,y+1,48,48,(i+j)%2?'#fff0cc':'#fae3bc',4)
    dot(x,y,3,'#cfa982')
  }
  // Cupboard fronts along the kitchen wall.
  for(let i=0;i<5;i++){
    const x=i*80
    box(x,48,80,21,'#558c80',3)
    box(x+2,49,76,16,'#86c4aa',3)
    box(x+27,54,26,5,'#365961',3)
  }
  for(const [x,y,a] of [[55,140,.25],[320,493,-.4],[243,175,.75]]){
    ctx.save();ctx.translate(x,y);ctx.rotate(a)
    for(let i=0;i<4;i++)dot(5*i,randomCrumb[i],2+i%2,'#d49b58')
    ctx.restore()
  }
  ctx.save();ctx.translate(200,320);ctx.rotate(-.24);ctx.globalAlpha=.18
  dot(0,8,29,'#d18a49')
  for(let i=-1.5;i<=1.5;i++)dot(i*23,-35+Math.abs(i)*10,10,'#d18a49')
  ctx.restore()
}
const randomCrumb=[0,7,-6,3]
function enemy(f){
  const king=f.kind==='king', bug=f.kind==='bug'
  const color=f.flash>0?'#fff':king?'#a05a94':bug?'#e55537':f.kind==='brute'?'#a86b51':'#89869a'
  const r=f.r
  ctx.save();ctx.translate(f.x,f.y)
  dot(1,5,r+1,'#73492136')
  ctx.rotate(f.aim+Math.PI/2+Math.sin(time*13+f.y*.02)*.11)
  ctx.scale(r/15,r/15)
  if(bug){
    for(let i=-1;i<=1;i++)line(-18,i*10,18,i*10,ink,3)
    dot(0,-11,9,ink)
    dot(0,2,15,color,true)
    line(0,-12,0,16,ink,2)
    for(const x of [-7,7]){dot(x,3,3,ink);dot(x/2,-14,2,'white')}
  }else{
    ctx.beginPath();ctx.moveTo(0,9);ctx.quadraticCurveTo(5,29,-9,22)
    ctx.strokeStyle='#c47570';ctx.lineWidth=3;ctx.stroke()
    for(const x of [-12,12]){dot(x,6,8,color,true);dot(x,6,4,'#ffa29e')}
    dot(0,0,15,color,true)
    dot(0,-10,8,'#ffdfc3')
    dot(0,-17,3.5,ink)
    for(const x of [-6,6]){dot(x,-5,3.6,'white');dot(x,-6,2.6,ink)}
    if(f.kind==='brute')box(-14,0,28,5,'#ae2f30',2)
  }
  ctx.restore()
  if(king){
    label('♛',f.x,f.y+6,26,'#ffe25a')
    box(40,73,320,10,ink,6)
    box(42,75,316*f.hp/f.max,6,'#ee5062',4)
  }else if(f.hp<f.max){
    box(f.x-r,f.y-r-7,r*2,4,ink,2)
    box(f.x-r,f.y-r-7,r*2*f.hp/f.max,4,'#ff7155',2)
  }
}
function draw(){
  kitchen()
  for(const can of drops){
    dot(can.x,can.y,52,'#f333354a')
    ctx.beginPath()
    ctx.arc(can.x,can.y,52,-Math.PI/2,Math.PI*(1.5-2*can.wait/1.55))
    ctx.strokeStyle='#cf3931';ctx.lineWidth=5;ctx.stroke()
    const x=can.x-15,y=can.y-16-can.wait*62
    box(x,y,30,32,ink,5)
    box(x+2,y+2,26,28,'#ffe4a2',4)
    box(x+2,y+6,26,20,'#d74033')
    label('!',can.x,y+23,18)
  }
  for(const f of foes){
    if(f.kind==='king'&&f.charge>0&&f.charge<=.85){
      const x=f.x+305*Math.cos(f.aim), y=f.y+305*Math.sin(f.aim)
      line(f.x,f.y,x,y,'#eb38374a',64)
      line(f.x,f.y,x,y,'#df3a39',3)
    }
  }
  for(const f of foes)enemy(f)
  for(const s of shots){
    line(s.x,s.y,s.x-s.vx*.027,s.y-s.vy*.027,'#0b83a9',9)
    line(s.x,s.y,s.x-s.vx*.023,s.y-s.vy*.023,'#71f6ff',5)
    dot(s.x,s.y,2,'white')
  }
  ctx.save()
  ctx.translate(player.x,player.y)
  dot(0,5,21,'#73492138')
  if(player.immune>0){dot(0,0,30,'#45d4ee70');ctx.globalAlpha=.75+.24*Math.cos(time*25)}
  const img=$('agent')
  if(img.naturalWidth)ctx.drawImage(img,-25,-27+Math.sin(time*9)*1.5,50,50)
  ctx.rotate(player.aim)
  box(13,-7,24,14,ink,5);box(15,-5,19,10,'#17c4ca',3)
  box(30,-6,5,12,'#ff733d',2)
  ctx.restore()
  for(const fx of effects){
    if(fx.ring){
      ctx.beginPath();ctx.arc(fx.x,fx.y,155*(1-fx.life/.38),0,Math.PI*2)
      ctx.strokeStyle='#12bcde';ctx.lineWidth=15*fx.life;ctx.stroke()
    }else if(fx.text){
      ctx.font='bold 16px system-ui,sans-serif'
      const width=ctx.measureText(fx.text).width+20
      box(fx.x-width/2,fx.y-20,width,28,ink,10)
      label(fx.text,fx.x,fx.y,16,'#ffdf77')
    }else dot(fx.x,fx.y,fx.life*13,'#11bace')
  }
  if(stick){
    dot(stick.ox,stick.oy,35,'#10495844')
    const d=Math.max(1,Math.hypot(stick.x-stick.ox,stick.y-stick.oy)/32)
    dot(stick.ox+(stick.x-stick.ox)/d,stick.oy+(stick.y-stick.oy)/d,14,'#11576b99')
  }
  box(0,0,400,49,'#1b4852')
  label('♥ '+player.hp+' / '+player.max,62,32,20,'#ffaba0')
  label('第 '+(wave||1)+' / 5 波',200,31,18,'#ffe27b')
  label('击退 '+kills,337,31,17)
}
function pointer(e){
  const rect=canvas.getBoundingClientRect()
  return {x:(e.clientX-rect.left)*400/rect.width,y:(e.clientY-rect.top)*600/rect.height}
}
canvas.onpointerdown=e=>{
  if(mode!=='play'||stick)return
  const {x,y}=pointer(e)
  stick={x,y,ox:x,oy:y,id:e.pointerId}
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
  if(stick?.id===e.pointerId)Object.assign(stick,pointer(e))
}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
  if(stick?.id===e.pointerId)stick=null
}
window.onkeydown=e=>{
  if(e.code==='Escape'&&!e.repeat)pause()
  if(mode!=='play')return
  if(e.code==='Space'){
    e.preventDefault()
    if(!e.repeat)blast()
  }else{
    if(e.code.startsWith('Arrow'))e.preventDefault()
    keys.add(e.code)
  }
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>{if(mode==='play')pause()}
document.onvisibilitychange=()=>{if(document.hidden&&mode==='play')pause()}
$('start').onclick=begin
$('pause').onclick=pause
$('blast').onclick=blast
reset()
let last=performance.now(), drawnMode
function frame(now){
  let dt=Math.min(.08,(now-last)/1000)
  last=now
  while(dt>0&&mode==='play'){
    const step=Math.min(dt,1/60)
    tick(step)
    dt-=step
  }
  if(mode==='play'||drawnMode!==mode){
    draw()
    drawnMode=mode
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
