// App files: newest from the network, saved copy when offline. The body model, the pro positions and the font: saved copy first, because they are large and do not change.
const V='form-coach-1',CORE=['./','index.html','style.css','app.js','engine.js','catalog.js','pros.js','story.js','install.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('form-coach-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const save=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();return caches.open(V).then(s=>s.put(q,c)).catch(()=>{})}};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(q.method!=='GET'||q.headers.has('range')||(u.origin!==location.origin&&!font))return;
  if(font||/\/vendor\/|pros\.json$/.test(u.pathname))e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{e.waitUntil(Promise.resolve(save(q,r)));return r})));
  else e.respondWith(fetch(q).then(r=>{e.waitUntil(Promise.resolve(save(q,r)));return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||(q.mode==='navigate'?caches.match('./'):Response.error()))))});
