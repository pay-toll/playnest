const rooms=['乐园','厨房','画室','星屋']
const fruit=oval(0,6,35,33,rose)+path('M0-22Q-2-47 25-43Q24-22 0-22',mint)+line('M-20-4l6-6',milk,6)
const jar=c=>box(-27,-22,54,60,c,13)+box(-30,-32,60,16,milk)+at(0,7,star,.8)
const cake=box(-56,-24,112,72,'#e89653',14)+path('M-56 7Q-72-38-38-37H38Q70-38 56 7Q42 28 28 7T0 7T-28 7T-56 7',milk)+dot(0,-48,14,rose)+many(5,i=>flat(dot(-40+i*20,31,5,rose)))
const cup=dot(40,1,24,lake)+dot(40,1,13,milk)+box(-44,-38,88,83,lake,20)+at(0,5,heart,1.5)
const fish=path('M-61 0Q-28-56 30-13L59-34V34L30 13Q-28 56-61 0Z',ginger)+dot(-34,-3,5)+path('M-16-22Q2 0-16 22M6-9L19 0L6 9')
const egg=oval(0,0,26,34,milk)+oval(0,5,17,18,honey)
const cookie=dot(0,0,33,'#ecb36b')+many(5,i=>at(0,0,dot(0,17,5),1,72*i))
const pencil=c=>box(-11,-36,22,90,c,3)+path('M-11-36L0-59L11-36Z',milk)+dot(0,-55,3)
const frame=box(-57,-55,114,110,ginger)+box(-46,-44,92,88,lake)+at(0,0,flower,1.6)
const palette=oval(0,0,62,45,milk)+many(6,i=>at(0,0,dot(0,-29,10,colors[i]),1,60*i))+dot(0,0,9,'#dfa66e')
const drum=box(-48,-31,96,73,rose)+oval(0,-31,48,17,milk)+path('M-44-15L-22 34L0-11L22 34L44-15')+box(-51,34,102,12,honey)
const sock=c=>path('M-17-48H27V21Q29 47-1 47H-36Q-69 24-17 9Z',c)+box(-22,-51,54,20,milk)+at(2,-8,heart,.76)
const clock=dot(-34,-39,21,rose)+dot(34,-39,21,rose)+dot(0,0,47,honey)+dot(0,0,39,milk)+path('M0-25V0L22 8')+dot(0,0,4)
const moon=path('M18-49C-80-44-57 75 33 39Q-25 25 18-49',honey)+at(30,-8,star)
const slippers=oval(0,0,23,49,rose)+oval(0,-15,24,32,milk)+at(0,-13,heart)
const train=box(-56,-12,111,41,lake)+box(-46,-48,44,38,rose)+box(22,-36,20,24,honey)+many(3,i=>dot(-36+i*36,30,14,cocoa)+dot(-36+i*36,30,7,milk))
const stack=(n,art,spacing)=>Array.from({length:n},(_,i)=>[art(i),(i-(n-1)/2)*spacing,0])
const trio=art=>[ [art(0),-31,23],[art(1),31,23],[art(2),0,-31] ]
// Each entry supplies the intact pieces and the particles released on impact.
const collections=[[
 ['彩色书',stack(5,book,29),star,'哗啦啦！书倒啦！'],
 ['小花盆',[[plant,0,12],[pot,0,12]],flower,'扑通！小花盆翻啦！'],
 ['抱枕',[[cushion,0,0]],puff,'噗！棉花飞出来啦！'],
 ['小熊',[[bear,0,0]],heart,'抱抱小熊，打个滚！'],
 ['积木',trio(cube),star,'咚咚咚！积木倒啦！'],
 ['纸巾',[[tissue,0,0],[sheet,0,-47]],sheet,'呼～纸巾飘呀飘！'],
 ['毛线球',[[ball,0,0]],star,'咕噜咕噜，毛线滚走啦！'],
 ['小黄鸭',[[duck,0,0]],heart,'嘎嘎！小鸭吐泡泡！']
],[
 ['调料罐',stack(3,i=>jar(colors[i]),56),star,'盐和糖混在一起啦！'],
 ['苹果',trio(()=>fruit),fruit,'苹果滚了一地！'],
 ['蛋糕',[[cake,0,0]],puff,'奶油沾到胡子啦！'],
 ['牛奶杯',[[cup,0,0]],puff,'牛奶洒啦！'],
 ['鸡蛋',trio(()=>egg),egg,'啪嗒！荷包蛋！'],
 ['饼干',trio(()=>cookie),cookie,'饼干屑飞起来啦！'],
 ['小鱼',[[fish,0,0]],fish,'喵！偷走一条鱼！'],
 ['橙子',trio(()=>dot(0,0,31,ginger)),star,'橙汁喷泉！']
],[
 ['彩铅',stack(6,i=>pencil(colors[i]),24),star,'彩铅滚下去啦！'],
 ['颜料罐',stack(3,i=>jar(colors[i+3]),56),puff,'颜料大爆炸！'],
 ['花花画',[[frame,0,0]],flower,'给花花盖个爪印！'],
 ['调色盘',[[palette,0,0]],star,'踩进彩虹里啦！'],
 ['画纸',stack(3,()=>at(0,0,sheet,1.6),29),sheet,'纸片下雪啦！'],
 ['小花',trio(()=>at(0,0,flower,1.4)),flower,'花瓣满天飞！'],
 ['印章',[[jar(rose),0,0]],heart,'到处都是猫爪印！'],
 ['彩色积木',trio(i=>cube(i+2)),star,'积木也要画画！']
],[
 ['小闹钟',[[clock,0,0]],star,'叮铃铃！不许睡觉！'],
 ['月亮灯',[[moon,0,0]],star,'月亮掉下来啦！'],
 ['枕头',[[cushion,0,0]],puff,'枕头大战！'],
 ['睡觉熊',[[bear,0,0]],heart,'小熊被吵醒啦！'],
 ['袜子',stack(2,i=>sock(colors[i+2]),54),heart,'袜子又不成对啦！'],
 ['小鼓',[[drum,0,0]],star,'咚咚咚！半夜开派对！'],
 ['拖鞋',stack(2,()=>slippers,51),puff,'拖鞋飞走啦！'],
 ['小火车',[[train,0,0]],puff,'呜呜！火车翻车啦！']
]]

const wheel=x=>dot(x,30,16)+dot(x,30,7,milk)
const hoop=(c,r=49)=>dot(0,0,r,c)+dot(0,0,20,milk)
const gem=c=>path('M-55-14L-30-43H30L55-14L0 51Z',c)+path('M-55-14H55M-29-42L0 51L29-42')
const stripe=c=>box(-46,-42,92,91,c,16)+box(-53,-46,106,27,c)+box(-10,-46,20,95,milk)
const rocket=path('M-21 10L-42 44L0 34L42 44L21 10',rose)+path('M-21 33Q-39-18 0-62Q39-18 21 33Z',milk)+dot(0,-8,15,lake)+path('M-13 34Q-13 53 0 66Q13 53 13 34',ginger)
const ringed=dot(0,0,42,lilac)+line('M-42-6Q-97 44 0 10T41-23',honey,12)
const extras=[
 [
 ['小汽车',box(-36,-33,67,47,lake,19)+box(-58,-6,116,39,rose,17)+wheel(-34)+wheel(34),'小汽车漂移啦！'],
 ['礼物盒',stripe(mint)+at(0,-48,heart,1.6),'礼物拆开啦！'],
 ['机器人',box(-29,-1,58,51,ginger)+box(-47,-53,94,62,lake,18)+eyes(21,-26,9)+at(0,28,heart),'哔哔！机器人晕啦！'],
 ['彩虹圈',hoop(rose)+path('M0-21V-48M0 21V48M21 0H48M-21 0H-48'),'滚个大圈圈！'],
 ['小皮球',dot(0,0,48,honey)+path('M-48 0Q0-42 48 0Q0 42-48 0',lake),'弹弹弹！'],
 ['小鼓槌',box(-7,-23,14,84,ginger)+dot(0,-25,29,rose),'咚！敲到地板啦！'],
 ['纸飞机',path('M-63-31L62-5L-35 46L-20 8Z',milk)+path('M-20 8L62-5L-34 26',lake),'起飞啦！']
 ],[
 ['甜甜圈',hoop(rose)+many(8,i=>at(0,0,box(-6,-39,12,5,colors[i%6],2),1,i*45)),'糖针撒了一地！'],
 ['面包',path('M-40 48V-4Q-72-52 0-52Q72-52 40-4V48Z',ginger)+box(-31,-32,62,69,milk,13),'面包飞啦！'],
 ['冰淇淋',path('M-36-5H36L0 63Z',ginger)+dot(0,-27,39,rose)+dot(0,-60,12,honey),'冰淇淋融化啦！'],
 ['西瓜',path('M-62-24H62C58 66-58 66-62-24',mint)+path('M-51-24H51C46 48-46 48-51-24',rose)+many(3,i=>dot(i*23-23,-5,3)),'西瓜汁喷出来啦！'],
 ['煎锅',box(-7,4,14,60,ginger)+dot(0,-14,44,'#8b94ac')+at(0,-14,egg,.8),'叮当！锅也翻了！'],
 ['胡萝卜',path('M-32-22Q0-43 32-22L0 62Z',ginger)+path('M0-24Q-58-74-7-52Q6-80 18-51Q58-62 0-24',mint),'胡萝卜打滚！'],
 ['布丁',oval(0,36,60,13,milk)+path('M-46 32L-31-32H31L46 32Z',honey)+oval(0,-32,32,10,'#d87c43'),'布丁抖一抖！']
 ],[
 ['画笔',box(-9,-6,18,76,ginger)+path('M-17-6Q-43-36 4-66Q0-44 20-34Q31-20 17-6Z',rose),'刷出一片粉红！'],
 ['胶带',hoop(lake)+box(22,21,46,21,lake),'胶带粘爪子啦！'],
 ['颜料管',box(-23,-52,46,85,milk)+box(-24,-28,48,43,lilac)+box(-14,33,28,20,mint),'挤出紫葡萄！'],
 ['橡皮',box(-57,-29,114,58,rose,13)+box(-25,-30,63,60,lake)+at(5,0,star),'擦掉啦！'],
 ['风车',box(-5,0,10,67,ginger)+many(4,i=>at(0,0,path('M0 0L-52-42H0Z',colors[i]),1,i*90))+dot(0,0,10,milk),'风车转呀转！'],
 ['水晶',gem(lake),'水晶碎成星星啦！'],
 ['折纸船',path('M-60 0H60L33 37H-33Z',rose)+path('M-35 0L0-52L35 0Z',milk),'小船翻啦！']
 ],[
 ['小火箭',rocket,'火箭发射！'],
 ['土星',ringed,'土星转圈圈！'],
 ['星星枕',at(0,0,star,3.4),'星星掉下来啦！'],
 ['太空蛋',oval(0,0,40,52,milk)+oval(0,-5,36,24,lake)+eyes(15,-5,6),'太空蛋裂开啦！'],
 ['飞碟',dot(0,-7,34,lake)+oval(0,12,62,20,lilac)+many(4,i=>dot(i*25-37,11,6,honey)),'飞碟失控啦！'],
 ['能量石',gem(rose),'能量爆发！'],
 ['外星人',line('M0-24V-55',cocoa,6)+dot(0,-55,10,honey)+oval(0,0,55,41,mint)+eyes(24,-5,11)+path('M-9 14Q0 26 9 14'),'外星人也来捣蛋！']
 ]
]
extras.forEach((list,r)=>list.forEach(([name,art,msg],i)=>{
 collections[r].push([name,[[art,0,0]],[heart,star,flower,puff][i%4],msg])
}))
