// All props use 60 drawing units per floor tile.
function picture(name,w=1,h=1){
  const cream='#fff0cc',ink='#282344',wood='#c58070',blue='#83d9ed'
  const box=(x,y,a,b,c,r=6)=>"<rect x='"+x+"' y='"+y+"' width='"+a+"' height='"+b+"' rx='"+r+"' fill='"+c+"'/>"
  const dot=(x,y,r,c)=>"<circle cx='"+x+"' cy='"+y+"' r='"+r+"' fill='"+c+"'/>"
  const path=(d,c='none')=>"<path d='"+d+"' fill='"+c+"'/>"
  const label=(x,y,s)=>`<text x="${x}" y="${y}" font-size="13" font-weight="900" fill="${cream}" stroke-width=".7">${s}</text>`
  const counter=box(2,9,56,48,wood)+box(2,5,56,43,'#efb992')
  const eyes=dot(23,25,1.3,ink)+dot(37,25,1.3,ink)
  const bowl=path('M9 29H51Q48 53 30 52Q12 53 9 29Z','#ee7772')+path('M14 39H46',cream)
  const desk=box(2,9,116,48,wood)+box(2,4,116,44,'#e8ac85')+box(20,0,60,32,ink)+box(31,36,45,9,'#ada5d4',3)+dot(91,37,5,cream)
  const props={
    bed:box(2,3,116,114,'#af6d66',14)+box(8,11,104,97,'#f9ca98',12)+box(13,15,44,33,cream,10)+box(62,15,44,33,cream,10)+dot(84,33,22,'#492e4a')+dot(84,36,16,'#ffc29b')+path('M66 32Q72 3 101 26L102 36Q89 34 81 24Q77 32 66 32','#492e4a')+path('M73 36q3 4 6 0m9 0q3 4 6 0')+box(6,49,108,62,'#8882df',12)+box(5,47,110,15,'#c5beff')+path('M41 70a15 15 0 1 0 13 24Q33 94 41 70M78 76l4 7 8 2-7 5 1 8-6-5-8 4 3-8-6-6 8-1Z','#ffe39d')+label(36,31,'z Z'),
    pc:desk+box(24,4,52,24,blue,3)+path('M46 9l11 7-11 7Z',cream)+dot(107,19,6,'#fd8181'),
    off:desk+dot(49,17,2,'#7c7a97'),
    sofa:box(2,7,116,50,'#36737e',14)+box(13,16,94,32,'#76b6b6',10)+box(6,2,108,20,'#91c9c3',10)+box(1,17,17,34,'#5a9da5')+box(102,17,17,34,'#5a9da5')+path('M60 23V47')+path('M20 25l21-7 7 20-21 6Z','#efaf81'),
    hero:box(15,43,13,13,ink)+box(32,43,13,13,ink)+box(12,27,36,22,blue,10)+path('M30 35v12M20 40h-7m27 0h7')+box(10,3,40,33,'#ffc29a',15)+path('M9 23Q1 3 20 3L17-3Q55-4 51 23L41 14L29 18L32 12Q19 14 9 23','#493652')+eyes+path('M28 30h4'),
    cat:path('M41 45Q61 40 50 21','none').replace('<path','<path stroke-width="8" stroke="#493453"')+box(12,26,35,27,cream,13)+path('M10 21L9 3L22 12Q30 9 38 12L50 3L49 23Q53 40 30 40Q6 40 10 21Z',cream)+path('M12 21L23 16L30 25L37 16L48 21Q45 35 30 34Q15 35 12 21','#725574')+dot(21,24,3,blue)+dot(39,24,3,blue)+path('M28 30h4M20 48v4m16-4v4'),
    food:dot(23,28,7,wood)+dot(36,27,7,wood)+dot(30,22,6,wood)+bowl+dot(30,40,5,cream),
    brick:box(9,24,42,23,'#ec6051',4)+box(9,17,42,16,'#ff9b70',4)+box(14,13,12,11,'#ffcd7e',4)+box(34,13,12,11,'#ffcd7e',4),
    ball:dot(30,31,18,'#ff877e')+path('M17 19Q30 24 42 44M14 39Q35 41 37 15',cream)+dot(23,21,4,cream),
    cup:box(3,15,54,39,wood)+box(3,10,54,36,'#f5b78c')+dot(42,26,8,cream)+box(15,12,24,27,cream)+box(16,13,22,8,'#855265'),
    safe:box(3,15,54,39,wood)+box(3,10,54,36,'#f5b78c'),
    board:path('M4 20l48-6 4 27-48 6Z','#d99971')+path('M31 17l-6 11 10 2-7 14M12 28h2m32 4h2'),
    duck:dot(36,22,12,'#ffd452')+path('M44 21l12 5-12 3Z','#fa8853')+path('M46 31Q54 49 30 50Q9 49 8 27Q20 35 28 29','#ffd452')+dot(39,19,1.5,ink),
    kettle:counter+dot(41,26,12,ink)+path('M19 16H37L43 40H13L16 27L6 17L18 21Z',blue)+box(18,10,20,7,cream)+dot(29,32,3,cream),
    noodles:counter+path('M15 28q4-16 11-6q7-11 11 0q9-3 9 8Z','#ffdb75')+path('M32 26L46 5M39 26L53 8')+bowl,
    bin:box(12,17,36,37,'#81b8b1')+box(8,12,44,10,'#bce3ce')+path('M24 11v-5h12v5M24 30v15m12-15v15'),
    plant:box(14,31,32,23,wood)+path('M31 37Q6 38 5 15Q21 10 28 29Q18 8 35 2Q46 12 35 28Q41 12 56 17Q54 37 31 37','#70c7a9'),
    window:box(2,2,116,54,'#a5a2dc')+box(8,7,104,43,'#293870')+path('M35 12a15 15 0 1 0 12 25Q27 34 35 12','#ffe49e')+path('M59 6v45M76 18h6m-3-3v6m16 13h5m-3-3v6')
  }
  return `<svg viewBox="0 0 ${60*w} ${60*h}" stroke="${ink}" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${props[name]}</svg>`
}
