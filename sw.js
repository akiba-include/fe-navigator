// Cache only the public app shell, never Supabase API responses or auth data.
const CACHE='fe-navigator-pwa-v6.0';
const ROOT=new URL('./',self.location.href);
const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'].map(p=>new URL(p,ROOT).href);
const allowed=new Set(assets);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fe-navigator-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==ROOT.origin)return;
  const key=u.origin+u.pathname;
  if(e.request.mode==='navigate'&&(key===ROOT.href||key===new URL('index.html',ROOT).href)){
    e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(key,r.clone());await c.put(new URL('index.html',ROOT).href,r.clone());await c.put(ROOT.href,r.clone())}return r}).catch(()=>caches.match(key).then(r=>r||caches.match(new URL('index.html',ROOT).href))));return;
  }
  if(allowed.has(e.request.url))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
