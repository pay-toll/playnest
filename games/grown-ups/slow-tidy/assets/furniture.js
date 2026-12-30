function furniture(n, palette){
 const wall=['#ffe7bf','#fbd9c8','#dfedce'][(n+palette)%3]
 let bg=r(-2,-2,604,504,0,wall,0)+rep(16,i=>r(i*40,0,13,395,0,'#ffffff35',0))+r(-2,365,604,140,0,'#e6ac78')+rep(5,i=>p('M0 '+(390+i*28)+'h600','none',1.3))
 const books=rep(9,i=>r(27+i*14,62+i%3*9,14,110,3,[pink,blue,yellow][i%3],2))
 const windowArt=r(145,-30,310,206,9,cream)+r(160,-18,280,177,3,'#b9e3ea')+e(356,47,28,28,'#fff7b0',0)+p('M160 130Q235 50 343 119Q410 75 440 105V159H160Z','#a5d4a2',0)+r(294,-10,12,169,0,cream,2)+r(160,74,280,10,0,cream,2)
 let scene=[
 r(8,12,584,453,9,'#c68d58')+rep(2,i=>r(25,32+213*i,550,196,6,'#9e6648')+r(31,38+213*i,538,183,5,'#dba36e',0)+r(10,221+213*i,580,22,5,'#f4c38b'))+books+g('translate(406 221)',books),
 windowArt+r(50,115,500,311,46,'#7cad97')+r(60,100,235,210,38,'#add6b1')+r(305,100,235,210,38,'#add6b1')+r(30,271,540,122,36,'#9dccb1')+r(10,205,78,210,32,'#89bf9a')+r(512,205,78,210,32,'#89bf9a')+e(300,467,285,49,'#f8d496'),
 windowArt+r(25,179,550,247,12,'#cc8b62')+r(9,167,582,37,8,'#ffda9a')+rep(3,i=>r(38+178*i,220,169,169,7,'#efba84')+r(94+178*i,243,57,13,6,cream))+books+g('translate(503 104) scale(1.6)',leaf)+r(465,90,82,75,12,pink)+r(450,75,110,22,8,cream)
 ][n]
 return svg(bg+scene,'0 0 600 500').replace('<svg','<svg preserveAspectRatio="none"')
}
