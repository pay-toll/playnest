const $=id=>document.getElementById(id)
const baseRules=$('rules').textContent
const names={closet:'躲进衣柜',cooler:'饮水机',delivery:'开门取餐',phone:'发消息 +5 步',fridge:'藏进冰箱',door:'大门',brick:'捡起积木',pc:'关电脑',bed:'钻进被窝',food:'倒猫粮',ball:'捡起皮球',duck:'收起小鸭',cup:'收好杯子',kettle:'烧水',noodles:'泡面吃掉',bin:'丢掉面盒',board:'旧地板',plant:'盆栽',sofa:'沙发',window:'窗户',off:'已关机',safe:'空桌'}
const levels=[
  {title:'最后一局',ending:'她往旁边挪了挪，给你留了半张床。',tasks:['pc','bed'],items:[[49,'pc',2],[17,'duck'],[35,'plant']],intro:'电脑还亮着！点左下角电脑，再按下方按钮关机。'},
  {title:'深夜泡面',ending:'面盒没了，厨房也安静了。',tasks:['kettle','noodles','bin','bed'],items:[[0,'kettle'],[28,'noodles'],[55,'bin'],[15,'duck'],[49,'plant']],intro:'水开后 8 步内去泡面，超时水壶会响。可以先清路。'},
  {title:'外卖到了',ending:'老婆翻了个身：“冰箱里的烤串，明早给我留两串。”',
    customLayout:true,tasks:['delivery','fridge','bed'],deadline:9,
    items:[[0,'delivery'],[53,'phone'],[55,'fridge'],[15,'duck'],[29,'brick'],[38,'sofa',2],[43,'ball'],[32,'plant']],
    intro:'9 步内走到门右侧取餐。手机可多争取 5 步，踮脚算 2 步。'},
  patrolLevel
]
const toys=['ball','duck','brick']
const furniture=[[46,'brick'],[30,'sofa',2],[37,'ball']]
const common=[[5,'bed',2,2],[2,'window',2],[21,'food'],[25,'cup'],[33,'board'],[34,'board'],[7,'plant']]
const patrol=[22,23,24,23]
const mealSteps=5
// -1 is the bowl. From there, rejoin the patrol via the adjacent tile.
function catTile(s){return s.cat===-1?21:patrol[s.cat]}
function nextCat(s){return (s.cat+1)%patrol.length}
function drawCat(s){
  const cat=$('cat'),i=catTile(s),next=patrol[nextCat(s)]
  cat.style.cssText=place(i)+(i===s.pos?'transform:translateX(-35%) scale(.78)':'')
  cat.classList.toggle('eating',s.meal>0)
  const label=cat.querySelector('b')
  label.textContent=s.meal?s.meal+'步':next>i?'→':'←'
  label.className=s.meal?'':next>i?'right':'left'
  label.title=s.meal?'还吃 '+s.meal+' 步':'下一步往'+(next>i?'右':'左')
  label.setAttribute('aria-label',label.title)
}
const distance=(a,b)=>Math.abs(a%7-b%7)+Math.abs(Math.floor(a/7)-Math.floor(b/7))
const place=(i,w=1,h=1)=>`left:${i%7*100/7}%;top:${Math.floor(i/7)*12.5}%;width:${w*100/7}%;height:${h*12.5}%`
let state,objects,cells,chosen
function start(level){
  $('floor').inert=false
  $('floor').classList.remove('awake')
  $('preview').disabled=$('walk').disabled=false
  const watching=!!levels[level].patrolling
  $('floor').classList.toggle('patrolling',watching)
  $('itinerary').hidden=!watching
  $('rules').textContent=watching?'箭头是她的朝向。正后方贴身安全，侧面贴身会被抓。问号出现后还有一回合躲藏。她回床时，你必须已在被窝里。':baseRules
  state={level,watching,inBed:false,resolving:false,turn:0,hideout:null,step:0,pos:51,wake:0,sounds:[],quiet:5,sneak:false,cat:0,meal:0,fed:false,clock:levels[level].deadline??null,meow:0,done:false,moves:0}
  chosen=null
  objects=[]
  cells=Array(56).fill(null)
  $('overlay').hidden=true
  $('floor').innerHTML='<div class="rug" style="'+place(29,4,3)+'"></div>'
  for(const [id,type,w=1,h=1] of watching?levels[level].items:[...common,...(levels[level].customLayout?[]:furniture),...levels[level].items]){
    const tiles=[]
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)tiles.push(id+y*7+x)
    const obj={id,type,w,h,tiles,solid:type!=='board'&&!toys.includes(type)}
    objects.push(obj)
    tiles.forEach(i=>cells[i]=obj)
  }
  for(let i=0;i<56;i++){
    const o=cells[i]
    if(o && o.id!==i)continue
    const el=document.createElement('button')
    el.id='tile'+i
    el.style.cssText=place(i,o?.w,o?.h)
    bindTile(el,i)
    $('floor').append(el)
  }
  for(const who of ['cat','hero']){
    const el=document.createElement('div')
    el.className='actor'
    el.id=who
    el.innerHTML=picture(who)
    if(who==='cat')el.append(document.createElement('b'))
    $('floor').append(el)
  }
  if(watching)installPatrol()
  $('note').textContent=levels[level].intro
  draw()
}
function task(){return levels[state.level].tasks[state.step]}
function available(o){return o && (o.type===task() || (state.watching&&['closet','bed'].includes(o.type)) || (o.type==='phone'&&state.clock!==null&&task()==='delivery') || ['food','cup',...toys].includes(o.type))}
function inRange(i){
  if(state.watching)return false
  const radius=state.wake>=60?3:2
  return !cells[i]?.solid && cells[5].tiles.some(tile=>distance(tile,i)<=radius)
}
function draw(){
  const s=state
  document.querySelectorAll('nav button').forEach((btn,i)=>btn.classList.toggle('on',s.level===i))
  const carrying=task()==='fridge'
  const prefix=s.clock!==null?'剩 '+s.clock+' 步':carrying&&!s.fed?'猫叫前 '+(3-s.meow)+' 格':'目标'
  $('goal').textContent=task()==='delivery'&&s.clock===0
    ? (adjacent(cells[0])?'已到门边 · 快取餐':'再走一步门铃响')
    : prefix+' · '+(names[task()]||'完成')
  $('goal').classList.toggle('urgent',s.clock!==null&&s.clock<=2||carrying&&!s.fed&&s.meow===2)
  $('wake').style.setProperty('--w',s.wake+'%')
  $('wake').textContent=(s.wake>=100?'醒了 ':s.wake>=85?'快醒了 ':s.wake>=60?'翻身了 ':'清醒度 ')+s.wake+'%'
  const sprite=s.sneak?'sneak':'hero'
  if($('hero').dataset.pose!==sprite){
    $('hero').dataset.pose=sprite
    $('hero').classList.toggle('quiet',s.sneak)
    $('hero').innerHTML=picture(sprite)
  }
  if(carrying&&!$('takeout')){
    const bag=document.createElement('span')
    bag.id='takeout'
    bag.innerHTML=picture('bag')
    $('hero').append(bag)
  }else if(!carrying)$('takeout')?.remove()
  $('walk').hidden=!chosen||chosen.solid||s.done
  $('hero').style.cssText=place(s.pos)
  if(!s.watching)drawCat(s)
  $('zone').textContent=(s.wake>=60?'她翻身了！范围扩大':'老婆听觉范围')+' · '+(s.sneak?'踮脚无声':'走路每格 +15%')
  $('mode').textContent=(s.sneak?'踮脚中 ':'踮脚走 ')+s.quiet+'/5'
  $('mode').setAttribute('aria-pressed',s.sneak)
  $('mode').className=s.sneak?'on':''
  $('mode').disabled=s.waking||s.done||!s.quiet
  $('act').disabled=s.waking||s.done||!available(chosen)
  $('act').textContent=available(chosen)?names[chosen.type]:'点物品互动'
  for(let i=0;i<56;i++){
    const el=$('tile'+i)
    if(!el)continue
    const o=cells[i]
    const red=inRange(i)
    el.className='cell'+((o?adjacent(o)&&(!o.solid||available(o)):distance(i,s.pos)===1)?' near':'')+(red?' red':'')+(o&&!o.solid?' danger':'')+(o&&chosen===o?' picked':'')+(o&&o.type===task()?' target':'')
    if(el.dataset.kind!==(o?.type||'')){
      el.dataset.kind=o?.type||''
      el.innerHTML=o?picture(o.type,o.w,o.h):''
    }
    el.setAttribute('aria-label',(o?names[o.type]:'走到第'+(1+Math.floor(i/7))+'行第'+(1+i%7)+'列')+(red?'，老婆听觉范围，普通走路加15%':''))
  }
  if(s.watching)drawPatrol()
  else $('tile'+catTile(s)).setAttribute('aria-label','猫咪，'+$('cat').querySelector('b').title)
}
const details={
  closet:['衣柜','在相邻格躲进柜子。藏好后点等一回合，让老婆过去。点衣柜上下左右任意空格就能出去。'],
  cooler:['饮水机','老婆喝完水会检查左下角的电脑，再回床找你。'],
  delivery:['外卖到了','9 步内在门旁取餐，晚一步门铃就响，清醒度 +70%。手机能多争取 5 步。拿到烧烤后，没吃猫粮的猫每 3 格叫一次，清醒度 +25%。'],
  door:['大门','已经取到烧烤了。'],
  phone:['手机','在旁边发消息“别按门铃，马上到！”，多争取 5 步。只能用一次，门铃响后无效。'],
  fridge:['冰箱','把烧烤放进去，猫就闻不到味道了。然后回床睡觉。'],
  pc:['电脑','关机后就可以回床。关机不会发出声音。'],
  off:['电脑','已经关机，绕开桌子就行。'],
  bed:['双人床','完成目标后，在床边钻进被窝即可过关。红格普通走路每格 +15%，踮脚无声。'],
  ball:['皮球','捡球无声。踢球会惊动猫，踮脚也没用。'],
  brick:['积木','捡起来无声。踩到 +35%，踮脚也会疼。'],
  duck:['尖叫鸭','收起来无声。踩到 +50%，踮脚也会响。'],
  board:['旧地板','普通走路 +28%，踮脚能避开声音。无法收起。'],
  food:['猫粮',`每关一份。猫低头吃饭 ${mealSteps} 步，期间不会受惊。第 ${mealSteps+1} 步向右离开碗，恢复巡逻。踮脚也算一步。吃饱后不再馋烧烤。`],
  cat:['巡逻猫','普通走路踩到猫原来的格子，或双方走完后同格、上下左右相邻，就会惊动猫。踮脚能避开脚步声。'],
  cup:['玻璃杯','猫受惊会跳到这张桌子上。杯子摔碎，清醒度直接加 80%；先收杯子，猫只会叫，加 40%。喂猫可以避免这两种情况。'],
  safe:['空桌','没有杯子了。猫受惊跳上来仍会叫，清醒度 +40%。'],
  kettle:['水壶','烧水后，8 步内要在泡面旁点按钮吃面，超时 +55%。踮脚每格算 2 步。'],
  noodles:['泡面','烧水后点按钮吃面，水壶停止计时。接下来要扔掉面盒。'],
  bin:['垃圾桶','吃完面后丢掉面盒，就能回床了。'],
  plant:['盆栽','不能穿过，绕开它不会发出声音。'],
  window:['窗户','不能穿过，月光不会吵醒老婆。'],
  sofa:['沙发','挡住两格路，不能翻过去。'],
  hero:['睡衣老公','点薄荷色边框的相邻格走一步。每关限踮脚 5 格，可以避开猫、旧地板和红格脚步声。'],
  floor:['地板','普通地板没有声音。注意巡逻猫和红格。']
}
function explain(i){
  if(state.waking||state.done||state.inBed||state.resolving)return
  const o=cells[i],cat=catTile(state)
  const type=!state.watching&&i===cat?'cat':o?.type||(i===state.pos?'hero':'floor')
  let [title,tip]=details[type]
  if(state.watching){
    if(i===nightRoute[state.turn]){
      title='老婆 · 起夜喝水'
      tip='箭头是她的朝向，前方最多看 4 格。身后可以贴着走，左右紧邻也会被抓。家具能挡视线，黄框是下回合新增的危险区。'
    }else if(type==='bed')tip='钻进被窝后会自动装睡到她回来。电脑没关，仍会被发现。'
    else if(type==='hero'||type==='floor')tip='可以等一回合让她先走。她背后的格子可以走，但要避开红格和黄框。'
    else if(type==='pc')tip='她喝完水会过来检查电脑。提前关机，再赶回床上装睡。'
  }
  if(type==='cat'&&task()==='fridge'&&!state.fed)tip='闻到烧烤味，每走 3 格叫一次（+25%），踮脚也没用。喂猫或藏好外卖能阻止它。'+tip
  if(type==='cat')tip='下一步向'+(patrol[nextCat(state)]>cat?'右':'左')+'走一格。'+tip
  if((type==='cat'||type==='ball')&&!state.meal){
    const glass=cells[25].type==='cup'
    const amount=glass?80:40
    tip+=(glass?' 桌上还有杯子，猫跳上桌会摔碎它。':' 桌上没杯子，猫只会叫。')+
      '清醒度 +'+amount+'%（'+state.wake+'% → '+Math.min(100,state.wake+amount)+'%）。'
  }
  if(type==='ball'&&state.meal)tip='猫正在吃饭。捡球无声，踢球只加 15%。'
  $('object').textContent=title
  $('icon').innerHTML=type==='floor'?'':picture(type,o?.w,o?.h)
  $('effect').textContent=(type==='cat'&&state.meal?`它还会吃 ${state.meal} 步，期间不会受惊。吃完后向右恢复巡逻。`:tip)+
    (inRange(i)?' 这里是红格，普通走入另加 15%。':'')
  $('info').showModal()
}
$('dismiss').onclick=()=>$('info').close()
function bindTile(el,i){
  let timer,held=false
  const cancel=()=>clearTimeout(timer)
  el.oncontextmenu=e=>e.preventDefault()
  el.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    held=false
    el.setPointerCapture(e.pointerId)
    timer=setTimeout(()=>{held=true;explain(i)},460)
  }
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=cancel
  el.onclick=e=>{if(!held||!e.detail)go(i)}
}
function adjacent(o){return o.tiles.some(t=>distance(t,state.pos)===1)}
function remove(o){
  o.tiles.forEach(i=>cells[i]=null)
}
function noise(amount,msg){
  state.wake=Math.min(100,state.wake+amount)
  $('wake').animate([{transform:'scale(1.13)',backgroundColor:'#ed726c'},{}],350)
  playFx(msg.includes('门铃')?'bell':msg.includes('烧烤')?'meow':msg.includes('碎')?'glass':msg.includes('小鸭')?'duck':'alert')
  state.sounds.push(msg+' +'+amount+'%')
  $('note').textContent=state.sounds.join('，')
  if(state.wake===100)finish(false)
}
function scare(msg,base){
  const glass=objects.find(o=>o.type==='cup')
  if(state.meal)return noise(base,msg+'，猫还在吃。')
  const jump=(25-patrol[state.cat])*100
  $('cat').animate([
    {transform:'none'},
    {transform:'translate('+jump/2+'%,-65%) rotate(12deg)'},
    {transform:'translateX('+jump+'%)'},
    {transform:'translateX('+jump+'%)'},
    {transform:'none'}
  ],650)
  $('tile25').animate([{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'},{transform:'none'}],{delay:230,duration:310})
  if(glass){
    glass.type='safe'
    noise(80,msg+' → 猫跳上桌 → 杯子碎了！')
  }else noise(40,msg+' → 猫跳上空桌，喵！')
}
function step(p){
  const s=state,oldCat=catTile(s),heard=!s.sneak&&inRange(p)
  s.sounds=[]
  s.pos=p
  s.moves++
  if(!s.meal)s.cat=nextCat(s)
  const o=cells[p]
  if(o?.type==='ball'){
    remove(o)
    scare('踢飞皮球',15)
  }else if(o?.type==='duck'){
    noise(50,'踩到小鸭，嘎！')
  }else if(o?.type==='brick'){
    noise(35,'踩到积木，疼！')
  }else if(o?.type==='board'&&!s.sneak){
    noise(28,'地板吱呀响，试试踮脚。')
  }else if(!s.meal&&!s.sneak&&(p===oldCat||distance(p,patrol[s.cat])<=1)){
    scare('脚步惊动了猫',10)
  }
  if(heard&&!s.done)noise(15,'床边脚步声')
  if(!s.done&&task()==='fridge'&&!s.fed&&++s.meow===3){
    s.meow=0
    noise(25,'猫闻到烧烤味，喵！')
  }
  if(!s.done&&s.clock!==null){
    s.clock-=s.sneak?2:1
    if(s.clock<0){
      s.clock=null
      if(task()==='delivery')noise(70,'门铃响了！快去取餐。')
      else noise(55,'水壶响了！赶快去泡面。')
    }
  }
  if(s.meal)s.meal--
  if(s.sneak){
    s.quiet--
    if(!s.quiet)s.sneak=false
  }
}
function go(i,force=false){
  if(state.inBed||state.resolving||state.waking||state.done||scene.open||$('info').open||i<0||i>=56)return
  if(state.hideout&&!canExit(i))return
  const o=cells[i]
  if(o?!adjacent(o):distance(i,state.pos)!==1){
    $('note').textContent='只能走上下左右一格。长按任意物品可查看说明。'
    return
  }
  if(o&&(o.solid||(!force&&available(o)))){
    chosen=available(o)?o:null
    $('note').textContent=chosen?'点「'+names[o.type]+'」互动。长按物品看效果。':
      details[o.type][0]+'暂时不能互动。先去'+names[task()]+'。'
    draw()
    return
  }
  const s=state,before=s.wake,quiet=s.sneak,lastBite=s.meal===1
  chosen=null
  playFx(quiet?'quiet':'step')
  if(s.watching){
    const from=s.pos
    s.hideout=null
    s.pos=i
    s.moves++
    patrolTurn('避开红格和黄框，家具能挡住视线。',from)
    return
  }
  step(i)
  if(!s.done){
    chosen=objects.find(obj=>cells[obj.id]===obj&&available(obj)&&adjacent(obj)&&obj.type===task())||null
    if(s.wake===before)$('note').textContent=chosen?'已到目标旁，点「'+names[chosen.type]+'」。':
      quiet&&!s.quiet?'踮脚步数已用完。':quiet?'轻轻走了一步。':'点相邻格走一步，长按物品查看效果。'
    if(lastBite)$('note').textContent=(s.wake>before?$('note').textContent+'。':'')+'猫吃完了！下一步往右走，小心惊动它。'
    if(before<60&&s.wake>=60)$('note').textContent+=' 她翻身了，红格扩大！'
  }
  draw()
}
$('walk').onclick=()=>{if(chosen&&!chosen.solid)go(chosen.id,true)}
document.addEventListener('keydown',e=>{
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowDown:7,ArrowUp:-7}[e.key]
  if(!delta||scene.open||$('info').open||state.done||e.altKey||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(!e.repeat&&distance(state.pos,state.pos+delta)===1)go(state.pos+delta,true)
})
$('act').onclick=()=>{
  if(state.done||state.waking)return
  if(state.watching)return patrolAction()
  if(!available(chosen))return
  const o=chosen,t=o.type
  chosen=null
  playFx(t==='bed'?'win':'pick')
  if(t===task())state.step++
  const notes={phone:'骑手回复：“好，我再等 5 步。”',delivery:state.fed?'猫吃饱了，不会讨食。留意箭头，别惊动它！':'猫闻到烧烤味，每 3 格叫一次（+25%）。快喂猫或藏进冰箱！',fridge:'外卖藏好了。猫闻不到了，快回床上！',brick:'积木捡起来了，脚底安全了。',pc:'屏幕熄了。小心皮球！可以先点它捡起来。',food:`猫开始吃饭！接下来 ${mealSteps} 步不会动，也不会受惊。`,ball:'皮球收好了，少了一个隐患。',cup:'杯子安全了，猫跳上桌也没事。',duck:'小鸭子收好了。',kettle:'快去左边泡面！踮脚每格消耗 2 步。',noodles:'呼，吃饱了！把面盒丢进右下角垃圾桶。',bin:'证据消失，回床上吧。'}
  $('note').textContent=notes[t]||''
  if(t==='food'){
    state.fed=true
    state.meal=mealSteps
    state.cat=-1
  }
  if(t==='phone'){state.clock+=5;remove(o)}
  if(t==='delivery'){state.clock=null;o.type='door'}
  if(t==='kettle')state.clock=8
  if(t==='noodles')state.clock=null
  if(t==='pc')o.type='off'
  else if(t==='cup')o.type='safe'
  else if(['food',...toys].includes(t))remove(o)
  if(t==='bed')finish(true)
  draw()
}
// The wife exits through a free bedside tile and walks around furniture.
function wifePath(pos){
  const bed=cells[5]
  const queue=[[6]],seen=new Set([6])
  for(const path of queue){
    const at=path.at(-1)
    if(cells[at]!==bed&&distance(at,pos)===1)return path
    for(const n of [at+7,at-1,at+1,at-7]){
      if(n<0||n>=56||n===pos||distance(n,at)!==1||seen.has(n))continue
      if(cells[n]?.solid&&cells[n]!==bed)continue
      seen.add(n)
      queue.push([...path,n])
    }
  }
  return [6,13]
}
async function wakeUp(preview=false){
  const s=state
  if(s.waking||scene.open)return
  if(s.watching){if(!preview||!s.inBed&&!s.resolving)showScene(preview);return}
  s.waking=true
  const floor=$('floor'),note=$('note').textContent,overlay=$('overlay')
  const wasHidden=overlay.hidden
  overlay.hidden=true
  floor.inert=true
  $('preview').disabled=true
  $('mode').disabled=$('act').disabled=$('walk').disabled=true
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,reduced?1:ms))
  const path=wifePath(s.pos)
  $('note').textContent='老婆睁开了眼睛……'
  floor.classList.add('awake')
  const wife=document.createElement('div')
  wife.id='walker'
  wife.style.cssText=place(6)
  wife.innerHTML=arrival(true)
  wife.querySelector('svg').setAttribute('viewBox','32 0 296 305')
  floor.append(wife)
  if(!reduced)wife.animate([
    {transform:'translate(-8%,15%) scale(.85)',clipPath:'inset(0 0 50% 0)'},
    {transform:'translateY(5%)',clipPath:'inset(0 0 35% 0)',offset:.65},
    {transform:'none',clipPath:'inset(0)'}
  ],620)
  await wait(650)
  if(s!==state)return
  $('note').textContent='她下床了！现在装睡还来得及吗？'
  wife.classList.add('march')
  for(const [i,tile] of path.entries()){
    if(!i)continue
    wife.style.cssText=place(tile)
    if(!reduced)playFx('step')
    await wait(185)
    if(s!==state)return
  }
  wife.classList.remove('march')
  wife.classList.add('caught')
  $('note').textContent='“别动。你刚才想把锅甩给猫？”'
  await wait(620)
  if(s!==state)return
  showScene(preview)
  wife.remove()
  floor.classList.remove('awake')
  floor.inert=false
  s.waking=false
  overlay.hidden=wasHidden
  $('preview').disabled=false
  $('walk').disabled=false
  $('note').textContent=note
  draw()
}
function finish(win){
  const s=state
  s.done=true
  const next=win&&levels[s.level+1]
  $('overlay').hidden=false
  const cover=win&&s.watching?'<div class="sleepingPair">'+goodnightArt()+'</div>':'<img src="night.svg" alt="">'
  $('overlay').innerHTML=`${cover}<h2>${win?(s.watching?'瞒天过海！':s.wake?'成功溜回被窝！':'一声不响，完美！'):'“你看看现在几点了？”'}</h2>
  <div>${win?levels[s.level].ending:$('note').textContent}</div>
  <div>走了 ${s.moves} 步 · ${s.watching?'第 '+s.turn+' 回合':'清醒度 '+s.wake+'%'}</div><button id="again">${next?'下一关 · '+next.title:'再试一次'}</button>`
  $('again').onclick=()=>start(next?s.level+1:s.level)
  if(!win)wakeUp()
}
$('mode').onclick=()=>{
  playFx('quiet')
  if(state.watching)return patrolTurn('你屏住呼吸，等她走了一步。')
  state.sneak=!state.sneak
  $('note').textContent=state.sneak?'每关限 5 格，不恢复。踮脚可避开脚步声、猫和旧地板，踩玩具仍会响。':'正常走路。靠近猫会惊动它，小心桌上的杯子。'
  draw()
}
$('first').onclick=()=>start(0)
$('second').onclick=()=>start(1)
$('third').onclick=()=>start(2)
$('fourth').onclick=()=>start(3)
$('reset').onclick=()=>start(state.level)
start(0)
