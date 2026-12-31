const guests=[]
const ink='#603d33',cream='#fff5da'
const svg=(content,view='0 0 100 100')=>`<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6" aria-hidden="true">${content}</svg>`
const path=(d,c='none',w=3.6,stroke=ink)=>`<path d="${d}" fill="${c}" stroke-width="${w}" stroke="${stroke}"/>`
const oval=(x,y,r,h,c,w=0)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke-width="${w}"/>`
const box=(x,y,w,h,r,c,line=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke-width="${line}"/>`
const group=(transform,body)=>`<g transform="${transform}">${body}</g>`
const pair=body=>body+group('translate(400 0) scale(-1 1)',body)
const star=path('M50 5Q56 43 93 50Q58 57 50 94Q42 56 7 50Q42 43 50 5','#ffda76',4,'white')
const leaf=path('M18 76Q2 32 80 11Q98 89 23 79Z','#84b86c',5)+path('M9 89L64 33M37 62L36 44M49 49H65')
const petal=Array.from({length:6},(_,i)=>group('rotate('+60*i+' 50 50)',oval(50,24,14,18,'#fff3e0',3))).join('')+oval(50,50,15,15,'#ffbd56',3)
const bow=path('M49 44Q5 4 9 40L10 67Q14 84 49 58Q89 86 91 64L90 32Q87 10 49 44Z','#ea7062',5)+path('M45 50L29 44M56 50L73 44')+box(39,35,23,28,9,'#ffb086',4)
const bandana=path('M5 24Q50 44 95 24L55 81Q50 88 44 81Z','#429d96',4)+path('M25 43L50 70L75 43','none',3,cream)
const crown=path('M15 79L6 28L32 47L50 12L69 47L94 28L85 79Z','#ffcc52',5)+box(14,69,72,16,7,'#ffad55',4)+oval(50,50,7,8,'#ef7966',3)
const gifts=[['蝴蝶结',bow,200,244,91],['小头花',petal,268,110,66],['方巾',bandana,200,256,113],['王冠',crown,200,79,87]]
const tools=[
 leaf+group('translate(50 50) scale(.53)',petal),
 box(10,31,80,54,17,'#df9048',4)+box(10,20,80,51,17,'#ffdb73',4)+oval(28,40,7,7,'#edac51')+oval(60,55,6,5,'#edac51')+oval(76,23,11,11,'#effcfc',3)+oval(60,13,7,7,'white',2),
 path('M36 31L68 9Q85 2 89 19L91 42H76L75 24L48 45','#82bec9',4)+path('M9 31Q35 4 59 29L64 43H7Z','#a9deda',4)+box(4,41,64,12,5,'#fff8e4',4)+path('M18 63L11 80M36 63L31 91M54 63L55 82','none',6,'#42a6ca'),
 group('rotate(-18 50 50)',box(52,42,19,50,7,'#ec8c72',4)+path('M15 21L59 11Q94 8 91 40Q89 66 58 59L15 48Z','#ffad99',4)+oval(69,35,14,14,cream,4)+path('M63 30H75M63 39H75')+box(5,20,17,31,4,'#81c7c0',4)),
 path('M19 24Q61 2 70 37T50 76Q16 87 17 55Q18 43 36 47','none',6,'#e07062')+path('M15 90L72 16Q81 6 87 14Q95 22 82 31Z','#d7eded',4)+path('M72 28L79 20'),
 bow
]
function bathArt(){
 let tiles=''
 for(let y=0;y<4;y++)for(let x=0;x<8;x++)tiles+=box(51*x-3,51*y-3,48,48,8,(x+y)%3?'#aed8d1':'#c6e6de',0)
 const bottle=box(13,0,18,21,4,'#f5bd83')+path('M3 0H35')+box(0,15,45,65,12,'#f8b198')+box(5,31,35,29,6,cream,0)+group('translate(11 34) scale(.23)',petal)
 return svg(tiles+box(-10,98,420,28,7,'#dfab79')+group('translate(21 18)',bottle)+group('translate(66 50) scale(.59)',bottle)+
 group('translate(319 10)',path('M31 60Q-14 41 2 19Q25 19 33 43Q23 6 49 0Q59 12 45 39Q57 15 76 21Q82 51 31 60Z','#69a781')+path('M8 50H67L58 87H18Z','#f8db9f')+path('M11 59H64'))+
 box(0,112,400,299,68,'#77b6bc',0)+box(2,103,396,286,61,'#fff8e6',3)+box(15,118,370,254,53,'#78b8bc',0)+box(15,134,370,238,53,'#a0dedc',0)+
 pair(path('M31 226q14-7 26 0t19 0M49 331q10-6 20 0','none',5,'#dbfaf4')+oval(48,191,10,10,'#e4fbf8')+oval(32,266,5,5,'#e4fbf8'))+oval(200,342,141,24,'#467d8738'),'0 0 400 400')
}
function plush(g,style=-1,happy=false,uid='p'){
 const {id,shade,pad,light,color}=g
 const fur='url(#'+uid+')'
 const stitch=d=>`<g stroke-dasharray="4 6">${path(d,'none',2,shade)}</g>`
 const ears=id==='bear'?oval(125,106,46,46,fur,4)+oval(125,108,28,28,pad,3):
 id==='bunny'?group('rotate(-12 140 74)',oval(140,76,32,69,fur,4)+oval(140,73,16,48,pad)):
 path('M91 148L99 54Q100 44 111 49L178 93Z',fur,4)+path('M110 112L115 73L148 97Z',pad,2)
 const feet=group('rotate(-20 128 318)',oval(128,318,44,47,fur,4)+oval(127,327,23,19,pad)+[109,127,145].map((x,i)=>oval(x,i===1?296:301,6,8,pad)).join(''))
 const eyes=happy?path('M143 168q12-19 24 0','none',6):oval(155,163,12,15,'#452e2b')+oval(151,157,4,4,'white')+oval(160,169,2,2,'#fce5c6')
 const cheeks=oval(125,188,18,10,'#f5817888')+path('M116 189l4-6m6 7 4-6','none',2,'#fff1c9')
 const head=path('M200 79C129 79 86 117 86 172C86 225 137 243 200 243S314 225 314 172C314 117 271 79 200 79Z',fur,4)
 const body=pair(ears)+oval(200,268,92,88,fur,4)+oval(200,292,56,52,cream)+pair(group('rotate(37 113 257)',oval(113,257,33,57,fur,4)+stitch('M89 259Q114 268 140 259'))+feet)+head+
 stitch('M200 83Q188 113 200 144')+pair(cheeks+eyes)+
 (id==='kitten'?pair(path('M116 183l-39-6m40 16-34 10','none',3)+path('M164 86l10 28 5-30Z',shade,0)):oval(200,195,40,30,cream))+
 path('M187 181Q200 175 213 181Q215 186 200 193Q185 187 187 181Z',id==='kitten'?pad:ink,3)+path('M200 193v4q-10 17-21 4m21-4q10 17 21 4','none',3.6)
 const gift=gifts[style]
 const decor=gift?group('translate('+(gift[2]-gift[4]/2)+' '+(gift[3]-gift[4]/2)+') scale('+gift[4]/100+')',gift[1]):''
 return `<defs><radialGradient id="${uid}" cx=".4" cy=".25" r=".79"><stop stop-color="${light}"/><stop offset=".65" stop-color="${color}"/><stop offset="1" stop-color="${shade}"/></radialGradient></defs>${body}${decor}`
}
function portrait(g,style,uid){
 return svg(plush(g,style,style>=0,uid),'0 0 400 400')
}
