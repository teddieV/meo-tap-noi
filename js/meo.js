// Mèo đen ngó qua thẻ và phản ứng. Mỗi lúc chỉ có một con mèo và một phản ứng: phản ứng mới tới thì phản ứng cũ dừng ngay.
const FACES = { thuong: 'hinh/meo.webp', nham: 'hinh/meo-nham.webp', xuong: 'hinh/meo-xuong.webp', cuoi: 'hinh/meo-cuoi.webp', nghieng: 'hinh/meo-nghieng.webp', gio: 'hinh/meo-gio.webp' };
const MOTION = ['nhun', 'ngo', 'mung'], BLINK = 140, TYPING = 1500;
let cat = null, img = null, rest = 'thuong', blinkTimer, faceTimer, next = null, kept = null;
const face = name => { if (img && img.getAttribute('src') !== FACES[name]) img.src = FACES[name]; };
/** Tải sẵn các mặt mèo để đổi hình không chớp. */
const preload = () => { kept ??= Object.values(FACES).map(src => { const i = new Image(); i.src = src; return i; }); };
function blink() {
  clearTimeout(blinkTimer);
  blinkTimer = setTimeout(() => {
    if (!cat?.isConnected) return;
    if (rest === 'thuong' || rest === 'xuong') { face('nham'); faceTimer = setTimeout(() => face(rest), BLINK); }
    blink();
  }, 5000 + Math.random() * 4000);
}
function settle(name) { clearTimeout(faceTimer); rest = name; face(name); }
/** Một con mèo mới cho màn mới. Thiếu ảnh thì ẩn đi. */
export function peek() {
  clearTimeout(blinkTimer); clearTimeout(faceTimer);
  cat = document.createElement('div'); cat.className = 'meo'; img = document.createElement('img');
  Object.assign(img, { alt: '', width: 390, height: 334, src: FACES.thuong }); rest = 'thuong';
  const mine = cat; img.addEventListener('error', e => { if (e.target.getAttribute('src') === FACES.thuong) mine.hidden = true; else e.target.src = FACES.thuong; });
  cat.append(img); preload(); blink();
  if (next) { const name = next; next = null; react(name); if (name !== 'gio') faceTimer = setTimeout(() => settle('thuong'), 760); }
  return cat;
}
/** Phản ứng ngay: cuoi, nghieng hoặc gio. Chuyển động dưới 0,8 giây, nét mặt giữ tới khi sang thẻ khác. */
export function react(name) {
  if (!cat) return;
  settle(name); cat.classList.remove(...MOTION); void cat.offsetWidth;
  cat.classList.add({ cuoi: 'nhun', nghieng: 'ngo', gio: 'mung' }[name]);
}
/** Phản ứng ở màn kế tiếp, vì bấm Nhớ hay Chưa nhớ là sang thẻ mới liền. null thì bỏ. */
export const reactNext = name => { next = name; };
/** Đang gõ: nhìn xuống ô gõ, ngừng tay một lúc thì ngẩng lên. */
export function lookDown() {
  if (!cat || rest !== 'thuong' && rest !== 'xuong') return;
  settle('xuong'); faceTimer = setTimeout(() => settle('thuong'), TYPING);
}
