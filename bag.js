// 過場：旅人拿三張車票給你挑；挑好的收進背包。兩個版本共用。
ART.hero=['......kkkkkk','....kkyyyyyy','....kyyyyyyy','....kyyyyyyy','....kbbbbbbb','.kkkkyyyyyyy','kyyyyyyyyyyy','kYYYYYYYYYYY','.kkkkkkkkkkk','....keesssss','....kessssss','....kessskss','....kessskss','....ksrrssss','....kssssssk','....kkssssss','......kkkkkk','....kkbbbbbb','...kttkbbbbb','..ktttektttt','..ktttektttt','..ktttektkkk','..kttttkksss','...kkttkssss','....ktttkkkk','....kttttttt','....knnnnnnn','....knnnnnnn','....knnnnnkk','....knnnnk..','....keeeek..','....kkkkkk..'].map(r=>r+[...r].reverse().join(''));
ART.bag=['.....kkkk.....','....kk..kk....','...kkkkkkkk...','..kbbbbbbbbk..','.kbbbbbbbbbbk.','.kbbbbbbbbbbk.','kkkkkkkkkkkkkk','kYkyyyyyyyykYk','kYkyykkkkyykYk','kYkyykffkyykYk','kkkyyykkyyykkk','..kyyyyyyyyk..','..kkkkkkkkkk..'];
ART.gold=['....kkkk....','..kkffffkk..','.kffyyyyffk.','.kfyyffyyfk.','kfyyfyyyyYfk','kfyyffyyyYfk','kfyyyyffyYfk','kfyyyyyfyYfk','.kfyyffyYfk.','.kffyyYYffk.','..kkffffkk..','....kkkk....'];
ART.note=['.kkkkkkkkkk.','kwwwwwwwwwwk','kwddddddddwk','kwwwwwwwwwwk','kwdddddddwwk','kwwwwwwwwwwk','kwddddddwwwk','kwwwwwwwwwwk','kwdddwwwrrwk','kwwwwwwwrrwk','kwwwwwwwwwwk','.kkkkkkkkkk.'];
ART.rule=['.kkkkk..kkkkk.','kwwwwwkkwwwwwk','kwdddwwwwdddwk','kwwwwwkkwwwwwk','kwddwwwwwddwwk','kwwwwwkkwwwwwk','kwdddwwwwdrrwk','kwwwwwkkwwrrwk','kwwwwwkkwwwwwk','.kkkkkkkkkkkk.','......kk......'];
ART.album=['.kkkkkkkkkk.','kGkggggggggk','kGkgwwwwwwgk','kGkgwrrrrwgk','kGkgwrwwrwgk','kGkgwrwwrwgk','kGkgwrrrrwgk','kGkgwwwwwwgk','kGkggggggggk','kGkggggggggk','kGkkkkkkkkkk','.kkkkkkkkkk.'];
document.head.insertAdjacentHTML('beforeend',`<style>
#pick,#bag{border:0;padding:0;background:var(--bg);color:var(--ink);width:100%;max-width:none;height:100dvh;max-height:none;margin:0;overflow:auto}#pick:focus,#bag:focus{outline:0}
#pick[open]{display:flex;flex-direction:column;animation:iris .5s steps(9)}@keyframes iris{from{clip-path:inset(50% 0)}to{clip-path:inset(0)}}
#pkc{display:block;width:100%;height:clamp(190px,40svh,380px);object-fit:cover;object-position:50% 100%;image-rendering:pixelated;box-shadow:0 3px var(--edge);flex:none}
.pin{width:100%;max-width:520px;margin:0 auto;padding:16px 14px max(18px,env(safe-area-inset-bottom));flex:1;display:flex;flex-direction:column}
#pkm{margin:3px;padding:12px 16px;min-height:86px;font:18px/1.6 var(--px)}
#pkt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:22px 3px 18px}#pkt.n2{grid-template-columns:repeat(2,minmax(0,1fr));width:70%;margin-inline:auto}#pkt.n1{grid-template-columns:minmax(0,1fr);width:36%;margin-inline:auto}
#pkt .tk{margin:0;padding:10px 4px 8px;border:0;cursor:pointer;text-align:center;font-size:14px;line-height:1.35;transition:transform .15s steps(3);animation:deal .36s steps(5) backwards}#pkt .tk:nth-child(1){rotate:-3deg}#pkt .tk:nth-child(2){animation-delay:.14s}#pkt .tk:nth-child(3){rotate:3deg;animation-delay:.28s}#pkt.n1 .tk,#pkt.n2 .tk{rotate:0deg}
@keyframes deal{from{transform:translateY(-130px) scale(.2);opacity:0}}
#pkt b{display:block;font-weight:400;font-size:clamp(24px,7.6vw,30px);line-height:1.15}#pkt i{display:block;width:12px;height:10px;margin:5px auto;background:var(--k);clip-path:polygon(0 0,100% 0,100% 20%,83% 20%,83% 60%,58% 60%,58% 100%,42% 100%,42% 60%,17% 60%,17% 20%,0 20%)}#pkt span{display:block;margin-top:7px;padding-top:6px;border-top:2px solid var(--k)}
#pkt .tk[aria-pressed=true]{transform:translateY(-10px);box-shadow:0 -4px var(--btn),0 4px var(--btn),-4px 0 var(--btn),4px 0 var(--btn)}#pkt.took .tk:not([aria-pressed=true]){transform:translateY(40px);opacity:0;transition:.25s steps(4)}
#pka{margin-top:auto;text-align:center}#pkok{width:calc(100% - 6px);margin:3px;min-height:58px;font-size:20px;display:flex;align-items:center;justify-content:center;gap:12px}#pkok:disabled{opacity:.5}.bump{animation:bump .3s steps(3)}@keyframes bump{50%{transform:scale(1.35)}}
#bagb{display:flex;align-items:center;justify-content:center;gap:6px;position:relative}#bagb u{position:absolute;right:-7px;top:-9px;min-width:22px;height:22px;padding:0 5px;background:var(--btn);color:#fff;font-size:14px;line-height:22px;text-decoration:none}
.row.got #bagb .ic{display:none}
.bh{display:flex;align-items:center;gap:14px}.bh h2{flex:1}.bt{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 3px}.bt button{min-height:48px;border:0;background:var(--sel);color:var(--ink);font:18px var(--px);cursor:pointer}.bt [aria-pressed=true]{background:var(--ink);color:var(--bg)}
.bi{padding:0;margin:0;list-style:none}.bi>li{margin:0 0 20px}.bi .tk{margin-top:6px}.bs{display:flex;justify-content:space-between;gap:10px;font:16px/1.5 var(--px)}.bs+.old,.old{opacity:.62}.ba{display:flex;gap:22px}
.it{display:flex;width:calc(100% - 6px);margin:3px;gap:14px;align-items:center;padding:12px 14px;border:0;text-align:left;color:var(--ink);cursor:pointer;font:16px/1.5 var(--px)}.it .ic{flex:none}.it b{display:block;font-weight:400;font-size:19px}.it span{flex:1;min-width:0}.it small{display:block;font-size:15px;color:var(--soft)}
.nl{font-size:16px;line-height:1.7;margin:0 3px 16px}.nl b{font:17px var(--px)}
#rule{border:0;padding:4px;background:none;color:var(--ink);width:min(100% - 16px,460px);margin:auto;max-height:94svh;overflow:auto}#rule::backdrop{background:#0b1a1eaa}#rule:focus{outline:0}#rule ol{margin:14px 0 0;padding:0;list-style:none;counter-reset:n}#rule li{counter-increment:n;display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;margin:0 0 14px;font-size:16px;line-height:1.65}#rule li::before{content:counter(n);height:28px;background:var(--ink);color:var(--bg);font:18px/28px var(--px);text-align:center}#rule li b{display:block;font:18px/1.55 var(--px)}#rule .safe{padding:10px 12px;background:var(--sel);font-size:15px;line-height:1.65}#rlok{width:calc(100% - 6px);margin:16px 3px 3px;min-height:56px;font-size:19px}
@media(max-height:640px){#pkc{height:28svh;min-height:140px}#pkm{min-height:60px;padding:8px 14px;font-size:17px;line-height:1.5}#pkt{margin:16px 3px 12px}#pkt .tk{padding:7px 4px 6px}.pin{padding-top:10px}#pkok{min-height:50px}}
@media(prefers-reduced-motion:reduce){#pick[open],#pkt .tk,.bump{animation:none}#pkt .tk{transition:none}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<dialog id="pick" aria-label="選一張車票" tabindex="-1" autofocus><canvas id="pkc" width="90" height="76" aria-hidden="true"></canvas><div class="pin"><p id="pkm" class="box" aria-live="polite"></p><div id="pkt"></div><div id="pka"><button id="pkok" class="pb go2b" type="button"></button><button id="pkno" class="tx" type="button">先不拿票</button></div></div></dialog>
<dialog id="bag" aria-label="背包" tabindex="-1" autofocus><div class="pin"><div class="bh"><span id="bgi"></span><h2>背包</h2><button id="bgx" class="box pb" type="button">關上</button></div><div class="bt"><button id="bt0" type="button">車票</button><button id="bt1" type="button">道具</button></div><div id="bgl"></div></div></dialog>
<dialog id="rule" aria-label="說明書" tabindex="-1" autofocus><div class="box abox"><h2 id="rlh"></h2><div class="bt"><button id="rl0" type="button">抽一站</button><button id="rl1" type="button">大富翁</button></div><p class="soft" id="rlt"></p><ol id="rll"></ol><p class="safe" id="rls"></p><button id="rlok" class="pb go2b" type="button"></button></div></dialog>`);
document.getElementById('wipe').insertAdjacentHTML('beforebegin','<button id="ruleb" class="tx" type="button" style="margin-right:22px">說明書</button>');
// 說明書：規則改了，這裡也要跟著改
const RULES=[
 ['把今天交給一列火車。請照順序玩：',[
  ['先說你在哪','到「玩法」選好現在的車站、想去的地區和天數。'],
  ['抽一站','按下按鈕，小火車停在哪裡，今天就去哪裡。'],
  ['選一張車票','旅人會拿最近的三班車給你。選一張收進背包，就照那個時間出發。'],
  ['上車前再看一次','點車票上的「官網核對」，確認火車沒有改點。背包裡的票是紀念用的，搭車要另外買票或刷卡。'],
  ['站累了，可以中途下車','車程超過一小時，車票下面會有「中途抽一站下車」。火車會停的站裡抽一站，休息夠了，再搭後面的車繼續走。'],
  ['到了才蓋章','人真的到了那一站，才能在車票上蓋章。蓋過的車站不會再抽到，還能在收集冊慢慢看它的故事。'],
  ['真的不方便，才重抽','太遠、太晚都可以重抽。不過，讓火車決定才好玩。']]],
 ['骰子說了算，不能後悔。請照順序玩：',[
  ['擲骰子，出發','擲出幾點，就往前幾站。沒有剛好的站，就去最近的一站。搭它排好的那班車。'],
  ['一到站，先擲下一站','先知道下一班幾點開，才知道這裡能玩多久。'],
  ['做任務','每一站有一個任務。做完按「我完成了」，才算走完這一站。'],
  ['時間到，就出發','快開車時會提醒你回車站。上車後，按「出發，去下一站」。想多待，可以改搭下一班。'],
  ['不能重擲，只能用金牌','每趟有一張金牌，不想去的站可以換一站。路上運氣好，會再撿到。'],
  ['趕得上回家，才算贏','它不會帶你去回不了家的地方。走不下去了，它會叫你回家。想提早結束，就按「今天到這裡，回家」。'],
  ['走完三站，就是鐵道大富翁','完成任務或蓋了章的車站才算數。滿三站，收集冊會多一枚徽章。']]]];

function Bag(x){
  const{$,h,S,save,clock,span,start}=x,KIND=['區間車','區間快','普悠瑪','自強 3000','自強','莒光'];
  const nowA=()=>{const w=start();return w.day/6e4+w.min},abs=(t,m)=>t.day/6e4+m,real=()=>Math.floor((Date.now()+288e5)/6e4);
  const list=()=>(S.tix||[]).filter(t=>t.r?.legs?.length&&t.r.legs.every(l=>ST[l.a]&&ST[l.b]));
  // 手上這張還算數的車票：同一段路，火車還沒開，或開了還沒超過抵達後六小時
  function held(i){const n=ST[i][0],t=nowA();return list().find(q=>q.to===n&&q.f===S.from&&abs(q,q.r.arr)+360>t&&abs(q,q.r.dep)-t<1500)||null}
  let ty=0,pose=0,raf=0;
  function talk(t,done){clearInterval(ty);const m=$('pkm');if(calmed()){m.textContent=t;done?.();return}let k=0;m.textContent='';ty=setInterval(()=>{m.textContent=t.slice(0,++k);if(k%2)Sound.fx('blip');if(k>=t.length){clearInterval(ty);done?.()}},30)}
  // 旅人從左邊走進來，停在中間，手上拿著票
  function act(i,n){
    const g=$('pkc').getContext('2d'),bg=photo(i,phaseNow),t0=performance.now();let left=n;pose=n;cancelAnimationFrame(raf);
    const draw=t=>{
      const e=calmed()?9e9:t-t0-350,w=Math.min(1,Math.max(0,e/900)),X=Math.round(-26+w*59),y=44+(w<1&&Math.floor(t/120)%2?-1:0)+(w>=1&&Math.floor(t/700)%4===3?1:0);
      g.imageSmoothingEnabled=false;g.fillStyle=DAY.g1;g.fillRect(0,0,90,76);g.drawImage(bg,0,0,108,84,-9,-14,108,84);
      g.fillStyle=phaseNow==='n'?'#101c2466':'#33413f22';g.fillRect(0,0,90,76);
      spr(g,ART.hero,X,y);
      for(let k=0;k<pose;k++){const a=(k-(pose-1)/2)*7;g.save();g.translate(X+12+a,y+19+Math.abs(a)*.18|0);g.fillStyle='#33413f';g.fillRect(-4,-8,8,11);g.fillStyle='#fffdf3';g.fillRect(-3,-7,6,9);g.fillStyle='#d2694b';g.fillRect(-3,-7,6,2);g.fillStyle='#33413f';g.fillRect(-2,-3,4,1);g.fillRect(-2,-1,3,1);g.restore()}
      if($('pick').open&&!calmed())raf=requestAnimationFrame(draw)};
    draw(t0);return left}
  const info=(r,i)=>`${clock(r.dep)} 開，${r.arr>=1440&&r.dep<1440?'隔天 ':''}${clock(r.arr)} 到，坐 ${span(r.arr-r.dep).trim()}。`+(r.legs.length>1?r.legs.slice(1).map((l,k)=>`在${ST[l.a][0]}轉車，等 ${l.dep-r.legs[k].arr} 分鐘。`).join(''):'不用轉車。');
  // 拿出三張票給你挑。R 是 plans() 的結果，day 是那天
  function offer(i,R,day,end){
    if(!R.length)return false;const d=$('pick'),n=ST[i][0],old=held(i);let at=-1,took=false;
    const ok=$('pkok'),put=(t,dis)=>{ok.replaceChildren(icon('bag',2),t);ok.disabled=dis};
    $('pkt').className=R.length<3?'n'+R.length:'';$('pkt').replaceChildren();$('pkno').hidden=false;$('pkno').textContent=old?'不換了':'先不拿票';put('收下這張',true);
    d.returnValue='';if(!d.open)d.showModal();d.scrollTop=0;act(i,R.length);Sound.fx('whoosh');
    const deal=()=>{if(!d.open)return;pose=0;Sound.fx('open');$('pkt').replaceChildren(...R.map((r,k)=>{const late=Math.floor(r.dep/1440)>0;
      return h('button',{type:'button',class:'tk','aria-pressed':'false','aria-label':info(r,i),onclick(){if(took)return;at=k;[...$('pkt').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k));talk(info(r,i));put('收下這張',false)}},late?'明天':'',h('b',{},clock(r.dep)),h('i'),h('b',{},clock(r.arr)),h('span',{},r.legs.length>1?`轉乘 ${r.legs.length-1} 次`:KIND[r.legs[0].ty]))}))};
    setTimeout(()=>d.open&&talk(R.length>2?`往${n}的車，我幫你拿了三張票。你想搭哪一班？`:R.length>1?`往${n}的車只剩這兩班了。你想搭哪一班？`:`往${n}的車只剩這一班了，要收下嗎？`,()=>setTimeout(deal,calmed()?0:200)),calmed()?0:1250);
    ok.onclick=()=>{
      if(took){d.returnValue='go';d.close();return}if(at<0)return;took=true;ok.disabled=true;$('pkno').hidden=true;
      const r=R[at],t={id:Date.now(),to:n,f:S.from,day,r:{dep:r.dep,arr:r.arr,legs:r.legs.map(l=>({a:l.a,b:l.b,dep:l.dep,arr:l.arr,no:l.no,ty:l.ty}))}};
      S.tix=[t,...list().filter(q=>q!==old&&q.id!==old?.id)].slice(0,40);save();badge();$('pkt').classList.add('took');
      const c=$('pkt').children[at],a=c.getBoundingClientRect(),b=ok.getBoundingClientRect(),fin=()=>{c.style.visibility='hidden';Sound.fx('save');put(end?'去看這一站':'好',false);ok.firstChild.classList.add('bump');talk(`往${n}的車票，收進背包了！`)};
      if(calmed())fin();else c.animate([{transform:'translateY(-10px)'},{transform:'translateY(-26px) scale(1.08)',offset:.35},{transform:`translate(${b.left+b.width/2-58-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(.12)`}],{duration:620,easing:'steps(14)'}).onfinish=fin};
    $('pkno').onclick=()=>d.close();
    d.onclose=()=>{clearInterval(ty);cancelAnimationFrame(raf);end?.(took,d.returnValue==='go')};return true;
  }

  // ---- 說明書 ----
  let rk=0,then=null;
  function rules(k,cb){rk=k;then=cb||null;const[t,L]=RULES[k];$('rlh').textContent=cb?'先看規則，再出發':'說明書';$('rl0').parentNode.hidden=!!cb;$('rl0').setAttribute('aria-pressed',!k);$('rl1').setAttribute('aria-pressed',!!k);
    $('rlt').textContent=t;$('rll').replaceChildren(...L.map(([a,b])=>h('li',{},h('div',{},h('b',{},a),b))));$('rls').textContent='安全最重要：站在黃線後面等車，不要走進鐵軌。天黑、天氣不好，或任務不適合做，就跳過。';
    $('rlok').textContent=cb?'我知道了，照規則玩':'看完了';if(!$('rule').open)$('rule').showModal();$('rule').scrollTop=0}
  $('rl0').onclick=()=>rules(0);$('rl1').onclick=()=>rules(1);$('ruleb').onclick=()=>rules(S.mode?1:0);
  $('rlok').onclick=()=>{const f=then;then=null;if(f){S.read={...S.read,[rk]:1};save()}$('rule').close();f?.()};
  // 每種玩法第一次玩，都要先看過規則
  const ready=(k,f)=>{if(S.read?.[k])return true;Sound.fx('open');rules(k,f);return false};

  // ---- 背包 ----
  let tab=0;
  const state=t=>{const m=S.stamp[t.to],dep=abs(t,t.r.dep),arr=abs(t,t.r.arr),n=real();
    if(m&&m.d&&new Date(t.day).toISOString().slice(0,10)<=m.d)return['用過了，留作紀念',2];if(n>arr+360)return['過期了',2];if(n>arr)return['到站了嗎？到了記得蓋章',1];if(n>=dep)return['火車開了，路上小心',1];
    const k=dep-n;return[k<=180?`還有 ${span(k).trim()}開車`:k<1440?'今天的車':`${Math.floor(k/1440)} 天後的車`,0]};
  const live=()=>list().filter(t=>state(t)[1]<2).length;
  function badge(){const n=live(),b=$('bagb');b.replaceChildren(icon('bag',2),'背包',...(n?[h('u',{},String(n))]:[]));b.setAttribute('aria-label',n?`背包，有 ${n} 張車票`:'背包')}
  function draw(){
    const b=$('bgl');$('bt0').setAttribute('aria-pressed',!tab);$('bt1').setAttribute('aria-pressed',!!tab);
    if(!tab){
      const L=list().map(t=>[t,...state(t)]).sort((a,b)=>(a[2]===2)-(b[2]===2)||(a[2]===2?b[0].day+b[0].r.dep*6e4-a[0].day-a[0].r.dep*6e4:a[0].day+a[0].r.dep*6e4-b[0].day-b[0].r.dep*6e4));
      b.replaceChildren(L.length?h('ul',{class:'bi'},L.map(([t,s,k])=>{const d=new Date(t.day+Math.floor(t.r.dep/1440)*864e5);return h('li',{},h('p',{class:'bs'},h('span',{},`${d.getUTCMonth()+1} 月 ${d.getUTCDate()} 日`),h('span',{},s)),h('div',{class:k===2?'old':''},x.ticket(t.r,t.day,true)),
        h('div',{class:'ba'},h('button',{type:'button',class:'tx',onclick(){$('bag').close();x.open(x.ix(t.to))}},`看${t.to}`),h('button',{type:'button',class:'tx',onclick(e){const q=e.currentTarget;if(!q.dataset.y){q.dataset.y=1;q.textContent='再按一次，真的丟掉';return}S.tix=list().filter(z=>z.id!==t.id);save();Sound.fx('no');badge();draw();x.again()}},'丟掉')))})):h('p',{class:'soft'},'還沒有車票。抽一站，旅人就會拿三張票給你挑。'));return}
    const it=(i,n,d,f)=>h('button',{type:'button',class:'it box',onclick:f},icon(i,3),h('span',{},h('b',{},n),h('small',{},d))),N=S.been.filter(n=>S.stamp[n].note),T=S.mode&&S.trip,p=T&&T.stops.at(-1);
    b.replaceChildren(h('div',{style:'display:grid;gap:12px'},it('rule','說明書','怎麼玩、有什麼規則，都在這裡',()=>rules(S.mode?1:0)),it('album','收集冊',`蓋了 ${S.been.length} 個章，一共 240 站`,()=>{$('bag').close();x.album()}),
      it('note','旅行筆記',N.length?`寫了 ${N.length} 篇`:'還沒寫。蓋章之後，可以在紀念卡寫。',()=>{b.replaceChildren(h('button',{type:'button',class:'tx',onclick:draw},'回到道具'),...(N.length?N.map(n=>h('p',{class:'nl'},h('b',{},n),h('br'),S.stamp[n].note)):[h('p',{class:'soft'},'筆記本還是空白的。')]))}),
      ...(T?[it('gold','金牌',T.gold?`${T.gold} 張。抽到不想去的站，可以換一站。`:'用完了。擲骰子時，有機會再撿到。',()=>{$('bag').close();if(p)x.open(x.ix(p.n))})]:[]),
      ...(p&&!p.done?[it('plan','任務紙條',p.n+'：'+p.task,()=>{$('bag').close();x.open(x.ix(p.n))})]:[])));
  }
  $('bagb').onclick=()=>{Sound.fx('open');$('bgi').replaceChildren(icon('bag',4));draw();$('bag').showModal();$('bag').scrollTop=0};
  $('bt0').onclick=()=>{tab=0;draw()};$('bt1').onclick=()=>{tab=1;draw()};$('bgx').onclick=()=>$('bag').close();
  return{held,offer,badge,ready};
}
