levels.push({
  icon:['pc',2],summary:'关掉电脑，绕开巡逻猫',
  title:'最后一局',
  ending:'她往旁边挪了挪，给你留了半张床。',
  tasks:['pc','bed'],
  items:[[49,'pc',2],[17,'duck'],[35,'plant']],
  intro:'电脑还亮着！点左下角电脑，再按下方按钮关机。',
  act(o){
    if(o.type==='pc'){
      o.type='off'
      return '点左下「踮脚走」可避开猫和红格脚步声，限 5 格。皮球要先捡！'
    }
  }
})
