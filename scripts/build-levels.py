"""Tạo data/tu-theo-bac.txt: từ vựng xếp theo sáu bậc A1–C2.

Cách chạy:
  python scripts/build-levels.py <thư mục olp-en-cefrj>

Bậc của từ lấy từ CEFR-J (A1–B2) và Octanove (C1–C2), nghĩa tiếng Việt lấy từ
scripts/bac/*.txt và scripts/nghia-thuong-gap.txt (tự soạn). Từ nào chưa có nghĩa
tự soạn thì bỏ, không lấy nghĩa máy móc trong từ điển.
Mỗi dòng: bậc TAB từ TAB phiên âm TAB loại từ TAB nghĩa, có ghi chú thì thêm TAB ghi chú
"""
import csv
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POS = {'noun': 'n', 'verb': 'v', 'adjective': 'a', 'adverb': 'r', 'preposition': 'p',
       'conjunction': 'c', 'pronoun': 'o', 'determiner': 'o', 'interjection': 'i',
       'number': 'm', 'modal auxiliary': 'v', 'infinitive-to': 'p'}

src = Path(sys.argv[1])
rows = []
for name in ('cefrj-vocabulary-profile-1.5.csv', 'octanove-vocabulary-profile-c1c2-1.0.csv'):
    with open(src / name, encoding='utf8') as f:
        rows += list(csv.DictReader(f))

common = defaultdict(dict)
for line in (ROOT / 'scripts/nghia-thuong-gap.txt').read_text('utf8').splitlines():
    if line.strip():
        w, p, vi = line.strip().split(' ', 2)
        common[w.lower()].setdefault(p, vi)

ipa = {}
for line in (ROOT / 'data/tu-dien.txt').read_text('utf8').splitlines():
    w, i, _ = line.split('\t')
    ipa.setdefault(w.lower(), i)

own = {}
for lv in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2'):
    for item in (ROOT / f'scripts/bac/{lv}.txt').read_text('utf8').strip().split('|'):
        w, vi = item.split('=', 1)
        own[(lv, w.lower())] = vi

fix = {}
for line in (ROOT / 'scripts/bac/sua.txt').read_text('utf8').splitlines():
    if line and not line.startswith('#'):
        w, p = line.split('|')
        fix[w.lower()] = (w, p)

# Các bộ đang dùng được giữ nguyên bậc và thứ tự: file hiện có là bản gốc, script chỉ cập nhật nghĩa.
path = ROOT / 'data/tu-theo-bac.txt'
kept = [l.split('\t')[:2] for l in path.read_text('utf8').splitlines()]
entries = defaultdict(list)                       # mọi dòng của một từ, không chỉ dòng đầu
for r in rows:
    word, pos = r['headword'].split('/')[0].strip(), POS.get(r['pos'], '-')
    pos = {'be-verb': 'v', 'have-verb': 'v', 'do-verb': 'v'}.get(r['pos'], pos)
    entries[word.lower()].append((r['CEFR'], pos, word))


def meaning(key, level):
    """Nghĩa của từ ở một bậc: bản soạn cho bậc đó, rồi tới nghĩa chung của từng loại từ có ở bậc đó."""
    here = [(p, w) for lv, p, w in entries[key] if lv == level]
    if (level, key) in own:
        return own[level, key], here[0][0], here[0][1]
    return next(((common[key][p], p, w) for p, w in here if p in common.get(key, {})), None)


lines, used, count = [], set(), defaultdict(int)
for lv, w in kept:
    key = w.lower()
    vi, pos, word = meaning(key, lv)
    used.add((lv, key))
    count[lv] += 1
    name, p = fix.get(key, (word, pos))
    vi, _, note = vi.partition('~')                # ghi chú chỉ hiện sau khi trả lời
    lines.append('\t'.join((lv, name, ipa.get(key, ''), p, vi) + ((note,) if note else ())))
path.write_text('\n'.join(lines) + '\n', 'utf8')
print(dict(count), 'tổng', len(lines))
print('không có phiên âm:', sum(1 for l in lines if not l.split('\t')[2]))

# Từ có dòng A1 trong nguồn mà app chưa dạy ở A1. Từ mới thì thêm vào js/nen-tang.js, không chen vào bộ cũ.
base = {l.split('|')[0].lower() for l in (ROOT / 'js/nen-tang.js').read_text('utf8').splitlines() if l.count('|') == 5 and l[:2] != '//'}
base |= {l.split('|')[0][5:] for l in (ROOT / 'js/nen-tang.js').read_text('utf8').splitlines() if l.startswith('=bac-')}
level = {w.lower(): lv for lv, w in kept}
a1 = [k for k, e in entries.items() if any(lv == 'A1' for lv, _, _ in e) and k not in base and level.get(k) != 'A1']
print('có dòng A1 nhưng đang ở bậc cao hơn:', sum(k in level for k in a1), '|', ', '.join(f'{k} {level[k]}' for k in sorted(a1) if k in level))
print('có dòng A1 nhưng chưa có thẻ:', ', '.join(sorted(k for k in a1 if k not in level)))
left = [k for k in own if k not in used]
if left:
    print('nghĩa soạn mà không khớp:', left)
subprocess.run([sys.executable, str(ROOT / 'scripts/sua-phien-am.py')], check=True)
