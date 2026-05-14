const C='sa-v2';
const AS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(AS)).then(()=>self.skipWaiting()))
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
});

self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>{
    if(r) return r;
    return fetch(e.request).then(res=>{
      if(!res||res.status!==200||res.type==='opaque') return res;
      const cp=res.clone();
      caches.open(C).then(c=>c.put(e.request,cp));
      return res;
    }).catch(()=>caches.match('./index.html'))
  }))
});
