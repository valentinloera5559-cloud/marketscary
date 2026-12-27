const CACHE='market-scary-v2';
const FILES=['./','https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png',
'https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js',
'https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/loaders/GLTFLoader.js',
'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&display=swap'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
const put=r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c))}return r};
e.respondWith(q.mode==='navigate'?fetch(q).then(put).catch(()=>caches.match('index.html')):caches.match(q).then(h=>h||fetch(q).then(put)))});
