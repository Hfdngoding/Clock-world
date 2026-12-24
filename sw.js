// network first, saved copy when the network fails
const CACHE_NAME="worldclock-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.add("./")))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const s=r.clone();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.put("./",s)))}
    return r;
  }).catch(()=>caches.match("./")));
});
