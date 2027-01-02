// Rahs Plan: startet sofort aus dem Speicher und holt neue Versionen im Hintergrund.
const C='forma-v41',F=['./','./index.html','./three.min.js','./body.js','./bilder.js','./manifest.webmanifest','./icon-b-180.png','./icon-b-192.png','./icon-b-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('forma-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const key=r.mode==='navigate'?'./index.html':r;
  const net=fetch(r.mode==='navigate'?'./index.html':r.url,{cache:'no-cache'}).then(async n=>{if(n.ok)await(await caches.open(C)).put(key,n.clone());return n});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(c=>c||net));
});
