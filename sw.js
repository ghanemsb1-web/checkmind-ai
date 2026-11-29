const C='checkmind-v201';
const assets=['index.html','recovery.html','manifest.json','icon.png','hero.jpg','background.jpg','engine.js?v=201','app.js','stockfish-19-lite-single.js','stockfish-19-lite-single.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('checkmind-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(C);if(r.mode==='navigate'){try{const n=await fetch(r);if(n.ok)return n;}catch{}return await c.match(new URL(r.url).pathname.endsWith('recovery.html')?'recovery.html':'index.html')||Response.error();}const hit=await c.match(r);if(hit)return hit;return fetch(r);})());});
