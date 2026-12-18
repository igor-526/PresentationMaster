for(const x of extras){
 if(x.cat) products.push({...x,kind:'',options:[{img:x.img,label:''}]})
 else if(x.label==='*') products[x.i].chart=x.img
 else products[x.i].options.find(o=>o.label===x.label).swatch=x.img
}
let code=''
const subtotal=()=>cart.reduce((a,p)=>a+p.price,0)
const offers={
 GLOW10:['10% off your bag',()=>Math.round(subtotal()/10)],
 SCENT20:['20% off fragrances',()=>Math.round(cart.filter(p=>p.cat==='Fragrance').reduce((a,p)=>a+p.price,0)/5)],
 GIFT8:['£8 off when you buy a beauty set',()=>cart.some(p=>p.cat==='Beauty Sets')?8:0]
}
const saving=()=>code?offers[code][1]():0
function promoButton(){return `<button class="pink deal" onclick="deals()">✦ ${code?code+' · −£'+saving():'Promo codes'}</button>`}
function deals(){
modal(`<h2>Today’s deals</h2><p>Which code saves you the most? Choose one per order. Discounts are rounded to the nearest pound.</p>
${Object.entries(offers).map(([key,[title,amount]])=>`<div class="coupon row"><div><b>${key}</b> · ${title}<p>${amount()?'Save £'+amount()+' → Pay £'+(subtotal()-amount()):'Add eligible items first'}</p></div><button class="${key===code?'pink':'dark'}" onclick="applyDeal('${key}')">${key===code?'Selected':'Use'}</button></div>`).join('')}
<form onsubmit="event.preventDefault();applyDeal(this.elements.promo.value)"><input name="promo" placeholder="Enter a code" aria-label="Promo code"><button class="dark">Apply</button></form><p id="error" role="alert"></p>
${code?'<button class="outline" onclick="applyDeal(this.value)">Remove code</button>':''}<p>“Can I use this code on my order?”</p>`)
}
function applyDeal(value){
let key=value.trim().toUpperCase()
if(key&&!Object.hasOwn(offers,key)){$('#error').textContent='Unknown code. Check the spelling.';return}
code=key;dlg.close();if(stage===1)checkout();else refreshBag()
}
function refreshBag(){head();$('.budget p').innerHTML=left();$('.deal').outerHTML=promoButton()}
function savingsLine(){return !code?'':`<p>Subtotal £${subtotal()}</p><b>${code} · ${saving()?'−£'+saving():'No eligible items'}</b>`}
function detailsFor(p){
let o=p.options[p.s],set=p.cat==='Beauty Sets',perf=p.cat==='Fragrance'
let prompt=p.group==='Powders'?'Would you use a puff or a brush? What finish do you want?':p.group==='Setting sprays'?'Would you choose a matte or a dewy finish? Why?':p.cat==='Skincare'?'What are you looking for? Tell the assistant your skin type and the kind of product you need.':set?'Who would you give this set to? Which item would they use first?':perf?'Is it sweet, fresh or warm? When would you wear it?':p.kind==='Shade'?'Which shade would you wear to a party? Why?':'Would you buy this? Why or why not?'
return `<div class="info"><small>${set?'What’s inside':perf?'Scent profile':'Tester notes'}</small><p>${p.feel}</p>${p.tags&&p.tags!=="-"?`<p><b>Skin type</b> · ${p.tags==="*"?"All skin types":[...p.tags].map(t=>profiles[t]).join(", ")}</p>`:""}
${o.swatch?'<b>Swatch · '+o.label+'</b><img class="swatch" src="'+o.swatch+'" alt="'+o.label+' swatch">':''}
${p.chart?'<details open><summary>Swatches</summary><img class="chart" src="'+p.chart+'" alt="Shade comparison"></details>':''}
${p.kind?'<div class="samples">'+visibleOptions(p).map(({j,...v})=>`<button title="${v.label}" class="${j===p.s?'picked':''}" onclick="choose(${p.i},${j})"><img src="${v.swatch||v.img}" alt="${v.label}"></button>`).join('')+'</div>':''}
<p>${prompt}</p></div>`
}
products.push(...arrivals)
for(const p of products)if(p.cat==='Skincare'&&/mask/i.test(p.type))p.cat='Masks'
let section='',skin='',luxury=false
const profiles={n:'Normal',d:'Dry',o:'Oily',c:'Combination',s:'Sensitive',a:'Acne-prone'}
const departments={
Eyes:{'Eyeliners':/liner/i,'Eye pencils':/pencil|crayon/i,'Eyeshadows':/shadow|eye tint/i,'Mascaras':/mascara/i,'Lash primers':/primer/i},
Skincare:{'Makeup removers':/micellar|cleansing (milk|oil|balm)|makeup remover|make-up remover|light cleansing oil/i,'Cleansers':/cleanser|cleansing foam|pineapple refresh/i,'Eye care':/eye cream|eye serum/i,'Spot care':/spot|patch/i,'Sun care':/sunscreen|relief sun/i,'Toners & mists':/toner|mist/i,'Moisturisers':/moisturi|face cream|barrier restore/i,'Serums & oils':/serum|essence|ampoule|oil|glazing milk/i},
Body:{'Creams & butters':/body cream|body butter/i,'Lotions & milks':/body lotion|body milk|body fluid/i,'Deodorants':/deodorant/i,'Shower & scrubs':/wash|shower|scrub/i,'Oils & serums':/oil|serum/i,'Hand care':/hand cream/i},
Face:{'Blushes':/blush/i,'Highlighters':/highlighter|luminizer/i,'Bronzers & contour':/bronzer|contour/i,'Concealers':/concealer/i,'Powders':/powder/i,'Primers':/primer/i,'Palettes':/palette/i},
Lips:{'Lip liners':/pencil|liner|lip shape/i,'Lipsticks':/lipstick|lip kit/i,'Lip oils':/lip oil/i,'Glosses':/gloss|glaze/i,'Tints':/tint|stain/i,'Balms & masks':/balm|mask|treatment/i},
Foundation:{'Cushions':/cushion/i,'Compacts':/compact/i,'Skin tints':/skin tint/i,'Liquid foundations':/foundation/i},
Brows:{'Pencils':/pencil/i,'Gels & waxes':/gel|wax/i,'Pomades':/pomade/i},
Fragrance:{'Body mists':/mist|spray/i,'Perfumes':/parfum|toilette/i},
Masks:{'Eye masks':/eye mask/i,'Overnight masks':/overnight|sleeping/i,'Gel masks':/gel|jelly/i,'Sheet masks':/sheet/i},
'Beauty Sets':{'Makeup':/lash|lip liner|soft pinch|red lip/i,'Fragrance':/cosmic/i,'Skincare & travel':/./}
}
const premium=new Set(['Chanel','Dior','Guerlain','Lancôme','Yves Saint Laurent','Giorgio Armani','Tom Ford','La Sultane de Saba','Ligne St Barth','La Mer','Shiseido','Estée Lauder','Clarins','Kilian Paris','Montale','Maison Francis Kurkdjian','Parfums de Marly','Le Labo','Burberry','Prada','Xerjoff','Carolina Herrera','Giardini di Toscana'])
const notes={
'Eyeshadows':'colour for the lids • compare the finish','Eyeliners':'define the lash line','Eye pencils':'a pencil tip for precise lines','Mascaras':'compare length, curl and volume','Lash primers':'a base for mascara','Lipsticks':'compare colour and comfort','Blushes':'a pop of colour on the cheeks','Makeup removers':'removes makeup • compare the texture','Cleansers':'a fresh start to a routine','Eye care':'care for the eye area','Spot care':'targeted care','Toners & mists':'a light layer after cleansing','Moisturisers':'compare how quickly it sinks in','Serums & oils':'compare the texture and finish','Creams & butters':'a rich texture for the body','Lotions & milks':'a spreadable texture','Shower & scrubs':'for your shower routine','Hand care':'for hands on the go','Oils & serums':'a soft sheen on the skin','Cushions':'a compact for touch-ups','Liquid foundations':'compare coverage and finish','Skin tints':'a light wash of colour','Body mists':'a light fragrance spray','Deodorants':'compare the scent and finish',
'Chance Eau Tendre':'grapefruit, quince and soft flowers','Coco Mademoiselle':'orange, rose and patchouli','N°5':'a classic floral scent','La Vie Est Belle':'iris and sweet praline','Libre':'lavender and orange blossom','Black Opium Le Parfum':'coffee and vanilla','Sì Passione':'pear and rose','My Way':'orange blossom and tuberose','Bom Dia Bright Jet Set':'body cream, shower gel and fragrance mist','Beija Flor Jet Set':'body cream, body wash and fragrance mist','Red Lip Collector’s Gift Set':'a selection of red lip colours'}
for(const p of care){if(p.name==='Total Cleansing Oil')p.tags='*';if(p.name==='Galatée Confort')p.tags='ds';if(p.name==='Bi-Facil')p.tags='s';p.cat='Skincare';p.kind=''}
const forms={S:'Setting spray',PS:'Pressed setting powder',LS:'Loose setting powder',PF:'Pressed finishing powder',L:'Loose powder',P:'Pressed powder'}
for(const p of finishing)Object.assign(p,{cat:'Face',type:forms[p.form],kind:p.form==='S'?'':'Shade'})
products.push(...collection,...care,...finishing)
for(const p of products){
const label=p.type+' '+p.name
p.group=Object.keys(departments[p.cat]||{}).find(g=>departments[p.cat][g].test(label))||'Other'
if(p.cat==='Eyes'&&/pencil|crayon/i.test(label))p.group='Eye pencils'
if(p.cat==='Skincare'&&/cleansing oil|cleansing balm|cleansing milk|micellar/i.test(label))p.group='Makeup removers'
if(p.cat==='Skincare'&&p.brand==='SKIN1004'){
if(/light cleansing oil/i.test(p.name))p.tags='ndc'
if(/centella ampoule foam|centella toning toner/i.test(p.name))p.tags='ns'
if(p.name==='Centella Ampoule')p.tags='*'
}
if(/Low pH Good Morning Gel Cleanser|Advanced Snail 92 All in One Cream/i.test(p.name))p.tags='*'
if(p.name==='Hydrium Triple Hyaluronic Moisturizing Cleanser')p.tags='-'
if(p.name==='Acne Pimple Master Patch')p.tags='a'
if(p.form)p.group=p.form==='S'?'Setting sprays':'Powders'
if(p.name==='Rio Deo')p.group='Deodorants'
if(!p.feel)p.feel=notes[p.name]||notes[p.group]||'Compare the packaging and price.'
}
const inSkin=(p,k)=>!k||p.tags?.includes(k)||(p.tags==='*'&&'ndoc'.includes(k))
const powderFilters=['Pressed powders','Loose powders','Setting powders','Finishing powders','Pink powders']
function inSection(p,g){
if(!g||p.group===g)return true
if(p.group!=='Powders')return false
if(g==='Pink powders')return p.options.some(o=>/pink/i.test(o.label))
return powderFilters.includes(g)&&p.type.toLowerCase().includes(g.split(' ')[0].toLowerCase())
}
function visibleOptions(p){
return p.options.map((o,j)=>({...o,j})).filter(o=>section!=='Pink powders'||/pink/i.test(o.label))
}
function categories(pool){
const div=$('#shelves')
if(filter==='All'){div.innerHTML='';return}
const categories=[...new Set(products.filter(p=>p.cat===filter).map(p=>p.group))]
const chip=(label,value,key,count)=>`<button class="${(key==='skin'?skin:section)===value?'dark':''}" onclick="${key}='${value}';display()">${label} <span>${count}</span></button>`
let row='<div class="shelf"><b>Shop by type</b>'+['',...categories].map(g=>chip(g||'All',g,'section',pool.filter(p=>(!g||p.group===g)&&inSkin(p,skin)).length)).join('')+'</div>'
if(filter==='Face')row+='<div class="shelf"><b>Powder edit</b>'+powderFilters.map(g=>chip(g,g,'section',pool.filter(p=>inSection(p,g)).length)).join('')+'</div>'
if(filter==='Skincare')row+='<div class="shelf"><b>Skin type</b>'+['',...Object.keys(profiles)].map(k=>chip(profiles[k]||'All skin types',k,'skin',pool.filter(p=>(!section||p.group===section)&&inSkin(p,k)).length)).join('')+'</div>'
div.innerHTML=row
}
const highlights=['Les Beiges Healthy Glow Natural Eyeshadow','Diorshow 5 Couleurs','Météorites Pearls','Brazilian Bum Bum Cream','Lash Idôle','Libre','Eye Tint','Shea Butter','Moisturizing Body Lotion','Soft Pinch Liquid Blush','Little Angel Cream Blush','peptide lip treatment']
function priority(p){if(filter==='Face'&&p.form)return -1000+p.i;const n=highlights.indexOf(p.name);return n<0?100+(p.i%23):n}

products.forEach((p,i)=>Object.assign(p,{i,s:0}))
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog')
let cart=[],limit=50,filter='All',stage=0,pos=0,method='',timer,seconds=0,brand='',query='',korean=false,chinese=false
const total=()=>subtotal()-saving(),shade=p=>p.options[p.s].label
const art=p=>`<img loading="lazy" src="${p.options[p.s].img}" alt="${p.brand} ${p.name} ${shade(p)}">`
function head(){
$('nav').innerHTML=['Shop','Checkout','Review'].map((x,i)=>i===stage?'<b>0'+(i+1)+' '+x+'</b>':x).join('　/　')
$('#bag').textContent=stage===2?'Receipt · £'+total():'Bag ('+cart.length+') · £'+total()
}
function shop(){
stage=0;head()
main.innerHTML=`<section class="hero row"><div><small>Beauty English　 /　 Shopping　 •　 Practice prices</small><h1>Build your beauty haul</h1><p>Compare two products. Which one is worth the money?</p></div><div class="budget"><small>My budget</small><br><select aria-label="Budget" onchange="limit=+this.value;shop()">${[30,50,75,100,150,200,300,500,0].map(x=>`<option value="${x}" ${x===limit?'selected':''}>${x?'£'+x:'Unlimited'}</option>`).join('')}</select><p>${left()}</p></div></section><div class="tabs">${['All','Lips','Face','Foundation','Eyes','Brows','Skincare','Masks','Body','Fragrance','Beauty Sets'].map(x=>`<button class="${x===filter?'dark':''}" onclick="filter='${x}';section=skin='';shop()">${x}</button>`).join('')}</div><div id="shelves"></div><div class="regions"><button class="${korean?'pink':''}" onclick="korean=!korean;luxury=chinese=false;shop()">K-Beauty ${korean?'✓':''}</button><button class="${chinese?'pink':'outline'}" onclick="chinese=!chinese;luxury=korean=false;shop()">C-Beauty ${chinese?'✓':''}</button><button class="${luxury?'dark':'outline'}" onclick="luxury=!luxury;korean=chinese=false;shop()">Luxury ${luxury?'✓':''}</button><button class="outline" onclick="wordBank()">Beauty English</button><button onclick="talk()">✧ Shop dialogue</button></div><div class="row tools"><input type="search" placeholder="Search by product, brand or shade" oninput="query=this.value;display()"><select aria-label="Brand" onchange="brand=this.value;display()"><option value="">All brands</option>${[...new Set(products.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b)).map(b=>`<option ${brand===b?'selected':''}>${b}</option>`).join('')}</select>${promoButton()}<b id="count"></b><button onclick="section=skin=brand=query='';filter='All';luxury=korean=chinese=false;shop()">Clear filters</button></div><div class="grid"></div>`
$('input').value=query;display()
}
const clean=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’®]/g,'')
function display(){
const words=clean(query.trim()).split(/\s+/)
const pool=products.filter(p=>{
if((filter!=='All'&&p.cat!==filter)||(brand&&p.brand!==brand)||(luxury&&!premium.has(p.brand))||(korean&&!p.k)||(chinese&&!p.china))return false
let common=clean([p.brand,p.name,p.type,p.cat,p.feel,p.group,p.brand==="Yves Saint Laurent"?"YSL":"",p.group==="Perfumes"?"perfume":""].join(' '))
let idx=p.options.findIndex(o=>words.every(w=>(common+' '+clean(o.label)).includes(w)))
if(idx>=0&&!words.every(w=>common.includes(w))&&!words.every(w=>(common+' '+clean(shade(p))).includes(w)))p.s=idx
return idx>=0})
categories(pool)
const matches=pool.filter(p=>inSection(p,section)&&inSkin(p,skin))
if(section==='Pink powders')for(const p of matches)if(!/pink/i.test(shade(p)))p.s=visibleOptions(p)[0].j
$('#count').textContent=matches.length+' / '+products.length
$('.grid').innerHTML=matches.sort((a,b)=>priority(a)-priority(b)).map(card).join('')||'<p>No matches. Choose another type or clear the filters.</p>'
}
function left(){return !limit?'£'+total()+' spent':limit>=total()?'£'+(limit-total())+' left':'<b class="warn">£'+(total()-limit)+' over budget</b>'}
function card(p){
let i=p.i,added=cart.some(x=>x.i===i&&x.s===p.s)
return `<section id="p${i}"><button class="photo" onclick="preview(${i})">${art(p)}</button><div class="row title"><small>${p.brand}</small><span>£${p.price}</span></div><b class="name">${p.name}</b><div class="sub">${p.type} ${p.kind?' · '+visibleOptions(p).length+' '+p.kind.toLowerCase()+(visibleOptions(p).length>1?"s":""):''}</div>${p.kind?`<select aria-label="${p.kind}" onchange="choose(${i},Number(this.value))">${visibleOptions(p).map(({j,...o})=>`<option value="${j}" ${p.s===j?'selected':''}>${o.label}</option>`).join('')}</select>`:'<p class="feel">'+p.feel+'</p>'}<footer><button onclick="preview(${i})">${p.chart||p.options[p.s].swatch?"Swatches":"View"}</button><button class="${added?'pink':'dark'}" onclick="${added?'checkout()':'add('+i+')'}">${added?'In bag ✓':'+ Add to bag'}</button></footer></section>`
}
function choose(i,j){products[i].s=j;$('#p'+i).outerHTML=card(products[i]);if(dlg.open)preview(i)}
function add(i){cart.push({...products[i]});dlg.close();refreshBag();choose(i,products[i].s)}
function preview(i){
let p=products[i]
modal('<div class="expanded">'+card(p).replace('id="p','id="test').replace('onclick="preview('+i+')"','')+detailsFor(p)+'</div>')
}

function modal(s){dlg.scrollTop=0;dlg.innerHTML='<div class="row"><small>Glow Club</small><button onclick="dlg.close()">Close ×</button></div>'+s;if(!dlg.open)dlg.showModal()}
function talk(){modal(`<h2>At the beauty counter</h2><p><b>Assistant</b>　What are you looking for today?</p><p><b>Shopper</b>　I’m looking for … Can I try …?</p><p><b>Assistant</b>　Of course! Take a closer look. What do you think?</p><p><b>Shopper</b>　This one is … but the other one is … I prefer … because …</p><p><b>Assistant</b>　How much have you got left?</p><p><b>Shopper</b>　I’ve got … left. I’ll take …</p>`)}

function items(edit){return cart.map((p,j)=>`<article>${art(p)}<div><b>${p.name}</b><p>${p.brand} · ${shade(p)||p.type}</p>${p.rating?'★ '+p.rating+'/5':''}</div>£${p.price}${edit?'<button onclick="cart.splice('+j+',1);checkout()">Remove</button>':''}</article>`).join('')+savingsLine()+'<h2>Total　£'+total()+'</h2>'}
function checkout(){
dlg.close();stage=1;head();scrollTo(0,0)
main.innerHTML=`<button class="outline" onclick="shop()">← Keep shopping</button><div class="row"><h1>Checkout</h1>${promoButton()}</div><div class="split"><section class="panel">${cart.length?items(true):'Your bag is empty. Pick a product first.'}</section><aside><small>Role play　 /　 Pretend payment</small><h2>Cash or card?</h2><p><b>Assistant</b>　That’s £${total()}, please. How would you like to pay?</p><p><b>Shopper</b>　Can I pay by card? / In cash, please.</p><div class="choices">${['Card','Cash'].map(x=>`<button class="${x===method?'dark':'outline'}" onclick="method='${x}';checkout()">${x}</button>`).join('')}</div><p>${left()}</p>${method==='Cash'?'<p>You give the assistant £'+cash()+'. How much change should you get?</p>':''}<p>Could I have a receipt, please?</p><button class="dark wide" onclick="pay()" ${!cart.length||!method||limit&&total()>limit?'disabled':''}>Pay £${total()}</button></aside></div>`
}
function cash(){return Math.ceil(total()/10)*10}
function receipt(){modal('<h2>Paid by '+method.toLowerCase()+' ✓</h2>'+items(false)+(method==='Cash'?'<p>Cash £'+cash()+' · Change £'+(cash()-total())+'</p>':'')+'<button class="dark wide" onclick="dlg.close()">Back to my review</button>')}
function pay(){stage=2;pos=0;head();review();receipt()}
function tick(){let el=$('#clock');if(el)el.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')}
function pause(){clearInterval(timer);timer=null}
function watch(){if(timer)pause();else timer=setInterval(()=>{seconds++;tick()},1000);review()}
let helpMode=0
function language(p){
const specific=specificLanguage(p);if(specific)return specific
const groups={
Lips:['How does it feel on your lips?','It feels … on my lips. After a drink, …','glossy — глянцевый|sticky — липкий|smooth — гладкий|sheer — полупрозрачный|comes off easily — легко стирается','It feels smooth on my lips, but I have to put it on again after a drink.'],
Face:['How does it look in daylight?','In daylight, it looks … I only need …','easy to blend — легко растушевать|a soft glow — лёгкое сияние|too bright — слишком яркий|a little goes a long way — хватает капельки|patchy — ложится пятнами','I only need a tiny bit. It’s easy to blend, but it looks brighter in daylight than I expected.'],
Eyes:['Is it easy to use? Does it last?','It takes me … to put it on. By the end of the day, …','bold — выразительный|easy to apply — легко нанести|smudges — размазывается|stays in place — держится|hard to remove — сложно смыть','It makes my eyes stand out. It stays in place all day, but it’s hard to remove.'],
Brows:['What do your brows look like?','My brows look … It takes … to get them right.','natural-looking — естественный|neat — аккуратный|too dark — слишком тёмный|easy to shape — легко придать форму|stays on — держится','My brows look neat in photos. I like the result, but it takes a bit of practice.'],
Skincare:['What is the texture like?','It feels … on my skin. After ten minutes, …','lightweight — лёгкий|creamy — кремовый|watery — водянистый|sinks in quickly — быстро впитывается|leaves a sticky layer — оставляет липкий слой','It feels cool on my skin. I love using it in the evening, but the packaging is hard to open.'],
Fragrance:['What does it smell like? When would you wear it?','At first I can smell … After an hour, …','fresh — свежий|floral — цветочный|fruity — фруктовый|woody — древесный|too strong — слишком резкий|fades quickly — быстро выветривается','It smells stronger than I expected at first. After an hour it’s softer. I’d wear it to a party.'],
'Beauty Sets':['What’s inside? Who would love this gift?','This set comes with … The best part is …','travel size — дорожный формат|full size — полный размер|a bargain — выгодная покупка|sold separately — продаётся отдельно|a great gift — отличный подарок','I’d share this set with my best friend. I love the packaging, but I wouldn’t use everything inside.']
}
if(/eyeliner|liquid liner/i.test(p.type+' '+p.name))return ['Can you draw a thin line?','The tip is … I can draw …','a sharp tip — острый кончик|a thin line — тонкая линия|glides on — легко скользит|smudges — размазывается|waterproof — водостойкий','I can draw a thin line really quickly. It looks great at first, but it smudges after a few hours.']
if(/mascara/i.test(p.type))return ['How do your lashes look?','My lashes look … after one coat.','lashes — ресницы|a coat — слой|adds volume — придаёт объём|clumps — образует комочки|flakes — осыпается','My lashes look longer after one coat, but the second coat makes them stick together.']
if(/patch/i.test(p.type))return ['Are the patches comfortable?','They feel … They stay on for …','thin — тонкие|noticeable — заметные|stay on — держатся|peel off — отклеиваются','They’re easy to put on, but you can see them in photos.']
return groups[p.cat]
}
function reviewHelp(p){
const [question,tryIt,words,example]=language(p)
const item=p.name+' from '+p.brand
const intro=pos?'Next up is '+item+'.':'Hey guys! I spent £'+total()+' at Glow Club. '+(saving()?'I saved £'+saving()+' with '+code+'! ':'')+'Was it worth it?'
const rows=[
[pos?'Move on':'Get their attention',intro,pos?'Now let’s talk about … / I was curious about …':'Everyone’s talking about … Is it really that good?'],
['Show your pick',(pos?'':'First up is '+item+'. ')+'I chose '+(shade(p)||'this one')+' because …','I’ve wanted to try this for ages. / The first thing I noticed was …'],
['Try it out',tryIt,question],
['Give both sides','My favourite thing is … because … But …','I thought it would be … It’s actually … / It’s easier to use than …'],
['Talk about the price','At £'+p.price+', I think it’s … because …','It’s worth the money. / It’s too expensive for me. / I’d wait for a sale.'],
['Rate it','I’d give it '+(p.rating||'…')+' out of five because …','I’d recommend it to someone who … / I wouldn’t buy it again because …']]
return `<aside class="coach"><small>Creator challenge · 60 seconds</small><h2>My honest review</h2><div class="modes">${['Plan','Words','Example','Solo'].map((s,i)=>`<button class="${i===helpMode?'dark':'outline'}" onclick="helpMode=${i};review()">${s}</button>`).join('')}</div>${[
'<p>Imagine you’ve tried it. Tap a step for another idea.</p>'+rows.map(([title,line,extra],i)=>`<details><summary><b>${i+1} · ${title}</b><span>${line}</span></summary><p>${extra}</p></details>`).join(''),
'<button class="pink wide" onclick="wordBank(bestTopic(cart[pos]))">Explore all topics →</button><h3>'+bestTopic(p)+'</h3>'+phraseRows(bestTopic(p))+'<h3>'+question+'</h3>'+words.split('|').map(w=>`<details><summary>${w.split(' — ')[0]}</summary>${w.split(' — ')[1]}</details>`).join('')+'<p>Tap a word for the Russian meaning.</p><h3>Sound like a creator</h3><p>Honestly, … • Here’s the thing … • Guess what? • The only problem is … • So, would I buy it again?</p><p><b>Compare</b>　much better than … • not as … as … • a bit more expensive than …</p>',
`<h3>One possible review</h3><p>${intro} ${pos?'':'First up is '+item+'.'} ${shade(p)?'I went for '+shade(p)+'.':''}</p><p>${example}</p><p>At £${p.price}, I think it’s a little expensive. I’d give it four out of five. I’d buy it again on sale.</p><p><b>Your turn</b>　Change two details and give your own score.</p>`,
'<h3>No script this time!</h3><p>Start the timer. Show your pick, describe it and give your honest opinion. Finish with a score and a reason.</p><p>Imagine a viewer asks, “Would you spend your own money on it?”</p>'
][helpMode]}</aside>`
}
function review(){
const opened=[...document.querySelectorAll(".coach details")].map(x=>x.open),same=$(".coach .dark")?.textContent===["Plan","Words","Example","Solo"][helpMode]&&$(".studio small")?.textContent===`Product ${pos+1} of ${cart.length}`
let p=cart[pos]
main.innerHTML=`<div class="row"><h1>My beauty haul</h1><div><strong id="clock"></strong> <button class="dark" onclick="watch()">${timer?'Pause':'Start timer'}</button> <button onclick="pause();seconds=0;review()">Reset timer</button></div></div><div class="split speaking"><section class="panel studio"><small>Product ${pos+1} of ${cart.length}</small>${art(p)}<h2>${p.name} · £${p.price}</h2>${p.brand} · ${shade(p)||p.type}<p>${p.feel}</p><div class="stars">${[1,2,3,4,5].map(x=>`<button aria-label="${x} stars" class="${x<=p.rating?'lit':''}" onclick="cart[pos].rating=${x};review()">★</button>`).join('')}</div><footer><button class="outline" ${pos?'':'disabled'} onclick="pos--;review()">← Previous</button><button class="dark" onclick="${pos===cart.length-1?'finish()':'pos++;review()'}">${pos===cart.length-1?'Pick a favourite':'Next product →'}</button></footer></section>${reviewHelp(p)}</div>`
if(same)document.querySelectorAll('.coach details').forEach((d,i)=>d.open=!!opened[i]);else scrollTo(0,0)
tick()
}
function finish(){pause();
main.innerHTML=`<h1>My final verdict</h1><div class="split"><section class="panel"><small>Pick your favourite</small>${cart.map((p,j)=>`<article>${art(p)}<div>${p.brand} ${p.name} · ${shade(p)||p.type}<p>${p.rating||'–'}/5</p></div><button class="outline" onclick="fave(${j})">Choose</button></article>`).join('')}</section><aside id="end">Which product would you buy again? Why?</aside></div><button onclick="review()">← Review</button> <button class="dark" onclick="restart()">New haul</button>`
}
function fave(j){pause();let p=cart[j];$('#end').innerHTML=`<small>My top pick　 /　 ${seconds}s</small><h2>${p.brand} ${p.name} ${shade(p)?"— "+shade(p):""}</h2><p>My top pick is … because … I’d buy it again if …</p><p>${cart.length>1?'It’s better than … because …':'I’d also like to try …'}</p><p>What should I try next? Let me know in the comments!</p><hr><p><b>One last question</b>　Which three new phrases could you use next time you go shopping?</p><details><summary>GoGetter 3 · Final lesson</summary>What can you do in English now that you could not do at the start of the course?</details>`}
function restart(){modal('<h2>Clear your bag and ratings?</h2><button class="dark" onclick="location.reload()">Start again</button>')}
$('#logo').onclick=()=>stage===2?restart():shop()
$('#bag').onclick=()=>stage===2?receipt():checkout()
shop()













