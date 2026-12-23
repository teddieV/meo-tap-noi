import { LANDS, LESSONS, PHRASES, CHECK } from './lessons.js';
import { compare, plain, hint, fold } from './text.js';
import { review, pick } from './srs.js';
import { load, save, exportText, parseImport } from './store.js';
import { speak, listen, stopListening, stopAll, canListen, voices, onVoices, noEnglishVoice } from './speech.js';
import { cat, SCENES, ROAD, STOPS, ICON } from './art.js';

const main = document.querySelector('main');
let state = load(), view = 0, walkFrom = null;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function h(tag, attrs = {}, ...kids) {
  const [name, ...classes] = tag.split('.'), el = document.createElement(name);
  if (classes.length) el.className = classes.join(' ');
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // chỉ dùng cho hình trong art.js
    else if (k in el && k !== 'list') el[k] = v;
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter(k => k != null && k !== false));
  return el;
}
const button = (label, onclick, cls = '', icon) => h('button' + cls, { type: 'button', onclick }, icon && h('span.icon', { html: ICON[icon] }), label);
const link = (label, href, cls = '') => h('a' + cls, { href }, label);
function toast(text) {
  const t = document.querySelector('#toast'); t.textContent = text; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 5000);
}
const persist = () => { if (!save(state)) toast('Máy không cho lưu tiến độ. Hãy tắt chế độ ẩn danh hoặc giải phóng bộ nhớ.'); };
const go = hash => { if (location.hash === hash) route(); else location.hash = hash; };
const nextLesson = () => LESSONS.find(l => !state.done.includes(l.id));
async function say(text, slow = false) {
  if (noEnglishVoice()) return toast('Máy chưa có giọng đọc tiếng Anh. Xem cách cài trong Cài đặt.');
  await speak(text, { rate: slow ? 0.7 : state.settings.rate, voice: state.settings.voice });
}
function show(...nodes) {
  main.replaceChildren(...nodes.flat());
  scrollTo(0, 0);
  main.querySelector('h1')?.focus({ preventScroll: true });
}
const title = (text, cls = '') => h('h1' + cls, { tabIndex: -1 }, text);
const top = (text, extra) => h('header.bar', {}, h('a.back', { href: '#/', 'aria-label': 'Về bản đồ', html: ICON.back }), title(text), extra);
const slots = template => template.split(/\{([^}]+)\}/).map((x, i) => i % 2 ? h('mark', {}, x) : x);

/* ---------- Bản đồ ---------- */
function mapScreen() {
  const next = nextLesson(), at = next ?? LESSONS.at(-1);
  const lands = LANDS.map(land => h('section.land', { 'aria-label': land.name },
    h('div', { html: `<svg class="scene" viewBox="0 0 600 640" preserveAspectRatio="none" aria-hidden="true">${SCENES[land.id]}</svg>` }),
    h('h2', {}, land.name),
    land.lessons.map((l, i) => {
      const done = state.done.includes(l.id);
      return h('a.stop' + (done ? '.done' : '') + (l === next ? '.next' : ''), { href: `#/bai/${l.id}`, 'data-i': i },
        h('b', {}, String(LESSONS.indexOf(l) + 1)), h('span', {}, l.title), h('i.sr', {}, done ? ', đã học' : l === next ? ', bài kế tiếp' : ''));
    })));
  show(h('div.home', {},
    h('div.hero', {}, title('Mèo Tập Nói'),
      h('nav', { 'aria-label': 'Mục khác' }, link('Kho câu', '#/kho'), link('Cài đặt', '#/caidat'))),
    h('div.world', {}, lands),
    h('div.actions', {},
      h('div', {}, next ? link(state.progress[next.id] ? 'Học tiếp' : 'Học bài tiếp', `#/bai/${next.id}`, '.btn.main') : link('Ôn lại các câu', '#/5phut', '.btn.main'),
        next && link('Chỉ 5 phút', '#/5phut', '.btn')),
      h('p', {}, next ? `Bài ${LESSONS.indexOf(next) + 1}: ${next.title}` : 'Mèo đã đi hết hai vùng đất. Bấm vào bài nào cũng học lại được.'))));

  const pointAt = (land, i) => {
    const p = land.querySelector('.road'), q = p.getPointAtLength(p.getTotalLength() * i);
    return [q.x / 6, q.y / 6.4];
  };
  const els = [...main.querySelectorAll('.land')];
  els.forEach(el => el.querySelectorAll('.stop').forEach(s => { const [x, y] = pointAt(el, STOPS[s.dataset.i]); s.style.left = x + '%'; s.style.top = y + '%'; }));
  const place = id => { const li = LANDS.findIndex(l => l.lessons.some(x => x.id === id)); return [li, LANDS[li].lessons.findIndex(x => x.id === id)]; };
  const [land, i] = place(at.id), pet = h('div.pet', { html: cat() });
  els[land].append(pet);
  const put = f => { const [x, y] = pointAt(els[land], f); pet.style.left = x + '%'; pet.style.top = y + '%'; };
  const end = STOPS[i], from = walkFrom && place(walkFrom), mine = view; walkFrom = null;
  if (!from || from[0] !== land || from[1] === i || calm.matches) put(end);
  else {
    const start = STOPS[from[1]], t0 = performance.now();
    put(start); pet.classList.add('walk');
    const step = t => {
      if (mine !== view) return;
      const k = Math.min(1, (t - t0) / 1800);
      put(start + (end - start) * (1 - (1 - k) ** 2));
      if (k < 1) requestAnimationFrame(step); else pet.classList.remove('walk');
    };
    requestAnimationFrame(step);
  }
}

/* ---------- Khu vực nói, dùng chung cho mọi bài tập ---------- */
const TROUBLE = {
  'no-speech': 'Chưa nghe thấy gì. Bấm micro rồi nói gần máy hơn nhé.',
  'not-allowed': 'Trình duyệt đang chặn micro. Bấm biểu tượng ổ khóa cạnh địa chỉ để cho phép, hoặc tự chấm.',
  'service-not-allowed': 'Trình duyệt này không cho nhận dạng giọng nói. Hãy dùng Chrome hoặc Edge, hoặc tự chấm.',
  'audio-capture': 'Không tìm thấy micro. Kiểm tra lại micro, hoặc tự chấm.',
  network: 'Phần nghe giọng cần mạng. Bạn vẫn có thể tự chấm.',
};
/** judge(texts) trả phần tử kết quả; self() mở đường tự chấm. */
function speakZone({ judge, self, selfLabel = 'Tự chấm', long = false }) {
  const pet = h('div.listener', { html: cat() }), out = h('div.result', { 'aria-live': 'polite' }), controls = h('div.mic-row');
  const mood = m => { pet.innerHTML = cat(m); };
  let busy = false;
  // Tự phát câu mẫu, trừ khi người học đã bấm micro trước.
  const autoplay = text => setTimeout(() => { if (out.isConnected && !busy && !out.childElementCount && !noEnglishVoice()) say(text); }, 300);
  const draw = () => {
    if (!canListen()) return controls.replaceChildren(h('p.small', {}, 'Trình duyệt này không nghe được giọng nói. Bạn nói to rồi tự chấm nhé.'), button(selfLabel, self, '.btn.main'));
    if (state.settings.mic === null) return controls.replaceChildren(
      h('p.small', {}, 'App cần micro để biết bạn nói đúng từ chưa. Trình duyệt có thể gửi giọng nói tới Google hoặc Microsoft để nhận dạng. App không ghi âm lại.'),
      button('Bật micro', () => { state.settings.mic = true; persist(); draw(); }, '.btn.main'),
      button('Học không cần micro', () => { state.settings.mic = false; persist(); draw(); }, '.btn'));
    if (!state.settings.mic) return controls.replaceChildren(h('p.small', {}, 'Nói to lên, rồi tự chấm.'), button(selfLabel, self, '.btn.main'));
    controls.replaceChildren(
      h('button.mic' + (busy ? '.on' : ''), { type: 'button', onclick: tap, 'aria-label': busy ? 'Nói xong' : 'Bấm để nói', html: busy ? ICON.stop : ICON.mic }),
      h('p.small', {}, busy ? 'Đang nghe. Nói xong thì bấm lại.' : 'Bấm rồi nói'),
      !busy && button(selfLabel, self, '.text'));
  };
  async function tap() {
    if (busy) return stopListening();
    busy = true; draw(); mood('listening'); out.replaceChildren();
    controls.querySelector('.mic').focus();
    const mine = view, r = await listen({ long, onText: t => { if (mine === view) out.replaceChildren(h('p.heard', {}, t)); } });
    if (mine !== view || !out.isConnected) return;
    busy = false; draw(); mood('idle');
    if (r.error === 'cancelled') return out.replaceChildren();
    if (r.error) return out.replaceChildren(h('p.warn', {}, TROUBLE[r.error] || 'Micro gặp lỗi. Thử lại, hoặc tự chấm.'));
    const good = judge(r.texts, out);
    mood(good ? 'happy' : 'idle');
  }
  draw();
  return { el: h('div.zone', {}, pet, controls, out), out, autoplay };
}
const best = (template, texts) => texts.map(t => ({ ...compare(template, t), said: t })).sort((a, b) => b.score - a.score)[0];
const colored = r => h('p.en.check', { lang: 'en' }, r.words.flatMap((w, i) => [i ? ' ' : '', h('span' + (w.slot ? '.free' : w.ok ? '.ok' : '.miss'), {}, w.text)]));
const listenButtons = text => h('div.row', {}, button('Nghe', () => say(text), '.btn', 'play'), button('Nghe chậm', () => say(text, true), '.btn', 'play'));

/** Một lượt luyện một cụm câu. done(ok) chỉ gọi một lần, theo lần nói đầu tiên. */
function phraseCard(p, mode, done) {
  const text = plain(p.en);
  let first = null, finished = false;
  const finish = ok => { if (!finished) { finished = true; done(ok); } };
  const nextRow = () => h('div.row', {}, button('Tiếp', () => finish(first ?? true), '.btn.main'));

  let say3 = text, head;
  if (mode === 'shadow') head = [h('p.en', { lang: 'en' }, slots(p.en)), h('p.vi', {}, plain(p.vi)), listenButtons(text), h('p.note', {}, p.note)];
  if (mode === 'recall') {
    const clue = hint(p.en, state.level ?? 2);
    head = [h('p.vi.big', {}, plain(p.vi)), clue && h('p.clue', { lang: 'en' }, clue)];
  }
  if (mode === 'own') {
    const parts = p.en.split(/\{([^}]+)\}/), saved = state.mine[p.id] ?? [], inputs = [];
    const line = h('p.en.own', { lang: 'en' }, parts.map((x, i) => {
      if (i % 2 === 0) return x;
      const input = h('input', { type: 'text', maxLength: 80, value: saved[(i - 1) / 2] ?? '', placeholder: x, 'aria-label': `Chi tiết của bạn, thay cho “${x}”` });
      const fit = () => { input.style.width = Math.max(4, (input.value || x).length + 1) + 'ch'; };
      input.addEventListener('input', () => { fit(); state.mine[p.id] = inputs.map(e => e.value); });
      input.addEventListener('change', persist);
      fit(); inputs.push(input); return input;
    }));
    say3 = () => parts.map((x, i) => i % 2 ? inputs[(i - 1) / 2].value.trim() || x : x).join('');
    head = [line, h('p.vi', {}, plain(p.vi)), h('div.row', {}, button('Nghe câu của mình', () => say(say3()), '.btn', 'play'))];
  }
  const zone = speakZone({
    selfLabel: mode === 'recall' ? 'Xem câu và tự chấm' : 'Mình nói xong rồi',
    judge(texts, out) {
      const r = best(p.en, texts);
      first ??= r.pass;
      out.replaceChildren(h('p.verdict', {}, r.score === 1 ? 'Đủ từ rồi!' : r.pass ? 'Gần đủ, xem từ được đánh dấu.' : 'Còn thiếu vài từ. Nghe lại rồi nói thêm lần nữa nhé.'),
        colored(r), h('p.heard', {}, `Máy nghe được: “${r.said}”`), mode === 'recall' && listenButtons(text), nextRow());
      return r.pass;
    },
    self() {
      stopAll();
      if (mode !== 'recall') return finish(first ?? true);
      const grade = ok => finish(first ?? ok);
      zone.out.replaceChildren(h('p.en', { lang: 'en' }, slots(p.en)), listenButtons(text),
        first === null ? h('div.row', {}, button('Nhớ', () => grade(true), '.btn.main'), button('Chưa nhớ', () => grade(false), '.btn')) : nextRow());
    },
  });
  if (mode === 'shadow') zone.autoplay(text);
  return h('div.card', {}, head, zone.el);
}
const record = (id, ok) => { state.cards[id] = review(state.cards[id], ok); persist(); };

/* ---------- Bài học ---------- */
const STEPS = ['Nghe và nhại', 'Che chữ', 'Câu của bạn', 'Câu hỏi bất ngờ'];
const GUIDE = ['Nghe mẫu rồi nói theo.', 'Nhìn nghĩa, tự nói câu tiếng Anh.', 'Điền chi tiết của bạn vào ô, rồi nói cả câu.', 'Nghe câu hỏi và trả lời bằng cụm vừa học.'];
function lessonScreen(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return go('#/');
  const { step, index } = state.progress[id] ?? { step: 0, index: 0 };
  const mine = view, count = step === 3 ? 2 : 5;
  const next = () => {
    if (mine !== view) return;
    stopAll();
    if (index + 1 < count) state.progress[id] = { step, index: index + 1 };
    else if (step < 3) state.progress[id] = { step: step + 1, index: 0 };
    else {
      delete state.progress[id];
      const isNew = !state.done.includes(id);
      if (isNew) { if (nextLesson()?.id === id) walkFrom = id; state.done.push(id); }
      persist(); return finished(`Xong bài “${lesson.title}”`, 'Những câu hay quên sẽ quay lại khi bạn bấm “Chỉ 5 phút”.');
    }
    persist(); view++; lessonScreen(id);
  };
  const phrase = PHRASES[`${id}-${index + 1}`];
  const body = step === 3 ? questionCard(lesson, lesson.questions[index], next)
    : phraseCard(phrase, ['shadow', 'recall', 'own'][step], ok => { if (step === 1) record(phrase.id, ok); next(); });
  show(top(lesson.title), h('div.lesson', {},
    h('ol.steps', {}, STEPS.map((s, i) => h('li' + (i === step ? '.now' : i < step ? '.past' : ''), { 'aria-current': i === step ? 'step' : null }, s))),
    step === 0 && index === 0 && h('p.scene-note', {}, lesson.scene),
    h('p.guide', {}, h('b', {}, GUIDE[step]), ` Câu ${index + 1}/${count}`), body));
}
function questionCard(lesson, q, next) {
  let said = '';
  const words = h('div', { hidden: true }, h('p.en', { lang: 'en' }, q.en), h('p.vi', {}, q.vi));
  const showWords = () => { words.hidden = false; peek.hidden = true; }, peek = button('Xem chữ', showWords, '.text');
  const reveal = out => out.append(h('p.label', {}, 'Một câu trả lời mẫu'), h('p.en.sample', { lang: 'en' }, q.sample),
    h('div.row', {}, button('Nghe câu mẫu', () => say(q.sample), '.btn', 'play')),
    h('p.label', {}, 'Bạn thấy mình trả lời thế nào?'),
    h('div.row', {}, button('Ổn rồi', next, '.btn.main'), button('Còn lúng túng', () => {
      // Cho các cụm của bài này quay lại sớm vào hôm sau.
      for (const p of lesson.phrases.map((_, i) => `${lesson.id}-${i + 1}`)) if (plain(q.sample).includes(plain(PHRASES[p].en).replace(/[.?]$/, '')) ) record(p, false);
      next();
    }, '.btn')));
  const zone = speakZone({
    long: true, selfLabel: 'Mình trả lời xong rồi',
    judge(texts, out) {
      const usedIn = t => lesson.phrases.filter(p => compare(p.en, t).pass);
      said = texts.map(t => (said + ' ' + t).trim()).sort((a, b) => usedIn(b).length - usedIn(a).length)[0];
      const used = usedIn(said);
      out.replaceChildren(h('p.heard', {}, `Bạn nói: “${said}”`),
        used.length ? h('div', {}, h('p.verdict', {}, 'Bạn đã dùng được:'), h('ul', { lang: 'en' }, used.map(p => h('li', {}, plain(p.en)))))
          : h('p.verdict', {}, 'Chưa thấy cụm nào của bài. Có thể bấm micro để nói thêm.'));
      reveal(out); showWords();
      return used.length > 0;
    },
    self() { stopAll(); showWords(); zone.out.replaceChildren(); reveal(zone.out); },
  });
  if (noEnglishVoice()) showWords(); else zone.autoplay(q.en);
  return h('div.card', {}, h('p.vi.big', {}, 'Có người hỏi bạn…'), listenButtons(q.en), words,
    peek, zone.el);
}
function finished(heading, text) {
  view++;
  show(h('div.finish', {}, h('div.listener', { html: cat('happy') }), title(heading), h('p', {}, text),
    h('div.row', {}, link('Về bản đồ', '#/', '.btn.main'))));
}

/* ---------- Ôn nhanh ---------- */
function reviewScreen(ids, heading) {
  if (!ids.length) { // chưa học gì: làm phần nghe và nhại của bài đầu
    if (state.progress[LESSONS[0].id]?.step > 0) return go(`#/bai/${LESSONS[0].id}`);
    return warmup();
  }
  let i = 0;
  const draw = () => {
    const p = PHRASES[ids[i]];
    show(top(heading), h('div.lesson', {}, h('p.guide', {}, h('b', {}, GUIDE[1]), ` Câu ${i + 1}/${ids.length}`),
      phraseCard(p, 'recall', ok => { stopAll(); record(p.id, ok); view++; if (++i < ids.length) draw(); else finished('Xong rồi!', 'Vậy là đủ cho hôm nay. Muốn học thêm thì cứ học tiếp.'); })));
  };
  draw();
}
function warmup() {
  const l = LESSONS[0];
  let i = state.progress[l.id]?.index ?? 0;
  const draw = () => show(top('Chỉ 5 phút'), h('div.lesson', {}, h('p.guide', {}, h('b', {}, GUIDE[0]), ` Câu ${i + 1}/5`),
    phraseCard(PHRASES[`${l.id}-${i + 1}`], 'shadow', () => {
      stopAll(); view++; i++;
      state.progress[l.id] = i < 5 ? { step: 0, index: i } : { step: 1, index: 0 }; persist();
      if (i < 5) draw(); else finished('Khởi động xong!', 'Lần sau mèo sẽ học tiếp từ bước “Che chữ”.');
    })));
  draw();
}

/* ---------- Kho câu ---------- */
function bankScreen() {
  const ids = Object.keys(PHRASES).filter(id => state.cards[id]);
  if (!ids.length) return show(top('Kho câu'), h('div.finish', {}, h('div.listener', { html: cat() }), h('p', {}, 'Học tới bước “Che chữ” thì câu sẽ vào kho này.'), h('div.row', {}, link('Học bài tiếp', `#/bai/${(nextLesson() ?? LESSONS[0]).id}`, '.btn.main'))));
  const list = h('ul.bank'), count = h('p.small', { 'aria-live': 'polite' });
  const draw = q => {
    const found = ids.filter(id => fold(plain(PHRASES[id].en + ' ' + PHRASES[id].vi)).includes(fold(q.trim())));
    count.textContent = found.length ? `${found.length} câu` : 'Không có câu nào khớp. Thử từ ngắn hơn.';
    list.replaceChildren(...found.map(id => { const p = PHRASES[id]; return h('li', {}, h('p.en', { lang: 'en' }, slots(p.en)), h('p.vi', {}, plain(p.vi)),
      h('div.row', {}, button('Nghe', () => say(plain(p.en)), '.btn', 'play'), link('Nói lại', `#/cau/${id}`, '.btn'))); }));
  };
  show(top('Kho câu'), h('div.lesson', {}, h('label', {}, 'Tìm câu, gõ không dấu cũng được', h('input.field', { type: 'search', oninput: e => draw(e.target.value) })), count, list));
  draw('');
}

/* ---------- Kiểm tra đầu vào ---------- */
function welcome() {
  show(h('div.finish', {}, h('div.listener', { html: cat('happy') }), title('Chào bạn, mình là Mèo'),
    h('p', {}, 'Mình cùng học những câu tiếng Anh hay dùng khi đi làm, bằng cách nói ra thành tiếng.'),
    h('p', {}, 'Nghe 6 câu rồi nhắc lại, để mèo biết nên gợi ý nhiều hay ít.'),
    h('div.row', {}, link('Kiểm tra 6 câu', '#/kiemtra', '.btn.main'), button('Bỏ qua', () => { state.level = 2; persist(); route(); }, '.btn'))));
}
function checkScreen() {
  if (noEnglishVoice()) { toast('Máy chưa có giọng đọc tiếng Anh nên bỏ qua phần kiểm tra. Xem cách cài trong Cài đặt.'); state.level ??= 2; persist(); return go('#/'); }
  let i = 0, right = 0;
  const draw = () => {
    if (i === CHECK.length) {
      state.level = right <= 2 ? 1 : right <= 4 ? 2 : 3; persist();
      return finished(`Nhắc đúng ${right}/6 câu`, ['', 'Mèo sẽ gợi ý chữ cái đầu của mỗi từ.', 'Mèo sẽ gợi ý từ đầu tiên của mỗi câu.', 'Khá đấy! Mèo sẽ không gợi ý gì.'][state.level] + ' Đổi lại được trong Cài đặt.');
    }
    const text = CHECK[i];
    let first = null;
    const next = ok => { stopAll(); view++; if (first ?? ok) right++; i++; draw(); };
    const zone = speakZone({
      selfLabel: 'Xem câu và tự chấm',
      judge(texts, out) { const r = best(text, texts); first ??= r.pass; out.replaceChildren(colored(r), h('div.row', {}, button('Tiếp', () => next(first), '.btn.main'))); return r.pass; },
      self() { stopAll(); zone.out.replaceChildren(h('p.en', { lang: 'en' }, text), h('div.row', {}, button('Nhắc đúng', () => next(true), '.btn.main'), button('Chưa đúng', () => next(false), '.btn'))); },
    });
    show(top('Kiểm tra nhanh'), h('div.lesson', {}, h('p.guide', {}, h('b', {}, 'Nghe rồi nhắc lại cả câu.'), ` Câu ${i + 1}/6`), h('div.card', {}, h('div.row', {}, button('Nghe', () => say(text), '.btn', 'play')), zone.el)));
    zone.autoplay(text);
  };
  draw();
}

/* ---------- Cài đặt ---------- */
function settingsScreen() {
  const select = (label, value, options, set) => h('label', {}, label, h('select.field', { onchange: e => { set(e.target.value); persist(); } }, options.map(([v, t]) => h('option', { value: v, selected: String(v) === String(value) }, t))));
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    let s; try { if (f.size > 1e6) throw new Error('Quá lớn'); s = parseImport(await f.text()); } catch { return toast('File này không đọc được. Tiến độ hiện tại vẫn giữ nguyên.'); }
    if (!confirm(`File có ${s.done.length} bài đã học. Thay toàn bộ tiến độ trên máy này?`)) return;
    state = s; persist(); toast('Đã nhập tiến độ.'); route();
  } });
  const time = h('input.field', { type: 'time', value: '19:15' });
  const pad = n => String(n).padStart(2, '0');
  const calendar = () => {
    const [H, M] = (time.value || '19:15').split(':').map(Number), d = new Date(); d.setHours(H, M, 0, 0);
    if (d < new Date()) d.setDate(d.getDate() + 1);
    const f = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
    const url = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: 'Nói tiếng Anh 5 phút', dates: `${f(d)}/${f(new Date(+d + 6e5))}`, recur: 'RRULE:FREQ=DAILY', details: location.href.split('#')[0] });
    open(url, '_blank', 'noopener');
  };
  show(top('Cài đặt'), h('div.lesson.settings', {},
    h('section', {}, h('h2', {}, 'Khi học'),
      select('Gợi ý ở bước Che chữ', state.level ?? 2, [[1, 'Chữ cái đầu của mỗi từ'], [2, 'Chỉ từ đầu tiên'], [3, 'Không gợi ý']], v => { state.level = +v; }),
      link('Kiểm tra lại 6 câu', '#/kiemtra', '.text'),
      select('Micro', state.settings.mic === false ? 'false' : 'true', [['true', 'Dùng micro để kiểm tra từ'], ['false', 'Không dùng, tự chấm']], v => { state.settings.mic = v === 'true'; }),
      h('p.small', {}, 'App chỉ kiểm tra bạn nói đủ từ chưa, không chấm phát âm. Giọng nói có thể được trình duyệt gửi tới Google hoặc Microsoft để nhận dạng.')),
    h('section', {}, h('h2', {}, 'Giọng đọc'),
      noEnglishVoice() ? h('p', {}, 'Máy chưa có giọng tiếng Anh. Windows: Settings, Time & language, Speech, Add voices. Android: Cài đặt, tìm “Chuyển văn bản thành giọng nói”, tải tiếng Anh. Cài xong thì mở lại app.')
        : [select('Giọng', state.settings.voice, [['', 'Tự chọn'], ...voices().map(v => [v.voiceURI, `${v.name} (${v.lang})${v.localService ? '' : ', trực tuyến'}`])], v => { state.settings.voice = v; }),
          select('Tốc độ', state.settings.rate, [[1, 'Bình thường'], [0.85, 'Hơi chậm'], [0.7, 'Chậm']], v => { state.settings.rate = +v; }),
          h('p.small', {}, 'Giọng trực tuyến gửi chữ cần đọc lên máy chủ, kể cả chi tiết bạn tự điền. Giọng cài trong máy thì không.'),
          h('div.row', {}, button('Nghe thử', () => say('Hi, nice to meet you.'), '.btn', 'play'))]),
    h('section', {}, h('h2', {}, 'Nhắc học'), h('label', {}, 'Giờ nhắc mỗi ngày', time), h('div.row', {}, button('Thêm vào Google Calendar', calendar, '.btn')),
      h('p.small', {}, 'Kiểm tra lại giờ và lịch lặp rồi bấm Lưu bên Google Calendar.')),
    h('section', {}, h('h2', {}, 'Chuyển sang máy khác'), h('p', {}, 'Tiến độ chỉ nằm trên máy này. Lưu file rồi nhập ở máy kia. File có cả chi tiết bạn tự điền, nên đừng gửi cho người khác.'),
      h('div.row', {}, button('Lưu file tiến độ', () => {
        const url = URL.createObjectURL(new Blob([exportText(state)], { type: 'application/json' }));
        h('a', { href: url, download: 'meo-tap-noi.json' }).click(); setTimeout(() => URL.revokeObjectURL(url), 1e4);
      }, '.btn'), button('Nhập từ file', () => file.click(), '.btn')), file)));
}

/* ---------- Điều hướng ---------- */
function route() {
  view++; stopAll();
  const [, page, id] = location.hash.split('/');
  if (page === 'kiemtra') return checkScreen();
  if (page === 'caidat') return settingsScreen();
  if (state.level === null) return welcome();
  if (page === 'bai') return lessonScreen(id);
  if (page === '5phut') return reviewScreen(pick(state.cards), 'Chỉ 5 phút');
  if (page === 'cau' && Object.hasOwn(PHRASES, id)) return reviewScreen([id], 'Nói lại');
  if (page === 'kho') return bankScreen();
  mapScreen();
}
addEventListener('hashchange', route);
addEventListener('pagehide', stopAll);
onVoices(() => { if (location.hash === '#/caidat') settingsScreen(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
route();
