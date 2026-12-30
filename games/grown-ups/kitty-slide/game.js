const $=id=>document.getElementById(id)
const board=$('board'), dialog=document.querySelector('dialog')
const keyBadge=`<svg viewBox="0 0 64 64" role="img" aria-label="钥匙">
  <circle cx="32" cy="32" r="30" fill="#b52555" stroke="#fff9e7" stroke-width="3"/>
  <g transform="rotate(45 32 32)" stroke="#632538" stroke-width="2.5" stroke-linejoin="round">
    <path fill="#ffdf4c" d="M27 31a13 13 0 1 1 10 0v6h6v7h-6v3h6v7H27Z"/>
    <circle cx="32" cy="18" r="5" fill="#b52555"/>
    <path d="M23 18q0-6 6-8m1 23v17" stroke="#fff9c5" fill="none" stroke-linecap="round"/>
  </g>
</svg>`
let mode='normal', terrain, dirs, pending
const recordId=(i,m)=>m==='normal'?i:'hard-'+i
const names={C:['草莓猫'],V:['兔兔','熊猫'],H:['睡睡熊','奶油熊'],S:['团子','小鸡']}
let level, model, pos, historyMoves, tiles, drag, demo
let records={}
try{records=JSON.parse(localStorage.getItem('strawberry-best'))||{}}catch{}
function tip(text){$('message').textContent=text}
function clear(){
  board.querySelectorAll('.arrow').forEach(el=>el.remove())
  for(const tile of tiles)tile.classList.remove('active','suggest','moving')
  drag=null
}
function place(i,dx=0,dy=0){
  const [w,h]=model.pieces[i]
  tiles[i].style.transform='translate('+((pos[i]%model.cols+dx)*100/w)+'%,'+((Math.floor(pos[i]/model.cols)+dy)*100/h)+'%)'
}
function refresh(){
  clear()
  tiles.forEach((_,i)=>place(i))
  $('score').textContent=demo?'通关演示':(mode==='hard'?'困难':'普通')+' · '+historyMoves.length+' 步'
  let left=0
  for(const badge of board.querySelectorAll('.key')){
    badge.hidden=!!(model.collected(pos)&model.cells[badge.dataset.cell])
    const cell=Number(badge.dataset.cell)
    const covered=model.pieces.some(([w,h],i)=>{
      const x=cell%model.cols-pos[i]%model.cols
      const y=Math.floor(cell/model.cols)-Math.floor(pos[i]/model.cols)
      return x>=0&&x<w&&y>=0&&y<h
    })
    badge.classList.toggle('covered',covered)
    if(!badge.hidden)left++
  }
  document.querySelector('.exit').textContent=left?'还差 '+left+' 把钥匙':'▼　回 家　▼'
  $('undo').disabled=!historyMoves.length
  tip([left?'橘猫碰钥匙开门':'送橘猫到出口',terrain.ice?.length?'碰到冰面会滑到遇阻':''].filter(Boolean).join(' · '))
}
function loadLevel(n){
  level=n
  const stage=stages[n]
  const {title,shapes,start}=stage
  terrain=stage[mode]
  $('stage').textContent=(n+1)+' · '+title
  model=puzzle(shapes,{...stage,...terrain})
  const {cols,rows,exit}=model
  dirs={[-cols]:'↑',[cols]:'↓','-1':'←',1:'→'}
  board.style.aspectRatio=cols+'/'+rows
  board.style.backgroundSize=100/cols+'% '+100/rows+'%'
  const gate=document.querySelector('.exit')
  gate.style.left=(exit+1)*100/cols+'%'
  gate.style.width=190/cols+'%'
  gate.style.transform='translateX(-50%)'
  const markers=[]
  for(const [type,spots] of [['wall',stage.walls],['ice',terrain.ice],['key',terrain.keys]]){
    for(const cell of spots||[]){
      const mark=document.createElement('span')
      mark.className='marker '+type
      mark.dataset.cell=cell
      mark.style.cssText='width:'+100/cols+'%;height:'+100/rows+'%;left:'+cell%cols*100/cols+'%;top:'+Math.floor(cell/cols)*100/rows+'%'
      mark.innerHTML=type==='wall'?'<i>✿</i>':type==='ice'?'<i>❄</i>':keyBadge
      markers.push(mark)
    }
  }
  pos=start.slice()
  historyMoves=[]
  const counts={C:0,V:0,H:0,S:0}
  tiles=model.pieces.map(([w,h],i)=>{
    const tile=document.createElement('button')
    const kind=shapes[i],variant=counts[kind]++
    tile.className='tile'
    tile.style.width=w*100/cols+'%'
    tile.style.height=h*100/rows+'%'
    tile.innerHTML=pet(kind,variant)
    tile.setAttribute('aria-label',names[kind][variant%2])
    tile.onpointerdown=e=>startDrag(e,i)
    tile.onkeydown=e=>{
      const d={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}[e.key]
      if(d&&!drag){
        e.preventDefault()
        if(legal(i,d))move(i,d)
      }
    }
    tile.onclick=e=>{if(e.detail===0&&!drag)select(i)}
    return tile
  })
  board.replaceChildren(...markers,...tiles)
  refresh()
}
function legal(i,d){return model.moves(pos).some(([j,v])=>i===j&&d===v)}
function move(i,d,count=1){
  const before=pos
  for(let k=0;k<count;){
    const action=model.moves(pos).find(([j,v])=>j===i&&d===v)
    if(!action)break
    historyMoves.push(pos)
    k+=(action[2]-pos[i])/d
    pos=model.apply(pos,action)
    if(model.won(pos))break
  }
  if(pos!==before)kittyAudio.slide()
  refresh()
  if(model.won(pos))win()
}
function arrow(i,d){
  const [w,h]=model.pieces[i]
  const x=pos[i]%model.cols+(d===1?w+.5:d===-1?-.5:w/2)
  const y=Math.floor(pos[i]/model.cols)+(d===model.cols?h+.5:d===-model.cols?-.5:h/2)
  const button=document.createElement('button')
  button.className='arrow'
  button.textContent=dirs[d]
  button.style.left=x*100/model.cols+'%'
  button.style.top=y*100/model.rows+'%'
  button.onclick=()=>{if(!drag)move(i,d)}
  board.append(button)
}
function select(i){
  clear()
  const opts=model.moves(pos).filter(([j])=>i===j)
  tiles[i].classList.add('suggest')
  for(const [,d] of opts)arrow(i,d)
  tip(opts.length?'点箭头移动，也可以直接拖动':'这里挤不动啦，先挪开旁边的小伙伴')
}
function startDrag(e,i){
  if(demo||drag||e.button!==0)return
  clear()
  tiles[i].classList.add('active')
  tiles[i].setPointerCapture(e.pointerId)
  drag={id:e.pointerId,i,x:e.clientX,y:e.clientY,cell:board.getBoundingClientRect().width/model.cols,axis:null,offset:0}
}
board.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return
  const dx=(e.clientX-drag.x)/drag.cell,dy=(e.clientY-drag.y)/drag.cell
  const {i}=drag
  if(!drag.axis){
    if(Math.max(Math.abs(dx),Math.abs(dy))<.09)return
    drag.axis=Math.abs(dx)>Math.abs(dy)?1:model.cols
  }
  const val=drag.axis===1?dx:dy
  const d=drag.axis*Math.sign(val)
  let preview=pos,limit=0
  while(d){
    const action=model.moves(preview).find(([j,v])=>j===i&&d===v)
    if(!action)break
    preview=model.apply(preview,action)
    limit=(preview[i]-pos[i])/d
    if(model.won(preview))break
  }
  drag.offset=Math.sign(val)*Math.min(limit,Math.abs(val))
  place(i,drag.axis===1?drag.offset:0,drag.axis===model.cols?drag.offset:0)
}
board.onpointerup=e=>{
  if(!drag||e.pointerId!==drag.id)return
  const {i,offset,axis}=drag
  const count=Math.floor(Math.abs(offset)+.65)
  if(count)move(i,axis*Math.sign(offset),count)
  else{place(i);select(i)}
}
board.onlostpointercapture=board.onpointercancel=e=>{
  if(drag?.id===e.pointerId)refresh()
}
const speeds=[1,2,4]
let speed=0
function schedule(delay){
  clearTimeout(demo.timer)
  demo.timer=setTimeout(playMove,delay)
}
function playMove(){
  if(!demo||demo.paused)return
  if(model.won(pos))return stopDemo()
  const action=demo.moves[demo.index++]
  if(!action)return stopDemo()
  pos=model.apply(pos,action)
  kittyAudio.slide(true)
  refresh()
  tiles[action[0]].classList.add('moving')
  const done=model.won(pos)
  tip(done?'到家啦！马上回到你的棋盘':'正在演示 · 可以随时返回')
  schedule(done?1400:760/speeds[speed])
}
function pauseDemo(){
  if(!demo)return
  demo.paused=!demo.paused
  $('pause').textContent=demo.paused?'继续':'暂停'
  if(demo.paused){
    clearTimeout(demo.timer)
    tip('演示已暂停')
  }else playMove()
}
function stopDemo(){
  if(!demo)return
  clearTimeout(demo.timer)
  pos=demo.saved
  demo=null
  board.inert=false
  $('choose').disabled=false
  $('actions').hidden=false
  $('playback').hidden=true
  refresh()
  tip('已回到你的棋盘')
}
$('hint').onclick=()=>{
  if(demo)return
  const moves=model.decode(stages[level].start,terrain.route)
  demo={saved:pos,index:0,moves,paused:false}
  pos=stages[level].start.slice()
  board.inert=true
  $('choose').disabled=true
  $('actions').hidden=true
  $('playback').hidden=false
  $('pause').textContent='暂停'
  refresh()
  tip('从开局开始演示，结束后恢复你的棋盘')
  schedule(1100)
}
$('pause').onclick=pauseDemo
$('speed').onclick=()=>{
  speed=(speed+1)%speeds.length
  $('speed').textContent=speeds[speed]+'× 速度'
}
$('stop').onclick=stopDemo
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&demo&&!demo.paused)pauseDemo()
})
document.addEventListener('keydown',event=>{
  if(demo&&event.key==='Escape')stopDemo()
})
$('undo').onclick=()=>{
  if(!historyMoves.length)return
  pos=historyMoves.pop()
  kittyAudio.slide()
  refresh()
}
$('redo').onclick=()=>loadLevel(level)
function show(title,label,action){
  $('title').textContent=title
  $('close').textContent=label
  $('close').onclick=()=>{dialog.close();action?.()}
  if(!dialog.open)dialog.showModal()
}
function listLevels(){
  const details=$('details')
  details.innerHTML='<div class="modes"><button>普通</button><button>困难</button></div>'
  details.querySelectorAll('button').forEach((button,i)=>{
    const value=i?'hard':'normal'
    button.setAttribute('aria-pressed',String(value===pending))
    button.onclick=()=>{pending=value;listLevels()}
  })
  const note=document.createElement('div')
  note.textContent=pending==='hard'?'棋盘相同，橘猫要多拿钥匙才能回家':'有钥匙的关卡，要先让橘猫拿齐钥匙'
  details.append(note)
  for(const group of new Set(stages.map(s=>s.group))){
    const heading=document.createElement('div')
    heading.className='group'
    heading.textContent=group+(group==='开发中'?' · 可试玩':'')
    details.append(heading)
    for(const stage of stages.filter(s=>s.group===group)){
      const {id,title,cols=4,rows=5}=stage
      const button=document.createElement('button')
      const keys=stage[pending].keys?.length||0
      const goal=keys?'🔑 × '+keys:'直接回家'
      button.innerHTML=(id+1)+' · '+title+'<small>'+cols+' × '+rows+' · '+goal+(records[recordId(id,pending)]?'　✓':'')+'</small>'
      button.onclick=()=>{dialog.close();mode=pending;loadLevel(id)}
      details.append(button)
    }
  }
}
function choose(){
  refresh()
  pending=mode
  listLevels()
  show('选一关玩玩','返回棋盘',()=>{if(model.won(pos))loadLevel(level)})
  dialog.scrollTop=0
}
$('choose').onclick=choose
function win(){
  const steps=historyMoves.length
  const id=recordId(level,mode)
  records[id]=Math.min(records[id]||Infinity,steps)
  try{localStorage.setItem('strawberry-best',JSON.stringify(records))}catch{}
  $('details').innerHTML=pet('C',0)+'<div>小伙伴们都来庆祝啦！</div><button id="again">再玩一次</button><button id="menu">选关</button>'
  $('again').onclick=()=>{dialog.close();loadLevel(level)}
  $('menu').onclick=choose
  const last=level===stages.length-1
  show('草莓猫到家啦！',last?'查看关卡':'下一关',last?choose:()=>loadLevel(level+1))
}
dialog.oncancel=()=>{
  if(model.won(pos))loadLevel(level)
}
loadLevel(0)
choose()
