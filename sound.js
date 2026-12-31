// 原創晶片音樂與音效，全部即時合成
const Sound=(()=>{
  let C=null,out,mus,sfx,amb,echo,rum,rumPan,noise,muted=false,cur=null,want=null,ambOn=[],blipT=0,clackT=0,waves={};
  const hz=m=>440*2**((m-69)/12);
  const DEG={p:-3,q:-2,r:-1};'1234567abcdefg'.split('').forEach((c,i)=>DEG[c]=i);
  function parse(mel){return mel.split('|').map(b=>{const o=[];[...b.replace(/ /g,'-')].forEach((c,i)=>{if(c in DEG)o.push([i,1,DEG[c]]);else if(c==='-'&&o.length)o[o.length-1][1]++});return o})}
  function compose(id,seed){
    const[sc,bpm,lead,comp,bass,drum,sw,ca,ma,cb,mb,st=8]=TUNES[id],A=parse(ma).map((n,i)=>[n,+ca[i]-1]),B=parse(mb).map((n,i)=>[n,+cb[i]-1]),k=seed%997;
    const fixed=id==='map'||id==='ride';
    return{id,sc:SCALE[sc],st,lead,comp,bass,drum,sw,key:60+(fixed?0:[0,2,-2,3,-4,5,-5,1,-1][k%9]),sp:30/(bpm*(fixed?1:.94+(k%13)/100)),bars:[...A,...A.map(([n,c],i)=>[n,c,1]),...B,...A.map(([n,c])=>[n,c,2])],vol:1};
  }
  const wave=d=>waves[d]??=(()=>{const n=24,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*d);return C.createPeriodicWave(re,im)})();
  function note(dst,f,t,len,vol,duty,o={}){
    const s=C.createOscillator(),g=C.createGain();if(duty)s.setPeriodicWave(wave(duty));else s.type=o.type||'triangle';
    s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+len);
    if(o.vib&&len>.3){const l=C.createOscillator(),lg=C.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.008,t+.35);l.connect(lg).connect(s.frequency);l.start(t);l.stop(t+len+.1)}
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.setTargetAtTime(vol*(o.sus??.55),t+.01,.09);g.gain.setTargetAtTime(0,t+len*.88,.03);
    s.connect(g).connect(dst);s.start(t);s.stop(t+len+.25);
  }
  function hiss(dst,t,len,vol,f,type='highpass',q=.7,to){const s=C.createBufferSource(),g=C.createGain(),b=C.createBiquadFilter();s.buffer=noise;b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+len);b.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(g).connect(dst);s.start(t,Math.random());s.stop(t+len+.02)}
  // 樂器：每種音色的起音、泛音和衰減都不同
  function tone(dst,f,t,len,vol,parts,env){const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+env.a);if(env.d)g.gain.setTargetAtTime(vol*(env.s||0),t+env.a,env.d);g.gain.setTargetAtTime(0,t+Math.max(len,env.a+.02),env.r||.05);g.connect(dst);
    const end=t+len+(env.r||.05)*6;for(const[m,v,type,det]of parts){const o=C.createOscillator(),q=C.createGain();if(typeof type==='number')o.setPeriodicWave(wave(type));else o.type=type;o.frequency.value=f*m;o.detune.value=det||0;q.gain.value=v;if(env.v&&len>.25){const l=C.createOscillator(),lg=C.createGain();l.frequency.value=env.v[0];lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(env.v[1],t+.3);l.connect(lg).connect(o.detune);l.start(t);l.stop(end)}o.connect(q).connect(g);o.start(t);o.stop(end)}return g}
  const INS={
    pulse:(d,f,t,l,v)=>tone(d,f,t,l*.92,v*.9,[[1,1,.25]],{a:.006,d:.12,s:.6,v:[5.5,14]}),
    square:(d,f,t,l,v)=>tone(d,f,t,l*.7,v*.75,[[1,1,.5],[2,.25,.25]],{a:.004,d:.08,s:.7}),
    flute:(d,f,t,l,v)=>{tone(d,f,t,l*.97,v*1.5,[[1,1,'sine'],[2,.16,'sine'],[3,.05,'sine']],{a:.07,d:.3,s:.85,r:.09,v:[5,18]});hiss(d,t,.12,v*.16,f*2,'bandpass',3)},
    whistle:(d,f,t,l,v)=>tone(d,f*2,t,l*.95,v*.8,[[1,1,'sine']],{a:.04,d:.3,s:.9,r:.06,v:[6.5,32]}),
    box:(d,f,t,l,v)=>tone(d,f*2,t,.05,v*1.1,[[1,1,'sine'],[4,.22,'sine'],[6.2,.1,'sine']],{a:.002,r:.28}),
    marimba:(d,f,t,l,v)=>tone(d,f,t,.02,v*2.2,[[1,1,'sine'],[3.95,.28,'sine'],[9.2,.06,'sine']],{a:.002,r:.11}),
    pluck:(d,f,t,l,v)=>{const b=C.createBiquadFilter();b.type='lowpass';b.Q.value=2;b.frequency.setValueAtTime(Math.min(9000,f*9),t);b.frequency.exponentialRampToValueAtTime(f*1.4,t+.32);b.connect(d);tone(b,f,t,.03,v*1.5,[[1,1,'sawtooth'],[1,.6,'sawtooth',7]],{a:.003,r:.2})},
    koto:(d,f,t,l,v)=>{const b=C.createBiquadFilter();b.type='lowpass';b.frequency.setValueAtTime(f*12,t);b.frequency.exponentialRampToValueAtTime(f*1.2,t+.7);b.connect(d);const g=tone(b,f,t,.05,v*1.7,[[1,1,.125],[2,.3,'triangle']],{a:.002,r:.42})},
    accordion:(d,f,t,l,v)=>tone(d,f,t,l*.9,v*.62,[[1,.6,'sawtooth',-9],[1,.6,'sawtooth',9],[2,.35,.5]],{a:.045,d:.2,s:.85,r:.05,v:[4.8,9]}),
    organ:(d,f,t,l,v)=>tone(d,f,t,l*.85,v*.75,[[.5,.6,'sine'],[1,1,'sine'],[2,.55,'sine'],[3,.4,'sine'],[4,.2,'sine']],{a:.008,s:1,d:.1,r:.03,v:[6.8,12]}),
    epiano:(d,f,t,l,v)=>tone(d,f,t,l*.8,v*1.35,[[1,1,'sine'],[2,.3,'sine'],[7,.08,'sine']],{a:.004,d:.45,s:.25,r:.16}),
    tack:(d,f,t,l,v)=>tone(d,f,t,.06,v*1.1,[[1,1,'triangle',-6],[1,.7,'square',8],[2,.3,.25]],{a:.002,r:.13}),
    reed:(d,f,t,l,v)=>tone(d,f,t,l*.93,v*.75,[[1,.7,.125],[2,.5,'sawtooth'],[3,.22,'square']],{a:.012,d:.1,s:.9,r:.03,v:[7,34]}),
  };
  const kick=(d,t,v=1)=>note(d,150,t,.1,.24*v,0,{to:42,type:'sine'}),snare=(d,t,v=1)=>{hiss(d,t,.11,.11*v,1700,'bandpass',.6);note(d,190,t,.05,.06*v,0,{to:120})},hat=(d,t,v=1,l=.035)=>hiss(d,t,l,.045*v,7500),tick=(d,t,f,v=1)=>tone(d,f,t,.01,.1*v,[[1,1,'sine']],{a:.001,r:.02}),tom=(d,t,f,v=1)=>note(d,f,t,.16,.22*v,0,{to:f*.55,type:'sine'});
  function bar(x,i,t0){
    const S=x.s,[n,ch,rep]=S.bars[i],{st,sp,key,sc}=S,g=x.g,P=d=>{const o=Math.floor(d/7);return key+sc[d-o*7]+o*12},at=k=>t0+(k+(S.sw&&k%2?.32:0))*sp,L=INS[S.lead],nv=S.night?.55:1;
    for(const[p,l,d]of n){const oct=rep===2&&['box','flute','pluck','epiano'].includes(S.lead)?0:0;L(g,hz(P(d+7+oct)),at(p),l*sp,.115);if(rep)INS[S.lead==='box'?'epiano':'box'](g,hz(P(d+(rep===1?5:2))),at(p),l*sp,.03)}
    if(!x.off)for(const[p,l,d]of n)if(p%4===0)tone(echo,hz(P(d+7)),at(p),l*sp*.5,.03,[[1,1,'triangle']],{a:.01});
    const c=[ch,ch+2,ch+4].map(d=>P(d>6?d-7:d)),c7=P(ch+6-(ch>0?7:0)),B=P(ch)-24+(P(ch)-24<34?12:0),bs=(k,m,l,v=.18)=>note(g,hz(m),at(k),l*sp,v,0),blk=(k,l,v,ins,q=c)=>q.forEach(m=>INS[ins](g,hz(m),at(k),l*sp,v));
    ({arp(){for(let k=0;k<st;k++)k%2&&INS.pulse(g,hz(c[(k>>1)%3]),at(k),sp*.7,.032)},
      ost(){[0,2,1,2,0,2,1,2].forEach((q,k)=>INS.square(g,hz(c[q]-(q?0:0)),at(k),sp*.5,.034))},
      harp(){for(let k=0;k<st;k++)INS.koto(g,hz([c[0]-12,c[1]-12,c[2]-12,c[0],c[1],c[2],c[1],c[0]][k%8]),at(k),sp,.03)},
      roll(){for(let k=0;k<st;k++)INS.pluck(g,hz([c[0],c[2],c[1]+12,c[2],c[1],c[2]][k%6]-12),at(k),sp,.045)},
      pad(){[...c,c7].forEach(m=>tone(g,hz(m),t0,st*sp*.96,.02,[[1,1,'triangle'],[1,.6,'sawtooth',8]],{a:.25,s:1,d:.3,r:.25}))},
      jazz(){blk(1,1.5,.03,'epiano',[...c,c7]);blk(5,2.4,.026,'epiano',[...c,c7])},
      waltz(){for(const k of[2,4])blk(k,1.1,.028,S.lead==='accordion'?'accordion':'epiano')},
      bossa(){for(const k of[0,3,6])blk(k,1.2,.034,'epiano',[...c,c7])},
      strum(){for(const k of[2,6])c.forEach((m,q)=>INS.pluck(g,hz(m),at(k)+q*.018,sp,.035))},
      stride(){for(const k of[2,6])blk(k,.8,.034,S.lead==='tack'?'tack':'pluck')},
      gallop(){for(let k=0;k<8;k++)if(k%4!==1)INS.pluck(g,hz(c[k%3]-12),at(k),sp,.05)},
      stab(){for(const k of[1,3,6])blk(k,.6,.026,'square',[...c,c7])},
      swing(){for(const k of[2,3,6])blk(k,k===3?.4:.7,.026,'organ',[...c,c7])},
      funk(){for(const[k,l]of[[2,.4],[3,.4],[6,.8]])blk(k,l,.028,'pulse',[...c,c7])},
      tango(){for(const k of[0,2,4,6])blk(k,.55,k?.03:.045,'accordion')},
      drone(){tone(g,hz(key-12),t0,st*sp,.03,[[1,1,'sawtooth'],[1.5,.7,'sawtooth',5]],{a:.03,s:1,d:.2});}})[S.comp]?.();
    ({walk(){[0,2,4,2].forEach((d,j)=>j*2<st&&bs(j*2,B+(P(ch+d)-P(ch)),1.7,.16))},long(){bs(0,B,st*.95,.17)},drive(){for(let k=0;k<st;k+=1)bs(k,B+(k%4===3?7:0),.6,.13)},
      octave(){for(let k=0;k<8;k++)bs(k,B+(k%2?12:0),.7,.14)},oompah(){bs(0,B,1.2);bs(4,B+(P(ch+4)-P(ch))-12<30?B+7:B-5,1.2)},oompah6(){bs(0,B,1.6);bs(3,B+7,1.4,.13)},waltz(){bs(0,B,1.8,.19)},
      bossa(){bs(0,B,2.6);bs(3,B+7,.9,.12);bs(4,B+7,2.6);bs(7,B,.9,.12)},synco(){bs(0,B,2.6);bs(3,B+12,.8,.1);bs(5,B+7,1.3,.13)},tango(){bs(0,B,2.6,.2);bs(3,B,.8,.13);bs(4,B+7,1.6);bs(6,B+12,1.6,.12)},
      funk(){for(const[k,m]of[[0,0],[1,0],[3,12],[5,7],[6,10],[7,12]])bs(k,B+m,.5,.18)},drone(){bs(0,key-24+(key<58?12:0),st*.98,.15)},fifth(){bs(0,B,1.8);bs(4,B+7,1.8,.13)}})[S.bass]?.();
    const K=(k,v)=>kick(g,at(k),(v||1)*nv),N=(k,v)=>snare(g,at(k),(v||1)*nv),H=(k,v,l)=>hat(g,at(k),(v||1)*nv,l);
    ({pop(){K(0);K(5,.7);N(2);N(6);for(let k=0;k<8;k++)H(k,k%2?.6:1)},disco(){for(let k=0;k<8;k+=2){K(k);H(k+1,1.5,.09)}N(2);N(6)},train(){for(let k=0;k<8;k++){N(k,k%4===3||k%4===0?.8:.35)}K(0);K(4)},
      wave(){hiss(g,t0,st*sp*.9,.035,500,'bandpass',.6,1600)},bossa(){for(let k=0;k<8;k++)H(k,.5);for(const k of i%2?[2,4]:[0,3,6])tick(g,at(k),1900,.9*nv);K(0,.7);K(3,.4);K(4,.7);K(7,.4)},
      tom(){tom(g,at(0),120,nv);tom(g,at(3),165,.6*nv);if(i%4===3)[4,5].forEach(k=>tom(g,at(k),190,.7*nv))},hike(){K(0,.8);K(4,.8);for(const k of[2,6])N(k,.55);for(const k of[1,3,5,7])tick(g,at(k),2600,.35*nv)},
      brush(){hiss(g,at(2),.16,.035*nv,3000,'bandpass',.5);hiss(g,at(4),.16,.035*nv,3000,'bandpass',.5);if(st===8)hiss(g,at(6),.16,.03*nv,3000,'bandpass',.5)},swing(){for(const k of[0,2,3,4,6,7])H(k,k%4===2?1.2:.7,.06);N(2,.35);N(6,.35);K(0,.5);K(4,.5)},
      shake(){for(let k=0;k<8;k++)hiss(g,at(k),.05,(k%2?.02:.045)*nv,5200,'bandpass',1.2);tick(g,at(3),880,.6*nv);tick(g,at(6),1175,.5*nv)},wood(){if(i%2===0)tick(g,at(0),720,1.1*nv);if(i%4===3){tick(g,at(6),720,.6*nv);tick(g,at(7),720,.8*nv)}},
      rim(){for(const k of[0,3,4,6])tick(g,at(k),1500,(k?.6:1)*nv);if(i%2)N(7,.3)},taiko(){tom(g,at(0),105,1.3*nv);tom(g,at(3),105,.7*nv);tom(g,at(4),105,1.1*nv);tom(g,at(6),150,.8*nv);tom(g,at(7),150,.6*nv);tone(g,2100,at(2),.02,.02*nv,[[1,1,'square'],[1.48,.8,'square']],{a:.001,r:.12});tone(g,2100,at(6),.02,.02*nv,[[1,1,'square'],[1.48,.8,'square']],{a:.001,r:.12})},
      funk(){K(0);K(3,.8);K(5,.6);N(2);N(6);for(let k=0;k<8;k++)H(k,k%2?1:.5);H(7,1.3,.1)}})[S.drum]?.();
  }
  function play(mood,seed,night){
    want=[mood,seed,night];const id=mood+seed+!!night;if(!C||cur&&cur.id===id)return;
    const t=C.currentTime;if(cur){cur.g.gain.cancelScheduledValues(t);cur.g.gain.setTargetAtTime(0,t,.18);const o=cur.g;setTimeout(()=>o.disconnect(),1500)}
    const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(TUNE_VOL[mood],t+.5);g.connect(mus);
    const s=compose(mood,seed);if(night){s.sp*=1.07;s.night=true} // 夜晚只放慢一點、鼓聲收小，保留每首的個性
    cur={id,g,s,i:0,t:t+.25};pump();
  }
  function pump(){if(!C||!cur||C.state!=='running')return;if(cur.t<C.currentTime-.2)cur.t=C.currentTime+.05;while(cur.t<C.currentTime+.6){bar(cur,cur.i,cur.t);cur.t+=cur.s.st*cur.s.sp;cur.i=(cur.i+1)%cur.s.bars.length}}
  function init(ctx){
    C=ctx;noise=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const cp=C.createDynamicsCompressor();cp.threshold.value=-14;out=C.createGain();out.gain.value=muted?0:.9;out.connect(cp).connect(C.destination);
    const lp=C.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;lp.connect(out);
    mus=C.createGain();mus.gain.value=.95;mus.connect(lp);sfx=C.createGain();sfx.gain.value=1;sfx.connect(lp);amb=C.createGain();amb.gain.value=.5;amb.connect(out);
    echo=C.createGain();const dl=C.createDelay(1),fb=C.createGain();dl.delayTime.value=.27;fb.gain.value=.35;echo.connect(dl);dl.connect(fb).connect(dl);dl.connect(mus);
    const s=C.createBufferSource(),b=C.createBiquadFilter();s.buffer=noise;s.loop=true;b.type='lowpass';b.frequency.value=170;rum=C.createGain();rum.gain.value=0;rumPan=C.createStereoPanner();s.connect(b).connect(rum).connect(rumPan).connect(sfx);s.start();
  }
  // 環境聲
  let ambId='',ambTimer=0;
  function ambience(p,night){
    const id=p?p.bg+p.air+p.fg+night:'';if(id===ambId||!C)return;ambId=id;clearInterval(ambTimer);
    const t=C.currentTime;ambOn.forEach(n=>{n.g.gain.cancelScheduledValues(t);n.g.gain.setTargetAtTime(0,t,.3);n.s.stop(t+2)});ambOn=[];if(!p)return;
    const bed=(f,v,rate,depth)=>{const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain(),l=C.createOscillator(),lg=C.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=.5;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+1);l.frequency.value=rate;lg.gain.value=depth;l.connect(lg).connect(g.gain);s.connect(b).connect(g).connect(amb);s.start();l.start();ambOn.push({s,g})};
    if(['sea','gorge','harbor'].includes(p.bg))bed(520,.11,.13,.08);if(p.bg==='river'||p.mark==='falls')bed(1400,.05,.5,.012);if(p.fg==='stall')bed(700,.05,1.7,.02);if(p.fg==='onsen')bed(900,.04,.8,.015);
    const calls=[];if(p.air==='gull'&&!night)calls.push(gull);if(night||p.air==='fly')calls.push(cricket);else if(['mount','field','river'].includes(p.bg)||p.air==='leaf')calls.push(bird);if(p.fg==='cows')calls.push(cow);if(p.fg==='cats')calls.push(cat);if(p.mark==='temple'||p.mark==='pagoda')calls.push(bell);if(p.fg==='horse')calls.push(hoof);
    if(calls.length)ambTimer=setInterval(()=>{if(C.state==='running'&&!document.hidden&&Math.random()<.6)calls[Math.random()*calls.length|0](.5)},2300);
  }
  const T=()=>C.currentTime+.01;
  const bird=(v=1)=>{const f=2300+Math.random()*900;for(let k=0;k<3;k++)note(sfx,f*(1+k*.06),T()+k*.09,.06,.05*v,0,{to:f*1.25,type:'sine'})};
  const cricket=(v=1)=>{for(let k=0;k<6;k++)note(sfx,3900,T()+k*.055,.03,.028*v,0,{type:'sine'})};
  const gull=(v=1)=>{for(let k=0;k<3;k++)note(sfx,1500,T()+k*.24,.2,.045*v,0,{to:950,type:'triangle'})};
  const cow=(v=1)=>note(sfx,175,T(),.85,.12*v,.25,{to:120,sus:.9});
  const cat=(v=1)=>{note(sfx,620,T(),.14,.07*v,.25,{to:980,sus:1});note(sfx,980,T()+.13,.26,.07*v,.25,{to:560,sus:.8})};
  const bell=(v=1)=>{note(sfx,392,T(),1.6,.10*v,0,{type:'sine',sus:.5});note(sfx,1053,T(),.9,.03*v,0,{type:'sine'})};
  const hoof=(v=1)=>{for(let k=0;k<4;k++)hiss(sfx,T()+k*.16,.05,.16*v,900,'bandpass',4)};
  const horn=(v=1,at=0)=>{for(const[t,l]of[[0,.16],[.24,.55]])for(const f of[349,440,523])note(sfx,f,T()+at+t,l,.05*v,.5,{sus:.9})};
  const clack=(v,p=0)=>{const pan=C.createStereoPanner();pan.pan.value=Math.max(-1,Math.min(1,p));pan.connect(sfx);for(const t of[0,.11]){hiss(pan,T()+t,.07,.34*v,420,'bandpass',1.2);note(pan,95,T()+t,.07,.22*v,0,{to:50,type:'sine'})}setTimeout(()=>pan.disconnect(),900)};
  const FX={
    move(){note(sfx,880,T(),.045,.08,.25)},ok(){note(sfx,659,T(),.07,.09,.25);note(sfx,988,T()+.07,.14,.09,.25)},open(){[392,523,784].forEach((f,k)=>note(sfx,f,T()+k*.045,.06,.075,.25))},close(){[784,523,392].forEach((f,k)=>note(sfx,f,T()+k*.045,.06,.075,.25))},
    no(){note(sfx,196,T(),.12,.1,.25);note(sfx,165,T()+.12,.2,.1,.25)},blip(){const t=performance.now();if(t-blipT<60)return;blipT=t;note(sfx,560+Math.random()*50,T(),.028,.035,.5)},
    start(){[523,659,784,1047,1319].forEach((f,k)=>note(sfx,f,T()+k*.075,k>3?.4:.09,.09,.25))},arrive(){[[784,0],[988,.16],[880,.32],[1175,.5]].forEach(([f,t])=>{note(sfx,f,T()+t,.4,.10,0,{sus:.35});note(sfx,f*2,T()+t,.2,.02,0,{type:'sine'})});hiss(sfx,T()+.1,.9,.05,2500,'highpass',.7,900)},
    stamp(){note(sfx,120,T(),.16,.5,0,{to:45,type:'sine'});hiss(sfx,T(),.09,.4,700,'bandpass',.8);hiss(sfx,T()+.16,.05,.1,3000,'bandpass',1)},
    save(){[523,784,659,1047].forEach((f,k)=>note(sfx,f,T()+k*.08,.1,.08,.25))},horn,bird,gull,cow,cat,bell,hoof,
    train(v,pan){const t=C.currentTime,n=performance.now();rum.gain.cancelScheduledValues(t);rum.gain.setTargetAtTime(v*.9,t,.08);rum.gain.setTargetAtTime(0,t+.35,.12);rumPan.pan.setTargetAtTime(Math.max(-1,Math.min(1,pan)),t,.05);if(n-clackT>430&&v>.06){clackT=n;clack(v,pan)}},
    splash(){hiss(sfx,T(),.4,.15,900,'bandpass',.8,300)},fire(){for(let k=0;k<4;k++)hiss(sfx,T()+k*.07+Math.random()*.04,.03,.14,2600,'bandpass',2)},whoosh(){hiss(sfx,T(),.7,.12,300,'bandpass',1,1500)}};
  setInterval(pump,150);
  const wake=()=>{if(C&&C.state!=='running'&&!document.hidden)C.resume().then(pump).catch(()=>{})};
  document.addEventListener('visibilitychange',()=>{if(!C)return;document.hidden?C.suspend():wake()});
  return{unlock(){if(!C){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{init(new K())}catch{C=null;return}}wake();if(want)play(...want)},
    play,ambience,fx(n,...a){if(C&&C.state==='running'&&!muted)FX[n]?.(...a)},get on(){return!!C&&C.state==='running'},
    mute(v){muted=v;if(C)out.gain.setTargetAtTime(v?0:.9,C.currentTime,.05)},_test:{init,compose,bar}};
})();
