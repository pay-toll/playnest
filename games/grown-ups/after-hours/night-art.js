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
    closet:box(3,1,54,56,'#965a60',5)+box(6,4,24,48,'#d19478',3)+box(30,4,24,48,'#e9aa83',3)+
      path('M12 13h12m-12 5h12m12-5h12m-12 5h12')+dot(24,33,3,'#ffe38c')+dot(36,33,3,'#ffe38c'),
    cooler:box(9,21,42,36,'#95c8de')+box(15,2,30,22,'#7cdeef',8)+box(16,30,28,21,ink,3)+
      path('M24 35h12l-2 12h-8Z',cream)+dot(22,27,2,'#ff8877')+dot(38,27,2,blue)+path('M22 9h14'),

    delivery:box(4,1,52,57,'#874f58',3)+box(10,6,40,49,'#cc8166',2)+box(17,10,25,14,'#ffdf96',3)+dot(43,32,3,cream)+path('M10 55L13 35H35L38 55Z','#ffb141')+path('M18 36v-4a6 6 0 0 1 12 0v4M20 44l4 4 7-7'),
    feeder:box(10,3,40,39,'#b5adf9',10)+box(15,9,30,12,ink)+path('M21 15h4m5 0h9',blue)+box(20,29,20,13,ink)+bowl+dot(30,47,3,cream),
    stash:box(4,3,52,54,'#ac655c',5)+box(8,7,44,45,'#edb179',4)+box(15,11,30,12,ink,3)+path('M20 17h2m5 0h2m5 0h2m5 0h1')+dot(30,40,6,cream)+dot(20,34,2,cream)+dot(28,30,2,cream)+dot(37,31,2,cream),
    kibble:path('M12 5H48L45 15Q55 35 50 54H10Q5 35 15 15Z','#f59a68')+path('M13 14H47')+dot(30,38,9,cream)+dot(18,29,3,cream)+dot(29,24,3,cream)+dot(41,28,3,cream),
    bathroom:box(3,2,114,56,'#51668f')+box(9,6,102,49,'#93d8dd',3)+path('M60 7v47M50 31v10m20-10v10')+box(40,8,40,18,'#314366',4)+label(48,22,'WC')+box(19,49,82,9,'#dca497',4),
    door:box(4,1,52,57,'#874f58',3)+box(10,6,40,49,'#cc8166',2)+box(17,10,25,14,'#805577',3)+dot(43,32,3,cream),
    phone:box(14,4,32,52,ink,7)+box(17,8,26,42,'#62dabb',4)+path('M23 18h26v17H34l-8 6v-6h-3Z',cream)+path('M29 26h1m5 0h1m5 0h1')+dot(30,53,1,cream),
    fridge:box(6,1,48,57,'#81b0d4')+box(6,1,48,22,'#bbe7f4')+path('M14 10v6m0 14v14')+path('M27 33l15-3 3 15-15 3Z','#ffda7d')+dot(35,32,3,'#f37273'),
    bag:path('M11 53L14 20H46L49 53Z','#ffa732')+path('M21 20v-5a9 9 0 0 1 18 0v5M21 35l6 6 12-13'),

    bed:box(2,3,116,114,'#af6d66',14)+box(8,11,104,97,'#f9ca98',12)+box(13,15,44,33,cream,10)+box(62,15,44,33,cream,10)+ '<g class="sleeper">'+dot(84,33,22,'#492e4a')+dot(84,36,16,'#ffc29b')+path('M66 32Q72 3 101 26L102 36Q89 34 81 24Q77 32 66 32','#492e4a')+path('M73 36q3 4 6 0m9 0q3 4 6 0')+'</g>'+box(6,49,108,62,'#8882df',12)+box(5,47,110,15,'#c5beff')+path('M41 70a15 15 0 1 0 13 24Q33 94 41 70M78 76l4 7 8 2-7 5 1 8-6-5-8 4 3-8-6-6 8-1Z','#ffe39d')+ '<g class="sleeper">'+label(36,31,'z Z')+'</g>',
    pc:desk+box(24,4,52,24,blue,3)+path('M46 9l11 7-11 7Z',cream)+dot(107,19,6,'#fd8181'),
    off:desk+dot(49,17,2,'#7c7a97'),
    sofa:box(2,7,116,50,'#36737e',14)+box(13,16,94,32,'#76b6b6',10)+box(6,2,108,20,'#91c9c3',10)+box(1,17,17,34,'#5a9da5')+box(102,17,17,34,'#5a9da5')+path('M60 23V47')+path('M20 25l21-7 7 20-21 6Z','#efaf81'),
    sneak:path('M16 41L10 50L16 56H23L17 51L25 45M26 44L38 41L39 50L46 48L43 38L30 34',ink)+
      path('M10 43Q11 24 28 22L36 36L27 47Z','#70efce')+
      path('M21 31L11 29L7 36L2 34L6 24L22 24M28 32L40 36L49 30L53 34L42 43L25 38','#70efce')+
      dot(52,30,4,'#ffcd9b')+box(17,5,35,28,'#ffc29a',13)+
      path('M17 24Q8 10 22 6L16 1Q51-4 53 17L43 11L33 15L34 10Q24 12 17 24','#493652')+
      path('M32 19l5-1m6 0 5 1M41 28h3')+dot(36,22,1,ink)+dot(47,22,1,ink)+
      path('M5 43H1M9 17L4 14M30 54L33 51'),
    sleeping:box(10,3,40,33,'#ffc29a',15)+path('M9 23Q1 3 20 3L17-3Q55-4 51 23L41 14L29 18L32 12Q19 14 9 23','#493652')+path('M18 24q4 5 9 0m7 0q4 5 9 0M28 31h4'),
    hero:box(15,43,13,13,ink)+box(32,43,13,13,ink)+box(12,27,36,22,blue,10)+path('M30 35v12M20 40h-7m27 0h7')+box(10,3,40,33,'#ffc29a',15)+path('M9 23Q1 3 20 3L17-3Q55-4 51 23L41 14L29 18L32 12Q19 14 9 23','#493652')+eyes+path('M28 30h4'),
    cat:path('M41 45Q61 40 50 21','none').replace('<path','<path stroke-width="8" stroke="#493453"')+box(12,26,35,27,cream,13)+path('M20 48v4m16-4v4')+'<g class="catHead">'+path('M10 21L9 3L22 12Q30 9 38 12L50 3L49 23Q53 40 30 40Q6 40 10 21Z',cream)+path('M12 21L23 16L30 25L37 16L48 21Q45 35 30 34Q15 35 12 21','#725574')+'<g class="catEyes">'+dot(21,24,3,blue)+dot(39,24,3,blue)+'</g><g class="happyEyes">'+path('M17 25q4 5 8 0m10 0q4 5 8 0').replace('<path','<path stroke="#fff1d2"')+'</g>'+path('M28 30h4')+'</g><g class="dish">'+dot(24,43,5,wood)+dot(33,41,5,wood)+dot(40,44,4,wood)+path('M12 43H48Q47 57 30 57Q13 57 12 43Z','#fa8e70')+dot(30,50,3,cream)+'</g>',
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
  if(name==='remote')return picture('phone')
  return `<svg viewBox="0 0 ${60*w} ${60*h}" stroke="${ink}" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${props[name]}</svg>`
}
