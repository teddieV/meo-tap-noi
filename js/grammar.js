// Luật bắt lỗi người Việt hay mắc. Chỉ giữ luật ít báo nhầm; tests/grammar.test.js chạy chúng trên mọi câu mẫu của app.
const PAST = { go: 'went', eat: 'ate', see: 'saw', buy: 'bought', meet: 'met', come: 'came', take: 'took', get: 'got', make: 'made', do: 'did', feel: 'felt', sleep: 'slept', drink: 'drank', write: 'wrote', speak: 'spoke', find: 'found', lose: 'lost', leave: 'left', tell: 'told', say: 'said', know: 'knew', think: 'thought', give: 'gave', wake: 'woke', run: 'ran', teach: 'taught', spend: 'spent', forget: 'forgot', break: 'broke', drive: 'drove', watch: 'watched', work: 'worked', play: 'played', study: 'studied', cook: 'cooked', visit: 'visited', stay: 'stayed', walk: 'walked', call: 'called', talk: 'talked', finish: 'finished', start: 'started', want: 'wanted', like: 'liked' };
const BACK = { ...Object.fromEntries(Object.entries(PAST).map(([a, b]) => [b, a])), gone: 'go', done: 'do', seen: 'see', eaten: 'eat', written: 'write', had: 'have' };
const VERBS = [...Object.keys(PAST), 'need', 'love', 'live', 'learn', 'help', 'try', 'use', 'look', 'open', 'depend', 'enjoy', 'hate', 'swim', 'sing', 'travel', 'move', 'ask', 'buy', 'sell', 'wear', 'join', 'change', 'pay', 'sit'];
const s3 = v => v === 'go' || v === 'do' ? v + 'es' : v === 'have' ? 'has' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : /(s|sh|ch|x|z)$/.test(v) ? v + 'es' : v + 's';
const ing = v => /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^e]e$/.test(v) ? v.slice(0, -1) + 'ing' : /^(get|run|sit|swim|begin|plan|stop|shop)$/.test(v) ? v + v.at(-1) + 'ing' : v + 'ing';
const BACK3 = Object.fromEntries(VERBS.map(v => [s3(v), v]));
const any = list => [...new Set(list)].sort((a, b) => b.length - a.length).join('|');
const V = any(VERBS), PLURAL = { friend: 'friends', brother: 'brothers', sister: 'sisters', year: 'years', month: 'months', week: 'weeks', day: 'days', hour: 'hours', minute: 'minutes', child: 'children', person: 'people', student: 'students', book: 'books', cat: 'cats', dog: 'dogs', time: 'times', thing: 'things', language: 'languages', car: 'cars', house: 'houses', job: 'jobs', word: 'words', problem: 'problems', question: 'questions' };
const COUNT = 'two|three|four|five|six|seven|eight|nine|ten|many|several|a few|[2-9]|[1-9]\\d+';
const R = (re, fix, why) => ({ re: new RegExp(re.source, 'gi'), fix, why });
const RULES = [
  R(/\b(he|she|it)\s+don't\b/, m => `${m[1]} doesn't`, 'He, she, it đi với doesn’t.'),
  R(/\b(I|we|they|you)\s+doesn't\b/, m => `${m[1]} don't`, 'I, you, we, they đi với don’t.'),
  R(new RegExp(`(?<!\\b(?:does|did|do|will|can|would|should|could|may|might|must|shall|let|make|makes|made|help|helps|helped|see|saw|hear|heard|watch|watched|have|had|suggest|suggested|that|to|and|or|if) )\\b(he|she|it)\\s+(${V})\\b(?!')`), m => `${m[1]} ${s3(m[2].toLowerCase())}`, 'Hiện tại đơn với he, she, it: động từ thêm -s. Nếu là chuyện đã qua thì dùng quá khứ.'),
  R(new RegExp(`\\b(I|we|they|you|he|she|it|who)\\s+very\\s+(like|love|want|enjoy|hate|need|miss)(s|es)?\\b`), m => `${m[1]} really ${m[2]}${m[3] ?? ''}`, '“Rất” đứng trước động từ là really, không phải very.'),
  R(/\b(?:although|though)\b([^.!?;]*?),?\s+but\b/, m => m[0].replace(/,?\s+but$/i, ','), 'Đã có although thì bỏ but. Tiếng Anh chỉ dùng một trong hai.'),
  R(/(?:^|(?<=[.!?]\s))because\b([^.!?;]*?),\s+so\b(?! that)/, m => m[0].replace(/\s+so$/i, ''), 'Đã có because thì bỏ so. Tiếng Anh chỉ dùng một trong hai.'),
  R(/\b(look(?:s|ed|ing)? forward to)\s+(meet|see|hear|go|join|learn|get|read|start|be|have|receive|come)\b/, m => `${m[1]} ${ing(m[2].toLowerCase())}`, 'Sau look forward to là V-ing.'),
  R(new RegExp(`\\b(enjoy|enjoys|enjoyed|finish|finished|avoid|avoids|keep|keeps|kept)\\s+to\\s+(${V})\\b`), m => `${m[1]} ${ing(m[2].toLowerCase())}`, 'Sau động từ này là V-ing, không dùng to.'),
  R(/(?:^|(?<=[.!?]\s))if\s+(I|you|we|they|he|she|it)\s+(?:will|won't)\b/, m => `If ${m[1]} …`, 'Vế if nói về tương lai vẫn dùng hiện tại đơn, không dùng will: If I see him, I will…'),
  R(/\b(suggest(?:s|ed)?)\s+(me|him|her|us|them)\s+to\b/, m => `${m[1]} that ${{ me: 'I', him: 'he', her: 'she', us: 'we', them: 'they' }[m[2].toLowerCase()]}`, 'Suggest không đi với “ai + to”. Nói suggest that I go, hoặc suggest going.'),
  R(/\b(everyone|everybody|someone|somebody|nobody|no one|anyone|everything|something|nothing)\s+(are|were)\b/, m => `${m[1]} ${m[2].toLowerCase() === 'are' ? 'is' : 'was'}`, 'Everyone, someone, nobody… đi với động từ số ít.'),
  R(new RegExp(`\\bthere\\s+(is|was)\\s+(${COUNT})\\b`), m => `there ${m[1].toLowerCase() === 'is' ? 'are' : 'were'} ${m[2]}`, 'Nhiều hơn một thì dùng there are, there were.'),
  R(new RegExp(`\\b(${COUNT})\\s+(${any(Object.keys(PLURAL))})(?=[.,!?;]|$|\\s+(?:and|or|ago|in|on|at|but|who|that|because|every|a|per|with|for|to)\\b)`), m => `${m[1]} ${PLURAL[m[2].toLowerCase()]}`, 'Từ hai trở lên thì danh từ phải ở số nhiều.'),
  R(new RegExp(`\\b(yesterday|last (?:night|week|month|year)|(?:days?|weeks?|months?|years?) ago),?\\s+(I|we|they|you|he|she)\\s+(${any(Object.keys(PAST))})\\b`), m => `${m[1]} ${m[2]} ${PAST[m[3].toLowerCase()]}`, 'Chuyện đã xong trong quá khứ thì dùng quá khứ đơn.'),
  R(new RegExp(`(?:^|(?<=[.!?]\\s))(I|we|they|he|she)\\s+(${any(Object.keys(PAST))})\\b(?=[^.!?,]*\\b(?:yesterday|last (?:night|week|month|year))\\b)(?![^.!?]*\\b(?:since|because|that|what|who|how|if|when|about)\\b)`), m => `${m[1]} ${PAST[m[2].toLowerCase()]}`, 'Có yesterday, last week… thì dùng quá khứ đơn.'),
  R(/\b(I|we|they|you)\s+(work|live|study|know|learn)\b(?=[^.!?]*\bsince\s+(?:\d{4}|last|I was|yesterday|monday|january))/, m => `${m[1]} have ${{ know: 'known', study: 'studied' }[m[2].toLowerCase()] ?? m[2].toLowerCase().replace(/e?$/, 'ed')}`, 'Việc bắt đầu trong quá khứ và còn tiếp tục: dùng have + V3 với since.'),
  R(/\b(good|bad)\s+in\s+(english|math|maths|cooking|singing|drawing|sports?|speaking|writing|listening|reading)\b/, m => `${m[1]} at ${m[2]}`, 'Giỏi hay kém môn gì thì dùng at.'),
  R(/\b(?:am|is|are|'m|'re)\s+(agree|disagree)\b/, m => ` ${m[1]}`.trim(), 'Agree đã là động từ, không cần am, is, are.'),
  R(/\bmore\s+(taller|bigger|better|smaller|cheaper|older|younger|easier|faster|stronger|happier|worse|longer|shorter|higher|hotter|colder)\b/, m => m[1], 'Đã có -er thì bỏ more.'),
  R(new RegExp(`\\b(didn't|did not)\\s+(${any(Object.keys(BACK))})\\b`), m => `${m[1]} ${BACK[m[2].toLowerCase()]}`, 'Sau didn’t là động từ nguyên mẫu.'),
  R(new RegExp(`\\b(can|can't|could|couldn't|will|won't|would|should|shouldn't|must|might)\\s+(${any(Object.keys(BACK3))})\\b`), m => `${m[1]} ${BACK3[m[2].toLowerCase()]}`, 'Sau can, will, should… là động từ nguyên mẫu, không thêm -s.'),
  R(new RegExp(`\\b(want|wants|wanted|need|needs|needed|decide|decided|hope|hopes|plan|plans)\\s+(${any(VERBS.filter(v => !/^(help|work|change|love|play|call|talk|drink|break|run|look|use|visit|walk|start|sleep|need|study|cost|travel|move|open|think|do)$/.test(v)))})\\b`), m => `${m[1]} to ${m[2]}`, 'Giữa hai động từ này cần có to.'),
  R(/\ba\s+(apple|engineer|egg|email|idea|office|hour|old|important|interesting|easy|expensive|exam|answer|orange|umbrella|animal|artist|actor|accountant|employee|interview|opportunity|empty|excellent|honest|english|awful|amazing|apartment|airport|ice)\b/, m => `an ${m[1]}`, 'Trước âm nguyên âm dùng an.'),
  R(/\ban\s+(university|uniform|useful|european|one|unit|user|usual|job|book|car|friend|new|big|good)\b/, m => `a ${m[1]}`, 'Từ này bắt đầu bằng âm phụ âm nên dùng a.'),
  R(/\b(discuss(?:es|ed|ing)?)\s+about\b/, m => m[1], 'Discuss đi thẳng với điều được bàn, không cần about.'),
  R(/\b(marr(?:y|ies|ied))\s+with\b/, m => m[1], 'Marry đi thẳng với người, không cần with.'),
  R(/\b(explain(?:s|ed)?)\s+(me|him|us|them)\b/, m => `${m[1]} to ${m[2]}`, 'Nói explain (điều gì) to (ai).'),
  R(/\b(depend(?:s|ed|ing)?)\s+(?:of|in)\b/, m => `${m[1]} on`, 'Depend đi với on.'),
  R(/\b(am|is|are|was|were|'m|'re|very|really|so)\s+interesting\s+in\b/, m => `${m[1]} interested in`, 'Người thấy thích thú là interested. Interesting tả đồ vật, sự việc.'),
  R(/\b(I am|I'm|we are|we're|they are|they're)\s+(boring|exciting|tiring|confusing)\b/, m => `${m[1]} ${m[2].slice(0, -3)}ed`, 'Tả cảm giác của người thì dùng -ed: bored, excited, tired.'),
  R(/\bin\s+((?:mon|tues|wednes|thurs|fri|satur|sun)days?)\b/, m => `on ${m[1]}`, 'Trước thứ trong tuần dùng on.'),
  R(/\b(go|goes|went|going|come|came|get|got)\s+to\s+home\b/, m => `${m[1]} home`, 'Nói go home, không có to.'),
  R(/\b(listen|listens|listened|listening)\s+(music|songs?|the radio|podcasts?|me|him|her|them)\b/, m => `${m[1]} to ${m[2]}`, 'Listen luôn có to trước thứ được nghe.'),
  R(/\b(wait|waits|waited|waiting)\s+(me|him|us|them|you)\b/, m => `${m[1]} for ${m[2]}`, 'Wait cần for trước người được đợi.'),
  R(/\b(information|advice|furniture|homework|equipment|knowledge|luggage)s\b/, m => m[1], 'Từ này không đếm được nên không thêm -s.'),
  R(/\bpeople\s+(is|was|has)\b/, m => `people ${{ is: 'are', was: 'were', has: 'have' }[m[1].toLowerCase()]}`, 'People là số nhiều.'),
];
/** Trả danh sách { start, end, text, fix, why } theo thứ tự trong bài, không chồng nhau. */
export function check(source) {
  const text = source.replace(/[‘’]/g, "'"), found = [];
  for (const { re, fix, why } of RULES) for (const m of text.matchAll(re)) found.push({ start: m.index, end: m.index + m[0].length, text: m[0], fix: /^\p{Lu}/u.test(m[0]) ? fix(m).replace(/^./, c => c.toUpperCase()) : fix(m), why });
  for (const m of text.matchAll(/(?<![\p{L}\p{N}'.-])i(?=\s|'m\b|'ve\b|'ll\b|'d\b)/gu)) found.push({ start: m.index, end: m.index + 1, text: 'i', fix: 'I', why: 'I (tôi) luôn viết hoa.' });
  return apart(found);
}
/** Bỏ các mục đè lên nhau, giữ mục đứng trước trong danh sách nếu cùng chỗ. */
export function apart(found) {
  const out = [];
  for (const f of found) if (!out.some(o => f.start < o.end && o.start < f.end)) out.push(f);
  return out.sort((a, b) => a.start - b.start);
}

/* ---------- Harper: bộ soát lỗi mã nguồn mở, chạy trên máy ---------- */
const KIND = { Spelling: 'Có thể sai chính tả.', Typo: 'Có thể gõ nhầm.', Agreement: 'Hai từ này chưa hợp nhau về số hoặc ngôi.', Capitalization: 'Kiểm tra lại chữ hoa.', Punctuation: 'Kiểm tra lại dấu câu.', Repetition: 'Từ này bị lặp.', Redundancy: 'Thừa từ.', Usage: 'Cách dùng từ chưa đúng.', Grammar: 'Ngữ pháp chưa đúng.', BoundaryError: 'Kiểm tra lại chỗ tách hoặc viết liền.', Eggcorn: 'Dễ nhầm với một cụm nghe giống.', Malapropism: 'Có thể nhầm với từ khác.', Nonstandard: 'Cách viết không chuẩn.' };
let worker = null, jobs = 0;
/** Lần đầu tải khoảng 8 MB. Văn bản không rời khỏi máy. */
export function harper(text) {
  worker ??= new Worker(new URL('./harper-worker.js', import.meta.url), { type: 'module' });
  const id = ++jobs, w = worker;
  return new Promise((resolve, reject) => {
    const stop = () => { clearTimeout(timer); w.removeEventListener('message', got); w.removeEventListener('error', fail); };
    const fail = () => { stop(); w.terminate(); if (worker === w) worker = null; reject(new Error('Harper không chạy')); };
    const got = ({ data }) => { if (data.id !== id) return; if (data.error) return fail(); stop(); resolve(data.lints.filter(l => Object.hasOwn(KIND, l.kind) && !(l.kind === 'Spelling' && /^\p{Lu}/u.test(l.text))).map(l => ({ ...l, why: KIND[l.kind] }))); };
    const timer = setTimeout(fail, 180000);
    w.addEventListener('message', got); w.addEventListener('error', fail);
    w.postMessage({ id, text });
  });
}
