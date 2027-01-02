const cocoa='#603932',milk='#fff9e9',ginger='#ffa645',honey='#ffda59',rose='#ff8291',lake='#77c8eb',mint='#7ed6bc',lilac='#b799f1'
const colors=[rose,honey,mint,lake,lilac,ginger]
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
const box=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const oval=(x,y,w,h,c=cocoa)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const dot=(x,y,r,c)=>oval(x,y,r,r,c)
const at=(x,y,s,k=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`
const flat=s=>'<g stroke="none">'+s+'</g>'
const line=(d,c,w)=>`<g stroke="${c}" stroke-width="${w}">${path(d)}</g>`
const star=path('M0-16 Q2-2 14 0Q2 2 0 16Q-2 2-14 0Q-2-2 0-16',honey)
const heart=path('M0 12C-33-6-9-23 0-10C9-23 33-6 0 12',rose)
const paw=c=>flat(oval(20,25,12,9,c)+many(4,i=>oval(6+i*9,[16,9,9,16][i],4,5,c)))
const eyes=(x,y,r)=>flat(many(2,i=>at((i?1:-1)*x,y,oval(0,0,r,r*1.2)+dot(-r*.3,-r*.4,r*.33,'white')+oval(0,0,r*.42,r*.21,'#ffffff55'))))
const catArt=`
<g class="tail">${path('M24 52Q67 55 65 15C65-2 89-3 88 17Q88 78 26 69Z',ginger)}
${line('M73 20l7 1M70 33l8 3','#dc702d',6)}</g>
${oval(0,32,46,40,ginger)+flat(oval(0,43,33,28,milk))}
${oval(-26,65,17,10,milk)+oval(26,65,17,10,milk)}
<g class="breath">
${path('M-58 -22Q-64-67-55-74Q-49-80-24-56Q0-64 24-56Q48-80 55-74Q64-66 58-22C83 51-83 51-58-22Z',ginger)}
${flat(path('M-51-39L-51-63L-33-49Z M51-39L51-63L33-49Z',rose)+path('M-58-3Q-48-14-23-8Q-10-6-5-22Q0-35 5-22Q10-6 23-8Q48-14 58-3C57 42-57 42-58-3',milk)+path('M-21-54Q-14-22-10-56M-6-57Q0-16 6-57M10-56Q15-22 21-54M-59-22l14 4-14 5M59-22l-14 4 14 5','#d96b2d')+oval(-39,3,10,6,'#ffad9f')+oval(39,3,10,6,'#ffad9f'))}
<g id="openEyes">${eyes(26,-11,8)}</g>
<g id="smileEyes" visibility="hidden">${path('M-34-8q8-13 16 0M18-8q8-13 16 0')}</g>
${path('M-7 8Q0 27 7 8',rose)+path('M-4-3h8L0 1Z',cocoa)+path('M0 1q-4 11-12 5M0 1q4 11 12 5M-52 0l-18-4M-51 7l-16 4M52 0l18-4M51 7l16 4')}
${path('M-27 31Q0 40 27 31L23 43Q0 52-23 43Z','#f65750')+dot(0,45,9,honey)+path('M-3 46h6M0 46v5')}
</g>
${oval(-31,45,12,15,milk)}
<g id="swat">${oval(35,41,14,17,milk)+at(24,30,paw('#ff958e'),.55)}</g>`
const flower=many(5,i=>at(0,0,oval(0,-13,9,11,milk),1,72*i))+dot(0,0,8,honey)
const cloud=path('M-69 12Q-73-15-39-12C-30-58 25-55 33-19Q66-26 69 12Z',milk)
function room(w,h,night=false){
 const x=w/2,small=w===600,y=small?424:345,k=small?.79:1
 const shelf=box(-85,0,170,17,'#eea566')+box(-64,17,18,21,'#d58955')+box(46,17,18,21,'#d58955')
 const sky=night ? dot(-65,73,32,'#fff7bb')+dot(-51,62,28,'#535294')+many(9,i=>at(91*Math.sin(i*28),39+14*i,star,.36)):
  at(-65,122,cloud,.86)+at(83,90,cloud,.7)+dot(-65,73,29,honey)
 const windowPane=box(-152,8,304,226,'#fff2d7',75)+box(-137,22,274,198,night?'#535294':'#98dcff',62)+
 flat(sky+path('M-136 171Q-70 129 0 179Q80 129 136 170V214H-136Z',night?'#437383':'#95d896'))+
 box(-7,20,14,201,milk)+box(-137,126,274,12,milk)+box(-175,211,350,18,'#ffbe77')+
 many(2,i=>`<g transform="scale(${i?1:-1} 1)">`+path('M78-5Q84 65 132 124L103 202Q128 217 143 204Q169 217 185 199L168 121L178-5Z','#ff9385')+
 line('M110 12Q118 73 146 110M151 11L156 97M143 149L133 187','#ed725f',5)+box(128,115,47,17,honey)+' </g>')
 const sofa=box(-188,28,26,47,'#b6774c')+box(162,28,26,47,'#b6774c')+
 box(-213,-120,426,172,'#4ea99a',46)+box(-205,-131,410,148,mint,42)+
 many(2,i=>box(-191+193*i,-115,189,112,'#a1e5cc',31))+
 flat(many(4,i=>dot(-141+94*i,-66,7,'#72c7ac')))+
 box(-213,-14,426,77,'#60bdaa',24)+box(-189,-27,378,60,'#c1f2d2',26)+path('M0-25V30')+
 many(2,i=>box(-242+424*i,-60,60,114,mint,25)+line(`M${-229+424*i}-27q0-22 20-22`,milk,6))
 return flat(box(0,0,w,h,['#ffe6bf','#cbf5e9','#ffe0ed','#dedaff'][current],0)+many(w/40,i=>box(i*40,0,16,y,current?'#ffffff40':'#ffcf9f66',0))+
 box(0,y-89,w,92,'#ffcb98',0)+box(0,y-92,w,10,'#edac79',0)+box(0,y-15,w,18,milk,0)+
 box(0,y,w,h-y,'#f5bf87',0)+many(10,i=>box(0,y+i*56,w,3,'#dc9966',0)+many(5,j=>box((i%2)*120+240*j,y+56*i,3,56,'#e6a26e',0)))+
 oval(x,y+52,252*k,38,'#bc6c413d'))+
 at(x,0,windowPane,k)+
 many(2,i=>at(i?w-1:1,0,path(`M0 15q${i?-x/3:x/3} 102 ${i?-x*.62:x*.62} 8`)+many(4,j=>at((i?-1:1)*(j+.55)*x*.15,42+23*Math.sin(j),path('M-16 0L0 36L16 0Z',colors[(i*3+j)%6]),small?.8:1,(j-2)*(i?15:-15)))))+
 at(small?95:122,small?237:213,shelf,small?.9:1.15)+at(w-(small?95:122),small?237:213,shelf,small?.9:1.15)+
 flat(oval(x,(h+y)/2+26,w*.45,(h-y)*.44,'#dc8c63')+oval(x,(h+y)/2+18,w*.45,(h-y)*.44,'#fff6d6')+oval(x,(h+y)/2+18,w*.42,(h-y)*.39,'#f9af94')+oval(x,(h+y)/2+18,w*.408,(h-y)*.367,'#ffe3be')+many(10,i=>at(x+Math.cos(i*.628)*w*.348,(h+y)/2+18+Math.sin(i*.628)*(h-y)*.3,paw('#f5bd8e'),.66,i*36)))+
 at(x,y-11,counters[current]||sofa,k)
}
