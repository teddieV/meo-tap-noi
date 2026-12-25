# Nhờ agent chưa biết đáp án nhìn hình và đoán từ. Chạy: python3 thiet-ke/hinh-tu-bac/doan.py từ từ...   (từ có dấu cách thì để trong nháy)
# Mỗi nhóm 8 hình một phiên claude riêng, chạy trong thư mục tạm, tên file chỉ có số, không biết tên dự án hay danh sách từ.
import importlib.util,json,os,random,re,subprocess,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));G=os.path.dirname(os.path.dirname(D))
sp=importlib.util.spec_from_file_location('b',D+'/lap-bang.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
tu=sys.argv[1:];random.shuffle(tu);n=max(1,-(-len(tu)//8));nhom=[tu[i::n] for i in range(n)]
HOI='''Look at the picture files 01.png to %02d.png in the current directory with the Read tool. Do not open anything else. They are picture flashcards for English learners. Each picture stands for one English word or short term (%s, from beginner to advanced). Judge each picture on its own. For each, give the ONE answer you think is intended, and up to two other possible answers, and in a few words anything in the drawing that looks wrong or misleading (or ""). Be honest. Reply with only JSON: [{"n":1,"answer":"...","other":["..."],"problem":"..."}, ...]'''
# nhóm VẬT toàn danh từ. Mèo diễn và so sánh có động từ, tính từ, giới từ, hỏi danh từ thì đoán lệch ngay từ câu hỏi
LOAI='any noun' if all(b.N(t)[0]=='VẬT' for t in tu) else 'it can be a noun, verb, adjective or preposition'
def chay(ts):
    with tempfile.TemporaryDirectory(prefix='cards') as d:
        for i,t in enumerate(ts,1):
            a=Image.open(G+'/'+b.tep(t)).convert('RGBA');K=Image.new('RGB',(340,340),'#FBF5E6');K.paste(a,(10,10),a);K.save(f'{d}/{i:02d}.png')
        for _ in range(2):
            r=subprocess.run(['claude','-p',HOI%(len(ts),LOAI),'--allowedTools','Read','--strict-mcp-config'],cwd=d,stdin=subprocess.DEVNULL,capture_output=True,text=True).stdout
            m=re.search(r'\[\s*\{.*\}\s*\]',r,re.S)
            if m:
                try:return [(ts[x['n']-1],x) for x in json.loads(m[0])]
                except Exception:pass
        return [(t,{'answer':'?','other':[],'problem':'không có trả lời: '+r[-200:]}) for t in ts]
ANH={'theatre':'theater','grey':'gray','jewellery':'jewelry','yoghurt':'yogurt','tyre':'tire','omelette':'omelet','storey':'story','makeup':'make up'}  # cách viết Anh-Anh
import unicodedata
ch=lambda x:' '.join(ANH.get(w,w) for w in re.sub(r'[^a-z ]','',unicodedata.normalize('NFD',x.lower()).replace('-',' ')).split())
CG={}
for l in open(D+'/cach-goi.txt',encoding='utf-8'):
    if l.strip() and l[0]!='#':k,v=l.strip().split(' = ');CG[k]=v.split(', ')  # cách gọi khác vẫn tính đúng
def dung(t,a):
    ds=[x for x in b.M if b.goc.get(x,x)==b.goc.get(t,t)]+CG.get(t,[])
    for x in ds:
        x,a=ch(x),ch(a)
        if a==x or a==x+'s' or a==x+'es' or a+'s'==x or a.endswith(' '+x) or a.endswith(' '+x+'s') or len(x)>3 and a.endswith(x):  # campfire tính là fire, smartphone tính là phone
           return True
    return False
with ThreadPoolExecutor(5) as ex:kq=[y for z in ex.map(chay,nhom) for y in z]
sai=[(t,x) for t,x in kq if not dung(t,x['answer'])]
for t,x in kq:
    if (t,x) in sai or x['problem']:print('SAI ' if (t,x) in sai else 'đúng',t,'<-',x['answer'],x['other'],'|',x['problem'])
print(f'đúng {len(kq)-len(sai)}/{len(kq)}; sai: '+', '.join(f"{t} (đoán {x['answer']})" for t,x in sai))
