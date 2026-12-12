const C='willyfm-v11',F=['./','index.html','stations.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.url.includes(location.origin))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
