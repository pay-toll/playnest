"use strict";

// Three areas, each with 12 display pieces, 30 work surface slots and 12 items underneath.
function registerWorkshop({id,slug,name,zones,colors,trim,wall,display,small,loose,base,location}){
  const [wood,accent,light,mat]=colors
  const devices=[['数码',52,92],['电源',78,93],['照明',79,94]]
  const groups=[['陈列',display],['小件',small],['随手物品',loose],['平放物品',base],
    ['设备',devices]]
  const orders=[],guide=[]
  for(const [title,items] of groups){
    const kinds=[]
    for(const [label,...images] of items){
      kinds.push(orders.length)
      orders.push([label,items===devices?4:6,images])
    }
    guide.push([title,kinds])
  }
  const queue=[6,12,0,25,26,27,7,13,1,8,14,2,9,15,3,10,16,4,11,17,5,18,19,20,21,22,23,24]
  const tiles=[],counts=orders.map(()=>0)
  function put(zone,kind,x,y,size,angle,pose,above){
    const images=orders[kind][2]
    const index=counts[kind]++
    // One real phone, battery and flashlight, each in a different area.
    const device=kind-25
    const image=device<0?images[index%images.length]:images[zone===device&&index===zone?0:1]
    const tile={zone,kind,image,x,y,size,angle,pose,above}
    tiles.push(tile)
    return tile
  }
  // The first area has a long counter. The others have side racks or a central island.
  function floorPlan(zone){
    if(!zone)return {racks:[[0,600]],left:0,top:202,cols:6}
    if(zone===2)return {racks:[[0,100],[500,100]],left:100,top:16,cols:4}
    return {racks:[[id%2?0:400,200]],left:id%2?200:0,top:16,cols:4}
  }
  // Four of a kind in its home area and two in the next. Each row has 12 items.
  const stock=[0,1,4,0,5,1,1,5,0,1,0,4]
  function stockAt(zone,i){return (stock[i%12]+zone*2)%6}
  // Fixed permutations keep the same stacks across replays. Devices are always exposed.
  for(let zone=0;zone<3;zone++){
    const phase=id+zone*3
    const {racks,left,top,cols}=floorPlan(zone)
    for(let i=0;i<12;i++){
      const kind=([0,1,4,0,5,2,1,3,0,5,2,1][i]+zone*2)%6
      const x=zone?racks[i%racks.length][0]+50+(racks.length===1?100*(i%2):0):55+i%6*98
      const y=zone?61+Math.floor(i/2)*88:63+Math.floor(i/6)*90
      put(zone,kind,x,y,88,0,'upright')
    }
    const singles=Array.from({length:12},(_,i)=>12+stockAt(zone,i*5+id))
    singles.push(18,18,25,26,27,25+zone)
    let pair=0,solo=0
    for(let i=0;i<30;i++){
      const floor=i>=24,col=floor?i-24:i%cols,row=Math.floor(i/cols)
      const x=(floor?0:left)+55+col*98+[0,6,-4,2,-6,4][(i*5+phase+row)%6]
      const y=(floor?600:top+46+row*(zone?86:81))+[0,-4,3,-3,4,-5][(i+phase+row)%6]
      const angle=[-22,9,-13,24,4,-8,17][(i*3+phase)%7]
      if(!floor && (col+row+phase+Math.floor(row/2))%2===0){
        const dx=col<cols/2?1:-1
        const cover=put(zone,6+stockAt(zone,pair*7+id),x-7*dx,y-9,76,angle,'flat')
        put(zone,19+stockAt(zone,pair+phase),x+12*dx,y+10,94,dx*17,'paper',cover)
        pair++
      }else{
        put(zone,singles[(solo++*5+phase)%18],x,y,88,angle,'flat')
      }
    }
  }
  tiles.sort((a,b)=>queue.indexOf(a.kind)-queue.indexOf(b.kind))
  const layout=tiles.map(({above,...t})=>({...t,cover:above?[tiles.indexOf(above)]:[]}))
  const find=image=>layout.findIndex(t=>t.image===image)
  function backdrop(zone){
    const {racks,left,top,cols}=floorPlan(zone)
    const floor=r(0,0,600,650,0,light)+r(6,552,588,96,19,accent)+r(13,558,574,84,14,light,2)
    const rack=(zone?'':wall(zone))+racks.map(([x,w])=>
      (zone?r(x,13,w,535,6,wood)+r(x+6,17,w-12,522,2,light)+g('translate('+(x+6)+' 18) scale('+((w-12)/600)+' .8)',wall(zone)):'')+
      rep(zone?6:2,i=>r(x,zone?99+i*88:101+i*90,w,10,3,wood))+
      (!zone?rep(2,i=>r(194+i*196,18,8,174,2,wood)):'')
    ).join('')+r(0,0,600,18,3,accent)+trim
    const width=cols*100
    const table=g('translate('+left+' '+top+')',
      r(4,10,width-8,544-top,12,wood)+r(1,0,width-2,540-top,16,light)+
      rep(zone+1,i=>r(8+i*(width-12)/(zone+1),6,(width-12)/(zone+1)-5,528-top,14,mat,2))+
      r(width/2-25,541-top,50,7,3,accent,1))
    return svg(floor+rack+table,'0 0 600 650')
  }
  registerLevel({
    id,slug,saveId:slug+'-v1',name,chapter:'困难',zones,height:650,workshop:true,
    subtitle:'三个区域 · 162 件 · 约 10–15 分钟',
    cover:[display[0][1],small[0][1],light],orders,groups:guide,backdrop,
    get singleZone(){return window.innerHeight<=540},
    tint:orders.filter(([,n,images])=>n===6&&images.length===1&&![6,7,9,11,28,29,34,35,39,128,131,149,150,151,152,175,193,217].includes(images[0])).flatMap(o=>o[2]),
    deal:()=>({tiles:layout,queue,moves:[],zone:0,scaleVersion:2,code:digitCode()}),
    puzzles:[
      {name:'手机',ids:[find(52),find(78)],tool:'magnet',tip:'连续收取手机和电池，先拿哪件都可以。'},
      {name:'手电筒',ids:[find(78),find(79)],tool:'force',location,
        badge:lit=>r(4,10,92,80,8,wood)+r(11,17,78,66,5,lit?light:ink)+
          (lit?r(24,38,52,34,6,tan)+r(22,34,56,14,4,yellow)+r(45,44,10,13,2,cream):''),
        tip:'连续收取手电筒和电池，照亮'+location+'。',done:'在'+location+'发现了一个木盒。'}
    ],
    help:'连续收取手机和电池，或手电筒和电池，点击对应按钮领取奖励。两份奖励都领取后可得百宝袋。<br>'
  })
}
