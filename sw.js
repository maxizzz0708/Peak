// Peak offline cache: serve the app instantly, refresh it in the background.
const CACHE='peak-v15';
const CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-xmas-180.png','icon-xmas-192.png','icon-xmas-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok&&(new URL(e.request.url).origin===location.origin||r.type==='cors'))c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
