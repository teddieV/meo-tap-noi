// Những thứ mọi màn hình dùng chung. app.state là tiến độ của người học.
import { cardImage, missing } from './hinh-tu.js';
import { load, save } from './store.js';
import { speak, noEnglishVoice } from './speech.js';
import { ICON } from './art.js';
import { peek, reactNext } from './meo.js';
import { sound } from './tieng.js';

export const NAME = 'Mèo Học Tiếng Anh';
const main = document.querySelector('main');
export const app = { state: load(), view: 0, walkFrom: null, route: null };

export function h(tag, attrs = {}, ...kids) {
  const [name, ...classes] = tag.split('.'), el = document.createElement(name);
  if (classes.length) el.className = classes.join(' ');
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // chỉ dùng cho hình trong art.js
    else if (k in el && k !== 'list') el[k] = v;
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter(k => k != null && k !== false));
  return el;
}
export const button = (label, onclick, cls = '', icon) => h('button' + cls, { type: 'button', onclick }, icon && h('span.icon', { html: ICON[icon] }), label);
export const link = (label, href, cls = '') => h('a' + cls, { href }, label);
/** Nút chỉ có hình, tên đọc bằng aria-label. */
export const iconButton = (label, onclick, icon) => h('button.round', { type: 'button', onclick, 'aria-label': label, title: label, html: ICON[icon] });
export function toast(text) {
  const t = document.querySelector('#toast'); t.textContent = text; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 5000);
}
export const persist = () => { const ok = save(app.state); if (!ok) toast('Máy không cho lưu tiến độ. Hãy tắt chế độ ẩn danh hoặc giải phóng bộ nhớ.'); return ok; };
export const go = hash => { if (location.hash === hash) app.route(); else location.hash = hash; };
export async function say(text, slow = false) {
  if (noEnglishVoice()) return void toast('Máy chưa có giọng đọc tiếng Anh. Xem cách cài trong Cài đặt.');
  return speak(text, { rate: slow ? 0.7 : app.state.settings.rate, voice: app.state.settings.voice });
}
export function show(...nodes) {
  main.replaceChildren(...nodes.flat());
  scrollTo(0, 0);
  const h1 = main.querySelector('h1'); h1?.focus({ preventScroll: true });
  document.title = h1 && h1.textContent !== NAME ? `${h1.textContent} – ${NAME}` : NAME;
}
export const title = (text, cls = '') => h('h1' + cls, { tabIndex: -1 }, text);
/** Thanh tiến độ. count như "Câu 2/5"; chuỗi rỗng thì giữ mức cũ; không có thì không vẽ. */
let last = {};
function track(count) {
  const key = location.hash, m = /(\d+)\/(\d+)/.exec(count), old = last.key === key ? last.at : null;
  const at = m ? (m[1] - 1) / m[2] : count === '' ? old : null;
  last = { key, at };
  if (at == null) return null;
  return h('div.track', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.max(at * 100, 3)}%;--from:${Math.max((old ?? at) * 100, 3)}%` }));
}
/** Đầu trang. count: số câu đang làm, nếu có. */
export const top = (text, back = '#/', count) => h('header.bar', {}, h('div.bar-in', {}, h('a.back', { href: back, 'aria-label': 'Quay lại', html: ICON.back }), title(text)), track(count));
/** Khung chung: tên phần, hướng dẫn, số thứ tự. u là đường quay lại, một bài trong khóa, hoặc null. */
export const frame = (u, name, guide, count, ...body) => show(top(name, typeof u === 'string' ? u : u ? `#/hoc/${u.id}` : '#/', count), h('div.lesson', {}, h('p.guide', {}, h('b', {}, guide), count ? ' ' + count : ''), body));
/** Một cách ghi tiến độ cho mọi màn. “học” cho chủ đề, “qua” cho bậc vì gồm cả từ đã biết sẵn. */
export const progress = (n, all, verb = 'qua') => n ? `Đã ${verb} ${n.toLocaleString('vi-VN')}/${all.toLocaleString('vi-VN')} từ` : `${all.toLocaleString('vi-VN')} từ`;
export const paperImage = id => h('img.hinh', { src: `hinh/chu-de/${id}.webp`, alt: '', width: 320, height: 320, decoding: 'async', onerror: e => { e.target.style.visibility = 'hidden'; } });
/** Hình của từ trên thẻ. cls: to (thẻ từ mới) hay ben (cạnh nghĩa). Không có hoặc tải hỏng thì không để lại gì. */
export const wordPicture = (w, cls) => { const src = cardImage(w); return src && h(`img.anh-tu.${cls}`, { src, alt: '', width: 320, height: 320, onerror: e => { missing.add(src); e.target.remove(); } }); };
/** Tờ giấy trượt lên để xem lại bài đọc hay quy tắc mà không rời câu đang làm. */
export function sheet(label, ...body) {
  const box = h('dialog.sheet.phang', { 'aria-label': label, onclick: e => { if (e.target === box) box.close(); }, onclose: () => box.remove() }, h('div.sheet-body', {}, body), h('div.row', {}, button('Đóng', () => box.close(), '.btn')));
  main.append(box); box.showModal();
}
/** Màn chọn: cảnh làng và một thẻ mời ở trên (bên trái khi màn rộng), danh sách ở dưới. */
export const scenePage = (who, heading, back, card, ...below) => show(h('div.chon', {},
  h('div.canh', {}, h('header.dau', {}, h('a.back', { href: back, 'aria-label': 'Quay lại', html: ICON.back }), title(heading)), h('div.giua', {}, peek(who), h('div.chop', {}, card))),
  h('div.duoi', {}, below)));
/**
 * Màn tập trung: cảnh làng giấy phía sau, một thẻ giấy ở giữa, nút nằm ở đáy.
 * count như “3/5”; chuỗi rỗng thì giữ vạch cũ. tag: nhãn dán ở mép thẻ. bar: hàng nút, bỏ trống nếu nút nằm trong thẻ.
 */
let kept = {};
const marks = at => at[1] <= 10 ? Array.from({ length: at[1] }, (_, i) => h('i' + (i + 1 < at[0] ? '.xong' : i + 1 === at[0] ? '.dang' : ''))) : h('i', {}, h('u', { style: `width:${Math.max((at[0] - 1) / at[1] * 100, 2)}%` }));
/** Đổi số thứ tự mà không dựng lại màn. */
export function setCount(count) {
  const at = count.split('/').map(Number); kept = { key: location.hash, at };
  main.querySelector('.vach').replaceChildren(...[marks(at)].flat()); main.querySelector('.dau b').lastChild.data = count;
}
/** Thẻ từ mới có câu dài: thu hình vừa đủ để nút không che dòng cuối. Chữ giữ nguyên cỡ. */
function fitPicture() {
  const pic = main.querySelector('.man>.giua .the>.anh-tu.to');
  if (!pic) return;
  pic.style.height = '';
  const over = pic.closest('.man').offsetHeight - innerHeight; // không tính hiệu ứng đang chạy
  if (over > 0 && innerHeight > 480) pic.style.height = `${Math.max(pic.offsetHeight - over, 72)}px`;
}
addEventListener('resize', fitPicture); document.fonts?.addEventListener('loadingdone', fitPicture); // chữ tải xong thì đo lại
export function stage({ u, name, guide, count, tag }, card, bar) {
  const m = /(\d+)\/(\d+)/.exec(count), key = location.hash, at = m ? [+m[1], +m[2]] : kept.key === key ? kept.at : null;
  kept = { key, at };
  const line = at && marks(at);
  card.classList.add('the'); if (tag) card.prepend(h('p.nhan', {}, tag));
  show(h('div.man', {}, h('header.dau', {}, h('a.back', { href: typeof u === 'string' ? u : u ? `#/hoc/${u.id}` : '#/', 'aria-label': 'Quay lại', html: ICON.back }), title(name, '.sr'), h('div.vach', { 'aria-hidden': 'true' }, line), m && h('b', {}, h('span.sr', {}, 'Mục '), m[0])),
    h('p.sr', {}, guide), h('div.giua', {}, peek(), h('div.chop', {}, card)), bar));
  fitPicture();
}
/** Bề ngang ước chừng của một từ: m, w rộng hơn; i, l, t, r hẹp hơn. Từ quá rộng thì thu chữ để không gãy giữa từ. */
const wide = word => word.split(/[\s-]/).some(x => [...x].reduce((n, c) => n + (/[mw]/i.test(c) ? 1.5 : /[ijltrf]/i.test(c) ? .6 : 1), 0) > 10.5);
/** Từ, phiên âm và nút nghe nằm cùng hàng. */
export const wordHead = (word, ipa, listen) => h('div.dong', {}, h('div', {}, h('p.en.tu' + (wide(word) ? '.dai' : ''), { lang: 'en' }, word), ipa), h('button.nghe', { type: 'button', onclick: listen, 'aria-label': `Nghe “${word}”`, html: ICON.play }));
/** Chỗ trống trong câu: một gạch đậm, trình đọc màn hình đọc là “chỗ trống”. */
export const gaps = (text, mark) => text.split(mark).flatMap((x, i) => i ? [h('span.trong', { role: 'img', 'aria-label': 'chỗ trống', lang: 'vi' }, '_____'), x] : x);
export const slots = template => template.split(/\{([^}]+)\}/).map((x, i) => i % 2 ? h('mark', {}, x) : x);

/** Màn hình báo xong: thẻ giấy và mèo như lúc ôn, một nút chính ở đáy. second: nút phụ. swap: nút phụ mới là nút chính. third: nút thêm. mood: mèo phản ứng gì, null thì chỉ chớp mắt, ngu thì mèo con nằm ngủ trên thẻ. */
export function finished(heading, text, back = '#/', label = 'Về trang chính', second, swap = false, third, mood = 'gio') {
  const nap = mood === 'ngu'; app.view++; reactNext(nap ? null : mood, true); if (mood === 'gio') sound('xong');
  const first = link(label, back, '.btn'), [main, ...rest] = (swap ? [second, first, third] : [first, second, third]).flat().filter(Boolean);
  main.className = 'btn main'; for (const x of rest) x.className = 'wide' in x.dataset ? 'text rong' : 'text'; rest.sort((a, b) => b.classList.contains('rong') - a.classList.contains('rong'));
  show(h('div.man.bao-xong', {}, h('div.giua', {}, !nap && peek(), h('div.chop', {}, nap && peek('con'), h('div.card.the', {}, title(heading), h('p', {}, text)))), h('div.nut', {}, main, rest)));
}
export const failedScreen = back => show(h('div.man.bao-xong', {}, h('div.giua', {}, peek(), h('div.chop', {}, h('div.card.the', {}, title('Chưa tải được từ'), h('p', {}, 'Kiểm tra mạng rồi thử lại. Chỉ cần tải một lần.')))),
  h('div.nut', {}, button('Thử lại', () => app.route(), '.btn.main'), link('Quay lại', back, '.text'))));
