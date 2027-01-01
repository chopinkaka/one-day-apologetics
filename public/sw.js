// 내용을 고쳐 올리면 바로 보이도록 화면은 인터넷을 먼저, 안 되면 저장본을 쓴다
const C='haru-v5',CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png',...Array.from({length:11},(_,i)=>`cards/${String(i+1).padStart(2,'0')}.png`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('haru-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(u.origin!==location.origin&&!font)return;
 const put=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,y)))}return x};
 if(r.mode==='navigate'){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),4000);e.respondWith(fetch(r.url,{signal:ctl.signal,cache:'no-cache'}).then(x=>{clearTimeout(t);return put(x)}).catch(()=>caches.match('./')))}
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)))});
