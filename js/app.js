import { COURSE, PARTS } from './course.js';
import { PHRASES } from './lessons.js';
import { KEY, load, exportText, parseImport } from './store.js';
import { stopAll, voices, onVoices, noEnglishVoice } from './speech.js';
import { startSounds, sound } from './tieng.js';
import { startMusic, music } from './nhac.js';
import { app, h, button, link, toast, persist, say, show, top, scenePage } from './ui.js';
import { nextUnit, unitDone, unitNo, unitImage, unitScreen, partScreen, quickScreen, bankScreen, sourcesScreen } from './study.js';
import { storyScreen } from './story.js';
import { vocabScreen } from './words.js';
import { lookupScreen, pasteScreen } from './look.js';
import { dueNow } from './on-tap.js';
import { dayKey } from './srs.js';
import { homeScreen, moreScreen, levelsScreen, keepVillage } from './home.js';
import { grammarScreen } from './grammar-screens.js';
import { ipaScreen, formulaScreen } from './reference.js';
import { followScreen } from './doc-theo.js';
import { lessonScreen, talkScreen, talkReview, checkScreen } from './talk.js';

const main = document.querySelector('main');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Con đường của khóa 10 bài ---------- */
/** Đoạn đường từ một bài sang bài kế tiếp, rẽ phải rồi rẽ trái. */
const bend = i => { const f = x => i % 2 ? 100 - x : x, d = `M${f(30)} 0C${f(76)} 0 ${f(90)} 22 ${f(90)} 100`; return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="le" d="${d}"/><path class="mat" d="${d}"/><path class="vach-giua" d="${d}"/></svg>`; };
function mapScreen() {
  const next = nextUnit(), parts = next && app.state.parts[next.id]?.length || 0;
  const card = next ? h('article.the', {}, unitImage(next.id), h('div', {}, h('p', {}, `Bài ${unitNo(next.id)}${parts ? ', đang học dở' : ''}`), h('h2.dai', {}, next.title), h('p', {}, parts ? `Đã xong ${parts}/${PARTS.length} phần` : next.grammar.short)), link(parts ? 'Học tiếp' : 'Học bài tiếp', `#/hoc/${next.id}`, '.btn.main'))
    : h('article.the.het', {}, h('div', {}, h('h2.dai', {}, 'Đã đi hết 10 bài'), h('p', {}, 'Bài nào cũng học lại được.')), link('Ôn lại', '#/5phut', '.btn.main'));
  scenePage('', 'Khóa 10 bài', '#/luyenthem', card, ...COURSE.map(land => { const n = land.lessons.filter(l => unitDone(l.id)).length; return h('section.chang', {},
    h('div.muc', {}, h('h2', {}, land.name), h('small', {}, n ? `Đã xong ${n}/${land.lessons.length} bài` : `${land.lessons.length} bài`)),
    h('ol.duong', {}, land.lessons.map((l, i) => { const done = unitDone(l.id), now = l === next; return h('li' + (now ? '.nay-day' : ''), {}, i < land.lessons.length - 1 && h('div', { html: bend(i) }),
      h('a.tram' + (done ? '.done' : ''), { href: `#/hoc/${l.id}`, 'data-id': l.id }, unitImage(l.id), h('div', {}, h('span', {}, `Bài ${unitNo(l.id)}`), h('b', {}, l.title), h('small', {}, l.grammar.short)), done ? h('i.tick', {}, 'Đã học') : now && h('i.tick.nay', {}, parts ? 'Đang học' : 'Kế tiếp'))); }))); }));
  // Vừa xong một bài: nhãn đỏ trượt từ bài cũ sang bài mới
  const from = app.walkFrom && main.querySelector(`[data-id="${app.walkFrom}"]`), tag = main.querySelector('.tick.nay'); app.walkFrom = null;
  if (!from || !tag || calm.matches) return;
  const a = from.getBoundingClientRect(), b = tag.parentElement.getBoundingClientRect(); tag.parentElement.scrollIntoView({ block: 'center' });
  tag.animate([{ transform: `translate(${a.right - b.right}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.4,0,.2,1)' });
}

/* ---------- Cài đặt ---------- */
function settingsScreen() {
  const out = (name, href) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, name);
  const select = (label, value, options, set) => h('label', {}, label, h('select.field', { onchange: e => { set(e.target.value); persist(); } }, options.map(([v, t]) => h('option', { value: v, selected: String(v) === String(value) }, t))));
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    let s; try { if (f.size > 1e6) throw new Error('Quá lớn'); s = parseImport(await f.text()); } catch { return toast('File này không đọc được. Tiến độ hiện tại vẫn giữ nguyên.'); }
    if (!confirm(`File có ${s.done.length} bài đã học. Thay toàn bộ tiến độ trên máy này?`)) return;
    app.state = s; persist(); toast('Đã nhập tiến độ.'); app.route();
  } });
  const time = h('input.field', { type: 'time', value: '19:15' });
  const pad = n => String(n).padStart(2, '0');
  const calendar = () => {
    const [H, M] = (time.value || '19:15').split(':').map(Number), d = new Date(); d.setHours(H, M, 0, 0);
    if (d < new Date()) d.setDate(d.getDate() + 1);
    const f = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
    const url = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: 'Học tiếng Anh 5 phút', dates: `${f(d)}/${f(new Date(+d + 6e5))}`, recur: 'RRULE:FREQ=DAILY', details: location.href.split('#')[0] });
    open(url, '_blank', 'noopener');
  };
  show(top('Cài đặt'), h('div.lesson.settings', {},
    h('section', {}, h('h2', {}, 'Giọng đọc'),
      noEnglishVoice() ? h('p', {}, 'Máy chưa có giọng tiếng Anh. Windows: Settings, Time & language, Speech, Add voices. Android: Cài đặt, tìm “Chuyển văn bản thành giọng nói”, tải tiếng Anh. Cài xong thì mở lại app.')
        : [select('Giọng', app.state.settings.voice, [['', 'Tự chọn'], ...voices().map(v => [v.voiceURI, `${v.name} (${v.lang})${v.localService ? '' : ', trực tuyến'}`])], v => { app.state.settings.voice = v; }),
          select('Tốc độ', app.state.settings.rate, [[1, 'Bình thường'], [0.85, 'Hơi chậm'], [0.7, 'Chậm']], v => { app.state.settings.rate = +v; }),
          h('p.small', {}, 'Giọng trực tuyến gửi chữ cần đọc lên máy chủ, kể cả chi tiết bạn tự điền. Giọng cài trong máy thì không.'),
          h('div.row', {}, button('Nghe thử', () => say('Hi, nice to meet you.'), '.btn', 'play'))]),
    h('section', {}, h('h2', {}, 'Cách học'),
      select('Trình độ của bạn', app.state.path ?? 'sau', [['sau', 'Chưa chọn'], ['A1', 'Mới bắt đầu'], ['chu-de', 'Biết cơ bản'], ['B1', 'Khá rồi'], ...['A2', 'B2', 'C1', 'C2'].filter(x => x === app.state.path).map(x => [x, `Đang học bậc ${x}`])], v => { app.state.path = v; }),
      h('p.small', {}, 'Trang chính dựa vào đây để mời bạn học gì tiếp. Đổi lúc nào cũng được, không ảnh hưởng tới từ đã học.'),
      select('Đổi kiểu câu khi ôn', app.state.settings.vary, [['true', 'Bật'], ['false', 'Tắt']], v => { app.state.settings.vary = v === 'true'; }),
      h('p.small', {}, 'Từ nhớ lâu hơn thì hỏi khó hơn: nghe rồi gõ, rồi chỉ nhìn hình và câu tiếng Anh. Tắt thì từ nào cũng hỏi bằng nghĩa.')),
    h('section', {}, h('h2', {}, 'Tiếng động'), select('Tiếng khi lật thẻ, trả lời, bấm nút', app.state.settings.sound, [['false', 'Tắt'], ['true', 'Bật']], v => { app.state.settings.sound = v === 'true'; sound('dung'); }),
      h('p.small', {}, 'Nhỏ hơn giọng đọc. Đang đọc từ thì tiếng này tự im.'),
      select('Nhạc nền', app.state.settings.music, [['false', 'Tắt'], ['true', 'Bật']], v => { app.state.settings.music = v === 'true'; music(); }),
      h('p.small', {}, 'Chỉ có ở trang chính và trong truyện. Đang đọc câu thì nhạc tự im. Bật ở đây là nghe thử luôn.')),
    h('section', {}, h('h2', {}, 'Nhắc học'), h('label', {}, 'Giờ nhắc mỗi ngày', time), h('div.row', {}, button('Thêm vào Google Calendar', calendar, '.btn')),
      h('p.small', {}, 'Kiểm tra lại giờ và lịch lặp rồi bấm Lưu bên Google Calendar.')),
    h('section', {}, h('h2', {}, 'Khi luyện nói'),
      select('Gợi ý ở bước Che chữ', app.state.level ?? 2, [[1, 'Chữ cái đầu của mỗi từ'], [2, 'Chỉ từ đầu tiên'], [3, 'Không gợi ý']], v => { app.state.level = +v; }),
      link('Kiểm tra lại 6 câu', '#/kiemtra', '.text'),
      select('Micro', app.state.settings.mic === false ? 'false' : 'true', [['true', 'Dùng micro để kiểm tra từ'], ['false', 'Không dùng, tự chấm']], v => { app.state.settings.mic = v === 'true'; }),
      h('p.small', {}, 'App chỉ kiểm tra bạn nói đủ từ chưa, không chấm phát âm. Giọng nói có thể được trình duyệt gửi tới Google hoặc Microsoft để nhận dạng.')),
    h('section', {}, h('h2', {}, 'Chuyển sang máy khác'), h('p', {}, 'Tiến độ chỉ nằm trên máy này. Lưu file rồi nhập ở máy kia. File có cả chi tiết bạn tự điền, nên đừng gửi cho người khác.'),
      h('div.row', {}, button('Lưu file tiến độ', () => {
        const url = URL.createObjectURL(new Blob([exportText(app.state)], { type: 'application/json' }));
        h('a', { href: url, download: 'meo-tap-noi.json' }).click(); setTimeout(() => URL.revokeObjectURL(url), 1e4);
      }, '.btn'), button('Nhập từ file', () => file.click(), '.btn')), file),
    h('section', {}, h('h2', {}, 'Nguồn mở đã dùng'), h('p.small', {}, 'Từ điển: ', out('English-Vietnamese Dictionary', 'https://github.com/skypediacode/english-vietnamese-dictionary'), ' của Skypedia (CC BY-SA 4.0), đã rút gọn và chỉnh sửa. Phiên âm: ', out('ipa-dict', 'https://github.com/open-dict-data/ipa-dict'), ' (MIT). Soát lỗi viết: ', out('Harper', 'https://github.com/automattic/harper'), ' (Apache 2.0). Bậc của từ: The CEFR-J Wordlist Version 1.5, Yukio Tono, Tokyo University of Foreign Studies (lấy từ ', out('cefr-j.org', 'http://www.cefr-j.org/download.html'), ' ngày 1/20/2020) và ', out('Octanove Vocabulary Profile C1/C2', 'https://github.com/openlanguageprofiles/olp-en-cefrj'), ' (CC BY-SA 4.0). Chữ: Manrope và Baloo 2 (OFL).'))));
}

/* ---------- Điều hướng ---------- */
app.route = () => {
  if (stale && onHome()) return location.reload();
  app.view++; stopAll();
  const [, page, id, part] = location.hash.split('/');
  switch (page) {
    case 'hoc': return part === 'truyen' ? storyScreen(id) : part ? partScreen(id, part) : unitScreen(id);
    case '5phut': return quickScreen(id === 'them');
    case 'tuvung': return vocabScreen(id, part);
    case 'doctheo': return followScreen(id);
    case 'tra': return lookupScreen(id);
    case 'docbai': return pasteScreen();
    case 'kho': return bankScreen();
    case 'them': return sourcesScreen();
    case 'caidat': return settingsScreen();
    case 'noi': return talkScreen();
    case 'bai': return lessonScreen(id);
    case 'onnoi': return talkReview();
    case 'cau': return talkReview(Object.hasOwn(PHRASES, id) ? [id] : []);
    case 'kiemtra': return checkScreen();
    case 'bando': return mapScreen();
    case 'luyenthem': return moreScreen();
    case 'nguphap': return grammarScreen(id, part);
    case 'bac': return levelsScreen(id);
    case 'ipa': return ipaScreen(id);
    case 'congthuc': return formulaScreen(id);
    default: homeScreen(); drawn = now(); keepVillage();
  }
};
startSounds(() => app.state.settings.sound);
startMusic(() => app.state.settings.music);
addEventListener('hashchange', app.route);
addEventListener('pagehide', stopAll);
// App mở ở hai nơi: luôn làm việc trên bản lưu mới nhất để không ghi đè nhau.
const sync = () => { try { if (localStorage.getItem(KEY)) app.state = load(); } catch { /* không đọc được thì giữ bản đang có */ } refresh(); };
// Trang chính để mở qua đêm, hoặc vừa ôn ở cửa sổ khác: số cần ôn đổi thì vẽ lại.
const now = () => `${dayKey()} ${dueNow(app.state.cards).total}`; let drawn = '';
const refresh = () => { if (onHome() && drawn && drawn !== now()) app.route(); };
addEventListener('storage', e => { if (e.key === KEY) sync(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
onVoices(() => { if (location.hash === '#/caidat') settingsScreen(); });
// Có bản mới thì tự tải lại, nhưng chỉ khi đang ở trang chính để không cắt ngang bài học.
let stale = false;
const onHome = () => ['', '#', '#/'].includes(location.hash);
if ('serviceWorker' in navigator) {
  const had = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) return keepVillage(); stale = true; if (onHome()) location.reload(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
}
app.route();
