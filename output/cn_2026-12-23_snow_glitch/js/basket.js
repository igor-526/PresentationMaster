// Каждый соперник отличается от верного игрока ровно по одной подсказке.
const passes = [
  [8,17], [16,9], [23,8], [17,22], [9,23], [22,16],
  [16,8,23], [9,17,16], [23,22,17], [17,23,9]
]
let lineup=[], replayTimer
function prepareTeam(){
  const cues=passes[r]
  const alternatives={8:9,9:8,22:r%2?8:9,16:-1,17:-2,23:-3}
  const cards=[cues,...cues.map((_,i)=>cues.map((v,j)=>i===j?alternatives[v]:v))]
  lineup=shuffle(cards).map((facts,i)=>({facts,correct:facts===cues,hero:(i+r)%4}))
}
function listenPass(i=0){
  clearTimeout(replayTimer)
  const cues=passes[r]
  say(cues[i])
  if(i+1<cues.length) replayTimer=setTimeout(()=>listenPass(i+1),2100)
}
function profile(facts){
  const labels={16:'小明'+(help?' · Xiǎomíng':''),17:'11 лет',23:'Хочу 🎁',8:'Люблю ⚽',9:'Люблю 🏀',22:'Люблю 🍬','-1':'小白'+(help?' · Xiǎobái':''),'-2':'12 лет','-3':'Хочу 🍎'}
  const order=[16,-1,17,-2,8,9,22,23,-3]
  return order.filter(k=>facts.includes(k)).map(k=>'<p>'+labels[k]+'</p>').join('')
}
function passTask(){
  if(!lineup.length)prepareTeam()
  const cues=passes[r], chosen=lineup.find(c=>c.correct)
  const prompt=show?'<div class="passHint">'+cues.map(j=>'<div>'+W[j]+'。'+(help?'<small>'+PY[j]+'</small>':'')+(translation?RU[j]:'')+'</div>').join('')+'</div>':''
  if(phase){
    return '<h3>Пас принят! Теперь говори за героя.</h3><p>Вспомни все фразы по карточке. Порядок любой.</p><div class="arena court"><div class="row">'+icon(chosen.hero,true)+'<div>'+profile(chosen.facts)+'</div></div><span class="ball">🏀</span></div>'+prompt+'<div class="row">'+hint()+btn('▶ Повторить','listenPass()')+btn('Ответ принят · Бросок на '+cues.length,'shoot(1,this)','go')+'</div>'
  }
  return '<p>Кто говорит? Послушай '+cues.length+' фразы и назови номер игрока по-китайски.</p><div class="row">'+btn('▶ Слушать','listenPass()','go')+hint()+'</div>'+prompt+
    grid(lineup.map(({facts,hero},i)=>btn(icon(hero,true)+'　<b>№ '+(i+1)+'</b>'+profile(facts),'passTo('+i+',this)')),lineup.length)+'<div id="feedback" aria-live="polite"></div>'
}
function passTo(i,b){
  if(!lineup[i].correct){
    b.disabled=true
    $('#feedback').textContent='Одна деталь не совпала. Послушай ещё раз.'
    listenPass()
    return
  }
  stopPass()
  phase=1;show=false;effect(3);draw()
}
function stopPass(){
  clearTimeout(replayTimer)
  if(stage===4)sounds[0].pause()
}

