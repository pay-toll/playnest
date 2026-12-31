const values=[12,15,22,25]
const stations=new Map([[92,'海湾天气台'],[95,'城市交通台'],[98.5,'月亮信箱'],[104,'清晨新闻台']])
let s,finishTimer
function reset(){
  clearTimeout(finishTimer)
  s={back:false,open:false,bolts:[true,true,true,true],tool:'',caps:[0,0],
    tiles:[0,1,0,2,0,1,1,0,0],freq:88,on:false}
  render('“外婆以前总陪我听《月亮信箱》。现在灯还亮着，却只剩沙沙声。能帮我找回那个台吗？”')
}
// Directions are clockwise from north. The signal must cross every contact.
const bends=[false,false,true,true,false,true,true,false,false]
function trace(){
  const path=new Set()
  let i=0,entry=3
  while(!path.has(i)){
    const a=s.tiles[i]%4,b=(a+(bends[i]?1:2))%4
    if(entry!==a&&entry!==b)break
    path.add(i)
    const exit=entry===a?b:a
    if(i===8&&exit===1)return {path,complete:path.size===9}
    if((exit===1&&i%3===2)||(exit===3&&i%3===0))break
    i+=[-3,1,3,-1][exit]
    if(i<0||i>8)break
    entry=(exit+2)%4
  }
  return {path,complete:false}
}
const total=()=>s.caps[0]+s.caps[1]
const ready=()=>total()===47&&trace().complete
const lamp=lit=>circle(0,0,7,lit?'#c8ff79':'#243737')+(lit?circle(-2,-2,2,'white','none'):'')
const cap=n=>rect(-21,-15,42,30,6,n===25||n===12?'#dd7740':'#378488')+label(0,6,n,18,'white')
function cabinet(){
  return line('M90 85V51Q90 28 114 28H286Q310 28 310 51V85',ink,23)
    +line('M90 85V51Q90 28 114 28H286Q310 28 310 51V85','#ac5838',15)
    +line('M91 49Q91 23 115 23H285','#edad77',3)
    +[70,276].map(x=>rect(x,340,54,22,7,'#422d2a')+rect(x+4,64,44,22,6,brass)).join('')
    +rect(15,77,370,275,30,'#793d2c')+rect(15,71,370,273,29,'#bf653c')
    +rect(22,77,356,259,24,brass)+rect(27,82,346,249,20,'#f6dbac')
}
function face(){
  const signal=s.on&&ready()&&stations.has(s.freq)
  const dial= circle(0,3,34,ink)+circle(0,0,34,brass)+circle(0,0,27,'#234e4a')+
    list(12,i=>group(0,0,line('M0 -22v3','#dfc695',2),30*i))+line('M0 -21V-8','#fff6bf',5)
  return rect(40,96,320,87,12,'#173c3c')+rect(47,103,306,73,8,s.on?'#34695e':'#244947')
    +list(41,i=>line('M'+(60+7*i)+' 156v'+(i%4?7:13),'#ffe0a2',1.6))
    +list(6,i=>label(60+56*i,149,88+i*4,13,'#fff0c5'))
    +label(85,125,'FM',15,'#f7bd71')+label(200,126,s.freq.toFixed(1)+' MHz',21,'#fff0be')
    +group(329,119,lamp(s.on))+line('M'+(60+14*(s.freq-88))+' 152v18','#ff7148',3)
    +rect(41,196,184,119,15,'#693c2e')+list(17,i=>line('M'+(54+i*10)+' 206v99','#a46a45',4))
    +list(9,i=>rect(47,203+i*12,172,8,4,brass))
    +rect(87,238,93,31,12,'#24544e')+label(134,259,'海   湾',17,'#fff1bd')
    +group(293,249,dial,13*(s.freq-88))
    +label(293,307,signal?stations.get(s.freq):s.on?'搜索中':'调 频',15)
    +hit('scan','旋钮搜台',spot(293,249,41))
}
function board(){
  const {path,complete}=trace()
  return rect(34,89,332,235,16,'#204e49')+label(141,114,'天线   →   9 个触点',15,'#ffe7b5')
    +line('M39 155H54 M227 273H244',brass,7)
    +list(9,i=>{
      const active=s.on&&path.has(i)
      const track=active?'#caff82':'#edb965'
      return group(81+i%3*59,155+Math.floor(i/3)*59,hit('t'+i,'旋转线路片 '+(i+1),
        rect(-28,-28,56,56,7,active?'#36765a':'#163937','#122c2b')
        +group(0,0,line(bends[i]?'M0 -27V0H27':'M0 -27V27',track,7),s.tiles[i]*90)
        +circle(0,0,8,track)+circle(0,0,3,'#7f502c')))
    })
    +rect(244,100,110,212,10,'#112f32')
    +label(299,124,'并联电容',16,'#f6e6b8')+label(299,147,'合计 47 pF',15,'#ffc372')
    +list(2,i=>group(299,181+i*55,hit('slot'+i,'电容槽 '+(i+1),rect(-42,-23,84,46,6,'#416f69')
      +line('M-34 0H34',brass,4)+(s.caps[i]?cap(s.caps[i]):circle(0,0,12,'#152f34')+label(0,5,i?'B':'A',14,'white')))))
    +group(266,283,lamp(s.on&&complete))+group(332,283,lamp(s.on&&total()===47))
    +label(299,288,'收讯',13,'#ffedc8')
}
function rear(){
  if(s.open)return board()
  return hit('lid','打开后盖',rect(36,91,328,230,13,'#9c5136')
    +list(5,i=>rect(109,110+i*12,182,6,3,'#553326'))
    +group(200,230,rect(-101,-49,202,98,3,cream)+rect(-36,-57,72,17,1,'#d8ae69')
      +label(0,-17,'外婆的节目表',16)+label(0,7,'天气台往右 13 小格',16)+label(0,32,'☾  月亮信箱',18,'#a44732'),-4))
    +list(4,i=>group(63+i%2*274,119+Math.floor(i/2)*174,hit('b'+i,'螺丝 '+(i+1),
      (s.bolts[i]?screw:circle(0,0,9,'#372722'))+spot(0,0))))
}
function render(msg){
  $('note').textContent=msg
  $('art').innerHTML=cabinet()+(s.back?rear():face())
  $('flip').textContent=s.back?'翻到正面':'翻到背面'
  $('test').textContent=s.on?'停止试机':'试机'
  $('tray').innerHTML=!s.back?
    '<button data-tool="down">−</button><input aria-label="调频" type="range" min="88" max="108" step="0.5" value="'+s.freq+'"><button data-tool="up">＋</button><button data-tool="scan">搜台</button>':
    s.open?values.map(n=>tool('c'+n,n+' pF',cap(n))).join('')+tool('close','合盖',rect(-23,-17,46,34,5,'#a65432')):
    tool('driver','螺丝刀',driver)+tool('lid','后盖 · '+s.bolts.filter(Boolean).length+' 颗螺丝',rect(-23,-17,46,34,5,'#a65432'))
}
function hint(){
  if(!s.back&&!ready())return '翻到背面，记下节目表的线索。用螺丝刀拆掉四颗螺丝，点后盖。'
  if(s.back&&!s.open)return ready()?'拧紧四颗螺丝，翻回正面试机。':'选螺丝刀，卸下所有螺丝后点后盖。'
  if(s.open){
    if(total()!==47)return '并联电容的数值相加。选 22 和 25，分别放进 A、B 槽。'
    if(!trace().complete)return '从左上角向右走，第二排折回向左，第三排再向右。点线路片旋转，试机看绿线。'
    return '两路都修好了，合盖、拧紧螺丝，翻回正面。'
  }
  return '搜到天气台 92.0 后，每格加 0.5，往右数 13 格。目标是 98.5 MHz。'
}
function noise(){
  if(muted||!audio)return
  const source=audio.createBufferSource(), buf=audio.createBuffer(1,Math.floor(audio.sampleRate*.32),audio.sampleRate)
  const data=buf.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*.09*(1-i/data.length)
  source.buffer=buf
  source.connect(audio.destination)
  source.start()
}
function receive(){
  if(!ready()){
    noise()
    return '沙沙……电源灯亮着，收不到台。翻到背面检查天线线路和调谐电容。'
  }
  const name=stations.get(s.freq)
  if(!name){noise();return '只有沙沙声。点「搜台」跳到下个电台，＋和 − 每次调半兆赫。'}
  tone(690,740,.105)
  if(s.freq===98.5){
    if(!s.bolts.every(Boolean))return '收到《月亮信箱》！后盖还没固定，拧紧螺丝再回来试机。'
    finishTimer=setTimeout(()=>$('ending').showModal(),2200)
    return '“这里是 FM 98.5，月亮信箱。今晚，想把这声晚安送给外婆。”'
  }
  return '「'+name+'」'+({92:'海湾明晚晴，有月亮。便签说从这里往右 13 小格。',95:'跨海大桥通行顺畅。天气台在左边 6 小格。',104:'早上好！海湾天气台在 FM 92.0。'})[s.freq]
}
function tune(freq,sliding=false){
  clearTimeout(finishTimer)
  s.freq=Math.min(108,Math.max(88,freq))
  if(!sliding)tone(430,190,.035)
  const msg=s.on?receive():'调到 '+s.freq.toFixed(1)+' MHz，按「试机」收听。'
  if(!sliding)return render(msg)
  $('art').innerHTML=cabinet()+face()
  $('note').textContent=msg
}
function action(id){
  clearTimeout(finishTimer)
  tone(540,170,.055)
  if(id==='up'||id==='down')return tune(s.freq+(id==='up' ? .5 : -.5))
  if(id==='scan'){
    s.on=true
    return tune(ready()?[92,95,104].find(n=>n>s.freq)||92:s.freq)
  }
  if(id==='test'){
    s.on=!s.on
    if(!s.on)return render('试机已停止。')
    if(!s.back)return render(receive())
    if(!s.open)return render('电源正常。拆下后盖试机能看到信号走到了哪里。')
    const {path,complete}=trace()
    return render('天线接通 '+path.size+'/9 个触点，电容合计 '+total()+' pF。'+(ready()?'收讯正常，可以合盖了。':complete?'检查两枚电容。':'从左上角进线，点线路片旋转。'))
  }
  if(!id.startsWith('t'))s.on=false
  if(id==='flip'){
    if(s.open)return render('先装上后盖，再翻面。')
    s.back=!s.back
    s.tool=''
    $('clock').animate([{transform:'scaleX(.1)'},{transform:'scaleX(1)'}],220)
    return render(s.back?'后盖贴着外婆的便签。每小格是 0.5 MHz，记下线索再动手。':'搜台只能收到强台。《月亮信箱》信号弱，要手动微调。')
  }
  if(id==='driver'){
    s.tool=s.tool?'':'driver'
    return render(s.tool?'点螺丝卸下，点空孔装回。':'螺丝刀已放回。')
  }
  if(id.startsWith('b')){
    if(!s.tool)return render('先选螺丝刀。')
    const i=Number(id[1])
    s.bolts[i]=!s.bolts[i]
    tone(1100,380,.08,.05)
    return render(s.bolts.every(Boolean)?'后盖已固定。翻回正面试机。':s.bolts.some(Boolean)?'已固定 '+s.bolts.filter(Boolean).length+' / 4 颗螺丝。':'点后盖取下它。')
  }
  if(id==='lid'||id==='close'){
    if(s.bolts.some(Boolean))return render('还有螺丝没卸下。')
    s.open=!s.open
    s.tool=''
    return render(s.open?'点线路片旋转，让信号从左上穿过全部触点到右下。选电容后点空槽，试机检查。':'装回四颗螺丝。想再检查一次，可以点后盖。')
  }
  if(id.startsWith('t')){
    const i=Number(id[1])
    s.tiles[i]=(s.tiles[i]+1)%4
    render(s.on?'天线接通 '+trace().path.size+'/9 个触点。'+(ready()?'收讯正常，可以合盖了。':'绿线标出信号通过的部分。'):'线路片已转动。按「试机」查看信号能走多远。')
    document.querySelector('[data-act="'+id+'"]').animate([{transform:'rotate(-90deg)'},{transform:'rotate(0)'}],150)
    return
  }
  if(id.startsWith('c')){
    s.tool=id===s.tool?'':id
    return render(s.tool?'选中 '+id.slice(1)+' pF。点 A 或 B 槽放入，已有电容会被换下。':'放回了电容。')
  }
  if(id.startsWith('slot')){
    const i=Number(id[4]),n=Number(s.tool.slice(1))
    if(n&&s.caps[1-i]===n)return render('这种规格只有一枚，换个规格试试。')
    s.caps[i]=n
    s.tool=''
    render(n?'电容已装好。试机可以检查总容量。':'先选一枚电容，再点空槽装入。')
  }
}
$('tray').oninput=e=>tune(Number(e.target.value),true)
$('tray').onclick=e=>{
  const b=e.target.closest('button')
  if(b)action(b.dataset.tool)
}
$('clock').onclick=e=>{
  const part=e.target.closest('[data-act]')
  if(part)action(part.dataset.act)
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
$('reset').onclick=()=>{if(confirm('重新开始修理收音机？'))reset()}
$('again').onclick=()=>{$('ending').close();reset()}
reset()


