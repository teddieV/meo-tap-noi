// Có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu.
const CACHE = 'meo-tap-noi-57';
// Từ điển, bộ soát lỗi, nhạc nền, ảnh truyện: nặng nên chỉ tải khi dùng, giữ lại qua các bản. Đổi file trong data/, lib/, nhac/ hay hinh/truyen/ thì tăng số.
const LIB = 'thu-vien-11';
// Hình từng từ để kho riêng: vẽ lại một hình cũ thì tăng số này, từ điển không phải tải lại.
const PICS = 'thu-vien-hinh-2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/am.js', 'js/app.js', 'js/art.js', 'js/bac.js', 'js/cau-vi-du.js', 'js/chinh-ta.js', 'js/cong-thuc.js', 'js/course.js', 'js/dict.js', 'js/doc-theo.js', 'js/dong-nghia.js', 'js/grammar-screens.js', 'js/grammar.js', 'js/harper-worker.js', 'js/hinh-tu.js', 'js/home.js', 'js/ipa.js', 'js/kieu-on.js', 'js/lessons.js', 'js/lang.js', 'js/look.js', 'js/trung.js', 'js/tu-hay-gap.js', 'js/tu-khac.js', 'js/viet-anh.js', 'js/meo.js', 'js/ngu-phap-a.js', 'js/ngu-phap-b.js', 'js/ngu-phap-c.js', 'js/ngu-phap.js', 'js/nen-tang.js', 'js/nhac.js', 'js/nhip.js', 'js/on-tap.js', 'js/reference.js', 'js/speech.js', 'js/srs.js', 'js/store.js', 'js/story-art.js', 'js/story.js', 'js/study.js', 'js/talk.js', 'js/text.js', 'js/tieng.js', 'js/ui.js', 'js/vocab-more.js', 'js/vocab.js', 'js/words.js',
  'fonts/manrope-latin-wght-normal.woff2', 'fonts/manrope-latin-ext-wght-normal.woff2', 'fonts/manrope-vietnamese-wght-normal.woff2',
  'fonts/baloo-2-latin-600-normal.woff2', 'fonts/baloo-2-latin-ext-600-normal.woff2', 'fonts/baloo-2-vietnamese-600-normal.woff2', 'fonts/baloo-2-latin-800-normal.woff2', 'fonts/baloo-2-latin-ext-800-normal.woff2', 'fonts/baloo-2-vietnamese-800-normal.woff2',
  'hinh/nen.webp', 'hinh/meo.webp', 'hinh/meo-nham.webp', 'hinh/meo-xuong.webp', 'hinh/meo-cuoi.webp', 'hinh/meo-nghieng.webp', 'hinh/meo-gio.webp', 'hinh/meo-cam.webp', 'hinh/meo-cam-nham.webp', 'hinh/meo-trang.webp', 'hinh/meo-trang-nham.webp', 'hinh/meo-tamthe.webp', 'hinh/meo-tamthe-nham.webp', 'hinh/meo-con.webp', 'hinh/van-giay.webp', 'hinh/khuy.webp', 'hinh/mep-ngang.webp', 'hinh/mep-doc.webp',
  'hinh/chu-de/cong-viec.webp', 'hinh/chu-de/mua-sam.webp', 'hinh/chu-de/an-uong.webp', 'hinh/chu-de/ca-phe.webp', 'hinh/chu-de/suc-khoe.webp', 'hinh/chu-de/cam-xuc.webp', 'hinh/chu-de/di-lai.webp', 'hinh/chu-de/giao-duc.webp', 'hinh/chu-de/cong-nghe.webp', 'hinh/chu-de/moi-truong.webp', 'hinh/chu-de/gia-dinh.webp', 'hinh/chu-de/nha-o.webp', 'hinh/chu-de/the-thao.webp', 'hinh/chu-de/truyen-thong.webp', 'hinh/chu-de/phap-luat.webp', 'hinh/chu-de/tien-bac.webp', 'hinh/chu-de/khoa-hoc.webp', 'hinh/chu-de/van-hoa.webp', 'hinh/chu-de/thanh-pho.webp', 'hinh/chu-de/nghe-thuat.webp', 'hinh/chu-de/xa-hoi.webp',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => /^(meo-tap-noi|thu-vien)/.test(k) && k !== CACHE && k !== LIB && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/(data|lib|nhac|hinh\/(?:truyen|tu))\//.test(new URL(e.request.url).pathname)) return e.respondWith((async () => {
    const lib = await caches.open(e.request.url.includes('/hinh/tu/') ? PICS : LIB), kept = await lib.match(e.request.url, { ignoreSearch: true });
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
