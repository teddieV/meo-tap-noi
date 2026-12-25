// "Đọc theo": bảng giấy thả xuống, mèo đọc một câu, từ đang đọc sáng lên, rồi tới lượt người học.
// Chỉ đọc tiến độ để chọn từ. Không ghi lịch ôn, không tính là đã học từ.
import { app, h, button, link, persist, show, title, go, paperImage, failedScreen } from './ui.js';
import { ICON } from './art.js';
import { LEVELS } from './ngu-phap.js';
import { TOPICS, TOPIC_WORDS, nextTopic } from './vocab.js';
import { isLevelId, levelsReady, loadLevels, wordsOf } from './bac.js';
import { speak, stopAll, noEnglishVoice } from './speech.js';
import { todayWords } from './on-tap.js';
import { wordOf, seen } from './study.js';
import { plain } from './text.js';
import { split, follow, learn } from './nhip.js';
import { wordImage, keepImages } from './hinh-tu.js';

const HOME = '#/doctheo', ROUND = 5, wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>', STOP = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4.4v14H6zM13.6 5H18v14h-4.4z"/></svg>';
const usable = id => Boolean(wordOf(id)?.en);
let chosen = null; // các từ vừa học, khi vào từ màn báo xong

/** Nút phụ ở màn học xong và ôn xong. Không từ nào có câu ví dụ thì không có nút. */
export function followButton(ids) {
  const list = [...new Set(ids)].filter(usable).slice(-ROUND);
  if (!list.length) return false;
  const b = button(`Đọc theo ${list.length} từ này`, () => { chosen = list; go(`${HOME}/nay`); }, '.btn'); b.dataset.wide = '';
  return b;
}

/* ---------- Chọn bài ---------- */
export function followScreen(key) {
  if (key) return openLesson(key);
  const words = todayWords(app.state.cards, seen, id => usable(id) || isLevelId(id)), topics = [...new Set([...words.map(id => /^cd-(.+)-\d+$/.exec(id)?.[1]), nextTopic(app.state.cards)?.topic.id].filter(Boolean))].slice(0, 3);
  const tile = (key, face, name, note) => h('li', {}, h('a', { href: `${HOME}/${key}` }, face, h('b', {}, name), h('span', {}, note)));
  show(h('div.doc-chon', {},
    h('div.doc-canh', {}, h('header.dau', {}, h('a.back', { href: '#/', 'aria-label': 'Quay lại', html: ICON.back }), title('Đọc theo')),
      h('article.doc-moi', {}, h('i.doc-ngo'), h('div', {}, h('h2', {}, 'Từ hôm nay'), h('p', {}, '5 câu, khoảng 1 phút')), h('div.doc-hinh', { 'aria-hidden': 'true' }, topics.map(paperImage)), link('Đọc cùng mèo', `${HOME}/nay`, '.btn.main'))),
    h('div.doc-duoi', {},
      h('section', {}, h('h2', {}, 'Theo chủ đề'), h('ul.doc-o', {}, TOPICS.map(t => tile(t.id, paperImage(t.id), t.name, `${t.words.length} câu`)))),
      h('section', {}, h('h2', {}, 'Theo bậc'), h('ul.doc-o.bac', {}, LEVELS.map(([id, name]) => tile(id, h('i.code', { 'aria-hidden': 'true' }, id), `Bậc ${id}`, name)))))));
}
/** Mỗi lượt 5 câu, lần sau vào thì đọc tiếp lượt kế. */
async function openLesson(key) {
  const topic = TOPICS.find(t => t.id === key), level = LEVELS.some(l => l[0] === key), mine = app.view, hash = location.hash, keep = app.state.settings.follow;
  if (!topic && !level && key !== 'nay') return go(HOME);
  const picked = key === 'nay' && chosen; chosen = null;
  if (!levelsReady() && (level || key === 'nay' && Object.keys(app.state.cards).some(isLevelId))) {
    try { await loadLevels(); } catch { if (level) return mine === app.view && hash === location.hash && failedScreen(HOME); }
    if (mine !== app.view || hash !== location.hash) return;
  }
  if (key === 'nay') return play('Từ hôm nay', (picked || todayWords(app.state.cards, seen, usable)).map(wordOf));
  const all = topic ? topic.words : wordsOf(key).filter(w => w.en), turns = Math.ceil(all.length / ROUND), turn = (keep.at[key] ?? 0) % turns;
  if (topic) keepImages(key);
  play(topic ? topic.name : `Bậc ${key}`, all.slice(turn * ROUND, (turn + 1) * ROUND), () => { app.state.settings.follow.at[key] = (turn + 1) % turns; persist(); });
}

/* ---------- Màn phát ---------- */
/** Bảng treo: có hình riêng thì hình trên chữ dưới, không thì chỉ có chữ, chữ to. */
function boardOf(w) {
  const src = wordImage(w), box = h('div.doc-giay' + (src ? '' : '.chu'), {}, src && h('img', { src, alt: '', width: 320, height: 320, onerror: e => { e.target.remove(); box.classList.add('chu'); } }), h('b', { lang: 'en' }, w.word), h('span', {}, w.vi));
  box.style.setProperty('--dai', Math.max(5, ...w.word.split(/[\s-]/).map(x => x.length)));
  return h('div.doc-bang', { 'aria-hidden': 'true' }, box);
}
function play(name, words, onDone) {
  const lines = words.map(w => ({ vi: w.exVi, parts: split(plain(w.en)), board: boardOf(w) })), last = lines.length - 1;
  let k = 0, run = 0, on = false, ended = false, lock = null, mood = '';
  const opt = () => app.state.settings.follow;
  const cat = h('img', { alt: '', width: 390, height: 334 }), seat = h('i.doc-meo', { 'aria-hidden': 'true' }, cat), face = x => { mood = x; cat.src = `hinh/${x}.webp`; seat.classList.toggle('nhun', x === 'meo-cuoi'); };
  const bars = lines.map(() => h('i')), hang = h('div.doc-san', {}, seat), tag = h('div.doc-luot', { role: 'status' }), line = h('p.doc-cau', { lang: 'en' }), vi = h('p.doc-nghia'), mute = h('p.doc-im', {}, 'Máy chưa có giọng tiếng Anh nên chữ chạy không có tiếng. ', link('Cách cài giọng', '#/caidat'));
  const more = onDone && button('Đọc 5 câu tiếp', () => app.route(), '.text');
  const say = (text, you) => { tag.textContent = text; tag.classList.toggle('ban', Boolean(you)); };
  const light = n => [...line.children].forEach((e, i) => { e.className = i < n ? 'qua' : i === n ? 'nay' : ''; });
  const marks = n => bars.forEach((e, i) => { e.className = i < n ? 'xong' : i === n ? 'nay' : ''; });
  const draw = () => {
    const { vi: text, parts, board } = lines[k];
    line.replaceChildren(...parts.flatMap((x, i) => i ? [' ', h('span', {}, x)] : [h('span', {}, x)])); vi.textContent = text; vi.hidden = false; if (more) more.hidden = true;
    hang.querySelector('.doc-bang')?.remove(); hang.prepend(board); marks(k); next.setAttribute('aria-disabled', k === last); mute.hidden = !noEnglishVoice();
  };
  const here = () => root.isConnected, alive = id => id === run && here() && !document.hidden;
  const awake = async () => { try { lock ??= await navigator.wakeLock?.request('screen'); if (!on) { lock?.release(); lock = null; } } catch { /* máy không cho giữ màn hình sáng thì thôi */ } };
  const stop = () => { run++; if (on && here()) stopAll(); on = false; lock?.release().catch(() => {}); lock = null; big.innerHTML = PLAY; big.setAttribute('aria-label', 'Phát'); };
  /** Chữ chạy một lượt. voice: mèo đọc, không thì chạy im cho người học đọc. */
  async function read(id, voice) {
    const { parts } = lines[k], slow = +opt().slow, text = parts.join(' '), rate = app.state.settings.rate;
    let over = false, whole = false, begun = 0, place = null;
    if (voice && !noEnglishVoice()) {
      speak(text, { rate: Math.min(slow ? 0.65 : 0.9, rate), voice: app.state.settings.voice, onStart: () => { begun ||= performance.now(); }, onWord: c => { begun ||= performance.now(); if (alive(id)) { place ??= follow(parts, opt().pace[slow], begun); place.hear(c, performance.now()); light(place.at); } } }).then(ok => { over = true; whole = ok; });
      for (let n = 0; n < 50 && !begun && !over && alive(id); n++) await wait(60);
      if (!alive(id)) return;
      if (!begun) stopAll(); // giọng không chịu chạy: chữ vẫn chạy
    }
    const spoken = begun > 0; place ??= follow(parts, opt().pace[slow], performance.now()); light(place.at);
    while (alive(id)) {
      await wait(30);
      if (spoken && over) break;
      const now = performance.now(), past = place.tick(now); light(place.at);
      if (past && (!spoken || place.waited(now) > 4000)) break;
    }
    if (!alive(id)) return;
    light(parts.length);
    if (spoken && whole) { opt().pace[slow] = learn(opt().pace[slow], parts, performance.now() - begun); persist(); }
  }
  async function start() {
    const id = ++run; on = true; ended = false; awake(); big.innerHTML = STOP; big.setAttribute('aria-label', 'Dừng');
    for (; alive(id); k++) {
      draw(); say(noEnglishVoice() ? 'Đọc theo chữ' : 'Mèo đọc trước'); face('meo-xuong'); await wait(calm.matches ? 300 : 900); if (!alive(id)) break;
      await read(id, true); if (!alive(id)) break;
      if (opt().wait) {
        await wait(350); if (!alive(id)) break;
        face('meo'); say('Tới lượt bạn đọc', true); await wait(300); if (alive(id)) await read(id, false); if (!alive(id)) break;
        face('meo-cuoi'); await wait(700);
      } else await wait(500);
      if (!alive(id)) break;
      if (k === last) { stop(); marks(lines.length); face('meo-gio'); say(`Xong cả ${lines.length} câu!`); ended = true; onDone?.(); if (more) { vi.hidden = true; more.hidden = false; } return; }
    }
    if (id === run) { stop(); say('Đang dừng'); }
  }
  const toggle = (label, key, after) => { const b = button(label, () => { opt()[key] = !opt()[key]; b.setAttribute('aria-pressed', opt()[key]); persist(); after?.(); }); b.setAttribute('aria-pressed', opt()[key]); return b; };
  const big = button('', () => { if (on) { stop(); say('Đang dừng'); } else { if (ended) k = 0; start(); } }, '.doc-choi');
  /** Sang câu khác: đang đọc thì đọc luôn câu đó, đang dừng thì chỉ đổi câu. */
  const move = to => { const go_ = on || ended; stop(); k = to; ended = false; if (go_) start(); else { draw(); light(-1); say(`Câu ${k + 1}`); } };
  const next = button('Câu sau', () => { if (k < last) move(k + 1); });
  const mean = () => vi.classList.toggle('an', !opt().vi);
  const root = h('div.doc-phat', {}, h('div.doc-nen'), h('header.doc-dau', {}, h('a.back', { href: HOME, 'aria-label': 'Quay lại', html: ICON.back }), title(`Đọc theo: ${name}`, '.sr'), h('div.doc-vach', { 'aria-hidden': 'true' }, bars)), hang,
    h('section.doc-the', {}, tag, line, vi, more, mute, h('div.doc-nut', {},
      button('Câu trước', () => move(ended ? k : Math.max(0, k - 1))), big, next, toggle('Đọc chậm', 'slow'), toggle('Hiện nghĩa', 'vi', mean), toggle('Chờ\u00a0mình đọc', 'wait'))));
  show(root); mean(); face('meo-xuong'); new Image().src = 'hinh/meo-nham.webp';
  // Tắt màn hình, sang tab khác hay rời màn thì dừng hẳn, quay lại phải tự bấm phát.
  const hide = () => { if (!here()) return document.removeEventListener('visibilitychange', hide); if (document.hidden && on) { stop(); say('Đang dừng'); } };
  document.addEventListener('visibilitychange', hide);
  const blink = setInterval(() => { if (!here()) return clearInterval(blink); if (mood === 'meo') { cat.src = 'hinh/meo-nham.webp'; setTimeout(() => { if (mood === 'meo') cat.src = 'hinh/meo.webp'; }, 140); } }, 5200);
  // Mở thẳng bằng địa chỉ hoặc tải lại trang: trình duyệt chưa cho phát tiếng, đợi người học bấm.
  if (navigator.userActivation?.hasBeenActive === false) { draw(); stop(); say('Bấm nút đỏ để nghe'); } else start();
}
