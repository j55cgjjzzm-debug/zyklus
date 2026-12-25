// Hält die App ohne Internet bereit. Einträge aus dem Kalender kommen hier nie vor.
const C='zyklus-seite-2',F=['./','manifest.json','icon-180.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zyklus-seite-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
