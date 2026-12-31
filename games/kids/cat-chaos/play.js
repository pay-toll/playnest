const $=id=>document.getElementById(id)
const narrow=matchMedia('(max-aspect-ratio:1/1)')
const quiet=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,things,catX,catY,go,returnHome,round=0,sound=true,audio,night=false
const taps=Array(8).fill(0)
function voice(i){
 if(!sound || !window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 const chirp=(freq,end,delay,length,type='sine')=>{
  const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain()
  o.type=type
  o.frequency.setValueAtTime(freq,t)
  o.frequency.exponentialRampToValueAtTime(end,t+length)
  g.gain.setValueAtTime(.0001,t)
  g.gain.exponentialRampToValueAtTime(.075,t+.016)
  g.gain.exponentialRampToValueAtTime(.0001,t+length)
  o.connect(g).connect(audio.destination)
  o.start(t);o.stop(t+length)
 }
 if(i===8){chirp(435,810,0,.12,'triangle');chirp(810,370,.09,.38,'triangle');return}
 const pitch=[230,330,500,620,265,850,430,740][i]
 for(let j=0;j<[4,3,2,2,6,4,5,2][i];j++)chirp(pitch*(1+j*.08),i===7?390:pitch*.44,.12+j*.068,i===7?.25:.14,i%2?'triangle':'sine')
}
function icon(){
 $('sound').setAttribute('aria-pressed',sound)
 $('sound').innerHTML='<svg viewBox="0 0 40 40" stroke="#603932" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+path('M4 14H11L21 6V34L11 26H4Z',ginger)+path(sound?'M26 14q6 6 0 12M31 9q10 11 0 22':'M27 14l10 12M37 14L27 26')+'</svg>'
}
function update(msg){
 $('prompt').textContent=msg
 $('paws').innerHTML=taps.map((n,i)=>`<svg viewBox="0 0 40 36">${paw(n?colors[i%6]:'#e3cdb0')}</svg>`).join('')
}
function draw(){
 clearTimeout(returnHome)
 clearTimeout(go)
 const small=narrow.matches
 w=small?600:900;h=small?840:630
 things=toys(small)
 catX=w/2;catY=small?605:494
 round++
 $('stage').innerHTML=`<svg viewBox="0 0 ${w} ${h}" stroke="${cocoa}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
 <g id="room">${room(w,h,night)}</g>
 <rect id="window" role="button" tabindex="0" aria-label="切换白天和夜晚" x="${w/2-125}" y="0" width="250" height="176" fill="transparent" cursor="pointer"/>
 ${things.map(([name,x,y,k],i)=>`<g transform="translate(${x} ${y}) scale(${k})" id="toy${i}"></g>`).join('')}
 <g id="cat" role="button" aria-label="摸摸猫咪" tabindex="0">
 ${flat(oval(0,69,70,13,'#99522442'))}
 <circle class="ring" r="73" fill="transparent" stroke="none"/>
 <g id="jump">${catArt}</g></g>
 <g id="targets"></g>
 <g id="fx" pointer-events="none"></g></svg>`
 $('cat').setAttribute('transform',`translate(${catX} ${catY})`)
 things.forEach((_,i)=>paint(i,false))
 $('window').onclick=()=>{
  night=!night
  $('room').innerHTML=room(w,h,night)
  burst(w/2,115,star)
  voice(6)
  update(night?'月亮出来啦！':'太阳公公早！')
 }
 $('cat').onclick=()=>{voice(8);hop(catX,catY);burst(catX,catY-50,heart);update('喵呜～ 再摸摸我！')}
 $('stage').onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 }
 update(taps.every(Boolean)?'拆家成功！点 ↻ 再来一次':'点点玩具，和猫咪一起捣蛋！')
}
function paint(i,animate){
 const [name,x,y,k,parts]=things[i],el=$('toy'+i)
 const dirty=taps[i]>0
 const pieces=dirty?mess(i,taps[i]):parts
 if(dirty && i<2){
  const fall=w===600?101:36
  pieces.forEach(piece=>piece[2]+=fall)
 }
 el.innerHTML=pieces.map(([s,u,v,a])=>at(u,v,'<g>'+s+'</g>',1,a)).join('')+
 (dirty?'':`<g class="twinkle" style="animation-delay:-${i*.27}s">${at(i%2?-62:62,-52,star)}</g>`)
 let target=$('hit'+i)
 if(!target){
  $('targets').insertAdjacentHTML('beforeend',`<g id="hit${i}" role="button" tabindex="0" aria-label="${name}" data-toy="${i}"><rect class="ring" x="-78" y="-76" width="156" height="152" rx="40" fill="transparent" stroke="none"/></g>`)
  target=$('hit'+i)
  target.onclick=()=>play(i)
 }
 const fall=w===600?101:36
 const dy=dirty?[124+fall,112+fall,61,68,45,0,0,0][i]:i===1?-18:0
 target.setAttribute('transform',`translate(${x} ${y+dy*k}) scale(${k})`)
 if(!animate||quiet.matches)return
 pieces.forEach(([s,u,v,a=0],j)=>{
  const [,ox,oy]=parts[j]||parts[0]
  const dx=ox-u,dy=oy-v
  const frame=(x,y,r)=>({transform:`translate(${x}px,${y}px) rotate(${r}deg)`})
  el.children[j].animate([frame(ox,oy,0),frame(u+dx*.55,v+dy*.55-65-j*3,a*.6),frame(u,v,a),frame(u,v-10,a+5),frame(u,v,a)],{duration:510+j*22,easing:'ease-out'})
 })
}
function hop(x,y){
 const el=$('cat'),dx=catX-x,dy=catY-y
 catX=x;catY=y
 el.setAttribute('transform',`translate(${x} ${y})`)
 if(!quiet.matches){
  el.animate([{transform:`translate(${x+dx}px,${y+dy}px)`},{transform:`translate(${x+dx*.45}px,${y+dy*.45-67}px)`},{transform:`translate(${x}px,${y}px)`}],{duration:255,easing:'ease-out'})
  $('swat').animate([{transform:'none'},{transform:'translate(12px,-47px)'},{transform:'none'}],460)
 }
 $('openEyes').setAttribute('visibility','hidden')
 $('smileEyes').setAttribute('visibility','visible')
 clearTimeout(go)
 go=setTimeout(()=>{
  $('openEyes').setAttribute('visibility','visible')
  $('smileEyes').setAttribute('visibility','hidden')
 },530)
}
function burst(x,y,shape){
 if(quiet.matches)return
 for(let j=0;j<12;j++){
  const a=j*2.4,d=55+Math.random()*91
  $('fx').insertAdjacentHTML('beforeend','<g>'+at(0,0,j%3?shape:dot(0,0,9,colors[j%6]),.75)+'</g>')
  const node=$('fx').lastChild
  node.animate([{transform:`translate(${x}px,${y}px) scale(.3)`},{transform:`translate(${x+d*Math.cos(a)}px,${y-55+d*Math.sin(a)}px) rotate(100deg)`,opacity:1,offset:.68},{transform:`translate(${x+d*Math.cos(a)}px,${y+d*Math.sin(a)}px) rotate(155deg)`,opacity:0}],720).onfinish=()=>node.remove()
 }
}
function play(i){
 const [,x,y]=things[i],token=round
 voice(i)
 const toward=x<w/2?1:-1
 hop(Math.min(w-88,Math.max(78,x+110*toward)),Math.min(h-86,y+(i<2?133:59)))
 clearTimeout(returnHome)
 returnHome=setTimeout(()=>hop(w/2,w===600?605:494),770)
 const turn=++taps[i]
 setTimeout(()=>{
  if(token!==round||turn!==taps[i])return
  paint(i,true)
  burst(x,y,[star,flower,puff,heart,star,sheet,star,heart][i])
  const complete=taps.every(Boolean)
  if(complete && turn===1){burst(w*.25,h*.4,heart);burst(w*.75,h*.4,star)}
  update(complete?'拆家成功！点 ↻ 再来一次':['哗啦啦！书倒啦！','扑通！小花盆翻啦！','噗！棉花飞出来啦！','抱抱小熊，打个滚！','咚咚咚！积木倒啦！','呼～ 纸巾飘呀飘！','咕噜咕噜，毛线滚走啦！','嘎嘎！小鸭吐泡泡！'][i])
 },quiet.matches?0:155)
}
$('reset').onclick=()=>{taps.fill(0);night=false;draw();voice(8)}
$('sound').onclick=()=>{sound=!sound;icon();if(sound)voice(8)}
narrow.addEventListener('change',draw)
icon()
draw()
