const $=id=>document.getElementById(id)
const dialog=document.querySelector('dialog')
const storage='playnest.cave-run.1'
const prefs={speed:1,muted:false,stars:[],treasures:[]}
try{Object.assign(prefs,JSON.parse(localStorage.getItem(storage)))}catch{}
function save(){try{localStorage.setItem(storage,JSON.stringify(prefs))}catch{}}
let audio
function sound(freq,fall=false){
  if(prefs.muted)return
  try{
    audio??=new AudioContext()
    if(audio.state==='suspended')audio.resume()
    const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
    osc.frequency.setValueAtTime(freq,now)
    osc.frequency.exponentialRampToValueAtTime(freq*(fall ? .45 : 1.36),now+.12)
    gain.gain.setValueAtTime(.05,now)
    gain.gain.exponentialRampToValueAtTime(.0001,now+.22)
    osc.connect(gain).connect(audio.destination)
    osc.start();osc.stop(now+.23)
  }catch{}
}
const modes=['简单','中等','难','非常难']
const buttons=modes.map((name,i)=>{
  const b=document.createElement('button')
  b.textContent=name
  b.title=speeds[i]+' 格/秒'
  b.onclick=()=>{prefs.speed=i;settings();save();toast('巨蛇速度 · '+speeds[i]+' 格/秒')}
  document.querySelector('nav').append(b)
  return b
})
function settings(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',prefs.speed===i))
  $('sound').textContent=prefs.muted?'音效关':'音效开'
}
$('sound').onclick=()=>{prefs.muted=!prefs.muted;settings();save();sound(550)}
let s,level,cam,started,ended,pickMode,particles,toastTimer
let line=[],pointer=null,initial=null,lastPoint=null,lastTime=0
const camera=()=>Math.max(0,s.hero.y-6)
function toast(message){
  clearTimeout(toastTimer)
  $('toast').textContent=message
  toastTimer=setTimeout(()=>$('toast').textContent='',1550)
}
function cancel(){
  line=[]
  pointer=initial=lastPoint=null
}
function status(){
  $('pick').setAttribute('aria-pressed',pickMode)
  $('pick').disabled=!s.picks
  $('pick').querySelector('span').textContent=pickMode?'收起镐子 × '+s.picks:'镐子 × '+s.picks
  $('loot').textContent=s.loot?'◆ 1/1':'◇ 0/1'
  $('loot').title=caves[level].treasure
  $('note').textContent=pickMode?'可连续敲矿 · 再点镐子收起':!started?'沿白点连 3 块同色矿石，松手开跑':s.loot?'宝物到手！连线开路，带它逃出去':s.board.includes(barrel)?'点红桶引爆 · 挖通后点宝箱取宝':'点通道走位 · 挖通后点宝箱取宝'
}
function start(index){
  if(dialog.open)dialog.close()
  cancel()
  level=index
  s=createRun(caves[index])
  cam=camera()
  particles=[]
  started=ended=pickMode=false
  toast('')
  $('levels').textContent='☰ '+(level+1)+' · '+caves[level].name
  status()
  lastTime=performance.now()
}
function modal(title,body,actions){
  cancel()
  $('title').textContent=title
  $('content').innerHTML=body
  $('actions').replaceChildren()
  for(const [text,handler] of actions){
    const b=document.createElement('button')
    b.textContent=text
    b.onclick=handler
    $('actions').append(b)
  }
  $('actions').lastChild.className='primary'
  if(!dialog.open)dialog.showModal()
}
function resume(){dialog.close();lastTime=performance.now()}
function pause(){
  if(dialog.open)return
  modal('暂停了',`<p>按住一块矿石，沿上下左右或斜角滑过至少 3 块同色矿石。回滑一步能撤销，松手只清掉连过的矿石。</p>
  <p>通道永久保留。人物自动跑到能到达的最高处，也能点通道走位。蛇会走最短路，小心帮它开近道！</p>
  <p>点红桶炸开九宫格，邻桶会连爆。石壁挡得住爆炸，宝箱也不会炸坏。接通后点宝箱，走到它旁边的格子还不够。带宝逃出才能收藏。</p>
  <p>首次开路后开始追赶。镐子可连续敲两次，再点按钮收起。剩几把就多得几颗星。巨蛇当前每秒走 ${speeds[prefs.speed]} 格。</p>`,[['选关',menu],['继续',resume]])
}
function menu(){
  modal('选择洞穴',caves.map((g,i)=>`<button aria-current="${i===level}">${String(i+1).padStart(2,'0')}　${g.name}<span>${prefs.treasures[i]?'◆':'◇'}　${stars(prefs.stars[i]||0)}</span></button>`).join(''),[[ended?'重玩本关':'继续本关',ended?()=>start(level):resume]])
  Array.from($('content').children).forEach((b,i)=>b.onclick=()=>{if(i===level&&!ended)resume();else start(i)})
}
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function finish(result){
  ended=true
  const won=result==='won',n=1+s.picks
  if(won){
    if(s.loot)prefs.treasures[level]=true
    prefs.stars[level]=Math.max(prefs.stars[level]||0,n)
    save()
  }
  sound(won?920:170,!won)
  const next=won&&level<caves.length-1
  modal(won?'逃出生天！':'巨蛇追上来了！',won?
    '<div class="stars">'+stars(n)+'</div><p>你逃出了'+caves[level].name+'，用了 '+(2-s.picks)+' 把镐子。</p><p>'+(s.loot?'◆ 带出了「'+caves[level].treasure+'」':'◇ 还可以挑战带出「'+caves[level].treasure+'」')+' · 收藏 '+prefs.treasures.filter(Boolean).length+'/'+caves.length+'</p>':
    '<p>试试少挖几块，留下挡住蛇的矿石。也可以随时调低速度。</p>',
    [['选关',menu],['再来一次',()=>start(level)],...(next?[['下一关',()=>start(level+1)]]:[])])
}
$('levels').onclick=menu
$('pause').onclick=pause
$('retry').onclick=()=>start(level)
$('pick').onclick=()=>{pickMode=!pickMode;cancel();status()}
dialog.oncancel=e=>{e.preventDefault();if(!ended)resume()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!ended)pause()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open){e.preventDefault();pause()}})
function excavate(tiles){
  if(!started)lastTime=performance.now()
  started=true
  const before=gap(s)
  let blasts=0
  for(const i of tiles){
    const gem=s.board[i]
    if(gem===barrel)blasts++
    s.board[i]=open
    for(let k=0;k<10;k++){
      particles.push({x:col(i)*100,y:row(i)*100,vx:Math.random()*460-230,vy:Math.random()*400-300,
        size:4+Math.random()*9,color:palette[gem===barrel?3:gem][k%3],life:.23+Math.random()*.21})
    }
  }
  if(blasts){
    sound(160,true)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      canvas.animate([{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'none'}],{duration:105,iterations:2})
    }
  }else sound(tiles.length>4?740:470)
  plan(s)
  if(gap(s)<before-1.3)toast('小心，蛇抄近路了！')
  else if(blasts)toast((blasts>1?blasts+' 桶连爆！':'轰！')+'炸开 '+(tiles.length-blasts)+' 块矿石')
  else if(!s.hero.path.length)toast('通道还没接上，试试从脚边挖')
  if(!s.picks)pickMode=false
  status()
}
function point(e){
  const r=canvas.getBoundingClientRect()
  return {x:(e.clientX-r.left)*W/r.width-30,y:(e.clientY-r.top)*H/r.height+cam*100}
}
function tile(p){
  const x=Math.floor(p.x/100),y=Math.floor(p.y/100)
  return x<0||x>=7?-1:cell(x,y)
}
function trace(p){
  // Resample fast swipes, excluding tile corners so diagonals do not snag.
  const dx=p.x-lastPoint.x,dy=p.y-lastPoint.y
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/14))
  for(let k=1;k<=steps;k++){
    const x=lastPoint.x+dx*k/steps,y=lastPoint.y+dy*k/steps
    if(Math.hypot(x%100-50,y%100-50)>41)continue
    if(extend(s.board,line,tile({x,y})))sound(Math.min(1000,330+line.length*45))
  }
  lastPoint=p
}
canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||pointer!==null||dialog.open||ended)return
  canvas.setPointerCapture(e.pointerId)
  pointer=e.pointerId
  lastPoint=point(e)
  initial=tile(lastPoint)
  if(!pickMode&&extend(s.board,line,initial))sound(370)
}
canvas.onpointermove=e=>{
  if(pointer!==e.pointerId||!line.length)return
  const samples=e.getCoalescedEvents?.()
  if(samples?.length){
    for(const sample of samples)trace(point(sample))
  }else trace(point(e))
}
canvas.onpointerup=e=>{
  if(pointer!==e.pointerId)return
  const end=point(e)
  if(line.length)trace(end)
  if(pickMode&&initial===tile(end)){
    if(s.board[initial]>=0&&s.picks>0){
      s.picks--
      excavate([initial])
    }else toast('镐子只能敲彩色矿石')
  }else if(line.length>=3)excavate(line)
  else if(line.length)toast('至少连 3 块相邻的同色矿石')
  else if(!pickMode&&initial===tile(end)){
    if(s.board[initial]===barrel)excavate(blast(s.board,initial))
    else if(s.board[initial]===chest){
      if(!visitChest(s,initial))toast('宝箱还没接通，先挖一条路')
    }
    else if(!started)toast('先连 3 块同色矿石开路')
    else if(s.board[initial]===open){
      if(route(s.board,s.hero.at,initial).length){
        plan(s,initial)
      }else if(initial!==s.hero.at)toast('这里还没打通')
    }else toast('深灰色岩壁不能挖')
  }
  cancel()
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(e.pointerId===pointer)cancel()}
canvas.oncontextmenu=e=>e.preventDefault()
function frame(now){
  const dt=Math.min(.25,Math.max(0,(now-lastTime)/1000))
  lastTime=now
  if(!dialog.open&&!ended){
    if(started){
      let time=dt
      while(time>0){
        const step=Math.min(time,1/60)
        const hadLoot=s.loot
        const result=tick(s,step,prefs.speed)
        if(!hadLoot&&s.loot){
          status()
          toast('◆ 找到「'+caves[level].treasure+'」')
          sound(925)
        }
        if(result){finish(result);break}
        time-=step
      }
    }
    if(pointer===null)cam+=(camera()-cam)*(1-Math.exp(-12*dt))
    for(const p of particles){
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=650*dt;p.life-=dt
    }
    particles=particles.filter(p=>p.life>0)
    const d=gap(s)
    const distanceText='蛇距 '+d.toFixed(1)+' 格'
    if($('meters').textContent!==distanceText)$('meters').textContent=distanceText
    $('meters').style.color=d<2.5?'#ff9086':'#b4e9b5'
    $('fill').style.width=(1-s.hero.y/row(s.start))*100+'%'
    $('danger').style.opacity=Math.max(0,1-d/3)
    render(s,now/1000,cam,line,particles,!started&&!line.length&&!pickMode)
  }
  requestAnimationFrame(frame)
}
canvas.width=W
canvas.height=H
settings()
start(0)
requestAnimationFrame(frame)
