const scene=document.getElementById('scene')
const part=id=>scene.querySelector('#'+id)
const comicFrame=content=>`<svg viewBox="0 0 360 305" stroke="#38233f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#ffcc9e" aria-hidden="true">${content}</svg>`
function arrival(walking=false){
  const doorway=`
  <path d="M94 305V12H266V305" fill="#ffc879" stroke="#483457" stroke-width="15"/>
  <path d="M108 305V27H251V305" fill="#ffdf96" stroke="none"/>
  `
  const figure=`<g id="wife">
    <path d="M109 196Q93 150 104 85C102 2 245-4 255 88L261 191Z" fill="#512e48"/>
    <g id="shoe"><rect x="142" y="228" width="29" height="56" rx="12"/><rect x="132" y="267" width="41" height="23" rx="10" fill="#c3a2f9"/></g>
    <rect x="190" y="228" width="29" height="55" rx="12"/><rect x="187" y="265" width="41" height="23" rx="10" fill="#c3a2f9"/>
    <path d="M147 151Q105 157 99 206L125 212L141 188L129 246Q179 259 232 246L220 187L235 211L260 197Q251 158 210 150Z" fill="#dc9eda"/>
    <circle cx="110" cy="213" r="14"/><circle cx="250" cy="207" r="14"/>
    <path d="M156 160L180 190L203 160M180 190V244" fill="#ffe1e8"/>
    <path d="M118 99Q160 92 173 56Q193 89 242 93Q247 164 180 166Q118 163 118 99"/>
    <path d="M135 99L164 110M221 99L194 110M168 144Q180 136 192 144" fill="none"/>
    <path d="M146 119h11m45 0h11" stroke-width="10"/>
    <path d="M209 45l9 1 1-9m7 1 1 9 10-1m-1 8-10 1v10m-8-1v-9l-10-1" stroke="#ff8879" stroke-width="4" fill="none"/>
    <path d="M121 68Q169 9 238 53" fill="none" stroke="#c09be3" stroke-width="14"/>
    <path d="M174 36Q142-4 137 23Q134 43 174 36Q202 6 205 23Q209 46 174 36" fill="#ffc0db"/>
  </g>`
  return comicFrame((walking?'':doorway)+figure)
}
function portrait(left,right,dir=1){
  const hits=left+right,count=Math.min(9,hits)
  const a=Math.min(40,left*10+count*2),b=Math.min(40,right*10+count*2)
  const skin=count>5?'#ffc39c':'#ffcb9d'
  const cheek=(x,n)=>`<ellipse cx="${x}" cy="202" rx="${15+Math.min(17,n*5)}" ry="${10+Math.min(15,n*4)}" fill="#ff655f" stroke="none" opacity="${Math.min(.87,.18+n*.22)}"/>`
  return `<path d="M84 316Q92 242 180 249Q269 242 276 316" fill="#72c8dc"/>
    <path d="M125 266L180 303L235 266" fill="#e3fbff"/>
    <g id="face">
    <circle cx="83" cy="164" r="22"/><circle cx="277" cy="164" r="22"/>
    <path fill="${skin}" d="M84 149C66 14 295 14 276 149C${304+b} 199 ${286+b} ${253+b/2} 180 ${259+count*2}C${74-a} ${253+a/2} ${56-a} 199 84 149Z"/>
    <path d="M83 151Q45 78 102 49L83 23L145 34Q184 0 247 38Q309 54 277 146L249 93L231 113L213 90Q171 122 125 112L148 89Q105 106 83 151Z" fill="#553450"/>
    <path d="M115 62q23-10 38-7m15-5q33-11 62 3" fill="none" stroke="#845375" stroke-width="8"/>
    ${count>=4?'<path d="M129 56Q80 66 58 37L94 40L78 14L134 33L145 7L165 39M226 48L265 12L259 35L303 29L268 64" fill="#553450"/>':''}
    ${count>=7?'<g fill="#ffe675" stroke-width="3"><path d="M61 91l6 13 16 1-12 10 4 15-14-8-13 8 3-15-12-10 16-1Z"/><path d="M292 68l6 13 16 1-12 10 4 15-14-8-13 8 3-15-12-10 16-1Z"/></g>':''}
    ${cheek(109-a*.58,left)}${cheek(251+b*.58,right)}
    <path d="M112 138Q138 139 149 126M248 138Q222 139 211 126" fill="none" stroke-width="7"/>
    ${hits>=5&&hits%3!==0?'<path d="M133 164c13-12 17 14-2 11s-14-29 6-27 26 24 9 34M226 164c-13-12-17 14 2 11s14-29-6-27-26 24-9 34" fill="none" stroke-width="6"/>':count?'<path d="M118 153L148 165L117 173M242 153L212 165L243 173" fill="none" stroke-width="8"/>':'<ellipse cx="134" cy="162" rx="9" ry="14" fill="#35203b"/><ellipse cx="226" cy="162" rx="9" ry="14" fill="#35203b"/>'}
    ${count>=2?'<path d="M118 178Q88 207 110 211Q125 211 118 178M242 178Q272 207 250 211Q235 211 242 178" fill="#98edff" stroke-width="3"/>':''}
    <path d="M178 180l-4 7 9 1" fill="none"/>
    <g transform="rotate(${dir*Math.min(20,count*3)} 180 220) translate(${dir*count*2} 0)">
    ${count?'<path d="M154 234Q180 201 206 234Q211 249 181 244Q149 249 154 234" fill="#85304e"/><path d="M165 239q14-8 30 0" stroke="#ff929c"/>':'<ellipse cx="180" cy="217" rx="14" ry="11" fill="#933454"/>'}
    </g></g>
    ${count>=2?'<path d="M127 310Q125 290 149 287L166 261Q180 247 180 274Q180 247 194 261L211 287Q235 290 233 310M180 274V310"/>':''}`
}
function closeup(){
  return comicFrame(`<g id="portrait">${portrait(0,0)}</g>
    <g id="impact">
      <g id="burst"><path d="M68 133L83 165L118 154L103 188L126 205L92 214L96 249L62 227L32 249L36 213L6 199L36 181L21 147L57 159Z" fill="#ffdf55"/>
      <text x="40" y="211" font-size="46" fill="#b52c43" stroke="none" font-weight="900">啪</text></g>
      <g id="palm"><path d="M-18 281L34 224Q18 194 19 157Q22 143 33 156L42 176L40 124Q42 109 54 120L61 158L62 108Q69 93 78 110L79 156L88 116Q100 105 104 122L96 169L111 143Q128 136 125 154L105 208Q98 233 70 242L18 307Z"/>
      <path d="M-24 262L19 216L81 269L43 320H-24" fill="#dd9ad8"/></g>
    </g>`)
}
function wheelIndex(r){
  if(r<.4)return 3
  return [0,1,2,4,5,6,7][Math.floor((r-.4)*7/.6)]
}
function showScene(preview=false){
  const panel=part('comic'),buttons=[part('fromLeft'),part('fromRight')]
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const lines=['老婆，听我解释！','我错了！是鼠标先动的！','我就打了一局……加时了。','等一下，我的脸还没转回来！','怎么有两个老婆？都别生气！','我承认，猫是无辜的！','脸解锁失败了！','老婆，咱家还缺个洗碗机吗？','我可以直接上岗！','我发誓，明天起我和鸡一起睡！','不是，我是说早睡！','给条活路，沙发我自己铺！']
  let left=0,right=0,ready=false,pointer
  function lock(value){
    ready=!value
    buttons.forEach(b=>b.disabled=value)
  }
  function say(text){part('line').textContent=text}
  function hint(text){part('gesture').textContent=text}
  lock(true)
  say('“你看看现在几点了？！”')
  hint('被抓个正着！')
  part('leave').textContent='直接抽奖'

  panel.className='arrival'
  panel.innerHTML=arrival()
  scene.showModal()
  const wife=part('wife')
  wife.animate([.35,.5,.57,.76,.83,1.1].map((size,i)=>({
    transform:`translate(${i%2?6:-6}px,${i%2?0:-7}px) scale(${size})`
  })),reduced?1:650).onfinish=()=>{
    if(settled||!scene.open||!wife.isConnected)return
    panel.className=''
    panel.innerHTML=closeup()
    say(lines[0])
    hint('左右滑动脸部，或点下方按钮')
    repeat.disabled=false
    lock(false)
  }
  const repeat=part('repeat'),leave=part('leave')
  let auto=null,settled=false
  function stopAuto(){
    clearInterval(auto)
    auto=null
    repeat.className=''
    repeat.textContent='自动连扇'
  }
  stopAuto()
  scene.onclose=stopAuto
  part('hands').hidden=repeat.hidden=panel.hidden=false
  part('wheelBox').hidden=true
  repeat.disabled=true
  leave.onclick=settle
  scene.oncancel=e=>{if(!settled&&left+right){e.preventDefault();settle()}}
  function settle(){
    if(settled){scene.close();return}
    settled=true
    stopAuto()
    lock(true)
    part('hands').hidden=repeat.hidden=panel.hidden=true
    part('wheelBox').hidden=false
    say('老婆我错了，我再也不敢了！')
    hint('把手机交给老婆，转一下决定今晚怎么收场。')
    leave.textContent=preview?'退出试看':'查看结果'
    const options=[
      ['切个水果','苹果切成兔子，耳朵我尽量保住！'],
      ['夸老婆三句','漂亮、聪明、眼神好……大半夜都能逮到我！'],
      ['洗碗一次','这顿我洗！锅也算，别瞪我。'],
      ['原谅你这次','谢谢老婆！我这就关机！'],
      ['捏肩两分钟','两分钟，计时从你说舒服了开始！'],
      ['倒次垃圾','收到！我和垃圾一起出门，我自己回来。'],
      ['请喝奶茶','几分糖？这次我记在手上！'],
      ['讲个笑话','我说我只玩一局。你看，笑了吧！']
    ]
    const colors=['#ffc760','#a39aed','#84dfcf','#ff959b']
    const wheel=part('wheel'),spin=part('spin')
    wheel.getAnimations().forEach(a=>a.cancel())
    wheel.innerHTML=options.map(([v],i)=>`<g transform="rotate(${45*i} 150 150)">
      <path d="M150 150L94.51 16.04A145 145 0 0 1 205.49 16.04Z" fill="${colors[i%4]}" stroke="#fff2cd" stroke-width="2"/>
      <text x="150" y="61" text-anchor="middle" font-size="15" font-weight="900" fill="#342342" transform="rotate(${i<4?-90:90} 150 61)">${v}</text></g>`).join('')
    spin.disabled=false
    spin.textContent='转一下'
    spin.onclick=()=>{
      if(spin.disabled)return
      spin.disabled=true
      const index=wheelIndex(Math.random())
      spin.textContent='…'
      hint('这次听老婆的！')
      playFx('pick')
      const animation=wheel.animate([{transform:'rotate(0deg)'},{transform:'rotate('+(1800-45*index)+'deg)'}],
        {duration:reduced?1:3200,easing:'cubic-bezier(.14,.67,.14,1)',fill:'forwards'})
      animation.onfinish=()=>{
        if(!scene.open||part('wheelBox').hidden)return
        spin.textContent='已抽取'
        playFx('win')
        const [prize,reply]=options[index]
        hint('抽中了「'+prize+'」')
        say(reply)
      }
    }
  }
  function slap(dir){
    if(!ready||!scene.open||settled)return
    if(dir>0)left++
    else right++
    const n=left+right
    leave.textContent='停手 · 转盘'
    part('impact').setAttribute('transform',dir>0?'':'translate(360 0) scale(-1 1)')
    const palm=part('palm'),burst=part('burst')
    for(const el of [palm,burst])el.getAnimations().forEach(a=>a.cancel())
    palm.animate([
      {opacity:1,transform:'translateX(-130px) rotate(-20deg)'},
      {opacity:1,transform:'translateX(16px)',offset:.3},
      {opacity:0,transform:'translateX(-55px)'}
    ],reduced?1:165)
    playFx('slap')
    part('portrait').innerHTML=portrait(left,right,dir)
    burst.animate([{opacity:1},{opacity:0}],180)
    if(n<=6||n%3===1)say(lines[n<=6?n:7+((n-7)/3)%5])
    hint('第 '+n+' 下 · 左 '+left+' / 右 '+right)
    part('face').animate([
      {transform:'none'},
      {transform:`translateX(${dir*28}px) rotate(${dir*14}deg) scale(.93,1.04)`,offset:.28},
      {transform:`rotate(${-dir*4}deg)`,offset:.72},
      {transform:'none'}
    ],reduced?1:240)
  }
  repeat.onclick=()=>{
    if(auto){settle();return}
    repeat.className='on'
    repeat.textContent='停止连扇'
    let dir=1
    const hit=()=>{if(!document.hidden&&scene.open){slap(dir);dir=-dir}}
    hit()
    auto=setInterval(hit,260)
  }
  buttons[0].onclick=()=>slap(1)
  buttons[1].onclick=()=>slap(-1)
  panel.onpointerdown=e=>{
    if(!ready||!e.isPrimary)return
    panel.setPointerCapture(e.pointerId)
    pointer=e
  }
  panel.onpointercancel=()=>pointer=null
  panel.onpointerup=e=>{
    if(pointer?.pointerId!==e.pointerId)return
    const dx=e.clientX-pointer.clientX,dy=e.clientY-pointer.clientY
    pointer=null
    if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy))slap(Math.sign(dx))
    else if(Math.hypot(dx,dy)<12)slap(e.clientX<panel.getBoundingClientRect().left+panel.clientWidth/2?1:-1)
  }
}
document.getElementById('preview').onclick=()=>wakeUp(true)
// Close-up for the successful return to bed.
function goodnightArt(){
  return `<svg viewBox="0 0 360 320" role="img" aria-label="老婆躺回床上，亲了一下老公的脸颊" stroke="#302142" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="blanketShade" x2="0" y2="1">
        <stop stop-color="#a297ef"/><stop offset="1" stop-color="#6063b1"/>
      </linearGradient>
      <radialGradient id="peach"><stop stop-color="#ff977f"/><stop offset="1" stop-color="#ff9781" stop-opacity="0"/></radialGradient>
      <clipPath id="bedEdge"><rect x="12" y="16" width="336" height="296" rx="37"/></clipPath>
    </defs>
    <rect x="8" y="30" width="344" height="285" rx="41" fill="#b46e76"/>
    <rect x="17" y="44" width="326" height="254" rx="34" fill="#f1b58c"/>
    <g fill="#fff0ce">
      <rect x="29" y="63" width="147" height="129" rx="31" transform="rotate(-5 103 130)"/>
      <rect x="184" y="63" width="147" height="129" rx="31" transform="rotate(5 257 130)"/>
    </g>
    <g fill="#ffca9e">
      <path d="M37 254Q47 146 107 160Q175 153 178 253" fill="#80d2e7"/>
      <g id="sleepyHead"><rect x="48" y="83" width="115" height="100" rx="46"/>
      <path d="M48 133Q21 83 78 77L59 58Q111 65 133 73Q177 79 162 130L140 105L107 118L115 102Q69 103 48 133" fill="#50344e"/>
      <path d="M74 139q10 9 19 0m22 0q10 9 19 0" fill="none"/>
      <path id="grin" d="M96 160q9 9 18 0" fill="none"/>
      <g id="blush" stroke="none" fill="#ff8087"><ellipse cx="73" cy="153" rx="12" ry="6"/><ellipse cx="139" cy="153" rx="12" ry="6"/></g>
      </g>
      <g id="snuggle">
        <path d="M188 258Q178 156 250 155Q318 154 327 252" fill="#da99ce"/>
        <g id="kiss">
          <path d="M205 184Q185 146 191 107C198 43 293 42 307 107Q320 151 297 200L229 190Z" fill="#56304e"/>
          <path id="cheek" d="M194 123 Q195 141 198 149 Q205 181 244 182 Q289 182 296 124 Q247 122 228 91 Q216 114 194 123Z"/>
          <path d="M203 99Q245 54 294 99" stroke="#d69fdf" stroke-width="8" fill="none"/>
          <path d="M240 78Q208 48 211 71Q213 89 240 78Q272 52 272 73Q271 90 240 78" fill="#ffb6d4"/>
          <circle cx="240" cy="77" r="6" fill="#fff2cf" stroke-width="2"/>
          <g id="farEye"><path d="M208 137q9 9 18 0" fill="none"/></g>
          <g id="nearEye">
            <path d="M248 137q11 11 22-1m-4 3 5 2" fill="none" stroke-width="3.5"/>
            <ellipse cx="261" cy="153" rx="18" ry="11" fill="url(#peach)" stroke="none"/>
            <path d="M253 152l-2 4m9-5-2 4" stroke="#e07976" stroke-width="2"/>
          </g>
          <path id="smile" d="M230 157q9 8 18 0" fill="none" stroke-width="3"/>
          <path id="pout" d="M201 147q-11-4-9 4q-2 7 10 4" fill="#f07880" stroke="#9a4058" stroke-width="2.5"/>
          <path id="lock" d="M286 118Q287 148 272 168Q307 162 300 118" fill="#56304e" stroke-width="3"/>
        </g>
      </g>
    </g>
    <g clip-path="url(#bedEdge)"><g id="quilt">
      <path d="M15 185Q94 159 180 181Q260 161 345 185V268Q346 309 307 309H53Q15 309 15 269Z" fill="url(#blanketShade)"/>
      <path d="M15 187Q94 161 180 183Q260 163 345 187" stroke="#c7bafa" stroke-width="21" fill="none"/>
      <path d="M171 221a29 29 0 1 0 31 43Q161 264 171 221M93 227l6 13 14 2-11 10 3 14-12-7-13 7 3-14-11-10 15-2ZM260 214l5 12 13 2-9 9 2 13-11-6-12 6 3-13-10-9 13-2Z" fill="#ffe9a0" stroke="none"/>
    </g>
    </g>
    <g id="twinkle" fill="#ffe798" stroke="none"><path d="M112 50l3 9 7 3-7 3-3 9-3-9-7-3 7-3Z"/><path d="M202 18l3 9 7 3-7 3-3 9-3-9-7-3 7-3Z"/></g>
    <path id="heart" d="M169 86Q132 62 151 47Q161 40 169 52Q180 37 191 49Q206 63 169 86" fill="#ff688a" stroke="#fff1d5"/>
  </svg>`
}
function playGoodnight(){
  const panel=$('overlay')
  panel.innerHTML='<div id="goodnight">'+goodnightArt()+'</div><h2>“晚安，老公。”</h2>'
  panel.hidden=false
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return 1500
  const art=$('goodnight'),start=performance.now(),duration=4250
  function frame(now){
    if(!art.isConnected||panel.hidden)return
    const t=(now-start)/duration
    const ease=(a,b)=>{
      const x=Math.max(0,Math.min(1,(t-a)/(b-a)))
      return x*x*(3-2*x)
    }
    // Settle onto the pillow, turn in profile, then lean in a little further.
    const lie=ease(0,.25),turn=ease(.23,.45)-ease(.61,.81)
    const lean=ease(.28,.5)-ease(.59,.82),rest=ease(.6,.85)
    const contact=ease(.46,.5)-ease(.58,.62),smile=ease(.5,.64)
    const set=(id,key,value)=>$(id).setAttribute(key,value)
    const move=(id,value)=>set(id,'transform',value)
    const fade=(id,value)=>$(id).style.opacity=value
    fade('snuggle',ease(0,.14))
    move('snuggle',`translate(${56*(1-lie)-rest*9} ${-35*(1-lie)}) rotate(${16*(1-lie)-rest*4} 250 192)`)
    move('kiss',`translate(${-48*lean} ${-9*Math.sin(Math.PI*lean)-5*lean}) rotate(${-6*lean} 244 136)`)
    set('cheek','d',`M194 123 Q${195-4*turn} 141 ${198-3*turn} 149 Q${205-4*turn} 181 ${244-15*turn} 182 Q${289-8*turn} 182 296 124 Q${247-9*turn} 122 ${228-17*turn} 91 Q${216-9*turn} 114 194 123Z`)
    move('nearEye',`translate(${-36*turn} -1)`)
    move('farEye',`translate(${-14*turn} 0)`)
    move('lock',`translate(${-13*turn} 0)`)
    move('smile',`translate(${-29*turn} 0)`)
    fade('farEye',Math.max(0,1-turn*1.6))
    fade('smile',Math.max(0,1-turn*1.25))
    fade('pout',Math.max(0,turn*3-2))
    move('sleepyHead',`translate(${-2*contact} ${2*contact}) rotate(${-3*smile} 104 135)`)
    fade('blush',ease(.45,.56))
    set('grin','d',`M${99-3*smile} 159q${6+3*smile} ${1+8*smile} ${12+6*smile} 0`)
    const pop=ease(.46,.59),float=ease(.55,.94)
    fade('heart',pop-ease(.8,.95))
    move('heart',`translate(159 ${67-24*pop-27*float}) scale(${.2+.87*pop-.26*float}) translate(-169 -65)`)
    fade('twinkle',ease(.52,.62)-ease(.72,.86))
    move('quilt',`translate(0 ${32-16*lie-16*ease(.7,.9)-2*Math.sin(t*12)})`)
    if(t<1)requestAnimationFrame(frame)
  }
  frame(start)
  return duration+250
}
