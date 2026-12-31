// 免登入的資料來源：維基百科（車站故事、景點）、OpenStreetMap（店家、住宿）
const Web=(()=>{
  const W='https://zh.wikipedia.org/w/api.php?',tw=t=>String(t||'').replace(/台(?=[灣北中南東鐵糖電])/g,'臺'),norm=t=>String(t).replace(/台/g,'臺');
  const wiki=async(p,signal)=>{const r=await fetch(W+new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',variant:'zh-tw',redirects:'1',...p}),{signal});if(!r.ok)throw Error('wiki');return(await r.json()).query?.pages||[]};
  const clean=t=>tw(t).replace(/（[^（）]*(?:[ぁ-ゟ゠-ヿ]|羅馬|英語|日語|拼音|臺羅|漢字)[^（）]*(?:（[^）]*）[^（）]*)*）/g,'').replace(/（）|\(\)/g,'').replace(/\s+/g,' ').replace(/，\s*，/g,'，').replace(/，。/g,'。').trim();
  const link=t=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_'));
  // 用座標找條目，避免抓到別縣市或別國的同名車站
  async function stationPage(i,signal){
    const n=ST[i][0],P=await wiki({generator:'geosearch',ggscoord:ST[i][8]+'|'+ST[i][9],ggsradius:'2500',ggslimit:'100',prop:'info'},signal);
    const rank=t=>{const q=norm(t).replace(/ ?[(（].*/,'');return q===n+'車站'?0:q===n+'站'?2:q.startsWith(n)&&q.endsWith('車站')?1:9};
    const c=P.map(p=>[rank(p.title),p.title]).filter(a=>a[0]<9).sort((a,b)=>a[0]-b[0])[0];if(c)return c[1];
    const Q=await wiki({titles:[n+'車站',n+'車站 (臺灣)',n+'車站 ('+ST[i][2]+')'].join('|'),prop:'coordinates|info'},signal);
    const ok=Q.find(p=>!p.missing&&p.coordinates&&Math.hypot((p.coordinates[0].lat-ST[i][8])*111,(p.coordinates[0].lon-ST[i][9])*102)<4);return ok?.title||null;
  }
  const SKIP=/參考|外部|相關條目|註|鄰近|公車|客運路線|接駁|月[台臺]配置|車站周邊|利用狀況|圖片|畫廊|延伸閱讀|轉乘/,SAD=/死亡|罹難|自殺|命案|喪生|身亡|輾|撞死|死傷|受傷|兇|殺/;
  const LEAD=['翻到一頁舊紀錄：','老站長的筆記寫著：','你知道嗎？','鐵道迷會告訴你：','時間往回轉一點：','牆上的老照片說：','有這麼一件事：','站務室的抽屜裡寫著：'];
  function stories(text,title){
    const out=[],sec=text.split(/\n(?===)/);let k=0;
    for(const s of sec){
      const h=(s.match(/^=+\s*(.+?)\s*=+/)||[])[1]||'';if(SKIP.test(h))continue;
      for(const raw of s.replace(/^=+.*$/gm,'').split('\n')){
        const l=clean(raw);if(l.length<12||SAD.test(l)||/^[-•*|]/.test(l))continue;
        const d=l.match(/^((?:約|據說)?\d{3,4}年[^：:]{0,14})[：:]\s*(.+)$/);
        // 長段落依句號切成一小則一小則
        const S=(d?d[2]:l).match(/[^。！？]+[。！？]?/g)||[];let buf='';const put=t=>{t=t.trim();if(t.length>=10)out.push((d?d[1]+'，':LEAD[k++%LEAD.length])+t+(/[。！？]$/.test(t)?'':'。'))};
        for(const q of S){if((buf+q).length>84&&buf){put(buf);buf=''}buf+=q}if(buf)put(buf);
      }
    }
    return[...new Set(out)].filter(t=>t.length<=150).slice(0,24).map(t=>({t,u:link(title)}));
  }
  async function story(i,signal){
    const t=await stationPage(i,signal);if(!t)return[];
    const p=(await wiki({titles:t,prop:'extracts',explaintext:'1',exlimit:'1'},signal))[0];return p?.extract?stories(p.extract,p.title):[];
  }
  const NO=/車站|轉運站|捷運|輕軌|國民小學|國民中學|小學|國小|國中|高中|高級|學校|大學|學院|幼兒|里$|里 [(（]|村$|村 [(（]|鄉$|鎮$|區$|市$|縣$|堡$|庄 [(（]|地震|事故|事件|空難|氣爆|公路|省道|縣道|鄉道|大道|(?<!老)街$|路$|鐵路|線$|線 [(（]|交流道|系統|醫院|診所|派出所|分局|警察|消防|圖書館|發電|變電|電廠|焚化|社區|航空|選舉|選區|郵局|公司|企業|集團|法院|監獄|看守|戶政|公所|電臺|電台|教區|斷層|支廳|州$|郡|部隊|基地|大樓|大廈|社$|球場|氣象|機場|溪$|大排|標案|計畫|辦公室|中心$/;
  const YES=/公園|老街|步道|瀑布|博物館|美術館|文物|文化|故事|紀念|古厝|古蹟|歷史建築|故居|古道|燈塔|海灘|沙灘|海水浴場|溫泉|冷泉|夜市|市場|觀光|休閒|農場|牧場|教堂|園區|書院|城門|砲臺|砲台|隧道|吊橋|鐵橋|車庫|酒廠|糖廠|窯|遊樂|動物園|植物園|森林|湖|池|潭|埤|濕地|宮|廟|寺|祠|殿|岬|灣|島/;
  const dir=(i,la,lo)=>['北','東北','東','東南','南','西南','西','西北'][Math.round(Math.atan2((lo-ST[i][9])*102,(la-ST[i][8])*111)/Math.PI*4+8)%8];
  // 直線距離乘 1.3 估實際路程
  function trip(i,m,la,lo){const r=m*1.3,k=+(r/1000).toFixed(1),w=r/75;const[by,min]=w<=25?['步行',w]:r<=6000?['單車',r/200]:['計程車',r/450+3];return{by,min:Math.max(1,Math.round(min)),km:r/1000,how:`在車站${dir(i,la,lo)}邊`+(by==='步行'?'，走路就能到。':by==='單車'?'，走路太遠，租單車或搭車比較好。':'，建議搭計程車或公車。')}}
  async function sights(i,far,signal){
    const P=await wiki({generator:'geosearch',ggscoord:ST[i][8]+'|'+ST[i][9],ggsradius:String(far),ggslimit:'80',prop:'coordinates|description',codistancefrompoint:ST[i][8]+'|'+ST[i][9],colimit:'80'},signal);
    const c=P.map(p=>{const q=p.coordinates?.[0],s=p.title+(p.description||'');return{n:tw(p.title),raw:p.title,q,d:q?.dist??9e9,s:(YES.test(p.title)?2:/公園|老街|步道|瀑布|博物館|美術館|古蹟|歷史建築|文化資產|文化景觀|宮廟|寺廟|廟宇|教堂|湖泊|景點|景區|沙灘|觀光/.test(p.description||'')?1:0)}}).filter(p=>p.q&&p.s&&!NO.test(p.raw)).sort((a,b)=>(a.d/1000-a.s*.6)-(b.d/1000-b.s*.6)).slice(0,6);
    if(!c.length)return[];
    const E=await wiki({titles:c.map(x=>x.raw).join('|'),prop:'extracts',exintro:'1',explaintext:'1',exsentences:'2',exlimit:'20'},signal),m=Object.fromEntries(E.map(e=>[e.title,e.extract]));
    return c.map(x=>{let w=clean(m[x.raw]||'');if(w.length>72)w=(w.slice(0,72).match(/^.*[。，；]/)||[w.slice(0,70)])[0].replace(/[，；]$/,'')+(/。$/.test(w.slice(0,72))?'':'……');return{name:x.n.replace(/ ?[(（].*/,''),why:w,la:x.q.lat,lo:x.q.lon,...trip(i,x.d,x.q.lat,x.q.lon),url:link(x.raw)}});
  }
  const CU={noodle:'麵食',noodles:'麵食',beef_noodle:'牛肉麵',chinese:'中式料理',taiwanese:'臺灣小吃',japanese:'日式料理',sushi:'壽司',ramen:'拉麵',korean:'韓式料理',thai:'泰式料理',vietnamese:'越南料理',italian:'義式料理',pizza:'披薩',burger:'漢堡',breakfast:'早餐',coffee_shop:'咖啡',bubble_tea:'手搖飲',ice_cream:'冰品',hot_pot:'火鍋',hotpot:'火鍋',seafood:'海鮮',steak_house:'牛排',vegetarian:'素食',dessert:'甜點',dumpling:'餃子',dumplings:'餃子',hakka:'客家菜',indian:'印度料理',american:'美式料理',chicken:'雞肉料理',barbecue:'燒烤',asian:'亞洲料理',tea:'茶飲',cake:'蛋糕',goose:'鵝肉',bento:'便當'};
  const HOST=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter'];
  async function osm(i,two,signal){
    const a=`${ST[i][8]},${ST[i][9]}`,q=`[out:json][timeout:20];(nwr["amenity"~"^(restaurant|cafe|fast_food|ice_cream)$"]["name"](around:1500,${a});nwr["shop"~"^(bakery|pastry|confectionery)$"]["name"](around:1500,${a});${two?`nwr["tourism"~"^(hotel|guest_house|hostel|motel|camp_site)$"]["name"](around:4000,${a});`:''});out center tags 120;`;
    for(const h of HOST){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),11000);signal?.addEventListener('abort',()=>c.abort());const r=await fetch(h,{method:'POST',body:new URLSearchParams({data:q}),signal:c.signal});clearTimeout(t);if(!r.ok)continue;const j=await r.json();if(j.elements)return j.elements}catch{if(signal?.aborted)throw Error('stop')}}
    return null;
  }
  const CHAIN=/7-ELEVEN|全家|麥當勞|肯德基|摩斯|星巴克|路易莎|50嵐|清心|八方雲集|四海遊龍|Subway|McDonald|Starbucks|KFC|85度C|必勝客|達美樂|頂呱呱|丹丹|爭鮮|薩莉亞|鮮茶道|CoCo|美而美|早安美芝城|麥味登|拉亞|Q Burger/i;
  function shops(i,E){
    const L=(E||[]).map(e=>{const t=e.tags||{},la=e.lat??e.center?.lat,lo=e.lon??e.center?.lon;return{name:tw(t['name:zh-Hant']||t['name:zh']||t.name),t,la,lo,d:Math.hypot((la-ST[i][8])*110900,(lo-ST[i][9])*101800)}}).filter(x=>x.la&&x.name&&/[\u4e00-\u9fff]/.test(x.name)).sort((a,b)=>a.d-b.d);
    const seen=new Set(),uniq=L.filter(x=>!seen.has(x.name)&&seen.add(x.name)),bed=uniq.filter(x=>x.t.tourism),eat=uniq.filter(x=>!x.t.tourism);
    const why=t=>{const c=(t.cuisine||'').split(/[;,]/).map(q=>CU[q.trim()]).filter(Boolean);return(c.length?c.slice(0,2).join('、'):{cafe:'咖啡廳',fast_food:'小吃店',ice_cream:'冰品店',bakery:'麵包店',pastry:'糕點店',confectionery:'甜點店'}[t.amenity||t.shop]||'餐廳')+(t['addr:street']?'，在'+tw(t['addr:street']):'')+'。'};
    const mk=(x,w)=>({name:x.name,why:w,la:x.la,lo:x.lo,...trip(i,x.d,x.la,x.lo),url:''});
    const local=[...eat.filter(x=>!CHAIN.test(x.name)),...eat.filter(x=>CHAIN.test(x.name))].slice(0,6);
    return{food:local.map(x=>mk(x,why(x.t))),stay:bed.slice(0,4).map(x=>mk(x,{hotel:'旅館',guest_house:'民宿',hostel:'青年旅館',motel:'汽車旅館',camp_site:'露營區'}[x.t.tourism]+'。'))};
  }
  async function spots(i,two,signal){
    const[S,O]=await Promise.all([sights(i,two?7000:4500,signal).catch(e=>{if(signal?.aborted)throw e;return null}),osm(i,two,signal)]);
    if(!S&&!O)throw Error('offline');
    const v={intro:'',see:S||[],...shops(i,O),noFood:!O},go=o=>`從車站${o.by}約 ${o.min} 分鐘`,A=v.see.filter(x=>two||x.by!=='計程車').sort((a,b)=>a.km-b.km),F=v.food,p=[];
    const add=(time,o,t)=>o&&p.push({time,go:go(o),do:t+o.name});
    if(two){add('第一天下午',A[0],'先去');add('第一天傍晚',A[1],'散步到');add('第一天晚上',F[0],'晚餐吃');add('第二天早上',A[2],'走走');add('第二天中午',F[1],'午餐吃')}
    else{add('上午',A[0],'先去');add('中午',F[0],'午餐吃');add('下午',A[1],'慢慢逛');add('傍晚',F.find(x=>/咖啡|冰|麵包|甜|糕/.test(x.why)),'休息一下，去')}
    if(p.length)p.push({time:two?'第二天下午':'回程',go:'記得先看回程時刻',do:'回到'+ST[i][0]+'車站搭車'});
    v.plan=p.length>2?p:[];return v;
  }
  return{story,spots,_t:{stories,shops,trip,NO,YES,clean}};
})();
