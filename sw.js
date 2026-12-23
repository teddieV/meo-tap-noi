// Có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu.
const CACHE = 'meo-tap-noi-9';
// Từ điển và bộ soát lỗi: nặng nên chỉ tải khi dùng, giữ lại qua các bản. Đổi file trong data/ hoặc lib/ thì tăng số.
const LIB = 'thu-vien-1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/app.js', 'js/art.js', 'js/course.js', 'js/dict.js', 'js/grammar.js', 'js/harper-worker.js', 'js/ipa.js', 'js/look.js', 'js/study.js', 'js/talk.js', 'js/ui.js', 'js/vocab.js', 'js/words.js', 'js/lessons.js', 'js/speech.js', 'js/srs.js', 'js/store.js', 'js/text.js',
  'fonts/manrope-latin-wght-normal.woff2', 'fonts/manrope-latin-ext-wght-normal.woff2', 'fonts/manrope-vietnamese-wght-normal.woff2', 'fonts/baloo-2-latin-wght-normal.woff2', 'fonts/baloo-2-vietnamese-wght-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => /^(meo-tap-noi|thu-vien)/.test(k) && k !== CACHE && k !== LIB).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/(data|lib)\//.test(new URL(e.request.url).pathname)) return e.respondWith((async () => {
    const lib = await caches.open(LIB), kept = await lib.match(e.request.url, { ignoreSearch: true });
    if (kept) return kept;
    const r = await fetch(e.request);
    if (r.ok) e.waitUntil(lib.put(e.request.url, r.clone()));
    return r;
  })());
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, { cache: 'no-cache' }); // luôn hỏi lại máy chủ, không dùng bản trình duyệt giữ sẵn
      if (r.ok) e.waitUntil(cache.put(e.request, r.clone()));
      return r;
    } catch { return (await cache.match(e.request, { ignoreSearch: true })) || Response.error(); }
  })());
});
