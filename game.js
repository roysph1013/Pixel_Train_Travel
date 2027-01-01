// 火車大富翁：擲骰子往前幾站；到站先擲下一站（存在 trip.wait），知道幾點開車再放心玩。兩個版本共用。
// 任務每行：條件|內容。條件可用逗號併用：d 白天、n 晚上、sea 海邊、mt 山間、rv 河邊、fd 田野、big 大站、sm 小站
const TASKS=`
|找出車站裡看起來最老的東西，跟它合照。
|把這一站的站名念三次，想想它為什麼叫這個名字。
|站著不動一分鐘，數數看你聽到幾種聲音。
|找到車站的紀念章。沒有的話，用筆自己畫一個。
|用三個字形容這一站，寫進旅行筆記。
|請同伴替你選一樣飲料，不能反悔。一個人來的話，就喝第一眼看到的。
|找一個數字「7」，招牌、門牌、公車站牌都算。
|畫下這一站的樣子，只能用十筆。
|找一張最舒服的椅子，坐滿五分鐘。
|傳一張這一站的照片給很久沒聯絡的朋友。
|看一班火車進站，再看著它離開。
|找到一個你從來沒看過的招牌。
|猜猜看這一站一天有幾班車，再翻翻小檔案對答案。
|買一樣 50 元以內的東西，當作這一站的紀念品。
|用手機錄下十秒鐘，留住這一站的聲音。
|找一面顏色最好看的牆，拍下來。
|替這一站想一句廣告詞。
|找到月台上離出口最遠的地方，走過去看看有什麼。
|找出三樣圓形的東西。
|閉上眼睛深呼吸，記住這裡的味道。
|看看車站的時刻表，找出今天最後一班車是幾點。
|今天的你要挑一個車站代言人：一棵樹、一隻貓、一台販賣機都可以。
|下一次擲骰子之前，不能看手機超過三次。
|拍一張照片，畫面裡一定要有軌道，人要站在安全的地方。
d|出站右轉，走五分鐘，看看會遇到什麼。
d|出站左轉，走五分鐘，再用不同的路走回來。
d|找到一棵比車站還高的樹。
d|找到一隻動物，跟牠說聲你好。
d|認出三種植物。不認識的，就自己取名字。
d|抬頭看雲，說出它像什麼。
d|找一間開很久的店，進去買一樣東西。
d|問問在地人：「這附近你最喜歡哪裡？」
d|找到車站附近的一座廟或土地公，打聲招呼。
d|拍一張自己的影子和車站的合照。
d,big|走到離車站最近的市場，吃一樣沒吃過的東西。
d,big|不看地圖，走到你覺得最熱鬧的那條街。
big|找到三種不同的車票或票卡圖案。
big|在車站裡找一個大家都走過、卻沒人停下來看的東西。
big|吃一樣名字裡有地名的食物。
d,sm|數一數，從你下車到出站，一共遇到幾個人。
sm|這一站沒什麼事做，這就是任務：好好發呆五分鐘。
sm|替這一站寫一句話，說給下一個抽到它的人聽。
d,sm|找到離車站最近的一家店，什麼店都算。
sm|在月台上找一個最適合看風景的位置。
d,sea|找到一個看得見海的地方，待到浪聲聽膩為止。
d,sea|撿起一個不屬於海邊的垃圾，帶去丟掉。
d,sea|看看海平線，數數有幾艘船。
d,mt|找出眼前最高的那座山，問問或查查它的名字。
d,mt|聽聽看有沒有鳥叫，有幾種就記幾種。
d,rv|走到看得見河的地方，看看水往哪個方向流。
d,rv|找到一座橋，從中間看看兩邊的風景。
d,fd|找到一塊田，猜猜看種的是什麼。
d,fd|站在田邊，等一陣風經過。
n|抬頭找月亮。找不到，就找最亮的那盞燈。
n|找一家還亮著燈的店，吃點熱的。
n|拍一張只有燈光的照片。
n|說說看今天最好笑的一件事。
n,big|去離車站最近的夜市或小吃街，只點一樣。
n,sm|留在燈光下等車，看看月台的影子有多長。
`.trim().split('\n').map(r=>{const[c,t]=r.split('|');return{c:c?c.split(','):[],t}});
// 機會命運：gold 多一張金牌；next 指定下一次的骰子數
const CARDS=[{t:'機會：撿到一張金牌！',gold:1},{t:'命運：火車慢慢開，下一次只能擲一顆骰子。',next:1},{t:'機會：一路順風，下一次擲三顆骰子！',next:3}];

function Rich(x){
  const{$,h,S,save,start,clock,span}=x,n=ST.length,STAY=30,DAY=1440;
  const ix=s=>ST.findIndex(q=>q[0]===s),last=()=>S.trip?.stops.at(-1),on=()=>!!(S.mode&&S.trip);
  // 時間：臺灣時間的絕對分鐘
  const now=()=>{const w=start();return w.day/6e4+w.min},split=a=>{const d=Math.floor(a/DAY)*DAY;return{abs:d,day:d*6e4,min:a-d,dow:new Date(d*6e4).getUTCDay()}};
  const rnd=k=>{const u=new Uint32Array(1);crypto.getRandomValues(u);return u[0]%k};
  const end=()=>(Math.floor(S.trip.t0/DAY)+(S.days===2?2:1))*DAY;
  function ready(){
    const p=last();if(!p)return Math.max(S.trip.t0,S.when?0:now());
    const a=p.night?Math.max(p.arr+STAY,(Math.floor((p.arr-300)/DAY)+1)*DAY+510):p.arr+STAY; // 過夜就隔天 8:30 再出發
    return S.when?a:Math.max(a,now());
  }
  const pos=()=>last()?ix(last().n):ix(S.trip.home);
  const H={};
  const hops=a=>{if(H[a])return H[a];const D=new Array(n).fill(99),q=[a];D[a]=0;while(q.length){const c=q.shift();for(const[u,v]of ED){const o=u===c?v:v===c?u:-1;if(o>=0&&D[o]===99){D[o]=D[c]+1;q.push(o)}}}return H[a]=D};
  const rule=()=>({home:S.trip.home,end:end(),gone:S.trip.stops.map(p=>p.n)});
  // 從 cur 在 t 之後出發，兩小時半內到得了、又沒去過的站；班次很少的站把等車時間放寬
  function around(cur,t,c=rule(),wide=0){
    const w=split(t),all=runs(x.T(),w.dow),L=within(all,w.min,w.min+270+wide),best=new Array(n).fill(1e9);
    for(const s of seedsOf(L,cur,w.min,w.min+110+wide)){const{A}=scan(L,n,cur,s),a=A[A.length-1];for(let i=0;i<n;i++)if(a[i]<best[i])best[i]=a[i]}
    const gone=new Set([c.home,...c.gone]),Q= ST.map((q,i)=>i).filter(i=>ST[i][10]&&!gone.has(ST[i][0])&&best[i]-w.min<=150+wide&&w.abs+best[i]+STAY<c.end).map(i=>({i,arr:w.abs+best[i]}));
    return Q.length||wide?Q:around(cur,t,c,240);
  }
  const home=(i,arr,c=rule())=>{const w=split(arr);return lastBack(runs(x.T(),w.dow),n,i,ix(c.home),w.min+STAY,Math.min(c.end-w.abs,2880))};
  function pick(cur,t,k){
    let Q=around(cur,t);const D=hops(cur),night=S.days===2&&Math.floor(t/DAY)===Math.floor(S.trip.t0/DAY)&&t%DAY>=1020;
    const fresh=Q.filter(q=>!S.stamp[ST[q.i][0]]);if(fresh.length)Q=fresh;
    if(night){const B=Q.filter(q=>ST[q.i][5]);if(B.length)Q=B} // 兩天一夜：傍晚以後只去大站，比較好找住宿
    const bad=new Set,ok=q=>{if(bad.has(q.i))return false;if(home(q.i,q.arr))return true;bad.add(q.i);return false};
    for(let r=0;r<40;r++){const d=Array.from({length:k},()=>rnd(6)+1),s=d.reduce((a,b)=>a+b),C=Q.filter(q=>D[q.i]===s&&!bad.has(q.i));while(C.length){const q=C.splice(rnd(C.length),1)[0];if(ok(q))return{...q,dice:d,night}}}
    // 這個骰子數走不到任何一站：找最近的
    for(const q of Q.sort((a,b)=>D[a.i]-D[b.i]))if(ok(q)){let s=D[q.i];const d=[];while(s>0){const v=Math.min(6,s);d.push(v);s-=v}return{...q,dice:d.slice(0,4),far:D[q.i],night}}
    return null;
  }
  function task(i,arr){
    const p=PLACE[ST[i][0]],hr=arr%DAY/60,dark=hr<6||hr>=17.5,tag={d:!dark,n:dark,sea:/sea|harbor/.test(p.bg),mt:/mount|gorge/.test(p.bg),rv:p.bg==='river',fd:p.bg==='field',big:!!ST[i][5],sm:!ST[i][5]};
    S.tk=(S.tk||[]).filter(t=>TASKS.some(q=>q.t===t));let L=TASKS.filter(q=>q.c.every(c=>tag[c]));const f=L.filter(q=>!S.tk.includes(q.t));if(f.length)L=f;
    const sp=L.filter(q=>q.c.some(c=>!'dn'.includes(c))),t=(sp.length&&rnd(2)?sp:L);const g=t[rnd(t.length)].t;S.tk=[...S.tk,g].slice(-35);return g;
  }
  function plan(cur,i,t){const w=split(t),r=plans(runs(x.T(),w.dow),n,cur,i,w.min)[0];return r&&{dep:w.abs+r.dep,arr:w.abs+r.arr}}
  function add(cur,q,t,hold){
    const r=plan(cur,q.i,t)||{dep:t,arr:q.arr},s={n:ST[q.i][0],from:ST[cur][0],t,dep:r.dep,arr:r.arr,dice:q.dice,task:task(q.i,r.arr)};if(q.night)s.night=1;
    if(!q.gold&&S.trip.stops.length&&rnd(5)===0){const c=CARDS[rnd(CARDS.length)];s.card=c.t;if(c.gold)S.trip.gold++;if(c.next)S.trip.next=c.next}
    if(hold)S.trip.wait=s;else S.trip.stops.push(s);save();return s;
  }
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fill=(b,...c)=>b.replaceChildren(...c.flat().filter(q=>q!=null)); // replaceChildren 遇到 null 會印出字
  const DOT={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const die=v=>h('i',{class:'die'},...Array.from({length:9},(_,k)=>h('b',DOT[v].includes(k)?{class:'o'}:{})));
  async function throwDice(d){
    const b=$('dice');b.hidden=false;
    if(!calm())for(let k=0;k<9;k++){fill(b,...d.map(()=>die(rnd(6)+1)));Sound.fx('move');await wait(70+k*12)}
    fill(b,...d.map(die));Sound.fx('stamp');
  }
  async function roll(){
    if(x.busy())return;if(!x.T()){x.say(x.T()===null?'時刻表還在載入，等一下再擲。':'時刻表載入失敗，重新整理頁面再試一次。');return}
    if(waiting())return toPanel();
    const fresh=!S.trip;if(fresh)S.trip={home:S.from,t0:now(),stops:[],gold:1,next:0};
    const cur=pos(),t=ready(),k=S.trip.next||S.dn||2,q=pick(cur,t,k);
    if(!q){if(fresh||!S.trip.stops.length){S.trip=null;save();x.paint(true);x.say('現在出發，今天就回不來了。到「玩法」改成明天早上，或選兩天一夜。')}else{x.say('再往前走，就趕不上回家的車了。今天先到這裡吧！');goHome()}return}
    const p=last();if(p)p.here=p.here||!!S.stamp[p.n];
    S.trip.next=0;scrollTo({top:0});x.M.set(pool(),cur);x.M.pin(-1);x.busy(true);x.say('骰子滾啊滾……');
    await throwDice(q.dice);const sum=q.far||q.dice.reduce((a,b)=>a+b),hold=!!p,s=add(cur,q,t,hold);if(hold)x.M.pin(q.i);
    x.say(hold?`下一站是${s.n}！${hm(s.dep)} 開車。先放心玩，快到時間我會提醒你。${q.night?'今晚住大站，比較好找房間。':''}`:`${q.dice.length>1?q.dice.join('＋')+'，':''}往前 ${sum} 站！${q.night?'今晚住大站，比較好找房間。':''}`);await wait(hold?(calm()?1500:2600):calm()?900:1500);
    $('dice').hidden=true;x.busy(false);if(hold){x.paint(true);toPanel();return}
    x.travel(q.i,`${s.n}到了！${PLACE[s.n].line}`);
  }
  // 已經擲好、還沒出發的下一站
  const waiting=()=>on()&&last()&&S.trip.wait||null;
  const toPanel=()=>{x.open(ix(last().n));setTimeout(()=>$('trip').scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'}),80)};
  const left=s=>Math.ceil(s.dep-now());
  function leave(){const s=waiting();if(!s||x.busy())return;const cur=ix(last().n);S.trip.wait=null;if(!S.when)s.go=1;S.trip.stops.push(s);save();scrollTo({top:0});x.M.set(pool(),cur);x.travel(ix(s.n),`${s.n}到了！${PLACE[s.n].line}`)}
  function later(){const s=waiting();if(!s)return;const i=ix(s.n),r=plan(ix(last().n),i,Math.max(S.when?0:now(),s.dep+1));
    if(!r||!home(i,r.arr)){Sound.fx('no');s.end=1;save();panel();return}
    Object.assign(s,r,{t:r.dep,rem:0});save();Sound.fx('save');panel()}
  function nextBox(s){
    const p=last(),m=left(s),w=split(s.dep),r=plans(runs(x.T()||[],w.dow),n,ix(p.n),ix(s.n),w.min)[0],gone=!S.when&&m<0;
    return h('div',{class:'job nxt'},h('span',{class:'lab'},'下一站'),h('p',{},h('b',{},s.n),`　${hm(s.dep)} 開`),
      h('p',{class:!S.when&&m<=10?'warn':'soft'},S.when?`可以在${p.n}待 ${span(Math.max(1,s.dep-p.arr))}`:gone?'這班車開走了。':m<=10?`剩 ${m} 分鐘，該回車站了！`:`還有 ${span(m)}，放心去玩。`),
      r?x.ticket(r,w.day,true):null,
      h('button',{type:'button',class:'pb rollb',onclick:leave},gone?`我上車了，去${s.n}`:`出發，去${s.n}`),
      s.end?h('p',{class:'warn'},'再晚就趕不上回家的車了，這班是最後機會。'):h('button',{type:'button',class:'tx',onclick:later},gone?'沒搭上，換下一班':'想多待，改搭下一班'));
  }
  const pool=()=>{const g=new Set(S.trip?[S.trip.home,...S.trip.stops.map(p=>p.n)]:[S.from]);return ST.map((q,i)=>i).filter(i=>ST[i][10]&&!g.has(ST[i][0]))};
  function panel(){
    const b=$('trip'),p=last(),me=on()&&p&&p.n===S.cur;$('again').hidden=!!me;b.hidden=!(on()&&p);if(b.hidden)return;
    const T0=S.trip,s=waiting(),late=!s&&!p.go&&!S.when&&!p.done&&!S.stamp[p.n]&&now()>p.dep,k=T0.next||S.dn||2;
    fill(b,
      h('div',{class:'hd'},h('h2',{},'火車大富翁'),h('p',{class:'soft'},`金牌 ${T0.gold} 張`)),
      h('ol',{class:'rt'},h('li',{class:'go'},T0.home),T0.stops.map(s=>h('li',{class:s===p?'at':''},h('button',{type:'button',onclick:()=>x.open(ix(s.n))},s.n),s.done?h('small',{},'完成'):null)),h('li',{class:'q'},s?s.n:'？')),
      !me?h('button',{type:'button',class:'tx',onclick:()=>x.open(ix(p.n))},`回到${p.n}`):h('div',{class:'job'},h('span',{class:'lab'},'這一站的任務'),h('p',{},p.task),
        h('button',{type:'button',class:'tx',onclick(){p.done=!p.done;save();Sound.fx(p.done?'save':'ok');panel();x.ride(ix(p.n))}},p.done?'完成了！（點一下取消）':'我完成了')),
      p.card?h('p',{class:'crd'},p.card):null,
      late?h('button',{type:'button',class:'tx',onclick(){const r=plan(ix(p.from),ix(p.n),now());if(!r)return;Object.assign(p,{t:now()},r);save();if(S.cur===p.n)x.ride(ix(p.n));panel()}},'沒搭上，換下一班車'):null,
      me&&s?nextBox(s):null,
      s?null:h('div',{class:'set dn',role:'group','aria-label':'骰子數量'},h('span',{class:'lab'},T0.next?`下一次要擲 ${T0.next} 顆`:'下一次擲幾顆骰子'),T0.next?null:h('div',{},[1,2,3].map(v=>h('button',{type:'button','aria-pressed':k===v,onclick(){S.dn=v;save();panel()}},v+' 顆')))),
      s?null:h('button',{type:'button',class:'pb rollb',onclick:roll},'擲骰子，看下一站'),
      s?null:h('p',{class:'soft'},'一到站就先擲，知道下一班幾點開，就能放心玩。'),
      h('div',{class:'two'},h('button',{type:'button',class:'tx',onclick:goHome},'今天到這裡，回家'),me&&T0.gold>0&&(s||!p.done&&!S.stamp[p.n])?h('button',{type:'button',class:'tx',onclick:gold},'用金牌，換一站'):null));
  }
  function goHome(){
    const p=last();if(!p||!x.T())return;const t=ready(),w=split(p.night&&!S.when?Math.max(p.arr+STAY,now()):t),r=plans(runs(x.T(),w.dow),n,ix(p.n),ix(S.trip.home),w.min)[0],L=S.trip.stops,dn=L.filter(s=>s.done).length;
    fill($('homeb'),h('h2',{},`回${S.trip.home}`),h('p',{class:'soft'},`這趟走了 ${L.length} 站，完成 ${dn} 個任務。`),r?x.ticket(r,w.day,true):h('p',{class:'warn'},'現在找不到回家的火車，先到官網查一下。'),
      h('ul',{class:'rec'},L.map((s,k)=>h('li',{},h('b',{},`${k+1}　${s.n}`),h('span',{},s.done?'任務完成':'路過')))));
    Sound.fx('open');$('homed').showModal();$('homed').scrollTop=0;
  }
  $('homen').onclick=()=>{Sound.fx('close');$('homed').close()};
  $('homey').onclick=()=>{const L=S.trip?.stops||[],c=L.filter(s=>s.done||S.stamp[s.n]).length;$('homed').close();S.rich=Math.max(S.rich||0,c);S.trip=null;save();x.paint(true);panel();if(S.cur)x.ride(ix(S.cur));scrollTo({top:0});Sound.fx('arrive');x.say(`旅行結束！今天走了 ${L.length} 站。${c>=3?'鐵道大富翁，辛苦了。':'早點休息，下次再出發。'}`)};
  function gold(){
    const sw=waiting();if(sw)return goldNext(sw);
    const p=last(),cur=ix(p.from),D=hops(cur);S.trip.stops.pop();const Q=around(cur,p.t,{...rule(),gone:[...rule().gone,p.n]}).filter(q=>home(q.i,q.arr)).sort((a,b)=>D[a.i]-D[b.i]);S.trip.stops.push(p);
    fill($('goldl'),...(Q.length?Q.map(q=>h('button',{type:'button',onclick(){if(x.busy())return;$('goldd').close();S.trip.stops.pop();S.trip.gold--;x.M.set(pool(),cur);const s=add(cur,{i:q.i,arr:q.arr,dice:[],gold:1,night:p.night},p.t);scrollTo({top:0});x.travel(q.i,`用掉一張金牌，改去${s.n}！`)}},ST[q.i][0],h('small',{},clock(q.arr%DAY)+' 到'))):[h('p',{class:'soft'},'這個時間沒有別的站可以換。')]));
    Sound.fx('open');$('goldd').showModal();$('goldd').scrollTop=0;
  }
  // 還沒出發的下一站也能用金牌換，換完留在原地
  function goldNext(s){
    const cur=ix(last().n),t=ready(),D=hops(cur),Q=around(cur,t,{...rule(),gone:[...rule().gone,s.n]}).filter(q=>home(q.i,q.arr)).sort((a,b)=>D[a.i]-D[b.i]);
    fill($('goldl'),...(Q.length?Q.map(q=>h('button',{type:'button',onclick(){$('goldd').close();S.trip.gold--;add(cur,{i:q.i,arr:q.arr,dice:[],gold:1,night:s.night},t,true);Sound.fx('save');panel()}},ST[q.i][0],h('small',{},clock(q.arr%DAY)+' 到'))):[h('p',{class:'soft'},'這個時間沒有別的站可以換。')]));
    Sound.fx('open');$('goldd').showModal();$('goldd').scrollTop=0;
  }
  $('goldn').onclick=()=>{Sound.fx('close');$('goldd').close()};

  // ---- 小站 ----
  const small=i=>!ST[i][5],hm=a=>clock(a%DAY);
  // 已經到了（今天蓋過章，或大富翁做完任務）就從現在算，否則從火車到站的時間算
  function here(i,arr){const m=S.stamp[ST[i][0]],p=last(),d=split(now()),t=new Date(d.day).toISOString().slice(0,10);return !S.when&&((m&&m.d===t)||(on()&&p.n===ST[i][0]&&p.done))?Math.max(now(),Math.min(arr,now())):0}
  // 這一站兩個方向的下一班、再下一班和末班車
  let lastB=null,seen=null;
  const refresh=()=>{const m=document.querySelector('#trains .mini');if(m&&lastB&&here(...lastB))m.replaceWith(board(...lastB));
    const s=waiting();if(!s||S.when||x.busy())return;const k=left(s);if(k!==seen){seen=k;panel()}
    if(k<=10&&k>=0&&!s.rem){s.rem=1;save();Sound.fx('arrive');navigator.vibrate?.(200);const t=`往${s.n}的車 ${hm(s.dep)} 開，該回車站了！`;x.bub(t);x.say(t)}};
  function board(i,arr){
    lastB=[i,arr];
    const at=here(i,arr),t=at||arr+1,w=split(t),D={};
    for(const r of runs(x.T(),w.dow)){const s=r.t.s;for(let k=0;k<s.length-1;k++)if(s[k][0]===i){const dep=s[k][2]+r.o;if(dep>=w.min&&dep<w.min+1440)(D[+String(r.t.no).replace(/\D/g,'')%2]??=[]).push({dep,to:ST[s[s.length-1][0]][0]})}}
    const cell=(l,q,c)=>h('div',{class:c||''},h('span',{},l),h('b',{},q?(q.dep>=1440?'明天 ':'')+clock(q.dep):'沒車了'),q?h('small',{},'往'+q.to):null),rows=[];let gap=0,none=0;
    for(const k of[0,1]){const L=(D[k]||[]).sort((a,b)=>a.dep-b.dep);if(!L.length)continue;const T=L.filter(q=>q.dep<1440);if(T.length>1)gap=Math.max(gap,T[1].dep-T[0].dep);if(!T.length)none++;
      rows.push(h('li',{},h('em',{},k?'逆行':'順行'),cell('下一班',L[0]),cell('再下一班',T[1]),cell('末班',T.at(-1),'end')))}
    return h('div',{class:'box mini'},h('p',{class:'mt'},h('b',{},'小站提醒'),`${at?'從現在起':`你 ${hm(arr)} 到站後`}，離開${ST[i][0]}的車：`),h('ul',{},rows),
      none?h('p',{class:'warn'},none===rows.length?'今天已經沒有車離開這裡了，要等到明天。':'有一個方向今天已經沒車了。'):gap>=40?h('p',{class:'warn'},`錯過下一班，最久要再等 ${span(gap)}。下車先看好時間。`):null);
  }
  // 順路加站：一次加一站。只存站名，時間每次照最新的火車重算
  const LEAVE=60,MORE=3;
  // 從 cur 在 t 之後搭車到 q：挑最早到的，回程才不會為了早走幾分鐘而拖過半夜
  const ride1=(cur,q,t)=>{const w=split(t),r=plans(runs(x.T(),w.dow),n,cur,q,w.min).sort((a,b)=>a.arr-b.arr)[0];return r&&{r,w,dep:w.abs+r.dep,arr:w.abs+r.arr}};
  // 接在 list 後面還能去哪一站；avoid 是這次不要的。回傳站名或 null
  function nextStop(i,t,list,avoid){
    const c={home:S.from,end:(Math.floor(t/DAY)+1)*DAY,gone:[ST[i][0],...list,...avoid]};let cur=i;
    for(const q of list){const v=ride1(cur,ix(q),t);if(!v)return null;cur=ix(q);t=v.arr+LEAVE}
    const D=hops(cur),Q=around(cur,t,c).filter(q=>D[q.i]<=8&&q.arr-t<=100).map(q=>{const s=ST[q.i],p=PLACE[s[0]];return{...q,v:Math.random()*1.5+(s[5]?.9:0)+(STORY[s[0]]?1.2:0)+(p.fg!=='bench'?.6:0)-(S.stamp[s[0]]?1:0)-D[q.i]*.06-(q.arr-t)/90}}).sort((a,b)=>b.v-a.v);
    const fits=q=>{if(S.days===2)return true;const v=ride1(q.i,ix(S.from),q.arr+LEAVE);return v&&v.arr<c.end};
    const q=Q.slice(0,16).find(fits);return q?ST[q.i][0]:null;
  }
  function extra(i,arr){
    const b=$('plus'),n0=ST[i][0];b.hidden=!!S.mode||arr==null||!small(i);if(b.hidden)return;
    const P=S.plus?.n===n0?S.plus:null,at=here(i,arr),t0=at||arr+LEAVE,L=P?.list||[],end=S.days===1;
    const put=(list,o)=>{S.plus={n:n0,list,...o};save();extra(i,arr)},btn=(t,f,c)=>h('button',{type:'button',class:c||'tx',onclick:f},t);
    const add=()=>{const q=nextStop(i,t0,L,[]);Sound.fx(q?'save':'no');q?put([...L,q]):put(L,{full:1})};
    const swap=()=>{const base=L.slice(0,-1),sk=[...(P.skip||[]),L.at(-1)];let q=nextStop(i,t0,base,sk),skip=sk;if(!q){skip=[L.at(-1)];q=nextStop(i,t0,base,skip)}Sound.fx(q?'save':'no');q?put([...base,q],{skip}):put(L,{only:1})};
    if(!L.length){
      if(!nextStop(i,t0,[],[])){fill(b,h('h2',{},'今天去這一站就好'),h('p',{},end?`再順路去別站，就趕不上當天回${S.from}的車了。想多玩幾站，可以改成兩天一夜。`:`這個時間，${n0}附近沒有接得上的站。`),end?btn('改成兩天一夜',()=>{S.days=2;save();x.paint(true);x.open(i)}):null);return}
      if(P?.no){fill(b,btn('還是想順路多去一站',add));return}
      fill(b,h('h2',{},'順路多去一站？'),h('p',{},`${n0}不大，大概一小時就逛完。要的話，我在附近再挑一站，把火車時間接好。`),
        h('button',{type:'button',class:'pb go2b wide',onclick:add},'好，幫我加一站'),btn('不用，慢慢待著就好',()=>put([],{no:1})));return}
    const out=[];let cur=i,t=t0,ar=at||arr,ok=true;
    for(const q of[...L,...(end?[S.from]:[])]){const v=ix(q)===cur?null:ride1(cur,ix(q),t);if(!v){ok=false;break}
      out.push(h('li',{},h('p',{class:'stay'},h('b',{},ST[cur][0]),`待 ${span(v.dep-ar)||'一下下'}`),x.ticket(v.r,v.w.day,true)));ar=v.arr;t=ar+LEAVE;cur=ix(q)}
    const over=end&&ok&&ar>=(Math.floor(t0/DAY)+1)*DAY;
    const more=ok&&!over&&L.length<MORE&&!P.full&&!!nextStop(i,t0,L,[]),z=L.at(-1);
    fill(b,h('h2',{},'今天的路線'),h('ol',{class:'rt'},h('li',{class:'go'},n0),L.map(q=>h('li',{},h('button',{type:'button',onclick:()=>x.open(ix(q))},q))),end?h('li',{class:'q'},'回'+S.from):null),
      h('ol',{class:'ch'},out),over?h('p',{class:'warn'},`這樣回到${S.from}已經過半夜了，建議拿掉一站。`):ok?null:h('p',{class:'warn'},'後面的車接不上了，換一站或拿掉看看。'),
      more?h('button',{type:'button',class:'pb go2b wide',onclick:add},'再加一站'):ok&&!over?h('p',{class:'soft'},L.length>=MORE?'一天排這麼多站，剛剛好。':end?`再多排一站，就趕不上回${S.from}的車了。`:'附近沒有接得上的站了。'):null,
      P.only?h('p',{class:'soft'},`這個時間，只有${z}接得上。`):null,
      h('div',{class:'two'},btn(`${z}換成別站`,swap),btn(`拿掉${z}`,()=>put(L.slice(0,-1),L.length>1?{}:{no:1}))));
  }
  return{waiting,hm,refresh,roll,panel,pool,on,small,board,extra,
    from:()=>on()?ix((last()||{}).from||S.trip.home):-1,
    leg(i){const p=last();if(!on()||!p||p.n!==ST[i][0])return null;const w=split(p.t);return{f:ix(p.from),home:ix(S.trip.home),w}}};
}
