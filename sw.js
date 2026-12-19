const C='subwoofer-3d-v22';
const STATIC=['/subwoofer-3d/','/subwoofer-3d/index.html','/subwoofer-3d/manifest.json','/subwoofer-3d/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['.','index.html','manifest.json','icon.svg'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  /* NUNCA interceptar áudio: app-media/<id> precisa chegar ao
     shouldInterceptRequest do APK (se o SW fizer fetch, vai pra
     rede e o Pages devolve 404 -> SEM SINAL em cascata), e
     streams/playlist com Range não podem passar pelo cache. */
  if(e.request.method!=='GET')return;
  if(u.origin!==self.location.origin)return;
  if(u.pathname.includes('/app-media/'))return;
  if(e.request.headers.get('range'))return;
  if(e.request.destination==='audio'||e.request.destination==='video')return;
  if(u.pathname.endsWith('version.json')){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
  if(!STATIC.includes(u.pathname))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&r.status===200){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x)).catch(()=>{});}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
