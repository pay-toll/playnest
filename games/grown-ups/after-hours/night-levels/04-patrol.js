// Positions are indexed row-major. A pause has an explicit facing, including the look back.
const trip=[
  {name:'起床',target:5,tiles:[6,13]},
  {name:'喝水',target:18,tiles:[20,19,26,25,25,25]},
  {name:'查电脑',target:42,tiles:[32,39,38,37,36,36,36]},
  {name:'回床',target:5,tiles:[37,38,39,32,25,26,19,12,5]}
]
const rounds=trip.flatMap((phase,k)=>phase.tiles.map((pos,i)=>({
  pos,phase:k,stop:phase.tiles[i+1]===pos,
  warn:k===1&&i===3,look:k===1&&i===4,
  check:k===2&&i===phase.tiles.length-2
})))
const nightRoute=rounds.map(r=>r.pos)
levels.push({
  title:'起夜喝水',icon:['cooler'],summary:'避开她的视线，回床装睡',
  patrolling:true,tasks:['pc','bed'],
  props:{
    closet:['躲进衣柜','衣柜','在相邻格躲进柜子。藏好后点等一回合，让老婆过去。点衣柜上下左右任意空格就能出去。'],
    cooler:['饮水机','饮水机','老婆喝完水会检查左下角的电脑，再回床找你。'],
  },
  describe(type,i,title,tip){
    if(i===nightRoute[state.turn]){
      title='老婆 · 起夜喝水'
      tip='箭头是她的朝向，前方最多看 4 格。身后可以贴着走，左右紧邻也会被抓。家具能挡视线，黄框是下回合新增的危险区。'
    }else if(type==='bed')tip='钻进被窝后会自动装睡到她回来。电脑没关，仍会被发现。'
    else if(type==='hero'||type==='floor')tip='可以等一回合让她先走。她背后的格子可以走，但要避开红格和黄框。'
    else if(type==='pc')tip='她喝完水会过来检查电脑。提前关机，再赶回床上装睡。'
    return [title,tip]
  },
  rules:'箭头是她的朝向。正后方贴身安全，侧面贴身会被抓。问号出现后还有一回合躲藏。她回床时，你必须已在被窝里。',
  items:[[5,'bed',2,2],[2,'window',2],[18,'cooler'],[42,'pc',2],[40,'closet'],[45,'closet'],
    [28,'sofa',2],[30,'sofa',2],[33,'sofa',2],[46,'sofa',2],
    [15,'sofa',2],[0,'plant'],[7,'plant'],[21,'plant'],[48,'plant']],
  intro:'先关左边电脑。她喝水时会回头！正后方贴身安全，侧面贴身会被抓。',
  ending:'她亲了你一下，拉好被子。你差点没忍住笑。'
})
function facing(turn){
  const r=rounds[turn]
  if(r.warn)return -7
  if(r.look||r.stop)return 7
  return nightRoute[turn+1]-r.pos||-7
}
// Trace each sight line between tile centres. Two touching corners block a diagonal.
function unobstructed(from,to){
  const dx=to%7-from%7,dy=Math.floor(to/7)-Math.floor(from/7)
  const stepX=Math.sign(dx),stepY=Math.sign(dy)*7
  const wall=i=>cells[i]?.solid&&cells[i].type!=='bed'
  let tile=from,x=0,y=0
  while(tile!==to){
    const crossX=(2*x+1)*Math.abs(dy),crossY=(2*y+1)*Math.abs(dx)
    if(crossX===crossY&&wall(tile+stepX)&&wall(tile+stepY))return false
    if(crossX<=crossY){tile+=stepX;x++}
    if(crossY<=crossX){tile+=stepY;y++}
    if(wall(tile))return false
  }
  return true
}
function patrolView(turn){
  const pos=nightRoute[turn]
  if(pos===undefined)return new Set()
  const sight=new Set([pos]),dir=facing(turn)
  const dx=dir%7,dy=Math.trunc(dir/7)
  for(let tile=0;tile<56;tile++){
    if(cells[tile]?.solid)continue
    const x=tile%7-pos%7,y=Math.floor(tile/7)-Math.floor(pos/7)
    const depth=x*dx+y*dy,side=Math.abs(x*dy-y*dx)
    if(depth===0&&side===1)sight.add(tile)
    if(depth>0&&depth<=4&&side<=Math.ceil(depth/2)&&unobstructed(pos,tile))sight.add(tile)
  }
  return sight
}
function installPatrol(){
  const actor=document.createElement('div')
  actor.id='guard'
  actor.className='actor'
  actor.innerHTML=arrival(true)+'<b></b>'
  actor.querySelector('svg').setAttribute('viewBox','32 0 296 305')
  $('floor').append(actor)
  $('itinerary').innerHTML=trip.map(p=>'<span>'+p.name+'</span>').join('')
}
function canFollow(turn,from,to){
  const dir=facing(turn)
  return to===nightRoute[turn]&&from===to-dir&&nightRoute[turn+1]===to+dir&&
    !patrolView(turn+1).has(to)
}
function drawPatrol(){
  const s=state,turn=s.turn,{pos,phase,stop,warn,look}=rounds[turn]
  const guard=$('guard'),left=nightRoute.length-1-turn
  guard.style.cssText=place(pos)
  guard.querySelector('b').textContent=({1:'→','-1':'←',7:'↓','-7':'↑'})[facing(turn)]
  guard.classList.toggle('busy',stop)
  guard.classList.toggle('turning',warn)
  guard.classList.toggle('looking',look)
  guard.classList.toggle('checking',stop&&phase===2)
  for(const [i,label] of [...$('itinerary').children].entries()){
    label.className=i===phase?'current':i<phase?'passed':''
    label.textContent=(i<phase?'✓ ':'')+trip[i].name
  }
  $('hero').hidden=!!s.hideout||s.inBed
  $('preview').disabled=!s.done&&(s.inBed||s.resolving)
  $('wake').textContent='距回床 '+left+' 回合'
  $('wake').style.setProperty('--w',(100*turn/(nightRoute.length-1))+'%')
  $('zone').textContent=warn?'她要回头！快避开黄框':look?'她在回头看！':'红格会被抓 · 黄框下回合危险'
  $('mode').textContent='等一回合'
  $('goal').textContent=s.inBed?'已躺好 · 装睡中':s.hideout?'藏好了 · 看准时机离开':'目标 · '+names[task()]
  const now=patrolView(turn),soon=patrolView(turn+1)
  if(s.hideout){
    $('act').textContent='点相邻空格出去'
    $('act').disabled=true
  }
  if(s.inBed||s.resolving){
    $('mode').disabled=$('act').disabled=true
    $('act').textContent=s.inBed?'等她回来…':'被发现了'
  }
  const follow=!s.hideout&&!s.inBed&&!s.done&&canFollow(turn,s.pos,pos)
  if(follow){
    now.delete(pos)
    $('zone').textContent='正后方安全 · 点她脚下跟走一格'
  }
  for(let i=0;i<56;i++){
    const el=$('tile'+i)
    if(!el)continue
    el.classList.toggle('red',now.has(i)&&!cells[i]?.solid)
    el.classList.toggle('warning',soon.has(i)&&!now.has(i)&&!cells[i]?.solid)
    el.classList.toggle('occupied',s.hideout===i)
    el.classList.toggle('destination',i===trip[phase].target)
    if(s.hideout)el.classList.toggle('near',canExit(i))
    if(s.done||s.inBed||s.resolving)el.classList.remove('near')
    if(s.inBed)el.classList.remove('target')
    const status=now.has(i)?'，当前视线':soon.has(i)?'，下一回合视线':''
    if(status)el.setAttribute('aria-label',el.getAttribute('aria-label')+status)
  }
}
function resolveTrip(win,message){
  const s=state
  s.resolving=true
  $('note').textContent=message
  playFx(win?'win':'alert')
  draw()
  const delay=win?playGoodnight():1000
  setTimeout(()=>{
    if(state!==s)return
    finish(win)
    draw()
  },delay)
}
function patrolTurn(message,from=null){
  const s=state
  if(s.done||s.waking||s.resolving)return
  chosen=null
  const visible=()=>!s.inBed&&!s.hideout&&patrolView(s.turn).has(s.pos)
  const following=from!==null&&canFollow(s.turn,from,s.pos)
  if(!following&&visible())return resolveTrip(false,'她看见你了：“这么晚你还在客厅干嘛？”')
  if(following)message='你贴着她的背后跟了一步。留意她会不会转身！'
  s.turn++
  const round=rounds[s.turn]
  if(s.turn===rounds.length-1){
    return resolveTrip(s.inBed,s.inBed?'她轻轻躺了回来……':'她掀开被子：“人呢？！”')
  }
  if(visible())return resolveTrip(false,round.look?'她一回头：“我就知道背后有人！”':'她一转头就看见了你：“还不睡？”')
  if(round.check&&cells[42].type==='pc'){
    return resolveTrip(false,'她盯着亮着的屏幕：“你不是说早就关机了吗？”')
  }
  if(s.hideout){
    message='你藏在衣柜里。'
  }else if(!s.inBed&&available(cells[5])&&adjacent(cells[5])){
    chosen=cells[5]
    message='站在床边还不算！点「钻进被窝」装睡。'
  }
  if(round.warn)message=s.hideout?'她要回头！先别出柜。':'她放下了杯子……下一回合回头！躲进衣柜或离开黄框。'
  if(round.look)message=s.hideout?'她回头了。躲好，等她走过。':'“怎么感觉背后有人？” 她正在看走廊。'
  if(round.stop&&round.phase===2)message=round.check?'她检查了电脑：“嗯，已经关了。”':'她在检查电脑！'
  if(round.phase===3&&rounds[s.turn-1].phase!==3)message=s.inBed?'她回来了，忍住别笑！':'电脑检查通过，她要回床了！'
  $('note').textContent=message
  draw()
  if(s.inBed){
    setTimeout(()=>{
      if(state===s)patrolTurn('你在被窝里装睡，等她回来。')
    },round.stop?760:245)
  }
}
function canExit(i){
  return distance(state.hideout,i)===1&&!cells[i]?.solid&&i!==nightRoute[state.turn]
}
function patrolAction(){
  const s=state
  if(s.inBed||s.resolving||s.hideout)return
  if(!available(chosen))return
  const t=chosen.type
  playFx('pick')
  if(t==='bed'){
    s.inBed=true
    const sleeper=document.createElement('span')
    sleeper.id='pretend'
    sleeper.innerHTML=picture('sleeping')
    sleeper.querySelector('svg').setAttribute('viewBox','5 -2 50 40')
    $('tile5').append(sleeper)
    patrolTurn('你钻进被窝装睡。接下来自动等她回来。')
  }else if(t==='closet'){
    s.pos=s.hideout=chosen.id
    patrolTurn()
  }else{
    chosen.type='off'
    s.step++
    patrolTurn('已关机！中间只有一条路。留意箭头，等她背对你再走。')
  }
}
