const $=s=>document.querySelector(s),desk=$('#desk'),dialog=$('dialog')
let grain=''
for(let j=0;j<5;j++){
 let y=j*130
 grain+=p('M0 '+y+'h700','#fff',1.8)
 for(let i=0;i<16;i++){
 let x=Math.random()*680,h=y+6+Math.random()*117
 grain+=p('M'+x+' '+h+'q25 -4 52 0t'+(15+Math.random()*100)+' 0','none',.6+Math.random()*1.7)
 }
 grain+=e(80+j*127,y+72,28,5,'none',1.5)+e(80+j*127,y+72,11,2,'#be743d',0)
}
$('#wood').style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(svg(grain,'0 0 700 650').replace(ink,'#b87540'))+'")'
$('#wood').style.backgroundSize='700px 650px'
$('#wood').style.opacity=.16
$('#plant').innerHTML=svg(e(50,50,39,39,cream)+e(50,50,33,33,tan)+rep(10,i=>g('translate(50 50) rotate('+36*i+') scale(.65 '+(.86+.21*Math.sin(i*9))+')',leaf.replace(green,i%2?'#79af79':'#abce7b')))+rep(6,i=>g('translate(50 50) rotate('+(60*i+12)+') scale(.52)',leaf.replace(green,'#c2df8f'))))
const logo=g('translate(49 37) rotate(44) scale(.64)',leaf)+g('translate(49 37) rotate(-51) scale(.46)',leaf)+r(12,36,76,54,12,'#f5ad59',5)+r(7,30,86,15,6,yellow,5)+r(32,57,36,11,5,cream,3)
$('.brand').insertAdjacentHTML('afterbegin',svg(logo))
const icon=s=>svg(s,'0 0 24 24').replace('stroke-width="3"','stroke-width="2.2"')
$('#prev').innerHTML=icon(p('M15 5L8 12 15 19'))
$('#next').innerHTML=icon(p('M9 5L16 12 9 19'))
$('#reset').innerHTML=icon(p('M4 10a8.5 8.5 0 1 1 1 7M4 4V10H10','none',2.4))
$('#help').innerHTML=icon(p('M7 8C7 1 19 1 17 9C16 12 12 11 12 15','none',2.8)+e(12,20,1.7,1.7,ink,0))
$('#undo').insertAdjacentHTML('afterbegin',icon(p('M9 4L3 10 9 16M4 10H14Q21 10 21 19','none',2.4)))
$('#hint').insertAdjacentHTML('afterbegin',icon(p('M9 17C9 13 5 14 5 8A7 7 0 0 1 19 8C19 14 15 13 15 17Z',yellow,2)+p('M10 21H14','none',2.5)))

const palettes=[['#a5dfc5','#69b69d','#56937f'],['#ffdb83','#f4ad4b','#c68a43'],['#ffb5aa','#eb857c','#c26961']]
function basket([a,b,c],items=[]){
 let s=p('M12 56L32 17Q35 9 47 9H253Q265 9 268 17L288 56Z',b)+p('M25 55L42 23H258L275 55Z',c)+p('M13 54H287L275 156Q274 169 260 169H40Q26 169 25 156Z',b)+p('M15 57H285L275 145Q274 157 260 157H40Q26 157 25 145Z',a,0)+p('M28 76L37 145Q38 151 45 151H255Q262 151 263 145L272 76Z','none',2).replace('<path','<path stroke="'+c+'" stroke-dasharray="6 6"')+items.map((id,i)=>g('translate('+(37+34*i)+' '+(i%2?-12:-21)+') rotate('+(i%2?14:-13)+' 32 34) scale(.7)',objects[id][1])).join('')+r(6,47,288,23,9,b)+r(8,49,284,14,6,a,0)+r(18,51,264,3,1,'#fff8df99',0)
 return svg(s,'0 0 300 177').replace('<svg','<svg preserveAspectRatio="none"')
}
let save={room:4,mute:false,hard:false,games:{}}
try{Object.assign(save,JSON.parse(localStorage.getItem('slowTidyLayers3')))}catch{}
function persist(){try{localStorage.setItem('slowTidyLayers3',JSON.stringify(save))}catch{}}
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
let timer,state
function toast(t){clearTimeout(timer);$('#msg').textContent=t;$('#msg').style.opacity=1;timer=setTimeout(()=>$('#msg').style.opacity=0,2200)}
function modal(img,title,msg,actions){
 $('#badge').innerHTML=svg(img);$('h2').textContent=title;$('dialog p').innerHTML=msg
 const area=$('dialog section');area.replaceChildren()
 actions.forEach(([name,fn],i)=>{let b=document.createElement('button');b.textContent=name;b.className='action '+(i===actions.length-1?'primary':'');b.onclick=()=>{dialog.close();fn?.()};area.append(b)})
 dialog.showModal()
}

const objects=art.flat().concat(food,dormArt),pan=$('#pan'),tray=$('#tray')
const draw=id=>svg(objects[id][1])
const levels=[['午后书桌',12,3],['温馨卧室',16,4],['周末客厅',20,5],['暖阳厨房',16,5],['女生大学宿舍',dormOrders.length,5]]
function shuffled(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
// The three open orders share a queue. Later orders supply blockers.
// Dealing in removal order gives every layout a known five-slot solution.
function dorm(){return save.room===4}
function sections(){return dorm()?6:3}
function gameKey(){return save.hard?'hard-'+save.room:save.room}
function undoLeft(){return save.hard?3-(state.spent||0):Infinity}
function kitchen(){return save.room===3}
function quota(k){return dorm()?dormOrders[k][1]:kitchen()?pantry[k][1]:4}
function label(k){return dorm()?dormOrders[k][0]:kitchen()?pantry[k][0]:objects[k][0]}
function sample(k){return dorm()?dormOrders[k][2][0]:kitchen()?pantry[k][2][0]:k}
function imageOf(id){return state.tiles[id].image??state.tiles[id].kind}
function piece(id){
 const key=imageOf(id)
 let shape=draw(key)
 return (dorm()&&[0,18,22,shirt,hoodie,skirt,pack,shoe,pillow,mat,towel,book,wallet,claw,phone].includes(key)||kitchen()&&[27,36,41,42,37,22].includes(key))?shape.replace('<svg','<svg style="filter:hue-rotate('+(id*73%360)+'deg)"'):shape
}
const homeGroups=[
 ['文具',[0,1,2,3,4,5]],['零食',[6,8,10,11]],['玩具',[12,13,14,15,16,17]],
 ['日用',[18,19,20,21,23]],['果蔬',[9,24,25,26,32,33]],['餐饮',[7,22,34,35,37,40]]
]
const kitchenGroups=[
 ['果蔬',[0,4]],['织物',[1,12]],['餐具',[2,6,11]],['厨具',[3,8]],
 ['茶饮',[7,10,13]],['烘焙',[5,9]],['零食',[14,15]]
]
function groups(){return dorm()?dormFamilies:kitchen()?kitchenGroups:homeGroups}

function orders(size){
 if(dorm()){
 const first=[11,0,21,7,16,5]
 return first.concat(shuffled(dormOrders.map((_,i)=>i).filter(i=>!first.includes(i))))
 }
 if(kitchen())return [0,1,2,...shuffled(Array.from({length:13},(_,i)=>i+3))]
 const pools=homeGroups.map(([_,list])=>shuffled([...list]))
 return Array.from({length:4},()=>shuffled(pools.map(a=>a.pop()))).flat().slice(0,size)
}
// Positions use a 600 x 500 scene. Each anchor sits on a shelf, cushion or worktop.
function anchors(zone){
 if(dorm())return dormAnchors(zone)
 if(kitchen())return [[89,162],[226,145],[365,165],[502,149],[114,376],[287,351],[477,378]]
 return [
 [[108,150],[276,158],[480,155],[109,365],[320,363],[486,375]],
 [[130,228],[280,237],[449,224],[114,405],[310,397],[486,406]],
 [[99,135],[242,140],[469,138],[120,400],[306,396],[472,404]]
 ][(zone+save.room)%3]
}
// Rasterize the same vector paths used for display, including cutouts and rotation.
const shapes=new Map()
// Nominal lengths on the 600 × 500 scene, before the transparent SVG margins.
const itemSizes={...dormSizes,
 笔记本:164,铅笔:106,剪刀:98,橡皮:55,直尺:139,彩色胶带:76,
 曲奇:64,牛奶:121,糖果:52,草莓:58,薯片:148,甜甜圈:88,
 小熊:178,小汽车:103,积木:73,皮球:150,小鸭子:92,掌机:118,
 袜子:106,梳子:98,牙刷:89,闹钟:110,杯子:91,香皂:65,
 胡萝卜:102,茄子:114,番茄:78,隔热手套:123,汤勺:85,叉子:74,
 煎锅:180,炖锅:186,梨:83,苹果:79,面包:99,牛角包:102,
 盘子:108,玻璃瓶:138,茶壶:146,布丁:76,饮料罐:94,碗:100,抹布:134
}
function lengthOf(image){return itemSizes[objects[image][0]]}
function footprint(tile){
 const key=tile.image
 if(!shapes.has(key)){
 const el=document.createElement('div');el.innerHTML=draw(key)
 shapes.set(key,el.firstChild)
 }
 const canvas=document.createElement('canvas')
 const side=144,center=side/2
 canvas.width=canvas.height=side
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.translate(center,center);ctx.rotate(tile.angle*Math.PI/180)
 ctx.scale(tile.size/200,tile.size/200);ctx.translate(-50,-50)
 function paint(el){
 ctx.save()
 const m=el.transform.baseVal.consolidate()?.matrix
 if(m)ctx.transform(m.a,m.b,m.c,m.d,m.e,m.f)
 if(el.localName==='g')Array.from(el.children).forEach(paint)
 else{
 const n=k=>Number(el.getAttribute(k))
 const path=new Path2D(el.getAttribute('d')||'')
 if(el.localName==='rect')path.roundRect(n('x'),n('y'),n('width'),n('height'),n('rx'))
 if(el.localName==='ellipse')path.ellipse(n('cx'),n('cy'),n('rx'),n('ry'),0,0,2*Math.PI)
 if(el.getAttribute('fill')!=='none')ctx.fill(path,el.getAttribute('fill-rule')||'nonzero')
 ctx.lineWidth=n('stroke-width')||3
 if(el.getAttribute('stroke-width')!=='0')ctx.stroke(path)
 }
 ctx.restore()
 }
 Array.from(shapes.get(key).children).forEach(paint)
 const {data,width}=ctx.getImageData(0,0,canvas.width,canvas.height)
 const points=[]
 for(let i=0;i<data.length/4;i++){
 if(data[4*i+3]<=110)continue
 const x=i%width-center,y=Math.floor(i/width)-center
 points.push(y*512+x)
 }
 return points
}
function deal(){
 const [,size,pressure]=levels[save.room],queue=orders(size)
 const tiles=[],stacks=anchors(0).length,piles=Array.from({length:stacks*sections()},()=>[])
 const used={},carry=Array(size).fill(0)
 for(let i=0;i<size;i+=3){
 const current=shuffled(queue.slice(i,i+3).flatMap((k,j)=>Array(quota(k)-carry[i+j]).fill(k)))
 const future=[],width=Math.min(3,size-i-3)
 for(let j=0;width>0&&j<pressure;j++){
 const idx=i+3+j%width
 if(carry[idx]<quota(queue[idx])-1){carry[idx]++;future.push(queue[idx])}
 }
 const batch=shuffled([...piles.keys()]).sort((a,b)=>piles[a].length-piles[b].length)
 while(current.length||future.length){

 const pair=future.length&&current.length?[future.pop(),current.pop()]:[current.pop()??future.pop()]
 if(dorm()){
 const places=preferred[pair[0]]
 const weight=n=>{
 const zone=Math.floor(n/stacks)
 const already=tiles.filter(t=>t.zone===zone&&t.kind===pair[0]).length
 return piles[n].length-(places.includes(zone)?1.4:0)+already*.65
 }
 batch.sort((a,b)=>weight(a)-weight(b))
 }
 const pile=batch.shift()
 for(const kind of pair){
 const variants=dorm()?dormOrders[kind][2]:kitchen()?pantry[kind][2]:[kind]
 used[kind]??=0
 const image=variants[used[kind]++%variants.length]

 piles[pile].push(tiles.length)
 const angle=dorm()&&lengthOf(image)>145?Math.random()*40-20:Math.random()*76-38
 tiles.push({kind,image,pile,zone:Math.floor(pile/stacks),size:lengthOf(image),angle})
 }
 }
 }
 arrange(tiles,piles)
 return {queue,tiles,piles,moves:[],scroll:0,scaleVersion:2}
}
function arrange(tiles,piles,keep=false){
 const stacks=anchors(0).length
 const masks=tiles.map(footprint),occupied=new Map()
 tiles.forEach((tile,id)=>{
 const [cx,cy]=anchors(tile.zone)[tile.pile%stacks],stack=piles[tile.pile],depth=stack.indexOf(id)
 const start=depth?stack[depth-1]:null
 let best
 const margin=Math.ceil(tile.size*.55)
 const clamp=(v,limit)=>Math.round(Math.max(margin,Math.min(limit-margin,v)))
 for(let attempt=0;attempt<(keep?1:18);attempt++){
 const a=depth*2.55+tile.pile*1.73+attempt*.63
 const radius=tile.size*(.22+Math.random()*.18)
 const x=keep?tile.x:clamp(cx+Math.cos(a)*radius,600)
 const y=keep?tile.y:clamp(cy+Math.sin(a)*radius*.78,500)
 const origin=tile.zone*200000+Math.round(y/2)*512+Math.round(x/2)
 const hits=new Map()
 for(const p of masks[id])for(const j of occupied.get(origin+p)||[])hits.set(j,(hits.get(j)||0)+1)
 const fraction=depth?(hits.get(start)||0)/Math.min(masks[id].length,masks[start].length):0
 const score=depth?Math.abs(fraction-.34):hits.size*.2
 if(!best||score<best.score)best={x,y,origin,hits,score}
 if(score<.1)break
 }
 tile.x=best.x;tile.y=best.y
 tile.cover=[...best.hits.keys()]
 for(const p of masks[id]){
 const point=best.origin+p
 if(!occupied.has(point))occupied.set(point,[])
 occupied.get(point).push(id)
 }
 })

}
function progress(moves,events,trayOnly=false){
 const counts=Array(objects.length).fill(0),active=state.queue.slice(0,3),held=[]
 let index=3
 for(let id of moves){
 let kind=state.tiles[id].kind
 if(!active.includes(kind)){held.push(id);continue}
 counts[kind]++
 let slot
 while((slot=active.findIndex(k=>k!=null&&counts[k]===quota(k)))!==-1){
 let next=state.queue[index++]
 if(events&&id===moves.at(-1))events.push({slot,next,items:held.filter(i=>state.tiles[i].kind===next)})
 active[slot]=next
 for(let i=held.length-1;i>=0;i--)if(state.tiles[held[i]].kind===next){counts[next]++;held.splice(i,1)}
 }
 }
 if(trayOnly)return held.length
 const taken=new Set(moves)
 const tops=state.tiles.flatMap((tile,id)=>!taken.has(id)&&tile.cover.every(j=>taken.has(j))?[id]:[])
 return {counts,active,held,taken,tops}
}
function furniture(n){
 const wall=['#ffe7bf','#fbd9c8','#dfedce'][(n+save.room)%3]
 let bg=r(-2,-2,604,504,0,wall,0)+rep(16,i=>r(i*40,0,13,395,0,'#ffffff35',0))+r(-2,365,604,140,0,'#e6ac78')+rep(5,i=>p('M0 '+(390+i*28)+'h600','none',1.3))
 const books=rep(9,i=>r(27+i*14,62+i%3*9,14,110,3,[pink,blue,yellow][i%3],2))
 const windowArt=r(145,-30,310,206,9,cream)+r(160,-18,280,177,3,'#b9e3ea')+e(356,47,28,28,'#fff7b0',0)+p('M160 130Q235 50 343 119Q410 75 440 105V159H160Z','#a5d4a2',0)+r(294,-10,12,169,0,cream,2)+r(160,74,280,10,0,cream,2)
 let scene=[
 r(8,12,584,453,9,'#c68d58')+rep(2,i=>r(25,32+213*i,550,196,6,'#9e6648')+r(31,38+213*i,538,183,5,'#dba36e',0)+r(10,221+213*i,580,22,5,'#f4c38b'))+books+g('translate(406 221)',books),
 windowArt+r(50,115,500,311,46,'#7cad97')+r(60,100,235,210,38,'#add6b1')+r(305,100,235,210,38,'#add6b1')+r(30,271,540,122,36,'#9dccb1')+r(10,205,78,210,32,'#89bf9a')+r(512,205,78,210,32,'#89bf9a')+e(300,467,285,49,'#f8d496'),
 windowArt+r(25,179,550,247,12,'#cc8b62')+r(9,167,582,37,8,'#ffda9a')+rep(3,i=>r(38+178*i,220,169,169,7,'#efba84')+r(94+178*i,243,57,13,6,cream))+books+g('translate(503 104) scale(1.6)',leaf)+r(465,90,82,75,12,pink)+r(450,75,110,22,8,cream)
 ][n]
 return svg(bg+scene,'0 0 600 500').replace('<svg','<svg preserveAspectRatio="none"')
}
let current
function loadRoom(){
 state=save.games[gameKey()]??=deal()
 if(state.scaleVersion!==2){
 // Upgrade existing layouts in place, preserving the order, moves and tray.
 for(const tile of state.tiles)tile.size=lengthOf(tile.image)
 arrange(state.tiles,state.piles,true)
 state.scaleVersion=2
 }
 $('#title').textContent=levels[save.room][0]
 $('main').classList.toggle('dorm',dorm())
 $('#mode').textContent=save.hard?'困难':'普通'
 $('#mode').classList.toggle('hard',!!save.hard)
 $('#mode').setAttribute('aria-pressed',!!save.hard)
 $('#places').innerHTML=dorm()?dormZones.map((name,i)=>'<button data-zone="'+i+'">'+name+'</button>').join(''):''
 desk.innerHTML=Array.from({length:sections()},(_,i)=>i).map(i=>'<div class="zone"><div class="furniture">'+(dorm()?dormBackdrop(i):kitchen()?cookingZone(i):furniture((i+save.room)%3))+'</div></div>').join('')
 state.piles.forEach((stack,n)=>{
 stack.forEach(id=>{
 const tile=state.tiles[id],button=document.createElement('button'),zone=desk.children[tile.zone]
 button.className='item';button.dataset.id=id
 button.style.cssText='left:'+tile.x/6+'%;top:'+tile.y/5+'%;width:'+tile.size/6+'cqw;--a:'+tile.angle+'deg;z-index:'+(state.tiles.length-id)
 button.innerHTML=piece(id)
 
 button.onclick=()=>pick(id)
 zone.append(button)
 })
 })
 pan.scrollLeft=state.scroll*(pan.scrollWidth-pan.clientWidth);showPosition()
 refresh();persist()
}
function node(id){return desk.querySelector('[data-id="'+id+'"]')}
function light(id){
 let b=node(id);b.classList.add('glow')
 b.animate([{translate:'0 0'},{translate:'0 -6px'},{translate:'0 0'}],{duration:350,iterations:3})
 setTimeout(()=>b.classList.remove('glow'),2300)
}
const flights=new Map()
function refresh(after){
 if(!after){
 for(const flight of flights.values())flight.cancel()
 flights.clear()
 }
 clearTimeout(timer);$('#msg').style.opacity=0;$('#msg').textContent=''
 current=after??progress(state.moves)
 const {active,held,taken,tops}=current
 for(let b of desk.querySelectorAll('.item')){
 const id=+b.dataset.id,locked=!tops.includes(id)
 if(b.hidden===taken.has(id)&&b.classList.contains('blocked')===locked&&b.ariaLabel)continue
 b.hidden=taken.has(id);b.classList.toggle('blocked',locked)
 b.ariaLabel=objects[imageOf(id)][0]+(locked?'（被压住）':'')
 b.tabIndex=0
 }
 $('#bins').innerHTML=active.map((k,i)=>'<button class="bin">'+binFace(i,k,landed(k))+'</button>').join('')
 document.querySelectorAll('.bin').forEach((b,i)=>b.onclick=()=>{
 let k=active[i];if(k==null)return
 let found=tops.filter(id=>state.tiles[id].kind===k)
 if(found.length)focusTile(found[0])
 else toast('剩下的'+label(k)+'都被压住了，先腾出上层')
 })
 tray.dataset.info='暂存  '+held.length+' / 5'
 tray.innerHTML=rep(5,i=>'<button class="slot" aria-label="'+(held[i]==null?'空位':objects[imageOf(held[i])][0])+'">'+(held[i]==null?'':piece(held[i]))+'</button>')
 for(const [index,id] of held.entries()){
 if(flights.has(id))tray.children[index].firstElementChild.style.visibility='hidden'
 }
 $('#undo').lastChild.textContent=save.hard?'撤回 '+undoLeft()+'/3':'撤回'
 $('#undo').classList.toggle('spent',!undoLeft())
 $('#hint').lastChild.textContent=tops.length?'提示':'再玩一次'
 if(tops.length&&held.length===5&&!tops.some(id=>active.includes(state.tiles[id].kind)))toast(undoLeft()?'暂存已满，没有可入箱的物品。可以撤回几步':'暂存已满，撤回已用完。点右上角重新开局')
}
function focusTile(id){
 const a=node(id).getBoundingClientRect()
 pan.scrollBy({left:a.left+a.width/2-pan.clientWidth/2,behavior:'smooth'});light(id)
}
function blocked(id){
 let above=id
 while(!current.tops.includes(above))above=state.tiles[above].cover.find(j=>!current.taken.has(j))
 node(id).animate([{translate:'-4px 0'},{translate:'4px 0'},{translate:'0 0'}],{duration:135,iterations:2})
 light(above);toast('卡住了！先拿走上面的'+objects[imageOf(above)][0])
}
function pick(id){
 if(slid||current.taken.has(id))return
 if(!current.tops.includes(id))return blocked(id)
 const {kind}=state.tiles[id],slot=current.active.indexOf(kind)
 const held=current.held
 if(slot===-1&&held.length===5)return toast(undoLeft()?'暂存已满，先找箱子上的物品，或撤回':'暂存已满，先找箱子上的物品')
 // Capture the source geometry now. Animation callbacks never modify the board.
 const bins=$('#bins'),events=[]
 state.moves.push(id)
 const after=progress(state.moves,events)
 fly(id,node(id),slot<0?tray.children[held.length]:bins.children[slot],slot<0)
 for(const event of events){
 event.items.forEach((j,n)=>{
 const source=flights.get(j)?.ghost??tray.children[held.indexOf(j)]
 fly(j,source,bins.children[event.slot],false,n*80)
 })
 }
 refresh(after)
 persist()
 for(const {slot:changed} of events){
 bins.children[changed].animate([{opacity:.3,translate:'0 -12%'},{opacity:1,translate:'0 0'}],220)
 }
 if(after.held.length<held.length)toast('暂存区自动收好 '+(held.length-after.held.length)+' 件')
}

function landed(k){
 return state.moves.filter(id=>state.tiles[id].kind===k&&!flights.has(id))
}
function binFace(i,k,items){
 return basket(palettes[i],items.map(imageOf))+'<span class="label">'+(k==null?'已收好 ✓':draw(sample(k))+label(k)+' <small>'+items.length+'/'+quota(k)+'</small>')+'</span>'
}
function fly(id,source,target,storage,delay=0){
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
 ],{duration:560,delay,easing:'ease-in-out',fill:'both'})
 const flight={ghost,cancel(){animation.cancel();ghost.remove()}}
 flights.set(id,flight)
 animation.onfinish=()=>{
 if(flights.get(id)!==flight)return
 flights.delete(id);ghost.remove()
 const bin=storage?tray.children[current.held.indexOf(id)]:$('#bins').children[slotIndex]
 if(bin){
 if(storage)bin.firstElementChild.style.visibility=''
 else{
 const kind=current.active[slotIndex]
 if(kind===state.tiles[id].kind)bin.innerHTML=binFace(slotIndex,kind,landed(kind))
 }
 bin.animate([{scale:'1'},{scale:'1.07 .91'},{scale:'.98 1.05'},{scale:'1'}],210)
 }
 pop(storage?280:540)
 if(!flights.size&&!current.tops.length&&!dialog.open)finish()
 }
}
function finish(){modal(star,'收好啦！',state.tiles.length+' 件物品都归位了。',[['换个布局',shuffle],['下个房间',()=>switchRoom(1)]])}
function showPosition(){
 $('#scroll').value=pan.scrollLeft/Math.max(1,pan.scrollWidth-pan.clientWidth)*1000
 if(!dorm())return
 const width=desk.getBoundingClientRect().width/sections()
 for(const b of $('#places').children){
 const x=+b.dataset.zone*width
 b.classList.toggle('visible',x+width>pan.scrollLeft+30&&x<pan.scrollLeft+pan.clientWidth-30)
 }
}
$('#places').onclick=ev=>{
 const i=ev.target.dataset.zone
 if(i==null)return
 const width=desk.getBoundingClientRect().width/sections()
 pan.scrollTo({left:(+i+.5)*width-pan.clientWidth/2,behavior:'smooth'})
}
window.addEventListener('resize',showPosition)
$('#mode').onclick=()=>{
 save.hard=!save.hard;loadRoom()
 toast(save.hard?'困难模式 · 每局可撤回 3 步，剩 '+undoLeft()+' 步':'普通模式 · 无限撤回')
}
function shuffle(){delete save.games[gameKey()];loadRoom()}
function switchRoom(d){save.room=(save.room+d+levels.length)%levels.length;loadRoom()}
$('#prev').onclick=()=>switchRoom(-1)
$('#next').onclick=()=>switchRoom(1)
$('#reset').onclick=()=>modal(star,'重新整理？','只会重置当前房间的进度。',[['取消'],['原局重来',()=>{state.moves=[];state.spent=0;refresh();persist()}],['换布局',shuffle]])
$('#undo').onclick=()=>{
 if(!state.moves.length)return toast('还没有拿起物品')
 if(!undoLeft())return toast("本局撤回已用完，可继续整理或重新开局")
 if(save.hard)state.spent=(state.spent||0)+1
 let id=state.moves.pop();refresh();persist();focusTile(id)
}
// A successful replay is a witness. A failed replay only rules out this one route.
function route(prefix){
 const moves=prefix.slice(),seen=new Set(prefix)
 for(let i=0;i<state.tiles.length;i++){
 if(seen.has(i))continue
 moves.push(i)
 if(progress(moves,null,true)>5)return false
 }
 return true
}
$('#hint').onclick=()=>{
 let {tops,active,held}=current
 if(!tops.length)return shuffle()
 let options=tops.filter(i=>active.includes(state.tiles[i].kind))
 if(held.length<5)options.push(Math.min(...tops))
 let next=options.find(id=>route([...state.moves,id]))
 if(next==null){
 let prefix=state.moves.slice()
 while(prefix.length&&!route(prefix))prefix.pop()
 const count=state.moves.length-prefix.length
 if(count>undoLeft())return modal(logo,'这条路线需要撤回 '+count+' 步','本局还剩 '+undoLeft()+' 步撤回。可以继续尝试，或重新开局。',[['继续整理'],['重新开局',()=>$('#reset').click()]])
 return modal(logo,'换条路线试试？','撤回 '+count+' 步后，有一条可以收完的路线。<br>也可以保留当前进度，自己继续找。',[['自己试试'],['撤回并提示',()=>{
 if(save.hard)state.spent=(state.spent||0)+count
 state.moves=prefix;refresh();persist();$('#hint').click()
 }]])
 }
 focusTile(next);toast((active.includes(state.tiles[next].kind)?'收进箱子':'先暂存')+' · '+objects[imageOf(next)][0])
}
$('#catalog').onclick=()=>{
 const list=groups().map(([name,keys])=>{
 const kinds=keys.filter(k=>state.queue.includes(k))
 const total=kinds.reduce((s,k)=>s+quota(k),0),done=kinds.reduce((s,k)=>s+current.counts[k],0)
 return '<span class="group">'+draw(sample(kinds[0]))+'<b>'+name+'</b><span>'+kinds.map(label).join('、')+'</span><small style="margin-left:auto">'+done+'/'+total+'</small></span>'
 }).join('')
 modal(logo,'本房间 · '+groups().length+' 大类',list,[['继续整理']])
}
tray.onclick=()=>toast('暂存物品会在对应箱子出现时自动归位')
$('#help').onclick=()=>modal(logo,'先找箱子上的物品','左右滑动查看整个房间，点击亮色物品。<br>暗色物品被压住了，点它能看到谁在上面。<br>三个箱子同时开放，装满一个就换一个。<br>其他物品先放进 5 个暂存格，之后自动入箱。<br>下方可切换模式，两种模式独立存档。<br>普通无限撤回，困难每局仅 3 步。',[['知道啦']])
$('#title').onclick=()=>toast('已装箱 '+(state.moves.length-current.held.length)+' / '+state.tiles.length+' 件')
let slid=false,grab
pan.onpointerdown=ev=>{slid=false;if(ev.pointerType==='mouse')grab={x:ev.clientX,left:pan.scrollLeft}}
window.onpointermove=ev=>{
 if(!grab)return
 let dx=ev.clientX-grab.x
 if(Math.abs(dx)>5)slid=true
 if(slid)pan.scrollLeft=grab.left-dx
}
window.onpointerup=window.onpointercancel=()=>{grab=null;setTimeout(()=>slid=false,0)}
// Only assist a touch on empty space. Painted objects always get first refusal.
pan.addEventListener('click',ev=>{
 if(ev.pointerType!=='touch'||slid||ev.target.closest('.item'))return
 for(const radius of [4,8,12]){
 for(let j=0;j<8;j++){
 const angle=j*Math.PI/4
 const near=document.elementFromPoint(ev.clientX+radius*Math.cos(angle),ev.clientY+radius*Math.sin(angle))?.closest('.item')
 if(near&&state.tiles[+near.dataset.id].size<=100)return pick(+near.dataset.id)
 }
 }
})
pan.onwheel=ev=>{if(Math.abs(ev.deltaY)>Math.abs(ev.deltaX))pan.scrollLeft+=ev.deltaY}
pan.onscroll=()=>{state.scroll=pan.scrollLeft/Math.max(1,pan.scrollWidth-pan.clientWidth);showPosition()}
$('#scroll').oninput=ev=>pan.scrollLeft=ev.target.value*(pan.scrollWidth-pan.clientWidth)/1000
for(let dir of [-1,1])$(dir<0?'#left':'#right').onclick=()=>pan.scrollBy({left:dir*pan.clientWidth*.77,behavior:'smooth'})
window.addEventListener('pagehide',persist)
if(!save.dormIntroduced){save.dormIntroduced=true;save.room=4}
loadRoom()





