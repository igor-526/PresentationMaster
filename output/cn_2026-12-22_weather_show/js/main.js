const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')
const cities=['北京|Běijīng|Пекин','上海|Shànghǎi|Шанхай','广州|Guǎngzhōu|Гуанчжоу','西安|Xī’ān|Сиань','哈尔滨|Hā’ěrbīn|Харбин','成都|Chéngdū|Чэнду'].map(x=>x.split('|'))
const weather=['晴天|qíngtiān|ясно|☀️','阴天|yīntiān|пасмурно|☁️','下雨|xià yǔ|идёт дождь|🌧️','下雪|xià xuě|идёт снег|❄️','热|rè|жарко|🥵','冷|lěng|холодно|🥶'].map(x=>x.split('|'))
const tabs=['Студия','Погода','Города','Репетиция','Прямой эфир','Тайны пустыни']
let page,py=true,active=0,forecast=[5,2,4,0,3,1],hint=false,step=0,game,count=0,names=[],sound=true,ctx
const btn=(s,a,c='')=>'<button class="'+c+'" onclick="'+a+'">'+s+'</button>'
const zh=(s,p)=>'<span class="zh">'+s+'<small>'+p+'</small></span>',word=a=>zh(a[0],a[1])
const sprite=(i,n=4)=>'<i class="pic p'+n+'" style="background-position:'+i%(n)*100/(n-1)+'% '+Math.floor(i/n)*100+'%"></i>'
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function go(i){location.hash='slide-'+(i+1)}
function route(){dlg.close();page=Number(/^#slide-([1-6])$/.exec(location.hash)?.[1]||1)-1;hint=false;step=0;render()}
onhashchange=route
function render(){
document.body.className=(page===5?'sand ':'')+(py?'':'hide')
$('header').innerHTML='<b>☀ YCT 2</b>'+tabs.map((t,i)=>btn(t,'go('+i+')',page===i?'on':'')).join('')+btn('拼音 '+(py?'✓':'○'),'py=!py;render()','pin')
if(page===0)main.innerHTML='<section class="intro"><label>● &nbsp; PANDA TV &nbsp; / &nbsp; 07</label><h1>天气预报</h1><small>Tiānqì yùbào</small><h2>Прогноз погоды</h2>'+btn('Войти в студию →','go(1)','gold')+'</section>'
if(page===1)main.innerHTML='<h2>Какая сегодня погода?</h2>Назови слово и нажми на карточку, чтобы проверить перевод.<div class="cards">'+weather.map((w,i)=>btn('<strong>'+w[3]+'</strong>'+word(w)+'<em>'+w[2]+'</em>','this.classList.toggle(\'open\')','card c'+i)).join('')+'</div>'+btn('К городам →','go(2)','gold')
if(page>=2&&page<=4)studio()
if(page===5) desert()
}
function answer(i,j=forecast[i]){
let c=cities[i],w=weather[j]
return zh(c[0]+'今天'+(j>=4?'很':'')+w[0]+'。',c[1]+' jīntiān '+(j>=4?'hěn ':'')+w[1]+'.')}
function change(){let a;do{a=shuffle([0,1,2,3,4,5])}while(a.some((x,i)=>forecast[i]===x));forecast=a;hint=false;step=0;render()}
function studio(){
let live=page===4,city=page===2,i=live?step-1:active,c=cities[i]
let spots=[[66,33],[75,57],[62,82],[55,48],[84,17],[46,64]]
let map='<div class="map">'+cities.map((a,k)=>'<button style="left:'+spots[k][0]+'%;top:'+spots[k][1]+'%" class="marker '+(k===i?'chosen':'')+'" onclick="'+(live?'step='+(k+1):'active='+k)+';hint=false;render()">'+(city?'':'<u>'+weather[forecast[k]][3]+'</u>')+word(a)+'</button>').join('')+'</div>'
let content=city?sprite(i,3)+word(c)+'<p>'+c[2]+'</p>'+btn('На репетицию →','go(3)','gold'):
live?'<label>● LIVE &nbsp; 🎙 &nbsp; PANDA TV</label><h3>'+(['Поприветствуй зрителей',...cities.map((a,k)=>'Город '+(k+1)+' из 6'),'Попрощайся со зрителями'][step])+'</h3>'+(c?'<strong>'+weather[forecast[i]][3]+'</strong>'+word(c):'<strong>👋</strong>')+'<p>'+(hint?(c?answer(i):step?zh('谢谢大家，再见！','Xièxie dàjiā, zàijiàn!'):zh('大家好！','Dàjiā hǎo!')):'')+'</p>'+btn(hint?'Скрыть текст':'Подсказка','hint=!hint;render()')+btn(step===7?'Завершить эфир':'Дальше →',step===7?'finishShow()':'step++;hint=false;render()','gold'):
zh(c[0]+'今天天气怎么样？',c[1]+' jīntiān tiānqì zěnmeyàng?')+'<strong>'+weather[forecast[i]][3]+'</strong><p>'+(hint?answer(i):'Ответь вслух')+'</p>'+btn(hint?'Скрыть ответ':'Проверить себя','hint=!hint;render()')+btn('В эфир →','go(4)','gold')
main.innerHTML='<h2>'+(city?'Нажми на город и назови его':live?'Ты в эфире! Проведи прогноз погоды':'Выбери город и расскажи о погоде')+'</h2><div class="studio">'+map+'<aside>'+content+'</aside></div>'+(city?'':btn('↻ Новый прогноз','change()')+' &nbsp; Учебный прогноз')
}
function finishShow(){step=0;render();popup('<h2>🎤 Эфир завершён!</h2>'+btn('Ещё один выпуск','dlg.close();change()')+btn('Тайны пустыни →','dlg.close();go(5)','gold'))}
function popup(html){dlg.innerHTML=html;dlg.showModal()}

const loot=['Пустыня · 0','Кристалл · +1','Изумруды · +2','Аметисты · +3','Мумия · −1','Скорпион · −2','Факел · защита'],points=[0,1,2,3,-1,-2,0]
function remember(){document.querySelectorAll('input').forEach((e,i)=>names[i]=e.value)}
function mode(n){remember();count=n;render()}
function start(){
remember();game={players:Array.from({length:count},(_,i)=>({name:(names[i]?.trim()||'Игрок '+(i+1)).replaceAll('&','&amp;').replaceAll('<','&lt;'),score:0,fire:0})),turn:0,deck:shuffle([8,8,6,4,4,3,3].flatMap((n,i)=>Array(n).fill(i))),opened:{},end:false};render()}
const legend=()=>'<div class="legend">'+loot.map((s,i)=>'<div>'+sprite(i)+s+'</div>').join('')+'</div>'
function desert(){
if(!game){main.innerHTML='<section class="setup"><h1>Тайны пустыни</h1>'+zh('沙漠的秘密','Shāmò de mìmì')+'<p>Выбери город и погоду. Скажи фразу вслух и открой плитку.<br>Например, 上海今天下雪。 Один факел отражает одну атаку.</p>'+legend()+btn('Индивидуально','mode(1)',count===1?'gold':'')+btn('В группе','mode(2)',count>1?'gold':'')+(count>1?'<div>Игроков '+[2,3,4,5,6].map(n=>btn(n,'mode('+n+')',count===n?'gold':'')).join('')+'</div>':'')+(count?'<div id="names">'+Array.from({length:count},(_,i)=>'<input maxlength="16" oninput="remember()" placeholder="Игрок '+(i+1)+'">').join('')+'</div>'+btn('Начать раскопки →','start()','gold'):'')+'</section>';document.querySelectorAll('input').forEach((e,i)=>e.value=names[i]||'');return}
let g=game
if(g.end){let sorted=[...g.players].sort((a,b)=>b.score-a.score);main.innerHTML='<section class="setup">'+sprite(7)+'<h2>Итоги экспедиции</h2>'+sorted.map(p=>'<h3>'+(p.score===sorted[0].score?'🏆 ':'')+p.name+' · '+p.score+'</h3>').join('')+btn('Начать заново','start()','gold')+btn('Сменить игроков','game=null;render()')+'</section>';return}
let board='<b>✦</b>'+cities.map((a,i)=>'<div id="x'+i+'">'+word(a)+'</div>').join('')
weather.forEach((w,y)=>{board+='<div id="y'+y+'">'+word(w)+'</div>';cities.forEach((a,x)=>{let k=y*6+x;board+=k in g.opened?'<div class="dug">'+sprite(g.deck[k])+'</div>':'<button class="tile" onmouseenter="mark('+x+','+y+')" onmouseleave="mark()" onclick="dig('+k+')">◆</button>'})})
main.innerHTML='<div class="play"><div class="board">'+board+'</div><aside><h2>Тайны пустыни</h2>Открыто '+Object.keys(g.opened).length+' / 36<p>Скажи прогноз и открой плитку</p>'+g.players.map((p,i)=>'<div class="player '+(g.turn===i?'gold':'')+'"><b>'+(g.turn===i?'▶ ':'')+p.name+'</b> 🔥 '+p.fire+'　<b>'+p.score+'</b></div>').join('')+btn('Находки','rules()')+btn(sound?'🔊':'🔇','sound=!sound;render()')+btn('Завершить','stopGame()')+btn('Начать заново','restartGame()')+'</aside></div>'
}
function mark(x,y){document.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));if(x!=null){$('#x'+x).classList.add('lit');$('#y'+y).classList.add('lit')}}
function rules(){popup(legend()+'<p>Факелы копятся. Одна атака расходует один факел.</p>'+btn('Назад','dlg.close()'))}
function restartGame(){popup('<h3>Начать заново?</h3><p>Имена сохранятся. Очки и факелы обнулятся,<br>а находки перемешаются.</p>'+btn('Отмена','dlg.close()')+btn('Начать заново','dlg.close();start()','gold'))}
function stopGame(){popup('<h3>Подвести итоги сейчас?</h3>'+btn('Продолжить','dlg.close()')+btn('Завершить','dlg.close();game.end=true;render()','gold'))}
function ding(bad){if(!sound||!window.AudioContext)return;ctx??=new AudioContext();ctx.resume();(bad?[310,180,100]:[523,659,784]).forEach((f,i)=>{let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+i*.1;o.frequency.value=f;o.connect(a).connect(ctx.destination);a.gain.setValueAtTime(.09,t);a.gain.exponentialRampToValueAtTime(.001,t+.35);o.start(t);o.stop(t+.36)})}
function dig(k){
let g=game;if(k in g.opened||dlg.open)return
let p=g.players[g.turn],id=g.deck[k],save=points[id]<0&&p.fire>0
g.opened[k]=true
if(save)p.fire--;else p.score+=points[id]
if(id===6)p.fire++
g.turn=(g.turn+1)%g.players.length;g.end=Object.keys(g.opened).length===36
render();popup(answer(k%6,Math.floor(k/6))+sprite(id)+'<h2>'+(save?loot[id].split(' ·')[0]+'! Факел спас · 0':loot[id])+'</h2><p>'+p.name+' · Очки '+p.score+'　🔥 '+p.fire+'</p>'+btn(g.end?'К итогам':'Следующий ход →','dlg.close()','gold'));ding(!save&&points[id]<0)
}
route()
