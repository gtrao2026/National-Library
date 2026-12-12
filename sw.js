const V='nl-v2',FA='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/',PRE=[FA+'css/all.min.css',FA+'webfonts/fa-solid-900.woff2',FA+'webfonts/fa-regular-400.woff2',FA+'webfonts/fa-brands-400.woff2','https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js','https://www.gstatic.com/firebasejs/8.10.1/firebase-auth.js','https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js'];
const SKIP=/firebaseio\.com|identitytoolkit|securetoken|generativelanguage|pollinations|dummyjson|qrserver|wa\.me/;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(['./']).catch(()=>{});await Promise.all(PRE.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{})));self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n.startsWith('nl-')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!/^https?:/.test(r.url)||SKIP.test(r.url))return;
e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(r,{ignoreSearch:r.mode==='navigate'});
const net=fetch(r).then(res=>{if(res&&(res.status===200||res.type==='opaque'))c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}const res=await net;if(res)return res;
if(r.mode==='navigate'){const h=await c.match('./');if(h)return h}return Response.error()})())});
