// 最初の1回で全部保存し、以後は保存した分だけで動かす。中身を更新したら VER を変える
const VER='block-calendar-cefe1f91';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','wave.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('block-calendar-')&&k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VER).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('index.html'):null)||fetch(e.request))));
});
