const $=id=>document.getElementById(id)
const narrow=matchMedia('(max-aspect-ratio:1/1)')
const quiet=matchMedia('(prefers-reduced-motion:reduce)')
const stage=$('stage')
const toysByRoom=collections.map((items,r)=>items.map(([name,parts,particle,msg],i)=>{
 const [x,y]=[...layouts[r],...floors[r]][i]
 return {name,parts,particle,msg,r,i,x,y,homeX:x,homeY:y,count:0,vx:0,vy:0}
}))
let current=0,night=false,sound=true,audio,dash,go,returnHome
let catX=365,catY=564,camera=0,gesture
function select(r){
 clearTimeout(dash)
 clearTimeout(returnHome)
 current=r
 camera=600*(narrow.matches?r:Math.min(r,2))
 $('world').style.transform='translateX('+(-camera)+'px)'
 hop(r*600+365,564)
 update(hint())
}
function hint(){
 if(toysByRoom.every(row=>row.every(t=>t.count)))return '全屋拆家大王！摸摸猫咪再疯跑！'
 if(toysByRoom[current].every(t=>t.count))return '拆家成功！去别的房间看看！'
 return '划玩具踢飞它，划空地换房间！'
}
function update(msg){
 Array.from($('rooms').children).forEach((button,r)=>{
  button.setAttribute('aria-pressed',current===r)
  const count=toysByRoom[r].filter(t=>t.count).length
  button.lastChild.textContent=count===15?'★':count+'/15'
 })
 $('prompt').textContent=msg
 $('paws').innerHTML=toysByRoom[current].map(({count,i})=>`<svg viewBox="0 0 40 36">${paw(count?colors[i%6]:'#e3cdb0')}</svg>`).join('')
}
function zoomies(){
 clearTimeout(dash)
 voice(8)
 burst(catX,catY-50,heart)
 const targets=toysByRoom[current].map(t=>({t,priority:t.count+Math.random()}))
  .sort((a,b)=>a.priority-b.priority).slice(0,3)
 function run(){
  kick(targets.shift().t,0,0,true)
  if(targets.length)dash=setTimeout(run,650)
 }
 run()
}
function voice(i){
 if(!sound || !window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 const chirp=(freq,end,delay,length,type='sine')=>{
  const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain()
  o.type=type
  o.frequency.setValueAtTime(freq,t)
  o.frequency.exponentialRampToValueAtTime(end,t+length)
  g.gain.setValueAtTime(.0001,t)
  g.gain.exponentialRampToValueAtTime(.075,t+.016)
  g.gain.exponentialRampToValueAtTime(.0001,t+length)
  o.connect(g).connect(audio.destination)
  o.start(t);o.stop(t+length)
 }
 if(i===8){chirp(435,810,0,.12,'triangle');chirp(810,370,.09,.38,'triangle');return}
 const pitch=[230,330,500,620,265,850,430,740][i]
 for(let j=0;j<[4,3,2,2,6,4,5,2][i];j++)chirp(pitch*(1+j*.08),i===7?390:pitch*.44,.12+j*.068,i===7?.25:.14,i%2?'triangle':'sine')
}
function icon(){
 $('sound').setAttribute('aria-pressed',sound)
 $('sound').innerHTML='<svg viewBox="0 0 40 40" stroke="#603932" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+path('M4 14H11L21 6V34L11 26H4Z',ginger)+path(sound?'M26 14q6 6 0 12M31 9q10 11 0 22':'M27 14l10 12M37 14L27 26')+'</svg>'
}
function hop(x,y){
 const el=$('cat'),dx=catX-x,dy=catY-y
 catX=x;catY=y
 el.setAttribute('transform',`translate(${x} ${y})`)
 if(!quiet.matches){
  el.animate([{transform:`translate(${x+dx}px,${y+dy}px)`},{transform:`translate(${x+dx*.45}px,${y+dy*.45-67}px)`},{transform:`translate(${x}px,${y}px)`}],{duration:255,easing:'ease-out'})
  $('swat').animate([{transform:'none'},{transform:'translate(12px,-47px)'},{transform:'none'}],460)
 }
 $('openEyes').setAttribute('visibility','hidden')
 $('smileEyes').setAttribute('visibility','visible')
 clearTimeout(go)
 go=setTimeout(()=>{
  $('openEyes').setAttribute('visibility','visible')
  $('smileEyes').setAttribute('visibility','hidden')
 },530)
}
function burst(x,y,shape){
 if(quiet.matches)return
 for(let j=0;j<12;j++){
  const a=j*2.4,d=55+Math.random()*91
  $('fx').insertAdjacentHTML('beforeend','<g>'+at(0,0,j%3?shape:dot(0,0,9,colors[j%6]),.75)+'</g>')
  const node=$('fx').lastChild
  node.animate([{transform:`translate(${x}px,${y}px) scale(.3)`},{transform:`translate(${x+d*Math.cos(a)}px,${y-55+d*Math.sin(a)}px) rotate(100deg)`,opacity:1,offset:.68},{transform:`translate(${x+d*Math.cos(a)}px,${y+d*Math.sin(a)}px) rotate(155deg)`,opacity:0}],720).onfinish=()=>node.remove()
 }
}

function render(t){
 const {parts,count,r,i}=t
 const pieces=parts.map(([art,x,y,a=0],j)=>{
  if(!count)return at(x,y,art,1,a)
  // Separate stacks, squash soft objects and crack fragile ones.
  const tilt=(count%2?1:-1)*(57+27*j)
  if(parts.length>1)return at((j-(parts.length-1)/2)*Math.min(54,120/parts.length),j%2?17:-16,art,.8,tilt)
  if([[10],[3,4,14],[2,13],[0,1,11,13]][r].includes(i)){
   const id='split'+r+'-'+i
   return '<defs><clipPath id="'+id+'a"><path d="M-90-90H5L-10-12L9 5L-8 90H-90Z"/></clipPath><clipPath id="'+id+'b"><path d="M5-90H90V90H-8L9 5L-10-12Z"/></clipPath></defs>'+
    at(-15,-9,'<g clip-path="url(#'+id+'a)">'+art+'</g>',.94,-16)+at(15,12,'<g clip-path="url(#'+id+'b)">'+art+'</g>',.94,26)
  }
  return at(0,0,art,1,tilt)
 }).join('')
 const scale=!count&&parts.length>3?.72:.82
 t.el.innerHTML='<circle class="ring" r="62" fill="transparent" stroke="none"/>'+
  flat(oval(0,47,51,9,'#58352131'))+at(0,0,pieces,scale)+
  (count?'':'<g class="twinkle">'+at(45,-43,star,.82)+'</g>')
 position(t)
}
function position(t){
 t.el.setAttribute('transform',`translate(${600*t.r+t.x} ${t.y})`)
}
function impact(t){
 const {r,i,x,y,particle}=t
 t.count++
 t.travel=0
 const dye=r===2?colors[(i+t.count)%6]:r===1?[milk,honey,rose,ginger][i%4]:'#b4745144'
 const mess=$('mess'+r)
 const crumbs=many(5,j=>at(57*Math.cos(j*5),39*Math.sin(j*4),particle,.34,j*49))
 mess.insertAdjacentHTML('beforeend','<g>'+at(x,y,flat(oval(0,17,46,14,dye))+crumbs)+'</g>')
 if(mess.childElementCount>22)mess.firstChild.remove()
 render(t)
 burst(600*r+x,y,at(0,0,particle,.55))
 if(!quiet.matches)t.el.lastElementChild.animate([{transform:'scale(.45)'},{transform:'scale(1.2)'},{transform:'scale(.82)'}],280)
}
// Fixed steps keep rebound distances consistent on slow touch screens.
let animation,lastFrame
function tick(now){
 const steps=Math.min(12,Math.max(1,Math.round((now-lastFrame)*.12)))
 lastFrame=now
 let active=false
 for(let j=0;j<steps;j++)active=simulate()||active
 animation=active?requestAnimationFrame(tick):null
}
function simulate(){
 let active=false
 for(const row of toysByRoom){
  for(const t of row){
   if(!t.vx&&!t.vy)continue
   active=true
   t.travel++
   t.x+=t.vx/120
   t.y+=t.vy/120
   if(t.x<62||t.x>538){
    t.x=Math.max(62,Math.min(538,t.x))
    t.vx*=-.72
   }
   if(t.y>775||t.y<66){
    t.y=Math.max(66,Math.min(775,t.y))
    t.vy*=-.7
   }
   // A falling toy lands on the floor, then slides to a stop.
   if(t.y<471){
    t.vy+=13
    if(Math.hypot(t.vx,t.vy)<95)t.vx=t.x<300?180:-180
   }
   t.vx*=.981
   t.vy*=.981
   for(const other of row){
    if(other===t)continue
    const dx=other.x-t.x,dy=other.y-t.y,d=Math.hypot(dx,dy)||1
    if(d>99)continue
    const speed=((t.vx-other.vx)*dx+(t.vy-other.vy)*dy)/d
    if(speed<=0)continue
    if(speed>360&&!other.count){
     impact(other)
     update(row.every(item=>item.count)?hint():'连环撞！'+other.msg)
    }
    if(!other.count){
     t.vx-=1.5*speed*dx/d
     t.vy-=1.5*speed*dy/d
     continue
    }
    const impulse=speed*.84/d
    if(!other.vx&&!other.vy)other.travel=0
    other.vx+=impulse*dx;other.vy+=impulse*dy
    t.vx-=impulse*dx;t.vy-=impulse*dy
   }
   if(t.travel>360||t.y>=471&&Math.hypot(t.vx,t.vy)<24){
    t.y=Math.max(t.y,471)
    t.vx=t.vy=0
    settle(t,row)
   }
   position(t)
  }
 }
 return active
}
// Reserve a paw-sized gap around resting toys and the cat's landing spot.
function settle(t,row){
 const free=(x,y)=>Math.hypot(x-365,y-564)>120&&
  row.every(other=>other===t||Math.hypot(x-other.x,y-other.y)>99)
 if(free(t.x,t.y))return
 let best=Infinity
 const {x,y}=t
 for(let u=62;u<=538;u+=14){
  for(let v=474;v<=775;v+=14){
   const d=(x-u)**2+(y-v)**2
   if(d<best&&free(u,v)){
    best=d
    t.x=u;t.y=v
   }
  }
 }
 if(!quiet.matches&&best<Infinity){
  const move=(a,b)=>({transform:`translate(${600*t.r+a}px,${b}px)`})
  t.el.animate([move(x,y),move(t.x,t.y)],{duration:190,easing:'ease-out'})
 }
}
function kick(t,dx=0,dy=0,running=false){
 if(!running)clearTimeout(dash)
 clearTimeout(returnHome)
 current=t.r
 const x=t.x+current*600,y=t.y,toward=t.x<300?1:-1
 hop(x+101*toward,Math.min(758,y+64))
 returnHome=setTimeout(()=>hop(600*current+365,564),810)
 voice(t.i%8)
 const speed=Math.hypot(dx,dy)
 if(speed>18){
  const force=Math.min(1550,680+speed*4)
  t.vx=dx/speed*force
  t.vy=dy/speed*force
 }else{
  t.vx=toward*(670+Math.random()*390)
  t.vy=y<450?385:y>640?-540:470
 }
 impact(t)
 const prize=t.parts[0][0]
 $('loot').innerHTML=running||t.count>1?at(2,40,prize,.48,toward*18):''
 const tracks=$('tracks')
 tracks.innerHTML=many(5,j=>at(x+toward*24*j,y+j*29,paw(current===2?colors[j]:'#86492f77'),.79,j*25))
 const done=toysByRoom[current].every(item=>item.count)
 update(done?hint():running?'喵！这个也归我啦！':t.msg)
 if(done&&t.count===1)burst(current*600+300,400,heart)
 if(quiet.matches){
  for(let i=0;i<420&&simulate();i++){}
 }else if(!animation){
  lastFrame=performance.now()
  animation=requestAnimationFrame(tick)
 }
}


function layout(){
 stage.firstElementChild.setAttribute('viewBox','0 0 '+(narrow.matches?600:1200)+' 840')
 select(current)
}
stage.innerHTML=`<svg stroke="${cocoa}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
 <g id="world">
 ${many(4,r=>`<svg x="${r*600}" width="600" height="840">
  <g id="scene${r}">${scenes[r](night)}</g><g id="mess${r}" pointer-events="none"></g>
 </svg>`)}
 <g id="tracks" pointer-events="none"></g>
 <rect id="window" role="button" tabindex="0" aria-label="切换白天和夜晚" x="310" y="50" width="254" height="140" fill="transparent" cursor="pointer"/>
 <g id="targets"></g>
 <g id="cat" role="button" aria-label="摸摸猫咪，让它疯跑" tabindex="0" transform="translate(365 564)">
 ${flat(oval(0,69,70,13,'#99522442'))}
 <circle class="ring" r="70" fill="transparent" stroke="none"/>
 <g id="jump">${catArt}<g id="loot" pointer-events="none"></g></g></g>
 <g id="fx" pointer-events="none"></g></g></svg>`
rooms.forEach((name,r)=>{
 const button=document.createElement('button')
 const art=[bear,cake,palette,moon][r]
 button.innerHTML='<svg viewBox="-70 -70 140 140" stroke="'+cocoa+'" stroke-width="5">'+art+'</svg>'+name+'<small></small>'
 button.onclick=()=>{select(r);voice(8)}
 $('rooms').append(button)
 for(const t of toysByRoom[r]){
  const el=document.createElementNS('http://www.w3.org/2000/svg','g')
  t.el=el
  el.dataset.toy=t.i
  el.dataset.room=r
  el.setAttribute('aria-label',t.name)
  el.setAttribute('role','button')
  el.setAttribute('tabindex','0')
  el.onfocus=()=>{if(current!==r)select(r)}
  $('targets').append(el)
  render(t)
 }
})
function activate(el,dx=0,dy=0){
 if(el.id==='cat')zoomies()
 else if(el.id==='window'){
  night=!night
  $('scene0').innerHTML=playroom(night)
  burst(439,118,star)
  voice(6)
  update(night?'月亮出来啦！':'太阳公公早！')
 }else kick(toysByRoom[el.dataset.room][el.dataset.toy],dx,dy)
}
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 stage.setPointerCapture(e.pointerId)
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,el:e.target.closest('[role="button"]')}
}
stage.onpointercancel=()=>gesture=null
stage.onpointerup=e=>{
 if(gesture?.id!==e.pointerId)return
 const {x,y,el}=gesture
 gesture=null
 const scale=840/stage.clientHeight,dx=(e.clientX-x)*scale,dy=(e.clientY-y)*scale
 if(el?.hasAttribute('data-toy'))activate(el,dx,dy)
 else if(Math.abs(dx)>48)select(Math.max(0,Math.min(3,current-Math.sign(dx))))
 else if(el)activate(el)
}
stage.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  select(Math.max(0,Math.min(3,current+(e.key==='ArrowLeft'?-1:1))))
 }else if(e.key==='Enter'||e.key===' '){
  e.preventDefault()
  activate(e.target)
 }
}
stage.oncontextmenu=e=>e.preventDefault()
$('reset').onclick=()=>{
 for(const t of toysByRoom[current]){
  Object.assign(t,{x:t.homeX,y:t.homeY,count:0,vx:0,vy:0})
  render(t)
 }
 $('mess'+current).replaceChildren()
 $('tracks').replaceChildren()
 $('loot').replaceChildren()
 select(current)
 voice(8)
}
$('sound').onclick=()=>{sound=!sound;icon();if(sound)voice(8)}
narrow.addEventListener('change',layout)
icon()
layout()
