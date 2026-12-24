// Mèo cam, trắng, tam thể chỉ đứng ở màn chọn và tra từ, chỉ biết chớp mắt. Mèo con thì ngủ, thở bằng CSS.
const CREW = { cam: 'hinh/meo-cam.webp', trang: 'hinh/meo-trang.webp', tamthe: 'hinh/meo-tamthe.webp', con: 'hinh/meo-con.webp' };
// Mèo đen ngó qua thẻ và phản ứng. Mỗi lúc chỉ có một con mèo và một phản ứng: phản ứng mới tới thì phản ứng cũ dừng ngay.
const FACES = { thuong: 'hinh/meo.webp', nham: 'hinh/meo-nham.webp', xuong: 'hinh/meo-xuong.webp', cuoi: 'hinh/meo-cuoi.webp', nghieng: 'hinh/meo-nghieng.webp', gio: 'hinh/meo-gio.webp' };
const MOTION = ['nhun', 'ngo', 'mung'], BLINK = 140, TYPING = 1500;
let cat = null, img = null, rest = 'thuong', blinkTimer, faceTimer, next = null, hold = false, kept = null;
let set = FACES;
const face = name => { if (img && set[name] && img.getAttribute('src') !== set[name]) img.src = set[name]; };
/** Tải sẵn các mặt mèo để đổi hình không chớp. */
const preload = () => { kept ??= new Map(); if (!kept.has(set.thuong)) kept.set(set.thuong, Object.values(set).map(src => { const i = new Image(); i.src = src; return i; })); };
function blink() {
  clearTimeout(blinkTimer);
  blinkTimer = setTimeout(() => {
    if (!cat?.isConnected) return;
    if (rest === 'thuong' || rest === 'xuong') { face('nham'); faceTimer = setTimeout(() => face(rest), BLINK); }
    blink();
  }, 5000 + Math.random() * 4000);
}
function settle(name) { clearTimeout(faceTimer); rest = name; face(name); }
/** Một con mèo mới cho màn mới, mặc định là mèo đen. who: cam, trang, tamthe, con. Thiếu ảnh thì ẩn đi. */
export function peek(who) {
  clearTimeout(blinkTimer); clearTimeout(faceTimer);
  cat = document.createElement('div'); cat.className = 'meo' + (who ? ' ' + who : '');
  set = !who ? FACES : who === 'con' ? { thuong: CREW.con } : { thuong: CREW[who], nham: CREW[who].replace('.webp', '-nham.webp') }; img = document.createElement('img');
  Object.assign(img, { alt: '', width: 390, height: who === 'con' ? 250 : 334, src: set.thuong }); rest = 'thuong';
  const mine = cat, plain = set.thuong; img.addEventListener('error', e => { if (e.target.getAttribute('src') === plain) mine.hidden = true; else e.target.src = plain; });
  cat.append(img); preload(); if (set.nham) blink();
  if (next) { const name = next; next = null; react(name); if (name !== 'gio' && !hold) faceTimer = setTimeout(() => settle('thuong'), 760); }
  return cat;
}
/** Phản ứng ngay: cuoi, nghieng hoặc gio. Chuyển động dưới 0,8 giây, nét mặt giữ tới khi sang thẻ khác. */
export function react(name) {
  if (!cat || set !== FACES) return;
  settle(name); cat.classList.remove(...MOTION); void cat.offsetWidth;
  cat.classList.add({ cuoi: 'nhun', nghieng: 'ngo', gio: 'mung' }[name]);
}
/** Vểnh tai nghe lúc người học đang nói vào micro, xong thì về mặt thường. */
export const listening = on => { if (cat && set === FACES) settle(on ? 'nghieng' : 'thuong'); };
/** Phản ứng ở màn kế tiếp, vì bấm Nhớ hay Chưa nhớ là sang thẻ mới liền. null thì bỏ. stay: giữ nét mặt cả màn, dùng cho màn kết quả. */
export const reactNext = (name, stay = false) => { next = name; hold = stay; };
/** Đang gõ: nhìn xuống ô gõ, ngừng tay một lúc thì ngẩng lên. */
export function lookDown() {
  if (!cat || rest !== 'thuong' && rest !== 'xuong') return;
  settle('xuong'); faceTimer = setTimeout(() => settle('thuong'), TYPING);
}
