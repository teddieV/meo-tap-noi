# Vẽ hình cho từ A1, A2, cùng giấy, đèn và máy quay với hình chủ đề.
# Cài: python3.13 -m pip install bpy pillow
# Chạy: python3.13 thiet-ke/hinh-tu-bac/ve.py cup mug glass     không ghi từ nào thì vẽ hết
# Thêm --thu ở đầu để xem nhanh, 16 mẫu, nhanh gấp đôi. Bản cuối thì bỏ --thu.
# Hình ra hinh/tu/<bậc>/<từ>.webp, 320px, nền trong suốt. Từ có dấu cách thì thay bằng gạch nối.
# Vật mới: thêm một hàm vào vat.py, vẽ quanh gốc (0,0) trong khoảng -1.9 tới 1.9, rồi ghi vào TU ở cuối file đó.
# File này đọc nguon/lang-giay.py rồi chèn thêm vật vào VAT lúc chạy, không sửa file gốc.
import os,subprocess,sys,tempfile
DAY=os.path.dirname(os.path.abspath(__file__));GOC=os.path.dirname(os.path.dirname(DAY))
if len(sys.argv)>1 and sys.argv[1]=='--dung':
    # tiến trình con: --dung RỘNG CAO SỐ_MẪU RA.png TỪ
    sys.argv=['lang-giay.py']+sys.argv[2:]
    ma=open(GOC+'/thiet-ke/nguon/lang-giay.py',encoding='utf-8').read();moc='if MODE in VAT:\n    _before='
    assert ma.count(moc)==1,'lang-giay.py đã đổi, xem lại chỗ chèn'
    vat=open(DAY+'/vat.py',encoding='utf-8').read()
    exec(compile(ma.replace(moc,vat+'\nVAT=TU\n'+moc),'lang-giay+vat','exec'),{'__name__':'__main__'});sys.exit()
from PIL import Image
BAC={d[1]:d[0].lower() for d in (l.split('\t') for l in open(GOC+'/data/tu-theo-bac.txt',encoding='utf-8')) if d[0] in('A1','A2')}
tu=sys.argv[1:];MAU='16' if '--thu' in tu else '64';tu=[t for t in tu if t!='--thu']
if not tu:
    ns={};exec(open(DAY+'/vat.py',encoding='utf-8').read(),ns);tu=list(ns['TU'])
for t in tu:
    ra=f"{GOC}/hinh/tu/{BAC[t]}/{t.lower().replace(' ','-')}.webp";os.makedirs(os.path.dirname(ra),exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        p=subprocess.run([sys.executable,__file__,'--dung','640','640',MAU,d+'/a.png',t],capture_output=True,text=True)
        if not os.path.exists(d+'/a.png'):sys.exit(f'{t}: không dựng được\n'+(p.stdout+p.stderr)[-1500:])
        im=Image.open(d+'/a.png').convert('RGBA');b=im.getchannel('A').getbbox()
        if b[0]<3 or b[1]<3 or b[2]>637 or b[3]>637:print(t,'chạm mép khung',b)
        im.resize((320,320),Image.LANCZOS).save(ra,quality=88,method=6)
    print(os.path.relpath(ra,GOC),os.path.getsize(ra))
