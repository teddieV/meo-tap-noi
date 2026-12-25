// Mục Từ vựng: từ tự thêm, từ theo chủ đề và ba kiểu luyện.
import { TOPICS, TOPIC_WORDS, nextTopic, topicProgress } from './vocab.js';
import { WORDS } from './course.js';
import { cleanWord } from './store.js';
import { plain, tokens } from './text.js';
import { dayKey } from './srs.js';
import { stopAll, noEnglishVoice } from './speech.js';
import { ipaLine, ipaOf, ipaText, meaningHints, findIpa, addOwn } from './look.js';
import { app, h, button, iconButton, link, toast, persist, go, say, show, top, slots, finished, stage, wordHead, scenePage, progress, paperImage } from './ui.js';
import { wordOf, record, shuffle, recallCard, openCard, noteLine, learnWords } from './study.js';

import { known, slot, twin } from './trung.js';
import { followButton } from './doc-theo.js';
import { reactNext } from './meo.js';
import { sound } from './tieng.js';
import { loadImages } from './hinh-tu.js';
import { byLevel, setsOf, isLevelId, isPackId, KNOWN } from './bac.js';
import { withLevels, followPath, siftScreen, siftLabel, toLearn } from './home.js';

const HOME = '#/tuvung', NEW = 5, ROUND = 10;
const MODES = { the: 'Lật thẻ', go: 'Nhìn rồi gõ', nghe: 'Nghe rồi gõ' };
const learned = id => known(app.state.cards, id);
/** Một bộ từ: của tôi, trong bài học, theo chủ đề, hoặc tất cả. */
function setOf(key) {
  const level = /^nen2?-\d+$/.test(key) ? 'A1' : /^(?:them-)?([ABC][12])-\d+$/.exec(key)?.[1];
  if (level) { const list = setsOf(level), at = list.findIndex(s => s.key === key); return list[at] && { name: list[at].name, ids: list[at].words.map(w => w.id), topic: true, level, next: list[at + 1] && `${HOME}/${list[at + 1].key}` }; }
  const own = app.state.own.map(w => w.id), topic = TOPICS.find(t => t.id === key);
  if (topic) return { name: topic.name, ids: topic.words.map(w => w.id), topic: true };
  if (key === 'toi') return { name: 'Từ của tôi', ids: own };
  if (key === 'bai-hoc') return { name: 'Từ trong bài học', ids: Object.keys(WORDS) };
  if (key === 'tat-ca') return { name: 'Luyện từ', ids: [...own, ...Object.keys(WORDS), ...Object.keys(TOPIC_WORDS), ...Object.keys(app.state.cards).filter(id => isPackId(id) && !twin(id))] };
}
export function vocabScreen(key, mode) {
  if (/^((them-)?[ABC][12]|nen2?)-\d+$/.test(key) && !byLevel.A1) return withLevels(() => vocabScreen(key, mode), '#/bac');
  if (key === 'tat-ca' && !byLevel.A1 && Object.keys(app.state.cards).some(isLevelId)) return withLevels(() => vocabScreen(key, mode), HOME);
  if (!key) return homeScreen();
  if (key === 'them') return editScreen(mode);
  const set = setOf(key);
  if (!set) return go(/^((them-)?[ABC][12]|nen2?)-/.test(key) ? '#/bac' : HOME);
  if (mode === 'hoc' && set.level) return siftScreen(set, `${HOME}/${key}`);
  if (mode === 'hoc' && set.topic) return learnScreen(key, set);
  if (Object.hasOwn(MODES, mode ?? '')) return practiceScreen(key, set, mode);
  return setScreen(key, set);
}
const modeButtons = key => h('div.row.cach', {}, Object.entries(MODES).map(([m, name]) => link(name, `${HOME}/${key}/${m}`, '.btn')));
const row = (href, name, note, tick) => h('li', {}, h('a', { href }, h('b', {}, name), h('span', {}, note), tick && h('i.tick', {}, tick)));

const topicCount = ids => topicProgress(app.state.cards, ids);
const knownIn = t => t.words.filter(w => learned(w.id)).length;
export const topicImage = paperImage;
/** Ô chủ đề trong lưới. */
const topicTile = t => { const n = knownIn(t), all = t.words.length; return h('li', {}, h('a', { href: `${HOME}/${t.id}` }, topicImage(t.id), h('b', {}, t.name), h('div', {}, h('small', {}, topicCount(t.words.map(w => w.id))), h('div.meter', {}, h('i', { style: `width:${n / all * 100}%` }))))); };
/** Đang học dở đứng trước, rồi chưa học, rồi đã học hết. */
export const topicGrid = (topics, most = topics.length) => { const rank = t => knownIn(t) === t.words.length ? 2 : t.words.some(w => Object.hasOwn(app.state.cards, w.id)) ? 0 : 1; return h('ul.luoi', {}, [...topics].sort((a, b) => rank(a) - rank(b)).slice(0, most).map(topicTile)); };

function homeScreen() {
  const all = setOf('tat-ca').ids.filter(learned), fromLessons = Object.keys(WORDS).filter(learned).length, next = nextTopic(app.state.cards), t = next?.topic;
  const card = t ? h('article.the', {}, topicImage(t.id), h('div', {}, h('p', {}, next.known ? 'Đang học dở' : next.first ? 'Nên bắt đầu từ đây' : 'Chủ đề tiếp theo'), h('h2' + (t.name.length > 14 ? '.dai' : ''), {}, t.name), h('p', {}, topicCount(t.words.map(w => w.id)))),
    link(next.known ? `Học ${Math.min(NEW, next.left)} từ tiếp` : `Học ${NEW} từ đầu tiên`, `${HOME}/${t.id}/hoc`, '.btn.main'))
    : h('article.the.het', {}, h('div', {}, h('h2.dai', {}, `Đã học hết ${TOPICS.length} chủ đề`), h('p', {}, 'Học thêm từ mới ở phần từ theo bậc.')), link('Chọn bậc', '#/bac', '.btn.main'));
  scenePage('cam', 'Từ theo chủ đề', '#/', card,
      h('section', {}, h('h2', {}, t ? 'Chọn chủ đề khác' : 'Xem lại chủ đề'), topicGrid(TOPICS.filter(x => x !== t))),
      all.length > 0 && h('section', {}, h('h2', {}, 'Luyện các từ đã học'), modeButtons('tat-ca')),
      h('section', {}, h('h2', {}, 'Từ bạn tự lưu'),
        h('ul.list', {}, row(`${HOME}/toi`, 'Từ của tôi', app.state.own.length ? `${app.state.own.length} từ` : 'Lưu từ bạn gặp khi đọc hoặc xem phim'),
          row(`${HOME}/bai-hoc`, 'Từ trong bài học', fromLessons ? `Đã học ${fromLessons} từ` : 'Có khi bạn học bài đầu tiên')),
        h('div.row', {}, link('Thêm từ của tôi', `${HOME}/them`, '.btn'), all.length > 0 && link('Tìm từ đã học', '#/kho', '.btn'))));
}

function setScreen(key, set) {
  const known = set.ids.filter(learned), own = key === 'toi', left = set.ids.length - known.length, begun = known.length > 0 || set.level && toLearn(set.ids).length > 0;
  const shown = set.topic ? set.ids : known;
  const remove = w => {
    if (!confirm(`Xóa “${w.word}” khỏi Từ của tôi?`)) return;
    app.state.own = app.state.own.filter(x => x.id !== w.id); delete app.state.cards[w.id];
    persist(); app.route();
  };
  const big = (label, href) => link(label, href, '.btn.main'), hoc = `${HOME}/${key}/hoc`, all = set.ids.length, done = set.topic && !set.level ? topicCount(set.ids) : progress(known.length, all, set.level ? 'qua' : 'học');
  const [heading, text, act] = own ? [all ? `${all} từ` : 'Chưa có từ nào', all ? 'Từ bạn lưu sẽ có trong lượt ôn.' : 'Gặp từ hay khi đọc hoặc xem phim thì lưu vào đây.', big('Thêm từ', `${HOME}/them`)]
    : !set.topic ? known.length ? [`${known.length} từ`, 'Gồm các từ bạn đã học trong bài.', big('Lật thẻ', `${HOME}/${key}/the`)] : ['Chưa có từ nào', 'Học phần “Từ mới” của bài đầu tiên thì từ sẽ hiện ở đây.', big('Xem khóa 10 bài', '#/bando')]
    : !left ? ['Đã xong', done, set.next ? big('Bộ tiếp theo', set.next) : big('Lật thẻ', `${HOME}/${key}/the`)]
    : [begun ? 'Đang học dở' : done, begun ? done : set.level ? 'Từ nào biết rồi thì bỏ qua, chỉ học từ chưa biết.' : 'Mỗi lượt học 5 từ.', big(set.level ? begun ? siftLabel(set.ids) : 'Bắt đầu lọc' : known.length ? `Học ${Math.min(NEW, left)} từ tiếp` : `Học ${NEW} từ đầu tiên`, hoc)];
  const face = set.level ? h('b.code', { 'aria-hidden': 'true' }, set.level) : set.topic && topicImage(key);
  scenePage(set.level ? 'tamthe' : 'cam', set.name, set.level ? `#/bac/${set.level}` : HOME, h('article.the' + (face ? '' : '.het'), {}, face, h('div', {}, h('h2.dai', {}, heading), h('p', {}, text)), act),
    known.length > 0 && h('section', {}, h('h2', {}, set.level ? 'Luyện các từ đã qua' : 'Luyện các từ đã học'), modeButtons(key)),
    shown.length > 0 && h('section', {}, h('h2', {}, set.topic ? 'Các từ trong bộ' : 'Danh sách từ'), h('ul.bank', {}, shown.map(id => { const w = wordOf(id); return h('li', {},
      h('div', {}, h('p', {}, h('b.en', { lang: 'en' }, w.word), ' ', ipaOf(w) && h('span.ipa', {}, ipaText(w)), ' ', set.topic && learned(id) && (app.state.cards[slot(app.state.cards, id)].due === KNOWN ? h('i.tick.inline.biet', {}, 'Đã biết') : h('i.tick.inline', {}, 'Đã học'))), h('p', {}, w.vi), w.en && h('p.vi', { lang: 'en' }, slots(w.en)),
        own && h('div.row', {}, link('Sửa', `${HOME}/them/${id}`, '.text'), button('Xóa', () => remove(w), '.text'))),
      iconButton(`Nghe “${w.word}”`, () => say(w.en ? `${w.word}. ${plain(w.en)}` : w.word), 'play')); }))));
}

/* ---------- Thêm và sửa từ ---------- */
function editScreen(id) {
  const old = id && app.state.own.find(w => w.id === id);
  if (id && !old) return go(`${HOME}/toi`);
  const field = (label, value, max, extra = {}) => { const input = h('input.field', { type: 'text', maxLength: max, value, autocomplete: 'off', ...extra }); return [h('label', {}, label, input), input]; };
  const [l1, word] = field('Từ hoặc cụm từ tiếng Anh', old?.word ?? '', 60, { autocapitalize: 'none', lang: 'en' });
  const [l2, vi] = field('Nghĩa tiếng Việt', old?.vi ?? '', 120);
  const [l3, en] = field('Câu ví dụ (không bắt buộc)', old?.en ?? '', 200, { lang: 'en' });
  const note = h('p.warn', { role: 'alert', hidden: true });
  const fail = (text, input) => { note.textContent = text; note.hidden = false; input.focus(); };
  const submit = e => {
    e.preventDefault(); note.hidden = true;
    if (!tokens(word.value).length) return fail('Bạn chưa gõ từ tiếng Anh.', word);
    if (!vi.value.trim()) return fail('Bạn chưa gõ nghĩa tiếng Việt.', vi);
    const key = tokens(word.value).join(' ');
    if (app.state.own.some(w => w.id !== id && tokens(w.word).join(' ') === key)) return fail('Từ này đã có trong Từ của tôi. Bạn có thể vào đó để sửa.', word);
    if (!old && app.state.own.length >= 2000) return fail('Đã đủ 2.000 từ. Xóa bớt từ cũ để thêm từ mới.', word);
    const next = { word: word.value, vi: vi.value, en: en.value, ipa: findIpa(word.value) || (old?.word === word.value.trim() ? old.ipa : '') };
    const w = old ? cleanWord({ id, ...next }) : addOwn(next);
    if (!w) return fail('Chưa lưu được từ này. Thử gõ lại.', word);
    if (old) { app.state.own = app.state.own.map(x => x.id === id ? w : x); if (persist()) toast('Đã lưu.'); return go(`${HOME}/toi`); }
    toast(`Đã thêm “${w.word}”. Từ này sẽ có trong lượt ôn.`);
    word.value = vi.value = en.value = ''; word.dispatchEvent(new Event('input')); word.focus();
  };
  show(top(old ? 'Sửa từ' : 'Thêm từ của tôi', old ? `${HOME}/toi` : HOME), h('form.lesson.form', { onsubmit: submit, noValidate: true }, l1, meaningHints(word, vi, en), l2, l3,
    h('p.small', {}, 'Câu ví dụ có chứa đúng từ này thì khi ôn app sẽ khoét chỗ trống cho bạn điền.'), note,
    h('div.row', {}, h('button.btn.main', { type: 'submit' }, old ? 'Lưu' : 'Thêm từ'), !old && link('Xem Từ của tôi', `${HOME}/toi`, '.btn'))));
  word.focus({ preventScroll: true });
}

/* ---------- Học và luyện ---------- */
function learnScreen(key, set) {
  const ids = set.ids.filter(id => !learned(id)).slice(0, NEW);
  if (!ids.length) return go(`${HOME}/${key}`);
  followPath('chu-de');
  learnWords(`${HOME}/${key}`, set.name, ids, (text, ids, undo) => {
    const left = Math.min(NEW, set.ids.filter(id => !learned(id)).length); // còn từ thì mời học tiếp luôn
    if (!ids.length) return finished('Biết hết rồi', 'Các từ còn lại của chủ đề này bạn đều biết, không phải ôn.', `${HOME}/${key}`, 'Về bộ từ', [undo && button('Hoàn tác', undo), link('Về trang chính', '#/', '.btn')], false, undefined, null);
    finished(`Xong ${ids.length} từ`, text, `${HOME}/${key}`, 'Về bộ từ', [left && button(`Học ${left} từ tiếp`, () => learnScreen(key, set), '.btn'), link('Về trang chính', '#/', '.btn')], left > 0, followButton(ids));
  }, { more: now => set.ids.find(id => !learned(id) && !now.includes(id)) });
}
/** Từ đến hạn trước, rồi từ hay sai, rồi các từ còn lại. */
function choose(ids) {
  const today = dayKey(), c = app.state.cards, rank = id => { const { due, lapses } = c[slot(c, id)]; return due <= today ? 0 : due === KNOWN ? 3 : lapses ? 1 : 2; };
  return shuffle(ids.filter(learned)).sort((a, b) => rank(a) - rank(b)).slice(0, ROUND);
}
function flashCard(w, done) {
  const card = h('article.card.truoc', { 'aria-live': 'polite' }, wordHead(w.word, ipaLine(w, true), () => say(w.word))), bar = h('div.nut');
  bar.append(button('Lật thẻ', () => {
    sound('lat'); card.classList.replace('truoc', 'sau'); card.replaceChildren(...openCard(w).childNodes); if (w.note) card.querySelector('.mean').after(noteLine(w));
    bar.replaceChildren(button('Chưa nhớ', () => { reactNext('nghieng'); done(false); }, '.btn'), button('Nhớ', () => { reactNext('cuoi'); done(true); }, '.btn.main')); bar.querySelector('.main').focus({ preventScroll: true });
  }, '.btn.main'));
  setTimeout(() => { if (bar.isConnected) bar.querySelector('.main').focus({ preventScroll: true }); }, 250);
  return [card, bar];
}
function practiceScreen(key, set, mode) {
  const back = key === 'tat-ca' ? HOME : `${HOME}/${key}`, queue = choose(set.ids).map(id => [id, true]), total = queue.length;
  if (!total) return go(back);
  if (mode === 'nghe' && noEnglishVoice()) { toast('Máy chưa có giọng đọc tiếng Anh. Xem cách cài trong Cài đặt.'); return go(back); }
  loadImages(queue.map(([id]) => wordOf(id)));
  let right = 0, seen = 0;
  const step = () => {
    stopAll(); app.view++;
    if (!queue.length) return finished('Xong rồi!', `Nhớ ${right}/${total} từ ngay lần đầu.`, back, 'Quay lại', button('Luyện lượt nữa', () => practiceScreen(key, set, mode), '.btn'));
    const [id, first] = queue.shift(), w = wordOf(id);
    if (first) seen++;
    const done = ok => { if (first) { record(id, ok); if (ok) right++; } if (!ok) queue.splice(Math.min(2, queue.length), 0, [id, false]); step(); };
    stage({ u: back, name: set.name, guide: { the: 'Nhớ nghĩa của từ, rồi lật thẻ.', go: 'Nhìn nghĩa, tự nhớ lại từ.', nghe: w.cloze ? 'Đọc câu rồi điền từ còn thiếu.' : 'Nghe rồi gõ lại từ.' }[mode], count: first ? `${seen}/${total}` : '', tag: !first && 'Thử lại từ vừa quên' },
      ...(mode === 'the' && !w.cloze ? flashCard(w, done) : recallCard(w, done, { listen: mode === 'nghe', next: ok => ok && !queue.length ? 'Xem kết quả' : 'Từ tiếp theo' })));
  };
  step();
}
