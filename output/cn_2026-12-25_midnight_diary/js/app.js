const main=document.querySelector('main'),bg=new Audio('assets/music-32s-d7e13d2bf278.wav'),photos=[0,1,2,3].map(n=>{let im=new Image;im.src=sheets[n];return im})
bg.loop=true;bg.volume=.16
sound.onclick=()=>{if(bg.paused){bg.play();sound.textContent='♫ Выключить'}else{bg.pause();sound.textContent='♫ Музыка'}}
let voice,timer,page,g,k,id,state=JSON.parse(sessionStorage.diary||'{}'),pages=[[ -1,0 ]]
tasks.forEach((a,j)=>{a.forEach((_,i)=>pages.push([j,i]));if(j<6)pages.push([j,a.length])})
pages.push([11,0],[11,1])
function save(){sessionStorage.diary=JSON.stringify(state)}
function play(i,type='n'){voice?.pause();voice=new Audio('assets/'+type+i+'.wav');voice.play().catch(e=>{if(e.name!=="AbortError")alert("Проверьте звук")})}
function go(n){location.hash='page-'+n;menu.close()}
function jump(j){go(pages.findIndex(x=>x[0]===j))}
function pic(i){
 if(i>=48)return '<div class="pic" style="background-image:url(assets/beauty.png);background-size:200% 200%;background-position:'+i%2*100+'% '+Math.floor((i-48)/2)*100+'%"></div>';return '<div class="pic" style="background-image:url(assets/'+Math.floor(i/16)+'.png);background-position:'+i%4*100/3+'% '+Math.floor(i%16/4)*100/3+'%"></div>'}
function hint(label,s){return '<button onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden">'+label+'</button><div class="tip" hidden>'+s+'</div>'}
function note(i){return i==null?'':'<div class="note">小雨　<button onclick="play('+i+')">▶  0:06</button> '+hint('Текст',notes[i])+' '+hint('拼音 · Перевод',translations[i])+'</div>'}
function choices(ids){return '<div class="options" style="--n:'+ids.length+'">'+ids.map(i=>'<button data-i="'+i+'" onclick="pick('+i+')" class="'+(state[id]===i?'on':'')+'">'+pic(i)+names[i]+'</button>').join('')+'</div>'}
function pick(i){state[id]=i;save();document.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));document.querySelector('#hero').innerHTML=pic(i);feedback();strip()}
function chat(){
let replies={'0-1':[['我跟家人一起过。','那我可以给你打电话吗？'],['我和朋友一起过。','太好了！我们一起拍照吧！']],'0-2':[['晚上六点吧。','好，我五点半出门。'],['七点怎么样？','好！七点见！']],'5-2':[['你好好休息吧。','谢谢！我先睡一会儿。'],['我给你打电话吧。','好，等一下，我先喝点水。']],'5-3':[['好啊！','太好了！我也能看到烟花了！'],['明天再聊吧。','好，明天见！']]}[id]
if(!replies)return ''
return '<div class="chat">✦ 小雨　'+replies.map(([a,b])=>'<button onclick="this.parentElement.lastElementChild.textContent=this.dataset.reply" data-reply="小雨：'+b+'">'+a+'</button>').join('')+'<div></div></div>'
}
function feedback(){let i=state[id],ans=tasks[g][k]?.split('|')[4];document.querySelector('#reply').textContent=i==null?'':ans?(i==ans?'对了！ Теперь опиши её своими словами。':'再看看！ Посмотри ещё раз.'):(g===4&&k<4?['我可以画画了！','我可以听歌了！','我可以拍照了！','我可以写日记了！'][[18,16,17,20].indexOf(i)]||'好可爱！':g===0&&k===3?(i===28?'小雨：好呀！我有粉色的蝴蝶结！':'小雨：太好了！我有黑裙子！'):'为什么？ Объясни свой выбор.')}
function strip(){document.querySelector('#strip').innerHTML=[0,1,2,3,4,5].map(i=>state[g+'-'+i]).filter(i=>i!=null).map(pic).join('')}
function render(){
 clearInterval(timer);voice?.pause();document.body.className=''
 page=Number(location.hash.match(/^#page-(0|[1-9]\d*)$/)?.[1])||0;if(!pages[page])page=0
 ;[g,k]=pages[page];id=g+'-'+k
 menu.innerHTML='<button onclick="menu.close()">×</button><button onclick="go(0)">Приглашение</button><br>'+titles.map((t,j)=>'<button onclick="jump('+j+')">'+(j+1)+' · '+t.split('|')[1]+'</button>').join('')+'<br><button onclick="if(confirm(\'Стереть выбор и начать заново?\')){state={};save();go(0);render()}">Начать заново</button>'
 if(!page){main.innerHTML='<article class="cover"><div class="paper">'+pic(0)+'For you, with love ♡</div><div><small>特别邀请　 ✧　 给特别的你</small><h1>你好，<br>2027!</h1><h3>Твой вечер в Шанхае</h3><p>Собери образ, выбери подарки и загадай желания.<br>В полночь тебя ждёт обложка с твоими фото.</p><button class="go" onclick="go(1)">Открыть письмо　♡</button><p class="muted">12 глав　·　60–75 минут　·　中文</p></div></article>';return}
 if(g===11)return finish();document.body.classList.toggle('wardrobe',g===2)
 const bonus=k===tasks[g].length,[q,h,f,opts]=(tasks[g][k]||'你选哪个？为什么？|xuǎn · выбирать|我选…，因为…').split('|'),ids=bonus?pairs[g]:opts?.split(' ').map(Number),n=bonus?null:({'0-0':0,'1-3':1,'2-0':2,'5-0':3,'5-3':4})[id]
 const img=state[id]??(bonus?ids[0]:[4,2,8,38,[4,5,6,7,46][k],4,21,17,[38,16,30,7,37,34,47][k],[1,44,40,6,34,35,32][k],46][g])
 let [cn,ru]=titles[g].split('|')
 main.innerHTML=`<article><aside><div class="paper"><div id="hero">${pic(img)}</div>${['09:00','10:15','12:00','14:00','15:30','17:00','18:30','20:00','21:00','22:00','23:00'][g]}　♡　${cn}</div><div class="strip" id="strip"></div></aside><section class="panel"><small>${String(g+1).padStart(2,'0')} / 12　 ·　${bonus?'Блиц　♡　'+(g+1)+' / 6':ru}</small><h2>${bonus?'二选一':cn}</h2><progress value="${page}" max="${pages.length-1}"></progress>${note(n)}${chat()}<p class="muted">${bonus?'Выбери один вариант и объясни почему.':tips[g]}</p><h3>${q} ${spoken()}</h3>${ids?choices(ids):''}<div id="reply" class="tip"></div><div class="help">${hint('拼音',pin[q])} ${hint('Слова',h)} ${hint('Начало ответа',f)}</div>${[7,8,9,10].includes(g)&&!bonus?'<input maxlength="45" placeholder="Запиши ответ или скажи вслух" oninput="state[id+\'txt\']=this.value;save()">':''}<footer><button onclick="go(${page-1})">←</button><span>${bonus?'♡':(k+1)+' / '+tasks[g].length}</span><button onclick="jump(${g+1})">Пропустить главу</button><button class="go" onclick="go(${page+1})">Дальше →</button></footer></section></article>`
 if(main.querySelector('input'))main.querySelector('input').value=state[id+'txt']||''
 feedback();strip()
}
const tips=['Ответь подружке вслух.','Представь свой идеальный зимний день.','Выбирай детали образа и описывай их.','Найди подругу по описанию.','Подбери подарок и объясни, кому он подойдёт.','Сяоюй пишет из дома. Ответь ей в чате вслух.','Сделай заказ по-китайски.','Выбери фото и придумай к нему подпись.','Вспомни 2026 год. Расскажи короткую историю.','Представь декабрь 2036 года. Расскажи, как ты живёшь.','Выбери фото для карты желаний. Добавь свою фразу.']
function finish(){
 if(!k){main.innerHTML='<article class="cover"><div class="paper">'+pic(47)+'Shanghai, 23:59</div><section><small>12 / 12　·　Полночь</small><h2>一起倒数吧！</h2><p>Считай по-китайски вместе с часами.</p><button class="go" onclick="count()">Начать отсчёт</button> <button onclick="go('+(page+1)+')">К коллажу</button></section></article>';return}
 main.innerHTML='<div class="end"><h2>新年快乐！</h2>'+note(5)+'<canvas width="1200" height="850"></canvas><button class="go" onclick="download()">Сохранить обложку ↓</button><button onclick="jump(10)">Изменить желания</button><button onclick="state.sticker=(state.sticker||0)%3+1;save();draw()">Наклейка ♡</button><p>Открой одну из трёх коробочек</p>'+[0,1,2].map(i=>'<button onclick="surprise('+i+')">🎁 '+(i+1)+'</button>').join('')+'<h3 id="fortune"></h3></div>';draw();burst()
}
function surprise(i){document.querySelector('#fortune').innerHTML=['你会交到新朋友！ · Тебя ждёт новая дружба!','你会去一个很美的地方！ · Ты побываешь в красивом месте!','你会学会一件很酷的事！ · Ты научишься кое-чему классному!'][i];burst()}
function count(){let t=10;document.body.className='night';function tick(){if(!t){clearInterval(timer);go(page+1);return}main.innerHTML='<div class="end"><h1>'+('零一二三四五六七八九十'[t])+'</h1><h2>'+t--+'</h2></div>';burst()}tick();timer=setInterval(tick,1000)}
function burst(){for(let j=0;j<60;j++){let b=document.createElement('span'),a=j*Math.PI/15,r=90+Math.random()*260;b.className='star';b.style.cssText='left:'+(j<30?20:80)+'%;top:38%;color:'+['gold','hotpink','white'][j%3]+';--x:'+r*Math.cos(a)+'px;--y:'+r*Math.sin(a)+'px';b.textContent='✦';document.body.append(b);setTimeout(()=>b.remove(),1800)}}
async function draw(){await Promise.all(photos.map(p=>p.decode()));let c=main.querySelector('canvas')?.getContext('2d');if(!c)return;c.fillStyle='#fff1ee';c.fillRect(0,0,1200,850);c.fillStyle='#922443';c.font='italic 79px Georgia';c.fillText('Midnight Diary',42,93);c.font='42px Georgia';c.fillText('我的 2027  ♡',885,87)
function tile(key,fallback,x,y,w,label){let i=state[key]??fallback,p=photos[Math.floor(i/16)],cols=i>=48?2:4,s=p.width/cols,h=p.height/cols;c.drawImage(p,i%cols*s+3,Math.floor(i%16/cols)*h+3,s-6,h-6,x,y,w,w);c.font='24px Microsoft YaHei';c.fillText(state[key+'txt']||label||names[i],x,y+w+32,w)}
tile('2-0',8,40,136,390,'今晚的我');['2-3','2-4','2-5','4-4'].forEach((key,i)=>tile(key,[12,13,51,46][i],40+i*100,604,92));for(let i=0;i<6;i++)tile('10-'+i,[35,32,38,34,17,37][i],465+i%3*240,136+Math.floor(i/3)*320,219);if(state.sticker){c.font='56px Segoe UI Emoji';c.fillText(['','🎀','💗','✨'][state.sticker],395,151)}c.font='italic 30px Georgia';c.fillText(state['7-3txt']||'Shanghai   •   31.12.2026   /   愿你梦想成真',465,785,690)}
function download(){let a=document.createElement('a');a.download='Midnight-2027.png';a.href=main.querySelector('canvas').toDataURL();a.click()}
snow.innerHTML=Array.from({length:44},()=>'<i style="left:'+Math.random()*99+'%;animation-duration:'+(6+Math.random()*10)+'s;animation-delay:-'+Math.random()*12+'s">•</i>').join('')
window.onhashchange=render;render()




function spoken(){
 const clip=g===8&&k>=4?k-4:g===9?k+3:null
 return clip===null?'':'<button class="listen" onclick="play('+clip+',\'q\')" title="Прослушать вопрос">▶ 听</button>'
}
