"use strict";
{
  const oak='#ca8959', walnut='#82503a', gold='#ecb653', jade='#378576', ivory='#fff1d0'
  const line=(d,color,width=2)=>p(d,'none',width).replace('<path','<path stroke="'+color+'"')
  const labelText=(x,y,size,text,color)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="'+size+'" fill="'+color+'" stroke="none">'+text+'</text>'
  const novel=r(12,14,76,79,5,walnut)+r(13,10,74,78,5,ivory)+r(9,6,78,75,5,'#ab4245')+
    line('M24 12H81V75H24Z',gold)+p('M19 6V80')+g('translate(30 16) scale(.48)',star)+line('M36 63H70',gold,3)
  const globe=r(41,72,15,16,3,gold)+r(21,86,57,9,4,oak)+
    line('M28 7Q-17 78 53 80Q88 77 90 41',ink,7)+e(49,40,34,34,'#72c9e6')+
    p('M21 22L34 12L46 15L40 32L58 46L43 69L37 49L27 42Z M65 14L78 25L79 41L67 45L54 29Z','#95c46d',1.5)
  const card=r(4,21,92,62,8,ivory)+r(4,18,92,19,5,jade)+r(12,43,28,29,3,'#97c8c4',1)+
    e(26,53,6,6,cream,1)+p('M15 70Q26 52 37 70',cream,1)+p('M48 48H84M48 56H74M48 67H82')+r(43,11,14,15,3,yellow)
  const glasses=p('M8 52L23 21H36M92 52L77 21H64M41 54Q50 45 59 54','none',6)+
    e(25,58,21,20,'#d5edf8',5)+e(75,58,21,20,'#d5edf8',5)+line('M14 57L25 47M65 57L76 47',white,5)
  const pages=p('M3 18Q30 12 50 24Q70 12 97 18V84Q72 78 50 89Q28 78 3 84Z',jade)+
    p('M7 13Q33 9 50 21Q67 9 93 13V77Q70 73 50 84Q30 73 7 77Z',ivory)+
    p('M50 21V82')+rep(5,i=>line('M15 '+(25+i*9)+'l26 4m18 0l26 -4','#b58767'))+p('M66 16L75 14V49L71 43L66 50Z',red,1)
  const inkpot=r(26,9,48,22,5,walnut)+r(18,28,64,60,12,'#434674')+r(22,43,56,31,4,ivory)+labelText(50,65,19,'INK',ink)
  const scroll=r(21,19,57,64,2,ivory)+r(12,10,76,17,8,'#ffd59a')+r(12,76,76,15,7,'#ffd59a')+
    r(19,40,61,12,3,red)+p('M45 46L32 69L43 65L49 75L55 55L65 70L68 63L77 65L56 43Z',red)+e(50,47,12,12,yellow)
  const stamp=r(9,66,82,17,5,walnut)+r(14,55,72,17,5,oak)+p('M32 54Q45 41 32 31C9 0 91 0 68 31Q55 41 68 54Z','#c15543')+r(14,82,72,8,2,'#564351')
  registerItems(80,[['精装书',novel],['地球仪',globe],['借书证',card],['眼镜',glasses],['展开的书',pages],['墨水',inkpot],['卷轴',scroll],['印章',stamp]])

  // Cabinet faces follow the two walls. The top edges meet at the corner.
  function bookcase(){
    const colors=['#927e74','#b58365','#8e9b87','#b79b79','#71918a']
    return g('matrix(1 -.42 0 1 0 0)',
      r(0,130,277,213,3,walnut)+r(9,138,259,193,2,'#684537')+
      rep(3,i=>g('translate(11 '+(140+64*i)+')',
        rep(24,j=>{
          const h=28+(13*j+5*i)%22
          return r(10.6*j,52-h,10,h,1,colors[(j+3*i)%5],1)+r(10.6*j+2,57-h,6,3,0,'#e5c793',0)
        })+r(-10,53,274,9,1,oak,2)+r(-10,53,274,3,0,'#f9cf94',0)))+
      r(-4,121,285,13,2,oak)+r(0,126,280,3,0,gold,0))
  }
  function lamp(){
    return e(0,56,28,7,'#6c371f4a',0)+e(0,51,22,7,gold)+r(-4,6,8,44,3,gold)+
      p('M-39 8Q-36 -18 -26 -19H26Q36 -18 39 8Z','#286e5e')+r(-38,6,76,6,3,'#ffe596',2)+line('M-28 -9H19','#84bdac',4)+line('M30 13V36',walnut)+e(30,37,3,4,gold,1)
  }
  function readingRoom(){
    const windowArt=g('matrix(1 .42 0 1 391 28)',
      p('M0 144V48Q0 -20 87 -20T174 48V144Z',walnut)+
      p('M9 136V46Q9 -12 87 -12T165 46V136Z','#a6d9e4')+
      e(116,38,22,22,'#fff2b3',0)+
      p('M10 104Q38 62 78 103Q128 56 164 87V136H10Z','#add1a2',0)+
      p('M10 122Q48 81 81 120Q116 94 164 106V136H10Z','#75ac8c',0)+
      line('M87 -10V136M9 57H165M9 104H165M87 57L27 11M87 57L146 10',ivory,6)+
      r(-8,138,190,12,2,'#e6ae73'))
    const wall=r(0,0,600,800,0,'#fae0b4',0)+p('M299 0H600V360L299 234Z','#f1c491',1)+
      windowArt+bookcase()+
      g('translate(333 56)',e(0,0,31,31,walnut)+e(0,0,26,26,ivory)+rep(12,i=>g('rotate('+i*30+')',r(-1,-24,2,5,1,walnut,0)))+p('M-12 -9L0 0L14 -13','none',3)+e(0,0,3,3,ink))
    const cabinet=g('matrix(1 .42 0 1 261 186)',
      r(0,0,350,100,3,oak)+rep(5,i=>r(i*70+5,11,60,78,3,'#dd995f',2)+r(24+i*70,24,23,6,2,gold,2))+
      r(-4,-5,355,12,3,walnut)+p('M-4 -5L44 -49H394L350 -5Z','#f6d49b'))
    const floor=p('M0 335L290 213L600 343V800H0Z','#deb384',0)+
      rep(9,i=>line('M0 '+(608+54*i)+'l600 -252','#c9956b',1.5))+
      p('M-15 527L295 380L625 537V765L490 802H99L-15 753Z','#438a83')+
      line('M-15 548L295 402L625 556V745L465 812H127L-15 733','#eabe7e',7)
    const chair=(x,y)=>g('translate('+x+' '+y+')',r(-42,-63,84,100,18,walnut)+r(-35,-56,70,74,14,'#5e9986')+r(-35,-50,70,4,1,'#92c4a1',0))
    const ledge=p('M26 319L205 245L240 260L61 335Z','#f6d39d')+p('M61 335L240 260V268L61 343Z',oak)
    const table=chair(189,349)+chair(414,348)+e(300,543,294,77,'#58341a35',0)+
      [21,546,285].map((x,i)=>r(x,i===2?579:446,31,88,4,walnut)+r(x+4,i===2?581:466,9,58,2,oak,0)).join('')+
      p('M-18 447L300 288L618 447V468L300 627L-18 468Z',walnut)+
      p('M-18 447L300 288L618 447L300 606Z','#f4cb90')+
      line('M0 447L300 297L600 447L300 597Z','#c48753',3)+
      p('M52 447L300 323L548 447L300 571Z','#94ba9b',2)+
      line('M67 447L300 331L533 447L300 563Z','#dce0aa')+
      g('translate(300 255)',lamp())
    return svg(wall+floor+cabinet+ledge+table,'0 0 600 800')
  }

  const dictionary=r(9,12,82,81,6,walnut)+r(12,8,77,81,4,cream)+r(8,4,81,77,4,'#377e70')+
    line('M19 5V80M26 23H82M26 60H82',gold)+labelText(54,51,25,'A–Z',white)
  const atlas=p('M4 18L34 8L65 18L96 8V81L65 92L34 82L4 92Z',ivory)+
    p('M8 24L29 17L47 33L34 55L9 61Z M45 60L67 42L90 33L91 74L65 84Z','#91bd86',0)+
    line('M34 8V82M65 18V92','#b49875')+line('M6 72L26 64L56 69L79 49L94 46','#579dd0',6)
  const diary=r(14,6,73,88,8,'#cd7795')+r(67,6,7,88,2,'#8c405c')+
    p('M42 61Q14 39 29 32Q37 28 42 37Q51 23 59 35Q65 42 42 61Z',ivory)
  const folder=p('M5 84V14H39L50 25H92V84Z',oak)+r(11,29,76,38,3,white)+
    p('M5 84L12 37H97L90 84Z',yellow)+r(28,48,40,15,2,ivory,2)
  registerItems(88,[['词典',dictionary],['地图',atlas],['日记本',diary],['文件夹',folder],
    ['平板',r(12,5,76,90,8,'#344b63')+r(18,12,64,70,3,blue)+e(50,88,3,3,white,0)]])

  const catalog=[
    ['精装书',80],['课本',55],['笔记本',0],['讲义',56],['卷轴',86],['展开的书',84],
    ['借书证',82],['地球仪',81],['眼镜',83],['印章',87],['墨水',85],
    ['铅笔',1],['剪刀',2],['直尺',4],['胶带',5],['长尾夹',75],
    ['电脑',51],['数码',52,92,92,92],['耳机',53],['充电器',54],['书包',47,48],
    ['杯子',22],['保温瓶',70],['奶茶',69],['废纸',67],['电源',78,93,93,93],['照明',79,94,94,94],
    ['荧光笔',57],['词典',88],['地图',89],['日记本',90],['文件夹',91]
  ]
  // [x, y, category, size, lean, book or paper underneath]
  // Upright objects use their foot as the anchor. Flat objects use their centre.
  const upright=[
    // Back counter
    [306,194,7,68],[352,213,10,40],[397,232,22,69],[446,252,7,70],
    [493,270,9,45],[534,286,10,44],[571,305,7,64],
    // Workstations
    [178,375,16,80],[416,371,16,79],[72,449,16,81],[529,457,16,84],
    [118,402,21,53],[468,401,22,67],[226,347,23,54],[364,350,21,50],
    [300,564,10,45],[145,500,9,46],[432,502,21,54],
    // Things set down by the chairs
    [44,384,20,87],[119,354,20,74],[547,588,20,97],[58,586,20,96],
    [553,783,20,84],[45,776,20,94],
    [183,278,22,57],[81,319,23,55],[500,613,23,60],[105,586,21,55],
    [568,690,22,56],[30,666,23,55]
  ]
  const flat=[
    // Around the lamp
    [263,349,17,60,-24,30],[324,365,8,49,20,3],
    [223,396,11,54,-59,5],[286,410,13,55,-24,29],[356,414,26,63,7,28],
    [411,400,25,56,55,29],[165,422,18,54,-14,6],[128,446,14,41,0,4],
    [214,457,12,51,21,3],[287,477,15,38,11,5],[345,480,19,49,-31,30],
    [407,457,27,51,46,3],[463,436,8,46,-16,6],
    [191,502,25,45,-24,4],[249,517,14,43,2,28],[358,509,13,50,-26,3],
    [307,445,9,37,0,4],[488,477,19,41,4],[91,369,24,33,-9],
    [222,240,7,52,0],[23,406,26,41,0],[575,411,26,41,0],
    // On the carpet beside the table and across the front aisle
    [103,462,11,40,55,29],[112,543,8,43,-26,4],
    [171,568,18,52,-12,30],[215,615,15,42,17,3],
    [395,606,8,50,18,5],[461,568,27,46,-40,4],[506,540,14,40,3,3],[473,621,24,33,0],
    [60,619,25,45,12,28],[108,637,19,49,13,4],[171,630,12,49,13,5],
    [234,654,13,53,28,29],[295,686,8,46,-32,31],[354,647,11,52,54,30],
    [419,637,15,41,-20,6],[483,622,19,50,-20,5],[552,639,18,60,9,31],
    [73,693,14,41,0,29],[141,684,27,53,52,31],[196,722,19,50,9,6],
    [258,748,18,55,5,5],[332,754,8,50,-19,28],[400,706,12,49,-27,31],
    [472,694,13,55,19,31],[530,693,25,45,11,31],[109,760,11,56,-34,6],
    [171,771,14,44,-10,30],[446,769,18,49,-21,6],[499,749,27,51,61,29],
    [359,699,17,47,0,28],[239,705,9,37,0,30],[304,647,17,47,0,28],
    [265,573,13,47,30],[325,550,12,45,-10],
    [21,695,24,34,0],[382,773,17,47,0],[555,503,11,45,64],
    [132,591,24,31,0],[265,629,15,37,13],[440,601,27,45,-45],
    [205,765,26,45,12],[519,661,24,30,0],[141,407,10,44,0],[409,510,15,36,-17]
  ]

  const queue=[8,11,15,17,25,26,27,7,16,24,22,18,9,13,21,14,20,10,12,19,23,0,1,2,6,28,29,30,3,4,5,31]
  const tiles=[]
  const orders=catalog.map(([name,...images])=>[name,0,images])
  function put(kind,x,y,size,angle,pose,parent){
    const [,count,images]=orders[kind]
    const tile={kind,image:images[count%images.length],zone:0,
      x:Math.max(size/2,Math.min(600-size/2,x)),y:Math.min(800-size/2,y),size,angle,pose,parent}
    orders[kind][1]++
    tiles.push(tile)
    return tile
  }
  for(let row=0;row<3;row++){
    for(let i=0;i<6;i++){
      const x=30+i*43
      put((row+i)%3,x,171+64*row-.42*x,52,0,'shelf')
    }
  }
  for(const [x,foot,kind,size] of upright){
    put(kind,x,foot-size*.42,size,0,'upright')
  }
  for(const [x,y,kind,size,angle,base] of flat){
    const top=put(kind,x,y,size,angle,kind===9||kind===7||kind===10?'upright':'flat')
    if(base!=null){
      const direction=x<300?1:-1
      put(base,x+direction*12,y+13,base===6?54:64,direction*23,'paper',top)
    }
  }
  tiles.sort((a,b)=>queue.indexOf(a.kind)-queue.indexOf(b.kind))
  const layout=tiles.map(({parent,...tile})=>({...tile,cover:parent?[tiles.indexOf(parent)]:[]}))
  const id=image=>layout.findIndex(t=>t.image===image)
  function shelfBadge(lit){
    return r(5,8,90,84,5,oak)+r(12,15,76,68,3,lit?'#ffdf81':'#543830')+
      rep(3,i=>r(15+i*9,25+i*3,9,52-i*3,1,[jade,red,blue][i],1))+
      (lit?r(46,51,40,26,3,walnut)+r(44,48,44,11,3,gold)+r(61,55,10,10,1,cream):'')
  }
  registerLevel({
    id:6,slug:'messy-library',saveId:'messy-library-v3',name:'杂乱的图书馆',chapter:'困难',
    subtitle:'一间阅览室 · 162 件 · 约 10–15 分钟',
    cover:[80,81,'#f5d6a3'],zones:['阅览室'],singleZone:true,height:800,
    groups:[['书刊',[0,1,2,3,4,5,28,29,30,31]],['馆藏',[6,7,8,9,10]],['文具',[11,12,13,14,15,27]],
      ['随身',[16,17,18,19,20,25,26]],['茶歇',[21,22,23,24]]],
    orders,deal:()=>({tiles:layout,queue,moves:[],zone:0,scaleVersion:2,code:digitCode()}),
    backdrop:readingRoom,tint:[0,22,47,48,70,80,82,87],
    puzzles:[
      {name:'手机',ids:[id(52),id(78)],tool:'magnet',tip:'连续收取手机和电池，先拿哪件都可以。'},
      {name:'手电筒',ids:[id(78),id(79)],tool:'force',badge:shelfBadge,location:'书架暗处',
        tip:'连续收取手电筒和电池，照亮书架。',done:'手电筒照亮了书架深处的宝箱。'}
    ],
    help:'手机和手电筒共用一节电池。连续收取设备和电池，再点对应按钮领取道具。两份奖励都领取后可得百宝袋。<br>'
  })
}
