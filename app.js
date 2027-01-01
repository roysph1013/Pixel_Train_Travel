const APP_VERSION='1.9.0',CHANGELOG=[['1.9.0','新功能「中途下車」：路很遠、怕沒位子要站很久，可以從火車路上會停的站裡再抽一站，下車休息，再搭後面的車繼續走。'],['1.8.7','有專屬故事的車站增加到 61 站，這次加了中壢、平鎮、埔心。'],['1.8.0','故事書開始有長篇故事了。第一本是玉里的《會打嗝的石頭》，有奇幻的冒險，書的最後會告訴你哪些是真的。'],['1.7.0','收集冊的車站故事變成一本真的故事書：打開封面，用手指翻頁。還沒去過的問號車站會鎖住，抽到、去過、蓋章才能看。'],['1.6.1','所有文字統一成像素字。'],['1.6.0','收集冊有故事本了：蓋過章的車站，打開紀念卡就能一則一則慢慢看它的故事。'],['1.5.0','新的過場：抽到車站後，旅人會拿三張車票給你挑，選一張收進背包。收集冊、旅行筆記和金牌也都放進背包了。有說明書了：兩種玩法第一次玩都會先看規則，之後在背包和「玩法」裡都找得到。'],['1.4.0','大富翁改成一到站就先擲下一站：先知道下一班幾點開，再放心玩。任務會留著，快開車會提醒，想多待也能改搭下一班。'],['1.3.0','蓋章搬到車票上，就在 QR 碼旁邊。抽到車站後，大按鈕改成「看這一站」，想再抽要按「重抽」，不會誤按。'],['1.2.2','臺南、礁溪、內灣、福隆、彰化、左營有了專屬故事。'],['1.2.1','小站的順路行程改成一次加一站，排不下會直接說。回程改挑最早到家的車。'],['1.2.0','新玩法「火車大富翁」：擲骰子決定下一站，到站做任務，還有一張金牌可以換站，到「玩法」切換。抽到小站會問你要不要多排幾站，也會提醒下一班和末班車。'],['1.1.0','火車班次改成車票的樣子。猴硐、十分、池上、車埕有了專屬故事。標題不再忽大忽小，臺灣往下移。條件裡多了「全部清除」。'],['1.0.0','第一版：抽車站、下一班火車、車站故事、周邊景點、收集冊，可以安裝成手機 App。']];
{
const $=i=>document.getElementById(i),RG=['北部','中部','南部','東部'];
const h=(t,p,...c)=>{const e=document.createElement(t);for(const k in p||{})k==='class'?e.className=p[k]:k.startsWith('on')?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...c.flat().filter(x=>x!=null&&x!==''));return e};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const ix=x=>ST.findIndex(s=>s[0]===x);
const S=Object.assign({from:'臺北',reg:[1,1,1,1],days:1,lim:0,size:0,when:0,at:'',cur:'',been:[],hist:[],stamp:{},del:{}},load('trip',{}));
// 舊版只有「去過了」清單，轉成沒有日期的章
for(const n of S.been)S.stamp[n]??={d:'',u:1};S.been=Object.keys(S.stamp).filter(n=>ix(n)>=0);
if(ix(S.from)<0)S.from='臺北';if(ix(S.cur)<0)S.cur='';
const save=()=>keep('trip',S);
let T=null,D=null,Dk='',shown=null,busy=false;

// ---- 時間：一律用臺灣時間 ----
const p2=x=>String(x).padStart(2,'0');
function start(){
  const now=new Date(Date.now()+288e5);
  let d=now;if(S.when&&/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(S.at))d=new Date(S.at.slice(0,16)+':00Z');
  return{day:Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()),min:d.getUTCHours()*60+d.getUTCMinutes(),dow:d.getUTCDay()};
}
const clock=m=>p2(Math.floor(m/60)%24)+':'+p2(m%60);
const span=m=>(m>=60?Math.floor(m/60)+' 小時 ':'')+(m%60?m%60+' 分':'');
const dateOf=(day,m)=>new Date(day+Math.floor(m/1440)*864e5);

// ---- 地圖與對話 ----
const M=townMap($('map'),()=>S.been),C=camp($('cp'));
document.fonts?.load('12px Cubic','臺北').then(()=>{M.redraw();C.redraw()}).catch(()=>{});
const SPK=['......k.....','.....kk..k..','....kkk...k.','.kkkkkk.k..k','.kkkkkk..k.k','.kkkkkk..k.k','.kkkkkk.k..k','....kkk...k.','.....kk..k..','......k.....'];
S.mute=!!S.mute;Sound.mute(S.mute);
function spk(){const c=document.createElement('canvas');c.width=12;c.height=10;const q=c.getContext('2d');q.fillStyle=getComputedStyle(document.body).color;SPK.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='k'&&(!S.mute||x<7))q.fillRect(x,y,1,1)}));if(S.mute){q.fillStyle='#d2694b';for(let k=0;k<5;k++){q.fillRect(7+k,2+k,1,1);q.fillRect(11-k,2+k,1,1)}}c.style.cssText='width:24px;height:20px';$('snd').replaceChildren(c);$('snd').setAttribute('aria-pressed',!S.mute);$('snd').setAttribute('aria-label',S.mute?'開啟聲音':'關閉聲音')}
spk();phaseHooks.push(()=>{spk();if(Sound.on)tune()});$('snd').onclick=()=>{S.mute=!S.mute;save();Sound.mute(S.mute);Sound.unlock();spk();Sound.fx('ok')};
// 看到哪裡，就播哪裡的音樂：地圖一首，每一站各一首
let where='map';
S.song=S.song||{};const song=()=>TUNES[S.song[S.cur]]?S.song[S.cur]:tuneFor(S.cur),songName=()=>$('song').textContent='♪ '+TUNE_NAME[song()];
function tune(){
  if(busy)return Sound.play('ride',7);
  if(where==='map'||!S.cur){Sound.play('map',3,isNight());Sound.ambience(null)}
  else{const p=PLACE[S.cur];Sound.play(song(),hash(S.cur),isNight());Sound.ambience(p,C.night())}
}
const spot=()=>{const v=$('res').hidden||$('scene').getBoundingClientRect().top>innerHeight*.6?'map':'st';if(v!==where){where=v;if(Sound.on)Sound.fx('whoosh');tune()}};
addEventListener('scroll',spot,{passive:true});
// 瀏覽器規定要先點一下才能出聲
for(const e of['pointerup','keydown'])addEventListener(e,()=>{const f=!Sound.on;Sound.unlock();if(f)setTimeout(tune,60)},true);
$('press').onclick=()=>{$('top').classList.remove('title');setTimeout(()=>Sound.fx('start'),80);S.cur?say(Talk.back({站:S.cur}),true):paint();M.redraw();tune()};
// 一般按鈕的音效
document.addEventListener('click',e=>{const b=e.target.closest('button,a,summary');if(!b||['go','redo','open','done','snd','press','again','chat','song','bagb','pkok','bgx','rlok','stampb','asky','askn','ax','cundo','menu','abx','inst','share','exp','imp','updb'].includes(b.id))return;Sound.fx(b.closest('.set')?'move':'ok')});
$('from').addEventListener('change',()=>Sound.fx('ok'));
let ty=0,ty2=0;
function chat(t){clearInterval(ty2);const m=$('line');if(matchMedia('(prefers-reduced-motion:reduce)').matches){m.textContent=t;return}let k=0;m.textContent='';ty2=setInterval(()=>{m.textContent=t.slice(0,++k);if(k%2)Sound.fx('blip');if(k>=t.length)clearInterval(ty2)},32)}
const gab=()=>S.cur&&C.say(Talk.scene(PLACE[S.cur],{站:S.cur}));C.onTalk=gab;$('bub').onclick=gab;
// 畫面一出現，旅人先開口
new IntersectionObserver(e=>{if(e[0].isIntersecting&&Sound.on)setTimeout(()=>{if(!busy&&!C.spoke){C.spoke=S.cur;gab()}},1700)},{threshold:.6}).observe($('cp'));

// ---- 車站故事：先看算出來的小檔案，歷史與趣聞由 Claude 搜尋後接上 ----
let bk=null;const MAXS=24;
const mix=(n,L)=>{const told=load('told',{})[n]||[],a=L.map(x=>({...x,r:Math.random()+(told.includes(x.t.slice(0,12))?1:0)}));return a.sort((p,q)=>p.r-q.r)};
function book(i){
  const n=ST[i][0];if(bk?.i===i)return;bk?.ctl?.abort();
  // 有寫好的故事就講寫好的：沒聽過的先講，順序打散；其他車站照舊自己找
  const made=STORY[n],old=made?mix(n,made):(load('story',{})[n]||{}).s||[];
  bk={i,n,at:0,seen:[{t:PLACE[n].line,k:'這一站'}],facts:null,story:[...old],got:old.length,used:0,state:made?'end':old.length?'end':'idle'};C.spoke='';
  page(true);
}
function page(still){
  const p=bk.seen[bk.at];if(still){clearInterval(ty2);$('line').textContent=p.t}else chat(p.t);
  $('tg').textContent=bk.at===0?'點一下，聽車站的故事':p.k+(bk.state==='busy'&&p.k!=='車站故事'?'・正在翻找老故事…':'');
  const a=$('srcl');a.hidden=!/^https:\/\//.test(p.u||'');if(!a.hidden)a.href=p.u;
}
function next(){
  if(!bk)return;Sound.fx('ok');
  if(!bk.facts){bk.facts=stationFacts(bk.i,T||null,ix(S.from));const a=bk.facts;for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}}
  if(bk.story.length<=2)dig();
  // 有故事就先講故事，每三則穿插一則小檔案
  let v;const s=bk.story.length&&(bk.used%4!==3||!bk.facts.length);
  if(s){v=bk.story.shift();if(v.k){const A=load('told',{}),L=STORY[bk.n].length;A[bk.n]=[...(A[bk.n]||[]),v.t.slice(0,12)].slice(1-L);keep('told',A)}v={t:v.t,u:v.u,k:v.k||'車站故事'}}else if(bk.facts.length)v={t:bk.facts.shift(),k:'車站小檔案'};
  bk.used++;
  if(!v){if(bk.state==='busy')v={t:'故事還在路上，再等一下下……',k:'正在翻找',w:1};else{if(bk.state!=='end'&&bk.note&&!bk.told){bk.told=1;v={t:bk.note,k:'提醒',w:1}}else{const L=bk.seen.filter(p=>!p.w);bk.loop=((bk.loop??-1)+1)%L.length;clearInterval(ty2);chat(L[bk.loop].t);$('tg').textContent='再看一次・'+(bk.loop+1)+'/'+L.length;const a=$('srcl');a.hidden=!/^https:/.test(L[bk.loop].u||'');if(!a.hidden)a.href=L[bk.loop].u;return}}}
  bk.seen.push(v);bk.at=bk.seen.length-1;page();
}
async function dig(){
  const me=bk;if(me.state!=='idle')return;me.state='busy';const c=me.ctl=new AbortController(),x=ST[me.i];
  try{
    const nw=(await Web.story(me.i,c.signal)).slice(me.got);
    if(c.signal.aborted)return;
    const A=load('story',{}),s=[...((A[me.n]||{}).s||[]),...nw].slice(0,MAXS);A[me.n]={t:Date.now(),s};for(const k of Object.keys(A).sort((a,b)=>A[b].t-A[a].t).slice(60))delete A[k];keep('story',A);
    me.story.push(...nw);me.state='end';if(!nw.length)me.note='維基百科還沒有人寫這一站的故事。你去過之後，可以寫在旅行筆記裡。';
    if(me===bk&&nw.length){Sound.fx('save');$('tg').textContent='找到新故事了，點一下！'}
  }catch(e){if(c.signal.aborted)return;me.state='fail';
    me.note='現在連不上網路，老故事等有訊號再講。'}
}
$('chat').onclick=e=>{if(!e.target.closest('a'))next()};$('chat').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.target.closest('a')){e.preventDefault();next()}};
$('song').onclick=()=>{const L=Object.keys(TUNES).filter(k=>k!=='map'&&k!=='ride');S.song[S.cur]=L[(L.indexOf(song())+1)%L.length];save();where='st';songName();tune()};

function say(t,nx){clearInterval(ty);$('nx').hidden=true;const m=$('msg');if(matchMedia('(prefers-reduced-motion:reduce)').matches){m.textContent=t;$('nx').hidden=!nx;return}
  let k=0;m.textContent='';ty=setInterval(()=>{m.textContent=t.slice(0,++k);if(k%2)Sound.fx('blip');if(k>=t.length){clearInterval(ty);$('nx').hidden=!nx}},32)}

// ---- 篩選 ----
const byCounty={};ST.forEach((x,i)=>{if(x[10])(byCounty[x[2]]??=[]).push(x[0])});
for(const c in byCounty)$('from').append(h('optgroup',{label:c},byCounty[c].map(n=>h('option',{value:n},n))));
$('from').value=S.from;
const row=(id,L,on,set)=>{const d=$(id).querySelector('div');d.replaceChildren(...L.map((t,k)=>h('button',{type:'button','aria-pressed':!!on(k),onclick(){set(k);save();paint()}},t)))};
const LIM=[0,60,120,180];
function reach(){if(!T)return null;const k=S.from;if(k!==Dk){D=fastest(runs(T,3),ST.length,ix(k));Dk=k}return D}
function pool(){
  if(S.mode)return G.pool();
  const d=S.lim?reach():null;
  return ST.map((x,i)=>i).filter(i=>{const x=ST[i];return x[10]&&x[0]!==S.from&&S.reg[x[4]]&&!S.been.includes(x[0])&&(!S.size||(S.size===1)===!!x[5])&&(!d||d[i]<=LIM[S.lim])});
}
function paint(quiet){
  row('sMode',['抽一站','火車大富翁'],k=>(S.mode||0)===k,k=>{S.mode=k;if(S.cur)later()});
  $('sReg').hidden=$('sLim').hidden=$('sSize').hidden=!!S.mode;$('from').disabled=G.on();
  row('sReg',RG,k=>S.reg[k],k=>{S.reg[k]=S.reg[k]?0:1});
  row('sDays',['一天','兩天一夜'],k=>S.days===k+1,k=>{S.days=k+1;later()});
  row('sLim',['不限','1 小時','2 小時','3 小時'],k=>S.lim===k,k=>S.lim=k);
  row('sSize',['都可以','熱鬧大站','悠閒小站'],k=>S.size===k,k=>S.size=k);
  row('sWhen',['現在','自己選'],k=>S.when===k,k=>{S.when=k;if(k&&!S.at){const n=new Date(Date.now()+288e5+864e5);S.at=n.toISOString().slice(0,10)+'T08:00'}later()});
  $('at').hidden=!S.when;$('at').value=S.at;
  const P=pool();M.set(P,G.from()<0?ix(S.from):G.from());
  $('go').disabled=busy||!P.length;
  dock();G.panel();
  $('pool').textContent=S.mode?'擲骰子決定往前幾站。一到站就先擲下一站，知道幾點開車，再放心做任務、到處玩。只會走到趕得上回家的地方。':P.length?`符合條件的有 ${P.length} 站`:'沒有符合的車站，放寬條件試試';
  if(!busy&&!quiet&&!$('top').classList.contains('title'))say(P.length?hello(P.length):Talk.none(),false);
  past();
}
// 抽到之後，大按鈕改成「看這一站」，要再抽得按「重抽」
let got=false;
function dock(){const k=got&&!S.mode&&!!S.cur;$('redo').hidden=!k;$('go').parentNode.classList.toggle('got',k);$('go').textContent=S.mode?(G.waiting()?'看行程':'擲骰子'):k?'看這一站':'抽一站';if(k&&!busy)$('go').disabled=false;$('redo').disabled=busy||!pool().length}
let sig='';
function hello(n){if(S.mode){sig='';const w=G.waiting();return w?`下一站是${w.n}，${G.hm(w.dep)} 開車。`:G.on()?'一到站就先擲骰子，看看下一站是哪裡！':`火車大富翁！從${S.from}出發，按「擲骰子」開始。`}const q=[S.reg,S.days,S.lim,S.size].join();const changed=sig&&sig!==q;sig=q;return Talk.hello({家:S.from,數:n,days:S.days,lim:S.lim,changed})}
$('open').onclick=()=>{Sound.fx('open');$('sheet').showModal();$('sheet').focus()};$('sheet').addEventListener('close',()=>Sound.fx('close'));$('done').onclick=()=>$('sheet').close();$('sheet').onclick=e=>{if(e.target===$('sheet'))$('sheet').close()};
const later=()=>setTimeout(()=>{if(S.cur&&!busy)show(ix(S.cur),false)});
$('from').onchange=e=>{S.from=e.target.value;save();paint();later()};
$('at').onchange=e=>{if(e.target.value){S.at=e.target.value;save();later()}};

// ---- 火車大富翁（規則在 game.js） ----
const G=Rich({$,h,S,save,start,clock,span,M,say:t=>say(t,false),bub:t=>C.say(t),T:()=>T,paint:q=>paint(q),ride:i=>ride(i),ticket:(...a)=>ticket(...a),travel:(i,m)=>travel(i,m),
  open:i=>{S.cur=ST[i][0];save();show(i,true);tune()},busy:v=>{if(v!==undefined){busy=v;$('go').disabled=$('open').disabled=v}return busy}});

// ---- 車票與背包（在 bag.js） ----
const B=Bag({$,h,S,save,start,clock,span,ix,ticket:(...a)=>ticket(...a),album:()=>openAlbum(),open:i=>{S.cur=ST[i][0];save();show(i,true);tune()},again:()=>{if(S.cur)ride(ix(S.cur))}});B.badge();
// ---- 中途下車（在 stop.js） ----
const H=Halfway({h,S,save,span,clock,start,ix,T:()=>T,ticket:(...a)=>ticket(...a),again:i=>ride(i),open:i=>{S.cur=ST[i][0];save();show(i,true);tune()}});
const slide=()=>$('res').scrollIntoView({behavior:calmed()?'auto':'smooth'});
function offer(i,first){
  if(!T||S.mode||i===ix(S.from)||document.querySelector('dialog[open]'))return false;const w=start(),R=plans(runs(T,w.dow),ST.length,ix(S.from),i,w.min);
  return B.offer(i,R,w.day,(took,go)=>{if(took)ride(i);if(go&&first)slide()});
}

// ---- 抽 ----
function draw(){
  if(!busy&&!B.ready(S.mode?1:0,draw))return;
  if(S.mode)return G.roll();
  const P=pool();if(!P.length||busy)return;
  const u=new Uint32Array(1);crypto.getRandomValues(u);
  const Q=P.length>1?P.filter(i=>ST[i][0]!==S.cur):P,win=Q[u[0]%Q.length];
  H.clear();travel(win);
}
function travel(win,msg){
  stop();busy=true;$('go').disabled=$('redo').disabled=true;$('open').disabled=true;say(Talk.ride(),false);
  Sound.fx('horn');tune();
  M.ride(win,()=>{
    busy=false;Sound.fx('arrive');$('go').disabled=$('open').disabled=false;
    got=true;S.cur=ST[win][0];S.hist=[S.cur,...S.hist.filter(x=>x!==S.cur)].slice(0,12);save();
    say(msg||Talk.arrive({站:S.cur,縣:ST[win][2],line:PLACE[S.cur].line,days:S.days,few:ST[win][10]<30,min:reach()?.[win]??100}),true);show(win,false);paint(true);setTimeout(tune,900);
    if(!S.mode&&G.small(win)){C.spoke=S.cur;setTimeout(()=>S.cur===ST[win][0]&&$('plus').querySelector('.go2b')&&C.say('這站小小的。往下滑，我可以幫你順路加一站。'),1200)}
    if(!S.mode)setTimeout(()=>{if(!busy&&S.cur===ST[win][0]&&scrollY<60)offer(win,true)},calmed()?300:1500);
    setTimeout(()=>{if(!S.mode)return;if(!busy&&scrollY<60)$('res').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},5200);
  });
}
$('say').onclick=()=>{if(busy)return;if(!$('nx').hidden)$('res').scrollIntoView({behavior:'smooth'});else{const n=pool().length;say(n?hello(n):Talk.none(),false)}};
$('go').onclick=()=>{if(got&&!S.mode&&S.cur){if(!busy){Sound.fx('ok');$('res').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}else draw()};$('redo').onclick=draw;$('again').onclick=()=>{scrollTo({top:0});draw()};

// ---- 蓋章與收集冊 ----
const today=()=>{const d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())},dot=d=>d?d.replace(/-0?/g,'.'):'日期沒記到';
const TITLES=[[0,'還沒出發的人'],[1,'踏出第一步'],[3,'見習旅人'],[8,'慢車乘客'],[15,'月臺常客'],[30,'鐵道旅人'],[60,'半島行者'],[100,'百站達人'],[160,'鐵道傳說'],[240,'全線制霸']];
TITLES[6][1]='環島行者';
const cnt=f=>S.been.filter(n=>f(PLACE[n],ST[ix(n)],S.stamp[n])).length;
const MEDAL=[['第一枚章','蓋下第一站',()=>S.been.length>=1],['海的味道','3 個海邊車站',()=>cnt(p=>p.bg==='sea'||p.bg==='gorge')>=3],['山裡的人','3 個山間車站',()=>cnt(p=>p.bg==='mount')>=3],['貓奴認證','去過猴硐',()=>S.been.includes('猴硐')],['泡湯達人','2 個溫泉車站',()=>cnt(p=>p.fg==='onsen')>=2],['老屋控','5 座老站房或紅磚站',()=>cnt(p=>p.mark==='wood'||p.mark==='brick')>=5],['夜貓子','在夜晚蓋過章',()=>cnt((p,s,m)=>m.p==='n')>=1],['早起的鳥','在清晨蓋過章',()=>cnt((p,s,m)=>m.p==='a')>=1],['小站知音','5 個一天不到 30 班車的站',()=>cnt((p,s)=>s[10]<30)>=5],['鐵道大富翁','一趟大富翁走完 3 站',()=>(S.rich||0)>=3],['四方旅人','北中南東都去過',()=>[0,1,2,3].every(k=>cnt((p,s)=>s[4]===k))],['縣市全破','收滿任何一個縣市',()=>COUNTY.some(([c,L])=>L.every(i=>S.stamp[ST[i][0]]))]];
const COUNTY=Object.entries(ST.reduce((a,x,i)=>{if(x[10])(a[x[2]]??=[]).push(i);return a},{}));
const memoP={},pic=(i,ph)=>{const k=i+(ph||'d');const c=memoP[k]??=photo(i,ph||'d'),o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);return o};
const pmk=n=>{const c=postmark(ix(n),S.stamp[n].d);c.className='pmk';return c};
function lab(hit){
  const n=S.cur,b=$('stampbox'),t=$('trains').querySelector('.seal');if(!n)return;
  if(t){ // 有車票就蓋在車票上，沒有車票才用下面的按鈕
    b.replaceChildren();
    if(!S.stamp[n]){t.replaceChildren(h('button',{id:'stampb',class:'ring',type:'button',onclick:askStamp},h('b',{},'蓋章'),'到了再蓋'));return}
    const c=pmk(n);if(hit)c.classList.add('hit');
    t.replaceChildren(h('button',{type:'button','aria-label':`已經去過${n}，看紀念卡`,onclick:()=>openCard(n)},c));return}
  if(!S.stamp[n]){b.replaceChildren(h('button',{id:'stampb',type:'button',class:'pb',onclick:askStamp},'我真的來過了，蓋章！'));return}
  const c=pmk(n);if(hit)c.classList.add('hit');
  b.replaceChildren(h('div',{class:'box done'},c,h('div',{},h('p',{},hit?'收集完成！':'已經去過了'),h('p',{class:'soft'},`${dot(S.stamp[n].d)}・第 ${S.been.length} / 240 站`),h('button',{type:'button',class:'tx',onclick:()=>openCard(n)},'看紀念卡'))));
}
function askStamp(){Sound.fx('open');$('askt').textContent=`你真的到過${S.cur}站了嗎？蓋了章，就會收進收集冊，之後也不會再抽到。`;$('ask').showModal();$('asky').focus()}
$('askn').onclick=()=>{Sound.fx('close');$('ask').close()};
$('asky').onclick=()=>{
  $('ask').close();const n=S.cur,m0=MEDAL.filter(m=>m[2]()).map(m=>m[0]),t0=title();
  S.stamp[n]={d:today(),p:phaseNow,u:Date.now()};delete S.del[n];S.been=Object.keys(S.stamp);save();push(n);
  Sound.fx('stamp');paint(true);ride(ix(n));lab(true);M.redraw();
  const nw=MEDAL.filter(m=>m[2]()&&!m0.includes(m[0])).map(m=>m[0]),c=COUNTY.find(([,L])=>L.includes(ix(n)));const left=c[1].filter(i=>!S.stamp[ST[i][0]]).length;
  setTimeout(()=>{Sound.fx('arrive');C.say(nw.length?`拿到徽章「${nw[0]}」！`:title()!==t0?`你現在是「${title()}」了！`:left?`${c[0]}還差 ${left} 站就收滿了。`:Talk.been({站:n}))},700);
};
const title=()=>TITLES.filter(t=>S.been.length>=t[0]).at(-1)[1];
let aReg=-1;
function openAlbum(){Sound.fx('open');drawAlbum();const d=$('album');if(!d.open)d.showModal();d.scrollTop=0}
function drawAlbum(){
  const N=S.been.length;$('acount').textContent=N+' / 240';$('atitle').textContent=title();$('abar').style.width=Math.max(N?1.5:0,N/2.4)+'%';
  $('medals').replaceChildren(...MEDAL.map(m=>[m,m[2]()]).sort((a,b)=>b[1]-a[1]).map(([m,ok])=>h('li',{class:ok?'':'no'},(ok?'★ ':'☆ ')+m[0],h('small',{},m[1]))));
  $('atabs').replaceChildren(...[['全部',-1],...RG.map((r,k)=>[r,k]),['去過的',9]].map(([t,k])=>h('button',{type:'button','aria-pressed':aReg===k,onclick(){aReg=k;Sound.fx('move');drawAlbum()}},t)));
  const met=new Set(S.hist),out=[];
  for(const[c,L]of COUNTY){
    const V=L.filter(i=>aReg<0||(aReg===9?S.stamp[ST[i][0]]:ST[i][4]===aReg));if(!V.length)continue;
    out.push(h('h3',{},c,h('span',{},`${L.filter(i=>S.stamp[ST[i][0]]).length} / ${L.length}`)),h('div',{class:'cg'},V.map(i=>{
      const n=ST[i][0],m=S.stamp[n],k=m?'':met.has(n)?'met':'no';
      return h('button',{type:'button',class:'cd '+k,'aria-label':n+(m?'，去過了':'，還沒去過'),onclick:()=>openCard(n)},h('span',{class:'ph'},m?[pic(i,m.p),pmk(n)]:k==='met'?pic(i,'d'):'？'),n)})));
  }
  $('agrid').replaceChildren(...(out.length?out:[h('p',{class:'soft'},'還沒有章。去一個車站走走，回來在車票上蓋章吧。')]));
}
const tale=Tale({$,h,ix,pic:n=>pic(ix(n),S.stamp[n]?.p||'d'),pmk:n=>pmk(n),mark:n=>S.stamp[n]||{},extra:n=>(load('story',{})[n]||{}).s||[],facts:i=>stationFacts(i,T||null,ix(S.from))});
let cn='';
function openCard(n){
  Sound.fx('ok');cn=n;const i=ix(n),m=S.stamp[n];$('cardp').replaceChildren(pic(i,m?m.p:phaseNow),...(m?[pmk(n)]:[]));
  $('cardn').textContent=n;$('cardi').textContent=ST[i][2]+ST[i][3]+'・'+(m?dot(m.d)+' 到訪':'還沒去過');$('note').value=m?.note||'';$('note').hidden=$('notel').hidden=$('cundo').hidden=!m;tale(n,!!m,S.hist.includes(n));$('card').showModal();$('card').scrollTop=0;$('cx').focus({preventScroll:true});
}
const saveNote=()=>{const m=S.stamp[cn];if(!m)return;const v=$('note').value.trim();if((m.note||'')===v)return;m.note=v;m.u=Date.now();save();push(cn)};
$('note').onchange=saveNote;$('card').addEventListener('close',saveNote);
$('cx').onclick=()=>$('card').close();$('ax').onclick=()=>{Sound.fx('close');$('album').close()};
$('cgo').onclick=()=>{$('card').close();if($('album').open)$('album').close();if(busy)return;S.cur=cn;save();show(ix(cn),true);where='st';tune()};
let und=0;$('cundo').onclick=()=>{if(!und){$('cundo').textContent='再按一次，確定取消';und=setTimeout(()=>{und=0;$('cundo').textContent='取消蓋章'},3000);return}clearTimeout(und);und=0;$('cundo').textContent='取消蓋章';
  const n=cn;$('card').close();delete S.stamp[n];S.del[n]=Date.now();S.been=Object.keys(S.stamp);save();push(n);Sound.fx('no');lab();paint(true);if($('album').open)drawAlbum()};
for(const d of['ask','card','album'])$(d).addEventListener('click',e=>{if(e.target===$(d))$(d).close()});


const push=()=>{};$('async').textContent='紀錄存在這支手機。換手機前，到首頁右上的選單備份。';

function show(i,go){
  const x=ST[i];M.pin(i);
  $('res').hidden=$('near').hidden=false;C.set(i);lab();
  const nb=ED.filter(e=>e.includes(i)).map(e=>ST[e[0]===i?e[1]:e[0]][0]),half=Math.ceil(nb.length/2);
  $('sign').replaceChildren(h('div',{},h('h2',{class:'n'},x[0]),h('div',{class:'e'},h('span',{lang:'en'},x[1]),'　',x[2]+x[3])),
    h('div',{class:'ln'},nb.length>1?`${nb.slice(0,half).join('、')} ← → ${nb.slice(half).join('、')}`:`終點站，上一站${nb[0]}`));
  songName();book(i);G.panel();
  ride(i);near(i);
  if(go)$('res').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}

// ---- 火車 ----
const KIND=['區間車','區間快','普悠瑪','自強 3000','自強','莒光'];
function official(l,day){
  const d=dateOf(day,l.dep),m=l.dep%1440,c=i=>ST[i][11]+'-'+ST[i][0];
  const q=new URLSearchParams({startStation:c(l.a),endStation:c(l.b),transfer:'ONE',rideDate:`${d.getUTCFullYear()}/${p2(d.getUTCMonth()+1)}/${p2(d.getUTCDate())}`,startOrEndTime:'true',startTime:p2(Math.floor(m/60))+(m%60<30?':00':':30'),endTime:'23:59',trainTypeList:'ALL',query:'查詢'});
  return 'https://www.trc.com.tw/tra-tip-web/tip/tip001/tip112/querybytime?'+q;
}
const dayTag=(day,m)=>{const d=dateOf(day,m);return m>=1440?`${d.getUTCMonth()+1}/${d.getUTCDate()} `:''};
const KEN=['LOCAL','FAST LOCAL','PUYUMA','TZE-CHIANG 3000','TZE-CHIANG','CHU-KUANG'];
// 車票上的 QR 碼是這個 App 的網址（29×29，一列一個十六進位數）；網址改了要重新產生
const QR='1fde847f,10434741,174aa75d,1747885d,17477a5d,104b0941,1fd5557f,19b300,1b494841,1205c6b6,f5a6484,13104f79,145d1741,d3f7c7f,bf96ab5,11044645,12592388,19a8e696,1ade3ec9,198881ac,1941cbfe,162f18,1fc73358,10481911,175a17fb,175ebd03,17403a37,105d524d,1fdbb9b8'.split(',').map(x=>parseInt(x,16));
function qr(){const c=h('canvas',{class:'qr',width:29,height:29,role:'img','aria-label':'這個 App 的網址 QR 碼'}),g=c.getContext('2d');g.fillStyle='#22282a';QR.forEach((r,y)=>{for(let x=0;x<29;x++)if(r>>(28-x)&1)g.fillRect(x,y,1,1)});return c}
// 仿車票版面。slim：只留班次的小張票
function ticket(r,day,slim){
  const L=r.legs,l=L[0],one=L.length<2,a=ST[l.a],b=ST[L[L.length-1].b],d=dateOf(day,r.dep),md=p2(d.getUTCMonth()+1)+p2(d.getUTCDate());
  const date=`${d.getUTCFullYear()}.${md.slice(0,2)}.${md.slice(2)}`,late=Math.floor(r.arr/1440)>Math.floor(r.dep/1440);
  const stop=(s,m,t)=>[h('div',{class:'ts'},h('b',{},s[0]),h('span',{lang:'en'},s[1].replace(/_.*/,''))),h('div',{class:'tt'},h('b',{},clock(m)),h('span',{},t))];
  const legs=h('div',{class:'tl'},slim?null:h('p',{class:'tc'},`${a[11]}-${b[11]}-${md} ${clock(r.dep)}`),L.flatMap((l,k)=>[k?h('p',{class:'tw'},`${ST[l.a][0]}轉車，等 ${l.dep-L[k-1].arr} 分鐘`):null,
    h('p',{class:'tg'},h('span',{},`${KIND[l.ty]} ${l.no} 次`,one?null:h('small',{},`${clock(l.dep)} → ${clock(l.arr)} 到${ST[l.b][0]}`)),h('a',{href:official(l,day),target:'_blank',rel:'noopener'},'官網核對'))]));
  const way=h('div',{class:'tv'},...stop(a,r.dep,'開'),h('div',{class:'ta'},h('i'),one?(+String(l.no).replace(/\D/g,'')%2?'逆行':'順行'):`轉乘 ${L.length-1} 次`),slim?h('div',{class:'tt'},h('span',{},span(r.arr-r.dep))):h('div',{class:'tt'},h('span',{class:'dur'},span(r.arr-r.dep))),...stop(b,r.arr,late?'隔天到':'到'));
  if(slim)return h('div',{class:'tk slim'},way,legs);
  return h('div',{class:'tk'},h('p',{class:'th'},h('i'),'抽一站，去走走',h('i')),h('p',{class:'td'},date),
    h('div',{class:'tp'},h('span',{},G.on()?'大富翁':S.days===1?'一日遊':'兩天一夜'),h('span',{},one?KIND[l.ty]:'轉乘',h('small',{lang:'en'},one?KEN[l.ty]:'TRANSFER'))),
    way,h('div',{class:'tq'},qr(),h('div',{class:'seal'})),h('div',{class:'tn'},h('span',{},'紀念用，不能搭車'),h('span',{},`A${a[11]}${b[11]}-${p2(L.length)}${md}`)),legs);
}
function ride(i){trains(i);lab()}
function trains(i){
  const box=$('trains'),leg=G.leg(i),f=leg?leg.f:ix(S.from),home=leg?leg.home:f;
  if(!T){box.replaceChildren(h('p',{class:'soft'},T===null?'時刻表載入中…':'時刻表載入失敗，重新整理頁面再試一次。'));return}
  if(i===f){shown=null;G.extra(i,null);box.replaceChildren(h('p',{},'你已經在這一站了。'));return}
  G.extra(i,null);
  const hv=H.here(i);if(hv){shown=null;box.replaceChildren(h('h2',{},`往${hv.to}，中途下車`),ticket(hv.first,hv.day),H.box(i));return}
  const hd=leg||S.mode?null:B.held(i),w=leg?leg.w:hd?{day:hd.day,min:hd.r.dep,dow:new Date(hd.day).getUTCDay()}:start(),all=runs(T,w.dow),R=hd?[hd.r]:plans(all,ST.length,f,i,w.min);
  shown=R[0]?{at:w.day+R[0].dep*6e4-288e5,i,hd:!!hd}:null;
  const d=new Date(w.day),title=h('h2',{},hd?'你的車票':leg?`從${ST[f][0]}搭車`:S.when?`${d.getUTCMonth()+1}/${d.getUTCDate()} ${clock(w.min)} 後的火車`:'下一班火車');
  if(!R.length){box.replaceChildren(title,h('p',{class:'note'},'這個時間之後找不到能到的班次，換個出發時間試試。'));return}
  const out=[h('div',{class:'hd'},title,h('p',{class:'soft',id:'cd'})),ticket(R[0],w.day)],arrA=w.day/6e4+R[0].arr;if(G.small(i))out.push(G.board(i,arrA));G.extra(i,arrA);
  if(!leg&&!S.mode&&(hd||R.length>1))out.push(h('button',{type:'button',class:'tx',onclick:()=>offer(i)},hd?'換一班車':'請旅人拿車票給我選'));
  else if(R.length>1)out.push(h('details',{},h('summary',{},`再晚一點的 ${R.length-1} 班`),h('ul',{},R.slice(1).map(r=>h('li',{},ticket(r,w.day,true))))));
  if(!leg&&!S.mode){const b=H.box(i,R,w.day);if(b)out.push(b)}
  const go=R[0],mid=(Math.floor(go.arr/1440)+1)*1440,tip=[];
  if(S.days===1){
    const b=lastBack(all,ST.length,i,home,go.arr+(leg?30:60),Math.min(mid,2880));
    tip.push(b?h('p',{},'最晚回程 ',h('b',{},clock(b.dep)),`，${clock(b.arr)} 回到${ST[home][0]}`,b.legs.length>1?`（轉乘 ${b.legs.length-1} 次）`:''):h('p',{class:'warn'},'搭這班去，當天沒有火車趕得回來。早點出發，或改成兩天一夜。'));
    if(go.arr-go.dep>210)tip.push(h('p',{class:'warn'},`單程要 ${span(go.arr-go.dep)}，比較適合兩天一夜。`));
  }
  if(tip.length)out.push(h('div',{class:'back'},tip));
  box.replaceChildren(...out);tick();
}
function tick(){
  G.refresh();B.badge();
  if(!shown||S.when)return;const m=Math.ceil((shown.at-Date.now())/6e4);
  if(G.leg(shown.i)){const c=$('cd');if(c)c.textContent=m<0?'這班車開走了':m<=180?`還有 ${m} 分鐘發車`:'';if(m<0){shown=null;G.panel()}return}
  if(shown.hd){const c=$('cd');if(c)c.textContent=m<0?'這班車開走了':m<=180?`還有 ${m} 分鐘發車`:'';return}
  if(m<0){const i=shown.i;shown=null;ride(i);return}
  const c=$('cd');if(c)c.textContent=m<=180?`還有 ${m} 分鐘發車`:'';
}
setInterval(tick,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

// ---- 周邊 ----
let ctl=null,wait=0;const stop=()=>{clearTimeout(wait);ctl?.abort();ctl=null};
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const TAI=x=>String(x??'').replace(/台(?=[灣北中南東鐵])/g,'臺').slice(0,300);
function near(i){
  stop();const x=ST[i],two=S.days===2,key=x[0]+'|'+S.days,sec=$('near');
  sec.querySelector('h2').textContent=`從${x[0]}車站出發`;$('intro').textContent='';$('spots').replaceChildren();
  $('maps').replaceChildren(...[['美食'],['景點'],['咖啡廳'],...(two?[['住宿']]:[])].map(([t])=>h('a',{href:gm(`${x[2]}${x[3]} ${x[0]}車站 ${t}`),target:'_blank',rel:'noopener'},'地圖找'+t)));
  const C=load('spots2',{});
  if(C[key]&&Date.now()-C[key].t<12096e5){fill(C[key].v,i,C[key].web);return}
  $('st').replaceChildren(h('p',{},'正在找附近好吃好玩的……'),h('div',{class:'bar'},h('i')));
  wait=setTimeout(()=>ask(i,key,two),500); // 連續重抽時不浪費搜尋
}
const MODE={步行:'walking',公車:'transit',火車:'transit',單車:'bicycling',計程車:'driving'};
const way=(o,x)=>'https://www.google.com/maps/dir/?api=1&'+new URLSearchParams({origin:x[8]+','+x[9],destination:o.la&&!/^(公車|火車)$/.test(o.by)?o.la+','+o.lo:`${o.name} ${x[2]}${x[3]}`,travelmode:MODE[o.by]||'transit'});
const far=o=>{const m=Number(o.min),k=Number(o.km);return[(MODE[o.by]?o.by+' ':'')+(m>0?`約 ${Math.round(m)} 分`:''),k>0?(k<1?Math.round(k*1000/50)*50+' 公尺':k.toFixed(1)+' 公里'):''].filter(Boolean).join('・')};
const again=(t,i)=>$('st').replaceChildren(h('p',{},t),h('button',{type:'button',class:'tx',onclick(){near(i)}},'再搜尋一次'));
async function ask(i,key,two){
  const c=ctl=new AbortController();
  try{
    const v=await Web.spots(i,two,c.signal);if(c.signal.aborted)return;
    if(!v.noFood&&v.see.length){const A=load('spots2',{});A[key]={t:Date.now(),v,web:true};for(const k of Object.keys(A).sort((a,b)=>A[b].t-A[a].t).slice(40))delete A[k];keep('spots2',A)}
    fill(v,i,true);
  }catch(e){if(c.signal.aborted)return;again('現在連不上網路，先用上面的地圖按鈕，或等有訊號再試。',i)}
}
function fill(v,i,web){
  const x=ST[i],L=k=>Array.isArray(v[k])?v[k].filter(o=>o&&o.name):[];
  $('intro').textContent=TAI(v.intro);
  const miss=[v.noFood?'店家資料現在忙線中，吃的先點上面的「地圖找美食」。':!L('food').length?'OpenStreetMap 上還沒有這附近的店家，吃的先點上面的「地圖找美食」。':'',L('see').length?'':'附近沒有查到有介紹的景點，可以用「地圖找景點」。'].filter(Boolean).join('');
  $('st').replaceChildren(h('p',{class:'soft'},(L('see').length||L('food').length?'距離和時間是估計值，出發前點導航確認，也看一下營業時間。':'')+miss),...(v.noFood?[h('button',{type:'button',class:'tx',onclick(){near(i)}},'再找一次店家')]:[]));
  const near1=(a,b)=>(Number(a.km)||999)-(Number(b.km)||999);
  const blk=(t,k)=>L(k).length?h('div',{class:'sp'},h('h3',{},icon(k),t),h('ul',{class:'box'},L(k).slice(0,6).sort(near1).map(o=>h('li',{},h('p',{class:'nm'},TAI(o.name),h('span',{},far(o))),h('p',{},TAI(o.why)),
    h('p',{class:'soft'},TAI(o.how)),
    h('p',{class:'go2'},h('a',{href:way(o,x),target:'_blank',rel:'noopener'},'從車站導航'),h('a',{href:gm(`${o.name} ${x[2]}${x[3]}`),target:'_blank',rel:'noopener'},'店家資訊'.replace('店家',k==='food'?'店家':'地點')),/^https:\/\//.test(o.url||'')?h('a',{href:o.url,target:'_blank',rel:'noopener'},'介紹'):''))))):null;
  const P=Array.isArray(v.plan)?v.plan.filter(o=>o&&o.do):[];
  $('spots').replaceChildren(...[blk('好吃的','food'),blk('好玩的','see'),blk('住哪裡','stay'),P.length?h('div',{class:'plan'},h('h3',{},icon('plan'),S.days===2?'兩天一夜可以這樣走':'一天可以這樣走'),h('ul',{class:'box'},P.slice(0,8).map(o=>h('li',{},h('b',{},TAI(o.time)),h('div',{},h('p',{},TAI(o.do)),h('p',{class:'soft'},TAI(o.go))))))):null].filter(Boolean));
}

// ---- 紀錄 ----
function past(){
  const b=(n,f)=>h('li',{},h('button',{type:'button',class:'tx',onclick:()=>f(n)},n));
  $('hist').hidden=!S.hist.length;
  $('hist').replaceChildren(...[S.hist.length?h('h2',{},'最近抽過的'):null,S.hist.length?h('ul',{},S.hist.map(n=>b(n,n=>{S.cur=n;save();show(ix(n),true);tune()}))):null,
    ].filter(Boolean));
}
paint();if(S.cur){show(ix(S.cur),false);0}
fetch('trains.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{T=decode(j);paint(true);if(S.cur&&!busy)ride(ix(S.cur))}).catch(()=>{T=false;if(S.cur)ride(ix(S.cur))});

// ---- 全部清除 ----
// 同一個網域可能還有別的網頁，所以只刪這個 App 自己的資料，不用 localStorage.clear()
const KEYS=['trip','story','told','spots2'];
$('wipe').onclick=()=>{Sound.fx('open');$('wipet').textContent=`要回到第一次打開的樣子嗎？${S.been.length?`${S.been.length} 個章、`:''}旅行筆記、抽過的車站和設定都會清掉，不能復原。捨不得的話，先到右上角選單備份。`;$('wiped').showModal()};
$('wipen').onclick=()=>{Sound.fx('close');$('wiped').close()};$('wiped').addEventListener('click',e=>{if(e.target===$('wiped'))$('wiped').close()});
$('wipey').onclick=async()=>{
  stop();bk?.ctl?.abort();bk=null;shown=null;for(const k of KEYS)try{localStorage.removeItem(k)}catch{}
  for(const k in S)delete S[k];Object.assign(S,{from:'臺北',reg:[1,1,1,1],days:1,lim:0,size:0,when:0,at:'',cur:'',been:[],hist:[],stamp:{},del:{},song:{},mute:false});save();
  $('from').value=S.from;Sound.mute(false);spk();$('res').hidden=$('near').hidden=true;C.spoke='';where='map';M.pin(-1);
  $('wiped').close();$('sheet').close();$('top').classList.add('title');scrollTo(0,0);paint();past();M.redraw();tune();Sound.fx('arrive')};

// ---- 時刻表版本 ----
fetch('trains-meta.json').then(r=>r.json()).then(m=>{const f=d=>d.replace(/^\d+-0?/,'').replace(/-0?/,'/');$('ttf').textContent=m.exact?`時刻表每天自動更新，目前涵蓋 ${f(m.from)}～${f(m.to)}。`:`時刻表是 ${m.updated} 的版本。`;$('ttv').textContent=$('ttf').textContent}).catch(()=>{});

// ---- 安裝、分享、備份 ----
const UA=navigator.userAgent,alone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,INAPP=/Line\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(UA);let ip=null;
const ui=()=>{$('inst').hidden=alone()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e});
addEventListener('appinstalled',()=>{ip=null;$('howto').hidden=true;$('amsg').textContent='安裝好了！可以從主畫面打開。';$('inst').hidden=true});
const steps=()=>INAPP?'你現在是在 LINE 或臉書裡面打開的，這裡不能安裝。\n1. 點右上或右下角的選單\n2. 選「用其他瀏覽器開啟」\n3. 再回來按一次安裝':/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1?'iPhone 要用 Safari 安裝：\n1. 點下方的分享按鈕（方框加箭頭）\n2. 往下滑，選「加入主畫面」\n3. 按「加入」':/SamsungBrowser/i.test(UA)?'1. 點右下角選單 ☰\n2. 選「新增頁面至」→「主螢幕」\n3. 按「新增」':/Android/.test(UA)?'1. 點瀏覽器右上角的選單 ⋮\n2. 選「安裝應用程式」或「加到主畫面」\n3. 按「安裝」':'用手機打開這個網址，就能安裝成 App。電腦版 Chrome 和 Edge 可以點網址列右邊的安裝圖示。';
$('menu').onclick=()=>{Sound.fx('open');ui();$('amsg').textContent='';$('howto').hidden=true;$('about').showModal();$('about').scrollTop=0};$('abx').onclick=()=>{Sound.fx('close');$('about').close()};$('about').addEventListener('click',e=>{if(e.target===$('about'))$('about').close()});
$('inst').onclick=async()=>{Sound.fx('ok');if(ip){const e=ip;ip=null;e.prompt();const r=await e.userChoice.catch(()=>null);if(r?.outcome==='accepted')return}$('howto').textContent=steps();$('howto').hidden=false};
$('share').onclick=async()=>{Sound.fx('ok');const u=location.origin+location.pathname;try{if(navigator.share){await navigator.share({title:'抽一站，去走走',text:'隨機抽一個臺鐵車站，今天就去小旅行！',url:u});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(u);$('amsg').textContent='網址複製好了，貼給朋友吧。'}catch{$('amsg').textContent=u}};
$('exp').onclick=()=>{Sound.fx('ok');const b=new Blob([JSON.stringify({app:'station-trip',v:1,date:today(),stamp:S.stamp,hist:S.hist,song:S.song},null,1)],{type:'application/json'}),a=h('a',{href:URL.createObjectURL(b),download:`抽一站_收集冊備份_${today()}.json`});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);$('amsg').textContent=`備份了 ${S.been.length} 站的紀錄。`};
$('imp').onclick=()=>$('impf').click();
$('impf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{
  const j=JSON.parse(await f.text());if(j.app!=='station-trip'||typeof j.stamp!=='object')throw 0;let n=0;
  for(const[k,m]of Object.entries(j.stamp)){if(ix(k)<0||!m||typeof m!=='object')continue;const o=S.stamp[k];if(o&&(o.u||0)>=(m.u||0))continue;S.stamp[k]={d:/^\d{4}-\d\d-\d\d$/.test(m.d)?m.d:'',p:'adqn'.includes(m.p)?m.p:'',note:String(m.note||'').slice(0,80),u:+m.u||1};n++}
  S.been=Object.keys(S.stamp);save();paint(true);lab();Sound.fx('arrive');$('amsg').textContent=n?`還原了 ${n} 站。現在一共有 ${S.been.length} 站。`:'這份備份裡的紀錄，手機上都已經有了。'}catch{Sound.fx('no');$('amsg').textContent='這個檔案不是這個 App 的備份。'}};
$('ver').textContent='版本 '+APP_VERSION;$('clog').replaceChildren(...CHANGELOG.map(([v,t])=>h('p',{},v+'　'+t)));
phaseHooks.push(theme);function theme(){document.querySelector('meta[name=theme-color]').content={a:'#8fb3c0',d:'#86b9bf',q:'#8593b4',n:'#1d3448'}[phaseNow]}theme();
navigator.storage?.persist?.().catch?.(()=>{});
// 離線使用與新版提醒
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)$('upd').hidden=false});$('updb').onclick=()=>location.reload();
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{}))}
}
