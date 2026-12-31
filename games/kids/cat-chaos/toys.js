const book=i=>box(-14,-43,28,86,colors[i],4)+box(-14,-28,28,10,milk,1)+line('M-7 30h14',milk,5)
const cube=i=>box(-24,-24,48,48,colors[i],7)+line('M-17 8V-16H8','#ffffff88',4)+at(0,0,[heart,star,dot(0,0,10,milk),path('M0-13L12 9H-12Z',milk),heart,star][i],.75)
const bear=dot(-37,-41,18,'#d89359')+dot(37,-41,18,'#d89359')+oval(0,33,39,35,'#d89359')+oval(0,39,22,24,'#ffdeb1')+many(2,i=>oval(i?35:-35,53,18,17,'#e9a868')+oval(i?42:-42,19,13,18,'#e9a868'))+oval(0,-15,52,44,'#edac6a')+flat(oval(0,0,21,16,milk))+eyes(23,-17,5)+oval(0,-6,6,4)+path('M0-2q-5 10-10 4M0-2q5 10 10 4')+at(0,30,heart)
const cushion=path('M-52-23Q-75-73-25-52Q0-58 25-52Q75-73 52-23Q58 0 52 23Q75 73 25 52Q0 58-25 52Q-75 73-52 23Q-58 0-52-23Z',rose)+at(0,0,flower,1.54)
const duck=path('M-29-3C-72-43-11-81 11-40Q21-22 9-9Q34 2 52-16Q69 46 0 46Q-66 46-29-3Z',honey)+path('M-41-31Q-76-29-49-14L-34-18Z',ginger)+dot(-23,-33,4)+flat(oval(-19,-21,8,5,rose))+path('M0 15Q13-1 36 10Q24 39 0 15',ginger)
const ball=dot(0,0,48,lilac)+line('M-41-17Q-7-20 33 26M-43-4Q-8-5 22 36M-41 11Q-12 12 8 41M-26-27Q-4-25 15-40M-7-21Q13-23 26-32M5-14Q22-14 36-21M17-6Q26-7 42-10M31 3L43 2','#7e569b',5)
const tissue=box(-64,-28,128,78,lake,13)+box(-64,-37,128,26,'#b9eef4')+oval(0,-24,37,6,'#4299ac')+at(0,19,heart,1.3)
const sheet=path('M-23 21Q-14 0-31-25Q-11-15 1-27Q15-13 31-20Q19 0 25 23Q-8 17-23 21Z','white')
const plant=path('M0 0Q-81-10-62-59Q-26-61 0 0Q-30-93 5-97Q40-75 0 0Q31-79 63-58Q79-20 0 0','#7cc674')+at(5,-81,flower,1.16)
const pot=path('M-44-2H44L33 53H-33Z','#f28b5d')+box(-51,-8,102,18,'#ffb57f')+at(0,31,paw(milk),.75).replace('translate(0 31)','translate(-15 18)')
const puff=flat(dot(-9,0,11,'white')+dot(10,0,12,'white')+dot(1,-9,11,'white'))
// Each toy is assembled from pieces so that a tap can scatter them separately.
function toys(small){
 const w=small?600:900,x=w/2,y=small?424:345,shelf=small?237:213
 const side=small?95:122
 return [
 ['彩色书',side,shelf-45,1,Array.from({length:5},(_,i)=>[book(i),(i-2)*29,0,0])],
 ['小花盆',w-side,shelf-54,1,[[plant,0,0],[pot,0,0]]],
 ['抱枕',x-(small?95:125),y-78,small?.86:1,[[cushion,0,0,-12]]],
 ['小熊',x+(small?95:125),y-81,small?.87:1,[[bear,0,0,9]]],
 ['积木',side,small?551:420,small?1:1.08,Array.from({length:6},(_,i)=>[cube(i),[-49,0,49,-24,24,0][i],[49,49,49,0,0,-49][i]])],
 ['纸巾',w-side,small?537:423,1,[[tissue,0,0],[sheet,0,-47]]],
 ['毛线球',x-(small?138:193),small?710:545,1,[[ball,0,0]]],
 ['小黄鸭',x+(small?138:193),small?710:545,1,[[duck,0,0]]]
 ]
}
function mess(i,turn){
 const flip=turn%2?1:-1
 const pile=[
  ()=>Array.from({length:5},(_,j)=>[book(j),flip*(j-2)*29,103+(j%2)*42,72+18*j]),
  ()=>[[pot,19,110,73*flip],[plant,-44,119,-62*flip],...Array.from({length:10},(_,j)=>[dot(0,0,3+j%4,'#965638'),Math.sin(j*13)*69,142+(j%4)*7])],
  ()=>[[cushion,15*flip,64,62*flip],...Array.from({length:8},(_,j)=>[puff,Math.cos(j*4)*75,46+Math.sin(j*4)*72,j*25])],
  ()=>[[bear,10*flip,75,108*flip],...[0,1,2].map(j=>[heart,j*37-52,-20-j*16,j*20-18])],
  ()=>Array.from({length:6},(_,j)=>[cube(j),flip*(j%3-1)*59,30+Math.floor(j/3)*54-(j%2)*12,j*59*flip]),
  ()=>[[tissue,0,30,-18*flip],...Array.from({length:5},(_,j)=>[sheet,Math.sin(3*j+1)*55,-87+j*39,j*38*flip])],
  ()=>[[line('M-87 12C-33-100-106 98-20 22S-12 83 71 16','#9552ac',6),0,0],[ball,flip*51,13,114*flip]],
  ()=>[[duck,flip*29,12,-62*flip],...Array.from({length:6},(_,j)=>[oval(0,0,8+j,8+j,'#bcefff')+flat(dot(-3,-3,3,'white')),Math.cos(j*3)*54,-87+14*j])]
 ]
 return pile[i]()
}
