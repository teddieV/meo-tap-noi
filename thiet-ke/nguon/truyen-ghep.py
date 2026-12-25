# Cắt ảnh từ truyen-mai.py thành hinh/truyen: mỗi cảnh một nền, mỗi nét mặt một mảnh nhỏ viền mờ dần.
# Chạy: python3 truyen-ghep.py /thư/mục/ảnh /thư/mục/ra     In ra vị trí từng mảnh theo khung 1600×900 để chép vào js/story-art.js.
import sys,json,os
from PIL import Image,ImageDraw,ImageFilter
VAO,RA=sys.argv[1:3];os.makedirs(RA,exist_ok=True);B={}
for c in('sang','ngay','toi','ho','cho'):
    if not os.path.exists(f'{VAO}/{c}.png'):continue
    n=Image.open(f'{VAO}/{c}.png').convert('RGB');W,H=n.size;n.save(f'{RA}/{c}.webp',quality=80,method=6)
    for t,(x0,y0,x1,y1) in json.load(open(f'{VAO}/{c}.json')).items():
        k=[round(x0*W)+2,round(y0*H)+2,round(x1*W)-2,round(y1*H)-2];m=Image.open(f'{VAO}/{c}-{t}.png').convert('RGB').crop(k)
        f=max(3,round(W/160));a=Image.new('L',m.size,0);ImageDraw.Draw(a).rectangle((f,f,m.width-1-f,m.height-1-f),fill=255);a=a.filter(ImageFilter.GaussianBlur(f/2.4));m.putalpha(a)
        m.save(f'{RA}/{c}-{t}.webp',quality=80,method=6);s=1600/W;B[f'{c}-{t}']=[round(k[0]*s),round(k[1]*s),round((k[2]-k[0])*s),round((k[3]-k[1])*s)]
print('\n'.join(f"  '{k}': {v}," for k,v in B.items()))
