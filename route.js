// 班次規劃：時間一律是「所選日期 00:00 起算的分鐘」，隔天的班次會超過 1440
const XFER=5, LEGS=4;
function decode(rows){
  return rows.map(r=>{
    const s=[];let p=0;
    for(let q=3;q<r.length;q+=3){const a=p+r[q+1],b=a+r[q+2];s.push([r[q],a,b]);p=b}
    return{no:r[0],ty:r[1],mk:r[2],s};
  });
}
// dow：所選日期是星期幾（0 = 星期日）。含前一天跨午夜與隔天的車
function runs(trains,dow){
  const L=[];
  for(const o of[-1,0,1])for(const t of trains)if(t.mk>>((dow+o+7)%7)&1)L.push({t,o:o*1440});
  return L;
}
const within=(L,t0,t1)=>L.filter(r=>r.t.s[r.t.s.length-1][1]+r.o>=t0&&r.t.s[0][2]+r.o<=t1);
function seedsOf(L,from,t0,t1){
  const S=[];
  for(const r of L)r.t.s.forEach((x,i)=>{const d=x[2]+r.o;if(x[0]===from&&i<r.t.s.length-1&&d>=t0&&d<=t1)S.push({r,i,d})});
  return S.sort((a,b)=>a.d-b.d);
}
// 先搭指定的一班車，再找最早到各站的走法
function scan(L,n,from,seed){
  const A=[new Float64Array(n).fill(1e9)],P=[[]];
  {const s=seed.r.t.s;for(let k=seed.i+1;k<s.length;k++){const a=s[k][1]+seed.r.o;if(a<A[0][s[k][0]]){A[0][s[k][0]]=a;P[0][s[k][0]]=[seed.r,seed.i,k]}}}
  for(let g=1;g<LEGS;g++){
    const prev=A[g-1],cur=prev.slice(),par=[];let hit=false;
    for(const r of L){
      const s=r.t.s;let on=-1;
      for(let k=0;k<s.length;k++){
        const i=s[k][0];
        if(on>=0){const a=s[k][1]+r.o;if(a<cur[i]&&i!==from){cur[i]=a;par[i]=[r,on,k];hit=true}}
        if(prev[i]<1e9&&prev[i]+XFER<=s[k][2]+r.o&&on<0)on=k;
      }
    }
    A.push(cur);P.push(par);if(!hit)break;
  }
  return{A,P};
}
function trace(P,g,to){
  const legs=[];let at=to;
  while(g>=0){const p=P[g][at];if(!p){g--;continue}
    const[r,i,k]=p,s=r.t.s;legs.unshift({no:r.t.no,ty:r.t.ty,a:s[i][0],b:s[k][0],dep:s[i][2]+r.o,arr:s[k][1]+r.o});at=s[i][0];g--}
  return legs;
}
function best(L,n,from,to,seed){
  const{A,P}=scan(L,n,from,seed),end=A[A.length-1][to];if(end>=1e9)return null;
  // 多轉一次車至少要省 15 分鐘才值得
  let g=0,score=1e9;A.forEach((a,k)=>{const v=a[to]+k*15;if(v<score){score=v;g=k}});
  const legs=trace(P,g,to);
  return{legs,dep:legs[0].dep,arr:A[g][to]};
}
function plans(all,n,from,to,t,want=3){
  const L=within(all,t,t+1500),S=seedsOf(L,from,t,t+1440);let C=[];const N=[]; // N：要在半路等 200 分鐘以上的走法，沒別的選擇才用
  const prune=c=>c.filter((x,i)=>!c.some((y,j)=>j!==i&&y.dep>=x.dep&&y.arr<=x.arr&&y.legs.length<=x.legs.length&&(y.dep>x.dep||y.arr<x.arr||y.legs.length<x.legs.length||j<i)));
  for(const s of S){
    const ok=prune(C);if(ok.length>=want+1&&s.d>ok[want-1].dep+60)break;
    const b=best(L,n,from,to,s);if(b)(b.legs.some((l,k)=>k&&l.dep-b.legs[k-1].arr>200)?N:C).push(b);
  }
  return prune(C.length?C:N).slice(0,want);
}
// 早上 6 點到中午出發，到每一站最快要多久
function fastest(all,n,from){
  const L=within(all,360,1440),D=new Float64Array(n).fill(1e9);
  for(const s of seedsOf(L,from,360,720)){const{A}=scan(L,n,from,s),a=A[A.length-1];for(let i=0;i<n;i++)if(a[i]-s.d<D[i])D[i]=a[i]-s.d}
  D[from]=0;return D;
}
// 當天最晚可以從 a 出發、午夜前回到 b 的車
function lastBack(all,n,a,b,t0,midnight){
  const L=within(all,t0,midnight),S=seedsOf(L,a,t0,midnight);
  for(let k=S.length-1;k>=0;k--){const p=best(L,n,a,b,S[k]);if(p&&p.arr<=midnight)return p}
  return null;
}
if(typeof module!=='undefined')module.exports={decode,runs,plans,fastest,lastBack};
