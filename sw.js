// Aumente o número da versão sempre que atualizar o app, para os celulares baixarem a novidade.
const C="confrinho-v1",A=["./","index.html","manifest.webmanifest","capa.webp","icon-192.png","icon-512.png","maskable-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!="GET")return;
  e.respondWith(caches.match(e.request).then(r=>{
    const n=fetch(e.request).then(res=>{if(res&&(res.ok||res.type=="opaque")){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>r);
    return r||n;
  }));
});
