const canvas=document.querySelector('canvas')
const ctx=canvas.getContext('2d')
const W=760,H=1050
const palette=[
 ['#ff7589','#f53e57','#ae153d','#6a193d'],
 ['#84dfff','#369cf1','#2651ce','#162d84'],
 ['#9bffbc','#29d59b','#0d9679','#085459'],
 ['#fff59e','#ffbf38','#e87817','#9f4327'],
 ['#edb4ff','#c47af9','#8941cd','#532281']
]
const dark='#181326'
let c=ctx
function round(x,y,w,h,r,color,line,lw=3){
  c.beginPath();c.roundRect(x,y,w,h,r)
  fill(color,line,lw)
}
function fill(color,line,lw){
  if(color){c.fillStyle=color;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=lw;c.stroke()}
}
function oval(x,y,w,h,color,line,lw=3){
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);fill(color,line,lw)
}
function poly(pts,color,line,lw=3){
  c.beginPath()
  for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
  if(color)c.closePath()
  fill(color,line,lw)
}
function gradient(y1,y2,a,b){
  const g=c.createLinearGradient(0,y1,0,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g
}
function label(s,x,y,size,color){
  c.font='bold '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle'
  c.fillStyle=color;c.fillText(s,x,y)
}
function sprite(draw){
  const img=document.createElement('canvas')
  img.width=img.height=200
  c=img.getContext('2d')
  c.scale(2,2);c.translate(50,50)
  c.lineJoin=c.lineCap='round'
  draw()
  c=ctx
  return img
}
const gems=palette.map(([a,b,d,e],i)=>sprite(()=>{
  round(-47,-46,94,96,19,dark)
  round(-44,-44,88,90,17,e)
  round(-44,-45,88,83,16,gradient(-41,39,a,d))
  poly([-41,-29,-26,-42,28,-42,41,-28,26,-18,-26,-18],a)
  poly([-41,22,-24,12,24,12,41,22,30,35,-30,35],d)
  round(-32,-33,64,60,13,gradient(-30,24,b,d))
  round(-29,-31,58,56,11,gradient(-31,24,a,b))
  poly([-36,-24,-30,-34,-17,-37],null,'#ffffffb8',6)
  oval(32,23,3,3,'#ffffff85')
  const pale='#ffffffab'
  if(i===0)poly([0,-14,12,-3,0,10,-12,-3],pale)
  if(i===1)oval(0,-3,10,10,null,pale,5)
  if(i===2)poly([-11,4,0,-10,11,4],null,pale,6)
  if(i===3)poly([-12,-3,12,-3,0,-3,0,-15,0,9],null,pale,5)
  if(i===4)poly([-10,-10,10,4,-10,4,10,-10],null,pale,4)
}))
const stones=[0,1,2].map(k=>sprite(()=>{
  const v=5*k
  round(-50,-50,100,100,7,'#292333')
  poly([-50,-34,-30,-49,29,-49,49,-27,49,27,28,49,-33,49,-50,26],'#383444',dark,3)
  poly([-49,-34,-31,-49,29,-48,49,-27,23-v,-20,-25,2-v,-44,32],'#706176')
  poly([-25,2-v,23-v,-20,49,-27,45,12,24,34,-21,37,-44,32],'#51475e')
  poly([-36,-30,-26,-38,-7,-38],null,'#938096',4)
  poly([28,47,7,31,13,16,6,-2],null,'#302938',4)
  oval(-19,12,6,4,'#433b51');oval(-9,18,3,3,'#433b51')
}))
const miner=sprite(()=>{
  round(-34,-10,68,43,14,'#94472d',dark,5)
  round(-24,-10,48,49,10,'#299cba',dark,5)
  round(-23,21,46,9,3,'#7f4432',dark,3)
  round(-5,21,10,10,2,'#ffd365')
  oval(-28,13,7,10,'#ffb46a',dark)
  oval(28,13,7,10,'#ffb46a',dark)
  round(-30,-27,60,43,19,'#ffc089',dark,5)
  for(const x of [-13,13])oval(x,-3,4,6,dark)
  oval(0,7,4,4,'#864130')
  round(-33,-43,66,30,16,'#ffa329',dark,5)
  round(-9,-46,18,23,6,'#ffdb60',dark)
  round(-39,-23,78,11,6,'#ffdb60',dark,4)
  oval(0,-25,13,13,'#5d5660',dark,4)
  oval(0,-25,9,9,'#fffacc')
})
const head=sprite(()=>{
  oval(0,0,39,45,'#0c544b',dark,6)
  oval(0,-3,36,39,gradient(-39,36,'#a4eb66','#25ac67'))
  for(const k of [-1,1]){
    c.save();c.scale(k,1)
    oval(19,-4,13,14,'#ffe771',dark,4)
    oval(17,-4,3,10,dark)
    poly([4,4,34,13],null,'#154838',7)
    oval(10,-28,3,4,'#165944')
    poly([21,-28,29,-31,27,-19],'#fff')
    c.restore()
  }
  poly([0,8,10,20,0,33,-10,20],'#177747')
})
function serpent(s,t){
  const a=s.snake
  for(let i=s.trail.length-1;i>=0;i--){
    const p=s.trail[i]
    oval(p.x*100,p.y*100,33-i*.37,33-i*.37,'#10282c')
  }
  for(let i=s.trail.length-1;i>=0;i--){
    const p=s.trail[i],r=29-i*.37
    oval(p.x*100,p.y*100,r,r,i%6<2?'#188058':'#51c562')
    if(i%6===0)oval(p.x*100-4,p.y*100-6,r*.55,r*.34,'#a5ee6c')
  }
  const next=a.path[0]??s.hero.at
  c.save()
  c.translate(a.x*100,a.y*100)
  c.rotate(Math.atan2(col(next)-a.x,a.y-row(next)))
  const y=-57-8*Math.sin(t*6)
  poly([0,-34,0,y,8,y-9,0,y,-8,y-9],null,'#ff6982',5)
  c.drawImage(head,-54,-54,108,108)
  c.restore()
}
function torch(x,y,t){
  const g=c.createRadialGradient(x,y,0,x,y,106)
  g.addColorStop(0,'#ffb93e77');g.addColorStop(1,'#fd883000')
  oval(x,y,106,106,g)
  round(x-6,y,12,44,5,'#854434',dark,4)
  round(x-13,y,26,12,4,'#aa8171',dark,4)
  oval(x,y-10,12,21,'#ff7928')
  poly([x-10,y-8,x+4*Math.sin(t*9),y-42,x+10,y-8],'#ff9229')
  oval(x,y-9,7,12,'#ffe980')
}
const powder=sprite(()=>{
  round(-36,-30,72,74,14,'#7f2435',dark,6)
  round(-32,-29,64,64,10,'#e94135')
  for(const y of [-28,19])round(-39,y,78,12,4,'#ffd079',dark,3)
  poly([-8,-13,9,-13,0,-1,14,-1,-9,17,-3,5,-15,5],'#fff0a1')
  poly([0,-29,6,-41,20,-40],null,'#f8ab49',6)
})
const chestArt=sprite(()=>{
  round(-42,-29,84,64,10,'#ba542a',dark,6)
  round(-40,-31,80,32,10,'#ffae38','#ffea89',4)
  for(const x of [-32,20])round(x,-31,12,65,3,'#ffdc66','#7e371e',3)
  round(-43,-6,86,11,3,'#ffda55','#722e21',3)
  round(-12,-9,24,23,4,'#fff196','#71342a',3)
  oval(0,2,4,6,'#753120')
})
function render(s,t,cam,line,particles,idle){
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  c.lineJoin=c.lineCap='round'
  c.fillStyle='#211d30';c.fillRect(0,0,W,H)
  c.save();c.translate(80,50-cam*100)
  const lo=Math.max(0,Math.floor(cam)),hi=Math.min(s.board.length/7,Math.ceil(cam+10.5))
  for(let y=lo;y<hi;y++){
    for(let x=-1;x<=7;x++){
      const i=cell(x,y),tile=x<0||x===7?rock:s.board[i]
      const X=x*100,Y=y*100
      if(tile===rock)c.drawImage(stones[(i+3)%3],X-50,Y-50,100,100)
      else if(tile===barrel){
        c.drawImage(powder,X-50,Y-50,100,100)
        oval(X+21,Y-40,8+3*Math.sin(t*12),8,'#ffcf54')
        oval(X+21,Y-40,4,4,'#fffbe2')
      }else if(i===exit){
        round(X-43,Y-44,86,94,[43,43,0,0],gradient(Y-43,Y+48,'#fffacc','#62d9b7'),'#ffd989',5)
        label('出口',X,Y+8,31,'#194841')
      }else if(tile>=0)c.drawImage(gems[tile],X-50,Y-50,100,100)
      else{
        oval(X-18,Y+24,7,4,'#3c3249')
        oval(X+22,Y-17,4,4,'#514056')
      }
    }
    if(y%4===1)torch(-62,100*y,t)
    if(y%4===3)torch(662,100*y,t+1)
  }
  // Show the actual passage through diagonal corners, even between two solid walls.
  for(let i=lo*7;i<hi*7;i++){
    if(s.board[i]!==open)continue
    for(const k of [-1,1]){
      if(col(i)+k<0||col(i)+k>6||s.board[i+7+k]!==open)continue
      const x=(col(i)+k*.5)*100,y=(row(i)+.5)*100
      poly([x-17*k,y-17,x+17*k,y+17],null,'#211d30',33)
    }
  }
  if(!s.loot){
    const x=col(s.chest)*100,y=row(s.chest)*100
    oval(x,y,48,48,'#ffc43b35')
    c.drawImage(chestArt,x-50,y-50+4*Math.sin(t*3),100,100)
    poly([x-22,y-47,x-18,y-37,x-9,y-34,x-18,y-31,x-22,y-21,x-26,y-31,x-35,y-34,x-26,y-37],'#fffad1')
  }
  if(idle&&s.start===s.hero.at){
    const first=s.solution[0].slice().reverse()
    c.globalAlpha=.85+.14*Math.sin(t*5)
    poly(first.flatMap(i=>[col(i)*100,row(i)*100]),null,'#ffffff80',9)
    for(const i of first)round(col(i)*100-44,row(i)*100-45,88,87,15,null,'#fff',5)
    const f=(t*.9)%1*(first.length-1),k=Math.floor(f),a=first[k],b=first[k+1]
    oval(100*(col(a)+(col(b)-col(a))*(f-k)),100*(row(a)+(row(b)-row(a))*(f-k)),14,14,'#fff','#462842',3)
    c.globalAlpha=1
  }
  if(line.length){
    const coords=line.flatMap(i=>[100*col(i),100*row(i)])
    for(const i of line)round(col(i)*100-45,row(i)*100-46,90,90,16,null,line.length>=3?'#fffbd5':'#fff',6)
    poly(coords,null,'#39244caa',23)
    poly(coords,null,'#fff',12)
    for(const i of line)oval(col(i)*100,row(i)*100,11,11,'white')
    const last=line.at(-1)
    oval(col(last)*100+25,row(last)*100-23,20,20,line.length>=3?'#166252':'#403b54','#fff')
    label(line.length,col(last)*100+25,row(last)*100-23,25,'white')
  }
  for(const p of particles){
    c.globalAlpha=Math.min(1,p.life*4)
    oval(p.x,p.y,p.size,p.size,p.color)
  }
  c.globalAlpha=1
  serpent(s,t)
  const h=s.hero,walking=h.path.length>0
  c.save()
  c.translate(h.x*100,h.y*100)
  oval(0,37,40,11,'#100d1c88')
  const stride=walking?8*Math.cos(t*22):0
  for(const k of [-1,1])oval(k*14,37+k*stride,11,9,'#4e3541',dark,4)
  c.translate(0,walking?-Math.abs(stride):Math.sin(t*3)*2)
  c.drawImage(miner,-50,-50,100,100)
  if(s.loot)c.drawImage(chestArt,12,4,42,42)
  c.restore()
  c.restore()
  if(s.snake.y-cam>9.96){
    round(285,H-58,190,48,22,'#16211fee','#7acd87')
    label('▼ 蛇距 '+gap(s).toFixed(1)+' 格',380,H-34,24,'#b7f19a')
  }
}
