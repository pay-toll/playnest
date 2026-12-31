const stages=['搓泡泡','冲冲水','吹吹干']
const tips=['摸摸小肚子，搓出泡泡！','划一划，冲走泡泡！','吹一吹，变得毛茸茸！']
const save={muted:false}
let guest,phase,points,layers,hit,pointer,last,timer
const bath=$('bath')
$('room').innerHTML=bathArt()
function coat(){
  const dots=[]
  const shape=[[200,166,107,83],[200,273,89,74],[125,320,42,42],[275,320,42,42],[110,256,35,41],[290,256,35,41]]
  for(const x of [130,270]){
    shape.push(guest.id==='bunny'?[x,77,28,62]:[x,99,40,38])
  }
  for(let y=30;y<=355;y+=21){
    for(let x=82+(y%2)*10;x<328;x+=21){
      if(shape.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1))dots.push([x+5*Math.sin(x*8+y),y+5*Math.cos(x+y*11)])
    }
  }
  return dots
}

function pick(g){
  clearTimeout(timer)
  timer=null
  guest=g
  phase=1
  $('name').textContent=g.name
  $('story').textContent=g.story
  for(const b of $('friends').children)b.setAttribute('aria-pressed',b.dataset.id===g.id)
  begin()
}
function begin(){
  pointer=last=null
  $('tool').style.display='none'
  $('bits').replaceChildren()
  const clean=phase===4
  $('toy').innerHTML=portrait(guest,clean?guests.indexOf(guest):-1,'guest')
  $('tip').textContent=clean?'洗好啦！点一只玩偶再玩吧':tips[phase-1]
  $('fill').style.width=clean?'100%':'0%'
  $('steps').innerHTML=stages.map((name,i)=>'<div class="step '+(i+1===phase?'active':i+1<phase?'done':'')+'">'+svg(tools[i+1])+name+'</div>').join('')
  if(clean){
    pen.clearRect(0,0,400,400)
    for(let i=0;i<12;i++)burst(70+Math.random()*260,80+Math.random()*255)
    return
  }
  points=coat().filter((_,i)=>phase!==3||i%5===0)
  layers=points.map((_,i)=>i).sort((a,b)=>Math.sin(a*41)-Math.sin(b*41))
  hit=new Set()
  $('tool').innerHTML=svg(tools[phase])
  paint()
  showGuide()
}
function showGuide(){
  $('guide')?.remove()
  const i=points.findIndex((_,i)=>!hit.has(i))
  if(i<0)return
  const guide=document.createElement('div')
  guide.id='guide'
  guide.className='guide'
  place(guide,...(hit.size?points[i]:[200,235]),62)
  $('bits').append(guide)
}
function stroke(e){
  if(e.pointerId!==pointer||timer||phase>3)return
  const r=canvas.getBoundingClientRect()
  const x=(e.clientX-r.left)*400/r.width,y=(e.clientY-r.top)*400/r.height
  const [a,b]=last||[x,y],dx=x-a,dy=y-b
  last=[x,y]
  const before=hit.size
  points.forEach(([u,v],i)=>{
    const t=Math.min(1,Math.max(0,((u-a)*dx+(v-b)*dy)/(dx*dx+dy*dy||1)))
    if(Math.hypot(u-a-t*dx,v-b-t*dy)<77)hit.add(i)
  })
  place($('tool'),x+20,y-20,88)
  $('tool').style.display='block'
  if(before===hit.size)return
  burst(x,y,phase!==3)
  pop(320+phase*75+hit.size%6*28)
  const ratio=hit.size/points.length
  if(ratio>=.77){
    hit=new Set(layers)
    $('tool').style.display='none'
    $('tip').textContent=['','好多泡泡！','冲干净啦！','香喷喷！'][phase]
    pop(850,true)
    timer=setTimeout(()=>{timer=null;phase++;begin()},550)
  }
  $('fill').style.width=Math.min(100,ratio/.77*100)+'%'
  showGuide()
  paint()
}
bath.onpointerdown=e=>{
  if(timer||phase>3||!e.isPrimary)return
  bath.setPointerCapture(e.pointerId)
  pointer=e.pointerId
  last=null
  stroke(e)
}
bath.onpointermove=stroke
bath.onlostpointercapture=e=>{
  if(e.pointerId===pointer){pointer=last=null;$('tool').style.display='none'}
}
bath.oncontextmenu=e=>e.preventDefault()
$('sound').onclick=()=>{
  save.muted=!save.muted
  $('sound').textContent=save.muted?'声音关':'声音开'
  pop()
}
for(const g of guests){
  const b=document.createElement('button')
  b.dataset.id=g.id
  b.innerHTML=portrait(g,-1,g.id)+g.name
  b.onclick=()=>{if(g!==guest||phase===4)pick(g)}
  $('friends').append(b)
}
pick(guests[0])
