"use strict";

const batteryArt=r(41,6,18,10,3,cream)+r(29,14,42,78,7,'#80c7a1')+r(29,14,42,25,5,yellow)+p('M43 26H57M50 19V33M43 80H57','none',4)
const torchArt=p('M9 21L44 10L55 37L49 48L82 79L65 94L32 56L19 54Z',blue)+p('M11 23L44 11L48 24L15 37Z',yellow)+e(48,56,5,5,red)
registerItems(78,[['电池',batteryArt],['手电筒',torchArt]])
const powerBank=r(21,10,58,81,9,'#abdacf')+r(31,15,37,8,3,ink)+p('M53 29L32 58H46L42 76L66 46H53Z',yellow,2)
const bulb=p('M36 70C36 55 19 55 19 34A31 30 0 0 1 81 34C81 55 64 55 64 70Z','#ffe187')+
  p('M45 70L38 37L50 48L62 37L55 70')+r(35,69,30,17,4,'#89aebe')+r(42,86,16,6,2,ink)
registerItems(93,[['充电宝',powerBank],['灯泡',bulb]])
const phoneImage=objects.findIndex(o=>o?.[0]==='手机')
const digitCode=()=>shuffled([1,2,3,4,5,6,7,8,9]).slice(0,3).join('')

function shelfDeal(rows,queue) {
  const tiles=rows.map(([kind,image,cell,cover=[]],id)=>{
    const buried=cover.length>0
    return {kind,image,zone:0,cover,size:buried?111:100,angle:(id*13%21)-10,
      x:75+150*(cell%4)+(buried?29:0),y:66+122*Math.floor(cell/4)+(buried?24:0)}
  })
  return {tiles,queue,moves:[],zone:0,scaleVersion:2,code:digitCode()}
}

function shelfArt(base,trim) {
  return svg(r(0,0,600,500,15,trim)+rep(4,i=>
    r(9,7+i*122,582,115,13,base,2)+r(15,12+i*122,570,8,4,'#fff6d7',0)+
    rep(3,j=>r(146+j*150,8+i*122,8,112,3,trim,1))
  ),'0 0 600 500')
}

const toolsByName={
  force:['大力出奇迹','直接抽取一件被压住的物品',p('M57 4L15 58H44L39 96L85 39H56Z',yellow)],
  magnet:['强力磁铁','点可入箱的物品，同区最多吸取三件同类',p('M12 14H36V58A14 14 0 0 0 64 58V14H88V58A38 38 0 0 1 12 58Z',red)+r(12,12,24,21,2,cream)+r(64,12,24,21,2,cream)],
  bag:['百宝袋','本局增加两个暂存格',p('M29 28L20 9H80L71 28Q119 92 50 92Q-19 92 29 28Z','#9edac3')+p('M24 29H76','none',7)+g('translate(31 40) scale(.38)',star)]
}
let armedTool=null
// Derive combos from the saved pick order, independent of automatic bin transfers.
function ready(lock, moves=state.moves){
  const [a,b]=lock.ids
  const first=moves.indexOf(a), second=moves.indexOf(b)
  return first>=0 && second>=0 && Math.abs(first-second)===1
}
function comboStatus(lock){
  const picked=lock.ids.filter(id=>current.taken.has(id))
  if(!picked.length)return '待组合'
  if(picked.length===1 && picked[0]===state.moves.at(-1))return '再收一件'
  return '已错过'
}
const owned=tool=>state.rewards?.[tool]!=null
function award(tool) {
  if (owned(tool)) return
  ;(state.rewards??={})[tool]=state.moves.length
  const both=owned('magnet') && owned('force')
  if(both)state.rewards.bag=state.moves.length
  updatePuzzles()
  persist()
  if(both)return toast('获得'+toolsByName[tool][0]+'和百宝袋')
  toast('获得「'+toolsByName[tool][0]+'」 · 点道具使用')
}
function showTools(){
  if(collecting)return
  if(armedTool){armedTool=null;updatePuzzles();return toast('已取消，保留道具')}
  const keys=Object.keys(toolsByName).filter(owned)
  const actions=[['关闭']]
  const list=keys.map(key=>{
    const [name,text,art]=toolsByName[key],used=state.used?.[key]!=null
    if(!used)actions.push([name,()=>{
      if(key==='bag'){
        ;(state.used??={}).bag=state.moves.length
        refresh(current);persist();toast('百宝袋 · 暂存增加到七格')
      }else{
        armedTool=key;updatePuzzles();toast(text)
      }
    }])
    return '<span class="group">'+svg(art)+'<span>'+name+(used?' · 已使用':'')+'<br>'+text+'</span></span>'
  }).join('')
  modal(star,'我的道具',list||'解开下方的机关可以获得道具。<br>不用道具也能通关。',actions)
}
function unlock(lock){
  if(collecting)return
  if(owned(lock.tool))return showTools()
  const phone=lock.tool==='magnet'
  const badge=phone?objects[phoneImage][1]:(lock.badge??bedBadge)(ready(lock))
  if(!ready(lock))return modal(badge,lock.name,lock.tip+(comboStatus(lock)==='已错过'?'<br>这次没有连收，仍可正常通关。':''),[['知道了']])
  if(!phone)return modal(badge,lock.location??'床底',lock.done,[['稍后'],['取出木盒',()=>award(lock.tool)]])
  let input=''
  modal(badge,'手机密码箱','<b class="phone-screen">手机已亮屏　'+state.code+'</b>'+
    '<b class="digits">＿ ＿ ＿</b><span class="keypad"></span>',[['返回'],['清除',()=>unlock(lock)]])
  const display=$('.digits')
  for(const ch of '123456789'){
    const b=document.createElement('button')
    b.textContent=ch
    b.onclick=()=>{
      input+=ch
      display.textContent=input.padEnd(3,'＿').split('').join(' ')
      if(input.length<3)return
      if(input===state.code){dialog.close();award(lock.tool)}
      else{input='';display.textContent='再试一次'}
    }
    $('.keypad').append(b)
  }
}

function mountPuzzles(){
  armedTool=null
  const locks=level().puzzles
  $('#places').classList.toggle('quests',!!locks)
  if(!locks)return
  for(const lock of locks){
    const b=document.createElement('button')
    b.className='lock'
    b.onclick=()=>unlock(lock)
    $('#places').append(b)
  }
  const button=document.createElement('button')
  button.id='tools'
  button.onclick=showTools
  $('#places').append(button)
}
function updatePuzzles(){
  if(!level().puzzles)return
  document.querySelectorAll('#places .lock').forEach((b,i)=>{
    const lock=level().puzzles[i]
    b.classList.toggle('available',ready(lock)&&!owned(lock.tool))
    b.innerHTML=lock.name+'<small>'+(owned(lock.tool)?'✓':ready(lock)?'打开':comboStatus(lock))+'</small>'
  })
  const count=Object.keys(state.rewards||{}).filter(k=>state.used?.[k]==null).length
  $('#tools').innerHTML=armedTool?'取消<small>'+toolsByName[armedTool][0]+'</small>':'道具<small>'+count+'</small>'
  $('#tools').classList.toggle('available',!!count)
}
function reportDiscovery(ids){
  const unlocked=level().puzzles?.filter(lock=>lock.ids.some(id=>ids.includes(id))&&ready(lock)&&!owned(lock.tool))
  if(unlocked?.length)toast(unlocked.map(lock=>lock.name).join('和')+'已亮起，点下方按钮查看')
}

function bedBadge(lit){
  return r(5,22,90,73,6,'#564453')+(lit?p('M6 72L88 49V90Z','#ffe492',0)+r(55,59,30,22,3,tan)+r(53,57,34,8,2,yellow)+r(66,63,8,7,1,cream):'')+
    r(5,6,90,40,8,'#b9bbec')+r(10,10,26,22,6,cream)+r(3,34,94,12,3,tan)
}
