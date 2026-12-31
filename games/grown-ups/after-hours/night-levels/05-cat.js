levels.push({
  icon:['cat'],summary:'抢在喂食器播报前引开猫',
  title:'猫占我床',catOnBed:true,fullLayout:true,
  tasks:['remote','stash','feeder','bed'],deadline:9,sneakCost:1,
  props:{
    bathroom:['卫生间','卫生间','你才离开一会儿，猫就把枕头占了。'],
    remote:['静音查密码','手机','喂食器快播放老婆录的喊饭声了！9 步内关掉播报，迟了清醒度 +55%。手机里还存着防猫柜密码。'],
    stash:['开柜拿猫粮','防猫柜','密码保存在手机里。开柜的声音会把猫引到杯子旁边。先收好杯子！'],
    feeder:['补粮引猫','自动喂食器','缺粮了！从右边补粮，5 步内回床。猫吃饭时捡玩具也要花一步，最好提前清路。'],
  },
  items:[[0,'remote'],[2,'window',2],[5,'bed',2,2],[7,'plant'],[10,'duck'],[15,'ball'],[16,'plant'],
    [17,'duck'],[18,'board'],[21,'feeder'],[23,'brick'],[25,'cup'],[30,'sofa',2],[32,'plant'],
    [33,'board'],[34,'board'],[38,'brick'],[41,'stash'],[49,'bathroom',2],[46,'board'],[48,'board']],
  intro:'猫占了枕头！喂食器马上要喊“开饭啦”，快去左上角拿手机静音！',
  rules:'长按物品查看后果。踮脚限 5 格，每格也只耗 1 步。拿粮后普通走 4 格猫就叫，踮脚不计。喂猫后走路和捡玩具都消耗时间。',
  ending:'她迷迷糊糊地摸了摸你的头：“乖，别踩奶了……”',
  timeout(){noise(55,'喂食器响起老婆的声音：“宝贝，开饭啦！”')},
  actionName(o){
    if(o.type==='remote')return state.clock===null?'查看密码':'静音查密码'
    if(o.type==='stash'&&state.pin)return state.opened?'再拿一把粮':'用 '+state.pin+' 开柜'
  },
  blocked(o){
    if(o.type==='bed'&&task()!=='bed')return '猫霸占着枕头，硬挤它会叫。先去'+names[task()]+'。'
    if(o.type==='stash'&&state.begging)return '猫粮已经在手里了，快去左边补粮！'
    if(o.type==='stash'&&!state.pin)return '柜门有防猫锁，密码存在左上角的手机里。'
    if(o.type==='feeder'&&task()==='feeder'&&state.pos!==22)return '这边太远了！绕到喂食器右边，补完粮才来得及回床。'
  },
  draw(s){
    if(s.done)return
    let goal,urgent=false
    switch(task()){
      case 'remote':
        goal=s.clock===null?'手机 · 查柜门密码':'播报前 '+s.clock+' 步 · 拿手机'
        urgent=s.clock!==null&&s.clock<=2
        break
      case 'stash':
        goal=s.opened?'再去柜子拿粮':'密码 '+s.pin+(cells[25].type==='cup'?' · 小心杯子':' · 开防猫柜')
        break
      case 'feeder':
        goal='猫叫前 '+(4-s.meow)+' 格 · 补粮'
        urgent=s.meow===3
        if(!$('takeout')){
          const bag=document.createElement('span')
          bag.id='takeout'
          bag.innerHTML=picture('kibble')
          $('hero').append(bag)
        }
        break
      case 'bed':
        goal=s.meal?'猫还吃 '+s.meal+' 步 · 回床':'快钻被窝！'
        urgent=s.meal<=2
    }
    if(!s.begging)$('takeout')?.remove()
    $('goal').textContent=goal
    $('goal').classList.toggle('urgent',urgent)
  },
  describe(type,i,title,tip){
    if(type==='cup')tip='开柜时猫会跳上桌，碰碎杯子会让清醒度 +65%。可以提前收好。'
    if(type==='safe')tip='杯子收好了，猫跳上来也没事。'
    if(type==='bed')tip='要等猫离开枕头去吃饭才能上床。只有 5 步，捡玩具也算一步。'
    if(type==='ball')tip='捡起无声。踢飞会撞到墙，清醒度 +35%。'
    if(type==='cat'){
      title=onPillow(state)?'霸占枕头的猫':state.begging?'等饭的猫':'吃饭的猫'
      tip=onPillow(state)?'得拿猫粮引开它。它一听见柜门响就会跳上桌。':state.begging?
        '普通走 4 格，粮袋沙沙响，猫叫一次 +25%。踮脚可以避开。':'还剩 '+state.meal+' 步。赶快回床！'
    }
    return [title,tip]
  },
  beforeAction(o){
    if(o.type==='stash'&&cells[25].type==='cup'){
      cells[25].type='safe'
      noise(65,'猫跳上桌，杯子碎了！')
    }
  },
  act(o){
    const s=state
    if(o.type==='remote'){
      s.pin='0721'
      s.clock=null
      remove(o)
      return '手机提示“缺粮”。柜门密码 '+s.pin+'。'+(cells[25].type==='cup'?'开柜前先收杯子，猫会跳上桌！':'杯子收好了，去右边开柜。')
    }
    if(o.type==='stash'){
      s.opened=s.begging=true
      s.meow=0
      return '粮袋沙沙响，普通走 4 格猫就叫一次（+25%）。踮脚不算。'
    }
    if(o.type==='feeder'){
      s.begging=false
      s.cat=-1
      s.meal=5
      return '猫埋头吃饭了！5 步内回床，捡玩具也耗一步！'
    }
    if(task()==='bed'&&toys.includes(o.type)){
      s.meal=Math.max(0,s.meal-1)
      if(!s.meal)return this.returnToBed(s)
      return '玩具捡好了，猫还吃 '+s.meal+' 步！'
    }
  },
  step(s){
    if(s.begging&&!s.sneak&&++s.meow===4){
      s.meow=0
      noise(25,'粮袋一响，猫就跟着喵！')
    }
  },
  returnToBed(s){
    s.cat=0
    s.step=this.tasks.indexOf('stash')
    return '慢了一步，猫又抢了枕头！路清好了，再去柜子拿一把粮。'
  },
  mealMessage(remaining){
    if(remaining===1)return chosen?'到了！快钻进被窝。':this.returnToBed(state)
    if(remaining===0)return this.returnToBed(state)
  }
})
