let round=0
function friendsPage(){
 const friends=[['<img src="assets/snowman.png" alt="Снеговичок">','小雪','Xiǎoxuě','Снеговичок Сяосюэ'],['🐼','乐乐','Lèle','Панда Лэлэ'],['🦊','朵朵','Duǒduo','Лисичка Додо']]
 const script=round?[
 [2,'我们去公园拍照吧！','Wǒmen qù gōngyuán pāizhào ba!','Давайте пойдём в парк фотографироваться!'],
 [0,'好啊！几点见？','Hǎo a! Jǐ diǎn jiàn?','Отлично! Во сколько встретимся?'],
 [1,'外面太冷了！我们去……吧！','Wàimian tài lěng le! Wǒmen qù… ba!','На улице слишком холодно! Давайте пойдём…']
 ]:[
 [0,'晚上六点来我家，好吗？','Wǎnshang liù diǎn lái wǒ jiā, hǎo ma?','Придёте ко мне в шесть вечера?'],
 [1,'六点不行。八点可以吗？','Liù diǎn bù xíng. Bā diǎn kěyǐ ma?','В шесть не могу. Можно в восемь?'],
 [2,'好！我们先……，再……吧！','Hǎo! Wǒmen xiān…, zài… ba!','Хорошо! Давайте сначала…, потом…!']]
 return '<div class="row">'+['1 · В гости к Сяосюэ','2 · Встреча в парке'].map((t,j)=>btn(t,'round='+j+';draw()',j===round?'on':'')).join('')+'</div><p>'+(round?'Поменяйтесь ролями. Лэлэ мёрзнет. Предложите тёплое место и договоритесь, во сколько встретитесь.':'Распределите роли. Лэлэ свободен только после семи. Договоритесь о времени и выберите два занятия.')+'</p>'+script.map(([j,...x])=>{
 const [pic,z,py,r]=friends[j]
 return '<article class="friend"><div>'+pic+'</div><div><b>'+z+'</b><em>'+py+'</em>'+r+'</div><div>'+line(...x)+'</div></article>'
 }).join('')+'<div class="ideas">🍰　📸　☃️　🎆</div>'
}
let relative=0,present=-1
const family=[['妈妈','māma','маме'],['爸爸','bàba','папе'],['姐姐','jiějie','старшей сестре'],['哥哥','gēge','старшему брату'],['妹妹','mèimei','младшей сестре'],['弟弟','dìdi','младшему брату'],['奶奶','nǎinai','бабушке по папе'],['爷爷','yéye','дедушке по папе']]
const shop=[
['手表','shǒubiǎo','часы','一块','yí kuài','часы','<rect x="37" y="3" width="26" height="74" rx="6" fill="#96dfdc"/><circle cx="50" cy="40" r="26" fill="#ffe099"/><circle cx="50" cy="40" r="20" fill="white"/><path d="M50 26v14l11 6"/>'],
['帽子','màozi','шапка','一顶','yì dǐng','шапку','<circle cx="50" cy="13" r="10" fill="white"/><path d="M16 60Q18 17 50 17T84 60Z" fill="#c8b1fb"/><rect x="12" y="51" width="76" height="19" rx="8" fill="#fcd1e2"/><path d="M27 56v9m15-9v9m15-9v9m15-9v9"/>'],
['书包','shūbāo','рюкзак','一个','yí ge','рюкзак','<circle cx="50" cy="15" r="11"/><rect x="19" y="13" width="62" height="60" rx="17" fill="#ffabc6"/><rect x="28" y="40" width="44" height="26" rx="6" fill="#ffebbf"/><path d="M29 48h42m-9 0v7M43 26h14"/>'],
['花','huā','цветы','一束','yí shù','цветы','<path d="M18 25l44 49H38l44-49Z" fill="#a6e1cf"/><g fill="#ffa3bc"><circle cx="24" cy="26" r="15"/><circle cx="76" cy="26" r="15"/><circle cx="50" cy="19" r="16"/></g><path d="M50 55Q16 32 28 64L50 55Q84 32 72 64Z" fill="#fff0a5"/>'],
['巧克力','qiǎokèlì','шоколад','一盒','yì hé','коробку шоколада','<rect x="8" y="12" width="84" height="57" rx="7" fill="#ffd4db"/><g fill="#bc8066"><rect x="16" y="19" width="18" height="17" rx="4"/><rect x="16" y="44" width="18" height="17" rx="4"/><rect x="41" y="19" width="18" height="17" rx="4"/><rect x="41" y="44" width="18" height="17" rx="4"/></g><path d="M67 12h14v57H67Z" fill="#f489a4"/>'],
['手机','shǒujī','телефон','一部','yí bù','телефон','<rect x="28" y="3" width="44" height="74" rx="8" fill="#bba5e5"/><rect x="32" y="10" width="36" height="56" rx="4" fill="#ffdfed"/><path fill="#ff94b1" d="M50 51Q28 32 43 29Q48 29 50 34Q54 25 61 31Q68 38 50 51Z"/><path d="M47 71h6"/>'],
['书','shū','книга','一本','yì běn','книгу','<rect x="25" y="8" width="51" height="62" rx="6" fill="#ad98ee"/><rect x="25" y="58" width="51" height="12" rx="6" fill="white"/><path d="M35 9v48M58 64h10v14l-5-4-5 4Z" fill="#ff8ca5"/><path fill="#fff2a8" d="M55 18l5 10 11 2-8 7 2 11-10-5-10 5 2-11-8-7 11-2Z"/>'],
['耳机','ěrjī','наушники','一副','yí fù','наушники','<path d="M17 52V38a33 33 0 0 1 66 0v14" fill="none" stroke-width="10"/><path d="M17 52V38a33 33 0 0 1 66 0v14" stroke="#ef9dbc" fill="none" stroke-width="5"/><rect x="10" y="38" width="25" height="34" rx="10" fill="#ffc0d1"/><rect x="65" y="38" width="25" height="34" rx="10" fill="#ffc0d1"/><path d="M27 44v22M73 44v22"/>'],
['围巾','wéijīn','шарф','一条','yì tiáo','шарф','<path d="M30 54v12m8-12v12m8-12v12m10-4v12m8-12v12m8-12v12"/><path fill="#f589a8" d="M25 24h25v34H25zM52 21h24v45H52z"/><rect x="15" y="10" width="70" height="27" rx="13" fill="#ffb6c9"/><path d="M24 15l10 17m7-17 10 17m7-17 10 17M29 49h17m10 8h16" stroke="#fff5de" stroke-width="5"/>'],
['杯子','bēizi','кружка','一个','yí ge','кружку','<circle cx="73" cy="43" r="16" fill="none" stroke-width="7"/><path d="M17 23h55v30q0 17-17 17H34q-17 0-17-17Z" fill="#91decd"/><ellipse cx="44.5" cy="23" rx="27.5" ry="7" fill="white"/><path fill="#ffa6bd" d="M45 59Q21 41 37 38q5-1 8 5 4-6 9-5 14 5-9 21Z"/>'],
['相机','xiàngjī','фотоаппарат','一台','yì tái','фотоаппарат','<rect x="33" y="10" width="34" height="18" rx="5" fill="#b795eb"/><rect x="7" y="20" width="86" height="49" rx="10" fill="#ffd0de"/><circle cx="50" cy="45" r="21" fill="white"/><circle cx="50" cy="45" r="14" fill="#9085c6"/><circle cx="45" cy="40" r="5" fill="white" stroke="none"/><path d="M76 30h8"/>'],
['蛋糕','dàngāo','торт','一个','yí ge','торт','<rect x="13" y="28" width="74" height="40" rx="6" fill="#ffd788"/><path d="M14 53h72" stroke="#ff89ae" stroke-width="7"/><path fill="white" d="M13 39V27Q50 12 87 27v12q-9 13-18 0-9 13-19 0-10 13-19 0-9 13-18 0Z"/><g fill="#ff7895"><circle cx="29" cy="21" r="9"/><circle cx="50" cy="16" r="9"/><circle cx="71" cy="21" r="9"/></g>']]
function familyPage(){
 const [who,p,r]=family[relative],x=shop[present]
 return '<p>Выбери, кому подаришь подарок. Назови его по-китайски, затем нажми на картинку и проверь фразу.</p><div class="kin">'+family.map((a,j)=>btn(line(...a),'relative='+j+';present=-1;draw()',relative===j?'on':'')).join('')+'</div><div class="shop">'+shop.map(([z,py,ru,,, ,art],j)=>btn('<svg viewBox="0 0 100 80" fill="none" stroke="#653f62" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>'+line(z,py,ru),'present='+j+';draw()','tile '+(present===j?'picked':''))).join('')+'</div><article>'+ (x?line('我想送'+who+x[3]+x[0]+'。','Wǒ xiǎng sòng '+p+' '+x[4]+' '+x[1]+'.','Я хочу подарить '+r+' '+x[5]+'.'):line('你想送'+who+'什么？','Nǐ xiǎng sòng '+p+' shénme?','Что ты хочешь подарить '+r+'?'))+'</article>'
}
let voice
function silence(){
 if(voice){voice.onended=null;voice.pause();voice=null}
 document.querySelectorAll('.listen.on').forEach(b=>{b.classList.remove('on');b.textContent=b.dataset.label})
}
function addVoices(){
 const lines=[...document.querySelectorAll('main strong')]
 function control(label,start,all=false){
  const b=document.createElement('button')
  b.className='listen';b.dataset.label=b.textContent=label
  b.onclick=()=>{
   const stop=b.classList.contains('on')
   silence()
   if(stop)return
   b.classList.add('on');b.textContent='■ Стоп'
   function play(i){
    const clip=voice=new Audio('assets/chat'+(i+1)+'.wav')
    clip.onended=()=>all&&i<2?play(i+1):silence()
    clip.play().catch(()=>{if(voice===clip){silence();b.textContent='Повторить'}})
   }
   play(start)
  }
  return b
 }
 $('.chat small').after(control('▶ Слушать чат',0,true))
 lines.forEach((el,i)=>el.append(control('▶',i)))
}
const $=s=>document.querySelector(s), words=[
['📅','新年','xīnnián','Новый год'],['💌','新年快乐','xīnnián kuàilè','С Новым годом!'],['🎁','礼物','lǐwù','подарок'],['🫴','送','sòng','дарить'],['🍰','蛋糕','dàngāo','торт'],['📸','拍照','pāizhào','фотографироваться'],['☃️','堆雪人','duī xuěrén','лепить снеговика'],['🎆','看烟花','kàn yānhuā','смотреть фейерверк']]
const stages=[
['Планы на Новый год',5,'Спросите, какое сегодня число по сюжету и с кем хочется встретить Новый год. Каждый выбирает занятие.'],
['Праздничный словарь',12,'Покажите перевод после догадок. Повторите слова хором и по цепочке. Нажимайте на карточки и меняйте одно слово в каждом примере.'],
['Кто пропал?',7,'Дайте 20 секунд на запоминание. Проведите четыре раунда. За слово команда получает одно очко, за фразу ещё одно.'],
['Успеем на фейерверк?',8,'2 минуты на чтение чата по ролям, 2 на расчёт времени. За 3 минуты в парах придумайте ответ другу и договоритесь о фото. Откройте варианты после обсуждения. Последняя минута на голосование за лучший план.'],
['Подарки для семьи',8,'2 минуты на знакомство с подарками. Затем 4 минуты в парах. Один выбирает родственника и читает вопрос, второй отвечает до нажатия на картинку. Проверьте фразу и поменяйтесь. За последние 2 минуты назовите три подарка по памяти.'],
['Снеговичок и его друзья',10,'За 2 минуты распределите роли. Сяосюэ — снеговичок, Лэлэ — панда, Додо — лисичка. В паре один участник озвучивает двух друзей. По 3 минуты на каждый раунд. Во втором поменяйтесь ролями. За последние 2 минуты расскажите, где и когда встретятся друзья и что будут делать.'],
['Открытка для друга',7,'Каждый собирает и читает открытку. Остальные слушают и называют подарок и занятие. В большой группе работайте в парах на бумаге.'],
['Три фразы до полуночи',3,'Скройте подсказки. Выслушайте по три фразы в парах. Попросите назвать по памяти четыре новых слова.']]
let n=0,w=0,missing=-1,last=-1,g=0,v=0,name='',sender=''
const line=(z,p,r)=>'<strong lang="zh">'+z+'</strong><em>'+p+'</em><span>'+r+'</span>',btn=(t,a,c='')=>'<button class="'+c+'" onclick="'+a+'">'+t+'</button>',fold=(t,x)=>'<details><summary>'+t+'</summary>'+x+'</details>',examples=[
['明天是新年。','Míngtiān shì xīnnián.','Завтра Новый год.'],['妈妈，新年快乐！','Māma, xīnnián kuàilè!','Мама, с Новым годом!'],['这是你的礼物。','Zhè shì nǐ de lǐwù.','Это твой подарок.'],['我送你一本书。','Wǒ sòng nǐ yì běn shū.','Я дарю тебе книгу.'],['我喜欢吃蛋糕。','Wǒ xǐhuan chī dàngāo.','Я люблю есть торт.'],['我们一起拍照吧！','Wǒmen yìqǐ pāizhào ba!','Давай сфотографируемся!'],['我想堆雪人。','Wǒ xiǎng duī xuěrén.','Я хочу слепить снеговика.'],['我们晚上看烟花。','Wǒmen wǎnshang kàn yānhuā.','Вечером мы посмотрим фейерверк.']]
const acts=words.slice(5).map(x=>x.slice(1))
const cardGifts=[...shop,
 ['玩具熊','wánjù xióng','мишка','一只','yì zhī','игрушечного мишку','🧸'],
 ['手套','shǒutào','перчатки','一双','yì shuāng','перчатки','🧤'],
 ['足球','zúqiú','футбольный мяч','一个','yí ge','футбольный мяч','⚽']]
function giftPicture(art){
 return art.startsWith('<')?'<svg viewBox="0 0 100 80" fill="none" stroke="#653f62" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>':'<i>'+art+'</i>'
}
function postcard(){
 const [z,p,,measure,sound,object,art]=cardGifts[g]
 return `<p>Выбери подарок и занятие, впиши имена и прочитай открытку вслух.</p>
 <div class="studio"><div><div class="presents">${cardGifts.map(([zh,py,ru,,,,pic],j)=>btn(giftPicture(pic)+line(zh,py,ru),'g='+j+';draw()',g===j?'chosen':'')).join('')}</div>
 <div class="plans">${acts.map(([zh,py,ru],j)=>btn(words[j+5][0]+line(zh,py,ru),'v='+j+';draw()',v===j?'chosen':'')).join('')}</div></div>
 <div class="postcard"><div class="paper">
 <div class="address"><input id="to" placeholder="Кому" maxlength="14" aria-label="Кому"><img src="assets/snowman.png" alt="Новогодняя марка"></div>
 ${line('新年快乐！','Xīnnián kuàilè!','С Новым годом!')}
 <div class="medallion">${giftPicture(art)}</div>
 ${line('我送你'+measure+z+'。','Wǒ sòng nǐ '+sound+' '+p+'.','Я дарю тебе '+object+'.')}
 ${line('我们一起'+acts[v][0]+'吧！','Wǒmen yìqǐ '+acts[v][1]+' ba!','Давай вместе '+['сфотографируемся','слепим снеговика','посмотрим фейерверк'][v]+'!')}
 <div class="signature">🎀 <input id="from" placeholder="От кого" aria-label="От кого" maxlength="14"></div>
 </div></div></div>`
}
function hideOne(){last=(last+1+Math.floor(Math.random()*7))%8;missing=last;draw()}
const grid=game=>'<div class="grid">'+words.map(([e,...x],j)=>game&&missing===j?'<div class="tile hidden">🎀 ?</div>':game?'<div class="tile"><i>'+e+'</i>'+line(...x)+'</div>':btn('<i>'+e+'</i>'+line(...x),'w='+j+';draw()','tile')).join('')+'</div>'
const pages=[
()=>`<section><img style="width:42%;height:auto" src="assets/snowman.png" alt="Улыбающийся снеговик с фотоаппаратом у ёлки"><div><h1>新年快乐！</h1><h2>31 декабря · 18:00</h2>До полуночи шесть часов. С кем ты хочешь провести вечер? Выбери занятие и покажи его жестами.<div class="row choices">${words.slice(5).map(([icon,...x])=>'<div class="tile"><i>'+icon+'</i>'+line(...x)+'</div>').join('')}</div>${line('我想和朋友一起……','Wǒ xiǎng hé péngyou yìqǐ…','Я хочу вместе с друзьями…')}</div></section>`,
()=>'<p>Угадай значение по картинке. Нажми на слово, чтобы увидеть пример.</p>'+grid(false)+line(...examples[w]),
()=>'<p>Запомни карточки. Назови исчезнувшее слово и составь с ним фразу.</p>'+grid(true)+'<div class="row">'+(missing<0?btn('Спрятать слово','hideOne()'):btn('Открыть ответ','missing=-1;draw()'))+'</div>'+(missing<0&&last>=0?line(...examples[last]):''),
()=>'<p>Вы в кафе. До парка десять минут пешком. Успеете ли вы к началу, если подождёте друга?</p><div class="chat"><small>31 ДЕКАБРЯ　·　19:45　·　ОБЩИЙ ЧАТ</small><article>'+line('八点在公园看烟花，别忘了！','Bā diǎn zài gōngyuán kàn yānhuā, bié wàng le!','В восемь смотрим фейерверк в парке, не забудьте!')+'</article><article>'+line('等等我！我七点五十五分到咖啡馆。','Děng deng wǒ! Wǒ qī diǎn wǔshíwǔ fēn dào kāfēiguǎn.','Подождите меня! Я буду в кафе в 19:55.')+'</article><article>'+line('可是我想和大家一起拍照……','Kěshì wǒ xiǎng hé dàjiā yìqǐ pāizhào…','Но я хочу сфотографироваться со всеми…')+'</article></div><p>Что ответишь в чат? Выбери план и скажи по-китайски, где и когда сделаете общее фото.</p>'+fold('Остаться в кафе',line('我们等你。先拍照，再去公园吧！','Wǒmen děng nǐ. Xiān pāizhào, zài qù gōngyuán ba!','Мы подождём тебя. Давайте сначала сфотографируемся, потом пойдём в парк!'))+fold('Встретиться в парке',line('你直接去公园吧！我们八点十分一起拍照。','Nǐ zhíjiē qù gōngyuán ba! Wǒmen bā diǎn shí fēn yìqǐ pāizhào.','Иди сразу в парк! В 20:10 сфотографируемся вместе.'))+fold('Проверить время','Чтобы успеть к 20:00, нужно выйти не позже 19:50. Если дождаться друга, вы придёте в 20:05 или позже.'),
familyPage,
friendsPage,
postcard,
()=>'<h2>23:59　✧　🎆</h2><p>Поздравь друга, скажи, что даришь, и предложи занятие. Попробуй без подсказок!</p><div class="row">'+['💌','🎁','📸'].map((e,j)=>'<article><i>'+e+'</i>'+fold('Подсказка',line(...examples[[1,3,5][j]]))+'</article>').join('')+'</div><h2>Назови четыре новых слова по памяти</h2>'+btn('Встретить Новый год','this.outerHTML=\'<h1>🎉 新年快乐！ 🎆</h1>\'')]
function go(j){n=j;draw();scrollTo(0,0)}
function draw(){
silence()
$('main').innerHTML='<small>✦　'+(n+1)+' / 8　·　'+stages[n][1]+' МИН　✦</small><h1>'+stages[n][0]+'</h1>'+pages[n]()
$('nav').innerHTML=stages.map((x,j)=>btn(j+1,'go('+j+')',j===n?'on':'')).join('')
$('#back').disabled=!n;if(n===3)addVoices();$('#next').textContent=n===7?'В начало':'Дальше →'
if(n===6){$('#to').value=name;$('#from').value=sender;$('#to').oninput=e=>name=e.target.value;$('#from').oninput=e=>sender=e.target.value}}
$('#back').onclick=()=>go(n-1);$('#next').onclick=()=>go((n+1)%8)
$('#py').onclick=()=>{$('#py').classList.toggle('on',document.body.classList.toggle('p'));$('#py').textContent=document.body.classList.contains('p')?'Скрыть пиньинь':'Включить пиньинь'}
$('#ru').onclick=()=>$('#ru').classList.toggle('on',document.body.classList.toggle('r'))
draw()


$('#guide').onclick=()=>{let d=$('dialog');d.innerHTML=btn('Закрыть','this.closest(\'dialog\').close()')+'　60 минут · Нажмите на этап для перехода'+stages.map(([t,m,s],j)=>'<p>'+btn(t+' · '+m+' мин','this.closest(\'dialog\').close();go('+j+')')+' '+s+'</p>').join('');d.showModal()}





