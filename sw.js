
const scope=self.registration.scope, prefix='fitness-v2-'+new URL(scope).pathname+'-',key=prefix+'2ff2982aec5e74a8'
const assets=["assets/index-BRqSawR6.css","assets/index-BoO6rIjA.js","assets/vision_bundle-BONBdgi3.js","icon-192.png","icon-512.png","index.html","lite.task","manifest.webmanifest","versions.json","wasm/vision_wasm_internal.js","wasm/vision_wasm_internal.wasm","wasm/vision_wasm_nosimd_internal.js","wasm/vision_wasm_nosimd_internal.wasm"].map(p=>new URL(p,scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(!url.href.startsWith(scope)||e.request.method!=='GET')return
 const suffix=url.pathname.slice(new URL(scope).pathname.length)
 const path=new URL(!suffix||suffix==='training'?'index.html':suffix,scope).href
 if(assets.includes(path))e.respondWith(caches.open(key).then(async c=>await c.match(path)||fetch(e.request)))
})
