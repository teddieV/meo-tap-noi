// Bộ soát câu ví dụ, dùng chung cho test và cho lúc viết.
import { readFileSync } from 'node:fs';
import { leaks } from './lo.js';
import { useLevels, byLevel, wordsOf } from '../js/bac.js';
export const file = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8');
/** Dạng bất quy tắc: chữ trong câu → dạng gốc. */
const IRREGULAR = Object.fromEntries(`made:make bought:buy children:child don't:do didn't:do doesn't:do can't:can won't:will isn't:be aren't:be wasn't:be weren't:be i'm:be it's:it he's:he she's:she they're:they we're:we you're:you i'll:will we'll:will i've:have let's:let that's:that there's:there what's:what where's:where who's:who
went:go gone:go came:come saw:see seen:see took:take taken:take gave:give given:give got:get ate:eat eaten:eat drank:drink drunk:drink ran:run sat:sit stood:stand slept:sleep kept:keep left:leave lost:lose found:find told:tell said:say knew:know known:know thought:think felt:feel heard:hear met:meet paid:pay sold:sell sent:send spent:spend built:build won:win wore:wear worn:wear wrote:write written:write spoke:speak spoken:speak broke:break broken:break chose:choose chosen:choose drove:drive driven:drive flew:fly flown:fly forgot:forget forgotten:forget grew:grow grown:grow rode:ride sang:sing swam:swim taught:teach caught:catch brought:bring fell:fall fallen:fall held:hold hid:hide hidden:hide became:become began:begin begun:begin done:do did:do has:have had:have was:be were:be been:be understood:understand woke:wake threw:throw thrown:throw blew:blow drew:draw drawn:draw lent:lend meant:mean read:read led:lead shook:shake shot:shoot stole:steal stolen:steal stuck:stick bit:bite bitten:bite hung:hang laid:lay lay:lie lying:lie dying:die tying:tie rose:rise risen:rise shone:shine froze:freeze frozen:freeze fought:fight dug:dig fed:feed swept:sweep sank:sink rang:ring struck:strike swore:swear tore:tear torn:tear burnt:burn dealt:deal bent:bend lit:light
men:man women:woman people:person feet:foot teeth:tooth mice:mouse lives:life wives:wife knives:knife leaves:leaf shelves:shelf halves:half wolves:wolf thieves:thief these:this those:that worse:bad worst:bad best:good better:good less:little least:little an:a me:i him:he us:we them:they your:you his:he its:it our:we their:they cannot:can you'll:will he'll:will she'll:will they'll:will it'll:will couldn't:could wouldn't:would shouldn't:should hasn't:have haven't:have hadn't:have we've:have they've:have you've:have we'd:would i'd:would you'd:would he'd:would she'd:would they'd:would`.split(/\s+/).map(x => x.split(':')));
const TAILS = [['s', ''], ['es', ''], ['ies', 'y'], ['ed', ''], ['ed', 'e'], ['ied', 'y'], ['ing', ''], ['ing', 'e'], ['er', ''], ['er', 'e'], ['est', ''], ['est', 'e'], ['ier', 'y'], ['iest', 'y'], ["'s", ''], ["s'", ''], ["s'", 's']];
export const roots = x => { const w = x.toLowerCase().replace(/^(children|men|women|people)'s$/, '$1'), out = [w, IRREGULAR[w]]; for (const [end, back] of TAILS) if (w.endsWith(end) && w.length > end.length + 1) { const stem = w.slice(0, -end.length) + back; out.push(stem); if (/(.)\1$/.test(stem)) out.push(stem.slice(0, -1)); } return out.filter(Boolean); };
/** Đúng từ, hoặc dạng chia. Cụm từ thì chỉ chữ có chia được đổi. */
export const isForm = (text, word) => { const a = text.toLowerCase().split(' '), b = word.toLowerCase().split(' '); return a.length === b.length && a.every((x, i) => roots(x).includes(b[i])); };
/** Số đổi thành # để bắt cả khung kiểu “Ten and three is…”. */
const NUMBER = /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(thir|four|fif|six|seven|eigh|nine)teen|(twen|thir|for|fif|six|seven|eigh|nine)ty|\d+)$/;
const NAMES = new Set('vietnam vietnamese hanoi hue mai nam lan minh london paris japan japanese america american english french france chinese china british york christmas americans asia italy italian mozart europe european england britain africa germany german korea korean spain spanish russia india chi dong tet california singapore lang son ho saigon canada thailand einstein halloween karate zeus greek roman muslims norway muhammad world cup venice jesus egyptian united nations'.split(' '));
/** Giống nhau do ngẫu nhiên: trên/tree, sáng/sing, đừng/during, đang/danger, làn/lane. */
const CHANCE = new Set('tree sing during danger lane'.split(' '));
/** Số chữ ít nhất, nhiều nhất, và bậc cao nhất của các chữ khác trong câu. */
const RULES = { A1: [4, 9, 'A1'], A2: [4, 9, 'A2'], B1: [5, 12, 'A2'], B2: [5, 12, 'B1'], C1: [6, 14, 'B2'], C2: [6, 14, 'B2'] };
let sets = null;
const upTo = level => { sets ??= {}; const order = Object.keys(byLevel).sort(); return sets[level] ??= new Set(order.slice(0, order.indexOf(level) + 1).flatMap(wordsOf).flatMap(w => w.word.toLowerCase().split(/[ -]/))); };
/** Những chữ khó hơn bậc, không tính từ đang học. */
export const tooHard = (en, level) => (en.replace(/’/g, "'").replace(/\{[^}]+\}/g, ' ').match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) ?? []).filter(x => !NAMES.has(x.toLowerCase().replace(/'s$/, '')) && !roots(x).some(r => upTo(level).has(r)));
export const length = en => en.trim().split(/\s+/).length;
/** Các đợt viết: [{ name, rows: [[từ, câu, dịch]] }]. */
export const batches = text => { const out = []; for (const row of text.trim().split('\n')) if (row[0] === '#') out.push({ name: row.slice(2), rows: [] }); else if (row) out.at(-1).rows.push(row.split('|')); return out; };
/** Lỗi trong một đợt, trả về danh sách câu mô tả. */
export function check({ rows }, find) {
  const bad = [], heads = {}, bare = en => en.replace(/[{}]/g, '');
  for (const r of rows) {
    const [word, en = '', out = ''] = r, hide = out[0] === '~', vi = out.replace('~', ''), card = find(word), say = x => bad.push(`${word}: ${x} | ${en}`);
    if (r.length < 3 || r.length > 4 || r[3] === '') { say('dòng thiếu hoặc thừa cột'); continue; } if (!card) { say('không có thẻ này'); continue; }
    const gaps = en.match(/\{[^{}]+\}/g) ?? [], n = length(en), [least, most, limit] = RULES[card.level], hard = tooHard(en, limit), rest = en.replace(/\{[^}]+\}/g, ' ').match(/[A-Za-z']+/g) ?? [];
    if (gaps.length !== 1) say('phải có đúng một chỗ trống'); else if (!isForm(gaps[0].slice(1, -1), word)) say('chỗ trống không phải từ này');
    if (n < least || n > most) say(`${n} chữ`); if (hard.length) say(`khó hơn bậc: ${hard}`); if (rest.some(x => x.toLowerCase() === word.toLowerCase())) say('từ lộ ở chỗ khác trong câu');
    if (!/[.?!]$/.test(en) || !/^[{]?[A-Z0-9]/.test(en)) say('dấu câu hoặc chữ hoa'); if (!/^[\p{Lu}\d].*[.?!]$/u.test(vi)) say('bản dịch thiếu dấu câu hoặc chữ hoa');
    if (!hide && !CHANCE.has(word.toLowerCase()) && leaks(word, vi).length) say('bản dịch lộ đáp án'); for (const s of (r[3] ?? '').split(', ')) if (s === word.toLowerCase()) say('từ đồng nghĩa trùng từ đang học');
    const head = bare(en).toLowerCase().split(' ').slice(0, 3).map(x => NUMBER.test(x) ? '#' : x).join(' '); (heads[head] ??= []).push(word);
  }
  const mine = rows.filter(r => /^\{?(I|My)\b/.test(r[1])).length; if (mine * 3 > rows.length) bad.push(`${mine}/${rows.length} câu bắt đầu bằng I hoặc My`);
  for (const [h, w] of Object.entries(heads)) if (w.length > 3) bad.push(`khung “${h}” lặp ${w.length} lần: ${w}`);
  return bad;
}
export const ready = text => { useLevels(file, text); sets = null; };
