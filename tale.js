// 車站故事本：蓋過章的車站，在收集冊的紀念卡打開來慢慢看。兩個版本共用。
ART.book=['.kkkkkkkkkk.','kbbbbbbbbbbk','kbwwwwwwwwbk','kbwddddddwbk','kbwwwwwwwwbk','kbwdddddwwbk','kbwwwwwwwwbk','kbbbbbbbbbbk','kwwwwwwwwwwk','.kkkkkkkkkk.'];
document.head.insertAdjacentHTML('beforeend',`<style>
#tale{border:0;padding:4px;background:none;color:var(--ink);width:min(100% - 16px,440px);margin:auto;max-height:94svh;overflow:auto}#tale::backdrop{background:#0b1a1eaa}#tale:focus{outline:0}
#tlb{padding:16px 18px 18px;touch-action:pan-y}#tlb .ahd h2{flex:1}#tlx{width:44px;height:44px;border:0;background:none;font-size:28px;cursor:pointer;margin-right:-8px}
#tlk{display:flex;justify-content:space-between;gap:12px;min-height:44px;align-items:center;font:16px var(--px);color:var(--acc)}#tlk a{min-height:44px;display:flex;align-items:center;color:var(--ink);font-size:15px}
#tlt{min-height:154px;padding:16px;background:var(--sel);font:20px/1.75 var(--px)}
#tlf{display:grid;grid-template-columns:72px 1fr 72px;gap:12px;align-items:center;margin-top:16px;text-align:center;font:16px var(--px)}#tlf .pb{margin:3px;min-height:50px;padding:0;display:grid;place-items:center}#tlf i{width:12px;height:16px;background:var(--ink);clip-path:polygon(0 0,33% 0,33% 25%,67% 25%,67% 38%,100% 38%,100% 62%,67% 62%,67% 75%,33% 75%,33% 100%,0 100%)}#tlp i{transform:scaleX(-1)}
#ctale{display:flex;align-items:center;justify-content:center;gap:12px;width:calc(100% - 6px);margin:16px 3px 3px;padding:0 4px;font-size:clamp(16px,5vw,18px);white-space:nowrap}#ctl0{margin-top:12px}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<dialog id="tale" aria-label="車站故事本" tabindex="-1" autofocus><div class="box" id="tlb"><div class="ahd"><h2 id="tlh"></h2><button id="tlx" type="button" aria-label="關閉">×</button></div><div id="tlk"><span id="tlc"></span><a id="tls" target="_blank" rel="noopener">來源</a></div><p id="tlt" aria-live="polite"></p><div id="tlf"><button id="tlp" class="box pb" type="button" aria-label="上一則"><i></i></button><span id="tln"></span><button id="tlq" class="box pb" type="button" aria-label="下一則"><i></i></button></div></div></dialog>`);
document.querySelector('#card .row2').insertAdjacentHTML('beforebegin','<button id="ctale" class="pb go2b" type="button"></button><p id="ctl0" class="soft"></p>');
// x：{$,ix,extra(n)→自己找到的故事,facts(i)→小檔案}
function Tale(x){
  const{$}=x;let L=[],k=0,n='';
  const list=n=>{const i=x.ix(n),s=STORY[n]||x.extra(n).map(q=>({t:q.t,u:q.u,k:'車站故事'}));return[{t:PLACE[n].line,k:'這一站'},...s,...x.facts(i).map(t=>({t,k:'車站小檔案'}))]};
  function draw(){const p=L[k],a=$('tls');$('tlt').textContent=p.t;$('tlc').textContent=p.k;a.hidden=!/^https?:\/\//.test(p.u||'');if(!a.hidden)a.href=p.u;$('tln').textContent=`${k+1} / ${L.length}`}
  const go=d=>{k=(k+d+L.length)%L.length;draw()};
  $('tlp').onclick=()=>go(-1);$('tlq').onclick=()=>go(1);$('tlx').onclick=()=>$('tale').close();$('tale').addEventListener('click',e=>{if(e.target===$('tale'))$('tale').close()});
  $('tale').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();Sound.fx('move');go(d)}});
  let sx=0,sy=0;$('tlb').addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});$('tlb').addEventListener('touchend',e=>{const a=e.changedTouches[0].clientX-sx,b=e.changedTouches[0].clientY-sy;if(Math.abs(a)>45&&Math.abs(a)>Math.abs(b)*1.5){Sound.fx('move');go(a<0?1:-1)}},{passive:true});
  $('ctale').onclick=()=>{L=list(n);k=0;$('tlh').textContent=n+'的故事';draw();$('tale').showModal();$('tale').scrollTop=0};
  // 紀念卡打開時叫一次：蓋過章才有故事本
  return(name,done)=>{n=name;$('ctale').hidden=!done;$('ctl0').hidden=done;if(done)$('ctale').replaceChildren(icon('book',2),`看車站故事（${list(n).length} 則）`);else $('ctl0').textContent='真的去過、蓋了章，這裡會多一本車站故事。'};
}
