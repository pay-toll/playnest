const $=id=>document.getElementById(id)
const canvas=document.querySelector('canvas'),pen=canvas.getContext('2d')
pen.scale(2,2)
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let audio,lastSound=0
function pop(tone=460,force=false){
  if(save.muted||!force&&performance.now()-lastSound<74)return
  lastSound=performance.now()
  try{
    audio??=new AudioContext()
    if(audio.state==='suspended')audio.resume()
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
    osc.frequency.setValueAtTime(tone,t)
    osc.frequency.exponentialRampToValueAtTime(tone*1.6,t+.075)
    gain.gain.setValueAtTime(.045,t)
    gain.gain.exponentialRampToValueAtTime(.0001,t+.125)
    osc.connect(gain).connect(audio.destination)
    osc.start();osc.stop(t+.13)
  }catch{}
}
function place(el,x,y,size){
  el.style.left=x/4+'%'
  el.style.top=y/4+'%'
  el.style.width=size/4+'%'
}
function burst(x,y,bubble=false){
  if(reduce||$('bits').childElementCount>70)return
  const node=document.createElement('span')
  node.className='shine'
  node.innerHTML=svg(bubble?oval(50,50,43,43,'#efffff88',0)+path('M10 50a40 40 0 1 0 80 0a40 40 0 1 0-80 0m16-8q1-10 13-16','none',6,'white'):star)
  place(node,x,y,10+Math.random()*21)
  $('bits').append(node)
  const drift=Math.random()*66-33
  const motion=node.animate([{opacity:1},{translate:drift+'px -55px',opacity:0,scale:.5}],{duration:540,easing:'ease-out'})
  motion.onfinish=()=>node.remove()
}
function disc(x,y,r,fill,ctx=pen){
  ctx.beginPath()
  ctx.arc(x,y,r,0,Math.PI*2)
  ctx.fillStyle=fill
  ctx.fill()
}
function stain(x,y,i,pen=canvas.getContext("2d"),g=guest){
  const dye=g.stain||'#894c27'
  pen.save()
  pen.translate(x,y)
  pen.rotate(i*2.3)
  const gradient=pen.createRadialGradient(0,0,2,0,0,35)
  gradient.addColorStop(0,dye+'cf')
  gradient.addColorStop(1,dye+'00')
  disc(0,0,35,gradient,pen)
  for(const [a,b,r] of [[-12,-6,10],[1,0,11],[9,-8,8],[-18,8,4],[20,6,4],[-8,16,6],[14,16,2]]){
    disc(a,b,r,dye+'88',pen)
  }
  pen.restore()
}
function foam(x,y,i){
  const size=16+4*Math.sin(47*i)
  for(const [a,b,r] of [[0,0,size],[12*Math.cos(i),-11,8+i%6],[-10,10*Math.sin(i),6+i%4]]){
    disc(x+a,y+b,r+1,'#95caddb0')
    disc(x+a,y+b,r,['#edfdff','#ddf4fb','#f4f4ff','#ccecf7'][i%4])
    disc(x+a-r*.3,y+b-r*.38,r*.29,'white')
  }
}
function drop(x,y,i){
  pen.save()
  pen.translate(x,y)
  pen.scale(i%3===0?1:.73,i%3===0?1:.73)
  pen.beginPath()
  pen.moveTo(0,-17)
  pen.bezierCurveTo(-32,21,32,21,0,-17)
  pen.fillStyle='#50addad9'
  pen.fill()
  pen.lineWidth=1.6
  pen.strokeStyle='#397890'
  pen.stroke()
  disc(-4,0,2.8,'white')
  pen.restore()
}
function paint(){
  pen.clearRect(0,0,400,400)
  if(phase<2)guest.spots.forEach(([x,y],i)=>stain(x,y,i))
  if(phase===1){
    pen.globalCompositeOperation='destination-out'
    points.forEach(([x,y],i)=>{if(hit.has(i))disc(x,y,30,'black')})
    pen.globalCompositeOperation='source-over'
  }
  if(phase===1||phase===2){
    // Paint in a stable scattered order so the bubbles overlap naturally.
    for(const k of layers){
      if(hit.has(k)===(phase===1))foam(...points[k],k)
    }
  }
  if(phase===3)points.forEach(([x,y],i)=>{if(!hit.has(i))drop(x,y,i)})
}
