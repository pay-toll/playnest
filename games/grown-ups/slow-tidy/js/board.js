"use strict";

function itemArt(id) {
  return level().itemArt?.(id) ?? objects[imageOf(id)][1]
}
function piece(id) {
  const shape = svg(itemArt(id))
  if (!level().tint?.includes(imageOf(id))) return shape
  return shape.replace('<svg','<svg style="filter:hue-rotate('+(id*73%360)+'deg)"')
}

function loadRoom(){
  $('#library').hidden=true
  $('main').hidden=false
  $('main').dataset.level = level().slug

  $('main').toggleAttribute('data-workshop',!!level().workshop)
  state=save.games[gameKey()]??=deal()
  if(state.scaleVersion!==2){
    // Upgrade existing layouts in place, preserving the order, moves and tray.
    for(const tile of state.tiles)tile.size=lengthOf(tile.image)
    arrange(state.tiles,state.piles,true)
    state.scaleVersion=2
  }
  $('#title').textContent=levels[save.room].name
  $('#mode').textContent=save.hard?'困难':'普通'
  $('#mode').classList.toggle('hard',!!save.hard)
  $('#mode').ariaLabel='难度设置，当前'+$('#mode').textContent+'模式'
  state.zone??=Math.round((state.scroll||0)*(sections()-1))
  $('#places').innerHTML=zoneNames().map((name,i)=>'<button data-zone="'+i+'">'+name+'<small></small></button>').join('')
  desk.innerHTML = zoneNames().map((_,i) =>
    '<div class="zone"><div class="furniture">'+level().backdrop(i)+'</div></div>'
  ).join('')
  level().mount?.()
  mountPuzzles()
  boardItems.clear()
  refresh();persist()
}
// Only items still on the board belong in the scene, including on first paint.
const boardItems=new Map()
function mountItem(id){
  const tile=state.tiles[id],button=document.createElement('button'),zone=desk.children[tile.zone]
  button.className='item';button.dataset.id=id
  button.style.cssText='left:'+tile.x/6+'%;top:'+tile.y*100/(level().height??500)+'%;width:'+tile.size/6+'cqw;--a:'+tile.angle+'deg;z-index:'+(state.tiles.length-id)
  if(tile.pose)button.dataset.pose=tile.pose
  button.innerHTML=piece(id)

  button.onclick=()=>pick(id)
  zone.append(button)
  boardItems.set(id,button)
  return button
}

function node(id){return boardItems.get(id)}
function light(id){
  let b=node(id);b.classList.add('glow')
  b.animate([{translate:'0 0'},{translate:'0 -6px'},{translate:'0 0'}],{duration:350,iterations:3})
  setTimeout(()=>b.classList.remove('glow'),2300)
}
const flights=new Map()
let collecting = false
const flightDuration = 560
function refresh(after){
  if(!after){
    collecting = false
    armedTool = null
    for(const flight of flights.values())flight.cancel()
    flights.clear()
  }
  clearTimeout(timer);$('#msg').style.opacity=0;$('#msg').textContent=''
  current=after??progress(state.moves)
  const {active,held,taken,tops}=current
  const available=new Set(tops)
  for(let id=0;id<state.tiles.length;id++){
    if(taken.has(id)){
      node(id)?.remove()
      boardItems.delete(id)
      continue
    }
    const b=node(id)??mountItem(id),locked=!available.has(id)
    if(b.classList.contains('blocked')===locked&&b.ariaLabel)continue
    b.classList.toggle('blocked',locked)
    b.ariaLabel=itemDescription(id)+(locked?'（被压住）':'')
    b.tabIndex=0
  }
  $('#bins').innerHTML=active.map((k,i)=>'<button class="bin">'+binFace(i,k,landed(k))+'</button>').join('')
  document.querySelectorAll('.bin').forEach((b,i)=>b.onclick=()=>{
    let k=active[i];if(k==null)return
    openGuide(k)
  })
  tray.classList.toggle('expanded',capacity(state)>5)
  tray.dataset.info='暂存  '+held.length+' / '+capacity(state)
  tray.innerHTML=rep(capacity(state),i=>{
    const id=held[i]
    const label=id==null?'空位':itemDescription(id)
    return '<button class="slot" aria-label="'+label+'">'+(id==null?'':piece(id))+'</button>'
  })
  for(const id of held){
    if(flights.has(id))heldNode(id).style.visibility='hidden'
  }
  $('#undo').lastChild.textContent=save.hard?'撤回 '+undoLeft()+'/3':'撤回'
  $('#undo').disabled=!undoLeft()||(state.moves.length <= (state.initialMoves || 0))
  updatePuzzles()
  updateHints()
  showPosition()
  if(tops.length&&held.length===capacity(state)&&!tops.some(id=>active.includes(state.tiles[id].kind)))toast(undoLeft()?'暂存已满，没有可入箱的物品。可以撤回几步':'暂存已满，撤回已用完。点右上角重新开局')
}

function updateHints(){
  const done=!current.tops.length
  $('#hint').hidden=!!save.hard&&!done
  $('#hint').disabled=!done&&!hintsLeft()
  $('#hint').lastChild.textContent=done?'再玩一次':'提示 '+hintsLeft()+'/5'
}

function focusTile(id){
  goZone(state.tiles[id].zone)
  light(id)
}

function blocked(id){
  let above=id
  while(!current.tops.includes(above))above=state.tiles[above].cover.find(j=>!current.taken.has(j))
  node(id).animate([{translate:'-4px 0'},{translate:'4px 0'},{translate:'0 0'}],{duration:135,iterations:2})
  light(above);toast('卡住了！先拿走上面的'+objects[imageOf(above)][0])
}

function landed(k){
  return state.moves.filter(id=>state.tiles[id].kind===k&&!flights.has(id))
}

function binFace(i,k,items){
  return basket(palettes[i],items)+'<span class="label">'+(k==null?'已收好 ✓':draw(sample(k))+label(k)+' <small>'+items.length+'/'+quota(k)+'</small>')+'</span>'
}

function heldNode(id){return tray.children[current.held.indexOf(id)]?.firstElementChild}

function fly(id,source,target,storage,delay=0,onLand){
  const slotIndex=Array.from(target.parentElement.children).indexOf(target)
  const a=source.getBoundingClientRect(),z=target.getBoundingClientRect()
  const size=source.offsetWidth,x=a.left+a.width/2,y=a.top+a.height/2
  flights.get(id)?.cancel()
  const dx=z.left+z.width/2-x,dy=z.top+z.height*(storage?.5:.28)-y
  const ghost=document.createElement('div')
  ghost.innerHTML=piece(id)
  ghost.style.cssText='position:fixed;pointer-events:none;z-index:200;width:'+size+'px;height:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px'
  document.body.append(ghost)
  ghost.className='flying'
  const startAngle=source.classList.contains('item')?state.tiles[id].angle:0
  const endSize=Math.min(.9,z.height*(storage?.88:.49)/size)
  const animation=ghost.animate([
    {transform:'rotate('+startAngle+'deg)'},
    {transform:'translate(0,-16px) rotate('+startAngle*.65+'deg) scale(1.1)',offset:.16},
    {transform:'translate('+dx*.56+'px,'+(dy*.63-38)+'px) rotate(-10deg) scale(.83)',offset:.58},
    {transform:'translate('+dx+'px,'+(dy-12)+'px) scale('+endSize+')',offset:.86},
    {transform:'translate('+dx+'px,'+dy+'px) scale('+endSize+')'}
  ],{duration:flightDuration,delay,easing:'ease-in-out',fill:'both'})
  const flight={ghost,cancel(){animation.cancel();ghost.remove()}}
  flights.set(id,flight)
  animation.onfinish=()=>{
    if(flights.get(id)!==flight)return
    flights.delete(id);ghost.remove()
    const bin=storage?heldNode(id):$('#bins').children[slotIndex]
    if(bin){
      if(storage)bin.style.visibility=''
      else{
        const kind=current.active[slotIndex]
        if(kind===state.tiles[id].kind)bin.innerHTML=binFace(slotIndex,kind,landed(kind))
      }
      bin.animate([{scale:'1'},{scale:'1.07 .91'},{scale:'.98 1.05'},{scale:'1'}],210)
    }
    onLand?.()
    pop(storage?280:540)
    if(!flights.size&&!current.tops.length&&!dialog.open)finish()
  }
}

function finish(){modal(star,'收好啦！',state.tiles.length+' 件物品都归位了。',[['再玩一次',restartRoom],['下个房间',()=>switchRoom(1)]])}
