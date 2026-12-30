"use strict";

// Each classic room has one repeatable layout, shared across both modes.
let layoutSeed=1
function layoutValue(){
  layoutSeed=(Math.imul(layoutSeed,1664525)+1013904223)>>>0
  return layoutSeed/4294967296
}

function shuffled(a){
  for(let i=a.length-1;i>0;i--){let j=Math.floor(layoutValue()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
}

function orders(size) {
  const {orders: catalog, firstOrders = [], groups} = level()
  if (catalog) {
    const rest = catalog.map((_,i) => i).filter(i => !firstOrders.includes(i))
    return firstOrders.concat(shuffled(rest)).slice(0, size)
  }
  const pools = groups.map(([,list]) => shuffled([...list]))
  const queue = []
  while (queue.length < Math.max(size, 4 * pools.length)) {
    const batch = pools.filter(pool => pool.length).map(pool => pool.pop())
    if (!batch.length) break
    queue.push(...shuffled(batch))
  }
  if (queue.length < size) throw new Error('Not enough item types in ' + level().slug)
  return queue.slice(0, size)
}

// Rasterize the same vector paths used for display, including cutouts and rotation.
const shapes=new Map()
// Nominal lengths on the 600 × 500 scene, before the transparent SVG margins.
const itemSizes={
  笔记本:164,铅笔:106,剪刀:98,橡皮:55,直尺:139,彩色胶带:76,
  曲奇:64,牛奶:121,糖果:52,草莓:58,薯片:148,甜甜圈:88,
  小熊:178,小汽车:103,积木:73,皮球:150,小鸭子:92,掌机:118,
  袜子:106,梳子:98,牙刷:89,闹钟:110,杯子:91,香皂:65,
  胡萝卜:102,茄子:114,番茄:78,隔热手套:123,汤勺:85,叉子:74,
  煎锅:180,炖锅:186,梨:83,苹果:79,面包:99,牛角包:102,
  盘子:108,玻璃瓶:138,茶壶:146,布丁:76,饮料罐:94,碗:100,抹布:134
}

function lengthOf(image){const name=objects[image][0];return level().sizes?.[name] ?? itemSizes[name]}
function footprint(tile){
  const key=tile.image
  if(!shapes.has(key)){
    const el=document.createElement('div');el.innerHTML=draw(key)
    shapes.set(key,el.firstChild)
  }
  const canvas=document.createElement('canvas')
  const side=144,center=side/2
  canvas.width=canvas.height=side
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  ctx.translate(center,center);ctx.rotate(tile.angle*Math.PI/180)
  ctx.scale(tile.size/200,tile.size/200);ctx.translate(-50,-50)
  function paint(el){
    if(el.localName==='text')return // Cover lettering lies inside the solid book.
    ctx.save()
    const m=el.transform.baseVal.consolidate()?.matrix
    if(m)ctx.transform(m.a,m.b,m.c,m.d,m.e,m.f)
    if(el.localName==='g')Array.from(el.children).forEach(paint)
    else{
      const n=k=>Number(el.getAttribute(k))
      const path=new Path2D(el.getAttribute('d')||'')
      if(el.localName==='rect')path.roundRect(n('x'),n('y'),n('width'),n('height'),n('rx'))
      if(el.localName==='ellipse')path.ellipse(n('cx'),n('cy'),n('rx'),n('ry'),0,0,2*Math.PI)
      if(el.getAttribute('fill')!=='none')ctx.fill(path,el.getAttribute('fill-rule')||'nonzero')
      ctx.lineWidth=n('stroke-width')||3
      if(el.getAttribute('stroke-width')!=='0')ctx.stroke(path)
    }
    ctx.restore()
  }
  Array.from(shapes.get(key).children).forEach(paint)
  const {data,width}=ctx.getImageData(0,0,canvas.width,canvas.height)
  const points=[]
  for(let i=0;i<data.length/4;i++){
    if(data[4*i+3]<=110)continue
    const x=i%width-center,y=Math.floor(i/width)-center
    points.push(y*512+x)
  }
  return points
}
// The three open orders share a queue. Later orders supply blockers.
// Dealing in removal order gives every layout a known five-slot solution.
function deal(){
  layoutSeed=3107+level().id
  if (level().deal) return level().deal()
  const {size,pressure}=levels[save.room],queue=orders(size)
  const tiles=[],stacks=anchors(0).length,piles=Array.from({length:stacks*sections()},()=>[])
  const used={},carry=Array(size).fill(0)
  for(let i=0;i<size;i+=3){
    const current=shuffled(queue.slice(i,i+3).flatMap((k,j)=>Array(quota(k)-carry[i+j]).fill(k)))
    const future=[],width=Math.min(3,size-i-3)
    for(let j=0;width>0&&j<pressure;j++){
      const idx=i+3+j%width
      if(carry[idx]<quota(queue[idx])-1){carry[idx]++;future.push(queue[idx])}
    }
    const batch=shuffled([...piles.keys()]).sort((a,b)=>piles[a].length-piles[b].length)
    while(current.length||future.length){

      const pair=future.length&&current.length?[future.pop(),current.pop()]:[current.pop()??future.pop()]
      level().rankPiles?.(batch, pair[0], stacks, piles, tiles)
      const pile=batch.shift()
      for(const kind of pair){
        const variants=variantsFor(kind)
        used[kind]??=0
        const image=variants[used[kind]++%variants.length]

        piles[pile].push(tiles.length)
        const limit = level().rotation?.(lengthOf(image)) ?? 38
        const angle = layoutValue() * 2 * limit - limit
        tiles.push({kind,image,pile,zone:Math.floor(pile/stacks),size:lengthOf(image),angle})
      }
    }
  }
  arrange(tiles,piles)
  return {queue,tiles,piles,moves:[],zone:0,scaleVersion:2}
}

function arrange(tiles,piles,keep=false){
  const stacks=anchors(0).length
  const masks=tiles.map(footprint),occupied=new Map()
  tiles.forEach((tile,id)=>{
    const [cx,cy]=anchors(tile.zone)[tile.pile%stacks],stack=piles[tile.pile],depth=stack.indexOf(id)
    const start=depth?stack[depth-1]:null
    let best
    const margin=Math.ceil(tile.size*.55)
    const clamp=(v,limit)=>Math.round(Math.max(margin,Math.min(limit-margin,v)))
    for(let attempt=0;attempt<(keep?1:18);attempt++){
      const a=depth*2.55+tile.pile*1.73+attempt*.63
      const radius=tile.size*(.22+layoutValue()*.18)
      const x=keep?tile.x:clamp(cx+Math.cos(a)*radius,600)
      const y=keep?tile.y:clamp(cy+Math.sin(a)*radius*.78,500)
      const origin=tile.zone*200000+Math.round(y/2)*512+Math.round(x/2)
      const hits=new Map()
      for(const p of masks[id])for(const j of occupied.get(origin+p)||[])hits.set(j,(hits.get(j)||0)+1)
      const fraction=depth?(hits.get(start)||0)/Math.min(masks[id].length,masks[start].length):0
      const score=depth?Math.abs(fraction-.34):hits.size*.2
      if(!best||score<best.score)best={x,y,origin,hits,score}
      if(score<.1)break
    }
    tile.x=best.x;tile.y=best.y
    tile.cover=[...best.hits.keys()]
    for(const p of masks[id]){
      const point=best.origin+p
      if(!occupied.has(point))occupied.set(point,[])
      occupied.get(point).push(id)
    }
  })

}
