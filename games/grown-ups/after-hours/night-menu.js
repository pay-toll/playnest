// Level scripts register in the order they appear in night.html.
const levels=[]
function levelTitle(i){
  return String(i+1).padStart(2,'0')+' · '+levels[i].title
}
function installLevelMenu(){
  const menu=$('levelMenu')
  for(const [i,level] of levels.entries()){
    const button=document.createElement('button')
    button.innerHTML='<span>'+picture(...level.icon)+'</span><span>'+levelTitle(i)+'<small>'+level.summary+'</small></span>'
    button.onclick=()=>{
      menu.close()
      if(i!==state.level||state.done)start(i)
    }
    $('choices').append(button)
  }
  $('chooseLevel').onclick=()=>{
    const buttons=[...$('choices').children]
    buttons.forEach((button,i)=>button.setAttribute('aria-current',String(i===state.level)))
    menu.showModal()
    buttons[state.level].focus()
  }
  $('closeMenu').onclick=()=>menu.close()
}
