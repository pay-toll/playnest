// Each world uses a row-major grid. S = cat, H = home, # = hedge,
// * = switch, | = gate opened permanently by the opposite switch.
const worlds=[]
function twinBoard(level){
  const maps=[level.day.join(''),level.night.join('')]
  const width=level.day[0].length
  const start={cats:maps.map(m=>m.indexOf('S')),open:0}
  const home=maps.map(m=>m.indexOf('H'))
  const won=state=>state.cats.every((p,i)=>p===home[i])
  function step(state,dir){
    let open=state.open
    const cats=state.cats.map((p,i)=>{
      const dx=dir==='L'?-1:dir==='R'?1:0
      const dy=dir==='U'?-1:dir==='D'?1:0
      const x=p%width+(i?-dx:dx)
      const next=p+dy*width+(i?-dx:dx)
      const cell=maps[i][next]
      if(x<0||x>=width||!cell||cell==='#')return p
      if(cell==='|'&&!(state.open&(1<<i)))return p
      if(cell==='*')open|=1<<(1-i)
      return next
    })
    return cats.every((p,i)=>p===state.cats[i])?state:{cats,open}
  }
  return {start,home,maps,width,step,won}
}
