// Trang chính, trang chọn bậc và mục Luyện thêm.
import { app, h, link, button, iconButton, go, say, show, title, top, finished, persist, frame, failedScreen } from './ui.js';
import { cat, HOME_ART } from './art.js';
import { GRAMMAR, LEVELS, TIERS } from './ngu-phap.js';
import { passed } from './grammar-screens.js';
import { TOPIC_WORDS, TOPICS } from './vocab.js';
import { TOTAL, KNOWN, isLevelId, loadLevels, byLevel, packsOf, levelWord } from './bac.js';
import { learnWords } from './study.js';
import { ipaLine } from './look.js';
import { dueNow, reviewable } from './on-tap.js';
import { stopAll } from './speech.js';

const vn = n => n.toLocaleString('vi-VN');
const has = id => Object.hasOwn(app.state.cards, id);

/** Tên app là một tấm thẻ: bấm thì lật giữa “Anh - Việt” và “Việt - Anh”. */
function nameCard() {
  const front = h('span', {}, '“Anh - Việt”'), back = h('span', { 'aria-hidden': 'true' }, '“Việt - Anh”');
  const card = h('button.name-card', { type: 'button', title: 'Bấm để lật', onclick: () => {
    const flipped = card.classList.toggle('flipped');
    front.setAttribute('aria-hidden', String(flipped)); back.setAttribute('aria-hidden', String(!flipped));
  } }, front, back);
  return card;
}

export function homeScreen() {
  const ids = Object.keys(app.state.cards), due = dueNow(app.state.cards);
  const waiting = [due.words && `${vn(due.words)} từ`, due.questions && `${vn(due.questions)} câu ngữ pháp`].filter(Boolean).join(' và ');
  const tests = GRAMMAR.reduce((n, l) => n + passed(l.id), 0), topic = Object.keys(TOPIC_WORDS).filter(has).length, level = ids.filter(isLevelId).length;
  const card = (kind, href, name, text, note) => h('li.' + kind, {}, h('a', { href }, h('div.field-art', { html: HOME_ART[kind] }), h('div.about', {}, h('h2', {}, name), h('p', {}, text), h('span', {}, note))));
  const input = h('input.field', { type: 'search', placeholder: 'Ví dụ: afford', autocapitalize: 'none', autocomplete: 'off', spellcheck: false, lang: 'en', maxLength: 60, 'aria-label': 'Từ tiếng Anh cần tra' });
  show(h('div.front', {},
    h('header.brand', {}, h('div.logo', { html: cat() }), title(['Từ điển ', nameCard()]), h('nav', { 'aria-label': 'Mục khác' }, link('Từ của tôi', '#/tuvung/toi'), link('Luyện thêm', '#/luyenthem'), link('Cài đặt', '#/caidat'))),
    Object.keys(reviewable(app.state.cards)).length > 0 && h('a.review', { href: '#/5phut' }, h('b', {}, 'Chỉ 5 phút'), h('span', {}, due.total ? `${waiting} đến hạn, mỗi lượt 5 mục` : 'Hôm nay chưa có mục nào đến hạn, ôn thêm nếu thích')),
    h('ul.subjects', {},
      card('grammar', '#/nguphap', 'Ngữ pháp theo bậc', `${GRAMMAR.length} bài từ A1 tới C2. Đọc công thức và ví dụ, rồi làm bài kiểm tra Dễ, Vừa, Khó.`, tests ? `Đã qua ${tests}/${GRAMMAR.length * TIERS.length} bài kiểm tra` : 'Chưa học bài nào'),
      card('topics', '#/tuvung', 'Từ vựng theo chủ đề', `${TOPICS.length} chủ đề hay gặp khi đi làm và thi IELTS. Từ nào cũng có câu ví dụ và cách đọc.`, `Đã học ${topic}/${Object.keys(TOPIC_WORDS).length} từ`),
      card('levels', '#/bac', 'Từ vựng theo bậc', `${vn(TOTAL)} từ xếp từ A1 tới C2. Lọc nhanh từ đã biết, chỉ học từ còn thiếu.`, level ? `Đã qua ${vn(level)} từ` : 'Chưa lọc từ nào')),
    h('section.lookup', { 'aria-labelledby': 'tra-cuu' }, h('h2', { id: 'tra-cuu' }, 'Tra cứu'),
      h('form', { onsubmit: e => { e.preventDefault(); const q = input.value.trim(); go(q ? `#/tra/${encodeURIComponent(q)}` : '#/tra'); } }, input, h('button.btn.main', { type: 'submit' }, 'Tra từ')),
      h('a.sheet-link', { href: '#/ipa' }, h('span.glyphs', { 'aria-hidden': 'true' }, 'æ ʃ θ'), h('b', {}, 'Bảng IPA'), h('span', {}, '44 âm, có mẹo đọc cho người Việt')),
      h('a.sheet-link', { href: '#/congthuc' }, h('span.glyphs', { 'aria-hidden': 'true' }, 'S + V + O'), h('b', {}, 'Bảng công thức'), h('span', {}, 'Các thì, cấu trúc, động từ bất quy tắc')))));
}

export const moreScreen = () => {
  const row = (href, name, note) => h('li', {}, h('a', { href }, h('b', {}, name), h('span', {}, note)));
  show(top('Luyện thêm'), h('div.lesson', {}, h('ul.list', {},
    row('#/bando', 'Khóa 10 bài', 'Mỗi bài có từ mới, ngữ pháp, đọc, nghe và viết về một tình huống'),
    row('#/hoc/mot-ngay/truyen', 'Truyện: một ngày của Mai', 'Đọc truyện và chọn câu trả lời, khoảng 10 phút'),
    row('#/noi', 'Luyện nói', '10 bài nói theo tình huống, cần micro'),
    row('#/docbai', 'Đọc bài của bạn', 'Dán bài tiếng Anh, chạm vào từ lạ để xem nghĩa'),
    row('#/them', 'Đọc nghe thêm', 'Trang miễn phí nên xem'))));
};

/* ---------- Từ theo bậc ---------- */
/** Tải danh sách từ rồi mới vẽ. Lỗi mạng thì cho thử lại. */
export async function withLevels(draw, back = '#/') {
  const mine = app.view, hash = location.hash, still = () => mine === app.view && hash === location.hash; // địa chỉ đổi trước khi trang mới kịp vẽ
  try { await loadLevels(); } catch { if (still()) failedScreen('Từ vựng theo bậc', back); return; }
  if (still()) draw();
}
export function levelsScreen(level) {
  if (!level) return withLevels(() => show(top('Từ vựng theo bậc'), h('div.lesson.wide', {},
    h('p', {}, 'Chưa rõ mình ở bậc nào thì mở thử một bộ. Biết gần hết thì lên bậc trên.'),
    h('ul.ladder', {}, LEVELS.map(([id, name, text]) => { const all = byLevel[id], n = all.filter(w => has(w.id)).length; return h('li', {}, h('a', { href: `#/bac/${id}` }, h('b.code', {}, id), h('div', {}, h('h2', {}, name), h('p', {}, text), h('div.meter', {}, h('i', { style: `width:${n / all.length * 100}%` })), h('span', {}, `${vn(n)}/${vn(all.length)} từ`)))); })),
    h('p.small.gap', {}, 'Bậc của từ lấy từ CEFR-J và Octanove. Nghĩa do app tự soạn, mỗi từ chỉ ghi nghĩa hay gặp nhất. Phần này chưa có câu ví dụ.'))));
  if (!LEVELS.some(l => l[0] === level)) return go('#/bac');
  withLevels(() => show(top(`Từ bậc ${level}`, '#/bac'), h('div.lesson.wide', {},
    h('p', {}, 'Từ hay gặp nằm ở các bộ đầu.'),
    h('ul.packs', {}, packsOf(level).map((p, i) => { const n = p.filter(w => has(w.id)).length; return h('li' + (n === p.length ? '.full' : ''), {}, h('a', { href: `#/tuvung/${level}-${i + 1}` }, h('b', {}, `Bộ ${i + 1}`), h('span', { lang: 'en' }, p.slice(0, 3).map(w => w.word).join(', ')), h('small', {}, n === p.length ? 'Xong' : `${n}/${p.length} từ`))); })))), '#/bac');
}
/** Lọc: từ nào biết rồi thì bỏ qua, từ chưa biết gom lại học. */
export function siftScreen(set, back) {
  const queue = set.ids.filter(id => !has(id)), total = queue.length, unknown = [], done = []; // done: các lần bấm, để hoàn tác
  if (!total) return go(back);
  let i = 0;
  const learn = () => learnWords(back, set.name, unknown, text => finished(`Xong ${set.name}`, text, set.next ?? back, set.next ? 'Bộ tiếp theo' : 'Về bộ từ', link('Xem lại bộ này', back, '.btn')));
  const choose = (id, knew) => {
    if (knew) { app.state.cards[id] = { step: 4, due: KNOWN, lapses: 0 }; persist(); } else unknown.push(id);
    done.push(knew); i++; step();
  };
  const undo = () => {
    i--; if (done.pop()) { delete app.state.cards[queue[i]]; persist(); } else unknown.pop();
    step();
  };
  const undoButton = cls => i > 0 && button('Hoàn tác', undo, cls);
  const step = () => {
    stopAll(); app.view++;
    if (i === total) {
      if (!unknown.length) return finished('Biết hết rồi', `Cả ${total} từ bạn đều biết. Vài bộ liền như vậy thì nên lên bậc cao hơn.`, set.next ?? back, set.next ? 'Bộ tiếp theo' : 'Về bộ từ', [link('Chọn bậc khác', '#/bac', '.btn'), undoButton('.btn')]);
      return finished(`Còn ${unknown.length} từ cần học`, `Bạn đã biết ${total - unknown.length}/${total} từ. Học nốt các từ còn lại ngay bây giờ nhé.`, back, 'Để sau', button(`Học ${unknown.length} từ`, learn, '.btn.main'), true, undoButton('.btn'));
    }
    const w = levelWord(queue[i]), meaning = h('p.vi.big.mean', { hidden: true }, w.vi);
    const peek = button('Xem nghĩa', () => { meaning.hidden = false; peek.hidden = true; }, '.text');
    frame(back, set.name, 'Bạn biết từ này chưa?', `${i + 1}/${total}`, h('div.card', {}, h('div.flash.sift', {}, h('div.word-row', {}, h('div', {}, h('p.en', { lang: 'en' }, w.word), ipaLine(w)), iconButton(`Nghe “${w.word}”`, () => say(w.word), 'play')), meaning, peek),
      h('div.pair', {}, button('Chưa biết', () => choose(w.id, false), '.btn'), button('Biết rồi', () => choose(w.id, true), '.btn.main')), undoButton('.text')));
  };
  step();
}
