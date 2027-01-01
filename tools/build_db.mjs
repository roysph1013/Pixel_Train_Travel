// 車站資料庫：把 st.js、places.js、stories.js、data/notes.txt 合成一份，給以後直接取用。
// 用法：node tools/build_db.mjs（add_stories.py 會自動呼叫）。產生 data/stations-db.json 和 data/station-stories.csv，兩個都不要手改。
import fs from 'fs';import vm from 'vm';import path from 'path';import{fileURLToPath}from'url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const{ST,PLACE,STORY}=vm.runInNewContext(['st.js','places.js','stories.js'].map(rd).join('\n')+'\n;({ST,PLACE,STORY})');
const ok=new Set(ST.filter(s=>s[10]).map(s=>s[0])),notes={};let at='';
for(const l of rd('data/notes.txt').split('\n')){const t=l.trim();if(!t||t.startsWith('//'))continue;
  if(t[0]==='#'){at=t.slice(1).trim();if(!ok.has(at))throw Error('備用資料的站名不對：'+at);notes[at]??=[];continue}
  const[a,u,x]=t.split('|');if(!at||!a||!/^https?:\/\//.test(u||'')||x!==undefined)throw Error(`備用資料格式不對（${at}）：`+t.slice(0,40));notes[at].push({內容:a,來源:encodeURI(decodeURI(u))})}
const db=ST.filter(s=>s[10]).map(s=>({站名:s[0],英文:s[1],縣市:s[2],鄉鎮:s[3],地區:['北部','中部','南部','東部'][s[4]],車站代碼:s[11],緯度:s[8],經度:s[9],每日班次:s[10],介紹:PLACE[s[0]].line,
  故事狀態:STORY[s[0]]?'已完成':'還沒寫',故事:(STORY[s[0]]||[]).map(q=>({類別:q.k,內容:q.t,來源:q.u||''})),備用資料:notes[s[0]]||[]}));
fs.writeFileSync(path.join(root,'data/stations-db.json'),JSON.stringify(db,null,1)+'\n');
const q=v=>`"${String(v).replace(/"/g,'""')}"`,rows=[['站名','縣市','鄉鎮','類別','內容','來源']];
for(const s of db){const b=[s.站名,s.縣市,s.鄉鎮];rows.push([...b,'介紹',s.介紹,'']);for(const x of s.故事)rows.push([...b,x.類別,x.內容,x.來源]);for(const x of s.備用資料)rows.push([...b,'備用資料',x.內容,x.來源])}
fs.writeFileSync(path.join(root,'data/station-stories.csv'),'\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')+'\r\n');
console.log(`資料庫：${db.length} 站，故事 ${db.reduce((a,s)=>a+s.故事.length,0)} 則，備用資料 ${db.reduce((a,s)=>a+s.備用資料.length,0)} 筆`);
