const game = document.querySelector('#game')
const obstacles = [
  ['客厅','小汽车','绕过去','车轮咕噜噜滚远了'],
  ['客厅','皮球','稳住球','砰！弹到了茶几上'],
  ['客厅','小鸭子','跨过去','嘎！这鸭子还会叫'],
  ['厨房','薯片','收起袋子','咔嚓，整包都碎了'],
  ['厨房','杯子','接住杯子','叮！撞上了水槽'],
  ['厨房','牛奶','关冰箱门','嘭！冰箱门关重了'],
  ['走廊','积木','踮脚走','踩到了！忍不住叫出声'],
  ['走廊','小熊','捡起玩偶','小熊开始唱歌了'],
  ['走廊','掌机','按下静音','游戏又开了一局'],
  ['卧室','梳子','放回桌上','啪嗒！掉在了地板上'],
  ['卧室','闹钟','关掉闹钟','叮铃铃！她翻了个身'],
  ['卧室','袜子','脱袜子上床','咚！一屁股坐在床上']
]
let step, wake, perfect, start, center, width, frame, ready
const get = id => document.getElementById(id)
function intro(){
  cancelAnimationFrame(frame)
  document.body.classList.remove('play')
  game.innerHTML = '<strong>凌晨 02:00 · 客厅</strong><h2>最后一局，真的。</h2><p>老婆已经睡了。穿过四个房间，<br>越过 12 道障碍，悄悄回到床上。</p><p>白线进入绿色区域时点按动作按钮。<br>越靠近中心越安静，清醒度满了就穿帮。</p><button class="primary" id="go">踮起脚尖出发</button>'
  get('go').onclick = begin
}
function begin(){
  step = wake = perfect = 0
  document.body.classList.add('play')
  game.innerHTML = `<div class="row"><b id="level"></b><span id="meter"></span></div>
    <div class="track"><i id="fill"></i></div>
    <div id="prop"></div><h2 id="thing"></h2>
    <div class="track" id="lane"><i id="safe"></i><div id="pin"></div></div>
    <p id="note" aria-live="polite">白线进入绿色区域时点下面的按钮</p>
    <button class="primary" id="move"></button>`
  get('move').onclick = move
  advance()
}
function advance(){
  const [room,name,action] = obstacles[step]
  get('level').textContent = room+' · '+(step+1)+'/12'
  get('meter').textContent = '清醒度 '+wake+'%'
  get('fill').style.width = wake+'%'
  get('prop').innerHTML = svg(art.flat().find(item=>item[0]===name)[1])
  get('thing').textContent = name
  get('move').textContent = action
  center = 27+Math.random()*46
  width = 36-step*1.5
  get('safe').style.left = (center-width/2)+'%'
  get('safe').style.width = width+'%'
  start = performance.now()
  ready = start+230
  animate()
}
function position(now){
  return 100-Math.abs(100-((now-start)/(1150-step*42)*100)%200)
}
function animate(){
  get('pin').style.left = position(performance.now())+'%'
  frame = requestAnimationFrame(animate)
}
function move(){
  const now = performance.now()
  if(now<ready)return
  cancelAnimationFrame(frame)
  const distance = Math.abs(position(now)-center)
  let note
  if(distance < width/5){
    perfect++
    note = '完美！她睡得更沉了'
    wake = Math.max(0,wake-10)
  }else if(distance<=width/2){
    note = '轻轻松松，没有声音'
  }else{
    const noise = distance < width/2+10 ? 18 : 32
    wake = Math.min(100,wake+noise)
    note = obstacles[step][3]+' +'+noise+'%'
  }
  if(wake===100 || ++step===obstacles.length){
    const lost = wake===100
    game.innerHTML = `<strong>${lost?'清醒度 100% · '+obstacles[step][0]:'清醒度 '+wake+'% · 卧室'}</strong>
    <h2>${lost?'“你看看现在几点了？”':'成功钻进被窝！'}</h2>
    <p>${lost?note.split(' +')[0]:'她往旁边挪了一点，给你留了半张床。'}</p>
    <p>通过 ${step}/12 · 完美 ${perfect} 次</p><button id="go" class="primary">再来一晚</button>`
    get('go').onclick = begin
    return
  }
  get('note').textContent = note
  advance()
}
get('reset').onclick = intro
intro()
