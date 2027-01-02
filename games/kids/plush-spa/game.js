const stages=['摘一摘','选香皂','搓泡泡','戳泡泡','冲冲水','吹吹干','换装']
const tips=['点一点，摘掉身上的小东西！','挑一块喜欢的香皂！','摸摸小肚子，搓出泡泡！','戳破大泡泡，找找里面藏了什么！','划一划，冲走泡泡！','吹一吹，变得毛茸茸！','试试新装扮，点小伙伴再洗一次！']
const soaps=[
 ['草莓','#ff849e',['#ffe2ed','#ffc5da','#fff1f4','#ffb8ca'],petal],
 ['薄荷','#64ceae',['#dcfff0','#bbf5de','#eefff6','#a6eadc'],leaf],
 ['星空','#a28bee',['#eae2ff','#dccfff','#f8f4ff','#c7c9fc'],star]
]
const soapIcon=([,color,,symbol])=>box(7,26,86,58,19,color,4)+box(7,16,86,55,19,color,4)+group('translate(26 19) scale(.48)',symbol)
const bubbleIcon=oval(50,50,43,43,'#b0edffd9',3)+path('M19 46q2-17 19-23','none',6,'white')
const icons=[tools[0],soapIcon(soaps[0]),tools[1],bubbleIcon,tools[2],tools[3],crown]
let soap=soaps[0]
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
  phase=0
  icons[1]=soapIcon(soaps[0])
  $('name').textContent=g.name
  $('story').textContent=g.story
  for(const b of $('friends').children)b.setAttribute('aria-pressed',b.dataset.id===g.id)
  begin()
}
function begin(){
  pointer=last=null
  $('tool').style.display='none'
  $('bits').replaceChildren()
  $('choices').replaceChildren()
  const clean=phase===6
  $('toy').innerHTML=portrait(guest,-1,'guest')
  $('tip').textContent=tips[phase]
  $('fill').style.width=clean?'100%':'0%'
  $('steps').innerHTML=stages.map((name,i)=>'<div class="step '+(i===phase?'active':i<phase?'done':'')+'">'+svg(icons[i])+name+'</div>').join('')
  pen.clearRect(0,0,400,400)
  if(clean){
    choices(gifts,(_,i)=>gifts[i][1],i=>{
      $('toy').innerHTML=portrait(guest,i,'guest')
      for(let j=0;j<12;j++)burst(70+Math.random()*260,80+Math.random()*255)
    })
    $('choices').children[guests.indexOf(guest)].click()
    return
  }
  if(phase<=1)guest.spots.forEach(([x,y],i)=>stain(x,y,i))
  if(phase===1){
    choices(soaps,soapIcon,i=>{
      soap=soaps[i]
      icons[1]=soapIcon(soap)
      phase++
      begin()
    })
    return
  }
  if(phase===0||phase===3){
    const treasures=guest.id==='bear'?[leaf,petal]:guest.id==='bunny'?[petal,leaf]:[star,petal]
    const spots=phase===0?[[126,102],[274,111],[98,249],[282,300],[181,318]]:
      [[123,94],[247,99],[186,177],[294,206],[92,222],[162,299],[260,315]]
    if(phase===3)coat().forEach(([x,y],i)=>foam(x,y,i))
    let remaining=spots.length
    const surprise=Math.floor(Math.random()*gifts.length)
    spots.forEach(([x,y],i)=>{
      const b=document.createElement('button')
      b.className='collect'
      b.setAttribute('aria-label',phase===0?'摘掉杂物':'戳破泡泡')
      const symbol=phase===0?group('rotate('+i*72+' 50 50)',treasures[i%2]):
        bubbleIcon+group('translate(27 27) scale(.46)',star)
      b.innerHTML=svg(symbol)
      place(b,x,y,phase===0?71:85)
      b.onclick=()=>{
        b.remove()
        if(phase===3){
          const prize=document.createElement('span')
          prize.className='bit'
          prize.innerHTML=svg(gifts[(i+surprise)%gifts.length][1])
          place(prize,x,y,65)
          $('bits').append(prize)
          if(!reduce)prize.animate([{scale:.35},{scale:1.22},{scale:1}],350)
        }
        remaining--
        pop(480+80*remaining,true)
        for(let j=0;j<5;j++)burst(x+Math.random()*42-21,y+Math.random()*38-19)
        $('fill').style.width=(1-remaining/spots.length)*100+'%'
        if(!remaining)advance()
      }
      $('bits').append(b)
    })
    return
  }
  points=coat().filter((_,i)=>phase!==5||i%5===0)
  layers=points.map((_,i)=>i).sort((a,b)=>Math.sin(a*41)-Math.sin(b*41))
  hit=new Set()
  $('tool').innerHTML=svg(icons[phase])
  paint()
  showGuide()
}
function choices(items,art,select){
  items.forEach((item,i)=>{
    const b=document.createElement('button')
    b.innerHTML=svg(art(item,i))+item[0]
    b.onclick=()=>{
      for(const other of $('choices').children)other.setAttribute('aria-pressed',other===b)
      pop(540+i*95,true)
      select(i)
    }
    $('choices').append(b)
  })
}
function advance(){
  $('tip').textContent=['摘干净啦！','','好多泡泡！','噗噗！全找到了！','冲干净啦！','香喷喷！'][phase]
  pop(850,true)
  timer=setTimeout(()=>{timer=null;phase++;begin()},550)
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
  if(e.pointerId!==pointer||timer||![2,4,5].includes(phase))return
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
  burst(x,y,phase!==5)
  pop(320+phase*75+hit.size%6*28)
  const ratio=hit.size/points.length
  if(ratio>=.77){
    hit=new Set(layers)
    $('tool').style.display='none'
    advance()
  }
  $('fill').style.width=Math.min(100,ratio/.77*100)+'%'
  showGuide()
  paint()
}
bath.onpointerdown=e=>{
  if(timer||![2,4,5].includes(phase)||!e.isPrimary)return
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
  b.onclick=()=>{if(g!==guest||phase===6)pick(g)}
  $('friends').append(b)
}
pick(guests[0])
