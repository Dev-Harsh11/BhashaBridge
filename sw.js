const C='bb-v2'; // bump this number whenever you redeploy changed files
const CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const A=['./','index.html','style.css','app.js','manifest.json',CDN+'pdf.min.js',CDN+'pdf.worker.min.js','https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'];
const save=(r,x)=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(u)))));
  self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith('http'))return;
  const same=new URL(r.url).origin===location.origin;
  // own files: network first (fresh code), cache as offline fallback; CDN files: cache first
  e.respondWith(same
    ?fetch(r).then(x=>save(r,x)).catch(()=>caches.match(r))
    :caches.match(r).then(m=>m||fetch(r).then(x=>save(r,x))));
});