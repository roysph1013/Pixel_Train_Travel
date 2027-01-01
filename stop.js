// 中途下車：路很遠、怕站著的時候，從這班車會停的站裡再抽一站，下車休息，再搭後面的車繼續走。三個版本共用。
document.head.insertAdjacentHTML('beforeend',`<style>
#half{margin:22px 3px 3px;padding:16px;break-inside:avoid}#half>*+*{margin-top:10px}#half h3{font:20px/1.4 var(--px)}#half p{font:16px/1.6 var(--px)}#half .big{font-size:34px;line-height:1.25}#half .wide{width:calc(100% - 6px);margin:14px 3px 3px;min-height:54px}#half .tk{margin:12px 3px 3px;max-width:none}#half .two{display:flex;flex-wrap:wrap;gap:0 22px}
</style>`);
const REST=40; // 下車至少休息幾分鐘
function Halfway(x){
  const{h,S,save,span,clock,start,ix}=x;let spin=0,msg='';
  const shuffle=a=>{for(let k=a.length-1;k>0;k--){const u=new Uint32Array(1);crypto.getRandomValues(u);const j=u[0]%(k+1);[a[k],a[j]]=[a[j],a[k]]}return a};
  const now=()=>{const w=start();return w.day/6e4+w.min};
  const ok=m=>m&&!S.mode&&m.f===S.from&&ix(m.m)>=0&&ix(m.to)>=0&&m.day/6e4+m.next.arr+360>now()&&m.day/6e4+m.first.dep-now()<1500;
  const to=i=>ok(S.mid)&&S.mid.to===ST[i][0]?S.mid:null,here=i=>ok(S.mid)&&S.mid.m===ST[i][0]?S.mid:null;
  const all=day=>runs(x.T(),new Date(day).getUTCDay());
  // 這趟路上，火車會停、而且還沒開過頭的站
  function stops(R,day){
    const t=now()-day/6e4,out=[],A=all(day);
    for(const r of R)r.legs.forEach((l,k)=>{
      const q=A.find(q=>q.t.no===l.no&&q.t.s.some(s=>s[0]===l.a&&s[2]+q.o===l.dep));if(!q)return;
      for(const s of q.t.s){const a=s[1]+q.o;if(a<=l.dep||a>=l.arr||a<t+2)continue;out.push({i:s[0],arr:a,at:(a-r.dep)/(r.arr-r.dep),first:{dep:r.dep,arr:a,legs:[...r.legs.slice(0,k),{...l,b:s[0],arr:a}]}})}
      if(k<r.legs.length-1&&l.arr>=t+2)out.push({i:l.b,arr:l.arr,at:(l.arr-r.dep)/(r.arr-r.dep),first:{dep:r.dep,arr:l.arr,legs:r.legs.slice(0,k+1)}});
    });
    const f=ix(S.from),L=out.filter((o,k)=>o.i!==f&&out.findIndex(p=>p.i===o.i)===k);
    // 目的是不要一直站著，所以先抽路程中段的站，不夠三站才放寬
    for(const e of[.3,.2,.1]){const g=L.filter(o=>o.at>=e&&o.at<=1-e);if(g.length>2)return g}return L;
  }
  // 從中途站接著走。要趕得上當天回家的車
  function onward(m,i,t,day){
    const A=all(day),n=ST.length,end=(Math.floor(t/1440)+1)*1440,R=plans(A,n,m,i,t,1)[0];
    if(!R||R.arr>=end)return null;
    if(S.days===1&&!lastBack(A,n,i,ix(S.from),R.arr+30,end))return null;
    const q=A.find(q=>q.t.no===R.legs[0].no&&q.t.s[0][0]===m);return{...R,born:!!q};
  }
  function pick(i,R,day){
    const old=to(i)?.m,L=shuffle(stops(R,day));if(L.length>1)L.sort((a,b)=>(ST[a.i][0]===old)-(ST[b.i][0]===old));
    for(const o of L){const next=onward(o.i,i,o.arr+REST,day);if(next)return{to:ST[i][0],f:S.from,day,m:ST[o.i][0],first:o.first,next,src:R.map(r=>({dep:r.dep,arr:r.arr,legs:r.legs}))}}
    return null;
  }
  function roll(i,R,day,el){
    if(spin)return;const m=pick(i,R,day);if(!m){msg='這段路上，沒有中途下車還趕得及的站。';Sound.fx('no');return x.again(i)}
    msg='';const done=()=>{spin=0;S.mid=m;save();Sound.fx('arrive');x.again(i)};
    if(calmed())return done();
    const L=stops(R,day).map(o=>ST[o.i][0]),b=h('p',{class:'big'},L[0]);el.replaceChildren(h('h3',{},'火車會停在哪裡呢？'),b);let k=0;
    spin=setInterval(()=>{b.textContent=L[++k%L.length];Sound.fx('blip');if(k>14){clearInterval(spin);b.textContent=m.m;setTimeout(done,260)}},90);
  }
  function longer(i){
    const m=S.mid,n=onward(ix(m.m),ix(m.to),m.next.dep+1,m.day);
    if(!n){msg='再晚就趕不上回家的車了，這班最剛好。';Sound.fx('no')}else{msg='';m.next=n;save();Sound.fx('ok')}x.again(i);
  }
  const btn=(t,f,c)=>h('button',{type:'button',class:c||'tx',onclick:f},t);
  function box(i,R,day){
    const at=here(i),m=at||to(i),n=ST[i][0];
    if(!m){
      if(!R?.length||R[0].arr-R[0].dep<60||!stops(R,day).length)return null;
      const el=h('div',{id:'half',class:'box'},h('h3',{},'怕沒位子，要站很久？'),h('p',{class:'soft'},`從火車路上會停的站裡再抽一站。中途下車走走、坐一下，再搭後面的車去${n}。`),msg?h('p',{class:'warn'},msg):null,btn('中途抽一站下車',()=>roll(i,R,day,el),'pb go2b wide'));return el;
    }
    const k=ix(m.m),rest=m.next.dep-m.first.arr;
    const el=h('div',{id:'half',class:'box'},h('h3',{},at?'休息夠了，就繼續走':'中途在這裡下車'),at?null:h('p',{class:'big'},m.m),
      h('p',{},`${clock(m.first.arr)} 到${m.m}，可以休息 ${span(rest).trim()}。`),at?null:h('p',{class:'soft'},PLACE[m.m].line),
      h('p',{},`${clock(m.next.dep)} 從${m.m}繼續去${m.to}：`),x.ticket(m.next,m.day,true),
      m.next.born?h('p',{class:'soft'},`這班車從${m.m}發車，早點排隊，比較容易有位子。`):null,msg?h('p',{class:'warn'},msg):null,
      h('div',{class:'two'},at?btn('看'+m.to,()=>x.open(ix(m.to))):btn('看'+m.m,()=>x.open(k)),btn('待久一點',()=>longer(i)),
        at?null:btn('換一站',()=>roll(i,m.src,m.day,el)),btn('不下車了',()=>{const t=ix(m.to);msg='';S.mid=null;save();Sound.fx('close');at?x.open(t):x.again(i)})));
    msg='';return el;
  }
  return{box,here,clear(){S.mid=null}};
}
