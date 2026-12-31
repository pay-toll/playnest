// Each column lists bunches from the front to the back. A tied pair moves together.
const levels=[]
function puzzle(level){
  const {rows,orders,space}=level
  const start={at:rows.map(()=>0),order:0,need:orders[0],held:''}
  function pick(s,i){
    const bunch=rows[i][s.at[i]]
    if(!bunch)return null
    const at=s.at.slice()
    at[i]++
    let {order,need,held}=s
    held+=bunch
    while(need){
      const match=[...need].find(f=>held.includes(f))
      if(!match)break
      held=held.replace(match,'')
      need=need.replace(match,'')
      if(!need)need=orders[++order]||''
    }
    if(held.length>space)return null
    return {at,order,need,held}
  }
  function options(s){
    return rows.map((_,i)=>[i,pick(s,i)]).filter(([,n])=>n)
      .sort((a,b)=>a[1].held.length-b[1].held.length)
  }
  // The multiset of picked flowers uniquely determines order progress and free vases.
  const cache=new Map()
  function hint(s){
    const key=s.at.join(',')
    if(cache.has(key))return cache.get(key)
    for(const [i,n] of options(s)){
      if(!n.need||hint(n)!==null){
        cache.set(key,i)
        return i
      }
    }
    cache.set(key,null)
    return null
  }
  return {start,options,pick,hint}
}
