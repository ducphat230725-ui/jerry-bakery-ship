/* Jerry Ship · lưu giao diện trên máy để mở app là chạy ngay (bản 20261224a)
   - Giao diện (index.html, app.js, …) lấy từ bộ nhớ máy trước, rồi ngầm tải bản mới về cho lần mở sau.
   - KHÔNG đụng tới dữ liệu: mọi lệnh gửi máy chủ Apps Script đi thẳng như cũ. */
const KHO = 'jship-20261224a';
const TEP = ['./', './index.html', './app.js?v=20261224a', './ketnoi.js?v=20261224a', './cauhinh.js?v=20261224a', './manifest.webmanifest', './icon-180.png', './icon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(KHO).then(c => Promise.all(TEP.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('jship-') === 0 && k !== KHO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const choPhep = u => u.origin === self.location.origin || /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (!choPhep(u)) return;
  const laTrang = r.mode === 'navigate';
  const khoa = laTrang ? './index.html' : r;
  e.respondWith(caches.open(KHO).then(c => c.match(khoa, { ignoreSearch: laTrang }).then(cu => {
    const moi = fetch(r, laTrang ? { cache: 'no-cache' } : undefined).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(khoa, res.clone());
      return res;
    }).catch(() => cu);
    if (cu) { e.waitUntil(moi.catch(() => {})); return cu; }
    return moi;
  })));
});
