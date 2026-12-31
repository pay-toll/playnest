let audio, muted=false
const $ = id => document.getElementById(id)
const ink = '#603929', brass = 'url(#gold)', metal = 'url(#steel)', cream = 'url(#ivory)'
const list = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const group = (x,y,body,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`
const circle = (x,y,r,fill,stroke=ink,w=2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const rect = (x,y,w,h,r,fill,stroke=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`
const line = (d,color=ink,w=3,fill='none') => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}"/>`
const label = (x,y,str,size=16,color=ink) => `<text x="${x}" y="${y}" style="font-size:${size}px;fill:${color}">${str}</text>`
const hit = (id,name,body) => `<g role="button" tabindex="0" aria-label="${name}" data-act="${id}">${body}</g>`
const motion = (enabled,cls,body) => enabled ? `<g class="${cls}">${body}</g>` : body
const spot = (x,y,r=26) => circle(x,y,r,'transparent','none')
const screw = circle(0,0,15,metal)+line('M-7 0H7 M0 -7V7', '#435155',4)
function tone(start,end,duration,delay=0){
  if(muted || !window.AudioContext)return
  audio??=new AudioContext()
  const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime+delay
  osc.type=duration>.15?'triangle':'sine'
  osc.frequency.setValueAtTime(start,t)
  osc.frequency.exponentialRampToValueAtTime(end,t+duration)
  gain.gain.setValueAtTime(.001,t)
  gain.gain.exponentialRampToValueAtTime(.12,t+.009)
  gain.gain.exponentialRampToValueAtTime(.001,t+duration)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t+duration)
}
const driver=line('M-30 0H7',metal,7)+rect(-3,-10,33,20,6,'#e66e48')+line('M6 0h16','#ffc988',4)
function tool(id,name,icon){
  return `<button data-tool="${id}" class="${s.tool===id?'selected':''}"><svg viewBox="-36 -22 72 44" stroke-linecap="round">${icon}</svg>${name}</button>`
}
