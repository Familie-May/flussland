// Erst Internet, sonst Speicher: Neue Versionen kommen sofort, allein spielen geht auch ohne Netz.
const C='flussland';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','flussland-app.json','flussland-icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(fetch(u.href.split('#')[0],{cache:'no-cache'}).then(r=>{if(r.ok&&!u.search){const k=r.clone();caches.open(C).then(c=>c.put(u.href.split('#')[0],k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
