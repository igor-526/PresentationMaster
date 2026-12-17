
function bg(n){return '<section style="background-image:url('+A[n]+')"><div class=snow>'+Array.from({length:42},(_,i)=>`<i style="left:${i*37%100}%;animation-delay:-${i*.33}s"></i>`).join('')+'</div>'+[[35,6],[38,7],[42,8],[46,7],[51,6],[24,4],[62,3],[75,4],[86,4],...n==3?[[92,19],[96,26],[90,37],[95,45],[89,48]]:[]].map(([x,y],i)=>`<i class=light style="left:${x}%;top:${y}%;animation-delay:-${i*.59}s"></i>`).join('')}
function menu(){return bg(3)+btn('复习 · Отработка рецептов','reviewHub()','green reviewMenu')+obj(29,0,20,33,111)+`<div class=panel style="position:absolute;left:32%;top:13%;width:55%;padding:1.55cqw"><b style="color:#275644">新年厨房 · Новогодняя кухня</b><h1>一起准备新年晚餐！</h1><div style="font:italic 1.95cqw Georgia">Готовим новогодний ужин вместе!</div><p></p><strong>Уровень китайского</strong>`+levelButtons()+`<div style="display:grid;grid-template-columns:1fr 1fr;gap:.8cqw;margin:1.6cqw 1cqw">`+['开始游戏|Начать игру','自由模式|Свободный режим · занятия','设置|Настройки','生词|Знакомство с продуктами'].map((w,i)=>btn('<b>'+w.split('|')[0]+'</b>'+w.split('|')[1],['start(false)','start(true)','settings()','dict()'][i],['red','green'][i])).join('')+'</div><small>By Galina Netsvetaeva / Галина Нецветаева</small></div></section>'}
function kitchen(){let h=bg(11),target=steps[pos]?.room|| (done.length?'table':'book')
for(let [k,n,x,y,w,l] of [['8',0,0,14,16,67],['sink',0,16,38,12,20],['cup',0,29,60,31,24],['shelf',0,63,6,20,29],['stove',136,84,34,15,25],['127',127,30,42,16,18],['desk',131,48,42,13,17],['book',0,64,43,16,16],['table',33,69,63,16,17]]){
let a=k=='book'?'book()':"go('"+k+"')"
h+=obj(n,x,y,w,l,a,(k=='book'?'<div class=red style="padding:.7cqw;rotate:-7deg;border-radius:.4cqw;box-shadow:0 .4cqw #ffe4a8"><b>食 谱</b></div>':'')+vocab(k)+(s.hint?tag(D[k][0]+(s.ru?" · "+captions[k]:"")):''),'hit '+(s.hint&&k==target?'cue':''))}
return h}
function cupboard(){let h=bg(16);if(['cup','shelf'].includes(scene)){let a=scene=='cup'?[127,128,129,130,132,134,137,138]:[115,117,118,121,123,131,102,119];return h+'<div class="panel grid shelfItems" style="position:absolute;left:18%;top:16%;width:64%">'+a.map(i=>btn(pic(i)+(tools.includes(i)?'✓ ':'')+(s.names?vocab(i):D[i][0]),'collect('+i+')')).join('')+'</div>'}
}
function collect(i){if(!tools.includes(i))tools.push(i);if(s.auto)say(D[i]?.[0]||({134:'滤盆',137:'计时器',138:'毛巾',119:'汤匙'})[i]);fx();render()}
let selected=-1
function quick(){
document.body.classList.toggle('namesOn',!!s.names)
document.body.classList.toggle('nohan',!s.han)
document.body.classList.toggle('noru',!s.ru);document.body.classList.toggle('nopy',!s.py)
$('quick').innerHTML=Object.entries({names:'Подписи',...(s.names?{han:'Иероглифы'}:{}),py:'Пиньинь',ru:'Перевод',auto:'Голос',music:'Музыка'}).map(([k,t])=>'<button aria-pressed="'+s[k]+'" onclick="toggleOpt(\''+k+'\')">'+t+(s[k]?' ✓':'')+'</button>').join('')+btn(document.fullscreenElement?'Свернуть':'На весь экран','full()')}
function toggleOpt(k){s[k]=!s[k];if(s.names&&!s.py&&!s.han&&!s.ru){if(k=='names')s.han=true;else s.names=false}save();if(k=='auto'&&!s.auto)window.speechSynthesis?.cancel();if(k=="music")playMusic();quick();if(['home','cup','shelf'].includes(scene))render();if($('popup').querySelector('select'))settings()}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note('Полный экран недоступен. Попробуйте F11.')}}
document.addEventListener('fullscreenchange',quick)
Object.assign(D,{119:['汤匙','tāngchí','столовая ложка'],120:['茶匙','cháchí','чайная ложка'],122:['一杯果汁','yì bēi guǒzhī','стакан сока'],33:['装饰','zhuāngshì','украшение'],50:['水果','shuǐguǒ','фрукты'],52:['莓果汁','méiguǒzhī','морс'],125:['大盘子','dà pánzi','блюдо'],126:['小碗','xiǎo wǎn','пиала']})
const sizes={115:[9,10],117:[3,9],118:[3,9],119:[3,9],120:[3,7],121:[4,8],122:[4,8],123:[6,7],35:[5,13],33:[9,10],53:[6,13],52:[6,13],125:[11,10],126:[6,7]}
function dims(p){return (sizes[p.i]||[9,12]).map(n=>n*p.s)}
function clamp(n,l,h){return Math.max(l,Math.min(h,n))}
function locate(p){let [w,h]=dims(p);let rad=(p.angle||0)*Math.PI/180,ex=Math.abs(w*Math.cos(rad))+Math.abs(h*.5625*Math.sin(rad)),ey=Math.abs(h*Math.cos(rad))+Math.abs(w/.5625*Math.sin(rad));p.y=clamp(p.y,50.6+h/2+ey*.08,68.5+h/2-ey/2);let edge=25-(p.y-52)*.32+ex*.44;p.x=clamp(p.x,edge,100-edge);return box(p.x-w/2,p.y-h,w,h)+';transform:rotate('+(p.angle||0)+'deg);z-index:'+Math.round(p.y*10)}
function dining(){let h=bg(142),editing=dialog<0
if(!editing)h+='<div class=family>'+pic(139)+'</div>'
if(cloth!=112)h+='<div class=cloth style="background:url('+A[cloth]+') center/cover"></div>'
h+='<div style="position:absolute;inset:0;z-index:1;pointer-events:none">'+placed.map((p,j)=>'<button data-j="'+j+'" class="piece '+(editing&&j==selected?'focus':'')+'" style="'+locate(p)+';pointer-events:auto" aria-label="'+D[p.i][2]+'">'+pic(p.i)+'</button>').join('')+'</div>'
if(!editing)return h+talk()+btn('Изменить стол','dialog=-1;render()','reopen')
let a=[115,117,118,119,120,121,122,123,125,126,35,33,...(free?dishes:done.map(i=>dishes[i])),47,50,52,53]
h+='<div class="panel supply"><h2>摆桌子 · Сервировка</h2><div class=grid>'+a.map(i=>'<button title="'+D[i][0]+' · '+D[i][2]+'" onclick="place('+i+')">'+pic(i)+vocab(i,'tableName')+'</button>').join('')+'</div></div>'
let p=placed[selected]
h+='<div class="panel options">桌布 · Скатерть<div class=row>'+[112,113,114].map(i=>btn('<span style="display:block;height:1.8cqw;background:url('+A[i]+') center/cover"></span>','cloth='+i+';render()',cloth==i?'green':'')).join('')+'</div><p></p>'+(p?word(D[p.i])+'<p></p>Размер <output id=percent>'+Math.round(p.s*100)+'%</output><input aria-label="Размер" type=range min=45 max=180 value="'+Math.round(p.s*100)+'" oninput="resizeItem(+this.value)">Поворот <output id=angle>'+(p.angle||0)+'°</output><input aria-label="Поворот" type=range min=-180 max=180 value="'+(p.angle||0)+'" oninput="rotateItem(+this.value)">'+btn('Ещё один','place('+p.i+')','green')+btn('Удалить','placed.splice(selected,1);selected=-1;render()','red'):'Нажми на предмет слева, чтобы поставить его на стол.')+'</div>'
return h+'<div class="panel dbar row">'+btn('На 4 персоны','preset()')+btn('Очистить','clearTable()')+'<span>Добавь тарелки и блюда слева. Перетащи их на место. Нажми для поворота и изменения размера.</span>'+btn('请客人进来 · Позвать гостей','invite()','green')+'</div>'}
function clearTable(){if(!placed.length)return;pop('<h2>Убрать всё со стола?</h2>'+btn('Убрать','placed=[];selected=-1;closePop();render()','red'))}
function place(i){let p={i,x:50,y:65,s:1}
if(i==115&&placed.some(t=>t.kit)){let target=[32.6,44.1,55.6,67.1].find(x=>!placed.some(t=>t.i==115&&Math.abs(t.x-x)<4));if(target){let nap=placed.find(t=>t.kit&&t.i==123&&Math.abs(t.x-target)<1);if(nap){nap.y=60;nap.s=.53}placed.push({i,x:target,y:58.5,s:.8});selected=placed.length-1;fx();render();return}}
if(dishes.includes(i)){let slot=[50,39,61,28,72].find(x=>placed.every(t=>t.kit||t.y<61||Math.abs(t.x-x)>8));if(slot!==undefined){selected=placed.push({i,x:slot,y:68.4,s:.81})-1;fx();render();return}}
let spots=[66,57,62].flatMap(y=>[50,39,61,29,71].map(x=>[x,y]));let best=spots.find(([x,y])=>placed.every(o=>Math.abs(o.x-x)>7||Math.abs(o.y-y)>6))||[48+Math.random()*5,65];[p.x,p.y]=best;selected=placed.push(p)-1;fx();render()}
function resizeItem(n){let p=placed[selected];p.s=n/100;$('percent').textContent=n+'%';document.querySelector('[data-j="'+selected+'"]').style.cssText=locate(p)+';pointer-events:auto'}
function wireTable(){document.querySelectorAll('.piece').forEach((el,j)=>{
let p=placed[j];el.onpointerdown=e=>{if(dialog>=0||e.button!=0)return;selected=j;let b=document.querySelector('main').getBoundingClientRect(),x=p.x,y=p.y;if(e.isTrusted)el.setPointerCapture(e.pointerId)
el.onpointermove=t=>{p.x=x+100*(t.clientX-e.clientX)/b.width;p.y=y+100*(t.clientY-e.clientY)/b.height;el.style.cssText=locate(p)+';pointer-events:auto;z-index:999'}
el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null;render()}}
el.onclick=()=>{if(dialog<0){selected=j;render()}}})}
function layers(doing){
let a=steps.slice(0,pos+(doing?1:0)).filter(t=>t.v=='add'),h='<div class=layers>',level=0
for(let [i,t] of a.entries()){let mayo=t.k==82,depth=mayo?1.8:8.45
let [img,color]=({66:[68,'#aa7e71'],25:[27,'#ebd7aa'],90:[69,'#edc460'],94:[70,'#ef7617'],98:[74,'#f8e49b'],21:[24,'#951331'],82:[73,'#ffe9b8']})[t.k]
for(let j of [0,depth/2,depth]){h+='<div class="disc '+(doing&&i==a.length-1?'spread':'')+'" style="bottom:'+(level+j)+'%;background:'+color+'">'+(mayo?'':Array.from({length:10},(_,k)=>'<img src="'+A[img]+'" style="left:'+(k%5*21-13)+'%;top:'+(Math.floor(k/5)*50-30)+'%;transform:scaleX('+(k%2?1:-1)+')">').join(''))+'</div>'}
level+=depth}
return h+'<div class=gloss></div></div>'}

function reviewHub(){
pop('<h2>复习食谱 · Отработка рецептов</h2><p>Выбери блюдо и восстанови порядок действий по китайским фразам. Можно тренироваться до готовки и после неё.</p><div class=cookbook>'+dishes.map((id,r)=>btn(pic(id)+word(D[id])+'<small>'+(done.includes(r)?'✓ Приготовлено · ':'')+'Повторить</small>','quiz('+r+')','pickDish')).join('')+'</div>')}
function praiseLine(){let [z,p,r]=D[dishes[recipe]];return ['太棒了！你做好了'+z+'！','Tài bàng le! Nǐ zuò hǎo le '+p+'!','Отлично! Вы приготовили '+r+'!']}
function serveNow(){let id=dishes[recipe];dialog=-1;go('table');if(!placed.some(p=>p.i==id))place(id);else{selected=placed.findIndex(p=>p.i==id);render()}}
function finish(){fx('ding');if(s.fx){tone(659,.62,.13,.15);tone(784,.8,.14,.35);tone(1046,1,.12,.58)}
let line=praiseLine()
pop('<div class=success><h2>'+line[0]+'</h2><em>'+line[1]+'</em><strong class=translation>'+line[2]+'</strong>'+btn('听 ↻','say(praiseLine()[0],true)')+'<div class=heroDish>'+pic(dishes[recipe])+'</div><div>Готово блюд · '+done.length+' из 5</div><div class=progressDishes>'+dishes.map((n,r)=>'<span class="'+(done.includes(r)?'made':'')+'">'+pic(n)+'</span>').join('')+'</div>'+(s.level==3?'<textarea placeholder="请介绍你的做法。 先……然后……再……最后……"></textarea>':'')+'<div class=row>'+btn('Поставить на стол','serveNow()','green')+btn('Ещё рецепт','book()','red')+btn('Отработать рецепт','quiz(recipe)')+'</div></div>')
if(s.auto)say(line[0],true)}
const verbs={
take:['拿','ná','взять'],wash:['洗干净','xǐ gānjìng','вымыть дочиста'],boil:['煮熟','zhǔ shú','сварить до готовности'],peel:['去皮','qù pí','снять кожуру'],shell:['剥壳','bāo ké','снять скорлупу'],grate:['擦成丝','cā chéng sī','натереть соломкой'],add:['放进碗里','fàng jìn wǎn li','положить в миску'],mix:['拌匀','bàn yún','равномерно перемешать'],cut:['切成小块','qiē chéng xiǎo kuài','нарезать мелкими кусочками'],slice:['切成片','qiē chéng piàn','нарезать ломтиками'],fish:['切成鱼片','qiē chéng yúpiàn','разделать на филе'],coat:['抹上','mǒ shàng','намазать сверху'],open:['打开','dǎkāi','открыть'],top:['放上','fàng shàng','выложить сверху'],put:['放','fàng','положить'],plus:['加','jiā','добавить'],egg:['打入','dǎ rù','разбить яйцо в миску'],knead:['揉成面团','róu chéng miàntuán','замесить тесто'],roll:['擀平','gǎnpíng','раскатать в пласт'],shape:['压出星星','yā chū xīngxing','выдавить звёздочки формочкой'],bake:['烤熟','kǎo shú','испечь до готовности'],halve:['横切成两层','héngqiē chéng liǎng céng','разрезать поперёк на два коржа'],smooth:['抹匀','mǒ yún','равномерно распределить'],cover:['盖上','gài shàng','накрыть сверху'],decorate:['装饰','zhuāngshì','украсить'],butter:['抹黄油','mǒ huángyóu','намазать маслом']}
const actionsByDish={2:['take','slice','take','butter','open','top'],3:['put','plus','mix','egg','plus','knead','roll','shape','bake'],4:['take','halve','plus','smooth','top','cover','coat','decorate']}
function actionTerm(q){
if(q.v=='extra')return verbs[actionsByDish[recipe][pos]]
if(q.layer)return verbs.coat
if(q.v=='cut')return q.n==67?verbs.fish:[76,79].includes(q.n)?verbs.slice:verbs.cut
return verbs[q.v]}
function showAction(q){
if(!q||!relevant())return ''
let [z,p,r]=actionTerm(q)
return '<aside class=verbBox><button class=verbSwitch onclick="flipVerb()" aria-expanded="'+s.verbs+'">'+(s.verbs?'Действие  −':'Что значит?  +')+'</button>'+(s.verbs?'<button class=verbWord onclick="say(actionTerm(steps[pos])[0])"><b>'+z+'</b><em>'+p+'</em><small>'+r+'</small></button>':'')+'</aside>'}
function flipVerb(){s.verbs=!s.verbs;save();render()}
function preset(){
let keep=placed[selected];placed=placed.filter(p=>!p.kit);selected=placed.indexOf(keep)
for(let x of [32.6,44.1,55.6,67.1])for(let [i,dx,y,s,angle] of [[123,0,57.6,.79,180],[117,4.35,58.65,.78,144],[118,-4.35,58.65,.78,144],[121,-3.65,62.2,.73,0]])placed.push({i,x:x+dx,y,s,angle,kit:true})
render()}
let historyTalk=[],subjectDish=null
function topic(){return (dishes.includes(placed[selected]?.i)?placed[selected].i:null)||placed.find(p=>dishes.includes(p.i))?.i||placed.find(p=>[47,50,52,53,122].includes(p.i))?.i}
function conversation(){
let item=subjectDish&&D[subjectDish],meal=item?item[0]:'晚餐',p=item?item[1]:'wǎncān',r=item?item[2]:'ужин'
let food=!!item
return [
['Мама',0,['新年快乐！','Xīnnián kuàilè!','С Новым годом!'],['欢迎！请进！','Huānyíng! Qǐng jìn!','Добро пожаловать! Проходите!'],['新年快乐！请坐！','Xīnnián kuàilè! Qǐng zuò!','С Новым годом! Садитесь!']],
['Девочка',1,food?['这是什么？','Zhè shì shénme?','Что это?']:['我们吃什么？','Wǒmen chī shénme?','Что будем есть?'],['这是'+meal+'。','Zhè shì '+p+'.','Это '+r+'.'],['我准备了'+meal+'。','Wǒ zhǔnbèi le '+p+'.','Я приготовил '+r+'.']],
['Мальчик',2,food?['我可以尝尝吗？','Wǒ kěyǐ chángchang ma?','Можно попробовать?']:['需要帮忙吗？','Xūyào bāngmáng ma?','Помочь тебе?'],food?['当然可以！','Dāngrán kěyǐ!','Конечно!']:['请拿盘子。','Qǐng ná pánzi.','Принеси тарелки, пожалуйста.'],food?['请尝一尝！','Qǐng cháng yi cháng!','Угощайся!']:['不用了，谢谢！','Bú yòng le, xièxie!','Не нужно, спасибо!']],
['Папа',3,food?['真好吃！','Zhēn hǎochī!','Как вкусно!']:['新年快乐！','Xīnnián kuàilè!','С Новым годом!'],['谢谢！新年快乐！','Xièxie! Xīnnián kuàilè!','Спасибо! С Новым годом!'],['祝大家新年快乐！','Zhù dàjiā xīnnián kuàilè!','Всех с Новым годом!']]]}
function invite(){if(!placed.length)return note('Сначала поставь что-нибудь на стол.');subjectDish=topic();historyTalk=[];dialog=0;render();speakGuest()}
function speakGuest(force=false){if(dialog>=0&&dialog<4&&(force||s.auto))say(conversation()[dialog][2][0])}
function talk(){
if(dialog==4)return '<div class="dchat row"><b>新年快乐！</b>'+btn('Весь разговор','transcript()')+btn('Поговорить ещё','invite()','green')+btn('В меню',"scene='start';render()")+'</div>'
let [who,side,question,...answers]=conversation()[dialog],response=historyTalk[dialog]
let guest='<button class="bubble guest g'+side+'" onclick="speakGuest(true)"><small>'+who+' · 听 ↻</small>'+word(question)+'</button>'
if(response)return guest+'<div class="dchat row"><button class="bubble mine" onclick="say(historyTalk[dialog][0])"><small>Вы · 听 ↻</small>'+word(response)+'</button>'+btn(dialog==3?'Завершить разговор':'Слушать гостя →','nextGuest()','green')+'</div>'
return guest+'<div class="dchat row"><span>Ваша реплика<br>'+(dialog+1)+' / 4</span>'+answers.map((a,i)=>btn(word(a),'reply('+(i+1)+')','choice')).join('')+'</div>'}
function reply(i){if(dialog<0||dialog>=4||historyTalk[dialog])return
let answer=conversation()[dialog][i+2];historyTalk.push(answer);render();if(s.auto)say(answer[0])}
function nextGuest(){if(!historyTalk[dialog])return;dialog++;render();if(dialog==4)fx();else speakGuest()}
function transcript(){let a=conversation();pop('<h2>对话 · Наш разговор</h2>'+historyTalk.map((w,i)=>'<div class="row exchange">'+btn('<small>'+a[i][0]+'</small>'+word(a[i][2]),'say(conversation()['+i+'][2][0])')+btn('<small>Вы</small>'+word(w),'say(historyTalk['+i+'][0])','green')).join(''))}

function render(auto=false){quick();
if(scene=='start')return $('world').innerHTML=menu()
let h=scene=='home'?kitchen():scene=='8'?fridge():scene=='table'?dining():station(),q=steps[pos]
h+='<nav>'+(free?btn('Занятия','activities()','green'):'')+btn('Кухня',"go('home')")+btn('Рецепты','book()')+btn('Отработка','reviewHub()','green')+btn('Словарь','dict()')+btn('Настройки','settings()')+btn('Меню',"go('start')")+'</nav>'
if(scene!='table'){
if(q&&relevant()&&scene!='8')h+=showAction(q);let ins=instruction()
h+='<div class="task panel row '+(scene=="127"?"wide":"")+'">'+btn('听 ↻',"say('"+ins[0]+"')",'red')+'<div>'+word(ins)+'</div>'+(s.hint&&!lastStep&&scene!='table'&&scene!=q?.room?btn(q?D[q.room][0]+' · '+captions[q.room]:done.length?'餐厅':'食谱',q?"go('"+q.room+"')":done.length?"go('table')":"book()",'green'):'')+(q?'<small>'+(pos+1)+'/'+steps.length+'</small>':'')+(s.teacher&&q?btn('Пропустить шаг','skip()'):'')+'</div>'
if(scene!='127')h+='<div class=bag id=basket>'+btn('篮子<br>Корзина','inventory()')+visibleBag().map(k=>btn(pic(k==116?156:states[k]||k)+'<sup>'+bag[k]+'</sup><small>'+D[k][0]+'</small>',"loadFood("+k+")",'carry')).join('')+'</div>'
if(auto&&s.auto&&(!q||scene!='8'||q.v=='take'))say(ins[0])}
if(scene=='8'&&$('world').querySelector?.('.fixedFridge')){
let fragment=document.createElement('template');fragment.innerHTML=h+'</section>'
for(let sel of ['.fridgePanel','.task','.bag'])$('world').querySelector(sel).replaceWith(fragment.content.querySelector(sel))
}else $('world').innerHTML=h+'</section>'
wire()}
function inventory(){pop('<h2>篮子 · Корзина</h2><div class=grid>'+Object.keys(bag).map(k=>btn(pic(states[k]||k)+' × '+bag[k],'inspect('+k+')',k==116?'butter':'')).join('')+tools.map(i=>btn(pic(i),'collect('+i+')')).join('')+'</div>')}
let loaded=false, lastStep=null, heard=new Set(), picked=null, studyGroup=0, lesson=false
const captions={8:'Холодильник',sink:'Мойка',stove:'Плита',127:'Доска',desk:'Миска',table:'Столовая',book:'Рецепты',cup:'Шкаф',shelf:'Посуда'}
Object.assign(D,{133:['汤匙','tāngchí','столовая ложка'],134:['滤盆','lǜpén','дуршлаг'],137:['计时器','jìshíqì','таймер'],138:['毛巾','máojīn','полотенце'],tap:['水龙头','shuǐlóngtóu','кран'],sheet:['蛋糕片','dàngāo piàn','корж'],breadSlice:['面包片','miànbāo piàn','ломтик хлеба'],saladBowl:['沙拉碗','shālā wǎn','салатник']})
function vocab(k,place=''){let [z,p,r]=D[k];return '<span class="vocab '+place+'"><strong lang=zh>'+z+'</strong><em>'+p+'</em><small class=translation>'+r+'</small></span>'}
function marker(k,x,y){return '<span class=pin style="left:'+x+'%;top:'+y+'%">'+vocab(k)+'</span>'}
function extraScene(q,doing){
let action=pos+1,r=recipe,h='',i=doing&&([128,118,120,132,133,159,160,162].includes(q.k))?pos:pos+(doing?1:0)
const draw=(n,x,y,w,l,c='')=>art(n,x,y,w,l,c)
const counter=(k,n,x,y,w,l,key=k)=>obj(n,x,y,w,l,'special('+k+')',vocab(key,'above'),'tool extra e'+k)
const shelf=(a,used)=>a.map((k,j)=>used.includes(k)?'':obj(k,50-a.length*6.6+j*13.2+1.1,62,11,14,'special('+k+')',vocab(k,'below'),'tool extra e'+k)).join('')
if(r==2){
h+=draw(127,23,19,42,45)+marker(127,56,22)
if(i>0)h+=draw(i==1?150:i==2||i==3?151:i<6?152:180,32,31,20,26,'breadStage')
if(i==3)h+=counter(156,156,62,38,14,18)
if(i==5)h+=counter(153,153,62,34,12,22)
let hide=i?[150]:[]
if(i>=3)hide.push(156)
if(i>=5)hide.push(153)
if(doing)hide.push(q.k)
h+=shelf([153,150,156,120,128,118],hide)
if(doing&&action==2)h+=draw(128,36,22,21,28,'slice blade')
if(doing&&action==4)h+=draw(118,38,26,17,22,'sweep')
if(doing&&action==6)h+=draw(120,39,23,16,24,'scoop teaSpoon')
}
if(r==3){
if(i<=5){h+=draw(i?[0,170,171,172,173,174][i]:84,23,20,36,43,'mixingBowl')+marker(131,22,42)}
else if(i==6)h+=draw(158,30,31,22,28)
else if(i==7)h+=draw(175,25,24,32,38)
else if(i==8)h+=draw(161,23,23,36,39,doing?'bakingTray bakeIt':'bakingTray')+(doing?'':marker(161,21,34))
else h+=draw(179,26,21,29,42)
if(i<9)h+=counter(162,162,71,26,22,35)
let hide=[156,155,0,98,154].slice(0,i)
if(doing)hide.push(q.k)
h+=shelf([154,156,98,155,132,159,160],hide)
if(doing&&[3,6].includes(action))h+=draw(132,38,19,17,24,'scoop')
if(doing&&action==7)h+=draw(159,29,26,24,29,'rolling')
if(doing&&action==8)h+=draw(160,38,27,9,13,'pressStar')
}
if(r==4){
if(i<8)h+=draw(125,20,30,39,32,'cakePlate')
if(i==1)h+=draw(163,28,21,23,34)
if(i>=2&&i<=5){
h+=draw([176,182,177,178][i-2],28,26,23,33,'cakeLayer')
h+=counter(163,176,62,29,23,33,'sheet')
}
if(i==6)h+=draw(178,28,26,23,33)+draw(176,28,21,23,33,'stacked')
if(i==7)h+=draw(164,28,22,23,34)
if(i==8)h+=draw(181,24,17,31,44)
let hide=i?[163]:[]
if(i>=7)hide.push(157)
if(i>=8)hide.push(165)
if(doing)hide.push(q.k)
h+=shelf([165,157,128,163,133],hide)
if(doing&&action==2)h+=draw(128,34,26,20,25,'slice blade')
if(doing&&action==4)h+=draw(133,37,21,16,21,'scoop')
}
return h}

const groups=[recipes[0],recipes[1],foods.slice(0,10),foods.slice(10),[127,128,129,130,131,132,102,115,117,121,118,120,133,159,160,161,162],['take','wash','boil','peel','shell','cut','grate','add','mix'],Object.keys(D).filter(k=>!foods.includes(+k)&&!['take','wash','boil','peel','shell','cut','grate','add','mix'].includes(k))]
const labels=['Оливье','Шуба','Полки 1–2','Полки 3–4','Посуда','Действия','Все слова']
groups.push(...recipes.slice(2));labels.push('Бутерброды','Печенье','Торт');function dict(group=2,intro=false){
studyGroup=group;lesson=intro
let a=groups[group], action=lesson?btn('开始 · На кухню',"closePop();go(recipe>1?'127':'home')",'green'):btn('返回 · Назад','closePop()','green')
pop('<h2>认识食材 · Знакомимся с продуктами</h2><div class=row>'+labels.map((t,i)=>btn(t,'dict('+i+',lesson)',i==group?'red':'')).join('')+'</div><span class=hintline>Нажми на картинку, послушай и повтори. Можно слушать несколько раз.</span><div class=grid style="max-height:28cqw;overflow:auto;padding:.45cqw">'+a.map(k=>btn((A[k]||gear[k]?pic(A[k]?k:gear[k]):'')+word(D[k]),"learn(this,'"+k+"')",(k==116?'butter ':'')+(heard.has(String(k))?'heard':''))).join('')+'</div><div class=row><span id=count></span>'+action+'</div>',false)
$('popup').firstChild.classList.add('study');countWords()}
function countWords(){let a=groups[studyGroup];$('count').textContent='Повторили '+a.filter(i=>heard.has(String(i))).length+' из '+a.length}
function learn(el,k){say(D[k][0]);heard.add(k);el.classList.add('heard');countWords()}
function resetStation(){loaded=false;lastStep=null;picked=null}
function choose(r){recipe=r;steps=plan(r);pos=0;states={};bag={};dialog=-1;resetStation();go('home');dict(r<2?r:r+5,true)}
function fridge(){
let h=bg(11)+'<div style="position:absolute;inset:0;background:#210c0859"></div>'+art(8,2,0,63,84,'fixedFridge')
foods.forEach((k,i)=>{let x=i>=15?[7,20,33.6,42.7,51.8][i-15]:4.75+i%5*11.52,y=[24.1,41.3,58.8,79.7][Math.floor(i/5)]
h+=obj(k==116?156:k,x,y-11.6,10,11.6,'take('+k+')',vocab(k),'food')})
let q=steps[pos]
return h+'<div class="guide panel fridgePanel"><h2>冰箱 · Холодильник</h2><div id=identify>'+(picked?word(D[picked]):q?'Найди продукт по заданию внизу.':'Выбирай продукты и повторяй названия.')+'</div><div id=verdict></div><p>Нажми один раз за каждую штуку или перетащи продукт в корзину.</p>'+btn('生词 · Словарь','dict(2)')+(q&&q.v!='take'?nextButton(q):'')+'</div>'}
function take(k){let q=steps[pos];picked=k;let msg=''
if(q?.v=='take'&&q.k==k){bag[k]=(bag[k]||0)+1;pos++;fx();msg='✓ '+bag[k]+' / '+amount(k);let p=pos;if(s.auto&&steps[p]?.v=='take'&&steps[p].k!=k)setTimeout(()=>{if(s.auto&&scene=='8'&&steps[p]&&pos==p&&!$('popup').innerHTML)speakTask()},450)}
else if(free&&!steps.length){bag[k]=1;msg='✓ В корзине'}
else msg=q?.v=='take'?'再试一次 · Попробуй ещё раз':q?'Всё собрано':'Выбери рецепт в книге'
render();if($('verdict'))$('verdict').textContent=msg}
function nextButton(q){return btn(D[q.room][0]+' · '+captions[q.room],"go('"+q.room+"')",'green')}
function art(n,x,y,w,h,c=''){return obj(n,x,y,w,h,'','','art '+c)}
function relevant(){return steps[pos]&&steps[pos].room==scene}
function tableItems(){
let a=Object.keys(bag).map(Number)
return a.map((k,i)=>loaded&&k==steps[pos]?.k?'':obj(states[k]||k,5+i*13,68,11,15,'loadFood('+k+')',(bag[k]>1?'<sup>×'+bag[k]+'</sup>':'')+vocab(k,'below'),'ingredient moveable item'+k)).join('')}
function toolsOnBoard(q,doing){
let h=art(127,19,21,34,47)+marker(127,37,20),v=q.v
if(loaded&&v!='mix')h+=v=='add'?obj(states[q.k]||q.k,29,39,12,16,'explain()','','transfer'):art(states[q.k]||q.k,29,39,12,16,'result')
let set=[[128,4,36,13,22],[129,15,43,9,16],[130,51,27,11,26],[132,83,34,12,20]]
for(let [n,x,y,w,l] of set)h+=obj(n,x,y,w,l,'useTool('+n+')',vocab(n,'above'),'tool t'+n)
if(loaded&&v=='shell')h+=obj(null,28,37,14,20,'useTool(99)','','tool t99')
let added=steps.slice(0,pos+(doing?1:0)).filter(t=>t.v=='add')
let bowl=recipe?106:added.at(-1)?.n||84
h+='<div class=bowlWrap>'+art(bowl,17,39,38,43)
if(recipe)h+=layers(doing)
else if(added.length==1)h+=art(93,30,56,12,10)
else if(added.length==3)h+=art(100,31,48,10,10)
else if(added.length==5)h+=art(80,31,48,10,10)
h+='</div>'+obj(null,62,29,20,34,'useTool(131)',vocab('saladBowl','above'),'tool t131 '+(v=='add'?'drop':''))
if(v!='add'&&v!='mix'&&!loaded)h+=obj(null,25,30,24,32,"explain()",'','drop')
if(doing&&['cut','peel','grate'].includes(v))h+=art(gear[v],30,25,19,28,v=='grate'?'slice':'slice blade')
if(doing&&(v=='mix'||q.layer))h+=art(132,68,24,15,24,'scoop')
return h}
function stage(q,doing=false){
if(q.v=='extra')return extraScene(q,doing)
let h='',sink=scene=='sink',n=states[q.k]||q.k
if(scene=='127')h+=toolsOnBoard(q,doing)
else if(sink){
if(loaded)h+=art(n,32,58,15,18)
if(doing)h+='<div class=water style="'+box(39.18,40.5,1.2,28)+'"></div>'+art(43,32,57,16,16,'float')
h+=obj(null,24,22,22,39,'useTool(41)',vocab('tap','above'),'tool t41')+obj(null,16,60,37,18,'explain()','','drop')}
else{
h+=art(doing?105:103,15.6,20,47,53)
if(loaded)h+=art(n,27.6,34,17,17)
if(doing)h+=art(39,26.6,8,20,30,'float')
h+=obj(null,21,29,33,38,'useTool(102)',vocab(102,'above'),'tool t102 drop')}
return h+(scene=='127'?tableItems():'')}
function guidance(q){
if(q.v=='extra')return recipe==4&&pos==5?'Возьми второй корж справа.':'Выбери продукт или инструмент на столе.'
if(q.v=='mix')return 'Нажми на деревянную ложку.'
if(!loaded)return 'Выбери продукт '+(scene=='127'?'на столе.':'в корзине.')
return ({wash:'Открой кран.',boil:'Нажми на кастрюлю.',cut:'Нажми на нож.',grate:'Нажми на тёрку.',shell:'Нажми на яйцо, чтобы снять скорлупу.',peel:'Нажми на овощечистку.',add:q.layer?'Нажми на салатник, чтобы смазать слой.':'Нажми на салатник.'})[q.v]}
function station(){
if(['cup','shelf'].includes(scene))return cupboard()
let q=steps[pos],h=bg(scene=='sink'?140:scene=='stove'?141:16).replace('class=snow','hidden').replaceAll('class=light','hidden')
if(!['sink','stove'].includes(scene))h=h.replace('background-image:', 'background-size:188% auto;background-position:50% 91%;background-image:')
if(!relevant())return h+'<div class="guide panel">'+(q?nextButton(q):btn('食谱 · Рецепты','book()','green'))+'</div>'
let title=q.v=='extra'?D[dishes[recipe]][0]:scene=='sink'?'洗 · Мойка':scene=='stove'?'煮 · Варка':'切配 · Подготовка'
return h+'<div id=stage>'+stage(q)+'</div><div class=actionbar><b>'+title+'</b><span id=feedback5>'+(s.hint?guidance(q):'')+'</span></div>'}
function explain(t){let el=$('feedback5');if(el)el.textContent=t||guidance(steps[pos])}
function loadFood(k){let q=steps[pos]
if(!q||!relevant()||q.v=='take'||q.v=='extra'){if($('identify'))$('identify').innerHTML=word(D[k]);return}
if(q.k!=k||q.v=='mix'){return explain(D[k][0]+' · 再试一次！')}
loaded=true;fx();render()}
function useTool(n){let q=steps[pos];if(!q||busy)return
if(!loaded&&q.v!='mix')return explain('Сначала выбери продукт.')
if(gear[q.v]!=n){return explain('再试一次 · Выбери другой инструмент.')}
act(q.v)}
function special(k){let q=steps[pos];if(k==q.k)act('extra');else{explain('再试一次 · Попробуй ещё раз.')}}
function act(v){let q=steps[pos];if(!q||busy||scene!=q.room||q.v!=v||!loaded&&!['mix','extra'].includes(v))return
busy=true;fx(v=='extra'&&q.k==128?'cut':v);$('stage').innerHTML=stage(q,true);
if(v=='extra'&&[128,118,120,132,133,159,160,162].includes(q.k))setTimeout(()=>{if(steps[pos]===q&&busy){pos++;try{$('stage').innerHTML=extraScene(q,false)}finally{pos--}}},850);
explain('✓ '+instruction()[0])
setTimeout(()=>{busy=false;loaded=false;if(v=='add'){if(!q.layer||q.layer==6)delete bag[q.k]}else if(!['mix','extra'].includes(v))states[q.k]=q.n
pos++;if(pos==steps.length){if(practice)return endPractice(q);if(!done.includes(recipe))done.push(recipe);steps=[];pos=0;lastStep=null;render();finish();return}
let next=steps[pos];loaded=next.room==scene&&next.k==q.k&&scene=='127'&&v!='extra'
if(next.room!=scene)go(next.room);else render(true)},v=='boil'?1500:v=='extra'?1350:1000)}
function skip(){let q=steps[pos];if(q.v=='take'){go(8);take(q.k)}else{go(q.room);loaded=true;act(q.v)}}

function dropItem(k){loadFood(k);if(loaded&&steps[pos]?.k===k&&steps[pos]?.v=='add')act('add')}
function bindDrag(el,k,fr){
el.draggable=false

el.onpointerdown=e=>{
if(busy||e.button!=0)return
let target=fr?$('basket'):document.querySelector('.drop');if(!target)return
let ghost=null;if(el.hasPointerCapture(e.pointerId)||e.isTrusted)el.setPointerCapture(e.pointerId)
const inside=ev=>{let b=target.getBoundingClientRect();return ev.clientX>=b.left&&ev.clientX<=b.right&&ev.clientY>=b.top&&ev.clientY<=b.bottom}
el.onpointermove=ev=>{if(!ghost&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)>6){ghost=el.querySelector('img').cloneNode();ghost.className='ghost';document.body.append(ghost)}
if(ghost){ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';target.classList.toggle('over',inside(ev))}}
el.onpointercancel=el.onpointerup=ev=>{el.onpointermove=null;target.classList.remove('over');if(!ghost)return;ghost.remove();el.addEventListener('click',ev=>ev.stopImmediatePropagation(),{capture:true,once:true});if(inside(ev)&&ev.type=='pointerup')fr?take(k):dropItem(k);else{render();note('Попробуй ещё раз или просто нажми на продукт.')}}}}
function wire(){if(scene=='table')wireTable();document.querySelectorAll('.transfer').forEach(el=>bindDrag(el,steps[pos].k,false));document.querySelectorAll('.ingredient').forEach(el=>bindDrag(el,Number(el.className.match(/item(\d+)/)[1]),false));
document.querySelectorAll('.food').forEach((el,i)=>bindDrag(el,foods[i],true))
document.querySelectorAll('.carry').forEach((el,i)=>bindDrag(el,visibleBag()[i],false))}
function visibleBag(){return Object.keys(bag).map(Number).slice(0,7)}
document.addEventListener('click',e=>{if(busy){e.stopImmediatePropagation();e.preventDefault()}},true)

document.addEventListener('keydown',e=>{if(!busy&&e.key=='Escape'){if($('student'))go('home');else if($('popup').innerHTML)closePop();else if(scene!='start')go('home')}})
render()
