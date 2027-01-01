// 到站場景：依 places.js 的設定，組合背景、天色、地標、前景和會動的東西
const DAWN={...DAY,s1:'#b3c3dc',s2:'#e8cdd0',s3:'#fce3b9',m1:'#b5b3c4',m2:'#8d9f9f',sea:'#8fb3c0',sea2:'#f3d8b4',cloud:'#fdf0e2'};
const DUSK={...DAY,s1:'#7f86b0',s2:'#d99c98',s3:'#f6cd90',m1:'#9a869f',m2:'#6f6f85',sea:'#7a8dab',sea2:'#f2c08f',gd:'#83976b',gd2:'#71855d',tr:'#4d6c5c',tr2:'#688669',win:'#ffe09a',b1:'#a096ad',b2:'#8a829c',cloud:'#f3c9ae',wall:'#f3dcb4'};
Object.assign(ART,{
 cat:['k..k....','kkkk...k','kwkk...k','kkkkkkk.','.kkkkkk.','.k.kk.k.'],cat2:['o..o....','oooo..o.','okoo..o.','ooooooo.','.ooooww.','.o.oo.o.'],
 cow:['..............k.','.kkkkkkkkkkk.kkk','kkwwwkkwwwwwkwwk','k.wwkkkwwkwwwwkw','..wwwkwwkkkwwwdd','..wwwwwwwkwwwwd.','..wwwwwwwwwww...','..kk.kk..kk.kk..','..kk.kk..kk.kk..'],
 horse:['...........ee.','..........eeek','.........eeeee','eeeeeeeeeeee..','keeeeeeeeeee..','k.eeeeeeeee...','..ee.ee.ee....','..ee.ee.ee....','..kk.kk.kk....'],
 bike:['....rr....kk..','.....r...k....','.....rrrrr....','.kkk.r..rkkk..','k...kr.rk...k.','k.k.krr.k.k.k.','k...k...k...k.','.kkk.....kkk..'],
 gull:['w..w','.ww.'],gull2:['.ww.','w..w'],
});
function camp(cv,still){ // still：{w,ph} 只畫一張靜態圖，給收集冊用
  const g=cv.getContext('2d'),H=132,py=84;let i=-1,seen=false,W=0,base=null,mid=null,front=null,fb=0,talk=null,told=false,P=DAY,last=0,t0=0,an=[],fa=0,hop=0,pl=null,night=false,c=0,town=false;
  function build(){
    if(i<0)return;const px=2;W=still?still.w:Math.ceil(cv.parentElement.clientWidth/px);if(!W)return;
    cv.width=W;cv.height=H;cv.style.width=W*px+'px';cv.style.height=H*px+'px';pl=PLACE[ST[i][0]];
    const sky=still?.ph||phaseNow;night=sky==='n';P={d:DAY,a:DAWN,q:DUSK,n:NIGHT}[sky];town=pl.bg==='town'||pl.bg==='harbor';
    base=document.createElement('canvas');base.width=W;base.height=H;let b=base.getContext('2d');const r=rnd(hash(ST[i][0]));c=W>>1;an=[];
    const D=(x,y,col,w=1,h=1)=>{b.fillStyle=col;b.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},K='#33413f',G=(x,y,col,w=1,h=1)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
    const tri=(x,y,h,k,a,z)=>{for(let j=0;j<h;j++){const w=Math.round(j*k);D(x-w,y-h+j,a,w+1);D(x+1,y-h+j,z,w)}};
    const disc=(x,y,q,col,to=D)=>{for(let j=-q;j<=q;j++){const w=Math.round(Math.sqrt(q*q-j*j+q*.6));to(x-w,y+j,col,w*2+1)}};
    // 天空
    D(0,0,P.s1,W,28);D(0,28,P.s2,W,24);D(0,52,P.s3,W,40);for(const[y,q]of[[26,P.s2],[50,P.s3]])for(let x=0;x<W;x+=2){D(x,y,q);D(x+1,y+1,q)}
    if(night){for(let n=0;n<W/4;n++)D(r()*W,r()*46,r()<.3?'#fff3c4':'#9fb0d8');const x=W-38;disc(x,17,7,'#fff3c4');disc(x+4,14,6,P.s1);for(let n=0;n<4;n++){const x=r()*W,y=r()*30,o=r()*9;an.push((t,f)=>(f+o)%14<2&&(G(x-1,y,'#fff',3),G(x,y-1,'#fff',1,3)))}}
    else{const low=sky!=='d',x=low?W*.27:W-36;if(!(pl.mark==='sun'))disc(x,low?46:17,low?9:7,low?'#fff0c0':'#fbe3a2');
      for(let n=0;n<3;n++){const x0=r()*W,y=7+r()*24,w=16+r()*14|0,sp=2+r()*3;an.push(t=>{const x=(x0+(calmed()?0:t/1000*sp))%(W+40)-34;G(x+4,y-3,P.cloud,w*.5,3);G(x,y,P.cloud,w,3);G(x+3,y+3,P.cloud,w*.7)})}}
    // 遠景
    const hill=(h,a,col,s,k=1)=>{for(let x=0;x<W;x++){const y=h-a*(Math.sin(x/19*k+s)*.5+Math.sin(x/47*k+s*2)+Math.abs(Math.sin(x/9*k+s*3))*.25);D(x,Math.round(y/2)*2,col,1,H)}};
    const water=(y,h)=>{D(0,y,P.sea,W,h);D(0,y,P.foam,W);for(let n=0;n<W/3;n++)D(r()*W,y+3+r()*(h-4),P.sea2,4+r()*5);for(let n=0;n<10;n++){const x=r()*W,yy=y+3+r()*(h-6),o=r()*8|0;an.push((t,f)=>(f+o)%8<3&&G(x,yy,P.foam,5))}};
    const s=r()*6;
    if(pl.bg==='sea'){water(58,26)}
    if(pl.bg==='harbor'){for(let x=-4;x<W;){const w=9+r()*12|0,h=7+r()*15|0;D(x,56-h,r()<.5?P.b1:P.b2,w,h);if(night||sky==='q')for(let n=0;n<3;n++)D(x+1+r()*(w-3),54-r()*(h-4),P.win);x+=w+1}water(56,28)}
    if(pl.bg==='gorge'){water(60,24);for(let x=0;x<W*.62;x++){const h=70*(1-x/(W*.66))**.8+Math.sin(x/5+s)*3;D(x,Math.round((82-h)/2)*2,x%11<4?P.m1:P.m2,1,H);if(x%7===0)D(x,84-h*.6,P.tr2,3,2)}}
    if(pl.bg==='town'){hill(56,6,P.m1,s);const big=ST[i][10]>=130||['tower','plant','hsr'].includes(pl.mark);for(let x=-4;x<W;){const w=12+r()*15|0,h=(big?16:9)+r()*(big?24:12)|0,col=r()<.5?P.b1:P.b2;D(x,80-h,col,w,h+6);for(let y=84-h;y<76;y+=5)for(let q=x+2;q<x+w-2;q+=4)if(r()<(night?.5:.7))D(q,y,P.win,2,2);x+=w+(r()*4|0)}}
    if(pl.bg==='mount'){hill(44,15,P.m1,s);hill(62,12,P.m2,s+2);for(let n=0;n<W/7;n++){const x=r()*W,y=66+r()*12;D(x,y,P.tr2,3,2);D(x+1,y-2,P.tr2);D(x,y+2,P.tr,3)}}
    if(pl.bg==='field'){hill(60,7,P.m1,s);hill(70,4,P.m2,s+1);for(let y=74;y<84;y+=3)D(0,y,y%2?P.tr2:P.gd,W,2)}
    if(pl.bg==='river'){hill(50,11,P.m1,s);hill(63,6,P.m2,s+2);D(0,70,P.gd2,W,5);D(0,74,P.sea,W,10);for(let n=0;n<W/6;n++)D(r()*W,75+r()*8,P.sea2,5);an.push((t,f)=>{for(let k=0;k<9;k++)G((k*37+f)%W,76+k*3%7,P.foam,4)})}
    // 地標（獨立一層，水面波光才不會畫到房子上）
    fb=an.length;mid=document.createElement('canvas');mid.width=W;mid.height=H;b=mid.getContext('2d');
    const X=c+34,Y=84,wl=P.wall,rf=P.roof,win=(x,y,w=3,h=3)=>D(x,y,night||sky==='q'?'#ffd983':P.win,w,h);
    const hut=(x,w,h,a=wl,z=rf)=>{D(x,Y-h,a,w,h);for(let j=0;j<5;j++)D(x-3+j,Y-h-1-j,z,w+6-j*2);for(let q=x+3;q<x+w-4;q+=6)win(q,Y-h+3)};
    const MK={
      houses(){for(const[x,w,h,a,z]of[[X-46,16,10,wl,P.bark],[X-22,20,13,'#e9d9b8',rf],[X+6,15,9,wl,P.tr],[X+30,18,11,wl,P.bark]])hut(x,w,h,night?P.wall:a,z)},
      wood(){const a=night?'#6b5446':'#a37a58';D(X-26,Y-15,a,56,15);for(let j=0;j<8;j++)D(X-31+j*2,Y-16-j,j<2?'#4e4a4a':'#66605c',66-j*4);tri(X+2,Y-15,11,1.2,'#66605c','#4e4a4a');for(let q=X-22;q<X+26;q+=9)if(Math.abs(q-X)>5)win(q,Y-11,5,5);D(X-2,Y-10,'#4a362b',8,10);D(X,Y-20,wl,4,3)},
      brick(){const a=night?'#7d4638':'#b9614a',z=night?'#94584a':'#cc7a5f';D(X-32,Y-18,a,66,18);D(X-34,Y-20,wl,70,2);D(X-9,Y-28,a,20,28);D(X-10,Y-30,wl,22,2);tri(X,Y-30,6,1.8,z,a);for(let q=X-29;q<X+30;q+=10){if(q>X-14&&q<X+8)continue;D(q,Y-13,'#4a3029',6,13);D(q+1,Y-14,'#4a3029',4)}D(X-3,Y-12,'#4a3029',8,12);disc(X,Y-22,3,wl)},
      clock(){D(X-24,Y-14,wl,50,14);D(X-26,Y-16,P.bark,54,2);for(let q=X-20;q<X+22;q+=7)win(q,Y-10,3,5);D(X-7,Y-36,wl,16,36);D(X-9,Y-38,P.bark,20,2);tri(X,Y-38,8,1,rf,P.bark);disc(X,Y-29,4,'#fffbe8');D(X,Y-32,K,1,4);D(X,Y-29,K,3)},
      temple(){const a=night?'#8d3d34':'#c4513e',y1=night?'#b98a3a':'#e5a83f';D(X-24,Y-14,a,50,14);D(X-28,Y-17,y1,58,3);for(const e of[-1,1]){D(X+e*30,Y-20,y1,3,4);D(X+e*20,Y-28,y1,3,3)}D(X-26,Y-19,'#a63f33',54,2);D(X-15,Y-24,a,32,5);D(X-18,Y-26,y1,38,3);D(X-1,Y-31,'#4f8f8b',4,5);for(const q of[-19,-9,8,18])D(X+q,Y-14,'#7a2f28',3,14);D(X-3,Y-11,'#3b2524',8,11);an.push((t,f)=>{for(const q of[-22,23])G(X+q,Y-13+(f%6<3),'#ff8a5c',4,5),G(X+q+1,Y-12+(f%6<3),'#ffe09a',2,3)})},
      pagoda(){for(const x of[X-14,X+18])for(let k=0;k<5;k++){const w=14-k*2;D(x-w/2,Y-7-k*7,night?'#c9a45b':'#f0c870',w,7);D(x-w/2-2,Y-8-k*7,'#c4513e',w+4,2);win(x-1,Y-5-k*7,2,3)}},
      tower(){const a=night?'#3f6b78':'#7fb0ad';for(let k=0;k<7;k++){D(X-6,Y-14-k*7,a,14,7);D(X-7,Y-9-k*7,night?'#335866':'#6a9c9a',16,2);if(night||sky==='q')for(let q=0;q<3;q++)D(X-4+q*4,Y-13-k*7,'#ffd983',2,2)}D(X-10,Y-14,a,22,14);D(X-3,Y-64,a,8,7);D(X,Y-74,K,2,10);an.push((t,f)=>f%8<4&&G(X,Y-76,'#ff7a5c',2,2))},
      kiln(){const a=night?'#7d4638':'#b9614a';D(X+14,Y-46,a,8,46);D(X+13,Y-47,'#8f4736',10,3);D(X+14,Y-32,'#8f4736',8);for(let j=0;j<16;j++){const w=Math.round(Math.sqrt(1-((16-j)/17)**2)*24);D(X-22-w/2,Y-16+j,a,w+14)}D(X-20,Y-9,'#4a3029',9,9);an.push((t,f)=>{for(let k=0;k<4;k++){const h=(f/2+k*6)%24;g.globalAlpha=.8*(1-h/24);G(X+15+Math.sin(h/4)*3,Y-50-h,P.cloud,5,4)}g.globalAlpha=1})},
      sugar(){const a=night?'#5c6466':'#b9beb0';D(X-34,Y-17,a,44,17);for(let k=0;k<4;k++)tri(X-29+k*11,Y-17,6,.9,P.b2,P.bark);for(let q=X-31;q<X+6;q+=7)win(q,Y-11,4,4);D(X+18,Y-52,night?'#7d4638':'#c0705a',7,52);D(X+18,Y-46,wl,7,3);D(X+18,Y-38,wl,7,3);an.push((t,f)=>{for(let k=0;k<5;k++){const h=(f/2+k*6)%30;g.globalAlpha=.8*(1-h/30);G(X+18+h*.5,Y-55-h*.6,P.cloud,6,4)}g.globalAlpha=1})},
      plant(){D(X-36,Y-22,P.b1,34,22);D(X+2,Y-30,P.b2,26,30);D(X+32,Y-16,P.b1,18,16);for(let y=Y-19;y<Y-3;y+=5)D(X-33,y,P.win,28,2);for(let y=Y-26;y<Y-4;y+=6)for(let q=0;q<4;q++)win(X+5+q*6,y);D(X+8,Y-36,K,1,6);D(X-24,Y-26,P.b2,8,4)},
      hsr(){D(0,Y-24,night?'#5c6872':'#c9cdc0',W,4);for(let x=8;x<W;x+=30)D(x,Y-20,night?'#4d5963':'#b4b9ad',5,20);an.push(t=>{const x=calmed()?W*.3:W-((t/9)%(W+900));for(let k=0;k<5;k++)G(x+k*21+6,Y-32,'#fbfaf2',20,7),G(x+k*21+6,Y-28,'#e08a4f',20,1),G(x+k*21+9,Y-31,'#4a5a78',13,2);G(x+2,Y-30,'#fbfaf2',5,5);G(x-1,Y-28,'#fbfaf2',4,3)})},
      tunnel(){for(let j=0;j<42;j++){const w=Math.round(Math.sqrt(1-((42-j)/43)**2)*46);D(X+30-w,Y-42+j,j<8?P.tr2:P.tr,w*2)}D(X+4,Y-20,night?'#5e5a56':'#a39a8b',34,20);disc(X+21,Y-9,11,night?'#5e5a56':'#a39a8b');disc(X+21,Y-6,9,'#241d22');D(X+12,Y-7,'#241d22',19,7)},
      wind(){for(const[x,h]of[[X-46,40],[X-8,50],[X+32,44]]){D(x,Y-h,'#f4f2e4',2,h);const o=x;an.push(t=>{const a=calmed()?.4:t/700+o;for(let k=0;k<3;k++)for(let d=1;d<15;d++)G(x+Math.cos(a+k*2.094)*d,Y-h+Math.sin(a+k*2.094)*d,'#fffdf3',d<8?2:1,d<8?2:1)})}},
      light(){for(let j=0;j<14;j++)D(X+4-j*2,Y-14+j,j<3?P.tr2:P.gd2,24+j*4);D(X+12,Y-42,'#fffbe8',10,29);D(X+12,Y-34,rf,10,5);D(X+12,Y-23,rf,10,5);D(X+10,Y-44,K,14,2);D(X+13,Y-50,'#ffe09a',8,6);D(X+12,Y-52,rf,10,2);an.push((t,f)=>{const k=calmed()?20:Math.sin(t/1400)*70;g.globalAlpha=night?.28:.16;for(let d=4;d<46;d+=2)G(X+16+(k<0?-1:1)*d-(k<0?d*.2:0),Y-48-d*.13+k*.02,'#fff3b0',2,3+d*.26);g.globalAlpha=1})},
      steam(){const k=night?'#1f2a33':'#3a4547';for(let j=0;j<18;j++){const w=Math.round(Math.sqrt(1-((18-j)/19)**2)*40);D(X-w,Y-34+j,P.b2,w*2)}D(X-40,Y-16,P.b1,80,16);D(X-14,Y-16,k,30,9);disc(X-15,Y-12,4,k);D(X+10,Y-23,k,12,16);win(X+13,Y-20,5,5);D(X-9,Y-22,k,4,6);D(X-1,Y-19,k,5,3);for(const q of[-10,-1,8,16])disc(X+q,Y-3,3,rf),D(X+q,Y-3,K);D(X-20,Y-6,rf,5,3);an.push((t,f)=>{for(let n=0;n<5;n++){const h=(f/2+n*5)%25;g.globalAlpha=.9*(1-h/25);G(X-9+h*.6,Y-26-h,P.cloud,5+h/6,4)}g.globalAlpha=1})},
      ruin(){const a=night?'#7d4638':'#b9614a';for(const[x,h]of[[X-44,44],[X-26,38],[X+20,34],[X+38,46]]){D(x,Y-h,a,8,h);D(x+6,Y-h,night?'#5f3429':'#96493a',2,h);for(let j=4;j<h;j+=6)D(x,Y-j,night?'#94584a':'#cc7a5f',6);D(x-1,Y-h-2,P.tr2,10,3)}for(let x=0;x<11;x++)D(X-37+x,Y-34-Math.sqrt(30-(x-5)**2),a,1,7);for(let x=0;x<11;x++)D(X+27+x,Y-32-Math.sqrt(30-(x-5)**2),a,1,7);D(X-16,Y-30,a,5,6);D(X+14,Y-30,a,6,5)},
      arch(){const a=night?'#94453a':'#cf6249';for(let x=-46;x<=46;x++){const y=Y-12-28*(1-(x/46)**2);D(X+x,y,a,1,4);if(x%7===0)D(X+x,y,a,1,Y-10-y)}D(X-54,Y-11,a,108,3);D(X-54,Y-8,'#8f4736',108,1);for(const q of[-50,46])D(X+q,Y-10,night?'#5c6466':'#b9beb0',7,10)},
      buddha(){for(let j=0;j<24;j++){const w=Math.round(Math.sqrt(1-((24-j)/25)**2)*62);D(X-w,Y-24+j,P.tr,w*2)}const a=night?'#5b5450':'#8a7a68',z=night?'#6e655f':'#a3917b';D(X-18,Y-30,a,38,10);D(X-12,Y-44,a,26,16);D(X-6,Y-56,z,14,13);D(X-4,Y-59,K,10,4);D(X-1,Y-61,K,4,2);D(X-10,Y-42,z,22,3);D(X-5,Y-33,z,12,3);D(X-20,Y-21,'#c9bfa8',42,3);D(X-3,Y-51,K,3);D(X+3,Y-51,K,3)},
      silo(){const a=night?'#94453a':'#c65a44';D(X-26,Y-18,a,32,18);for(let j=0;j<9;j++)D(X-29+j*2,Y-19-j,'#6b5a52',38-j*4);D(X-14,Y-12,'#fffbe8',9,12);D(X-13,Y-11,a,7,11);D(X+12,Y-32,P.b1,11,32);disc(X+17,Y-32,5,'#fffbe8');for(let x=X-60;x<X+60;x+=8)D(x,Y-6,'#fffbe8',1,6);D(X-60,Y-5,'#fffbe8',120)},
      ship(){const a=X+4;an.push((t,f)=>{const y=Y-20+(f%10<5);G(a-44,y,'#fffbe8',84,8);G(a-41,y+8,'#d2694b',77,5);G(a-30,y-7,'#fffbe8',56,7);G(a-22,y-13,'#fffbe8',36,6);G(a-4,y-21,'#d2694b',7,8);G(a-4,y-18,'#fffbe8',7,2);for(let q=0;q<8;q++)G(a-27+q*7,y-5,night?'#ffd983':'#4a5a78',3,2);for(let q=0;q<10;q++)G(a-38+q*8,y+2,night?'#ffd983':'#4a5a78',2,2);for(let k=0;k<3;k++){const h=(f/2+k*7)%21;g.globalAlpha=.8*(1-h/21);G(a-2+h*.7,y-25-h*.6,P.cloud,6,4)}g.globalAlpha=1})},
      balloon(){for(const[x,y,q,a,z,o]of[[X-30,38,11,'#d2694b','#f0c870',0],[X+14,26,14,'#4f8f8b','#fffbe8',2],[X+46,48,8,'#e9bd57','#d2694b',4]])an.push(t=>{const v=y+(calmed()?0:Math.round(Math.sin(t/1500+o)*4));for(let j=-q;j<=q;j++){const w=Math.round(Math.sqrt(q*q-j*j)*(j>0?1-j/q*.35:1));G(x-w,v+j,a,w*2);G(x-w*.45,v+j,z,w*.9)}G(x-2,v+q+4,'#7a5b45',5,4);G(x-3,v+q,K,1,4);G(x+3,v+q,K,1,4)})},
      falls(){for(let j=0;j<54;j++){const w=30+j*.5+Math.sin(j/4)*3;D(X-w*.6,Y-54+j,j%9<4?P.m2:P.mt,w*1.7)}for(let q=0;q<14;q++)D(X-18+r()*50,Y-54+r()*46,P.tr2,6,3);D(X-4,Y-54,'#dff0ec',17,54);an.push((t,f)=>{for(let k=0;k<16;k++)G(X-3+k*5%16,Y-54+((k*13+f*4)%50),k%2?'#b5d9da':'#ffffff',2,6);for(let k=0;k<6;k++)G(X-9+(k*7+f*3)%28,Y-4-(f+k)%4,'#fff',3,2)})},
      isle(){for(let j=0;j<15;j++){const w=j*2.5;D(X-6-w,60-15+j,P.m2,w*2+4)}for(let j=0;j<6;j++)D(X+30-j*.6,54+j,P.m2,8+j*1.4);D(X-12,48,P.tr2,8,2)},
      mine(){const a=night?'#5c6466':'#8a8f86';D(X-34,Y-20,a,56,20);for(let q=X-31;q<X+18;q+=8)win(q,Y-15,5,6);D(X-36,Y-22,'#6b5a52',60,3);for(let k=0;k<26;k++)D(X+22+k,Y-20-k,P.bark,3,2);D(X+44,Y-46,P.bark,2,46);D(X+36,Y-46,P.bark,14,2);disc(X+46,Y-49,4,P.bark);an.push(t=>{const k=calmed()?10:((t/90)%26);G(X+20+k,Y-25-k,K,8,5);G(X+21+k,Y-26-k,'#4a4038',6)})},
      sun(){if(night)return;if(sky==='d'){disc(W*.3,18,8,'#fbe3a2');return}an.push(t=>{const y=50+(calmed()?0:Math.sin(t/4000)*2);disc(X-20,y,13,'#ffe9a8',G);disc(X-20,y,10,'#fff6d6',G);G(0,58,P.sea,W,8);G(0,58,'#ffe9a8',W);for(let k=0;k<9;k++)G(X-30+k%3*4-k+Math.round(Math.sin(t/500+k)*2),60+k*2.4,'#ffedb5',16-k)})},
      logs2(){MK.wood();for(const x of[X-62,X-55,X-48])disc(x,Y-4,3,'#a37a58'),D(x,Y-4,'#e3c39a');for(const x of[X-58,X-51])disc(x,Y-10,3,'#a37a58'),D(x,Y-10,'#e3c39a')},
    };MK[pl.mark]();
    // 地面（獨立一層，蓋在火車前面）
    front=document.createElement('canvas');front.width=W;front.height=H;b=front.getContext('2d');
    D(0,py-1,P.gd2,W,3);D(0,py+2,P.rail,W);for(let x=0;x<W;x+=4)D(x,py+3,P.bark,2);
    const sand=pl.bg==='sea'||pl.bg==='gorge',gr=town?(night?'#3d4753':sky==='q'?'#c9b198':'#d6d0ba'):sand?(night?'#6e6a58':sky==='q'?'#dcb988':'#ead9a6'):P.gd,g2=town?(night?'#35404c':'#c5bfa8'):sand?(night?'#5f5b4c':'#dac68e'):P.gd2;
    D(0,py+4,gr,W,H);if(town)for(let y=py+12;y<H;y+=8)for(let x=(y>>3)%2*8;x<W;x+=16)D(x,y,g2,8);
    else{for(let n=0;n<W/3;n++){const x=r()*W,y=py+10+r()*(H-py-12);D(x,y,g2,2);D(x+1,y-1,g2)}if(!sand)for(let n=0;n<W/16;n++)D(r()*W,py+14+r()*(H-py-16),r()<.5?'#fffbe8':'#e9bd57',2)}
    const tree=(x,y,s)=>{D(x-1,y-6,P.bark,3,6);const pk=pl.air==='petal';for(let j=0;j<4;j++){const w=(5+j*4)*s;D(x-w/2,y-26+j*5,pk?(night?'#a98fa0':'#f6dfe0'):P.tr2,w,6);D(x+w/8,y-26+j*5,pk?(night?'#8d7488':'#e9c0c6'):P.tr,w/2-w/8,6)}};
    const palm=(x,y)=>{for(let j=0;j<22;j++)D(x+(j>12?1:0),y-j,P.bark,2);for(const[a,z,w]of[[-9,-22,9],[2,-22,9],[-7,-25,7],[2,-25,7],[-10,-20,4],[9,-20,4]])D(x+a,y+z,P.tr,w,2);D(x-2,y-24,P.tr2,6,3)};
    const lampP=(x,y)=>{D(x,y-26,K,2,26);D(x-3,y-30,'#ffe09a',8,5);D(x-4,y-31,K,10)};
    const pt=(x,y,s)=>town?lampP(x,y):(sand||ST[i][4]===2)?palm(x,y):tree(x,y,s);
    pt(9,py+20,1);pt(W-11,py+18,1.1);if(W>260){pt(36,py+15,.9);pt(W-42,py+14,.9);if(W>400){pt(70,py+24,1);pt(W-84,py+22,1)}}
    // 前景
    const tx=c+42,ty=H-10,tent=x=>{for(let j=0;j<26;j++){const w=Math.round(j*.85);D(x-w,ty-26+j,P.tent,w+1);D(x+1,ty-26+j,P.tent2,w+6)}for(let j=0;j<16;j++)D(x-(j>>1)-3,ty-16+j,P.in,(j>>1)*2+1);D(x-24,ty,K,52);D(x,ty-29,K,1,4)};
    fa=an.length;
    const FG={
      bench(){if(!town)return tent(tx-4);D(tx+6,ty-30,'#c4513e',16,30);D(tx+8,ty-27,'#fffbe8',12,12);for(let k=0;k<6;k++)D(tx+9+k%3*4,ty-26+(k>2)*6,['#4f8f8b','#e9bd57','#d2694b'][k%3],2,4);D(tx+9,ty-9,K,10,4);D(tx-24,ty-8,P.bark,24,3);D(tx-24,ty-14,P.bark,24,3);D(tx-22,ty-5,K,2,5);D(tx-4,ty-5,K,2,5)},
      stall(){for(let k=0;k<7;k++){D(tx-22+k*7,ty-30,k%2?'#fffbe8':'#d2694b',7,8);D(tx-21+k*7,ty-22,k%2?'#fffbe8':'#d2694b',5)}D(tx-20,ty-14,P.bark,45,14);D(tx-20,ty-14,'#a37a58',45,3);D(tx-20,ty-22,K,1,8);D(tx+24,ty-22,K,1,8);for(let k=0;k<4;k++)D(tx-15+k*10,ty-17,['#e9bd57','#fffbe8','#d2694b','#6f9f6d'][k],6,3);an.push((t,f)=>{G(tx-9,ty-37,'#ffb35c',5,6);G(tx+9,ty-37,'#ffb35c',5,6);for(let k=0;k<3;k++){const h=(f+k*5)%14;g.globalAlpha=.8*(1-h/14);G(tx-2+Math.sin(h/3)*2,ty-19-h,'#fff',3,2)}g.globalAlpha=1})},
      bike(){if(!town)tent(tx+8);spr(b,ART.bike,tx-(town?14:36),ty-8);if(town){spr(b,ART.bike,tx+4,ty-8)}},
      lotus(){for(let j=0;j<15;j++){const w=Math.sqrt(1-((j-7)/8)**2)*34;D(tx-w,ty-15+j,P.sea,w*2)}for(let k=0;k<9;k++)D(tx-28+r()*50,ty-13+r()*10,'#6f9f6d',7,2);for(let k=0;k<5;k++){const x=tx-24+k*11,y=ty-15+(k*5)%9;D(x,y,'#f3b8c0',4,3);D(x+1,y-1,'#fbdde0',2)}},
      pot(){for(const[x,w,h,a]of[[tx-18,12,14,'#4f8f8b'],[tx,15,19,'#b9614a'],[tx+18,10,11,'#e9bd57']]){D(x-w/2,ty-h+2,a,w,h-3);D(x-w/2+2,ty-1,a,w-4);D(x-w/2+2,ty-h,a,w-4,2);D(x-w/2+2,ty-h+4,'#fffbe8',2,h-9);D(x-w/2+2,ty-h,K,w-4)}D(tx-28,ty,P.bark,58,2)},
      cows(){spr(b,ART.cow,tx-14,ty-20);an.push((t,f)=>spr(g,ART.cow,tx+6,ty-9+(f%18<4)))},
      fruit(){for(const x of[tx-12,tx+14]){D(x-1,ty-9,P.bark,3,9);disc(x,ty-17,10,P.tr);disc(x-2,ty-19,7,P.tr2);for(let k=0;k<6;k++)D(x-7+k*5%14,ty-23+k*7%13,k%2?'#e9bd57':'#d2694b',3,3)}D(tx-5,ty-5,P.bark,12,5);for(let k=0;k<4;k++)D(tx-4+k*3,ty-7,'#e08a4f',2,2)},
      surf(){D(tx-1,ty-34,K,2,34);for(let j=0;j<9;j++){const w=Math.sqrt(j/9)*24;D(tx-w,ty-36+j,j%99?'#fffbe8':'#fffbe8',w*2);for(let k=-2;k<3;k+=2)D(tx+k*w/3-w/6,ty-36+j,'#d2694b',w/3)}D(tx+14,ty-4,'#4f8f8b',20,3);D(tx-28,ty-26,'#e9bd57',5,26);D(tx-27,ty-28,'#e9bd57',3,2);D(tx-26,ty-26,'#d2694b',1,26)},
      rice(){for(let y=ty-13;y<ty+8;y+=5)for(let x=tx-26;x<W;x+=4)D(x+(y%2),y,sky==='d'||sky==='a'?'#d9c25f':P.tr2,2,4);const x=tx+2;D(x,ty-28,P.bark,2,28);D(x-10,ty-19,P.bark,22,2);D(x-5,ty-19,'#4f8f8b',12,9);disc(x,ty-24,4,'#f0c8a0');D(x-2,ty-25,K,1,2);D(x+2,ty-25,K,1,2);D(x-1,ty-22,'#d2694b',3,1);D(x-8,ty-29,'#e9bd57',18,2);D(x-4,ty-32,'#e9bd57',10,3)},
      logs(){for(const[x,y]of[[-22,-4],[-10,-4],[2,-4],[14,-4],[-16,-13],[-4,-13],[8,-13],[-10,-22],[2,-22]]){disc(tx+x+4,ty+y,5,'#8b6446');disc(tx+x+4,ty+y,3,'#d9b48a');D(tx+x+4,ty+y,'#8b6446')}},
      horse(){an.push((t,f)=>spr(g,ART.horse,tx-14+(calmed()?0:Math.round(Math.sin(t/2600)*12)),ty-10-(f%4<2)));for(let x=tx-34;x<W;x+=11)D(x,ty-1,'#fffbe8',2,9);D(tx-34,ty+2,'#fffbe8',W)},
      onsen(){for(let j=0;j<15;j++){const w=Math.sqrt(1-((j-7)/8)**2)*32;D(tx-w-3,ty-15+j,night?'#5c6466':'#9a9a8c',w*2+6);if(j>1&&j<14)D(tx-w+1,ty-15+j,night?'#5f9aa3':'#a8dcd8',w*2-2)}for(let k=0;k<8;k++)disc(tx-32+k*9,ty+1-(k%2),3,night?'#6d7577':'#b5b3a3');disc(tx+8,ty-10,3,'#f0c8a0');D(tx+5,ty-15,'#fffbe8',7,3);an.push((t,f)=>{for(let k=0;k<7;k++){const h=(f*.6+k*4)%26;g.globalAlpha=.7*(1-h/26);G(tx-24+k*8+Math.sin(h/4+k)*3,ty-14-h,'#fff',5,3)}g.globalAlpha=1})},
      lamp(){tent(tx+14);an.push(t=>{const h=calmed()?16:(t/45)%150,x=tx-20+Math.sin(h/16)*4,y=ty-10-h;G(x-5,y-12,'#ffb35c',11,11);G(x-4,y-14,'#ffcf83',9,2);G(x-2,y-1,'#fff0b0',5,2);G(x-3,y-9,'#ffe09a',7,6)})},
      cats(){tent(tx+14);spr(b,ART.cat,tx-26,ty-5);an.push((t,f)=>{spr(g,ART.cat2,tx-10+(calmed()?0:Math.round(((t/160)%60)-30)),ty+(f%4<2?0:1));spr(g,ART.cat,c-58,ty-39+(f%30<3?-1:0));if(f%30<9)G(tx-16,ty-12,'#fffbe8',3,3)})},
    };FG[pl.fg]();
    // 站牌
    const w0=word(ST[i][0],'#33413f'),w=w0.width+8,sx=Math.max(4,c-54-(w>>1)),sy=H-44;D(sx+4,sy+16,P.bark,2,24);D(sx+w-6,sy+16,P.bark,2,24);D(sx-1,sy,K,w+2,20);D(sx,sy-1,K,w,22);D(sx,sy,'#fffbe8',w,20);D(sx,sy+16,'#d2694b',w,4);b.drawImage(w0,sx+4,sy+1);
    // 氣氛
    const cnt=n=>Array.from({length:n},()=>[r()*W,r()*H,r()*99]);
    const AR={
      lantern(){cnt(9).forEach(([x,y,o])=>an.push(t=>{const v=calmed()?(o*2)%60+8:78-((t/110+o*3)%100),q=x+Math.sin(v/11+o)*3;G(q-2,v-3,'#f79a52',5,6);G(q-1,v-2,'#ffe09a',3,4)}))},
      fly(){cnt(16).forEach(([x,y,o])=>an.push((t,f)=>{if((f+o|0)%16<8){const X=x+Math.sin(t/900+o)*8,Y=62+y*.5+Math.cos(t/700+o)*4;G(X,Y,'#f3f59a',2,2);g.globalAlpha=.3;G(X-1,Y-1,'#f3f59a',4,4);g.globalAlpha=1}}))},
      gull(){cnt(5).forEach(([x,y,o])=>an.push((t,f)=>spr(g,(f+o|0)%6<3?ART.gull:ART.gull2,Math.round((x+(calmed()?0:t/70)+o)%(W+20)-10),Math.round(16+y*.22+Math.sin(t/800+o)*3))))},
      bfly(){cnt(5).forEach(([x,y,o])=>an.push((t,f)=>{const X=x+Math.sin(t/1100+o)*16,Y=92+y*.2+Math.sin(t/420+o)*5,q=(f+o|0)%2;G(X,Y,o%2<1?'#fffbe8':'#f0c870',q?2:1,2);G(X+3-(q?0:1),Y,o%2<1?'#fffbe8':'#f0c870',q?2:1,2);G(X+2,Y,K,1,2)}))},
      petal(){cnt(18).forEach(([x,y,o])=>an.push(t=>{const v=calmed()?y:(y+t/55)%H;G((x+Math.sin(v/13+o)*9+v*.3)%W,v,o%2<1?'#fffbe8':'#f6cdd2',2,2)}))},
      leaf(){cnt(9).forEach(([x,y,o])=>an.push(t=>{const v=calmed()?y:(y+t/75)%H;G((x+Math.sin(v/9+o)*12+v*.5)%W,v,o%2<1?'#e0a24f':P.tr2,2,1)}))},
      kite(){[[.3,'#d2694b'],[.72,'#e9bd57']].forEach(([k,a],n)=>an.push(t=>{const x=W*k+Math.sin(t/1300+n)*7,y=30+n*9+Math.sin(t/800+n)*4;for(let j=0;j<4;j++){G(x-j,y-4+j,a,j*2+1);G(x-3+j,y+j,a,7-j*2)}for(let j=0;j<12;j++)G(x+Math.sin(j/2+t/300)*2,y+4+j,'#fffbe8')}))},
      steam(){},'-'(){},
    };AR[night?{bfly:'fly',gull:'-',kite:'-'}[pl.air]||pl.air:pl.air]();
    frame(still?21000:performance.now());
  }
  const PER=460;
  function frame(t){
    if(!base)return;const f=calmed()?0:Math.floor(t/200);g.globalAlpha=1;g.drawImage(base,0,0);for(let k=0;k<fb;k++)an[k](t,f);
    g.drawImage(mid,0,0);for(let k=fb;k<fa;k++)an[k](t,f);
    const x=still?W+99:calmed()?W*.12:Math.round(((t-t0)/24)%(W+PER))-120;
    if(x<W+4)for(let q=0;q<5;q++)spr(g,ART.train,x+q*17,py-6);
    g.drawImage(front,0,0);for(let k=fa;k<an.length;k++)an[k](t,f);
    if(!still&&!calmed()&&seen&&!document.hidden){const m=x+42,d=Math.abs(m-c)/(c+60);if(d<1.15&&x<W)Sound.fx('train',Math.max(.05,1.05-d*.85),(m-c)/c);if(x>-110&&x<-60&&t-hornT>9e3){hornT=t;Sound.fx('horn',.8)}}
    const fx=c+2,y=H-9,fire=!town&&pl.fg!=='surf'&&pl.fg!=='onsen';
    if(fire){if(night){for(const q of[36,26,16]){g.globalAlpha=.09+(f%3)*.02;g.fillStyle='#ffcf70';for(let j=-q>>1;j<q>>1;j+=2){const w=Math.round(Math.sqrt(1-(2*j/q)**2)*q/2)*2;g.fillRect(fx-w,y+j,w*2,2)}}g.globalAlpha=1}
      g.fillStyle='#7a5b45';g.fillRect(fx-5,y,11,2);g.fillStyle='#5b4238';g.fillRect(fx-3,y-1,7,1);const s=f%3;g.fillStyle='#d2694b';g.fillRect(fx-3,y-5,7,4);g.fillRect(fx-2+(s===1),y-8+s,4,3);g.fillStyle='#ffd566';g.fillRect(fx-1,y-4,3,3);g.fillRect(fx+(s===2?1:0),y-6,1,2);
      g.fillStyle=P.cloud;for(let q=0;q<3;q++){const h=(f+q*5)%15;g.globalAlpha=1-h/15;g.fillRect(fx+Math.round(Math.sin((f+q*9)/4)*2),y-12-h,2,2)}g.globalAlpha=1}
    const j=t<hop?Math.round(Math.sin((hop-t)/380*Math.PI)*9):0;
    if(town||!fire||j)spr(g,f%5<4?ART.man:ART.man2,c-22,y-11-j);else spr(g,ART.sit,c-22,y-9+(f%8===0?1:0));
    if(!still)bubble(t);
  }
  // 旅人的小對話框
  const bub=still?null:document.getElementById('bub');
  function bubble(t){
    const mx=c-16,by=H-24;
    if(!talk){if(!told&&(t/600|0)%4<3){const y=by-9-((t/600|0)%2);g.fillStyle='#33413f';g.fillRect(mx-8,y-1,17,10);g.fillRect(mx-7,y-2,15,12);g.fillStyle='#fffbe8';g.fillRect(mx-7,y-1,15,10);g.fillStyle='#33413f';for(const q of[-4,0,4])g.fillRect(mx+q-0,y+3,2,2);g.fillRect(mx-1,y+10,3,1);g.fillRect(mx,y+11,1,1)}return}
    talk.t0||=t;const n=Math.min(talk.a.length,calmed()?999:Math.floor((t-talk.t0)/45));
    if(t-talk.t0>3200+talk.a.length*150){talk=null;bub.hidden=true;return}
    if(n===talk.n)return;if(n%2)Sound.fx('blip');talk.n=n;const u=document.createElement('u');u.textContent=talk.a.slice(n).join('');bub.replaceChildren(talk.a.slice(0,n).join(''),u);bub.hidden=false;
  }
  // 斷行：一行最多 13 個字，先找標點，再找詞語的界線，不把詞拆開
  function wrap(t,m=13){
    const L=[...t].length;if(L<=m)return t;
    const cut=[];let p=0;const seg=window.Intl?.Segmenter?[...new Intl.Segmenter('zh-Hant',{granularity:'word'}).segment(t)].map(x=>x.segment):[...t];
    for(const w of seg){p+=[...w].length;cut.push([p,/[，。！？、…：」]$/.test(w)])}
    const rows=Math.ceil(L/m),want=L/rows,A=[...t];
    const ok=cut.filter(([q,z])=>q<=m&&q<L&&!/[，。！？、…：」]/.test(A[q]));if(!ok.length)return A.slice(0,m).join('')+'\n'+wrap(A.slice(m).join(''),m);
    const q=ok.sort((a,b)=>Math.abs(a[0]-want)-(a[1]?4:0)-Math.abs(b[0]-want)+(b[1]?4:0))[0][0];
    return A.slice(0,q).join('')+'\n'+wrap(A.slice(q).join(''),m);
  }
  function say(t){told=true;talk={a:[...wrap(t)],t0:0,n:-1}}
  let hornT=-1e9;
  if(still)return{shot(n){i=n;t0=-9e9;build();return cv}};
  (function loop(t){requestAnimationFrame(loop);if(!seen||document.hidden||t-last<(calmed()?1e3:48))return;last=t;frame(t)})(0);
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!seen)t0=performance.now()+900;seen=v},{threshold:.25}).observe(cv);
  cv.onclick=e=>{const X=e.offsetX/2,Y=e.offsetY/2;if(talk||X>c-46&&X<c+14&&Y>H-52){hop=performance.now()+380;api.onTalk?.();return}const p=pl;Sound.fx(p.fg==='cats'?'cat':p.fg==='cows'?'cow':p.fg==='horse'?'hoof':p.fg==='onsen'||p.fg==='lotus'?'splash':p.mark==='temple'||p.mark==='pagoda'?'bell':p.mark==='steam'?'horn':p.air==='gull'?'gull':p.fg==='lamp'?'whoosh':town?'ok':'fire')};
  let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(build,60)}).observe(cv.parentElement);
  phaseHooks.push(build);
  const api={set(n){if(n!==i){t0=performance.now()+900;talk=null;bub.hidden=true;told=false}i=n;build()},redraw:build,night:()=>night,say};
  return api;
}

// 收集冊的照片：裁下站牌旁最有特色的那一塊
function photo(i,ph){const a=document.createElement('canvas'),b=document.createElement('canvas');camp(a,{w:150,ph}).shot(i);b.width=108;b.height=84;b.getContext('2d').drawImage(a,-38,-22);return b}
// 郵戳：外圈、站名、日期，每站角度和墨色不同
const INK=['#b8452f','#2f6f73','#6a4c93','#a8641a'];
function postmark(i,d){
  const c=document.createElement('canvas'),g=c.getContext('2d'),N=72,k=INK[ST[i][4]];c.width=c.height=N;g.fillStyle=k;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const r=Math.hypot(x-35.5,y-35.5);if(r<=35&&r>32.4||r<=30&&r>28.8)g.fillRect(x,y,1,1)}
  for(let q=0;q<24;q++){const a=q*Math.PI/12;g.fillRect(Math.round(35.5+Math.cos(a)*31),Math.round(35.5+Math.sin(a)*31),1,1)}
  const n=word(ST[i][0].slice(0,4),k),w=n.width;g.drawImage(n,36-(w>>1),d?20:28);g.fillRect(12,37,48,1);
  if(d){const p=d.split('-'),a=word(p[0]+'.'+(+p[1])+'.'+(+p[2]),k),m=a.getContext('2d').getImageData(0,0,a.width,14).data;let e=0;for(let x=0;x<a.width;x++)for(let y=0;y<14;y++)if(m[(y*a.width+x)*4+3])e=x;g.drawImage(a,36-(e>>1),40)}
  return c;
}
