// Những thứ mọi màn hình dùng chung. app.state là tiến độ của người học.
import { load, save } from './store.js';
import { speak, noEnglishVoice } from './speech.js';
import { cat, ICON } from './art.js';

const NAME = 'Mèo Học Tiếng Anh';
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
export const top = (text, back = '#/') => h('header.bar', {}, h('a.back', { href: back, 'aria-label': 'Quay lại', html: ICON.back }), title(text));
export const slots = template => template.split(/\{([^}]+)\}/).map((x, i) => i % 2 ? h('mark', {}, x) : x);


/** Màn hình báo xong. */
export function finished(heading, text, back = '#/', label = 'Về bản đồ', extra) {
  app.view++;
  show(h('div.finish', {}, h('div.listener', { html: cat('happy') }), title(heading), h('p', {}, text),
    h('div.row', {}, link(label, back, '.btn.main'), extra)));
}
