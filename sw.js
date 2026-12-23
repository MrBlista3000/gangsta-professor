const name='gangsta-professor-2.0.0',files=['./','./index.html','./manifest.webmanifest','./192.png','./180.png','./512.png']
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gangsta-professor-')&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)))}
