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
#臺南
老|車站二樓以前是旅館。1936 年開的「鐵道飯店」，下了火車，上樓就能睡。|https://www.cna.com.tw/news/ahel/202101150233.aspx
冷|那間旅館只有 9 間房，卻是當年臺南最體面的飯店。|https://www.cna.com.tw/news/ahel/202101150233.aspx
冷|1936 年的客房就有彈簧床、檯燈、電話，還有呼叫服務生的鈴。|https://www.taisounds.com/news/content/132/42594
冷|鐵道飯店的廚房，當年就有冷藏食物的設備。|https://zh.wikipedia.org/wiki/臺南鐵路飯店
老|旅館 1965 年先打烊，樓上的餐廳撐到 1986 年。之後，二樓就安靜了很久。|https://www.newton.com.tw/wiki/%E5%8F%B0%E5%8D%97%E8%BB%8A%E7%AB%99
老|現在的站房是第二代。第一代 1900 年開張，是一棟木造的洋風小站。|https://www.newton.com.tw/wiki/%E5%8F%B0%E5%8D%97%E8%BB%8A%E7%AB%99
冷|臺南是臺鐵路線上最西邊的車站。|https://zh.wikipedia.org/wiki/臺南車站
冷|抬頭看月台的雨棚，骨架是用鐵軌做的。|https://tcmb.culture.tw/zh-tw/detail?indexCode=BOCH_CountryCulture_11&id=19981218000001
老|戰爭時車站被炸壞過，後來修好，一直用到今天。|https://zh.wikipedia.org/wiki/臺南車站
冷|車站左邊有個特別的玄關，是給貴賓走的，樓梯直接通到二樓。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E5%8D%97%E7%81%AB%E8%BB%8A%E7%AB%99%E7%AE%97%E5%93%AA%E4%B8%80%E5%8D%80%EF%BC%9F/
冷|國泰人壽標誌上的那棵大樹是真的，就長在車站後面的成功大學裡。|https://zh.wikipedia.org/wiki/國泰大榕
老|那棵大榕樹是 1923 年種下的，種的人是當時還是太子的日本昭和天皇。|https://www.cna.com.tw/news/ahel/202304230060.aspx
老|大榕樹 1994 年生過一場重病。有人捐了一百萬，只用利息慢慢照顧它。|https://www.cna.com.tw/news/ahel/202304230060.aspx
冷|成大的榕園以前是軍營的操場。現在，大家在上面野餐、打瞌睡。|https://zh.wikipedia.org/wiki/國立成功大學榕園
老|臺南公園 1917 年開門，剛開始還兼作熱帶樹木的實驗林。|https://deh.csie.ncku.edu.tw/poi_detail/37066
冷|公園裡的池子叫「燕潭」，因為以前常有燕子貼著水面飛。|https://www.businesstoday.com.tw/article/category/154685/post/201812280010/%E5%86%8D%E9%80%A0%E8%A8%88%E7%95%AB%E8%AE%93%E5%B8%82%E6%B0%91%E7%B9%BC%E7%BA%8C%E5%9B%A0%E5%AE%83%E8%80%8C%E6%A8%82%E6%B4%BB%E3%80%80%E5%8F%B0%E5%8D%97%E5%85%AC%E5%9C%92%20%E6%AD%A1%E6%85%B6%E7%99%BE%E6%AD%B2%E7%94%9F%E6%97%A5
冷|公園池邊那座清朝石坊會搬家。它原本在市中心，為了開馬路才移過來。|https://donghong.info/blog/?p=4428
冷|公園裡有兩棵超過百歲的雨豆樹，公園開幕那天，它們就在了。|https://spwcdfrmrschg.pixnet.net/blog/posts/11407001541
冷|車站不遠的知事官邸，當地人叫它「時鐘樓」。|https://dingeat.com/mrlc/
文|府城的巷子都不直，像是怕你太快走完。
文|在臺南，不用問哪家最好吃。問自己想先吃哪一家就好。
文|老車站什麼都見過，所以誰遲到，它都不說話。
文|二樓的窗還朝著廣場。也許它一直在等下一位住客。
#礁溪
老|「礁」在臺語裡是「乾」的意思。溫泉這麼有名的地方，名字卻是「乾掉的溪」。|https://taiwanhotspring.net/Introduction-Area.aspx?a=150&l=1&listid=50&fromCnt=0
老|更早的名字叫「湯圍」，意思是圍著熱湯住下來的村子。|https://taiwanhotspring.net/Introduction-Area.aspx?a=150&l=1&listid=50&fromCnt=0
冷|溫泉大多藏在山裡，礁溪的卻直接從平地冒出來。|https://www.storm.mg/lifestyle/11191610
冷|這裡的熱水，來自地下五百多公尺深的岩石裂縫。|https://www.storm.mg/lifestyle/11191610
冷|源頭的溫泉大約 65 度，跟剛泡好放了一下的茶差不多燙。|https://www.storm.mg/lifestyle/11191610
冷|在地人叫那條溫泉溝「燒水溝」。冬天溝面冒著白煙，整條街像在蒸包子。|https://www.newton.com.tw/wiki/礁溪鄉
冷|這裡的溫泉沒有臭蛋味，顏色是透明的，洗完皮膚滑滑的。|https://taiwanhotspring.net/Introduction-Area.aspx?a=150&l=1&listid=50&fromCnt=0
冷|從車站走路八分鐘，就有不用錢的泡腳池。|https://www.storm.mg/lifestyle/11191610
老|礁溪車站 1919 年就有了。原本是木造的，1967 年才換成現在這棟。|https://bronto0809.pixnet.net/blog/posts/13124896806
冷|車站門口的屋簷特別長。宜蘭愛下雨，有它在，接送的人不會淋濕。|https://bronto0809.pixnet.net/blog/posts/13124896806
老|日治時期，礁溪先後開了樂園、圓山、西山三家溫泉旅館，這裡才慢慢紅起來。|https://jiaosi.e-land.gov.tw/cp.aspx?n=D550769E56600F0D&s=B9AA8B48AE218D8F
冷|這裡的空心菜是泡溫泉長大的，莖粗葉大，炒完還是綠的。|https://jiaosi.e-land.gov.tw/cp.aspx?n=D550769E56600F0D&s=B9AA8B48AE218D8F
冷|溫泉空心菜種一次，一年可以割五到八次。|https://jiaosi.e-land.gov.tw/cp.aspx?n=D550769E56600F0D&s=B9AA8B48AE218D8F
冷|五峰旗瀑布後面站著五座尖尖的山，遠遠看像五面三角旗。|https://www.ctee.com.tw/news/20121015700092-439901
冷|五峰旗瀑布有三層，加起來大約一百公尺高。|https://www.sttemple.org/index/index-08-3.htm
老|跑馬古道以前叫「木馬路」。木馬不是玩具，是拿來拖木頭的木架。|https://www.businesstoday.com.tw/article/category/183030/post/202110040059/溫泉之鄉裡的清幽仙境，和淡蘭古道最完美的結合：礁溪跑馬古道
老|協天廟拜的是關公。漳州來的人習慣叫祂「協天大帝」。|https://jiaosi.e-land.gov.tw/cp.aspx?n=D550769E56600F0D&s=B9AA8B48AE218D8F
冷|協天廟裡有一尊「蠶絲關公」，據說全臺灣只有這一尊。|https://scenic.goilan.tw/jiaoxi.php
老|傳說劉明燈的士兵在廟後折樹枝煮飯，結果全病倒了。他向關公賠不是，大家才好起來。|https://apextraveller.com/%e7%a4%81%e6%ba%aa-%e5%8d%94%e5%a4%a9%e5%bb%9f-%e8%88%8a%e6%88%b2%e5%8f%b0%e5%9f%ba%e5%ba%a7%e9%81%ba%e6%a7%8b/
冷|附近二龍村的龍舟賽不是為了屈原，是從噶瑪蘭人的儀式傳下來的。|https://www.sttemple.org/index/index-08-3.htm
文|把腳放進熱水裡，今天走過的路就原諒你了。
文|下雨天最適合來。反正都要濕，不如濕得舒服一點。
文|溫泉在地底走了好久，才剛好遇見你的腳。
文|泡完湯先別急著走，讓風幫你把頭髮吹乾。
#內灣
老|油羅溪在這裡轉了個彎，像一彎新月把村子抱住，所以叫「內灣」。|https://memory.culture.tw/Story/Detail?Id=1749&IndexCode=member_story
老|內灣線 1951 年 9 月 11 日通車，月台上立著一塊紀念碑。|https://vocus.cc/article/60f22a94fd897800015f5edd
老|這條鐵路 1944 年就動工了，中間遇上戰爭停下來，前後花了七年才開到內灣。|https://www.easycamp.com.tw/viewpoint/viewpoint_info/C1_315081200H_000563
冷|內灣的小火車載過木頭、煤、石灰石、水泥，連玻璃都載過。最後才輪到遊客。|https://www.easycamp.com.tw/viewpoint/viewpoint_info/C1_315081200H_000563
冷|山裡還熱鬧的年代，入夜後燈火通明，大家叫這裡「小上海」。|https://bookmarktrip.com/hsinchu-travel/hengshan-neiwan-oldstreet/
老|內灣戲院的地，原本是堆木頭的。後來才蓋成戲院，演歌仔戲，也放電影。|https://hwsln.pixnet.net/blog/posts/5050977711
冷|戲院開張那時，整個內灣才一千五百多人。山裡的工人撐起了一座戲院。|https://tungbin.pixnet.net/blog/post/453740948
冷|電影《多桑》來內灣戲院取過景。|https://vocus.cc/article/60f22a94fd897800015f5edd
老|礦坑沒落以後，戲院 1981 年熄燈，空了快二十年，才又有人推開門。|https://vocus.cc/article/60f22a94fd897800015f5edd
冷|車站牆上那位大嬸是「大嬸婆」，漫畫家劉興欽畫的。他就是橫山人。|https://blog.xuite.net/maomi/Food01/66137564
冷|劉興欽不只畫漫畫，還是個發明家。|https://blog.xuite.net/maomi/Food01/66137564
老|村子沒落以後，大嬸婆和阿三哥從漫畫裡走出來，幫內灣把人找回來。|https://blog.xuite.net/maomi/Food01/66137564
冷|鐵軌旁有個火車用的磅秤。以前的木頭和煤，要先秤過才能出山。|https://hwsln.pixnet.net/blog/post/50977711
老|從前要進尖石的山，得先辦入山證。大家在這裡等一晚，街上就開滿了旅館。|https://hwsln.pixnet.net/blog/post/50977711
冷|車站上方那間日式老房子是派出所，1938 年蓋的。|https://www.tonyhuang39.com/tony0336.html
冷|派出所前有櫻花，也有一棵老桂花。這大概是最香的派出所。|https://www.epochtimes.com/b5/9/12/16/n2756222.htm
冷|內灣吊橋長 147 公尺，橋墩就站在溪中間。|https://tungbin.pixnet.net/blog/post/453740948
冷|野薑花的花瓣像白蝴蝶。這裡的粽子，就是用它的葉子包的。|https://www.epochtimes.com/b5/9/12/16/n2756222.htm
老|以前買調味料要走到竹東，來回一整天。客家媽媽就挖野薑花的根，醃來調味。|https://page.line.me/dwj3170t
冷|老房子的屋頂上有小小的「蝴蝶氣窗」，車站也有，讓熱氣自己飛出去。|https://bookmarktrip.com/hsinchu-travel/hengshan-neiwan-oldstreet/
文|小火車開得慢，是因為山路值得慢慢看。
文|吊橋晃一下，心事就掉一點進溪裡。
文|終點站的月台，適合把外套脫下來，把時間也脫下來。
#福隆
老|福隆便當一開始是賣給火車上的人吃的。1950 年代晚期，月台上就有人叫賣。|https://zh.wikipedia.org/wiki/福隆便當
冷|自強號停福隆大約只有一分鐘。掏錢、找錢、遞便當，都得在這一分鐘裡完成。|http://www.epochtimes.com.tw/103/3095.htm
冷|以前的車窗打得開，便當是從窗戶遞進去的。|https://travel.ettoday.net/article/1586528.htm
老|也有人說，便當最早是替釣客準備的。湯麵不能帶去海邊，飯菜裝盒就可以。|https://uptogo.com.tw/%E7%BE%8E%E9%A3%9F/%E7%A6%8F%E9%9A%86%E4%BE%BF%E7%95%B6%E7%82%BA%E4%BB%80%E9%BA%BC%E6%9C%89%E5%90%8D%EF%BC%9F/
老|2016 年底，月台上的叫賣聲停了。想吃，要自己走出車站買。|https://zh.wikipedia.org/wiki/福隆便當
冷|最熱鬧的年代，福隆一天可以賣掉兩三千個便當。|https://uptogo.com.tw/%E7%BE%8E%E9%A3%9F/%E9%A3%9F%E5%93%81/%E7%A6%8F%E9%9A%86%E4%BE%BF%E7%95%B6%E7%82%BA%E4%BD%95%E6%9C%89%E5%90%8D%EF%BC%9F/
老|福隆古時候叫「挖子澳」。「挖子」是臺語「轉彎」的意思，說的是海岸線。|https://ivynimay.blogspot.com/2011/05/1000521.html
冷|福隆的沙子是金色的，它們從雙溪河上游一路漂下來，大多是石英。|https://www.e-info.org.tw/node/92086
冷|這裡的沙會旅行。夏天的風把它們推出去，冬天的風又把它們送回來。|https://www.peopo.org/news/816190
冷|沙灘前面是海，後面是河。同一片沙，一腳鹹水，一腳淡水。|https://www.necoast-nsa.gov.tw/Attraction-Content.aspx?a=193&l=1
冷|通往沙灘的那座彎橋，名字叫「彩虹橋」。|https://www.necoast-nsa.gov.tw/Attraction-Content.aspx?a=193&l=1
冷|福隆的沙又細又黏，加點水就站得住，所以全世界的沙雕師都來這裡。|https://zh.wikivoyage.org/wiki/福隆
老|海水浴場 1926 年就開了，那時候叫「澳底海水浴場」。|https://ivynimay.blogspot.com/2011/05/1000521.html
老|舊草嶺隧道 1924 年通車，是當時東南亞最長的鐵路隧道。|https://zh.wikipedia.org/wiki/舊草嶺隧道
冷|舊草嶺隧道長 2167 公尺，騎腳踏車大約二十分鐘，走到一半就從新北到了宜蘭。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00050
冷|〈丟丟銅仔〉唱的那個火車山洞，據說就是舊草嶺隧道。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00050
冷|隧道兩頭寫的字不一樣。福隆這邊是「制天險」，很兇；石城那邊是「白雲飛處」，很溫柔。|https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=569841
老|隧道 1985 年退休，2008 年又上班了。這次不載火車，改載腳踏車。|https://zh.wikipedia.org/wiki/舊草嶺隧道
冷|騎在舊隧道裡，有時會聽到轟隆隆的聲音，那是隔壁新隧道的火車經過。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00050
文|便當要在火車上打開才完整。少了窗外的海，味道就差一點。
文|穿過很長的黑，海會突然在前面等你。
文|鞋子裡的沙不用倒乾淨，回家還能想起今天。
文|堆一座沙堡吧。不用留很久，浪也想玩。
#彰化
老|彰化的古名叫「半線」，來自住在這裡的原住民部落「半線社」，不是走到一半的意思。|https://www.chinatimes.com/realtimenews/20261215002963-260405
老|1723 年設縣以後，這裡才改叫「彰化」。|https://www.chinatimes.com/realtimenews/20261215002963-260405
冷|彰化是山線和海線會合的地方。兩條路分開走了一大段，在這裡又碰頭。|https://www.hucc-coop.tw/monthly/MONTHLY119/22255
冷|火車頭也有旅館。跑累的火車頭會開進扇形車庫休息，一共有 12 個房間。|https://cmeyy.tw/blog/post/286360178
老|扇形車庫 1922 年剛蓋好時只有 6 個房間，1933 年才加到 12 個。|https://biaolazylife.tw/roundhouse/
冷|臺灣以前有六座扇形車庫，其他五座都拆了，只剩彰化這一座。|https://www.taiwan-panorama.com/Articles/Details?Guid=c106f22e-e4a3-459e-a6af-d740f7a1b94f
老|1990 年代，這座車庫也差點被拆。是鐵道迷和當地人一起把它留下來的。|https://travel.line.me/article/T1irmb3css
冷|蒸汽火車頭只習慣往前開，所以需要一個大轉盤，幫它轉身。|https://snowhy.tw/changhuastation/
冷|以前那個大轉盤是用人推的，要四個人一起出力。|https://bookmarktrip.com/changhua-travel/city-roundhouse-station/
冷|從空中看，扇形車庫像一片切好的鳳梨。|https://www.taiwan-panorama.com/Articles/Details?Guid=c106f22e-e4a3-459e-a6af-d740f7a1b94f
冷|車庫屋頂那一排煙囪，是給蒸汽火車頭吐煙用的。|https://snowhy.tw/changhuastation/
冷|車庫裡最老的住客是 CK101，1917 年出生，鐵道迷叫它「黑頭仔」。|https://cmeyy.tw/blog/post/286360178
冷|「貓鼠麵」沒有貓也沒有老鼠。老闆個子小、動作快，綽號叫老鼠，臺語唸起來就像「貓鼠」。|https://web.ntnu.edu.tw/~499902091/Chunghua.html
老|有一說，肉圓是水災時做出來的。有人把地瓜磨成粉，揉成粿，蒸給災民吃。|https://www.hucc-coop.tw/monthly/MONTHLY119/22255
冷|彰化人吃控肉飯不分時間，早餐、午餐、晚餐、消夜都找得到。|https://taiwan.net.tw/m1.aspx?keystring=&page=2&sno=0042291&uid=35
冷|控肉上插的那根竹籤不是裝飾，是怕滷到一半，皮和肉走散了。|https://taiwan.net.tw/m1.aspx?keystring=&page=2&sno=0042291&uid=35
老|八卦山大佛 1961 年落成，坐在山上看著彰化平原，已經六十幾年了。|https://bookmarktrip.com/changhua-travel/city-buddha-landscape/
老|八卦山以前叫「寮望山」，是登高望遠的地方。|https://bookmarktrip.com/changhua-travel/city-buddha-landscape/
冷|八卦山上有條「溫泉路」。以前，這裡真的泡得到溫泉。|https://zh.wikivoyage.org/wiki/彰化
文|火車頭也需要一張床。休息不是偷懶，是為了明天再出發。
文|大佛看了那麼多年夕陽，還是每天都看。
文|肉圓燙嘴的時候，就是最好吃的時候。
文|山線和海線在這裡重逢。有些人也是，繞遠一點，還是會遇到。
#左營
老|左營站最早不叫左營。1900 年開張時叫「舊城」，因為旁邊就是一座老城。|https://zh.wikipedia.org/wiki/左營車站_(臺鐵)
老|1949 年，車站才改名叫「左營」。|https://zh.wikipedia.org/wiki/左營車站_(臺鐵)
冷|左營站當過一等大站。高鐵旁的「新左營」開張後，它一口氣降成簡易站。|https://bronto0809.pixnet.net/blog/post/348234872
冷|別搞混了：高鐵在「新左營」，蓮池潭和老城這邊的才是「左營」。|https://blog.udn.com/Kevin218/171703168
冷|2018 年，左營站搬到地下去了。|https://zh.wikipedia.org/wiki/左營車站_(臺鐵)
老|「左營」這名字跟軍隊有關。一說是鄭成功時代，左路的軍營設在這裡。|https://bronto0809.pixnet.net/blog/post/348234872
老|這座城本來是鳳山縣的縣城。後來縣城搬去現在的鳳山，它就成了「舊城」。|https://bronto0809.pixnet.net/blog/post/348234872
冷|舊城的城門是用咾咕石砌的。那是海裡的珊瑚，變成了牆。|https://www.linego.me/news/7133
老|現在看到的石頭城，是 1825 年蓋的。|https://www.linego.me/news/7133
冷|北門的門口站著兩尊門神，直接塑在城牆上。臺灣的老城牆裡，只有這裡看得到。|https://khh.travel/zh-tw/travel/tour/140/
冷|北門又叫「拱辰門」，說的是北極星。東門叫「鳳儀門」，盼著鳳凰飛來。|https://khh.travel/zh-tw/travel/tour/140/
冷|走龍虎塔有規矩：從龍的嘴巴進去，從老虎的嘴巴出來。|https://www.linego.me/news/7133
老|龍虎塔 1976 年完工。前幾年封起來整修，2025 年才又張開嘴巴。|https://www.linego.me/news/7133
老|龜山原本是一整隻。1930 年代開了一條路穿過去，從此分成大龜山和小龜山。|https://dntwguy.pixnet.net/blog/posts/12226500490
冷|現在有一條空中步道，把分開的大小龜山又連了起來。|https://dntwguy.pixnet.net/blog/posts/12226500490
冷|走在「見城之道」上，高度跟以前的城牆差不多。你看到的，就是守城士兵看到的。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%B7%A6%E7%87%9F%E5%93%AA%E8%A3%A1%E5%A5%BD%E7%8E%A9%EF%BC%9F/
冷|左營有很多眷村，所以在高雄的大太陽下，也吃得到酸菜白肉鍋。|https://khh.travel/zh-tw/travel/tour/15/
冷|高雄孔廟把整座蓮池潭，當成廟前的半月池。|https://everylittled.com/article/144162
文|城牆老了，就讓樹靠著它睡。
文|龍張著嘴不是要吃你，是等你把壞運氣留在裡面。
文|傍晚的蓮池潭會把天空再放一次。
文|舊城的舊，不是過時，是還在。
#菁桐
老|這裡以前長滿菁桐樹，居民剝下綠色的樹皮搓繩子，地名就這麼來了。|https://vocus.cc/article/60f3b69afd8978000164e277
老|車站 1929 年開張時叫「菁桐坑」，1962 年才少了一個字。|https://zh.wikipedia.org/wiki/菁桐車站
冷|菁桐是平溪線現在唯一的日式木造車站。|https://www.travelerluxe.com/article/desc/220007013/
冷|站裡還留著紅綠旗和手搖電話，都是以前站長真的在用的。|https://www.travelerluxe.com/article/desc/220007013/
冷|它是平溪線最遠的一站。但從臺北開車過來，反而最先到。|https://golovetraveling.com/post-357374255/
冷|月台對面那排大柱子是「降煤櫃」。底下的洞一打開，煤就直接掉進火車裡。|https://icepanda74.com/shi-di-da-xiekeng/
冷|降煤櫃大約一百公尺長，說是全臺灣最大的。|https://www.asiafm.com.tw/lifereport/%E3%80%90%E6%96%B0%E5%8C%97%E8%8F%81%E6%A1%90%E5%8D%B0%E8%B1%A1%E3%80%91%E5%B9%B3%E6%BA%AA%E7%B7%9A%E5%B0%BE%E7%AB%AF%E7%9A%84%E9%81%BA%E8%90%BD%E5%AF%B6%E8%97%8F/
老|山坡上有個「石底大斜坑」，1937 年開始挖，挖了三年才完工。|https://beri.tw/jingtong/
冷|石底大斜坑不是往旁邊挖，是斜斜往地底鑽了 900 公尺。|https://www.asiafm.com.tw/lifereport/%E3%80%90%E6%96%B0%E5%8C%97%E8%8F%81%E6%A1%90%E5%8D%B0%E8%B1%A1%E3%80%91%E5%B9%B3%E6%BA%AA%E7%B7%9A%E5%B0%BE%E7%AB%AF%E7%9A%84%E9%81%BA%E8%90%BD%E5%AF%B6%E8%97%8F/
冷|車站上方那家看得到火車的咖啡店，以前是洗煤、挑煤的工廠。|https://beri.tw/jingtong/
冷|老街上掛滿竹筒，每一支都裝著一個願望。|https://golovetraveling.com/post-357374255/
冷|附近的煤礦叫「青桐」，地名卻是「菁桐」。為什麼差一個字，沒人說得準。|https://tonyhuang39.com/tony0223.html
老|礦場的職員宿舍是日式木屋，有一區被叫做「北海道」。|https://fonghu0217.pixnet.net/blog/posts/41794312-%E8%8F%81%E6%A1%90%E7%81%AB%E8%BB%8A%E7%AB%99
冷|有一棟老宿舍的名字很氣派，叫「皇宮」。|https://fonghu0217.pixnet.net/blog/posts/41794312-%E8%8F%81%E6%A1%90%E7%81%AB%E8%BB%8A%E7%AB%99
冷|電影《孤戀花》和偶像劇《薰衣草》，都來菁桐的太子賓館拍過。|https://www.oeoeo.com.tw/scenics?view=scenic&id=702
老|以前的人不搭火車，走「菁桐古道」翻山去汐止，拿大菁和薯榔換米、換鹽。|https://hwsln.pixnet.net/blog/posts/5050977649-%E8%8F%81%E6%A1%90%E9%BB%91%E9%87%91%E6%AD%B2%E6%9C%88%EF%BC%9A%E8%8F%81%E6%A1%90%E5%B0%8F%E9%8E%AE%E3%80%81%E4%B8%AD%E5%9F%94%E9%90%B5%E6%A9%8B%E3%80%81%E7%9F%B3%E5%BA%95%E5%A4%A7
冷|菁桐樹後來變少了，當地人正在一棵一棵種回來，目標是一萬棵。|https://travel.ettoday.net/article/2238117.htm
文|竹筒在風裡碰來碰去，像願望們在聊天。
文|以前這裡把黑的東西送出去，現在把安靜的東西留下來。
文|鐵軌到這裡就停了，草接著往下長。
文|末班車走了以後，車站會自己把燈光收好。
#太麻里
老|太麻里的名字來自排灣語，意思是「太陽照耀的肥沃土地」。|https://zh.wikipedia.org/wiki/太麻里鄉
冷|清朝的書把這裡寫成「大貓狸」。其實沒有大貓，也沒有狸，是聽音寫的。|https://zh.wikipedia.org/wiki/太麻里鄉
冷|聽音寫錯的「大貓狸」，後來真的變成一隻吉祥物，手上拿著金針花和釋迦。|https://travelcom.com.tw/no318_on-the-road-day2/
老|2000 年 1 月 1 日清晨，這片海灘和 25 個國家連線，一起等新世紀的太陽。|https://www.taimali.gov.tw/home/index.php/sightseeing-guide/2020-04-23-04-32-58/60-tourism/2020-06-16-03-45-56/158-2020-06-16-04-39-11.html
老|那一夜，臺鐵開了一班「千禧列車」，載著大家從臺北坐整晚的車來看日出。|https://luhuawei.blog/2022/05/2022-05-blog-post_6.html
冷|太麻里其實不是臺灣最東邊，但一說到第一道曙光，大家還是先想到它。|https://luhuawei.blog/2022/05/2022-05-blog-post_6.html
冷|車站前有條筆直的「日昇路」。車站的地勢高，看過去路好像直接通進海裡。|https://travelcom.com.tw/no318_on-the-road-day2/
冷|附近的平交道很像《灌籃高手》裡的那一個，所以大家叫它「櫻木平交道」。|https://www.taimali.gov.tw/home/index.php/sightseeing-guide/2020-04-23-04-32-58/60-tourism/2020-06-16-03-45-56/161-2020-06-16-04-45-25.html
冷|拍平交道時站在線外就好。火車經過的那幾秒，海會一格一格地閃。|https://travelcom.com.tw/no318_on-the-road-day2/
老|太麻里車站 1987 年蓋好。南迴線全線通車，還要再等將近五年。|https://docmall.doctw.com/road_page.php?id=4
冷|天氣好的時候，從車站往海上看，找得到綠島和蘭嶼。|https://docmall.doctw.com/road_page.php?id=4
冷|四、五月的晴天，從金針山看出去，太陽會從綠島和蘭嶼中間升起來。|https://www.taimalifarmer.com.tw/about/about-sun/
老|金針山一開始種的不是金針，是蔬菜和樟樹。|https://journey.tw/go-taimali/
冷|金針山不只夏天好看：一月有櫻花，三月有百合，五月有繡球，年底換楓葉。|https://blog.o2.tours/%E5%8F%B0%E6%9D%B1%E5%A4%AA%E9%BA%BB%E9%87%8C%E5%8D%8A%E6%97%A5%E9%81%8A%E4%BE%86%E5%8E%BB%E7%81%8C%E7%B1%83%E9%AB%98%E6%89%8B%E5%B9%B3%E4%BA%A4%E9%81%93%E6%8B%8D%E7%BE%8E%E7%85%A7/
冷|這裡種很多釋迦，多到有人叫它「釋迦王國」。|https://zh.wikipedia.org/wiki/太麻里鄉
老|南邊的多良車站 2006 年就停辦載客了。沒有車停，來看它的人反而更多。|https://www.taimali.gov.tw/home/index.php/sightseeing-guide/2020-04-23-04-32-58/60-tourism/2020-06-16-03-45-56/158-2020-06-16-04-39-11.html
文|太陽每天都從這裡開始上班，從來沒有請過假。
文|看海不用想事情。海會替你想。
文|沒趕上日出也沒關係，明天它還會再來一次。
文|礫石灘的浪退得特別大聲，像有人在倒一整袋彈珠。
#泰安
老|泰安有兩座車站。現在搭車的是高架新站，老站退休了，在東邊一公里多的山腳下。|https://luhuawei.blog/2024/04/2024-04-blog-post.html
冷|不是苗栗那個泡溫泉的泰安。這裡是臺中后里的泰安，很多人第一次都會搞錯。|https://www.tchac.taichung.gov.tw/building?uid=33&pid=26
老|1910 年剛設的時候，這裡不載客，只是讓火車停下來互相讓路的地方。|https://www.tchac.taichung.gov.tw/building?uid=33&pid=26
老|以前它叫「大安」，跟旁邊的大安溪同名。1950 年代才改叫泰安。|https://zh.wikipedia.org/wiki/泰安車站_(舊山線)
老|1935 年的大地震震壞了木造站房。現在看到的老站，是震後 1937 年蓋的。|https://luhuawei.blog/2024/04/2024-04-blog-post.html
冷|老站旁有座像砲彈的石碑，記著那場地震，也記著把鐵路一段一段修回來的人。|https://www.tchac.taichung.gov.tw/building?uid=33&pid=26
冷|老站的鐵軌比車站還高。要搭車，得先鑽過地下道，再爬上月台。|https://luhuawei.blog/2024/04/2024-04-blog-post.html
老|1998 年 9 月，火車改走新路線，老站在一夜之間安靜下來。|https://zh.wikipedia.org/wiki/泰安車站_(舊山線)
冷|地方上的老人家說：停駛以前沒什麼人，停駛以後，人反而變多了。|https://travel.taichung.gov.tw/zh-tw/attractions/intro/819
老|2010 年舊山線短暫醒來過，第一班開來的是蒸汽火車頭 CK124。|https://zh.wikipedia.org/wiki/泰安車站_(舊山線)
冷|老站北邊的大安溪鐵橋長 637 公尺，是臺灣現存最長的花樑鋼橋。|https://l2112021.pixnet.net/blog/post/232504360
老|大安溪鐵橋 1908 年完工，從動工到蓋好花了快五年。|https://luhuawei.blog/2024/04/2024-04-blog-post.html
冷|新站蓋在高架橋上，風很大，月台邊還特地裝了欄杆。|https://www.newton.com.tw/wiki/%E8%88%8A%E5%B1%B1%E7%B7%9A
冷|這裡的派出所比很多景點還紅，因為旁邊有一條兩百公尺的櫻花步道。|https://epub.nmns.edu.tw/l389-1/
冷|派出所旁的櫻花有兩種：花瓣很多的八重櫻，和顏色很淡的吉野櫻。|https://epub.nmns.edu.tw/l389-1/
冷|春天看櫻花，冬天看落羽松，兩個地方離老站走路都不到十分鐘。|https://evelynlife.com/taianstation-houli/
冷|附近有一座讓水過河的橋。一百多年了，還在把水送去田裡。|https://l2112021.pixnet.net/blog/post/232504360
文|火車不來了，老站還是把地下道的燈留著。
文|鐵軌生鏽的顏色，跟秋天很配。
文|地震把房子搖倒過一次，它又慢慢站起來。人也是這樣。
文|在沒有火車的月台上等一下吧，等風也可以。
#平溪
老|基隆河在上游又急又陡，流到這裡才平靜下來，所以叫「平溪」。|https://vocus.cc/article/60fd1eccfd8978000172b61d
冷|平溪線有句順口溜：十分的火車逛大街，菁桐的火車倒退走，平溪的火車天頂飛。|https://www.businesstoday.com.tw/article/category/183031/post/202511030035/
冷|火車真的會從老街的屋頂上開過去。抬頭等一下，就輪到它了。|https://vocus.cc/article/676bf11ffd89780001af2f14
老|車站以前叫「石底」。因為河水很清，低頭就看得見河底的石頭。|https://vocus.cc/article/60fd1eccfd8978000172b61d
老|平溪站 1929 年設立，礦區的人從這裡進出，一天的生活也從這裡開始。|https://www.businesstoday.com.tw/article/category/183031/post/202511030035/
冷|郵局門口那個圓圓的郵筒 1941 年就站在這裡了，據說是全臺灣還在收信的最老郵筒。|https://vocus.cc/article/676bf11ffd89780001af2f14
老|圓郵筒以前到處都有，後來因為太佔位置，一個個被換掉。這裡偏遠，它就躲過了。|https://journey.tw/go-pingxi/
老|戰爭時這裡產煤，怕被空襲，大家就在山邊挖了五個防空洞。|https://www.businesstoday.com.tw/article/category/183031/post/202511030035/
冷|五個防空洞看起來分開，裡面其實是通的。|https://fossiliu.pixnet.net/blog/posts/9463821236
冷|山上的「平安鐘」以前是空襲警報。現在敲它，是為了求平安。|https://www.linego.me/news/7350
老|觀音巖剛開始時，觀音就供在鑿開的石洞裡，後來才蓋成廟。|https://fossiliu.pixnet.net/blog/posts/9463821236
老|據管理的老伯說，當年怕日本官方不准蓋廟，大家就騙說是要蓋工寮。|https://www.chinatimes.com/newspapers/20100227000744-260113
冷|廟旁的八仙洞看起來很古老，其實是 1983 年為了觀光才挖的。|https://fossiliu.pixnet.net/blog/posts/9463821236
冷|老街的斜坡因為一支泡麵廣告紅過，有人叫它「張君雅大道」。|https://www.chinatimes.com/newspapers/20100227000744-260113
冷|《那些年，我們一起追的女孩》裡，男主角大喊告白的地方，就是平溪的石底橋。|https://newtaipei.travel/zh-tw/tour/26
冷|《那些年》的告白，原本打算在淡水捷運站的月台上拍，後來才改到平溪放天燈。|https://hkctp.com.hk/travels/id/646
冷|《那些年》的日本版，也特地飛來平溪，把放天燈那一幕重拍了一次。|https://news.tvbs.com.tw/life/798849
老|天燈以前只是山裡的人報平安用的。1990 年代，平溪才把它變成一個節日。|https://newtaipei.travel/zh-tw/attractions/detail/110030
文|屋頂習慣了火車，火車習慣了屋頂，誰也不嫌誰吵。
文|寄一張明信片給自己吧。回到家的時候，今天會再來找你一次。
文|老街是斜的，所以走路的人都會慢一點。
文|坐在坡道上等火車，像在等天空打一聲招呼。
#瑞芳
老|「瑞芳」本來是一家雜貨店。大家出門都說「去瑞芳」，說久了，店名就成了地名。|https://bronto0809.pixnet.net/blog/post/74450406
冷|據說全臺灣三百多個鄉鎮市區，只有瑞芳是用一家店的名字命名的。|https://www.merit-times.com.tw/NewsPage.aspx?unid=610135
老|那家雜貨店開在渡口邊，是坐船的人和要上山挖金子的人，都會停一下的地方。|https://bronto0809.pixnet.net/blog/post/74450406
老|更早以前這裡叫「柑仔瀨」。瀨是淺淺的河灘，旁邊種著橘子。|https://blog.udn.com/freeman588/4178905
冷|「柑仔瀨」還有另一種說法：不是橘子，是姓賴的人開的「柑仔店」。|https://sites.google.com/view/rgestaiwanese/%E6%9F%91%E4%BB%94%E7%80%A8
老|1919 年鐵路通到這裡，熱鬧就跟著火車，從河邊搬到了車站旁。|https://chaomingwu.blogspot.com/2019/04/blog-post.html
冷|老一輩把河邊叫「內瑞芳」，車站這邊叫「外瑞芳」。|https://chaomingwu.blogspot.com/2019/04/blog-post.html
老|後站老街有棟「義方商行」，1930 年蓋的，曾經是臺灣最大煤礦公司的總部。|https://www.cw.com.tw/article/5102453?template=fashion
冷|「義方」出自《三字經》：竇燕山，有義方，教五子，名俱揚。|https://taipeiwalker.walkerland.com.tw/articles/view/3826
老|猴硐的煤礦，日本公司以為挖完了。瑞芳的李建興接手再挖，一挖又是幾十年。|https://heybuj2000.pixnet.net/blog/posts/15336376525
冷|後站的逢甲路是紀念丘逢甲的。他沒來過瑞芳，卻為這裡寫過一首詩。|https://taipeiwalker.walkerland.com.tw/articles/view/3826
冷|「龍鳳腿」沒有龍也沒有鳳，更不是腿。有一種說法是，龍指蝦，鳳指雞。|https://www.linego.me/news/7355
冷|有人封了「瑞芳三寶」：龍鳳腿、番薯粿、胡椒餅。|https://uchutw.pixnet.net/blog/post/28991700
冷|想逛老房子往後站走，想吃小吃往前站走。兩邊有地下道，幾分鐘就到。|https://www.linego.me/news/7355
老|老街上那棟有紅磚拱廊的「廖建芳古厝」，二樓還留著華麗的巴洛克花樣。|https://heybuj2000.pixnet.net/blog/posts/15336376525
老|老街會熱鬧，是因為以前有條小鐵路從這裡通往九份。|https://hwsln.pixnet.net/blog/posts/5050977525
冷|附近的「四腳亭」本來真的是一座涼亭，給走山路的人歇腳。|https://www.merit-times.com.tw/NewsPage.aspx?unid=610135
文|大家都說要去九份。瑞芳就站在旁邊，替你看著行李。
文|一家店能把名字送給一個地方，一定是對客人很好。
文|剛出爐的胡椒餅，要拿在手上換來換去才好吃。
文|轉車的空檔也算旅行。多看一眼，它就不只是路過。
#鹿野
老|鹿野以前真的有很多鹿。獵人在野地搭草寮，所以這裡叫「鹿寮」。|https://www.lyee.gov.tw/index.php/location
冷|「鹿野」也有另一種說法：是從日本新潟縣來的移民，把故鄉的名字帶了過來。|https://www.lyee.gov.tw/index.php/location
老|1915 年，日本人在這裡蓋了一座移民村，就是現在的龍田村。|http://ndhumap.blogspot.com/2012/06/blog-post_2090.html
冷|龍田村的路像棋盤一樣整齊，一百多年前就畫好了，現在騎車也不容易迷路。|http://ndhumap.blogspot.com/2012/06/blog-post_2090.html
老|龍田村原本跟鹿野是同一個村。人越來越多，1961 年才分成兩個。|http://ndhumap.blogspot.com/2012/06/blog-post_2090.html
老|龍田國小裡有間老托兒所，1939 年開的。爸媽下田，孩子就在這裡午睡。|http://ndhumap.blogspot.com/2012/06/blog-post_2090.html
老|移民走了以後，神社只剩下一座基座。現在看到的，是用日本扁柏照原樣重蓋的。|https://www.walkerland.com.tw/article/view/88591
冷|神社旁邊就是崑慈堂。一邊拜日本神，一邊拜臺灣神，當了很多年鄰居。|https://blog.xuite.net/maomi/Food01/470027970
老|鹿野高台先有飛行傘，才有熱氣球。會飛的人，很早就看上這片山坡。|https://www.travel123.com.tw/guide/luye-gaotai-guide.php
老|2011 年夏天，臺灣第一場熱氣球嘉年華在這裡升空。|https://vocus.cc/article/67ad9133fd89780001a3dee5
冷|嘉年華的熱氣球大多綁著繩子，只升上去看一看，再慢慢降下來。|https://vocus.cc/article/67ad9133fd89780001a3dee5
冷|熱氣球怕風。風一大，再漂亮的球也只能乖乖躺在草地上。|https://bo2popo.com/2011_29/
冷|要把一顆大熱氣球吹起來，大約得花半小時。|https://bo2popo.com/2011_29/
冷|想看熱氣球要在清晨或傍晚來，大白天通常看不到。|https://101seasontour.101bnb.com.tw/spot_taitung/luye01.php
冷|鹿野高台是河流堆出來的平台，後來被大地慢慢抬高，變成看風景的陽台。|https://www.travel123.com.tw/guide/luye-gaotai-guide.php
冷|「紅烏龍」是鹿野一帶發展出來的茶。做法一半像烏龍，一半像紅茶。|https://www.travel123.com.tw/guide/luye-gaotai-guide.php
冷|這裡還有一種茶叫「福鹿茶」，據說是李登輝當省主席時喝了喜歡，取的名字。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E7%81%A3%E6%97%85%E9%81%8A/%E5%8F%B0%E6%9D%B1/%E9%B9%BF%E9%87%8E%E9%AB%98%E5%8F%B0%E7%89%B9%E8%89%B2%EF%BC%9F
冷|永德和武陵之間的舊省道，有一條兩公里長的綠色隧道，樹在頭上牽著手。|https://101seasontour.101bnb.com.tw/spot_taitung/luye01.php
文|沒有熱氣球的日子，天空會把位置留給雲。
文|草地這麼大，躺下來就是最好的位子。
文|茶涼了也沒關係，山還在那裡，可以再泡一杯。
文|騎腳踏車穿過綠色隧道，會以為自己也在長葉子。
#集集
老|「集集」怎麼來的有好幾種說法。有一種說，是原住民部落的名字，唸起來像「Chip Chip」。|https://uptogo.com.tw/%e6%ad%b7%e5%8f%b2/%e9%9b%86%e9%9b%86%e9%8e%ae%e5%9c%b0%e5%90%8d%e7%94%b1%e4%be%86%ef%bc%9f/
冷|另一種說法更好記：要進山的人和貨都聚在這裡，聚著聚著，就成了「集集」。|https://uptogo.com.tw/%e6%ad%b7%e5%8f%b2/%e9%9b%86%e9%9b%86%e9%8e%ae%e5%9c%b0%e5%90%8d%e7%94%b1%e4%be%86%ef%bc%9f/
老|清朝末年，這裡的樟腦賣到國外，據說最熱鬧的時候開了十三家樟腦館。|https://uptogo.com.tw/%e6%ad%b7%e5%8f%b2/%e9%9b%86%e9%9b%86%e9%8e%ae%e5%9c%b0%e5%90%8d%e7%94%b1%e4%be%86%ef%bc%9f/
冷|集集以前有個外號叫「小洛陽」，因為做生意的人多，酒家也多。|https://uptogo.com.tw/%e6%ad%b7%e5%8f%b2/%e9%9b%86%e9%9b%86%e9%8e%ae%e5%9c%b0%e5%90%8d%e7%94%b1%e4%be%86%ef%bc%9f/
老|集集線一開始不是給人坐的，是為了蓋日月潭的發電廠，載材料進山用的。|https://www.taiwannews.com.tw/zh/news/6389465
老|發電廠的材料載完了，火車就改載香蕉和木頭下山。|https://www.taiwannews.com.tw/zh/news/6389465
老|九二一地震後，老車站歪得很厲害，差點就被拆掉。有人看到報紙，立刻趕來勸大家留下它。|https://www.gvm.com.tw/article/7104
老|為了救車站，鎮長開著小車沿街廣播，請大家一起來幫忙。|https://www.gvm.com.tw/article/7104
冷|修車站的人在鐵路局翻出一張發黃的設計圖，連當年用的材料和價錢都寫在上面。|https://www.gvm.com.tw/article/7104
冷|重建時，木頭一根一根拆下來整理，再裝回去。大約七成是原來的老木頭。|https://www.gvm.com.tw/article/7104
老|集集線因為邊坡崩塌停了好幾年，2026 年 6 月 25 日才又能一路坐到車埕。|https://www.ctee.com.tw/news/20260903700001-430902
冷|復駛那天，有人凌晨四點就起床，從新竹趕來搭第一班車。|https://www.taiwannews.com.tw/zh/news/6389465
冷|綠色隧道長 4.5 公里，有上千棵老樟樹。火車就從樹的旁邊開過去。|https://www.ctee.com.tw/news/20260903700001-430902
老|集集的山蕉以前從高雄港坐船去日本，據說還曾經送給天皇吃。|https://n.yam.com/Article/20191119427771
冷|以前有句俗語說，穿西裝的人不一定有錢，打赤腳、沾滿香蕉汁的農夫才有錢。|https://n.yam.com/Article/20191119427771
老|明新書院 1882 年蓋好，現在躲在永昌國小裡面，每年祭孔都在這裡。|https://travel.yam.com/article/126655
老|武昌宮在地震時倒下，大家沒有把它清掉，留著當時的樣子，提醒後來的人。|https://www.taiwan.net.tw/m1.aspx?sno=0027025
冷|鎮上有座公園，草地上停著真的戰車、戰鬥機，還有一艘登陸艇。|https://n.yam.com/Article/20191119427771
冷|「十三目仔窯」以前是燒磚的地方。「目」就是窯的洞口。|https://www.taiwan.net.tw/m1.aspx?sno=0027025
冷|這附近的淺山住著石虎。傍晚開車或騎車，記得放慢一點。|https://news.cnyes.com/news/id/6567921
文|倒下過的車站，重新站好之後，看人的眼神好像更溫柔了。
文|樟樹把太陽切成小小塊，一路撒在你的腳踏車上。
文|小鎮不大，慢慢走也走得完。走完了，可以再走一次。
文|買一根香蕉邊走邊吃，今天就有了集集的味道。
#林鳳營
老|三百多年前，鄭成功的部下林鳳將軍帶兵在這裡紮營，所以叫「林鳳營」。|https://smiletaiwan.cw.com.tw/article/3895
冷|林鳳是一個人的名字，不是鳳凰，也不是牛奶的名字。|https://smiletaiwan.cw.com.tw/article/3895
冷|新營、下營、柳營、林鳳營，附近好多「營」，都跟以前軍隊來種田有關。|https://smiletaiwan.cw.com.tw/article/3895
老|林鳳營站 1901 年就開了，那時候縱貫線還沒有全部通車。|https://en.wikipedia.org/wiki/Linfengying_railway_station
老|現在這棟白色木造站房，是 1933 年蓋的。|https://twtainan.net/en/attractions/detail/4706
冷|有人說，車站的白漆一塊一塊剝落，看起來就像乳牛身上的花紋。|https://today.line.me/tw/v2/article/nJnWKq
冷|保安、林鳳營、後壁，是南部縱貫線上三座白色的木造車站，可以一天看完。|https://today.line.me/tw/v2/article/GM5Q7y
冷|站前有個圓環，中間站著一棵大榕樹。樹下常有人在下象棋。|https://today.line.me/tw/v2/article/nJnWKq
老|這裡本來種田，1980 年代才開始養乳牛。有名的林鳳營牧場，是 1994 年成立的。|https://smiletaiwan.cw.com.tw/article/3895
冷|冬天會變紅的那片落羽松，原本是牧場種來幫乳牛擋病菌的。|https://smiletaiwan.cw.com.tw/article/3895
老|站前的舊倉庫沒人用了，榕樹就住了進去，變成一間樹屋。|https://smiletaiwan.cw.com.tw/article/3895
冷|樹屋的牆上畫著稻子、乳牛和荷葉，還有林鳳營從以前到現在的年表。|https://smiletaiwan.cw.com.tw/article/3895
老|車站旁的故事館，以前是鐵路工人住的日式房子，2016 年才整修好。|https://smiletaiwan.cw.com.tw/article/3895
冷|走十五分鐘有一片蓮花池，還種了葉子很大的大王蓮。|https://smiletaiwan.cw.com.tw/article/3895
冷|牧場的公牛有名字，母牛多半是編號。因為公牛少，取名字才好記牠的血統。|https://today.line.me/tw/v2/article/gJ7x5N
冷|牛的大便也有用。林鳳營牧場拿它產生沼氣來發電，給牧場自己用。|https://today.line.me/tw/v2/article/gJ7x5N
冷|有人在站前的雜貨店找不到老闆，遠遠聽到一聲：「錢放桌上就好！」|https://today.line.me/tw/v2/article/nJnWKq
文|木頭長椅坐起來硬硬的，卻讓人不想站起來。
文|小時候喝過的名字，原來真的有一個車站。
文|火車不常來。剛好，可以把風聽完。
文|榕樹等了一輩子，從來不問誰晚回家。
#保安
老|保安站以前叫「車路墘」。「墘」是旁邊的意思，車路墘就是大路邊。|https://today.line.me/tw/v2/article/GM5Q7y
老|1962 年，車站改名叫「保安」，名字取自當地的保安宮。|https://goteamjosh.com/blog/baoeki
冷|保安宮其實離隔壁的仁德站比較近，名字卻給了這一站。|https://goteamjosh.com/blog/baoeki
冷|一張從永康到保安的車票，把兩個站名合起來讀，就成了「永保安康」。|https://news.pts.org.tw/article/465676
冷|2001 年，大家都跑來買這張車票，車站一天的人數多了好幾倍。|https://goteamjosh.com/blog/baoeki
冷|那一年，吳宗憲也唱了一首〈永保安康〉，音樂錄影帶就在這座車站拍。|https://www.twtainan.net/en/attractions/detail/4571
冷|2022 年 11 月 11 日那張，日期印著七個 1。臺鐵準備了五萬張，天還沒亮就有人排隊。|https://news.pts.org.tw/article/608289
冷|2020 年開賣紀念套票時，隊伍排了大約八百公尺，前一晚就有人來佔位子。|https://news.pts.org.tw/article/465676
老|車站 1900 年就開了，是臺南通到高雄那一天，一起開門的七個車站之一。|https://roc-taiwan.org/jp_ja/album/17/photo/23784.html
老|後來附近蓋了糖廠，車站就往北搬了一公里半，好讓載糖的火車方便一點。|https://www.gvm.com.tw/article/36737
冷|車站原本的舊址也沒有浪費。2014 年，那裡又蓋了新的仁德站。|https://goteamjosh.com/blog/baoeki
冷|仁德站其實在保安里。所以在地人開玩笑說：「仁德在保安。」|https://today.line.me/tw/v2/article/GM5Q7y
冷|站房用的是阿里山的檜木，屋頂鋪著日本來的黑瓦。|https://today.line.me/tw/v3/article/GM5Q7y
冷|站旁有「保安三寶」：七里香、棕櫚和木麻黃。牌子上寫，它們 1909 年就種下了。|https://goteamjosh.com/blog/baoeki
冷|月台上有些椅子，是用退休的枕木做的。|https://today.line.me/tw/v2/article/GM5Q7y
老|站前的公車轉運站，以前是一間派出所。|https://smiletaiwan.cw.com.tw/article/4232
老|2005 年，打鼓的「十鼓」接手荒廢的老糖廠，鼓聲一響，廠房又熱鬧起來。|https://supertaste.tvbs.com.tw/travel/311158
冷|以前裝糖蜜的大鐵桶，現在有的變成咖啡館，可以坐在裡面喝咖啡。|https://smiletaiwan.cw.com.tw/article/4232
冷|附近的虎山沒有老虎，倒是有一條「龍貓隧道」，樹長得很整齊。|https://smiletaiwan.cw.com.tw/article/4232
冷|奇美博物館就在附近，走路也到得了。一站看老車站，一站看歐洲雕像。|https://travel.yam.com/article/112766
文|有人買這張票不為了去哪裡，只想把平安交給另一個人。
文|對號車從這裡呼嘯而過，只有慢車知道它的好。
文|把想念的人的名字，寫在車票背面吧。
文|木頭記得很多人的腳步，你的也會留下來。
#花蓮
老|花蓮以前叫「洄瀾」。溪水衝進太平洋，和海浪撞在一起轉圈圈，看到的人就這樣叫它。|https://uptogo.com.tw/?p=1672112
老|1874 年，沈葆楨寫報告給皇帝，照著「洄瀾」的聲音寫成了「花蓮」。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E8%8A%B1%E8%93%AE%E5%88%A5%E5%90%8D%EF%BC%9F/
冷|花蓮的「蓮」跟蓮花沒有關係，只是聲音像。不過 1980 年，蓮花還是當上了縣花。|https://uptogo.com.tw/%E6%96%87%E5%8C%96/%E6%B4%84%E7%80%BE%E4%BB%80%E9%BA%BC%E6%84%8F%E6%80%9D%EF%BC%9F/
老|更早的時候，這裡叫「奇萊」，是從撒奇萊雅族的名字來的。|https://uptogo.com.tw/?p=659242
老|撒奇萊雅族曾經躲在阿美族裡生活一百多年，2007 年才找回自己的名字。|https://uptogo.com.tw/?p=659242
冷|阿美族的漁人說「不要被第五個拿走」。意思是撐過第五道浪，外面就平靜了。|https://uptogo.com.tw/?p=1672112
老|最早的街在溪口的海邊，常常淹水。1899 年，整條街搬到現在的市區來。|https://student.hlc.edu.tw/action/file/920/20250919124638852.pdf
老|馬偕牧師來的時候，看到的花蓮只有沙堤上兩排茅草屋。|https://student.hlc.edu.tw/action/file/920/20250919124638852.pdf
老|舊的花蓮車站在市中心，現在是鐵道文化園區。1980 年北迴線通車後，熱鬧才慢慢搬走。|https://city.gvm.com.tw/article/77832
冷|以前花蓮到臺東的鐵軌只有 76 公分寬，比西部的窄很多，所以火車也比較小。|https://student.hlc.edu.tw/action/file/384/20220914130317784.pdf
冷|有很長一段時間，花東的鐵路跟臺灣其他地方都不相連，像一個自己的火車王國。|https://www.housefeel.com.tw/article/%E5%8F%B0%E6%9D%B1%E7%81%AB%E8%BB%8A%E7%AB%99-%E6%9D%B1%E9%83%A8%E9%90%B5%E8%B7%AF-%E7%99%BC%E5%B1%95/
老|鐵道園區裡的老辦公廳是 1932 年改建的，木造房子圍成一圈，中間是院子。|https://student.hlc.edu.tw/action/file/384/20220914130317784.pdf
冷|園區裡有一間小電影院，以前是訓練火車司機的地方。|https://city.gvm.com.tw/article/77832
冷|七星潭不是潭，是海。原本真的有潭，後來填掉蓋機場，居民搬到海邊，名字也一起帶過去。|https://blog.udn.com/gloomybear/42491714
冷|七星潭沒有沙灘，只有圓圓的石頭。看看就好，不要帶回家。|https://blog.udn.com/gloomybear/42491714
老|松園別館以前是日本軍方的辦公室，一般人不能進去。現在誰都能來看松樹和海。|https://supertaste.tvbs.com.tw/travel/338015
冷|松園賣一種松葉打成的果汁，喝的就是門口那種松樹的味道。|https://supertaste.tvbs.com.tw/travel/338015
老|「花蓮薯」在 1899 年就有了。那時候的花蓮，才剛搬到現在的市區。|https://supertaste.tvbs.com.tw/travel/353645
冷|餛飩在花蓮叫「扁食」。有家老店只賣這一種，想加麵也沒有。|https://blog.udn.com/gloomybear/42396916
老|1927 年開的「新味醬油」，到現在還是用手工慢慢釀。|https://supertaste.tvbs.com.tw/travel/350419
文|山在左手邊，海在右手邊，走在中間的人，不用急著選。
文|海浪來了又走，從來不問你什麼時候要回去。
文|把鞋子脫掉，坐在石頭上，聽海浪退下去時石頭唱歌。
文|有些地方是用來趕路的，花蓮是用來把路忘掉的。
#頭城
老|頭城是漢人進宜蘭開墾的第一站，所以叫「開蘭第一城」。|https://supertaste.tvbs.com.tw/food/357701
冷|從頭城往南走，會遇到二圍、三圍、四圍。「圍」就是開墾的人圍起來住的地方。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E5%AE%9C%E8%98%AD%E9%A0%AD%E5%9F%8E%E7%9A%84%E5%9C%B0%E5%90%8D%E7%94%B1%E4%BE%86%EF%BC%9F/
冷|有位官員覺得，一個地方不能有兩座城，就把「頭城」改叫「頭圍」。後來又改了回來。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E5%AE%9C%E8%98%AD%E9%A0%AD%E5%9F%8E%E7%9A%84%E5%9C%B0%E5%90%8D%E7%94%B1%E4%BE%86%EF%BC%9F/
老|吳沙 1796 年帶著大家來開墾。同一年，慶元宮也蓋好了，是宜蘭最老的媽祖廟。|https://www.setn.com/news/696652
老|烏石港以前停滿帆船，「石港春帆」還是蘭陽八景之一。|https://www.setn.com/news/696652
老|後來河改了路，泥沙把港口填淺，船就不來了。現在那裡是一片安靜的水池。|https://www.setn.com/news/696652
冷|老街南北兩頭，各有一間土地公廟。據說是為了把財氣留在街上。|https://www.wingontravel.com/discovery/scenic-toucheng-old-street-56809082
老|「十三行」是十三間連在一起的木造老屋，以前是堆貨和做生意的地方。|https://www.setn.com/news/696652
老|1924 年一場大水，把頭圍港也淹沒了。老街從那時候開始安靜下來。|https://www.wingontravel.com/discovery/scenic-toucheng-old-street-56809082
冷|盧家老宅旁邊那個小池塘，以前是船停靠的港口。|https://www.setn.com/news/696652
老|盧家大宅混合了中式、日式和西式的樣子，是宜蘭第一任縣長盧纘祥的家。|https://www.setn.com/news/696652
老|作家李榮春一輩子都在頭城寫小說，窮到要幫人擦腳踏車，也沒有停筆。|https://vocus.cc/article/5ef31d09fd8978000117df1c
冷|李榮春生前只出版過一本書。他走了以後，姪子在衣櫃裡找到三百萬字的稿子。|https://vocus.cc/article/5ef31d09fd8978000117df1c
冷|李榮春文學館是一棟日式老房子，以前是小學校長的宿舍。|https://vocus.cc/article/62256445fd89780001cdae09
老|農曆七月底，頭城會「搶孤」。大家準備祭品，紀念開墾時離開、沒有後代祭拜的人。|https://www.dcard.tw/@taiwansociology/post/262126159
冷|搶孤要爬的柱子有十三公尺高，還塗滿滑滑的油。五個人一組，一個疊一個往上爬。|https://www.dcard.tw/@taiwansociology/post/262126159
冷|搶孤真正要搶的，是最上面那面「順風旗」。|https://www.dcard.tw/@taiwansociology/post/262126159
冷|蘭陽博物館斜斜的，像從地裡冒出來，是學附近一邊陡、一邊緩的「單面山」。|https://www.setn.com/news/696652
老|車站旁邊的鐵路老宿舍整理好了，現在是可以坐下來休息的文創園區。|https://vocus.cc/article/5a420d50eceaedd6be91940c
冷|老街上有一種「用吸的」石花凍，不加糖水，加的是用宜蘭水果煮的果醬。|https://smiletaiwan.cw.com.tw/article/7683
文|龜山島一直在那裡。有雲的日子，它只是去睡個午覺。
文|港口走了，海還在。老街就這樣陪著海，慢慢變老。
文|火車還沒進站，海的味道已經先到了。
文|走到街尾的土地公那裡，跟祂說一聲：我來過了。
#臺東
老|臺東車站現在的位置離市區有點遠。真正的舊站在市中心，以前火車會開進去。|https://www.housefeel.com.tw/article/%E5%8F%B0%E6%9D%B1%E7%81%AB%E8%BB%8A%E7%AB%99-%E6%9D%B1%E9%83%A8%E9%90%B5%E8%B7%AF-%E7%99%BC%E5%B1%95/
老|現在這座車站，剛蓋好時叫「卑南站」，後來叫「臺東新站」。|https://www.housefeel.com.tw/article/%E5%8F%B0%E6%9D%B1%E7%81%AB%E8%BB%8A%E7%AB%99-%E6%9D%B1%E9%83%A8%E9%90%B5%E8%B7%AF-%E7%99%BC%E5%B1%95/
冷|當年很多人希望車站蓋在離市區近一點的康樂，最後還是蓋在這裡。|https://www.housefeel.com.tw/article/%E5%8F%B0%E6%9D%B1%E7%81%AB%E8%BB%8A%E7%AB%99-%E6%9D%B1%E9%83%A8%E9%90%B5%E8%B7%AF-%E7%99%BC%E5%B1%95/
老|1980 年蓋車站時，一挖下去，挖到兩千多年前的村子。|https://news.pts.org.tw/article/733049
老|為了這些寶物，考古的人搶救了將近十年，挖出好幾萬件陶器和石器。|https://news.pts.org.tw/article/733049
冷|車站後面就是卑南遺址公園，是臺灣第一座直接蓋在現場的考古公園。|https://news.pts.org.tw/article/733049
冷|遺址裡有很多漂亮的玉器。掉在住家地面的多半破了，放在石板棺裡的比較完整。|https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/contenthistory/26-2.pdf
老|往北的鐵路，有一段本來是糖廠運甘蔗的小火車路，1922 年才被政府買下來。|https://www.housefeel.com.tw/article/%E5%8F%B0%E6%9D%B1%E7%81%AB%E8%BB%8A%E7%AB%99-%E6%9D%B1%E9%83%A8%E9%90%B5%E8%B7%AF-%E7%99%BC%E5%B1%95/
老|1992 年南迴線全線通車，火車終於可以繞臺灣一整圈，臺東就是其中一站。|https://www.housefeel.com.tw/article/%E5%8F%B0%E6%9D%B1%E7%81%AB%E8%BB%8A%E7%AB%99-%E6%9D%B1%E9%83%A8%E9%90%B5%E8%B7%AF-%E7%99%BC%E5%B1%95/
冷|「鐵花村」的名字不是花，是一個人。胡鐵花以前是管理臺東的官員，也是胡適的爸爸。|https://www.nownews.com/news/3663773
老|胡鐵花留下一本《臺東州採訪冊》，記下了那時候臺東人的生活。|https://www.nownews.com/news/3663773
冷|鐵花村以前是鐵路局的倉庫和宿舍，現在晚上會唱歌。|https://travel.yam.com/article/127728
冷|鐵花村那些熱氣球小燈籠，很多是大家自己畫的。慢慢看，會看到好笑的。|https://gofunit.com/%e5%8f%b0%e6%9d%b1%e9%90%b5%e8%8a%b1%e6%9d%91-%e5%8f%b0%e6%9d%b1%e6%96%87%e5%89%b5%ef%bd%9c%e5%bd%a9%e7%b9%aa%e7%86%b1%e6%b0%a3%e7%90%83%e7%87%88%e6%b5%b7%e7%85%a7%e4%ba%ae%e5%a4%9c%e7%a9%ba/
冷|元宵節的「炸寒單」，是因為傳說寒單爺怕冷，大家就放鞭炮幫祂取暖。|https://www.nownews.com/news/3224450
冷|站在轎子上的寒單爺只穿一條紅短褲，手上拿著榕樹枝擋鞭炮。|https://www.nownews.com/news/3224450
冷|還有一種傳說：寒單爺以前是地方上的壞人，後來改過了，才站出來讓大家炸。|https://www.nownews.com/news/6791286
冷|琵琶湖不是人挖的，是地下水自己冒出來的，形狀像一把琵琶。|https://blog.udn.com/viki021013/27060950
冷|海邊那片木麻黃又密又暗，遠遠看黑黑的，所以大家叫它「黑森林」。|https://blog.udn.com/viki021013/27060950
冷|市區的鯉魚山只有五十公尺高，慢慢走來回大約四十分鐘。|https://vocus.cc/article/683ff6affd897800013f6a5d
冷|鯉魚山的步道有「鯉眼」和「鯉首」兩座觀景台，走一趟，就像走過一條魚。|https://vocus.cc/article/683ff6affd897800013f6a5d
文|這裡的太陽起得早，人卻可以慢慢起床。
文|兩千多年前也有人在這裡看海，也許想的事情跟你差不多。
文|如果覺得時間變多了，那不是錯覺，是臺東。
文|坐了這麼久的火車，就為了在這裡什麼都不做。
#嘉義
老|嘉義很早以前叫「諸羅山」，據說是從原住民部落的名字來的，跟山沒有關係。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E5%98%89%E7%BE%A9%E5%8F%A4%E5%90%8D%EF%BC%9F/
老|清朝時城裡的人一起守住了城，皇帝稱讚他們忠義，就把諸羅改名叫「嘉義」。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E5%98%89%E7%BE%A9%E5%8F%A4%E5%90%8D%EF%BC%9F/
冷|嘉義也叫「桃城」。不是因為產桃子，是以前的城牆圍起來像一顆桃子。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E5%98%89%E7%BE%A9%E5%8F%A4%E5%90%8D%EF%BC%9F/
冷|市中心的噴水池那一帶，以前叫「桃仔尾」，就是桃子尖尖的那一頭。|https://uptogo.com.tw/%e6%97%85%e9%81%8a/%e5%98%89%e7%be%a9%e5%99%b4%e6%b0%b4%e6%b1%a0%e4%bb%80%e9%ba%bc%e6%99%82%e5%80%99%e5%99%b4%e6%b0%b4%ef%bc%9f/
老|嘉義車站 1933 年蓋好時，大家說它是全島第一摩登的火車站。|https://smiletaiwan.cw.com.tw/article/5668
冷|大廳上面有一圈高高的窗，白天抬頭，就看得到光照進來。|https://smiletaiwan.cw.com.tw/article/5668
冷|候車廳以前叫「三等待合室」，是給買三等票的人等車的地方。|https://smiletaiwan.cw.com.tw/article/5668
冷|2021 年整理車站時，設計師做的不是加東西，是把多餘的東西拿掉。|https://smiletaiwan.cw.com.tw/article/5668
老|車站地下挖出一座 1908 年的轉車台。以前的火車頭要在上面轉一圈，才能掉頭。|https://newtalk.tw/news/view/2024-02-29/910347
老|阿里山鐵路 1912 年通車，一開始是為了把山上的大木頭載下來。|https://smiletaiwan.cw.com.tw/article/5253
老|森林鐵路的小火車，最早是從北門站出發，不是從這裡。|https://today.line.me/tw/v3/article/PGDZkqj
冷|北門站用阿里山的紅檜蓋成。旁邊以前有一座像湖一樣大的池子，專門泡木頭。|https://today.line.me/tw/v3/article/PGDZkqj
冷|因為木頭多，嘉義到現在還有大約六千棟木造房子。|https://www.thenewslens.com/article/271000
冷|站前的中山路以前叫「大通」，中正路叫「二通」，都是從車站一路通到嘉義公園。|https://www.thenewslens.com/article/271000
老|1931 年，嘉義農林的棒球隊坐船去日本打甲子園，第一次去就拿了第二名。|https://www.thenewslens.com/article/66176
冷|噴水池中間站著投手吳明捷，投球的樣子像老鷹張開翅膀。2026 年他才整理好回來。|https://udn.com/news/story/7326/9649059
老|火雞是以前駐臺美軍帶進來的。據說有位師傅把拜拜的雞肉切絲鋪在飯上，就紅了。|https://www.foodnext.net/issue/paper/6851124748
冷|有外國朋友問：嘉義的雞肉飯為什麼會噴水又噴火？原來是誤會了「噴水火雞肉飯」這個店名。|https://n.yam.com/Article/20240821494735
冷|問嘉義人哪家雞肉飯最好吃，每個人說的都不一樣。問十個人，可能有十個答案。|https://smiletaiwan.cw.com.tw/article/1160
冷|嘉義做過一碗九百二十二公斤的火雞肉飯，拿到了金氏世界紀錄。|https://n.yam.com/Article/20240821494735
文|上山的人在這裡換車，下山的人在這裡想念山。
文|木頭城市的味道，要等雨停了才聞得到。
文|吃一碗雞肉飯的時間，剛好夠認識這座城市一點點。
文|不急著上阿里山也沒關係，山一直都在那裡等。
#新竹
老|新竹以前叫「竹塹」，是原住民道卡斯族的話，據說意思是「海邊」。|https://nctl.web.nycu.edu.tw/getting-around/
冷|新竹風大，是因為地形像一個畚箕，把海上的風都裝了進來。|https://www.thenewslens.com/article/91401
冷|農曆九月開始吹的風，叫「九降風」。三百多年前的書上，就寫著這個名字。|https://www.thenewslens.com/article/91401
冷|米粉是風做的。老師傅說，三分靠太陽曬，七分靠風吹。|https://www.thenewslens.com/article/91401
冷|曬米粉的人要跟著風跑。風一轉彎，竹架也要跟著轉，有時一天要搬四、五次。|https://www.thenewslens.com/article/91401
老|1893 年，清朝蓋的鐵路只通到新竹，這裡就是終點站。|https://www.nippon.com/hk/column/g00517/
冷|最早的新竹站只有十四坪，跟一間小公寓差不多大。|https://www.nippon.com/hk/column/g00517/
老|最早的車站不在這裡，在十八尖山腳下，靠近現在的玻璃工藝博物館。|https://smiletaiwan.cw.com.tw/index.php/article/622
老|現在這座車站 1913 年蓋好，是臺灣還在使用的車站裡，年紀最大的站房。|https://dguidedwalks.tw/zh-hant/node/356
冷|屋頂又陡又尖，是因為設計車站的松崎萬長，年輕時去德國學過建築。|https://n.yam.com/Article/20230925276477
冷|車站裝大鐘，是因為以前很少人有手錶，路過的人都要抬頭看一下時間。|https://www.nippon.com/hk/column/g00517/
冷|新竹站跟東京車站、紐約中央車站，都結成了姊妹站。|https://wikipedia.com/wiki/Hsinchu_TRA_station
冷|東京車站 1914 年才蓋好，新竹站比它還大一歲。|https://www.nippon.com/ja/column/g00517/
冷|東門城的正式名字叫「迎曦門」，意思是迎接早上的太陽。|https://smiletaiwan.cw.com.tw/index.php/article/2247
冷|東門城外面還留著護城河，現在變成可以坐著吹風的公園。|https://smiletaiwan.cw.com.tw/index.php/article/3498
冷|以前的新竹有三圈城牆：土牆、磚石牆、竹子牆。有人說，它像一顆溏心蛋。|https://smiletaiwan.cw.com.tw/index.php/article/3498
冷|從舊城的北門走到南門，大概只要二十分鐘。以前的城，就是這麼大。|https://smiletaiwan.cw.com.tw/index.php/article/2247
冷|新竹的城隍爺，據說是全臺灣官位最高的。祂有夫人、有孩子，還有三個生日。|https://smiletaiwan.cw.com.tw/article/1596
老|傳說貢丸是一位孝子想出來的。媽媽咬不動豬肉，他就把肉搥成泥，再捏成丸子。|https://www.dcard.tw/@taiwansociology/post/262044536
冷|有一種老餅叫「竹塹餅」，裡面有豬肉、紅蔥頭和冬瓜糖，鹹鹹甜甜的。|https://www.chinatimes.com/hottopic/20200612003683-260818
文|風把帽子吹走的時候，別生氣，它只是想跟你打招呼。
文|老車站每天看著趕時間的人，自己卻慢慢走了一百多年。
文|護城河不用再保護誰了，現在只負責映出天空。
文|把煩惱拿到新竹曬一曬，風會幫忙帶走一半。
#臺中
老|臺中以前叫「大墩」。墩就是小土丘，那座土丘現在還在臺中公園裡。|https://localwiki.org/taichung-literary-landscape/%E4%B8%AD%E5%B1%B1%E5%85%AC%E5%9C%92
老|第一代臺中車站 1905 年啟用，是木造的，叫「臺中停車場」。|https://www.businesstoday.com.tw/article/category/183030/post/202506050017/
老|紅磚車站 1917 年蓋好，用了快一百年，2016 年才退休。|https://www.businesstoday.com.tw/article/category/183030/post/202506050017/
冷|一代站、二代站、三代站都留在這裡，像爺爺、爸爸和孩子住在一起。|https://filmtaichung.org.tw/scenesContent/233
老|2016 年 10 月 15 日晚上，老車站送走最後一班車，很多人在月台上哭了。|https://www.culture.taichung.gov.tw/media/819727/%E5%B0%81%E9%9D%A2%E6%95%85%E4%BA%8B-%E8%80%81%E8%BB%8A%E7%AB%99%E9%80%80%E5%BD%B9-%E6%96%B0%E8%87%BA%E4%B8%AD%E8%B5%B7%E9%A3%9B.pdf
冷|紅磚配上白色橫條，是當時流行的樣子。臺北的總統府也是這種風格。|https://newtalk.tw/news/view/2017-03-09/82698
冷|老站的大拱窗，看得出東京車站的影子。東京站只比它早三年蓋好。|https://www.thenewslens.com/article/55060
老|1908 年，西部的鐵路全部接起來了。因為臺中在中間，慶祝大會就辦在臺中公園。|https://www.thenewslens.com/article/55060
冷|湖心亭就是為了那場通車典禮蓋的，所以它其實是鐵路的紀念品。|https://www.thenewslens.com/article/55060
老|1900 年，臺中畫好了新的街道圖，彎彎曲曲的路，慢慢變成整齊的棋盤。|https://rdnet.taichung.gov.tw/media/428448/9222982646.pdf
冷|中山路上的中山綠橋，就是為了 1908 年的通車典禮蓋的，到現在還能走。|https://www.culture.taichung.gov.tw/media/819727/%E5%B0%81%E9%9D%A2%E6%95%85%E4%BA%8B-%E8%80%81%E8%BB%8A%E7%AB%99%E9%80%80%E5%BD%B9-%E6%96%B0%E8%87%BA%E4%B8%AD%E8%B5%B7%E9%A3%9B.pdf
冷|綠川以前連名字都沒有，地圖上就叫「無名溪」。|https://localwiki.org/taichung-literary-landscape/%E7%B6%A0%E5%B7%9D%E6%9D%B1%E8%A5%BF%E8%A1%97
冷|太陽餅裡沒有太陽。它以前叫「麥芽膏餅」，又大又重，常常有人吃不完。|https://www.dcard.tw/@taiwansociology/post/260882174
老|有客人嫌「麥芽膏餅」不好唸，老闆就用店名「太陽堂」，把它改叫太陽餅。|https://www.dcard.tw/@taiwansociology/post/260882174
冷|太陽餅會紅，要謝謝火車。它放得久、不用加熱，很適合在車上賣。|https://www.dcard.tw/@taiwansociology/post/260882174
老|以前火車停在臺中，就有人在月台上喊：「臺中到嘍！太陽餅帶一盒才行！」|https://www.businesstoday.com.tw/article/category/183030/post/200810160038/
老|1966 年，畫家顏水龍為太陽堂做了一面向日葵的馬賽克牆。|https://www.culture.taichung.gov.tw/media/827042/02-%E5%A6%82%E6%AD%8C%E7%9A%84%E8%A1%8C%E6%9D%BF-%E5%9C%A8%E5%9C%B0%E7%89%B9%E8%89%B2%E7%B3%95%E9%A4%85%E5%B7%A1%E7%A6%AE.pdf
冷|「宮原眼科」不看眼睛，賣的是冰淇淋。不過以前，這裡真的是一間眼科。|https://www.setn.com/news/880187
冷|附近的「第四信用合作社」也不能存錢，進去同樣是吃冰的。|https://www.businesstoday.com.tw/article/category/154686/post/201308220042/
文|新車站在趕時間，老車站在旁邊曬太陽。
文|綠川慢慢流，流過趕車的人，也流過剛到的你。
文|下雨也沒關係，買一塊太陽餅，就有太陽了。
文|有些再見不用說出口，車站都替你記著。
#三義
老|三義以前叫「三叉河」，因為幾條溪在這裡碰頭，從上面看像一把叉子。|https://uptogo.com.tw/?p=479734
冷|1953 年，大家覺得「叉」字不好聽，就換成長得很像的「義」，才有了現在的名字。|https://uptogo.com.tw/?p=479734
冷|「叉」和「义」只差一點點，而「义」就是「義」的簡單寫法。改名等於只移動了一點。|https://city.gvm.com.tw/article/130105
冷|三義又叫「霧都」。每年十一月到隔年三月，最容易走進霧裡。|https://city.gvm.com.tw/article/130105
老|一百多年前，客家人來這裡開墾，靠山上的樟樹做樟腦過生活。|https://city.gvm.com.tw/article/130105
老|傳說三義木雕是從一隻雞開始的。吳進寶挑著雞回家，撿了塊枯木放另一頭，才挑得平。|https://uptogo.com.tw/?p=479737
老|吳進寶把撿來的枯木磨亮擺在家裡，日本朋友看了很喜歡，出錢買走，木雕生意就開始了。|https://uptogo.com.tw/?p=479737
冷|最早的三義木雕，用的是做樟腦剩下、沒人要的樹頭和樹根。|https://uptogo.com.tw/?p=479737
冷|1918 年，三義第一家木雕工廠登記在一個七歲小孩的名下，他是吳進寶的兒子。|https://uptogo.com.tw/?p=479737
老|以前的火車要爬過勝興才能南下。那裡海拔四百零二公尺，是西部鐵路最高的地方。|https://n.yam.com/Article/20180625141501
冷|勝興車站是木造的老房子，據說整棟沒有用到一根鐵釘。|https://smiletaiwan.cw.com.tw/article/632
冷|勝興以前叫「十六份」，因為那裡有十六座煮樟腦的灶。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E4%B8%89%E7%BE%A9%E7%9A%84%E7%94%B1%E4%BE%86%EF%BC%9F/
老|舊山線 1908 年完工，1998 年退休。火車改走新路，把山裡的風景留給了後來的人。|https://today.line.me/tw/v2/article/7jY0eZ
冷|舊山線的鐵軌現在給「鐵道自行車」跑。坐在上面，可以慢慢穿過老隧道。|https://today.line.me/tw/v2/article/7jY0eZ
老|龍騰斷橋 1907 年蓋好，1935 年的大地震後不能再走火車，就在旁邊另外蓋了一座。|https://udn.com/news/story/120910/9524730
冷|斷橋的紅磚是用石灰、糯米和黑糖黏起來的，所以也有人叫它「糯米橋」。|https://uptogo.com.tw/?p=642715
冷|龍騰斷橋有將近十層樓高，本來的名字叫「魚藤坪橋」。|https://udn.com/news/story/120910/9524730
冷|火炎山沒有火。紅色的土崩下來，遠遠看像一團燒起來的火。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E4%B8%89%E7%BE%A9%E7%9A%84%E7%94%B1%E4%BE%86%EF%BC%9F/
冷|關刀山的名字，是因為山的樣子像關公手上那把大刀。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E4%B8%89%E7%BE%A9%E7%9A%84%E7%94%B1%E4%BE%86%EF%BC%9F/
冷|2016 年，三義成為「國際慢城」。走得慢，在這裡是一件得獎的事。|https://smiletaiwan.cw.com.tw/article/2501
文|霧來的時候不用急著看風景，霧就是風景。
文|一塊沒人要的木頭，只要遇見對的人，就會變成寶貝。
文|橋斷了，可是每天還是有很多人來看它。
文|新的鐵路比較快，老的鐵路比較會說故事。
#追分
老|「追分」本來跟分數沒有關係，它是日文「岔路口」的意思。|https://kidsfun.tc.edu.tw/export/sites/TCKids/themeArea/bilingualCity/route05/content03/index.html
冷|為什麼叫岔路口？因為鐵路在這裡分成兩邊，一邊去彰化，一邊去成功。|https://newtalk.tw/news/view/2017-05-20/87181
冷|從追分到成功只有一站，這張車票就叫「追分成功」。|https://newtalk.tw/news/view/2017-05-20/87181
冷|「分」和「婚」聽起來有點像。所以也有人買這張票來「追婚成功」。|https://newtalk.tw/news/view/2017-05-20/87181
冷|日本也有追分車站，北海道、秋田、三重、滋賀都有。可是他們沒有「成功」站。|https://www.tsunagujapan.com/zh-hant/japan-taiwan-station-with-same-name/
老|追分站 1922 年和海線一起開門，木造的站房到現在還在用。|https://goteamjosh.com/blog/oiwake
冷|談文、大山、新埔、日南、追分，這五座木造老站合起來叫「海線五寶」，追分在最南邊。|https://blog.udn.com/Kevin218/181125381
冷|找找看牆上圓圓的小窗，它叫「牛眼窗」，是海線老車站的記號。|https://blog.udn.com/Kevin218/181125381
冷|車站門口貼著對聯：「追時追刻在追分，分秒必爭到成功」。|https://newtalk.tw/news/view/2017-05-20/87181
冷|走廊柱子的上面分成兩邊，像一個「ㄚ」字，幫屋頂撐著，也幫你擋雨。|https://kidsfun.tc.edu.tw/export/sites/TCKids/themeArea/bilingualCity/route05/content03/index.html
冷|剪票口旁邊有個木柵門，形狀像日文的「円」字，就是錢的意思。|https://goteamjosh.com/blog/oiwake
老|追分到成功這一小段鐵路，1987 年停過載客，十年後才又開給大家坐。|https://goteamjosh.com/blog/oiwake
冷|這段路大約兩公里，很短，卻把海線和山線牽在一起。|https://goteamjosh.com/blog/oiwake
冷|買車票可以請站員印上考試那天的日期，讓好運準時到。|https://blog.udn.com/Kevin218/181125381
冷|站外有一座許願池，旁邊站著兩位拿毛筆的石頭老先生。|https://blog.udn.com/Kevin218/181125381
老|以前的車票是厚紙卡，放在木櫃的小格子裡。站員抽一張，喀一聲，就印上日期。|https://smiletaiwan.cw.com.tw/article/151
冷|附近還有一張好運車票叫「慶中臺大」，是從大慶坐到臺中。|https://smiletaiwan.cw.com.tw/article/151
老|往北一站是大肚，那裡的磺溪書院有一百三十多年了，以前的人就在那裡讀書考試。|https://newtalk.tw/news/view/2017-05-20/87181
文|站在岔路口也不用怕，兩邊都有火車會來。
文|分數會忘記，陪你來買車票的人不會。
文|成功就在下一站。不過，這一站也很好看。
文|想追的東西先放一下，坐在木椅上吹吹風。
#竹田
老|竹田以前叫「頓物」，是客家話「堆東西」的意思。|https://smiletaiwan.cw.com.tw/article/2629
老|夏天溪水漲起來，載米的小船走不了，就把米先放在這裡，等水退了再走。|https://www.chinatimes.com/realtimenews/20201213000020-260405
老|1919 年設站時叫「頓物驛」，隔年就改名叫竹田。|https://www.chinatimes.com/realtimenews/20201213000020-260405
冷|會改叫竹田，是因為當時想在這裡種竹子，剛好日本也有一個地方叫竹田。|https://www.chinatimes.com/realtimenews/20201213000020-260405
老|以前這裡是南部的大米倉，一袋一袋的米，都從這座小車站坐火車出發。|https://news.ltn.com.tw/news/Pingtung/paper/1747834
老|老車站現在的樣子，是 1939 年擴建以後留下來的。|https://www.mirrormedia.mg/story/20260531tour002
冷|老車站旁邊有澡堂和水井。以前的火車燒煤炭，站務人員下班全身黑，要先洗澡。|https://www.chinatimes.com/realtimenews/20201213000020-260405
冷|老車站的牆壁裡面藏著竹子，是先編好，再糊上泥巴做成的。|https://www.chinatimes.com/realtimenews/20201213000020-260405
冷|低低的售票口、放行李的房間、手寫的時刻表，都還留在老車站裡。|https://smiletaiwan.cw.com.tw/article/2629
老|老車站曾經差點被拆掉，是在地人努力爭取，才留了下來。|https://news.ltn.com.tw/news/life/breakingnews/2788843
冷|現在的火車走在高架上。下車往下看，老車站就在樹旁邊等你。|https://www.chinatimes.com/realtimenews/20201213000020-260405
老|1943 年，日本軍醫池上一郎來到竹田。當地流行瘧疾，他拿藥幫大家看病，不收錢。|https://trafficnews.jp/post/136426/2
冷|池上醫生本來不會騎腳踏車，來竹田才學會。學會以後，就天天騎著在村裡轉。|https://www.nippon.com/hk/japan-topics/g00819/
冷|小朋友向池上醫生敬禮，他也會很認真地回一個禮。|https://www.nippon.com/hk/japan-topics/g00819/
老|池上醫生回日本後，還是把竹田當成第二個故鄉，送來了五千本書。|https://www.nippon.com/ja/japan-topics/g00819/
冷|大家用那些書開了一間圖書館，選在他生日那天開門，叫「亞細亞最南端的日文圖書館」。|https://www.nippon.com/hk/japan-topics/g00819/
冷|2026 年，車站旁的老倉庫重新開門，用回了最早的名字「頓物驛」，還可以住一晚。|https://www.mirrormedia.mg/story/20260531tour002
冷|附近的醬油工廠賣一種冰淇淋，淋的是醬油，甜甜鹹鹹的。|https://blog.udn.com/viki021013/37273587
老|有位鄉長小時候跟阿婆坐火車坐過頭，到了潮州。沒有電話，只能等認識的人來幫忙。|https://www-ws.gov.taipei/001/Upload/380/relfile/53194/8257033/746f2678-c740-4bdf-beef-6212e620e099.pdf
文|這裡以前堆米，現在可以堆一點點時間。
文|水還沒退的時候，就先停下來吧。以前的船也是這樣。
文|對一個地方好，那個地方會記得你很久很久。
文|老車站不再賣票了，坐下來的人卻比以前更久。
#海科館
冷|全臺灣最北邊的火車站，就是這裡。|https://en.wikipedia.org/wiki/Haikeguan_railway_station
老|海科館站 2014 年 1 月才開門，是為了載大家去旁邊的海洋科技博物館。|https://travel.yam.com/article/116592
冷|有好幾年，它是臺鐵唯一用博物館當名字的車站。後來高雄的科工館站才來作伴。|https://travel.yam.com/article/116592
老|博物館以前是一座火力發電廠，1939 年蓋好，大家叫它「八斗子電廠」。|https://travel.yam.com/article/116592
老|北部很多人家的燈，以前都靠這座電廠點亮。它工作了四十四年，1983 年才休息。|https://newtalk.tw/news/view/2017-03-09/82709
冷|館裡還留著兩座大漏斗，以前是用來裝煤炭的，叫做「漏煤槽」。|https://newtalk.tw/news/view/2017-03-09/82709
冷|看看老廠房的鋼骨，一顆一顆圓圓的是鉚釘，以前的人用它把鋼鐵扣在一起。|https://newtalk.tw/news/view/2017-03-09/82709
冷|紐約時報介紹 2014 年值得來臺灣看的地方，就選了這座博物館。|https://supertaste.tvbs.com.tw/food/305165
冷|海科館主要看模型，不是看活的魚。想看魚，要走去旁邊的潮境智能海洋館。|https://travel.yam.com/article/136471
冷|深海展示館裡有一副很大的鯨魚骨頭，燈光暗暗的，像真的走到海底。|https://travel.yam.com/article/136471
老|八斗子原本是一座小島。為了蓋電廠，人們把中間的海溝填起來，才和基隆連在一起。|https://travel.yam.com/article/124320
老|附近的海邊，以前有一條小鐵路，載過黃金，也載過煤炭。|https://blog.udn.com/landmarc/87710319
冷|車站旁有一條綠色隧道，電影《練習曲》在那裡拍過騎腳踏車的畫面。|https://travel.yam.com/article/116592
冷|火車剛開回來時，停在這裡會吵到鄰居，只好往前多開一點，到海邊去等。|https://supertaste.tvbs.com.tw/food/305165
冷|也因為這樣，大家才發現前面那座荒廢的八斗子站，海景這麼漂亮。|https://jp.taiwantoday.tw/150/72730
老|八斗子的老漁夫會站在船頭鏢旗魚，腳只套著木屐帶，跟著大浪一起搖。|https://smiletaiwan.cw.com.tw/index.php/article/3936
冷|鏢旗魚有個老規矩：誰先看到魚、先出手，別人就不會去搶。|https://udn.com/news/story/7328/9657051
文|發電廠休息了，換海來發光。
文|最北邊的車站，風總是第一個到。
文|小時候想當船長的人，在這裡可以再想一次。
#八斗子
冷|走下月台，過一條馬路就是海。有人說，它是全臺灣離海最近的車站。|https://travel.yam.com/article/125306
冷|大家說它是「北部的多良」，兩站都是一下車就看到海。|https://www.storm.mg/article/206462
冷|這裡沒有閘門，也沒有站務員。來接你的是海風。|https://www.bella.tw/articles/travel&foodies/28715
老|八斗子站在 1989 年關門，荒廢了很久，2016 年 12 月 28 日才重新開張。|https://www.storm.mg/article/206462
冷|它能回來，是因為火車停在前一站太吵，就開到這裡休息，結果大家愛上了這片海。|https://supertaste.tvbs.com.tw/food/305165
冷|站在這裡，一腳是新北市，再走幾步就是基隆市。|https://www.storm.mg/article/206462
老|1936 年，海邊就有一條載黃金和煤炭的小鐵路，從基隆一路通到水湳洞。|https://blog.udn.com/landmarc/87710319
老|戰後改蓋成現在的深澳線，後來火車只剩下載煤的工作，2007 年連煤也不載了。|https://blog.udn.com/landmarc/87710319
冷|這條鐵路叫「深澳線」，火車卻不到深澳。因為後面那一段，已經不走火車了。|https://travel.yam.com/article/124320
冷|從八斗子到深澳的舊鐵軌，現在給河豚造型的腳踏車走，一台坐兩個人。|https://www.ctee.com.tw/news/20250613700015-430902
冷|鐵道自行車只有一條軌道，騎到底，車子會被轉一百八十度，再騎回來。|https://news.tvbs.com.tw/life/1052452
冷|騎到一半會進隧道，裡面涼涼的，還有像海底一樣的燈光。|https://www.ctee.com.tw/news/20250613700015-430902
冷|深澳有名的象鼻岩，鼻子已經斷了。大家看了看，說它現在像一隻水豚。|https://www.ctee.com.tw/news/20250613700015-430902
冷|水豚岩的入口放了五隻水豚公仔，旁邊還有架子，可以幫你夾手機拍照。|https://www.ctee.com.tw/news/20250613700015-430902
老|深澳以前叫「蕃子澳」，有一種說法是，這裡住過平埔族的凱達格蘭人。|https://travel.yam.com/article/112504
冷|附近有一塊像海豹的石頭。想去看牠，要先查潮汐，漲潮時不能過去。|https://travel.yam.com/article/124320
冷|天福宮的志工媽媽會煮白帶魚米粉湯，是漁村才有的味道。|https://www.funtime.com.tw/blog/?p=148473
文|火車開走以後，月台就只剩下你和海。
文|想不出答案的事，先交給海浪，它會反覆替你想。
文|今天的座位靠海，免費，而且不用劃位。
文|荒廢過的地方，也會等到再被喜歡的那一天。
#三貂嶺
冷|三貂嶺站沒有馬路可以直接到門口，開車來不了，只有火車和走路的人到得了。|https://www.marieclaire.com.tw/lifestyle/travel/64378
老|車站 1922 年蓋好，一邊是山壁，一邊是基隆河，中間剛好夠放一座車站。|https://www.marieclaire.com.tw/lifestyle/travel/64378
老|「三貂」據說是從「聖地牙哥」來的，三百多年前西班牙船來時取的名字。|https://smiletaiwan.cw.com.tw/article/7710
冷|所以三貂嶺和聖地牙哥，也許是名字一樣的遠房親戚。|https://smiletaiwan.cw.com.tw/article/7710
冷|宜蘭線和平溪線在這裡說再見。一條鑽進山洞，一條沿著河慢慢走。|https://smiletaiwan.cw.com.tw/article/3537
冷|這裡沒有天橋，也沒有地下道。要到對面月台，得聽站務員的話，走過鐵軌。|https://smiletaiwan.cw.com.tw/article/3537
冷|靠山的月台，山壁一年到頭都在滴水。鐵道迷說，這裡的地從來沒有乾過。|https://www.marieclaire.com.tw/lifestyle/travel/64378
冷|走出車站只有一條小路，沒有第二條。所以在這裡很難迷路。|https://smiletaiwan.cw.com.tw/index.php/article/3537
冷|小路就貼在鐵軌旁邊，走著走著，火車會從你身邊開過去。|https://smiletaiwan.cw.com.tw/index.php/article/3537
冷|前面有一座橋，火車走，人也走，過了橋才看得到汽車。|https://smiletaiwan.cw.com.tw/index.php/article/3537
冷|2005 年，在這裡拍的短片《小站》，拿到了威尼斯影展的短片首獎。|https://smiletaiwan.cw.com.tw/article/7710
冷|小吃店的牆上貼著電影海報，因為電影就在旁邊的鐵軌拍的。|https://smiletaiwan.cw.com.tw/article/4281
冷|走一趟步道，可以看到三座瀑布：合谷、摩天，還有枇杷洞。|https://smiletaiwan.cw.com.tw/article/7710
冷|合谷瀑布大約四十公尺高，水分三段落下來，像一塊掛在山上的白布。|https://smiletaiwan.cw.com.tw/article/7710
老|步道口的碩仁國小已經沒有學生了，現在是大家上山前集合的地方。|https://smiletaiwan.cw.com.tw/article/7710
老|舊三貂嶺隧道 1922 年開通，以前載煤，後來載人，1985 年換了新隧道才休息。|https://newtaipei.travel/file/2135
冷|舊隧道關起來將近四十年，鐘乳石和蝙蝠就偷偷搬了進去。|https://newtaipei.travel/file/2135
冷|隧道的天花板黑黑的，那是以前蒸汽火車留下來的煤煙。|https://newtaipei.travel/file/2135
冷|隧道口有一片水，像鏡子一樣，可以照出上下兩個洞口。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E4%B8%89%E8%B2%82%E5%B6%BA/
冷|為了不吵醒蝙蝠，隧道裡的燈很暗，也不能開閃光燈。想去要先上網預約。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E4%B8%89%E8%B2%82%E5%B6%BA/
文|到不了的地方，不是遠，只是要換一種方法來。
文|水一直滴，山一直在聽。
文|分開走的兩條鐵路，在這裡還牽著手。
文|沒有馬路的地方，安靜會走得比較近。
#關山
老|關山以前叫「里壠」，是從阿美族語來的。據說是因為這裡有很多紅色的小蟲。|https://smiletaiwan.cw.com.tw/article/1830
冷|後來改叫關山，因為四周都是山，像門一樣關著這塊小平地。|https://smiletaiwan.cw.com.tw/article/1830
老|舊車站 1919 年就在了，以前從這裡運出去的是甘蔗和木材。|https://smiletaiwan.cw.com.tw/article/3404
冷|舊車站的屋頂尖尖的，樣子是學美國大草原上的穀倉。|https://smiletaiwan.cw.com.tw/article/7609/
冷|舊車站的牆上有半圓形的小窗，看久了，會覺得是房子在看你。|https://smiletaiwan.cw.com.tw/article/7609/
冷|舊車站旁邊留著站長宿舍。有人說，裡面好像會跑出動畫片裡的灰塵精靈。|https://smiletaiwan.cw.com.tw/article/7609/
冷|關山的路像棋盤，老一輩說：「在關山不怕迷路，一眼就看到底。」|https://smiletaiwan.cw.com.tw/article/1830
老|1937 年的時候，池上、鹿野這些地方，都歸關山管。|https://smiletaiwan.cw.com.tw/article/1830
老|以前有一間練劍道的「武德殿」，地板下藏著大水缸，用來吸走腳步聲。|https://smiletaiwan.cw.com.tw/article/1830
冷|老店大華行的招牌寫著「TEL: 68」。那時候，打電話只要兩個數字。|https://smiletaiwan.cw.com.tw/article/1830
老|大華行以前是關山最大的百貨公司，開了六十多年。|https://smiletaiwan.cw.com.tw/article/1830
老|車站附近的嘉賓旅社 1940 年先開食堂，後來才蓋成旅社，住過很多來做生意的人。|https://smiletaiwan.cw.com.tw/article/7609/
老|車站搬到新的地方以後，走進旅社的客人越來越少，它只好把門關上。|https://smiletaiwan.cw.com.tw/article/7609/
老|關山便當本來是一位太太幫在鐵路局上班的先生做的，同事聞到香味，也想要一份。|https://www.foodnext.net/life/placemaking/paper/5234571502
冷|便當從 1970 年賣到現在，一開始就是在關山的月台上賣的。|https://www.foodnext.net/life/placemaking/paper/5234571502
冷|以前碾米的工廠，現在叫「米國學校」，教大家一粒米是怎麼來的。|https://www.bella.tw/articles/travel&foodies/46788
冷|親水公園的湖水，是從地底下自己冒出來的。|https://smiletaiwan.cw.com.tw/article/7609/
冷|天后宮就在菜市場旁邊。柱子上面的葉子裝飾，有人說像一顆顆小白菜。|https://smiletaiwan.cw.com.tw/article/7609/
老|關山最紅的時候，一年來四十多萬人。現在人少了，店家卻說，比較喜歡這樣。|https://smiletaiwan.cw.com.tw/article/2775
文|池上有名，鹿野熱鬧，關山負責安靜。
文|稻子低頭的時候，不是難過，是長大了。
文|月台上的便當，打開蓋子，就是家的味道。
文|騎一圈回到原點，腳痠了，心卻變輕了。
#瑞穗
老|瑞穗以前叫「水尾」，因為好幾條溪流到這裡，才一起往大海去。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%91%9E%E7%A9%97-%E5%8F%A4%E5%9C%B0%E5%90%8D%EF%BC%9F/
冷|日文的「水尾」和「瑞穗」唸起來很像，加上這裡稻子長得好，就換了名字。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%91%9E%E7%A9%97-%E5%8F%A4%E5%9C%B0%E5%90%8D%EF%BC%9F/
老|更早的時候，阿美族人叫這裡「Koko」，是平原很寬闊的意思。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%91%9E%E7%A9%97-%E5%8F%A4%E5%9C%B0%E5%90%8D%EF%BC%9F/
冷|瑞穗溫泉剛流出來是透明的，碰到空氣才變成黃色，所以叫「黃金湯」。|https://today.line.me/tw/v3/article/a7YgwO
冷|它會變黃，是因為水裡有鐵，生鏽了。聞一聞，真的有鐵的味道。|https://today.line.me/tw/v3/article/a7YgwO
冷|溫泉放一陣子，水面會浮出白白的小片，像花瓣，大家叫它「溫泉花」。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E8%8A%B1%E8%93%AE%E7%91%9E%E7%A9%97%E4%BD%8F%E5%AE%BF/
老|溫泉是 1919 年發現的。日本人在山坡上蓋了一間招待所，取名「滴翠閣」。|https://smiletaiwan.cw.com.tw/article/3990
冷|山坡上那間老溫泉旅社，門口站著兩棵很大的茄冬樹。|https://smiletaiwan.cw.com.tw/article/3990
冷|舞鶴台地上站著兩根大石柱，大約三千年前就在了，比最老的廟還老很多。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E8%8A%B1%E8%93%AE%E5%8C%97%E8%BF%B4%E6%AD%B8%E7%B7%9A/
冷|石柱旁沒有說明書。是誰立的、為了什麼，現在只剩下阿美族留下來的神話。|https://trail.tacp.gov.tw/en/Keyword/318
老|北回歸線的標誌以前就在火車站旁邊，1933 年立的，後來鐵路要拓寬，才搬上山。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E8%8A%B1%E8%93%AE%E5%8C%97%E8%BF%B4%E6%AD%B8%E7%B7%9A/
冷|北回歸線會自己慢慢移動。現在真正的線，已經在標誌南邊一公里半的地方。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E8%8A%B1%E8%93%AE%E5%8C%97%E8%BF%B4%E6%AD%B8%E7%B7%9A/
老|舞鶴台地以前種的是咖啡，是臺灣很早就大片種咖啡的地方。|https://smiletaiwan.cw.com.tw/article/3957
老|咖啡之後換紅茶，紅茶賣不好了，大家又改種文旦。這片山坡一直在換衣服。|https://today.line.me/tw/v3/article/a7YgwO
冷|舞鶴的蜜香紅茶，2006 年在世界名茶比賽拿過金牌。|https://www.hk01.com/%E6%97%85%E9%81%8A/60413046/%E5%8F%B0%E7%81%A3%E6%97%85%E9%81%8A-%E8%8A%B1%E8%93%AE%E7%91%9E%E7%A9%97%E8%A1%8C%E7%A8%8B%E6%8E%A8%E8%96%A6-%E7%89%A7%E5%A0%B4-%E6%BA%AB%E6%B3%89-%E5%BF%85%E5%90%83%E7%BE%8E%E9%A3%9F%E5%92%8C%E7%99%82%E7%99%92diy%E9%AB%94%E9%A9%97
冷|有家小吃店的老闆也賣茶葉，就把綠茶粉加進肉圓皮，做出綠色的肉圓。|https://today.line.me/tw/v3/article/a7YgwO
冷|瑞穗牧場養了大約三百頭乳牛，還有鴕鳥。你可以拿牧草餵牠們。|https://travel.yam.com/article/128716
冷|另一間吉蒸牧場，用攝氏六十五度慢慢殺菌，想留住牛奶原來的味道。|https://smiletaiwan.cw.com.tw/index.php/article/2940
冷|2005 年，瑞穗在全臺灣三百多個鄉鎮裡，被選為「微笑之鄉」第一名。|https://www.cw.com.tw/article/5010020
文|水走到這裡會轉彎，人走到這裡會放慢。
文|泡在金黃色的水裡，一天的疲倦也會慢慢變軟。
文|牛不趕時間，草也不趕時間，只有我們帶著手錶。
文|石柱站了三千年，它大概覺得，你的煩惱很年輕。
#玉里
老|玉里以前叫「璞石閣」。璞石，就是還沒有磨開的玉。|https://smiletaiwan.cw.com.tw/article/7874
老|1917 年鐵路通到這裡，璞石閣就改名叫玉里，像是石頭終於被磨成了玉。|https://smiletaiwan.cw.com.tw/article/7874
冷|「璞石閣」還有別的說法：阿美族語裡有個很像的字，意思是蕨類。|https://smiletaiwan.cw.com.tw/article/7874
老|玉里大橋下以前有塊白色大石頭，不管水多大，它都會露出來，老人家叫它蝦蟆石。|https://smiletaiwan.cw.com.tw/article/7874
冷|有人說，那塊大石頭被切成五塊偷走以後，玉里才慢慢變得不熱鬧。|https://news.tvbs.com.tw/life/76955
冷|玉里是全臺灣面積最大的「鎮」，種稻的田也最多。|https://smiletaiwan.cw.com.tw/article/7874
冷|玉里下面有兩塊地球的板子碰在一起，一邊是歐亞板塊，一邊是菲律賓海板塊。|https://travel.yam.com/article/119613
冷|在玉富自行車道的舊鐵橋上，兩隻腳可以踩在不同的板塊上拍照。|https://supertaste.tvbs.com.tw/amp/travel/317884
老|這條自行車道以前是鐵路。火車改走新路，舊路就留給腳踏車。|https://supertaste.tvbs.com.tw/travel/309371
冷|沒有火車停的安通舊站，2009 年變成臺灣第一座「鐵馬驛站」，專門等腳踏車來。|https://supertaste.tvbs.com.tw/travel/309371
冷|往南邊的田裡有一座紅色拱橋，火車開過去的時候，像穿過一道彩虹。|https://supertaste.tvbs.com.tw/travel/309371
老|玉里麵以前叫「玉里大麵」。據說是一位福州師傅，配合大家的口味慢慢改出來的。|https://uptogo.com.tw/%e7%be%8e%e9%a3%9f/%e9%a3%9f%e5%93%81/%e4%b8%bb%e9%a3%9f/%e7%82%ba%e4%bb%80%e9%ba%bc%e5%8f%ab%e7%8e%89%e9%87%8c%e9%ba%b5%ef%bc%9f/
冷|玉里麵煮好不泡冷水，是用電風扇吹涼，一邊吹一邊翻，所以才會彈牙。|https://uptogo.com.tw/%e7%be%8e%e9%a3%9f/%e9%a3%9f%e5%93%81/%e4%b8%bb%e9%a3%9f/%e7%82%ba%e4%bb%80%e9%ba%bc%e5%8f%ab%e7%8e%89%e9%87%8c%e9%ba%b5%ef%bc%9f/
冷|一碗玉里麵上面會有三到五片瘦肉，那是它的身分證。|https://uptogo.com.tw/%e7%be%8e%e9%a3%9f/%e9%a3%9f%e5%93%81/%e4%b8%bb%e9%a3%9f/%e7%82%ba%e4%bb%80%e9%ba%bc%e5%8f%ab%e7%8e%89%e9%87%8c%e9%ba%b5%ef%bc%9f/
老|離車站不遠的山坡上有座玉里神社，荒廢了六十幾年，才又有人去找它。|https://news.tvbs.com.tw/life/76955
冷|去神社的路上，鳥居就站在人家的房子中間，很容易走過頭。|https://smiletaiwan.cw.com.tw/article/672
冷|有人排隊吃的橋頭臭豆腐，要用三鍋不一樣熱的油，炸三次。|https://supertaste.tvbs.com.tw/amp/travel/317884
冷|冰店會把花生加進木瓜牛奶，把檸檬加進鳳梨汁，喝過的人都會再來。|https://supertaste.tvbs.com.tw/travel/309371
老|以前有一條山路，從玉里旁的安通翻過海岸山脈，走到東邊的海。|https://vocus.cc/article/653f63d7fd8978000103f774
冷|安通有免費的泡腳池，桶子旁邊常常坐著聊天的老人家。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E7%8E%89%E9%87%8C%E6%80%8E%E9%BA%BC%E7%8E%A9%EF%BC%9F/
文|每塊石頭裡面，也許都住著一塊玉。
文|地球在這裡慢慢靠近，你也可以慢慢靠近一個人。
文|吃完麵再出發，路就會短一點。
文|舊鐵路沒有火車了，可是風還是照著時刻表來。
#合興
老|1960 年，高中生曾春兆睡過頭，火車走了。他想到今天要月考，就沿著鐵軌追上去。|https://news.tvbs.com.tw/life/321846
冷|他追了大約兩公里，在下一站九讚頭追上了。因為火車頭要去水泥廠拉車，會停一下。|https://news.tvbs.com.tw/life/321846
老|他怕留級，有個原因：火車上認識的那個女孩，是隔壁學校的第一名。|https://blog.udn.com/ll38/4301749
老|追火車的男孩和第一名的女孩，後來結婚了。|https://blog.udn.com/ll38/4301749
老|很多年後，臺鐵想廢掉這一站。當年的男孩和女孩一起回來，把車站認養下來。|https://travel.yam.com/article/122502
冷|「愛情車站」不是先想出來的廣告，是因為真的有這一對夫妻。|https://travel.yam.com/article/122502
老|這裡以前叫「十分寮」，是山裡的人砍樟樹、做樟腦的地方。|https://blog.udn.com/ll38/4301749
老|車站 1950 年底開始有火車，那時主要是為了運水泥。|https://blog.udn.com/ll38/4301749
冷|別看它小，最忙的時候，有十五個人在這裡上班。|https://blog.udn.com/ll38/4301749
老|水泥廠停工以後，這裡不用再運貨，車站就慢慢安靜下來了。|https://blog.udn.com/ll38/4301749
冷|車站在斜坡上，火車停不穩，所以旁邊另外鋪了一條平平的鐵軌，讓火車退進去。|https://blog.udn.com/ll38/4301749
冷|這種要倒車進站的車站很少見，阿里山的火車爬山也是用差不多的辦法。|https://blog.udn.com/ll38/4301749
冷|作業室旁邊有一整排、十四支扳鐵軌的把手。以前火車走哪一邊，都靠人用力扳。|https://blog.udn.com/ll38/4301749
冷|曾先生替車站的九棵龍柏都取了名字。小朋友記得住，他就送禮物。|https://news.tvbs.com.tw/life/321846
老|有人問他為什麼對車站這麼熟。他說，內灣線好像是為他蓋的。|https://news.tvbs.com.tw/life/321846
冷|這一兩年管理的人離開了，草長得比較高，愛心也舊了，但是火車還是會停。|https://udn.com/news/story/7324/9640612
文|有些車會走掉，有些人會等你。
文|如果你也有想追的事，今天就先跑一小段。
文|喜歡一個人，就是願意為了同一班車早起。
文|草長高了也沒關係，故事還站在月台上。
#橋頭
老|橋頭以前叫「橋仔頭」，意思很簡單，就是橋的那一頭。|https://supertaste.tvbs.com.tw/amp/food/312655
老|老街一開始只有幾間小店，所以叫「小店仔街」。|https://www.thenewslens.com/article/88668
老|臺灣第一間用機器做糖的工廠，1901 年在這裡動工，和車站是同一年。|https://uptogo.com.tw/?p=440472
冷|糖廠本來想蓋在麻豆。因為橋頭有水、有鐵路，離港口又近，才改到這裡。|https://uptogo.com.tw/?p=440472
冷|糖廠的老辦公室看起來很優雅，屋頂的矮牆卻藏著小方洞，是用來伸出槍的。|https://uptogo.com.tw/?p=440472
冷|載甘蔗的小火車叫「五分車」，因為它的鐵軌寬度，大約只有標準鐵軌的一半。|https://uptogo.com.tw/?p=440472
老|糖廠裡有一尊黑色的觀音，1902 年就來了，是照著日本奈良一座古寺的觀音做的。|https://uptogo.com.tw/?p=440472
冷|據說觀音本來是金色的。廠裡有銅被偷走，大家怕祂也不見，就把祂塗黑了。|https://uptogo.com.tw/?p=440472
冷|做糖剩下的糖蜜，還能變成酒精。1908 年，這裡就有工廠專門做這件事。|https://uptogo.com.tw/?p=440472
老|戰爭的時候，酒精可以當燃料，所以糖廠也變成被轟炸的目標，廠裡留著防空洞。|https://uptogo.com.tw/?p=440472
冷|糖廠裡以前有一座神社。現在神社不見了，兩隻石頭狛犬還守在那裡。|https://uptogo.com.tw/?p=440472
老|機器在 1990 年代末停了。工廠沒有拆，巨大的機器還留在原來的地方。|https://smiletaiwan.cw.com.tw/article/4425
冷|糖廠的老辦公室把地板架高，讓風從底下吹過去，是以前沒有冷氣的辦法。|https://smiletaiwan.cw.com.tw/article/4425
老|糖廠的小孩以前搭運糖的小火車去上學，手上常常還拿著一枝冰。|https://smiletaiwan.cw.com.tw/article/4425
冷|糖廠有一種紅豆酵母冰，第一口有點怪，第二口就懂了。|https://smiletaiwan.cw.com.tw/article/4425
老|以前種甘蔗的人會說：「第一憨，種甘蔗給會社磅。」意思是，秤多重都是別人說了算。|https://ir.lib.nycu.edu.tw/handle/11536/34619?locale=en
冷|在橋頭，臺鐵、捷運和糖廠的小火車會碰在一起，三種火車，三種大小。|https://smiletaiwan.cw.com.tw/article/7235
冷|隔壁的捷運橋頭糖廠站有一位貓站長，名字叫「蜜柑」。|https://smiletaiwan.cw.com.tw/article/7235
冷|天氣好的中午抬頭看看，有時候會看到大冠鷲在糖廠上面慢慢繞圈。|https://smiletaiwan.cw.com.tw/article/7235
老|日本時代的舊車站還在，就在新車站旁邊，退休以後變成一間小小的展覽館。|https://roc-taiwan.org/jp_ja/album/17/photo/23746.html
文|過了橋，日子就變甜一點。
文|機器睡著了，糖的味道還醒著。
文|小火車開得很慢，因為它知道沿路都值得看。
文|走累了就吃一枝冰，今天的煩惱會先融化。
#高雄
老|以前要去臺北讀書的年輕人，都要先來這裡擠火車。|https://news.pts.org.tw/article/732868
老|老車站 1941 年啟用。屋頂像皇帝戴的帽子，所以大家叫它「帝冠車站」。|https://www.chinatimes.com/realtimenews/20210920000002-260421
冷|退後幾步再看一次，整座老車站的樣子，很像一個「高」字。|https://news.pts.org.tw/article/490252
老|2002 年，鐵路要搬到地下，老車站擋在路中間。大家捨不得拆，決定把它整座搬走。|https://tcmb.culture.tw/zh-tw/normal01/678
冷|老車站重 2500 噸，卻被推著走了 82.6 公尺，像穿上溜冰鞋一樣。|https://tcmb.culture.tw/zh-tw/normal01/678
冷|搬家的時候，它一小時只走 60 公分，比蝸牛還慢。|https://news.pts.org.tw/article/490252
老|離開的那一晚，很多人唱著《再會啦！車站》，送走最後一班車。|https://www.chinatimes.com/realtimenews/20210920000002-260421
老|左營高中舞蹈班在老車站前跳舞送它。十九年後它要回來，同一支舞又跳了一次。|https://news.pts.org.tw/article/541185
冷|回家比離家更難。要先用 47 支千斤頂，把車站慢慢抬高將近四公尺，才能往回推。|https://news.pts.org.tw/article/525779
冷|抬高的時候，還要用電腦盯著，每個角落都要一樣高，老車站才不會受傷。|https://news.pts.org.tw/article/525779
老|2021 年 9 月，離家十九年的老車站，終於回到中山路的正前方。|https://news.pts.org.tw/article/546445
冷|站前有一隻紅鯉魚，代表這裡的老地名「大港埔」。老車站搬家，牠也跟著搬。|https://news.ltn.com.tw/news/life/breakingnews/3646434
冷|老車站的磚和瓦是特別訂做的，外面買不到，所以修起來很花時間。|https://news.pts.org.tw/article/732868
老|老車站不當車站以後，做過「高雄願景館」，也當過鐵路的展覽館。|https://newtalk.tw/news/view/2021-02-23/540401
冷|新車站是荷蘭的建築師設計的，衛武營也是他們的作品。|https://travel.yam.com/article/108098
冷|設計的人說，臺灣人有大事都在廟口，所以他想把車站也做成一個「廟口」。|https://www.thenewslens.com/article/41758
冷|抬頭看看，天花板上一片一片白白的，是設計師放在車站裡的雲。|https://smiletaiwan.cw.com.tw/index.php/article/7821
冷|那片雲的上面是一座長長的花園，叫「高雄綠之丘」，可以騎腳踏車從車站頭上過去。|https://smiletaiwan.cw.com.tw/index.php/article/7821
冷|火車 2018 年搬到地下。以前被鐵路分成兩邊的城市，終於連在一起了。|https://travel.yam.com/article/108098
文|連車站都能搬走再回來，人也可以。
文|港都的風很大，正好把不開心吹走。
文|每個離開的人，都把一點點自己留在月台上。
文|你不用走很快，老車站一小時也才走六十公分。
#鶯歌
老|山坡上有一塊大石頭，看起來像一隻縮著翅膀的鸚鵡，鶯歌的名字就是這樣來的。|https://uptogo.com.tw/?p=660328
老|傳說石頭本來是一隻會吐霧的大鳥，鄭成功的軍隊迷了路，只好用大砲把牠打下來。|https://smiletaiwan.cw.com.tw/article/771
冷|傳說裡有兩隻鳥。一隻變成鶯歌石，另一隻掉到河對岸，變成三峽的鳶山。|https://smiletaiwan.cw.com.tw/article/771
冷|不過，歷史上鄭成功的軍隊並沒有到過北部。這隻鳥，等於白白挨了一砲。|https://digital.ceramics.ntpc.gov.tw/zh-tw/eLibrary/D14_4_1897.htm
冷|鶯歌石大約有三層樓高，一百多公噸重。石洞裡藏著一塊日本時代的石碑。|https://uptogo.com.tw/?p=660328
老|鶯歌還有一個名字叫「硘仔鎮」。硘仔是臺語，說的就是碗盤這些陶瓷。|https://smiletaiwan.cw.com.tw/article/771
老|1804 年，一位姓吳的師傅從泉州坐船過來，在附近的兔子坑開始燒陶。|https://digital.ceramics.ntpc.gov.tw/zh-tw/eLibrary/D14_4_1897.htm
老|後來漳州人和泉州人打架，做陶的人逃到尖山埔躲起來，那裡就變成現在的老街。|https://smiletaiwan.cw.com.tw/article/771
冷|為什麼選尖山埔？那裡有斜坡，適合蓋長長的窯，土也夠黏。|https://digital.ceramics.ntpc.gov.tw/zh-tw/eLibrary/D14_4_1897.htm
冷|燒陶要用的木頭和煤炭，都在後面的山裡。土、水、火，鶯歌自己全都有。|https://www.cw.com.tw/article/5130973?template=fashion
冷|做窯的人常說：「燒十窯，破九窯。」打開窯門以前，誰也不知道結果。|https://smiletaiwan.cw.com.tw/index.php/article/2736
老|1965 年，許家想改做磁磚，連續燒壞十九窯。阿嬤把首飾拿去當，才救回工廠。|https://smiletaiwan.cw.com.tw/index.php/article/2736
冷|以前有一種「丹青碗」，碗上刻著竹子、鶴和荔枝。荔枝的意思，是祝你有很多孩子。|https://smiletaiwan.cw.com.tw/index.php/article/2736
冷|做陶的人也有自己的神。以前工廠輪流把陶神請回家，一家住一年。|https://smiletaiwan.cw.com.tw/index.php/article/2736
冷|1974 年的時候，全臺灣十間陶瓷廠，有八間以上開在鶯歌。|https://city.gvm.com.tw/article/92240
冷|碗、花瓶、磁磚、馬桶，還有工廠用的零件，在鶯歌這個小鎮全都做得出來。|https://smiletaiwan.cw.com.tw/article/771
老|火車還沒有來的時候，東西都靠大漢溪的船運。火車來了，船就慢慢不見了。|https://www.thenewslens.com/article/26785
老|鶯歌車站 1922 年才搬到現在的地方，因為那一年，鐵路換了一條路走。|https://digital.ceramics.ntpc.gov.tw/zh-tw/eLibrary/D14_4_1897.htm
老|以前最熱鬧的不是陶瓷老街，是車站前的文化路，還有小臺車可以坐到三峽。|https://city.gvm.com.tw/article/99163
冷|老街上有一棟老房子，牆上有個大大的「K」，因為屋主姓王，王就是 King。|https://today.line.me/tw/v3/article/q8yE0x
文|土要先捏過、燒過，才能裝得下一碗熱湯。
文|手拉出來的杯子不會一模一樣，你也是。
文|燒壞了十九次，第二十次還是要把火點起來。
文|挑一個喜歡的碗回家，明天的早餐會比較好吃。
#基隆
老|基隆以前叫「雞籠」。有人說是因為山像雞籠，也有人說是從原住民的話來的。|https://www.thenewslens.com/article/16050
老|清朝的時候，政府覺得「雞籠」不夠好聽，就換成聲音很像的「基隆」。|https://www.thenewslens.com/article/16050
老|臺灣第一段鐵路就在這裡，是劉銘傳開始蓋的，從基隆慢慢通到新竹。|https://smiletaiwan.cw.com.tw/article/4080
老|為了讓火車過山，工人花了三十個月，挖出臺灣第一個火車山洞「獅球嶺隧道」。|https://smiletaiwan.cw.com.tw/article/656
冷|山洞南邊的門上有四個字「曠宇天開」，是劉銘傳寫的。|https://smiletaiwan.cw.com.tw/article/656
冷|第一台火車頭叫「騰雲號」，是從德國買來的。騰雲，就是坐著雲飛起來。|https://smiletaiwan.cw.com.tw/article/4080
冷|舊山洞又陡又彎，有時候火車爬不過去，要靠人在後面推。|https://smiletaiwan.cw.com.tw/article/656
冷|那麼辛苦挖好的山洞，只用了七年多就退休了。|https://smiletaiwan.cw.com.tw/article/656
老|1908 年，基隆有一座紅磚做的車站，有高高的鐘塔，很多人說它是臺灣最美的車站。|https://news.ltn.com.tw/amp/news/local/paper/860664
冷|鐘塔不只好看。火車時間到了就開，不等人，臺灣人從那時候開始學會看時鐘。|https://smiletaiwan.cw.com.tw/article/4080
老|那座漂亮的車站在 1967 年拆掉了，現在只能在老照片和畫裡看到它。|https://smiletaiwan.cw.com.tw/article/656
冷|老車站留下一小段鐵做的雨棚，三十公尺長，上面有彎彎的花草，是用鉚釘拼起來的。|https://news.pts.org.tw/article/720843
老|雨棚生鏽了，差一點被拆掉。很多喜歡火車的人一起去說情，才把它留下來。|https://news.pts.org.tw/article/720843
冷|基隆是縱貫線的起點。有一根木牌寫著「縱貫線起點」，鐵路就從這裡開始算第一步。|https://news.ltn.com.tw/amp/news/local/paper/860664
冷|車站對面的老房子，以前把正對車站的大門封起來，據說是怕和車站的大門相沖。|https://smiletaiwan.cw.com.tw/article/4080
冷|海洋廣場有一排「KEELUNG」大字，抬頭看山上，虎仔山那邊也有一排。|https://www.thenewslens.com/article/16050
老|廟口夜市的廟，1873 年就在了。那時候廟的旁邊不是小吃攤，是一片稻田。|https://www.thenewslens.com/article/16050
冷|基隆雨很多，所以叫「雨都」。有一年中元祭，路上面掛滿了彩色的雨傘。|https://news.ltn.com.tw/news/Keelung/paper/1393548
老|基隆的中元祭從 1855 年開始。以前打過架的人，改成每年輪流一起辦祭典。|https://smiletaiwan.cw.com.tw/article/2105
冷|祭典的晚上，大家會把水燈放到海上，替看不見的朋友照路。|https://www.thenewslens.com/article/185995
文|鐵路從這裡開始數，你也可以從今天開始數。
文|下雨也沒關係，基隆本來就是濕濕的才好看。
文|船要走的時候會叫一聲，像在說：我會再回來。
文|忘記帶傘的人，會走得比較慢，也看得比較多。
#三坑
老|三坑這個名字很老實：這裡是第三個開始挖煤的坑道，前面還有一坑和二坑。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
老|以前載煤的小車和卡車跑來跑去，晴天滿天都是煤灰，雨天滿地都是黑泥。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
冷|車站旁邊的龍安街，以前不是馬路，是載煤的小鐵路。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
冷|以前堆煤炭的空地，現在已經變成大樓，大家在上面睡覺、吃飯。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
冷|鐵路和一條小河把這裡切得一塊一塊的，不好蓋大樓，老房子才留了下來。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
老|三坑站很年輕，2009 年才開。火車在旁邊跑了一百多年，終於願意在這裡停。|https://www.wikiwand.com/en/articles/Sankeng_railway_station
冷|只有區間車會在這裡停，快車都是咻一下就過去了。|https://www.wikiwand.com/en/articles/Sankeng_railway_station
冷|三坑和八堵中間要過「竹仔嶺隧道」，現在火車走的，已經是第三代山洞了。|https://news.ltn.com.tw/news/local/paper/875488
老|第二代山洞 1923 年開始用，是紅磚砌的，像半個圓，一直用到 2008 年才退休。|https://news.ltn.com.tw/news/local/paper/875488
冷|退休的磚造山洞有 550 公尺長，有人想過把它改成腳踏車道，一路騎到淡水。|https://news.ltn.com.tw/news/local/paper/875486
冷|巷子裡有一間地藏庵，裡面的地藏菩薩是坐船從日本來的。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
冷|走到山坡上的嚴放寺往後看，可以看到基隆港，天氣好連九份那邊都看得到。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E9%BE%8D%E5%AE%89%E8%A1%97%E5%9F%BA%E9%9A%86/
冷|附近有一間老店賣「菜頭滷」，就是一大鍋熱熱的滷蘿蔔，冬天吃最好。|https://bunnyann.tw/braisedcabbage/
文|不是每一站都要很有名，有人在這裡下車回家，就夠了。
文|煤挖完了，燈還亮著。
文|快車看不到的風景，慢車都幫你留著。
#八堵
老|基隆河邊有五堵、六堵、七堵，八堵是最後一個。坐火車就像在數數字。|https://uptogo.com.tw/?p=848565
老|有人說「堵」是土牆。以前的人怕被搶，搬到哪裡，就在哪裡蓋一道牆。|https://uptogo.com.tw/?p=848565
冷|也有人說「堵」不是人蓋的，是河邊的小山。它站在河轉彎的地方，像一面牆。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%82%BA%E4%BD%95%E5%8F%AB%E4%B8%83%E5%A0%B5%EF%BC%9F/
老|大家編過一個笑話：以前有一隻很會跑的雞，派五個人去堵，堵不到，派七個人也堵不到。|https://uptogo.com.tw/?p=848565
老|最後派了八個人，終於把雞堵住，關進籠子，所以再過去的那一站叫「雞籠」。|https://uptogo.com.tw/?p=848565
冷|另一個笑話說，這裡早上五點到八點都會塞車，所以才叫五堵到八堵。|https://uptogo.com.tw/?p=848565
冷|火車在八堵分成兩邊，一邊去基隆看港口，一邊去宜蘭看大海，上車前要看清楚。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E9%90%B5%E5%85%AB%E5%A0%B5/
冷|走出八堵車站，第一個看到的不是馬路，是一面高高的山壁。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E9%90%B5%E5%85%AB%E5%A0%B5/
老|以前從臺北坐火車去花蓮，八堵是一定會停的大站。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E9%90%B5%E5%85%AB%E5%A0%B5/
老|後來七堵蓋了新車站，很多快車改去那邊停，八堵就慢慢安靜下來。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E9%90%B5%E5%85%AB%E5%A0%B5/
冷|早上很早的時候，還有幾班往平溪的小火車，是從八堵開出去的。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%8F%B0%E9%90%B5%E5%85%AB%E5%A0%B5/
老|臺灣第一個火車山洞，就是從基隆挖到八堵這一邊，一共挖了三十個月。|https://smiletaiwan.cw.com.tw/article/656
冷|山洞靠八堵的這一邊是紅磚做的門，另一邊直接鑿在石頭上，兩邊長得不一樣。|https://smiletaiwan.cw.com.tw/article/656
文|分開的鐵軌沒有吵架，只是各自想去看不一樣的海。
文|一出門就碰到山，那就先抬頭看看天空。
文|追了很久都追不到的東西，也許多叫幾個朋友就好了。
#七堵
老|1890 年，一個蓋鐵路的工人在河邊洗便當盒，洗著洗著，盒子裡出現了亮亮的金沙。|https://smiletaiwan.cw.com.tw/article/8947
老|消息傳開以後，好多人跑來基隆河淘金，一路往上游找，後來才找到九份的金山。|https://smiletaiwan.cw.com.tw/article/8947
冷|所以，臺灣的淘金故事，是從一個沒洗乾淨的便當盒開始的。|https://smiletaiwan.cw.com.tw/article/8947
老|七堵的老車站，有人說 1897 年就在了，是臺灣年紀最大的木頭車站。|https://smiletaiwan.cw.com.tw/article/656
冷|老車站是用檜木蓋的。下過雨以後繞著它走一圈，還聞得到木頭的香味。|https://smiletaiwan.cw.com.tw/article/656
冷|老車站的柱子和橫梁是用缺口扣在一起的，像積木一樣，不太用釘子。|https://www.funtime.com.tw/blog/?p=181750
老|2007 年老車站要搬家，工人把它拆開，每一塊木頭都編上號碼，再一塊一塊拼回去。|https://www.funtime.com.tw/blog/?p=181750
冷|它搬得不遠，只有三十公尺，大概就是從客廳搬到巷口。|https://www.funtime.com.tw/blog/?p=181750
冷|老車站的屋頂混了兩種樣子，一邊像普通房子，一邊像日本的廟。|https://uptogo.com.tw/%E6%97%85%E9%81%8A/%E5%93%AA%E5%80%8B%E7%81%AB%E8%BB%8A%E7%AB%99%E6%9C%80%E5%A5%BD%E7%8E%A9%EF%BC%9F/
冷|老車站後面還留著一小段鐵軌和月台，只是再也沒有火車會來。|https://smiletaiwan.cw.com.tw/article/656
老|以前老師住的紅磚宿舍空下來以後，大樹的根爬滿牆壁，房子就變成了樹屋。|https://smiletaiwan.cw.com.tw/index.php/article/4261
老|傳說有兄弟在山上躲雨，把爸爸的骨頭先放在一個洞裡，隔天洞口就被藤蔓蓋住了。|https://smiletaiwan.cw.com.tw/index.php/article/4261
老|看風水的人說那裡叫「猴探井」，是好地方，不要動。後來那家人真的靠煤礦發達了。|https://smiletaiwan.cw.com.tw/index.php/article/4261
冷|七堵的菜市場藏著很多好吃的，有咖哩麵、臭粿仔，還有營養三明治。|https://smiletaiwan.cw.com.tw/article/2829
冷|有人去吃早餐，米粉湯和米苔目都想吃，老闆就讓他各點半碗。|https://smiletaiwan.cw.com.tw/article/2829
冷|臺鐵比賽誰的排骨便當最好吃，七堵的廚房拿過冠軍。|https://city.gvm.com.tw/article/131130
文|最亮的東西，有時候是在洗碗的時候發現的。
文|搬家也沒關係，把每一塊自己編好號碼，就不會弄丟。
文|兩樣都想要的時候，問問看可不可以各一半。
文|沒有火車的月台，還是很適合等一個人。
#百福
冷|百福夾在五堵和七堵中間。照順序應該叫「六堵」，卻拿到了一個很吉利的名字。|https://uptogo.com.tw/?p=848565
老|車站 2007 年才開，是為了讓住在附近的人，不用再跑到隔壁站坐車。|https://www.wikiwand.com/en/articles/Baifu_railway_station
冷|這裡只有區間車會停。早上和晚上，月台上大多是上班、上學的人。|https://www.wikiwand.com/en/articles/Baifu_railway_station
冷|附近的路也很有福氣，有福一街、福二街，還有百一街、百二街。|https://rent.591.com.tw/22514533
冷|從車站過馬路有一座天橋，八十五公尺長，屋頂彎彎的，下雨天也不會淋濕。|https://www.cna.com.tw/news/aloc/201710050226.aspx
冷|百福公園是基隆第二大的公園，裡面有一塊濕地，住著赤蛙和豆娘。|https://wantrich.chinatimes.com/news/20260404900060-420501
冷|公園的溜滑梯做成一隻大赤蛙。小朋友從青蛙身上溜下來，真的青蛙在旁邊看。|https://news.ltn.com.tw/news/life/breakingnews/5392177
冷|社區裡的百福宮在三樓，要爬樓梯上去，才能跟媽祖打招呼。|https://vocus.cc/article/5f3e58cefd89780001261038
冷|基隆河在這裡轉了一個大彎，像是捨不得走太快。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%82%BA%E4%BD%95%E5%8F%AB%E4%B8%83%E5%A0%B5%EF%BC%9F/
老|人家說臺鐵的站名有五堵、七堵、八堵，少了六堵。其實六堵還在，只是沒有車站。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%82%BA%E4%BD%95%E5%8F%AB%E4%B8%83%E5%A0%B5%EF%BC%9F/
文|一百個福氣聽起來很多，其實一天找到一個就夠了。
文|青蛙不趕火車，牠只等下雨。
文|天橋有屋頂，是有人想到你可能沒帶傘。
#五堵
老|紅磚砌的五堵舊山洞有一百多歲了。以前是火車走的，現在換腳踏車走。|https://travel.yam.com/article/125425
冷|山洞南邊的門上刻著「見可而進」四個大字，意思是：看清楚了，再往前走。|https://news.ltn.com.tw/news/local/paper/875488
冷|山洞兩邊的門做得像城堡的門，火車進去的時候，好像要去攻城。|https://news.ltn.com.tw/news/local/paper/875488
老|山洞沒人用的那些年，附近的小孩都被大人警告：「不可以跑去山洞玩！」|https://travel.yam.com/article/125425
冷|現在山洞裡點了壁燈，下雨也淋不到，變成大人和小孩散步的地方。|https://travel.yam.com/article/125425
老|以前汐止山上挖出來的煤，會用臺車一車一車推到五堵車站，再搭火車走。|https://vocus.cc/article/67a428d4fd8978000184d4cd
冷|腳踏車道旁邊還有一條載水泥的鐵路。有小朋友每次都在那裡等「幸福水泥號」。|https://travel.yam.com/article/115209
冷|從五堵騎腳踏車穿過老山洞，就會從新北市騎到基隆市，不用爬山。|https://smiletaiwan.cw.com.tw/article/2469
老|有人帶爸媽回來散步，才知道他小時候走的地方，也是爸媽年輕時走的地方。|https://vocus.cc/article/641ecd37fd89780001323f11
冷|從五堵一路沿著河騎到圓山，大約三十三公里，全部都有河陪你。|https://smiletaiwan.cw.com.tw/article/2469
冷|五堵有兩個：北邊的屬於基隆，南邊的屬於汐止。一個名字，住在兩個城市。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E7%82%BA%E4%BD%95%E5%8F%AB%E4%B8%83%E5%A0%B5%EF%BC%9F/
文|看清楚了再往前走，慢一點也沒關係。
文|山洞最黑的地方，離出口已經不遠了。
文|大人說不可以去的地方，長大以後可以牽著他們一起去。
#汐止
老|汐止以前叫「水返腳」。海水漲潮會一路推到這裡，然後轉身回家。|https://www.cw.com.tw/article/5128481
冷|「汐止」也是同一個意思：潮汐走到這裡，就停了。|https://www.cw.com.tw/article/5128481
老|也有人說，是因為前面的水太急，船開不上去，只好在這裡把貨搬下來。|https://vocus.cc/article/67a428d4fd8978000184d4cd
老|以前的讀書人喜歡坐在河邊，聽水輕輕碰到沙子的聲音，還替它取名叫「灘音」。|https://www.cw.com.tw/article/5128481
老|汐止是因為船才熱鬧的。有人說，兩百多年前這裡就有一條街了。|https://www.cw.com.tw/article/5128481
老|送信的人走淡蘭古道去宜蘭，會在這裡停下來吃飯、休息，再繼續走。|https://vocus.cc/article/610f78f2fd89780001430676
老|後來山上種滿了茶，整條街都是曬茶葉的香味，水返腳變成賣茶的地方。|https://vocus.cc/article/67a428d4fd8978000184d4cd
老|再後來，大家發現山裡有煤，種茶的人放下籃子，拿起鏟子去挖煤。|https://www.cw.com.tw/article/5128481
老|有一位靠煤和金子發財的老闆，蓋了一座很大的花園叫「斯園」，現在已經不見了。|https://city.gvm.com.tw/article/107516
老|老街有一間做紅龜粿的店，1897 年就開了，比爺爺的爺爺還老。|https://vocus.cc/article/67a428d4fd8978000184d4cd
冷|紅龜粿裡面可以包紅豆、花生，也可以包鹹的綠豆和菜脯。|https://vocus.cc/article/67a428d4fd8978000184d4cd
冷|老街有一間建順茶行，已經開了一百多年，以前附近山上的茶都會送到那裡。|https://newtaipei.travel/file/1167
冷|車站的高架橋下面有一小段很老的鐵路，是清朝劉銘傳蓋的，躲在那裡一百多年。|https://vocus.cc/article/67a428d4fd8978000184d4cd
冷|菜市場的牆上寫著像九九乘法表的東西，其實是老闆先算好，買幾個多少錢。|https://vocus.cc/article/641ecd37fd89780001323f11
冷|爬上大尖山，可以同時看到臺北 101 和海上的基隆嶼。|https://today.line.me/tw/v2/article/oqwwm76
老|以前下大雨汐止常常淹水。後來上游挖了一條路讓水先流進海裡，才慢慢不淹了。|https://udn.com/news/story/120910/8828015
文|連海水都知道，走到累了就該回家。
文|河邊的聲音很小，要很安靜的人才聽得到。
文|今天先到這裡就好，這不叫放棄，叫汐止。
文|水來過很多次，可是大家還是把店門打開。
#汐科
冷|汐科不是一個老地名，是「汐止科學園區」的意思，車站 2007 年才開。|https://www.nownews.com/news/6760367
冷|這座車站又細又長，從頭走到尾大約六百公尺，可以當成今天的運動。|https://www.nownews.com/news/6760367
冷|進了站還不能馬上搭車，要先走一段長長的路，才會看到月台。|https://udn.com/news/story/7323/9200754
冷|為什麼這麼長？因為旁邊沒有空地了，車站只好沿著鐵路一直拉長。|https://udn.com/news/story/7323/9200754
老|剛開的時候，這裡只是一座三個人就能照顧的小車站。|https://www.ly.gov.tw/EngPages/Detail.aspx?nodeid=4851&pid=9079
冷|現在每天有兩萬多人在這裡上下車，比很多老車站都還要忙。|https://udn.com/news/story/7323/9200754
老|開站以前，本來想裝會動的地板讓大家少走一點，可是錢不夠，就沒有裝了。|https://www.ly.gov.tw/EngPages/Detail.aspx?nodeid=4851&pid=9079
冷|月台有一點斜斜的，行李箱會自己想去旅行，記得要抓好。|https://udn.com/news/story/7266/9200103
冷|因為人太多，車站中間又多開了一個門，讓大家不用都擠在兩邊。|https://udn.com/news/story/7323/9200754
文|大家都走得很快，你可以走慢一點，幫他們看一下天空。
文|路長一點也好，可以把今天想完，再上車。
文|下班的月台上，每個人手上都提著一點點累，和一點點想家。
#南港
老|南港以前有一個停船的小港口，剛好在河的南邊，和汐止的「北港」對望。|https://www-ws.gov.taipei/001/Upload/public/Attachment/54101515550.pdf
冷|南港的山上是包種茶的故鄉。一百多年前，兩個從福建來的人在這裡做出清香的茶。|https://smiletaiwan.cw.com.tw/article/4996
老|聽說以前山的另一邊做的茶，要賣到國外，還會借用「南港」的名字。|https://vocus.cc/article/663c5ff2fd897800010c52a9
冷|為什麼種滿桂花？因為以前流行把花香薰進茶裡，茶葉喝起來就有花的味道。|https://city.gvm.com.tw/article/84483
冷|這裡的桂花一年四季都會開，又小又白，秋天的時候最香。|https://city.gvm.com.tw/article/84483
老|山上有一位外號「桂花達人」的老闆，以前茶廠要桂花，大多去找他買。|https://city.gvm.com.tw/article/84483
冷|走在桂花步道上，腳邊有黑黑的小石頭，那是以前挖煤留下來的。|https://city.gvm.com.tw/article/84483
老|後來山下蓋了好多工廠，煙囪一支接一支，天空是黑的，大家就叫它「黑鄉」。|https://blog.udn.com/hw1123/6926271
老|工廠慢慢搬走了。黑黑的天空不見了，以前的煙囪，現在變成高高的大樓。|https://blog.udn.com/hw1123/6926271
冷|車站旁邊有一間「瓶蓋工廠」，以前酒瓶和汽水瓶上面的蓋子，很多都在這裡做。|https://www-ws.gov.taipei/001/Upload/public/Attachment/54101515550.pdf
老|瓶蓋工廠差一點被拆掉，附近的人跑去求情，才把它和快兩百棵老樹留下來。|https://news.pts.org.tw/article/252021
冷|工廠裡面藏著戰爭時候的防空洞，現在大家在裡面看展覽。|https://news.pts.org.tw/article/252021
冷|山上有一棟很大的土角厝，用泥土做的磚蓋的，旁邊的老樟樹兩百多歲了。|https://blog.udn.com/hw1123/6926271
冷|老樟樹的樹洞裡，住過貓頭鷹。|https://blog.udn.com/hw1123/6926271
冷|捷運南港站的椅子做成小船的樣子，坐下來，就像在以前的渡船頭等船。|https://smiletaiwan.cw.com.tw/article/4996
文|天空黑過，也還是會變藍。
文|桂花開得很小聲，要走慢一點才聞得到。
文|瓶蓋很小，可是少了它，氣泡就跑光了。
文|有些香味，是花和茶一起等了一整晚才有的。
#松山
老|松山以前叫「錫口」。有人說是從原住民的話來的，意思是河轉彎的地方。|https://travel.yam.com/article/141105
冷|捷運站的天花板上有一片會流動的光，像花也像水，名字就叫「河流彎曲之處」。|https://travel.yam.com/article/141105
老|錫口靠著河，船多、人多、茶樓也多，熱鬧到有人叫它「小蘇州」。|https://travel.yam.com/article/141105
老|傳說有一位和尚背著媽祖到處走，走到錫口，遇見好多同鄉，就決定留下來蓋廟。|https://www.taiwan.net.tw/m1.aspx?sno=0001090&id=227
老|為了蓋這座廟，大家存錢存了十幾年，1753 年才開始動工。|https://www.taiwan.net.tw/m1.aspx?sno=0001090&id=227
老|以前錫口有一位產婆叫杜玉娘，幫人接生從來不收錢。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=227
冷|她過世以後，大家替她做了一尊像。別的廟都是十二位婆姐，只有這裡有十三位。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=227
冷|廟的屋頂上有青龍。傳說青龍會管水，可以保護房子不會失火。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=227
冷|廟門口的一對石獅子兩百多歲了，圓圓胖胖的，不像別的獅子那麼兇。|https://smiletaiwan.cw.com.tw/article/7206
老|石獅子也走失過。修廟的時候被放在別的地方，後來才被找到，請回門口坐好。|https://us.trip.com/travel-guide/taipei/ciyou-temple-13425818/travel-image-110551643/
冷|廟裡的虎爺由土地公照顧。據說牠是替神明跑腿的老虎，還有一點野，要有人看著。|https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=227
老|火車還沒來的時候，挑夫會在廟門口等船，貨一到，就挑著走路去艋舺。|https://vocus.cc/article/6481eba4fd89780001f8e7fd
老|河邊的生意變少以後，這條街安靜了好久，1987 年變成夜市，人又回來了。|https://travel.yam.com/article/141105
冷|廟附近有一座會動的大時鐘，是跟日本的松山市交朋友做的，裡面有媽祖和千里眼。|https://travel.yam.com/article/141105
老|松山以前有很多做磚的窯，用附近的黏土，一天可以做出快兩萬塊磚。|https://foreignersintaiwan.com/blog/monuments-to-taipeis-past-smokestacks
冷|據說這裡的磚特別硬，總統府的牆上也有從這裡搬去的磚。|https://foreignersintaiwan.com/blog/monuments-to-taipeis-past-smokestacks
文|對別人好的人，會被記得很久很久。
文|河會轉彎，所以它才能經過這麼多人的家。
文|走失的獅子都會回來，你丟掉的東西也許也會。
文|夜市的燈亮起來，是在說：今天辛苦了，吃飽再走。
#臺北
老|現在的臺北車站，已經是第四代了。|https://www.cardu.com.tw/news/detail.php?ns_pk=30252&nt_pk=27
老|第一代臺北車站是木頭蓋的，在大稻埕，清朝的時候就有了。|https://www.ctee.com.tw/news/20210224700230-431001
老|第二代搬到現在的位置，是紅磚做的。一出門走到底，就是現在的臺灣博物館。|https://www.ctee.com.tw/news/20210224700230-431001
老|以前和朋友約見面，都會說：「火車站前面的噴水池見。」|https://www.techbang.com/posts/86629-north-city-map-shuttle-time-taipei-station-where-we-walked
冷|等人的時候，大家就數計程車。那時候計程車什麼顏色都有，紅色的最多。|https://www.techbang.com/posts/86629-north-city-map-shuttle-time-taipei-station-where-we-walked
冷|大廳的地板一格黑、一格白。你看看，坐在地上的人，幾乎都選黑色的格子。|https://www.thenewslens.com/article/80974
冷|有人真的去問為什麼。大家說：黑色看起來比較不髒，也比較不會被注意到。|https://www.thenewslens.com/article/80974
冷|有一陣子，黑色的格子上貼滿了笑臉，白色的格子上寫著十種語言的「微笑」。|https://news.pts.org.tw/article/486681
冷|地下街像一座大迷宮。有人只是要找一個出口，走了二十分鐘還沒走到。|https://city.gvm.com.tw/article/116977
老|迷宮的轉角以前站著一個「鳥人」：女孩的身體，鳥的頭，手裡拿著一枝鉛筆。|https://city.gvm.com.tw/article/80904
冷|鳥人的作品名字叫「夢遊」。她的鉛筆常常自己斷掉，到現在還不知道是誰弄的。|https://city.gvm.com.tw/article/80904
老|鳥人在那裡站了十一年，大家都用她認路。2021 年她離開了，很多人又開始迷路。|https://city.gvm.com.tw/article/80904
冷|日本來的旅客說，來臺北印象最深的不是小吃，是那個鳥人。|https://www.setn.com/news/133808
冷|大廳有一座「嘟嘟鐘」，每到整點，小火車就會開出來，唱宜蘭的〈丟丟銅〉。|https://www.taipeitimes.com/News/lang/archives/2016/10/27/2003657978
冷|車站附近的紅磚倉庫「臺北記憶倉庫」也搬過家，往東邊走了 51 公尺。|https://n.yam.com/Article/20210312195662
冷|車站的屋頂是照著宮殿的樣子做的，中間還有一個天井，光可以照進大廳。|https://www.cardu.com.tw/news/detail.php?ns_pk=30252&nt_pk=27
文|迷路的時候先不要急，這裡每個人都迷路過。
文|有人剛到，有人要走，你站在中間，兩邊都可以說聲保重。
文|最大的車站，也只是要送你去一個小小的家。
文|坐黑色還是白色都可以，累了就先坐下來。
#萬華
老|萬華以前叫「艋舺」，是原住民說的獨木舟。大家划著小船來換東西，船停久了，就變成地名。|https://etfamily.tp.edu.tw/fleget/FileDownLoad.aspx?CDE=811
老|後來改名叫「萬華」，意思是希望這裡一萬年都熱熱鬧鬧。|https://etfamily.tp.edu.tw/fleget/FileDownLoad.aspx?CDE=811
老|傳說有個趕路的人，把香袋掛在樹上忘了帶走。晚上香袋發出光，大家都跑來拜。|https://etfamily.tp.edu.tw/fleget/FileDownLoad.aspx?CDE=811
冷|香袋上寫著「龍山寺觀音佛祖」。後來大家許的願都實現了，就在這裡蓋了龍山寺。|https://etfamily.tp.edu.tw/fleget/FileDownLoad.aspx?CDE=811
冷|龍山寺門前有一對銅做的龍柱，龍的旁邊還躲著封神榜裡的人物。|https://smiletaiwan.cw.com.tw/article/2188
老|傳說有個漁夫請來青山王的神像，走到艋舺的老街，轎子突然變得好重，再也抬不動。|https://www.thenewslens.com/article/205137
冷|大家問了才知道，青山王是想住在這裡。所以青山宮就蓋在祂停下來的那條街上。|https://www.thenewslens.com/article/205137
冷|每年農曆十月，青山王會在晚上出門巡邏兩天，抓走躲在巷子裡的壞東西，叫做「暗訪」。|https://www.thenewslens.com/article/205137
老|聽說 1904 年鬧鼠疫的時候，有人在青山王的袖子裡發現一隻老鼠，後來病就慢慢退了。|https://www.thenewslens.com/article/205137
冷|青山宮門口的石獅子，嘴裡本來咬著一顆球。後來被大家摸著摸著，球不見了。|https://www.thenewslens.com/article/55491
冷|北港的媽祖來找青山王，是坐火車來的，就在萬華站下車。|https://udn.com/news/story/7323/9171178
老|媽祖第一次坐火車來艋舺是 1935 年，到現在已經九十多年了。|https://udn.com/news/story/7323/9171178
冷|「剝皮寮」聽起來很可怕，其實剝的是樹皮。從福州運來的杉木，就在這裡剝乾淨。|https://www.thenewslens.com/article/22845
冷|也有人說，那裡本來叫「福皮寮」，後來叫「北皮寮」，唸著唸著就變成「剝皮寮」。|https://supertaste.tvbs.com.tw/travel/307879
老|剝皮寮被劃給學校以後，房子不能隨便改建，結果整條老街就這樣留了下來。|https://www.thenewslens.com/article/22845
老|車站旁邊的大理街以前有糖廠，空氣是甜的，還有小火車載著甘蔗進來。|https://city.gvm.com.tw/article/103735
老|以前從萬華站可以坐小火車去新店。那條鐵路走了三十幾年，1954 年休息了。|https://www.mdwiki.org/wiki/Wanhua_railway_station
文|忘記帶走的東西，有時候會變成別人的光。
文|晚上有人在替大家巡邏，你可以放心睡覺。
文|神明也會走到一半，突然覺得：就是這裡了。
#板橋
老|板橋以前叫「枋橋」，枋就是木板。有人在小溪上架了兩片木板，大家就這樣叫它。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%9D%BF%E6%A9%8B%E5%8D%80%E7%94%B1%E4%BE%86%EF%BC%9F/
冷|那座木板橋早就不見了，小溪也蓋成了馬路。你走在街上，可能剛好從橋上走過去。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%9D%BF%E6%A9%8B%E5%8D%80%E7%94%B1%E4%BE%86%EF%BC%9F/
老|更早以前，這裡住著原住民，地方叫做「擺接」。三百多年前的旅行日記裡就寫到它。|https://uptogo.com.tw/?p=1690227
冷|林家花園的主人不叫「林本源」。那是店的名字，意思是喝水的時候，要記得水從哪裡來。|https://smiletaiwan.cw.com.tw/article/4954
冷|花園的窗戶上躲著蝴蝶和蝙蝠。蝙蝠不是要嚇人，牠的「蝠」和幸福的「福」同一個音。|https://www.cw.com.tw/article/5128474
冷|蓋林家花園花了五十萬兩銀子。那時候蓋一整座臺北城，才花二十萬兩左右。|https://www.epochtimes.com/b5/8/10/9/n2291068.htm
老|戰爭以後，很多人沒有地方住，就搬進林家花園，在裡面蓋起一間一間的小房子。|https://blog.udn.com/UDN316/109284
冷|那時候，花園裡漂亮的水池變成了養鴨池，鴨子每天在古蹟裡游泳。|https://blog.udn.com/UDN316/109284
老|花園修了好幾年，1987 年打開大門，鴨子搬走了，換成大家進來散步。|https://blog.udn.com/UDN316/109284
老|板橋以前是一座有城牆的城，比臺北城早蓋好二十八年。|https://city.gvm.com.tw/article/104054
老|後來為了開路，城牆被拆掉了，現在只剩下地圖裡看得到它。|https://uptogo.com.tw/?p=1690227
老|從前大家要爬到中和的山上才能拜觀音。林家怕大家累，每年請觀音下山住幾個月。|https://smiletaiwan.cw.com.tw/article/4954
冷|後來觀音乾脆不回山上了，就住在板橋的「接雲寺」，到現在一百六十多年。|https://smiletaiwan.cw.com.tw/article/4954
老|以前漳州人和泉州人老是吵架。後來兩邊結了親家，一起蓋學校，讓孩子坐在一起唸書。|https://smiletaiwan.cw.com.tw/article/4954
老|舊的板橋車站不在這裡，在現在的捷運府中站。旁邊的縣民大道，以前就是鐵軌。|https://www.cw.com.tw/article/5128474
冷|府中有一棟 1930 年的老房子，不是用來住的，是把廣播的聲音送出去的「放送所」。|https://www.cw.com.tw/article/5128474
文|兩片木板，就可以讓兩邊的人走在一起。
文|房子越蓋越高，蝙蝠還是停在同一扇窗戶上。
文|吵過架的人，也可以一起把橋搭起來。
文|記得水從哪裡來，就不會忘記怎麼回家。
#浮洲
老|浮洲是一塊被兩條河抱住的地，一邊是大漢溪，一邊是湳仔溝，像一座小島。|https://uptogo.com.tw/?p=1960182
冷|把地圖拿遠一點看，有人說浮洲的樣子，很像一個小小的臺灣。|https://uptogo.com.tw/?p=1960182
老|很久以前的地圖上，這裡只寫了一個「埔」字，意思是長滿草的空地。|https://uptogo.com.tw/?p=1960182
老|最早搬來的人姓吳。他家的田裡有三叢很大的竹子，所以那裡就叫「三抱竹」。|https://uptogo.com.tw/?p=1960182
老|住在對岸的原住民會渡過小溪，來這裡種菜。那塊菜園，現在叫「歡仔園」。|https://uptogo.com.tw/?p=1960182
冷|浮洲以前是一片好大的茉莉花田。花摘下來，坐船去大稻埕，和茶葉住在一起。|https://uptogo.com.tw/?p=1960182
冷|據說茉莉花最值錢的時候，一斤花可以換一坪地。|https://uptogo.com.tw/?p=1960182
老|花田不見了，只留下一條「茉莉花巷」，巷子裡還有漂亮的老鐵窗。|https://vocus.cc/article/67c4f01cfd897800012ccfb2
老|巷子裡的劉家古厝，是浮洲第一間紅磚屋，一百年前就蓋好了。|https://vocus.cc/article/67c4f01cfd897800012ccfb2
冷|劉家對面住著李家，兩間房子長得很像。據說李家的女兒，就嫁到對門去了。|https://vocus.cc/article/67c4f01cfd897800012ccfb2
冷|這裡有一間土地公廟搬過家。因為高鐵要經過，土地公往前走了七公尺。|https://vocus.cc/article/67c4f01cfd897800012ccfb2
冷|土地公搬家的時候，帶著一個清朝的老香爐，上面刻著「道光」兩個字。|https://vocus.cc/article/67c4f01cfd897800012ccfb2
老|浮洲車站消失過兩次。1932 年就有了，後來收起來，又打開，又收起來。|https://uptogo.com.tw/?p=1960182
老|一直等到 2011 年，車站才第三次打開門，這次火車天天都停。|https://uptogo.com.tw/?p=1960182
冷|從板橋坐火車來這裡不到三分鐘，有人才剛坐好，就嚇一跳：怎麼又停了？|https://smiletaiwan.cw.com.tw/article/5402
冷|附近的藝術大學裡，有一群老師以前住的老房子，現在住著畫畫和做作品的人。|https://smiletaiwan.cw.com.tw/article/5402
文|消失過兩次，還是回來了，這樣就很厲害。
文|花不在了，名字還是香的。
文|被河抱著的地方，晚上會比較好睡。
#樹林
老|很久以前大漢溪常常淹水，大家就在河邊種了好多樹，把土抓住。樹長大了，就叫「樹林」。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
老|也有人說，樹是大水退了以後自己長出來的。走路的商人在樹下休息，隨口就叫它樹林。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
冷|那片樹林早就不見了，只有名字一直留著，像樹的影子。|https://uptogo.com.tw/?p=1427800
老|更早以前這裡叫「風櫃店」。風櫃就是打鐵用的大風箱，會呼呼地吹出風來。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
冷|有人說這裡打鐵店很多。也有人說，是船的帆被風吹過，聲音聽起來像風櫃。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
冷|老人家還有另一個說法：有一間雜貨店的老闆，外號就叫「風櫃」，大家都約在他家門口。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
老|後來那個小市集失火了，大家一起往南邊搬，搬到現在的樹林車站附近。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
老|樹林是「紅露酒」的故鄉。紅色是從紅麴來的，那是一種會把米染紅的小東西。|https://www.shulin.ntpc.gov.tw/userfiles/3090500/files/%E6%A8%B9%E6%9E%9770%E9%A2%A8%E8%8F%AF%E6%9C%9F%E5%88%8A.pdf
冷|紅露酒要關在甕裡睡兩到五年。睡醒的時候，紅色會變成橘色。|https://www.shulin.ntpc.gov.tw/userfiles/3090500/files/%E6%A8%B9%E6%9E%9770%E9%A2%A8%E8%8F%AF%E6%9C%9F%E5%88%8A.pdf
冷|酒廠搬走以後變成科技園區，圍牆上還留著酒甕的樣子。|https://www.cw.com.tw/article/5128232
冷|隔壁的高中也留著酒甕，就放在學校的生態池旁邊。|https://www.cw.com.tw/article/5128232
老|車站前有一棵老茄苳樹，據說是 1893 年鐵路蓋到這裡的時候種下的。|https://www.shulin.ntpc.gov.tw/userfiles/3090500/files/%E6%A8%B9%E6%9E%9770%E9%A2%A8%E8%8F%AF%E6%9C%9F%E5%88%8A.pdf
老|樹林最老的廟是濟安宮，兩百多歲了，裡面住著會看病的神明「保生大帝」。|https://newtalk.tw/news/view/2017-04-01/83910
冷|大人會帶孩子去給保生大帝當乾孫子。每年神明生日，這些孩子都要「回娘家」。|https://newtalk.tw/news/view/2022-04-03/733829
冷|這裡有個地方以前叫「獇仔寮」。獇是一種小小的鹿，牠們以前就住在附近。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
冷|還有一個地方叫「三塊厝」，因為一開始真的只有三間房子。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
文|樹不在了，大家還是叫你樹林，這就是被記得。
文|有些東西急不得，要關上蓋子，慢慢等它變甜。
文|把樹種下去的人，不一定坐得到那片樹蔭。
文|約在誰家門口，誰家就變成地圖上的名字。
#南樹林
冷|南樹林站很年輕，2015 年 12 月才開門，是樹林的第三座車站。|https://www.gvm.com.tw/article/35316
冷|站名是大家選出來的。問了一千多人，最多人選「南樹林」，第二名是「東興」。|https://bafybeiaysi4s6lnjev27ln5icwm6tueaw2vdykrtjkwiphwekaywqhcjze.ipfs.ipfs.hypha.coop/wiki/South_Shulin_railway_station
冷|站在月臺上往旁邊看，好多火車停在那裡睡覺。那裡是火車的家，叫「調車場」。|https://www.gvm.com.tw/article/35316
冷|平常一下子就開過去的普悠瑪和太魯閣，在這裡會乖乖不動，讓你慢慢看。|https://www.gvm.com.tw/article/35316
老|往花蓮、臺東的火車，很多都是從這裡起床，先去樹林站接人，才出發去東部。|https://www.gvm.com.tw/article/35316
冷|從南樹林到兩邊的車站，都不到兩公里。火車才剛跑起來，就要準備停了。|https://www.gvm.com.tw/article/35316
冷|剛開門的時候，有人問：「這裡真的需要車站嗎？」可是每天還是有人從這裡回家。|https://www.gvm.com.tw/article/35316
老|附近有一條鹿角溪。傳說是一場大水切出來的，把一家人的田分成兩半。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
老|那家人姓簡。田被溪水分開以後，他們就搬到山的另一邊去住了。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
冷|溪邊以前是垃圾場，後來種滿水草，變成濕地，鳥和蟲子都搬回來住。|https://www.shulin.ntpc.gov.tw/userfiles/3090500/files/%E6%A8%B9%E6%9E%9770%E9%A2%A8%E8%8F%AF%E6%9C%9F%E5%88%8A.pdf
老|附近的「彭厝」，是姓彭的人一起住的地方。厝就是家。|https://uptogo.com.tw/%E6%AD%B7%E5%8F%B2/%E6%A8%B9%E6%9E%97%E8%88%8A%E5%90%8D%EF%BC%9F/
文|跑得再快的火車，也要有一個地方可以睡覺。
文|有人問你有什麼用，你不用回答，把燈開著就好。
文|火車睡著的時候，夢裡應該都是海。
#山佳
老|山佳以前叫「山仔腳」，就是山的腳邊。叫久了，音變成「山佳」，也變得更好聽。|https://blog.udn.com/8fc457b9/109248559
老|1903 年這裡就有車站了。蓋車站不是為了載人，是為了把山裡的煤炭載出去。|https://smiletaiwan.cw.com.tw/article/4191
冷|現在看到的老站房是 1928 年改建的，屋簷是木頭，牆是磚頭，一半像日本，一半像西洋。|https://smiletaiwan.cw.com.tw/article/9393
老|老站房差一點倒掉，因為白蟻把木頭吃空了。大家到處去拜託，才把它救回來。|https://smiletaiwan.cw.com.tw/article/4191
冷|新的車站就蓋在老車站旁邊。一個上班，一個退休，兩個天天見面。|https://smiletaiwan.cw.com.tw/article/4191
冷|以前鐵路在這裡轉來轉去，像一個 S。後來挖了一個山洞，火車就可以直直開了。|https://blog.udn.com/8fc457b9/109248559
冷|多出來的舊鐵軌沒有丟掉，變成了一座公園，還停著一臺黑黑的運煤車。|https://smiletaiwan.cw.com.tw/article/4191
冷|公園的牆上畫了恐龍和大白鯊。八十幾歲的爺爺看到，也會跑過去假裝被咬。|https://www.businesstoday.com.tw/article/category/80730/post/201809110028/
老|從前樹林有七座礦坑，產量最多的一座叫「蓋淡坑」，就在車站後面的山邊。|https://news.tvbs.com.tw/life/798698
老|礦工進坑以前，會先去拜土地公，把自己的命「寄放」在祂那裡。|https://smiletaiwan.cw.com.tw/article/9393
冷|下班平安出來，要記得再去一趟土地公廟，把寄放的命領回來。|https://smiletaiwan.cw.com.tw/article/9393
冷|礦坑休息以後，洞裡流出乾淨的山泉水，附近的人就拿來洗衣服。|https://smiletaiwan.cw.com.tw/article/9393
老|礦工以前住的房子叫「炭寮」，七十多歲了，到現在還有人住在裡面。|https://www.shulin.ntpc.gov.tw/userfiles/3090500/files/%E6%A8%B9%E6%9E%9770%E9%A2%A8%E8%8F%AF%E6%9C%9F%E5%88%8A.pdf
冷|山上有一間土地公廟，可以看到三峽。貓咪在那裡睡午覺，誰來都不起床。|https://smiletaiwan.cw.com.tw/article/9393
冷|附近的山叫「大棟山」，有 405 公尺高，是臺灣的小百岳。|https://blog.udn.com/cck2326/10711102
文|重要的東西先寄放一下，記得回來拿。
文|退休的車站也很忙，它要負責看大家回家。
文|黑黑的山洞裡，後來流出來的是乾淨的水。
文|住在山的腳邊，心裡會比較穩。
#鳳鳴
冷|鳳鳴站 2024 年 11 月 30 日才開門，是一座很新的車站。|https://www.cna.com.tw/news/ahel/202411300095.aspx
老|這裡的人等車站，等了快二十年。|https://www.cna.com.tw/news/ahel/202411300095.aspx
冷|你現在看到的是「臨時車站」，真正的車站還在慢慢蓋，以後會搬到地下去。|https://www.cna.com.tw/news/ahel/202411300095.aspx
冷|大家不想一直等，所以先蓋一座小的。這樣一來，可以早九年坐到火車。|https://www.cna.com.tw/news/ahel/202411300095.aspx
老|開門那天，有位先生帶著媽媽來坐車，一路坐到海邊的貢寮去散心。|https://www.cna.com.tw/news/ahel/202411300095.aspx
冷|這是一座沒有站務員的車站，進站和出站都要自己記得刷卡。|https://www.cna.com.tw/news/ahel/202411300095.aspx
冷|火車第一次改走新鐵軌的那個晚上，有兩百多個人一起熬夜，天亮才完成。|https://www.cna.com.tw/news/ahel/202409080029.aspx
冷|附近的公園都有外號：貓頭鷹公園、逗逗龍公園，還有機器人公園。|https://www.yingge.ntpc.gov.tw/userfiles/9530316/files/%E9%84%B0%E9%87%8C%E5%85%AC%E5%9C%92%E3%80%81%E7%B6%A0%E5%9C%B0%E7%AE%A1%E7%90%86.pdf
冷|這裡在新北和桃園的中間。以前有人要叫救護車，兩邊都要跑好遠才到得了。|https://www.cna.com.tw/news/aloc/201905030203.aspx
冷|後來鳳鳴有了自己的消防隊，紅色的車子就停在家附近，大家安心很多。|https://www.nownews.com/news/6072466
文|等了二十年的車站，開門的時候要對它笑一下。
文|臨時的也沒關係，能送你回家就是好車站。
文|鳳凰還沒飛來以前，可以先聽火車唱歌。
#桃園
老|聽說剛來開墾的人在這裡種了好多桃樹，春天一到，整片都是粉紅色，就叫「桃仔園」。|https://www.tao.tycg.gov.tw/cp.aspx?n=6270
老|更早以前這裡叫「虎茅莊」，因為到處都是長長的茅草。|https://www.tao.tycg.gov.tw/cp.aspx?n=6270
冷|茅草的邊邊很利，走過去會割到手，像被老虎抓到一樣，所以叫「虎茅」。|https://read.tyc.edu.tw/uploads/neilfilefolder/4file/file/97_4_4114%E5%B9%B4%E7%AC%AC1%E6%9C%9F%E5%B0%8F%E6%A1%83%E5%AD%90%E6%A8%82%E5%9C%92%E5%BE%B5%E6%96%87%E7%AB%B6%E8%B3%BD%E9%AB%98%E5%B9%B4%E7%B4%9A%E4%BD%9C%E6%96%87%E7%89%B9%E5%84%AA060_%E4%B8%AD%E5%A3%A2%E5%9C%8B%E5%B0%8F01%E4%BA%94%E5%B9%B4%E4%B8%89%E7%8F%AD%E9%A6%AEo%E7%BF%94.pdf
冷|也有人覺得奇怪：剛來的人連飯都吃不飽，怎麼會先種桃樹呢？到現在還沒有答案。|https://vocus.cc/article/622d7708fd8978000111857e
冷|桃園人說的「大廟」就是景福宮。不用說名字，說大廟，大家就知道要去哪裡。|https://www.tao.tycg.gov.tw/cp.aspx?n=6262
冷|大廟每十二年才辦一次特別大的慶典，要拜五天，還會放水燈。|https://www.setn.com/klist/482062
冷|挖捷運的時候，在車站旁邊挖到一條清朝的鐵路，是用圓圓的鵝卵石鋪的。|https://www.setn.com/news/1100499
老|那條鐵路是劉銘傳的時代留下來的，一百三十多年了，一直睡在大家的腳下。|https://www.setn.com/news/1100499
冷|為什麼沒有被挖掉？因為後來鐵路改走別的路，地面墊高了，剛好把它蓋起來。|https://vocus.cc/article/65f506a5fd897800016bc644
冷|同一個地方還挖到一間很老的廁所，是一百年前的車站留下來的。|https://vocus.cc/article/65f506a5fd897800016bc644
冷|再往下挖，還有陶器和玉的碎片。四千五百年前，就有人住在桃園車站這裡了。|https://www.setn.com/news/1100499
老|車站旁邊有一間很大的舊倉庫，以前放貨物，現在變成看火車故事的「軌道願景館」。|https://www.businesstoday.com.tw/article/category/183031/post/202110040057/
冷|舊車站拆掉的時候，月臺的雨棚被搬去倉庫旁邊。它是用不要的舊鐵軌做成的。|https://www.businesstoday.com.tw/article/category/183031/post/202110040057/
老|虎頭山上有一座日本神社，1938 年蓋好的，是臺灣保存得最完整的一座。|https://www.mirrormedia.mg/story/20210709cnt002
冷|神社差一點被拆掉。拿到改建工作的建築師看了以後，說太可惜，寧可不要做這個工作。|https://www.thenewslens.com/article/182557
冷|多年以後，蓋神社那位建築師的孩子和孫子，從日本回來看它，還捐錢幫忙修。|https://www.mirrormedia.mg/story/20210709cnt002
老|以前從桃園站有一條彎出去的小鐵路，專門替發電廠送煤，後來也載過人。|https://www.epochtimes.com/b5/5/10/23/n1094710.htm
文|看不到的東西不一定不見了，也許只是在下面睡覺。
文|桃花會謝，可是名字每年都在開花。
文|有人願意說「太可惜了」，有些東西就留下來了。
#內壢
老|「壢」是客家話裡的溪谷，就是兩邊高、中間低，水會流過去的地方。|https://uptogo.com.tw/?p=510272
老|以前這裡叫「內澗仔壢」，大家嫌太長，就唸成「內壢」。|https://vocus.cc/article/6a1e8c86fd8978000193690e
冷|有內就有外。以前還有一個「外澗仔壢」，可是這個名字後來不見了。|https://vocus.cc/article/6a1e8c86fd8978000193690e
老|車站以前不叫內壢，叫「崁仔腳」，意思是在高高的土坡下面。|https://www.chise.org/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco/wiki/Neili_Station.html
老|這裡在桃園和中壢的正中間。從前走路的人走到這裡，肚子剛好餓了，就停下來吃飯。|https://vocus.cc/article/6a1e8c86fd8978000193690e
冷|所以附近的老廟有一個外號，叫「飯店廟」。不是廟裡賣飯，是旁邊都是吃飯的店。|https://vocus.cc/article/6a1e8c86fd8978000193690e
老|那間廟叫鴻撫宮，1836 年蓋的，快兩百歲了。|https://www.tao.tycg.gov.tw/cp.aspx?n=6270
老|後來這裡蓋了一間糖廠，是日本時代在臺灣蓋的最後一座。|https://vocus.cc/article/6a1e8c86fd8978000193690e
冷|糖廠有一支 54 公尺高的大煙囪。坐火車的人一看到它，就知道內壢快到了。|https://vocus.cc/article/6a1e8c86fd8978000193690e
冷|因為糖廠的人越來越多，孩子要上學，才有了內壢國小。|https://vocus.cc/article/6a1e8c86fd8978000193690e
老|糖廠休息以後，變成織布的工廠。附近好多阿嬤年輕的時候，都在裡面織過布。|https://www.ptt.cc/bbs/TW-history/M.1169096776.A.CA0.html
冷|以前的高土坡，現在跑到大學裡面去了。學校提醒大家：下坡的時候，請下來牽車。|https://vocus.cc/article/6a1e8c86fd8978000193690e
老|後站有一個眷村，剛蓋好的時候，牆是竹子糊上泥巴，全村的人一起排隊上廁所。|https://vocus.cc/article/6a1e8c86fd8978000193690e
老|眷村的伯伯從很遠的地方來，想家了，就擺攤賣燒餅、麵和水餃。|https://vocus.cc/article/6a1e8c86fd8978000193690e
冷|這裡的人有的說客家話，有的說閩南話，還有老人家會說一種很老的安溪腔。|https://vocus.cc/article/6a1e8c86fd8978000193690e
老|以前每個星期六晚上，車站前的路不准車子走，整條變成夜市，有好幾百公尺長。|https://vocus.cc/article/6a1e8c86fd8978000193690e
文|走到一半的地方，最適合坐下來吃飯。
文|不用一路都騎得很快，下坡的時候，牽著走也很好。
文|以前看到煙囪就知道快到家了，現在聽到站名也一樣。
#中壢
老|中壢以前叫「澗仔壢」。這裡有兩條溪，水把土地切出兩個凹凹的山谷。|https://uptogo.com.tw/?p=510272
老|從前的人走路去臺北或新竹，走到這裡剛好一半，就叫它「中」壢。|https://blog.udn.com/jnwu/15357850
冷|兩條溪一條叫老街溪，一條叫新街溪，把整個中壢夾在中間。|https://uptogo.com.tw/?p=510272
老|新街的仁海宮，是十三個村莊一起蓋的，兩百歲了。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
冷|廟裡一開始拜觀音。後來做生意的人越來越多，常常要出遠門，才請媽祖來住。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
冷|廟旁邊有一座小亭子，專門燒寫過字的紙。從前的人覺得字很珍貴，不可以亂丟。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
老|以前中壢有一整條街都在打鐵，叫「鐮刀街」。最熱鬧的時候，有 186 家。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
冷|中壢的鐮刀很有名，還坐船去過日本割稻子。現在只剩下一家還在做。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
老|中壢以前有很大的豬市場，叫「豬埔仔」，大家從很遠的地方牽小豬來賣。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
老|豬要吃蕃薯，農夫就挑著蕃薯來賣。賣著賣著，旁邊又多了一個「蕃薯市」。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
冷|中壢的牛肉麵會出名，是因為以前這裡賣牛的人多，路邊攤先賣起了牛雜。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
冷|中壢還有一種花生酥糖，據說日本時代去博覽會比賽，得過獎。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
老|市場旁有一條「算命巷」，眼睛看不見的老師傅們，在小小的木板屋裡幫人算命。|https://www.zhongli.tycg.gov.tw/cp.aspx?n=6361
冷|以前很多人收藏的「永保安康」車票，就是在中壢車站旁邊的倉庫裡印出來的。|https://vocus.cc/article/617e938cfd897800012ad650
老|印車票的倉庫 1939 年就有了，差一點被拆掉，大家一起連署，才把它留下來。|https://vocus.cc/article/617e938cfd897800012ad650
冷|老街溪旁的故事館，把以前養豬的豬圈留下一面牆，改成了廁所。|https://n.yam.com/Article/20260425928532
文|走到一半也很重要，有一半，才有後面的一半。
文|寫過的字捨不得丟，說過的話也要好好說。
文|鐮刀休息了，稻子還是會黃，記得抬頭看一下。
#平鎮
冷|平鎮站 2026 年 10 月 3 日才開門，是目前很年輕的車站。|https://udn.com/news/story/7266/9783559
老|為了這座車站，附近的人等了二十年，開門那天大家都跑來看。|https://ctinews.com/news/items/8knJqoZYxo
冷|現在的車站是臨時的，真正的車站以後會在地下。先蓋小的，可以早六年坐車。|https://ctinews.com/news/items/8knJqoZYxo
冷|一開門就很忙，每天有 126 班火車停下來。|https://udn.com/news/story/7266/9783559
冷|其實一百多年前就有「平鎮車站」，不過它在隔壁，就是現在的埔心站。|https://zh.wikipedia.org/zh-tw/%E5%B9%B3%E9%8E%AE%E8%BB%8A%E7%AB%99
老|很久以前這裡常有強盜，大家蓋了小屋子，輪流看守路口，叫做「掌路寮」。|https://www.pingzhen.tycg.gov.tw/cp.aspx?n=7196
老|後來路上平安了，這裡就改名叫「安平鎮」，意思是平平安安。|https://www.pingzhen.tycg.gov.tw/cp.aspx?n=7196
冷|日本時代規定地名只能有兩個字，安平鎮少掉一個「安」，變成了平鎮。|https://www.pingzhen.tycg.gov.tw/cp.aspx?n=7196
老|據說改名還有一個原因：舊名字「西勢」，用客家話唸起來不吉利，大家就去問伯公。|https://uptogo.com.tw/?p=884244
冷|伯公就是客家人的土地公。傳說是祂說要換一個名字，大家就真的換了。|https://uptogo.com.tw/?p=884244
老|有一間土地公廟，兩百多年前只有三塊石頭，旁邊的老樟樹陪著它一起長大。|https://smiletaiwan.cw.com.tw/article/6225
冷|那棵樹一百多歲了，大家叫它「樟樹伯公」，把樹也當成長輩。|https://smiletaiwan.cw.com.tw/article/6225
老|平鎮的義民廟有兩百多年。蓋在這裡，是因為新竹的廟太遠，怕大家走得太累。|https://uptogo.com.tw/%e6%96%87%e5%8c%96/%e5%ae%97%e6%95%99/%e5%b9%b3%e9%8e%ae%e8%a4%92%e5%bf%a0%e7%a5%a0-%e6%8b%9c%e4%bb%80%e9%ba%bc%ef%bc%9f/
冷|有一座公園以前停著戰車，阿兵哥種了很多大樹把它們藏起來，現在樹下是遊樂場。|https://n.yam.com/Article/20200926219584
文|平安少了一個字，還是平安。
文|有人替你看著路口，所以你才走得這麼放心。
文|等了很久的火車，會特別捨不得坐過站。
#埔心
老|這座車站 1900 年就有了，可是名字換過好幾次，最早叫「安平鎮」。|https://wikiwand.com/en/articles/Puxin_railway_station
冷|一直到 1955 年，車站才改叫「埔心」。|https://wikiwand.com/en/articles/Puxin_railway_station
老|「埔心」以前叫「草湳坡」。池塘裡都是軟軟的泥巴和水草，走進去會陷下去。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
老|一百多年前，這裡有臺灣最早用機器做茶的地方，叫「製茶試驗場」。|https://jacar.go.jp/english/exhibition/glossary_en/term2/0050-0010-0010-0010-0030-0060-0100.html
冷|他們試著用機器做兩種茶：紅茶很成功，烏龍茶卻失敗了。|https://jacar.go.jp/english/exhibition/glossary_en/term2/0050-0010-0010-0010-0030-0060-0100.html
冷|大家一講到埔心就想到牛，其實這裡熱鬧起來，最先是因為茶。|https://n.yam.com/Article/20230615805242
老|做茶和搬茶的人越來越多，肚子餓了要吃東西，旁邊就長出了一條街。|https://n.yam.com/Article/20230615805242
老|埔心牧場 1957 年開始養牛，是為了讓大家喝得到新鮮的牛奶。|https://www.mirrormedia.mg/story/20181113fin017
冷|後來牛的家變成大家的遊樂園，有草地、小湖，還有一條老榕樹圍成的隧道。|https://www.dcard.tw/@eptw/post/259226535
老|埔心以前有八座眷村，住著從很遠的地方來的軍人和他們的家人。|https://n.yam.com/Article/20230615805242
冷|那些房子 2005 年都拆掉了，現在只能在照片裡看到。|https://n.yam.com/Article/20230615805242
老|從前客家村子沒有水喝，大家就做一條龍，舞龍又潑水，請海龍王下雨，叫「水龍節」。|https://news.ltn.com.tw/news/Taoyuan/paper/1306626
冷|有一年埔心辦水龍節，水才剛潑下去，天空真的下雨了。|https://news.ltn.com.tw/news/Taoyuan/paper/1306626
冷|要坐車得先爬到三樓買票，再走天橋下來，天橋外面包著白色的鏤空鐵片。|https://n.yam.com/Article/20230615805242
文|第一次沒有做好也沒關係，烏龍茶也等了好久才變好喝。
文|牛走得很慢，可是每一口草都有吃到。
文|名字換過幾次，火車還是認得路。
文|求雨的人要先把自己弄濕。
#楊梅
老|很久以前，有一群人走到山谷裡，又熱又渴，剛好看到滿樹的楊梅，就摘來吃。|https://vocus.cc/article/68d3f294fd89780001b83d17
老|他們吃飽了，就決定住下來，把這裡叫做「楊梅壢」。壢就是山谷低低的地方。|https://vocus.cc/article/68d3f294fd89780001b83d17
冷|後來楊梅樹越來越少，大家怕名字變成空的，又趕快把楊梅樹種回來。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6774
冷|楊梅的果子圓圓紅紅，酸酸甜甜，五月到七月會成熟，小鳥也很愛吃。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6774
老|楊梅車站搬過家，因為以前的鐵路太陡，火車爬得很辛苦。|https://today.line.me/tw/v3/article/gznYGMm
冷|聽說舊車站拆下來的木頭沒有丟，被載到南投，蓋成了集集車站。|https://today.line.me/tw/v3/article/gznYGMm
冷|老車站的月臺還留著一小段，現在變成衛生所門口的樓梯。|https://today.line.me/tw/v3/article/gznYGMm
老|楊梅有一棵很老的樟樹，大約七百歲，樹下住著土地公。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
冷|樹下的石碑寫著「洪武二年」，那是六百多年前皇帝的年號。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
老|1994 年，伯公山上的老樹差一點被砍掉。大家守在那裡十八天，才把樹留下來。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6777
冷|其中兩棵樹的樹幹上有大洞，可以躲進一個大人，小孩最喜歡在那裡玩捉迷藏。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6777
老|回善寺前的老榕樹，從前陪過很多要考試的人，大家都在樹下大聲唸書。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6777
冷|這裡有個地方叫「老坑」，本來叫「老人坑」，因為住在那裡的人都活得很久。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
冷|還有一個「鳥仔窩」，是燕子蓋了好多房子的地方。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
冷|「水流東」也是地名。西部的河大多往西流，那裡的水偏偏往東邊走。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
文|口渴的時候遇到的那棵樹，會記得一輩子。
文|有人願意站十八天，樹就可以再站一百年。
文|水往哪裡流都可以，會流就好。
#富岡
老|富岡以前叫「伯公岡」。伯公是客家人的土地公，岡是高高的平地。|https://today.line.me/tw/v3/article/gznYGMm
老|以前這裡只是種田的小村子。1929 年鐵路改從這裡過，蓋了車站，一下子熱鬧起來。|https://city.gvm.com.tw/article/113407
冷|附近的稻米都送來這裡坐火車，所以車站旁邊有碾米廠，也有很多放米的倉庫。|https://city.gvm.com.tw/article/113407
冷|放米的倉庫現在不放米了，牆上畫滿了圖，還有可愛的公仔陪你拍照。|https://smiletaiwan.cw.com.tw/article/8692
老|1955 年，伯公岡改名叫「富岡」，「富」就是希望大家都過得好。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
冷|客家人很喜歡土地公，走到哪裡都有祂。馬路口有，小吃攤旁邊有，田裡也有。|https://city.gvm.com.tw/article/113407
冷|富岡有一座很特別的土地公廟，土地公坐在一節真的自強號車廂裡。|https://smiletaiwan.cw.com.tw/article/8692
老|老街上最漂亮的是呂家的洋樓，蓋了兩年半，1931 年才完成。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6743
冷|呂家洋樓的窗戶上有貝殼的圖案，二樓的窗戶還圓圓地凸出來。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6743
老|街上有一口大井，以前大家都來這裡打水，打著打著，旁邊就長出市場和一間小廟。|https://today.line.me/tw/v3/article/gznYGMm
冷|車站前面有幾個怪怪的小人偶，身體是用火車拆下來的零件做的。|https://www.mirrormedia.mg/story/20231128tour001
冷|車站月臺上的椅子做成鉛筆，一邊坐著女孩，一邊坐著男孩，隔著鐵軌一起等車。|https://n.yam.com/Article/20230615805242
老|從前要換月臺，大家得自己走過鐵軌。1998 年蓋了天橋，才不用再跑。|https://www.yangmei.tycg.gov.tw/cp.aspx?n=6742
冷|附近的大池塘上有一隻巨大的白鷺鷥，不會飛，是藝術家做的。|https://n.yam.com/Article/20220730658339
文|人變少的老街很安靜，剛好聽得見自己的腳步聲。
文|坐在對面的那個人，也在等同一陣風。
文|井水被打起來很多次，還是慢慢滿回去了。
#新富
冷|新富站 2017 年 9 月 6 日才開門，旁邊就是很大的火車工廠。|https://en.wikipedia.org/wiki/Xinfu_railway_station
冷|剛開門的那一年，只有四千多人在這裡上下車，月臺常常很安靜。|https://en.wikipedia.org/wiki/Xinfu_railway_station
老|火車生病了會來這裡。大家說富岡基地就是「火車的醫院」。|https://news.ltn.com.tw/news/local/paper/645438
冷|這間醫院很大，有五十二公頃，從空中看，像一隻正在跑的獅子。|https://news.ltn.com.tw/news/local/paper/645438
冷|這裡有一臺大力士機器，可以一次把四節車廂一起舉起來。|https://news.ltn.com.tw/news/local/paper/645438
老|以前火車都在臺北修，後來臺北的工廠搬來這裡，火車看病就要坐遠一點。|https://news.ltn.com.tw/news/life/paper/556869
老|蓋工廠的時候，地上原本有一間土地公廟，有兩百戶人家在拜，只好先搬走。|https://www.mirrormedia.mg/story/amp/20170807inv003
冷|大家一直等土地公回家。可是公家的地不能蓋廟，要怎麼辦呢？|https://smiletaiwan.cw.com.tw/article/8692
冷|最後想到一個好辦法：拿一節退休的自強號車廂，讓土地公住在火車裡。|https://smiletaiwan.cw.com.tw/article/8692
老|那節車廂從英國來，外號叫「英國貴婦」，1978 年就到臺灣了。|https://www.mirrormedia.mg/story/amp/20170807inv003
冷|搬車廂的那天晚上，大卡車在臺北街上慢慢繞，差點卡在橋下，天亮才到。|https://www.mirrormedia.mg/story/20170807inv002
冷|修火車的師傅也有自己的神明，一起從臺北搬過來，說好要和土地公坐同一節車廂。|https://www.mirrormedia.mg/story/amp/20170807inv001
文|跑了很遠的火車，也要有人問它：哪裡痛？
文|人很少的晚上，車站還是會把燈開好。
文|退休以後不跑了，也可以變成別人的家。
#北湖
冷|其實新竹沒有一個地方叫「北湖」。車站蓋在湖口的北邊，就叫北湖。|https://bronto0809.pixnet.net/blog/posts/13334058962
冷|本來要叫「北湖口」，後來覺得太長，少唸一個字比較順口。|https://journey.tw/beihu-station/
老|這塊地方的老名字叫「張屋」，以前大家都用它來認路。|https://bronto0809.pixnet.net/blog/posts/13334058962
老|北湖站 2012 年才開門。本來只是讓火車排隊進工廠的地方，後來想，乾脆也讓人搭車。|https://tyaward.com.tw/%E6%97%85%E9%81%8A/%E5%8C%97%E6%B9%96%E6%98%AF%E5%93%AA%E4%B8%80%E7%AB%99/
冷|要去旁邊基地修理的火車，會先在這裡停一下，像在醫院門口等叫號。|https://journey.tw/beihu-station/
冷|別的車站是爬上去買票，這裡是走下去。車站藏在鐵軌的下面。|https://home.gamer.com.tw/artwork.php?sn=4580536
冷|它的屋頂是一個大大的半圓，像一隻烏龜殼，蓋住整個月臺。|https://jp-shitman.blogspot.com/2012/11/blog-post_3.html
冷|屋頂上有 396 片太陽能板。白天曬太陽，曬到的電就拿來開燈、吹冷氣。|http://trstour.com/bei-hu.htm
冷|屋頂中間開了一個洞，光會從那裡掉進來，走在地下也不會黑黑的。|https://journey.tw/beihu-station/
冷|有人來這裡玩，說車站種了好多樹，樹比人還多。|https://home.gamer.com.tw/artwork.php?sn=4580536
冷|走道的牆上掛過大學生畫的作品，因為大學就在車站旁邊，走幾分鐘就到。|https://home.gamer.com.tw/artwork.php?sn=4580536
冷|北邊的新富站只離這裡 1.5 公里，火車才剛坐好就到了。|https://tyaward.com.tw/%E6%97%85%E9%81%8A/%E5%8C%97%E6%B9%96%E6%98%AF%E5%93%AA%E4%B8%80%E7%AB%99/
文|沒有名字的地方，火車來了，就有名字了。
文|往下走也可以看到光，不用急著爬上去。
文|曬過太陽的屋頂，晚上會記得把燈打開。
#湖口
老|相傳這裡很久以前是一座大湖，水乾了變成陸地，這裡剛好是湖的嘴巴，就叫湖口。|https://www.cw.com.tw/article/5116390
冷|也有人說，湖口的舊名是「大窩口」。客家話的「窩」，就是低低的山谷。|https://blog.udn.com/jkt19813/49738665
老|湖口最早的車站不在這裡，在老街那邊。1893 年火車第一次開到那裡。|https://smiletaiwan.cw.com.tw/article/584
老|那時候一天只有六班車，坐車的人加起來大約四百個。|https://smiletaiwan.cw.com.tw/article/584
老|後來因為那段路太陡，火車不好走，1929 年車站就搬到現在的地方。|https://www.cw.com.tw/article/5116390
老|車站一搬走，熱鬧的街突然安靜了。大家從此分成「老湖口」和「新湖口」。|https://city.gvm.com.tw/article/114715
冷|因為變安靜，沒有人急著拆房子蓋新的，整條紅磚老街反而留了下來。|https://blog.udn.com/jkt19813/49738665
冷|老街三百公尺長，兩邊站著兩百多間紅磚房，騎樓比別的老街寬，可以慢慢走。|https://smiletaiwan.cw.com.tw/article/584
冷|老街的一頭是教堂，另一頭是廟，兩邊天天互相看著對方。|https://smiletaiwan.cw.com.tw/article/584
老|那座教堂是一位義大利神父到處募款蓋的，就蓋在以前火車站的位置。|https://blog.udn.com/jkt19813/49738665
冷|教堂裡有三十六塊彩色玻璃，還有一本把客家話變成英文的字典。|https://www.cw.com.tw/article/5003099
冷|聖誕節的時候，老街會有聖誕老公公出來舞龍，一邊舞一邊發糖果。|https://smiletaiwan.cw.com.tw/article/584
冷|別的地方三月迎媽祖，湖口正月就去接祂。大家把菜擺在路邊，請路過的人一起吃。|https://smiletaiwan.cw.com.tw/article/584
老|老街是羅家的人帶頭蓋起來的。他們送地蓋廟，還給來開店的人很好的條件。|https://blog.udn.com/jkt19813/49738665
冷|老街有一臺賣芋泥的三輪車，掛著一個小鐘。找不到老闆，就敲一下鐘。|https://supertaste.tvbs.com.tw/food/357734
老|現在老街後面的高速公路，就是以前火車走的路。|https://blog.udn.com/jkt19813/49738665
文|被忘記了一陣子，才有機會完整地留下來。
文|湖水不在了，風還是從湖的嘴巴吹進來。
文|教堂和廟都在，你想對誰說話都可以。
文|火車不來了，街還是把燈籠掛好。
#新豐
老|聽說三百多年前，有一艘荷蘭人的船在海上出事，停到這裡。|https://bronto0809.pixnet.net/blog/posts/13334924804
老|附近的人看到船上的人頭髮紅紅的，嚇了一跳，就把這裡叫做「紅毛港」。|https://bronto0809.pixnet.net/blog/posts/13334924804
冷|新豐鄉以前真的叫「紅毛鄉」，1956 年才改名，希望每年都大豐收。|https://bronto0809.pixnet.net/blog/posts/13334924804
老|車站最早叫「鳳山崎」。崎就是很陡的山坡，旁邊有一座小山叫鳳山。|https://bronto0809.pixnet.net/blog/posts/13334924804
冷|清朝的時候，火車站不叫車站，叫「火車碼頭」，好像火車是一艘船。|https://gmpm11.pixnet.net/blog/posts/8033657940
老|後來車站換過好多名字：鳳山崎、大曲、山崎，最後才叫新豐。|https://gmpm11.pixnet.net/blog/posts/8033657940
冷|鄉的名字改好了，車站卻晚了十多年才跟著改，有一陣子兩個名字對不起來。|https://gmpm11.pixnet.net/blog/posts/8033657940
冷|車站剛好站在兩個鄉的中間，前門是新豐，後門走出去就是湖口。|https://forum.gamer.com.tw/C.php?bsn=60586&snA=276
冷|舊車站沒有拆掉，變成一間咖啡店。坐在裡面，可以看火車從窗外開過去。|https://today.line.me/tw/v3/article/ljRBgk
老|傳說有一艘沒有人的船漂到紅毛港，船上坐著王爺的神像。|https://city.gvm.com.tw/article/115996
冷|那艘船上還裝滿了食物和木頭，好像早就準備好要蓋廟。大家就蓋了「池和宮」。|https://city.gvm.com.tw/article/115996
冷|海邊有一片紅樹林，兩種樹混在一起長，這在北臺灣很少見。|https://smiletaiwan.cw.com.tw/article/1906
冷|樹長得太密，走道變成綠色的山洞，大家叫它「龍貓隧道」。|https://supertaste.tvbs.com.tw/travel/344264
冷|泥巴裡住著招潮蟹和彈塗魚。一個揮著大手，一個明明是魚，卻喜歡在地上跳。|https://smiletaiwan.cw.com.tw/article/1906
冷|新豐的西瓜、香瓜和鴨蛋很有名，這裡還辦過西瓜節。|https://today.line.me/tw/v3/article/ljRBgk
文|漂了很遠的船，靠岸的地方就是家。
文|名字換了四次，火車每次都還是找得到你。
文|退潮以後，泥巴裡的小生命才開始忙。
文|有些魚不想一直游，也可以上來走一走。
`.split('\n#').slice(1)){const L=b.trim().split('\n');STORY[L[0]]=L.slice(1).map(r=>{const[k,t,u]=r.split('|');return{k:SKIND[k],t,u:u?encodeURI(decodeURI(u)):''}})}
