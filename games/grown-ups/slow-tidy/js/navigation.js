"use strict";

function showLibrary(){
  for(const f of flights.values())f.cancel()
  flights.clear()
  $('main').hidden=true
  $('#library').hidden=false
  $('#playMode').textContent=save.hard?'困难模式':'普通模式'
  $('#chapters').innerHTML=[...chapters].map(([name,ids])=>
  '<section><h2>'+name+'</h2>'+ids.map(i=>{
    const {cover:[a,b,bg],subtitle}=levels[i],game=save.games[gameKey(i)]
    const progress=game && game.moves.length > (game.initialMoves || 0) ?(game.moves.length===game.tiles.length?'已完成 ✓':'继续 · '+game.moves.length+'/'+game.tiles.length):subtitle
    const art=svg(g('translate(8 12) rotate(-12 45 45) scale(.85)',levels[i].coverArt ?? objects[a][1])+g('translate(63 46) rotate(15 25 25) scale(.55)',objects[b][1]),'0 0 125 110')
    return '<a href="'+roomHash(i)+'" data-room="'+i+'"><span style="background:'+bg+'">'+art+'</span><strong>'+levels[i].name+'<small>'+progress+'</small></strong><b>›</b></a>'
  }).join('')+'</section>'
  ).join('')
}

// Keep the shelf and current room as two history entries, even after switching rooms.
const shelfTitle = document.title
const roomHash = id => '#level/' + levels[id].slug
let renderedHash

function renderRoute() {
  // A single Back gesture can dispatch both popstate and hashchange.
  if (renderedHash === location.hash) return
  renderedHash = location.hash
  if (dialog.open) dialog.close()
  if (guide.open) guide.close()
  grab = null
  slid = false
  const room = levels.findIndex((_, id) => roomHash(id) === location.hash)
  if (room < 0) {
    document.title = shelfTitle
    showLibrary()
    $('#library').scrollTop = history.state?.shelfScroll ?? 0
    return
  }
  save.room = room
  document.title = levels[room].name + ' · 慢慢收'
  loadRoom()
}

function plainClick(ev) {
  return ev.button === 0 && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && !ev.altKey
}

$('#chapters').onclick = ev => {
  const card = ev.target.closest('[data-room]')
  if (!card || !plainClick(ev)) return
  ev.preventDefault()
  history.replaceState({shelfScroll: $('#library').scrollTop}, '')
  history.pushState({fromShelf: true}, '', card.hash)
  renderRoute()
}

function switchRoom(delta) {
  const id = (save.room + delta + levels.length) % levels.length
  history.replaceState(history.state, '', roomHash(id))
  renderRoute()
}

$('.brand').onclick = ev => {
  if (!plainClick(ev)) return
  ev.preventDefault()
  if (history.state?.fromShelf) return history.back()
  // A bookmarked room may have no shelf in its history.
  history.replaceState(null, '', '#library')
  renderRoute()
}
window.addEventListener('popstate', renderRoute)
window.addEventListener('hashchange', renderRoute)

function pageSize(){
  if(level().singleZone)return 1
  return window.innerWidth<=window.innerHeight||window.innerWidth<720?1:
  sections()===3||window.innerWidth>=window.innerHeight*1.95?3:2
}

function pageStart(){return Math.floor(state.zone/pageSize())*pageSize()}
function showPosition(animate=false){
  if($('main').hidden)return
  const size=pageSize(),start=pageStart(),visible=Math.min(size,sections()-start)
  const ratio=600/(level().height??500)
  const width=Math.min(pan.clientWidth/visible,pan.clientHeight*ratio)
  desk.style.width=width*visible+'px'
  desk.style.height=width/ratio+'px'
  const left=Array(sections()).fill(0)
  state.tiles.forEach((t,id)=>{if(!current.taken.has(id))left[t.zone]++})
  for(let i=0;i<sections();i++){
    const zone=desk.children[i],tab=$('#places').children[i]
    zone.style.transition=animate?'':'none'
    zone.style.width=width+'px'
    zone.style.transform='translateX('+((i-start)*100)+'%)'
    zone.inert=i<start||i>=start+visible
    tab.setAttribute('aria-pressed',!zone.inert)
    tab.classList.toggle('clear',!left[i])
    tab.querySelector('small').textContent=left[i]||'✓'
  }
  $('#title').dataset.progress=(state.moves.length-current.held.length)+' / '+state.tiles.length
}

function goZone(i){
  if(i<0||i>=sections()||$('main').hidden)return
  const previous=pageStart()
  state.zone=i
  showPosition(Math.abs(pageStart()-previous)===pageSize()&&sections()%pageSize()===0)
  persist()
}

function turn(dir){goZone(pageStart()+dir*pageSize())}
$('#places').onclick=ev=>{
  const tab=ev.target.closest('[data-zone]')
  if(tab)goZone(+tab.dataset.zone)
}
window.addEventListener('resize',()=>showPosition())
let slid=false,grab
pan.onpointerdown=ev=>{
  if(!ev.isPrimary||ev.button!==0)return
  slid=false
  grab={id:ev.pointerId,x:ev.clientX,y:ev.clientY}
  const item=ev.target.closest('.item')
  if(item){
    const press=grab
    setTimeout(()=>{
      if(grab!==press||press.moved||!item.isConnected||dialog.open||guide.open)return
      press.inspected=true
      inspectItem(+item.dataset.id)
    },450)
  }
}
window.addEventListener('pointermove',ev=>{
  if(grab?.id!==ev.pointerId)return
  if(Math.hypot(ev.clientX-grab.x,ev.clientY-grab.y)>8)grab.moved=true
  if(Math.abs(ev.clientX-grab.x)>8)slid=true
})
window.addEventListener('pointerup',ev=>{
  if(grab?.id!==ev.pointerId)return
  if(grab.inspected){grab=null;slid=true;return}
  const dx=ev.clientX-grab.x,dy=ev.clientY-grab.y
  grab=null
  if(Math.abs(dx)>Math.max(32,Math.abs(dy))){
    slid=true
    turn(dx<0?1:-1)
  }
})
window.addEventListener('pointercancel',()=>{grab=null;slid=false})
pan.addEventListener('contextmenu',ev=>{if(ev.target.closest('.item'))ev.preventDefault()})
pan.addEventListener('click',ev=>{
  if(slid&&ev.detail)ev.stopImmediatePropagation()
  slid=false
},true)
// Only assist a touch on empty space. Painted objects always get first refusal.
pan.addEventListener('click',ev=>{
  if(ev.pointerType!=='touch'||slid||ev.target.closest('button'))return
  for(const radius of [4,8,12]){
    for(let j=0;j<8;j++){
      const angle=j*Math.PI/4
      const near=document.elementFromPoint(ev.clientX+radius*Math.cos(angle),ev.clientY+radius*Math.sin(angle))?.closest('.item')
      if(near&&state.tiles[+near.dataset.id].size<=100)return pick(+near.dataset.id)
    }
  }
})
let wheelUntil=0
pan.onwheel=ev=>{
  const delta=Math.abs(ev.deltaX)>Math.abs(ev.deltaY)?ev.deltaX:ev.deltaY
  if(Math.abs(delta)<3)return
  if(performance.now()>wheelUntil)turn(Math.sign(delta))
  wheelUntil=performance.now()+180
}
window.addEventListener('keydown',ev=>{
  if($('main').hidden||dialog.open||guide.open||ev.altKey||ev.ctrlKey||ev.metaKey)return
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight')turn(ev.key==='ArrowLeft'?-1:1)
})
