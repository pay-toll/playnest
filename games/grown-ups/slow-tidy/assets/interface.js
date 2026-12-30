"use strict";

let grain=''
for(let j=0;j<5;j++){
 let y=j*130
 grain+=p('M0 '+y+'h700','#fff',1.8)
 for(let i=0;i<16;i++){
 let x=Math.random()*680,h=y+6+Math.random()*117
 grain+=p('M'+x+' '+h+'q25 -4 52 0t'+(15+Math.random()*100)+' 0','none',.6+Math.random()*1.7)
 }
 grain+=e(80+j*127,y+72,28,5,'none',1.5)+e(80+j*127,y+72,11,2,'#be743d',0)
}
$('#wood').style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(svg(grain,'0 0 700 650').replace(ink,'#b87540'))+'")'
$('#wood').style.backgroundSize='700px 650px'
$('#wood').style.opacity=.16
const logo=g('translate(49 37) rotate(44) scale(.64)',leaf)+g('translate(49 37) rotate(-51) scale(.46)',leaf)+r(12,36,76,54,12,'#f5ad59',5)+r(7,30,86,15,6,yellow,5)+r(32,57,36,11,5,cream,3)
$('.brand').insertAdjacentHTML('afterbegin',svg(logo))
const icon=s=>svg(s,'0 0 24 24').replace('stroke-width="3"','stroke-width="2.2"')
$('#prev').innerHTML=icon(p('M15 5L8 12 15 19'))
$('#next').innerHTML=icon(p('M9 5L16 12 9 19'))
$('#reset').innerHTML=icon(p('M4 10a8.5 8.5 0 1 1 1 7M4 4V10H10','none',2.4))
$('#help').innerHTML=icon(p('M7 8C7 1 19 1 17 9C16 12 12 11 12 15','none',2.8)+e(12,20,1.7,1.7,ink,0))
$('#undo').insertAdjacentHTML('afterbegin',icon(p('M9 4L3 10 9 16M4 10H14Q21 10 21 19','none',2.4)))
$('#hint').insertAdjacentHTML('afterbegin',icon(p('M9 17C9 13 5 14 5 8A7 7 0 0 1 19 8C19 14 15 13 15 17Z',yellow,2)+p('M10 21H14','none',2.5)))

const palettes=[['#a5dfc5','#69b69d','#56937f'],['#ffdb83','#f4ad4b','#c68a43'],['#ffb5aa','#eb857c','#c26961']]
function basket([a,b,c],items=[]){
 let s=p('M12 56L32 17Q35 9 47 9H253Q265 9 268 17L288 56Z',b)+p('M25 55L42 23H258L275 55Z',c)+p('M13 54H287L275 156Q274 169 260 169H40Q26 169 25 156Z',b)+p('M15 57H285L275 145Q274 157 260 157H40Q26 157 25 145Z',a,0)+p('M28 76L37 145Q38 151 45 151H255Q262 151 263 145L272 76Z','none',2).replace('<path','<path stroke="'+c+'" stroke-dasharray="6 6"')+items.map((id,i)=>g('translate('+(37+Math.min(34,213/Math.max(1,items.length-1))*i)+' '+(i%2?-12:-21)+') rotate('+(i%2?14:-13)+' 32 34) scale(.7)',itemArt(id))).join('')+r(6,47,288,23,9,b)+r(8,49,284,14,6,a,0)+r(18,51,264,3,1,'#fff8df99',0)
 return svg(s,'0 0 300 177').replace('<svg','<svg preserveAspectRatio="none"')
}
