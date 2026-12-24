"""Áp phiên âm sửa tay (scripts/phien-am.txt) vào cả bốn nơi: data/tu-dien.txt, data/tu-theo-bac.txt, js/ipa.js, js/nen-tang.js.

Chạy: python3 scripts/sua-phien-am.py [thư mục gốc]. Chạy lại nhiều lần vẫn ra một kết quả. build-dict.py và build-levels.py tự gọi file này ở cuối.
Một từ nhiều cách đọc được ghi: cách đọc~nghĩa;cách đọc~nghĩa
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
words, card, phrase, default = {}, {}, {}, {}
for line in (ROOT / 'scripts/phien-am.txt').read_text('utf8').splitlines():
    if not line or line[0] == '#':
        continue
    if line[0] == '@':
        name, _, pick = line[1:].rpartition('|')
        word, n = pick.split('=')
        (phrase.setdefault(name, {}) if name else default)[word] = int(n)
        continue
    w, i, *n = line.split('|')
    words[w.lower()] = i.split(';')
    if n:
        card[w.lower()] = int(n[0])
weak = {w for w, x in words.items() if any(r.endswith(('~nói nhanh', '~nhấn mạnh', '~trước nguyên âm')) for r in x)}
bare = lambda x: x.split('~')[0]


def fix(name, old):
    """Phiên âm đúng của một từ hoặc cụm."""
    key = name.lower()
    if key in words:
        return ';'.join(words[key])
    parts, sounds = re.split('[ -]', key), old.split(' ')
    if len(parts) > 1 and len(parts) == len(sounds):
        for k, p in enumerate(parts):
            if p in words and p not in weak:            # trong cụm, từ nói nhanh vẫn đọc nhanh
                n = phrase.get(key, {}).get(p, default.get(p, 1))
                sounds[k] = bare(words[p][min(n, len(words[p])) - 1])
    out = ' '.join(sounds)
    if len(parts) == 1 and 'ˈ' not in out and ';' not in out:          # power, giant: hai âm tiết mà nguồn quên dấu nhấn
        out = re.sub('^([^ɑæʌɔəeɪiʊuɜoa]*)(aʊ|aɪ|ɔɪ|eɪ|oʊ|i|u)(?=[əɪɑæ])', r'ˈ\1\2', out)
    return out.replace('hw', 'w') if 'wh' in key else out


def compose(name):
    """Cụm chưa có phiên âm thì ghép từ phiên âm của từng từ. Thiếu một từ thì để trống."""
    each = [sound.get(p, '').split(';') for p in re.split('[ -]', name.lower())]
    return ' '.join(bare(x[1] if p in weak and len(x) > 1 else x[0]) for p, x in zip(re.split('[ -]', name.lower()), each)) if len(each) > 1 and all(x[0] for x in each) else ''


def taught(name, full, n=None):
    """Thẻ học chỉ ghi cách đọc của nghĩa đang dạy."""
    n = n or card.get(name.lower())
    return full.split(';')[n - 1] if n and ';' in full else full


sound, path = {}, ROOT / 'data/tu-dien.txt'
rows = [r.split('\t') for r in path.read_text('utf8').split('\n')]
for r in rows:
    r[1] = fix(r[0], r[1])
    sound.setdefault(r[0].lower(), r[1])
path.write_text('\n'.join('\t'.join(r) for r in rows), 'utf8')

path = ROOT / 'js/ipa.js'
text = path.read_text('utf8')
table = json.loads(re.search(r'IPA = (\{.*?\n\});', text, re.S)[1])
TOPIC = {'update': 1, 'refund': 1}                                   # chủ đề Công nghệ dạy "cập nhật"
table = {w: taught(w, fix(w, i), TOPIC.get(w)) for w, i in table.items()}
fixed = {w: ';'.join(x) for w, x in words.items()}
path.write_text(text.split('export const IPA')[0] + 'export const IPA = ' + json.dumps(table, ensure_ascii=False, indent=1)
                + ';\n/** Bản sửa tay, từ scripts/phien-am.txt. Dùng cho từ người học đã lưu từ trước. */\nexport const FIXED = '
                + json.dumps(fixed, ensure_ascii=False, separators=(',', ':')) + ';\n', 'utf8')

path = ROOT / 'data/tu-theo-bac.txt'
rows = [r.split('\t') for r in path.read_text('utf8').splitlines()]
for r in rows:
    r[2] = taught(r[1], fix(r[1], r[2] or sound.get(r[1].lower(), '') or table.get(r[1], '') or compose(r[1])))
path.write_text('\n'.join('\t'.join(r) for r in rows) + '\n', 'utf8')
path = ROOT / 'js/nen-tang.js'
BASIC = {'live': 1, 'use': 1, 'record': 2, 'content': 1, 'graduate': 2, 'estimate': 2, 'increase': 1}    # dạy nghĩa khác thẻ bậc cao
rows = [r.split('|') for r in path.read_text('utf8').split('\n')]
for r in rows:
    if len(r) == 6 and not r[0].startswith('//'):
        r[1] = taught(r[0], fix(r[0], sound.get(r[0].lower(), '')), BASIC.get(r[0]))
path.write_text('\n'.join('|'.join(r) for r in rows), 'utf8')
print('đã áp', len(words), 'từ và', len(phrase), 'cụm')
