// Run with Node after editing a board. Only the recorded moves ship to players.
const fs=require('node:fs')
const path=require('node:path')
const root=path.join(__dirname,'../games/grown-ups/kitty-slide')
const puzzle=Function(fs.readFileSync(path.join(root,'puzzle.js'),'utf8')+';return puzzle')()
function record(stage,config){
  const {shapes,start}=stage
  const {cells,moves,apply,won,collected,cols}=puzzle(shapes,{...stage,...config})
  // Treat pieces of the same size as interchangeable when searching.
  function key(pos){
    let vertical=0,horizontal=0,singles=0
    for(let i=1;i<shapes.length;i++){
      const bit=cells[pos[i]]
      if(shapes[i]==='V')vertical|=bit
      else if(shapes[i]==='H')horizontal|=bit
      else singles|=bit
    }
    return pos[0]+','+vertical+','+horizontal+','+singles+','+collected(pos)
  }
  function search(start){
    const queue=[{pos:start}], seen=new Set([key(start)])
    for(let n=0;n<queue.length;n++){
      let node=queue[n]
      if(won(node.pos)){
        const path=[]
        while(node.prev){path.push(node.move);node=node.prev}
        return path.reverse()
      }
      for(const move of moves(node.pos)){
        const pos=apply(node.pos,move)
        const k=key(pos)
        if(seen.has(k))continue
        seen.add(k)
        queue.push({pos,prev:node,move})
      }
    }
    return null
  }
  const route=search(start)
  if(!route)throw Error('Unsolvable: '+stage.slug)
  // One base-36 pet index and a direction per move.
  return route.map(([i,d])=>i.toString(36)+({[-cols]:'U',[cols]:'D',1:'R','-1':'L'})[d]).join('')
}
for(const slug of fs.readdirSync(path.join(root,'levels'))){
  const file=path.join(root,'levels',slug,'level.js')
  const stage=JSON.parse(fs.readFileSync(file,'utf8').trim().slice(9,-1))
  for(const mode of ['normal','hard']){
    const config=stage[mode]
    config.route=record(stage,config)
    delete config.min
  }
  const data=JSON.stringify(stage,null,2).replace(/\[\s+([\d,\s]+)\]/g,(_,v)=>'['+v.replace(/\s/g,'')+']')
  fs.writeFileSync(file,'register('+data+')\n')
  console.log(slug)
}
