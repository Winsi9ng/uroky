const cacheName='uroky-v15'
self.onactivate=e=>e.waitUntil(caches.delete('uroky-v14'))
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./index.html','./icon.png'])))
self.onfetch=e=>{
 const file=new URL('./index.html',self.location.href).href
 if(e.request.url!==file&&e.request.url!==new URL('./',self.location.href).href)return
 e.respondWith(caches.open(cacheName).then(async c=>{
 try{const r=await fetch(file,{cache:'no-cache'});if(r.ok){await c.put(file,r.clone());return r}}catch{}
 return c.match(file)
 }))
}