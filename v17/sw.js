// 離線展示：頁面外殼存一份；有網路時先拿新版，沒有網路時用存好的
const C = 'kd17-shell-8cd35a25f2', F = ['./', 'icon.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('kd17-shell-') && n !== C).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') { e.respondWith(Promise.race([fetch(e.request).then((r) => { if (!r.ok) throw 0; const k = r.clone(); e.waitUntil(caches.open(C).then((c) => c.put('./', k))); return r; }), new Promise((_, no) => setTimeout(no, 4000))]).catch(() => caches.match('./').then((r) => r || fetch(e.request)))); return; }
  if (e.request.url.endsWith('/icon.png')) e.respondWith(caches.match('icon.png').then((r) => r || fetch(e.request)));
});
