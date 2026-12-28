const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),key='xiaomi-home-v1',voice=new Audio()
let s=JSON.parse(localStorage.getItem(key)||'null'),h=s?.h||0,m=s?.m??1,count=s?.count||1,sel=null,drag=null,tm,room=-1,show=false
const btn=(label,action,cls='',ext='')=>`<button class="${cls}" onclick="${action}" ${ext}>${label}</button>`,row=x=>'<div class="row">'+x+'</div>',gap='<span class="grow"></span>',money=n=>'¥ '+n.toLocaleString('ru'),face=(i,c='mini')=>`<span class="face ${c}" style="background-position:${i%4*100/3}% ${i>3?100:0}%"></span>`,pic=i=>i<25?`<span class="pic" style="background-position:${i%5*25}% ${Math.floor(i/5)*25}%"></span>`:`<img draggable="false" class="photo" src="${goods[i][4]}">`

function say(f){
 voice.pause()
 voice.src='assets/'+f+'.wav'
 voice.play().catch(e=>{
  if(e.name==='AbortError')return
  const msg='Не удалось воспроизвести запись. Проверь доступ к звуку в браузере и папке assets.'
  if(dlg.open){let error=dlg.querySelector('.audioError')||document.createElement('p');error.className='notice audioError';error.textContent=msg;dlg.querySelector('nav').after(error)}
  else toast(msg)
 })
}
function pronounce(i){say(i<40?'word'+i:'voice/'+words[i][0])}
function reveal(el,i){
 const hint=el.querySelector('small')
 hint.hidden=!hint.hidden
 el.setAttribute('aria-expanded',!hint.hidden)
 if(!hint.hidden)pronounce(i)
}
function hint(text,label='Пиньинь'){
 return '<span class="hint">'+btn(label,'toggleHint(this)','hintBtn','aria-expanded="false"')+'<span hidden>'+text+'</span></span>'
}
function toggleHint(b){
 const text=b.nextElementSibling
 text.hidden=!text.hidden
 b.setAttribute('aria-expanded',!text.hidden)
}
function message(e){
 const [p,w,r]=messageHints[e]
 return gloss(events[e])+'<br>'+hint(p)+hint(w+' — '+r,'Слово')
}
function term(w,visible=false){
 const i=words.findIndex(a=>a[0]===w)
 if(i<0)return w
 const [,p,r]=words[i]
 return btn(w+'<small hidden>'+(visible?'':p+' · ')+r+'</small>','reveal(this,'+i+')','term','aria-expanded="false"')+(visible?hint(p):'')
}
const vocabulary=words.map(a=>a[0]).sort((a,b)=>b.length-a.length)
function gloss(text){
 let html=''
 while(text){
  const w=vocabulary.find(a=>text.startsWith(a))
  html+=w?term(w):text[0]
  text=text.slice(w?w.length:1)
 }
 return html
}
function restart(){
 if(!s)return
 if(!confirm('Начать заново с тем же героем и режимом? Покупки, события и прогресс будут сброшены.'))return
 h=s.h;m=s.m;count=s.count;s=null;drag=null;start()
}

function toast(t){$('#toast').textContent=t;clearTimeout(tm);tm=setTimeout(()=>$('#toast').textContent='',3000)}
function save(){localStorage.setItem(key,JSON.stringify(s))}
function popup(title,content,narrow=true){dlg.className=narrow?'narrow':'';dlg.innerHTML='<nav><h2>'+title+'</h2>'+gap+btn('✕','dlg.close()')+'</nav>'+content;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclose=()=>voice.pause()
function go(path){dlg.close();if(location.hash=='#'+path)draw();else location.hash=path}
function profile(i,blind){return row(face(i)+'<div><b>'+people[i]+'</b><br>'+roles[i]+'</div>'+gap+btn('▶',"say('talk"+i+"-0')",'listen','title="Послушать рассказ"'))+`<div class="story">${blind?'<details><summary>Показать рассказ</summary>'+gloss(stories[i])+'</details>':gloss(stories[i])}<details><summary>Перевод</summary><small>${intro[i]}</small></details></div>`}
function menu(){
main.innerHTML=`<div class="layout"><section><div class="lead"><div><div class="tag">小米之家　/　HSK 3</div><h1>Мой дом Xiaomi</h1><p>Выбери героя, купи технику и обустрой пять комнат по-китайски.</p>${s?btn('Продолжить · '+people[s.h],"go('home')",'primary'):btn('Как играть','help()')}</div><img src="assets/r0.png"></div><h2>Для кого обустроим дом?</h2><div class="grid">${roles.map((r,i)=>btn(face(i,'')+'<strong>'+r+'</strong><small>'+people[i]+' · '+money(cash[i])+'</small>','h='+i+';menu()','person '+(i==h?'active':''))).join('')}</div></section><aside>${profile(h,m==2)}<hr><b>Режим игры</b>${modes.map((x,i)=>btn(x,'m='+i+';menu()','pick '+(i==m?'on':''))).join('')}${row(btn('Индивидуально','count=1;menu()',count==1?'on':'')+btn('В группе','count=2;menu()',count>1?'on':''))}${count>1?'Игроков <input type="number" min="2" max="30" value="'+count+'" onchange="count=Math.max(2,Math.min(30,Math.floor(+this.value)));menu()">':''}${btn('Начать игру　→','start()','wide primary')}</aside></div>`
}
function start(){if(s&&!confirm('Начать заново? Текущая квартира будет заменена.'))return
s={h,m,count,cash:cash[h],bag:[],turn:0,k:0,events:[],history:[],best:0};save();sel=null;category=-1;query="";show=false;go('home')}
function help(){popup('Как играть',`<p>Послушай героя. Нажми на подчёркнутые слова, чтобы услышать их и открыть перевод. В режиме пожеланий прочитай просьбу, в режиме «На слух» нажми ▶. В свободной игре сам решай, что нужно герою.</p><p>Открой магазин и купи товар. Выбери комнату. Перетащи покупку на место или нажми на предмет, затем на место. Стороны указаны так, как ты видишь комнату.</p><p>Чтобы перенести или вернуть вещь, нажми на неё в комнате или дважды выбери в инвентаре. За возврат получишь уплаченную сумму.</p><p>В группе ход переходит после верной расстановки, в свободном режиме — после размещения. События в телефоне дают дополнительные задачи и скидки. Их можно пропустить.</p><p>Игра сохраняется на этом компьютере в текущем браузере. Открой итоги, чтобы провести экскурсию.</p>`)}
const at=(r,j)=>s.bag.findIndex(a=>a.r==r&&a.j==j),match=(a,i)=>goods[a.i][0]==names[i]||i==17&&goods[a.i][0].includes('耳机')||i==19&&goods[a.i][0]=='智能摄像机',ok=([i,r,j])=>s.bag.some(a=>match(a,i)&&a.r==r&&a.j==j),score=()=>tasks[s.h].filter(ok).length,placed=()=>s.bag.filter(a=>a.r>=0)
function scene(r,mini=false){
return `<div class="scene"><img draggable="false" src="assets/r${r}.png">${[[30,61],[70,61],[50,78],[50,49]].map(([x,y],j)=>{let a=at(r,j);if(mini&&a<0)return ''
return `<span style="left:${x}%;top:${y}%" class="slot ${a>=0?'full':''}" ${mini?'':`role="button" tabindex="0" onclick="place(${j})" onkeydown="if(event.key=='Enter')place(${j})" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="event.preventDefault();sel=drag;place(${j})" ${a>=0?'draggable="true" ondragstart="drag='+a+'"':''}`} title="${side[j]} ${a>=0?goods[s.bag[a].i][0]:''}">${a>=0?pic(s.bag[a].i):side[j]}</span>`}).join('')}</div>`}
function panel(){let {h,k,m}=s,[i,r,j,t]=tasks[h][k]
return `<aside>${row(face(h)+'<div><b>'+people[h]+'</b><br><small>'+modes[m]+'</small></div>'+gap+btn('介绍','bio()'))}${s.count>1?'<b>Ход игрока '+(s.turn%s.count+1)+'</b>':''}<hr>${m?`<b>Пожелания · ${score()} / 10</b><div class="progress">${tasks[h].map((a,l)=>btn(l+1,'choose('+l+')',l==k?'on':ok(a)?'done':'')).join('')}</div><div class="story">${btn('▶　听一听',`say('talk${h}-${k+1}')`)}${m==2&&!show?btn('Текст','show=true;draw()'):'<p class="task">'+gloss(t)+'</p><details><summary>Подсказка</summary><small>'+ru[i]+' · '+roomsRU[r]+' · '+ru[30+j]+'</small></details>'}${ok(tasks[h][k])?'<div class="good">✓ 完成了</div>':''}</div>`: '<p>Расставь технику во всех комнатах. Подумай, как она поможет герою.</p>'}${btn('小米商城　 Магазин','shop()','wide primary')}${btn('消息　 Телефон · '+s.events.length,'phone()','wide')}${btn('完成　 Итоги','go(\'results\')','wide')}<small>Размещено предметов · ${placed().length} / 20</small></aside>`}
function bio(){popup('介绍',profile(s.h,s.m==2))}
function choose(k){s.k=k;show=false;save();draw()}
function draw(){voice.pause();dlg.close()
let path=location.hash.slice(1),play=s&&/^(home|room-[1-5]|results)$/.test(path)
$('header').innerHTML=row('<i>mi</i><b>我的小米之家</b>')+gap+(play?'<em>'+money(s.cash)+'</em>'+btn('Общий план',"go('home')"):'')+btn('生词本 · Глоссарий','dictionary()')+(s?btn('Начать заново','restart()','restart'):'')+btn('Правила','help()')+(play?btn('Меню',"go('menu')"):'')
if(!play)return menu()
if(path=='results')return results()
room=path=='home'?-1:+path.slice(-1)-1
main.innerHTML=`<div class="layout"><section>${row('<h2>'+(room<0?'我的家 · План квартиры':rooms[room]+' · '+roomsRU[room]+' '+hint(py[25+room]))+'</h2>'+gap+(room<0?'<small>Нажми на комнату</small>':btn('← Все комнаты',"go('home')")))}<div class="stage ${room<0?'map':''}">${room<0?rooms.map((n,r)=>'<div class="tile">'+btn(scene(r,true)+'<b>'+n+'<small>'+roomsRU[r]+'</small></b>',"go('room-"+(r+1)+"')",'enterRoom')+hint(py[25+r])+'</div>').join(''):scene(room)}</div><article class="inventory"><b>Мои покупки</b>　<small>${sel!=null?'Выбрано · '+goods[s.bag[sel].i][0]+' — укажи место':room<0?'Выбери комнату для расстановки':'Перетащи предмет или нажми на него и на место'}</small><div class="tray">${s.bag.map((a,l)=>a.r<0?'<div class="purchase">'+btn(pic(a.i)+goods[a.i][0],'selectItem('+l+')',sel==l?'on':'','draggable="true" ondragstart="drag='+l+'"')+hint(words.find(w=>w[0]==goods[a.i][0])[1])+'</div>':'').join('')||'<small>Здесь появится техника из магазина</small>'}</div></article></section>${panel()}</div>`
}
function selectItem(l){if(sel===l)return manage(l);sel=l;draw()}
function manage(l){let a=s.bag[l];popup(goods[a.i][0],row(btn('В инвентарь','move('+l+')')+btn('Вернуть за '+money(a.p),'refund('+l+')')))}
function move(l){s.bag[l].r=-1;sel=l;save();draw()}
function refund(l){s.cash+=s.bag.splice(l,1)[0].p;sel=null;save();draw()}
function place(j){let l=at(room,j)
if(sel==null||sel===l)return l>=0?manage(l):toast('Выбери покупку в инвентаре')
if(l>=0&&l!=sel){toast('Место занято. Сначала освободи его.');sel=null;draw();return}
let before=score(),a=s.bag[sel];a.r=room;a.j=j;sel=null;drag=null;let after=score(),correct=!s.m||after>before
if(correct){s.turn++;let n=s.m?after:placed().length;if(n>s.best){s.best=n;if(n%2==0)eventCard()}
if(s.m&&after<10&&ok(tasks[s.h][s.k]))s.k=tasks[s.h].findIndex(t=>!ok(t));show=false}
save();draw();toast(after==10&&s.m?'太好了！ Все пожелания выполнены':correct?'很好！ Отлично!'+(s.best%2?'':' Новое сообщение в телефоне'):'Проверь предмет, комнату и место. Нажми на вещь, чтобы перенести.')}
function eventCard(){let pool=events.map((_,i)=>i).filter(i=>!s.events.includes(i));if(!pool.length)return
let e=pool[Math.floor(Math.random()*pool.length)];s.events.unshift(e);if(e==28)s.cash+=2000;if(e==29)s.cash+=500;save()}
function phone(){popup('消息 · Телефон',`<p>После каждых двух успешных расстановок приходит сообщение. Можно запросить ещё одно. Ответь герою устно.</p>${btn('Новое сообщение','eventCard();phone()','primary',s.events.length>=30?'disabled':'')} ${btn('В магазин','shop()')}${s.events.map(e=>'<p class="note">'+message(e)+'<br><small>'+(e<25?(placed().some(a=>match(a,wants[e]))?'✓ Уже есть в квартире':'Дополнительное пожелание'):(e<28?'Скидка действует до конца игры':'✓ Деньги зачислены'))+'</small></p>').join('')}`)}
function price(i){let [n,p]=goods[i];return s.events.includes(25)&&n=='电视'?Math.round(.8*p):s.events.includes(26)&&n.includes('耳机')?Math.ceil(p/2):s.events.includes(27)&&n=='冰箱'?p-300:p}
let category=-1,query=''
function shop(){popup('小米商城　'+money(s.cash),`<p>Нажми на китайское название для перевода и озвучки, на цену — для покупки. Цены и характеристики учебные.</p><div class="row"><input class="grow" id="filter" placeholder="Поиск · 中文 / русский / модель" oninput="query=this.value;catalog()"><select id="cat" onchange="category=+this.value;catalog()">${['Все товары',...roomsRU,'Из первого магазина'].map((n,i)=>'<option value="'+(i-1)+'">'+n+'</option>').join('')}</select>${btn('Сбросить',"query='';category=-1;shop()")}</div><p class="notice" id="status"></p><div class="grid" id="catalog"></div>`,false);$('#filter').value=query;$('#cat').value=category;catalog()}
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g,'')
function catalog(){$('#catalog').innerHTML=goods.map(([n,p,title,f],i)=>{let tr=words.find(w=>w[0]==n)||[]
if(category>=0&&Math.min(5,Math.floor(i/5))!=category||!norm([n,title,...tr].join()).includes(norm(query)))return ''
return `<article class="card">${pic(i)}${i>=25?'<b>'+title+'</b>':''}${term(n,true)}<small>${gloss(f.split('|').slice(0,2).join(' · '))}</small><details><summary>Подробнее</summary>${tr.slice(1).join(' · ')}<br>${i>=25?f.split('|').map(gloss).join('<br>'):''}</details>${btn((price(i)<p?'<s>'+p+'</s> ':'')+money(price(i))+'　＋','buy('+i+')','primary')}</article>`}).join('')||'Нет совпадений'}
function buy(i){let p=price(i);if(s.cash<p){$('#status').textContent='Недостаточно денег. Верни ненужную покупку.';dlg.scrollTop=0;return}
s.cash-=p;s.bag.push({i,p,r:-1,j:-1});sel=s.bag.length-1;save();draw();toast(goods[i][0]+' · Выбери место')}
function dictionary(){popup('生词本 · '+words.length,`<input class="wide" placeholder="中文 / пиньинь / русский" oninput="findWords(this.value)"><small>Нажми на слово, чтобы услышать его и увидеть пиньинь с переводом. Повторное нажатие скроет подсказку.</small><div class="list" id="words"></div>`,false);findWords('')}
function findWords(q){$('#words').innerHTML=words.map(([w,p,r],i)=>norm([w,p,r].join()).includes(norm(q))?row(btn('▶',"say('"+(i<40?'word'+i:'voice/'+w)+"')")+btn(w+'<small hidden>'+p+' · '+r+'</small>','reveal(this,'+i+')','grow')):'').join('')||'Нет совпадений'}
function results(){let a=placed(),n=new Set(a.map(x=>x.r)).size,b=new Set(a.map(x=>goods[x.i][0])).size,t=score()
main.innerHTML=`<div class="layout"><article><div class="tag">我的小米之家　/　${people[s.h]}</div><h1>${(s.m?t==10:n==5)?'太好了！':'我的新家'}</h1><p>${s.m?'Выполнено пожеланий · '+t+' из 10':'Обустроено комнат · '+n+' из 5'}</p>${rooms.map((r,i)=>'<h3>'+r+' '+hint(py[25+i])+'</h3><p>'+a.filter(x=>x.r==i).map(x=>side[x.j]+' · '+goods[x.i][0]).join('　 /　 ').concat(' ')+'</p>').join('')}<hr><h2>Проведи экскурсию</h2><p class="task">你买了什么？为什么？<br>沙发旁边有什么？桌子对面呢？<br>你把它放在哪儿了？<br>哪个房间最舒服？为什么？<br>你一共花了多少钱？还剩多少钱？</p>${btn('Вернуться в квартиру',"go('home')",'primary')} ${btn('Выбрать героя',"go('menu')")}</article><aside>${row(face(s.h)+people[s.h])}${[['满意度 · '+(s.m?'Пожелания':'Заполненность до 10 вещей'),s.m?t*10:Math.min(a.length*10,100)],['舒适度 · Охват комнат',n*20],['实用性 · Разнообразие техники',Math.min(100,b*10)]].map(([label,v])=>label+' · '+v+'%<progress value="'+v+'" max="100"></progress>').join('')}<hr>Потрачено · ${money(s.bag.reduce((v,x)=>v+x.p,0))}<br>还剩 · ${money(s.cash)}</aside></div>`}
window.onhashchange=draw
draw()

