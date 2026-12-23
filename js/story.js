// Bài học dạng truyện (đang thử ở Bài 1). Đoán trước, giải thích sau.
// Dòng thoại: { who, en, vi }. Câu hỏi: card là thẻ ôn được ghi nhận, đáp án đúng viết đầu tiên.
// free: chọn gì cũng được, mỗi lựa chọn có một câu đáp lại.
import { UNITS, PARTS } from './course.js';
import { stopAll, noEnglishVoice } from './speech.js';
import { plain } from './text.js';
import { picture } from './story-art.js';
import { app, h, button, iconButton, link, persist, go, say, show, title, slots, finished } from './ui.js';
import { ICON } from './art.js';
import { record, shuffle } from './study.js';

const L = (who, en, vi) => ({ who, en, vi });
const NAM = 'Nam', MAI = 'Mai', BOSS = 'Sếp Long', MOM = 'Mẹ';
export const STORIES = {
  'mot-ngay': { title: 'Ngày đầu làm ở nhà', scenes: [
    { at: 'phong', time: 'sang', when: '6 giờ sáng', beats: [
      L('', 'It is six in the morning. Mai is making coffee.', 'Sáu giờ sáng. Mai đang pha cà phê.'),
      L(MAI, 'My morning {routine} never changes. Coffee, shower, bus.', 'Buổi sáng của mình ngày nào cũng y vậy. Cà phê, tắm, xe buýt.'),
      { ask: 'Theo lời Mai, routine là gì?', options: ['việc ngày nào cũng làm', 'món uống buổi sáng', 'chuyến xe buýt'], card: 'tu-mot-ngay-1', why: 'Coffee, shower, bus: ngày nào cũng lặp lại. Routine là nếp sinh hoạt hằng ngày.' },
      { ...L('', 'Mực, her cat, pushes a cup off the table.', 'Mực, con mèo của Mai, đẩy cái cốc rơi khỏi bàn.'), meo: 'happy' },
      { ...L(MAI, 'Mực! Great. One more {chore} before work.', 'Mực! Hay lắm. Lại thêm một việc nhà trước giờ làm.'), mood: 'met' },
      { ask: 'Sàn nhà đầy cà phê. Vậy chore là gì?', options: ['việc nhà', 'tai nạn', 'giờ làm'], card: 'tu-mot-ngay-4', why: 'Lau nhà, rửa bát, giặt đồ đều là chore.' },
      { ...L(BOSS, 'Good morning, Mai. The office is closed for repairs. Please work from home this month.', 'Chào Mai. Văn phòng đóng cửa để sửa. Tháng này em làm ở nhà nhé.'), mood: 'hoang', phone: true },
      { ask: 'Mai nhắn ngay cho Nam, bạn cùng phòng làm việc.', who: MAI, gap: 'Good news! I ___ from home this month.', vi: 'Tin vui! Tháng này mình làm ở nhà.', options: ['am working', 'work', 'working'], card: 'np-mot-ngay-4', why: 'Chỉ tháng này thôi, không phải mãi mãi. Việc tạm thời thì dùng am/is/are + V-ing.' },
    ] },
    { at: 'phong', time: 'ngay', laptop: true, when: '9 giờ sáng', beats: [
      L(NAM, 'Lucky you! No bus today.', 'Sướng nhé! Hôm nay khỏi đi xe buýt.'),
      { ...L(MAI, 'I know! I {commute} for forty minutes every day.', 'Ừ! Ngày nào mình cũng mất bốn mươi phút đi làm.'), mood: 'cuoi' },
      { ask: 'Commute là làm gì?', options: ['đi lại giữa nhà và chỗ làm', 'ngồi họp', 'chờ tin nhắn'], card: 'tu-mot-ngay-2', why: 'Nhà đến chỗ làm rồi về, ngày nào cũng vậy: đó là commute.' },
      L(NAM, 'But be careful. You know our boss.', 'Nhưng coi chừng đấy. Cậu biết sếp mình rồi.'),
      { ask: 'Mai biết quá rõ.', who: MAI, gap: 'Yes. He usually ___ messages at nine at night.', vi: 'Ừ. Sếp hay nhắn tin lúc chín giờ tối.', options: ['sends', 'is sending', 'send'], card: 'np-mot-ngay-1', why: 'Có usually là thói quen, dùng hiện tại đơn. Chủ ngữ he nên thêm -s.' },
      { ...L('', 'Mực walks across the keyboard.', 'Mực đi ngang qua bàn phím.'), meoAt: 'may', mood: 'hoang' },
      { ...L(BOSS, 'Mai? What does “jjjjjjjj” mean?', 'Mai? “jjjjjjjj” nghĩa là gì?'), meoAt: 'may', mood: 'hoang', phone: true },
      { ask: 'Trả lời sếp nhanh lên!', who: MAI, gap: 'Sorry! My cat ___ on my keyboard.', vi: 'Xin lỗi sếp! Con mèo của em đang ngồi trên bàn phím.', options: ['is sitting', 'sits', 'sit'], card: 'np-mot-ngay-2', why: 'Ngay lúc này nó đang ngồi đó, nên dùng is + V-ing.', meoAt: 'may', mood: 'hoang', wrong: { sits: 'Viết vậy sếp sẽ hiểu là ngày nào Mực cũng ngồi lên bàn phím.' } },
      { ...L(BOSS, 'Ha! What does he want?', 'Ha! Thế nó muốn gì?'), meoAt: 'may', phone: true },
      { ask: 'Mai nhìn Mực. Mực nhìn cái ghế.', who: MAI, gap: 'He ___ my chair.', vi: 'Nó muốn cái ghế của em.', options: ['wants', 'is wanting', 'want'], card: 'np-mot-ngay-5', why: 'Want, like, know, need gần như không thêm -ing, dù là ngay lúc này.', meoAt: 'may', mood: 'met' },
    ] },
    { at: 'ho', when: '11 giờ trưa', beats: [
      { ask: 'Mắt mỏi quá rồi. Mai nói với Mực:', who: MAI, gap: 'Let’s ___ for ten minutes.', vi: 'Mình nghỉ mười phút đi.', options: ['take a break', 'take a bus', 'break a cup'], card: 'tu-mot-ngay-7', why: 'Take a break là nghỉ một lát. Còn break a cup thì Mực làm rồi.' },
      L(NAM, 'Nice photo! Do you often go to the lake?', 'Ảnh đẹp thế! Cậu hay ra hồ à?'),
      L(MAI, 'No. I {hardly ever} see it. I am always on the bus.', 'Không. Mình hầu như chẳng bao giờ thấy nó. Lúc nào cũng ở trên xe buýt.'),
      { ask: 'Trước tháng này, Mai ra hồ bao lâu một lần?', options: ['Gần như không bao giờ', 'Ngày nào cũng ra', 'Cuối tuần nào cũng ra'], card: 'tu-mot-ngay-3', why: 'Hardly ever là hầu như không bao giờ. Đừng nhầm với hard, nghĩa là chăm chỉ hoặc khó.' },
    ] },
    { at: 'cho', when: '4 giờ chiều', beats: [
      { ...L(MOM, 'Mai, you are at home today, right? Can you {run errands} for me? The bank, the post office, the market.', 'Mai, hôm nay con ở nhà đúng không? Đi mấy việc cho mẹ nhé? Ngân hàng, bưu điện, chợ.'), mood: 'hoang', phone: true },
      { ask: 'Mẹ nhờ Mai làm gì?', options: ['đi làm mấy việc vặt bên ngoài', 'chạy bộ', 'nấu cơm'], card: 'tu-mot-ngay-5', why: 'Run ở đây không phải là chạy. Run errands là đi lo mấy việc vặt như ra ngân hàng, bưu điện.' },
      { ...L(MAI, 'Mom, I am {currently} working!', 'Mẹ, con đang làm việc mà!'), mood: 'met' },
      { ask: 'Currently gần nghĩa với từ nào?', options: ['right now', 'usually', 'never'], card: 'tu-mot-ngay-8', en: true, why: 'Currently là hiện giờ, hay đi cùng am/is/are + V-ing.' },
      { ask: 'Bạn là Mai. Bạn trả lời mẹ thế nào? Chọn câu nào cũng được.', who: MAI, free: [['Okay, Mom. I need some fish for Mực, too.', 'Good. He hardly ever says no to fish.', 'Vâng. Con cũng cần mua cá cho Mực. / Tốt. Nó có bao giờ chê cá đâu.'], ['Can I go after work?', 'The bank closes at five, dear.', 'Con đi sau giờ làm được không? / Ngân hàng đóng cửa lúc năm giờ con ạ.'], ['Mực can go. He is not busy.', 'Very funny. Buy some eggs, too.', 'Để Mực đi. Nó đang rảnh mà. / Vui quá nhỉ. Mua thêm trứng nữa.']], reply: MOM, mood: 'cuoi' },
    ] },
    { at: 'phong', time: 'toi', laptop: true, when: '9 giờ tối', beats: [
      { ...L(BOSS, 'Hi Mai, are you still there?', 'Mai ơi, em còn đó không?'), mood: 'met', phone: true },
      { ...L(MAI, 'No bus, no traffic, and I am still {exhausted}.', 'Không xe buýt, không kẹt xe, mà mình vẫn kiệt sức.'), mood: 'met' },
      { ask: 'Mai đang thấy thế nào?', options: ['kiệt sức', 'chán', 'thoải mái'], card: 'tu-mot-ngay-6', why: 'Exhausted mạnh hơn tired nhiều: mệt tới mức hết hơi.', mood: 'met' },
      { ask: 'Mực thì nằm lên laptop, không cho làm nữa.', who: MAI, gap: 'Sorry, boss. Mực ___ late messages.', vi: 'Xin lỗi sếp. Mực không thích tin nhắn muộn.', options: ['doesn’t like', 'isn’t liking', 'don’t like'], card: 'np-mot-ngay-3', why: 'Like không thêm -ing. Mực là he nên dùng doesn’t.', meoAt: 'may', meo: 'happy', mood: 'cuoi' },
      { ...L(BOSS, 'Ha! Good night, Mai. Good night, Mực.', 'Ha! Ngủ ngon nhé Mai. Ngủ ngon nhé Mực.'), meoAt: 'may', meo: 'happy', mood: 'cuoi', phone: true },
    ] },
  ] },
};
export const beatsOf = s => s.scenes.flatMap(({ beats, ...scene }) => beats.map(b => ({ ...scene, ...b })));

export function storyScreen(id) {
  const u = UNITS.find(x => x.id === id), s = STORIES[id];
  if (!u || !s) return go('#/');
  const key = `${id}/truyen`, beats = beatsOf(s), asks = beats.filter(b => b.card).length;
  let { i, right } = app.state.at[key] ?? { i: 0, right: 0 };
  if (i >= beats.length) i = right = 0;
  const stage = h('div.stage'), when = h('p.when'), bar = h('i'), panel = h('div.panel', { 'aria-live': 'polite' });
  show(h('div.story', {}, title(s.title, '.sr'), stage,
    h('div.story-top', {}, h('a.back', { href: `#/hoc/${id}`, 'aria-label': 'Thoát truyện', html: ICON.back }), h('div.track', { 'aria-hidden': 'true' }, bar), when), panel));
  let drawn = '', timer;
  const draw = b => { const sig = JSON.stringify([b.at, b.time, b.laptop, b.mood, b.meoAt, b.meoMood]); if (sig !== drawn) { drawn = sig; stage.innerHTML = picture(b); } };
  const voice = text => { if (!noEnglishVoice()) say(plain(text)); };
  const next = (label = 'Tiếp') => button(label, () => { i++; step(); }, '.btn.main');
  /** Một câu thoại: tên người nói, câu tiếng Anh, nút nghe và bản dịch ẩn. */
  const line = (who, en, vi, phone) => {
    const tr = h('p.tr', { hidden: true }, vi), see = button('Dịch', () => { tr.hidden = !tr.hidden; see.setAttribute('aria-expanded', String(!tr.hidden)); }, '.text');
    see.setAttribute('aria-expanded', 'false');
    return [h('div.line' + (phone ? '.phone' : ''), {}, who && h('p.who', {}, who, phone && h('span', {}, ' nhắn tin')), h('p.en', { lang: 'en' }, slots(en)), tr), h('div.tools', {}, iconButton('Nghe lại', () => say(plain(en)), 'play'), see)];
  };
  const put = (...kids) => { panel.replaceChildren(...kids.flat().filter(Boolean)); };
  const focusMain = () => { clearTimeout(timer); timer = setTimeout(() => panel.querySelector('.btn.main')?.focus({ preventScroll: true }), 250); };
  const answer = (b, picked) => {
    const ok = picked === b.options[0], full = b.gap?.replace('___', `{${b.options[0]}}`);
    if (ok) right++;
    record(b.card, ok);
    app.state.at[key] = { i: i + 1, right }; persist();
    draw({ ...b, meoMood: ok ? 'happy' : 'listening', mood: ok ? 'cuoi' : 'hoang' });
    put(h('p.verdict' + (ok ? '.good' : '.bad'), {}, ok ? 'Đúng rồi!' : `Chưa đúng. Phải là “${b.options[0]}”.`), full && line(b.who, full, b.vi), h('p.why', {}, !ok && b.wrong?.[picked] ? b.wrong[picked] + ' ' : '', b.why), h('div.row', {}, next()));
    if (full) voice(full); focusMain();
  };
  const step = () => {
    stopAll(); app.view++;
    if (i === beats.length) return end();
    app.state.at[key] = { i, right }; persist();
    const b = beats[i];
    draw({ ...b, meoMood: b.meo }); when.textContent = b.when; bar.style.width = `${i / beats.length * 100}%`;
    if (b.free) return put(h('p.ask', {}, b.ask), h('div.options', { lang: 'en' }, b.free.map(([mine, reply, vi]) => button(mine, () => { put(h('p.said', { lang: 'en' }, `${b.who}: ${mine}`), line(b.reply, reply, vi), h('div.row', {}, next())); voice(reply); focusMain(); }, '.option'))));
    if (b.ask) return put(h('p.ask', {}, b.ask), b.gap && h('p.en', { lang: 'en' }, b.gap.replace('___', '_____')), h('div.options', { lang: b.gap || b.en ? 'en' : 'vi' }, shuffle(b.options).map(o => button(o, () => answer(b, o), '.option'))));
    put(line(b.who, b.en, b.vi, b.phone), h('div.row', {}, next())); voice(b.en); focusMain();
  };
  const end = () => {
    delete app.state.at[key];
    const list = app.state.parts[id] ??= [];
    for (const p of ['tu', 'ngu-phap']) if (!list.includes(p)) { list.push(p); delete app.state.at[`${id}/${p}`]; }
    persist(); bar.style.width = '100%';
    const left = PARTS.find(([p]) => !list.includes(p));
    if (!left) return finished('Hết truyện', `Đúng ${right}/${asks} lần chọn.`, `#/hoc/${id}`, 'Về bài học');
    put(h('p.ask.big', {}, `Hết truyện. Đúng ${right}/${asks} lần chọn.`), h('p', {}, 'Bạn vừa gặp 8 từ mới và ba quy tắc này:'),
      h('ul.found', {}, u.grammar.points.map(([vi]) => h('li', {}, vi))), h('p.why', {}, 'Từ và câu sai sẽ quay lại trong “Chỉ 5 phút”.'),
      h('div.row', {}, link(`Học tiếp: ${left[1]}`, `#/hoc/${id}/${left[0]}`, '.btn.main'), link('Về bản đồ', '#/bando', '.btn')));
  };
  step();
}
