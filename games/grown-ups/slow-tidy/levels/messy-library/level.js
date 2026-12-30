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

  function lamp(){
    return e(0,56,28,7,'#6c371f4a',0)+e(0,51,22,7,gold)+r(-4,6,8,44,3,gold)+
      p('M-39 8Q-36 -18 -26 -19H26Q36 -18 39 8Z','#286e5e')+r(-38,6,76,6,3,'#ffe596',2)+line('M-28 -9H19','#84bdac',4)+line('M30 13V36',walnut)+e(30,37,3,4,gold,1)
  }
  function libraryScene(zone){
    const floor=r(0,0,600,650,0,['#f1d5a3','#f6deb7','#fcdfc7'][zone],0)+
      r(0,333,600,317,0,'#e2b385',0)+rep(6,i=>line('M0 '+(350+54*i)+'h600','#c18f64'))+
      r(0,320,600,15,2,walnut)
    const windowArt=r(0,0,390,182,16,walnut)+r(8,8,374,164,10,'#bde4eb')+
      e(298,50,32,32,'#fff1ab',0)+p('M9 112Q97 24 189 106Q280 56 381 100V170H9Z','#98bc84',0)+
      p('M9 132Q132 108 206 142Q292 98 381 118V170H9Z','#689d86',0)+
      line('M99 8V171M195 8V171M291 8V171M10 86H380',ivory,7)+r(-10,172,410,15,4,oak)
    const clock=g('translate(79 45) scale(.75)',e(0,0,41,41,walnut)+e(0,0,35,35,ivory)+
      rep(12,i=>g('rotate('+i*30+')',r(-1,-32,2,6,1,walnut,0)))+p('M-17 -12L0 0L21 -14','none',4)+e(0,0,3,3,ink))
    const shelf=r(5,8,590,302,5,walnut)+r(15,20,568,277,4,'#b9845d')+
      r(440,19,12,282,2,oak)+rep(3,i=>r(9,100+i*96,582,13,3,oak)+line('M12 '+(102+i*96)+'h575','#ffde99',3))
    const counter=r(6,398,588,237,8,walnut)+rep(4,i=>r(16+145*i,554,134,70,5,oak)+r(64+145*i,573,38,9,3,gold))+
      r(-3,305,606,245,12,'#efc691')+r(15,321,570,212,14,'#90b9a4',2)+line('M0 544H600',oak,6)
    const study=g('translate(169 -14)',windowArt)+clock+
      rep(3,i=>r(40+200*i,127,120,128,23,walnut)+r(48+200*i,134,104,105,18,'#71a993'))+
      r(0,168,203,13,3,oak)+r(403,168,197,13,3,oak)+
      r(14,345,35,162,6,walnut)+r(550,345,35,162,6,walnut)+
      r(1,211,598,244,8,oak)+r(0,185,600,244,8,'#f5cc93')+
      rep(3,i=>r(15+199*i,200,170,212,10,'#92b79f',2))+
      g('translate(302 135)',lamp())+
      r(23,495,554,149,40,'#c87962')+r(34,505,532,129,34,'#e1a579')
    const lounge=g('translate(117 6) scale(.93 .84)',windowArt)+
      r(10,145,580,198,32,'#436e68')+rep(3,i=>r(26+i*184,153,179,112,20,'#8bc1a5'))+
      r(18,247,564,82,17,'#abd5ba')+r(0,205,47,134,18,jade)+r(553,205,47,134,18,jade)+
      r(18,345,564,295,58,'#aa6260')+r(26,353,548,279,51,'#e3ae80')+r(33,360,534,265,45,'#cd826b')+
      r(79,322,449,189,48,walnut)+r(70,306,460,182,43,'#f7d69d')+r(89,322,422,149,35,'#efbe83',2)
    return svg(floor+[shelf+counter,study,lounge][zone],'0 0 600 650')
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

  // Each silhouette has its own guide entry but shares its family's bin.
  const frames=(lens,color,bridge=5)=>line('M6 50L19 23H31M94 50L81 23H69M40 51Q50 42 60 51',color,bridge)+
    lens.replaceAll('<path','<path stroke="'+color+'"').replaceAll('<rect','<rect stroke="'+color+'"').replaceAll('<ellipse','<ellipse stroke="'+color+'"')+
    line('M15 55L23 47M65 55L73 47',ivory,3)
  const mirror=shape=>shape+g('translate(100 0) scale(-1 1)',shape)
  const specs=[
    ['方框眼镜',frames(mirror(r(5,39,39,34,7,'#ccedea',6)),'#2e5874')],
    ['太阳镜',frames(mirror(p('M3 38H44Q42 82 18 71Q6 68 3 38Z','#3d475e',5)),ink)],
    ['猫眼眼镜',frames(mirror(p('M3 32Q26 35 44 45Q44 74 21 69Q9 67 3 32Z','#ffddcc',6)),'#b34759')],
    ['飞行员眼镜',frames(mirror(p('M7 41Q14 31 42 40Q50 61 26 74Q1 80 7 41Z','#7ba6a2',4)),'#754e2e')+line('M37 36H63',ink,3)],
    ['椭圆眼镜',frames(mirror(e(25,55,20,14,'#f2dffc',5)),'#835a91')]
  ]
  const cups=[
    ['咖啡杯',e(49,79,45,10,ivory)+e(79,47,15,14,cream,5)+p('M11 33Q12 78 44 78Q76 78 78 33Z','#edaf64')+e(44,33,34,9,ivory)+e(44,34,28,5,walnut,1)],
    ['玻璃杯',p('M16 11H84L75 90H25Z','#e3f8ff')+p('M21 39H79L72 85H28Z','#81cae0',1)+line('M30 22L35 66',white,5)],
    ['搪瓷杯',r(65,34,27,36,11,cream,6)+r(10,22,64,62,9,ivory)+r(7,18,70,10,4,'#305e87')+line('M14 69H70','#305e87',6)]
  ]
  const bottles=[
    ['提环保温瓶',r(35,4,30,22,10,ivory,5)+r(27,18,46,18,5,'#31556d')+r(21,32,58,64,12,'#74afd3')+r(23,50,54,26,4,'#38688b',1)],
    ['按压保温瓶',r(26,20,48,77,10,'#ee8c74')+r(25,5,50,25,9,ivory)+r(40,15,20,13,4,'#b54f46')+line('M32 74H68M32 82H68',ivory,4)],
    ['带柄保温壶',r(58,32,32,45,11,cream,6)+p('M27 24H62Q73 47 70 91H14Q12 46 27 24Z','#e5b454')+r(21,7,46,22,6,walnut)+r(15,70,55,16,4,ivory,2)]
  ]
  const hats=[
    ['棒球帽',p('M10 64Q9 18 47 18Q80 18 81 61Z','#577db5')+p('M46 55Q79 52 96 72Q91 83 42 66L10 64Z','#88bdeb')+e(46,17,6,4,ivory)+line('M45 21Q33 33 33 55',ivory,3)],
    ['针织帽',e(50,13,12,11,ivory)+p('M14 73Q16 22 50 22Q84 22 86 73Z','#d76259')+line('M41 28Q34 42 33 67M59 28Q66 42 67 67','#913b40',3)+r(10,64,80,23,8,'#ffab88')],
    ['草帽',e(50,66,47,17,'#f7cd74')+p('M20 61Q21 21 38 21H62Q79 21 80 61Q49 74 20 61Z','#ffe29b')+p('M21 47Q50 58 79 47V59Q50 71 21 59Z',jade)],
    ['渔夫帽',p('M20 51L26 19Q50 11 74 19L80 51L95 77Q50 91 5 77Z','#99b990')+p('M20 51Q50 61 80 51M9 71Q50 81 91 71')+r(40,27,20,14,2,ivory,2)],
    ['贝雷帽',p('M46 22L52 12','none',7)+p('M9 57Q-1 36 38 24Q80 12 91 40Q99 64 65 70L20 73Z','#c08dbb')+p('M19 64Q48 69 78 58L74 72Q45 83 21 75Z','#955982')]
  ]
  const variants=[...specs,...cups,...bottles,...hats]
  registerItems(95,variants)
  registerItems(111,textbookSubjects.slice(1).map(([name],i)=>[name+' 课本',textbook(i+1)]))
  const catalog=[
    ['精装书',80],['课本',55,111,112,113,114,115],['笔记本',0],['讲义',56],['卷轴',86],['展开的书',84],
    ['借书证',82],['地球仪',81],['眼镜',83,95,96,97,98,99],['印章',87],['墨水',85],
    ['铅笔',1],['剪刀',2],['直尺',4],['胶带',5],['长尾夹',75],
    ['电脑',51],['数码',52,92,92,92],['耳机',53],['充电器',54],['书包',47,48],
    ['杯子',22,100,101,102],['保温瓶',70,103,104,105],['奶茶',69],['废纸',67],['电源',78,93,93,93],['照明',79,94,94,94],
    ['荧光笔',57],['词典',88],['地图',89],['日记本',90],['文件夹',91],['帽子',106,107,108,109,110]
  ]
  // Fixed placements in collection order within each category.
  // Zone, x, y, category, size, rotation, optional item beneath.
  const placements=[
    [0,513,66,7,100,0],
    [0,50,350,10,73,0],
    [0,514,250,22,92,0],
    [1,65,125,7,100,0],
    [0,335,358,9,71,0],
    [1,544,138,10,73,0],
    [2,164,100,7,100,0],
    [0,538,349,16,108,0],
    [1,60,211,16,108,0],
    [0,249,433,16,108,0],
    [1,536,215,16,108,0],
    [0,440,435,21,86,0],
    [1,144,130,22,92,0],
    [1,460,130,23,88,0],
    [1,340,221,21,86,0],
    [0,332,508,10,73,0],
    [1,150,393,9,71,0],
    [2,116,345,21,86,0],
    [0,64,586,20,113,0],
    [0,539,588,20,113,0],
    [1,61,487,20,113,0],
    [1,540,489,20,113,0],
    [2,67,249,20,113,0],
    [2,533,246,20,113,0],
    [2,253,112,22,92,0],
    [2,354,113,23,88,0],
    [2,43,439,23,88,0],
    [2,552,345,21,86,0],
    [2,42,348,22,92,0],
    [2,554,436,23,88,0],
    [1,148,221,17,82,14,30],
    [0,141,347,8,86,-19,3],
    [0,240,349,11,89,62,5],
    [1,433,220,13,90,-31,29],
    [2,200,352,26,87,23,28],
    [0,427,346,25,80,-8,29],
    [1,241,224,18,82,14,6],
    [0,55,429,14,76,-19,4],
    [0,151,428,12,78,6,3],
    [0,342,435,15,72,-12,5],
    [2,384,425,19,73,23,30],
    [0,536,431,27,87,-43,3],
    [1,60,298,8,86,14,6],
    [1,343,296,25,80,-19,4],
    [0,237,505,14,76,6,28],
    [1,153,298,13,90,51,3],
    [0,139,500,9,71,0,4],
    [1,226,476,19,73,-8],
    [0,155,602,24,62,14],
    [2,445,98,7,100,0],
    [1,150,478,26,87,6],
    [0,52,501,26,87,-12],
    [0,430,498,11,89,62,29],
    [0,534,499,8,86,-8,4],
    [1,248,303,18,82,14,30],
    [1,437,306,15,72,-19,3],
    [2,287,346,8,86,6,5],
    [1,528,301,27,87,62,4],
    [1,59,378,14,76,23,3],
    [1,50,584,24,62,-8],
    [2,63,528,25,80,14,28],
    [1,236,377,19,73,-19,4],
    [1,339,380,12,78,6,5],
    [1,432,381,13,90,-31,29],
    [1,532,379,8,86,23,31],
    [1,302,470,11,89,51,30],
    [1,383,465,15,72,14,6],
    [2,94,599,19,73,-19,5],
    [2,244,247,18,82,6,31],
    [1,126,566,14,76,-12,29],
    [2,372,349,27,87,51,31],
    [2,163,519,19,73,-8,6],
    [2,260,521,18,82,14,5],
    [2,287,431,8,86,-19,28],
    [2,353,513,12,78,6,31],
    [2,456,524,13,90,51,31],
    [2,182,596,25,80,23,31],
    [2,485,434,11,89,62,6],
    [2,205,430,14,76,14,30],
    [2,451,202,18,82,-19,6],
    [1,311,573,27,87,51,29],
    [1,216,576,17,82,-12,28],
    [2,121,427,9,71,0,30],
    [2,381,598,17,82,-8,28],
    [0,248,593,13,90,38],
    [1,450,470,12,78,-19],
    [2,542,520,24,62,6],
    [2,434,250,17,82,-12],
    [1,390,592,11,89,-31],
    [0,430,588,24,62,-8],
    [1,467,569,15,72,14],
    [2,468,586,27,87,-43],
    [2,544,598,26,87,6],
    [2,110,191,24,62,-12],
    [2,464,350,10,73,0],
    [0,344,603,15,72,-8],
    [0,514,158,32,101,0],
    [1,546,595,32,101,0],
    [2,158,243,32,101,0],
    [2,337,253,32,101,0],
    [2,281,589,32,101,0]
  ]
  const queue=[8,11,15,17,25,26,27,7,16,24,22,18,9,13,21,14,20,10,12,19,23,0,1,2,6,28,29,30,3,4,5,31,32]
  const tiles=[]
  const orders=catalog.map(([name,...images])=>[name,0,images])
  function put(zone,x,y,kind,size,angle,pose,parent){
    const [,count,images]=orders[kind]
    const tile={kind,image:images[count%images.length],zone,
      x:Math.max(size/2,Math.min(600-size/2,x)),y:Math.max(size/2,Math.min(650-size/2,y)),size,angle,pose,parent}
    orders[kind][1]++
    tiles.push(tile)
    return tile
  }
  for(let row=0;row<3;row++){
    for(let i=0;i<6;i++)put(0,51+70*i,64+96*row,(row+i)%3,81,0,'shelf')
  }
  for(const [zone,x,y,kind,size,angle,base] of placements){
    const top=put(zone,x,y,kind,size,angle,angle===0?'upright':'flat')
    if(base!=null){
      const direction=x<300?1:-1
      put(zone,x+direction*18,y+20,base,base===6?82:95,direction*21,'paper',top)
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
    id:6,workshop:true,slug:'messy-library',saveId:'messy-library-v3',name:'杂乱的图书馆',chapter:'困难',
    subtitle:'三个区域 · 167 件 · 约 10–15 分钟',
    cover:[80,81,'#f5d6a3'],zones:['借阅台','自习区','休息角'],height:650,
    groups:[['书刊',[0,1,2,3,4,5,28,29,30,31]],['馆藏',[6,7,8,9,10]],['文具',[11,12,13,14,15,27]],
      ['随身',[16,17,18,19,20,25,26,32]],['茶歇',[21,22,23,24]]],
    orders,deal:()=>({tiles:layout,queue,moves:[],zone:0,scaleVersion:2,code:digitCode(),libraryVersion:4}),
    mount(){
      // Original IDs remain stable. Hats are appended after the old 162 items.
      if(state.libraryVersion===4)return
      const finished=state.moves.length===state.tiles.length
      state.tiles=finished?layout.slice(0,state.tiles.length):layout
      if(!finished)state.queue=queue
      state.libraryVersion=4
    },
    get singleZone(){return window.innerHeight<=540},
    backdrop:libraryScene,tint:[0,47,48,80,82,87,51,53,69,57,75,5,90,91],
    puzzles:[
      {name:'手机',ids:[id(52),id(78)],tool:'magnet',tip:'连续收取手机和电池，先拿哪件都可以。'},
      {name:'手电筒',ids:[id(78),id(79)],tool:'force',badge:shelfBadge,location:'书架暗处',
        tip:'连续收取手电筒和电池，照亮书架。',done:'手电筒照亮了书架深处的宝箱。'}
    ],
    help:'手机和手电筒共用一节电池。连续收取设备和电池，再点对应按钮领取道具。两份奖励都领取后可得百宝袋。<br>'
  })
}
