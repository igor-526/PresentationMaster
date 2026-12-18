const topics={
'Powders':[
'It takes away the shine.|Убирает блеск.',
'I use a fluffy brush to set my makeup.|Я закрепляю макияж пушистой кистью.',
'I press it in with a powder puff.|Я наношу пудру пуховкой прижимающими движениями.',
'The pink shade brightens my under-eye area.|Розовый оттенок визуально осветляет область под глазами.',
'It looks a little cakey.|Покрытие выглядит слишком плотным.',
'It’s handy for touch-ups.|Удобно поправлять макияж.'],
'Setting sprays':[
'The mist is very fine.|Спрей распыляется мелкими каплями.',
'It sprays unevenly.|Он распыляется неравномерно.',
'It dries in seconds.|Высыхает за несколько секунд.',
'It keeps my makeup in place.|Фиксирует макияж.',
'It gives my skin a fresh glow.|Придаёт коже свежее сияние.',
'My makeup still looks good after work.|После работы макияж всё ещё выглядит хорошо.'],
'Cleansing':[
'I have combination skin.|У меня комбинированная кожа.',
'My skin is prone to breakouts.|У меня кожа, склонная к высыпаниям.',
'I’m looking for a gentle face wash.|Я ищу мягкое средство для умывания.',
'It foams up nicely.|Хорошо пенится.',
'It rinses off without leaving a film.|Смывается, не оставляя плёнки.',
'My skin feels tight after washing.|После умывания чувствую стянутость.',
'It leaves my skin feeling soft.|После него кожа мягкая.'],
'Makeup removal':[
'Does it take off waterproof mascara?|Это средство снимает водостойкую тушь?',
'It melts away my makeup.|Легко растворяет макияж.',
'I need two cotton pads.|Мне нужны два ватных диска.',
'It turns milky when I add water.|При добавлении воды превращается в молочко.',
'I don’t have to rub my eyes.|Мне не приходится тереть глаза.',
'There’s still some eyeliner left.|Осталось немного подводки.',
'It leaves an oily film.|Оставляет маслянистую плёнку.'],
'Blending':[
'It blends like a dream.|Растушёвывается очень легко.',
'It’s hard to blend out.|Его трудно растушевать.',
'I blend it in with a damp sponge.|Я распределяю его влажным спонжем.',
'It goes on evenly.|Ложится ровно.',
'It looks patchy on my cheeks.|На щеках ложится пятнами.',
'It dries before I can blend it.|Высыхает раньше, чем я успеваю растушевать.',
'There are no harsh lines.|Нет резких границ.'],
'Coverage':[
'It gives light / medium / full coverage.|Даёт лёгкое / среднее / плотное покрытие.',
'You can build up the coverage.|Для более плотного покрытия можно нанести ещё один слой.',
'It evens out my skin tone.|Выравнивает тон кожи.',
'It covers redness well.|Хорошо перекрывает покраснения.',
'My freckles still show through.|Веснушки всё ещё видны.',
'It looks cakey around my nose.|Вокруг носа тон лежит слишком толстым слоем.'],
'Shade match':[
'It matches my skin tone.|Оттенок подходит к моему тону кожи.',
'It’s a shade too dark for me.|Для меня он на тон темнее, чем нужно.',
'It has a warm / cool / neutral undertone.|У него тёплый / холодный / нейтральный подтон.',
'It looks different in daylight.|При дневном свете выглядит иначе.',
'It gets darker after a few minutes.|Через несколько минут тон темнеет.',
'It looks more pink than peachy.|Оттенок скорее розовый, чем персиковый.'],
'Finish':[
'It gives my skin a dewy glow.|Кожа выглядит увлажнённой и сияющей.',
'It has a soft matte finish.|Даёт мягкий матовый финиш.',
'It looks just like skin.|Выглядит очень естественно.',
'It clings to dry patches.|Подчёркивает шелушения.',
'It settles into fine lines.|Забивается в мелкие морщинки.',
'My T-zone gets shiny by lunchtime.|К обеду появляется блеск в Т-зоне.'],
'Wear':[
'It lasts all day.|Держится весь день.',
'It wears off around my nose.|Стирается в области носа.',
'It rubs off on my clothes.|Оставляет следы на одежде.',
'I have to touch it up after lunch.|После обеда приходится поправлять макияж.',
'It doesn’t crease.|Не скатывается в складках.',
'It smudges under my eyes.|Размазывается под глазами.'],
'Colour':[
'The colour really stands out.|Цвет очень выразительный.',
'One swipe is enough.|Достаточно одного движения.',
'It’s more sheer than I expected.|Покрытие более прозрачное, чем я ожидала.',
'It has a subtle shimmer.|Слегка мерцает.',
'It leaves a tint on my lips.|На губах остаётся лёгкий оттенок.'],
'Texture':[
'It feels light on my skin.|Почти не ощущается на коже.',
'It’s thick and creamy.|У него густая кремовая текстура.',
'It sinks in quickly.|Быстро впитывается.',
'It leaves a sticky film.|Оставляет липкую плёнку.',
'It feels greasy at first.|Сначала кажется жирным.',
'It pills under makeup.|Скатывается под макияжем.'],
'Masks':[
'The sheet fits my face well.|Маска хорошо прилегает к лицу.',
'It keeps slipping off.|Всё время сползает.',
'There’s plenty of serum in the packet.|В упаковке много сыворотки.',
'It feels cool and refreshing.|Приятно охлаждает и освежает.',
'My skin feels soft afterwards.|После неё кожа мягкая.',
'It leaves my skin feeling tight.|После неё остаётся чувство стянутости.'],
'Deodorant':[
'It glides on smoothly.|Легко скользит при нанесении.',
'It dries quickly.|Быстро высыхает.',
'It leaves white marks on black clothes.|Оставляет белые следы на чёрной одежде.',
'The scent is barely noticeable.|Запах едва заметен.',
'I still feel fresh after work.|Даже после работы чувствую свежесть.',
'I need to reapply it after the gym.|После тренировки нужно нанести снова.'],
'Body care':[
'It lathers up well.|Хорошо пенится.',
'It rinses off easily.|Легко смывается.',
'It spreads easily.|Легко распределяется по коже.',
'It takes a while to sink in.|Впитывается не сразу.',
'My skin feels smooth after a shower.|После душа кожа гладкая.'],
'Scent':[
'It opens with a burst of citrus.|Сначала ярко ощущаются цитрусовые ноты.',
'I can pick up a hint of vanilla.|Чувствую лёгкую нотку ванили.',
'It’s a bit too sweet for me.|Для меня он сладковат.',
'It smells softer after an hour.|Через час аромат становится мягче.',
'It stays close to the skin.|Аромат ощущается только вблизи.',
'It leaves a lovely trail.|Оставляет приятный шлейф.'],
'Packaging':[
'The design caught my eye.|Дизайн привлёк моё внимание.',
'The compact comes with a mirror.|В футляре есть зеркало.',
'The pump gives me just enough.|Дозатор выдаёт ровно столько, сколько нужно.',
'It fits in my handbag.|Помещается в мою сумочку.',
'The lid feels flimsy.|Крышка кажется непрочной.'],
'Value':[
'It’s good value for money.|Стоит своих денег.',
'A little goes a long way.|Даже небольшого количества хватает надолго.',
'It’s just as good as the expensive one.|Ничем не хуже дорогого аналога.',
'I wouldn’t pay full price for it.|За полную цену я бы не купила.',
'I’d buy it again when I run out.|Куплю снова, когда закончится.',
'It would make a lovely gift.|Получился бы отличный подарок.']}
function bestTopic(p){
if(['Powders','Setting sprays'].includes(p.group))return p.group
if(p.group==='Cleansers')return 'Cleansing'
if(p.group==='Makeup removers')return 'Makeup removal'
if(p.group==='Deodorants')return 'Deodorant'
if(/overnight/i.test(p.type))return 'Texture'
if(/deodorant/i.test(p.name))return 'Deodorant'
return ({Foundation:'Coverage',Face:'Blending',Masks:'Masks',Body:'Body care',Fragrance:'Scent',Skincare:'Texture',Eyes:'Wear',Lips:'Colour',Brows:'Wear','Beauty Sets':'Value'})[p.cat]||'Blending'
}
function phraseRows(topic){return topics[topic].map(pair=>{let [en,ru]=pair.split('|');return '<details><summary>'+en+'</summary>'+ru+'</details>'}).join('')}
function wordBank(topic='Blending'){
modal(`<h2>Beauty English</h2><p>Pick a topic. Click a phrase to see the meaning.</p><div class="lex"><div>${Object.keys(topics).map(t=>`<button class="${t===topic?'dark':'outline'}" onclick="wordBank('${t}')">${t}</button>`).join('')}</div><section><h3>${topic}</h3>${phraseRows(topic)}</section></div>`)
}
function specificLanguage(p){
if(p.group==='Powders')return ['How does the powder look in daylight?','I used a … to apply it. It made my skin look …','pressed — прессованная|loose — рассыпчатая|setting — фиксирующая|translucent — прозрачная','It takes away the shine on my forehead, but it looks a bit heavy under my eyes.']
if(p.group==='Setting sprays')return ['How long did your makeup last?','The mist feels … After six hours, …','fine mist — мелкое распыление|matte — матовый|dewy — влажный сияющий','The mist feels light and dries quickly. My blush lasted all day, but my nose was shiny by lunchtime.']
if(p.group==='Cleansers')return ['How does your skin feel after washing?','I use it in the … After I rinse it off, …','a face wash — средство для умывания|gentle — мягкий|tight — стянутый','It rinses off easily. My face feels clean, but my cheeks feel a little dry afterwards.']
if(p.group==='Makeup removers')return ['How well does it remove makeup?','It takes off … but I still need …','waterproof — водостойкий|a cotton pad — ватный диск|residue — остатки средства','I tried it after a long day. It took most of my makeup off, but I could still see a little eyeliner.']
if(p.group==='Eye masks')return ['Do the patches stay in place?','Under my eyes, they feel …','cooling — охлаждающий|eye patches — патчи под глаза','They feel cool under my eyes, but they slide down when I move.']
if(p.name==='Bum Bum Body Scrub')return ['What is the texture like?','The grains feel …','grains — крупинки|rough — грубый','I like the scent, but the grains feel a bit rough.']
if(/overnight/i.test(p.type))return ['How did your skin feel in the morning?','Before bed, I … When I woke up, …','overnight — на ночь|a thin layer — тонкий слой|soft — мягкий','I put on a thin layer before bed. It felt sticky at first, but my skin felt soft in the morning.']
if(p.cat==='Foundation')return ['How does it look in daylight?','I blended it with … The coverage is …','a sponge — спонж|a brush — кисть|a puff — пуховка|a second layer — второй слой','It blends easily with a sponge and covers redness. By lunchtime, though, it starts to look shiny around my nose.']
if(p.cat==='Masks')return ['How does the mask feel?','While I had it on, … Afterwards, my skin felt …','a sheet mask — тканевая маска|refreshing — освежающий|slippery — скользкий','It felt nice and cool, but it kept slipping off. My skin felt soft afterwards.']
if(p.cat==='Body'){
if(p.group==="Deodorants")return ['How did it work on a busy day?','I put it on before … By the evening, …','a stick — стик|a spray — спрей|white marks — белые следы|a subtle scent — лёгкий запах','It dried quickly and left no marks on my shirt. I liked the scent, but I had to reapply it after work.']
if(p.group==="Shower & scrubs")return ['How does it feel in the shower?','It smells … After my shower, …','foam — пена|a pump — дозатор|rinse off — смывать','It smells lovely and lathers up quickly. I only need a little, but the bottle is too big for my gym bag.']
return ['How quickly does it sink in?','I use it after … My skin feels …','rich — насыщенный|silky — шелковистый|greasy — жирный','It spreads easily and leaves my skin soft. It takes a while to sink in, so I prefer using it at night.']
}
}





