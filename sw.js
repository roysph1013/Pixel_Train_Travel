// 離線快取：網路優先，連不上時用快取。版本號要跟 app.js 的 APP_VERSION 一致
const CACHE='station-trip-v1.9.1';
const FILES=['./','./index.html','./app.js','./st.js','./route.js','./places.js','./tunes.js','./sound.js','./pixel.js','./scene.js','./talk.js','./facts.js','./stories.js','./game.js','./bag.js','./stop.js','./tale.js','./novels.js','./web.js','./trains.json','./trains-meta.json','./cubic11.woff2','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('station-trip-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
