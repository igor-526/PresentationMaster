const main=document.querySelector('main'), key='pandaMall18', colors=['#ff7861','#47c7a5','#92aefa','#ef99cc','#efb435','#bb8de8']
const fresh=()=>({p:[],turn:0,done:[],auto:true})
let s=JSON.parse(localStorage.getItem(key)||'null')||fresh(),r,k
const save=()=>localStorage.setItem(key,JSON.stringify(s)),cur=()=>s.p[s.turn],esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const pic=n=>`<i style="background-position:${n%4*100/3}% ${Math.floor(n/4)*25}%"></i>`
const btn=(label,action,c='')=>`<button class="${c}" onclick="${action}">${label}</button>`,row=x=>'<div class="row">'+x+'</div>',cn=x=>'<div class="cn">'+x+'</div>',hint=(a,b='Перевод и пиньинь')=>`<details><summary>${b}</summary><div class="tip">${a}</div></details>`
const titles=['Вход','Бургерная','Фруктовый рынок','Лаборатория','Мир животных','Чьи рюкзаки?','Угадай, кто я','Золотой талисман','Коробки с сюрпризом'],minutes=[3,10,8,12,6,5,6,6,4]
const limit=n=>[0,7,6,9+s.p.length,6,4,4,4,1][n]
function go(id){save();location.hash=id;render();window.scrollTo(0,0)}
function setup(n){s=fresh();s.p=Array.from({length:n},(_,i)=>({name:'Игрок '+(i+1),av:i%4,cash:100,m:[i%6,...Array(5).fill(i%2)]}));go('players')}
function start(){s.p.forEach((p,i)=>p.name=p.name.trim()||'Игрок '+(i+1));go('map')}
function home(){return `<section class="hero">${pic(0)}<div><small>YCT 2　 /　 60 МИНУТ　 /　 比一比</small><h1>Panda Mall</h1><p>Верните золотой талисман панды!</p><br>${btn('Индивидуально','setup(1)','hot')}${btn('В группе',"document.querySelector('#count').hidden=false",'go')}<div id="count" hidden><p>Сколько игроков?</p>${[2,3,4,5,6].map(n=>btn(n,'setup('+n+')')).join('')}</div>${s.p.length?btn('Продолжить',"go('map')"):''}</div></section>`}
function players(){return '<section><h2>Выберите себе героя</h2><p>Каждый получает 100 元. За устные ответы преподаватель добавляет деньги.</p>'+s.p.map((p,i)=>`<div>${i+1} <input maxlength="14" value="${esc(p.name)}" oninput="s.p[${i}].name=this.value;save()">${[0,1,2,3].map(a=>btn(pic(8+a),`s.p[${i}].av=${a};render()`,a===p.av?'hot':'')).join('')}</div>`).join('')+btn('Назад',"go('home')")+btn('Открыть карту →','start()','go')+'</section>'}
function turn(){s.turn=(s.turn+1)%s.p.length}
function wallets(){return s.p.map((p,i)=>btn(pic(8+p.av)+esc(p.name)+' · '+p.cash+' 元',`s.turn=${i};render()`,'wallet '+(i===s.turn?'active':'')).replace('<button','<button style="--c:'+colors[i]+'"')).join('')}
function award(v){cur().cash+=v;save();document.querySelector('#money').innerHTML=wallets()}
function mapPage(){return '<section><h2>Карта Panda Mall</h2><p>Начните с бургерной. Соберите 6 ключей, чтобы открыть хранилище.</p><div class="grid">'+titles.slice(1).map((t,i)=>btn(pic(i===7?0:i+1)+(s.done.includes(i+1)?'✓ ':'')+t+'<small>'+minutes[i+1]+' мин</small>',`enterRoom(${i+1})`,'tile')).join('')+'</div>'+hint('После ответа нажмите +5 или +10. Имя выделенного игрока показывает, чей ход. Нажмите на имя для ручного выбора. «Дальше» засчитывает этап после последней карточки. Можно пропускать задания. Для свободного маршрута все этажи доступны преподавателю.','Как вести урок')+'</section>'}
function next(){s.temp=null;if(k===limit(r)){if(!s.done.includes(r))s.done.push(r);go('map');return}
if(s.auto && !(r===1&&k===1))turn();if(r===3&&k>=4&&k<4+s.p.length)s.turn=k-4;go('room-'+r+'-'+(k+1))}
function enterRoom(n){if((n===7&&s.done.filter(x=>x<7).length<6||n===8&&!s.done.includes(7))&&!confirm("Этап ещё закрыт. Открыть досрочно для этого занятия?"))return;go("room-"+n+"-1")}
function render(){
save();let hash=location.hash.slice(1),m=/^room-([1-8])-([1-9]\d?)$/.exec(hash)
if(!s.p.length||!(m||['map','players'].includes(hash))||m&&+m[2]>limit(+m[1])){main.innerHTML=home();return}
if(hash==='players'){main.innerHTML=players();return}
r=m?+m[1]:0;k=m?+m[2]:0
let body=r?'<section><small>'+titles[r]+'　 /　 '+k+' из '+limit(r)+'</small>'+[null,burger,fruit,lab,animals,bags,guess,caseFile,shop][r]()+'</section>':mapPage()
main.innerHTML=`<nav><strong>PANDA MALL　比一比</strong><div id="money">${wallets()}</div>${btn('Карта · '+s.done.filter(x=>x<7).length+'/6',"go('map')")}</nav>`+body+
(r?row((k>1?btn('← Назад',`go('room-${r}-${k-1}')`):'')+btn('+5 元','award(5)','hot')+btn('+10 元','award(10)','hot')+(s.p.length>1?btn('Сменить игрока','turn();render()')+btn(s.auto?'По очереди':'Вручную','s.auto=!s.auto;render()'):'')+(r<8?btn('Пропустить','next()')+btn(k===limit(r)?'Завершить этап ✓':'Дальше →','next()','go'):'')):'')+
'<footer>'+btn('Новая игра',"if(confirm('Сбросить имена, покупки и баллы?')){s=fresh();go('home')}")+'</footer>'
}
window.onhashchange=render
const words={'汉堡':'hànbǎo · бургер','薯条':'shǔtiáo · фри','可乐':'kělè · кола','苹果':'píngguǒ · яблоко','香蕉':'xiāngjiāo · банан','猫':'māo · кот','狗':'gǒu · собака','熊猫':'xióngmāo · панда','鱼':'yú · рыба','鸟':'niǎo · птица','大':'dà · больше','小':'xiǎo · меньше','长':'cháng · длиннее','高':'gāo · выше','多':'duō · больше по количеству','贵':'guì · дороже','便宜':'piányi · дешевле','好吃':'hǎochī · вкуснее'}
const icons={汉堡:'🍔',薯条:'🍟',可乐:'🥤',苹果:'🍎',香蕉:'🍌',猫:'🐈',狗:'🐕',熊猫:'🐼',鱼:'🐟',鸟:'🐦'}
function item(w,size,price=''){return `<article><div class="item" style="font-size:${size}px">${icons[w]}</div>${cn(w)}<small>${words[w]}</small>${price}</article>`}
const answer=(x,y='')=>hint(cn(x)+reading(x)+y,'Показать ответ')
function burger(){
let w=['汉堡','汉堡','汉堡','薯条','薯条','可乐','可乐'][k-1],big=[0,1,1,0,0,1,1,0][k],adj=k%2?'大':'小',left=big===(adj==='大'?1:0)
let cards=row(item(w,big?106:54,'A')+item(w,big?54:106,'B'))
if(k===1)return '<h2>Как сказать «больше»?</h2>'+cards+cn('A　<b>比 bǐ</b>　B　大')+'<p>Что сравниваем + 比 + с чем + признак. Здесь 很 не нужно.</p>'+hint('Zhège hànbǎo bǐ nàge hànbǎo dà. · Этот бургер больше того.','这个汉堡比那个汉堡大。')
return '<h2>'+ (k>5?(k===6?'Котёнку нужна маленькая кола':'Панде нужна большая кола'):'Что '+words[adj].split(' · ')[1]+'?')+'</h2>'+cards+'<p>Покажи сначала на выбранную порцию, затем на другую.</p>'+(k<4?cn('这个 ___ 那个 '+adj):'')+answer('这个比那个'+adj+'。',(left?'A → B':'B → A')+' · Zhège bǐ nàge '+words[adj])}
function fruit(){
let [a,b,q,ok,ans]=[[8,5,'苹果比香蕉便宜。',false,'苹果比香蕉贵。'],[4,9,'香蕉比苹果贵。',true,'香蕉比苹果贵。'],[7,12,'香蕉比苹果便宜。',false,'香蕉比苹果贵。'],[10,6,'苹果比香蕉贵。',true,'苹果比香蕉贵。'],[6,8,'Купи то, что дешевле. Объясни выбор.',null,'苹果比香蕉便宜。'],[7,5,'Что тебе вкуснее? Спроси партнёра или преподавателя.',null,'我觉得苹果比香蕉好吃。']][k-1]
return '<h2>'+(k<5?'Веришь продавцу? Исправь ошибку.':'Твой выбор')+'</h2>'+row(item('苹果',85,a+' 元')+item('香蕉',85,b+' 元'))+cn(q)+(k<5?[true,false].map(v=>btn(v?'对 ✓':'不对 ✗',`this.parentElement.querySelector('output').textContent='${ok===v?'Верно!':'Посмотри на цены ещё раз'}'`)).join('')+'<output></output>':'')+'<p>贵 guì · дороже　便宜 piányi · дешевле　好吃 hǎochī · вкуснее</p>'+answer(ans,k===6?'Возможны оба мнения. 我觉得 wǒ juéde · я считаю':'Цена за одну штуку')}
const parts=['Цвет','眼睛 yǎnjing · глаза','耳朵 ěrduo · уши','鼻子 bízi · нос','头发 tóufa · волосы','个子 gèzi · рост']
function monster([c,e,u,n,h,t]){
let color=colors[c]
return `<svg class="monster" viewBox="0 0 200 210"><ellipse cx="100" cy="196" rx="73" ry="7" fill="#dbe9e2"/><g transform="translate(0 ${t?0:30}) scale(1 ${t?1:.845})" fill="${color}" stroke="#183942" stroke-width="4">${[35,165].map(x=>`<circle cx="${x}" cy="92" r="${u?31:14}"/>`).join('')}<rect x="35" y="48" width="130" height="147" rx="54"/><path fill="#214353" d="M37 85 Q31 45 78 39 L66 ${h?3:26} L101 36 L121 ${h?4:26} L119 37 Q170 39 164 85 L122 56 L106 76 L84 57Z"/>${[70,130].map(x=>`<circle cx="${x}" cy="100" r="${e?25:14}" fill="white"/><circle cx="${x}" cy="101" r="6" fill="#183942"/>`).join('')}<ellipse cx="100" cy="134" rx="${n?24:9}" ry="${n?14:6}" fill="#ffdb77"/><path d="M78 158 Q100 180 122 158" fill="white"/></g></svg>`}
const red=[0,1,0,1,0,1],green=[1,0,1,0,1,0]

function lab(){
let count=s.p.length
if(k>4&&k<=4+count){
let i=k-5,p=s.p[i]
return '<h2>'+esc(p.name)+' · Создай своего монстра</h2>'+row('<article>'+monster(p.m)+'</article><div>'+parts.map((v,j)=>'<div>'+btn(v+' ↻',`s.p[${i}].m[${j}]=(s.p[${i}].m[${j}]+1)%${j?2:6};render()`)+'</div>').join('')+'</div>')+'<p>Нажимай на признаки, чтобы менять внешность. Монстр сохранится автоматически.</p>'
}
let j=k<=4?k:k-4-count,a=red,b=green,names=['小红','小绿']
if(k>4){let i=(j-1)%count,l=(i+1)%count;a=s.p[i].m;b=count>1?s.p[l].m:green;names=[esc(s.p[i].name),count>1?esc(s.p[l].name):'Панда']}
if(s.temp===k){b=b.slice();b[j]=1-a[j]}let same=a[j]===b[j],adj=j===5?'高':j===4?'长':'大',w=parts[j].split(' ')[0],pair=a[j]?[0,1]:[1,0]
return '<h2>'+(k<=4?'Сравни двух монстров':'Найди отличие · '+j+'/5')+'</h2>'+row([a,b].map((m,i)=>'<article>'+monster(m)+cn(i?'B':'A')+names[i]+'</article>').join(''))+'<p>'+parts[j]+'　'+adj+' '+words[adj]+'</p>'+(same?'<p>Совпадение! Измени один признак у второго персонажа для этого раунда.</p>'+btn('Изменить и сравнить',`swapFeature(${j})`):answer(pair.map(i=>(i?'B':'A')+'的'+w).join('比')+adj+'。','Можно заменить A и B именами.'))}
function swapFeature(j){s.temp=k;render()}
function animals(){
let [a,b,adj]=[['狗','猫','大'],['鱼','熊猫','小'],['猫','狗','大'],['熊猫','鸟','小'],['鸟','猫','大'],['狗','鱼','小']][k-1],big=adj==='大'
return '<h2>Веришь своим глазам?</h2><p>Опиши картинку, начиная с '+a+'. Даже если в жизни всё наоборот!</p>'+row(item(a,big?107:40)+item(b,big?40:107))+hint('大 dà · больше　小 xiǎo · меньше','Подсказка')+answer(a+'比'+b+adj+'。')}
function bags(){
let j=(k-1)%s.p.length,labels=[esc(s.p[j].name),s.p.length===1?'Панда':esc(s.p[(j+1)%s.p.length].name)],w=['铅笔','苹果','钱','铅笔'][k-1]
return '<h2>Открой оба рюкзака</h2>'+row(labels.map((x,i)=>'<article>'+x+cn(i?'B':'A')+hint(['✏️ × 3<br>🍎 × 5<br>20 元<br>✏️ 18 см','✏️ × 7<br>🍎 × 2<br>50 元<br>✏️ 10 см'][i],'🎒 书包')+'</article>').join(''))+'<h2>'+['У кого больше карандашей?','У кого больше яблок?','У кого больше денег в рюкзаке?','Чей карандаш длиннее?'][k-1]+'</h2><p>铅笔 qiānbǐ · карандаш　钱 qián · деньги　多 duō · больше　长 cháng · длиннее</p>'+answer((k%2?'B':'A')+'的'+w+'比'+(k%2?'A':'B')+'的'+w+(k===4?'长':'多')+'。')}
const people=['小明','小红','小白','小绿']
function guess(){
let clues=['我比小绿小。','我比小白大。','我比小红高。','我比小明大。我比小白小。']
return '<h2>Кто я?</h2>'+row(people.map((w,i)=>'<article class="compact">'+pic(i+8)+cn(w)+['Xiǎomíng','Xiǎohóng','Xiǎobái','Xiǎolǜ'][i]+'<p>'+[10,13,12,11][i]+' 岁 · '+[145,155,160,150][i]+' см</p></article>').join(''))+'<p>大 dà · старше　小 xiǎo · младше　高 gāo · выше</p>'+(s.p.length>1?'<p>Загадай героя и дай подсказку соседу. Затем решите загадку панды.</p>':'')+cn(clues[k-1])+hint(reading(clues[k-1]),"Пиньинь")+answer(people[k-1])}
function caseFile(){
let clues=['他比小明大。','他比小红小。','他比小明高。','他的钱比小绿的钱多。']
return '<h2>Кто унёс талисман?</h2><p>Нажимайте на карточки, чтобы исключать героев. Проверьте все четыре улики.</p>'+row(people.map((w,i)=>btn(monster([i,1,i%2,0,1,i===2?1:0])+cn(w)+[10,13,12,11][i]+' 岁 · '+[145,155,160,150][i]+' см<br>'+[15,10,60,20][i]+' 元',`s.out=s.out||{};s.out[${i}]=!s.out[${i}];render()`,s.out?.[i]?'dim':'')).join(''))+cn(clues.slice(0,k).join('　'))+hint(reading(clues[k-1]),'Пиньинь')+answer(['Исключаем 小明','Исключаем 小红','Оба оставшихся героя выше Сяомина. Нужна ещё одна улика.','小白 нашёл талисман и отнёс его в бюро находок. Награда ждёт в магазине!'][k-1])}
const prices=[40,80,60,100,50,70,90,110],prizes=['Кот-космонавт','Золотая панда','Капибара','Дракончик','Бургер','Робот','Кит','Динозавр']
function buy(i){let p=cur();if(p.cash<prices[i]||p.box!=null)return;p.cash-=prices[i];p.box=i;render()}
function shop(){
let p=cur(),done=s.p.every(x=>x.box!=null)
return '<h2>'+(done?'Талисман спасён!':esc(p.name)+' · Сравни цены и выбери коробку')+'</h2><p>这个比那个贵。 · Этот дороже того.　这个比那个便宜。 · Этот дешевле.</p>'+(p.box==null?'<div class="grid">'+prices.map((v,i)=>btn('<div style="font-size:50px">🎁</div>'+String.fromCharCode(65+i)+' · '+v+' 元','buy('+i+')',v>p.cash?'dim':'hot')).join('')+'</div><small>Одна покупка на игрока. Серые коробки пока слишком дорогие.</small>':'')+row(s.p.filter(x=>x.box!=null).map(x=>'<article class="pop">'+esc(x.name)+'<br>'+pic(x.box+12).replace('style="','style="width:150px;')+'<br>'+prizes[x.box]+' · '+prices[x.box]+' 元</article>').join(''))+(done?'<p>Сравните свой приз с другим призом или с аватаром панды. Что больше? Что красивее?</p>'+pic(8).replace('style="','style="width:95px;')+btn('Завершить','next()','go'):p.box!=null?btn('Следующий покупатель','s.turn=s.p.findIndex(x=>x.box==null);render()','go'):'')}
render()


function reading(x){
let dict={'这个':'zhège','那个':'nàge','我觉得':'wǒ juéde','比':'bǐ','的':'de','小白':'Xiǎobái','小明':'Xiǎomíng','小绿':'Xiǎolǜ','小红':'Xiǎohóng','我':'wǒ','他':'tā','钱':'qián','铅笔':'qiānbǐ','眼睛':'yǎnjing','耳朵':'ěrduo','鼻子':'bízi','头发':'tóufa','个子':'gèzi'}
for(let w in words)dict[w]=words[w].split(' · ')[0]
if(!/[一-龥]/.test(x))return ''
return '<small>'+x.replace(new RegExp(Object.keys(dict).sort((a,b)=>b.length-a.length).join('|'),'g'),w=>' '+dict[w]+' ')+'</small>'
}
