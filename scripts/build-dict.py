"""Rút gọn từ điển Anh-Việt mở thành data/tu-dien.txt và tạo js/ipa.js cho từ có sẵn trong app.

Nguồn: github.com/skypediacode/english-vietnamese-dictionary (CC BY-SA 4.0) và github.com/open-dict-data/ipa-dict (MIT).
Chạy: pip install wordfreq; python3 scripts/build-dict.py <dictionary_en_vi.db> <en_US.txt>
Mỗi dòng: từ TAB phiên âm TAB loại~nghĩa|loại~nghĩa. Bỏ câu ví dụ của nguồn vì phần lớn do máy sinh, nhiều câu không tự nhiên.
Nghĩa trong scripts/nghia-thuong-gap.txt do app tự soạn và luôn đứng đầu, vì nguồn hay xếp nghĩa cổ lên trước.
"""
import difflib, json, re, sqlite3, subprocess, sys
from collections import defaultdict
from wordfreq import zipf_frequency as freq

POS = {'N': 'n', 'noun': 'n', 'n': 'n', 'V': 'v', 'verb': 'v', 'A': 'a', 'adj': 'a', 'D': 'r', 'adv': 'r', 'E': 'p', 'C': 'c', 'P': 'o', 'pron': 'o', 'O': 'i', 'M': 'm', 'idiom': 'd'}
SKIP = re.compile(r'từ cổ|nghĩa cổ|từ hiếm|\(cổ\)|tục tĩu|thô tục|Ê-cốt|quá khứ|số nhiều của|phân từ|ngôi thứ|so sánh (hơn|nhất) của', re.I)
SAFE = re.compile(r"^[A-Za-z][A-Za-z' -]*$")
db = sqlite3.connect(sys.argv[1])

own = defaultdict(list)
for w, x in db.execute('select word, ipa from words join pronunciations on word_id = words.id'): own[w].append(x.strip('/').split('/')[0].strip())
VOWEL = 'aɑæeəɪiɔoʊuʌɜ'
def tidy(x):
    for a, b in (('ɹ', 'r'), ('ɫ', 'l'), ('ɝ', 'ɜr'), ('ɚ', 'ər'), ('ɡ', 'g'), ('ɛ', 'e'), ('ˌ', '')): x = x.replace(a, b)
    out, stressed = '', False
    for i, c in enumerate(x):
        if c == 'ˈ': stressed = True
        elif c in VOWEL:
            if stressed and c == 'ə': c = 'ʌ'                               # âm nhấn: run là rʌn
            if not stressed and c == 'ɜ': c = 'ə'                           # âm không nhấn: neighbor là neɪbər
            stressed = False
        out += c
    return out if len(re.findall(f'[{VOWEL}]+', out)) > 1 else out.replace('ˈ', '')
us = {}
for row in open(sys.argv[2], encoding='utf8'):
    w, x = row.rstrip('\n').split('\t')
    options = [tidy(o.strip('/')) for o in x.split(', ')]
    near = own.get(w, [''])[0]
    us[w] = max(options, key=lambda o: difflib.SequenceMatcher(None, o, near).ratio()) if near else options[0]
us.update({'a': 'ə', 'the': 'ðə', 'to': 'tə', 'of': 'əv', 'and': 'ənd', 'for': 'fər', 'in': 'ɪn', 'on': 'ɑn', 'live': 'lɪv'})
def ipa(word):
    parts = [us.get(x.lower()) for x in re.split('[ -]', word)]
    if all(parts): return ' '.join(parts)
    return own[word][0] if ' ' not in word and own.get(word) else ''

def text(s):
    s = re.sub(r'\s+', ' ', re.sub(r'<[^>]*>', '', s or '').replace('<', '').replace('>', '')).replace('~', '-').replace('|', '/').strip()
    s = re.sub(r'\s*\(?\.\.\.\s*\)', '...)', s)
    if s.count('(') < s.count(')'): s = re.sub(r'^[^()]*\)\s*', '', s)      # "Số nhiều) (thương nghiệp)..."
    s = re.sub(r'^(\([^)]*\)[;,]?\s*)+(?=\S)', '', s)                       # bỏ nhãn chuyên ngành đứng đầu
    return s.strip(' ;,.')

senses, common = defaultdict(list), {}
for row in open('scripts/nghia-thuong-gap.txt', encoding='utf8'):
    w, p, vi = row.strip().split(' ', 2); common.setdefault(w, []).append((p.strip('-'), vi))
for w, p, vi in db.execute('select word, pos, definition from words join word_definitions x on x.word_id = words.id join definitions d on d.id = x.definition_id order by x.id'):
    if SAFE.match(w) and len(w) <= 40 and vi and not SKIP.search(vi):
        vi = text(vi)
        if 1 < len(vi) <= 110: senses[w].append((POS.get(p, ''), vi[0].lower() + vi[1:] if vi[1:2].islower() or vi[1:2] == ' ' else vi))

rows = []
PROPER = 'english french german japanese chinese spanish russian american british indian european australian canada japan india america britain'.split()
for w in PROPER:
    big = w.capitalize()
    senses[big] += senses.pop(w, [])
    if w in common: common[big] = common.pop(w)
for w in list(common):
    big = w[0].upper() + w[1:]
    if w.islower() and w not in senses and big in senses: common[big] = common.pop(w)
for w in senses.keys() | common.keys():
    all_ = senses[w]
    if (min(freq(x, 'en') for x in w.split()) < 4.1) if ' ' in w else (freq(w, 'en') < 2.8): continue
    groups = defaultdict(list)
    for s in all_:
        if s[1].lower() not in {x[1].lower() for g in groups.values() for x in g}: groups[s[0]].append(s)
    # Loại từ có nhiều nghĩa nhất thường là loại hay gặp nhất, nên đứng trước.
    keep = [s for g in sorted(groups.values(), key=len, reverse=True) for s in g[:6]][:9]
    first = common.get(w, [])
    keep = first + [s for s in keep if s[1].lower() not in {x[1].lower() for x in first}][:4 if first else 9]
    if not keep: continue
    rows.append('\t'.join([w, ipa(w), '|'.join('~'.join(s) for s in keep)]))
rows.sort(key=lambda r: r.split('\t')[0].lower())
open('data/tu-dien.txt', 'w', encoding='utf8').write('\n'.join(rows))

words = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import{WORDS}from'./js/course.js';import{TOPIC_WORDS}from'./js/vocab.js';console.log(JSON.stringify(Object.values({...WORDS,...TOPIC_WORDS}).map(w=>w.word)))"]))
table = {w: ipa(w) for w in words}
print(len(rows), 'mục; thiếu phiên âm:', [w for w, i in table.items() if not i], sum(not r.split('\t')[1] for r in rows))
open('js/ipa.js', 'w', encoding='utf8').write('// Tạo bởi scripts/build-dict.py, đừng sửa tay. Phiên âm giọng Mỹ từ ipa-dict (MIT).\nexport const IPA = ' + json.dumps(table, ensure_ascii=False, indent=1) + ';\n')
subprocess.run([sys.executable, 'scripts/sua-phien-am.py'], check=True)  # áp phiên âm sửa tay
