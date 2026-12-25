# Lập danh-sach.md, danh-sach.tsv, tu-file.tsv từ nhom.txt (xếp nhóm) và chung.txt (từ dùng chung hình, từ đầu dòng đặt tên file).
# Chạy: python3 thiet-ke/hinh-tu-bac/lap-bang.py. Từ nào không có trong nhom.txt là CHỮ. bo.txt: từ đã vẽ mà đoán sai, thành CHỮ.
import os
D=os.path.dirname(os.path.abspath(__file__))+'/';G=os.path.dirname(os.path.dirname(os.path.dirname(D)))+'/'
T=[r.split('\t') for r in open(G+'data/tu-theo-bac.txt',encoding='utf-8').read().strip().split('\n')];M={r[1]:r for r in T};g={};loai=[];BAC=['A1','A2','B1','B2','C1','C2'];NH=['VẬT','MÈO DIỄN','SO SÁNH','CHỮ']
for l in open(D+'nhom.txt',encoding='utf-8'):
    l=l.strip()
    if l[:1]=='[':
        c=tuple(l[1:-1].split('|'))
        if c not in loai:loai.append(c)
    elif l:
        for x in l.split(', '):
            assert x in M,('không có từ',x);assert g.get(x,c)==c or c[0]!=g[x][0],('hai loại',x)
            assert x not in g or g[x][0]==c[0],('hai nhóm',x,g[x],c);g[x]=c
bo=[l.strip().split('\t')[0] for l in open(D+'bo.txt',encoding='utf-8') if l.strip() and l[0]!='#'] if os.path.exists(D+'bo.txt') else []
CH=[l.strip().split(', ') for l in open(D+'chung.txt',encoding='utf-8') if l.strip()];goc={b:c[0] for c in CH for b in c[1:]}
for x in bo:
    for b in[x]+[k for k,v in goc.items() if v==x]:g.pop(b,None)
for b,a in goc.items():
    if a in g or b in g:assert a in g and b in g and g[a][0]==g[b][0],('chung khác nhóm',a,b,g.get(a),g.get(b))
N=lambda x:g.get(x,('CHỮ',''))
def tep(x):
    a=goc.get(x,x);return f"hinh/tu/{M[a][0].lower()}/{a.lower().replace(' ','-').replace(chr(39),'')}.webp"
if __name__=='__main__':
    dem=lambda n,b:sum(N(r[1])[0]==n and(b is None or r[0]==b) for r in T)
    o=['# Xếp nhóm từ A1 tới C2 để làm hình','','Lập tự động bằng `lap-bang.py`. Muốn chuyển từ sang nhóm khác thì sửa `nhom.txt` rồi chạy lại.','','| nhóm | '+' | '.join(BAC)+' | cộng | số hình |','|---|'+'--:|'*8]
    for n in NH:o.append(f'| {n} | '+' | '.join(str(dem(n,b)) for b in BAC)+f' | {dem(n,None)} | '+(str(len({tep(r[1]) for r in T if N(r[1])[0]==n})) if n!='CHỮ' else '')+' |')
    o.append('| Cộng | '+' | '.join(str(sum(r[0]==b for r in T)) for b in BAC)+f' | {len(T)} | |');print('\n'.join(o[4:]))
    o+=['',open(D+'luat.md',encoding='utf-8').read().strip()]
    for n in NH[:3]:
        o+=['',f'## {n}: {dem(n,None)} từ']
        for c in loai:
            if c[0]!=n:continue
            o+=['',f'### {c[1]}','']+[f'- {b}: '+', '.join(w) for b in BAC if(w:=[r[1] for r in T if r[0]==b and N(r[1])==c])]
    o+=['',f'## CHỮ: {dem("CHỮ",None)} từ','','Danh sách đủ nằm trong `danh-sach.tsv`.']
    open(D+'danh-sach.md','w',encoding='utf-8').write('\n'.join(o)+'\n')
    open(D+'danh-sach.tsv','w',encoding='utf-8').write(''.join('\t'.join((r[0],r[1],*N(r[1]),r[4]))+'\n' for r in T))
    d=[(r[1],tep(r[1])) for r in T if N(r[1])[0]!='CHỮ'];co=lambda f:os.path.exists(G+f)
    open(D+'tu-file.tsv','w',encoding='utf-8').write('# từ<TAB>file<TAB>đã vẽ chưa. Từ cùng nghĩa trỏ về cùng một file. Dòng "chưa" thì file chưa có, đừng dùng.\n'+''.join(f"{a}\t{f}\t{'có' if co(f) else 'chưa'}\n" for a,f in d))
    F={f for _,f in d};print('hình đã có',sum(map(co,F)),'trên',len(F))
    for f in{os.path.relpath(os.path.join(p,x),G) for p,_,q in os.walk(G+'hinh/tu') for x in q}-F:print('file thừa',f)
