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
let prompt=set?'Who would you give this set to? Which item would they use first?':perf?'Is it sweet, fresh or warm? When would you wear it?':p.kind==='Shade'?'Which shade would you wear to a party? Why?':'Would you buy this? Why or why not?'
return `<div class="info"><small>${set?'What’s inside':perf?'Scent profile':'Tester notes'}</small><p>${p.feel}</p>
${o.swatch?'<b>Swatch · '+o.label+'</b><img class="swatch" src="'+o.swatch+'" alt="'+o.label+' swatch">':''}
${p.chart?'<details open><summary>Swatches</summary><img class="chart" src="'+p.chart+'" alt="Shade comparison"></details>':''}
${p.kind?'<div class="samples">'+p.options.map((v,j)=>`<button title="${v.label}" class="${j===p.s?'picked':''}" onclick="choose(${p.i},${j})"><img src="${v.swatch||v.img}" alt="${v.label}"></button>`).join('')+'</div>':''}
<p>${prompt}</p></div>`
}
products.forEach((p,i)=>Object.assign(p,{i,s:0}))
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog')
let cart=[],limit=50,filter='All',stage=0,pos=0,method='',timer,seconds=0,brand='',query='',korean=false
const total=()=>subtotal()-saving(),shade=p=>p.options[p.s].label
const art=p=>`<img src="${p.options[p.s].img}" alt="${p.brand} ${p.name} ${shade(p)}">`
function head(){
$('nav').innerHTML=['Shop','Checkout','Review'].map((x,i)=>i===stage?'<b>0'+(i+1)+' '+x+'</b>':x).join('　/　')
$('#bag').textContent=stage===2?'Receipt · £'+total():'Bag ('+cart.length+') · £'+total()
}
function shop(){
stage=0;head()
main.innerHTML=`<section class="hero row"><div><small>GoGetter 3　 /　 Final lesson　 •　 Practice prices</small><h1>Build your beauty haul</h1><p>Compare two products. Which one is worth the money?</p></div><div class="budget"><small>My budget</small><br><select aria-label="Budget" onchange="limit=+this.value;shop()">${[30,50,75,100,150,200,300,500,0].map(x=>`<option value="${x}" ${x===limit?'selected':''}>${x?'£'+x:'Unlimited'}</option>`).join('')}</select><p>${left()}</p></div></section><div class="tabs">${['All','Lips','Face','Eyes','Brows','Skincare','Fragrance','Beauty Sets'].map(x=>`<button class="${x===filter?'dark':''}" onclick="filter='${x}';shop()">${x}</button>`).join('')}<button class="${korean?'pink':''}" onclick="korean=!korean;shop()">K-Beauty ${korean?'✓':''}</button><button onclick="talk()">✧ Shop dialogue</button></div><div class="row tools"><input type="search" placeholder="Search by product, brand or shade" oninput="query=this.value;display()"><select aria-label="Brand" onchange="brand=this.value;display()"><option value="">All brands</option>${[...new Set(products.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b)).map(b=>`<option ${brand===b?'selected':''}>${b}</option>`).join('')}</select>${promoButton()}<b id="count"></b><button onclick="brand=query='';filter='All';korean=false;shop()">Clear filters</button></div><div class="grid"></div>`
$('input').value=query;display()
}
const clean=x=>x.toLowerCase().replace(/['’®]/g,'')
function display(){
const words=clean(query.trim()).split(/\s+/)
const matches=products.filter(p=>{
if((filter!=='All'&&p.cat!==filter)||(brand&&p.brand!==brand)||(korean&&!p.k))return false
let common=clean([p.brand,p.name,p.type,p.cat,p.feel,p.type==="Eau de parfum"?"perfume":""].join(' '))
let idx=p.options.findIndex(o=>words.every(w=>(common+' '+clean(o.label)).includes(w)))
if(idx>=0&&!words.every(w=>common.includes(w))&&!words.every(w=>(common+' '+clean(shade(p))).includes(w)))p.s=idx
return idx>=0})
$('#count').textContent=matches.length+' / '+products.length
$('.grid').innerHTML=matches.map(card).join('')||'<p>No matches. Try clearing the filters.</p>'
}
function left(){return !limit?'£'+total()+' spent':limit>=total()?'£'+(limit-total())+' left':'<b class="warn">£'+(total()-limit)+' over budget</b>'}
function card(p){
let i=p.i,added=cart.some(x=>x.i===i&&x.s===p.s)
return `<section id="p${i}"><button class="photo" onclick="preview(${i})">${art(p)}</button><div class="row title"><small>${p.brand}</small><span>£${p.price}</span></div><b class="name">${p.name}</b><div class="sub">${p.type} ${p.kind?' · '+p.options.length+' '+p.kind.toLowerCase()+'s':''}</div>${p.kind?`<select aria-label="${p.kind}" onchange="choose(${i},this.selectedIndex)">${p.options.map((o,j)=>`<option ${p.s===j?'selected':''}>${o.label}</option>`).join('')}</select>`:'<p class="feel">'+p.feel+'</p>'}<footer><button onclick="preview(${i})">${p.chart||p.options[p.s].swatch?"Swatches":"View"}</button><button class="${added?'pink':'dark'}" onclick="${added?'checkout()':'add('+i+')'}">${added?'In bag ✓':'+ Add to bag'}</button></footer></section>`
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
'<h3>'+question+'</h3>'+words.split('|').map(w=>`<details><summary>${w.split(' — ')[0]}</summary>${w.split(' — ')[1]}</details>`).join('')+'<p>Tap a word for the Russian meaning.</p><h3>Sound like a creator</h3><p>Honestly, … • Here’s the thing … • Guess what? • The only problem is … • So, would I buy it again?</p><p><b>Compare</b>　much better than … • not as … as … • a bit more expensive than …</p>',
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
function fave(j){pause();let p=cart[j];$('#end').innerHTML=`<small>My top pick　 /　 ${seconds}s</small><h2>${p.brand} ${p.name} ${shade(p)?"— "+shade(p):""}</h2><p>My top pick is … because … I’d buy it again if …</p><p>${cart.length>1?'It’s better than … because …':'I’d also like to try …'}</p><p>What should I try next? Let me know in the comments!</p><hr><p><b>One last question</b>　What can you do in English now that you couldn’t do at the start of GoGetter 3?</p>`}
function restart(){modal('<h2>Clear your bag and ratings?</h2><button class="dark" onclick="location.reload()">Start again</button>')}
$('#logo').onclick=()=>stage===2?restart():shop()
$('#bag').onclick=()=>stage===2?receipt():checkout()
shop()






