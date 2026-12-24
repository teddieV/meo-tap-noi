// Luyện nói, phần tùy chọn.
import { LESSONS, PHRASES, CHECK } from './lessons.js';
import { compare, plain, hint } from './text.js';
import { pick, dayKey } from './srs.js';
import { record, seen } from './study.js';
import { listen, stopListening, stopAll, canListen, noEnglishVoice } from './speech.js';
import { ICON } from './art.js';
import { react, listening } from './meo.js';
import { app, h, button, link, toast, persist, go, say, slots, finished, stage, scenePage, paperImage } from './ui.js';

/* ---------- Khu vực nói, dùng chung cho mọi bài tập ---------- */
const TROUBLE = {
  'no-speech': 'Chưa nghe thấy gì. Bấm micro rồi nói gần máy hơn nhé.',
  'not-allowed': 'Trình duyệt đang chặn micro. Bấm biểu tượng ổ khóa cạnh địa chỉ để cho phép, hoặc tự chấm.',
  'service-not-allowed': 'Trình duyệt này không cho nhận dạng giọng nói. Hãy dùng Chrome hoặc Edge, hoặc tự chấm.',
  'audio-capture': 'Không tìm thấy micro. Kiểm tra lại micro, hoặc tự chấm.',
  network: 'Phần nghe giọng cần mạng. Bạn vẫn có thể tự chấm.',
};
/** Hỏi micro trước khi vào bài, để lời báo về giọng nói không bị nút che. Trả true nếu đang hỏi. */
function askMic(u, name, again) {
  if (!canListen() || app.state.settings.mic !== null) return false;
  const pick = on => { app.state.settings.mic = on; persist(); again(); };
  stage({ u, name, guide: 'Bật micro để luyện nói.' }, h('div.card.cau', {}, h('p.vi.big', {}, 'Cho app nghe bạn nói nhé?'),
    h('p', {}, 'App cần micro để biết bạn nói đúng từ chưa. Trình duyệt có thể gửi giọng nói tới Google hoặc Microsoft để nhận dạng. App không ghi âm lại.'), h('p.small', {}, 'Đổi lại lúc nào cũng được trong Cài đặt.')),
    h('div.nut', {}, button('Bật micro', () => pick(true), '.btn.main'), button('Học không cần micro', () => pick(false), '.text')));
  return true;
}
/** judge(texts) trả phần tử kết quả; self() mở đường tự chấm. tip và out nằm trong thẻ, bar là hàng nút ở đáy màn. */
function speakZone({ judge, self, selfLabel = 'Tự chấm', long = false }) {
  const tip = h('p.small'), out = h('div.result', { 'aria-live': 'polite' }), bar = h('div.nut.noi');
  let busy = false;
  // Tự phát câu mẫu, trừ khi người học đã bấm micro trước.
  const autoplay = text => setTimeout(() => { if (out.isConnected && !busy && !out.childElementCount && !noEnglishVoice()) say(text); }, 300);
  const draw = () => {
    const only = (text, ...buttons) => { tip.textContent = text; tip.hidden = false; bar.replaceChildren(...buttons); };
    if (!canListen()) return only('Trình duyệt này không nghe được giọng nói. Bạn nói to rồi tự chấm nhé.', button(selfLabel, self, '.btn.main'));
    if (!app.state.settings.mic) return only('Nói to lên, rồi tự chấm.', button(selfLabel, self, '.btn.main'));
    tip.hidden = true;
    bar.replaceChildren(
      h('button.mic' + (busy ? '.on' : ''), { type: 'button', onclick: tap, 'aria-label': busy ? 'Nói xong' : 'Bấm để nói', html: busy ? ICON.stop : ICON.mic }),
      h('p', {}, busy ? 'Đang nghe. Nói xong thì bấm lại.' : 'Bấm rồi nói'),
      !busy && button(selfLabel, self, '.text'));
  };
  async function tap() {
    if (busy) return stopListening();
    busy = true; draw(); listening(true); out.replaceChildren();
    bar.querySelector('.mic').focus();
    const mine = app.view, r = await listen({ long, onText: t => { if (mine === app.view) out.replaceChildren(h('p.heard', {}, t)); } });
    if (mine !== app.view || !out.isConnected) return;
    busy = false; draw(); listening(false);
    if (r.error === 'cancelled') return out.replaceChildren();
    if (r.error) return out.replaceChildren(h('p.warn', {}, TROUBLE[r.error] || 'Micro gặp lỗi. Thử lại, hoặc tự chấm.'));
    react(judge(r.texts, out) ? 'cuoi' : 'nghieng');
  }
  draw();
  return { tip, bar, out, autoplay };
}
const best = (template, texts) => texts.map(t => ({ ...compare(template, t), said: t })).sort((a, b) => b.score - a.score)[0];
export const colored = r => h('p.en.check', { lang: 'en' }, r.words.flatMap((w, i) => [i ? ' ' : '', h('span' + (w.slot ? '.free' : w.ok ? '.ok' : '.miss'), {}, w.text)]));
export const listenButtons = text => h('div.row', {}, button('Nghe', () => say(text), '.btn', 'play'), button('Nghe chậm', () => say(text, true), '.btn', 'play'));

/** Một lượt luyện một cụm câu: trả thẻ và hàng nút. done(ok) chỉ gọi một lần, theo lần nói đầu tiên. */
function phraseCard(p, mode, done, guide) {
  const text = plain(p.en);
  let first = null, finished = false;
  const finish = ok => { if (!finished) { finished = true; done(ok); } };
  const nextRow = () => h('div.row', {}, button('Tiếp', () => finish(first ?? true), '.btn.main'));

  let say3 = text, head;
  if (mode === 'shadow') head = [h('p.en', { lang: 'en' }, slots(p.en)), h('p.vi', {}, plain(p.vi)), listenButtons(text), h('p.note', {}, p.note)];
  if (mode === 'recall') {
    const clue = hint(p.en, app.state.level ?? 2);
    head = [h('p.vi.big', {}, plain(p.vi)), clue && h('p.clue', { lang: 'en' }, clue)];
  }
  if (mode === 'own') {
    const parts = p.en.split(/\{([^}]+)\}/), saved = app.state.mine[p.id] ?? [], inputs = [];
    const line = h('p.en.own', { lang: 'en' }, parts.map((x, i) => {
      if (i % 2 === 0) return x;
      const input = h('input', { type: 'text', maxLength: 80, value: saved[(i - 1) / 2] ?? '', placeholder: x, 'aria-label': `Chi tiết của bạn, thay cho “${x}”` });
      const fit = () => { input.style.width = Math.max(4, (input.value || x).length + 1) + 'ch'; };
      input.addEventListener('input', () => { fit(); app.state.mine[p.id] = inputs.map(e => e.value); persist(); });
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
  return [h('div.card.cau', {}, h('p.small', {}, guide), head, zone.tip, zone.out), zone.bar];
}

/* ---------- Bài học ---------- */
const STEPS = ['Nghe và nhại', 'Che chữ', 'Câu của bạn', 'Câu hỏi bất ngờ'];
const GUIDE = ['Nghe mẫu rồi nói theo.', 'Nhìn nghĩa, tự nói câu tiếng Anh.', 'Điền chi tiết của bạn vào ô, rồi nói cả câu.', 'Nghe câu hỏi và trả lời bằng cụm vừa học.'];
export function lessonScreen(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return go('#/noi');
  if (askMic('#/noi', lesson.title, () => lessonScreen(id))) return;
  const { step, index } = app.state.progress[id] ?? { step: 0, index: 0 };
  const mine = app.view, count = step === 3 ? 2 : 5;
  const next = () => {
    if (mine !== app.view) return;
    stopAll();
    if (index + 1 < count) app.state.progress[id] = { step, index: index + 1 };
    else if (step < 3) app.state.progress[id] = { step: step + 1, index: 0 };
    else {
      delete app.state.progress[id];
      if (!app.state.done.includes(id)) app.state.done.push(id);
      persist(); return finished(`Xong bài “${lesson.title}”`, 'Những câu hay quên sẽ quay lại trong phần ôn của Luyện nói.', '#/noi', 'Về Luyện nói');
    }
    persist(); app.view++; lessonScreen(id);
  };
  const phrase = PHRASES[`${id}-${index + 1}`];
  const body = step === 3 ? questionCard(lesson, lesson.questions[index], next, GUIDE[3])
    : phraseCard(phrase, ['shadow', 'recall', 'own'][step], ok => { if (step === 1) record(phrase.id, ok); next(); }, step === 0 && index === 0 ? `${lesson.scene} ${GUIDE[0]}` : GUIDE[step]);
  stage({ u: '#/noi', name: lesson.title, guide: GUIDE[step], count: `${index + 1}/${count}`, tag: `Bước ${step + 1}: ${STEPS[step].toLowerCase()}` }, ...body);
}
function questionCard(lesson, q, next, guide) {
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
  return [h('div.card.cau', {}, h('p.small', {}, guide), h('p.vi.big', {}, 'Có người hỏi bạn…'), listenButtons(q.en), words, peek, zone.tip, zone.out), zone.bar];
}
/* ---------- Danh sách và ôn câu đã nói ---------- */
const spoken = () => Object.fromEntries(Object.entries(app.state.cards).filter(([id]) => Object.hasOwn(PHRASES, id)));
export function talkScreen() {
  const has = Object.keys(spoken()).length, done = app.state.done, next = LESSONS.find(l => !done.includes(l.id)), at = l => LESSONS.indexOf(l) + 1;
  const card = next ? h('article.the', {}, paperImage('truyen-thong'), h('div', {}, h('p', {}, `Bài ${at(next)}`), h('h2.dai', {}, next.title), h('p', {}, app.state.progress[next.id] ? 'Đang học dở' : next.scene)), link(app.state.progress[next.id] ? 'Nói tiếp' : 'Vào bài', `#/bai/${next.id}`, '.btn.main'))
    : h('article.the.het', {}, h('div', {}, h('h2.dai', {}, 'Đã nói hết 10 bài'), h('p', {}, 'Ôn lại để nói cho trơn miệng.')), link('Ôn câu đã nói', '#/onnoi', '.btn.main'));
  scenePage('', 'Luyện nói', '#/luyenthem', card, h('p', {}, 'Phần này tùy chọn. Mỗi bài có 5 cụm câu để nói theo, rồi hai câu hỏi bất ngờ.'),
    has > 0 && next && h('div.row', {}, link('Ôn câu đã nói', '#/onnoi', '.btn')),
    h('section', {}, h('h2', {}, 'Chọn bài'), h('ol.phan.hai-cot', {}, LESSONS.map(l => h('li' + (done.includes(l.id) ? '.past' : l === next ? '.now' : ''), {}, h('a', { href: `#/bai/${l.id}` }, h('i.so', { 'aria-hidden': 'true' }, String(at(l))), h('div', {}, h('b', {}, l.title), h('span', {}, l.scene)), done.includes(l.id) && h('i.tick', {}, 'Đã học')))))));
}
export function talkReview(ids = pick(spoken(), dayKey(), seen)) {
  if (!ids.length) return go('#/noi');
  if (askMic('#/noi', 'Ôn câu đã nói', () => talkReview(ids))) return;
  let i = 0;
  const draw = () => {
    const p = PHRASES[ids[i]];
    stage({ u: '#/noi', name: 'Ôn câu đã nói', guide: GUIDE[1], count: `${i + 1}/${ids.length}` }, ...phraseCard(p, 'recall', ok => { stopAll(); record(p.id, ok); app.view++; if (++i < ids.length) draw(); else finished('Xong rồi!', 'Muốn học thêm thì cứ học tiếp.', '#/noi', 'Về Luyện nói'); }, GUIDE[1]));
  };
  draw();
}

/* ---------- Kiểm tra mức gợi ý ---------- */
export function checkScreen() {
  if (noEnglishVoice()) { toast('Máy chưa có giọng đọc tiếng Anh nên bỏ qua phần kiểm tra. Xem cách cài trong Cài đặt.'); app.state.level ??= 2; persist(); return go('#/caidat'); }
  if (askMic('#/caidat', 'Kiểm tra nhanh', checkScreen)) return;
  let i = 0, right = 0;
  const draw = () => {
    if (i === CHECK.length) {
      app.state.level = right <= 2 ? 1 : right <= 4 ? 2 : 3; persist();
      return finished(`Nhắc đúng ${right}/6 câu`, ['', 'Mèo sẽ gợi ý chữ cái đầu của mỗi từ.', 'Mèo sẽ gợi ý từ đầu tiên của mỗi câu.', 'Khá đấy! Mèo sẽ không gợi ý gì.'][app.state.level] + ' Đổi lại được trong Cài đặt.', '#/noi', 'Về Luyện nói');
    }
    const text = CHECK[i];
    let first = null;
    const next = ok => { stopAll(); app.view++; if (first ?? ok) right++; i++; draw(); };
    const zone = speakZone({
      selfLabel: 'Xem câu và tự chấm',
      judge(texts, out) { const r = best(text, texts); first ??= r.pass; out.replaceChildren(colored(r), h('div.row', {}, button('Tiếp', () => next(first), '.btn.main'))); return r.pass; },
      self() { stopAll(); zone.out.replaceChildren(h('p.en', { lang: 'en' }, text), h('div.row', {}, button('Nhắc đúng', () => next(true), '.btn.main'), button('Chưa đúng', () => next(false), '.btn'))); },
    });
    stage({ u: '#/caidat', name: 'Kiểm tra nhanh', guide: 'Nghe rồi nhắc lại cả câu.', count: `${i + 1}/6` }, h('div.card.cau', {}, h('p.vi.big', {}, 'Nghe rồi nhắc lại cả câu'), h('div.row', {}, button('Nghe', () => say(text), '.btn', 'play')), zone.tip, zone.out), zone.bar);
    zone.autoplay(text);
  };
  draw();
}

