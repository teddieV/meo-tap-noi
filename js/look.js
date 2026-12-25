// Tra từ: trang Tra từ, chạm vào từ trong bài đọc, và đọc bài người học tự dán.
import { ICON } from './art.js';
import { WORDS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { IPA, FIXED } from './ipa.js';
import { toCard } from './am.js';
import { loadDict, lookup, phraseAt, suggest, nearest, trimQuery, isVietnamese } from './dict.js';
import { cleanWord } from './store.js';
import { plain, tokens } from './text.js';
import { dayKey } from './srs.js';
import { stopAll } from './speech.js';
import { app, h, button, link, iconButton, toast, persist, say, show, title, top, wordPicture } from './ui.js';
import { wordImage } from './hinh-tu.js';
import { peek } from './meo.js';
import { loadLevels, levelWord } from './bac.js';
import { fromVietnamese, frequency } from './viet-anh.js';

/** Nhãn chỉ nói cách đọc, không lộ nghĩa, nên mặt trước thẻ vẫn hiện. */
const FORMS = new Set(['nói nhanh', 'nhấn mạnh', 'trước nguyên âm']);
const keyOf = w => tokens(w).join(' ');
const TAUGHT = new Map(Object.values({ ...TOPIC_WORDS, ...WORDS }).map(w => [keyOf(w.word), w]));
const own = (table, key) => Object.hasOwn(table, key) ? table[key] : '';
/** Từ lưu từ trước có thể mang phiên âm cũ, nên bản sửa tay được ưu tiên. */
export const ipaOf = w => ((w.id?.startsWith('toi-') && own(FIXED, w.word.toLowerCase())) || w.ipa || own(IPA, w.word))
  .split(';').map(x => { const [sound, note] = x.split('~'), s = toCard(sound, w.word); return s && (note ? `${s}~${note}` : s); }).filter(Boolean).join(';');
/** Phiên âm. Nhiều cách đọc thì ghi kèm nghĩa: /kloʊs/ gần, /kloʊz/ đóng. front: mặt trước thẻ, giấu nghĩa để không lộ đáp án. */
export function ipaText(w, front = false) {
  const all = ipaOf(w).split(';').filter(Boolean).map(x => x.split('~'));
  return all.map(([sound, note], i) => h('span', {}, `/${sound}/${all.length > 1 && note && (!front || FORMS.has(note)) ? ` ${note}` : ''}${i < all.length - 1 ? ',' : ''}`));
}
export const ipaLine = (w, front) => ipaOf(w) && h('p.ipa', {}, ipaText(w, front));

/** Thêm vào Từ của tôi và lịch ôn. Trả 'co-roi' nếu đã có, null nếu chưa dùng được. */
export function addOwn({ word, vi, en = '', ipa = '' }) {
  if (app.state.own.some(w => keyOf(w.word) === keyOf(word))) return 'co-roi';
  const id = `toi-${Math.max(0, ...app.state.own.map(w => +w.id.slice(4))) + 1}`, w = cleanWord({ id, word, vi, en, ipa });
  if (!w || app.state.own.length >= 2000) return null;
  app.state.own.unshift(w); app.state.cards[id] = { step: 0, due: dayKey(), lapses: 0 };
  return persist() ? w : null;
}

/** Từ trong app có hình riêng, để mục tra từ mượn hình. Từ ở chủ đề trước, rồi từ theo bậc. */
const pictured = word => Object.values(TOPIC_WORDS).find(w => keyOf(w.word) === keyOf(word) && wordImage(w)) ?? levelWord(`bac-${word.toLowerCase()}`);
/** Một mục từ điển: phiên âm, các nghĩa, nút lưu từng nghĩa. */
function entry(hit, context = '') {
  const taught = TAUGHT.get(keyOf(hit.word)), box = h('div.entry');
  const senses = [...(taught ? [{ pos: '', vi: taught.vi }] : []), ...hit.senses.filter(s => s.vi !== taught?.vi)];
  const draw = all => {
    const mine = app.state.own.find(w => keyOf(w.word) === keyOf(hit.word));
    const save = s => {
      const r = addOwn({ word: hit.word, vi: s.vi, en: context.length <= 200 ? context : '', ipa: ipaOf(hit) });
      if (r === 'co-roi') toast('Từ này đã có trong Từ của tôi.'); else if (r) toast(`Đã lưu “${r.word}”. Từ này sẽ có trong lượt ôn.`); else toast('Chưa lưu được từ này.');
      draw(all);
    };
    box.replaceChildren(
      h('div.word-row', {}, h('div', {}, h('p.en', { lang: 'en' }, hit.word), ipaLine(hit)), iconButton(`Nghe “${hit.word}”`, () => say(hit.word), 'play')),
      mine ? h('p.saved', {}, `Đã lưu với nghĩa: ${mine.vi}`) : h('p.small', {}, senses.length > 1 ? 'Chọn nghĩa hợp với câu để lưu.' : 'Lưu lại để ôn sau.'), ...[wordPicture(pictured(hit.word), 'ben')].filter(Boolean),
      h('ul.senses', {}, senses.slice(0, all ? 99 : 5).map(s => h('li', {}, h('p', {}, s.pos && h('span.small', {}, s.pos + ' '), s.vi), !mine && h('button.save', { type: 'button', onclick: () => save(s), 'aria-label': `Lưu nghĩa: ${s.vi}` }, 'Lưu')))),
      ...(senses.length > 5 && !all ? [button(`Xem thêm ${senses.length - 5} nghĩa`, () => draw(true), '.text')] : []));
  };
  draw(false);
  return box;
}
const failed = 'Chưa tải được từ điển. Kiểm tra mạng rồi thử lại, chỉ cần tải một lần.';

/* ---------- Chạm vào từ trong bài đọc ---------- */
async function openSheet(words, i, sentence) {
  const body = h('div.sheet-body', { 'aria-live': 'polite' }, h('p', {}, 'Đang mở từ điển…'));
  const box = h('dialog.sheet', { 'aria-label': `Tra từ ${words[i]}`, onclick: e => { if (e.target === box) box.close(); }, onclose: () => box.remove() }, body, h('div.row', {}, button('Đóng', () => box.close(), '.btn')));
  document.querySelector('main').append(box); box.showModal();
  try { await Promise.all([loadDict(), loadLevels().catch(() => {})]); } catch { body.replaceChildren(h('p.warn', {}, failed)); return; }
  const one = lookup(words[i]), many = phraseAt(words, i);
  const hits = [many, one, one?.base && lookup(one.base)].filter((x, n, a) => x && a.findIndex(y => y?.word === x.word) === n);
  body.replaceChildren(...(hits.length ? hits.map(x => entry(x, sentence)) : [h('p.en', { lang: 'en' }, words[i]), h('p', {}, 'Từ này chưa có trong từ điển. Có thể là tên riêng.')]));
}
/** Biến các đoạn văn (có thể có {từ tô vàng}) thành chữ chạm được. */
export function tappable(paragraphs) {
  return paragraphs.map(source => {
    const words = [], at = [], sentences = [''];
    const p = h('p'); let into = p;
    for (const [t] of source.matchAll(/[{}]|[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*|[^\p{L}\p{N}{}]+/gu)) {
      if (t === '{') { into = h('mark'); p.append(into); continue; }
      if (t === '}') { into = p; continue; }
      if (/^[\p{L}\p{N}]/u.test(t)) { into.append(h('span.w', { 'data-i': words.length }, t)); words.push(t); at.push(sentences.length - 1); } else into.append(t);
      const cut = /^([.!?…]+["”’)]*)(\s+[\s\S]*)?$/.exec(t);
      sentences[sentences.length - 1] += cut ? cut[1] : t;
      if (cut) sentences.push((cut[2] ?? '').trim());
    }
    p.addEventListener('click', e => { const w = e.target.closest('.w'); if (w && !String(getSelection())) { stopAll(); openSheet(words, +w.dataset.i, sentences[at[w.dataset.i]].trim()); } });
    return p;
  });
}
export const tapTip = () => h('p.small', {}, 'Chạm vào từ bất kỳ để xem nghĩa và lưu lại.');

/** Hai nút đọc to cả bài, dừng được. */
export function aloud(paragraphs) {
  let turn = 0;
  const start = async () => {
    const mine = ++turn, view = app.view;
    for (const s of paragraphs.flatMap(p => plain(p).match(/[^.!?]+[.!?]+[”’"]?|[^.!?]+$/g) ?? [])) if (mine !== turn || view !== app.view || (s.trim() && !await say(s.trim()))) return;
  };
  return h('div.row', {}, button('Nghe cả bài', start, '.btn', 'play'), button('Dừng', () => { turn++; stopAll(); }, '.btn'));
}

/* ---------- Trang Tra từ ---------- */
/** Kết quả tra từ tiếng Việt: chạm vào một từ để mở mục đầy đủ. */
const wordList = (label, found, open) => h('ul.viet', { 'aria-label': label }, found.map(x => h('li', {}, h('button', { type: 'button', onclick: () => open(x.word) }, h('b', { lang: 'en' }, x.word), h('span', {}, x.vi)))));
export function lookupScreen(first = '') {
  const out = h('div', { 'aria-live': 'polite' }), more = h('ul.chips');
  let ready = false, start = ''; try { start = decodeURIComponent(first).slice(0, 60); } catch { /* đường dẫn lạ */ }
  const input = h('input.field', { type: 'search', value: start, autocapitalize: 'none', autocomplete: 'off', spellcheck: false, lang: 'en', maxLength: 60 });
  const draw = async () => {
    const q = trimQuery(input.value);
    page.classList.toggle('gon', !!q); more.replaceChildren();
    if (!q) return out.replaceChildren();
    if (!ready) out.replaceChildren(h('p', {}, 'Đang mở từ điển…'));
    try { await Promise.all([loadDict(), loadLevels().catch(() => {})]); ready = true; } catch { out.replaceChildren(h('p.warn', {}, failed)); return; }
    if (q !== trimQuery(input.value) || !page.isConnected) return;
    const open = word => { input.value = word; draw(); scrollTo(0, 0); };
    const viet = isVietnamese(q), hit = viet ? null : lookup(q), found = fromVietnamese(q, 20), whole = found.filter(x => x.whole), vietList = list => wordList(`Từ tiếng Anh cho “${q}”`, list, open);
    if (viet || !hit && whole.length) return out.replaceChildren(found.length ? vietList(found) : h('p', {}, `Chưa có từ tiếng Anh nào khớp “${q}”. Thử cụm ngắn hơn.`));
    const others = suggest(q).filter(n => n !== hit?.word.toLowerCase());
    if (!hit && !others.length) { // không có thì chỉ đường: từng từ trong cụm, hoặc từ gần giống
      const row = x => { const e = lookup(x); return e && { word: e.word, vi: (TAUGHT.get(keyOf(e.word)) ?? e.senses[0]).vi }; }, often = frequency();
      const each = q.includes(' ') ? [...new Map(tokens(q).map(t => row(t) ?? row(nearest(t, often, 1)[0] ?? '')).filter(Boolean).map(x => [x.word, x])).values()] : [], near = q.includes(' ') ? [] : nearest(q, often).map(row).filter(Boolean);
      if (each.length) return out.replaceChildren(h('p', {}, `Chưa có cả cụm “${q}”. Xem từng từ:`), wordList(`Các từ trong “${q}”`, each, open));
      if (near.length) return out.replaceChildren(h('p', {}, `Không tìm thấy “${q}”. Có phải bạn muốn tìm:`), wordList('Từ gần giống', near, open));
    }
    out.replaceChildren(hit ? entry(hit) : h('p', {}, others.length ? 'Chọn một từ bên dưới, hoặc gõ tiếp.' : `Không tìm thấy “${q}”. Kiểm tra lại chính tả, hoặc thử từ ngắn hơn.`), hit && whole.length ? h('section.nguoc', {}, h('p.small', {}, `Nếu “${q}” là tiếng Việt không dấu:`), vietList(whole.slice(0, 3))) : '');
    more.replaceChildren(...others.map(n => h('li', {}, button(n, () => open(n), '.chip'))));
  };
  input.addEventListener('input', draw);
  const page = h('div.man.tra', {}, h('header.dau', {}, h('a.back', { href: '#/', 'aria-label': 'Quay lại', html: ICON.back }), title('Tra từ')),
    h('div.giua', {}, peek('trang'), h('div.chop', {}, h('div.card.the', {}, h('label', {}, h('span', {}, 'Từ tiếng Anh hoặc tiếng Việt'), input), out, more,
      h('p.small', {}, 'Từ điển mở nên có nghĩa cũ hoặc chưa sát. Chọn nghĩa hợp với câu bạn đang đọc.')))));
  show(page); loadLevels().catch(() => {}); loadDict().then(() => { ready = true; }, () => {}); // tải trước, gõ là có ngay
  if (start) draw(); else input.focus({ preventScroll: true });
}

/* ---------- Đọc bài tự dán ---------- */
export function pasteScreen(edit = false) {
  const text = app.state.text;
  if (text && !edit) {
    const paragraphs = text.split(/\n+/).map(p => p.replace(/[{}]/g, '').trim()).filter(Boolean);
    return show(top('Bài của bạn', '#/luyenthem'), h('div.lesson', {}, tapTip(), h('div.passage.gap', { lang: 'en' }, tappable(paragraphs)), h('div.gap', {}, aloud(paragraphs)), h('div.row.gap', {}, button('Đổi bài khác', () => pasteScreen(true), '.btn'), link('Xem Từ của tôi', '#/tuvung/toi', '.btn'))));
  }
  const area = h('textarea.field', { rows: 10, maxLength: 20000, lang: 'en', value: text }), note = h('p.warn', { role: 'alert', hidden: true });
  const read = () => {
    if (!tokens(area.value).length) { note.textContent = 'Dán một đoạn tiếng Anh vào đây trước đã.'; note.hidden = false; return area.focus(); }
    app.state.text = area.value.trim(); if (persist()) pasteScreen();
  };
  show(top('Đọc bài của bạn', '#/luyenthem'), h('div.lesson.form', {}, h('p', {}, 'Chép một bài báo, email hay lời bài hát tiếng Anh rồi dán vào đây. Khi đọc, chạm vào từ lạ để xem nghĩa.'),
    h('label', {}, 'Bài tiếng Anh', area), note, h('div.row', {}, button('Đọc bài', read, '.btn.main')), h('p.small', {}, 'Bài chỉ nằm trên máy này. Dài nhất 20.000 ký tự.')));
}

/** Gợi ý nghĩa khi tự thêm từ. */
export function meaningHints(word, vi, en) {
  const box = h('ul.chips', { 'aria-label': 'Nghĩa gợi ý' });
  let t = 0;
  const draw = async () => {
    const q = word.value.trim(); if (!q) return box.replaceChildren();
    try { await loadDict(); } catch { return; }
    if (q !== word.value.trim()) return;
    const hit = lookup(q), taught = TAUGHT.get(keyOf(q)), list = [...new Set([...(taught ? [taught.vi] : []), ...(hit?.senses.map(s => s.vi) ?? [])])].slice(0, 5);
    box.replaceChildren(...list.map(s => h('li', {}, button(s, () => { vi.value = s; en.focus(); }, '.chip'))));
  };
  word.addEventListener('input', () => { clearTimeout(t); t = setTimeout(draw, 250); });
  return box;
}
/** Phiên âm nếu từ điển đã mở sẵn. */
export const findIpa = word => { const hit = lookup(word); return hit && keyOf(hit.word) === keyOf(word) ? hit.ipa : ''; };
