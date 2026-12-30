const C='eff-news-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put('./',r.clone());return r});
const old=()=>caches.match('./');
e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).then(r=>r.ok?r:old().then(c=>c||r)).catch(()=>old().then(c=>c||net)));
e.waitUntil(net.catch(()=>{}))});
