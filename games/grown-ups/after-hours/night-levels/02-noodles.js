levels.push({
  icon:['noodles'],summary:'赶在水壶响前泡好面',
  title:'深夜泡面',
  ending:'面盒没了，厨房也安静了。',
  tasks:['kettle','noodles','bin','bed'],
  props:{
    kettle:['烧水','水壶','烧水后，8 步内要在泡面旁点按钮吃面，超时 +55%。踮脚每格算 2 步。'],
    noodles:['泡面吃掉','泡面','烧水后点按钮吃面，水壶停止计时。接下来要扔掉面盒。'],
    bin:['丢掉面盒','垃圾桶','吃完面后丢掉面盒，就能回床了。'],
  },
  items:[[0,'kettle'],[28,'noodles'],[55,'bin'],[15,'duck'],[49,'plant']],
  intro:'水开后 8 步内去泡面，超时水壶会响。可以先清路。',
  timeout(){noise(55,'水壶响了！赶快去泡面。')},
  act(o){
    if(o.type==='kettle'){
      state.clock=8
      return '快去左边泡面！踮脚每格消耗 2 步。'
    }
    if(o.type==='noodles'){
      state.clock=null
      return '呼，吃饱了！把面盒丢进右下角垃圾桶。'
    }
    if(o.type==='bin')return '证据消失，回床上吧。'
  }
})
