# Ghép hình lên nền kem để xem, không kèm chữ: python3 thiet-ke/hinh-tu-bac/ghep.py RA.png /home/user/meo-tap-noi từ từ...
import sys,importlib.util;from PIL import Image
S,G,*f=sys.argv[1:];sp=importlib.util.spec_from_file_location('b',G+'/thiet-ke/hinh-tu-bac/lap-bang.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
C=8;k=232;K=Image.new('RGB',(C*k,-(-len(f)//C)*k),'#FBF5E6')
for i,t in enumerate(f):
    a=Image.open(G+'/'+b.tep(t)).convert('RGBA').resize((216,216),Image.LANCZOS);K.paste(a,(i%C*k+8,i//C*k+8),a)
K.save(S)
