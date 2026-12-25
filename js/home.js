// Trang chính, trang chọn bậc và mục Luyện thêm.
import { app, NAME, h, link, button, go, say, show, title, top, finished, persist, stage, wordHead, failedScreen, setCount, scenePage, progress, paperImage } from './ui.js';
import { GRAMMAR, LEVELS, TIERS } from './ngu-phap.js';
import { passed } from './grammar-screens.js';
import { TOPICS, nextTopic } from './vocab.js';
import { ALL, KNOWN, isPackId, isLevelId, levelsReady, loadLevels, wordsOf, setsOf, nextPack } from './bac.js';
import { known, twin } from './trung.js';
import { wakeVillage, layerImages } from './lang.js';
import { GROUPS } from './nen-tang.js';
import { learnWords, wordOf } from './study.js';
import { ipaLine } from './look.js';
import { dueNow, homeState, wordCounts } from './on-tap.js';
import { askLevel } from './kieu-on.js';
import { topicGrid } from './words.js';
import { followButton } from './doc-theo.js';
import { stopAll } from './speech.js';

const vn = n => n.toLocaleString('vi-VN');
const has = id => known(app.state.cards, id);

/** Cảnh làng: điện thoại tải ảnh đứng, máy rộng tải ảnh ngang. Mất ảnh thì còn nền mờ phía sau. */
const village = () => h('picture', {}, h('source', { media: '(max-width:560px)', srcset: 'hinh/tall.webp', width: 800, height: 880 }), h('img', { src: 'hinh/wide.webp', alt: '', width: 1600, height: 860, onerror: e => { e.target.style.visibility = 'hidden'; } }));
/** Lưu đúng tấm ảnh máy này dùng, để lần sau mất mạng vẫn có cảnh. */
export function keepVillage() {
  const img = document.querySelector('.lang img');
  if (navigator.serviceWorker?.controller && navigator.onLine && img?.currentSrc) for (const src of [img.currentSrc, ...layerImages()]) fetch(src).catch(() => {});
}
/** Đã chọn trình độ mà tự mở phần khác để học thì trang chính đi theo phần đó. */
export function followPath(path) {
  const now = app.state.path;
  if (now && now !== 'sau' && now !== path) { app.state.path = path; persist(); }
}
/** Chọn trình độ xong thì tải sẵn danh sách từ theo bậc. Lần đầu vào, đợi service worker nhận trang rồi mới tải, không thì bản tải không được giữ lại. */
async function keepLevels() {
  const sw = navigator.serviceWorker;
  if (sw && !sw.controller) await new Promise(r => sw.addEventListener('controllerchange', r, { once: true }));
  loadLevels().catch(() => {}); fetch('data/tu-theo-bac.txt').catch(() => {}); // đã nạp trong phiên này thì vẫn xin lại một lần để có bản lưu
}
/** Hỏi trình độ ngay trên thẻ giấy, chỉ với người chưa học gì. */
function askCard() {
  const pick = path => { app.state.path = path; persist(); const card = inviteCard(); document.querySelector('.lang .the').replaceWith(card); card.querySelector('.main').focus({ preventScroll: true }); loadPath(); if (path !== 'sau') keepLevels(); };
  const choice = (name, note, path) => h('button.btn', { type: 'button', onclick: () => pick(path) }, h('b', {}, name), h('small', {}, note));
  return h('article.the.moi-on.hoi-bac', {}, h('h2', {}, 'Bạn ở mức nào?'), h('div.cac-muc', {}, choice('Mới bắt đầu', 'Từ căn bản nhất', 'A1'), choice('Biết cơ bản', 'Từ theo chủ đề', 'chu-de'), choice('Khá rồi', 'Thử từ bậc B1', 'B1')), button('Để sau', () => pick('sau'), '.text'));
}
/** Bộ kế tiếp của bậc đã chọn, hết bậc thì lên bậc trên. Hết cả thì trả null để quay về chủ đề. */
function pathPack() {
  const at = LEVELS.findIndex(l => l[0] === app.state.path);
  if (at < 0) return null;
  for (const [level] of LEVELS.slice(at)) { const pack = nextPack(app.state.cards, level, app.state.chua); if (pack || !levelsReady()) return { level, pack }; }
  return null;
}
/** Danh sách từ theo bậc tải xong thì vẽ lại thẻ cho đúng bộ. */
function loadPath() {
  if (levelsReady() || !LEVELS.some(l => l[0] === app.state.path)) return;
  const mine = app.view;
  loadLevels().then(() => { if (mine === app.view) document.querySelector('.lang .the')?.replaceWith(inviteCard()); }, () => {});
}
/** Nút học từ mới ở cuối lượt ôn, đi đúng hướng trang chính đang mời. */
export function nextLesson() {
  const path = pathPack(), next = nextTopic(app.state.cards);
  if (path) return link(path.pack && begun(path.pack) && levelsReady() ? siftLabel(path.pack.words.map(w => w.id)) : 'Học từ mới', path.pack ? `#/tuvung/${path.pack.key}/hoc` : `#/bac/${path.level}`);
  return next ? link(`Học ${Math.min(5, next.left)} từ mới`, `#/tuvung/${next.topic.id}/hoc`) : link('Học từ theo bậc', '#/bac');
}
/** Thẻ trên cảnh: mỗi lúc chỉ mời một việc. */
function inviteCard() {
  const cards = app.state.cards, state = homeState(cards), next = nextTopic(cards), due = dueNow(cards);
  const learn = label => next ? link(label ?? `Học ${Math.min(5, next.left)} từ mới`, `#/tuvung/${next.topic.id}/hoc`, '.btn.main') : link('Học từ theo bậc', '#/bac', '.btn.main');
  const none = `Bạn đã học hết ${TOPICS.length} chủ đề.`;
  if (state === 'on') return h('article.the.moi-on', {}, h('h2', {}, [due.words && `${vn(due.words)} từ`, due.questions && `${vn(due.questions)} câu ngữ pháp`].filter(Boolean).join(' và ') + ' cần ôn'), h('p', {}, due.total > 5 ? 'Mỗi lượt 5 mục.' : 'Chỉ mất vài phút.'), link('Ôn ngay', '#/5phut', '.btn.main'));
  if (askLevel(app.state)) return askCard();
  const path = pathPack();
  if (path) {
    const { level, pack } = path, name = pack && level === 'A1' && pack.group ? pack.name : `bậc ${level}${pack ? `, ${packName(pack).toLowerCase()}` : ''}`, busy = pack && begun(pack), href = pack ? `#/tuvung/${pack.key}/hoc` : `#/bac/${level}`;
    const text = busy ? progress(pack.known, pack.words.length) : level === 'A1' ? 'Những từ căn bản nhất. Từ nào biết rồi thì bỏ qua.' : 'Từ nào biết rồi thì bỏ qua.', act = link(busy && levelsReady() ? siftLabel(pack.words.map(w => w.id)) : 'Bắt đầu', href, '.btn.main');
    return state === 'xong' ? h('article.the.moi-on', {}, h('h2', {}, 'Hôm nay đã ôn xong'), h('p', {}, `${busy ? 'Học tiếp' : 'Tiếp theo'}: ${name}.`), act, link('Ôn thêm', '#/5phut/them', '.text'))
      : h('article.the.moi-on', {}, h('h2', {}, busy ? `Học tiếp ${name}` : level === 'A1' ? `Bắt đầu với ${name}` : `Thử bậc ${level}`), h('p', {}, text), act);
  }
  if (state === 'xong') return h('article.the.moi-on', {}, h('h2', {}, 'Hôm nay đã ôn xong'), h('p', {}, next ? `${next.known ? 'Học tiếp chủ đề' : 'Chủ đề tiếp theo:'} ${next.topic.name}.` : none), learn(), link('Ôn thêm', '#/5phut/them', '.text'));
  return h('article.the.moi-on', {}, h('h2', {}, 'Bắt đầu với 5 từ'), h('p', {}, next ? `Chủ đề ${next.topic.name}, toàn từ hay gặp.` : none), learn('Học thử'));
}
export function homeScreen() {
  const cards = app.state.cards, ids = Object.keys(cards), level = ids.filter(id => isPackId(id) || !Object.hasOwn(cards, twin(id) ?? id)).length, own = app.state.own.length, next = nextTopic(cards)?.topic;
  const byLevels = ids.some(isPackId) || app.state.chua.length > 0, { learning, long } = wordCounts(cards); // mới học theo chủ đề thì chưa nói tới số từ theo bậc
  const tests = GRAMMAR.reduce((n, l) => n + passed(l.id), 0);
  const section = (name, more, href, ...body) => h('section', {}, h('div.muc', {}, h('h2', {}, name), link(more, href)), body);
  const row = (href, name, note) => h('li', {}, h('a', { href }, h('b', {}, name), h('span', {}, note)));
  const input = h('input.field', { type: 'search', placeholder: 'Ví dụ: afford, con mèo', autocapitalize: 'none', autocomplete: 'off', spellcheck: false, lang: 'en', maxLength: 60, 'aria-label': 'Từ cần tra, tiếng Anh hoặc tiếng Việt' });
  show(h('div.nha', {},
    h('div.lang', {}, h('div.khung', {}, village()), h('header.ten', {}, title(NAME), link('Cài đặt', '#/caidat')), h('div.chop', {}, inviteCard())),
    h('div.duoi', {},
      learning + long > 0 && h('a.da-hoc', { href: '#/kho' }, h('span', {}, 'Đang học ', h('b', {}, `${vn(learning)} từ`), ', nhớ lâu ', h('b', {}, `${vn(long)} từ`)), h('i', { 'aria-hidden': 'true' })),
      h('form', { role: 'search', onsubmit: e => { e.preventDefault(); const q = input.value.trim(); go(q ? `#/tra/${encodeURIComponent(q)}` : '#/tra'); } }, input, h('button.btn', { type: 'submit' }, 'Tra từ')),
      h('a.doc-vao', { href: '#/doctheo' }, h('b', {}, 'Đọc theo'), h('span', {}, 'Mèo đọc từng câu, bạn đọc lại. 5 câu, khoảng 1 phút.'), h('i', { 'aria-hidden': 'true' })),
      section('Từ theo chủ đề', `Xem cả ${TOPICS.length} chủ đề`, '#/tuvung', topicGrid([...TOPICS].sort((a, b) => (b === next) - (a === next)), 4)),
      section('Từ theo bậc', byLevels && level ? `Đã qua ${vn(level)}/${vn(ALL)} từ` : `Xem cả ${vn(ALL)} từ`, '#/bac', h('ul.sau-bac', {}, LEVELS.map(([id, name]) => h('li', {}, h('a', { href: `#/bac/${id}` }, h('b', {}, id), h('span', {}, name)))))),
      h('section', {}, h('h2', {}, 'Xem thêm'), h('ul.list', {},
        row('#/tuvung/toi', 'Từ của tôi', own ? `${vn(own)} từ bạn tự lưu` : 'Lưu từ bạn gặp khi đọc hoặc xem phim'),
        row('#/nguphap', 'Ngữ pháp theo bậc', tests ? `Đã qua ${tests}/${GRAMMAR.length * TIERS.length} bài kiểm tra` : `${GRAMMAR.length} bài từ A1 tới C2`),
        row('#/ipa', 'Bảng IPA', '46 âm giọng Mỹ, có mẹo đọc cho người Việt'),
        row('#/congthuc', 'Bảng công thức', 'Các thì, cấu trúc, động từ bất quy tắc'),
        row('#/luyenthem', 'Luyện thêm', 'Khóa 10 bài, truyện, luyện nói'))))));
  wakeVillage(); loadPath();
  // Có từ theo bậc thì tải danh sách từ để đếm đúng những từ ôn được, lệch thì sửa lại thẻ
  if (levelsReady() || !ids.some(isLevelId)) return;
  const mine = app.view, before = dueNow(cards).total;
  loadLevels().then(() => { if (mine === app.view && dueNow(app.state.cards).total !== before) document.querySelector('.lang .the')?.replaceWith(inviteCard()); }, () => {});
}

export const moreScreen = () => {
  const row = (href, picture, name, note) => h('li', {}, h('a.tram', { href }, paperImage(picture), h('div', {}, h('b', {}, name), h('small', {}, note))));
  show(top('Luyện thêm'), h('div.lesson.wide', {}, h('ul.o-luyen', {},
    row('#/bando', 'giao-duc', 'Khóa 10 bài', 'Mỗi bài có từ mới, ngữ pháp, đọc, nghe và viết về một tình huống'),
    row('#/hoc/mot-ngay/truyen', 'gia-dinh', 'Truyện: một ngày của Mai', 'Đọc truyện và chọn câu trả lời, khoảng 10 phút'),
    row('#/noi', 'truyen-thong', 'Luyện nói', '10 bài nói theo tình huống, cần micro'),
    row('#/docbai', 'cong-nghe', 'Đọc bài của bạn', 'Dán bài tiếng Anh, chạm vào từ lạ để xem nghĩa'),
    row('#/them', 'khoa-hoc', 'Đọc nghe thêm', 'Trang miễn phí nên xem'))));
};

/* ---------- Từ theo bậc ---------- */
/** Tải danh sách từ rồi mới vẽ. Lỗi mạng thì cho thử lại. */
export async function withLevels(draw, back = '#/') {
  const mine = app.view, hash = location.hash, still = () => mine === app.view && hash === location.hash; // địa chỉ đổi trước khi trang mới kịp vẽ
  try { await loadLevels(); } catch { if (still()) failedScreen(back); return; }
  if (still()) draw();
}
/** Từ đã bấm “Chưa biết” mà chưa học. */
export const toLearn = ids => ids.filter(id => app.state.chua.includes(id) && !has(id));
const unsorted = ids => ids.filter(id => !has(id) && !app.state.chua.includes(id));
export const siftLabel = ids => { const n = unsorted(ids).length; return n ? `Lọc ${n < ids.length ? 'tiếp ' : ''}${n} từ` : `Học tiếp ${toLearn(ids).length} từ`; };
const count = list => list.filter(w => has(w.id)).length;
/** Danh sách bộ theo số thứ tự. Bộ đang dở có viền xanh. */
const packList = sets => h('ul.packs', {}, sets.map(s => ({ ...s, known: count(s.words) })).map(s => h('li' + (s.known === s.words.length ? '.full' : s.known || toLearn(s.words.map(w => w.id)).length ? '.dang' : ''), {}, h('a', { href: `#/tuvung/${s.key}` }, h('b', {}, s.group ? s.name : `Bộ ${s.n}`), h('span', { lang: 'en' }, s.words.slice(0, 3).map(w => w.word).join(', ')), h('small', {}, progress(s.known, s.words.length))))));
/** Thẻ giấy mời lọc bộ kế tiếp. */
const packName = p => p.group ? p.name : `Bộ ${p.n}`;
const begun = p => p.known > 0 || toLearn(p.words.map(w => w.id)).length > 0;
const packCard = (next, note, heading, text) => h('article.the', {}, h('b.code', { 'aria-hidden': 'true' }, next.level), h('div', {}, h('p', {}, note), h('h2', {}, heading), h('p', {}, text)),
  link(siftLabel(next.words.map(w => w.id)), `#/tuvung/${next.key}/hoc`, '.btn.main'));
const allDone = (heading, text, label, href) => h('article.the.het', {}, h('div', {}, h('h2.dai', {}, heading), h('p', {}, text)), link(label, href, '.btn.main'));
export function levelsScreen(level) {
  if (!level) return withLevels(() => {
    const next = nextPack(app.state.cards, undefined, app.state.chua);
    scenePage('tamthe', 'Từ theo bậc', '#/', !next ? allDone('Đã qua hết 6 bậc', 'Ôn đều để giữ các từ đã học.', 'Về trang chính', '#/')
      : next.first ? packCard(next, 'Chưa rõ mình ở bậc nào?', `Thử ${next.level}`, 'Biết gần hết thì lên bậc trên.')
      : packCard(next, begun(next) ? 'Đang học dở' : 'Bộ tiếp theo', packName(next), begun(next) ? progress(next.known, next.words.length) : LEVELS.find(l => l[0] === next.level)[1]),
    h('section', {}, h('h2', {}, 'Chọn bậc'),
      h('ul.ladder', {}, LEVELS.map(([id, name, text]) => { const all = wordsOf(id), n = count(all); return h('li', {}, h('a', { href: `#/bac/${id}` }, h('b.code', {}, id), h('div', {}, h('h3', {}, name), h('p', {}, text), h('div.meter', {}, h('i', { style: `width:${n / all.length * 100}%` })), h('span', {}, progress(n, all.length))))); }))),
    h('p.small', {}, 'Bậc của từ lấy từ CEFR-J và Octanove. Nghĩa do app tự soạn, mỗi từ chỉ ghi nghĩa hay gặp nhất.'));
  });
  const at = LEVELS.findIndex(l => l[0] === level), up = LEVELS[at + 1];
  if (at < 0) return go('#/bac');
  withLevels(() => {
    const next = nextPack(app.state.cards, level, app.state.chua);
    scenePage('tamthe', `Từ bậc ${level}`, '#/bac', next ? packCard(next, begun(next) ? 'Đang học dở' : next.n > 1 || !next.group ? 'Bộ tiếp theo' : 'Nên bắt đầu từ đây', packName(next), begun(next) ? progress(next.known, next.words.length) : next.group ? level === 'A1' ? 'Những từ căn bản nhất, từ nào cũng có câu ví dụ.' : 'Những từ hay gặp, từ nào cũng có câu ví dụ.' : 'Từ hay gặp nằm ở các bộ đầu.')
      : allDone(`Đã qua hết bậc ${level}`, up ? `Bậc tiếp theo là ${up[0]}, ${up[1].toLowerCase()}.` : 'Đây là bậc cao nhất.', up ? `Lên bậc ${up[0]}` : 'Chọn bậc khác', up ? `#/bac/${up[0]}` : '#/bac'),
    ...GROUPS.filter(g => g.level === level).map(g => h('section', {}, h('h2', {}, g.name), packList(setsOf(level).filter(s => s.group === g.name)))),
    h('section', {}, h('h2', {}, `Từ ${level} theo bộ`),
      packList(setsOf(level).filter(s => !s.group))));
  }, '#/bac');
}
/** Lọc: từ nào biết rồi thì bỏ qua, từ chưa biết được lưu ngay vào danh sách chờ học. Lần sau vào thì lọc nốt, lọc hết rồi thì học tiếp. */
export function siftScreen(set, back) {
  if (set.level) followPath(set.level);
  const queue = unsorted(set.ids), total = queue.length, waiting = () => toLearn(set.ids), done = []; // done: các lần bấm, để hoàn tác
  const learn = () => { const ids = waiting(); learnWords(back, set.name, ids, text => finished(`Xong ${set.name}`, text, set.next ?? back, set.next ? 'Bộ tiếp theo' : 'Về bộ từ', [followButton(ids), link('Xem lại bộ này', back, '.btn')])); };
  if (!total) return waiting().length ? learn() : go(back);
  let i = 0;
  const word = h('article.card.truoc', { 'aria-live': 'polite' });
  const peekButton = button('Xem nghĩa', () => { word.append(h('p.vi.big.mean', {}, wordOf(queue[i]).vi)); peekButton.disabled = true; }, '.text');
  const undo = () => {
    i--; if (done.pop()) delete app.state.cards[queue[i]]; else app.state.chua = app.state.chua.filter(id => id !== queue[i]);
    persist(); step();
  };
  const undoButton = button('Hoàn tác', undo, '.text');
  // Chỉ thay chữ trên thẻ, không dựng lại màn, nên bấm liền tay được.
  const choose = knew => {
    if (i >= total) return;
    if (knew) app.state.cards[queue[i]] = { step: 4, due: KNOWN, lapses: 0 }; else app.state.chua.push(queue[i]);
    persist(); done.push(knew); i++; step();
  };
  const bar = h('div.nut.loc', {}, button('Chưa biết', () => choose(false), '.btn'), button('Biết rồi', () => choose(true), '.btn.main'), peekButton, undoButton);
  const step = () => {
    stopAll(); app.view++;
    if (i === total) {
      const n = waiting().length;
      if (!n) finished('Biết hết rồi', `Cả ${total} từ bạn đều biết. Vài bộ liền như vậy thì nên lên bậc cao hơn.`, set.next ?? back, set.next ? 'Bộ tiếp theo' : 'Về bộ từ', [link('Chọn bậc khác', '#/bac', '.btn'), button('Hoàn tác', undo)], false, null, null);
      else finished(`Còn ${n} từ cần học`, `Bộ này đã qua ${set.ids.filter(has).length}/${set.ids.length} từ. Học nốt các từ còn lại ngay bây giờ nhé.`, back, 'Để sau', button(`Học ${n} từ`, learn, '.btn.main'), true, button('Hoàn tác', undo), null);
      // Đang bấm nhanh thì cú bấm thừa không được trúng nút chính của màn này
      const main = document.querySelector('.bao-xong .main'); main.inert = true; setTimeout(() => { main.inert = false; }, 500);
      return;
    }
    const w = wordOf(queue[i]), count = `${i + 1}/${total}`;
    word.replaceChildren(wordHead(w.word, ipaLine(w, true), () => say(w.word)));
    peekButton.disabled = false; undoButton.disabled = i === 0;
    if (word.isConnected) setCount(count); else stage({ u: back, name: set.name, guide: 'Bạn biết từ này chưa?', count }, word, bar);
  };
  step();
}
