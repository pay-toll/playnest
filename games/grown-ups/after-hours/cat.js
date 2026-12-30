const game = document.getElementById('game')
const get = id => document.getElementById(id)
const rooms = ['客厅','厨房','书房']
// Each triple is a chain. The last object earns the biggest multiplier.
const loot = [
  ['皮球',20],['小汽车',80],['掌机',420],
  ['小熊',50],['积木',90],['闹钟',160],
  ['牛奶',8],['曲奇',25],['杯子',120],
  ['草莓',12],['甜甜圈',30],['薯片',45],
  ['铅笔',5],['笔记本',65],['彩色胶带',30],
  ['直尺',10],['橡皮',15],['剪刀',55]
]
let room, broken, money, end, timer, target, deadline, combo, best, layout
function intro(){
  clearInterval(timer)
  document.body.classList.remove('play')
  game.innerHTML = '<strong>主人还有 60 秒到家</strong><h2>今天拆哪儿？</h2><p>切换房间，点物品搞破坏。<br>2 秒内追点绿框，损失最高翻到 3 倍。</p><p>倒计时结束前回窝装睡，额外加 50%。<br>回窝就结算，别太早收爪！</p><button class="primary" id="go">伸出猫爪</button>'
  get('go').onclick = begin
}
function begin(){
  document.body.classList.add('play')
  room = money = best = combo = 0
  broken = new Set()
  target = -1
  layout = rooms.map((_,index)=>{
    const ids = Array.from({length:6},(_,i)=>index*6+i)
    for(let i=5;i>0;i--){
      const j = Math.floor(Math.random()*(i+1))
      ;[ids[i],ids[j]] = [ids[j],ids[i]]
    }
    return ids
  })
  game.innerHTML = `<div class="row"><b id="time"></b><span id="count"></span><b id="sum"></b></div>
    <div class="track"><i id="fill"></i></div>
    <nav></nav><div class="grid"></div>
    <p id="note" aria-live="polite">先推一下皮球，看看会撞到什么！</p>
    <button id="sleep" class="primary">回窝装睡 · 结算 +50%</button>`
  get('sleep').onclick = ()=>finish(performance.now()<end)
  end = performance.now()+60000
  render()
  tick()
  timer = setInterval(tick,50)
}
function render(){
  get('sum').textContent = '$'+money
  get('count').textContent = '已拆 '+broken.size+'/18'
  const nav = game.querySelector('nav')
  nav.replaceChildren(...rooms.map((name,index)=>{
    const button = document.createElement('button')
    button.textContent = name+' '+layout[index].filter(i=>!broken.has(i)).length
    button.className = room===index?'selected':''
    button.onclick = ()=>{
      room = index
      render()
    }
    return button
  }))
  game.querySelector('.grid').replaceChildren(...layout[room].map(i=>{
    const [name,price] = loot[i]
    const button = document.createElement('button')
    button.disabled = broken.has(i)
    button.className = i===target?'next':''
    button.innerHTML = svg(art.flat().find(item=>item[0]===name)[1])+name+
      '<small>'+(button.disabled?'已拆':'$'+price+(i===target?' ×'+(combo+1):''))+'</small>'
    button.onclick = ()=>hit(i)
    return button
  }))
}
function hit(i){
  const now = performance.now()
  if(now>=end)return finish(false)
  if(broken.has(i))return
  broken.add(i)
  combo = i===target && now<deadline ? combo+1 : 1
  best = Math.max(best,combo)
  const gain = loot[i][1]*combo
  money += gain
  target = i%3!==2 && !broken.has(i+1)?i+1:-1
  deadline = now+2000
  const note = get('note')
  note.textContent = (combo>1?combo+' 连击！':loot[i][0])+' +$'+gain+
    (target>=0?' → 快拍'+loot[target][0]:'')
  if(layout[room].every(id=>broken.has(id))){
    note.textContent = '+$'+gain+(broken.size===18?' · 全拆完了，快回窝！':' · 拆光啦，换个房间！')
  }
  note.classList.remove('pop')
  void note.offsetWidth
  note.classList.add('pop')
  render()
}
function tick(){
  const now = performance.now()
  const left = end-now
  if(left<=0)return finish(false)
  get('time').textContent = '还剩 '+Math.ceil(left/1000)+' 秒'
  get('fill').style.width = left/600+'%'
  if(target>=0 && now>=deadline){
    target = -1
    game.querySelector('.next')?.classList.remove('next')
    get('note').textContent = '连击中断，换个目标再试试'
    render()
  }
}
function finish(asleep){
  clearInterval(timer)
  const bonus = asleep?Math.floor(money/2):0
  game.innerHTML = `<strong>拆了 ${broken.size}/18 件 · 最高 ${best} 连击</strong>
    <h2>${asleep?'“它睡得这么香，怎么可能是它？”':'被主人当场抓获！'}</h2>
    <p>财产损失 $${money} · 无辜奖励 $${bonus}</p>
    <h2>总分 $${money+bonus}</h2><button class="primary" id="go">再拆一次</button>`
  get('go').onclick = begin
}
get('reset').onclick = intro
intro()
