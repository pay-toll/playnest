const caves=[],speeds=[.2,.4,.7,1]
const col=i=>i%7,row=i=>Math.floor(i/7),cell=(x,y)=>y*7+x
const dist=(i,j)=>Math.hypot(col(i)-col(j),row(i)-row(j))
const open=-1,rock=-2,barrel=-3,chest=-4,exit=3
function extend(board,path,i){
  if(!(board[i]>=0))return false
  if(path.length){
    if(dist(path.at(-1),i)>1.5||board[path[0]]!==board[i])return false
    if(path.at(-2)===i){path.pop();return true}
    if(path.includes(i))return false
  }
  path.push(i)
  return true
}
// Dijkstra on open cells. A diagonal takes sqrt(2) times as long.
function route(board,from,to){
  const cost=board.map(()=>Infinity),prev=[],queue=[from]
  cost[from]=0
  let best=from
  while(queue.length){
    queue.sort((a,b)=>cost[b]-cost[a])
    const i=queue.pop()
    if(i===to)break
    if(row(i)<row(best)||row(i)===row(best)&&dist(i,exit)<dist(best,exit))best=i
    for(const offset of [-8,-7,-6,-1,1,6,7,8]){
      const j=i+offset
      if(board[j]!==open||dist(i,j)>1.5)continue
      const d=cost[i]+dist(i,j)
      if(cost[j]<=d)continue
      cost[j]=d
      prev[j]=i
      if(!queue.includes(j))queue.push(j)
    }
  }
  to??=best
  const path=[]
  if(Number.isFinite(cost[to]))while(to!==from){path.unshift(to);to=prev[to]}
  return path
}
function chain(cells,board,path=[]){
  if(path.length===cells.length)return path
  for(const i of cells){
    if(path.includes(i))continue
    const next=path.slice()
    if(extend(board,next,i)){
      const solved=chain(cells,board,next)
      if(solved)return solved
    }
  }
}
function build(level){
  const {rows,colors}=level
  let seed=level.seed
  const groups=colors.map(()=>[])
  const board=[rock,rock,rock,open,rock,rock,rock]
  for(const line of rows){
    if(line.length!==7)throw Error('地图宽度不正确')
    for(const ch of line){
      if(ch==='#')board.push(rock)
      else if(ch==='.'){
        seed=seed*16807%2147483647
        board.push(seed%5)
      }else{
        const g=ch.charCodeAt(0)-65
        groups[g].push(board.length)
        board.push(colors[g])
      }
    }
  }
  for(const [x,y] of [...level.barrels,level.chest]){
    if(rows[y-1]?.[x]!=='.'||board[cell(x,y)]<0)throw Error('机关位置冲突 '+level.name)
    board[cell(x,y)]=barrel
  }
  board[cell(...level.chest)]=chest
  const start=board.length+3
  for(const line of ['##...##','###...#','#####.#','##....#','#..####','#.#####']){
    for(const ch of line)board.push(ch==='#'?rock:open)
  }
  const snake=start+20
  // Replay the guaranteed chain for every layer on a separate board.
  const check=board.slice()
  let at=start
  const solution=groups.map(group=>{
    const stroke=chain(group,check)
    if(!stroke||stroke.length<3||stroke.some(i=>Math.abs(row(i)-row(at))>6))throw Error('不可连通的矿层 '+level.name)
    stroke.forEach(i=>check[i]=open)
    const path=route(check,at)
    if(!path.length)throw Error('通道中断 '+level.name)
    at=path.at(-1)
    return stroke
  })
  if(at!==exit)throw Error('没有出口')
  return {board,start,snake,solution}
}
// Only ore and other barrels are affected. Do not wrap at the left/right edges.
function blast(board,origin){
  if(board[origin]!==barrel)return []
  const targets=new Set([origin])
  for(const i of targets){
    if(board[i]!==barrel)continue
    for(const offset of [-8,-7,-6,-1,1,6,7,8]){
      const j=i+offset
      if(dist(i,j)<1.5&&(board[j]>=0||board[j]===barrel))targets.add(j)
    }
  }
  return [...targets]
}
function visitChest(s,i){
  if(s.board[i]!==chest)return false
  const preview=s.board.slice()
  preview[i]=open
  if(!route(preview,s.hero.at,i).length)return false
  s.board[i]=open
  plan(s,i)
  return true
}
function actor(i){
  return {at:i,x:col(i),y:row(i),path:[],progress:0}
}
function steer(board,a,to){
  // Finish the current edge before changing direction.
  const next=a.progress?a.path[0]:a.at
  const path=route(board,next,to)
  a.path=a.progress?[next,...path]:path
}
function plan(s,to){
  steer(s.board,s.hero,to)
  steer(s.board,s.snake,s.hero.at)
}
function advance(a,travel){
  while(travel>0&&a.path.length){
    const next=a.path[0],len=dist(a.at,next)
    const change=Math.min(travel,len-a.progress)
    a.progress+=change
    travel-=change
    const ratio=a.progress/len
    a.x=col(a.at)+(col(next)-col(a.at))*ratio
    a.y=row(a.at)+(row(next)-row(a.at))*ratio
    if(a.progress+1e-8>=len){
      a.at=a.path.shift()
      a.progress=0
    }
  }
}
function createRun(level){
  const {board,start,snake,solution}=build(level)
  const s={board,start,solution,hero:actor(start),snake:actor(snake),picks:2,trail:[],chest:cell(...level.chest),loot:false}
  for(let i=0;i<=20;i++)s.trail.push({x:col(snake)-Math.min(1,i/10),y:row(snake)+i/10})
  steer(board,s.snake,start)
  if(!s.snake.path.length)throw Error('蛇道中断')
  return s
}
function tick(s,dt,difficulty){
  const a=s.snake,h=s.hero,before=h.at
  advance(h,4*dt)
  if(!s.loot&&h.at===s.chest){
    s.loot=true
    if(!h.path.length)steer(s.board,h)
  }
  if(before!==h.at)steer(s.board,a,h.at)
  if(!a.path.length&&h.path.length)steer(s.board,a,h.path[0])
  advance(a,speeds[difficulty]*dt)
  if(Math.hypot(s.trail[0].x-a.x,s.trail[0].y-a.y)>.09){
    s.trail.unshift({x:a.x,y:a.y})
    if(s.trail.length>46)s.trail.pop()
  }
  if(Math.hypot(h.x-a.x,h.y-a.y)<.65)return 'lost'
  if(h.at===exit)return 'won'
}
function gap(s){
  let d=-s.snake.progress,prev=s.snake.at
  for(const i of s.snake.path){d+=dist(prev,i);prev=i}
  if(s.hero.path.length&&s.snake.path.at(-1)===s.hero.path[0]){
    return Math.max(0,d-dist(s.hero.at,s.hero.path[0])+s.hero.progress)
  }
  if(s.snake.path.at(-2)===s.hero.path[0]||s.snake.path.length===1&&s.snake.at===s.hero.path[0]){
    return Math.max(0,d-s.hero.progress)
  }
  return Math.max(0,d+s.hero.progress)
}
