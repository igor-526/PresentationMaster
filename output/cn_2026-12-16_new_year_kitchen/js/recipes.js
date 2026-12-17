
const dishes=[45,46,48,49,51]
Object.assign(D,{150:['面包','miànbāo','хлеб'],153:['红鱼子酱','hóng yúzǐjiàng','красная икра'],154:['面粉','miànfěn','мука'],155:['糖','táng','сахар'],156:D[116],157:['奶油','nǎiyóu','сливочный крем'],158:['面团','miàntuán','тесто'],159:['擀面杖','gǎnmiànzhàng','скалка'],160:['模具','mújù','формочка'],161:['烤盘','kǎopán','противень'],162:['烤箱','kǎoxiāng','духовка'],163:['蛋糕胚','dàngāo pēi','бисквит'],165:['树莓','shùméi','малина'],49:['星星饼干','xīngxing bǐnggān','печенье-звёздочки']})
const lessons=[
[[90,'洗蔬菜','xǐ shūcài','Вымыть овощи'],[102,'煮蔬菜','zhǔ shūcài','Сварить овощи'],[128,'切成小块','qiē chéng xiǎo kuài','Нарезать кубиками'],[82,'加蛋黄酱','jiā dànhuángjiàng','Добавить майонез'],[132,'拌匀','bàn yún','Перемешать']],
[[66,'铺鲱鱼','pū fēiyú','Выложить сельдь'],[25,'放洋葱','fàng yángcōng','Добавить лук'],[90,'放土豆','fàng tǔdòu','Добавить картофель'],[94,'放胡萝卜','fàng húluóbo','Добавить морковь'],[98,'放鸡蛋','fàng jīdàn','Добавить яйца'],[21,'放甜菜根','fàng tiáncàigēn','Добавить свёклу']],
[[150,'拿面包','ná miànbāo','Возьми хлеб',150],[128,'把面包切成片','bǎ miànbāo qiē chéng piàn','Нарежь хлеб ломтиками',151],[156,'拿黄油','ná huángyóu','Возьми масло',151],[118,'用餐刀抹黄油','yòng cāndāo mǒ huángyóu','Намажь масло столовым ножом',152],[153,'打开红鱼子酱','dǎkāi hóng yúzǐjiàng','Открой икру',152],[120,'用小勺放上鱼子酱','yòng xiǎosháo fàng shàng yúzǐjiàng','Выложи икру ложечкой',48]],
[[156,'放软化的黄油','fàng ruǎnhuà de huángyóu','Положи мягкое масло',156],[155,'加糖','jiā táng','Добавь сахар',155],[132,'把黄油和糖拌匀','bǎ huángyóu hé táng bàn yún','Разотри масло с сахаром',83],[98,'打入一个鸡蛋','dǎ rù yí ge jīdàn','Разбей одно яйцо',83],[154,'加面粉','jiā miànfěn','Добавь муку',154],[132,'揉成面团','róu chéng miàntuán','Замеси тесто ложкой',158],[159,'擀平面团','gǎnpíng miàntuán','Раскатай тесто',158],[160,'用模具压出星星','yòng mújù yā chū xīngxing','Вырежи звёздочки формочкой',161],[162,'把饼干烤熟','bǎ bǐnggān kǎo shú','Испеки печенье',49]],
[[163,'拿蛋糕胚','ná dàngāo pēi','Возьми готовый бисквит',163],[128,'把蛋糕胚横切成两层','bǎ dàngāo pēi héngqiē chéng liǎng céng','Разрежь бисквит на два коржа',163],[157,'加奶油','jiā nǎiyóu','Добавь крем',163],[133,'抹匀奶油','mǒ yún nǎiyóu','Распредели крем по коржу',164],[165,'放上树莓','fàng shàng shùméi','Добавь малину',164],[163,'盖上第二层蛋糕胚','gài shàng dì èr céng dàngāo pēi','Накрой вторым коржом',163],[157,'抹上奶油','mǒ shàng nǎiyóu','Покрой торт кремом',164],[165,'用树莓装饰蛋糕','yòng shùméi zhuāngshì dàngāo','Укрась малиной',51]]]
const recipes=[[90,94,98,75,78,81,82],[66,25,90,94,98,21,82],[150,156,153],[156,155,98,154],[163,157,165]],amount=k=>k==98?3:k==90||k==78?2:1,rooms={take:'8',wash:'sink',boil:'stove',peel:'127',shell:'127',cut:'127',grate:'127',add:'127',mix:'127'},gear={wash:41,boil:102,peel:129,shell:99,cut:128,grate:130,mix:132,add:131}
function plan(r){
if(r>1)return lessons[r].map(([k,z,p,t,n],i)=>({v:'extra',k,n,room:'127',text:[z,p,t]}))
let a=recipes[r],q=[],push=(v,k,n)=>q.push({v,k,n,room:rooms[v]})
for(let k of a)for(let i=0;i<amount(k);i++)push('take',k,k)
for(let k of [90,94,21])if(a.includes(k))push('wash',k,k)
for(let k of [90,94,21,98])if(a.includes(k))push('boil',k,k==98?98:k+1)
for(let k of a){
if([90,94,21,25].includes(k))push('peel',k,k==25?26:k+2)
if(k==98)push('shell',k,99)
if(k==66)push('cut',k,67)
if([75,78].includes(k))push('cut',k,k+1)
let n=(r?{66:68,25:27,90:69,94:70,98:74,21:24}:{90:93,94:97,98:100,75:77,78:80})[k]
if(n)push([69,70,74,24].includes(n)?'grate':'cut',k,n)
let i=a.indexOf(k)
if(r){if(k!=82){push('add',k,106);push('add',82,106);q.at(-1).layer=i+1}}
else push('add',k,[84,85,85,86,86,87,88][i])}
if(!r)push('mix',45,89);return q}
function book(){restore();pop('<h2>食谱 · Рецепты</h2><div class=cookbook>'+recipes.map((a,r)=>'<div>'+btn(pic(dishes[r])+word(D[dishes[r]])+'<small>'+(done.includes(r)?'✓ ':'')+(steps.length&&r==recipe?'Продолжить':r==4?'Собрать торт':'Готовить')+'</small>',steps.length&&r==recipe?"go(steps[pos].room)":'choose('+r+')','pickDish')+btn('Повторить порядок','quiz('+r+')','green')+'</div>').join('')+'</div><p>'+(steps.length?'Смена блюда очистит корзину. Готовые блюда сохранятся.':'Для тренировки выбери «Повторить порядок».')+'</p>')}
let drill
function quiz(r){let order=lessons[r].map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[j],order[i]]=[order[i],order[j]]}if(order.every((x,i)=>x==i))order.reverse();drill={r,order,index:0,errors:0};quizView()}
function quizView(){let {r,order,index,errors}=drill,a=lessons[r]
pop('<h2>'+D[dishes[r]][0]+' · '+index+' / '+a.length+'</h2>'+(index==a.length?'<p>做好了！ Порядок восстановлен. Повторных попыток — '+errors+'</p>'+btn('Ещё раз','quiz('+r+')','green'):'<p>'+(r==1?'Восстанови слои снизу вверх. Каждый слой смазываем майонезом.':'Выбери действия по порядку. Начни с первого шага.')+'</p><div class=drill>'+order.filter(i=>i>=index).map(i=>btn(pic(a[i][0])+word(a[i].slice(1,4)),'answer('+i+')')).join('')+'</div>')+'<p id=feedback>'+(index?'✓ '+a.slice(0,index).map(w=>w[1]).join(' → '):'')+'</p>'+btn('Все тренировки','reviewHub()')+' '+btn('Выйти','closePop()'),false)}
function answer(i){if(s.auto)say(lessons[drill.r][i][1]);if(i==drill.index){drill.index++;fx();quizView()}else{drill.errors++;$('feedback').textContent='再试一次！ Попробуй ещё раз.'}}

function wordForAction(q){
let simple={128:['切','qiē','Нарежь'],118:['抹','mǒ','Намажь'],120:['放','fàng','Выложи'],132:['搅拌','jiǎobàn','Перемешай'],159:['擀','gǎn','Раскатай'],160:['压','yā','Выдави формочкой'],162:['烤','kǎo','Испеки'],133:['抹','mǒ','Распредели']}
return simple[q.k]||D[q.k]}
function instruction(q=steps[pos]){
if(q?.text){let [z,p,r]=q.text;if(recipe==4&&pos==5&&s.level==1)return D.sheet;return s.level==1?wordForAction(q):s.level==2?['请'+z+'。','Qǐng '+p+'.',r]:[(pos==0?'先':pos==steps.length-1?'最后':'然后')+z+'。',(pos==0?'Xiān ':pos==steps.length-1?'Zuìhòu ':'Ránhòu ')+p+'.',r]}
if(practice&&q?.v=='boil'&&q.k==98)return ['煮鸡蛋。','Zhǔ jīdàn.','Свари яйцо.'];if(!q&&free&&scene=='8')return ['你喜欢吃什么？','Nǐ xǐhuan chī shénme?','Что ты любишь есть? Выбери любой продукт.'];if(!q&&free)return ['自由探索厨房。','Zìyóu tànsuǒ chúfáng.','Исследуй кухню, выбери рецепт или накрой стол.'];if(!q)return done.length?['请摆桌子。','Qǐng bǎi zhuōzi.','Накрой стол в столовой.']:['请选择食谱。','Qǐng xuǎnzé shípǔ.','Выбери рецепт.']
let {k,v}=q,[z,p,r]=D[k],[a,b,c]=D[v]
if(q.v=='add'&&q.k==98&&!practice&&s.level>1)return ['把鸡蛋全部放进碗里。','Bǎ jīdàn quánbù fàng jìn wǎn li.','Переложи в миску всю порцию яиц.'];if(scene=='home'&&v=='take'&&!pos)return ['请打开冰箱。','Qǐng dǎkāi bīngxiāng.','Открой холодильник.']
if(q.layer)return ['在这一层抹上蛋黄酱。','Zài zhè yì céng mǒ shàng dànhuángjiàng.','Смажь слой майонезом · '+q.layer+' / 6'];if(v=='mix')return ['把沙拉拌匀。','Bǎ shālā bàn yún.','Перемешай салат.']
if(s.level==1)return [a+' '+z,b+' '+p,c+' · '+r+(v=='take'?' '+(bag[k]||0)+' / '+amount(k):'')]
let count=amount(k),num=count==3?['三个','sān ge']:count==2?['两个','liǎng ge']:({94:['一根','yì gēn'],75:['一根','yì gēn'],66:['一条','yì tiáo'],81:['一罐','yí guàn'],82:['一瓶','yì píng']})[k]||['一个','yí ge']
if(v=='take')return ['请拿'+num[0]+z+'。','Qǐng ná '+num[1]+' '+p+'.','Возьми · '+r+' × '+count+' ('+(bag[k]||0)+'/'+count+')']
let [end,py,ru]={wash:['洗干净','xǐ gānjìng','Вымой'],boil:['放进锅里煮熟','fàng jìn guō li zhǔ shú','Свари в кастрюле'],peel:['去皮','qù pí','Очисти'],shell:['剥壳','bāo ké','Сними скорлупу'],grate:['擦成丝','cā chéng sī','Натри'],cut:q.n==67?['切成鱼片','qiē chéng yúpiàn','Разделай на филе']:[76,79].includes(q.n)?['切成片','qiē chéng piàn','Нарежь ломтиками']:['切成小块','qiē chéng xiǎo kuài','Нарежь кубиками'],add:['放进碗里','fàng jìn wǎn li','Добавь в салат']}[v]
let pre=s.level==2?['请','Qǐng']:pos==steps.length-1?['最后','Zuìhòu']:steps[pos-1]?.v=='take'?['先','Xiān']:pos%2?['再','Zài']:['然后','Ránhòu']
return [pre[0]+'把'+z+end+'。',pre[1]+' bǎ '+p+' '+py+'.',ru+' · '+r]}
function go(x){if(busy)return;if(x=='start')restore();if(x=='start'&&scene!='start'&&(steps.length||done.length||placed.length||Object.keys(bag).length))return pop('<h2>Вернуться в главное меню?</h2><p>Текущая игра завершится.</p>'+btn('В меню',"scene='start';closePop();render()",'red'));if(x=='desk'&&steps[pos]?.room=='127')x='127';if(scene!=String(x))resetStation();scene=String(x);closePop();note('');if(x==8)fx(8);render(true)}
function speakTask(){say(instruction()[0])}
function inspect(k){pop(pic(states[k]||k).replace('img','img style="height:12cqw"')+word(D[k])+' × '+bag[k]+'<p></p>'+btn('放回 · Вернуть',"removeFood("+k+")")+' '+(steps[pos]&&steps[pos].v!='take'?nextButton(steps[pos]):''))}
function removeFood(k){if(steps.length&&recipes[recipe].includes(k)){closePop();note('食谱 · Нужно для рецепта');return}delete bag[k];closePop();render()}
let busy=false
function start(f){restore();selected=-1;resetStation();heard.clear();free=f;done=[];steps=[];bag={};states={};placed=[];tools=[];dialog=-1;pos=0;cloth=112;if(f){go('home');freeHub();return}let intro=[['今天是十二月三十一日！','Jīntiān shì shí’èr yuè sānshíyī rì!','Сегодня 31 декабря!'],['新年快到了！','Xīnnián kuài dào le!','Скоро Новый год!'],['客人马上就要来了。','Kèrén mǎshàng jiù yào lái le.','Гости вот-вот придут.'],['我们一起准备新年晚餐吧！','Wǒmen yìqǐ zhǔnbèi xīnnián wǎncān ba!','Давай вместе приготовим праздничный ужин!']]
$('world').innerHTML=bg(11)+obj(29,0,19,33,115)+'</section>';pop(intro.map(w=>'<p>'+word(w)+'</p>').join('')+'<input maxlength=24 id=student placeholder="名字 · Твоё имя"> '+btn('好！',"name1=$('student').value.replace(/[<>&]/g,'');go('home');if(!free)book();else dict(2,true)",'green'),false);if(s.auto)say(intro.map(x=>x[0]).join(''))}
