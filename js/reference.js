// Khu tra cứu: bảng IPA, luyện nghe cặp âm, bảng công thức.
import { app, h, link, button, say, show, top, finished, go, stage, toast } from './ui.js';
import { SOUNDS, PAIRS } from './am.js';
import { FORMULAS, VERBS } from './cong-thuc.js';
import { shuffle, choices, verdict } from './study.js';
import { stopAll, noEnglishVoice } from './speech.js';
import { fold } from './text.js';

/* ---------- Bảng IPA ---------- */
function openSound([ipa, tip, words, note]) {
  const list = words.split(' ');
  const box = h('dialog.sheet', { 'aria-label': `Âm ${ipa}`, onclick: e => { if (e.target === box) box.close(); }, onclose: () => { stopAll(); box.remove(); } },
    h('div.sheet-body', {}, h('p.big-sound', {}, `/${ipa}/`), h('p', {}, tip), note && h('p.small', {}, note),
      h('div', {}, h('p.label', {}, 'Bấm để nghe trong từ'), h('div.row.gap-s', { lang: 'en' }, list.map(w => button(w, () => say(w), '.btn', 'play'))))),
    h('div.row', {}, button('Đóng', () => box.close(), '.btn.main')));
  document.querySelector('main').append(box); box.showModal();
}
export function ipaScreen(part) {
  if (part === 'luyen') return earScreen();
  show(top('Bảng IPA'), h('div.lesson.wide', {},
    h('p', {}, 'Bấm vào một âm để xem cách đặt miệng và nghe trong từ. Máy không đọc được âm đứng lẻ nên app đọc cả từ.'),
    h('div.row.gap-s', {}, link('Luyện phân biệt âm', '#/ipa/luyen', '.btn.main')),
    SOUNDS.map(([name, list], i) => h('section.gap', {}, h('h2.sub', {}, name), h('ul.sounds' + (i < 4 ? '.vowel' : ''), {}, list.map(s => h('li', {}, h('button', { type: 'button', onclick: () => openSound(s) }, h('b', {}, s[0]), ' ', h('span', { lang: 'en' }, s[2].split(' ')[0]))))))),
    h('section.gap', {}, h('h2.sub', {}, 'Ký hiệu khác'), h('dl', {}, h('dt', {}, 'ˈ'), h('dd', {}, 'Trọng âm chính: đọc mạnh âm tiết ngay sau dấu. Ví dụ /əˈbaʊt/.'), h('dt', {}, 'ˌ'), h('dd', {}, 'Trọng âm phụ, nhẹ hơn trọng âm chính.'), h('dt', {}, 'ː'), h('dd', {}, 'Dấu kéo dài trong sách và từ điển khác. App không ghi dấu này: iː chính là i trên thẻ, ɑː là ɑ, ɔː là ɔ, uː là u.'))),
    h('p.small.gap', {}, 'Bảng này theo giọng Mỹ, ký hiệu giống hệt phiên âm trên thẻ từ. Chỗ sách Anh-Anh ghi khác có ghi chú trong mỗi âm.')));
}
function earScreen() {
  if (noEnglishVoice()) { toast('Máy chưa có giọng đọc tiếng Anh. Xem cách cài trong Cài đặt.'); return go('#/ipa'); }
  const all = PAIRS.flatMap(([a, b, list]) => list.split('|').map(x => { const w = x.split(' '); return { a, b, w }; }));
  const round = shuffle(all).slice(0, 10);
  let i = 0, right = 0;
  const step = () => {
    stopAll(); app.view++;
    if (i === round.length) return finished(`Đúng ${right}/${round.length}`, 'Âm nào hay nhầm thì mở lại trong bảng IPA, xem cách đặt miệng rồi nghe lại.', '#/ipa', 'Về bảng IPA', button('Luyện lượt nữa', earScreen, '.btn'));
    const { a, b, w } = round[i], n = Math.random() < .5 ? 0 : 1, word = w[n], other = w[1 - n];
    stage({ u: '#/ipa', name: 'Phân biệt âm', guide: 'Bạn nghe thấy từ nào?', count: `${i + 1}/${round.length}` }, h('div.card', {}, h('p.hoi', {}, 'Bạn nghe thấy từ nào?'),
      h('div.row', {}, button('Nghe lại', () => say(word), '.btn', 'play'), button('Nghe chậm', () => say(word, true), '.btn', 'play')),
      choices([word, other], (ok, out) => { if (ok) right++; out.append(verdict(ok, ok ? 'Đúng rồi!' : `Đó là “${word}”.`), h('p', {}, h('b', { lang: 'en' }, w[0]), ` có âm /${a}/, `, h('b', { lang: 'en' }, w[1]), ` có âm /${b}/.`), h('div.row', {}, button(w[0], () => say(w[0]), '.btn', 'play'), button(w[1], () => say(w[1]), '.btn', 'play')), h('div.row', {}, button('Tiếp', () => { i++; step(); }, '.btn.main'))); })));
    say(word);
  };
  step();
}

/* ---------- Bảng công thức ---------- */
const VERB_TAB = 'Động từ bất quy tắc';
export function formulaScreen(at) {
  const tabs = [...FORMULAS.map(f => f[0]), VERB_TAB], tab = tabs[+at - 1] ?? tabs[0], out = h('div', { 'aria-live': 'polite' });
  const block = ([name, lesson, rows]) => h('section.fx', {}, h('h2', {}, name), h('dl', {}, rows.flatMap(([k, v]) => [h('dt', {}, k), h('dd' + (k === 'Ví dụ' ? '.example' : ''), {}, v)])), lesson && h('a', { href: `#/nguphap/${lesson}` }, 'Học và làm bài tập'));
  const verbs = list => h('div.table', { tabIndex: 0, role: 'region', 'aria-label': VERB_TAB }, h('table', {}, h('thead', {}, h('tr', {}, ['Nguyên mẫu', 'V2', 'V3', 'Nghĩa'].map(x => h('th', { scope: 'col' }, x)))), h('tbody', {}, list.map(([a, b, c, vi]) => h('tr', {}, h('td', { lang: 'en' }, a), h('td', { lang: 'en' }, b), h('td', { lang: 'en' }, c), h('td', {}, vi))))));
  const nav = h('nav.tabs.long', { 'aria-label': 'Nhóm công thức' }, tabs.map((t, i) => h('a', { href: `#/congthuc/${i + 1}`, 'aria-current': t === tab && 'page' }, t)));
  const draw = q => {
    const key = fold(q.trim()); nav.hidden = Boolean(key);
    if (!key) return out.replaceChildren(tab === VERB_TAB ? verbs(VERBS) : h('div.fxs', {}, FORMULAS.find(f => f[0] === tab)[1].map(block)));
    const found = FORMULAS.flatMap(f => f[1]).filter(f => fold(f[0] + ' ' + f[2].flat().join(' ')).includes(key)), words = VERBS.filter(v => fold(v.join(' ')).split(/[ ,/]+/).some(x => x.startsWith(key)) || fold(v[3]).includes(key));
    out.replaceChildren(...(found.length ? [h('div.fxs', {}, found.map(block))] : []), ...(words.length ? [verbs(words)] : []), ...(found.length + words.length ? [] : [h('p', {}, 'Không tìm thấy. Thử “bị động”, “so sánh” hoặc “went”.')]));
  };
  show(top('Bảng công thức'), h('div.lesson.wide', {}, h('label', {}, 'Tìm công thức hoặc động từ', h('input.field', { type: 'search', autocomplete: 'off', maxLength: 40, oninput: e => draw(e.target.value) })), nav, out));
  draw('');
}
