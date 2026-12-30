const scene=document.getElementById('scene')
const part=id=>scene.querySelector('#'+id)
const comicFrame=content=>`<svg viewBox="0 0 360 305" stroke="#38233f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#ffcc9e" aria-hidden="true">${content}</svg>`
function arrival(){
  return comicFrame(`
  <path d="M94 305V12H266V305" fill="#ffc879" stroke="#483457" stroke-width="15"/>
  <path d="M108 305V27H251V305" fill="#ffdf96" stroke="none"/>
  <g id="wife">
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
  </g>`)
}
function portrait(left,right){
  const count=left+right, pig=count===6
  const a=Math.min(40,left*10+count*2),b=Math.min(40,right*10+count*2)
  const skin=pig?'#ffb0a6':'#ffcb9d'
  const cheek=(x,n)=>`<ellipse cx="${x}" cy="202" rx="${15+Math.min(17,n*5)}" ry="${10+Math.min(15,n*4)}" fill="#ff655f" stroke="none" opacity="${Math.min(.87,.18+n*.22)}"/>`
  return `<path d="M84 316Q92 242 180 249Q269 242 276 316" fill="#72c8dc"/>
    <path d="M125 266L180 303L235 266" fill="#e3fbff"/>
    <g id="face">
    <circle cx="83" cy="164" r="22"/><circle cx="277" cy="164" r="22"/>
    <path fill="${skin}" d="M84 149C66 14 295 14 276 149C${304+b} 199 ${286+b} ${253+b/2} 180 ${259+count*2}C${74-a} ${253+a/2} ${56-a} 199 84 149Z"/>
    <path d="M83 151Q45 78 102 49L83 23L145 34Q184 0 247 38Q309 54 277 146L249 93L231 113L213 90Q171 122 125 112L148 89Q105 106 83 151Z" fill="#553450"/>
    <path d="M115 62q23-10 38-7m15-5q33-11 62 3" fill="none" stroke="#845375" stroke-width="8"/>
    ${count>=4?`<path d="M115 80Q36 -4 61 111Q67 128 83 110ZM245 80Q324 -4 299 111Q293 128 277 110Z" fill="#ff9f9e"/><path d="M76 92L75 67L93 82M284 92L285 67L267 82" fill="#ee717f" stroke-width="3"/>`:''}
    ${cheek(109-a*.58,left)}${cheek(251+b*.58,right)}
    <path d="M112 138Q138 139 149 126M248 138Q222 139 211 126" fill="none" stroke-width="7"/>
    ${count?'<path d="M118 153L148 165L117 173M242 153L212 165L243 173" fill="none" stroke-width="8"/>':'<ellipse cx="134" cy="162" rx="9" ry="14" fill="#35203b"/><ellipse cx="226" cy="162" rx="9" ry="14" fill="#35203b"/>'}
    ${count>=2?'<path d="M118 178Q88 207 110 211Q125 211 118 178M242 178Q272 207 250 211Q235 211 242 178" fill="#98edff" stroke-width="3"/>':''}
    ${count>=3?`<g transform="translate(180 193) scale(${.55+count*.09})"><rect x="-34" y="-21" width="68" height="42" rx="20" fill="#ff8594"/><path d="M-12 -4V5M12 -4V5" stroke-width="8"/></g>`:'<path d="M178 180l-4 7 9 1" fill="none"/>'}
    ${count?'<path d="M154 234Q180 201 206 234Q211 249 181 244Q149 249 154 234" fill="#85304e"/><path d="M165 239q14-8 30 0" stroke="#ff929c"/>':'<ellipse cx="180" cy="217" rx="14" ry="11" fill="#933454"/>'}
    </g>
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
function showScene(preview=false){
  const panel=part('comic'),buttons=[part('fromLeft'),part('fromRight')]
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const lines=['老婆，听我解释！','哎哟！我错了！','别扇啦，明天我洗碗！','等下……我鼻子怎么了？','饶了我吧！耳朵也出来了！','我保证，真的最后一局！','饶命啊！我都成猪头了……哼唧！']
  let left=0,right=0,ready=false,pointer
  function lock(value){
    ready=!value
    buttons.forEach(b=>b.disabled=value)
  }
  function say(text){part('line').textContent=text}
  function hint(text){part('gesture').textContent=text}
  lock(true)
  say('“你看看现在几点了？！”')
  hint('糟糕，她醒了……')
  part('leave').textContent=preview?'退出试看':'跳过小剧场'
  part('leave').onclick=()=>scene.close()
  panel.className='arrival'
  panel.innerHTML=arrival()
  scene.showModal()
  const wife=part('wife')
  wife.animate([.35,.5,.57,.76,.83,1.1].map((size,i)=>({
    transform:`translate(${i%2?6:-6}px,${i%2?0:-7}px) scale(${size})`
  })),reduced?1:1350).onfinish=()=>{
    if(!scene.open||!wife.isConnected)return
    panel.className=''
    panel.innerHTML=closeup()
    say(lines[0])
    hint('左右滑动脸部，或点下方按钮')
    lock(false)
  }
  function slap(dir){
    if(!ready)return
    lock(true)
    if(dir>0)left++
    else right++
    const n=left+right
    part('impact').setAttribute('transform',dir>0?'':'translate(360 0) scale(-1 1)')
    const palm=part('palm')
    palm.animate([
      {opacity:1,transform:'translateX(-150px) rotate(-25deg)'},
      {opacity:1,transform:'translateX(14px)',offset:.72},
      {opacity:0,transform:'translateX(-45px)'}
    ],reduced?1:210).onfinish=()=>{
      if(!scene.open||!palm.isConnected)return
      part('portrait').innerHTML=portrait(left,right)
      part('burst').animate([{opacity:1},{opacity:1,offset:.54},{opacity:0}],255)
      say(lines[n])
      hint(n===6?'猪头造型达成 · 今晚睡沙发':'第 '+n+' 下 · '+(dir>0?'左':'右')+'脸鼓起来了！')
      part('face').animate([
        {transform:'none'},
        {transform:`translateX(${dir*31}px) rotate(${dir*15}deg) scale(.92,1.05)`,offset:.26},
        {transform:`rotate(${-dir*5}deg)`,offset:.65},
        {transform:'none'}
      ],reduced?1:300).onfinish=()=>{
        if(!scene.open||!palm.isConnected)return
        if(n<6)lock(false)
        else{
          part('leave').textContent=preview?'返回游戏':'查看结果'
          part('leave').focus()
        }
      }
    }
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
  }
}
document.getElementById('preview').onclick=()=>showScene(true)
