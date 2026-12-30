// Positions count from the top left. Compress walkable cells into a 32-bit mask.
function puzzle(shapes,{ice=[],keys=[],walls=[],cols=4,rows=5,exit=Math.floor((cols-2)/2)}={}){
  let free=0
  const cells=Array.from({length:cols*rows},(_,i)=>walls.includes(i)?0:1<<free++)
  if(free>32)throw Error('Too many walkable cells')
  const goal=(rows-2)*cols+exit
  const bits=list=>list.reduce((v,p)=>v|cells[p],0)
  const frozen=bits(ice), locks=bits(keys)
  const collected=pos=>pos[shapes.length]||0
  const won=pos=>pos[0]===goal && collected(pos)===locks
  const sizes = {C:[2,2],V:[1,2],H:[2,1],S:[1,1]}
  const pieces = [...shapes].map(type=>sizes[type])
  const masks = pieces.map(([w,h])=>Array.from({length:cells.length},(_,i)=>{
    if(i%cols+w>cols || Math.floor(i/cols)+h>rows)return 0
    let mask=0
    for(let x=0;x<w;x++)for(let y=0;y<h;y++){
      const bit=cells[i+x+y*cols]
      if(!bit)return 0
      mask|=bit
    }
    return mask
  }))
  function moves(pos){
    const used=pieces.reduce((v,_,i)=>v|masks[i][pos[i]],0)
    const options=[]
    pieces.forEach((_,i)=>{
      const p=pos[i]
      const others=used^masks[i][p]
      for(const d of [-cols,cols,-1,1]){
        let end=p, found=collected(pos)
        // Any part of the footprint can start a slide, including the starting
        // square. Keep momentum until a collision or an unlocked exit.
        let sliding=!!(masks[i][p]&frozen)
        while(true){
          if((d===-1&&end%cols===0)||(d===1&&end%cols===cols-1))break
          const dest=masks[i][end+d]
          if(!dest||(dest&others))break
          if(dest&frozen)sliding=true
          end+=d
          if(i===0)found|=dest&locks
          if(!sliding||(i===0&&end===goal&&found===locks))break
        }
        if(end!==p)options.push([i,d,end,found])
      }
    })
    return options
  }
  function apply(pos,[i,,end,found]){
    const next=pos.slice()
    next[i]=end
    if(locks)next[pieces.length]=found
    return next
  }
  // Read the prerecorded route linearly, without searching alternative states.
  function decode(start,route){
    const dirs={U:-cols,D:cols,L:-1,R:1}
    const actions=[]
    let pos=start
    for(let k=0;k<route.length;k+=2){
      const index=parseInt(route[k],36),dir=dirs[route[k+1]]
      const action=moves(pos).find(([i,d])=>i===index&&d===dir)
      if(!action||won(pos))throw Error('Invalid demo move '+k/2)
      actions.push(action)
      pos=apply(pos,action)
    }
    if(!won(pos))throw Error('Incomplete demo')
    return actions
  }
  return {decode,moves,pieces,apply,won,collected,cols,rows,exit,cells,locks}
}

const stages=[]
function register(stage){
  if(stages[stage.id])throw Error('Duplicate level '+stage.id)
  stages[stage.id]=stage
}
