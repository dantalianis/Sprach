const C='aviation-fachkurs-20261202-r2'; const scope=self.registration.scope;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html','./icon.svg','./manifest.webmanifest'])))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(scope))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(new URL('index.html',scope).href,r.clone());}return r}).catch(()=>caches.open(C).then(c=>c.match(new URL('index.html',scope).href))));return;}e.respondWith(fetch(e.request).catch(()=>caches.open(C).then(c=>c.match(e.request))))});
