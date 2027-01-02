const rooms=['客厅','厨房','画室','卧室']
const counters=[
 '',
 box(-212,-95,424,151,'#75cfc5',18)+many(4,i=>box(-201+i*102,-70,96,115,'#aff0d9',10)+dot(-154+i*102,-45,7,honey))+box(-227,-108,454,34,milk),
 many(2,i=>box(i?170:-198,-84,28,153,'#d18e55'))+box(-205,-72,410,45,'#efb775')+box(-228,-102,456,35,'#ffdc99')+many(6,i=>flat(dot(-155+i*62,-85,8,colors[i]))),
 box(-217,-140,434,200,'#b38bd9',42)+box(-211,-104,422,112,milk,34)+box(-222,-43,444,96,'#92b7ef',26)+box(-224,-54,448,37,'#d2eafa',18)+many(7,i=>at(-183+61*i,15,star))
]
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
const collections=[null,[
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
function scatter(index,turn){
 const [,parts,particle]=collections[current][index]
 const y=[124,112,61,68,34,12,0,0][index],sign=turn%2?1:-1
 const pieces=parts.map(([art],j)=>[art,sign*58*Math.sin(j*4+turn*.45),y+21*Math.sin(j*7+turn),sign*(69+j*47+turn*25)])
 const splat=current===2||current===1&&[2,3,4,7].includes(index)
 if(splat){
  const dye=current===2?colors[(index+turn)%6]:[milk,milk,honey,ginger][index-2]||ginger
  pieces.unshift([flat(oval(0,0,71,20,dye)+oval(46,19,32,13,dye)),0,y+24])
 }
 for(let j=0;j<7;j++){
  const a=turn+j*2.4
  const fleck=current===2?at(-14,-12,paw(colors[(turn+j)%6]),.84):at(0,0,particle,particle===star?.85:.48)
  pieces.push([fleck,Math.sin(a)*73,y-15+Math.cos(a)*57,j*43])
 }
 return pieces
}
