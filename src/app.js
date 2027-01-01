const $=q=>document.querySelector(q)
const paths={
flower:'M12 9a3 3 0 1 1 0 6 3 3 0 1 1 0-6M8 6a4 4 0 0 1 8 0 4 4 0 0 1 4 7 4 4 0 0 1-6 7 4 4 0 0 1-7-2 4 4 0 0 1-3-7 4 4 0 0 1 4-5Z',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
leaf:'M3 21L16 8M6 17C0 3 16 6 21 3c0 12-5 20-15 14Z',
book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
link:'M9 15l6-6M8 10l-3 3a4.3 4.3 0 006 6l3-3M10 8l3-3a4.3 4.3 0 016 6l-3 3',
mark:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
pin:'M12 22S4 14 4 10a8 8 0 1116 0c0 4-8 12-8 12ZM15 10a3 3 0 11-6 0 3 3 0 016 0Z',
search:'M17 10a7 7 0 11-14 0 7 7 0 0114 0M15 15l6 6',
down:'M6 9l6 6 6-6',
home:'M2 11l10-8 10 8M5 9v12h14V9M10 21v-8h4v8',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',
sprout:'M12 21v-8Q3 14 3 6q9 0 9 7 0-10 9-10 0 9-9 9M6 21h12',
shovel:'M14 3l7 7M14 3l-1 5 3 3 5-1M14 10l-5 5M3 15l4-4 6 6-4 4H3z',
drop:'M12 2C10 6 5 11 5 15a7 7 0 0014 0c0-4-5-9-7-13ZM8 15q0 3 3 3',
basket:'M2 10h20l-3 10H5zM6 10l4-7M18 10l-4-7M9 14v2M15 14v2',
info:'M22 12a10 10 0 11-20 0 10 10 0 0120 0ZM12 11v6M12 7v.5'}
const icon=k=>'<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const plants=[...veg,...fruit,corn,mint,lettuce,...flowers,...nurseryPlants], pages=['Календарь','Культуры','Руководство','Источники','Избранное','Цветы','Питомник']
const nurseryStart=plants.length-nurseryPlants.length
const flowerStart=nurseryStart-flowers.length
const isNursery=i=>i>=nurseryStart
const isFlower=i=>i>=flowerStart&&i<nurseryStart
let gallery=true
const mintId=plants.indexOf(mint), lettuceId=plants.indexOf(lettuce)
const months='Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' ')
const short=months.map(x=>x.slice(0,3).replace('Мая','Май').replace('Сен','Сен'))
const phases=['Посев на рассаду','Посадка в грунт','Уход','Сбор урожая','Цветение']
const symbols=['sprout','shovel','drop','basket','flower']
const indoors={1:['','1-12','1-12','1-12'],3:['3','5','3-10','7-10'],4:['3','5','3-9','6-9'],5:['4','5','4-8','6-8'],8:['','1-12','1-12','1-12'],9:['','1-12','1-12','1-12']}
const outdoor={4:['4','6','6-9','8-9'],5:['5','6','6-9','7-9'],7:['','5,8','5-6,8-9','5-6,9']}
let page=0,monthly=false,month=new Date().getMonth()+1, fav=[]
try{fav=JSON.parse(localStorage.getItem('garden-favs')||'[]')}catch{}
const search=$('input'),group=$('#group select'),place=$('#place select')
const originalFilters=[group.innerHTML,place.innerHTML]
function switchFilters(floral){
 group.innerHTML=floral?'<option value="">Все цветы</option><option>Однолетники</option><option>Многолетники</option><option>Луковичные</option>':originalFilters[0]+(page===4?'<option>Цветы</option><option>Питомник</option>':'')
 place.innerHTML=floral?'<option value="">Любой свет</option><option>Солнце</option><option>Полутень</option>':originalFilters[1]
 group.setAttribute('aria-label',floral?'Тип цветов':'Группа культур')
 place.setAttribute('aria-label',floral?'Освещение':'Место выращивания')
 search.placeholder=floral?'Найти цветок':'Найти культуру'
 search.setAttribute('aria-label',search.placeholder)
 document.body.classList.toggle('floral',floral)
}
indoors[mintId]=['','3-9','1-12','1-12']
indoors[lettuceId]=['','1-12','1-12','1-12']
const greenhouse={ [lettuceId]:['','4-5,8','4-6,8-9','5-6,9'] }
const when=i=>({'Дом':indoors,'Грунт':outdoor,'Теплица':greenhouse}[place.value]?.[i])||plants[i][3]
const active=(r,m)=>r.split(',').some(pair=>{const [a,b=a]=pair.split('-').map(Number);return m>=a&&m<=b})
const jobs=(i,m)=>when(i).flatMap((r,k)=>active(r,m)?[k]:[])
function art(i){
 const tile=stock[i-nurseryStart]?.tile
 if(tile!==undefined)return '<span class="art stock-plant" style="background-position:'+tile%3*50+'% '+Math.floor(tile/3)*50+'%" aria-hidden="true"></span>'
 if(i>=nurseryStart+lots.length)return '<span class="art extra-plant extra-'+(i-nurseryStart-lots.length)+'" aria-hidden="true"></span>'
 if(isNursery(i))return '<span class="art seedling" style="background-position:'+(i-nurseryStart)*50+'% center"></span>'
 if(isFlower(i)){
   const j=i-flowerStart
   const row=Math.floor(j/4)
   return '<span class="art blossom" style="background-size:400% '+[327,300,287][row]+'%;background-position:'+j%4*100/3+'% '+[0,46,100][row]+'%"></span>'
 }
 if(i===mintId||i===lettuceId)return '<span class="art">'+planting.thumb(i===mintId)+'</span>'
 return i>=25?'<span class="art">'+['🍋','🍓','🌽'][i-25]+'</span>':'<span class="art" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></span>'
}
const bookmark=i=>'<button class="bookmark '+(fav.includes(i)?'on':'')+'" data-save="'+i+'" aria-pressed="'+fav.includes(i)+'" aria-label="Избранное, '+plants[i][0]+'">'+icon('mark')+'</button>'
const badge=k=>'<span class="phase p'+k+'">'+icon(symbols[k])+'</span>'+phases[k]
const normalize=s=>s.toLowerCase().replaceAll('ё','е')
const link=([label,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>'
const refs=i=>plants[i][10].map(([publisher,subject,url])=>link([publisher+' · '+subject,url])).join(' ')
const detail=j=>'<details><summary>'+guide[j][0]+'</summary><div>'+guide[j][2].split('\n').map(s=>'<p>'+s+'</p>').join('')+guide[j][1].map(n=>link(sources[n])).join(' ')+'</div></details>'
function openCard(i){
 const p=plants[i], illustrated=p===mint||p===lettuce
 phases[1]=place.value==='Дом'?'Посадка в горшок':place.value==='Теплица'?'Посадка в теплицу':'Посев и посадка'
 $('article').innerHTML='<div class="cardname">'+art(i)+'<h2>'+p[0]+'</h2>'+bookmark(i)+'</div><b>'+(isFlower(i)?p[11]+' · '+p[12]:isNursery(i)?p[11]+' · '+p[2]:p[2])+'</b>'+
 (illustrated?planting.panel(p===mint,place.value==='Дом'?0:place.value==='Теплица'?2:1)+'<h3>Сроки '+({'Дом':'в квартире','Теплица':'в теплице'}[place.value]||'в открытом грунте')+'</h3>':'')+
 '<div class="dates">'+when(i).map((range,k)=>range?'<div>'+(isNursery(i)&&k===1?badge(k).replace(phases[1],'Посадка в горшок'):badge(k))+'<strong>'+range.replace(/\d+/g,m=>short[m-1]).replaceAll('-','–').replaceAll(',',', ')+'</strong></div>':'').join('')+'</div>'+
 (isNursery(i)?'<h3>Где купить в СПб и Ленобласти</h3>'+stockOffer(i-nurseryStart)+nurserySeasons(i-nurseryStart):'')+
 allergyCard(p[0])+
 (place.value==='Дом'&&indoors[i]?'<p>Для квартиры показан пример с досветкой. '+(illustrated?'Зимой урожай зависит от освещения и температуры.':'Сроки ниже относятся к участку.')+'</p>'+detail(6):'')+
 ['Условия и сорт','Как посадить','Полив','Чем подкармливать','Уход и защита',isFlower(i)?'Цветение и обрезка':isNursery(i)?'Готовность к продаже':'Как собрать урожай'].map((h,j)=>'<h3>'+h+'</h3><p>'+p[4+j]+'</p>').join('')+
 '<h3>Российские источники</h3>'+refs(i)
 $('#card').showModal();$('#card').scrollTop=0
}
function yearRow(i){
 const lanes=months.map(()=>0)
 const segments=[]
 for(const k of [1,0,isFlower(i)?4:3,2]){
  for(const range of when(i)[k].split(',').filter(Boolean)){
   const [start,b=start]=range.split('-').map(Number),a=start-1
   let row=0
   while(lanes.slice(a,b).some(mask=>mask&(1<<row)))row++
   for(let j=a;j<b;j++)lanes[j]|=1<<row
   segments.push({a,b,k,row})
  }
 }
 const count=Math.max(...segments.map(s=>s.row))+1
 const height=count===3?16:22
 return '<div class="line"><div class="name"><button data-open="'+i+'">'+art(i)+plants[i][0]+'</button>'+bookmark(i)+'</div><button data-open="'+i+'" class="track" aria-label="'+plants[i][0]+' — сроки">'+segments.map(({a,b,k,row})=>'<span class="bar p'+k+'" title="'+phases[k]+' · '+months.slice(Math.floor(a),Math.ceil(b)).join(', ')+'" style="height:'+height+'px;transform:translateY('+((row-(count-1)/2)*(height+3))+'px);left:calc('+a/12*100+'% + 2px);width:calc('+(b-a)/12*100+'% - 4px)">'+icon(symbols[k])+'</span>').join('')+'</button></div>'
}
function render(){
 const floral=page===5, nursery=page===6, calendar=page===0||((floral||nursery)&&!gallery)
 $('#nav').innerHTML=[0,1,5,2,3].map(j=>'<button data-page="'+j+'" class="'+(page===j?'selected':'')+'">'+icon(['calendar','leaf','book','link',null,'flower','sprout'][j])+pages[j]+'</button>').join('')
 $('#saved').classList.toggle('selected',page===4)
 $('#title').textContent=page===0?'Календарь посадок':floral?'Цветы для дачи':page===6?'Мини-питомник':pages[page]
 document.body.classList.toggle('has-nursery',page===6)
 $('#stock-filter').hidden=!nursery
 $('#controls').hidden=page===2||page===3
 $('#mode').hidden=!calendar&&!floral&&!nursery
 $('#legend').hidden=!calendar||nursery
 $('#mode').innerHTML=((floral||nursery)?'<button data-view="2" class="'+(gallery?'active':'')+'">Каталог</button>':'')+['Год','Месяц'].map((s,j)=>'<button class="'+(calendar&&monthly===!!j?'active':'')+'" data-view="'+j+'">'+icon(j?'list':'grid')+s+'</button>').join('')
 $('#mode').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))))
 const res=$('#result'),left=$('.sheet')?.scrollLeft
 if(nursery){
   const balcony=stockFilter==='balcony'
   $('.nursery-art').classList.toggle('balcony-art',balcony)
   $('.nursery-art').innerHTML=balcony?balconyArt:''
   $('#stock-filter').innerHTML=stockFilters()
   res.innerHTML=gallery?nurseryView():monthly?nurseryMonthView(month):nurseryYearView()
   if($('#sales'))updateSales()
   return
 }
 if(page===2){res.innerHTML='<section class="examples"><h2>Схемы посадки</h2>'+[mintId,lettuceId].map(i=>'<button data-open="'+i+'">'+art(i)+plants[i][0]+'</button>').join('')+'</section>'+allergyGuide()+guide.map((_,j)=>detail(j)).join('');return}
 if(page===3){res.innerHTML='<section class="sources"><button class="nursery-entry" data-page="6">'+icon('sprout')+pages[6]+'</button><h2>Сроки и агротехника</h2><p>Календарь составлен для юга и юго-запада Ленинградской области. Сроки посева перца, томатов, огурцов, капусты и кабачков сверены с рекомендациями местного филиала Россельхозцентра. Для ухода использованы и публикации других российских регионов. Сроки для остальных культур и примеры для квартиры ориентировочные. Учитывайте сорт, прогноз заморозков, температуру и влажность почвы.</p>'+sources.map(link).join('')+'<h2>Аллергия и раздражение</h2>'+Object.values(allergySources).map(link).join('')+'<h2>По культурам</h2>'+plants.map((p,i)=>'<div><b>'+p[0]+'</b>'+refs(i)+'</div>').join('')+'</section>';return}
 phases[1]=place.value==='Дом'?'Посадка в горшок':place.value==='Теплица'?'Посадка в теплицу':'Посев и посадка'
 $('#legend').innerHTML=[0,1,2,floral?4:3].map(k=>'<span>'+badge(k)+'</span>').join('')+'<button data-help>'+icon('info')+'Как читать календарь</button>'
 const query=normalize(search.value.trim())
 const candidates=plants.map((_,i)=>i).filter(i=>page===4?fav.includes(i):!isNursery(i)&&isFlower(i)===floral)
 let ids=candidates.filter(i=>{
   const p=plants[i],type=floral?p[11]:p[1],location=floral?p[12]:p[2]
   const synonyms=['картошка','репчатый','озимый','болгарский','томаты','огурец'][i]||({26:'клубника',27:'маис'})[i]||({'Календула':'ноготки','Бархатцы':'тагетес','Крокусы':'шафран','Роза кустовая':'розы','Пион':'пионы','Флокс метельчатый':'флоксы','Лилия азиатская':'лилии'})[p[0]]||''
   return (!group.value||group.value===type)&&location.includes(place.value)&&normalize(p[0]+' '+synonyms+(isNursery(i)?' '+p[11]:'')).includes(query)
 })
 const empty='<div class="empty">'+(page===4&&!fav.length?'Нажмите на закладку рядом с культурой, чтобы добавить её в избранное. <button data-page="1">Открыть культуры</button>':'Культуры не найдены. <button data-clear>Сбросить фильтры</button>')+'</div>'
 if(!ids.length){res.innerHTML=empty;return}
 if(calendar&&!monthly){
 res.innerHTML='<div class="sheet"><div class="table"><div class="line head"><strong>Культура</strong><div>'+short.map((s,j)=>'<button data-month="'+(j+1)+'" title="'+months[j]+'">'+s+'</button>').join('')+'</div></div>'+ids.map(yearRow).join('')+'</div></div>';$('.sheet').scrollLeft=left??(innerWidth<620?108:0);return}
 let prefix=''
 if(calendar){
 prefix='<div class="months">'+short.map((s,j)=>'<button data-month="'+(j+1)+'" class="'+(month===j+1?'active':'')+'">'+s+'</button>').join('')+'</div><h2>'+months[month-1]+'</h2><p>'+(place.value==='Дом'?'Проверьте освещение, влажность субстрата и дренаж.':tips[month-1])+'</p>'
 if(floral)prefix=prefix.replace(tips[month-1],flowerTips[month-1])
 ids=ids.filter(i=>jobs(i,month).length)
 }
 res.innerHTML=prefix+(ids.length?'<div class="cards">'+ids.map(i=>{
   const p=plants[i]
   const meta=isFlower(i)?p[11]+' · '+p[12]:isNursery(i)?p[11]+' · '+p[2]:p[2]
   const bloom=isFlower(i)?'<span>'+badge(4)+' · '+p[3][4].replace(/\d+/g,m=>short[m-1]).replace('-','–')+'</span>':''
   return '<div><button data-open="'+i+'">'+art(i)+'<b>'+p[0]+'</b><small>'+meta+'</small>'+(!calendar?bloom+'<p>'+p[4]+'</p>':jobs(i,month).map(k=>'<span>'+badge(k)+'</span>').join(''))+'</button>'+bookmark(i)+'</div>'
 }).join('')+'</div>':'<p>Для выбранных культур в этом месяце работ нет.</p>')
}
function reset(){search.value=group.value=place.value=''}
$('#logo').dataset.page=0
$('.hero').insertAdjacentHTML('beforeend','<div class="bouquet" aria-hidden="true">'+[9,1,4,0,5].map(j=>art(flowerStart+j)).join('')+'</div>')
const balconyArt=stock.map((p,j)=>p.balcony&&!p.annual?art(nurseryStart+j):'').filter(Boolean).slice(0,3).join('')
$('.hero').insertAdjacentHTML('beforeend','<div class="nursery-art" aria-hidden="true"></div>')
$('#saved').dataset.page=4
$('#saved').innerHTML=icon('mark')+'Избранное'
$('#region').innerHTML=icon('pin')+'Ленинградская область <span>·</span> Юг и юго-запад'
for(const [id,k] of [['search','search'],['group','leaf'],['place','home']]){
 $('#'+id).insertAdjacentHTML('afterbegin',icon(k))
 if(id!=='search')$('#'+id).insertAdjacentHTML('beforeend',icon('down'))
}
for(const el of [group,place,search])el.oninput=render
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(e.target===$('#card')&&e.clientX<$('#card').getBoundingClientRect().left)$('#card').close()
 if(!btn)return
 const d=btn.dataset
 if('season'in d){
   const selected=Number(d.season)
   month=selected+1
   document.querySelectorAll('[data-season]').forEach((el,i)=>{
     el.classList.toggle('active',i===selected)
     el.setAttribute('aria-pressed',String(i===selected))
   })
   $('.nursery-task').innerHTML='<b>'+months[selected]+'</b> · '+nurseryMonths[selected]
   return
 }
 if('defaults'in d){
   lots.forEach((l,i)=>$('#sales').elements['lot'+i].value=l.count)
   $('#sales').elements.cost.value=0
   updateSales()
   return
 }
 if('drawing'in d){
   const figure=$('.planting figure')
   figure.innerHTML=planting.figure(figure.dataset.crop==='mint',Number(d.drawing))
   document.querySelectorAll('[data-drawing]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
   return
 }
 if('open'in d)return openCard(+d.open)
 if('save'in d){
 const i=+d.save
 fav=fav.includes(i)?fav.filter(n=>n!==i):[...fav,i]
 try{localStorage.setItem('garden-favs',JSON.stringify(fav))}catch{}
 if(page!==4||$('#card').open)document.querySelectorAll('[data-save="'+i+'"]').forEach(b=>b.outerHTML=bookmark(i))
 if(page!==4)return
 }else if('page'in d){page=+d.page;switchFilters(page===5);reset();monthly=false;gallery=true;stockFilter='all';window.scrollTo(0,0)
   if((location.hash==='#flowers'&&page!==5)||(location.hash==='#allergy'&&page!==2))history.replaceState(null,'',location.pathname+location.search)
 }
 else if('clear'in d)reset()
 else if('stock'in d)stockFilter=d.stock
 else if('view'in d){monthly=d.view==='1';gallery=d.view==='2'}
 else if('month'in d){month=+d.month;monthly=true;gallery=false}
 else if('help'in d){$('article').innerHTML='<h2>'+guide[0][0]+'</h2>'+(page===5?'<p>Розовые полосы показывают примерный период цветения взрослых растений. Луковичные после осенней посадки зацветут следующей весной. Пионам может понадобиться несколько лет. Нажмите на месяц, чтобы увидеть работы, или на название цветка для инструкции.</p>':guide[0][2].split('\n').map(s=>'<p>'+s+'</p>').join('')+link(sources[0]));$('#card').showModal();return}
 else return
 render()
 if('stock'in d)$('#stock-filter [aria-pressed=true]').focus({preventScroll:true})
 if(page===6&&'month'in d&&$('#mode').getBoundingClientRect().top<0)$('#mode').scrollIntoView()
})
render()
function showPlantLink(){
 if(location.hash.startsWith('#nursery')||location.hash==='#expansion'){
   history.replaceState(null,'',location.pathname+location.search)
   return
 }
 if(location.hash==='#allergy'){
   $('[data-page="2"]').click()
   $('#allergy').open=true
   $('#allergy').scrollIntoView()
   return
 }
 if(location.hash==='#flowers')return $('[data-page="5"]').click()
 const id={'#mint':mintId,'#lettuce':lettuceId}[location.hash]
 if(id!==undefined)openCard(id)
}
window.addEventListener('hashchange',showPlantLink)
showPlantLink()
