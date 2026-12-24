import { COURSE, UNITS } from './course.js';
import { PHRASES } from './lessons.js';
import { KEY, load, exportText, parseImport } from './store.js';
import { stopAll, voices, onVoices, noEnglishVoice } from './speech.js';
import { startSounds, sound } from './tieng.js';
import { cat, SCENES, STOPS } from './art.js';
import { app, h, button, link, toast, persist, say, show, top } from './ui.js';
import { nextUnit, unitDone, unitScreen, partScreen, quickScreen, bankScreen, sourcesScreen } from './study.js';
import { storyScreen } from './story.js';
import { vocabScreen } from './words.js';
import { lookupScreen, pasteScreen } from './look.js';
import { homeScreen, moreScreen, levelsScreen, keepVillage } from './home.js';
import { grammarScreen } from './grammar-screens.js';
import { ipaScreen, formulaScreen } from './reference.js';
import { lessonScreen, talkScreen, talkReview, checkScreen } from './talk.js';

const main = document.querySelector('main');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Bản đồ khóa 10 bài ---------- */
function mapScreen() {
  const next = nextUnit(), at = next ?? UNITS.at(-1);
  const lands = COURSE.map(land => h('section.land', { 'aria-label': land.name },
    h('div', { html: `<svg class="scene" viewBox="0 0 600 640" preserveAspectRatio="none" aria-hidden="true">${SCENES[land.id]}</svg>` }),
    h('h2', {}, land.name),
    land.lessons.map((l, i) => {
      const done = unitDone(l.id);
      return h('a.stop' + (done ? '.done' : '') + (l === next ? '.next' : ''), { href: `#/hoc/${l.id}`, 'data-i': i },
        h('b', {}, `Bài ${UNITS.indexOf(l) + 1}`), h('span', {}, l.title, h('small', {}, l.grammar.short)), h('i.sr', {}, done ? ', đã học' : l === next ? ', bài kế tiếp' : ''));
    })));
  show(h('div.home', {}, top('Khóa 10 bài', '#/luyenthem'),
    h('div.world', {}, lands),
    h('div.actions', {},
      h('div', {}, next ? link(app.state.parts[next.id]?.length ? 'Học tiếp' : 'Học bài tiếp', `#/hoc/${next.id}`, '.btn.main') : link('Ôn lại', '#/5phut', '.btn.main'),
        null),
      h('p', {}, next ? `Bài ${UNITS.indexOf(next) + 1}: ${next.title}, gồm 5 phần ngắn` : 'Mèo đã đi hết hai vùng đất. Bấm vào bài nào cũng học lại được.'))));

  const pointAt = (land, i) => {
    const p = land.querySelector('.road'), q = p.getPointAtLength(p.getTotalLength() * i);
    return [q.x / 6, q.y / 6.4];
  };
  const els = [...main.querySelectorAll('.land')];
  els.forEach(el => el.querySelectorAll('.stop').forEach(s => { const [x, y] = pointAt(el, STOPS[s.dataset.i]); s.style.left = x + '%'; s.style.top = y + '%'; }));
  const place = id => { const li = COURSE.findIndex(l => l.lessons.some(x => x.id === id)); return [li, COURSE[li].lessons.findIndex(x => x.id === id)]; };
  const [land, i] = place(at.id), pet = h('div.pet', { html: cat() });
  els[land].append(pet);
  const put = f => { const [x, y] = pointAt(els[land], f); pet.style.left = x + '%'; pet.style.top = y + '%'; };
  const end = STOPS[i], from = app.walkFrom && place(app.walkFrom), mine = app.view; app.walkFrom = null;
  if (!from || from[0] !== land || from[1] === i || calm.matches) put(end);
  else {
    const start = STOPS[from[1]], t0 = performance.now();
    put(start); pet.classList.add('walk');
    const step = t => {
      if (mine !== app.view) return;
      const k = Math.min(1, (t - t0) / 1800);
      put(start + (end - start) * (1 - (1 - k) ** 2));
      if (k < 1) requestAnimationFrame(step); else pet.classList.remove('walk');
    };
    requestAnimationFrame(step);
  }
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
    h('section', {}, h('h2', {}, 'Tiếng động'), select('Tiếng khi lật thẻ, trả lời, bấm nút', app.state.settings.sound, [['false', 'Tắt'], ['true', 'Bật']], v => { app.state.settings.sound = v === 'true'; sound('dung'); }),
      h('p.small', {}, 'Nhỏ hơn giọng đọc. Đang đọc từ thì tiếng này tự im.')),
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
    case '5phut': return quickScreen();
    case 'tuvung': return vocabScreen(id, part);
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
    default: homeScreen(); keepVillage();
  }
};
startSounds(() => app.state.settings.sound);
addEventListener('hashchange', app.route);
addEventListener('pagehide', stopAll);
// App mở ở hai nơi: luôn làm việc trên bản lưu mới nhất để không ghi đè nhau.
const sync = () => { try { if (localStorage.getItem(KEY)) app.state = load(); } catch { /* không đọc được thì giữ bản đang có */ } };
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
