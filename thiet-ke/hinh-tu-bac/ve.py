# Vẽ hình cho từ theo bậc, cùng giấy, đèn và máy quay với hình chủ đề.
# Cài: python3.13 -m pip install bpy pillow
# Chạy: python3.13 thiet-ke/hinh-tu-bac/ve.py cup mug glass     không ghi từ nào thì vẽ mọi từ chưa có hình
# Thêm --thu ở đầu để xem nhanh: khung 320, 16 mẫu. Bản cuối thì bỏ --thu.
# Hình ra hinh/tu/<bậc>/<từ>.webp, 320px, nền trong suốt. Tên file lấy từ lap-bang.py.
# Vật mới: thêm hàm có @ve('từ') vào một file vat-*.py, vẽ quanh gốc (0,0) trong khoảng -1.9 tới 1.9.
# File này đọc nguon/lang-giay.py rồi chèn thêm vật vào VAT lúc chạy, không sửa file gốc.
import glob,importlib.util,os,subprocess,sys,tempfile
DAY=os.path.dirname(os.path.abspath(__file__));GOC=os.path.dirname(os.path.dirname(DAY))
VATS='\n'.join(open(f,encoding='utf-8').read() for f in [DAY+'/vat.py']+sorted(glob.glob(DAY+'/vat-*.py')))
if len(sys.argv)>1 and sys.argv[1]=='--dung':
    # tiến trình con: --dung CỠ SỐ_MẪU THƯ_MỤC từ từ...   mỗi từ một file <số thứ tự>.png
    co,mau,ra,*tu=sys.argv[2:]
    ma=open(GOC+'/thiet-ke/nguon/lang-giay.py',encoding='utf-8').read();moc='if MODE in VAT:\n    _before='
    assert ma.count(moc)==1,'lang-giay.py đã đổi, xem lại chỗ chèn'
    ma=compile(ma.replace(moc,VATS+'\nVAT={"tu:"+k:f for k,f in TU.items()}\n'+moc),'lang-giay+vat','exec')
    for i,t in enumerate(tu):
        sys.argv=['lang-giay.py',co,co,mau,f'{ra}/{i}.png','tu:'+t]  # thêm tu: để không trùng tên chế độ có sẵn như card, cat
        try:exec(ma,{'__name__':'__main__'})
        except Exception:
            import traceback;print('LỖI',t,traceback.format_exc()[-700:],file=sys.stderr)
    sys.exit()
from PIL import Image
sp=importlib.util.spec_from_file_location('b',DAY+'/lap-bang.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
tu=sys.argv[1:];thu='--thu' in tu;tu=[t for t in tu if t!='--thu'];CO,MAU=('320','16') if thu else ('448','16')
if not tu:
    import re;tu=[t for t in re.findall(r"^@ve\('(.+?)'\)",VATS,re.M) if b.N(t)[0]!='CHỮ' and not os.path.exists(GOC+'/'+b.tep(t))]
def lo(tu):
  with tempfile.TemporaryDirectory() as d:
      p=subprocess.run([sys.executable,__file__,'--dung',CO,MAU,d,*tu],stdout=subprocess.DEVNULL,stderr=subprocess.PIPE,text=True)
      loi=[l for l in p.stderr.split('\n') if l.strip() and 'Deprecat' not in l]
      if loi:print('\n'.join(loi[-40:]))
      for i,t in enumerate(tu):
          if not os.path.exists(f'{d}/{i}.png'):print(t,'KHÔNG DỰNG ĐƯỢC');continue
          im=Image.open(f'{d}/{i}.png').convert('RGBA');k=im.getchannel('A').getbbox();n=int(CO)
          if not k:print(t,'TRỐNG');continue
          if min(k[:2])<3 or max(k[2:])>n-3:print(t,'chạm mép khung',k)
          if max(k[2]-k[0],k[3]-k[1])<n*.6:print(t,'hơi nhỏ',k)
          ra=GOC+'/'+b.tep(t);os.makedirs(os.path.dirname(ra),exist_ok=True);im.resize((320,320),Image.LANCZOS).save(ra,quality=86,method=6)
for i in range(0,len(tu),8):lo(tu[i:i+8])  # Blender hay tự tắt nếu vẽ quá nhiều hình trong một tiến trình
