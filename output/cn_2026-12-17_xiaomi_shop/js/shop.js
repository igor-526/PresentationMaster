const $=id=>document.getElementById(id)
const types=['手机','平板电脑','笔记本电脑','耳机','手环','折叠屏手机','游戏本','显示器']
const data=[
['Redmi Note 14 5G',0,1299,'屏幕 6.67″ AMOLED|刷新率 120 Hz|运行内存 6 GB|存储空间 128 GB|主摄 108 MP|电池容量 5110 mAh|快充 45 W|处理器 Dimensity 7025-Ultra'],
['Redmi Note 14 Pro 5G',0,2299,'屏幕 6.67″ AMOLED|刷新率 120 Hz|运行内存 12 GB|存储空间 512 GB|主摄 200 MP|电池容量 5110 mAh|快充 45 W|处理器 Dimensity 7300-Ultra'],
['Redmi Pad SE',1,999,'屏幕 11″ LCD|刷新率 90 Hz|运行内存 6 GB|存储空间 128 GB|电池容量 8000 mAh|充电功率 10 W|处理器 Snapdragon 680'],
['Xiaomi Pad 7',1,2199,'屏幕 11.2″ LCD|刷新率 144 Hz|运行内存 8 GB|存储空间 256 GB|电池容量 8850 mAh|快充 45 W|处理器 Snapdragon 7+ Gen 3'],
['Mi NoteBook Pro',2,3999,'屏幕 14″|分辨率 2560 × 1600|运行内存 16 GB|存储空间 512 GB SSD|重量 1.4 kg|处理器 第11代 Core i5-11300H'],
['Mi NoteBook Ultra',2,4999,'屏幕 15.6″|分辨率 3200 × 2000|刷新率 90 Hz|运行内存 16 GB|存储空间 512 GB SSD|重量 1.7 kg|处理器 第11代 Core i7-11370H'],
['Xiaomi Type-C Earphones',3,49,'连接方式 有线|接口 USB Type-C|线长 1.25 m|重量 13.5 g|阻抗 32 Ω'],
['Redmi Buds 6 Active',3,149,'连接方式 无线|蓝牙 5.4|单次续航 6 小时|带充电盒 30 小时|电池容量 37 mAh × 2|充电盒 475 mAh|单耳重量 4 g'],
['Xiaomi Smart Band 9',4,249,'屏幕 1.62″ AMOLED|分辨率 192 × 490|电池容量 233 mAh|续航时间 最长 21 天|充电时间 约 1 小时|重量 15.8 g（不含表带）'],
['Xiaomi 15 Ultra',0,6999,'屏幕 6.73″ AMOLED|刷新率 1–120 Hz|运行内存 16 GB|存储空间 1 TB|超长焦镜头 200 MP|电池容量 5410 mAh|快充 90 W|处理器 Snapdragon 8 Elite'],
['Xiaomi Pad 7 Pro',1,3299,'屏幕 11.2″ LCD|刷新率 144 Hz|运行内存 12 GB|存储空间 512 GB|电池容量 8850 mAh|快充 67 W|处理器 Snapdragon 8s Gen 3'],
['Xiaomi Book Pro 16 OLED (2022)',2,8499,'屏幕 16″ OLED|分辨率 4K|运行内存 16 GB|存储空间 512 GB SSD|独立显卡 RTX 2050|处理器 第12代 Core i7-1260P'],
['Xiaomi Buds 5 Pro',3,1299,'连接方式 无线|蓝牙 5.4|主动降噪 最高 55 dB|电池容量 53 mAh × 2|充电盒 570 mAh|单耳重量 5.6 g'],
['Xiaomi Smart Band 9 Pro',4,399,'屏幕 1.74″ AMOLED|分辨率 336 × 480|电池容量 350 mAh|卫星定位 GPS / 北斗|蓝牙 5.4|屏幕亮度 最高 1200 尼特'],
['Xiaomi MIX Flip 2',5,5999,'折叠方式 上下折叠|内屏 6.85″ AMOLED|外屏 4.01″ AMOLED|运行内存 12 GB|存储空间 512 GB|电池容量 5165 mAh|快充 67 W|处理器 Snapdragon 8 Elite'],
['Xiaomi MIX Fold 4',5,10999,'折叠方式 左右折叠|内屏 7.98″|外屏 6.56″|运行内存 16 GB|存储空间 1 TB|电池容量 5100 mAh|无线充电 50 W|处理器 Snapdragon 8 Gen 3'],
['Xiaomi 17 Pro Max',0,6499,'屏幕 6.9″ AMOLED|刷新率 120 Hz|背屏 支持自拍|电池容量 7500 mAh|快充 100 W|处理器 Snapdragon 8 Elite Gen 5'],
['Xiaomi Pad 7 Ultra',1,5999,'屏幕 14″ OLED|分辨率 3200 × 2136|刷新率 120 Hz|运行内存 16 GB|存储空间 1 TB|电池容量 12000 mAh|快充 120 W|处理器 玄戒 O1'],
['Redmi G Pro 27U',7,2699,'屏幕 27″ Mini LED|模式一 4K · 160 Hz|模式二 1080p · 320 Hz|色域 100% sRGB'],
...['i7-14650HX','i9-14900HX'].map((cpu,j)=>['Redmi G Pro 2024 · '+cpu.slice(0,2),6,j?8999:7299,`处理器 第14代 ${cpu}|核心 / 线程 ${j?'24 / 32':'16 / 24'}|最高睿频 ${j?'5.8':'5.2'} GHz|独立显卡 RTX 4060|显存 8 GB|屏幕 16″ · 240 Hz|分辨率 2560 × 1600|运行内存 16 GB DDR5|存储空间 1 TB SSD|电池容量 80 Wh`])]
const cities=['北京','上海','广州'], pay=['微信支付','支付宝','银联'], addresses=['北京市海淀区小米路8号','上海市浦东新区星光路16号','广州市天河区白云路32号']
const tasks=[
['小明',2100,'我喜欢拍照。想买一部手机，存储空间至少要有 512 GB。',[1],0,0,'这款手机的存储空间比另一款大。'],
['小雨',2000,'我想用平板电脑看电影。屏幕要比 11 英寸大。',[3],1,1,'这款平板电脑的屏幕更大。'],
['大卫',4600,'我要买一台笔记本电脑写作业。我要 i7 处理器和大屏幕。',[5],2,2,'这款电脑的屏幕有 15.6 英寸。'],
['小林',50,'我想买一副有线耳机。我的手机有 Type-C 接口。',[6],1,0,'这副耳机不用充电。'],
['安娜',360,'我喜欢跑步。我要一个手环和一副无线耳机。',[7,8],2,1,'跑步的时候，我喜欢用无线耳机听音乐。'],
['小杰',1100,'我想买一台平板电脑和一副蓝牙耳机。便宜一点儿的就好。',[2,7],0,2,'这款平板电脑比另一款便宜。'],
['小宇',6600,'我常去看比赛，坐得很远。我想买一部有超长焦镜头的手机，存储空间要有 1 TB。',[9],1,0,'用这部手机可以拍清楚远处的球员。'],
['小美',3100,'我想买一台平板电脑打游戏。运行内存至少要有 12 GB，还要支持 67 W 快充。',[10],0,1,'这款平板电脑的运行内存更大，充电也更快。'],
['阿杰',8100,'我想用笔记本电脑剪视频。我要 4K 屏幕和独立显卡。',[11],2,2,'这台电脑有独立显卡，屏幕也很大。'],
['小月',1250,'地铁里太吵了。我想买一副有主动降噪功能的无线耳机。',[12],0,0,'这副耳机能减少噪音。'],
['小龙',350,'跑步时我不想带手机。我需要一个有 GPS 定位功能的手环，可以记录跑步路线。',[13],1,2,'这个手环可以自己定位。'],
['可可',5600,'我想买一部上下折叠的手机。合起来要小，能放进口袋里。',[14],1,1,'这款手机合起来很小，外屏也能看消息。'],
['阿文',10600,'我常在地铁上看漫画。我想要一部像书一样打开的手机，内屏至少要有 7.9 英寸。',[15],0,0,'这款手机左右折叠，打开以后像一本书。'],
['小雪',6100,'我喜欢用后置摄像头自拍。我想买一部有背屏的手机，电池容量要超过 7000 mAh。',[16],2,2,'我自拍时可以在背屏上看到自己。'],
['陈晨',5600,'我想在平板电脑上画画。我要 14 英寸的 OLED 屏幕和 1 TB 的存储空间。',[17],0,1,'这款平板电脑的屏幕很大，可以存很多画。'],
['阿飞',8600,'我一边打游戏，一边直播。我要一台有 24 个核心的游戏本，屏幕刷新率至少要有 240 Hz。',[20],1,0,'这台游戏本有 24 个核心，比另一台多 8 个。'],
['小齐',9600,'我需要一台游戏本和一台显示器。游戏本要有 RTX 4060，显示器要能切换到 320 Hz。',[19,18],2,1,'两台电脑的显卡一样。选 i7 版，我还有钱买显示器。']]
const focus=[
['比赛|bǐsài|матч, соревнование','超长焦镜头|chāo chángjiāo jìngtóu|сверхдлиннофокусный объектив','拍清楚|pāi qīngchu|снять чётко','远处|yuǎnchù|вдали','球员|qiúyuán|игрок','太字节|tài zìjié|терабайт (TB)'],
['打游戏|dǎ yóuxì|играть в видеоигры','支持|zhīchí|поддерживать функцию','瓦|wǎ|ватт (W)','第三代|dì sān dài|третье поколение'],
['剪视频|jiǎn shìpín|монтировать видео','独立显卡|dúlì xiǎnkǎ|дискретная видеокарта','第十二代|dì shí’èr dài|12-е поколение'],
['地铁|dìtiě|метро','太吵了|tài chǎo le|слишком шумно','主动降噪|zhǔdòng jiàngzào|активное шумоподавление','功能|gōngnéng|функция','减少噪音|jiǎnshǎo zàoyīn|уменьшать шум','分贝|fēnbèi|децибел (dB)','最高|zuìgāo|максимум'],
['带手机|dài shǒujī|брать с собой телефон','卫星定位|wèixīng dìngwèi|спутниковое позиционирование','定位|dìngwèi|определять местоположение','北斗|Běidǒu|китайская спутниковая система','记录|jìlù|записывать','跑步路线|pǎobù lùxiàn|маршрут пробежки','屏幕亮度|píngmù liàngdù|яркость экрана','尼特|nítè|нит, единица яркости'],
['折叠屏手机|zhédiépíng shǒujī|складной смартфон','折叠方式|zhédié fāngshì|способ складывания','上下折叠|shàngxià zhédié|складываться сверху вниз','合起来|hé qǐlai|сложить, закрыть','口袋|kǒudài|карман','外屏|wàipíng|внешний экран','内屏|nèipíng|внутренний экран'],
['漫画|mànhuà|комиксы','左右折叠|zuǒyòu zhédié|складываться как книга','像…一样|xiàng… yíyàng|так же, как…','无线充电|wúxiàn chōngdiàn|беспроводная зарядка'],
['后置摄像头|hòuzhì shèxiàngtóu|задняя камера','自拍|zìpāi|делать селфи','背屏|bèipíng|экран на задней панели','超过|chāoguò|превышать'],
['画画|huà huà|рисовать','存|cún|сохранять','玄戒|Xuánjiè|название чипа Xiaomi XRING'],
['游戏本|yóuxìběn|игровой ноутбук','一边…一边…|yìbiān… yìbiān…|делать две вещи одновременно','直播|zhíbō|вести стрим','核心|héxīn|ядро процессора','线程|xiànchéng|поток','最高睿频|zuìgāo ruìpín|максимальная турбочастота','显存|xiǎncún|видеопамять','第十四代|dì shísì dài|14-е поколение'],
['显示器|xiǎnshìqì|монитор','切换|qiēhuàn|переключать','模式|móshì|режим','色域|sèyù|цветовой охват','显卡|xiǎnkǎ|видеокарта','版|bǎn|версия']]
const extra=`处理器|chǔlǐqì|процессор
第十一代|dì shíyī dài|11-е поколение
运行内存|yùnxíng nèicún|оперативная память
主摄|zhǔshè|основная камера
刷新率|shuāxīnlǜ|частота обновления
分辨率|fēnbiànlǜ|разрешение
快充|kuàichōng|быстрая зарядка
充电功率|chōngdiàn gōnglǜ|мощность зарядки
重量|zhòngliàng|вес
有线耳机|yǒuxiàn ěrjī|проводные наушники
无线耳机|wúxiàn ěrjī|беспроводные наушники
一副耳机|yí fù ěrjī|пара наушников
手环|shǒuhuán|фитнес-браслет
蓝牙|lányá|Bluetooth
连接方式|liánjiē fāngshì|способ соединения
接口|jiēkǒu|разъём
线长|xiàncháng|длина кабеля
阻抗|zǔkàng|сопротивление
单次续航|dāncì xùháng|работа на одном заряде
充电盒|chōngdiànhé|зарядный кейс
单耳重量|dān ěr zhòngliàng|вес одного наушника
不含表带|bù hán biǎodài|без ремешка
加入购物车|jiārù gòuwùchē|добавить в корзину
结算|jiésuàn|перейти к оформлению
收货人|shōuhuòrén|получатель
收货地址|shōuhuò dìzhǐ|адрес доставки
送到|sòng dào|доставить в
运费|yùnfèi|стоимость доставки
支付方式|zhīfù fāngshì|способ оплаты
微信支付|Wēixìn Zhīfù|WeChat Pay
支付宝|Zhīfùbǎo|Alipay
银联|Yínlián|UnionPay
确认付款|quèrèn fùkuǎn|подтвердить оплату`.split('\n')
const dict=`小米商城|Xiǎomǐ shāngchéng|магазин Xiaomi
手机|shǒujī|телефон
平板电脑|píngbǎn diànnǎo|планшет
笔记本电脑|bǐjìběn diànnǎo|ноутбук
屏幕|píngmù|экран
英寸|yīngcùn|дюйм
存储空间|cúnchǔ kōngjiān|объём памяти для файлов
电池容量|diànchí róngliàng|ёмкость аккумулятора
毫安时|háo'ānshí|миллиампер-час (mAh)
续航时间|xùháng shíjiān|время работы от батареи
充电|chōngdiàn|заряжать
至少|zhìshǎo|как минимум
拍照|pāizhào|фотографировать
看电影|kàn diànyǐng|смотреть фильмы
写作业|xiě zuòyè|делать уроки
一部手机|yí bù shǒujī|один телефон
一台电脑|yì tái diànnǎo|один компьютер
预算|yùsuàn|бюджет
选择|xuǎnzé|выбрать
购物车|gòuwùchē|корзина
优惠码|yōuhuìmǎ|промокод
满…减…|mǎn… jiǎn…|при покупке от… скидка…
使用|shǐyòng|применить
应付|yīng fù|к оплате
下单|xià dān|оформить заказ
省钱|shěng qián|экономить деньги
款|kuǎn|модель
比…大|bǐ… dà|больше, чем…
比…长|bǐ… cháng|дольше, чем…
便宜|piányi|дешёвый`.split('\n')
let step,bag,code,filter,done=new Set()
const modal=document.querySelector('dialog')
const offers={MI50:[350,50],MI200:[2000,200],MI400:[4500,400]}
const sum=()=>bag.reduce((s,i)=>s+data[i][2],0)
const off=()=>offers[code]?.[1]||0
types.push('智能手表','智能摄像机','扫地机器人')
data.push(
['Xiaomi 14 Ultra',0,4999,'运行内存 16 GB|存储空间 512 GB|处理器 Snapdragon 8 Gen 3|电池容量 5000 mAh'],
['Xiaomi Pad 6',1,1599,'屏幕 11″|刷新率 144 Hz|运行内存 8 GB|存储空间 256 GB|处理器 Snapdragon 870|电池容量 8840 mAh'],
['Redmi Buds 6 Play',3,99,'连接方式 无线|单次续航 7.5 小时|带充电盒 36 小时|电池容量 57 mAh × 2|充电盒 600 mAh'],
['Xiaomi Smart Band 8',4,179,'屏幕 1.62″ AMOLED|分辨率 192 × 490|电池容量 190 mAh'],
['Xiaomi Gaming Monitor G27i',7,899,'屏幕 27″|分辨率 1920 × 1080|刷新率 165 Hz'],
['Xiaomi Watch S3',8,799,'屏幕 1.43″ AMOLED|分辨率 466 × 466|电池容量 486 mAh'],
['Xiaomi Watch 2',8,1199,'屏幕 1.43″ AMOLED|运行内存 2 GB|存储空间 32 GB|电池容量 495 mAh|处理器 Snapdragon W5+ Gen 1'],
['Xiaomi Smart Camera C200',9,149,'分辨率 1920 × 1080|存储卡 microSD ≤ 256 GB|电源 5 V / 2 A'],
['Xiaomi Smart Camera C300',9,229,'分辨率 2304 × 1296|尺寸 115 × 78 × 78 mm|连接方式 Wi-Fi'],
['Xiaomi Robot Vacuum S10',10,1399,'重量 4.8 kg|尺寸 350 × 94.5 mm|功率 45 W'],
['Xiaomi Robot Vacuum S20',10,1599,'重量 3.5 kg|尺寸 325 × 98 mm|电池容量 3200 mAh'],
['Xiaomi MIX Flip',5,4299,'折叠方式 上下折叠|内屏 6.86″|外屏 4.01″|电池容量 4780 mAh|处理器 Snapdragon 8 Gen 3'],
['Redmi G · i7',6,4599,'屏幕 16.1″|刷新率 144 Hz|处理器 i7-10750H|独立显卡 GTX 1650 Ti|运行内存 16 GB|存储空间 512 GB SSD'],
['Xiaomi Book Pro 14 (2022)',2,5899,'屏幕 14″ OLED|分辨率 2880 × 1800|处理器 第12代 Core i5-1240P|运行内存 16 GB|存储空间 512 GB SSD'],
['Redmi Note 14 5G · 256 GB',0,1499,data[0][3].replace('6 GB','8 GB').replace('128 GB','256 GB')],
['Xiaomi Pad 7 Pro · 256 GB',1,2799,data[10][3].replace('12 GB','8 GB').replace('512 GB','256 GB')])
cities.push('深圳','杭州','成都','南京','武汉','西安','重庆','天津','苏州','长沙','青岛','厦门')
cities.slice(3).forEach((c,i)=>addresses.push(c+'市星月路'+(12+i*7)+'号'))
extra.unshift(...['各一件|gè yí jiàn|по одной штуке','智能手表|zhìnéng shǒubiǎo|умные часы','智能摄像机|zhìnéng shèxiàngjī|умная камера','扫地机器人|sǎodì jīqìrén|робот-пылесос','尺寸|chǐcùn|размеры','功率|gōnglǜ|мощность','存储卡|cúnchǔkǎ|карта памяти','电源|diànyuán|питание'])
const clues=['128 GB','200 MP 主摄','90 Hz','8850 mAh、45 W','1.4 kg','15.6 英寸','有线 Type-C','单次续航 6 小时','233 mAh','1 TB、200 MP 超长焦镜头','12 GB 运行内存、67 W','4K OLED','主动降噪 55 dB','1.74 英寸','5165 mAh','7.98 英寸内屏','7500 mAh','14 英寸 OLED','320 Hz','i7、RTX 4060','i9、RTX 4060','5000 mAh、16 GB 运行内存','Snapdragon 870','单次续航 7.5 小时','190 mAh','165 Hz','486 mAh','495 mAh','1920 × 1080','2304 × 1296','4.8 kg','3.5 kg','4780 mAh','GTX 1650 Ti','14 英寸 OLED','256 GB、108 MP 主摄','256 GB、67 W']
const groups=types.map((_,g)=>data.flatMap((d,i)=>d[1]===g?[i]:[]))
const names='安宁华云东月明阳雪林星平江雨秋青峰乐'.split('')
const pair=(a,b)=>{let k=tasks.length,x=data[a],y=data[b],p=x[2]+y[2],d=p>=4500?400:p>=2000?200:p>=350?50:0
let A=types[x[1]]+'（'+clues[a]+'）',B=types[y[1]]+'（'+clues[b]+'）'
tasks.push(['小'+names[k%18],p-d+(k*7%19),['我想买','请帮我选','我和朋友需要','我想给家人买','今天我要买'][k%5]+A+'和'+B+'，各一件。',[a,b],k%15,Math.floor(k/5)%3,'我选了 '+x[0]+' 和 '+y[0]+'。'])}
for(let r=0;r<6;r++)for(let a=0;a<data.length&&tasks.length<200;a++){
let g=data[a][1],h=(g+1+r%5)%types.length
let b=groups[h][(a+r+Math.floor(r/5))%groups[h].length]
if(!tasks.some(t=>t[3].includes(a)&&t[3].includes(b)))pair(a,b)}
// Только для свободных покупок, после формирования заказов.
data.push(
['Mi NoteBook Pro · 8 GB',2,3599,data[4][3].replace('16 GB','8 GB')],
['Mi NoteBook Ultra · 8 GB',2,4199,data[5][3].replace('16 GB','8 GB').replace('i7-11370H','i5-11300H')])
types.push('台式电脑')
data.push(
['Xiaomi Mini PC 2023',11,3499,'主机 迷你主机|处理器 第13代 Core i5-1340P|核心 / 线程 12 / 16|最高睿频 4.6 GHz|运行内存 16 GB DDR4|存储空间 512 GB SSD|接口 HDMI × 2|显示器 另购'],
['Xiaomi Mini PC 2022',11,2599,'主机 迷你主机|处理器 第12代 Core i5-1240P|核心 / 线程 12 / 16|最高睿频 4.4 GHz|运行内存 16 GB DDR4|存储空间 512 GB SSD|接口 Thunderbolt 4 × 2|显示器 另购'])
const desktopWords=['台式电脑|táishì diànnǎo|настольный компьютер','迷你主机|mínǐ zhǔjī|мини-ПК, компактный системный блок','另购|lìng gòu|приобретается отдельно','第十三代|dì shísān dài|13-е поколение']
extra.push(...desktopWords)
tasks.push(['小海',3300,'我家里已经有显示器了。我只要一台台式电脑，处理器要第十三代的。',[39],4,0,'我选了 2023 年的迷你主机，因为它用的是第十三代处理器。'],
['小兰',3300,'我想买一台台式电脑和一台显示器。电脑要有 16 GB 运行内存，显示器要有 165 Hz 的刷新率。',[40,25],7,1,'我选了便宜一点的迷你主机，这样还有钱买显示器。'])
const photo=i=>'assets/'+({20:19,35:0,36:10,37:4,38:5}[i]??i)+([4,5,14,17,18,33,34,37,38].includes(i)?'.jpg':'.png')
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
function product(i){
let [name,t,p,s]=data[i]
$('result').innerHTML=`<h2>${name}</h2><img style="height:28vh" src="${photo(i)}" alt="${name}">${specs(s)}<h3>¥${p}</h3>`
$('back').hidden=false;$('next').hidden=false;$('next').textContent='加入购物车 · В корзину'
$('next').onclick=()=>{change(i,1);modal.close();$('cart').scrollIntoView({block:'nearest'})}
modal.showModal()
}
function specs(s){return s.split('|').map(x=>x.replace(/^(\S+) (.+)$/,'<label>$1<b>$2</b></label>')).join('')}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g,'')
$('search').oninput=()=>{let n=0;for(let b of $('words').children){b.hidden=!norm(b.textContent).includes(norm($('search').value));if(!b.hidden)n++}$('empty').hidden=!!n}
const voice=new Audio()
let playing
function stopVoice(){
 voice.pause()
 playing?.classList.remove('playing')
 playing=null
}
function pronounce(btn){
 stopVoice()
 playing=btn
 btn.classList.add('playing')
 voice.src='assets/voice/'+btn.dataset.word+'.wav'
 voice.play().catch(e=>{if(e.name!=='AbortError')stopVoice()})
}
voice.onended=stopVoice
function start(n){
stopVoice()
window.scrollTo(0,0);step=n;bag=[];code='';filter=n===200?11:n>=17?-1:n===16?types.length:n>=6&&tasks[n]?data[tasks[n][3][0]][1]:-1
let t=tasks[n]
$('mission').innerHTML=tasks.slice(0,17).concat([['自由购物']]).map(([a],i)=>`${i===11?'<div style="margin:10px 0 3px;color:#ffbb85">中国精选 · Китайская подборка</div>':''}<button class="${n===i?'on':''}" onclick="start(${i===17?tasks.length:i})">${done.has(i)?'✓ ':''}${a}</button>`).join('')+
`<select id="more" aria-label="Дополнительные заказы" onchange="if(this.value)start(+this.value)"><option value="" disabled ${n<17||!t?'selected':''}>Ещё 185 заказов · выбрать покупателя</option>${tasks.slice(17).map(([name,p,,ids,c],j)=>`<option value="${j+17}" ${n===j+17?'selected':''}>${done.has(j+17)?'✓ ':''}№${j+18} · ${name} · ${ids.map(k=>types[data[k][1]]).join(' + ')} · ${cities[c]} · ¥${p}</option>`).join('')}</select>`+
(t?`<h3>“${t[2]}请送到${cities[t[4]]}。我用${pay[t[5]]}付款。”</h3><span>预算 ¥${t[1]}　·　Собери заказ, уложись в бюджет и выбери доставку и оплату.</span>`:'<h3>自由购物</h3><span>Собери свой заказ и объясни выбор по-китайски.</span>')
$('search').value='';$('empty').hidden=true;$('words').innerHTML=[...new Set([...(n===200||n===201?desktopWords:focus[n-6]||[]),'旗舰款|qíjiàn kuǎn|флагманская модель',...dict,...extra,...focus.flat()])].map(s=>{let [a,b,c]=s.split('|');return `<span class="term"><button onclick="this.classList.toggle('open');this.lastChild.hidden=!this.lastChild.hidden">${a}<small hidden>${b} · ${c}</small></button><button class="listen" data-word="${a}" aria-label="Прослушать ${a}" title="Прослушать" onclick="pronounce(this)"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="currentColor" d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8q4 4 0 8M19 5q6 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></span>`}).join('')
draw()
}
function change(i,d){
if(d>0)bag.push(i);else bag.splice(bag.indexOf(i),1)
if(code&&sum()<offers[code][0])code=''
draw()
}
function draw(){
$('cards').innerHTML='<nav>'+['全部',...types,'中国精选'].map((x,i)=>`<button class="${filter===i-1?'on':''}" onclick="filter=${i-1};draw()">${x}</button>`).join('')+'</nav>'+data.map(([name,t,p,s],i)=>(filter===types.length?i<14||i>20:filter>=0&&filter!==t)?'':`<article role="button" tabindex="0" onclick="product(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();product(${i})}"><img src="${photo(i)}" alt="${name}"><small>${types[t]}${i>=14&&i<=20?'　<strong style="color:#b74300">中国精选</strong>':i>=9&&i<=13?'　<strong style="color:#b74300">旗舰款</strong>':''}</small><h2>${name}</h2>${specs(s)}<summary>¥${p}</summary></article>`).join('')
$('cart').innerHTML=`<h2>购物车　<small>${bag.length} 件</small></h2>`+([...new Set(bag)].map(i=>`<p>${data[i][0]}</p><div class="line">¥${data[i][2]}<div><button onclick="change(${i},-1)">−</button> ${bag.filter(j=>j===i).length} <button onclick="change(${i},1)">＋</button></div></div>`).join('')||'<p>Добавь товары из каталога</p>')+'<hr>'+Object.entries(offers).map(([k,[m,d]])=>`<div class="line"><b>${k}</b> 满 ${m} 元减 ${d} 元</div>`).join('')+`
<form><input aria-label="优惠码" placeholder="优惠码" value="${code}"><button>使用</button></form>
<div id="msg"></div><div class="line">合计 ¥${sum()}　− ¥${off()}<b>应付 ¥${sum()-off()}</b></div>
<button class="on" id="buy">去结算</button><footer>Один код на заказ. Цены и акции учебные. Модели с разных рынков. Частота обновления и время работы указаны до максимума.</footer>`
let form=document.querySelector('form')
form.onsubmit=e=>{
e.preventDefault()
let k=form.elements[0].value.trim().toUpperCase()
if(!Object.hasOwn(offers,k))return $('msg').textContent='Проверь код.'
if(sum()<offers[k][0])return $('msg').textContent='Код действует от ¥'+offers[k][0]
code=k;draw();$('msg').textContent='✓ '+code+'　−¥'+off()
}
$('buy').onclick=checkout
}
function checkout(){
$('next').hidden=false
let t=tasks[step],total=sum()-off()
if(!bag.length)return $('msg').textContent='Корзина пуста.'
const matches=t&&(step===4?bag.length===2&&bag.some(i=>data[i][1]===4)&&bag.some(i=>[7,12,23].includes(i)):step===5?bag.length===2&&bag.some(i=>data[i][1]===1)&&bag.some(i=>[7,12,23].includes(i)):step===11?bag.length===1&&[14,32].includes(bag[0]):[...bag].sort().join()===[...t[3]].sort().join())
if(t&&!matches)return $('msg').textContent='Сверь модели и количество с просьбой покупателя.'
if(t&&total>t[1])return $('msg').textContent='Слишком дорого. Подбери промокод.'
$('back').hidden=false;$('next').textContent='确认付款'
let options=(a,id)=>`<select id="${id}"><option value="">请选择</option>${a.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select>`
$('result').innerHTML=`<h2>确认订单</h2><p>Учебная покупка · Вымышленные адреса, без списания денег</p>
收货人　${t?.[0]||'小米'}　138 **** 2026
<h3>${t?'请送到'+cities[t[4]]+'。我用'+pay[t[5]]+'付款。':'请选择收货地址和支付方式。'}</h3>
收货地址　<small>shōuhuò dìzhǐ · адрес доставки</small>${options(addresses,'address')}
支付方式　<small>zhīfù fāngshì · способ оплаты</small>${options(['微信支付 · WeChat Pay','支付宝 · Alipay','银联 · UnionPay'],'method')}
<p>${bag.map(i=>data[i][0]).join(' + ')}</p>运费 ¥0　优惠 −¥${off()}　<b>应付 ¥${total}</b><p id="error"></p>`
modal.showModal()
$('next').onclick=()=>{
let a=$('address').value,m=$('method').value
if(!a||!m||t&&(a!=t[4]||m!=t[5]))return $('error').textContent='Проверь город доставки и способ оплаты.'
if(t)done.add(step)
$('back').hidden=true
$('result').innerHTML=`<h2>支付成功！　¥${total}</h2><p>${addresses[a]} · ${pay[m]} · Выполнено ${done.size}/${tasks.length}</p>
${bag.map(i=>data[i][0]).join(' + ')}
<h3>你为什么选这些商品？</h3>Объясни выбор и назови итоговую цену.
<details><summary>Подсказка</summary>${t?.[6]||'我喜欢这款。'} 我用${pay[m]}付了 ${total} 元，省了 ${off()} 元。${t?'还剩 '+(t[1]-total)+' 元。':''}</details><br>`
$('next').textContent=!t?'Ещё покупка':done.size===tasks.length?'Начать заново':'Следующий клиент'
$('next').onclick=()=>{modal.close();if(t&&done.size===tasks.length)done.clear();start(t?(Array.from({length:tasks.length},(_,j)=>(step+j+1)%tasks.length).find(i=>!done.has(i))??0):tasks.length)}
}
}
$('back').onclick=()=>modal.close()
$('reset').onclick=()=>{done.clear();start(0)}
start(0)











