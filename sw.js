/* เก็บไฟล์หน้าเว็บไว้ในเครื่อง เปิดได้เร็วและเปิดได้แม้สัญญาณไม่ดี · ข้อมูลจากระบบดึงใหม่ทุกครั้ง (ไม่เก็บในแคชนี้) */
const CACHE = 'plk-report-v2';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'bg-blur.jpg', 'hd-bg.jpg', 'seal.png', 'gov-cut.png', 'ddpm.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // ลิงก์ข้อมูล Apps Script และฟอนต์: ไม่ผ่านแคชนี้
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
