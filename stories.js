// 事先查證、改寫好的車站故事。每行：類別|內容|來源網址。類別：老＝老故事、冷＝冷知識、文＝作者寫的句子（不是史料，沒有來源）
// 新增一站：先查至少兩種來源，每則只講一件事，一到兩句。進度記在 docs/車站故事進度.md
const STORY={},SKIND={老:'老故事',冷:'冷知識',文:'寫給你的'};
for(const b of `
#猴硐
老|先有猴子，才有貓。這裡的山洞以前住著猴群，所以叫「猴洞」。|https://se.wda.gov.tw/Keyword/Article/Details/393
老|「洞」為什麼變成「硐」？礦工怕坑裡進水，看到三點水就不安心。|https://danlantrail.necoast-nsa.gov.tw/Towns-Content.aspx?a=3263&l=1&cat=2862&listid=3256&fromCnt=0
老|1962 年，猴子改姓「侯」。等車站把牠變回猴子，已經是 2013 年底。|https://zh.wikipedia.org/wiki/猴硐車站
冷|貓村有個老名字叫「車頭頂」，意思是火車站的上面。|https://zh.wikipedia.org/wiki/猴硐貓村
冷|貓橋是一隻趴著的貓。耳朵在願景館那頭，尾巴在貓村這頭，從頭走到尾要 60 公尺。|https://www.ctee.com.tw/news/20250326701139-431401
冷|貓橋修了十個月，工人每天只能趁凌晨一點到四點、沒有火車的時候動工。|https://tw.news.yahoo.com/%E4%BF%AE%E7%B9%9510%E5%80%8B%E6%9C%88-%E7%8C%B4%E7%A1%90%E8%B2%93%E6%A9%8B%E9%87%8D%E6%96%B0%E9%96%8B%E6%94%BE-201000389.html
冷|貓橋剛開的時候，車站整天播一首歌，旋律裡藏著貓叫聲。|https://news.ltn.com.tw/news/life/paper/666398
冷|猴硐有過四大天王：大頭、黑鼻、流鼻涕、麒麟尾。聽名字就知道誰最帥。|https://www.ctee.com.tw/news/20120723700087-439901
老|黑鼻走後，大家替牠立了一座戴帽子的雕像，封為「永遠的列車長」。|https://www.ctee.com.tw/news/20120723700087-439901
冷|列車長的雕像後來失蹤了兩年。再被人認出來，是 2024 年，在臺中的新烏日車站。|https://www.cna.com.tw/news/ahel/202403040287.aspx
冷|臺中的通勤族捨不得把黑鼻還回來，說新烏日早就是牠的家了。|https://www.nownews.com/news/6377325
冷|貓也有自己的「貓公所」，專門照顧村裡貓咪的健康。|https://udn.com/news/story/7323/7833238
冷|以前在這裡搭車，得先爬上二樓才買得到票。|https://zh.wikipedia.org/wiki/猴硐車站
冷|覺得車站眼熟嗎？《流氓教授》有一部分就是在這裡拍的。|https://zh.wikipedia.org/wiki/猴硐車站
冷|當年整個臺灣，只有這裡有選炭機。兩台一起動，一天能挑五百噸煤。|https://www.nlpi.edu.tw/JournalDetailC003313.aspx?Cond=96edf023-78c9-4419-8a42-9da528beb488
冷|坑裡超過 35 度，一個礦工一天要灌掉五公升的水。|https://ourisland.pts.org.tw/content/279
冷|撐住坑道的不是鋼筋，是一根一根的相思木。|https://www.peopo.org/news/419065
冷|礦工也跳國標舞，學費還是公司出的。|https://speakerdeck.com/memozine/cong-hou-tong-kuang-gong-sheng-ming-ji-yi-tan-di-di-hei-an-shi-jie
老|下工先去澡堂。瑞三本礦光是洗澡水，一天就要燒十幾噸。|https://speakerdeck.com/memozine/cong-hou-tong-kuang-gong-sheng-ming-ji-yi-tan-di-di-hei-an-shi-jie
老|每個礦工都有一塊工作牌。傍晚牌子沒人領，就有人要進坑去找了。|https://vocus.cc/article/665e9334fd8978000148f44b
老|坑口有尊「寄命土地公」。礦工說，進去以後命歸祂管，走出來才算自己的。|https://tw.news.yahoo.com/%E4%B8%AD%E8%8F%AF%E5%89%AF%E5%88%8A-%E9%BB%91%E6%9A%97%E4%B8%AD%E5%89%8D%E8%A1%8C%E7%9A%84%E5%8A%9B%E9%87%8F-%E8%A8%98%E7%8C%B4%E7%A1%90%E7%A4%A6%E5%B7%A5%E4%BA%A4%E7%B9%94%E7%9A%84%E8%A1%80%E6%B7%9A%E8%88%87%E8%BE%9B%E9%85%B8-160112153.html
老|這裡有過女礦工。有一位 19 歲下坑，一做 18 年，連快生了都還在裡面。|https://www.storm.mg/article/3848094?page=1
老|瑞三的礦坑 1990 年熄燈。人慢慢搬走，貓留了下來。|https://ourisland.pts.org.tw/content/279
冷|山上有塊「金字碑」，據說當年的字真的貼滿金箔。|https://mm5355.pixnet.net/blog/posts/7122206748
冷|人稱臺灣最早的環保公告，也在這條古道上，1851 年就立了。|https://tw.news.yahoo.com/%E6%B7%A1%E8%98%AD%E5%8F%A4%E9%81%93%E5%8C%97%E8%B7%AF-%E9%87%91%E5%AD%97%E7%A2%91%E5%8F%A4%E9%81%93-%E9%81%BA%E8%B7%A1%E6%8E%A2%E8%A8%AA-%E5%8D%B0%E8%AD%89%E6%AD%B7%E5%8F%B2-131052224.html
老|導演吳念真的老家，就在附近已經消失的大粗坑聚落。|https://mypaper.pchome.com.tw/wymeng/post/1323076251
文|從前，人們在黑暗裡找光。現在，貓在光裡睡覺。
文|煤挖完了，火車還是每天來，像是怕這裡寂寞。
文|你不用找貓。坐下來，牠覺得你可以了，就會過來。
#十分
老|「十分」不是一百分的意思。有人說是十戶人家來開墾，也有人說是十口煮樟腦的灶。|https://grinews.com/news/%E5%B1%B1%E5%9F%8E%E7%85%A4%E9%84%89%EF%BC%9A%E5%8D%81%E5%88%86%E5%A4%A9%E7%87%88%E8%88%87%E5%B9%B3%E6%BA%AA%E9%90%B5%E8%B7%AF/
老|這裡的舊名叫「十分寮」。「寮」是簡單搭起來的小屋子。|https://snowhy.tw/shihfen-old-street/
冷|車站的名字到 1962 年才拿掉「寮」字，變成現在的兩個字。|https://hwsln.pixnet.net/blog/posts/5050977613-%E6%99%B4%E9%9B%A8%E5%8D%81%E5%88%86%E5%AF%AE%EF%BC%9A%E5%8D%81%E5%88%86%E8%BB%8A%E7%AB%99%E3%80%81%E5%8D%81%E5%88%86%E8%80%81%E8%A1%97%E3%80%81%E9%9D%9C%E5%AE%89%E5%90%8A%E6%A9%8B
老|平溪線 1921 年蓋好的時候，是煤礦公司自己的鐵路，專門運煤。|https://tungbin.pixnet.net/blog/post/456743960
老|1929 年政府把鐵路買下來，這裡才成了正式的車站。|https://hwsln.pixnet.net/blog/posts/5050977613-%E6%99%B4%E9%9B%A8%E5%8D%81%E5%88%86%E5%AF%AE%EF%BC%9A%E5%8D%81%E5%88%86%E8%BB%8A%E7%AB%99%E3%80%81%E5%8D%81%E5%88%86%E8%80%81%E8%A1%97%E3%80%81%E9%9D%9C%E5%AE%89%E5%90%8A%E6%A9%8B
冷|平溪線只有一條軌道，兩班車要錯身，就得約在十分。|https://zh.wikipedia.org/wiki/十分車站
老|從前兩邊的司機會在這裡交換通行證。沒拿到那張證，誰都不能往前開。|https://findlifevalue.blogspot.com/2013/07/ten-perfect.html
老|天燈最早不是拿來許願的。土匪走了，守村的人放燈，告訴躲在山裡的家人可以回來了。|https://www.cw.com.tw/index.php/article/5116430
冷|所以在老一輩口中，天燈叫「平安燈」。|https://www.cw.com.tw/index.php/article/5116430
老|據說大家平安回家那天，剛好是元宵節。後來每年元宵，這裡都放天燈。|https://zh.wikipedia.org/wiki/平溪區
冷|過年有句話叫「南蜂炮，北天燈」。南邊說的是臺南鹽水，北邊說的就是這裡。|https://www.cw.com.tw/index.php/article/5116430
老|車站旁的靜安吊橋 1947 年蓋好，那時候過橋的是煤，不是遊客。|https://findlifevalue.blogspot.com/2013/07/ten-perfect.html
冷|靜安吊橋長 128 公尺，走過去就從十分里到了南山里。|https://blog.xuite.net/akao_chen/mntnsea/67856897
冷|十分瀑布的岩層，是往水流的反方向斜的。尼加拉瀑布也是這樣。|https://today.line.me/tw/v2/article/2aPjlX
冷|十分瀑布寬約 40 公尺，落差約 20 公尺。比起一條水，更像一面簾子。|https://today.line.me/tw/v2/article/2aPjlX
冷|以前看十分瀑布要買票，因為那是私人的地。|https://taiwantour.net/new-north-trip/
冷|附近還有個「眼鏡洞瀑布」。兩個大岩洞並排，像有人把眼鏡忘在山裡。|https://www.cw.com.tw/index.php/article/5116430
冷|附近煤礦的小電車只有一個圓窗。1991 年，日本鐵道迷替它取名「獨眼小僧」，是一種獨眼小妖怪。|https://vocus.cc/article/6b03f659fd897800013dc376
老|當年女生不能下坑挖煤，地面上的小電車卻是她們在開。|https://vocus.cc/article/6b03f659fd897800013dc376
冷|臺鐵還在跑蒸汽火車的年代，這裡的煤礦已經用電車頭拉煤了。|https://travel.ettoday.net/article/2225770.htm
冷|獨眼小僧現在改吃電池，轉動它的還是當年的老馬達。|https://vocus.cc/article/6b03f659fd897800013dc376
冷|據說有日本人專程飛來拍獨眼小僧，拍完就直接飛回去。|https://travel.ettoday.net/article/2225770.htm
冷|侯孝賢《戀戀風塵》的電影海報，拍的就是十分車站前面。|https://snowhy.tw/shihfen-old-street/
老|新平溪煤礦 1965 年開坑，1997 年才封坑。算起來，沒有你想的那麼久。|https://newtaipei.travel/zh-tw/attractions/detail/402694
文|願望太重的話，先放一半上去就好。
文|火車來了，大家退後一步。火車走了，街又合起來。
文|天燈飛遠以後，像一顆走得很慢的星星。
文|在這裡等車不無聊。等著等著，就有別人的心願從頭上飛過去。
#池上
老|池上的「池」是大坡池。村子在池的上方，所以叫池上。|https://zh.wikipedia.org/wiki/池上鄉
老|更早以前，這裡叫「新開園」，意思是剛開好的田。|https://zh.wikipedia.org/wiki/池上鄉
冷|阿美語叫這裡 Fanaw。|https://zh.wikivoyage.org/wiki/池上
老|池上車站的生日是 1924 年 9 月 1 日。|https://zh.wikipedia.org/wiki/池上車站_(臺灣)
老|池上飯包的祖先不是飯，是番薯餅。1940 年，一對夫妻開始在月台上賣。|https://zh.wikipedia.org/wiki/池上飯包
老|番薯餅後來換成飯糰，外面包的是月桃葉。|https://zh.wikipedia.org/wiki/池上飯包
老|賣飯糰那家的兒子在車站上班，爸媽就乾脆把飯糰帶上火車賣。|https://zh.wikipedia.org/wiki/池上飯包
冷|早年一份飯包賣一塊半，裡面有滷肉、豬肝，還有一小塊炸蝦餅。|https://zh.wikipedia.org/wiki/池上飯包
冷|大家熟悉的木片飯盒，是 1962 年才換上的。|https://zh.wikipedia.org/wiki/池上飯包
冷|蒸汽火車的年代，從花蓮坐到池上要七個小時。難怪會餓。|https://unirice.pixnet.net/blog/post/121009049
冷|飯包現在到處都買得到，池上站的月台反而不賣了。|https://zh.wikipedia.org/wiki/池上飯包
老|那片沒有電線桿的稻田，2003 年其實立過四根。村民不肯，後來拆掉了。|https://www.cw.com.tw/article/5077000
冷|田裡沒有電，就裝不了抽水馬達。整片稻子喝的水，都是順著水渠自己流過來的。|https://www.verse.com.tw/article/my-town-chishang-fanaw
冷|天堂路原本有路燈。一百多戶農家一起簽名拆掉，讓稻子晚上好好睡覺。|https://topic.udn.com/event/20181210
冷|那片看不到電線桿的田有 175 公頃，可以放進兩百多個足球場。|https://www.verse.com.tw/article/my-town-chishang-fanaw
冷|「池上米」是臺灣第一個拿地名當認證標章的米。|https://www.cw.com.tw/article/5077000
冷|2004 年起，池上米連續三年拿下全國冠軍。|https://www.cw.com.tw/article/5077000
老|大坡池不是人挖的。地底的斷層動了一下，地陷下去，就有了湖。|https://zh.wikipedia.org/wiki/池上鄉
冷|大坡池原本有 100 公頃，現在剩 28 公頃。少掉的湖，很多變成了田。|https://zh.wikipedia.org/wiki/池上鄉
老|1992 年，湖裡蓋了三座人工島，湖面小了一半。十年後大家改變主意，開始把湖還給湖。|https://www.cw.com.tw/article/5077000
冷|池上有條水溝比田還高，叫「浮圳」，最高的地方將近六公尺。|http://shuchuananan123.blogspot.com/2015/07/blog-post_3.html
老|浮圳還有個名字叫「盛土圳」，說的是大家用雙手捧土，一起把它堆出來。|http://shuchuananan123.blogspot.com/2015/07/blog-post_3.html
冷|穀倉藝術館是一間六十年的老穀倉。以前裝米，現在裝畫。|https://topic.udn.com/event/20181210
老|2009 年秋天，有人在稻浪中間彈鋼琴。後來每年秋天，田裡都有一場表演。|https://www.cw.com.tw/article/5077000
文|稻子長得很慢。沒關係，這裡的人也不趕。
文|風走過稻田的時候，你會看見風。
文|把飯吃乾淨，就算跟這片田打過招呼了。
文|忘了帶傘也沒關係，雲在這裡都走得很低，像要跟你一起走。
#車埕
老|「車埕」就是停車場。以前這裡停滿運糖的台車，大家用臺語叫它「車場」，叫久了就成了車埕。|https://travel.yam.com/article/120589
老|在台車之前，來這裡的是牛車，所以更早的名字叫「牛車寮」。|https://angela51.com/2009-04-03-48/
冷|這裡以前叫「外車埕」，1961 年才把「外」字拿掉。|https://zh.wikivoyage.org/wiki/車埕
老|1912 年，糖廠從埔里鋪了一條小鐵路過來。運的是糖，順便也載人。|https://angela51.com/2009-04-03-48/
老|集集線不是為了看風景蓋的。當年要蓋日月潭的發電廠，機器得有火車運進來。|https://angela51.com/2009-04-03-48/
冷|集集線全長 29.7 公里，是臺鐵最長的支線。你現在站在它的盡頭。|https://travel.yam.com/article/120589
冷|進車埕之前，火車要先鑽過第五座隧道。黑一下，整座山谷就亮起來。|https://travel.yam.com/article/120589
冷|因為再過去就沒有鐵路了，有人叫它「最後的火車站」。|https://zh.wikivoyage.org/wiki/車埕
老|這座木頭車站是九二一地震以後重蓋的。原本那一棟，是水泥的。|https://iting0818.pixnet.net/blog/post/104994244-%E3%80%90%E6%B0%B4%E9%87%8C%E8%BB%8A%E5%9F%95%E3%80%91%E9%9B%86%E9%9B%86%E6%94%AF%E7%B7%9A%E4%B8%8A%E7%9A%84%E7%A7%98%E5%AF%86%E8%8A%B1%E5%9C%92
老|1960 年，木材商人孫海看中這裡有火車，把鋸木廠開在鐵路旁邊。|https://www.mobile01.com/topicdetail.php?f=198&t=6710494
冷|木材廠叫「振昌」，幾乎全村都在那裡上班，所以車埕也叫過「振昌村」。|https://www.tcscre.org/post/%E4%B8%89%E5%8D%81%E6%9C%89%E6%96%B0%E5%B0%88%E8%A8%AA-%E6%9E%97%E7%8F%AD%E9%81%93%E8%A1%8C%E9%8A%B7%E7%B8%BD%E7%9B%A3-%E5%AD%AB%E5%98%89%E7%92%90
冷|據木材廠的後代說，日本明治神宮鳥居的木頭，也是從車埕運出去的。|https://www.tcscre.org/post/%E4%B8%89%E5%8D%81%E6%9C%89%E6%96%B0%E5%B0%88%E8%A8%AA-%E6%9E%97%E7%8F%AD%E9%81%93%E8%A1%8C%E9%8A%B7%E7%B8%BD%E7%9B%A3-%E5%AD%AB%E5%98%89%E7%92%90
冷|最熱鬧的時候，這座山谷有兩千多人來上班，車埕和水里被叫做「小臺北」。|https://www.taiwan.net.tw/m1.aspx?id=a12-00304&sno=0001114
冷|車站旁的池子是給木頭泡澡的。泡著水，木頭才不會乾裂。|https://travel.udn.com/travel/story/7207/9768237
冷|池邊那座大吊車叫「天車」，專門把木頭從水裡撈起來。|https://kenfoto.pixnet.net/blog/posts/9117317101
老|1985 年，山上的樹不再砍了，車埕的鋸子也跟著安靜下來。|https://www.mobile01.com/topicdetail.php?f=198&t=6710494
冷|泡木頭的池子退休以後，改種了落羽松，繞著走一圈剛剛好。|https://travel.udn.com/travel/story/7207/9768237
冷|車埕國小 2015 年放了最後一次學。現在教室還在，改教大家認識火車。|https://vocus.cc/article/69b6aa95fd89780001dd474b
老|學校的禮堂，當年木材廠老闆也出錢幫忙蓋。|https://vocus.cc/article/69b6aa95fd89780001dd474b
冷|這裡連鐵路便當都用小木桶裝。|https://zh.wikivoyage.org/wiki/車埕
冷|抬頭看，村子上方那面牆是明潭水庫的大壩。|https://zh.wikivoyage.org/wiki/車埕
冷|水庫裡的水，是從日月潭沖下來發完電，再留在這裡的。|https://zh.wikivoyage.org/wiki/車埕
文|終點站的好處是，不用怕坐過頭。
文|木頭在水裡睡著了，池子替它記得森林的樣子。
文|火車到這裡就不走了。你也可以。
文|山把村子圍成一個碗，裝滿了安靜。
`.split('\n#').slice(1)){const L=b.trim().split('\n');STORY[L[0]]=L.slice(1).map(r=>{const[k,t,u]=r.split('|');return{k:SKIND[k],t,u:u?encodeURI(decodeURI(u)):''}})}
