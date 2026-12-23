"""Tạo data/tu-theo-bac.txt: từ vựng xếp theo sáu bậc A1–C2.

Cách chạy:
  python scripts/build-levels.py <thư mục olp-en-cefrj>

Bậc của từ lấy từ CEFR-J (A1–B2) và Octanove (C1–C2), nghĩa tiếng Việt lấy từ
scripts/bac/*.txt và scripts/nghia-thuong-gap.txt (tự soạn). Từ nào chưa có nghĩa
tự soạn thì bỏ, không lấy nghĩa máy móc trong từ điển.
Mỗi dòng: bậc TAB từ TAB phiên âm TAB loại từ TAB nghĩa
"""
import csv
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

from wordfreq import zipf_frequency

ROOT = Path(__file__).resolve().parent.parent
POS = {'noun': 'n', 'verb': 'v', 'adjective': 'a', 'adverb': 'r', 'preposition': 'p',
       'conjunction': 'c', 'pronoun': 'o', 'determiner': 'o', 'interjection': 'i',
       'number': 'm', 'modal auxiliary': 'v', 'infinitive-to': 'p'}
SKIP = {'been', 'done', 'did', 'does', 'had', 'has', 'am', 'are', 'is', 'was', 'were', "'m", "'re", "'s"}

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

out, seen, used = defaultdict(list), set(), set()
for r in rows:
    word = r['headword'].split('/')[0].strip()
    key, lv, pos = word.lower(), r['CEFR'], POS.get(r['pos'], '-')
    if key in seen or key in SKIP:
        continue  # mỗi từ chỉ nằm ở bậc thấp nhất của nó
    seen.add(key)
    vi = own.get((lv, key))
    if vi:
        used.add((lv, key))
    else:
        vi = common.get(key, {}).get(pos)
    if vi:
        name, p = fix.get(key, (word, pos))
        out[lv].append((name, ipa.get(key, ''), p, vi))

lines = []
for lv in sorted(out):
    # từ hay gặp học trước
    for w, i, p, vi in sorted(out[lv], key=lambda x: (-zipf_frequency(x[0], 'en'), x[0].lower())):
        lines.append('\t'.join((lv, w, i, p, vi)))
(ROOT / 'data/tu-theo-bac.txt').write_text('\n'.join(lines) + '\n', 'utf8')
print({k: len(v) for k, v in sorted(out.items())}, 'tổng', len(lines))
print('không có phiên âm:', sum(1 for l in lines if not l.split('\t')[2]))
left = [k for k in own if k not in used]
if left:
    print('nghĩa soạn mà không khớp:', left)
subprocess.run([sys.executable, str(ROOT / 'scripts/sua-phien-am.py')], check=True)
