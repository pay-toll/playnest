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
