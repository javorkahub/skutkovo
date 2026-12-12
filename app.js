const $=id=>document.getElementById(id)
const paths={clock:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',chart:'M3 3v18h18M8 16v-5M13 16V4M18 16V8',gift:'M3 8h18v4H3z M5 12v9h14v-9M12 8v13M12 8C1 8 6 -4 12 8C18 -4 23 8 12 8',heart:'M12 21 3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z',cart:'M2 3h3l3 13h11l3-10H6 M10 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0 M20 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0',search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6',snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-1-1-4M18 18l-1-4 4-1M3 13l4 1-1 4M18 6l-1 4 4 1',idea:'M9 18h6M10 22h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7z',sort:'M7 21V3l-4 4m14-4v18l4-4',down:'M6 9l6 6 6-6',all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',box:'M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 5l10 5',bear:'M5 10C-2 7 5 0 8 6Q12 4 16 6C19 0 26 7 19 10C26 25-2 25 5 10M9 12h.2M15 12h.2M11 16h2',game:'M7 6h10q4 0 5 11c0 4-4 2-6-2H8c-2 4-6 6-6 2Q3 6 7 6M6 11h4m-2-2v4m7-2h.1m2-2h.1',car:'M3 11l3-6h12l3 6v7H3zM3 11h18M6 14h1m10 0h1M5 18v2m14-2v2',dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M7 7h.3M12 12h.3M17 17h.3M7 17h.3M17 7h.3',ball:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M2 12h20M12 2v20M5 5q9 7 0 14M19 5q-9 7 0 14',pen:'M3 21l1-5L18 2l4 4L8 20zM15 5l4 4',person:'M16 6a4 4 0 1 1-8 0a4 4 0 1 1 8 0M4 21q0-8 8-8t8 8z',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
let cart=[],liked=[],cat=0,fav=false,deeds=[],timer
try{[cart,liked]=JSON.parse(localStorage.skutkovo||'[[],[]]')}catch{}
const bg=i=>['#eee9ff','#fff1ce','#dff3ff','#fce5f2','#e1f9ef','#ffe9dc'][i%6],img=i=>'<img alt="'+toys[i].name+'" src="'+i+'.webp" loading="lazy">',norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),price=n=>'<span class="price">'+icon('heart')+n+(n===1?' skutok':n<5?' skutky':' skutkov')+'</span>'
function save(){try{localStorage.skutkovo=JSON.stringify([cart,liked])}catch{}$('count').textContent=cart.length;document.querySelector('.saved').classList.toggle('liked',liked.length>0)}
function toast(t){clearTimeout(timer);$('toast').textContent=t;timer=setTimeout(()=>$('toast').textContent='',2100)}
function render(){
save()
let results=toys.filter(t=>(!fav||liked.includes(t.id))&&(!cat||t.cat===cat)&&norm(t.name+' '+types[t.cat]+' '+(t.tags||'')).includes(norm($('query').value)))
let s=$('sort').selectedIndex
if(!s)results.sort((a,b)=>Number(!!b.isNew)-Number(!!a.isNew))
else if(s<4)results.sort((a,b)=>s===3?a.name.localeCompare(b.name,'sk'):(a.cost-b.cost)*(s===1?1:-1))
$('title').textContent=fav?'Obľúbené ('+results.length+')':results.length===toys.length?toys.length+' hračiek':'Výber ('+results.length+')'
$('grid').innerHTML=results.map(({id:i,name,cost})=>`<article><button class="photo" style="--bg:${bg(i)}" onclick="detail(${i})">${img(i)}<span class="rank ${i<3||toys[i].isNew?'top':''}">${toys[i].isNew?'Novinka':'#'+(i+1)}</span></button><button class="like ${liked.includes(i)?'liked':''}" aria-label="Obľúbené – ${name}" aria-pressed="${liked.includes(i)}" onclick="like(${i})">${icon('heart')}</button><button class="name" onclick="detail(${i})">${name}</button><div class="row">${price(cost)}<button class="add ${cart.includes(i)?'added':''}" onclick="add(${i})" aria-label="${cart.includes(i)?'V košíku':'Do košíka'} – ${name}">${icon(cart.includes(i)?'check':'plus')}</button></div></article>`).join('')||'<div class="empty">Tu je zatiaľ len sneh. Skús inú hračku alebo si nejakú označ srdiečkom.<button class="outline" onclick="home()">Zobraziť všetky hračky</button></div>'
Array.from($('filters').children).forEach((el,i)=>{el.classList.toggle('active',i===cat);el.setAttribute('aria-pressed',i===cat)})
}
$('filters').innerHTML=types.map((v,i)=>'<button onclick="cat='+i+';render()">'+icon(['all','box','bear','game','car','dice','ball','pen','person'][i])+v+'</button>').join('')
function home(){fav=false;cat=0;$('query').value='';$('sort').selectedIndex=0;$('filters').scrollLeft=0;render();scrollTo(0,0)}
function favorites(){let f=!fav;home();fav=f;render();$('shop').scrollIntoView()}
$('query').oninput=()=>{cat=0;fav=false;render()};$('query').onkeydown=e=>{if(e.key==='Enter'){$('query').blur();$('shop').scrollIntoView()}};$('sort').onchange=render
function like(i){liked=liked.includes(i)?liked.filter(j=>j!==i):[...liked,i];render()}
const m=$('modal'),btn=(t,js)=>'<button class="primary" onclick="'+js+'">'+t+'</button>'
function show(title,html){m.innerHTML='<button class="close" aria-label="Zavrieť" onclick="m.close()">'+icon('close')+'</button><h2 id="modalTitle">'+title+'</h2>'+html;m.setAttribute('aria-labelledby','modalTitle');if(!m.open)m.showModal();m.scrollTop=0}
m.onclick=e=>{if(e.target===m&&e.clientX<m.getBoundingClientRect().left||e.target===m&&e.clientX>m.getBoundingClientRect().right)m.close()}
function detail(i){let t=toys[i];show(t.name,'<div class="large" style="background:'+bg(i)+'">'+img(i)+'</div><p>'+(jokes[i]||quips[t.cat])+'</p>'+price(t.cost)+btn(cart.includes(i)?'Otvoriť košík':'Pridať do košíka','add('+i+')'))}
function add(i){if(cart.includes(i))return basket();cart.push(i);render();if(m.open)basket();else toast('V košíku máš '+toys[i].name+'.')}
const total=()=>cart.reduce((a,i)=>a+toys[i].cost,0)
function basket(){show('Tvoj košík',cart.length?cart.map(i=>`<div class="row item"><div class="mini" style="background:${bg(i)}">${img(i)}</div><div><b>${toys[i].name}</b>${price(toys[i].cost)}</div><button aria-label="Odobrať ${toys[i].name}" onclick="cart=cart.filter(v=>v!==${i});render();basket()">${icon('close')}</button></div>`).join('')+'<div class="row total"><b>Spolu</b>'+price(total())+'</div>'+btn('Zaplatiť skutkami','checkout()')+'<p class="muted">Toto je hra. Hračky zostanú vo virtuálnej zbierke, domov ich neposielame.</p>':'<p>Košík je prázdny. Dokonca aj omrvinky z medovníkov sú preč.</p>'+btn('Vybrať hračku','m.close();home();document.querySelector(\'#shop\').scrollIntoView()'))}
function guide(){show('Ako to funguje?','<p><b>1. Vyber si darček.</b><br>Ťukni na plus pri hračke. Srdiečko hore ju uloží medzi obľúbené.</p><p><b>2. Splň dobrý skutok.</b><br>Jedna pomoc = jedno srdiečko. Pomôž doma alebo v škole. Žiadne cheaty, ideme na čestné slovo.</p><p><b>3. Zaplať v košíku.</b><br>Vyber splnené skutky zo zoznamu alebo napíš vlastné. Každý skutok použi iba raz.</p><p class="muted">Je to hra. Darčeky sú virtuálne. Radosť z pomoci je skutočná.</p>'+btn('Pozrieť 20 dobrých skutkov','tips()')+'<br><button onclick="collection()">Moja zbierka</button>')}
function tips(){show('20 dobrých skutkov','<ol>'+hints.map(h=>'<li>'+h+'</li>').join('')+'</ol>'+btn('Späť','guide()'))}
function sources(){show('Náš vianočný výber','<p>Katalóg je náš hravý výber inšpirovaný vianočnými tipmi <a href="https://corporate.sainsburys.co.uk/news/press-releases/argos-reveals-top-20-toys-set-to-rule-christmas-wishlists-for-2026/">Argos</a> a <a href="https://www.smythstoys.com/uk/en-gb/playbook/toys-blog/christmas-top-toy-trends">Smyths</a> na rok 2026. Doplnili sme aj obľúbené klasiky.</p><p>Poradie je naše, nepoznáme presné počty želaní detí na Slovensku. Obrázky sú ilustračné.</p>')}
function checkout(){
deeds=deeds.slice(0,total())
show('Platba skutkami','<p>Označ len hotové skutky. Uložia sa do histórie v tomto prehliadači. Mená a adresy vynechaj.</p><div class="pay"><div class="row"><b id="progress"></b><button onclick="basket()">Košík</button></div><form class="row" id="custom"><input maxlength="110" id="entry" autocomplete="off" placeholder="Hľadaj alebo napíš skutok" aria-label="Dobrý skutok"><button class="outline">Pridať</button></form><div role="status" id="error" class="muted"></div><div id="confirm"></div></div><div id="chosen"></div><h3>20 tipov na dobré skutky</h3><div id="list"></div>')
$('entry').oninput=()=>{$('error').textContent='';options()}
$('custom').onsubmit=e=>{e.preventDefault();let v=$('entry').value.trim(),matches=hints.filter(h=>norm(h).includes(norm(v)));if(matches.length===1)v=matches[0];if(v.length<5||!v.includes(' '))return $('error').textContent='Napíš pár slov o tom, ako si pomohol. Bez mien a adresy.';if(deeds.some(d=>norm(d)===norm(v)))return $('error').textContent='Tento skutok už máš započítaný.';toggle(v)}
options()
}
function toggle(v){if(deeds.includes(v))deeds.splice(deeds.indexOf(v),1);else if(deeds.length<total())deeds.push(v);else return $('error').textContent='Už máš dosť skutkov na zaplatenie.';$('entry').value='';$('error').textContent='';options();if(deeds.length===total())m.scrollTop=0}
function options(){
$('progress').textContent='Splnené skutky · '+deeds.length+' / '+total()
$('confirm').innerHTML=deeds.length===total()?btn('Potvrdiť platbu','finish()'):''
$('chosen').replaceChildren()
deeds.forEach(v=>{let b=document.createElement('button');b.className='pill';b.textContent=v;b.insertAdjacentHTML('beforeend',icon('close'));b.onclick=()=>toggle(v);$('chosen').append(b)})
$('list').innerHTML=hints.map((h,i)=>norm(h).includes(norm($('entry').value))?`<button class="hint ${deeds.includes(h)?'done':''}" aria-pressed="${deeds.includes(h)}" onclick="toggle(hints[${i}])"><b>${deeds.includes(h)?icon('check'):i+1+'.'}</b>${h}</button>`:'').join('')||'<p>Vlastný skutok? Stlač Pridať.</p>'
}
let older=[],orders=[],stored=true
try {
  older=JSON.parse(localStorage.zbierka||'[]').filter(i=>Number.isInteger(i)&&toys[i])
  orders=JSON.parse(localStorage.skutkovoOrders||'[]').filter(o=>Array.isArray(o.items)&&o.items.every(i=>Number.isInteger(i)&&toys[i])&&Array.isArray(o.deeds)&&o.deeds.every(d=>typeof d==='string')&&Number.isFinite(o.time))
} catch {stored=false}
let won=older.concat(orders.flatMap(o=>o.items))
function recordOrder(){
  orders.push({time:Date.now(),items:cart.slice(),deeds:deeds.slice()})
  won.push(...cart)
  try{localStorage.skutkovoOrders=JSON.stringify(orders);stored=true}catch{stored=false}
}
function safeLabel(s){
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}
function note(){
  return '<p class="muted">'+(stored?'Údaje sú uložené iba v tomto prehliadači.':'Históriu sa nepodarilo uložiť natrvalo. Po zatvorení stránky sa môže stratiť.')+'</p>'
}
function bought(items){
  return items.map(i=>'<div class="bought"><div class="mini" style="background:'+bg(i)+'">'+img(i)+'</div>'+toys[i].name+'</div>').join('')
}
function purchases(){
  const date=new Intl.DateTimeFormat('sk-SK',{dateStyle:'medium',timeStyle:'short'})
  let body=orders.slice().reverse().map(o=>
    '<section class="receipt"><div class="row"><b>'+date.format(o.time)+'</b>'+price(o.deeds.length)+'</div>'+bought(o.items)+
    '<details><summary>Použité skutky</summary><ol>'+o.deeds.map(d=>'<li>'+safeLabel(d)+'</li>').join('')+'</ol></details></section>'
  ).join('')
  if(older.length)body+='<details class="receipt"><summary>Staršie nákupy ('+older.length+' ks)</summary><p class="muted">Pri týchto hračkách sa dátum ani skutky neukladali.</p>'+bought(older.slice().reverse())+'</details>'
  show('História nákupov',note()+(body||'<p>Zatiaľ tu nič nie je. Po prvej platbe tu nájdeš svoj nákup aj splnené skutky.</p>')+btn('Štatistika skutkov','statistics()'))
}
function deedCounts(){
  const key=s=>norm(s).replace(/\\s+/g,' ').replace(/[.!?]+$/,'').trim()
  const counts=new Map(hints.map(label=>[key(label),{label,count:0}]))
  for(const order of orders)for(const label of order.deeds){
    const id=key(label)
    if(!counts.has(id))counts.set(id,{label,count:0})
    counts.get(id).count++
  }
  return [...counts.values()].sort((a,b)=>b.count-a.count)
}
function statistics(){
  const rows=deedCounts(),max=rows[0].count||1
  const sum=rows.reduce((n,r)=>n+r.count,0)
  show('Štatistika skutkov','<div class="totals"><div><b>'+sum+'</b>Skutky spolu</div><div><b>'+rows.filter(r=>r.count).length+'</b>Rôzne skutky</div></div>'+
  '<p class="muted">Počet použití pri potvrdených nákupoch v tomto prehliadači. Staršie nákupy bez záznamu o skutkoch sa nezapočítavajú.</p>'+
  rows.map(r=>'<div class="stat"><div class="row"><span>'+safeLabel(r.label)+'</span><b>'+r.count+'×</b></div><div class="track"><div style="width:'+100*r.count/max+'%"></div></div></div>').join('')+btn('História nákupov','purchases()'))
}
function finish(){if(!cart.length||deeds.length!==total())return;let n=total();recordOrder();cart=[];deeds=[];render();show('Platba prešla!','<p>Dobro má dnes veľké W. Yeti ti posiela virtuálnu päťku.</p>'+price(n)+'<p>Hračky pribudli do tvojej virtuálnej zbierky. Žiadny kuriér, žiadne čakanie v pyžame pri okne.</p>'+(stored?'':note())+btn('Pozrieť zbierku','collection()'))}
function collection(){show('Moja zbierka', (won.length?won.slice().reverse().map(i=>'<div class="row item"><div class="mini" style="background:'+bg(i)+'">'+img(i)+'</div><div>'+toys[i].name+'</div></div>').join(''):'<p>Tu nájdeš hračky po prvej platbe skutkami.</p>')+btn('Späť do obchodu','m.close()'))}
render()
