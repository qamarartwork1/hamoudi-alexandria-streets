const C='hamoudi-v1.6.8';
const A=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./lib/vendor.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const cl=n.clone();caches.open(C).then(c=>c.put(r,cl))}return n}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))))});
