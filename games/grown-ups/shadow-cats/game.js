const $=id=>document.getElementById(id)
const dialog=document.querySelector('dialog')
const lands=[...document.querySelectorAll('.land')]
const buttons=[...document.querySelectorAll('[data-dir]')]
const arrows={L:'←',R:'→',U:'↑',D:'↓'}
const opposite={L:'R',R:'L',D:'D',U:'U'}
const groups=['初识镜像','借墙停步','跨界开门','双向机关']
const groupOf=i=>i<3?0:i<8?1:i<12?2:3
let index,model,state,trail,swipe,demo,flash,rate=1
let solved=[]
try{
  const saved=JSON.parse(localStorage.getItem('shadow-cats-v1'))
  if(Array.isArray(saved))solved=saved
}catch{}
function help(){
  if(index===0)return '向右滑动或点 → ，让两只猫同时到家'
  if(index===1)return '白猫跟着箭头走，黑猫左右相反、上下相同'
  if(index===2)return '让一只猫靠墙停下，另一只继续走'
  if(index>=8)return '踩下红色 ♥，另一边的门就会一直开着'
  return '可以借墙停步 · 两只猫要同时站在小屋里'
}
function load(n){
  index=n
  model=twinBoard(worlds[n])
  state=model.start
  trail=[]
  swipe=null
  $('name').textContent=(n+1)+' · '+worlds[n].title
  lands.forEach((land,i)=>{
    land.innerHTML=Array.from(model.maps[i],(cell,k)=>{
      const art=cell==='#'?hedge(i,k):cell==='H'?cottage(i):
        cell==='*'?'<span class="switch">♥</span>':cell==='|'?'<span class="door">♥</span>':''
      return '<div class="cell '+(art?'':'empty')+'">'+art+'</div>'
    }).join('')+'<div class="cat">'+kitten(i)+'</div>'
  })
  paint(help())
}
function paint(message){
  lands.forEach((land,i)=>{
    const pos=state.cats[i],home=pos===model.home[i]
    const cat=land.querySelector('.cat')
    cat.style.transform='translate('+pos%model.width*100+'%,'+Math.floor(pos/model.width)*100+'%)'
    cat.classList.toggle('home',home)
    land.children[model.home[i]].classList.toggle('arrived',home)
    for(const marker of land.querySelectorAll('.switch,.door')){
      const gate=marker.classList.contains('door')?i:1-i
      const open=!!(state.open&(1<<gate))
      marker.classList.toggle('open',open)
      marker.textContent=open?'✓':'♥'
    }
  })
  $('count').textContent=demo?'通关演示':(index+1)+' / '+worlds.length
  $('undo').disabled=!trail.length
  $('tip').textContent=message
}
function highlight(dir){
  clearTimeout(flash)
  for(const b of buttons)b.classList.toggle('press',b.dataset.dir===dir)
  flash=setTimeout(()=>buttons.forEach(b=>b.classList.remove('press')),200)
}
function move(dir){
  if(dialog.open||demo)return
  const next=model.step(state,dir)
  highlight(dir)
  if(next===state){$('tip').textContent='两边都被挡住了，换个方向吧';return}
  const prev=state
  trail.push(prev)
  state=next
  let message=help()
  if(index!==2&&state.cats.some((p,i)=>p===model.home[i]))message='一只到家啦！再移动它也会跟着走'
  if(state.open!==prev.open)message='♥ 门打开了！离开按钮也没关系'
  paint(message)
  if(model.won(state))finish()
}
function modal(title,text,action){
  $('close').textContent=text
  $('close').onclick=()=>{dialog.close();action?.()}
  dialog.querySelector('h2').textContent=title
  dialog.showModal()
}
function choose(){
  const content=$('content')
  content.replaceChildren()
  groups.forEach((name,g)=>{
    const section=document.createElement('div'),title=document.createElement('p')
    title.textContent=name
    content.append(title,section)
    worlds.forEach((level,i)=>{
      if(groupOf(i)!==g)return
      const b=document.createElement('button')
      b.textContent=(i+1)+(solved.includes(i)?' ✓':'')
      b.title=level.title
      b.classList.toggle('current',i===index)
      b.classList.toggle('solved',solved.includes(i))
      b.onclick=()=>{dialog.close();load(i)}
      section.append(b)
    })
  })
  modal('选一关 · '+solved.length+' / '+worlds.length,'返回棋盘',()=>{if(model.won(state))load(index)})
}
function finish(){
  if(!solved.includes(index)){
    solved.push(index)
    try{localStorage.setItem('shadow-cats-v1',JSON.stringify(solved))}catch{}
  }
  const last=index===worlds.length-1
  $('content').innerHTML=reunionArt()+'<p>'+worlds[index].title+' · 两只猫都到家啦</p><div style="grid-template-columns:1fr 1fr"><button id="again">再玩一次</button><button id="list">选关</button></div>'
  $('again').onclick=()=>{dialog.close();load(index)}
  $('list').onclick=()=>{dialog.close();choose()}
  modal(solved.length===worlds.length?'十五关全部完成！':'日月团圆',last?'查看关卡':'下一关',last?choose:()=>load(index+1))
}
dialog.oncancel=()=>{if(model.won(state))load(index)}
$('choose').onclick=choose
$('undo').onclick=()=>{if(trail.length){state=trail.pop();paint(help())}}
$('restart').onclick=()=>load(index)
function schedule(ms){
  demo.timer=setTimeout(()=>{
    if(model.won(state))return stop()
    const dir=worlds[index].route[demo.cursor++]
    if(!dir)return stop()
    state=model.step(state,dir)
    highlight(dir)
    paint(model.won(state)?'同时到家！即将返回你的棋盘':'白猫 '+arrows[dir]+'　黑猫 '+arrows[opposite[dir]])
    schedule(model.won(state)?1250:780/rate)
  },ms)
}
function controls(playing){
  $('actions').hidden=playing
  $('playback').hidden=!playing
  $('choose').disabled=playing
  buttons.forEach(b=>b.disabled=playing)
}
function stop(){
  if(!demo)return
  clearTimeout(demo.timer)
  state=demo.saved
  demo=null
  controls(false)
  paint('已回到你的棋盘')
}
$('demo').onclick=()=>{
  demo={saved:state,cursor:0,paused:false}
  state=model.start
  swipe=null
  controls(true)
  $('pause').textContent='暂停'
  paint('从开局演示，结束后自动返回')
  schedule(900)
}
$('stop').onclick=stop
$('pause').onclick=()=>{
  demo.paused=!demo.paused
  $('pause').textContent=demo.paused?'继续':'暂停'
  if(demo.paused)clearTimeout(demo.timer)
  else schedule(80)
}
$('speed').onclick=()=>{
  rate=rate===4?1:rate*2
  $('speed').textContent=rate+'× 速度'
}
document.onvisibilitychange=()=>{if(document.hidden&&demo&&!demo.paused)$('pause').click()}
for(const button of buttons)button.onclick=()=>move(button.dataset.dir)
document.onkeydown=e=>{
  if(dialog.open)return
  if(demo&&e.key==='Escape')stop()
  const dir={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',KeyW:'U',KeyS:'D',KeyA:'L',KeyD:'R'}[e.code]
  if(dir){e.preventDefault();if(!e.repeat)move(dir)}
}
$('pair').onpointerdown=e=>{
  if(demo||!e.isPrimary||e.button!==0)return
  swipe={x:e.clientX,y:e.clientY,id:e.pointerId}
  $('pair').setPointerCapture(e.pointerId)
}
$('pair').onpointerup=e=>{
  if(swipe?.id!==e.pointerId)return
  const x=e.clientX-swipe.x,y=e.clientY-swipe.y
  swipe=null
  if(Math.max(Math.abs(x),Math.abs(y))<15)return
  move(Math.abs(x)>Math.abs(y)?(x>0?'R':'L'):(y>0?'D':'U'))
}
$('pair').onpointercancel=()=>{swipe=null}
const first=worlds.findIndex((_,i)=>!solved.includes(i))
load(first<0?0:first)
