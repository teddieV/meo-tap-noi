// Trang chính, trang chọn bậc và mục Luyện thêm.
import { app, h, link, button, go, say, show, title, top, finished, persist, stage, wordHead, failedScreen } from './ui.js';
import { GRAMMAR, LEVELS, TIERS } from './ngu-phap.js';
import { passed } from './grammar-screens.js';
import { TOPICS, nextTopic } from './vocab.js';
import { TOTAL, KNOWN, isLevelId, loadLevels, byLevel, packsOf, levelWord } from './bac.js';
import { learnWords } from './study.js';
import { ipaLine } from './look.js';
import { dueNow, homeState } from './on-tap.js';
import { topicGrid } from './words.js';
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

/** Cảnh làng: điện thoại tải ảnh đứng, máy rộng tải ảnh ngang. Mất ảnh thì còn nền mờ phía sau. */
const village = () => h('picture', {}, h('source', { media: '(max-width:560px)', srcset: 'hinh/tall.webp', width: 800, height: 880 }), h('img', { src: 'hinh/wide.webp', alt: '', width: 1600, height: 860, onerror: e => { e.target.style.visibility = 'hidden'; } }));
/** Lưu đúng tấm ảnh máy này dùng, để lần sau mất mạng vẫn có cảnh. */
export function keepVillage() {
  const img = document.querySelector('.lang img');
  if (navigator.serviceWorker?.controller && navigator.onLine && img?.currentSrc) fetch(img.currentSrc).catch(() => {});
}
/** Thẻ trên cảnh: mỗi lúc chỉ mời một việc. */
function inviteCard() {
  const cards = app.state.cards, state = homeState(cards), next = nextTopic(cards), due = dueNow(cards);
  const learn = label => next ? link(label ?? `Học ${Math.min(5, next.left)} từ mới`, `#/tuvung/${next.topic.id}/hoc`, '.btn.main') : link('Học từ theo bậc', '#/bac', '.btn.main');
  const none = `Bạn đã học hết ${TOPICS.length} chủ đề.`;
  if (state === 'on') return h('article.the.moi-on', {}, h('h2', {}, [due.words && `${vn(due.words)} từ`, due.questions && `${vn(due.questions)} câu ngữ pháp`].filter(Boolean).join(' và ') + ' cần ôn'), h('p', {}, due.total > 5 ? 'Mỗi lượt 5 mục, chừng 5 phút.' : 'Chỉ mất vài phút.'), link('Ôn ngay', '#/5phut', '.btn.main'));
  if (state === 'xong') return h('article.the.moi-on', {}, h('h2', {}, 'Hôm nay đã ôn xong'), h('p', {}, next ? `${next.known ? 'Học tiếp chủ đề' : 'Chủ đề tiếp theo:'} ${next.topic.name}.` : none), learn(), link('Ôn thêm', '#/5phut', '.text'));
  return h('article.the.moi-on', {}, h('h2', {}, 'Bắt đầu với 5 từ'), h('p', {}, next ? `Chủ đề ${next.topic.name}, toàn từ hay gặp.` : none), learn('Học thử'));
}
export function homeScreen() {
  const cards = app.state.cards, ids = Object.keys(cards), level = ids.filter(isLevelId).length, own = app.state.own.length, next = nextTopic(cards)?.topic;
  const tests = GRAMMAR.reduce((n, l) => n + passed(l.id), 0);
  const section = (name, more, href, ...body) => h('section', {}, h('div.muc', {}, h('h2', {}, name), link(more, href)), body);
  const row = (href, name, note) => h('li', {}, h('a', { href }, h('b', {}, name), h('span', {}, note)));
  const input = h('input.field', { type: 'search', placeholder: 'Ví dụ: afford', autocapitalize: 'none', autocomplete: 'off', spellcheck: false, lang: 'en', maxLength: 60, 'aria-label': 'Từ tiếng Anh cần tra' });
  show(h('div.nha', {},
    h('div.lang', {}, h('div.khung', {}, village()), h('header.ten', {}, title(['Từ điển ', nameCard()]), link('Cài đặt', '#/caidat')), h('div.chop', {}, inviteCard())),
    h('div.duoi', {},
      h('form', { role: 'search', onsubmit: e => { e.preventDefault(); const q = input.value.trim(); go(q ? `#/tra/${encodeURIComponent(q)}` : '#/tra'); } }, input, h('button.btn', { type: 'submit' }, 'Tra từ')),
      section('Từ theo chủ đề', `Xem cả ${TOPICS.length} chủ đề`, '#/tuvung', topicGrid([...TOPICS].sort((a, b) => (b === next) - (a === next)), 4)),
      section('Từ theo bậc', level ? `Đã qua ${vn(level)}/${vn(TOTAL)} từ` : `Xem cả ${vn(TOTAL)} từ`, '#/bac', h('ul.sau-bac', {}, LEVELS.map(([id, name]) => h('li', {}, h('a', { href: `#/bac/${id}` }, h('b', {}, id), h('span', {}, name)))))),
      h('section', {}, h('h2', {}, 'Xem thêm'), h('ul.list', {},
        row('#/tuvung/toi', 'Từ của tôi', own ? `${vn(own)} từ bạn tự lưu` : 'Lưu từ bạn gặp khi đọc hoặc xem phim'),
        row('#/nguphap', 'Ngữ pháp theo bậc', tests ? `Đã qua ${tests}/${GRAMMAR.length * TIERS.length} bài kiểm tra` : `${GRAMMAR.length} bài từ A1 tới C2`),
        row('#/ipa', 'Bảng IPA', '44 âm, có mẹo đọc cho người Việt'),
        row('#/congthuc', 'Bảng công thức', 'Các thì, cấu trúc, động từ bất quy tắc'),
        row('#/luyenthem', 'Luyện thêm', 'Khóa 10 bài, truyện, luyện nói'))))));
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
    stage({ u: back, name: set.name, guide: 'Bạn biết từ này chưa?', count: `${i + 1}/${total}` }, h('article.card.truoc', { 'aria-live': 'polite' }, wordHead(w.word, ipaLine(w), () => say(w.word)), meaning, peek),
      h('div.nut', {}, undoButton('.text'), button('Chưa biết', () => choose(w.id, false), '.btn'), button('Biết rồi', () => choose(w.id, true), '.btn.main')));
  };
  step();
}
