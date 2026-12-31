// Run with Node.js 20+ from any directory. No browser or dependencies needed.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const root = path.resolve(__dirname, '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const visited = new Set()

// Resolve links with case sensitivity even on Windows (GitHub Pages is case sensitive).
function visit(file) {
  if (visited.has(file)) return
  visited.add(file)
  let folder = root
  for (const part of file.split('/')) {
    assert(fs.readdirSync(folder).includes(part), 'Missing or miscapitalized file ' + file)
    folder = path.join(folder, part)
  }
  if (file.endsWith('.js')) new vm.Script(read(file), {filename:file})
  if (!file.endsWith('.html')) return
  for (const [, link] of read(file).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(#|https?:|data:)/.test(link)) continue
    visit(path.posix.join(path.posix.dirname(file), link.split(/[?#]/)[0]))
  }
}
visit('index.html')
require('./cave-run.cjs')
const shadow='games/grown-ups/shadow-cats/'
const shadowFiles=[...read(shadow+'index.html').matchAll(/src="(levels\/\d+.js)"/g)].map(m=>m[1])
const twins=Function(read(shadow+'rules.js')+'\n'+shadowFiles.map(f=>read(shadow+f)).join('\n')+'\nreturn {worlds,twinBoard}')()
assert.equal(twins.worlds.length,15)
for(const [id,level] of twins.worlds.entries()){
  assert.equal(id,level.id)
  const model=twins.twinBoard(level)
  let state=model.start
  for(const map of model.maps){
    assert.equal(map.length,24)
    for(const symbol of ['S','H'])assert.equal(map.split(symbol).length,2)
  }
  for(const dir of level.route){
    assert(!model.won(state))
    const next=model.step(state,dir)
    assert.notEqual(next,state,level.title)
    state=next
  }
  assert(model.won(state),level.title)
  assert.equal(state.open,(model.maps[0].includes('|')?1:0)+(model.maps[1].includes('|')?2:0))
}
const kitty='games/grown-ups/kitty-slide/'
const levelFiles=[...read(kitty+'index.html').matchAll(/src="(levels\/[^"]+\/level.js)"/g)].map(m=>m[1])
const slide=Function(read(kitty+'puzzle.js')+'\n'+levelFiles.map(file=>read(kitty+file)).join('\n')+'\nreturn {puzzle,stages}')()
assert.equal(slide.stages.length,levelFiles.length)
// Level 11: clear the two cells below the rabbit, then move it down once.
const sugar=slide.stages[10]
assert.equal(sugar.slug,'sugar')
for(const mode of ['normal','hard']){
  const model=slide.puzzle(sugar.shapes,sugar[mode])
  let pos=sugar.start
  for(const [i,d,end] of [[5,1,9],[3,4,16],[1,4,8]]){
    const action=model.moves(pos).find(([j,v])=>j===i&&v===d)
    assert.equal(action[2],end)
    pos=model.apply(pos,action)
  }
}
// A single icy corner is enough for the cat or a wide piece. Collect keys
// crossed in transit, but never pass through another animal.
const icy=slide.puzzle('CH',{ice:[5,9],keys:[10]})
const catDown=icy.moves([1,16]).find(([i,d])=>i===0&&d===4)
assert.equal(catDown[2],9)
assert.equal(catDown[3],icy.locks)
const wideDown=icy.moves([2,4]).find(([i,d])=>i===1&&d===4)
assert.equal(wideDown[2],16)
for (const [index,stage] of slide.stages.entries()) {
  assert.equal(stage.id,index)
  assert(levelFiles.includes('levels/'+stage.slug+'/level.js'))
  for (const mode of ['normal','hard']) {
    const label=stage.slug+' '+mode
    const config=stage[mode]
    const model=slide.puzzle(stage.shapes,{...stage,...config})
    const {pieces,cols,rows,cells}=model
    let pos=stage.start
    assert.equal(pos.length,pieces.length)
    const path=model.decode(pos,config.route)
    function checkBoard() {
      const occupied=new Set()
      pieces.forEach(([w,h],i)=>{
        const x=pos[i]%cols,y=Math.floor(pos[i]/cols)
        assert(x>=0&&y>=0&&x+w<=cols&&y+h<=rows,label)
        for(let dx=0;dx<w;dx++)for(let dy=0;dy<h;dy++){
          const cell=pos[i]+dx+dy*cols
          assert(cells[cell]&&!occupied.has(cell),label)
          occupied.add(cell)
        }
      })
    }
    checkBoard()
    let slides=0
    for(const action of path){
      assert(model.moves(pos).some(m=>m.join()===action.join()),label)
      if(pos[action[0]]+action[1]!==action[2])slides++
      pos=model.apply(pos,action)
      checkBoard()
    }
    assert(model.won(pos),label)
    if(config.ice?.length)assert(slides,label)
  }
}
visit('tools/covers.html')
const controls = read('games/kids/js/controls.js')
const audio = controls.match(/new URL\("([^"]+)", document.currentScript.src/)[1]
for (const [,clip] of controls.matchAll(/new URL\("([^"]+)", audioRoot/g)) {
  visit(path.posix.join('games/kids/js', audio, clip))
}

const tidy = 'games/grown-ups/slow-tidy/'
const context = vm.createContext({save: {room: 0}})
const scripts = [...read(tidy + 'index.html').matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1])
for (const file of scripts) {
  if (!/^(assets\/(items|food|furniture)|levels\/[^/]+\/level|js\/(levels|layout|rules|puzzles|workshop))\.js$/.test(file)) continue
  vm.runInContext(read(tidy + file), context, {filename:file})
}
const {replayMoves, canFinishInOrder} = context
const levels = vm.runInContext('levels', context)
const slugs = Array.from(levels, level => level.slug)
assert.deepEqual(slugs, ['desk','bedroom','living-room','kitchen','dorm','night-room','messy-library','bakery','lakeside','art-loft','rehearsal','seaside'])
assert.equal(new Set(slugs).size, slugs.length)
for (const [id,level] of levels.entries()) {
  assert.match(level.slug, /^[a-z0-9-]+$/)
  assert(visited.has(tidy + 'levels/' + level.slug + '/level.js'))
  assert.equal(level.id, id)
  context.save.room = id
  for (const zone of level.zones.keys()) {
    const scene=level.backdrop(zone)
    assert.match(scene, /^<svg/)
    assert.doesNotMatch(scene,/undefined|NaN/)
    if (!level.deal) assert.equal(level.anchors(zone).length, level.anchors(0).length)
  }
  const boxes=level.deal?context.deal().queue:context.orders(level.size)
  for(const k of boxes){
    assert(context.quota(k)>=4 && context.quota(k)<=6,level.slug+' '+context.label(k)+' '+context.quota(k))
  }
  if (level.deal) continue
  const queue = context.orders(level.size)
  assert.equal(new Set(queue).size, level.size)
  for (const kind of queue) {
    assert(context.quota(kind) > 0)
    for (const key of context.variantsFor(kind)) {
      assert(context.lengthOf(key) > 0, level.slug + ' invalid item ' + key)
    }
  }
}
const quota=context.quota

// A magnet only takes exposed items and rewinds as one turn.
const batch = {queue:[0], tiles:[[],[],[0],[]].map(cover=>({kind:0,zone:0,cover})),moves:[]}
const exposed = replayMoves(batch,[],()=>4)
batch.moves = context.magnetTargets(batch,exposed,1,()=>4)
assert.deepEqual([...batch.moves],[1,0,3])
batch.batches = [{start:0,count:3}]
context.rewind(batch,context.previousTurn(batch,3))
assert.equal(batch.moves.length,0)
assert.equal(batch.batches.length,0)

// Check every subset, including states where force removed a covered item.
// A full tray is safe if a reachable item can still enter one of the open bins.
function checkRoom(slug) {
  context.save.room=slugs.indexOf(slug)
  const level=context.level(), game=context.deal()
  const {tiles,queue}=game
  const bins=queue.map(k=>tiles.reduce((mask,t,i)=>t.kind===k ? mask | (1<<i) : mask,0))
  const prerequisites=tiles.map(t=>t.cover.reduce((mask,i)=>mask | (1<<i),0))
  for (const lock of level.puzzles) {
    assert(lock.ids.every(id=>tiles[id]?.zone===0))
    assert(['bag','magnet','force'].includes(lock.tool))
  }
  for (const t of tiles)assert(t.size>0 && vm.runInContext('objects['+t.image+'][1]',context))
  for(const k of queue)assert.equal(tiles.filter(t=>t.kind===k).length,quota(k))
  const all=(1<<tiles.length)-1
  for(let taken=0;taken<all;taken++){
    let active=0,n=0
    for(const mask of bins)if((mask&~taken)!==0){
      active |= mask
      if(++n===3)break
    }
    let free=0
    for(let i=0;i<tiles.length;i++){
      if(!(taken & (1<<i)) && !(prerequisites[i]&~taken))free|=1<<i
    }
    if(free&active)continue
    assert(free,slug+' cyclic dependency '+taken)
    // No open bin can be reached. Check whether we can free one by staging.
    const ids=tiles.map((_,i)=>i).filter(i=>taken&(1<<i))
    const board=replayMoves(game,ids,quota)
    assert(board.held.length<5,slug+' stuck '+taken)
  }
  return game
}
// Each workshop has two layers at most. The earliest unfinished
// order always has a free item, even with all five tray slots full.
for(const library of levels.filter(l=>l.workshop)){
  const {slug}=library
  context.save.room=library.id
  assert.equal(library.zones.length,3)
  assert.equal(library.chapter,'困难')
  const game=context.deal()
  assert.equal(game.tiles.length,slug==='messy-library'?167:162)
  for(const zone of library.zones.keys()){
    const room=game.tiles.filter(t=>t.zone===zone)
    assert(room.length>=50&&room.length<=60)
    assert(room.every(t=>t.size>=60))
  }
  for(const kind of game.queue){
    assert.equal(game.tiles.filter(t=>t.kind===kind).length,quota(kind))
    assert.equal(library.groups.filter(([,kinds])=>kinds.includes(kind)).length,1)
  }
  if(slug==='messy-library')for(const kind of [8,21,22,32]){
    const items=game.tiles.filter(t=>t.kind===kind)
    assert.equal(new Set(items.map(t=>t.image)).size,items.length)
  }
  assert.equal(new Set(game.queue).size,library.orders.length)
  assert.deepEqual(context.deal(),game)
  const [phone,flash]=library.puzzles
  const trio=[phone.ids[0],phone.ids[1],flash.ids[1]]
  assert.deepEqual(Array.from(trio,id=>game.tiles[id].image),[52,78,79])
  if(slug!=='messy-library'){
    assert.equal(new Set(trio.map(id=>game.tiles[id].zone)).size,3)
    for(const image of [52,78,79])assert.equal(game.tiles.filter(t=>t.image===image).length,1)
  }
  assert(trio.every(id=>!game.tiles[id].cover.length))
  assert.equal(phone.ids[1],flash.ids[0])
  for(const order of [trio,[...trio].reverse()]){
    assert(context.ready(phone,order)&&context.ready(flash,order))
    assert(canFinishInOrder(game,order,quota))
  }
  assert(!context.ready(phone,[trio[0],0,trio[1]]))
  const route=[]
  for(const [id,t] of game.tiles.entries()){
    assert(vm.runInContext('objects['+t.image+'][1]',context))
    assert(t.x>=t.size/2 && t.x<=600-t.size/2)
    assert(t.y>=t.size/2 && t.y<=library.height-t.size/2)
    assert(t.cover.length<=1)
    for(const j of t.cover){
      assert.equal(game.tiles[j].zone,t.zone)
      assert(j<id)
      assert(!game.tiles[j].cover.length)
      assert(game.queue.indexOf(game.tiles[j].kind)<game.queue.indexOf(t.kind))
    }
    if(t.pose==="upright")assert.equal(t.angle,0)
    route.push(id)
  }
  assert(canFinishInOrder(game,[],quota))
  const end=replayMoves(game,route,quota)
  assert.equal(end.held.length,0)
  assert.equal(end.tops.length,0)
  assert(game.queue.every(k=>end.counts[k]===quota(k)))
}

const night=checkRoom('night-room')
assert.equal(context.capacity(night),5)
const locks=context.level().puzzles
assert.equal(locks.length,2)
assert.equal(night.tiles.filter(t=>t.image===78).length,1)
assert(locks.every(lock=>lock.ids.includes(4)))
assert.notEqual(night.tiles[4].kind,night.tiles[6].kind)
for(const id of [0,4,6])assert(night.queue.slice(0,3).includes(night.tiles[id].kind))
for(const id of [4,6]){
  const board=replayMoves(night,[id],quota)
  assert.equal(board.counts[night.tiles[id].kind],1)
  assert.equal(board.counts[night.tiles[id===4?6:4].kind],0)
}
for(const [moves,phone,torch] of [
  [[],false,false],[[4],false,false],[[0],false,false],[[6],false,false],
  [[0,4,6],true,true],[[6,4,0],true,true],
  [[0,6,4],false,true],[[6,0,4],true,false],
  [[4,0,6],true,false],[[4,6,0],false,true],
  [[0,1,4,5,6],false,false],[[4,1,0,6],false,false],
  [[6,4,0,3,5],true,true]
]){
  assert.equal(context.ready(locks[0],moves),phone)
  assert.equal(context.ready(locks[1],moves),torch)
}
night.moves=[0,4,6]
context.rewind(night,2)
assert(context.ready(locks[0],night.moves))
assert(!context.ready(locks[1],night.moves))

night.used={bag:2,force:4};night.rewards={bag:1,force:3}
night.moves=[4,5,6,16]
assert.equal(context.capacity(night),7)
context.rewind(night,3)
assert(!night.used.force && night.rewards.force===3)
context.rewind(night,1)
assert.equal(context.capacity(night),5)
assert(!night.rewards.force)

// A later box change cannot rescue a route that already overflowed the tray.
const room = kinds => ({queue:[0,1,2,3],tiles:kinds.map(kind=>({kind,cover:[]}))})
assert(!canFinishInOrder(room([3,3,3,3,3,3,0]), [], k=>k===3?6:1))
const events = []
const result = replayMoves(room([3,0]), [0,1], ()=>1, events)
assert.equal(events[0].items[0], 0)
assert.equal(result.held.length, 0)
assert.equal(result.counts[3], 1)
console.log('OK - ' + visited.size + ' linked files, exploration, replay, tools, tray and puzzle subsets')
