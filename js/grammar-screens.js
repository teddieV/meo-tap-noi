// Ngữ pháp theo bậc: danh sách, lý thuyết, bài kiểm tra ba mức.
import { app, h, link, button, iconButton, persist, go, say, show, top, finished, stage, sheet } from './ui.js';
import { GRAMMAR, GRAMMAR_IDS, LEVELS, TIERS, QUIZ } from './ngu-phap.js';
import { record, taskCard } from './study.js';
import { stopAll } from './speech.js';

const PASS = 3, HOME = '#/nguphap';
const scores = id => app.state.quiz[id] ?? {};
/** Số mức đã qua của một bài. */
export const passed = id => TIERS.filter(([t]) => (scores(id)[t] ?? 0) >= PASS).length;
const next = () => GRAMMAR.find(l => !passed(l.id)) ?? GRAMMAR[0];

export function grammarScreen(id, tier) {
  if (GRAMMAR_IDS.has(id)) { const l = GRAMMAR.find(x => x.id === id); return TIERS.some(t => t[0] === tier) ? quiz(l, tier) : lessonScreen(l); }
  const level = LEVELS.find(l => l[0] === id) ?? LEVELS.find(l => l[0] === next().level), list = GRAMMAR.filter(l => l.level === level[0]);
  show(top('Ngữ pháp theo bậc'), h('div.lesson.wide', {},
    h('nav.tabs', { 'aria-label': 'Bậc' }, LEVELS.map(([k]) => h('a', { href: `${HOME}/${k}`, 'aria-current': k === level[0] && 'page' }, k))),
    h('p', {}, h('b', {}, level[1] + '. '), level[2]),
    h('ol.lessons', {}, list.map(l => h('li', {}, h('a', { href: `${HOME}/${l.id}` }, h('b', {}, l.title), h('span', { lang: 'en' }, l.short),
      h('div.marks', {}, TIERS.map(([t, name]) => { const n = scores(l.id)[t]; return h('i' + (n >= PASS ? '.ok' : n >= 0 ? '.low' : ''), {}, n >= 0 ? `${name} ${n}/${QUIZ}` : name); }))))))));
}

function theory(l) {
  return [h('ul.formula', {}, l.formula.map(f => h('li', {}, f))),
    h('ul.points', {}, l.points.map(([vi, en, tr]) => h('li', {}, h('p', {}, vi), h('div.word-row', {}, h('div', {}, h('p.en.small-en', { lang: 'en' }, en), h('p.vi', {}, tr)), iconButton(`Nghe “${en}”`, () => say(en), 'play')))))];
}
function lessonScreen(l) {
  const at = GRAMMAR.indexOf(l), after = GRAMMAR[at + 1];
  show(top(l.title, `${HOME}/${l.level}`), h('div.lesson', {}, theory(l),
    h('h2.sub.gap', {}, 'Bài kiểm tra'),
    h('ul.tiers', {}, TIERS.map(([t, name], i) => { const n = scores(l.id)[t]; return h('li', {}, h('a', { href: `${HOME}/${l.id}/${t}` }, h('b', {}, name), h('span', {}, ['Chọn đáp án', 'Tự gõ dạng đúng', 'Sửa lỗi, viết lại câu'][i]), h('i' + (n >= PASS ? '.ok' : ''), {}, n >= 0 ? `Cao nhất ${n}/${QUIZ}` : `${QUIZ} câu`))); })),
    after && h('p.gap', {}, 'Bài sau: ', h('a', { href: `${HOME}/${after.id}` }, after.title))));
}
function quiz(l, tier) {
  const tasks = l.tasks[tier], at = TIERS.findIndex(t => t[0] === tier), name = TIERS[at][1], back = `${HOME}/${l.id}`;
  let i = 0, right = 0;
  const step = () => {
    stopAll(); app.view++;
    if (i === tasks.length) {
      const best = app.state.quiz[l.id] ??= {}; best[tier] = Math.max(best[tier] ?? 0, right); persist();
      const up = TIERS[at + 1], ok = right >= PASS, after = GRAMMAR[GRAMMAR.indexOf(l) + 1];
      const [href, label] = !ok ? [back, 'Đọc lại lý thuyết'] : up ? [`${back}/${up[0]}`, `Làm mức ${up[1]}`] : after ? [`${HOME}/${after.id}`, `Bài sau: ${after.title}`] : [HOME, 'Về danh sách'];
      return finished(`Đúng ${right}/${tasks.length} câu`, ok ? right === tasks.length ? `Mức ${name} không sai câu nào.` : `Bạn đã qua mức ${name}. Câu sai sẽ quay lại trong lượt ôn.` : `Đúng ${PASS} câu là qua. Xem lại lý thuyết rồi làm lại nhé.`, href, label, ok ? link('Về bài học', back, '.btn') : button('Làm lại', () => quiz(l, tier), '.btn'), false, null, ok ? 'gio' : null);
    }
    const t = tasks[i];
    stage({ u: back, name: l.title, guide: `Mức ${name}.`, count: `${i + 1}/${tasks.length}`, tag: `Mức ${name.toLowerCase()}` },
      taskCard(t, ok => { if (!ok || Object.hasOwn(app.state.cards, t.id)) record(t.id, ok); if (ok) right++; i++; step(); }),
      h('div.nut', {}, button('Xem lại lý thuyết', () => sheet(l.title, theory(l)), '.text')));
  };
  step();
}
