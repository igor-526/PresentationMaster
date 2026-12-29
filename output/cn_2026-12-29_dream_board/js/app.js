const $=q=>document.querySelector(q),range=(a,n)=>Array.from({length:n},(_,i)=>i+a)
const titles="Winter wishes|It's me|This or that?|Café date|My perfect day|New message|Find it!|Make a wish|Dream Board|Hello, 2027!".split('|')
const themes=['Cherry velvet','Blue hour','Vanilla snow','Midnight'],inks=['#842236','#294b70','#865122','#302b47'],wash=['#eed4d5','#cbddea','#efddbc','#d6d2e6']
const words=`猫/māo/кошка
狗/gǒu/собака
苹果/píngguǒ/яблоко
西瓜/xīguā/арбуз
冬天/dōngtiān/зима
夏天/xiàtiān/лето
看书/kàn shū/читать
听音乐/tīng yīnyuè/слушать музыку
打篮球/dǎ lánqiú/играть в баскетбол
踢足球/tī zúqiú/играть в футбол
在家/zài jiā/дома
去上海/qù Shànghǎi/поехать в Шанхай
朋友/péngyou/друзья
家人/jiārén/семья
学校/xuéxiào/школа
雪人/xuěrén/снеговик
茶/chá/чай
牛奶/niúnǎi/молоко
水/shuǐ/вода
苹果汁/píngguǒ zhī/яблочный сок
米饭/mǐfàn/рис
面条/miàntiáo/лапша
饺子/jiǎozi/пельмени
蛋糕/dàngāo/торт
草莓/cǎoméi/клубника
香蕉/xiāngjiāo/банан
橙子/chéngzi/апельсин
冰淇淋/bīngqílín/мороженое
起床/qǐchuáng/вставать
吃早饭/chī zǎofàn/завтракать
学汉语/xué Hànyǔ/учить китайский
睡觉/shuìjiào/спать
去北京/qù Běijīng/поехать в Пекин
去上海/qù Shànghǎi/поехать в Шанхай
有一只猫/yǒu yì zhī māo/завести кошку
有一只狗/yǒu yì zhī gǒu/завести собаку
和朋友玩/hé péngyou wán/играть с друзьями
和家人吃饭/hé jiārén chīfàn/поесть с семьёй
吃蛋糕/chī dàngāo/поесть торта
吃饺子/chī jiǎozi/поесть пельменей
看书/kàn shū/читать
听音乐/tīng yīnyuè/слушать музыку
打篮球/dǎ lánqiú/играть в баскетбол
踢足球/tī zúqiú/играть в футбол
学汉语/xué Hànyǔ/учить китайский
看电影/kàn diànyǐng/посмотреть фильм
游泳/yóuyǒng/плавать
看雪/kàn xuě/посмотреть на снег
我的房间/wǒ de fángjiān/моя комната`.split('\n')
const pairs=[[0,1],[2,3],[4,5],[6,7],[8,9],[16,17],[18,19],[20,21],[22,23],[24,25],[26,27],[32,33]]
const profile=['我叫…/Wǒ jiào…/Меня зовут…','我今年…岁/Wǒ jīnnián… suì/Мне … лет','我家有…口人/Wǒ jiā yǒu… kǒu rén/В моей семье … человек','我喜欢…/Wǒ xǐhuan…/Мне нравится…','我喜欢吃…/Wǒ xǐhuan chī…/Я люблю есть…','我喜欢喝…/Wǒ xǐhuan hē…/Я люблю пить…']
const chat=[
['你好！你叫什么名字？/Nǐ hǎo! Nǐ jiào shénme míngzi?/Привет! Как тебя зовут？','我叫…/Wǒ jiào…/Меня зовут…','你好！我是…/Nǐ hǎo! Wǒ shì…/Привет! Я…'],
['你今天高兴吗？/Nǐ jīntiān gāoxìng ma?/Ты сегодня рада?','很高兴！/Hěn gāoxìng!/Очень рада!','还好。/Hái hǎo./Нормально.'],
['你喜欢猫吗？/Nǐ xǐhuan māo ma?/Любишь кошек?','喜欢。/Xǐhuan./Да.','我喜欢狗。/Wǒ xǐhuan gǒu./Я люблю собак.'],
['你想吃什么？/Nǐ xiǎng chī shénme?/Что хочешь съесть?','我想吃饺子。/Wǒ xiǎng chī jiǎozi./Хочу пельменей.','我想吃蛋糕。/Wǒ xiǎng chī dàngāo./Хочу торт.'],
['明天去看电影，好吗？/Míngtiān qù kàn diànyǐng, hǎo ma?/Завтра пойдём в кино?','好啊！/Hǎo a!/Давай!','明天不行。/Míngtiān bù xíng./Завтра не могу.'],
['新年快乐！/Xīnnián kuàilè!/С Новым годом!','新年快乐！/Xīnnián kuàilè!/С Новым годом!','谢谢！你也是！/Xièxie! Nǐ yě shì!/Спасибо! И тебя!']]
const targets=[[13,41,18,21,words[0]],[39,73,9,16,words[2]],[70,28,19,35,'书包/shūbāo/рюкзак'],[50,66,9,23,words[17]],[34,41,12,18,'篮球/lánqiú/баскетбольный мяч'],[81,1,16,26,'钟/zhōng/часы'],[46,27,22,32,words[1]],[4,73,34,19,'书/shū/книга'],[61,70,17,20,'耳机/ěrjī/наушники'],[81,77,16,13,'车/chē/машина']]
let page,theme=0,fav=[],order=[],wish=[],round=0,answers=[],fields=[],hours=[8,9,10,12,14,16,19,22],replies=[],found=0,items=[],active,drag
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const clockWords=['一点/yì diǎn/час','两点/liǎng diǎn/два часа','三点/sān diǎn/три часа','四点/sì diǎn/четыре часа','五点/wǔ diǎn/пять часов','六点/liù diǎn/шесть часов','七点/qī diǎn/семь часов','八点/bā diǎn/восемь часов','九点/jiǔ diǎn/девять часов','十点/shí diǎn/десять часов','十一点/shíyī diǎn/одиннадцать часов',"十二点/shí’èr diǎn/двенадцать часов"]
const voice=new Audio()
function speak(el){
voice.pause()
document.querySelectorAll('.sound.on').forEach(b=>b.classList.remove('on'))
voice.src='assets/voice/'+el.dataset.word+'.wav'
el.classList.add('on')
voice.onended=()=>el.classList.remove('on')
voice.play().catch(()=>el.classList.remove('on'))
}
function hint(s){
let [a,b,c]=s.split('/')
return `<span class="line"><button class="han" title="Показать или скрыть перевод" onclick="this.parentElement.querySelector('.ru').toggleAttribute('hidden')">${a}</button><button class="py" title="Показать или скрыть пиньинь" onclick="this.classList.toggle('on');this.parentElement.querySelector('.reading').toggleAttribute('hidden')">拼 Pīn</button><button class="sound" title="Послушать" data-word="${a}" onclick="speak(this)">🔊</button><span class="reading" hidden>${b}</span><span class="ru" hidden>${c}</span></span>`
}
const btn=(label,act,cls='')=>`<button class="${cls}" onclick="${act}">${label}</button>`,img=i=>`<img src="assets/${i}.jpg">`,grid=(list,n=4,cl='')=>`<div class="grid ${cl}" style="--n:${n}">${list.join('')}</div>`
function toggle(a,i){a.includes(i)?a.splice(a.indexOf(i),1):a.push(i)}
function pick(i){
if(page===3){answers[round]=i;if(!fav.includes(i))fav.push(i)}
else if(page===4||page===8){let a=page===4?order:wish;toggle(a,i);if(a.includes(i)&&!fav.includes(i))fav.push(i);else if(!a.includes(i)&&fav.includes(i))toggle(fav,i)}
else toggle(fav,i)
render()}
function card(i,extra=''){let yes=page===3?answers[round]===i:page===4?order.includes(i):page===8?wish.includes(i):fav.includes(i)
return `<div class="pic ${yes?'selected':''}">${btn(img(i),'pick('+i+')')}${btn(fav.includes(i)?'♥':'♡','toggle(fav,'+i+');render()','heart '+(fav.includes(i)?'on':''))}${extra}${hint(words[i])}</div>`}
function go(n){location.hash='slide-'+n}
let shown=-1
function restartLesson(){
 if(!confirm('Начать урок заново? Ответы, избранное и карта желаний будут очищены.'))return
 theme=round=found=bg=0
 fav=[];order=[];wish=[];answers=[];fields=[];replies=[];items=[]
 hours=[8,9,10,12,14,16,19,22]
 active=drag=null;started=false;shown=-1
 remember();go(1);route()
}
function revealObject(i){
 shown=i
 if(i===found)found++
 render()
 if(i>found)$('#msg').textContent='Попробуй ещё раз'
}
function objectButton([x,y,w,h,word],i){
 const [han,py]=word.split('/')
 const label=i<found||shown===i?`<span class="tag">${han}<em>${py}</em></span>`:''
 return `<button style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" class="spot ${i<found?'found':''} ${shown===i?'recent':''}" onclick="revealObject(${i})">${label}</button>`
}
function route(){shown=-1;page=Number(/^#slide-([1-9]|10)$/.exec(location.hash)?.[1]||1);render();scrollTo(0,0)}
function render(){voice.pause()
document.body.style.cssText='--ink:'+inks[theme]+';--wash:'+wash[theme]
$('header').innerHTML='<b>我的 2027</b><nav>'+titles.map((t,i)=>btn(i+1,'go('+(i+1)+')',page===i+1?'on':'')).join('')+'</nav>'+btn('↻ Начать заново','restartLesson()','restart')+btn('♥ '+fav.length+'  ·  Карта','go(9)')
$('footer').innerHTML=btn('← Назад','go('+Math.max(1,page-1)+')')+'<span>拼 Pīn — пиньинь · 🔊 — слушать · Иероглифы — перевод</span>'+btn(page===10?'Скачать карту ↓':page===1?'Начать →':'Дальше →',page===10?'save()':'go('+(page+1)+')','primary')
let html='<small>冬 · Winter edition &nbsp; / &nbsp; '+String(page).padStart(2,'0')+' — 10</small><h1 class="'+(page===1?'hero':'')+'">'+titles[page-1]+'</h1>'
switch(page){
case 1:html+='<p>Выбери настроение своей карты желаний. По ходу урока сохраняй любимые кадры сердечком.</p>'+grid(themes.map((t,i)=>btn(img([38,33,10,41][i])+t,'theme='+i+';render()','theme '+(theme===i?'selected':''))));break
case 2:html+='<p>Запиши ответы на любом языке, а потом представься по-китайски.</p>'+grid(profile.map((s,i)=>`<div class="paper">${hint(s)}<p><input placeholder="${['Имя','Возраст','Сколько вас?','Что любишь?','Еда','Напиток'][i]}" value="${esc(fields[i])}" oninput="fields[${i}]=this.value"></p></div>`),3);break
case 3:html+=hint(round===11?'我想…/Wǒ xiǎng…/Я хочу…':profile[3])+'<p>Закончи фразу и выбери фото. Оно попадёт в избранное.</p>'+grid(pairs[round].map(i=>card(i)),2,'pair')+btn('←','round=Math.max(0,round-1);render()')+'　'+(round+1)+' / 12　'+btn(round===11?'В кафе →':'Следующая пара →',round===11?'go(4)':'round++;render()','primary');break
case 4:html+='<p>Собери заказ. Скажи, что будешь пить и есть.</p>'+hint('我想喝…/Wǒ xiǎng hē…/Я хочу выпить…')+'　'+hint('我想吃…/Wǒ xiǎng chī…/Я хочу съесть…')+'<p>Заказ · '+(order.map(i=>words[i].split('/')[0]).join('、')||'Выбери фото')+'</p>'+grid(range(16,12).map(i=>card(i)),6);break
case 5:html+='<p>Выбери время для каждого события и расскажи о своём дне.</p>'+hint('我八点起床。/Wǒ bā diǎn qǐchuáng./Я встаю в восемь.')+grid([28,29,6,22,8,7,45,31].map((i,k)=>card(i,'<select onchange="hours['+k+']=+this.value;render()">'+range(0,24).map(h=>'<option value="'+h+'" '+(hours[k]===h?'selected':'')+'>'+h+':00 · '+(h%12||12)+'点</option>').join('')+'</select>'+hint(clockWords[(hours[k]+11)%12]))));break
case 6:html+='<p>小雨 · Прочитай сообщение и отправь ответ. Вместо многоточия назови своё имя.</p><div class="paper chat">'+chat.slice(0,replies.length+1).map(([q,a,b],i)=>'<p>'+hint(q)+'</p>'+(replies[i]?'<article>'+hint(replies[i])+'</article>':grid([a,b].map((s,j)=>'<div>'+hint(s)+'<br>'+btn('Отправить ↗','replies.push(chat['+i+']['+(j+1)+']);render();scrollTo(0,document.body.scrollHeight)')+'</div>'),2))).join('')+btn('Сначала','replies=[];render()')+'</div>';break
case 7:html+='<div class="row"><div class="room">'+img(48)+targets.map(objectButton).join('')+'</div><section class="paper">'+found+' / 10<p>Найди на фото</p>'+(found===10?hint('太好了！/Tài hǎo le!/Отлично!'):hint(targets[found][4]))+'<p id="msg"></p>'+hint('我看见…/Wǒ kànjiàn…/Я вижу…')+'<p>'+btn('Повторить поиск','found=0;shown=-1;render()')+'</p>'+btn(fav.includes(48)?'♥':'♡','pick(48)')+'</section></div>';break
case 8:html+=hint('我想…/Wǒ xiǎng…/Я хочу…')+'<p>Выбери желания для карты и произнеси каждое вслух. Выбрано '+wish.length+'</p>'+grid(range(32,16).map(i=>card(i)));break
default:html+=board()
}
$('main').innerHTML=html
if(page>=9)initCanvas()
}
const stickers=Array.from('🍒🎧📷🪩⭐❄🌙🎀💌☕🎹🎬🍓🌹🦋🕯🧸🎄🎁✨'),labels=['我的 2027','新年快乐','我喜欢','我想','梦想','2027']
const images=photos.map(s=>{let im=new Image();im.onload=()=>{if($('canvas'))draw()};im.src='data:image/jpeg;base64,'+s;return im})
let bg=0,started=false
function add(v,kind='photo',paint=true){
let n=items.length%8
active={v,kind,x:285+n%2*510,y:382+Math.floor(n/2)*420,size:kind==='photo'?435:kind==='text'?70:180,r:n%2?5:-5}
items.push(active);if(paint)draw()}
function board(){
if(!started){started=true;bg=theme;[...new Set([...wish,...fav,...[33,38,41,47,0,4,10,16]])].slice(0,8).forEach(i=>add(i,'photo',false))}
let c='<canvas width="1080" height="1920"></canvas>'
if(page===10)return '<div class="row">'+c+'<section class="paper"><h2>我的 2027</h2><p>Покажи три фотографии и расскажи о себе и своих желаниях.</p>'+[profile[0],profile[3],'我想去…/Wǒ xiǎng qù…/Я хочу поехать…','我想…/Wǒ xiǎng…/Я хочу…',chat[5][0]].map(s=>hint(s)).join('<br>')+'<p>'+btn('Изменить карту','go(9)')+'</p></section></div>'
let library=a=>a.map(i=>btn(img(i),'add('+i+')')).join('')
return '<div class="row"><section class="paper tools"><h2>♥ Избранное</h2>'+(library(fav)||'Нажми ♡ на фото в уроке')+'<details><summary>Все фотографии</summary>'+library(range(0,49))+'</details><h2>Stickers</h2>'+stickers.map((s,i)=>btn(s,"add(stickers["+i+"],\'sticker\')")).join('')+'</section>'+c+'<section class="paper tools">Перетащи фото или нажми на него, чтобы поднять наверх.<p>'+btn('−','changeSize(.88)')+' Размер '+btn('+','changeSize(1.13)')+'</p>'+btn('↶','if(active){active.r-=10;draw()}')+btn('↷','if(active){active.r+=10;draw()}')+btn('Удалить','if(active){items.pop();active=items.at(-1);draw()}')+'<h2>Фон</h2>'+themes.map((t,i)=>btn(t,'bg='+i+';draw()')).join('')+'<h2>Надписи</h2>'+labels.map((s,i)=>btn(s,"add(labels["+i+"],\'text\')")).join('')+`<p><input maxlength="24" id="caption" placeholder="Своя надпись">${btn('+',"if($('#caption').value.trim())add($('#caption').value,'text')")}</p>`+btn('Скачать PNG ↓','save()','primary')+'</section></div>'
}
function changeSize(k){if(active){active.size=Math.min(active.kind==='photo'?980:350,Math.max(36,active.size*k));draw()}}
function draw(){
let ctx=$('canvas').getContext('2d')
ctx.fillStyle=bg===3?inks[3]:wash[bg];ctx.fillRect(0,0,1080,1920)
ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=bg===3?'white':inks[bg];ctx.font='italic 90px Georgia';ctx.fillText('冬   /   2027',540,88)
for(let o of items){
let {x,y,v,r,size:s,kind}=o
ctx.save();ctx.translate(x,y);ctx.rotate(r*Math.PI/180)
ctx.shadowColor='#23091555';ctx.shadowBlur=24;ctx.shadowOffsetY=10;ctx.fillStyle='#fffaf1'
if(kind==='photo'){ctx.fillRect(-s/2-12,-s/2-12,s+24,s+32);ctx.shadowColor='transparent'
let im=images[v];if(im.naturalWidth){let w=Math.min(im.width,im.height);ctx.drawImage(im,(im.width-w)/2,(im.height-w)/2,w,w,-s/2,-s/2,s,s)}o.w=o.h=s+24}
else{ctx.font=s+'px "Segoe UI Emoji", "Microsoft YaHei", sans-serif';o.w=Math.min(1000,ctx.measureText(v).width+36);o.h=s*1.45
if(kind==='text'){ctx.fillRect(-o.w/2,-o.h/2,o.w,o.h);ctx.fillStyle=inks[bg];ctx.shadowColor='transparent'}
ctx.fillText(v,0,0,964)}
ctx.restore()}
}
function initCanvas(){
let c=$('canvas');draw();if(page===10)return
function point(e){let b=c.getBoundingClientRect();return [(e.clientX-b.left)*1080/b.width,(e.clientY-b.top)*1920/b.height]}
c.onpointerdown=e=>{let [x,y]=point(e),o=items.findLast(t=>{let a=t.r*Math.PI/180,u=x-t.x,v=y-t.y;return Math.abs(u*Math.cos(a)+v*Math.sin(a))<t.w/2&&Math.abs(v*Math.cos(a)-u*Math.sin(a))<t.h/2})
if(o){active=o;items.splice(items.indexOf(o),1);items.push(o);drag=[x-o.x,y-o.y];c.setPointerCapture(e.pointerId);draw()}}
c.onpointermove=e=>{if(!drag)return;let [x,y]=point(e);active.x=Math.max(20,Math.min(1060,x-drag[0]));active.y=Math.max(20,Math.min(1900,y-drag[1]));draw()}
c.onlostpointercapture=()=>drag=null}
async function save(){await Promise.all(images.map(i=>i.decode()));draw();let a=document.createElement('a');a.href=$('canvas').toDataURL();a.download='Dream-2027.png';a.click()}
function remember(){try{sessionStorage.setItem(location.pathname,JSON.stringify([theme,fav,order,wish,round,answers,fields,hours,replies,found,items,bg,started]))}catch{}}
try{let old=JSON.parse(sessionStorage.getItem(location.pathname));if(old){[theme,fav,order,wish,round,answers,fields,hours,replies,found,items,bg,started]=old;active=items.at(-1)}}catch{}
addEventListener('pagehide',remember)
onhashchange=route;route()




