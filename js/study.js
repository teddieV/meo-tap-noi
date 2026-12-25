// Khóa học chính: từ mới, ngữ pháp, đọc, nghe, viết. Không cần micro.
import { UNITS, PARTS, WORDS, TASKS, SOURCES } from './course.js';
import { PHRASES } from './lessons.js';
import { TOPIC_WORDS } from './vocab.js';
import { loadLevels, levelWord, isLevelId, isPackId, KNOWN } from './bac.js';
import { compare, plain, tokens, fold } from './text.js';
import { synonymHint } from './dong-nghia.js';
import { judge, retryNote, marks, typedMeaning } from './chinh-ta.js';
import { askKind, soundsLike } from './kieu-on.js';
import { slot, twin, answer } from './trung.js';
import { react, lookDown } from './meo.js';
import { sound } from './tieng.js';
import { pick, dayKey } from './srs.js';
import { QUESTIONS, reviewable, dueNow, nextTime, memory, slippery, wordCounts } from './on-tap.js';
import { nextLesson } from './home.js';
import { stopAll, noEnglishVoice } from './speech.js';
import { picture } from './story-art.js';
import { followButton } from './doc-theo.js';
import { check as checkGrammar, harper, apart } from './grammar.js';
import { ipaLine, ipaOf, ipaText, tappable, tapTip, aloud } from './look.js';
import { app, h, button, iconButton, link, persist, go, say, show, top, slots, gaps, finished, failedScreen, frame, stage, wordHead, wordPicture, scenePage, paperImage, sheet } from './ui.js';
import { loadImages, brokenImage } from './hinh-tu.js';
import { colored, listenButtons } from './talk.js';

/** Từ người học thêm: nếu câu ví dụ có chứa từ đó thì khoét chỗ trống như từ có sẵn. */
export function ownWord(w) {
  const safe = w.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Câu lưu từ bài đọc thường chứa dạng chia: commute trong "she commutes".
  const forms = /^[a-z]{3,}$/i.test(w.word) ? `(?:${safe}(?:s|es|d|ed|ing|${safe.at(-1)}(?:ed|ing))?|${safe.slice(0, -1)}(?:${/y$/i.test(safe) ? 'ies|ied' : /e$/i.test(safe) ? 'ing' : safe.at(-1)}))` : safe;
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${forms}(?![\\p{L}\\p{N}])`, 'iu');
  return { ...w, own: true, en: w.en.replace(re, '{$&}') };
}
export function wordOf(id) {
  if (Object.hasOwn(WORDS, id)) return WORDS[id];
  if (Object.hasOwn(TOPIC_WORDS, id)) return TOPIC_WORDS[id];
  if (isPackId(id)) return levelWord(id);
  const own = app.state.own.find(w => w.id === id);
  return own && ownWord(own);
}
export const unitDone = id => PARTS.every(([p]) => app.state.parts[id]?.includes(p));
export const unitNo = id => UNITS.findIndex(u => u.id === id) + 1;
const PICTURES = { 'mot-ngay': 'nha-o', 'dem-mat-dien': 'gia-dinh', 'trai-nghiem': 'van-hoa', 'ke-hoach': 'the-thao', 'lua-chon': 'mua-sam', 'neu-nhu': 'cam-xuc', 'quy-tac': 'cong-viec', 'ly-ca-phe': 'ca-phe', 'nguoi-va-noi': 'thanh-pho', 'noi-lai-loi': 'truyen-thong' };
/** Mượn hình giấy của chủ đề gần nhất với bài. */
export const unitImage = id => paperImage(PICTURES[id]);
export const nextUnit = () => UNITS.find(u => !unitDone(u.id));
const nextPart = id => PARTS.find(([p]) => !app.state.parts[id]?.includes(p));
const same = (a, b) => tokens(a).join(' ') === tokens(b).join(' ');
/** Thứ tự các thẻ đã trả lời từ lúc mở app, để “Ôn thêm” không lặp lại ngay. Không lưu vào máy. */
export const seen = new Map();
let turn = 0;
export const record = (id, ok) => { const at = answer(app.state.cards, id, ok); seen.set(at, ++turn); app.state.chua = app.state.chua.filter(x => x !== at && x !== twin(at)); persist(); };
export const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Dòng chấm. Màn có mèo thì mèo phản ứng theo. */
export const verdict = (ok, text) => { react(ok ? 'cuoi' : 'nghieng'); sound(ok ? 'dung' : 'sai'); return h('p.verdict' + (ok ? '.good' : '.bad'), {}, text); };
const nextButton = (fn, label = 'Tiếp') => h('div.row', {}, button(label, fn, '.btn.main'));
// Chờ một nhịp để giữ phím Enter không nhảy qua phần giải thích.
const focusNext = out => setTimeout(() => out.querySelector('.btn.main')?.focus(), 250);
const spot = (u, part) => app.state.at[`${u.id}/${part}`];
const mark = (u, part, i, right) => { app.state.at[`${u.id}/${part}`] = { i, right }; persist(); };

/* ---------- Trang của một bài ---------- */
export function unitScreen(id) {
  const u = UNITS.find(x => x.id === id);
  if (!u) return go('#/bando');
  const done = app.state.parts[id] ?? [], next = nextPart(id), story = id === 'mot-ngay', fresh = story && !(done.includes('tu') && done.includes('ngu-phap'));
  const n = done.length, all = PARTS.length, go1 = (label, part) => link(label, `#/hoc/${id}/${part}`, '.btn.main');
  const act = fresh ? go1(app.state.at[`${id}/truyen`]?.i ? 'Đọc tiếp truyện' : 'Học bằng truyện', 'truyen') : go1(!next ? 'Học lại từ đầu' : n ? `Học tiếp: ${next[1]}` : 'Bắt đầu', (next ?? PARTS[0])[0]);
  scenePage('', `Bài ${unitNo(id)}`, '#/bando', h('article.the', {}, unitImage(id), h('div', {}, h('h2.dai', {}, u.title), h('p', {}, n === all ? 'Bài này đã xong' : n ? `Đã xong ${n}/${all} phần` : 'Mỗi phần chỉ vài phút')), act),
    fresh && h('a.moi-truyen', { href: `#/hoc/${id}/truyen` }, h('div.shot', { html: picture({ at: 'phong', time: 'sang' }) }), h('div', {}, h('b', {}, 'Truyện: một ngày của Mai'), h('p', {}, 'Theo Mai qua một ngày, thay cho phần 1 và 2. Khoảng 10 phút.'))),
    h('section', {}, h('h2', {}, fresh ? 'Hoặc học từng phần' : 'Năm phần của bài'), h('ol.phan', {}, PARTS.map(([p, name, time], i) => { const now = next?.[0] === p, past = done.includes(p); return h('li' + (now ? '.now' : past ? '.past' : ''), {},
      h('a', { href: `#/hoc/${id}/${p}` }, h('i.so', { 'aria-hidden': 'true' }, String(i + 1)), h('div', {}, h('b', {}, name), h('span', {}, time)), past ? h('i.tick', {}, 'Xong') : now && n > 0 && h('i.tick.nay', {}, 'Học tiếp'))); }))),
    h('p.small', {}, story && !fresh && [h('a', { href: `#/hoc/${id}/truyen` }, 'Đọc lại truyện của bài này'), '. '], 'Muốn tập nói thì có thêm ', h('a', { href: `#/bai/${u.talk}` }, 'bài luyện nói'), '. Không làm thì bài vẫn tính là xong.'));
}
export function partScreen(id, part) {
  const u = UNITS.find(x => x.id === id), info = PARTS.find(p => p[0] === part);
  if (!u || !info) return go('#/bando');
  const done = text => {
    stopAll();
    const before = unitDone(id), was = nextUnit()?.id, list = app.state.parts[id] ??= [];
    if (!list.includes(part)) list.push(part);
    delete app.state.at[`${id}/${part}`];
    persist();
    if (!before && unitDone(id)) {
      if (was === id) app.walkFrom = id;
      return finished(`Xong bài “${u.title}”`, 'Mèo đi tiếp một chặng rồi. Từ và câu hay sai sẽ quay lại trong lượt ôn.', '#/bando', 'Về bản đồ', link('Luyện nói (tùy chọn)', `#/bai/${u.talk}`, '.btn'));
    }
    const next = nextPart(id);
    finished(`Xong phần ${info[1].toLowerCase()}`, text ?? 'Nghỉ ở đây cũng được, lần sau học tiếp.', next ? `#/hoc/${id}/${next[0]}` : `#/hoc/${id}`, next ? `Học tiếp: ${next[1]}` : 'Về bài học', link('Về bản đồ', '#/bando', '.btn'), false, part === 'tu' && followButton(u.words.map((_, i) => `tu-${id}-${i + 1}`)));
  };
  ({ tu: wordsPart, 'ngu-phap': grammarPart, doc: readingPart, nghe: dictationPart, viet: writingPart })[part](u, done);
}

/* ---------- Ô trả lời dùng chung ---------- */
export function typeBox({ label, check }) {
  const input = h('input.field', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, autocorrect: 'off', lang: 'en', maxLength: 200, 'aria-label': label });
  const out = h('div.result', { 'aria-live': 'polite' });
  let locked = false;
  const send = skip => {
    if (locked || (!skip && !input.value.trim())) return input.focus();
    locked = true; input.disabled = true; row.hidden = true;
    check(skip ? '' : input.value.trim(), out); focusNext(out);
  };
  const row = h('div.row', {}, button('Kiểm tra', () => send(false), '.btn.main'), button('Không biết', () => send(true), '.btn'));
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(false); } });
  setTimeout(() => { if (input.isConnected) input.focus({ preventScroll: true }); }, 50);
  return h('div.answer', {}, h('p.label', {}, label), input, row, out);
}
export function choices(options, done) {
  const right = options[0], out = h('div.result', { 'aria-live': 'polite' });
  const all = shuffle(options).map(o => button(o, e => {
    for (const b of all) { b.disabled = true; if (b.textContent === right) b.classList.add('right'); }
    const ok = o === right;
    if (!ok) e.currentTarget.classList.add('wrong');
    done(ok, out); focusNext(out);
  }, '.option'));
  return h('div.answer', {}, h('div.options', { lang: 'en' }, all), out);
}

/* ---------- Từ mới ---------- */
/** Từ mượn: bản dịch gần giống đáp án (một ki-lô-mét), nên chỉ hiện sau khi trả lời. Câu trong cau-vi-du.js thì đánh dấu ngay ở đó. */
const HIDDEN = new Set(['cd-nha-o-15', 'cd-khoa-hoc-7', 'bac-vaccine', 'bac-email']);
const form = w => (w.en.match(/\{[^}]+\}/g) ?? []).map(x => x.slice(1, -1)).join(' ') || w.word;
const cap = s => s.toLowerCase();
/** Nhìn nghĩa, tự gõ từ. done(ok) sau lần trả lời duy nhất. Gõ trúng từ đồng nghĩa thì được gõ lại, sai chính tả nhẹ hay sai dạng thì được gõ lại một lần. next(ok): chữ trên nút đi tiếp.
    kind: kiểu câu hỏi của lượt ôn, xem kieu-on.js. mute: người học không nghe được lúc này.
    Từ chỉ học bằng câu (a, the, is, in…) thì luôn là điền chỗ trống theo bản dịch, không gợi chữ đầu. */
export function recallCard(w, done, { listen = false, kind = 'thuong', mute, next = () => 'Từ tiếp theo' } = {}) {
  const gap = w.en.includes('{'), cloze = w.cloze; if (cloze) listen = false; if (kind === 'nghe') listen = true;
  const want = form(w), first = want.split(' ').map(x => x.length > 1 ? x[0] + '…' : '…').join(' ');
  const line = gap && h('p.en.small-en', { lang: 'en' }, gaps(w.en, /\{[^}]+\}/)), viLine = () => gap && w.exVi && (w.hide || HIDDEN.has(w.id) ? h('p.vi.dich.cho', {}, 'Bản dịch gần giống đáp án, trả lời xong sẽ hiện.') : h('p.vi.dich', {}, w.exVi));
  // Câu nhìn hình: nghĩa nằm sau nút “Xem nghĩa”, xem cũng không tính là sai. Hình hỏng giữa chừng thì hiện nghĩa luôn.
  const reveal = () => { if (!peekRow.isConnected) return; card.classList.add('ro'); peekRow.replaceWith(...[h('p.vi.big.mean', {}, w.vi), viLine()].filter(Boolean)); input.focus({ preventScroll: true }); };
  const peekRow = button('Xem nghĩa', reveal, '.text.xem-nghia'), pic = kind === 'hinh' && wordPicture(w, 'hoi-hinh'); if (pic) pic.addEventListener('error', reveal);
  const clue = kind === 'hinh' ? [pic, line, peekRow] : listen ? [h('p.hoi', {}, 'Bạn nghe được từ gì?'), h('div.row.ba', {}, button('Nghe từ', () => say(want), '.btn', 'play'), button('Nghe chậm', () => say(want, true), '.btn', 'play'), gap && button('Nghe câu', () => say(plain(w.en)), '.btn', 'play')), kind === 'nghe' && soundsLike(want, w.word) && line, mute && button('Không nghe được lúc này', mute, '.text.khong-nghe')]
    : cloze ? [h('p.vi.big.mean', {}, w.exVi), line]
    : [h('p.vi.big.mean', {}, w.vi), wordPicture(w, 'ben'), line, viLine()];
  if (listen) say(want);
  const label = listen ? 'Bạn nghe được từ gì?' : cloze ? 'Điền từ còn thiếu' : `Gõ tiếng Anh: ${first}${gap || want.includes(' ') ? '' : `, ${want.length} chữ cái`}`;
  const input = h('input.field', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, autocorrect: 'off', enterKeyHint: 'done', lang: 'en', maxLength: 200, 'aria-label': label, placeholder: listen ? 'Gõ từ bạn nghe được' : label });
  const note = h('p.gan-dung', { hidden: true });
  const card = h('article.card' + (kind === 'thuong' ? '' : `.kieu-${kind}`), { 'aria-live': 'polite' }, clue, h('div.answer', {}, input, note)), bar = h('div.nut');
  let locked = false, tried = 0;
  const tell = text => { note.textContent = text; note.hidden = false; input.select(); input.focus(); };
  const send = skip => {
    const text = skip ? '' : input.value.trim();
    if (locked || (!skip && !text)) return input.focus();
    const near = !listen && !cloze && synonymHint(text, want, w);
    if (near) return tell(near);
    const got = text ? judge(text, want, w) : 'sai', base = got === 'goc', ok = base || got === 'dung';
    const again = retryNote(got, gap && !listen);
    if (again) {
      if (!tried) { tried = Date.now(); return tell(again); }
      if (Date.now() - tried < 700) return; // lỡ bấm hai lần liền
    }
    locked = true;
    card.classList.remove('kieu-nghe', 'kieu-hinh', 'ro');
    card.replaceChildren(...[h(`p.nhan.verdict.${ok ? 'good' : 'bad'}`, {}, ok ? 'Đúng rồi' : text ? 'Chưa đúng' : 'Xem lại nhé'), wordHead(cap(want) === cap(w.word) ? w.word : want, same(want, w.word) && ipaLine(w), () => say(plain(w.en) || w.word)),
      base && h('p', {}, `Bạn nhớ đúng từ. Trong câu này viết là “${want}”.`), !ok && text && h('p.heard', {}, 'Bạn gõ: ', h('b', { lang: 'en' }, marks(text, [want, w.word]).map(x => x.ok ? x.c : h('i' + (x.c ? '.lech' : '.thieu'), {}, x.c)))), !ok && got === 'sai' && text && typed(text),
      h('p.vi.big.mean', {}, w.vi), wordPicture(w, 'ben'), noteLine(w), gap && h('p.en.small-en', { lang: 'en' }, slots(w.en)), gap && w.exVi && h('p.vi.dich', {}, w.exVi)].filter(Boolean));
    react(ok ? 'cuoi' : 'nghieng'); sound(ok ? 'dung' : 'sai'); card.closest('.man')?.classList.add('xong');
    bar.replaceChildren(button(next(ok), () => done(ok), '.btn.main')); focusNext(bar);
  };
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(false); } });
  input.addEventListener('input', lookDown);
  bar.append(button('Không biết', () => send(true), '.btn'), button('Kiểm tra', () => send(false), '.btn.main'));
  setTimeout(() => { if (input.isConnected) input.focus({ preventScroll: true }); }, 50);
  return [card, bar];
}
const typed = text => { const vi = typedMeaning(text); return vi && h('p.nghia-go', {}, vi); };
/** Ghi chú có chữ tiếng Anh, dễ lộ đáp án nên chỉ hiện sau khi trả lời. */
export const noteLine = w => w.note && h('p.ghi-chu', {}, w.note);
/** Thẻ đã lật: từ, phiên âm, nghĩa, câu ví dụ. */
export const openCard = (w, hear = false) => h('article.card.sau', { 'aria-live': 'polite' }, wordPicture(w, 'to'), wordHead(w.word, ipaLine(w), () => say(w.word)), h('p.vi.big.mean', {}, w.vi),
  w.en && h('div.dong', {}, h('div', {}, h('p.en.small-en', { lang: 'en' }, slots(w.en)), w.exVi && h('p.vi.dich', {}, w.exVi)), hear && iconButton('Nghe câu', () => say(plain(w.en)), 'play')));
function wordsPart(u, done) {
  const ids = u.words.map((_, i) => `tu-${u.id}-${i + 1}`), at = spot(u, 'tu');
  learnWords(u, 'Từ mới', ids, done, { from: at?.i ?? 0, wrong: at?.right ?? 0, save: (i, wrong) => mark(u, 'tu', i, wrong) });
}
/** Xem vài từ rồi gõ lại. Từ sai quay lại trước khi xong. */
/** more: lấy từ kế tiếp thay cho từ bấm “Biết rồi”, không còn thì trả undefined. Có more thì thẻ từ mới mới có nút đó. done(lời nhắn, các từ đã học, hoàn tác). */
export function learnWords(u, name, ids, done, { from = 0, wrong = 0, save, more } = {}) {
  const plan = [], size = ids.length > 5 ? 4 : 5;
  for (let i = from; i < ids.length; i += size) { if (i > from) plan.push(['moc', i]); const group = ids.slice(i, i + size); plan.push(...group.map(id => ['xem', id]), ...shuffle(group).map(id => ['nho', id])); }
  loadImages(ids.slice(from).map(wordOf));
  let back = null; // trước lần bấm “Biết rồi” gần nhất, còn hoàn tác được tới khi trả lời một câu
  const undo = () => { const b = back; back = null; delete app.state.cards[b.id]; persist(); ids = b.ids; plan.splice(0, plan.length, ...b.plan); step(); };
  const undoButton = () => back && button('Hoàn tác', undo, '.hoan-tac');
  const knew = id => {
    back = { id, ids: [...ids], plan: [['xem', id], ...plan] };
    app.state.cards[id] = { step: 4, due: KNOWN, lapses: 0 }; persist();
    const next = more(ids), test = plan.findIndex(x => x[0] === 'nho' && x[1] === id), look = plan.findIndex(x => x[0] !== 'xem');
    ids = ids.filter(x => x !== id); plan.splice(test, 1, ...(next ? [['nho', next]] : []));
    if (next) { ids.push(next); plan.splice(look, 0, ['xem', next]); loadImages(ids.map(wordOf)); }
    step();
  };
  const step = () => {
    stopAll(); app.view++;
    if (!plan.length) return done(wrong ? `Bạn còn quên ${wrong} từ. Chúng sẽ quay lại vào ngày mai.` : `Nhớ đủ ${ids.length} từ. Giỏi lắm!`, ids, back && undo);
    if (plan[0][0] === 'moc') save?.(plan.shift()[1], wrong);
    const [kind, id] = plan.shift(), w = wordOf(id);
    if (kind === 'xem') {
      const card = openCard(w, true); if (back) card.append(undoButton());
      stage({ u, name, guide: 'Đọc, nghe rồi đọc nhẩm theo.', count: `Từ ${ids.indexOf(id) + 1}/${ids.length}` }, card, h('div.nut', {}, more && button('Biết rồi', () => knew(id), '.btn'), button('Tiếp', step, '.btn.main')));
      if (!noEnglishVoice()) say(w.word);
    } else {
      const [card, bar] = recallCard(w, ok => {
        back = null;
        if (kind === 'nho') { record(id, ok); if (!ok) wrong++; }
        if (!ok) { const end = plan.findIndex(x => x[0] === 'moc'); plan.splice(Math.min(2, end < 0 ? plan.length : end), 0, ['lai', id]); }
      step();
      }, { next: ok => ok && !plan.length ? 'Xem kết quả' : 'Từ tiếp theo' });
      if (back) card.append(undoButton());
      stage({ u, name, guide: 'Nhìn nghĩa, tự nhớ lại từ.', count: '', tag: kind === 'lai' && 'Thử lại từ vừa quên' }, card, bar);
    }
  };
  step();
}

/* ---------- Ngữ pháp ---------- */
/** Ghép đáp án vào câu hỏi thành câu hoàn chỉnh. Câu tiếng Việt đi kèm thì bỏ. Không ghép được thì trả null. */
export function fill(t, answer = t.options ? t.options[0] : t.answers[0]) {
  if (answer.startsWith('(')) return null;
  const source = t.q.split(/→|Sửa lại:|Viết lại:|Viết thành một câu:|Rào đón lại:/).at(-1);
  if (/thành:|Từ nào/.test(source)) return null;
  const q = source.trim().replace(/ \([^)]*\)/g, '').split(/(?<=[.?!”:])\s+/).filter(x => !/[àáảãạăằắẳẵặâầấẩẫậđèẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i.test(x)).join(' '), gaps = q.split('___').length - 1;
  if (!gaps) return null;
  const parts = gaps === 1 ? [answer] : answer.split(answer.includes(' … ') ? ' … ' : ' ');
  const out = q.replace(/___/g, () => parts.shift() ?? '').replace(/ '(?!\s)/g, "'");
  return out.replace(/(^|[.?!]”?\s+)(“?)(\p{Ll})/gu, (_, a, b, c) => a + b + c.toUpperCase());
}
export function taskCard(t, done) {
  const answer = t.options ? t.options[0] : t.answers[0];
  const full = fill(t, answer);
  const tell = (ok, out) => out.append(verdict(ok, ok ? 'Đúng rồi!' : `Đáp án: ${answer}`), ...(full ? [h('p.en.small-en', { lang: 'en' }, full)] : []), h('p', {}, t.why), nextButton(() => done(ok)));
  return h('div.card', {}, h('p.en.small-en', {}, gaps(t.q, '___')),
    t.options ? choices(t.options, tell) : typeBox({ label: 'Câu trả lời', check: (text, out) => {
      const ok = t.answers.some(a => same(a, text));
      if (!ok && text) out.append(h('p.heard', {}, `Bạn gõ: “${text}”`));
      tell(ok, out);
    } }));
}
const rules = g => h('ul.rules', {}, g.points.map(([vi, en]) => h('li', {}, h('p', {}, vi), h('p.en.small-en', { lang: 'en' }, en))));
function grammarPart(u, done) {
  const g = u.grammar;
  let { i, right } = spot(u, 'ngu-phap') ?? { i: -1, right: 0 };
  const step = () => {
    stopAll(); app.view++;
    if (i < 0) return frame(u, 'Ngữ pháp', g.title, '', h('div.card', {}, rules(g), nextButton(() => { i++; step(); }, 'Làm 5 câu')));
    if (i === g.tasks.length) return done(`Đúng ${right}/${g.tasks.length} câu. ${right < g.tasks.length ? 'Câu sai sẽ quay lại vào ngày mai.' : 'Không sai câu nào!'}`);
    const id = `np-${u.id}-${i + 1}`;
    stage({ u, name: 'Ngữ pháp', guide: g.title, count: `${i + 1}/${g.tasks.length}`, tag: g.short }, taskCard(TASKS[id], ok => { record(id, ok); if (ok) right++; mark(u, 'ngu-phap', ++i, right); step(); }),
      h('div.nut', {}, button('Xem lại quy tắc', () => sheet(g.title, rules(g)), '.text')));
  };
  step();
}

/* ---------- Đọc hiểu ---------- */
function readingPart(u, done) {
  const r = u.reading;
  let { i, right } = spot(u, 'doc') ?? { i: -1, right: 0 };
  const text = () => h('div.passage', { lang: 'en' }, h('h2', {}, r.title), tappable(r.text));
  const step = () => {
    stopAll(); app.view++;
    if (i < 0) return frame(u, 'Đọc hiểu', 'Đọc một lượt lấy ý chính. Từ tô vàng là từ mới của bài.', '', h('div.card', {}, tapTip(), text(), aloud(r.text),
      h('details', {}, h('summary', {}, 'Nghĩa các từ tô vàng'), h('dl', {}, u.words.flatMap(w => [h('dt', { lang: 'en' }, w.word), h('dd', {}, w.vi)]))),
      nextButton(() => { i++; step(); }, 'Trả lời 3 câu hỏi')));
    if (i === r.questions.length) return done(`Đúng ${right}/${r.questions.length} câu hỏi.`);
    const q = r.questions[i];
    stage({ u, name: 'Đọc hiểu', guide: 'Chọn câu trả lời đúng.', count: `${i + 1}/${r.questions.length}` }, h('div.card', {}, h('p.en.small-en', { lang: 'en' }, q.q),
      choices(q.options, (ok, out) => { if (ok) right++; out.append(verdict(ok, ok ? 'Đúng rồi!' : 'Chưa đúng.'), h('p', {}, q.why), nextButton(() => { mark(u, 'doc', ++i, right); step(); })); })),
      h('div.nut', {}, button('Xem lại bài đọc', () => sheet('Bài đọc', text()), '.text')));
  };
  step();
}

/* ---------- Nghe và gõ lại ---------- */
function dictationPart(u, done) {
  if (noEnglishVoice()) return frame(u, 'Nghe và gõ lại', 'Máy chưa có giọng đọc tiếng Anh.', '', h('div.card', {}, h('p', {}, 'Vào Cài đặt để xem cách cài giọng. Bạn có thể bỏ qua phần này trước.'),
    h('div.row', {}, link('Mở Cài đặt', '#/caidat', '.btn.main'), button('Bỏ qua', () => done(), '.btn'))));
  let { i, right } = spot(u, 'nghe') ?? { i: 0, right: 0 };
  const step = () => {
    stopAll(); app.view++;
    if (i === u.dictation.length) return done(`Nghe đúng ${right}/${u.dictation.length} câu.`);
    const [en, vi] = u.dictation[i];
    stage({ u, name: 'Nghe và gõ lại', guide: 'Nghe rồi gõ lại cả câu. Nghe bao nhiêu lần cũng được.', count: `${i + 1}/${u.dictation.length}` }, h('div.card', {}, listenButtons(en),
      typeBox({ label: 'Bạn nghe được gì?', check(text, out) {
        const r = compare(en, text), all = same(en, text);
        if (r.pass) right++;
        out.append(verdict(r.pass, all ? 'Đúng cả câu!' : r.pass ? 'Gần đúng, xem lại bên dưới.' : 'Còn thiếu vài từ.'), colored(r), !all && text && h('p.heard', {}, `Bạn gõ: “${text}”`), h('p.vi', {}, vi), nextButton(() => { mark(u, 'nghe', ++i, right); step(); }));
      } })));
    say(en);
  };
  step();
}

/* ---------- Viết ngắn ---------- */
function writingPart(u, done) {
  const w = u.writing, out = h('div.result', { 'aria-live': 'polite' });
  const area = h('textarea.field', { rows: 7, maxLength: 3000, lang: 'en', value: app.state.writing[u.id] ?? '', 'aria-label': 'Bài viết của bạn' });
  area.addEventListener('input', () => { app.state.writing[u.id] = area.value; persist(); });
  const used = () => { const t = ' ' + tokens(area.value).join(' ') + ' '; return u.words.filter(x => { const stem = tokens(x.word)[0], short = stem.length > 4 ? stem.replace(/[ey]$/, '') : stem; return t.includes(' ' + short) || t.includes(' ' + tokens(form(x))[0] + ' '); }); };
  const scan = button('Soát bài', () => check(), '.btn.main');
  const row = f => h('li', {}, h('p.fix', { lang: 'en' }, h('s', {}, f.text), f.fix ? [' → ', h('b', {}, f.fix)] : h('span', { lang: 'vi' }, ' (bỏ)')), h('p.small', {}, f.why));
  /** Lỗi bắt được. Luật của app chạy ngay, Harper chỉ chạy khi người học đã bật. */
  const fixes = () => {
    const box = h('section.fixes'), text = area.value, mine = checkGrammar(text);
    const draw = (found, deep, busy) => box.replaceChildren(h('p.label', {}, found.length ? `Có ${found.length} chỗ nên xem lại` : busy ? 'Đang soát…' : 'Không thấy lỗi thường gặp nào'),
      ...(found.length ? [h('ul.fix-list', {}, found.map(row)), h('p.small', {}, 'Tự sửa lại trong bài rồi bấm “Soát bài” lần nữa.')] : []),
      ...(busy ? [h('p.small', {}, 'Đang soát kỹ. Lần đầu cần tải khoảng 8 MB.')] : deep ? [] : [button('Soát kỹ hơn', deeper, '.btn'), h('p.small', {}, 'Bắt thêm lỗi chính tả và ngữ pháp. Tải một lần khoảng 8 MB, bài viết không rời khỏi máy.')]),
      h('p.small', {}, 'App chỉ bắt được lỗi thường gặp. Không báo lỗi chưa chắc đã đúng hết.'));
    const deeper = async () => {
      draw(mine, false, true);
      try { const more = await harper(text); app.state.settings.deep = true; persist(); draw(apart([...mine, ...more]), true); }
      catch { draw(mine, false); box.append(h('p.warn', {}, 'Chưa soát kỹ được. Kiểm tra mạng rồi thử lại.')); }
    };
    if (app.state.settings.deep) deeper(); else draw(mine, false);
    return box;
  };
  const check = () => {
    persist();
    const n = (area.value.match(/[^.!?\n]*\p{L}[^.!?\n]*/gu) ?? []).length, mine = used();
    if (!n) { out.replaceChildren(h('p.warn', {}, 'Viết thử một câu trước đã. Sai cũng không sao.')); return area.focus(); }
    scan.classList.remove('main');
    out.replaceChildren(verdict(n >= 3, n >= 3 ? `Bạn viết được ${n} câu.` : `Mới có ${n} câu. Thử viết thêm cho đủ 3 câu nhé.`),
      h('p', {}, mine.length ? `Từ của bài bạn đã dùng: ${mine.map(x => x.word).join(', ')}.` : 'Chưa thấy từ nào của bài. Thử thêm một từ xem.'),
      fixes(), h('p.label', {}, 'Tự soát trước khi xem bài mẫu'), h('ul', {}, h('li', {}, 'Mỗi câu có chủ ngữ và động từ chưa?'), h('li', {}, `Đã dùng “${u.grammar.title.toLowerCase()}” đúng chưa?`), h('li', {}, 'He, she, it có thêm -s ở hiện tại đơn chưa?')),
      h('details', {}, h('summary', {}, 'Xem bài mẫu'), h('p.en.small-en', { lang: 'en' }, w.sample)),
      nextButton(() => done('Bài viết được lưu trên máy này, xem lại lúc nào cũng được.'), 'Xong phần này'));
  };
  frame(u, 'Viết ngắn', w.prompt, 'Viết 3–5 câu.', h('div.card', {}, h('p', {}, 'Gợi ý mở câu: ', h('span', { lang: 'en' }, w.starters.join('  /  '))),
    h('p', {}, 'Thử dùng ít nhất 3 từ: ', h('span', { lang: 'en' }, u.words.map(x => x.word).join(', ')), '.'), area, h('div.row', {}, scan), out));
}

/* ---------- Lượt ôn ---------- */
export const quickScreen = async (more = false) => {
  const mine = app.view, hash = location.hash, bank = QUESTIONS;
  if (Object.keys(app.state.cards).some(isLevelId)) { try { await loadLevels(); } catch { /* mất mạng thì ôn các thẻ khác */ } if (mine !== app.view || hash !== location.hash) return; }
  const usable = () => Object.fromEntries(Object.entries(reviewable(app.state.cards)).filter(([id, c]) => c.due !== KNOWN && (bank[id] || wordOf(id))));
  const ids = pick(usable(), dayKey(), seen);
  if (!ids.length) return go('#/bac');
  if (more !== true && !dueNow(usable()).total) return finished('Mèo con đang ngủ', `Hôm nay không còn mục nào đến hạn. Lần ôn gần nhất: ${nextTime(app.state.cards, Object.keys(usable()))}.`, '#/', 'Về trang chính', nextLesson(), true, button('Ôn thêm', () => quickScreen(true)), 'ngu');
  // Từ quên được hỏi lại ở cuối lượt cho tới khi nhớ. Lịch và điểm chỉ tính lần trả lời đầu.
  loadImages(ids.filter(id => !bank[id]).map(wordOf));
  const queue = ids.map(id => ({ id, first: true })); let i = 0, right = 0, quiet = false; // quiet: đang không nghe được, tính cho cả lượt
  const step = () => {
    stopAll(); app.view++;
    if (!queue.length) {
      const left = dueNow(usable()).total, low = right * 2 < ids.length, stuck = dueNow(app.state.cards).total - left;
      const text = `Bạn nhớ ${right}/${ids.length} mục. ${low ? 'Mục nào quên thì mai sẽ quay lại.' : `Lần ôn lại gần nhất: ${nextTime(app.state.cards, ids)}.`}${stuck ? ` Còn ${stuck} từ chưa tải được, có mạng thì ôn tiếp.` : ''}`;
      // Quên quá nửa thì nghỉ, không mời học thêm từ mới
      return finished(low ? 'Mai mình ôn lại nhé' : 'Xong rồi!', text, '#/', 'Về trang chính', left ? button(`Ôn tiếp, còn ${left.toLocaleString('vi-VN')} mục`, () => quickScreen(true)) : nextLesson(), left > 0 || !low, [!left && button('Ôn thêm', () => quickScreen(true)), followButton(ids.filter(id => !bank[id]))], low ? 'nghieng' : 'gio');
    }
    const { id, first } = queue.shift(), done = ok => { if (first) { record(id, ok); if (ok) right++; } if (!ok && !bank[id]) queue.push({ id, first: false }); step(); };
    if (first) i++;
    const ask = () => {
      const w = wordOf(id), kind = askKind(first ? app.state.cards[id].step : 0, w, { on: app.state.settings.vary, voice: !quiet && !noEnglishVoice(), broken: brokenImage(w) });
      stage({ name: 'Ôn từ', guide: { thuong: 'Nhìn nghĩa, tự nhớ lại từ.', nghe: 'Nghe rồi gõ lại từ.', hinh: 'Nhìn hình và câu, tự nhớ lại từ.' }[kind], count: first ? `${i}/${ids.length}` : '', tag: !first && 'Thử lại từ vừa quên' },
        ...recallCard(w, done, { kind, mute: kind === 'nghe' && (() => { stopAll(); quiet = true; ask(); }), next: ok => ok && !queue.length ? 'Xem kết quả' : bank[queue[0]?.id] ? 'Câu tiếp theo' : 'Từ tiếp theo' }));
    };
    if (!bank[id]) ask();
    else stage({ name: 'Ôn từ', guide: 'Trả lời câu ngữ pháp.', count: `${i}/${ids.length}`, tag: bank[id].about }, taskCard(bank[id], done));
  };
  step();
};

/* ---------- Từ đã học ---------- */
const MARKS = { dang: 'Đang học', lau: 'Nhớ lâu', biet: 'Đã biết' }, SHOWN = 60;
const FILTERS = [['Tất cả', () => true, ''], ['Đang học', c => memory(c) === 'dang', 'Không có từ nào đang học.'], ['Nhớ lâu', c => memory(c) === 'lau', 'Chưa có từ nào. Ôn đúng thêm vài lần nữa thì từ sẽ vào đây.'], ['Hay quên', slippery, 'Không có từ nào hay quên.']];
export async function bankScreen() {
  const cards = app.state.cards, mine = app.view, hash = location.hash; let missing = 0;
  if (Object.keys(cards).some(isLevelId)) { try { await loadLevels(); } catch { missing = Object.keys(cards).filter(id => isLevelId(id) && slot(cards, id) === id).length; } if (mine !== app.view || hash !== location.hash) return; }
  const items = Object.keys(cards).filter(id => slot(cards, id) === id).map(id => ({ card: cards[id], x: wordOf(id) ?? PHRASES[id] })).filter(i => i.x);
  if (!items.length) return missing ? failedScreen('#/') : finished('Chưa có từ nào', 'Từ bạn học sẽ nằm ở đây.', '#/', 'Về trang chính', nextLesson(), true, undefined, null);
  const { learning, long } = wordCounts(cards), due = dueNow(cards).total, vn = n => n.toLocaleString('vi-VN');
  const list = h('ul.bank'), count = h('p.small', { 'aria-live': 'polite' }), more = h('div.row'); let at = 0, most = SHOWN;
  const row = ({ x, card }) => h('li', {}, h('div', {}, h('p', {}, h('b.en', { lang: 'en' }, x.word ?? slots(x.en)), ' ', x.word && [ipaOf(x) && h('span.ipa', {}, ipaText(x)), ' ', h('i.tick.inline.' + memory(card), {}, MARKS[memory(card)])]), h('p', {}, plain(x.vi)), x.word ? x.en && h('p.vi', { lang: 'en' }, slots(x.en)) : link('Nói lại', `#/cau/${x.id}`, '.text')),
    iconButton(`Nghe “${x.word ?? plain(x.en)}”`, () => say(plain(x.word && x.en ? `${x.word}. ${x.en}` : x.word ?? x.en)), 'play'));
  const draw = () => {
    const q = fold(search.value.trim()), [, fits, none] = FILTERS[at], inside = items.filter(i => at === 0 || i.x.word && fits(i.card)), found = inside.filter(({ x }) => fold(plain([x.word, x.en, x.vi].join(' '))).includes(q));
    count.textContent = found.length ? `${vn(found.length)} mục${missing ? `, còn ${vn(missing)} từ chưa tải được` : ''}` : q && inside.length ? 'Không có mục nào khớp. Thử từ ngắn hơn.' : none;
    list.replaceChildren(...found.slice(0, most).map(row)); more.replaceChildren(...found.length > most ? [button('Xem thêm', () => { most += SHOWN; draw(); }, '.btn')] : []);
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === at));
  };
  const search = h('input.field', { type: 'search', placeholder: 'Tìm từ, gõ không dấu cũng được', 'aria-label': 'Tìm từ, gõ không dấu cũng được', oninput: () => { most = SHOWN; draw(); } });
  const tabs = FILTERS.map(([name], i) => button(name, () => { at = i; most = SHOWN; draw(); }, '.chip')), act = due ? link('Ôn ngay', '#/5phut') : nextLesson(); act.className = 'btn main';
  scenePage('tamthe', 'Từ đã học', '#/', h('article.the.het', {}, h('div', {}, h('h2.dai', {}, `Đang học ${vn(learning)} từ`), h('p', {}, long ? `Nhớ lâu ${vn(long)} từ.` : 'Ôn đúng vài lần thì từ chuyển sang nhớ lâu.')), act),
    h('section.loc-tu', {}, h('div.chips', { role: 'group', 'aria-label': 'Lọc theo mức nhớ' }, tabs), search, count, list, more));
  draw();
}

/* ---------- Đọc nghe thêm ---------- */
export const sourcesScreen = () => show(top('Đọc nghe thêm', '#/luyenthem'), h('div.lesson.settings', {},
  h('section', {}, h('h2', {}, 'Đọc bài của bạn'), h('p', {}, 'Dán bài tiếng Anh bất kỳ, chạm vào từ lạ để xem nghĩa.'), link(app.state.text ? 'Đọc tiếp bài đã dán' : 'Dán bài', '#/docbai', '.btn.main')),
  h('p.gap', {}, 'Bài trong app không đủ để giỏi. Mỗi tuần chọn vài bài ở đây, loại hiểu được phần lớn mà không cần tra từ. Khó quá thì đổi bài khác.'),
  SOURCES.map(([name, links]) => h('section', {}, h('h2', {}, name), links.map(([t, url, note]) => h('div', {}, h('a.out', { href: url, target: '_blank', rel: 'noopener noreferrer' }, t), h('p', {}, note)))))));
