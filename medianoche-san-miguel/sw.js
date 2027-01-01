// Deja el juego guardado para jugar sin internet. La página se busca siempre nueva; lo demás lleva número de versión.
const C='smu-63';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('smu-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 const pag=r.mode=='navigate';
 if(pag)return e.respondWith(fetch(r).then(q=>{const c=q.clone();caches.open(C).then(k=>k.put('./',c));return q}).catch(()=>caches.match('./')));
 if(r.headers.has('range'))return e.respondWith(caches.match(u.href).then(async q=>{if(!q){fetch(u.href).then(n=>n.ok&&caches.open(C).then(k=>k.put(u.href,n))).catch(()=>{});return fetch(r)}const b=await q.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range'))||[0,0,''],a=+m[1],z=m[2]?+m[2]:b.byteLength-1;return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':q.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':z-a+1}})}));
 e.respondWith(caches.match(r).then(q=>q||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(k=>k.put(r,c))}return n})))});
