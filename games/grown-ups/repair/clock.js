function gear(n,run=''){
  const r=n*2
  return motion(run,run,list(n,i=>group(0,0,rect(-3,-r-3,6,11,1,brass),360*i/n))
    +circle(0,0,r-2,brass)+list(5,i=>group(0,0,circle(0,-r*.61,r*.21,'#754831'),72*i))
    +circle(0,0,10,metal)+circle(0,0,4,ink))
}
function front(){
  const {power,drive,tail,bell}=status()
  const running=s.testing && drive
  const ear=line('M-125 -41 Q-146 -167 -123 -166 Q-101 -168 -35 -105',ink,4,'url(#fur)')
    +line('M-111 -89 L-115 -143 -74 -112','#a85638',3,'#ff9682')
  const eye=circle(0,0,12,'#432b29')+circle(-3,-4,4,'white','none')
  const paw=rect(-28,-12,56,31,15,cream)+line('M-9 17v-9 M9 17v-9')
  const dial=circle(0,4,111,ink)+circle(0,0,111,brass,ink,4)+circle(0,0,101,cream)
    +list(60,i=>group(0,0,line('M0 -94v'+(i%5?3:7),ink,i%5?1.5:3),6*i))
    +list(12,i=>label(74*Math.sin(Math.PI*i/6),7-74*Math.cos(Math.PI*i/6),i||12,20))
    +label(0,47,'M I M I',11,'#af7853')
    +line('M-40 -25 L0 0 49 -38','#2f5651',8)
    +motion(running,'spin',spot(0,0,85)+line('M0 16V-84','#d64d35',3))
    +circle(0,0,9,brass)
  return motion(s.testing&&tail,'swing',line('M270 321 Q366 350 357 226',ink,43)+line('M270 321 Q366 350 357 226','#f69b48',35)+line('M343 292l28 12 M332 310l19 24','#bb592f',10)+line('M357 246v-20','#fff0ce',34))
    +group(185,199,ear+'<g transform="scale(-1 1)">'+ear+'</g>')
    +rect(40,60,290,295,123,'url(#fur)')
    +line('M162 62l7 22 4-23 M180 61l6 29 7-29 M199 62l3 22 9-21','#ca632f',3,'#ca632f')
    +line('M80 128h16 M274 128h16','#f37b64',11)
    +[121,249].map(x=>group(x,112,s.testing&&power?motion(true,'blink',eye):line('M-11 -2Q0 9 11 -2',ink,5))).join('')
    +line('M178 113h14l-7 6Z',ink,3,ink)+line('M185 119q-6 11-16 4 M185 119q6 11 16 4')
    +line('M63 143l-38 -10 M60 155l-36 4 M307 143l38 -10 M310 155l36 4',ink,4)
    +group(185,245,dial)+group(87,343,paw)+group(283,343,paw)
    +(s.testing&&power&&s.wire===2?label(185,180,'☾',28,'#f5a928'):'')+(s.testing&&bell?label(348,77,'喵♪',25,'#ffedac'):'')
}
const holes=[[72,94],[328,94],[72,318],[328,318]]
function back(){
  const ears=line('M52 103L61 32Q63 16 83 28L148 74 M348 103L339 32Q337 16 317 28L252 74',ink,4,'url(#fur)')
  const lid=hit('lid','取下后盖',rect(48,68,304,276,37,'#da743c')+rect(54,73,292,264,34,'url(#fur)')
    +list(5,i=>rect(158,108+i*12,84,6,3,'#844129'))
    +label(200,211,'M I M I',27)+label(200,234,'MODEL  07   •   1.5 V',13)
    +rect(120,268,160,49,9,brass)+label(200,299,'△ 向上取盖',17))
  return ears+rect(28,49,344,314,60,'url(#fur)')+rect(46,65,308,281,38,'#653a30')
    +(s.open?inside():lid+holes.map(([x,y],i)=>group(x,y,hit('s'+i,'螺丝 '+(i+1),
      (s.screws[i]?screw:circle(0,0,10,'#593729')+circle(0,0,5,'#34201a'))+spot(0,0)))).join(''))
}
function inside(){
  const {power,drive,tail,bell}=status()
  const on=s.testing
  const pin=(x,y)=>circle(x,y,8,metal)+circle(x,y,3,ink)
  const rod=line('M280 169L'+(s.rod?'326 218':'266 211'),ink,16)+line('M280 169L'+(s.rod?'326 218':'266 211'),metal,11)
  const wireEnd=[[103,237],[179,243],[242,243]][s.wire]
  return rect(52,71,296,269,32,'#356864')
    +line('M65 169V266H90V310H112 M335 143V272H290V307 M206 147V193H179V231 M119 179V203H242V233','#c8b466',3)
    +label(200,94,'传 动 组',14,'#ffedc0')
    +group(120,149,gear(20,on&&power?'spin':''))
    +group(280,149,gear(20,on&&drive?'spin':''))
    +hit('hub','中间轮轴',circle(200,149,38,'#153e3e','#b7b98e')+
      (s.gear?group(200,149,gear(s.gear,on&&drive?'reverse':''),9):pin(200,149)+label(200,176,'轮轴',12,'#fff1d1')))
    +hit('rod','尾巴连杆',circle(326,218,15,tail&&on?'#ffdf62':'#173b3c')+rod+pin(280,169)+pin(s.rod?326:266,s.rod?218:211)+spot(281,196,25)+spot(326,218,21))
    +label(309,257,'尾轴',14,'#ffe1aa')
    +circle(91,222,23,metal)+list(3,i=>line('M80 '+(214+i*7)+'h22',ink,3))
    +[179,242].map((x,i)=>hit('jack'+(i+1),i?'月亮插座':'铃铛插座',circle(x,243,16,brass)+circle(x,243,9,'#312830')+
      (i?line('M245 211a9 9 0 1 0 6 13q-13 2-6-13','#ffe6a3',2,'#ffe6a3'):line('M170 226q3-3 3-9a6 6 0 0 1 12 0q0 6 3 9Z M178 229h2','#ffe6a3',2,'#ffe6a3'))+spot(x,243,24))).join('')
    +line('M72 230Q66 287 '+wireEnd.join(' '),ink,10)+line('M72 230Q66 287 '+wireEnd.join(' '),'#ff7254',6)+hit('wire','扬声器插头',circle(...wireEnd,11,'#ff8161')+spot(...wireEnd,22))
    +rect(90,278,221,52,12,'#202b2b')
    +hit('contact','电池接触片',line(s.fixed?'M102 287v34 M103 304h16':'M103 288l-5 31 12-7',brass,7)+spot(102,304,23))
    +hit('battery','电池',s.battery?rect(119,284,175,40,6,'#efab49')+rect(119,284,49,40,6,'#204444')+
      label(142,311,'−',20,'white')+label(215,310,'AA  1.5V',14)+label(275,311,'+',20):
      label(206,310,'−     放入电池     +',16,'#ffe5b6')+rect(128,284,165,40,5,'transparent','none'))
    +circle(73,303,8,on&&power?'#a7ff73':'#192e32')+circle(328,303,8,on&&power&&s.wire===2?'#ffde71':'#192e32')
}
let s, finishTimer
function status(){
  const power=s.fixed&&s.battery
  const drive=power&&s.gear===20
  return {power,drive,tail:drive&&s.rod,bell:power&&s.wire===1}
}
function reset(){
  s={back:false,open:false,screws:[true,true,true,true],battery:true,fixed:false,
    gear:0,rod:false,wire:0,tool:'',testing:false}
  render('“爸爸，小猫摔了一跤，尾巴不摇了，也不叫了。明早上幼儿园，它还能叫醒我吗？”')
}
const pliers=line('M-23 -14L23 14 M-23 14L23 -14',metal,7)+line('M-24 -14L-8 -4 M-24 14L-8 4','#ed7857',8)+circle(0,0,5,brass)
function render(msg){
  $('note').textContent=msg
  $('art').innerHTML=s.back?back():front()
  $('flip').textContent=s.back?'翻到正面':'翻到背面'
  $('test').textContent=s.testing?'停止试机':'试机'
  const count=s.screws.filter(Boolean).length
  $('tray').innerHTML=!s.back?'轻点闹钟翻面，或按「试机」听听动静。':
    !s.open?tool('driver','螺丝刀',driver)+tool('lid',count?'后盖 · '+count+' 颗螺丝':'取下后盖',rect(-20,-16,40,32,6,'#ef9b48')+line('M-9 -5H9 M-9 2H9')):
    tool('pliers','尖嘴钳',pliers)+[16,20,24].map(n=>tool('g'+n,n+' 齿','<g transform="scale(.43)">'+gear(n)+'</g>')).join('')+
    tool('close','装后盖',rect(-20,-16,40,32,6,'#ef9b48')+line('M-9 -5H9 M-9 2H9'))
}
function hint(){
  if(!s.back)return '翻到背面看看。修好后记得装回后盖、拧紧螺丝，再翻到正面试机。'
  if(!s.open)return s.fixed&&s.gear===20&&s.rod&&s.wire===1&&s.battery?
    '用螺丝刀拧紧四颗螺丝，再翻到正面试机。':'选螺丝刀，点四颗螺丝把它们卸下，再点后盖。'
  if(!s.fixed)return s.battery?'点电池把它取出，检查左边弯曲的金属片。':'选尖嘴钳，点电池槽左端的金属片，把它夹直。'
  if(s.gear!==20)return '三个轴等距，选和两边一样大的 20 齿轮，再点中间轮轴。'
  if(!s.rod)return '点右边齿轮下方的银色连杆，把它扣到右侧尾轴。'
  if(s.wire!==1)return '点红线末端的插头，再点铃铛下的插座。月亮是夜灯。'
  if(!s.battery)return '点空电池槽装回电池。'
  return '装好后盖，用螺丝刀拧紧四颗螺丝，翻回正面试机。'
}
function test(){
  const {power,drive,tail,bell}=status()
  s.testing=true
  s.tool=''
  if(!power)return render(s.battery?'一点动静也没有。电池两端都接触到了吗？':'电池槽还是空的，先装回电池吧。')
  if(bell){
    tone(480,890,.14)
    tone(890,330,.42,.12)
  }
  if(drive)for(let i=0;i<4;i++)tone(950,440,.035,i*.42)
  if(tail&&bell){
    if(s.back||!s.screws.every(Boolean))return render('滴答、摇尾、喵叫都正常！装好后盖并拧紧螺丝，翻到正面做最后一次试机。')
    finishTimer=setTimeout(()=>$('ending').showModal(),2400)
    return render('滴答，滴答……喵！小猫醒了，尾巴也摇起来了。')
  }
  render((drive?'走时正常。':s.gear===24?'齿轮挤住了。':'电机空转，指针没动。')+
    (tail?'尾巴在摇。':'尾巴没动。')+(bell?'听到了喵声！':s.wire===2?'夜灯亮了，却没声音。':'喇叭没响。'))
}
function action(id){
  clearTimeout(finishTimer)
  tone(550,180,.055)
  if(id==='test'&&!s.testing)return test()
  s.testing=false
  if(id==='test')return render('试机已停止。')
  if(id==='flip'){
    if(s.open)return render('后盖还在工作台上，先装好再翻面。')
    s.back=!s.back
    s.tool=''
    $('clock').animate([{transform:'scaleX(.08)'},{transform:'scaleX(1)'}],240)
    return render(s.back?'后盖由四颗十字螺丝固定。选好工具，再点要操作的地方。':'看看小猫能不能叫醒你。')
  }
  if(!s.back)return
  if(id==='lid'){
    if(s.screws.some(Boolean))return render('后盖还被螺丝固定着。')
    s.open=true
    s.tool=''
    return render('后盖取下了。点零件检查，选工具或齿轮后点安装位置。可以随时试机。')
  }
  if(id==='close'){
    s.open=false
    s.tool=''
    return render('后盖已放好。用螺丝刀点空孔装回螺丝，或者再点后盖打开。')
  }
  if(/^s\d$/.test(id)){
    if(s.tool!=='driver')return render('用下方的十字螺丝刀试试。')
    const i=Number(id[1])
    s.screws[i]=!s.screws[i]
    tone(1200,390,.08,.05)
    render(s.screws.every(Boolean)?'四颗螺丝已拧紧，翻到正面试机吧。':s.screws.some(Boolean)?'已固定 '+s.screws.filter(Boolean).length+' / 4 颗。':'四颗都卸下来了，点后盖拿开它。')
    document.querySelector('[data-act="'+id+'"]').animate([{transform:'rotate(180deg) scale(1.4)'},{transform:'rotate(0)'}],300)
    return
  }
  if(id==='battery'){
    s.battery=!s.battery
    return render(s.battery?'电池装好了。':'电池取出来了。'+(s.fixed?'接触片已经平整。':'左端的金属片歪了。'))
  }
  if(id==='contact'){
    if(s.fixed)return render('金属片已经夹直了。')
    if(s.battery)return render('电池挡住了接触片，先取出来。')
    if(s.tool!=='pliers')return render('金属片有点弯，需要工具夹直。')
    s.fixed=true
    s.tool=''
    return render('接触片夹直了，电池可以装回去了。')
  }
  if(id==='hub'){
    s.gear=s.tool.startsWith('g')?Number(s.tool.slice(1)):0
    s.tool=''
    return render(s.gear?'装上了 '+s.gear+' 齿轮。试机看看能不能带动右边。':'轮轴空着。选一枚齿轮，再点这里安装。')
  }
  if(id==='rod'){
    s.rod=!s.rod
    return render(s.rod?'咔哒！连杆扣在尾轴上了。':'连杆从尾轴上松开了。')
  }
  if(id==='wire'){
    s.wire=0
    s.tool='wire'
    return render('拿起了扬声器插头。要接到哪个插座上？')
  }
  if(id.startsWith('jack')){
    if(s.tool!=='wire')return render('先点扬声器红线末端的插头。')
    s.wire=Number(id[4])
    s.tool=''
    return render('插头已接好。试机听听声音。')
  }
  s.tool=s.tool===id?'':id
  render(!s.tool?'已放下工具。':id==='driver'?'点螺丝卸下，点空孔装回。':id==='pliers'?'点需要夹直的接触片。':'点中间轮轴安装，点已装好的齿轮可以取下。')
}
$('tray').onclick=e=>{
  const button=e.target.closest('button')
  if(button)action(button.dataset.tool)
}
$('clock').onclick=e=>{
  const part=e.target.closest('[data-act]')
  if(part)action(part.dataset.act)
  else if(!s.back)action('flip')
}
$('clock').onkeydown=e=>{
  if(e.target.dataset.act&&['Enter',' '].includes(e.key)){
    e.preventDefault()
    action(e.target.dataset.act)
  }
}
for(const id of ['test','flip'])$(id).onclick=()=>action(id)
$('hint').onclick=()=>{$('note').textContent=hint()}
$('sound').onclick=()=>{$('sound').textContent=(muted=!muted)?'音效 关':'音效 开'}
$('reset').onclick=()=>{
  if(confirm('重新开始修理小猫闹钟？')){
    clearTimeout(finishTimer)
    reset()
  }
}
$('again').onclick=()=>{$('ending').close();reset()}
reset()


