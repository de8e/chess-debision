// Offline support: the whole app, Stockfish and the puzzle data are cached on first visit.
// Served from the cache first; a fresh copy is fetched in the background, so updates show on the next launch.
const V='debision-v1';
const FILES=['./',"app.js","cg.css","chess.js","chessground.js","icon-180.png","icon-192.png","icon-512.png","index.html","learn-data.js","learn.js","lines.json","manifest.webmanifest","openings.json","play.js","progress.js","puzzles.js","puzzles.json","sf.js","sf.wasm"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{const f=fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}).catch(()=>r);return r||f})));return}
 if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.open(V+'-fonts').then(c=>c.match(e.request).then(r=>{const f=fetch(e.request).then(res=>{c.put(e.request,res.clone());return res}).catch(()=>r);return r||f})))}});
