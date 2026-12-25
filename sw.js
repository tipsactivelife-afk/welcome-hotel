self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v1').then(c=>c.add('/')))});
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'&&new URL(e.request.url).pathname==='/')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('v1').then(c=>c.put('/',x))}return r}).catch(()=>caches.match('/')))});
