"use strict";

const guide=$('#guide')
const guideList=$('#guideList')
const guideGroup=$('#guideGroup')

function itemDescription(id){
  const {kind}=state.tiles[id]
  return objects[imageOf(id)][0]+' → '+label(kind)+'箱'
}

function inspectItem(id){
  const {kind}=state.tiles[id]
  const family=groups().find(([,keys])=>keys.includes(kind))?.[0]
  const status=current.held.includes(id)?'暂存中':!current.tops.includes(id)?'被压住':
    current.active.includes(kind)?'可入箱':'箱子未开'
  toast(itemDescription(id))
  $('#msg').innerHTML='<span class="identify">'+piece(id)+'<span>'+itemDescription(id)+
    '<small>'+family+' · '+status+'</small></span></span>'
}

// Use the actual deal. Multiple colourways of one item share a card.
function catalogEntries(){
  const entries=new Map()
  state.tiles.forEach(({kind},id)=>{
    const image=imageOf(id)
    const key=kind+'-'+image
    if(!entries.has(key))entries.set(key,{id,kind,image})
  })
  return Array.from(entries.values())
}

function guideCard({id,kind,image}){
  const done=current.counts[kind]===quota(kind)
  const active=current.active.includes(kind)
  return '<div class="guideCard '+(active?'accepting':done?'packed':'')+'">'+
    '<div class="guideArt">'+piece(id)+'</div><b>'+objects[image][0]+'</b>'+
    '<span>'+label(kind)+'箱</span><small>'+(done?'已收好 ✓':(active?'可入箱 · ':'')+current.counts[kind]+'/'+quota(kind))+'</small></div>'
}

function renderGuide(filter,box){
  const entries=catalogEntries()
  const families=groups()
  const sections=filter==='active'?[['当前可入箱',current.active.filter(k=>k!=null)]]:
    box!=null?[[label(box)+'箱',[box]]]:filter==='all'?families:[families[Number(filter)]]
  guideList.innerHTML=sections.map(([name,keys])=>{
    const kinds=keys.filter(k=>state.queue.includes(k))
    if(!kinds.length)return ''
    const cards=kinds.flatMap(k=>entries.filter(entry=>entry.kind===k))
    const total=kinds.reduce((n,k)=>n+quota(k),0)
    const done=kinds.reduce((n,k)=>n+current.counts[k],0)
    return '<h3>'+name+'<small>已收 '+done+' / '+total+'</small></h3>'+
      '<div class="guideGrid">'+cards.map(guideCard).join('')+'</div>'
  }).join('')||'<div class="guideTip">所有物品都收好了</div>'
  guideList.scrollTop=0
  for(const button of guide.querySelectorAll('[data-filter]')){
    button.setAttribute('aria-pressed',button.dataset.filter===filter)
  }
  guideGroup.value=Number.isInteger(filter)?String(filter):''
}

function openGuide(box){
  if(dialog.open||guide.open||(!current.tops.length && flights.size))return
  guideGroup.innerHTML='<option value="">按大类</option>'+groups().map(([name,keys],i)=>
    keys.some(k=>state.queue.includes(k))?'<option value="'+i+'">'+name+'</option>':'').join('')
  renderGuide(box==null?'all':'box',box)
  guide.showModal()
}
$('#catalog').onclick=()=>openGuide()
$('#guideClose').onclick=()=>guide.close()
guideGroup.onchange=()=>renderGuide(guideGroup.value===''?'all':Number(guideGroup.value))
guide.querySelectorAll('[data-filter]').forEach(button=>{
  button.onclick=()=>renderGuide(button.dataset.filter)
})
