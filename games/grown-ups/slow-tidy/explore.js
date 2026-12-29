// A single desk with two nested containers. IDs are in a legal collection order.
const pencilCase=r(4,21,92,58,12,'#428a82')+r(4,16,92,54,12,'#84d6bd')+
 r(8,33,84,4,2,cream,1)+g('translate(34 30) scale(.32)',star)+r(75,34,8,14,3,yellow,2)
const caseKind=art.flat().length+food.length+dormArt.length
function exploring(){return save.room===5}
function deskDeal(){
 const tiles=[]
 function add(zone,kind,x,y,size,cover=[]){
  tiles.push({zone,kind,image:kind,x,y,size,cover,angle:Math.random()*18-9})
 }
 // Notebook across the handle. The tape holds the case shut.
 add(0,0,300,372,166)
 add(0,0,137,175,160)
 add(0,1,305,160,133)
 add(0,3,486,200,103)
 add(0,5,434,86,108)
 add(0,1,105,354,135)
 add(1,5,336,276,114,[0])
 add(1,0,129,140,147,[0])
 add(1,0,132,349,152,[0])
 add(1,5,285,112,110,[0])
 add(1,3,487,118,108,[0])
 add(1,5,480,396,112,[0])
 const inside=shuffled([1,1,3,3])
 inside.forEach((kind,i)=>add(2,kind,110+126*i,323,133,[0,6]))
 add(1,caseKind,390,275,263,[6,12,13,14,15])
 return {tiles,queue:[0,1,3,5,caseKind],piles:[tiles.map((_,i)=>i)],moves:[],zone:0,opened:0,scaleVersion:2}
}
function deskScene(i){
 const wood=r(-4,-4,608,508,0,'#f4c18e',0)+rep(8,j=>p('M0 '+(j*66)+'h600','none',1).replace('<path','<path opacity=".28"'))
 const handle=r(229,361,142,31,14,'#b47248')+r(226,352,148,29,14,'#ffdc8a')
 const surface=r(22,28,556,226,26,'#abd8c5')+r(14,290,572,196,20,'#c17950')+
  r(23,298,554,173,14,'#eaa46f')+r(38,314,524,142,9,'#f6c08a',2)+handle+
  g('translate(32 35) scale(.5)',flower)+g('translate(530 36) scale(.42)',star)
 const drawer=r(12,12,576,476,25,'#b86e45')+r(33,33,193,434,16,'#ffe0ab')+
  r(245,33,320,434,16,'#ffdda9')+r(33,235,193,16,5,tan)+r(245,175,320,14,5,tan)
 const box=r(26,24,548,190,42,'#62b6a0')+r(44,42,512,150,31,'#b4e7cf')+
  g('translate(253 64) scale(.95)',star)+rep(2,j=>r(118+j*327,186,43,42,8,cream))+
  r(23,209,554,258,36,'#4e9c8d')+r(33,205,534,244,32,'#85d6bc')+
  r(48,222,504,205,22,'#fff5d8')+rep(3,j=>r(169+126*j,224,8,201,3,'#75bcaa',2))
 return svg(wood+[surface,drawer,box][i],'0 0 600 500')
}
function depthLimit(){
 return !current.taken.has(0)?0:!current.taken.has(6)||current.taken.has(16)?1:2
}
function openContainer(layer){
 if(layer>depthLimit())return toast(layer===1?'笔记本挡住了抽屉把手':'先取下文具盒上的胶带')
 state.opened=Math.max(state.opened,layer)
 goZone(layer)
}
function updateDesk(){
 state.opened=Math.min(state.opened,depthLimit())
 state.zone=Math.min(state.zone,state.opened)
 const handle=$('#drawerHandle')
 handle.textContent=current.taken.has(0)?'拉开抽屉 ›':''
 handle.ariaLabel=handle.textContent||'抽屉被挡住了'
 const box=node(16)
 box.classList.toggle('openable',current.taken.has(6)&&!current.tops.includes(16))
 box.ariaLabel=current.tops.includes(16)?'收起文具盒':'打开文具盒'
}
