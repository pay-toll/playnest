function kitten(dark){
  const fur=dark?'#474366':'#fff9e9',ink=dark?'#201d40':'#653d46'
  const eye=dark?'#fff4b0':'#503543'
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <ellipse cx="50" cy="89" rx="39" ry="7" fill="#30193a33" stroke="none"/>
  <path d="M74 85Q100 85 92 59Q89 52 83 57L78 72" fill="${fur}"/>
  <path d="M24 61Q8 99 39 91L48 86Q61 95 78 89L74 56Z" fill="${fur}"/>
  <path d="M25 69Q48 83 76 69L76 58H25Z" fill="${dark?'#75ede7':'#fb7370'}"/>
  <circle cx="50" cy="76" r="7" fill="#ffdc66" stroke-width="3"/>
  <path d="M12 36 14 9Q16 3 35 20Q50 16 65 20Q86 2 87 10L88 36C110 85-9 85 12 36Z" fill="${fur}"/>
  <path d="M19 29l1-12 10 8m51 4-1-12-10 8" fill="#fb9b9e" stroke="none"/>
  <g fill="${eye}" stroke="none"><ellipse cx="33" cy="43" rx="5" ry="7"/><ellipse cx="67" cy="43" rx="5" ry="7"/></g>
  <path d="M46 48h8l-4 4-4-4m4 4q-4 7-9 2m9-2q4 7 9 2" stroke="${eye}" fill="none" stroke-width="3"/>
  <path d="M19 53h7m48 0h7" stroke="#fd9c9f" stroke-width="6"/>
  ${dark?'<path fill="#ffe77f" stroke="none" d="M51 23a8 8 0 1 0 8 9Q49 33 51 23"/>':'<path fill="#ffa453" stroke="none" d="M50 21l3 5 6 1-5 4 1 6-5-3-6 3 2-6-5-4 6-1Z"/>'}
  </svg>`
}
function cottage(dark){
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
  <g stroke="${dark?'#282449':'#804341'}" stroke-width="4" stroke-linejoin="round">
  <rect x="15" y="39" width="70" height="50" rx="10" fill="${dark?'#b3abfa':'#fff4c7'}"/>
  <path d="M8 43 44 11Q50 6 56 11L92 43Q97 56 83 55L50 29 17 55Q3 56 8 43Z" fill="${dark?'#8174cf':'#f07363'}"/>
  <path d="M32 88V70a18 18 0 0 1 36 0v18Z" fill="${dark?'#40376a':'#ac6252'}"/>
  <path stroke="none" fill="#fff2a0" d="M50 68c-13-13-18 3 0 12 18-9 13-25 0-12"/>
  </g></svg>`
}
function hedge(dark,n){
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 90Q4 87 10 61Q-1 37 23 31Q26 11 43 17Q63 2 76 26Q98 26 91 52Q106 83 80 90Z" stroke-width="4" stroke="${dark?'#32305e':'#527458'}" fill="${dark?'#786eb8':'#81bb72'}"/>
  <path d="M20 47Q19 34 33 39Q37 24 48 30Q64 17 70 36" fill="none" stroke="${dark?'#a29bdd':'#bbdf8b'}" stroke-width="9" stroke-linecap="round"/>
  <path d="M20 67q12 16 29 8t34-8" stroke="${dark?'#514689':'#559463'}" stroke-width="9" stroke-linecap="round" fill="none"/>
  ${n%3===0?'<path fill="#ffeab4" d="M50 42q8-19 13 0 22-2 7 12 9 21-14 8-18 13-13-6-20-12 7-14"/><circle cx="56" cy="51" r="6" fill="#f6a653"/>':''}</svg>`
}

function reunionArt(){
  const pair=[false,true].map((dark,i)=>kitten(dark).replace('<svg ', '<svg x="'+(i?202:15)+'" y="43" width="182" height="182" ')).join('')
  return '<svg class="reunion" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><rect width="400" height="240" fill="#ffd78c"/><path fill="#413b79" d="M200 0h200v240H200Z"/><circle cx="49" cy="45" r="27" fill="#fff6bb"/><path fill="#fff0a2" d="M362 14a30 30 0 1 0 17 47q-36-7-17-47M272 7l5 13 13 4-13 5-5 13-4-13-13-5 13-4M227 34l3 9 10 4-10 3-3 10-3-10-10-3 10-4"/><path fill="#ffedbf" d="M0 186Q96 162 200 196v44H0Z"/><path fill="#7970ae" d="M200 196Q336 168 400 195v45H200Z"/><path fill="#f97680" stroke="#fff1de" stroke-width="4" d="M200 56c-37-43-75 4 0 44 75-40 37-87 0-44Z"/>'+pair+'</svg>'
}
