const iceRows=[
 ['我喜欢','Wǒ xǐhuan','Мне нравится'],
 ['我不喜欢','Wǒ bù xǐhuan','Мне не нравится'],
 ['你喜欢','Nǐ xǐhuan','Тебе нравится',true],
 ['我想要','Wǒ xiǎng yào','Я хочу'],
 ['我有','Wǒ yǒu','У меня есть'],
 ['你有','Nǐ yǒu','У тебя есть',true]
]
const iceCols=[4,5,7,6,2,1]
const finds=[
 ['❄️','Сугроб',0],['💎','Кристалл',1],['🟢','Изумруд',2],['🔮','Аметист',3],
 ['👻','Ледяной дух',-1],['💣','Ловушка',-2],['🔥','Факел',0]
]
let ice
function newIce(){
 ice={tiles:shuffle([8,8,6,4,4,3,3].flatMap((n,i)=>Array(n).fill(i))),seen:[],team:players.map(a=>({name:a.name,score:0,fire:0})),end:false}
}
function iceSave(){try{sessionStorage.snowIce=JSON.stringify(ice)}catch{}}
function iceReset(){ice=null;try{sessionStorage.removeItem('snowIce')}catch{}}
function iceBoard(){
 if(!ice)try{ice=JSON.parse(sessionStorage.snowIce)}catch{}
 if(!ice||ice.team.length!==players.length)newIce()
 iceSave()
 const g=ice, who=g.seen.length%players.length
 if(g.end){
 const sorted=g.team.slice().sort((a,b)=>b.score-a.score)
 main.innerHTML='<section>'+icon(23,false,'large')+'<h2>Итоги экспедиции</h2><p>Открыто '+g.seen.length+' из 36</p>'+sorted.map(a=>'<h3>'+(a.score===sorted[0].score?'🏆 ':'')+esc(a.name)+'　💎 '+a.score+'</h3>').join('')+'<nav>'+btn('Ещё партия','newIce();draw()')+btn('Карта города','go(9)')+btn('К боссу →','go(7)','go')+'</nav></section>';return
 }
 let cells='<b>❄</b>'+iceCols.map((v,x)=>'<div id="col'+x+'">'+icon(v)+' '+W[v]+(help?'<small>'+PY[v]+'</small>':'')+(translation?'<small>'+RU[v]+'</small>':'')+'</div>').join('')
 iceRows.forEach(([zh,py,ru,q],y)=>{
 cells+='<div id="row'+y+'">'+zh+'…'+(q?'吗？':'')+(help?'<small>'+py+'…'+(q?' ma?':'')+'</small>':'')+(translation?'<small>'+ru+'…</small>':'')+'</div>'
 iceCols.forEach((v,x)=>{
 const k=y*6+x
 cells+=g.seen.includes(k)?'<div class="dug">'+finds[g.tiles[k]][0]+'</div>':'<button class="iceTile" onmouseenter="iceMark('+x+','+y+')" onmouseleave="iceMark()" onclick="unfreeze('+k+')">◆</button>'
 })
 })
 main.innerHTML='<section class="cave"><div class="iceGrid">'+cells+'</div><aside><h3>Тайны ледяной пещеры</h3><small>Открыто '+g.seen.length+' / 36</small><p>Выбери строку и предмет. Скажи фразу целиком.</p><b>例　我喜欢篮球。</b><p>На вопрос отвечает напарник или учитель.</p>'+g.team.map((a,i)=>'<div class="player '+(i===who?'on':'')+'">'+(i===who?'▶ ':'')+esc(a.name)+'　💎 '+a.score+'　🔥 '+a.fire+'</div>').join('')+'<nav>'+btn('Находки','iceRules()')+btn('Итоги','iceAsk(false)','go')+btn('Заново','iceAsk(true)')+'</nav></aside></section>'
}
function iceMark(x,y){
 document.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'))
 if(x!=null)for(const s of ['#col'+x,'#row'+y])$(s).classList.add('lit')
}
function iceRules(){
 modal('<h2>Что подо льдом?</h2>'+finds.map(([emoji,label,n])=>'<p>'+emoji+' '+label+'　'+(n>0?'+':'')+(emoji==='🔥'?'защита':n)+'</p>').join('')+'<small>Факелы копятся. Один факел отражает одну атаку.<br>Очки экспедиции считаются отдельно от монет.</small>')
}
function iceAsk(reset){
 modal('<h3>'+(reset?'Перемешать поле и сбросить очки экспедиции?':'Подвести итоги сейчас?')+'</h3>'+btn(reset?'Начать заново':'Завершить','dlg.close();'+(reset?'newIce()':'ice.end=true')+';draw()','go'))
}
function unfreeze(k){
 const g=ice
 if(g.end||dlg.open||g.seen.includes(k))return
 const p=g.team[g.seen.length%g.team.length],id=g.tiles[k],[emoji,label,n]=finds[id]
 const saved=n<0&&p.fire>0
 if(saved)p.fire--
 else p.score+=n
 if(id===6)p.fire++
 g.seen.push(k)
 g.end=g.seen.length===36
 const [zh,py,ru,q]=iceRows[Math.floor(k/6)],v=iceCols[k%6]
 draw()
 effect(saved||id===6?1:n<0?8:0)
 dlg.innerHTML='<h2>'+zh+W[v]+(q?'吗？':'。')+'</h2>'+(help?'<small>'+py+' '+PY[v]+(q?' ma?':'')+'</small>':'')+(translation?'<p>'+ru+' '+(k>=18&&k<24?({1:'снеговика',6:'конфету'}[v]||RU[v]):RU[v])+(q?'?':'.')+'</p>':'')+'<div class="cn">'+emoji+'</div><h3>'+label+' · '+(saved?'Факел спас!':id===6?'+1 защита':(n>0?'+':'')+n)+'</h3><p>'+esc(p.name)+'　💎 '+p.score+'　🔥 '+p.fire+'</p>'+btn(g.end?'К итогам':'Следующий ход →','dlg.close()','go')
 dlg.showModal()
}
