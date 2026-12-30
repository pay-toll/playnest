"use strict";

{
  // Dorm inventory. Each illustration has an independent physical size.
  const dormArt=[],dormSizes={},dormOrders=[],dormFamilies=[],preferred=[]
  const dormOffset = 43
  function dormItem(name,size,shape){
   dormSizes[name]=size
   return dormOffset+dormArt.push([name,shape])-1
  }
  function family(name,zones,entries){
   dormFamilies.push([name,entries.map(entry=>{
   preferred.push(zones)
   return dormOrders.push(entry)-1
   })])
  }
  const navy='#506285',rose='#d77996',mint='#7bb9ac',lilac='#b7a7dd',gold='#e6b552'
  const stripe=(n,x,y,w,dy,c)=>rep(n,i=>r(x,y+i*dy,w,2,1,c,0))
  const shirt=dormItem('短袖',188,p('M34 8Q50 20 66 8L95 26 82 47 73 40 77 91Q50 96 23 91L27 40 18 47 5 26Z','#f3dedb')+p('M34 8Q50 36 66 8M12 23L24 41M88 23L76 41M25 85H75','none',1.8))
  const hoodie=dormItem('连帽衫',208,p('M30 26Q23 1 49 4Q77 0 70 26L86 32 97 82 82 88 73 58 75 94H25L27 58 18 88 3 82 14 32Z',lilac)+p('M30 26Q53 4 70 26L50 37Z','#826aab',2)+p('M46 37L44 52M54 37L56 55M27 87H74M40 60H60L68 78H32Z','none',2))
  const jeans=dormItem('牛仔裤',194,p('M22 5H79L84 94 56 96 49 42 44 96 16 94Z','#7896bd')+p('M22 15H79M35 16Q35 28 21 29M64 16Q64 28 79 29M50 15V35M16 86L44 88M56 88L84 86','none',2)+e(50,10,2,2,gold,1))
  const skirt=dormItem('百褶裙',161,p('M27 18H73L94 81Q50 96 6 81Z',navy)+r(26,12,48,12,2,'#849bc5')+rep(5,i=>p('M'+(30+i*10)+' 25l'+(i*8-16)+' 56','none',1.6))+p('M11 75Q50 86 89 75',cream,2).replace('fill="'+cream+'"','stroke="'+cream+'" fill="none"'))
  const pack=dormItem('双肩包',196,r(36,3,28,24,9,tan)+r(6,51,88,37,9,navy)+r(15,13,70,82,19,'#6889ad')+p('M22 52V39Q23 22 43 22H57Q78 22 78 45','none',2)+r(23,54,54,33,8,'#9ebcd5')+r(40,30,20,14,3,cream,2)+p('M24 65H76M63 65V73','none',2)+r(59,69,8,9,2,gold,2))
  const tote=dormItem('帆布袋',166,r(32,6,36,43,16,cream)+p('M13 30H87L81 92H19Z','#ffe2aa')+p('M30 31V42M69 31V42M20 84H80','none',2))
  const shoe=dormItem('运动鞋',135,p('M7 34Q18 47 33 37L45 22Q55 22 69 49Q96 50 94 73H7Z',white)+p('M7 66H94V78H7Z',mint)+p('M8 38L25 49 21 65H7Z',mint,2)+p('M36 37L52 32M43 44L57 39M50 50L61 46','none',2))
  const hanger=dormItem('衣架',149,p('M39 21Q39 6 51 8Q72 11 51 32V40L94 66Q100 75 89 75H10Q1 74 7 66L51 40','none',6)+p('M39 21Q39 6 51 8Q72 11 51 32V40L94 66Q100 75 89 75H10Q1 74 7 66L51 40','none',2).replace('<path','<path stroke="#ffc4cf"'))
  const pc=dormItem('笔记本电脑',208,r(10,9,80,56,5,'#45455b')+r(15,14,70,45,2,'#8ecade',1)+p('M16 47L37 27 52 43 64 32 84 51V58H16Z',navy,0)+e(62,24,6,6,cream,0)+p('M10 65H90L97 88 94 92H6L3 88Z','#c8cbd7',2)+rep(3,j=>rep(10,i=>r(14+i*7.4,68+j*4.6,5.6,3,1,navy,0)))+r(39,82,22,5,1,'#989eaf',1))
  const phone=dormItem('手机',95,r(23,4,54,92,9,navy)+r(27,9,46,80,6,'#eba5ad',1)+e(51,46,16,16,'#ffd9b9',0)+r(42,11,16,4,2,ink,0)+r(42,82,16,2,1,white,0))
  const headset=dormItem('耳机',115,p('M13 60Q9 6 50 7Q94 7 87 60H78Q80 17 50 17Q20 17 22 60Z',lilac)+[8,67].map(x=>r(x,48,25,40,10,pink)+r(x+7,52,11,31,4,cream,2)).join(''))
  const plug=dormItem('充电器',82,p('M32 62Q16 86 41 91Q85 99 88 73V28','none',5)+r(83,19,11,15,2,white,2)+r(23,6,7,20,2,navy)+r(43,6,7,20,2,navy)+r(12,21,51,48,7,white)+p('M40 29L27 48H37L32 60 48 41H38Z',yellow,1.7))
  const subjects = [
    ['English', '#30558b'], ['Math', '#994231'], ['Science', '#255f54'],
    ['History', '#644682'], ['Art', '#8d3956'], ['Music', '#3c5570']
  ]
  function textbook(index) {
    const [title, color] = subjects[index % subjects.length]
    const size = title.length > 5 ? 17 : 22
    return r(16,12,70,80,5,navy) + r(16,10,67,77,4,cream)
      + r(13,5,69,76,4,color) + r(15,7,8,72,2,'#20203888',0)
      + p('M25 7V79 M27 19H79 M27 62H79','none',1.6).replace('<path','<path stroke="#f3ce80"')
      + '<text x="53" y="47" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" fill="white" stroke="none" font-size="'+size+'" textLength="52" lengthAdjust="spacingAndGlyphs">'+title+'</text>'
  }
  const book=dormItem('专业课本',117,textbook(0))
  const sheets=dormItem('讲义',101,r(12,11,68,82,3,cream)+r(20,5,68,82,3,white)+stripe(8,28,28,51,6,'#a99988')+r(35,15,34,5,1,navy,0)+r(24,3,9,17,4,pink,2))
  const pen=dormItem('荧光笔',79,r(34,14,32,80,5,'#eced90')+r(33,6,34,25,5,mint)+r(38,39,23,36,3,cream,1)+p('M42 50H58M42 57H58','none',2))
  const lip=dormItem('口红',66,p('M36 49V17L57 5 65 10V49Z','#d63b57')+r(32,36,36,20,2,gold)+r(28,52,44,43,5,'#473843')+r(29,58,42,6,1,gold,0))
  const powder=dormItem('粉饼',79,e(50,32,36,29,rose)+e(50,32,29,22,'#c9e4eb',2)+p('M30 37L45 20M40 40L56 22','none',2).replace('<path','<path stroke="white"')+e(50,71,40,25,pink)+e(50,69,31,18,'#fbd1a4',2))
  const brush=dormItem('化妆刷',85,r(43,34,14,61,6,rose)+p('M38 40Q11 2 50 4Q89 2 62 40Z','#b27464')+r(38,37,24,18,3,gold))
  const palette=dormItem('眼影盘',86,r(5,17,90,66,6,navy)+rep(6,i=>r(11+i%3*27,24+Math.floor(i/3)*27,23,23,4,[cream,tan,rose,pink,lilac,'#ae7465'][i],1)))
  const lotion=dormItem('乳液',92,r(43,9,14,27,2,white)+r(26,6,35,8,2,white)+r(33,24,34,15,3,gold)+r(23,36,54,59,10,'#f5c8dc')+r(30,53,40,24,2,white,1)+stripe(2,36,60,27,6,rose))
  const perfume=dormItem('香水',69,r(33,5,34,20,4,cream)+r(38,23,24,13,1,gold)+r(15,35,70,54,12,'#f1a7ae')+r(24,45,52,33,4,'#ffd8c7',1))
  const claw=dormItem('发夹',68,rep(5,i=>r(15+i*15,42,10,34,5,pink,2))+r(8,27,84,27,12,rose))
  const banana=dormItem('香蕉皮',89,p('M44 9H54L58 44Q64 67 95 60Q86 85 57 69L43 94Q32 77 41 62Q10 87 5 66Q37 54 42 42Z',yellow)+p('M51 44Q48 63 20 69M56 47Q58 60 76 65','none',2)+r(43,6,13,9,2,tan,2))
  const core=dormItem('苹果核',68,p('M25 25H75Q50 47 74 75H26Q47 53 25 25Z',cream)+p('M16 31Q10 4 50 15Q92 4 84 31Z',red)+p('M17 69H83Q84 93 50 84Q16 92 17 69Z',red)+p('M50 18L56 4')+e(47,49,3,6,tan,1))
  const trash=dormItem('废纸团',64,p('M7 47L24 19 41 21 54 9 83 23 93 55 76 85 48 92 14 77Z','#fff9e9')+p('M24 20L42 47 23 51 34 74M43 48L66 37 55 13M67 37L77 66 48 91M46 60L59 68','none',2))
  const wrap=dormItem('空包装',77,p('M8 12L36 24 67 13 91 25 80 54 95 83 51 75 24 88 6 63 15 49Z','#e6b999')+p('M11 24L33 35 72 24 83 30 72 54 84 73 46 65 26 79 12 61 24 48Z',red,1)+g('translate(30 28) scale(.4)',star))
  const milkTea=dormItem('奶茶',106,r(55,3,10,36,1,pink)+p('M18 25H82L73 93H27Z','#ddac7b')+r(12,21,76,11,5,cream)+rep(8,i=>e(33+(i%4)*11,84-Math.floor(i/4)*10,4,4,ink,0))+r(22,41,56,24,3,white,1))
  const bottle=dormItem('保温瓶',129,r(27,5,46,89,11,mint)+r(26,6,48,20,7,cream)+r(27,26,46,7,1,gold,1))
  const pillow=dormItem('枕头',194,p('M5 22Q50 10 95 22Q87 48 95 78Q50 90 5 78Q14 50 5 22Z',lilac)+p('M13 27Q50 18 87 27M13 72Q50 81 87 72','none',1.5)+g('translate(27 27) scale(.46)',star))
  const mat=dormItem('瑜伽垫',184,r(29,5,42,90,9,rose)+e(50,13,21,9,pink)+e(50,13,10,4,rose,2)+r(28,46,44,10,2,navy))
  const towel=dormItem('毛巾',133,r(14,12,72,78,6,blue)+r(12,8,71,74,6,'#a4dadd')+stripe(3,14,63,67,5,cream))
  const mask=dormItem('眼罩',94,r(7,27,86,40,18,navy)+p('M9 53Q8 23 50 27Q92 23 91 53Q80 88 50 59Q20 88 9 53Z',lilac)+g('translate(15 30) scale(.3)',star))
  const clip=dormItem('长尾夹',57,p('M13 43H87L74 88H26Z',navy)+p('M28 62L33 29Q50 -8 67 29L72 62','none',5)+p('M13 44H87','none',5))
  const wallet=dormItem('卡包',85,r(7,19,86,65,9,rose)+r(12,15,71,41,5,cream)+r(7,33,86,50,7,pink)+r(62,47,31,20,4,rose)+e(73,57,4,4,gold,1))

  family('衣物',[1,3,5],[['上衣',6,[shirt,hoodie]],['下装',6,[jeans,skirt]],['袜子',6,[18]],['鞋子',6,[shoe]],['衣架',6,[hanger]]])
  family('箱包',[0,1,5],[['书包',6,[pack,tote]],['卡包',5,[wallet]]])
  family('数码',[0,4],[['电脑',4,[pc]],['手机',5,[phone]],['耳机',5,[headset]],['充电器',6,[plug]]])
  family('学习',[0,4],[['书本',6,[book,0]],['讲义',6,[sheets]],['笔',6,[pen,1]],['夹子',6,[clip]],['文具',6,[2,3,4,5]]])
  family('美妆',[2,3],[['口红',6,[lip]],['彩妆',6,[powder,palette]],['化妆刷',6,[brush]],['护肤品',6,[lotion,perfume]],['发夹',6,[claw]]])
  family('垃圾',[0,2,4,5],[['果皮',6,[banana,core]],['废纸',6,[trash]],['包装袋',6,[wrap]]])
  family('饮品',[0,2,4],[['杯子',6,[22]],['奶茶',6,[milkTea]],['保温瓶',6,[bottle]],['饮料',6,[7,40]]])
  family('寝具',[3,5],[['枕头',5,[pillow]],['眼罩',5,[mask]],['毛巾',6,[towel]],['瑜伽垫',4,[mat]]])
  family('零食',[0,3,4,5],[['水果',6,[9,32,33]],['甜食',6,[6,8,11]],['面包',6,[34,35]],['薯片',6,[10]]])
  family('日用',[2,3,5],[['梳子',6,[19]],['洗漱',6,[20,23]],['闹钟',5,[21]],['玩偶',6,[12,16]]])
  const dormZones=['靠窗书桌','衣柜','梳妆台','上铺','自习角','晾衣区']
  function dormBackdrop(i){
   const metal='#85999a',wood='#cf936a',oak='#f2c899',blush='#f7c9c1'
   const pole=(x,y,h)=>r(x,y,13,h,4,metal,2)+r(x+2,y,2,h,1,cream,0)
   const rail=(x,y,w)=>r(x,y,w,11,4,metal,2)
   const hang=(x,y)=>g('translate('+x+' '+y+')',r(35,0,12,25,5,metal,2)+r(28,19,26,10,4,wood,2))
   const novels=(x,y,n)=>rep(n,j=>r(x+j*18,y+(j%3)*6,17,82-(j%3)*6,3,[blush,navy,mint,cream][j%4],2)+r(x+j*18+4,y+28,9,27,1,cream,0))
   const photos=rep(4,j=>g('translate('+(140+j*76)+' 112) rotate('+(j%2?8:-8)+')',r(0,0,60,63,2,white,1)+r(5,5,50,45,1,[pink,blue,green,lilac][j],0)+e(22,22,9,9,cream,0)+p('M5 46L29 25 55 46Z',navy,0)+r(18,-4,23,9,1,'#ffdb93',0)))
   let bg=r(-2,-2,604,504,0,['#ffe8c6','#f5d6b9','#fadfd3','#e4e5ce','#f9e2bd','#fbeada'][i],0)+r(-2,330,604,173,0,'#d8aa81',2)+rep(5,j=>p('M0 '+(346+36*j)+'h600','none',1))
   const windowScene=r(142,-6,344,198,3,cream)+r(152,-4,324,183,1,'#c1e7ed')+e(397,53,36,36,'#fff5be',0)+p('M153 132Q223 74 299 127Q410 59 475 112V177H153Z','#a4c79e',0)+r(312,-2,9,181,1,cream,2)+r(152,83,324,9,0,cream,2)
   const loft=r(10,2,580,78,9,blush)+r(20,22,560,66,12,i===4?mint:lilac)+r(370,2,185,48,19,white)+rail(5,78,590)+rail(5,11,590)+rep(6,j=>pole(15+j*108,9,76))+pole(4,0,446)+pole(582,0,446)
   const table=r(25,233,550,154,7,wood)+r(154,254,289,142,4,'#916048')+rep(3,j=>r(451,249+43*j,112,38,3,oak,2)+r(484,262+43*j,43,8,3,tan,2))+r(13,183,574,68,6,wood)+r(13,177,574,62,6,oak)
   const rung=rep(5,j=>rail(496,112+j*81,85))+pole(489,75,374)+pole(574,75,374)
   const carpet=e(294,426,286,69,i%2?'#dd9187':'#89b8ae',2)+e(294,427,268,57,'none',2)
   if(i===0||i===4){
   bg+=(i===0?windowScene:photos)+loft+table+novels(29,122,6)+carpet+rung
   }else if(i===1){
   bg+=r(15,2,570,448,6,wood)+r(30,14,540,423,4,'#a07661')+rail(32,41,336)+rep(5,j=>hang(39+j*58,32))+r(370,12,13,411,1,oak)+rep(3,j=>r(381,124+117*j,192,13,1,oak))+r(29,262,344,15,0,oak)+r(30,349,339,87,5,oak)+r(147,362,88,9,4,wood)
   }else if(i===2){
   bg+=e(304,144,148,134,cream)+e(304,144,133,118,'#bee4ea')+p('M205 142L298 49M244 151L309 86','none',7).replace('<path','<path stroke="#ffffff88"')+rep(13,j=>e(304+141*Math.cos(j*.47),144+126*Math.sin(j*.47),7,7,'#fff4bf',1))+table+carpet
   }else if(i===3){
   bg+=photos+r(0,100,600,331,25,cream)+r(8,132,584,283,34,'#c9bee6')+rep(9,j=>r(22+j*67,148,18,250,4,'#ffffff41',0))+rep(4,j=>r(11,161+j*68,578,18,3,'#ffffff41',0))+r(14,88,262,88,32,white)+r(305,85,279,84,32,white)+rail(0,421,600)+pole(5,74,369)+pole(580,74,369)
   }else{
   bg+=windowScene+rail(0,40,599)+rep(5,j=>hang(22+j*113,32))+pole(14,30,384)+pole(565,30,384)+r(44,258,210,177,20,blush)+r(33,245,232,25,9,rose)+rep(6,j=>r(62+j*30,284,14,124,6,'#c58189',1))+r(301,225,245,181,10,oak)+rep(3,j=>r(307,263+j*51,233,12,2,wood))
   }
   return svg(bg,'0 0 600 500').replace('<svg','<svg preserveAspectRatio="none"')
  }
  function dormAnchors(zone){
   const ys=[[164,211,388],[120,237,378],[171,223,379],[144,236,356],[161,212,391],[152,268,390]][zone]
   return [[99,ys[0]],[247,ys[1]],[372,ys[0]],[504,ys[1]],[84,ys[2]],[228,ys[2]+15],[368,ys[2]-17],[501,ys[2]]]
  }



  registerItems(dormOffset, dormArt)
  const bookCovers = new Map()

  registerLevel({
    id: 4,
    slug: 'dorm', saveId: 'dorm-small-boxes',
    name: '女生大学宿舍',
    chapter: '困难',
    subtitle: '六个区域，整理整个宿舍',
    cover: [shirt,pack,'#ead3e9'],
    size: dormOrders.length,
    pressure: 5,
    zones: dormZones,
    groups: dormFamilies,
    orders: dormOrders,
    firstOrders: [11,0,21,7,16,5],
    anchors: dormAnchors,
    backdrop: dormBackdrop,
    sizes: dormSizes,
    tint: [0,18,22,shirt,hoodie,skirt,pack,shoe,pillow,mat,towel,wallet,claw,phone],
    rotation: size => size > 145 ? 20 : 38,
    rankPiles(batch, kind, stacks, piles, tiles) {
      const weight = n => {
        const zone = Math.floor(n / stacks)
        const already = tiles.filter(t => t.zone === zone && t.kind === kind).length
        return piles[n].length - (preferred[kind].includes(zone) ? 1.4 : 0) + already * .65
      }
      batch.sort((a,b) => weight(a) - weight(b))
    },
    mount() {
      bookCovers.clear()
      state.tiles.forEach((tile, id) => {
        if (tile.image === book) bookCovers.set(id, textbook(bookCovers.size))
      })
    },
    itemArt: id => bookCovers.get(id)
  })
}
