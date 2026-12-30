// Keep the two channels separate so muting the tune never silences a move.
const playFx=(()=>{
  const buttons=document.querySelectorAll('#music')
  const storageKey='nest-night-music'
  let enabled=true,ctx,bus,timer,next,beat=0
  try{enabled=localStorage.getItem(storageKey)!=='off'}catch{}
  function display(){
    for(const button of buttons){
      button.textContent=enabled?'♫ 开':'♫ 关'
      button.setAttribute('aria-label',enabled?'关闭音乐':'开启音乐')
      button.setAttribute('aria-pressed',String(enabled))
    }
  }
  function note(output,hz,at,length,volume,endHz){
    const voice=ctx.createOscillator(),gain=ctx.createGain()
    voice.frequency.setValueAtTime(hz,at)
    if(endHz)voice.frequency.exponentialRampToValueAtTime(endHz,at+length*.55)
    gain.gain.setValueAtTime(0,at)
    gain.gain.linearRampToValueAtTime(volume,at+(endHz ? .006 : .024))
    gain.gain.exponentialRampToValueAtTime(.00005,at+length)
    voice.connect(gain).connect(output)
    voice.start(at)
    voice.stop(at+length+.01)
  }
  // A lilting six-beat phrase with a second, quieter answer.
  const chords=[
    [48,55,64],[47,55,62],[45,52,60],[43,50,59],
    [41,48,57],[40,48,55],[38,45,53],[43,50,59]
  ]
  const tune=[
    [76,0,74,72,0,0],[0,71,0,74,0,0],[72,0,76,79,0,76],[74,0,0,0,0,0],
    [69,0,72,76,0,0],[0,74,0,72,0,67],[69,0,0,65,0,69],[71,0,74,0,0,0],
    [72,0,0,67,0,64],[67,0,71,74,0,0],[0,76,0,72,0,69],[71,0,67,0,0,0],
    [72,0,69,65,0,0],[67,0,0,72,0,76],[74,0,69,72,0,0],[71,0,67,0,0,0]
  ]
  const hz=n=>440*2**((n-69)/12)
  function schedule(){
    if(!bus)return
    next=Math.max(next,ctx.currentTime)
    while(next<ctx.currentTime+.22){
      const bar=Math.floor(beat/6),slot=beat%6
      const chord=chords[bar%8],lead=tune[bar][slot]
      if(slot%2===0)note(bus,hz(chord[slot/2]),next,1.55,.043)
      if(lead){
        note(bus,hz(lead),next,1.18,.046)
        note(bus,hz(lead)*2,next,.42,.008)
      }
      next+=.32
      beat=(beat+1)%(tune.length*6)
    }
  }
  function stop(){
    clearInterval(timer)
    if(!bus)return
    const old=bus
    bus=null
    old.gain.setTargetAtTime(0,ctx.currentTime,.015)
    setTimeout(()=>old.disconnect(),100)
  }
  function start(){
    if(!ctx||!enabled||document.hidden||bus||ctx.state!=='running')return
    bus=ctx.createGain()
    bus.gain.value=.42
    bus.connect(ctx.destination)
    beat-=beat%2
    next=ctx.currentTime+.04
    schedule()
    timer=setInterval(schedule,80)
  }
  function unlock(event){
    if(document.hidden||event?.target.closest?.('#music'))return
    try{
      ctx??=new (window.AudioContext||window.webkitAudioContext)()
      if(ctx.state!=='running')ctx.resume().then(start).catch(()=>{})
      else start()
    }catch{} // Browsers without Web Audio can still play the puzzle.
  }
  for(const button of buttons)button.onclick=()=>{
    enabled=!enabled
    try{localStorage.setItem(storageKey,enabled?'on':'off')}catch{}
    display()
    if(enabled)unlock()
    else stop()
  }
  for(const event of ['pointerdown','pointerup','keydown','click']){
    document.addEventListener(event,unlock,true)
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop()
    else if(ctx)unlock()
  })
  window.addEventListener('pagehide',stop)
  display()
  const fx=document.getElementById('fx')
  let audible=true
  try{audible=localStorage.getItem('nest-night-fx')!=='off'}catch{}
  function renderFx(){
    fx.textContent=audible?'音效 开':'音效 关'
    fx.setAttribute('aria-pressed',String(audible))
  }
  fx.onclick=()=>{
    audible=!audible
    try{localStorage.setItem('nest-night-fx',audible?'on':'off')}catch{}
    renderFx()
    if(audible)playFx('pick')
  }
  renderFx()
  function hiss(t,duration,cut,level){
    const clip=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate)
    const data=clip.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-6*i/data.length)*level
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
    src.buffer=clip
    filter.frequency.value=cut
    src.connect(filter).connect(ctx.destination)
    src.start(t)
  }
  return kind=>{
    if(!audible||!ctx||document.hidden)return
    const t=ctx.currentTime
    const ping=(f,d,v,to,offset=0)=>note(ctx.destination,f,t+offset,d,v,to)
    switch(kind){
      case 'bell':ping(784,.7,.12);ping(587,1,.12,null,.32);break
      case 'meow':ping(430,.18,.08,750);ping(740,.32,.08,330,.12);break
      case 'step':hiss(t,.1,950,.18);ping(144,.09,.065,68);break
      case 'quiet':hiss(t,.08,1700,.05);break
      case 'pick':ping(560,.1,.06,810);ping(960,.14,.045,null,.07);break
      case 'alert':ping(280,.3,.1,95);hiss(t,.18,1800,.2);break
      case 'duck':ping(590,.14,.12,1020);ping(850,.17,.13,445,.1);break
      case 'glass':hiss(t,.32,8000,.25);[1660,2450,1880,3110,2040].forEach((f,i)=>ping(f,.21,.04,null,i*.04));break
      case 'slap':hiss(t,.11,6400,.48);hiss(t+.023,.08,2100,.27);ping(310+Math.random()*85,.13,.21,88);break
      case 'win':[440,554,660,880].forEach((f,i)=>ping(f,.42,.09,null,.1*i))
    }
  }
})()
