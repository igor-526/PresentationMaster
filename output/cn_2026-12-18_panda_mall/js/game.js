const main=document.querySelector('main'), key='pandaMall18', colors=['#ff7861','#47c7a5','#92aefa','#ef99cc','#efb435','#bb8de8']
const fresh=()=>({p:[],turn:0,done:[],auto:true})
let s=JSON.parse(localStorage.getItem(key)||'null')||fresh(),r,k
const save=()=>localStorage.setItem(key,JSON.stringify(s)),cur=()=>s.p[s.turn],esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const pic=n=>`<i style="background-position:${n%4*100/3}% ${Math.floor(n/4)*25}%"></i>`
const btn=(label,action,c='')=>`<button class="${c}" onclick="${action}">${label}</button>`,row=x=>'<div class="row">'+x+'</div>',cn=x=>'<div class="cn">'+x+'</div>',hint=(a,b='Перевод и пиньинь')=>`<details><summary>${b}</summary><div class="tip">${a}</div></details>`
const titles=['Вход','Бургерная','Фруктовый рынок','Лаборатория','Мир животных','Чьи рюкзаки?','Угадай, кто я','Кто нашёл звезду?','Коробки с сюрпризом'],minutes=[3,10,8,12,6,5,6,6,4]
const limit=n=>[0,7,6,9+s.p.length,6,4,4,4,1][n]
function go(id){save();location.hash=id;render();window.scrollTo(0,0)}
function setup(n){s=fresh();s.p=Array.from({length:n},(_,i)=>({name:'Игрок '+(i+1),av:i%8,cash:100,m:[i%6,...Array(5).fill(i%2)]}));go('players')}
function start(){s.p.forEach((p,i)=>p.name=p.name.trim()||'Игрок '+(i+1));go('story')}
function home(){return `<section class="hero">${pic(0)}<div><small>YCT 2　 /　 60 МИНУТ　 /　 比一比</small><h1>Panda <em>Mall</em></h1><p>Ночной квест за золотой звездой</p><br>${btn('Индивидуально','setup(1)','hot')}${btn('В группе',"document.querySelector('#count').hidden=false",'go')}<div id="count" hidden><p>Сколько игроков?</p>${[2,3,4,5,6].map(n=>btn(n,'setup('+n+')')).join('')}</div>${s.p.length?btn('Продолжить',"go('map')"):''}</div></section>`}
function avatar(i){return i===8?sprite(8):pic(8+i)}
function players(){
let n=s.edit||0,p=s.p[n]
return `<section class="casting"><small>01　 /　 КОМАНДА</small><h2>Выбери героя</h2>
<div class="cast">${s.p.map((x,i)=>btn(avatar(x.av)+esc(x.name),'s.edit='+i+';render()',i===n?'active':'')).join('')}</div>
<label>Имя игрока <input maxlength="14" onfocus="this.select()" value="${esc(p.name)}" oninput="s.p[${n}].name=this.value;document.querySelector('.cast .active').lastChild.textContent=this.value||' ';save()"></label>
<div class="avatars">${['Панда','Лис','Кошка','Капибара','Космокот','Золотая панда','Сёрфер','Дракон',...(localStorage.getItem('pandaPhoenix')?['Феникс']:[])].map((name,i)=>btn(avatar(i)+name,'s.p['+n+'].av='+i+';render()',p.av===i?'active':'')).join('')}</div>
${btn('Назад',"go('home')")}${btn('Получить задание →','start()','go')}</section>`}
function turn(){s.turn=(s.turn+1)%s.p.length}
function wallets(){return s.p.map((p,i)=>btn(avatar(p.av)+esc(p.name)+' · '+p.cash+' 元',`s.turn=${i};render()`,'wallet '+(i===s.turn?'active':'')).replace('<button','<button style="--c:'+colors[i]+'"')).join('')}
function rewards(){
if(r===8||r===1&&k===1||r===3&&k>4&&k<=4+s.p.length)return ''
let paid=s.paid?.[r+'-'+k]
return paid?'<strong>✓ '+esc(paid.name)+' +'+paid.v+' 元</strong>':btn('+5 元','award(5)','hot')+btn('+10 元','award(10)','hot')
}
function award(v){
s.paid??={}
if(s.paid[r+'-'+k])return
s.paid[r+'-'+k]={name:cur().name,v}
cur().cash+=v;save()
document.querySelector('#money').innerHTML=wallets()
document.querySelector('#reward').innerHTML=rewards()
}
function story(){return `<section class="story"><small>PANDA MALL　 /　 21:00</small><h1>Звезда <em>пропала</em></h1>
<p>До шоу остался час. С крыши Panda Mall исчезла золотая звезда. Без неё сцена не загорится.</p>
<p>Камера заметила четырёх друзей. Один из них нашёл звезду и спрятал её в надёжном месте. Кто именно?</p>
<p>Сравнивайте предметы с помощью <b>比 bǐ</b>. За каждый этап получите ключ, за ответы — юани. Шесть ключей откроют запись камеры.</p>
<p>По четырём уликам найдите хранителя звезды, включите шоу и выберите приз.</p>
${btn('К героям',"go('players')")}${btn('Начать поиски →',"go('map')",'go')}</section>`}
function mapPage(){return '<section><h2>Карта Panda Mall</h2>'+btn('Легенда',"go('story')")+'<p>Начните с бургерной. Соберите 6 ключей, чтобы увидеть запись камеры.</p><div class="grid">'+titles.slice(1).map((t,i)=>btn(pic(i===7?0:i+1)+(s.done.includes(i+1)?'✓ ':'')+t+'<small>'+minutes[i+1]+' мин</small>',`enterRoom(${i+1})`,'tile')).join('')+'</div>'+hint('После ответа нажмите +5 или +10. Имя выделенного игрока показывает, чей ход. Нажмите на имя для ручного выбора. «Дальше» засчитывает этап после последней карточки. Можно пропускать задания. Для свободного маршрута все этажи доступны преподавателю.','Как вести урок')+'</section>'}
function finishRoom(){if(!s.done.includes(r))s.done.push(r);go('map')}
function rail(){
return '<div class="rail"><strong>'+titles[r]+'</strong><div>'+Array.from({length:limit(r)},(_,i)=>btn(r===1?['Правило','Бургер 1','Бургер 2','Фри 1','Фри 2','Кола 1','Кола 2'][i]:i+1,`go('room-${r}-${i+1}')`,k===i+1?'active':'')).join('')+'</div></div>'
}
function next(){s.temp=null;if(k===limit(r)){if(!s.done.includes(r))s.done.push(r);go('map');return}
if(s.auto && !(r===1&&k===1))turn();if(r===3&&k>=4&&k<4+s.p.length)s.turn=k-4;go('room-'+r+'-'+(k+1))}
function enterRoom(n){if((n===7&&s.done.filter(x=>x<7).length<6||n===8&&!s.done.includes(7))&&!confirm("Этап ещё закрыт. Открыть досрочно для этого занятия?"))return;go("room-"+n+"-1")}
function render(){speaker?.pause();
save();let hash=location.hash.slice(1),m=/^room-([1-8])-([1-9]\d?)$/.exec(hash)
if(!s.p.length||!(m||['map','players','story'].includes(hash))||m&&+m[2]>limit(+m[1])){main.innerHTML=home();return}
if(hash==='story'){main.innerHTML=story();return}
if(hash==='players'){main.innerHTML=players();return}
r=m?+m[1]:0;k=m?+m[2]:0
let body=r?'<section class="room r'+r+'">'+rail()+[null,burger,fruit,lab,animals,bags,guess,caseFile,shop][r]()+'<div id="feedback" role="status"></div></section>':mapPage()
main.innerHTML=`<nav><strong>PANDA MALL　比一比</strong><div id="money">${wallets()}</div>${btn('Карта · '+s.done.filter(x=>x<7).length+'/6',"go('map')")}</nav>`+body+
(r?row((k>1?btn('← Назад',`go('room-${r}-${k-1}')`):'')+'<span id="reward">'+rewards()+'</span>'+(s.p.length>1?btn('Сменить игрока','turn();render()')+btn(s.auto?'По очереди':'Вручную','s.auto=!s.auto;render()'):'')+(r<8?(k<limit(r)?btn('Пропустить этап','finishRoom()'):'')+btn(k===limit(r)?'Завершить этап ✓':'Дальше →','next()','go'):'')):'')+
'<footer>'+btn('Новая игра',"if(confirm('Сбросить имена, покупки и баллы?')){s=fresh();go('home')}")+'</footer>'
}
window.onhashchange=render
const words={'汉堡':'hànbǎo · бургер','薯条':'shǔtiáo · фри','可乐':'kělè · кола','苹果':'píngguǒ · яблоко','香蕉':'xiāngjiāo · банан','猫':'māo · кот','狗':'gǒu · собака','熊猫':'xióngmāo · панда','鱼':'yú · рыба','鸟':'niǎo · птица','大':'dà · больше','小':'xiǎo · меньше','长':'cháng · длиннее','高':'gāo · выше','多':'duō · больше по количеству','贵':'guì · дороже','便宜':'piányi · дешевле','好吃':'hǎochī · вкуснее'}
const icons={汉堡:'🍔',薯条:'🍟',可乐:'🥤',苹果:'🍎',香蕉:'🍌',猫:'🐈',狗:'🐕',熊猫:'🐼',鱼:'🐟',鸟:'🐦'}
function art(i,size){return `<span class="art" style="width:${size}px;background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></span>`}
function item(w,size,price=''){return `<article><div class="item">${art(['苹果','香蕉','熊猫','猫','狗','鸟','鱼'].indexOf(w),size*1.75)}</div>${cn(w)}${r===2?'':'<small>'+words[w]+'</small>'}${price}</article>`}
let speaker
function voice(x){return /[一-龥]/.test(x)?btn('▶ Слушать',"speak('"+x+"',this)",'listen'):''}
function speak(x,el){
speaker?.pause()
speaker=new Audio('assets/'+x+'.wav')
speaker.onended=()=>el.textContent='▶ Слушать'
document.querySelectorAll('.listen').forEach(b=>b.textContent='▶ Слушать')
el.textContent='♫ Слушаем'
speaker.play().catch(()=>el.textContent='Повторить')
}
const answer=(x,y='')=>hint(cn(x)+voice(x)+reading(x)+y,'Показать ответ')
function burger(){
let type=k<=3?0:k<=5?1:2
let [w,unit,labels]=[['汉堡','个',['Тройной','Мини']],['薯条','份',['180 г  ·  14 元','90 г  ·  8 元']],['可乐','杯',['300 мл  ·  6 元','500 мл  ·  9 元']]][type]
let [title,task,win,adj]=[
['Как сказать «этот бургер больше того»?','',0,'大'],
['Два бургера по одной цене','Какой ты возьмёшь, если очень голоден? Покажи на него и скажи, что он больше второго.',0,'大'],
['А теперь поменяй точку отсчёта','Начни с мини-бургера. Как сказать ту же мысль со словом «меньше»?',1,'小'],
['Одну порцию на двоих','Друг предлагает взять 90 г. Покажи другую порцию и скажи, что в ней больше картошки.',0,'多'],
['Друг хочет сэкономить','Ответь за него. Покажи на порцию за 8 юаней и объясни, что она дешевле второй.',1,'便宜'],
['Какой стакан взять на двоих?','Покажи на больший стакан и скажи, что в нём больше колы.',1,'多'],
['Стоит ли доплачивать?','Друг выбрал 500 мл. Предупреди его, что этот стакан дороже маленького.',1,'贵']
][k-1]
let first='这'+unit+w,last='那'+unit+w,phrase=first+'比'+last+adj+'。'
let cards=labels.map((label,i)=>{
let n=type===0?i:type+1,small=type===1&&i===1||type===2&&i===0
let food=`<span class="food ${small?'mini':''}" style="background-position:${n%2*100}% ${Math.floor(n/2)*100}%"></span>`
return btn(food+'<strong>'+label+(type===0&&k>1?'　18 元':'')+'</strong>',k===1?"go('room-1-"+(i+2)+"')":'point(this,'+(i===win)+')','meal '+(k===1?(i?'blue':'pink'):''))
}).join('')
if(k===1)return `<div class="rule"><h2>Как сравнить две вещи?</h2>
<div class="formula"><span>A</span> + <span>比</span> + <span>B</span> + <span>прилагательное</span></div>
<p>Начни с того, что описываешь (A). После 比 bǐ назови то, с чем сравниваешь (B).<br>В конце скажи, чем они отличаются. В этой формуле 很 не нужно.</p>
<div class="lesson"><div class="meals">${cards}</div><div class="brief"><small>ПРИМЕР</small>
<div class="formula sample"><span>这个汉堡</span><span>比</span><span>那个汉堡</span><span>大。</span></div>
${reading(phrase)}<p>Этот бургер больше того.</p>${voice(phrase)}</div></div></div>`
return '<h2>'+title+'</h2><div class="lesson"><div class="meals">'+cards+'</div><div class="brief">'+('<div class="foodword">'+w+'<span>'+words[w]+'</span></div><p>'+task+'</p><div class="prompt">'+cn(first+'　比　'+last+'　？')+'</div><p>Нажми на то, с чего начнёшь. Выбери последнее слово и произнеси всю фразу.</p>'+[['大','小'],['多','便宜'],['贵','多']][type].map(x=>btn(x,"ending(this,"+(x===adj)+")",'ending')).join('')+answer(phrase))+'</div></div>'
}
function point(el,ok){
document.querySelectorAll('.meal').forEach(x=>x.classList.remove('right','wrong'))
el.classList.add(ok?'right':'wrong')
document.querySelector('#feedback').textContent=ok?'Теперь закончи предложение.':'С какого предмета нужно начать?'
}
function ending(el,ok){
if(!document.querySelector('.meal.right')){document.querySelector('#feedback').textContent='Сначала покажи, о какой порции говоришь.';return}
document.querySelectorAll('.ending').forEach(x=>x.classList.remove('right','wrong'))
el.classList.add(ok?'right':'wrong')
document.querySelector('#feedback').textContent=ok?'Получилось! Произнеси фразу целиком и сверь с записью.':'Подумай, что сравниваешь — размер, количество или цену.'
if(ok)document.querySelector('.prompt').innerHTML=cn(document.querySelector('.prompt').textContent.replace('？',el.textContent+'。'))
}
function pick(i,win,text,yes='Верно! Скажи сравнение целиком.'){
return btn(text,`checkPick(this,${i===win},'${yes}')`,'choice')
}
function checkPick(el,ok,yes){
document.querySelectorAll('.choice').forEach(x=>x.classList.remove('right','wrong'))
el.classList.add(ok?'right':'wrong')

document.getElementById('feedback').textContent=ok?yes:'Проверь ещё раз и попробуй другой вариант.'
}
const fNames=['草莓','葡萄','西瓜','橘子','桃子','菠萝','芒果','苹果','香蕉']
const fHints=['cǎoméi · клубника','pútao · виноград','xīguā · арбуз','júzi · мандарин','táozi · персик','bōluó · ананас','mángguǒ · манго','píngguǒ · яблоко','xiāngjiāo · банан']
const stalls=[
[0,8,16,6,'草莓比香蕉便宜。','草莓比香蕉贵。',1],
[3,1,7,12,'葡萄比橘子贵。','葡萄比橘子贵。',0],
[4,7,9,5,'苹果比桃子贵。','苹果比桃子便宜。',1],
[2,5,6,11,'Возьми то, что дешевле ананаса.','西瓜比菠萝便宜。',0],
[6,3,13,8,'Какой фрукт дороже мандарина?','芒果比橘子贵。',0],
[0,6,16,13,'Что вкуснее? Выбери свой фрукт и защити выбор.','我觉得草莓比芒果好吃。',-1]]
function sprite(i,file='pets'){return `<span class="sprite" style="background-image:url(assets/${file}.png);background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></span>`}
function fruit(){
let [a,b,x,y,q,line,win]=stalls[k-1],lie=k<4
let cards=[a,b].map((id,i)=>'<article>'+sprite(id,'fruits')+cn(fNames[id])+'<strong>'+(i?y:x)+' 元</strong>'+(lie?'':'<br>'+btn('Выбрать','taste(this,'+i+')','choice'))+'</article>').join('')
return '<h2>'+ (lie?'Можно верить продавцу?':k===6?'Битва вкусов':'Собери фруктовый бокс')+'</h2><div class="lesson"><div class="meals">'+cards+'</div><div class="brief"><small>ЦЕНА ЗА 500 Г</small>'+(lie?cn(q)+voice(q)+'<p>Сверь цены. Если продавец ошибся, исправь его с помощью 比.</p>'+['对 ✓','不对 ✗'].map((v,i)=>pick(i,win,v,'Верно! Теперь сравни цены вслух.')).join(''):'<p>'+q+'</p><p>Сравни оба фрукта с помощью 比.</p>')+hint([a,b].map(id=>fNames[id]+' '+fHints[id]).join('<br>')+'<br>贵 guì · дороже　便宜 piányi · дешевле<br>我觉得 wǒ juéde · я считаю　好吃 hǎochī · вкуснее','Подсказка')+'<div id="model">'+answer(line,k===6?'Можно выбрать любой фрукт.':'')+'</div></div></div>'}
function taste(el,i){
let t=stalls[k-1]
checkPick(el,t[6]===i||k===6,k===6?'Сравни свой выбор с выбором друга.':'В корзине! Объясни выбор с помощью 比.')
if(k===6)document.querySelector('#model').innerHTML=answer(i?'我觉得芒果比草莓好吃。':t[5])
}
const parts=['Цвет','眼睛 yǎnjing · глаза','耳朵 ěrduo · уши','鼻子 bízi · нос','头发 tóufa · волосы','个子 gèzi · рост']
let uid=0
function monster([c,e,u,n,h,t]){
let id='m'+uid++,paint='url(#'+id+')',eye=e?31:18
return `<svg class="monster" viewBox="0 0 250 260">
<defs><radialGradient id="${id}" cx=".35" cy=".22" r=".86"><stop stop-color="#fff"/><stop offset=".27" stop-color="${colors[c]}"/><stop offset=".68" stop-color="${colors[c]}"/><stop offset="1" stop-color="#452075"/></radialGradient><radialGradient id="${id}i" cy=".75"><stop stop-color="#72ffff"/><stop offset=".58" stop-color="#4267fa"/><stop offset="1" stop-color="#150c39"/></radialGradient></defs>
<ellipse cx="125" cy="245" rx="85" ry="9" fill="#06041e"/>
<g transform="translate(0 ${t?0:49}) scale(1 ${t?1:.8})" fill="${paint}">
<ellipse cx="125" cy="185" rx="65" ry="60"/>
${[1,-1].map(d=>`<g transform="translate(125 0) scale(${d} 1)">
<ellipse cx="49" cy="226" rx="35" ry="22"/><ellipse cx="68" cy="186" rx="21" ry="34" transform="rotate(-30 68 186)"/>
<g transform="translate(78 82) rotate(35) scale(${u?1:.52})"><ellipse cy="-25" rx="31" ry="65"/><ellipse cy="-30" rx="18" ry="42" fill="#ad3965"/></g></g>`).join('')}
<rect x="34" y="44" width="182" height="154" rx="76"/>
${[79,171].map(x=>`<g transform="translate(${x} 121) scale(${eye/30})"><circle r="33" fill="#fff"/><circle r="30" fill="url(#${id}i)"/><circle cy="-4" r="21" fill="#090a23"/><circle cx="-10" cy="-13" r="9" fill="white"/><circle cx="9" cy="9" r="4" fill="white"/></g><ellipse cx="${x}" cy="161" rx="15" ry="6" fill="#ff6998" opacity=".8"/>`).join('')}
<path d="M110 163 Q125 185 140 163" fill="#5d1644" stroke="#39112e" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="125" cy="141" rx="${n?22:9}" ry="${n?16:7}" fill="#381437"/><ellipse cx="122" cy="${n?133:138}" rx="5" ry="2" fill="white"/>
<path d="M37 106 Q31 48 100 36 Q126 34 158 7 Q160 27 148 34 Q211 26 216 106 Q179 100 164 67 Q143 96 95 89 L110 71 Z"/>
${h?[1,-1].map(d=>`<path transform="translate(125 0) scale(${d} 1)" d="M50 44 Q114 37 105 130 Q97 194 120 214 Q57 214 84 119 Q90 80 50 44Z"/>`).join(''):''}
</g></svg>`}
function rescue(el,ok){
if(!ok){checkPick(el,false,'');return}
s.rescued??={}
let unlock=!s.rescued[k]&&Object.keys(s.rescued).length===3
s.rescued[k]=true;save();render()
if(unlock){
localStorage.setItem('pandaPhoenix','yes')
main.insertAdjacentHTML('beforeend','<dialog class="prize"><small>4 / 4　 ·　 НОВЫЙ АВАТАР</small>'+sprite(8)+'<h2>Феникс проснулся!</h2><p>Теперь он доступен всей команде и в следующих играх на этом компьютере.</p>'+btn('Продолжить','this.closest(&quot;dialog&quot;).close()','go')+'</dialog>')
document.querySelector('.prize').showModal()
}
document.querySelector('#feedback').textContent='Помощник найден! Назови отличие с помощью 比.'
}
function mission(){
let win=[0,0,1,1,0][k],ids=[2*k-2+win,2*k-1-win]
let line=(win?'小绿':'小红')+'的'+parts[k].split(' ')[0]+'比'+(win?'小红':'小绿')+'的'+parts[k].split(' ')[0]+(k===4?'长':'大')+'。'
let task=['','В тоннеле погас свет. У кого глаза больше?','Кто услышит тихий сигнал? Ищи уши побольше.','Кто учует след? Ищи нос побольше.','У кого волосы длиннее? Найди последнего помощника.'][k]
let done=Object.keys(s.rescued||{}).length
return '<h2>Пробуди золотого феникса</h2><div class="lesson"><div class="meals">'+ids.map((id,i)=>btn(sprite(id)+cn(i?'小绿':'小红'),'rescue(this,'+(i===win)+')','choice pet '+(s.rescued?.[k]&&i===win?'right':''))).join('')+'</div><div class="brief"><small>ЭНЕРГИЯ　'+done+' / 4</small><progress value="'+done+'" max="4"></progress>'+(done===4?'<div class="hatch">'+sprite(8)+'<div>Феникс проснулся!<br>'+btn('Взять аватар','cur().av=8;render()')+'</div></div>':'')+'<p>'+task+'</p><p>Выбери помощника и объясни свой выбор.</p>'+hint(parts[k]+'　'+(k===4?'长 cháng · длиннее':'大 dà · больше'),'Подсказка')+answer(line)+'</div></div>'
}
const red=[0,1,0,1,0,1],green=[1,0,1,0,1,0]

function lab(){if(k<=4)return mission()
let count=s.p.length
if(k>4&&k<=4+count){
let i=k-5,p=s.p[i]
return '<h2>'+esc(p.name)+' · Создай своего героя</h2>'+row('<article>'+monster(p.m)+'<br>'+btn('⚡ Случайный герой','s.p['+i+'].m=Array.from({length:6},(_,j)=>Math.floor(Math.random()*(j?2:6)));render()','hot')+'</article><div>'+parts.map((v,j)=>'<div>'+btn(v+' ↻',`s.p[${i}].m[${j}]=(s.p[${i}].m[${j}]+1)%${j?2:6};render()`)+'</div>').join('')+'</div>')+'<p>Нажимай на признаки, чтобы менять внешность. Монстр сохранится автоматически.</p>'
}
let j=k<=4?k:k-4-count,a=red,b=green,names=['小红','小绿']
if(k>4){let i=(j-1)%count,l=(i+1)%count;a=s.p[i].m;b=count>1?s.p[l].m:green;names=[esc(s.p[i].name),count>1?esc(s.p[l].name):'Панда']}
if(s.temp===k){b=b.slice();b[j]=1-a[j]}let same=a[j]===b[j],adj=j===5?'高':j===4?'长':'大',w=parts[j].split(' ')[0],pair=a[j]?[0,1]:[1,0]
let title=k<=4?'Сбой в лаборатории · найди мутанта':'Дуэль героев · '+j+'/5'
let task=['','Кто видит в темноте? Найди большие глаза.','Кто услышит сигнал? Ищи большие уши.','Кто учует след? Найди нос побольше.','Кого выдадут длинные волосы?','Кто дотянется до выключателя?'][j]
let line=pair.map(i=>(i?'小绿':'小红')+'的'+w).join('比')+adj+'。'
return '<h2>'+title+'</h2><p>'+task+'</p>'+row([a,b].map((m,i)=>'<article class="scan">'+monster(m)+cn(i?'小绿':'小红')+(k<=4?'':names[i]+'<br>')+(same?'':pick(i,pair[0],'Сканировать','Сигнал пойман! Объясни, чем отличается монстр.'))+'</article>').join(''))+(same?'<p>Признаки совпали! Запусти мутацию копии второго монстра.</p>'+btn('⚡ Мутация','swapFeature('+j+')','hot'):hint(parts[j]+'　'+adj+' '+words[adj],'Подсказка')+answer(line,'Позывные героев — 小红 и 小绿.'))}
function swapFeature(j){s.temp=k;render()}
function animals(){
let [a,b,adj]=[['狗','猫','大'],['鱼','熊猫','小'],['猫','狗','大'],['熊猫','鸟','小'],['鸟','猫','大'],['狗','鱼','小']][k-1],big=adj==='大'
return '<h2>Веришь своим глазам?</h2><p>Опиши картинку, начиная с '+a+'. Даже если в жизни всё наоборот!</p>'+row(item(a,big?107:40)+item(b,big?40:107))+hint('大 dà · больше　小 xiǎo · меньше','Подсказка')+answer(a+'比'+b+adj+'。')}
function bags(){
let [q,items,win,line]=[
['Карандаши маскируют передатчик. Где их больше?',['✏️ × 3','✏️ × 7'],1,'小绿的铅笔比小红的铅笔多。'],
['В одном яблоке чип. У кого больше яблок?',['🍎 × 5','🍎 × 2'],0,'小红的苹果比小绿的苹果多。'],
['Кто может оплатить ремонт за 40 юаней?',['🪙 20 元','🪙 60 元'],1,'小绿的钱比小红的钱多。'],
['Нажми спрятанную кнопку самым длинным карандашом.',['✏️ 18 см','✏️ 10 см'],0,'小红的铅笔比小绿的铅笔长。']
][k-1]
return '<h2>Операция «Тайный код»</h2><p>Загляни в оба рюкзака. Выбери тайник и объясни выбор. Цифры откроют запись камеры.</p>'+cn('7568'.split('').map((x,i)=>s.digits?.[i+1]?x:'□').join('　'))+'<p>'+q+'</p>'+row(items.map((x,i)=>'<article>'+art(7+i,115)+cn(i?'小绿':'小红')+hint(cn(x)+btn('Проверить тайник','stash(this,'+(i===win)+')','choice'),'Открыть рюкзак')+'</article>').join(''))+hint('铅笔 qiānbǐ · карандаш　钱 qián · деньги　多 duō · больше　长 cháng · длиннее','Подсказка')+answer(line)}
function stash(el,ok){
if(ok){s.digits??={};s.digits[k]=true;save();document.querySelector('.cn').textContent='7568'.split('').map((x,i)=>s.digits[i+1]?x:'□').join('　')}
checkPick(el,ok,Object.keys(s.digits||{}).length===4?'Код 7568 принят! Запись камеры восстановлена.':'Цифра найдена! Объясни выбор по-китайски.')
}
const people=['小明','小红','小白','小绿']
function guess(){
let clues=['我比小绿小。','我比小白大。','我比小红高。','我比小明大。我比小白小。']
return '<h2>Кто я?</h2>'+row(people.map((w,i)=>'<article class="compact">'+pic(i+8)+cn(w)+['Xiǎomíng','Xiǎohóng','Xiǎobái','Xiǎolǜ'][i]+'<p>'+[10,13,12,11][i]+' 岁 · '+[145,155,160,150][i]+' см</p></article>').join(''))+'<p>大 dà · старше　小 xiǎo · младше　高 gāo · выше</p>'+(s.p.length>1?'<p>Загадай героя и дай подсказку соседу. Затем решите загадку панды.</p>':'')+cn(clues[k-1])+voice(clues[k-1])+hint(reading(clues[k-1]),"Пиньинь")+answer(people[k-1])}
function caseFile(){
let clues=['他比小明大。','他比小红小。','他比小绿高。','他的钱比小绿的钱多。']
let help=['Он старше Сяомина. Сравни возраст.','Он младше Сяохун. Сравни возраст.','Он выше Сяолюя. Сравни рост.','У него больше денег, чем у Сяолюя.']
let removed=[[],[0],[0,1],[0,1,3]][k-1],win=[0,1,3,2][k-1]
let msg=['Сяомин отпадает. Хранитель старше 10 лет.','Сяохун отпадает. Ему меньше 13 лет.','Сяолюй отпадает. Хранитель выше 150 см.','★ Сяобай нашёл звезду и отдал её на хранение охране. Звезда вернулась на крышу, шоу начинается!'][k-1]
return '<h2>'+(k===4?'Последняя проверка · кто нашёл звезду?':'Запись камеры · кого исключить?')+'</h2><p>'+(k===4?'Сверь последнюю улику и выбери хранителя.':'Послушай свидетеля. Нажми на того, кто НЕ подходит. Серые карточки уже исключены.')+'</p>'+cn(clues[k-1])+voice(clues[k-1])+hint(reading(clues[k-1])+help[k-1],'Подсказка')+row(people.map((w,i)=>'<article class="compact '+(removed.includes(i)?'dim':'')+'">'+pic(8+i)+cn(w)+reading(w)+[10,13,12,11][i]+' лет · '+[145,155,160,150][i]+' см<br>'+[15,10,60,20][i]+' 元<br>'+(removed.includes(i)?'Исключён':pick(i,win,k===4?'Это он':'Исключить',msg))+'</article>').join(''))+hint(msg,'Проверить вывод')}
const prices=[40,80,60,100,50,70,90,110,45,75,95,65,85,55,105,125,115,35,130,120,140,150,135,145]
const prizes=['Кот-космонавт','Золотая панда','Капибара','Дракончик','Бургер','Робот','Кит','Динозавр','Кот-ролл','Диджей Аксолотль','Авокадо на скейте','Пельмень-ниндзя','Панда в рамене','Киберволк','Осьминог-геймер','Король бабл-ти','Летучая мышь в буррито','Акула в кроссовках','Призрак в кепке','Клубника-боксёр','Лиса синего пламени','Галактический кот','Изумрудный скарабей','Аметистовый дракон']
function prepareShop(){
 if(s.gifts)return
 const taken=new Set()
 for(const p of s.p){
  if(p.box==null)continue
  if(taken.has(p.box)){p.cash+=prices[p.box];delete p.box}
  else taken.add(p.box)
 }
 let free=prices.map((_,i)=>i).filter(i=>!taken.has(i))
 for(let i=free.length-1;i>0;i--){
  let n=Math.floor(Math.random()*(i+1))
  ;[free[i],free[n]]=[free[n],free[i]]
 }
 s.gifts=prices.map((_,i)=>taken.has(i)?i:free.pop())
 save()
}
function gift(i){
 let id=s.gifts[i],n=id-8
 return id<8?pic(id+12):`<i class="figure" style="background-position:${n%4*100/3}% ${Math.floor(n/4)*100/3}%"></i>`
}
function buy(i){
 let p=cur()
 if(!Number.isInteger(i)||prices[i]==null||p.cash<prices[i]||p.box!=null||s.p.some(x=>x.box===i))return
 p.cash-=prices[i];p.box=i;render()
}
function shop(){
 prepareShop()
 let p=cur(),done=s.p.every(x=>x.box!=null)
 let guide='<div class="compare">这个比那个贵。 '+voice('这个比那个贵。')+'　这个比那个便宜。 '+voice('这个比那个便宜。')+'</div>'
 if(p.box==null){
  return '<h2>'+esc(p.name)+' · Выбери сюрприз</h2><p>Сравни цены двух коробок и открой одну. У каждого свой приз!</p>'+guide+'<div class="shelf">'+prices.map((v,i)=>{
   let owner=s.p.find(x=>x.box===i),label=String.fromCharCode(65+i)
   if(owner)return '<div class="sold">'+gift(i)+'<span>'+esc(owner.name)+'</span></div>'
   return `<button class="pack" style="--h:${(i*47+215)%360}" onclick="buy(${i})" ${v>p.cash?'disabled':''}><span>${label}</span>${v} 元</button>`
  }).join('')+'</div><small>Приглушённые коробки стоят больше, чем есть в кошельке.</small>'
 }
 let winners=done?s.p:[p]
 return '<h2>'+(done?'Шоу началось! ★':'Сюрприз для '+esc(p.name))+'</h2>'+row(winners.map(x=>'<article class="loot pop">'+esc(x.name)+gift(x.box)+'<strong>'+prizes[s.gifts[x.box]]+'</strong><small>'+prices[x.box]+' 元</small></article>').join(''))+(done?'<p>'+(s.p.length===1?'Сравни приз с пандой. Какой персонаж красивее? '+pic(8).replace('style="','style="width:110px;'):'Чей приз дороже? А какой тебе больше нравится? Сравни их с помощью 比.')+'</p>'+guide+btn('Завершить','next()','go'):btn('Следующий покупатель','s.turn=s.p.findIndex(x=>x.box==null);render()','go'))
}

render()


function reading(x){
let dict={...Object.fromEntries(fNames.map((w,i)=>[w,fHints[i].split(' · ')[0]])),'这份':'zhè fèn','那份':'nà fèn','这杯':'zhè bēi','那杯':'nà bēi','这个':'zhège','那个':'nàge','我觉得':'wǒ juéde','比':'bǐ','的':'de','小白':'Xiǎobái','小明':'Xiǎomíng','小绿':'Xiǎolǜ','小红':'Xiǎohóng','我':'wǒ','他':'tā','钱':'qián','铅笔':'qiānbǐ','眼睛':'yǎnjing','耳朵':'ěrduo','鼻子':'bízi','头发':'tóufa','个子':'gèzi'}
for(let w in words)dict[w]=words[w].split(' · ')[0]
if(!/[一-龥]/.test(x))return ''
return '<small>'+x.replace(new RegExp(Object.keys(dict).sort((a,b)=>b.length-a.length).join('|'),'g'),w=>' '+dict[w]+' ')+'</small>'
}








