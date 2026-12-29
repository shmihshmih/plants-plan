// Шесть схем в единой системе координат. Подписи остаются текстом при увеличении.
const planting = (() => {
  const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('')
  const group = (x,y,content,scale=1,angle=0) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${content}</g>`
  function leaf(mint, color) {
    const edge = mint
      ? 'M0 0 Q-12 -1 -14 -15 L-11 -15 -15 -22 -12 -22 -13 -29 -10 -28 -10 -34 -8 -33 0 -45 8 -33 10 -34 10 -28 13 -29 12 -22 15 -22 11 -15 14 -15 Q12 -1 0 0'
      : 'M0 0 C-5 -3 -12 -9 -12 -17 Q-23 -20 -17 -28 Q-22 -36 -13 -37 Q-12 -46 -5 -42 Q2 -50 7 -42 Q16 -44 15 -36 Q23 -32 17 -25 Q22 -19 13 -16 Q11 -6 0 0'
    return `<path d="${edge}" fill="${color}" stroke="${mint?'#216347':'#52843c'}" stroke-width="1.2"/><path d="M0 -1V-36 M0 -13L-9 -21 M0 -19L9 -27 M0 -25L-7 -31" stroke="#e1f19b" stroke-width="1.3" opacity=".8" fill="none"/>`
  }
  function rosette(mint) {
    const colors=mint?['#33855b','#52a960','#72be6f']:['#75ad39','#98c74c','#bddf62']
    return colors.map((c,j)=>repeat(mint?4:6,i=>group(0,0,leaf(mint,c),1-j*.25,(mint?90:60)*i+39*j+12))).join('')
  }
  function sprig(mint) {
    if(!mint)return [-68,66,-37,38,-9,15].map((r,i)=>group(0,0,leaf(false,['#83b838','#95c64a','#c0de64'][i>>1]),1.45-i*.07,r)).join('')
    return '<path d="M0 0Q-5 -33 0 -75" stroke="#336644" stroke-width="4" fill="none"/>'+
      repeat(3,i=>[-1,1].map(side=>group(-2,-16-23*i,leaf(true,['#288158','#49a75f','#7bbc61'][i]),1.12-i*.2,side*(74-i*17))).join(''))
  }
  function thumb(mint){
    return '<svg viewBox="-50 -50 100 100" width="100%" height="100%" aria-hidden="true">'+rosette(mint)+'</svg>'
  }
  const label=(x,y,t,align='start',color='#244b38')=>
    `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}">${t}</text>`
  const line=(d,stroke='#346348',extra='')=>`<path d="${d}" stroke="${stroke}" stroke-width="2" fill="none" ${extra}/>`
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="#f3b551" stroke="#724427"/>`
  const soil=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="url(#earth)"/>`
  const defs=`<defs>
    <pattern id="earth" width="42" height="32" patternUnits="userSpaceOnUse">
      <rect width="42" height="32" fill="#845339"/>
      <path d="M4 10l5 -2M29 22l4 2" stroke="#a5764e" stroke-width="3" stroke-linecap="round"/>
      <circle cx="23" cy="5" r="2" fill="#633e2e"/><circle cx="9" cy="27" r="1.5" fill="#d5aa7c"/>
    </pattern>
    <linearGradient id="clay"><stop stop-color="#b25331"/><stop offset=".5" stop-color="#ef9869"/><stop offset="1" stop-color="#c7653e"/></linearGradient>
  </defs>`
  const roots=()=>repeat(7,i=>line(`M0 0Q${(i-3)*14} 21 ${(i-3)*12} ${55+(i%3)*10}m0 -17l${i%2?-9:9} 12`,'#f3d9aa'))
  function pot(mint) {
    return `<ellipse cx="198" cy="239" rx="108" ry="9" fill="#dce4d4"/>
      <path d="M112 115H284L264 229Q263 236 255 236H141Q133 236 132 229Z" fill="url(#clay)"/>
      <path d="M122 120H274L255 224H141Z" fill="url(#earth)"/>
      <rect x="106" y="106" width="184" height="17" rx="5" fill="#dc7951"/>
      <rect x="117" y="114" width="162" height="10" rx="3" fill="#77442a"/>
      ${group(198,118,roots(),1.24)}${group(198,117,sprig(mint),1.08)}
      ${repeat(3,i=>`<rect x="${159+35*i}" y="224" width="9" height="13" fill="#513725" rx="3"/>`)}
      ${label(14,32,mint?'1 куст':'1 розетка')}${line('M16 42H99L148 81')}${dot(148,81)}
      ${label(405,45,mint?'Диаметр':'Высота','end')}${label(405,67,mint?'20 см':'20–25 см','end')}
      ${mint?line('M106 102V91H290V102M290 91L318 63'):line('M297 109H309V235H297M309 109L337 77')}
      ${label(12,261,'Отверстия на дне')}${line('M179 255H198V232')}${dot(198,232)}`
  }
  function section(mint) {
    if(mint)return soil(10,124,400,138)+
      '<path d="M143 124H277L259 225H161Z" fill="#573627" stroke="#e8b584" stroke-dasharray="5 4" stroke-width="2"/>'+
      group(210,124,roots(),1.23)+group(210,124,sprig(true),1.23)+
      line('M14 124H406','#edb955','stroke-dasharray="6 4"')+
      label(14,55,'Уровень')+label(14,76,'почвы')+line('M68 84V124')+dot(68,124)+
      label(404,55,'Верх кома','end')+line('M377 65H336L267 124')+dot(267,124)+
      label(210,249,'Корни внутри кома','middle','#fff9ec')
    return soil(10,96,400,167)+
      '<path d="M100 96H310L282 144Q275 152 255 152H155Q137 152 129 144Z" fill="#b8875c"/>'+
      repeat(3,i=>`<ellipse cx="${160+45*i}" cy="148" rx="12" ry="4" transform="rotate(-16 ${160+45*i} 148)" fill="#f8dfa2" stroke="#51301f" stroke-width="2"/>`)+
      label(14,38,'Рыхлая земля')+line('M15 49H115L159 111')+dot(159,111)+
      label(405,38,'Глубина','end')+label(405,60,'1 см','end')+
      line('M331 96H345V148H331M345 96L372 69','#f9d794')+
      line('M216 218H250V153','#ffdaa0')+dot(250,153)+label(205,224,'Семена','end','#fff')+
      label(19,73,'Поверхность')+line('M50 78V96')+dot(50,96)
  }
  function bed(mint) {
    const dx=mint?111:66, dy=mint?111:88, n=mint?3:5
    const x=175-(n-1)*dx/2,y=155-dy/2
    const plant=rosette(mint)
    return `<rect x="8" y="48" width="334" height="214" rx="12" fill="#c38a58"/>
      ${soil(16,56,318,198)}
      ${repeat(2,j=>repeat(n,i=>group(x+i*dx,y+j*dy,plant,mint?.83:.61,i*17+j*31)))}
      ${label(x+dx/2,24,mint?'≥ 30 см':'15 см','middle')}
      ${line(`M${x} 47V35h${dx}v12`)}
      ${line(`M${x} 48V${y}M${x+dx} 48V${y}M${x+(n-1)*dx} ${y}H343M${x+(n-1)*dx} ${y+dy}H343`,'#fff2bc','stroke-dasharray="4 4"')}
      ${line(`M346 ${y}h9v${dy}h-9`)}
      ${label(389,151,mint?'30':'20','middle')}${label(389,173,'см','middle')}
      ${label(336,27,'Вид сверху','end')}`
  }
  const captions=[
    ['Один саженец в горшок. Оставьте 1–2 см до бортика. Поставьте на светлое окно, в полдень притеняйте.',
     'Сделайте лунку по высоте кома. Совместите верх кома с землёй, засыпьте пустоты, полейте. Стебель оставьте над землёй.',
     'Выделите отдельную грядку в лёгкой полутени. Оставьте минимум 30 см между центрами кустов во всех направлениях. Следите за разрастанием корневищ.'],
    ['Светлое прохладное окно. Посейте в центре 2–3 семени. После появления настоящих листьев оставьте одну сильную розетку.',
     'Полейте бороздку, разложите семена и прикройте слоем рыхлой земли 1 см. Увлажните распылителем. Семена на рисунке увеличены.',
     'После прореживания оставьте 15 см между розетками и 20 см между рядами. Это пример для компактного сорта. Весной выберите светлую грядку, в жару притеняйте.']
  ]
  function figure(isMint,view){
    const caption=captions[isMint?0:1][view]
    return `<svg role="img" aria-label="${caption}" viewBox="0 0 420 276">${defs}${[pot,section,bed][view](isMint)}</svg><figcaption>${caption}</figcaption>`
  }
  function panel(isMint,view){
    return `<section class="planting"><h3>${isMint?'Как посадить саженец':'Как посеять салат'}</h3>
      <div role="group" aria-label="Схема посадки">${['В горшке','В земле','На грядке'].map((name,i)=>`<button data-drawing="${i}" aria-pressed="${i===view}">${name}</button>`).join('')}</div>
      <figure data-crop="${isMint?'mint':'lettuce'}" aria-live="polite">${figure(isMint,view)}</figure></section>`
  }
  return {thumb, panel, figure}
})()

if (typeof module !== 'undefined' && module.exports) module.exports = planting
