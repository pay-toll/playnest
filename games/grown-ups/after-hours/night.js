const $=id=>document.getElementById(id)
const names={brick:'捡起积木',pc:'关电脑',bed:'钻进被窝',food:'倒猫粮',ball:'捡起皮球',duck:'收起小鸭',cup:'收好杯子',kettle:'烧水',noodles:'泡面吃掉',bin:'丢掉面盒',board:'旧地板',plant:'盆栽',sofa:'沙发',window:'窗户',off:'已关机',safe:'空桌'}
const levels=[
  {tasks:['pc','bed'],items:[[49,'pc',2],[17,'duck'],[35,'plant']],intro:'电脑还亮着！点左下角电脑，再按下方按钮关机。'},
  {tasks:['kettle','noodles','bin','bed'],items:[[0,'kettle'],[28,'noodles'],[55,'bin'],[15,'duck'],[49,'plant']],intro:'水开后 8 步内去泡面，超时水壶会响。可以先清路。'}
]
const toys=['ball','duck','brick']
const common=[[46,'brick'],[5,'bed',2,2],[2,'window',2],[21,'food'],[25,'cup'],[30,'sofa',2],[37,'ball'],[33,'board'],[34,'board'],[7,'plant']]
const patrol=[22,23,24,23]
const distance=(a,b)=>Math.abs(a%7-b%7)+Math.abs(Math.floor(a/7)-Math.floor(b/7))
const place=(i,w=1,h=1)=>`left:${i%7*100/7}%;top:${Math.floor(i/7)*12.5}%;width:${w*100/7}%;height:${h*12.5}%`
let state,objects,cells,chosen,walking
function start(level){
  state={level,step:0,pos:51,wake:0,sounds:[],quiet:5,sneak:false,cat:0,fed:false,clock:null,done:false,moves:0}
  walking=false
  chosen=null
  objects=[]
  cells=Array(56).fill(null)
  $('overlay').hidden=true
  $('floor').innerHTML='<div class="rug" style="'+place(29,4,3)+'"></div>'
  for(const [id,type,w=1,h=1] of [...common,...levels[level].items]){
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
    el.onclick=()=>go(i)
    $('floor').append(el)
  }
  for(const who of ['cat','hero']){
    const el=document.createElement('div')
    el.className='actor'
    el.id=who
    el.innerHTML=picture(who)
    $('floor').append(el)
  }
  $('note').textContent=levels[level].intro
  draw()
}
function task(){return levels[state.level].tasks[state.step]}
function available(o){return o && (o.type===task() || ['food','cup',...toys].includes(o.type))}
function inRange(i){
  const radius=state.wake>=60?3:2
  return !cells[i]?.solid && cells[5].tiles.some(tile=>distance(tile,i)<=radius)
}
function draw(){
  const s=state
  $('first').className=s.level?'':'on'
  $('second').className=s.level?'on':''
  $('goal').textContent=(s.clock!==null?'还剩 '+s.clock+' 步 · ':'目标 · ')+(names[task()]||'完成')
  $('wake').style.setProperty('--w',s.wake+'%')
  $('wake').textContent=(s.wake>=100?'醒了 ':s.wake>=85?'快醒了 ':s.wake>=60?'翻身了 ':'清醒度 ')+s.wake+'%'
  $('hero').style.cssText=place(s.pos)
  const catPos=s.fed?21:patrol[s.cat]
  $('cat').style.cssText=place(catPos)+(catPos===s.pos?'transform:translateX(-47%) scale(.76)':'')
  $('zone').textContent=(s.wake>=60?'她翻身了！范围扩大':'老婆听觉范围')+' · '+(s.sneak?'踮脚无声':'走路每格 +15%')
  $('mode').textContent=(s.sneak?'踮脚中 ':'踮脚走 ')+s.quiet+'/5'
  $('mode').setAttribute('aria-pressed',s.sneak)
  $('mode').className=s.sneak?'on':''
  $('mode').disabled=walking||s.done||!s.quiet
  $('act').disabled=walking||s.done||!available(chosen)
  $('act').textContent=walking?'移动中…':available(chosen)?names[chosen.type]:'点物品互动'
  for(let i=0;i<56;i++){
    const el=$('tile'+i)
    if(!el)continue
    const o=cells[i]
    const red=inRange(i)
    el.className='cell'+(red?' red':'')+(o&&!o.solid?' danger':'')+(o&&chosen===o?' picked':'')+(o&&o.type===task()?' target':'')
    if(el.dataset.kind!==(o?.type||'')){
      el.dataset.kind=o?.type||''
      el.innerHTML=o?picture(o.type,o.w,o.h):''
    }
    el.setAttribute('aria-label',(o?names[o.type]:'走到第'+(1+Math.floor(i/7))+'行第'+(1+i%7)+'列')+(red?'，老婆听觉范围，普通走路加15%':''))
  }
}
// Find the shortest route to any adjacent tile for interactions.
function route(to,obj){
  const queue=[[state.pos]],seen=new Set([state.pos])
  for(const path of queue){
    const p=path.at(-1)
    if(obj?obj.tiles.some(i=>distance(i,p)<=1):p===to)return path.slice(1)
    for(const n of [p-7,p+1,p-1,p+7]){
      if(n<0||n>=56||distance(n,p)!==1||seen.has(n)||cells[n]?.solid)continue
      seen.add(n)
      queue.push([...path,n])
    }
  }
}
function remove(o){
  o.tiles.forEach(i=>cells[i]=null)
}
function noise(amount,msg){
  state.wake=Math.min(100,state.wake+amount)
  $('wake').animate([{transform:'scale(1.13)',backgroundColor:'#ed726c'},{}],350)
  state.sounds.push(msg+' +'+amount+'%')
  $('note').textContent=state.sounds.join('，')
  if(state.wake===100)finish(false)
}
function scare(msg,base){
  const glass=objects.find(o=>o.type==='cup')
  if(state.fed)return noise(base,msg+'，猫还在吃。')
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
  const s=state,oldCat=patrol[s.cat],heard=!s.sneak&&inRange(p)
  s.sounds=[]
  s.pos=p
  s.moves++
  if(!s.fed)s.cat=(s.cat+1)%patrol.length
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
  }else if(!s.fed&&!s.sneak&&(p===oldCat||distance(p,patrol[s.cat])<=1)){
    scare('脚步惊动了猫',10)
  }
  if(heard&&!s.done)noise(15,'床边脚步声')
  if(!s.done&&s.clock!==null){
    s.clock-=s.sneak?2:1
    if(s.clock<0){
      s.clock=null
      noise(55,'水壶响了！赶快去泡面。')
    }
  }
  if(s.sneak){
    s.quiet--
    if(!s.quiet)s.sneak=false
  }
}
async function go(i){
  if(walking||state.done)return
  const s=state,o=cells[i]
  const interact=o&&o.type!=='board'
  const path=route(i,interact?o:null)
  if(!path)return
  chosen=null
  walking=true
  const before=s.wake,startedQuiet=s.sneak
  for(const p of path){
    const entering=!s.sneak&&p!==path[0]&&inRange(p)&&!inRange(s.pos)
    if((startedQuiet&&!s.sneak)||entering){
      walking=false
      $('note').textContent=startedQuiet?'踮脚步数用完，已停下。再点目标将正常走路。':'前方是红格，走一步 +15%。可以先踮脚，或再点目标继续。'
      draw()
      return
    }
    const previousWake=s.wake
    step(p)
    draw()
    const delay=s.wake>previousWake?680:startedQuiet?265:170
    await new Promise(resolve=>setTimeout(resolve,delay))
    if(state!==s||s.done)return
    if(previousWake<60&&s.wake>=60&&p!==path.at(-1)){
      walking=false
      $('note').textContent+='。她翻身了，红格扩大！请重新选路。'
      draw()
      return
    }
  }
  walking=false
  chosen=interact?o:null
  if(s.wake===before){
    $('note').textContent=available(chosen)?'已靠近，点「'+names[o.type]+'」完成互动。':
      chosen?'这里暂时用不上。先去'+names[task()]+'。':
      s.sneak?'轻手轻脚，猫和旧地板都很安静。':'点金色标记完成目标，也可以先收拾路上的物品。'
  }
  draw()
}
$('act').onclick=()=>{
  if(walking||state.done||!available(chosen))return
  const o=chosen,t=o.type
  chosen=null
  if(t===task())state.step++
  const notes={brick:'积木捡起来了，脚底安全了。',pc:'屏幕熄了。小心皮球！可以先点它捡起来。',food:'猫埋头干饭，不会再被惊动。',ball:'皮球收好了，少了一个隐患。',cup:'杯子安全了，猫跳上桌也没事。',duck:'小鸭子收好了。',kettle:'快去左边泡面！踮脚每格消耗 2 步。',noodles:'呼，吃饱了！把面盒丢进右下角垃圾桶。',bin:'证据消失，回床上吧。'}
  $('note').textContent=notes[t]||''
  if(t==='food')state.fed=true
  if(t==='kettle')state.clock=8
  if(t==='noodles')state.clock=null
  if(t==='pc')o.type='off'
  else if(t==='cup')o.type='safe'
  else if(['food',...toys].includes(t))remove(o)
  if(t==='bed')finish(true)
  draw()
}
function finish(win){
  const s=state
  s.done=true
  const next=win&&!s.level
  $('overlay').hidden=false
  $('overlay').innerHTML=`<img src="night.svg" alt=""><h2>${win?(s.wake?'成功溜回被窝！':'一声不响，完美！'):'“你看看现在几点了？”'}</h2>
  <div>${win?(s.level?'面盒没了，厨房也安静了。':'她往旁边挪了挪，给你留了半张床。'):$('note').textContent}</div>
  <div>走了 ${s.moves} 步 · 清醒度 ${s.wake}%</div><button id="again">${next?'下一关 · 深夜泡面':'再试一次'}</button>`
  $('again').onclick=()=>start(next?1:s.level)
  if(!win)showScene()
}
$('mode').onclick=()=>{
  state.sneak=!state.sneak
  $('note').textContent=state.sneak?'每关限 5 格，不恢复。踮脚可避开脚步声、猫和旧地板，踩玩具仍会响。':'正常走路。靠近猫会惊动它，小心桌上的杯子。'
  draw()
}
$('first').onclick=()=>start(0)
$('second').onclick=()=>start(1)
$('reset').onclick=()=>start(state.level)
start(0)
