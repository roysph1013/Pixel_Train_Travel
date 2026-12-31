// 車站小檔案：全部由站點座標和 2026 年 10 月時刻表算出來，不是編的
function stationFacts(i,T,from){
  const x=ST[i],n=x[0],out=[],live=ST.map((s,k)=>k).filter(k=>ST[k][10]),km=(a,b)=>Math.hypot((ST[a][9]-ST[b][9])*101.8,(ST[a][8]-ST[b][8])*110.9),ck=m=>String(Math.floor(m/60)%24).padStart(2,0)+':'+String(m%60).padStart(2,0);
  // 站名
  for(const c of new Set(n)){const L=live.filter(k=>k!==i&&ST[k][0].includes(c)).map(k=>ST[k][0]);if(L.length>=1&&L.length<=7&&!'新大南北東西中'.includes(c)){out.push(`站名裡也有「${c}」的車站，還有${L.join('、')}。`);break}}
  if(n.length===4)out.push(`站名有四個字，全臺鐵只有 ${live.filter(k=>ST[k][0].length===4).length} 站這麼長。`);
  // 位置
  for(const[t,f]of[['北',k=>-ST[k][8]],['南',k=>ST[k][8]],['東',k=>-ST[k][9]],['西',k=>ST[k][9]]]){const r=[...live].sort((a,b)=>f(a)-f(b)).indexOf(i)+1;if(r<=10){out.push(r===1?`這裡是全臺鐵最${t}邊的車站！`:`從最${t}邊數過來，這裡排第 ${r}。`);break}}
  const co=live.filter(k=>ST[k][2]===x[2]);out.push(co.length===1?`${x[2]}只有這一個臺鐵站。`:`${x[2]}一共有 ${co.length} 個臺鐵站，這裡停靠的班次排第 ${co.sort((a,b)=>ST[b][10]-ST[a][10]).indexOf(i)+1}。`);
  const nb=ED.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]).sort((a,b)=>km(i,a)-km(i,b));
  if(nb.length){const d=km(i,nb[0]);out.push(d<1.6?`隔壁的${ST[nb[0]][0]}站，直線距離只有大約 ${Math.round(d*10)*100} 公尺，用走的也行。`:nb.length>1&&km(i,nb.at(-1))>7?`下一站${ST[nb.at(-1)][0]}好遠，直線距離就有大約 ${Math.round(km(i,nb.at(-1)))} 公里。`:`離這裡最近的車站是${ST[nb[0]][0]}，直線距離大約 ${d.toFixed(1)} 公里。`)}
  if(nb.length===1)out.push('鐵軌到這裡就沒有了，這裡是終點站。');if(nb.length>=3)out.push(`鐵路在這裡分成 ${nb.length} 個方向：${nb.map(k=>ST[k][0]).join('、')}。`);
  if(T){
    const V=T.filter(t=>t.s.some(s=>s[0]===i)),rk=[...live].sort((a,b)=>ST[b][10]-ST[a][10]).indexOf(i)+1;
    out.push(rk<=20?`一天大約有 ${x[10]} 班車停靠，是全臺鐵第 ${rk} 忙的車站。`:rk>=211?`一天大約只有 ${x[10]} 班車停靠，全臺鐵倒數第 ${241-rk}，很適合發呆。`:`一天大約有 ${x[10]} 班車停靠，在 240 站裡排第 ${rk}。`);
    const K=new Set(V.map(t=>t.ty));out.push([...K].every(k=>k<2)?'快車都不停這裡，只有區間車和區間快會溫柔地停下來。':K.has(2)&&K.has(3)?'普悠瑪和新的自強號都會停這裡，是個受重視的車站。':'除了區間車，也有自強號或莒光號會停這裡。');
    const dow=new Date().getDay(),day=V.filter(t=>t.mk>>dow&1).map(t=>{const k=t.s.findIndex(s=>s[0]===i);return{d:t.s[k][2],to:t.s.at(-1)[0],last:k===t.s.length-1}}).filter(t=>!t.last&&t.d>=180&&t.d<1560).sort((a,b)=>a.d-b.d);
    if(day.length>1)out.push(`時刻表上，今天的第一班車是 ${ck(day[0].d)} 往${ST[day[0].to][0]}，最後一班是 ${ck(day.at(-1).d)} 往${ST[day.at(-1).to][0]}。`);
    const R=new Map();for(const t of V){const k=t.s.findIndex(s=>s[0]===i);for(let q=k+1;q<t.s.length;q++){const m=t.s[q][1]-t.s[k][2];if(!R.has(t.s[q][0])||R.get(t.s[q][0])>m)R.set(t.s[q][0],m)}}R.delete(i);
    if(R.size){const[fk,fm]=[...R].sort((a,b)=>b[1]-a[1])[0];out.push(`不用換車，從這裡可以直接坐到 ${R.size} 個車站。`,`一路不換車，最久可以坐到${ST[fk][0]}，要 ${Math.floor(fm/60)?Math.floor(fm/60)+' 小時 ':''}${fm%60?fm%60+' 分':''}。`)}
    const born=V.filter(t=>t.s[0][0]===i&&t.mk>>dow&1).length;if(born>=3&&nb.length>1)out.push(`今天有 ${born} 班車從這裡發車，司機都在這裡集合。`);
  }
  if(from!==i&&from>=0)out.push(`從${ST[from][0]}到這裡，直線距離大約 ${Math.round(km(from,i))} 公里。`);
  out.push(`它在臺鐵的代號是 ${x[11]}。`);
  return out;
}
