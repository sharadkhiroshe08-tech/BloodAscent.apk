'use strict';
const scope = self.registration.scope
const prefix = 'blood-ascent:'+scope+':'
const version = prefix+'ad4100360b8851dfed-parts'
const files = ['index.html','game-1.bin','game-2.bin','game-3.bin','manifest.json','icon-192.png','icon-512.png','maskable-512.png'].map(name=>new URL(name,scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 url.search='';url.hash=''
 const key=url.href===scope?files[0]:url.href
 if(!files.includes(key))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  return (await cache.match(key))||fetch(event.request)
 })())
})
