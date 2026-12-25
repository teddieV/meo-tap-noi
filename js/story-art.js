// Cảnh trong truyện, khung 1600×900, dựng bằng thiet-ke/nguon/truyen-mai.py. Phần chính nằm giữa để màn hình dọc vẫn thấy đủ.
// Mỗi cảnh một ảnh nền. Nét mặt và chỗ ngồi khác là mảnh nhỏ đặt chồng lên đúng chỗ.
/** Mảnh nào nằm ở đâu: x, y, rộng, cao. Dòng này do truyen-ghep.py in ra. */
export const PIECES = {
  'sang-mai-cuoi': [642, 272, 286, 184],
  'sang-mai-hoang': [642, 272, 286, 184],
  'sang-mai-met': [642, 272, 286, 171],
  'sang-muc-vui': [990, 354, 167, 114],
  'ngay-mai-cuoi': [642, 272, 286, 184],
  'ngay-mai-hoang': [642, 272, 286, 184],
  'ngay-mai-met': [642, 272, 286, 171],
  'ngay-muc-vui': [990, 354, 167, 114],
  'ngay-muc-trong': [949, 286, 246, 333],
  'ngay-may': [413, 277, 254, 327],
  'ngay-may-vui': [462, 343, 164, 113],
  'toi-mai-cuoi': [642, 271, 286, 184],
  'toi-mai-hoang': [642, 271, 286, 186],
  'toi-mai-met': [642, 271, 286, 172],
  'toi-muc-vui': [990, 354, 167, 114],
  'toi-muc-trong': [949, 286, 246, 334],
  'toi-may': [413, 277, 254, 328],
  'toi-may-vui': [462, 343, 164, 113],
  'cho-mai-cuoi': [642, 271, 286, 185],
  'cho-mai-hoang': [642, 271, 286, 186],
  'cho-mai-met': [642, 271, 286, 172],
  'cho-muc-vui': [989, 386, 167, 114],
};
/** Tên các ảnh cần cho một cảnh, từ dưới lên. */
export function layers({ at, time, mood, meoAt, meoMood }) {
  const scene = at === 'phong' ? time : at, up = meoAt === 'may', glad = meoMood === 'happy';
  return [scene, ...[mood && `mai-${mood}`, up && 'muc-trong', up && 'may', glad && (up ? 'may-vui' : 'muc-vui')].filter(Boolean).map(x => `${scene}-${x}`).filter(x => PIECES[x])];
}
const image = n => { const [x, y, w, h] = PIECES[n] ?? [0, 0, 1600, 900]; return `<image href="hinh/truyen/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`; };
export const picture = s => { const [base, ...rest] = layers(s); return `<svg class="picture" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${image(base)}<g>${rest.map(image).join('')}</g></svg>`; };
/** Vẽ cảnh vào khung. Vẫn cảnh cũ thì chỉ thay các mảnh, nền giữ nguyên nên không chớp. */
export function paint(box, s) {
  const [base, ...rest] = layers(s), g = box.querySelector('g');
  if (box.dataset.scene !== base || !g) { box.dataset.scene = base; box.innerHTML = picture(s); } else if (box.dataset.top !== rest.join()) g.innerHTML = rest.map(image).join('');
  box.dataset.top = rest.join();
}
/** Tải sẵn ảnh cả truyện: đổi cảnh không phải chờ, và đang đọc mà mất mạng vẫn đủ hình. */
let kept;
export const preload = () => { kept ??= ['sang', 'ngay', 'ho', 'cho', 'toi', ...Object.keys(PIECES)].map(n => { const i = new Image(); i.src = `hinh/truyen/${n}.webp`; return i; }); };
