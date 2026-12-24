# Ghép các lớp do lang-giay.py xuất (chế độ lop) thành ảnh nhỏ cho trang chính. Cần Pillow, numpy, scipy.
# Chạy: python3 ghep-lop.py THƯ_MỤC_LỚP ẢNH_TĨNH.webp THƯ_MỤC_RA TÊN(wide|tall)
# Màu của mỗi lớp được tính ngược từ ảnh tĩnh, nên lúc đứng yên ghép lại ra đúng ảnh tĩnh.
import sys,os,json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
VAO,TINH,RA,TEN=sys.argv[1:5];os.makedirs(RA,exist_ok=True)
doc=lambda k:np.asarray(Image.open(f'{VAO}/{k}.png').convert('RGBA'),np.float32)
O=np.asarray(Image.open(TINH).convert('RGB'),np.float32);H,W=O.shape[:2];BE=W/(1600 if TEN=='wide' else 800)
alpha=lambda k:doc(k)[...,3]/255
mo=lambda m,s:nd.gaussian_filter(m.astype(np.float32),s)
no=lambda m,r:nd.binary_dilation(m,iterations=int(r))
nen=doc('nen')[...,:3];goc=doc('goc')[...,:3]
print('lệch bản dựng và ảnh tĩnh:',round(float(np.abs(goc-O).mean()),2))
out={}
def luu(ten,rgb,a,q,pad=2):
    ys,xs=np.where(a>.01);x0,x1,y0,y1=max(0,xs.min()-pad),min(W,xs.max()+1+pad),max(0,ys.min()-pad),min(H,ys.max()+1+pad)
    im=np.dstack([np.clip(rgb,0,255),a*255])[y0:y1,x0:x1].round().astype(np.uint8);p=f'{RA}/{TEN}-{ten}.webp'
    # vùng trong suốt: lấp màu gần nhất để nén gọn và không viền
    m=im[...,3]<3;i=nd.distance_transform_edt(m,return_distances=False,return_indices=True) if m.any() else None
    if i is not None:im[...,:3]=im[...,:3][tuple(i)]
    Image.fromarray(im,'RGBA').save(p,quality=q,alpha_quality=60,method=6,exact=True)
    out[ten]=[round(x0/W*100,3),round(y0/H*100,3),round((x1-x0)/W*100,3),round((y1-y0)/H*100,3)];out[ten+'_kb']=round(os.path.getsize(p)/1024,1)
    return a
def nguoc(dich,duoi,a):
    """màu của lớp sao cho đặt lên `duoi` ra đúng `dich`"""
    k=a[...,None];return np.clip(np.where(k>.04,(dich-(1-k)*duoi)/np.maximum(k,.04),dich),0,255)
den,duoi,than,tai=alpha('den'),alpha('duoi'),alpha('than'),alpha('tai');co=[alpha(f'co{i}') for i in(1,2,3)]
lab,n=nd.label(den>.02);to=sorted(range(1,n+1),key=lambda i:-(lab==i).sum())[:3];to.sort(key=lambda i:np.where(lab==i)[1].mean())
# tai bên phải của mèo: phần đầu khác với đầu cụt tai, cộng một dải nhỏ phía dưới làm gốc
khac=(np.abs(goc-nen).max(2)>14)&(tai>.02);co_gi=den+duoi+sum(co)>.02;khac&=~co_gi;L,m=nd.label(khac);k=max(range(1,m+1),key=lambda i:(L==i).sum());vung=nd.binary_fill_holes(nd.binary_closing(L==k,iterations=4))
ys,xs=np.where(vung);day=ys.max();tx=xs.mean();goc_tai=[float(xs.min()+.45*(xs.max()-xs.min())),float(day)]
mat_na=np.clip(mo(no(vung,5),2),0,1)*tai
# nền dưới các lớp: chỉ chỗ lớp động quét qua
quet=no(den>.02,14)|no((duoi>.02),20)|no(vung,12)
coc=no(sum(co)>.02,3);dai=nd.binary_dilation(sum(co)>.02,structure=np.ones((1,3),bool),iterations=8)
quet|=coc|dai
b=np.clip(mo(no(quet,3),2),0,1)
B=nen.copy();B=B+0
# màu nền dựng lại lệch rất nhẹ so với ảnh tĩnh (nén, khử hạt): kéo về theo vùng xung quanh
sach=~(no(den>.01,3)|no(duoi>.01,3)|no(sum(co)>.01,3)|no(vung,4));w=mo(sach,10)[...,None]+1e-3;lech=nd.gaussian_filter((O-nen)*sach[...,None],(10,10,0))/w;B=np.clip(nen+np.clip(lech,-8,8),0,255)
luu('nen',B,b,38);hien=O*(1-b[...,None])+B*b[...,None]
def chong(ten,a,dich,q):
    global hien
    c=nguoc(dich,hien,a);luu(ten,c,a,q);hien=hien*(1-a[...,None])+c*a[...,None]
for i,l in enumerate(to):chong(f'den{i+1}',den*no(lab==l,3),O,55)
# đuôi vẽ đủ cả gốc bị thân che; phần thân đè lên gốc là lớp riêng
d=doc('duoi')[...,:3];che=np.clip(sum(co)+than,0,1);dich=np.where((che>.02)[...,None],d,O)
chong('duoi',duoi,dich,62)
a=than*np.clip(mo(no(duoi>.02,16),2),0,1);a*=np.arange(W)[None,:]>np.where(duoi>.02)[1].min()-6;t=doc('than')[...,:3];coo=sum(co)>.02
chong('than',a,np.where(coo[...,None],t,O),72)
chong('tai',mat_na,O,74)
# cỏ: lớp sau có thể bị lớp trước che ở chỗ giao nhau
for i in range(3):
    truoc=np.clip(sum(co[i+1:]) if i<2 else co[0]*0,0,1);c=doc(f'co{i+1}')[...,:3];chong(f'co{i+1}',co[i],np.where((truoc>.02)[...,None],c,O),40)
print('ghép lại lệch: trung bình',round(float(np.abs(hien-O).mean()),2),'lớn nhất',round(float(np.percentile(np.abs(hien-O),99.9)),1))
# mặt nhắm mắt, mặt cười, cửa sổ tối: chỉ chỗ khác với bản gốc
def rieng(ten,k,nguong,loang,q,vung_=None):
    f=doc(k)[...,:3];m=np.abs(nd.uniform_filter(f-goc,(3,3,0))).max(2)>nguong
    if vung_ is not None:m&=vung_
    m=nd.binary_opening(m,iterations=1);m=nd.binary_closing(m,iterations=5)
    if ten=='toi':
        # chỉ giữ hai ngôi nhà, bỏ đốm hạt
        L,n=nd.label(m);to_=sorted(range(1,n+1),key=lambda i:-(L==i).sum())[:2];m=nd.binary_fill_holes(nd.binary_closing(np.isin(L,to_),iterations=int(14*BE)))
    a=np.clip(mo(no(m,loang),loang/2),0,1);luu(ten,np.clip(O+(f-goc),0,255) if ten=='toi' else f+(np.clip(O-goc,-6,6)),a,q)
dau=no(tai>.5,2)&(than>.5)
rieng('nham','nham',12,4*BE,74,dau);rieng('cuoi','cuoi',12,4*BE,74,dau)
rieng('toi','toi',7,6*BE,36,(sum(co)+than+duoi)<.02)
yd,xd=np.where(duoi>.02);bp=np.where((duoi>.5)&(than<.1));goc_duoi=[float(bp[1][np.argsort(bp[0])[-60:]].min()),float(np.sort(bp[0])[-60:].mean())]
yt,xt=np.where(than>.5)
out['goc']={'co':92.2 if TEN=='tall' else 106,'meo':[round(xt.min()/W*100,1),round(yt.min()/H*100,1),round((xt.max()-xt.min())/W*100,1),round((yt.max()-yt.min())/H*100,1)],'duoi':[round(goc_duoi[0]/W*100,2),round(goc_duoi[1]/H*100,2)],'tai':[round(goc_tai[0]/W*100,2),round(goc_tai[1]/H*100,2)],'den':[round(float(np.where(lab[2]==l)[0].mean() if (lab[2]==l).any() else 0)/W*100,2) for l in to]}
kb=sum(v for k,v in out.items() if k.endswith('_kb'));print('tổng',round(kb,1),'KB');print(json.dumps(out,ensure_ascii=False));json.dump(out,open(f'{VAO}/khung.json','w'))
