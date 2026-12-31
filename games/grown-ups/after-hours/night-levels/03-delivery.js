levels.push({
  icon:['bag'],summary:'赶在门铃响前，藏好夜宵',
  title:'外卖到了',
  ending:'老婆翻了个身：“冰箱里的烤串，明早给我留两串。”',
  customLayout:true,
  tasks:['delivery','fridge','bed'],deadline:9,
  props:{
    delivery:['开门取餐','外卖到了','9 步内在门旁取餐，晚一步门铃就响，清醒度 +70%。手机能多争取 5 步。拿到烧烤后，没吃猫粮的猫每 3 格叫一次，清醒度 +25%。'],
    door:['大门','大门','已经取到烧烤了。'],
    phone:['发消息 +5 步','手机','在旁边发消息“别按门铃，马上到！”，多争取 5 步。只能用一次，门铃响后无效。'],
    fridge:['藏进冰箱','冰箱','把烧烤放进去，猫就闻不到味道了。然后回床睡觉。'],
  },
  describe(type,i,title,tip){
    if(type==='cat'&&task()==='fridge'&&!state.fed)tip='闻到烧烤味，每走 3 格叫一次（+25%），踮脚也没用。喂猫或藏好外卖能阻止它。'+tip
    return [title,tip]
  },
  items:[[0,'delivery'],[53,'phone'],[55,'fridge'],[15,'duck'],[29,'brick'],[38,'sofa',2],[43,'ball'],[32,'plant']],
  intro:'9 步内走到门右侧取餐。手机可多争取 5 步，踮脚算 2 步。',
  available(o){return o.type==='phone'&&state.clock!==null&&task()==='delivery'},
  timeout(){noise(70,'门铃响了！快去取餐。')},
  step(s){
    if(task()==='fridge'&&!s.fed&&++s.meow===3){
      s.meow=0
      noise(25,'猫闻到烧烤味，喵！')
    }
  },
  draw(s){
    const carrying=task()==='fridge'
    if(task()==='delivery'&&s.clock===0){
      $('goal').textContent=adjacent(cells[0])?'已到门边 · 快取餐':'再走一步门铃响'
    }
    if(carrying&&!s.fed){
      $('goal').textContent='猫叫前 '+(3-s.meow)+' 格 · '+names.fridge
      $('goal').classList.toggle('urgent',s.meow===2)
    }
    if(carrying&&!$('takeout')){
      const bag=document.createElement('span')
      bag.id='takeout'
      bag.innerHTML=picture('bag')
      $('hero').append(bag)
    }else if(!carrying)$('takeout')?.remove()
  },
  act(o){
    if(o.type==='phone'){
      state.clock+=5
      remove(o)
      return '骑手回复：“好，我再等 5 步。”'
    }
    if(o.type==='delivery'){
      state.clock=null
      o.type='door'
      return state.fed?'猫吃饱了，不会讨食。留意箭头，别惊动它！':'猫闻到烧烤味，每 3 格叫一次（+25%）。快喂猫或藏进冰箱！'
    }
    if(o.type==='fridge')return '外卖藏好了。猫闻不到了，快回床上！'
  }
})
