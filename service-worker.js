const CACHE='iron-coach-shell-v10-13';
const SHELL=['./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('iron-coach-shell-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
 if(u.searchParams.has('buildcheck')){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
 if(e.request.mode==='navigate') {e.respondWith((async()=>{const c=await caches.open(CACHE);const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),4500);try{const r=await fetch(e.request,{cache:'no-store',signal:controller.signal});if(r.ok&&r.headers.get('content-type')?.includes('text/html')){try{await c.put('./index.html',r.clone())}catch(err){}return r;}return (await c.match('./index.html'))||r;}catch(e){return (await c.match('./index.html'))||Response.error();}finally{clearTimeout(timer)}})());return;}
 if(SHELL.some(x=>new URL(x,self.registration.scope).pathname===u.pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(e.request))||fetch(e.request)})());}
});
