
const A={"3":"assets/1.png","8":"assets/2.png","11":"assets/3.png","16":"assets/4.png","21":"assets/5.png","22":"assets/6.png","23":"assets/7.png","24":"assets/8.png","25":"assets/9.png","26":"assets/10.png","27":"assets/11.png","28":"assets/12.png","29":"assets/13.png","30":"assets/14.png","31":"assets/15.png","32":"assets/16.png","33":"assets/17.png","34":"assets/18.png","35":"assets/19.png","36":"assets/20.png","37":"assets/21.png","38":"assets/22.png","39":"assets/23.png","40":"assets/24.png","41":"assets/25.png","42":"assets/26.png","43":"assets/27.png","44":"assets/28.png","45":"assets/29.png","46":"assets/30.png","47":"assets/31.png","48":"assets/32.png","49":"assets/33.png","50":"assets/34.png","51":"assets/35.png","52":"assets/36.png","53":"assets/37.png","54":"assets/38.png","55":"assets/39.png","56":"assets/40.png","57":"assets/41.png","58":"assets/42.png","59":"assets/43.png","60":"assets/44.png","61":"assets/45.png","62":"assets/46.png","63":"assets/47.png","64":"assets/48.png","65":"assets/49.png","66":"assets/50.png","67":"assets/51.png","68":"assets/52.png","69":"assets/53.png","70":"assets/54.png","71":"assets/55.png","72":"assets/56.png","73":"assets/57.png","74":"assets/58.png","75":"assets/59.png","76":"assets/60.png","77":"assets/61.png","78":"assets/62.png","79":"assets/63.png","80":"assets/64.png","81":"assets/65.png","82":"assets/66.png","83":"assets/67.png","84":"assets/68.png","85":"assets/69.png","86":"assets/70.png","87":"assets/71.png","88":"assets/72.png","89":"assets/73.png","90":"assets/74.png","91":"assets/75.png","92":"assets/76.png","93":"assets/77.png","94":"assets/78.png","95":"assets/79.png","96":"assets/80.png","97":"assets/81.png","98":"assets/82.png","99":"assets/83.png","100":"assets/84.png","101":"assets/85.png","102":"assets/86.png","103":"assets/87.png","104":"assets/88.png","105":"assets/89.png","106":"assets/90.png","107":"assets/91.png","108":"assets/92.png","109":"assets/93.png","110":"assets/94.png","111":"assets/95.png","112":"assets/96.png","113":"assets/97.png","114":"assets/98.png","115":"assets/99.png","116":"assets/100.png","117":"assets/101.png","118":"assets/102.png","119":"assets/103.png","120":"assets/104.png","121":"assets/105.png","122":"assets/106.png","123":"assets/107.png","124":"assets/108.png","125":"assets/109.png","126":"assets/110.png","127":"assets/111.png","128":"assets/112.png","129":"assets/113.png","130":"assets/114.png","131":"assets/115.png","132":"assets/116.png","133":"assets/117.png","134":"assets/118.png","135":"assets/119.png","136":"assets/120.png","137":"assets/121.png","138":"assets/122.png","139":"assets/123.png","140":"assets/124.png","141":"assets/125.png","142":"assets/126.png","150":"assets/127.png","151":"assets/128.png","152":"assets/129.png","153":"assets/130.png","154":"assets/131.png","155":"assets/132.png","156":"assets/133.png","157":"assets/134.png","158":"assets/135.png","159":"assets/136.png","160":"assets/137.png","161":"assets/138.png","162":"assets/139.png","163":"assets/140.png","164":"assets/141.png","165":"assets/142.png","170":"assets/143.png","171":"assets/144.png","172":"assets/145.png","173":"assets/146.png","174":"assets/147.png","175":"assets/148.png","176":"assets/149.png","177":"assets/150.png","178":"assets/151.png","179":"assets/152.png","180":"assets/153.png","181":"assets/154.png","182":"assets/155.png"}

const D={},$=id=>document.getElementById(id)
Object.assign(D,{"8":["fridge","",""],"21":["beet","",""],"25":["onion","",""],"35":["candle","",""],"45":["Olivier salad","",""],"46":["layered herring salad","",""],"47":["mandarins","",""],"48":["caviar toasts","",""],"49":["gingerbread","",""],"51":["cake","",""],"53":["juice","",""],"54":["apple","",""],"55":["banana","",""],"56":["tomato","",""],"57":["cucumber","",""],"58":["milk","",""],"59":["cheese","",""],"60":["mandarin","",""],"61":["bell pepper","",""],"66":["herring","",""],"75":["sausage","",""],"78":["pickle","",""],"81":["peas","",""],"82":["mayonnaise","",""],"90":["potato","",""],"94":["carrot","",""],"98":["egg","",""],"102":["pot","",""],"115":["plate","",""],"116":["butter","",""],"117":["fork","",""],"118":["table knife","",""],"121":["glass","",""],"123":["napkin","",""],"127":["cutting board","",""],"128":["knife","",""],"129":["peeler","",""],"130":["grater","",""],"131":["bowl","",""],"132":["wooden spoon","",""],"take":["take","",""],"wash":["wash","",""],"boil":["boil","",""],"peel":["peel","",""],"shell":["shell","",""],"cut":["cut","",""],"grate":["grate","",""],"add":["add","",""],"mix":["mix","",""],"home":["kitchen","",""],"sink":["sink","",""],"stove":["stove","",""],"desk":["counter","",""],"cup":["cupboard","",""],"shelf":["tableware","",""],"book":["recipes","",""],"table":["dining room","",""]})
let s={verbs:true,names:false,han:true,level:2,py:false,ru:true,auto:true,hint:true,music:true,fx:true,vol:35,teacher:false},name1='',scene='start',free=false,recipe=0,steps=[],pos=0,bag={},states={},done=[],placed=[],cloth=112,dialog=-1,tools=[],timer,ctx,gain,tick=0
try{Object.assign(s,JSON.parse(localStorage.nykEN||'{}'))}catch{}
const track=new Audio('assets/156.mp3')
track.loop=true
let customSong='',practice=false,stash=null
function mixVolume(){track.volume=s.vol/100*.36*Math.min(1,track.currentTime/2,Math.max(0,(customSong?(track.duration||300):287.8)-track.currentTime)/5)}
track.ontimeupdate=()=>{mixVolume();if(!customSong&&track.currentTime>287.5)track.currentTime=0}
function playMusic(){mixVolume();if(!s.music)track.pause();else if(track.paused)track.play().catch(()=>{})}
function setTrack(input){let file=input.files[0];if(!file)return
if(customSong)URL.revokeObjectURL(customSong);customSong=URL.createObjectURL(file);track.src=customSong;track.onerror=()=>note('Could not play this track. Try MP3.');s.music=true;save();playMusic();quick();settings()}
function setLevel(i){s.level=i;save();render()}
function levelButtons(){return '<div class=levels>'+['Beginner','Intermediate','Advanced'].map((w,j)=>btn((s.level==j+1?'✓ ':'')+(j+1)+' · '+w+'<small>'+['Cut','Please cut the carrot.','First… Then… Finally…'][j]+'</small>','setLevel('+(j+1)+')',s.level==j+1?'green':'')).join('')+'</div>'}
function freeHub(){pop('<h2>Choose an activity</h2><p>Start anywhere. Click Activities to come back here.</p><div class=paths>'+[[8,'Explore the fridge','Pick any food and listen to its name.',"go(8)"],[127,'Practice food prep','Choose one ingredient and get it ready.',"practiceList()"],[115,'Set the table','All the dishes are ready. Arrange them and invite your guests.',"go(\'table\')"],[45,'Cook a dish','Follow the recipe in English.',"book()"]].map(([n,t,d,a])=>btn(pic(n)+'<strong>'+t+'</strong><small>'+d+'</small>',a)).join('')+'</div>')}
function practiceList(){pop('<h2>Choose an ingredient</h2><div class=grid>'+[90,94,98,21,25,66,75,78].map(k=>btn(pic(k)+word(D[k]),'beginPractice('+k+')')).join('')+'</div>')}
function beginPractice(k){if(!practice)stash={steps,pos,bag,states,recipe};practice=true;recipe=recipes[0].includes(k)?0:1;steps=plan(recipe).filter(t=>t.k==k&&!['take','add'].includes(t.v));pos=0;states={};bag={[k]:1};resetStation();go(steps[0].room)}
function restore(){if(!practice)return;({steps,pos,bag,states,recipe}=stash);practice=false;stash=null;resetStation()}
function endPractice(q){restore();go('home');pop('<h2>All done!</h2>'+pic(q.n).replace('img','img style="height:12cqw"')+word(D[q.k])+'<p></p>'+btn('Try another','practiceList()','green')+' '+btn('Activities','freeHub()'))}
function activities(){restore();go('home');freeHub()}
function rotateItem(n){let p=placed[selected];p.angle=n;$('angle').textContent=n+'°';document.querySelector('[data-j="'+selected+'"]').style.cssText=locate(p)+';pointer-events:auto'}
function batch(q){return !practice&&q?.v=='add'&&amount(q.k)>1?'<span class=hintline>Whole batch · '+amount(q.k)+' at once</span>':''}

function save(){try{localStorage.nykEN=JSON.stringify(s)}catch{}}
let voice=new Audio()
function say(z,cheer=false){voice.pause();window.speechSynthesis?.cancel();let volume=Math.min(1,s.vol/100*(cheer?1.55:1))
function backup(){if(!window.speechSynthesis)return;let u=new SpeechSynthesisUtterance(z);u.lang='en-US';u.rate=.88;u.volume=volume;speechSynthesis.speak(u)}
if(!window.clips?.[z])return backup();voice.src='assets/'+clips[z]+'.wav';voice.volume=volume;voice.play().catch(e=>{if(e.name!='AbortError')backup()})}
function tone(f,d,v=.1,delay=0,noise=false){if(!ctx)return;let t=ctx.currentTime+delay,g=ctx.createGain(),o;if(noise){o=ctx.createBufferSource();let b=ctx.createBuffer(1,ctx.sampleRate*d,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;o.buffer=b;let l=ctx.createBiquadFilter();l.frequency.value=f;o.connect(l);l.connect(g)}else{o=ctx.createOscillator();o.frequency.value=f;o.connect(g)}g.connect(gain);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d)}
document.addEventListener('click',()=>{if(!ctx){ctx=new AudioContext;gain=ctx.createGain();gain.connect(ctx.destination);gain.gain.value=s.vol/100;playMusic()}},true)
function fx(k){if(!s.fx)return;if(k=='wash'||k=='mix'||k=='grate')tone(k=='wash'?3300:870,1.3,.28,0,true);else if(k=='boil')for(let j=0;j<14;j++)tone(200+Math.random()*270,.14,.12,j*.065);else if(['cut','peel','shell'].includes(k))for(let j=0;j<3;j++){tone(170,.09,.3,j*.16);tone(1750,.1,.25,j*.16,true)}else if(k==8){tone(100,.48,.35);tone(560,.55,.3,0,true)}else{tone(1050,.4);tone(1575,.55,.07,.07)}}
const word=([z,p,r])=>'<b lang=en>'+z+'</b>'+'<em>'+p+'</em><small class=translation>'+r+'</small>',pic=n=>'<img draggable=false src="'+A[n]+'">',btn=(t,a,c='')=>`<button class="${c}" onclick="${a}">${t}</button>`,box=(x,y,w,h)=>`left:${x}%;top:${y}%;width:${w}%;height:${h}%`,obj=(n,x,y,w,h,a='',extra='',c='')=>`<button class="obj ${c}" style="${box(x,y,w,h)}" ${a?'onclick="'+a+'"':'disabled'}>${n?pic(n):''}${extra}</button>`,tag=t=>'<span class=tag>'+t+'</span>'
function note(t){clearTimeout(timer);$('note').innerHTML=t;timer=setTimeout(()=>$('note').innerHTML='',2100)}
function closePop(){$('popup').innerHTML=''}
function pop(t,back=true){$('popup').innerHTML='<div class=veil><div class=panel>'+t+(back?'<p></p>'+btn('Back','closePop()','green'):'')+'</div></div>'}
function settings(){pop('<h2>Settings</h2>Level <select onchange="s.level=+this.value;save()">'+['Beginner','Intermediate','Advanced'].map((t,i)=>`<option value="${i+1}" ${s.level==i+1?'selected':''}>${i+1} · ${t}</option>`).join('')+'</select><div style="display:grid;grid-template-columns:1fr 1fr">'+Object.entries({names:'Object labels',auto:'Automatic speech',verbs:'Show action words',hint:'Hints',music:'Music',fx:'Sound effects',teacher:'Show “Skip step”'}).map(([k,t])=>`<label><input type=checkbox ${s[k]?'checked':''} onchange="s.${k}=this.checked;if(!s.auto){voice.pause();window.speechSynthesis?.cancel()};save();playMusic();quick()">${t}</label>`).join('')+`<label>Volume<input type=range value="${s.vol}" oninput="s.vol=+this.value;gain.gain.value=s.vol/100;mixVolume();save()"></label></div><p><small>«<a target="_blank" href="https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100391">Wish Background</a>» · Kevin MacLeod (incompetech.com) · <a target="_blank" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>The music fades out. You can choose your own track for this game.</small></p><input aria-label="Your music" style="max-width:95%" type=file accept="audio/*" onchange="setTrack(this)"><p></p>`+btn('Done','closePop();render()','green'),false)}
const foods=[54,98,57,58,25,90,56,66,59,94,75,60,21,81,55,78,116,53,61,82]


const dishes=[45,46,48,49,51]
Object.assign(D,{150:['bread','',''],153:['red caviar','',''],154:['flour','',''],155:['sugar','',''],156:D[116],157:['cream','',''],158:['dough','',''],159:['rolling pin','',''],160:['cookie cutter','',''],161:['baking tray','',''],162:['oven','',''],163:['sponge cake','',''],165:['raspberries','',''],49:['star cookies','','']})
const lessons=[
[[90,'Wash the vegetables','',''],[102,'Boil the vegetables','',''],[128,'Dice the vegetables','',''],[82,'Add mayonnaise','',''],[132,'Mix well','','']],
[[66,'Start with the herring','',''],[25,'Add the onion','',''],[90,'Add the potatoes','',''],[94,'Add the carrots','',''],[98,'Add the eggs','',''],[21,'Add the beets','','']],
[[150,'Take the bread','','',150],[128,'Slice the bread','','',151],[156,'Take the butter','','',151],[118,'Spread the butter with a table knife','','',152],[153,'Open the jar of caviar','','',152],[120,'Spoon the caviar onto the bread','','',48]],
[[156,'Add the softened butter','','',156],[155,'Add the sugar','','',155],[132,'Cream the butter and sugar together','','',83],[98,'Crack an egg into the bowl','','',83],[154,'Add the flour','','',154],[132,'Mix with a spoon to form a dough','','',158],[159,'Roll out the dough','','',158],[160,'Cut out stars with the cookie cutter','','',161],[162,'Bake the cookies','','',49]],
[[163,'Take the sponge cake','','',163],[128,'Cut the cake into two layers','','',163],[157,'Add the cream','','',163],[133,'Spread the cream evenly','','',164],[165,'Add the raspberries','','',164],[163,'Place the second layer on top','','',163],[157,'Cover the cake with cream','','',164],[165,'Decorate with raspberries','','',51]]]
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
function book(){restore();pop('<h2>Recipes</h2><div class=cookbook>'+recipes.map((a,r)=>'<div>'+btn(pic(dishes[r])+word(D[dishes[r]])+'<small>'+(done.includes(r)?'✓ ':'')+(steps.length&&r==recipe?'Continue':r==4?'Assemble':'Cook')+'</small>',steps.length&&r==recipe?"go(steps[pos].room)":'choose('+r+')','pickDish')+btn('Order the steps','quiz('+r+')','green')+'</div>').join('')+'</div><p>'+(steps.length?'Changing recipes empties your basket. Finished dishes stay on the menu.':'Choose “Order the steps” to practice.')+'</p>')}
let drill
function quiz(r){let order=lessons[r].map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[j],order[i]]=[order[i],order[j]]}if(order.every((x,i)=>x==i))order.reverse();drill={r,order,index:0,errors:0};quizView()}
function quizView(){let {r,order,index,errors}=drill,a=lessons[r]
pop('<h2>'+D[dishes[r]][0]+' · '+index+' / '+a.length+'</h2>'+(index==a.length?'<p>Well done! You got the order right. Retries — '+errors+'</p>'+btn('Try again','quiz('+r+')','green'):'<p>'+(r==1?'Build the salad from the bottom up. Spread mayonnaise on each layer.':'Choose the steps in order. Start with the first one.')+'</p><div class=drill>'+order.filter(i=>i>=index).map(i=>btn(pic(a[i][0])+word(a[i].slice(1,4)),'answer('+i+')')).join('')+'</div>')+'<p id=feedback>'+(index?'✓ '+a.slice(0,index).map(w=>w[1]).join(' → '):'')+'</p>'+btn('All recipes','reviewHub()')+' '+btn('Exit','closePop()'),false)}
function answer(i){if(s.auto)say(lessons[drill.r][i][1]);if(i==drill.index){drill.index++;fx();quizView()}else{drill.errors++;$('feedback').textContent='Try again!'}}

function wordForAction(q){
let simple={128:['Cut','',''],118:['Spread','',''],120:['Top','',''],132:['Mix','',''],159:['Roll','',''],160:['Press','',''],162:['Bake','',''],133:['Spread','','']}
return simple[q.k]||D[q.k]}
function instruction(q=steps[pos]){
if(q?.text){let [z,p,r]=q.text;if(recipe==4&&pos==5&&s.level==1)return D.sheet;return s.level==1?wordForAction(q):[prefix()+z[0].toLowerCase()+z.slice(1)+'.','','']}
if(practice&&q?.v=='boil'&&q.k==98)return ['Boil the egg.','',''];if(!q&&free&&scene=='8')return ['What do you like to eat?','',''];if(!q&&free)return ['Explore the kitchen.','',''];if(!q)return done.length?['Set the table.','','']:['Choose a recipe.','','']
let {k,v}=q,[z,p,r]=D[k],[a,b,c]=D[v]
if(q.v=='add'&&q.k==98&&!practice&&s.level>1)return ['Put all the eggs in the bowl.','',''];if(scene=='home'&&v=='take'&&!pos)return ['Open the fridge.','','']
if(q.layer)return ['Spread mayonnaise over this layer.','',''+q.layer+' / 6'];if(v=='mix')return ['Mix the salad well.','','']
if(s.level==1)return [a+' the '+z,'',v=='take'?(bag[k]||0)+' / '+amount(k):'']
let count=amount(k),noun=v!='take'?z:({81:'can of peas',82:'jar of mayonnaise'})[k]||z
let plural=count>1?({90:'potatoes',66:'herring'})[k]||noun+'s':noun
if(v=='take')return ['Please take '+count+' '+plural+'.','',(bag[k]||0)+' / '+count]
let act=({wash:'wash',boil:'boil',peel:'peel',shell:'shell',grate:'grate',cut:q.n==67?'fillet':[76,79].includes(q.n)?'slice':'dice',add:'put'})[v]
return [prefix()+act+' the '+(practice?z:plural)+(v=='add'?' in the bowl':'')+'.','','']}
function prefix(){return s.level==2?'Please ':pos==0||steps[pos-1]?.v=='take'?'First, ':pos==steps.length-1?'Finally, ':pos%2?'Next, ':'Then, '}
function go(x){if(busy)return;if(x=='start')restore();if(x=='start'&&scene!='start'&&(steps.length||done.length||placed.length||Object.keys(bag).length))return pop('<h2>Return to the main menu?</h2><p>This will end your game.</p>'+btn('Main menu',"scene='start';closePop();render()",'red'));if(x=='desk'&&steps[pos]?.room=='127')x='127';if(scene!=String(x))resetStation();scene=String(x);closePop();note('');if(x==8)fx(8);render(true)}
function speakTask(){say(instruction()[0])}
function inspect(k){pop(pic(states[k]||k).replace('img','img style="height:12cqw"')+word(D[k])+' × '+bag[k]+'<p></p>'+btn('Put back',"removeFood("+k+")")+' '+(steps[pos]&&steps[pos].v!='take'?nextButton(steps[pos]):''))}
function removeFood(k){if(steps.length&&recipes[recipe].includes(k)){closePop();note('Ingredients');return}delete bag[k];closePop();render()}
let busy=false
function start(f){restore();selected=-1;resetStation();heard.clear();free=f;done=[];steps=[];bag={};states={};placed=[];tools=[];dialog=-1;pos=0;cloth=112;if(f){go('home');freeHub();return}let intro=[['Today is December 31st!','',''],['New Year’s Day is almost here!','',''],['Our guests will be here soon.','',''],['Let’s make a New Year’s Eve dinner together!','','']]
$('world').innerHTML=bg(11)+obj(29,0,19,33,115)+'</section>';pop(intro.map(w=>'<p>'+word(w)+'</p>').join('')+'<input maxlength=24 id=student placeholder="Your name"> '+btn('Let’s go!',"name1=$('student').value.replace(/[<>&]/g,'');go('home');if(!free)book();else dict(2,true)",'green'),false);if(s.auto)say(intro.map(x=>x[0]).join(' '))}


function bg(n){return '<section style="background-image:url('+A[n]+')"><div class=snow>'+Array.from({length:42},(_,i)=>`<i style="left:${i*37%100}%;animation-delay:-${i*.33}s"></i>`).join('')+'</div>'+[[35,6],[38,7],[42,8],[46,7],[51,6],[24,4],[62,3],[75,4],[86,4],...n==3?[[92,19],[96,26],[90,37],[95,45],[89,48]]:[]].map(([x,y],i)=>`<i class=light style="left:${x}%;top:${y}%;animation-delay:-${i*.59}s"></i>`).join('')}
function menu(){return bg(3)+btn('Recipe practice','reviewHub()','green reviewMenu')+obj(29,0,20,33,111)+`<div class=panel style="position:absolute;left:32%;top:13%;width:55%;padding:1.55cqw"><b style="color:#275644">New Year’s Eve Kitchen</b><h1>Let’s cook together!</h1><div style="font:italic 1.95cqw Georgia">A festive dinner for family and friends</div><p></p><strong>English level</strong>`+levelButtons()+`<div style="display:grid;grid-template-columns:1fr 1fr;gap:.8cqw;margin:1.6cqw 1cqw">`+['Start game|Follow a recipe','Free play|Choose an activity','Settings|Sound and hints','Vocabulary|Explore the ingredients'].map((w,i)=>btn('<b>'+w.split('|')[0]+'</b>'+w.split('|')[1],['start(false)','start(true)','settings()','dict()'][i],['red','green'][i])).join('')+'</div><small>By Galina Netsvetaeva</small></div></section>'}
function kitchen(){let h=bg(11),target=steps[pos]?.room|| (done.length?'table':'book')
for(let [k,n,x,y,w,l] of [['8',0,0,14,16,67],['sink',0,16,38,12,20],['cup',0,29,60,31,24],['shelf',0,63,6,20,29],['stove',136,84,34,15,25],['127',127,30,42,16,18],['desk',131,48,42,13,17],['book',0,64,43,16,16],['table',33,69,63,16,17]]){
let a=k=='book'?'book()':"go('"+k+"')"
h+=obj(n,x,y,w,l,a,(k=='book'?'<div class=red style="padding:.7cqw;rotate:-7deg;border-radius:.4cqw;box-shadow:0 .4cqw #ffe4a8"><b>Recipes</b></div>':'')+vocab(k)+(s.hint?tag(D[k][0]+("")):''),'hit '+(s.hint&&k==target?'cue':''))}
return h}
function cupboard(){let h=bg(16);if(['cup','shelf'].includes(scene)){let a=scene=='cup'?[127,128,129,130,132,134,137,138]:[115,117,118,121,123,131,102,119];return h+'<div class="panel grid shelfItems" style="position:absolute;left:18%;top:16%;width:64%">'+a.map(i=>btn(pic(i)+(tools.includes(i)?'✓ ':'')+(s.names?vocab(i):D[i][0]),'collect('+i+')')).join('')+'</div>'}
}
function collect(i){if(!tools.includes(i))tools.push(i);if(s.auto)say(D[i]?.[0]||({134:'colander',137:'timer',138:'towel',119:'tablespoon'})[i]);fx();render()}
let selected=-1
function quick(){
document.body.classList.toggle('namesOn',!!s.names)
document.body.classList.toggle('nohan',!s.han)
document.body.classList.toggle('noru',!s.ru);document.body.classList.toggle('nopy',!s.py)
$('quick').innerHTML=Object.entries({names:'Labels',auto:'Voice',music:'Music'}).map(([k,t])=>'<button aria-pressed="'+s[k]+'" onclick="toggleOpt(\''+k+'\')">'+t+(s[k]?' ✓':'')+'</button>').join('')+btn(document.fullscreenElement?'Exit full screen':'Full screen','full()')}
function toggleOpt(k){s[k]=!s[k];if(s.names&&!s.py&&!s.han&&!s.ru){if(k=='names')s.han=true;else s.names=false}save();if(k=='auto'&&!s.auto){voice.pause();window.speechSynthesis?.cancel()};if(k=="music")playMusic();quick();if(['home','cup','shelf'].includes(scene))render();if($('popup').querySelector('select'))settings()}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note('Full screen unavailable. Try F11.')}}
document.addEventListener('fullscreenchange',quick)
Object.assign(D,{119:['tablespoon','',''],120:['teaspoon','',''],122:['glass of juice','',''],33:['decoration','',''],50:['fruit','',''],52:['berry juice','',''],125:['platter','',''],126:['small bowl','','']})
const sizes={115:[9,10],117:[3,9],118:[3,9],119:[3,9],120:[3,7],121:[4,8],122:[4,8],123:[6,7],35:[5,13],33:[9,10],53:[6,13],52:[6,13],125:[11,10],126:[6,7]}
function dims(p){return (sizes[p.i]||[9,12]).map(n=>n*p.s)}
function clamp(n,l,h){return Math.max(l,Math.min(h,n))}
function locate(p){let [w,h]=dims(p);let rad=(p.angle||0)*Math.PI/180,ex=Math.abs(w*Math.cos(rad))+Math.abs(h*.5625*Math.sin(rad)),ey=Math.abs(h*Math.cos(rad))+Math.abs(w/.5625*Math.sin(rad));p.y=clamp(p.y,50.6+h/2+ey*.08,68.5+h/2-ey/2);let edge=25-(p.y-52)*.32+ex*.44;p.x=clamp(p.x,edge,100-edge);return box(p.x-w/2,p.y-h,w,h)+';transform:rotate('+(p.angle||0)+'deg);z-index:'+Math.round(p.y*10)}
function dining(){let h=bg(142),editing=dialog<0
if(!editing)h+='<div class=family>'+pic(139)+'</div>'
if(cloth!=112)h+='<div class=cloth style="background:url('+A[cloth]+') center/cover"></div>'
h+='<div style="position:absolute;inset:0;z-index:1;pointer-events:none">'+placed.map((p,j)=>'<button data-j="'+j+'" class="piece '+(editing&&j==selected?'focus':'')+'" style="'+locate(p)+';pointer-events:auto" aria-label="'+D[p.i][0]+'">'+pic(p.i)+'</button>').join('')+'</div>'
if(!editing)return h+talk()+btn('Edit table','dialog=-1;render()','reopen')
let a=[115,117,118,119,120,121,122,123,125,126,35,33,...(free?dishes:done.map(i=>dishes[i])),47,50,52,53]
h+='<div class="panel supply"><h2>Set the table</h2><div class=grid>'+a.map(i=>'<button title="'+D[i][0]+'" onclick="place('+i+')">'+pic(i)+vocab(i,'tableName')+'</button>').join('')+'</div></div>'
let p=placed[selected]
h+='<div class="panel options">Tablecloth<div class=row>'+[112,113,114].map(i=>btn('<span style="display:block;height:1.8cqw;background:url('+A[i]+') center/cover"></span>','cloth='+i+';render()',cloth==i?'green':'')).join('')+'</div><p></p>'+(p?word(D[p.i])+'<p></p>Size <output id=percent>'+Math.round(p.s*100)+'%</output><input aria-label="Size" type=range min=45 max=180 value="'+Math.round(p.s*100)+'" oninput="resizeItem(+this.value)">Rotate <output id=angle>'+(p.angle||0)+'°</output><input aria-label="Rotate" type=range min=-180 max=180 value="'+(p.angle||0)+'" oninput="rotateItem(+this.value)">'+btn('Duplicate','place('+p.i+')','green')+btn('Remove','placed.splice(selected,1);selected=-1;render()','red'):'Click an item on the left to put it on the table.')+'</div>'
return h+'<div class="panel dbar row">'+btn('Set for four','preset()')+btn('Clear','clearTable()')+'<span>Add items from the left. Drag them into place. Click to rotate or resize.</span>'+btn('Invite guests','invite()','green')+'</div>'}
function clearTable(){if(!placed.length)return;pop('<h2>Clear the table?</h2>'+btn('Clear','placed=[];selected=-1;closePop();render()','red'))}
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
pop('<h2>Recipe practice</h2><p>Choose a dish and put the steps in order. Practice before or after cooking.</p><div class=cookbook>'+dishes.map((id,r)=>btn(pic(id)+word(D[id])+'<small>'+(done.includes(r)?'✓ Ready · ':'')+'Practice</small>','quiz('+r+')','pickDish')).join('')+'</div>')}
function praiseLine(){let [z,p,r]=D[dishes[recipe]];return ['Great job! You made '+z+'!','','']}
function serveNow(){let id=dishes[recipe];dialog=-1;go('table');if(!placed.some(p=>p.i==id))place(id);else{selected=placed.findIndex(p=>p.i==id);render()}}
function finish(){fx('ding');if(s.fx){tone(659,.62,.13,.15);tone(784,.8,.14,.35);tone(1046,1,.12,.58)}
let line=praiseLine()
pop('<div class=success><h2>'+line[0]+'</h2><em>'+line[1]+'</em><strong class=translation>'+line[2]+'</strong>'+btn('Listen ↻','say(praiseLine()[0],true)')+'<div class=heroDish>'+pic(dishes[recipe])+'</div><div>Dishes ready · '+done.length+' of 5</div><div class=progressDishes>'+dishes.map((n,r)=>'<span class="'+(done.includes(r)?'made':'')+'">'+pic(n)+'</span>').join('')+'</div>'+(s.level==3?'<textarea placeholder="How did you make it? First… Then… Next… Finally…"></textarea>':'')+'<div class=row>'+btn('Serve','serveNow()','green')+btn('Another recipe','book()','red')+btn('Practice','quiz(recipe)')+'</div></div>')
if(s.auto)say(line[0],true)}
const verbs={
take:['take','',''],wash:['wash thoroughly','',''],boil:['boil until tender','',''],peel:['peel','',''],shell:['remove the shell','',''],grate:['grate','',''],add:['put in the bowl','',''],mix:['mix well','',''],cut:['dice','',''],slice:['slice','',''],fish:['fillet','',''],coat:['spread on top','',''],open:['open','',''],top:['top with','',''],put:['put','',''],plus:['add','',''],egg:['crack an egg','',''],knead:['make the dough','',''],roll:['roll out','',''],shape:['cut out stars','',''],bake:['bake','',''],halve:['cut into two layers','',''],smooth:['spread evenly','',''],cover:['cover','',''],decorate:['decorate','',''],butter:['butter the bread','','']}
const actionsByDish={2:['take','slice','take','butter','open','top'],3:['put','plus','mix','egg','plus','knead','roll','shape','bake'],4:['take','halve','plus','smooth','top','cover','coat','decorate']}
function actionTerm(q){
if(q.v=='extra')return verbs[actionsByDish[recipe][pos]]
if(q.layer)return verbs.coat
if(q.v=='cut')return q.n==67?verbs.fish:[76,79].includes(q.n)?verbs.slice:verbs.cut
return verbs[q.v]}
function showAction(q){
if(!q||!relevant())return ''
let [z,p,r]=actionTerm(q)
return '<aside class=verbBox><button class=verbSwitch onclick="flipVerb()" aria-expanded="'+s.verbs+'">'+(s.verbs?'Action −':'Action +')+'</button>'+(s.verbs?'<button class=verbWord onclick="say(actionTerm(steps[pos])[0])"><b>'+z+'</b><em>'+p+'</em><small>'+r+'</small></button>':'')+'</aside>'}
function flipVerb(){s.verbs=!s.verbs;save();render()}
function preset(){
let keep=placed[selected];placed=placed.filter(p=>!p.kit);selected=placed.indexOf(keep)
for(let x of [32.6,44.1,55.6,67.1])for(let [i,dx,y,s,angle] of [[123,0,57.6,.79,180],[117,4.35,58.65,.78,144],[118,-4.35,58.65,.78,144],[121,-3.65,62.2,.73,0]])placed.push({i,x:x+dx,y,s,angle,kit:true})
render()}
let historyTalk=[],subjectDish=null
function topic(){return (dishes.includes(placed[selected]?.i)?placed[selected].i:null)||placed.find(p=>dishes.includes(p.i))?.i||placed.find(p=>[47,50,52,53,122].includes(p.i))?.i}
function conversation(){
let meal=subjectDish?(subjectDish==122?'a ':'')+D[subjectDish][0]:'dinner'
let food=!!subjectDish
return [
['Mom',0,['Happy New Year!','',''],['Welcome! Come in!','',''],['Happy New Year! Have a seat!','','']],
['Girl',1,food?['What’s this?','','']:['What’s for dinner?','',''],[food?'We’re having '+meal+'.':'It’s a surprise!','',''],['I made '+meal+'.','','']],
['Boy',2,food?['Can I try some?','','']:['Do you need help?','',''],food?['Of course!','','']:['Please bring the plates.','',''],food?['Help yourself!','','']:['No, thank you!','','']],
['Dad',3,food?['That’s delicious!','','']:['Happy New Year!','',''],['Thank you! Happy New Year!','',''],['Happy New Year, everyone!','','']]]}
function invite(){if(!placed.length)return note('Put something on the table first.');subjectDish=topic();historyTalk=[];dialog=0;render();speakGuest()}
function speakGuest(force=false){if(dialog>=0&&dialog<4&&(force||s.auto))say(conversation()[dialog][2][0])}
function talk(){
if(dialog==4)return '<div class="dchat row"><b>Happy New Year!</b>'+btn('Full conversation','transcript()')+btn('Talk again','invite()','green')+btn('Main menu',"scene='start';render()")+'</div>'
let [who,side,question,...answers]=conversation()[dialog],response=historyTalk[dialog]
let guest='<button class="bubble guest g'+side+'" onclick="speakGuest(true)"><small>'+who+' · Listen ↻</small>'+word(question)+'</button>'
if(response)return guest+'<div class="dchat row"><button class="bubble mine" onclick="say(historyTalk[dialog][0])"><small>You · Listen ↻</small>'+word(response)+'</button>'+btn(dialog==3?'Finish':'Next guest →','nextGuest()','green')+'</div>'
return guest+'<div class="dchat row"><span>Your turn<br>'+(dialog+1)+' / 4</span>'+answers.map((a,i)=>btn(word(a),'reply('+(i+1)+')','choice')).join('')+'</div>'}
function reply(i){if(dialog<0||dialog>=4||historyTalk[dialog])return
let answer=conversation()[dialog][i+2];historyTalk.push(answer);render();if(s.auto)say(answer[0])}
function nextGuest(){if(!historyTalk[dialog])return;dialog++;render();if(dialog==4)fx();else speakGuest()}
function transcript(){let a=conversation();pop('<h2>Our conversation</h2>'+historyTalk.map((w,i)=>'<div class="row exchange">'+btn('<small>'+a[i][0]+'</small>'+word(a[i][2]),'say(conversation()['+i+'][2][0])')+btn('<small>You</small>'+word(w),'say(historyTalk['+i+'][0])','green')+'</div>').join(''))}

function render(auto=false){quick();
if(scene=='start')return $('world').innerHTML=menu()
let h=scene=='home'?kitchen():scene=='8'?fridge():scene=='table'?dining():station(),q=steps[pos]
h+='<nav>'+(free?btn('Activities','activities()','green'):'')+btn('Kitchen',"go('home')")+btn('Recipes','book()')+btn('Practice','reviewHub()','green')+btn('Words','dict()')+btn('Settings','settings()')+btn('Menu',"go('start')")+'</nav>'
if(scene!='table'){
if(q&&relevant()&&scene!='8')h+=showAction(q);let ins=instruction()
h+='<div class="task panel row '+(scene=="127"?"wide":"")+'">'+btn('Listen ↻',"say('"+ins[0]+"')",'red')+'<div>'+word(ins)+'</div>'+(s.hint&&!lastStep&&scene!='table'&&scene!=q?.room?btn(q?captions[q.room]:done.length?'Dining room':'Recipes',q?"go('"+q.room+"')":done.length?"go('table')":"book()",'green'):'')+(q?'<small>'+(pos+1)+'/'+steps.length+'</small>':'')+(s.teacher&&q?btn('Skip step','skip()'):'')+'</div>'
if(scene!='127')h+='<div class=bag id=basket>'+btn('<br>Basket','inventory()')+visibleBag().map(k=>btn(pic(k==116?156:states[k]||k)+'<sup>'+bag[k]+'</sup><small>'+D[k][0]+'</small>',"loadFood("+k+")",'carry')).join('')+'</div>'
if(auto&&s.auto&&(!q||scene!='8'||q.v=='take'))say(ins[0])}
if(scene=='8'&&$('world').querySelector?.('.fixedFridge')){
let fragment=document.createElement('template');fragment.innerHTML=h+'</section>'
for(let sel of ['.fridgePanel','.task','.bag'])$('world').querySelector(sel).replaceWith(fragment.content.querySelector(sel))
}else $('world').innerHTML=h+'</section>'
wire()}
function inventory(){pop('<h2>Basket</h2><div class=grid>'+Object.keys(bag).map(k=>btn(pic(states[k]||k)+' × '+bag[k],'inspect('+k+')',k==116?'butter':'')).join('')+tools.map(i=>btn(pic(i),'collect('+i+')')).join('')+'</div>')}
let loaded=false, lastStep=null, heard=new Set(), picked=null, studyGroup=0, lesson=false
const captions={8:'Fridge',sink:'Sink',stove:'Stove',127:'Board',desk:'Bowl',table:'Dining room',book:'Recipes',cup:'Cupboard',shelf:'Tableware'}
Object.assign(D,{133:['tablespoon','',''],134:['colander','',''],137:['timer','',''],138:['towel','',''],tap:['tap','',''],sheet:['cake layer','',''],breadSlice:['slice of bread','',''],saladBowl:['salad bowl','','']})
function vocab(k,place=''){let [z,p,r]=D[k];return '<span class="vocab '+place+'"><strong lang=en>'+z+'</strong><em>'+p+'</em><small class=translation>'+r+'</small></span>'}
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

const groups=[recipes[0],recipes[1],foods.slice(0,10),foods.slice(10),[127,128,129,130,131,132,102,115,117,121,118,120,133,159,160,161,162],['take','wash','boil','peel','shell','cut','grate','add','mix'],Object.keys(D)]
const labels=['Olivier','Herring','Shelves 1–2','Shelves 3–4','Tableware','Actions','All words']
groups.push(...recipes.slice(2));labels.push('Toasts','Cookies','Cake');function dict(group=2,intro=false){
studyGroup=group;lesson=intro
let a=groups[group], action=lesson?btn('To the kitchen',"closePop();go(recipe>1?'127':'home')",'green'):btn('Back','closePop()','green')
pop('<h2>Kitchen vocabulary</h2><div class=row>'+labels.map((t,i)=>btn(t,'dict('+i+',lesson)',i==group?'red':'')).join('')+'</div><span class=hintline>Click a picture, listen and repeat. Click again to hear it again.</span><div class=grid style="max-height:28cqw;overflow:auto;padding:.45cqw">'+a.map(k=>btn((A[k]||gear[k]?pic(A[k]?k:gear[k]):'')+word(D[k]),"learn(this,'"+k+"')",(k==116?'butter ':'')+(heard.has(String(k))?'heard':''))).join('')+'</div><div class=row><span id=count></span>'+action+'</div>',false)
$('popup').firstChild.classList.add('study');countWords()}
function countWords(){let a=groups[studyGroup];$('count').textContent='Reviewed '+a.filter(i=>heard.has(String(i))).length+' of '+a.length}
function learn(el,k){say(D[k][0]);heard.add(k);el.classList.add('heard');countWords()}
function resetStation(){loaded=false;lastStep=null;picked=null}
function choose(r){recipe=r;steps=plan(r);pos=0;states={};bag={};dialog=-1;resetStation();go('home');dict(r<2?r:r+5,true)}
function fridge(){
let h=bg(11)+'<div style="position:absolute;inset:0;background:#210c0859"></div>'+art(8,2,0,63,84,'fixedFridge')
foods.forEach((k,i)=>{let x=i>=15?[7,20,33.6,42.7,51.8][i-15]:4.75+i%5*11.52,y=[24.1,41.3,58.8,79.7][Math.floor(i/5)]
h+=obj(k==116?156:k,x,y-11.6,10,11.6,'take('+k+')',vocab(k),'food')})
let q=steps[pos]
return h+'<div class="guide panel fridgePanel"><h2>Fridge</h2><div id=identify>'+(picked?word(D[picked]):q?'Find the ingredient shown below.':'Pick a food and repeat its name.')+'</div><div id=verdict></div><p>Click once per item or drag it to the basket.</p>'+btn('Vocabulary','dict(2)')+(q&&q.v!='take'?nextButton(q):'')+'</div>'}
function take(k){let q=steps[pos];picked=k;let msg=''
if(q?.v=='take'&&q.k==k){bag[k]=(bag[k]||0)+1;pos++;fx();msg='✓ '+bag[k]+' / '+amount(k);let p=pos;if(s.auto&&steps[p]?.v=='take'&&steps[p].k!=k)setTimeout(()=>{if(s.auto&&scene=='8'&&steps[p]&&pos==p&&!$('popup').innerHTML)speakTask()},450)}
else if(free&&!steps.length){bag[k]=1;msg='✓ In the basket'}
else msg=q?.v=='take'?'Try again':q?'You have everything':'Choose a recipe'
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
if(q.v=='extra')return recipe==4&&pos==5?'Take the second cake layer on the right.':'Choose an ingredient or tool on the counter.'
if(q.v=='mix')return 'Click the wooden spoon.'
if(!loaded)return 'Choose an ingredient '+(scene=='127'?'on the counter.':'in the basket.')
return ({wash:'Turn on the tap.',boil:'Click the pot.',cut:'Click the knife.',grate:'Click the grater.',shell:'Click the egg to remove the shell.',peel:'Click the peeler.',add:q.layer?'Click the salad bowl to spread the mayonnaise.':'Click the salad bowl.'})[q.v]}
function station(){
if(['cup','shelf'].includes(scene))return cupboard()
let q=steps[pos],h=bg(scene=='sink'?140:scene=='stove'?141:16).replace('class=snow','hidden').replaceAll('class=light','hidden')
if(!['sink','stove'].includes(scene))h=h.replace('background-image:', 'background-size:188% auto;background-position:50% 91%;background-image:')
if(!relevant())return h+'<div class="guide panel">'+(q?nextButton(q):btn('Recipes','book()','green'))+'</div>'
let title=q.v=='extra'?D[dishes[recipe]][0]:scene=='sink'?'Sink':scene=='stove'?'Boiling':'Food prep'
return h+'<div id=stage>'+stage(q)+'</div><div class=actionbar><b>'+title+'</b><span id=feedback5>'+(s.hint?guidance(q):'')+'</span></div>'}
function explain(t){let el=$('feedback5');if(el)el.textContent=t||guidance(steps[pos])}
function loadFood(k){let q=steps[pos]
if(!q||!relevant()||q.v=='take'||q.v=='extra'){if($('identify'))$('identify').innerHTML=word(D[k]);return}
if(q.k!=k||q.v=='mix'){return explain(D[k][0]+' · Try again!')}
loaded=true;fx();render()}
function useTool(n){let q=steps[pos];if(!q||busy)return
if(!loaded&&q.v!='mix')return explain('Choose an ingredient first.')
if(gear[q.v]!=n){return explain('Try another tool.')}
act(q.v)}
function special(k){let q=steps[pos];if(k==q.k)act('extra');else{explain('Try again.')}}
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
el.onpointercancel=el.onpointerup=ev=>{el.onpointermove=null;target.classList.remove('over');if(!ghost)return;ghost.remove();el.addEventListener('click',ev=>ev.stopImmediatePropagation(),{capture:true,once:true});if(inside(ev)&&ev.type=='pointerup')fr?take(k):dropItem(k);else{render();note('Try again or click the ingredient.')}}}}
function wire(){if(scene=='table')wireTable();document.querySelectorAll('.transfer').forEach(el=>bindDrag(el,steps[pos].k,false));document.querySelectorAll('.ingredient').forEach(el=>bindDrag(el,Number(el.className.match(/item(\d+)/)[1]),false));
document.querySelectorAll('.food').forEach((el,i)=>bindDrag(el,foods[i],true))
document.querySelectorAll('.carry').forEach((el,i)=>bindDrag(el,visibleBag()[i],false))}
function visibleBag(){return Object.keys(bag).map(Number).slice(0,7)}
document.addEventListener('click',e=>{if(busy){e.stopImmediatePropagation();e.preventDefault()}},true)

document.addEventListener('keydown',e=>{if(!busy&&e.key=='Escape'){if($('student'))go('home');else if($('popup').innerHTML)closePop();else if(scene!='start')go('home')}})
render()

