// 車站故事書：蓋過章的車站，在收集冊的紀念卡打開來，像翻書一樣看。三個版本共用。
ART.book=['.kkkkkkkkkk.','kbbbbbbbbbbk','kbwwwwwwwwbk','kbwddddddwbk','kbwwwwwwwwbk','kbwdddddwwbk','kbwwwwwwwwbk','kbbbbbbbbbbk','kwwwwwwwwwwk','.kkkkkkkkkk.'];
ART.lock=['...kkkkkk...','..kddddddk..','..kdkkkkdk..','..kdk..kdk..','.kkkkkkkkkk.','kyyyyyyyyyyk','kyyyykkyyyyk','kyyyykkyyyyk','kyyyyykyyyyk','kYYYYYYYYYYk','.kkkkkkkkkk.'];
document.body.insertAdjacentHTML('beforeend',`<style>
#tale{border:0;padding:0;margin:0;width:100%;height:100dvh;max-width:none;max-height:none;overflow:hidden;color:var(--ink);background:#6f4f3c repeating-linear-gradient(0deg,#0000 0 69px,#563b2c 69px 72px)}#tale:focus{outline:0}#tale[open]{display:flex;flex-direction:column;align-items:center}:root[data-ph=n] #tale{background-color:#2c2430;background-image:repeating-linear-gradient(0deg,#0000 0 69px,#1e1822 69px 72px)}
#tlx{position:absolute;right:10px;top:10px;width:46px;height:46px;border:0;background:var(--box);color:var(--ink);font-size:28px;cursor:pointer;z-index:4;box-shadow:0 -3px var(--edge),0 3px var(--edge),-3px 0 var(--edge),3px 0 var(--edge)}
#tlw{flex:1;width:100%;min-height:0;display:grid;place-items:center;padding:66px 22px 4px 18px;perspective:1100px}
#tlb{position:relative;width:min(100%,420px);height:min(100%,640px);transform-style:preserve-3d;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}
.lf{position:absolute;inset:0;transform-origin:0 50%;transform-style:preserve-3d}.fc{position:absolute;inset:0;overflow:hidden;background:var(--box);backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 -3px var(--edge),0 3px var(--edge),3px 0 var(--edge)}
.fc::before{content:"";position:absolute;left:0;top:0;bottom:0;width:18px;background:linear-gradient(90deg,#0003 0 6px,#0000001c 6px 12px,#0000000d 12px);pointer-events:none}.bk{transform:rotateY(180deg)}.sh{position:absolute;inset:0;background:#1a1210;opacity:0;pointer-events:none}
#tle{position:absolute;top:4px;bottom:-4px;left:0;right:calc(var(--r)*-1px);background:repeating-linear-gradient(90deg,#fffdf3 0 2px,#cdbf9a 2px 3px);box-shadow:0 3px var(--edge),3px 0 var(--edge)}
.pg{position:absolute;inset:0;padding:26px 20px 40px 30px;font:18px/1.8 var(--px);display:flex;flex-direction:column}.pg h3{font-size:22px;line-height:1.4;color:var(--acc);margin:0 0 10px;padding-bottom:8px;border-bottom:3px dotted var(--line)}.pg p+h3{margin-top:22px}.pg p{text-indent:2em;margin:0 0 9px}.pg .no{position:absolute;left:30px;right:20px;bottom:10px;text-align:center;font-size:14px;color:var(--soft);text-indent:0;margin:0}
.pg.nv p{margin:0 0 6px}.pg.nv .ct{text-indent:0}.pg.nv .il{display:grid;place-items:center;padding:8px 0 12px}.pg.nv .rl{text-indent:0;font-size:17px;line-height:1.6;margin-bottom:4px}.pg .rl a{display:inline-block;padding:4px 8px;font-size:15px}.cov .nt{font-size:clamp(28px,9vw,38px);line-height:1.3}.pg.poem{justify-content:center;text-align:center;gap:16px}.pg.poem h3{margin-bottom:8px}.pg.poem p{text-indent:0;margin:0}.pg .sr{text-indent:0;margin:0}.pg .sr a{display:flex;min-height:44px;align-items:center;font-size:16px;overflow:hidden;white-space:nowrap}
.pg.tt{align-items:center;text-align:center}.pg.tt canvas{max-width:100%}.pg.tt .tp1{position:relative;box-shadow:0 -3px var(--edge),0 3px var(--edge),-3px 0 var(--edge),3px 0 var(--edge);margin:3px 3px 20px;width:min(216px,calc(100% - 6px))}.pg.tt .tp1>canvas:first-child{width:100%;height:auto}.pg.tt .pmk{position:absolute;right:-14px;bottom:-16px;width:84px;height:84px;transform:rotate(-12deg);background:#fffdf3d9;border-radius:50%}.pg.tt b{font-size:38px;line-height:1.2}.pg.tt p{text-indent:0;margin:14px 0 0}.pg.tt small{font-size:15px;color:var(--soft)}
.cov{position:absolute;inset:0;background:var(--cv);color:#fffdf3;padding:22px 20px 22px 34px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;font-family:var(--px)}.cov::before{content:"";position:absolute;left:0;top:0;bottom:0;width:16px;background:#0003}.cov::after{content:"";position:absolute;inset:12px 12px 12px 26px;border:3px solid #f0d08a;pointer-events:none}.cov .cp1{width:min(196px,62%);margin-top:22px;box-shadow:0 -3px #33413f,0 3px #33413f,-3px 0 #33413f,3px 0 #33413f}.cov .cp1 canvas{width:100%;height:auto}.cov b{font-size:clamp(38px,14vw,58px);line-height:1.15;text-shadow:3px 3px #0004}.cov span{display:block;font-size:20px;color:#f8e3b0}.cov small{font-size:15px;margin-bottom:16px;color:#f8e3b0}
#tlf{flex:none;width:min(100% - 36px,420px);display:grid;grid-template-columns:72px 1fr 72px;gap:12px;align-items:center;padding:14px 0 max(14px,env(safe-area-inset-bottom));text-align:center;font:16px/1.35 var(--px);color:#fff3dc}#tlf .pb{margin:3px;min-height:46px;padding:0;display:grid;place-items:center;color:var(--ink)}#tlf .pb:disabled{opacity:.45}#tlf i{width:12px;height:16px;background:var(--ink);clip-path:polygon(0 0,33% 0,33% 25%,67% 25%,67% 38%,100% 38%,100% 62%,67% 62%,67% 75%,33% 75%,33% 100%,0 100%)}#tlp i{transform:scaleX(-1)}
#tlb.rise{animation:rise .6s steps(9)}@keyframes rise{from{transform:translateY(70vh) scale(.25) rotate(-14deg)}70%{transform:translateY(-14px) scale(1.03)}to{transform:none}}
#ctale{display:flex;align-items:center;justify-content:center;gap:12px;width:calc(100% - 6px);margin:16px 3px 3px;padding:0 4px;font-size:18px;white-space:nowrap}#ctl0{margin-top:12px;display:flex;gap:12px;align-items:center}#ctl0[hidden],#ctale[hidden]{display:none}
#cardp .qq{display:grid;place-items:center;aspect-ratio:108/84;background:var(--sel);color:var(--soft);font:72px var(--px)}#card .row2.solo{grid-template-columns:1fr}
@media(max-height:600px){#tlw{padding-top:60px}.pg{font-size:17px;line-height:1.7;padding-top:18px}.pg.tt .tp1{width:150px}}
@media(prefers-reduced-motion:reduce){#tlb.rise{animation:none}}
</style><dialog id="tale" aria-label="車站故事書" tabindex="-1" autofocus><button id="tlx" type="button" aria-label="闔上書">×</button><div id="tlw"><div id="tlb"><div id="tle"></div><div id="tlu"></div></div></div><div id="tlf"><button id="tlp" class="box pb" type="button" aria-label="上一頁"><i></i></button><span id="tln" aria-live="polite"></span><button id="tlq" class="box pb" type="button" aria-label="下一頁"><i></i></button></div></dialog>`);
document.querySelector('#card .row2').insertAdjacentHTML('beforebegin','<button id="ctale" class="pb go2b" type="button"></button><p id="ctl0" class="soft"></p>');
// x：{$,h,ix,extra(n) 自己找到的故事,facts(i) 小檔案,pic(n) 場景圖,pmk(n) 郵戳,mark(n) 蓋章紀錄}
function Tale(x){
  const{$,h}=x,B=$('tlb'),U=$('tlu');let n='',P=[],k=0,fly=null,tm=0;
  // ---- 排版：把一站的故事排成一頁一頁 ----
  function flow(){
    const i=x.ix(n),all=STORY[n]||x.extra(n).map(q=>({t:q.t,u:q.u,k:'車站故事'})),of=q=>all.filter(s=>s.k===q),m=x.mark(n),s=ST[i];
    const ch=[['從前從前',of('老故事')],['車站故事',of('車站故事')],['偷偷告訴你',of('冷知識')],['車站小檔案',x.facts(i).map(t=>({t}))]].filter(c=>c[1].length),num=['一','二','三','四'];
    const out=[()=>h('div',{class:'cov',style:`--cv:${['#4f7f78','#b5573b','#a8743a','#4a5a78'][s[4]]}`},h('div',{class:'cp1'},x.pic(n)),h('div',{},h('b',{},n),h('span',{},'車站故事書')),h('small',{},s[2]+s[3])),
      ()=>h('div',{class:'pg tt'},h('div',{class:'tp1'},x.pic(n),x.pmk(n)),h('b',{},n),h('small',{lang:'en'},s[1]),h('p',{},PLACE[n].line),h('p',{},h('small',{},m.d?m.d.replace(/-0?/g,'.')+' 我來過這裡':'我來過這裡')))];
    // 先放進看不見的頁面量高度，放不下就換下一頁
    const box=h('div',{class:'pg',style:'visibility:hidden'});U.replaceChildren(h('div',{class:'fc'},box));const st=getComputedStyle(box),lim=()=>box.clientHeight-parseFloat(st.paddingBottom);
    const nv=window.NOVELS?.[n];if(nv)return novel(nv,out,m);
    let cur=[];const fits=()=>{const l=box.lastElementChild;return!l||l.offsetTop+l.offsetHeight<=lim()};
    const put=L=>{box.append(...L.map(f=>f()));if(fits()||!cur.length){cur.push(...L);return}for(const _ of L)box.lastChild.remove();flush();box.append(...L.map(f=>f()));cur.push(...L)};
    const flush=()=>{if(cur.length){const c=cur;out.push(()=>h('div',{class:'pg'},c.map(f=>f())))}cur=[];box.replaceChildren()};
    ch.forEach(([t,L],c)=>{const hd=()=>h('h3',{},`第${num[c]}章　${t}`),p=s=>()=>h('p',{},s.t);put([hd,...L.slice(0,2).map(p)]);for(const s of L.slice(2))put([p(s)])});flush();
    const poem=of('寫給你的');if(poem.length)out.push(()=>h('div',{class:'pg poem'},h('h3',{},'寫給你'),poem.map(s=>h('p',{},s.t))));
    if(m.note)out.push(()=>h('div',{class:'pg poem'},h('h3',{},'我的旅行筆記'),h('p',{},m.note)));
    const src=new Map;for(const q of all)if(/^https?:\/\//.test(q.u||'')&&!src.has(q.u))src.set(q.u,new URL(q.u).hostname.replace(/^www\./,''));
    if(src.size){const c={};put([()=>h('h3',{},'故事從哪裡來')]);for(const[u,t]of src){const j=c[t]=(c[t]||0)+1;put([()=>h('p',{class:'sr'},h('a',{href:u,target:'_blank',rel:'noopener'},t+(j>1?`（${j}）`:'')))])}flush()}
    P=out;
  }
  // 長篇故事：一路排下去，一段放不下就從中間接到下一頁
  function novel(v,out,m){
    const box=U.querySelector('.pg'),lim=box.clientHeight-parseFloat(getComputedStyle(box).paddingBottom),fits=()=>{const l=box.lastElementChild;return!l||l.offsetTop+l.offsetHeight<=lim};
    out[0]=(f=>()=>{const e=f();e.querySelector('b').textContent=v.t;e.querySelector('b').classList.add('nt');e.querySelector('span').textContent=n+'的故事';return e})(out[0]);
    let cur=[];const flush=()=>{if(cur.length){const c=cur;out.push(()=>h('div',{class:'pg nv'},c.map(f=>f())))}cur=[];box.replaceChildren()};box.className='pg nv';
    const add=f=>{box.append(f());if(fits()){cur.push(f);return true}box.lastChild.remove();return false},para=(t,c)=>()=>h('p',{class:c?'ct':''},t);
    add(()=>h('h3',{},v.t));
    for(const t of v.x.trim().split(/\n\s*\n/)){
      if(t[0]==='@'){const f=()=>h('div',{class:'il'},icon(t.slice(1).trim(),7));if(!add(f)){flush();add(f)}continue}
      let r=t,c=false;
      while(r){if(add(para(r,c)))break;
        let a=0,b=r.length;while(a<b-1){const q=a+b>>1;box.append(para(r.slice(0,q),c)());fits()?a=q:b=q;box.lastChild.remove()}
        while(a>0&&(/[，。！？、；：」』）…]/.test(r[a])||/[「『（]/.test(r[a-1])))a--;
        if(a>5){cur.push(para(r.slice(0,a),c));r=r.slice(a);c=true}flush()}
    }
    flush();
    const real=([t,u])=>()=>h('p',{class:'rl'},t,h('a',{href:u,target:'_blank',rel:'noopener'},'來源'));box.className='pg nv';add(()=>h('h3',{},'故事裡，這些是真的'));for(const q of v.real)if(!add(real(q))){flush();add(real(q))}flush();
    if(m.note)out.push(()=>h('div',{class:'pg poem'},h('h3',{},'我的旅行筆記'),h('p',{},m.note)));
    P=out;
  }
  const page=j=>{const e=P[j]();if(j)e.append(h('p',{class:'no'},`${j}`));return h('div',{class:'fc'},e)};
  function rest(){fly=null;cancelAnimationFrame(tm);U.replaceChildren(page(k));$('tle').style.setProperty('--r',Math.max(2,Math.round((P.length-1-k)/P.length*10)));$('tln').textContent=k?`${k} / ${P.length-1}`:'滑一下，翻開書';$('tlp').disabled=!k;$('tlq').disabled=k>=P.length-1}
  // ---- 翻頁：一張紙繞著左邊的書背轉 ----
  function lift(d){ // d=1 往後翻，-1 往前翻
    if(k+d<0||k+d>=P.length)return null;const f=d>0?k:k-1,sh=h('div',{class:'sh'}),s2=h('div',{class:'sh'}),un=page(d>0?k+1:k);un.append(s2);
    const fr=page(f);fr.append(sh);const lf=h('div',{class:'lf'},fr,h('div',{class:'fc bk'}));U.replaceChildren(un,lf);
    return fly={d,a:0,set(a){this.a=a;const q=Math.round(a/9)*9;lf.style.transform=`rotateY(${-q}deg)`;sh.style.opacity=q/90*.35;s2.style.opacity=Math.max(0,(150-q)/150)*.3}};
  }
  function land(ok,quick,done){const f=fly;if(!f)return;const to=(f.d>0)===ok?180:0,a=f.a,t0=performance.now(),ms=Math.max(120,Math.abs(to-a)/180*(quick||520));
    const end=()=>{if(ok)k+=f.d;rest();done?.()};if(calmed()){end();return}
    (function go(t){if(fly!==f)return;const e=Math.min(1,(t-t0)/ms),z=e<.5?2*e*e:1-2*(1-e)*(1-e);f.set(a+(to-a)*z);if(e<1)tm=requestAnimationFrame(go);else end()})(t0)}
  const settle=()=>{if(fly){if(!fly.drag)k+=fly.d;rest()}};
  function turn(d,quick,done){clearTimeout(au);settle();const f=lift(d);if(!f){Sound.fx('no');return}f.set(d>0?0:180);Sound.fx('whoosh');land(true,quick,done)}
  $('tlp').onclick=()=>turn(-1);$('tlq').onclick=()=>turn(1);
  $('tale').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();turn(d)}});
  // 手指拉著紙走；放開時翻過去或彈回來。輕點右半邊往後、左半邊往前
  let p0=null;
  B.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a'))return;clearTimeout(au);settle();p0={x:e.clientX,t:e.timeStamp,id:e.pointerId};try{B.setPointerCapture(e.pointerId)}catch{}});
  B.addEventListener('pointermove',e=>{if(!p0||e.pointerId!==p0.id)return;const dx=e.clientX-p0.x;if(!fly){if(Math.abs(dx)<8)return;const d=dx<0?1:-1,f=lift(d);if(!f){p0=null;Sound.fx('no');return}f.drag=true;Sound.fx('move')}
    const q=Math.max(0,Math.min(1,(fly.d>0?-dx:dx)/(B.clientWidth*.9)));fly.p=q;fly.set(fly.d>0?q*180:180-q*180)});
  const up=e=>{if(!p0)return;const o=p0;p0=null;if(fly?.drag){const fast=e.timeStamp-o.t<280&&fly.p>.06,ok=e.type==='pointerup'&&(fast||fly.p>.3);fly.drag=false;if(ok)Sound.fx('whoosh');land(ok);return}
    if(e.type==='pointerup'){const r=B.getBoundingClientRect();turn(e.clientX>r.left+r.width*.35?1:-1)}};
  B.addEventListener('pointerup',up);B.addEventListener('pointercancel',up);
  // ---- 打開與闔上 ----
  let au=0;
  const shut=()=>{clearTimeout(au);const d=$('tale');if(!d.open)return;settle();if(!k||calmed()){d.close();return}k=1;turn(-1,360,()=>setTimeout(()=>d.close(),160))};
  $('tlx').onclick=shut;$('tale').addEventListener('cancel',e=>{e.preventDefault();shut()});$('tale').addEventListener('close',()=>{clearTimeout(au);fly=null;cancelAnimationFrame(tm);U.replaceChildren()});
  $('ctale').onclick=()=>{k=0;$('tale').showModal();flow();rest();B.classList.remove('rise');void B.offsetWidth;B.classList.add('rise');Sound.fx('open');au=setTimeout(()=>$('tale').open&&!k&&turn(1,800),calmed()?0:1500)};
  let W=0;new ResizeObserver(()=>{const w=B.clientWidth+'x'+B.clientHeight;if($('tale').open&&W&&W!==w&&!p0){const f=k/Math.max(1,P.length-1);flow();k=Math.min(P.length-1,k<2?k:Math.round(f*(P.length-1)));rest()}W=$('tale').open?w:0}).observe(B);
  // 紀念卡打開時叫一次：蓋過章才有故事書；還是問號的車站連照片都先不給看
  return(name,done,seen)=>{n=name;$('ctale').hidden=!done;$('ctl0').hidden=done;$('cgo').hidden=!done&&!seen;$('cgo').parentNode.classList.toggle('solo',!done&&!seen);
    if(!done&&!seen)$('cardp').replaceChildren(h('div',{class:'qq'},'？'));
    if(done)$('ctale').replaceChildren(icon('book',2),'翻開車站故事書');else $('ctl0').replaceChildren(icon('lock',2),seen?'故事書還鎖著。真的去過、蓋了章，就能打開。':'還沒去過，故事書鎖著。等你抽到它、走一趟、蓋了章，就能打開。')};
}
