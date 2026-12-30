// Original little plush animals. The tile itself forms the body.
function pet(kind,n){
  const cat=kind==='C', long=kind==='V', wide=kind==='H'
  const w=wide?200:100, h=long?200:100
  const [fur,shadow,belly]={
    C:['#ffb157','#e58840','#fff2d5'],
    V:n%2?['#a3dcd1','#6fb6ad','#effff4']:['#ffbfd1','#ec8daa','#fff4ed'],
    H:n%2?['#ffd494','#eca95c','#fff2cf']:['#c6bcf4','#9489ca','#fff0f5'],
    S:n%2?['#ffe485','#ecb64c','#fff0ba']:['#fff7db','#e6bb98','#fffdf2']
  }[kind]
  const line='#684235'
  const oval=(x,y,a,b,c,s=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${s}"/>`
  const path=(d,c='none',s=2)=>`<path d="${d}" fill="${c}" stroke-width="${s}"/>`
  const rect=(x,y,a,b,r,c,s=0)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="${c}" stroke-width="${s}"/>`
  let body=rect(3,4,w-6,h-7,23,shadow,2.6)+rect(4.5,5,w-9,h-14,22,fur)
  body+='<path d="M12 25Q14 13 27 12" fill="none" stroke="#fff" opacity=".64" stroke-width="5"/>'
  if(cat){
    body+=path('M10 38L16 12Q18 7 36 25M64 25Q82 7 84 12L90 38',fur,1.7)
    body+=path('M16 30L20 17 29 26M71 26L80 17 84 30','#ff8d81',0)
    body+=oval(50,58,39,31,belly)
    body+=path('M12 44l10 3-11 3m78-6-10 3 11 3M9 54l10 3-8 3m80-6-10 3 8 3',shadow,0)
    body+=path('M32 19Q35 7 51 10T68 19L64 28H36Z','#fff4e3',1.4)
    body+=path('M39 14Q37 6 46 7Q50 8 54 7T61 14Q51 34 39 14Z','#ff6174',1.3)
    body+=path('M50 12L42 5 49 6 53 2 54 7 59 7Z','#8ac987',1)
    for(const x of [45,50,55])body+=oval(x,x===50?18:14,1,1.5,'#ffe79d')
    body+=path('M22 75Q50 84 78 75L75 85Q50 93 25 85Z','#ef626e',1.4)
    body+=oval(50,84,6,6,'#ffdc64',1.3)+path('M47 85h6m-3 0v3','none',1)
    for(const x of [25,75])body+=oval(x,83,10,8,belly,1.4)
  }else if(long){
    body+=oval(50,144,31,40,belly)
    if(n%2===0){
      for(const x of [31,69])body+=oval(x,38,14,28,'#fff7f2',2)+oval(x,37,7,18,'#ffafbc')
    }else{
      for(const x of [23,77])body+=oval(x,42,16,16,line)+oval(x,42,10,10,'#ffb4ad')
    }
    body+=oval(50,78,43,38,belly,2)
    if(n%2)for(const x of [29,71])body+=oval(x,75,12,15,'#825e58')+oval(x,76,8,9,'#fff8ed')
    body+=path('M50 121Q17 95 26 137L50 126Q83 148 74 110Z',n%2?'#f68967':'#f06086')
    body+=oval(50,123,7,7,'#ffe185',2)
    for(const x of [19,81])body+=oval(x,144,11,14,belly,2)+oval(x+Math.sign(50-x)*9,175,15,11,belly,2)
  }else if(wide){
    body+=path('M148 59Q180 49 164 23Q202 28 188 59Q178 77 148 75',shadow,2)
    body+=oval(90,58,67,31,belly)
    for(const x of [33,127])body+=oval(x,28,16,15,shadow,2)+oval(x,29,9,9,'#ffadac')
    for(const x of [31,129])body+=oval(x,80,16,10,belly,2)
  }else if(n%2){
    body+=path('M44 23Q28 10 50 16Q67 4 59 23','#ffae4e')
    body+=oval(50,72,24,14,belly)
  }else{
    for(const x of [24,76])body+=oval(x,26,12,12,shadow,2)+oval(x,26,7,7,'#ffb3aa')
    body+=oval(50,54,37,31,belly)
  }
  const faceY=long?76:wide?48:cat?53:49
  let face=''
  for(const x of [29,71]){
    face+=oval(x+(x<50?-6:6),10,8,4.7,'#ff999b')
    if(wide&&n===0)face+=path('M'+(x-6)+' 0q6 7 12 0','none',3)
    else face+=oval(x,0,cat?5.8:5,cat?7:6,'#492e30')+oval(x-1.5,-2,1.9,2,'white')
  }
  if(kind==='S'&&n%2)face+=oval(50,6,9,5,'#ffa13b',2)
  else face+=path('M46 4Q50 1 54 4L50 8Z',line,1)+path('M50 8q-4 8-10 2m10-2q4 8 10 2')
  if(cat)face+=path('M17 7L6 5m11 6L7 14m76-7 11-2m-11 6 10 3','none',1.4)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" stroke="${line}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}<g transform="translate(${wide?30:0} ${faceY})">${face}</g></svg>`
}
