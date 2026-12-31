const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'../games/grown-ups/cave-run')
const read=file=>fs.readFileSync(path.join(root,file),'utf8')
const files=[...read('index.html').matchAll(/src="(levels\/\d+.js)"/g)].map(m=>m[1])
const {caves,createRun,tick,plan,extend,open,exit,gap,speeds,route,blast,visitChest,rock,barrel,chest,cell}=Function(
  ['engine.js',...files].map(read).join('\n')+
  '\nreturn {caves,createRun,tick,plan,extend,open,exit,gap,speeds,route,blast,visitChest,rock,barrel,chest,cell}')()
assert(caves.length>=3)
const line=[],board=Array(21).fill(1)
board[1]=2
assert(extend(board,line,0))
assert(!extend(board,line,1))
assert(!extend(board,line,2))
assert(extend(board,line,8))
assert(extend(board,line,7))
assert(!extend(board,line,0))
assert(extend(board,line,8))
assert.deepEqual(line,[0,8])
assert(!extend(board,[6],7))
const tunnel=Array(35).fill(0)
for(const i of [1,2,3,4,11,18,25,32,31,30,29])tunnel[i]=open
const before=route(tunnel,29,1)
for(const i of [8,15,22])tunnel[i]=open
assert.deepEqual(route(tunnel,29,1),[22,15,8,1])
assert(before.length>4)
for(const level of caves){
  const chase=createRun(level)
  for(const [i,speed] of speeds.entries()){
    const d=gap(chase)
    for(let n=0;n<60;n++)tick(chase,1/60,i)
    assert(Math.abs(gap(chase)-d+speed)<1e-6)
  }
  for(let i=0;i<500;i++)if(tick(chase,1/60,3)==='lost')break
  assert(gap(chase)<.66)
  // Replay a no-pick run at maximum speed with a second to draw each chain.
  const s=createRun(level)
  let result
  for(const stroke of s.solution){
    const path=[]
    for(const i of stroke)assert(extend(s.board,path,i))
    assert(path.length>=3)
    for(let i=0;i<60;i++)assert(!tick(s,1/60,3))
    for(const i of path)s.board[i]=open
    plan(s)
    for(let i=0;i<500&&s.hero.path.length;i++){
      result=tick(s,1/60,3)
      assert.notEqual(result,'lost')
    }
  }
  assert.equal(s.hero.at,exit)
  assert.equal(result,'won')
}

// Detour to each chest without picks, then rejoin the no-pick route.
for(const level of caves){
  const s=createRun(level)
  assert(!visitChest(s,s.chest))
  const [x,y]=level.barrels[0]
  const targets=blast(s.board,cell(x,y))
  assert(!targets.includes(s.chest))
  assert(targets.every(i=>s.board[i]!==rock))
  if(level.barrels.length>1)assert(targets.filter(i=>s.board[i]===barrel).length>=2)
  function walk(){
    for(let n=0;n<600&&s.hero.path.length;n++)assert.notEqual(tick(s,1/60,3),'lost')
    assert.equal(s.hero.path.length,0)
  }
  for(const stroke of s.solution){
    assert(stroke.every(i=>s.board[i]>=0))
    stroke.forEach(i=>s.board[i]=open)
    plan(s)
    walk()
    if(!s.loot&&Math.abs(Math.floor(s.hero.at/7)-y)<=1){
      targets.forEach(i=>s.board[i]=open)
      plan(s)
      walk()
      assert.equal(s.board[s.chest],chest)
      assert(visitChest(s,s.chest),level.name)
      walk()
      assert(s.loot)
    }
  }
  assert(s.loot,level.name)
  assert.equal(s.hero.at,exit)
}
