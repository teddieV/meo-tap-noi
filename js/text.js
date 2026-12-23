// So câu nói với câu mẫu. Chỗ trống viết trong {ngoặc nhọn} và không bị chấm.
const NUMBERS = 'zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
const SPOKEN = { gonna: 'going to', wanna: 'want to', gotta: 'got to', cannot: 'can not', "can't": 'can not', "won't": 'will not', "let's": 'let us', ok: 'okay', favourite: 'favorite', apologised: 'apologized' };
const IS = /^(it|that|what|he|she|there|here|who|where|how)'s$/;

export function tokens(text) {
  return text.toLowerCase().replace(/[‘’]/g, "'").replace(/[^\p{L}\p{N}']+/gu, ' ').trim().split(' ')
    .map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean)
    .flatMap(w => {
      if (SPOKEN[w]) return SPOKEN[w].split(' ');
      if (/^\d+$/.test(w) && NUMBERS[+w]) return [NUMBERS[+w]];
      return w.replace(IS, '$1 is').replace(/n't$/, ' not').replace(/'m$/, ' am').replace(/'re$/, ' are')
        .replace(/'ve$/, ' have').replace(/'ll$/, ' will').replace(/'d$/, ' would').split(' ');
    });
}

export const plain = template => template.replace(/[{}]/g, '');

/** Tách câu mẫu thành từng từ, đánh dấu từ nào nằm trong chỗ trống. */
export function parse(template) {
  const words = [];
  let slot = false;
  for (const raw of template.split(/\s+/)) {
    if (raw.includes('{')) slot = true;
    words.push({ text: plain(raw), slot });
    if (raw.includes('}')) slot = false;
  }
  return words;
}

export function compare(template, spoken) {
  const words = parse(template);
  const want = words.flatMap((w, i) => w.slot ? [] : tokens(w.text).map(t => ({ t, i })));
  const got = tokens(spoken);
  // Dãy con chung dài nhất: đúng từ và đúng thứ tự, nói thừa không bị trừ.
  const L = Array.from({ length: want.length + 1 }, () => new Array(got.length + 1).fill(0));
  for (let a = want.length - 1; a >= 0; a--) for (let b = got.length - 1; b >= 0; b--)
    L[a][b] = want[a].t === got[b] ? L[a + 1][b + 1] + 1 : Math.max(L[a + 1][b], L[a][b + 1]);
  const missed = new Set();
  let a = 0, b = 0;
  while (a < want.length) {
    if (b < got.length && want[a].t === got[b]) { a++; b++; }
    else if (b < got.length && L[a][b + 1] >= L[a + 1][b]) b++;
    else missed.add(want[a++].i);
  }
  const score = want.length ? L[0][0] / want.length : 0;
  return { words: words.map((w, i) => ({ ...w, ok: w.slot || !missed.has(i) })), score, pass: score >= 0.8 };
}

/** Mức 1: chữ cái đầu mỗi từ. Mức 2: chỉ từ đầu tiên. Mức 3: không gợi ý. */
export function hint(template, level) {
  const words = plain(template).split(/\s+/);
  if (level === 1) return words.map(w => {
    let seen = false;
    return w.replace(/[\p{L}\p{N}'’]/gu, c => seen ? '_' : (seen = true, c));
  }).join(' ');
  return level === 2 ? words[0] + ' …' : '';
}

export const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/[‘’]/g, "'");

// Các từ thay được cho nhau. Nghĩa trên thẻ phải khớp mẫu bên cạnh thì mới tính, vì close còn là “gần”, pick còn là “hái”.
const SYNONYMS = [['shut close', /đóng/], ['start begin', /bắt đầu/], ['fix repair', /sửa/], ['pick choose select', /chọn/], ['hi hello hey', /chào/],
  ['bye goodbye', /tạm biệt/], ['yeah yes yep', /^(ừ|vâng)/], ['though although', /mặc dù|dù/], ['finish end complete', /kết thúc/], ['throw toss', /ném/], ['later afterwards', /sau đó/]].map(([list, sense]) => [list.split(' '), sense]);
/** Gõ trúng từ đồng nghĩa: câu nhắc để gõ lại. Không phải thì trả ''. */
export function synonymHint(typed, want, w) {
  const a = tokens(typed).join(' '), b = tokens(want).join(' '), base = tokens(w.word).join(' ');
  if (a === b || a === base || !SYNONYMS.some(([list, sense]) => list.includes(a) && list.includes(base) && sense.test(w.vi))) return '';
  return `Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng ${b[0]}${a[0] === b[0] ? ` và có ${want.length} chữ cái` : ''}`;
}
