// network first, saved copy when the network fails
const CACHE_NAME="worldclock-v2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(["./","script.js"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=="GET"||url.origin!==location.origin)return;
  const key=e.request.mode==="navigate"?"./":e.request;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.put(key,copy)))}
    return r;
  }).catch(()=>caches.match(key)));
});
