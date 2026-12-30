"use strict";

let ctx
function pop(freq=540){
  if(save.mute)return
  try{ctx??=new AudioContext();ctx.resume()
    const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
    osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(freq*1.45,t+.09)
    gain.gain.setValueAtTime(.085,t);gain.gain.exponentialRampToValueAtTime(.001,t+.19)
    osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(t+.2)}catch{}
}

function audioIcon(){$('#sound').innerHTML=icon(p('M2 9H6L12 4V20L6 15H2Z',yellow,2)+p(save.mute?'M16 9L22 15M16 15L22 9':'M16 8Q20 12 16 16M19 5Q26 12 19 19','none',2))}
audioIcon()
$('#sound').onclick=()=>{save.mute=!save.mute;audioIcon();persist();pop()}
let timer
function toast(t){clearTimeout(timer);$('#msg').textContent=t;$('#msg').style.opacity=1;timer=setTimeout(()=>$('#msg').style.opacity=0,2200)}
function modal(img,title,msg,actions){
  $('#badge').innerHTML=svg(img);$('dialog h2').textContent=title;$('dialog p').innerHTML=msg
  const area=$('dialog section');area.replaceChildren()
  actions.forEach(([name,fn],i)=>{let b=document.createElement('button');b.textContent=name;b.className='action '+(i===actions.length-1?'primary':'');b.onclick=()=>{dialog.close();fn?.()};area.append(b)})
  dialog.showModal()
}

function progress(moves, events) {
  return replayMoves(state, moves, quota, events)
}

function pick(id){
  if(slid||collecting||current.taken.has(id))return
  const force=armedTool==='force'
  if(force && current.tops.includes(id))return toast('选一件被压住的物品，或点取消')
  if (!force && !current.tops.includes(id)) {
    blocked(id)
    return
  }
  const {kind}=state.tiles[id],slot=current.active.indexOf(kind)
  const held=current.held
  if(slot<0 && held.length>=capacity(state))return toast('暂存已满，先收能入箱的物品')
  const ids = armedTool==='magnet' ? magnetTargets(state,current,id,quota) : [id]
  if (!ids.length) return toast('磁铁只能吸取当前可入箱的物品')
  if (ids.length>1) (state.batches??=[]).push({start:state.moves.length,count:ids.length})
  if (armedTool) {
    (state.used??={})[armedTool]=state.moves.length+ids.length
    armedTool=null
  }
  const bins = $('#bins'), events = []
  const oldFace = bins.children[slot]?.innerHTML
  state.moves.push(...ids)
  const after = progress(state.moves, events)
  // A batch ends at the first full box. Only the final pick can change orders.
  const transfers = events.flatMap(event => event.items.map(item => ({item, slot:event.slot})))
  const staged = level().puzzles && events.length > 0
  collecting = !!staged
  let remaining = ids.length
  function landedPick() {
    if (--remaining || !staged) return
    const kind = current.active[slot]
    bins.children[slot].innerHTML = binFace(slot, kind, landed(kind))
    bins.children[slot].animate([{opacity:.3,translate:'0 -12%'},{opacity:1,translate:'0 0'}],220)
    if (!transfers.length) collecting = false
  }
  ids.forEach((item, n) => {
    fly(item, node(item), slot < 0 ? tray.children[held.length] : bins.children[slot], slot < 0, n*105, landedPick)
  })
  let returning = transfers.length
  const delay = staged ? flightDuration + (ids.length-1)*105 + 80 : 0
  transfers.forEach(({item, slot}, n) => {
    const source = flights.get(item)?.ghost ?? heldNode(item)
    fly(item, source, bins.children[slot], false, delay+n*90, () => {
      if (--returning) return
      if (staged) collecting = false
      toast('连锁！自动归位 '+transfers.length+' 件')
    })
  })
  refresh(after)
  persist()
  if (staged) bins.children[slot].innerHTML = oldFace
  else for (const {slot:changed} of events) {
    bins.children[changed].animate([{opacity:.3,translate:'0 -12%'},{opacity:1,translate:'0 0'}],220)
  }
  reportDiscovery(ids)
}
$('#mode').onclick=()=>modal(logo,'难度设置','普通 · 每局 5 次提示，无限撤回<br>困难 · 无提示，每局可撤回 3 次<br>两种模式独立保存进度。',[
  ['取消'],[save.hard?'切换为普通':'切换为困难',()=>{save.hard=!save.hard;loadRoom()}]
])
function restartRoom(){delete save.games[gameKey()];loadRoom()}
$('#prev').onclick=()=>switchRoom(-1)
$('#next').onclick=()=>switchRoom(1)
$('#reset').onclick=()=>modal(star,'重新整理？','只会重置当前房间的进度。',[['取消'],['重新开始',restartRoom]])
$('#undo').onclick=()=>{
  if(state.moves.length <= (state.initialMoves || 0))return toast('还没有拿起物品')
  if(!undoLeft())return toast("本局撤回已用完，可继续整理或重新开局")
  if(save.hard)state.spent=(state.spent||0)+1
  const start = previousTurn(state, state.moves.length)
  const id = state.moves[start]
  rewind(state, start)
  refresh()
  focusTile(id)
}
// A successful replay is a witness. A failed replay only rules out this one route.
function route(prefix){
  return canFinishInOrder(state, prefix, quota)
}
$('#hint').onclick=()=>{
  if (collecting) return
  let {tops,active,held}=current
  if(!tops.length)return restartRoom()
  if(!hintsLeft())return
  let options=tops.filter(i=>active.includes(state.tiles[i].kind))
  if(held.length<capacity(state))options.push(Math.min(...tops))
  let next=options.find(id=>route([...state.moves,id]))
  if(next==null){
    let prefix=state.moves.slice()
    let count = 0
    while (prefix.length > (state.initialMoves || 0) && !route(prefix)) {
      prefix.length = previousTurn(state, prefix.length)
      count++
    }
    return modal(logo,'换条路线试试？','撤回 '+count+' 步后，有一条可以收完的路线。<br>也可以保留当前进度，自己继续找。',[['自己试试'],['撤回并提示',()=>{
          rewind(state,prefix.length);refresh();persist();$('#hint').click()
        }]])
  }
  state.hintsUsed=(state.hintsUsed||0)+1
  updateHints()
  focusTile(next);toast((active.includes(state.tiles[next].kind)?'收进箱子':'先暂存')+' · '+objects[imageOf(next)][0])
}
tray.onclick=ev=>{
  const slot=ev.target.closest('.slot')
  const id=slot && current.held[Array.from(tray.children).indexOf(slot)]
  if(id!=null)inspectItem(id)
  else toast('暂存物品会在对应箱子出现时自动归位')
}
$('#help').onclick=()=>modal(logo,'先找箱子上的物品',(level().help ?? '')+(sections()>1?'左右滑动翻页，点区域名称直接前往。数字表示区域剩余件数。<br>点亮色物品收纳，点暗色物品查看遮挡。<br>':'')+'三个箱子装满即换，暂存区有 '+capacity(state)+' 格，之后自动入箱。<br>点右下角模式设置难度。普通每局 5 次提示、无限撤回，困难无提示、每局可撤回 3 次。',[['知道啦']])
$('#title').onclick=()=>toast('已装箱 '+(state.moves.length-current.held.length)+' / '+state.tiles.length+' 件')
window.addEventListener('pagehide',persist)
renderRoute()
