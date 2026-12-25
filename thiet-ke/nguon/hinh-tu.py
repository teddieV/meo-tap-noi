# Hình cho từng từ vựng. Nạp lang-giay.py nguyên vẹn (không sửa file đó) rồi thêm vật mới vào VAT.
# Cài: python3.13 -m pip install bpy pillow shapely
# Chạy: python3.13 hinh-tu.py MÃ_TỪ /đường/dẫn/tuyệt/đối/ra.webp [CỠ=960] [SỐ_MẪU=40]
#   Ra hai file nền trong suốt, khung vuông: ra.webp 320px cho app, và ra.png bản nét.
# Từ mới: thêm một hàm vào TU, vẽ quanh gốc (0,0) trong khoảng -1.9 tới 1.9, dùng O, ell, bez, ribbon, tay... của lang-giay.py.
# Tên trong file này có đuôi _t để không bị lang-giay.py ghi đè.
# Không vẽ người, không có chữ, phải nhận ra được ở 64px.
import os,sys,math
from PIL import Image
ma,ra=sys.argv[1],os.path.abspath(sys.argv[2]);co_=sys.argv[3] if len(sys.argv)>3 else '960';mau_=sys.argv[4] if len(sys.argv)>4 else '40'

# ---------- đồ dùng chung ----------
CAM_t={'#2C2A39':'#DD8A3C','#2B2937':'#CB7429','#2F2D3C':'#F0B26A','#3B3848':'#B5602A','#34313F':'#F3C88E','#4A4660':'#A8501F','#6A6680':'#A8501F','#C9402E':'#235A52','#FFC93C':'#7FB069','#FFDB6E':'#A9CF86','#E8827B':'#C9402E','#F7EEDC':'#7A3D2C'}
KEM_t={'#2C2A39':'#F8EBCF','#2B2937':'#F0C98C','#2F2D3C':'#FFFFFF','#3B3848':'#DD8A3C','#34313F':'#FFFFFF','#4A4660':'#DD8A3C','#6A6680':'#B5602A','#C9402E':'#C9402E','#FFC93C':'#5B93A6','#FFDB6E':'#8FC0CC','#E8827B':'#D8604F','#F7EEDC':'#7A3D2C'}
DEN_t={}
def long_t(m):return {id(CAM_t):('#DD8A3C','#F0B26A','#3A2430'),id(KEM_t):('#F8EBCF','#FFFFFF','#3A2430')}.get(id(m),('#2C2A39','#4A4660','#FFC93C'))
def meo_t(x,z,s,m=DEN_t,y=.5,huong=1,net=None,dai=.6):
    """mèo ngồi, chân ở (x,z). Trả về hàm vẽ theo tọa độ của mèo: đầu quanh (0,2.1), miệng (0,1.8)"""
    ve,_=meo(x,z+1.84,y,s,m,huong,dai);nt=long_t(m)[2]
    def an(ds):
        for o in ds:o.hide_render=True
    if net in NET_t:net_t(ve,net,nt);return ve
    if net:
        if net not in('nhin',):an(MAT[-1]+MAT[-2])
        if net in('cuoi','cay','liem'):an(MIENG[-2:])
    for q in(-1,1):
        if net in('cuoi','no','liem'):
            ve([ribbon([(q*.4+.215*math.cos(a),2.0+.235*math.sin(a)) for a in [math.radians(8+164*i/22) for i in range(23)]],lambda u:.05*math.sin(math.pi*(.12+.76*u))+.01)],-.41,nt,t=.03,jit=.002)
        if net=='cay':
            ve([ribbon([(q*.62,2.28),(q*.24,2.1),(q*.62,1.94)],.045)],-.41,nt,t=.03,jit=.002)
        if net=='khoc':
            ve([ell(q*.4,2.1,.23,.2,30)],-.4,'#FFFFFF');ve([ell(q*.38,2.06,.13,.14,24)],-.43,'#15141B');ve([ell(q*.38+.05,2.12,.045,.045,12)],-.46,'#FFFFFF',jit=.001)
            ve([ribbon([(q*.2,2.36),(q*.42,2.36),(q*.66,2.2)],.04)],-.46,nt,jit=.002)
    if net=='cuoi':
        ve([[(-.17,1.79),(0,1.81),(.17,1.79)]+[(.17*math.cos(a),1.79-.19*math.sin(a)) for a in [math.pi*k/16 for k in range(1,16)]]],-.41,'#8E261C',jit=.001);ve([ell(0,1.66,.085,.04,18)],-.43,'#E0736C',jit=.001)
    if net=='liem':
        ve([ribbon([(-.2,1.8),(-.1,1.74),(0,1.8),(.1,1.74),(.2,1.8)],.016)],-.41,nt,jit=.001)
    return ve
def tay_t(P,m,w=.14,y=-.1,r=.17):
    """cánh tay mèo theo đường P, bàn chân ở điểm cuối"""
    a,b,_=long_t(m);O(ribbon(cr(P),w),y,a,t=.05);O(ell(*P[-1],r,r*.92,26),y-.05,b,t=.05)
def ngon_t(x,z,m,y=-.2,a=0):
    for d in(-.07,0,.07):O(ribbon([(x+d,z-.02),(x+d,z-.12)],.012),y,'#A8501F' if m is not DEN_t else '#8A86A0',t=.012,jit=.001)
def mu_t(ve):
    """mũ đầu bếp"""
    for a,b,r in((-.3,3.02,.27),(.3,3.02,.27),(0,3.16,.33)):ve([ell(a,b,r,r*.92,30)],-.40,'#FFFFFF')
    ve([[(-.4,2.6),(.4,2.6),(.44,2.96),(-.44,2.96)]],-.46,'#FBF5E6',t=.04)
    ve([[(-.4,2.6),(.4,2.6),(.41,2.69),(-.41,2.69)]],-.5,'#C9402E',t=.02)
def tap_t(ve):
    """yếm phục vụ và nơ"""
    ve([bez((-.36,1.3),((-.2,1.2),(.2,1.2),(.36,1.3)),(.46,.72),((.8,.6),(.74,.2),(.66,.0)),(-.66,.0),((-.74,.2),(-.8,.6),(-.46,.72)))],-.27,'#FBF5E6',t=.03)
    for q in(-1,1):ve([[(q*.03,1.42),(q*.34,1.58),(q*.34,1.24)]],-.38,'#D8402C',t=.04)
    ve([ell(0,1.42,.075,.085,16)],-.42,'#8E261C',t=.04)
def lua_t(x,z,h,y):
    for k,c,d in((1,'#E2572F',0),(.62,'#F0A030',-.04),(.32,'#FFDB6E',-.08)):
        O(kin(bez((x,z),((x-h*.5*k,z),(x-h*.42*k,z+h*.45*k),(x-h*.08*k,z+h*k)),((x+h*.02*k,z+h*.7*k),(x+h*.5*k,z+h*.5*k),(x+h*.3*k,z+h*.1*k)),((x+h*.2*k,z),(x+.05*k,z),(x,z)))),y+d,c,t=.03)
def giot_t(x,z,r,y,c='#8FC9E0',a=0):
    R=lambda u,v:(x+u*math.cos(a)-v*math.sin(a),z+u*math.sin(a)+v*math.cos(a))
    O([R(u,v) for u,v in [(r*math.cos(t),r*math.sin(t)) for t in [math.radians(150+240*i/20) for i in range(21)]]+[(0,r*2.1)]],y,c,t=.03,jit=.002)
def sao_t(x,z,r,y,c='#F0CE86'):
    O([(x+(r if i%2==0 else r*.26)*math.sin(i*math.pi/4),z+(r if i%2==0 else r*.26)*math.cos(i*math.pi/4)) for i in range(8)],y,c,t=.03,jit=.002)
def tim_t(x,z,s,y,c='#D8402C'):
    O([(x+s*16*math.sin(a)**3,z+s*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in [i/50*2*math.pi for i in range(50)] if abs(a-math.pi)>.1],y,c,t=.045)
def khoi_t(x,z,h,y,w=.07):
    O(ribbon([(x+.12*math.sin(u*6.2),z+h*u) for u in [i/24 for i in range(25)]],lambda u:w*math.sin(math.pi*min(1,u*.9+.08))+.008),y,'#F3E6C8',tilt=(0,0,.12))
def ca_t(x,z,s,y,c='#5B93A6',xuong=0,k=1):
    """con cá nhìn ngang, đầu bên trái"""
    X=lambda P:[(x+s*k*a,z+s*b) for a,b in P]
    O(X(kin(bez((-1,.0),((-.7,.5),(.1,.5),(.62,.08)),(1.0,.4),(.9,0),(1.0,-.4),(.62,-.08),((.1,-.5),(-.7,-.5),(-1,0))))),y,c,t=.05)
    O(X(ribbon(arc(-.72,0,.2,.36,-62,62,12),.03)),y-.04,'#2F5E72' if c=='#5B93A6' else '#8A5A20',t=.02);O(ell(x-s*k*.74,z+s*.1,s*.075,s*.075,16),y-.05,'#FFFFFF',t=.02,jit=.001);O(ell(x-s*k*.74,z+s*.1,s*.04,s*.04,10),y-.075,'#2C2A39',t=.015,jit=.001)
def dui_t(x,z,s,y,a=0,can=0):
    """đùi gà; can: miếng cắn dở"""
    R=lambda P:[(x+s*(u*math.cos(a)-v*math.sin(a)),z+s*(u*math.sin(a)+v*math.cos(a))) for u,v in P]
    O(R(ribbon([(.2,0),(1.12,0)],.085)),y+.03,'#F8EBCF',t=.05)
    for q in(-1,1):O(R(ell(1.16,q*.09,.12,.11,16)),y+.03,'#F8EBCF',t=.05)
    P=kin(bez((.62,.1),((.3,.2),(.1,.62),(-.4,.58)),((-1.0,.5),(-1.0,-.5),(-.4,-.58)),((.1,-.62),(.3,-.2),(.62,-.1))))
    if can:
        # bỏ đoạn mép nằm trong vòng cắn, nối lại bằng cung lõm có răng
        bx,bz,br=-.62,.5,.42;P=P[::1];k=next(i for i,p in enumerate(P) if math.dist(p,(bx,bz))<br);P=P[k:]+P[:k]
        P=P[max(i for i,p in enumerate(P[:len(P)*2//3]) if math.dist(p,(bx,bz))<br)+1:]
        while math.dist(P[-1],(bx,bz))<br:P.pop()
        g=lambda p:math.atan2(p[1]-bz,p[0]-bx);u,v=g(P[-1]),g(P[0])
        if v<u:u,v=u-2*math.pi,v
        if not u<=-math.pi/3<=v:u,v=v,u+2*math.pi
        C_=[(bx+br*(1-.13*abs(math.sin(j/16*4*math.pi)))*math.cos(u+(v-u)*j/16),bz+br*(1-.13*abs(math.sin(j/16*4*math.pi)))*math.sin(u+(v-u)*j/16)) for j in range(17)]
        if math.dist(C_[0],P[-1])>math.dist(C_[-1],P[-1]):C_.reverse()
        P=P+C_[1:-1];O(R(ribbon([(bx+(p-bx)*1.2,bz+(q-bz)*1.2) for p,q in C_[2:-2]],.075)),y-.05,'#EBB98A',t=.02)
    O(R(P),y,'#B4602C',t=.06)
    if not can:O(R(ribbon(arc(-.38,.02,.36,.38,100,190,14),.05)),y-.05,'#DE9A55',t=.02)
def dia_t(x,z,r,y,c='#F8EBCF',v='#5B93A6'):
    O(ell(x,z-.05,r,r*.3,50),y+.04,'#B5A48A',t=.05);O(ell(x,z,r,r*.3,50),y,c,t=.05);O([ell(x,z,r*.9,r*.255,44),ell(x,z,r*.84,r*.232,44)],y-.04,v,t=.014,jit=.001);O(ell(x,z,r*.64,r*.17,40),y-.05,'#EBDDBD',t=.014)
def ban_t(z,y=-.2,c='#B4764C',w=1.9):
    O(tay(-w,z-.3,w,z,.06),y,c,t=.12);O(hop(-w+.02,z-.1,w-.02,z-.03,.03),y-.08,'#D99A62',t=.02)
def cai_t(x,z,s,y):
    """bông cải xanh"""
    O(kin(bez((x-s*.16,z-s*.7),((x-s*.12,z-s*.3),(x-s*.3,z),(x-s*.4,z+s*.1)),(x+s*.4,z+s*.1),((x+s*.3,z),(x+s*.12,z-s*.3),(x+s*.16,z-s*.7)))),y+.02,'#A9CF86',t=.04)
    for a,b,r in((-.4,.18,.3),(.4,.18,.3),(0,.42,.38),(0,.12,.3)):O([(x+s*(a+r*(1+.1*math.cos(8*t))*math.cos(t)),z+s*(b+r*(1+.1*math.cos(8*t))*math.sin(t))) for t in [i/40*2*math.pi for i in range(40)]],y-.03-.02*(b<.15),'#3F8069' if b>.15 else '#5FA585',t=.04)
def cachua_t(x,z,r,y):
    O(ell(x,z,r,r*.9,36),y,'#D8402C',t=.05);O([(x+(r*.5 if i%2==0 else r*.16)*math.sin(i*math.pi/5),z+r*.72+(r*.32 if i%2==0 else r*.12)*math.cos(i*math.pi/5)) for i in range(10)],y-.05,'#3F8069',t=.024);O(ell(x-r*.42,z+r*.22,r*.14,r*.2,14),y-.05,'#F0A090',t=.014)
def ot_t(x,z,s,y,a=0):
    R=lambda P:[(x+s*(u*math.cos(a)-v*math.sin(a)),z+s*(u*math.sin(a)+v*math.cos(a))) for u,v in P]
    O(R(kin(bez((-.7,.16),((-.3,.3),(.5,.2),(1.0,-.22)),((.5,-.12),(-.3,-.3),(-.7,-.16)),((-.8,-.06),(-.8,.06),(-.7,.16))))),y,'#D8281C',t=.05);O(R(ribbon([(-.66,0),(-.86,.02),(-1.06,.18)],lambda u:.12-.07*u)),y-.04,'#3F8069',t=.04);O(R(ribbon([(-.4,.08),(0,.07),(.35,.0)],.025)),y-.05,'#F29080',t=.014)
def xu_t(x,z,r,y,k=1):
    O(ell(x+.02,z-.04,r,r*k,30),y+.04,'#B57F2E',t=.05);O(ell(x,z,r,r*k,30),y,'#E9B24A',t=.05);O([ell(x,z,r*.76,r*.76*k,28),ell(x,z,r*.64,r*.64*k,28)],y-.04,'#B57F2E',t=.014,jit=.001)
def lac_t(x,z,s,y,a=0,c='#D9A25C',v='#A8722E'):
    """củ lạc còn vỏ"""
    R=lambda P:[(x+s*(u*math.cos(a)-v_*math.sin(a)),z+s*(u*math.sin(a)+v_*math.cos(a))) for u,v_ in P]
    O(R(kin(bez((-.95,0),((-.95,.55),(-.3,.55),(0,.3)),((.3,.6),(1.0,.6),(1.0,0)),((1.0,-.6),(.3,-.6),(0,-.3)),((-.3,-.55),(-.95,-.55),(-.95,0))))),y,c,t=.06)
    for b in(-.2,0,.2):O(R(ribbon([(-.78,b*.8),(-.4,b*1.4),(0,b*.8),(.45,b*1.5),(.82,b*.8)],.022)),y-.05,v,t=.014)
    for u in(-.5,.5):O(R(ribbon([(u,-.28),(u+.03,.28)],.016)),y-.05,v,t=.014)

# ---------- chủ đề Ăn uống ----------
def order_t():
    # khách bên trái cầm thực đơn, phục vụ bên phải ghi món
    v=meo_t(.98,-1.3,.74,DEN_t,.45,1,None,.45);tap_t(v)
    k=meo_t(-.92,-1.3,.68,CAM_t,.35,-1,'cuoi',.4)
    # bong bóng: món muốn gọi
    O(kin(bez((-1.5,1.9),((-1.98,1.9),(-1.98,1.04),(-1.5,1.04)),(-1.0,1.04),(-.84,.78),(-.7,1.04),((-.0,1.04),(-.0,1.9),(-.45,1.9)))),.5,'#FFFFFF',t=.04);ca_t(-1.0,1.47,.6,.44,'#E2674A')
    ban_t(-1.42,-.32,w=1.88)
    OX=lambda l,y,c,**k:O([(p,q-.32) for p,q in l],y,c,**k)
    # thực đơn mở, có hình món chứ không có chữ
    OX([(-1.72,-1.2),(-.92,-1.3),(-.92,-.22),(-1.72,-.12)],-.36,'#8E261C',t=.05);OX([(-.92,-1.3),(-.12,-1.2),(-.12,-.12),(-.92,-.22)],-.36,'#C9402E',t=.05)
    OX([(-1.62,-1.1),(-.96,-1.18),(-.96,-.32),(-1.62,-.24)],-.41,'#FFFFFF');OX([(-.88,-1.18),(-.22,-1.1),(-.22,-.24),(-.88,-.32)],-.41,'#FFFFFF')
    ca_t(-1.29,-.80,.24,-.45);OX(ell(-1.29,-.86,.2,.17,20),-.45,'#F0B840',t=.02);OX(arc(-.55,-.44,.25,.24,180,360,16),-.45,'#C9402E',t=.03);OX(ell(-.55,-.86,.17,.17,20),-.45,'#5FA585',t=.02)
    for x,z in((-1.29,-.7),(-1.29,-1.08),(-.55,-.72),(-.55,-1.07)):OX(ribbon([(x-.22,z),(x+.22,z)],.018),-.45,'#B5A48A',t=.014)
    for x in(-1.72,-.12):OX(ell(x,-.75,.16,.18,22),-.5,'#F0B26A',t=.05)
    # sổ ghi và bút
    O(tay(.5,-.95,1.12,-.12,.03),-.36,'#5B93A6',t=.05,tilt=(0,-.05,0));O(tay(.55,-.9,1.07,-.2,.02),-.41,'#FFFFFF',tilt=(0,-.05,0))
    for z in(-.38,-.54,-.7):O(ribbon([(.62,z),(.96,z)],.026),-.44,'#B5A48A',t=.014,tilt=(0,-.05,0))
    tay_t([(.5,-.3),(.3,-.62),(.52,-.8)],DEN_t,.1,-.44,.14)
    O(ribbon([(.98,-.66),(1.42,.06)],.05),-.52,'#F0B840',t=.05);O(kin([(.94,-.74),(.94,-.62),(1.03,-.67)]),-.53,'#2C2A39',t=.05);tay_t([(1.5,-.3),(1.62,-.62),(1.24,-.42)],DEN_t,.12,-.5,.16)
def ingredient_t():
    # nồi trống phía sau, nguyên liệu sống bày trên thớt, tỏi to nhất
    O(ell(.05,.86,1.3,.3,50),.5,'#2F5E72',t=.05);O(ell(.05,.86,1.18,.24,50),.45,'#17333F',t=.03)
    O(kin([(-1.25,.8)],arc(.05,.86,1.3,.3,184,356,40),bez((1.35,.8),((1.35,.1),(1.2,-.5),(1.0,-.5)),(-.9,-.5),((-1.1,-.5),(-1.25,.1),(-1.25,.8)))),.4,'#5B93A6',t=.05)
    for q in(-1,1):O([ell(.05+q*1.45,.5,.24,.17,24),ell(.05+q*1.45,.5,.13,.08,18)],.42,'#2F5E72',t=.05)
    O(tay(-1.88,-1.75,1.88,-.42,.24),.1,'#8A5A2C',t=.06);O(tay(-1.86,-1.68,1.86,-.36,.24),.04,'#D9A865',t=.06)
    cachua_t(-1.25,-.42,.42,-.06);cai_t(1.2,-.3,.72,-.06)
    ot_t(-1.05,-1.28,.62,-.2,.12)
    # cà rốt
    O(kin(bez((.72,-1.1),((.74,-.92),(.95,-.9),(1.1,-.98)),(1.78,-1.42),((1.4,-1.42),(.95,-1.4),(.8,-1.3)),((.72,-1.24),(.7,-1.16),(.72,-1.1)))),-.2,'#E8793A',t=.05)
    for a in(150,178,206):O(ribbon([(.76,-1.12),(.76+.36*math.cos(math.radians(a)),-1.12+.36*math.sin(math.radians(a)))],.05),-.17,'#3F8069',t=.03)
    # củ tỏi và tép tỏi
    x,z=-.02,-.62
    O(kin(bez((x-.1,z+1.0),((x-.12,z+.6),(x-.3,z+.5),(x-.55,z+.3)),((x-.95,z-.05),(x-.75,z-.62),(x-.1,z-.62)),((x+.75,z-.65),(x+.95,z-.05),(x+.55,z+.3)),((x+.3,z+.5),(x+.12,z+.6),(x+.12,z+1.0)))),-.3,'#F8EBCF',t=.08)
    for q in(-1,1):
        O(ribbon(bez((x+q*.06,z+.75),((x+q*.12,z+.4),(x+q*.5,z+.2),(x+q*.4,z-.5))),.02),-.36,'#C9A0B8',t=.014);O(ribbon(bez((x+q*.02,z+.75),((x+q*.03,z+.4),(x+q*.2,z+.2),(x+q*.14,z-.56))),.018),-.36,'#C9A0B8',t=.014)
    for a,b,r in((-.35,-1.45,.4),(.32,-1.5,-.5)):O([(a+.24*u*math.cos(r)-.15*v*math.sin(r),b+.24*u*math.sin(r)+.15*v*math.cos(r)) for u,v in [(math.cos(t)*(1.15 if math.cos(t)>0 else 1),math.sin(t)*(1-.4*max(0,math.cos(t)))) for t in [i/30*2*math.pi for i in range(30)]]],-.42,'#FFFFFF',t=.06)
def spicy_t():
    m={**CAM_t,'#2C2A39':'#E2572F','#34313F':'#F3A078'}
    v=meo_t(0,-1.5,1.04,m,.6,1,'cay',.3)
    for q in(-1,1):v([ell(q*.68,1.8,.17,.13,22)],-.43,'#B51F14')
    # há miệng, phun lửa
    v([ell(0,1.7,.24,.17,30)],-.44,'#6E1410')
    lua_=[(1.15,'#FFD23C',0),(.72,'#F0803A',-.05),(.36,'#C22A18',-.1)]
    for q in(-1,1):giot_t(q*1.32,1.2,.13,.1,a=q*.5);giot_t(q*1.2,1.72,.1,.1,a=q*.5)
    khoi_t(-.78,1.55,.5,.7,.08);khoi_t(.78,1.55,.5,.7,.08)
    for k,c,d in lua_:
        O(kin(bez((0,.24),((-.12*k,.1),(-.62*k,-.1),(-.6*k,-.5*k)),((-.45*k,-.3),(-.4*k,-.4),(-.32*k,-.82*k)),((-.2*k,-.5),(-.1*k,-.5),(0,-1.0*k)),((.1*k,-.5),(.2*k,-.5),(.32*k,-.82*k)),((.4*k,-.4),(.45*k,-.3),(.6*k,-.5*k)),((.62*k,-.1),(.12*k,.1),(0,.24)))),-.1+d,c,t=.03)
    # tô canh đỏ đầy ớt
    O(ell(0,-1.0,1.36,.3,50),-.34,'#F8EBCF',t=.04);O(ell(0,-1.0,1.24,.24,50),-.38,'#C22A18',t=.03)
    O(kin(arc(0,-1.0,1.36,.3,184,356,40),bez((1.36,-1.0),((1.2,-1.6),(.8,-1.85),(.5,-1.88)),(-.5,-1.88),((-.8,-1.85),(-1.2,-1.6),(-1.36,-1.0)))),-.46,'#3F8069',t=.05)
    ot_t(-.62,-.86,.46,-.42,.3);ot_t(.7,-.84,.46,-.43,2.7);ot_t(.0,-1.56,.62,-.54,.05)
def leftovers_t():
    # tủ lạnh mở, hộp đựng đồ ăn dở
    O(tay(-1.5,-1.85,1.0,1.9,.14),.5,'#5B93A6',t=.1);O(tay(-1.34,-1.7,.84,1.75,.08),.42,'#EAF3EE',t=.03)
    O([(1.0,1.88),(1.86,1.66),(1.86,-1.75),(1.0,-1.84)],.36,'#5B93A6',t=.06);O([(1.08,1.7),(1.76,1.52),(1.76,-1.6),(1.08,-1.68)],.31,'#CFE6E0',t=.03);O(tay(1.12,.2,1.74,.5,.04),.24,'#8FC0CC',t=.05)
    O(hop(-1.34,.5,.84,.6,.02),.3,'#8FC0CC',t=.12)
    # đĩa bánh còn một nửa bọc màng
    x,z=-.25,.72
    O(kin([(x-.7,z)],arc(x,z,.7,.7,180,90,20),[(x+.05,z+.42),(x-.06,z+.3),(x+.1,z+.18),(x+.3,z)]),.12,'#D9A04A',t=.06);O(kin([(x-.6,z+.03)],arc(x,z,.58,.58,176,96,20),[(x-.03,z+.36),(x-.12,z+.24),(x+.02,z+.1)]),.06,'#F0C050',t=.03)
    for a,b in((-.36,.16),(-.18,.4),(-.12,.14)):O(ell(x+a,z+b,.09,.09,16),.02,'#C9402E',t=.02)
    O(ell(x,z-.03,.86,.1,40),.0,'#F8EBCF',t=.04)
    # hộp trong đậy nắp, bên trong là đùi gà và bánh kẹp cắn dở
    O([(-1.62,-.5),(1.32,-.5),(1.16,-1.72),(-1.46,-1.72)],-.1,'#CFEAF0',t=.05)
    O(kin([(-1.42,-1.62),(1.12,-1.62)],bez((1.16,-1.4),((.9,-1.25),(.6,-1.36),(.2,-1.3)),((-.3,-1.24),(-.9,-1.2),(-1.45,-1.4)))),-.16,'#FBF5E6',t=.04)
    dui_t(-.82,-1.02,.66,-.24,.45,1)
    w=[(-.02,-1.42),(1.02,-1.42),(.96,-1.2),(.84,-1.1),(.8,-.94),(.66,-.9),(.6,-.76),(.5,-.72)]
    for k,c in enumerate(('#D9A25C','#5FA585','#D8402C','#F0CE86')):O([(p-.045*k,q-.03*k) for p,q in w],-.22-.05*k,c,t=.04)
    O(tay(-1.76,-.56,1.46,-.3,.08),-.44,'#C9402E',t=.12);O(tay(-.45,-.72,.15,-.46,.06),-.52,'#8E261C',t=.05)
def vegetarian_t():
    # mèo ăn rau vui vẻ, đẩy đùi gà ra xa
    v=meo_t(-.5,-1.5,.98,DEN_t,.5,-1,'cuoi',.3)
    ban_t(-1.48,-.25)
    O(ell(-.62,-.78,1.05,.24,44),-.16,'#8E261C',t=.03)
    for a,b,r,c in((-1.25,-.62,.34,'#5FA585'),(-.05,-.62,.34,'#5FA585'),(-.66,-.52,.42,'#7FB069')):O([(a+r*(1+.12*math.cos(7*t))*math.cos(t),b+r*(1+.12*math.cos(7*t))*math.sin(t)) for t in [i/50*2*math.pi for i in range(50)]],-.2,c,t=.04)
    cachua_t(-.98,-.52,.22,-.27);cai_t(-.38,-.5,.36,-.28)
    O(kin(arc(-.62,-.78,1.05,.24,184,356,36),bez((.43,-.78),((.35,-1.3),(.0,-1.5),(-.2,-1.52)),(-1.04,-1.52),((-1.24,-1.5),(-1.59,-1.3),(-1.67,-.78)))),-.34,'#C9402E',t=.05)
    # nĩa ghim bông cải
    O(ribbon([(-1.62,-.5),(-1.5,.62)],.04),-.36,'#B5A48A',t=.05);cai_t(-1.46,.98,.5,-.4);tay_t([(-1.1,-.3),(-1.5,-.5),(-1.6,-.12)],DEN_t,.13,-.42,.17)
    # đùi gà bị gạch chéo
    x,z=1.12,.1
    O(ell(x,z,.78,.78,50),-.2,'#FBF5E6',t=.04);dui_t(x-.12,z-.08,.62,-.26,.7)
    O([ell(x,z,.84,.84,50),ell(x,z,.68,.68,50)],-.38,'#D8281C',t=.05);O(ribbon([(x-.54,z+.54),(x+.54,z-.54)],.085),-.38,'#D8281C',t=.05)
def fry_t():
    v=meo_t(-.35,-1.05,.88,DEN_t,.6,-1,'cuoi',.3);mu_t(v)
    # bếp, lửa, chảo
    O(tay(-1.75,-1.9,1.35,-1.62,.06),-.2,'#7A3D2C',t=.1)
    for x in(-1.1,-.55,0,.55):lua_t(x,-1.66,.46,-.24)
    O(kin(arc(-.25,-.78,1.5,.42,180,360,40),bez((1.25,-.78),((1.15,-1.2),(.8,-1.28),(.5,-1.28)),(-1.0,-1.28),((-1.3,-1.28),(-1.65,-1.2),(-1.75,-.78)))),-.3,'#23212E',t=.05)
    O(ell(-.25,-.78,1.5,.42,56),-.26,'#4A4660',t=.05);O(ell(-.25,-.8,1.36,.35,56),-.33,'#23212E',t=.03)
    O(kin(bez((1.1,-.76),((1.4,-.7),(1.6,-.6),(1.9,-.42)),(1.94,-.62),((1.6,-.84),(1.4,-.95),(1.1,-1.0)))),-.36,'#8A4A38',t=.07)
    O([(-.25+1.18*(1+.05*math.sin(5*t))*math.cos(t),-.82+.27*(1+.08*math.cos(4*t))*math.sin(t)) for t in [i/60*2*math.pi for i in range(60)]],-.37,'#F0B840',t=.02)
    ca_t(-.32,-.7,.86,-.45,'#D98A3A')
    # miếng bơ đang chảy
    O([(.62,-.88),(.98,-.84),(1.02,-.6),(.68,-.62)],-.5,'#FFDB6E',t=.09)
    for x,z,r in((-1.5,-.42,.07),(-1.3,-.1,.055),(.85,-.3,.07),(1.12,-.1,.055),(-1.1,-.36,.05),(.55,-.14,.05)):O(ell(x,z,r,r,14),-.45,'#F0B840',t=.03,jit=.001)
    # xẻng lật
    O(ribbon([(1.25,.72),(.62,-.32)],.045),-.5,'#B5A48A',t=.05);O([(.72,-.2),(.5,-.1),(.22,-.5),(.5,-.66)],-.54,'#C8C0B0',t=.04);tay_t([(.35,-.05),(.85,-.05),(1.1,.46)],DEN_t,.13,-.58,.18)
    tay_t([(-.95,-.05),(-1.55,-.2),(-1.68,-.62)],DEN_t,.13,-.42,.17)
def taste_t():
    # đầu bếp đưa thìa canh, mèo cam thè lưỡi nếm thử. Không vẽ tim, vì sẽ thành "ngon"
    d=meo_t(-1.02,-1.3,.8,DEN_t,.6,-1,None,.2);mu_t(d)
    v=meo_t(.98,-1.55,.9,CAM_t,.5,1,'liem',.2)
    v([bez((-.13,1.78),((-.17,1.5),(-.12,1.36),(-.02,1.36)),((.08,1.36),(.13,1.5),(.11,1.78)))],-.46,'#E0584E',t=.03);v([ribbon([(-.01,1.74),(-.015,1.48)],.013)],-.49,'#A8342C',t=.012)
    # thìa canh
    O(ribbon([(-.75,-.62),(.62,-.32)],.06),-.24,'#8A5A2C',t=.06)
    O(ell(.72,-.32,.36,.17,34),-.2,'#8A5A2C',t=.07);O(ell(.72,-.29,.29,.12,30),-.27,'#E2672F',t=.02);tay_t([(-.95,-.75),(-.65,-.78),(-.3,-.52)],DEN_t,.12,-.3,.17)
    # nồi canh
    O(ell(-.55,-1.12,.95,.2,44),-.3,'#2F5E72',t=.05);O(ell(-.55,-1.12,.84,.15,44),-.35,'#E2672F',t=.03)
    for a,b,c in((-.95,-1.1,'#5FA585'),(-.5,-1.14,'#F0B840'),(-.1,-1.09,'#5FA585')):O(ell(a,b,.12,.045,14),-.38,c,t=.03)
    O(kin(arc(-.55,-1.12,.95,.2,184,356,36),[(.4,-1.14),(.34,-1.85),(-1.44,-1.85),(-1.5,-1.14)]),-.44,'#5B93A6',t=.05)
    for q in(-1,1):O([ell(-.55+q*1.05,-1.36,.19,.14,20),ell(-.55+q*1.05,-1.36,.1,.06,14)],-.4,'#2F5E72',t=.05)
def bill_t():
    # tờ tính tiền trên khay của quán: từng món kèm số tiền dạng vạch, dòng tổng tô đỏ
    O(tay(-1.5,-1.8,1.5,-.5,.16),.2,'#5A2A20',t=.07);O(tay(-1.4,-1.7,1.4,-.58,.14),.13,'#8E4A34',t=.05)
    G=[(-1.02,1.84),(1.0,1.86)]+[(1.0,-1.3)]+[(1.0-2.02*i/12,-1.3-(.14 if i%2 else 0)) for i in range(1,12)]+[(-1.02,-1.3)]
    O(G,-.02,'#FFFFFF',t=.03,tilt=(0,.05,0));T=dict(tilt=(0,.05,0))
    # biểu tượng quán: nĩa và dao
    O(ell(0,1.42,.3,.3,30),-.06,'#235A52',t=.024,**T);O(ribbon([(-.09,1.24),(-.09,1.6)],.024),-.09,'#FFDB6E',t=.014,**T);O(ribbon([(.09,1.24),(.09,1.6)],lambda u:.024+.03*u),-.09,'#FFDB6E',t=.014,**T);O(hop(-.15,1.5,-.03,1.6,.02),-.09,'#FFDB6E',t=.014,**T)
    for i,z in enumerate((.82,.4,-.02)):
        if i==0:ca_t(-.7,z,.24,-.08)
        if i==1:O(arc(-.7,z+.08,.22,.24,180,360,16),-.07,'#C9402E',t=.03);O(ell(-.7,z+.08,.22,.05,20),-.1,'#F0B840',t=.02)
        if i==2:O(hop(-.86,z-.12,-.6,z+.14,.04),-.07,'#8A5A38',t=.03);O([ell(-.56,z+.02,.09,.09,16),ell(-.56,z+.02,.05,.05,12)],-.07,'#8A5A38',t=.03)
        O(ribbon([(-.34,z),(.24,z)],.035),-.07,'#B5A48A',t=.014);O(ribbon([(.48,z),(.8,z)],.05),-.07,'#5C5160',t=.014)
    for i in range(9):O(ribbon([(-.84+i*.2,-.36),(-.72+i*.2,-.36)],.016),-.07,'#5C5160',t=.014)
    O(hop(-.86,-.88,.86,-.52,.05),-.07,'#D8402C',t=.024);O(ribbon([(-.7,-.7),(-.2,-.7)],.045),-.1,'#FFFFFF',t=.014);O(ribbon([(.24,-.7),(.7,-.7)],.07),-.1,'#FFFFFF',t=.014)
    # kẹp giữ và hai viên kẹo bạc hà quán hay để kèm
    O(tay(-.42,-1.62,.42,-1.34,.06),-.16,'#E9B24A',t=.06)
def tip_t():
    # khách bỏ thêm xu vào đĩa nhỏ cạnh tách đã uống, phục vụ cười
    v=meo_t(-.45,-1.2,.94,DEN_t,.6,-1,'cuoi',.3);tap_t(v)
    ban_t(-1.42,-.22)
    # tách không, đĩa lót
    O(ell(-1.2,-1.28,.6,.13,36),-.3,'#F8EBCF',t=.05);O(kin(bez((-1.58,-.78),((-1.56,-1.1),(-1.4,-1.26),(-1.2,-1.26)),((-1.0,-1.26),(-.84,-1.1),(-.82,-.78)))),-.36,'#5B93A6',t=.05);O(ell(-1.2,-.78,.38,.09,30),-.4,'#F8EBCF',t=.03);O(ell(-1.2,-.79,.32,.062,30),-.43,'#D9C7A0',t=.014);O(ell(-1.2,-.82,.15,.022,20),-.46,'#8A5A38',t=.012)
    # đĩa tiền boa
    O(ell(.55,-1.28,1.0,.24,44),-.36,'#8E261C',t=.05);O(ell(.55,-1.24,.92,.2,44),-.4,'#C9402E',t=.04)
    O([(.0,-1.2),(.7,-1.34),(.86,-1.06),(.16,-.94)],-.44,'#5FA585',t=.04);O(ell(.43,-1.13,.13,.07,20),-.48,'#CFE6B8',t=.014)
    for i,(x,z) in enumerate(((1.0,-1.0),(1.24,-1.1),(.96,-1.2))):xu_t(x,z,.23,-.46-.09*i,.55)
    # tay khách thả xu
    xu_t(.86,-.42,.27,-.5)
    O(ribbon([(1.95,.72),(1.55,.4),(1.12,-.02)],.2),-.52,'#DD8A3C',t=.07);O(ell(1.06,-.08,.27,.24,28),-.58,'#F0B26A',t=.06)
    for d in(-.1,0,.1):O(ribbon([(.92+d*.8,-.2-d*.4),(1.0+d*.8,-.08-d*.4)],.014),-.62,'#A8501F',t=.012)
    O([(1.62,.72),(1.95,1.0),(1.95,.45),(1.76,.24)],-.6,'#235A52',t=.06)
def fresh_t():
    # sạp trái cây: quả bóng, còn lá, đọng nước, lấp lánh
    def la(x,z,a,s,y,c='#3F8069'):
        q=math.radians(a);O(ribbon([(x+s*u*math.cos(q),z+s*u*math.sin(q)) for u in [i/14 for i in range(15)]],lambda u:s*.24*math.sin(math.pi*min(1,u*.93+.06))**.8),y,c,t=.03);O(ribbon([(x+s*.85*u*math.cos(q),z+s*.85*u*math.sin(q)) for u in(0,.5,1)],.013),y-.03,'#235A52',t=.012)
    # táo lớn
    x,z=-.62,.1
    O(ribbon([(x,z+.7),(x+.08,z+1.1)],.05),-.0,'#6B4436',t=.05);la(x+.06,z+.95,28,.75,-.04,'#5FA585')
    O(kin(bez((x,z+.72),((x-.3,z+.95),(x-.95,z+.8),(x-.95,z+.1)),((x-.95,z-.55),(x-.5,z-.95),(x,z-.8)),((x+.5,z-.95),(x+.95,z-.55),(x+.95,z+.1)),((x+.95,z+.8),(x+.3,z+.95),(x,z+.72)))),-.06,'#D8281C',t=.07)
    O(ribbon(arc(x,z,.68,.62,125,185,14),lambda u:.07*math.sin(math.pi*u)+.01),-.12,'#F6A595',t=.02)
    # cam
    x2,z2=.95,.05;O(ell(x2,z2,.72,.7,46),.04,'#F0923A',t=.07);la(x2-.02,z2+.66,20,.6,-.02);la(x2,z2+.66,150,.5,-.0,'#5FA585');O(ribbon(arc(x2,z2,.52,.5,120,175,12),lambda u:.05*math.sin(math.pi*u)+.01),-.02,'#FFD39A',t=.02)
    # nho
    for i,(a,b) in enumerate([(-1.45,-.35),(-1.1,-.5),(-1.6,-.62),(-1.28,-.75),(.15,-.42),(.45,-.55)]):O(ell(a,b,.24,.24,24),-.14-.01*i,'#7E5AA0' if i<4 else '#7FB069',t=.06);O(ell(a-.07,b+.08,.05,.06,10),-.2-.01*i,'#E8DAF2',t=.012,jit=.001)
    # thùng gỗ
    for i,z3 in enumerate((-.92,-1.36,-1.8)):O(tay(-1.82,z3-.02,1.82,z3+.36,.04),-.26,['#C98B4A','#B57F3C','#C98B4A'][i],t=.06)
    for q in(-1.62,1.62):O(tay(q-.14,-1.86,q+.14,-.52,.03),-.33,'#8A5A2C',t=.05)
    # giọt nước
    for a,b,r in((-.95,-.02,.1),(-.35,.28,.12),(-.2,-.2,.09),(-.72,-.34,.1),(1.2,.18,.1),(.85,-.18,.09),(-.45,-.0,.06)):giot_t(a,b,r,-.2,'#CFEAF6');O(ell(a-r*.3,b,r*.22,r*.3,10),-.235,'#FFFFFF',t=.012,jit=.001)
    sao_t(-1.55,1.2,.34,-.1);sao_t(1.62,1.3,.28,-.1);sao_t(.5,1.62,.22,-.1);sao_t(-1.1,1.68,.16,-.1)
def full_t():
    # mèo no căng bụng, tay xoa bụng, đĩa trống chồng cao
    v=meo_t(-.42,-1.42,.98,CAM_t,.5,-1,'no',.4)
    O(ell(-.42,-1.0,1.24,.86,64),-.0,'#DD8A3C',t=.08);O(ell(-.42,-1.03,.96,.68,56),-.08,'#FFD9A0',t=.05);O(ribbon([(-.46,-1.02),(-.42,-1.06),(-.38,-1.02)],.02),-.12,'#A8501F',t=.014)
    for q in(-1,1):O(ell(-.42+q*.72,-1.72,.33,.2,26),-.16,'#F0B26A',t=.06)
    tay_t([(-1.3,-.2),(-1.55,-.75),(-1.0,-.82)],CAM_t,.16,-.18,.2);tay_t([(.46,-.2),(.72,-.72),(.18,-.72)],CAM_t,.16,-.18,.2)
    # vụn thức ăn quanh miệng
    for a,b in((-.24,1.72),(.26,1.7),(.2,1.6)):v([ell(a,b,.035,.03,8)],-.5,'#8A4A1E',jit=.002)
    # chồng đĩa trống
    for i in range(6):z=-1.72+i*.17;O(ell(1.28,z,.6,.13,36),-.1-.03*i,['#F8EBCF','#5B93A6'][i%2],t=.06)
    z=-.72;O(ell(1.28,z,.62,.17,40),-.32,'#F8EBCF',t=.05);O(ell(1.28,z,.42,.1,36),-.36,'#E0D0AE',t=.02)
    O(ribbon([(1.2,-.68),(1.7,-.3)],.035),-.4,'#B5A48A',t=.04)
def allergic_t():
    # mèo nổi mẩn đỏ, chảy nước mắt vì đậu phộng
    v=meo_t(-.35,-1.55,1.06,KEM_t,.5,-1,'khoc',.3)
    for a,b,r in((-.7,2.42,.08),(-.62,1.72,.1),(-.8,1.95,.06),(.7,2.42,.08),(.66,1.74,.1),(.82,2.0,.06),(0,2.42,.08),(-.2,2.55,.06),(.22,2.56,.06),(-.45,1.62,.06),(.45,1.6,.06),(-.5,.9,.09),(-.62,.6,.08),(.5,1.0,.09),(.6,.66,.07),(-.35,1.15,.06)):v([ell(a,b,r,r*.92,16)],-.44 if b>1.4 else -.26,'#D8281C',t=.02,jit=.004)
    v([ell(0,1.9,.15,.11,20)],-.47,'#D8281C')
    for q in(-1,1):giot_t(-.35+q*.52,.28,.11,-.2);giot_t(-.35+q*.68,-.05,.08,-.2)
    # tô đậu phộng
    O(ell(.75,-1.12,.98,.22,40),-.12,'#8E261C',t=.05)
    for i,(x,z,a) in enumerate(((.45,-.74,-.3),(1.05,-.72,.4),(.75,-.9,.1),(.22,-1.0,.3),(1.28,-1.0,-.3))):lac_t(x,z,.33,-.2-.07*i,a)
    O(kin(arc(.75,-1.12,.96,.23,184,356,34),bez((1.7,-1.2),((1.58,-1.65),(1.3,-1.85),(1.1,-1.86)),(.4,-1.86),((.2,-1.85),(-.08,-1.65),(-.2,-1.2)))),-.58,'#235A52',t=.05)
    lac_t(-.95,-1.62,.42,-.5,.25)
    # tam giác cảnh báo
    x,z=1.36,.9;O(kin([(x-.52,z-.42),(x+.52,z-.42),(x,z+.5)]),-.1,'#D8281C',t=.05);O(kin([(x-.34,z-.32),(x+.34,z-.32),(x,z+.28)]),-.15,'#F0CE86',t=.03);lac_t(x,z-.13,.2,-.19,.9)
def eatout_t():
    # hai mèo ăn ở bàn ngoài quán, sau lưng là mặt tiền có mái hiên và biển nĩa dao
    O(tay(-1.8,-1.4,1.8,1.35,.05),.9,'#F0CE86',t=.08)
    O(hop(-1.55,-1.2,-.2,.7,.04),.84,'#7A3D2C',t=.04);O(hop(-1.44,-1.2,-.3,.6,.03),.8,'#FFD98A',t=.02);O(hop(.35,-.4,1.6,.7,.04),.84,'#7A3D2C',t=.04);O(hop(.45,-.3,1.5,.6,.03),.8,'#FFD98A',t=.02)
    for i in range(8):
        x=-1.9+i*.475;O(kin([(x+.05,1.32),(x+.475-.05*(i==7),1.32),(x+.475,.72)],arc(x+.2375,.72,.2375,.16,0,-180,10)),.62,['#C9402E','#FBF5E6'][i%2],t=.05)
    O(ell(0,1.42,.5,.5,40),.5,'#235A52',t=.06);O(ribbon([(-.16,1.12),(-.16,1.7)],.04),.44,'#FFDB6E',t=.03)
    for d in(-.09,0,.09):O(ribbon([(-.16+d,1.52),(-.16+d,1.76)],.022),.44,'#FFDB6E',t=.03)
    O(ribbon([(-.26,1.52),(-.06,1.52)],.03),.44,'#FFDB6E',t=.03);O(ribbon([(.17,1.12),(.17,1.76)],lambda u:.035+.045*(u>.4)),.44,'#FFDB6E',t=.03)
    meo_t(-1.08,-1.55,.68,DEN_t,.3,-1,'cuoi',.3);meo_t(1.08,-1.55,.68,CAM_t,.3,1,'cuoi',.3)
    # bàn tròn, đồ ăn
    O(ribbon([(0,-1.1),(0,-1.86)],.09),-.1,'#7A3D2C',t=.08);O(ell(0,-1.86,.6,.09,30),-.12,'#7A3D2C',t=.05)
    O(kin(arc(0,-1.08,1.45,.24,180,360,40),[(1.4,-1.32),(1.15,-1.5),(.8,-1.42),(.4,-1.58),(0,-1.46),(-.4,-1.58),(-.8,-1.42),(-1.15,-1.5),(-1.4,-1.32)]),-.24,'#C9402E',t=.04);O(ell(0,-1.06,1.45,.24,50),-.28,'#FBF5E6',t=.04)
    dia_t(-.68,-1.0,.46,-.34);ca_t(-.68,-.92,.34,-.42,'#D98A3A');dia_t(.68,-1.0,.46,-.34);dui_t(.6,-.9,.3,-.42,.3)
    O(kin([(-.1,-1.02),(.1,-1.02),(.12,-.62),(-.12,-.62)]),-.36,'#5FA585',t=.05);O(ell(0,-.42,.17,.17,20),-.38,'#E8604A',t=.04);O(ell(0,-.42,.07,.07,14),-.42,'#F0B840',t=.02)
def snack_t():
    # gói khoai tây chiên lát mở miệng, bánh quy cắn dở, que kẹo
    G=[(-1.5,1.0)]+[(-1.5+2.0*i/12,1.0+(.1 if i%2 else 0)) for i in range(1,12)]+[(.5,1.0),(.42,.6),(.52,-1.1),(.46,-1.6),(-1.5,-1.6),(-1.56,-1.1),(-1.44,.6)]
    lat=lambda x,z,r,a,y,c='#F0B840':(O([(x+r*(1+.05*math.sin(4*t))*math.cos(t)*math.cos(a)-r*.78*math.sin(t)*math.sin(a),z+r*math.cos(t)*math.sin(a)+r*.78*math.sin(t)*math.cos(a)) for t in [i/40*2*math.pi for i in range(40)]],y,c,t=.03),O(ribbon([(x-r*.5*math.cos(a),z-r*.5*math.sin(a)),(x,z+.03),(x+r*.5*math.cos(a),z+r*.5*math.sin(a))],.02),y-.03,'#C98A2A',t=.012))
    for i,(x,z,r,a) in enumerate(((-.5,1.45,.45,.1),(-1.1,1.25,.42,.7),(.1,1.25,.42,-.6))):lat(x,z,r,a,.3-.05*i)
    lat(-.8,1.1,.4,-.3,.14,'#FFD060');lat(-.15,1.1,.4,.4,.09,'#FFD060')
    O(G,.0,'#D8402C',t=.12);O(ell(-.5,-.3,.72,.72,44),-.1,'#FFDB6E',t=.03);lat(-.65,-.2,.4,.4,-.15);lat(-.32,-.42,.4,-.4,-.19,'#F6C850')
    O(hop(-1.5,-1.58,.45,-1.42,.02),-.1,'#8E261C',t=.03)
    # bánh quy cắn dở
    x,z=1.02,-1.02
    P=[]
    for i in range(70):
        t=i/70*2*math.pi;r=.78;px,pz=x+r*math.cos(t),z+r*math.sin(t)
        for bx,bz in((x+.42,z+.72),(x+.72,z+.42)):
            d=math.dist((px,pz),(bx,bz))
            if d<.3:px,pz=x+(px-x)*(.58+.1*math.sin(i*1.4)),z+(pz-z)*(.58+.1*math.sin(i*1.4))
        P.append((px,pz))
    O(P,-.24,'#C98B4A',t=.09)
    for a,b in((-.4,.25),(-.05,.05),(-.35,-.3),(.12,-.42),(.42,-.15),(-.05,.45)):O(ell(x+a,z+b,.1,.09,14),-.31,'#5A3426',t=.04)
    for a,b in((1.62,-.2),(1.8,-.42),(1.45,.0)):O(ell(a,b,.05,.045,8),-.24,'#C98B4A',t=.04)
    # kẹo que
    O(ribbon([(1.12,-.3),(1.3,.6)],.04),-.02,'#FBF5E6',t=.05);O(ell(1.36,1.0,.5,.5,40),-.06,'#5FA585',t=.07);O(ribbon([(1.36+.42*u*math.cos(u*13),1.0+.42*u*math.sin(u*13)) for u in [i/60 for i in range(4,61)]],.045),-.12,'#FBF5E6',t=.02)
    lat(-1.3,-1.62,.34,.2,-.26)
# ---------- mèo đứng, nét mặt chỉnh được ----------
def chi_t(P,w,cong=1):
    """tay, chân, ống: đường P bọc tròn đều, hai đầu tròn, gập gắt vẫn không lòi nét"""
    from shapely.geometry import LineString
    return list(LineString(cr(P) if cong and len(P)>2 else P).buffer(w,quad_segs=8).simplify(.004).exterior.coords)[:-1]
def nhom_t(f,x=0,z=0,s=1,y=0,xoay=0,lat=0):
    """chạy f quanh gốc rồi dời, phóng, xoay (độ, thuận chiều kim đồng hồ), lật cả nhóm"""
    cu=set(bpy.data.objects.keys());f();bpy.context.view_layer.update();V=mathutils.Vector;M=mathutils.Matrix
    T=M.Translation(V((cx+x,cy+y,2.02+z)))@M.Rotation(math.radians(xoay),4,'Y')@M.Diagonal(V((-s if lat else s,s,s,1)))@M.Translation(V((-cx,-cy,-2.02)))
    for o in [o for o in bpy.data.objects if o.name not in cu and not o.parent]:o.matrix_world=T@o.matrix_world
# mắt: e kiểu, p đồng tử (lệch x, lệch z, bán kính), l mí (cao, dốc), b mày (trong, ngoài); miệng m
NET_t={'dau':dict(e='dau',m='meu'),'buon':dict(p=(0,-.07,.12),l=(.1,-.45),b=(2.52,2.36),m='meu'),'gian':dict(p=(0,-.03,.09),l=(.03,.6),b=(2.3,2.55),m='meu'),
    'lo':dict(p=(0,0,.06),b=(2.56,2.42),m='song'),'chan':dict(p=(.0,-.06,.11),l=(.0,0),m='thang'),'ngu':dict(e='ngu',m=None),'soc':dict(p=(0,0,.06),b=(2.62,2.56),m='o'),
    'liec':dict(p=(.13,-.02,.09),l=(.03,.45),b=(2.32,2.52),m='meu'),'lieT':dict(p=(-.13,-.02,.09),l=(.03,.45),b=(2.32,2.52),m='meu'),'xuong':dict(p=(0,-.12,.13),m=None),
    'vui':dict(e='cuoi',m='ha'),'doi':dict(p=(-.12,.03,.09),l=(.03,.5),b=(2.32,2.56),m='meu'),'camon':dict(e='cuoi',m='cuoi'),'diu':dict(p=(.07,.0,.13),m='cuoi'),'nhe':dict(e='ngu',m='o'),'met':dict(p=(0,-.08,.1),l=(-.03,-.3),m='meu'),'tuT':dict(p=(0,.0,.12),l=(.15,-.05),b=(2.52,2.58),m='ha'),'hat':dict(e='dau',m='ha'),'hoi':dict(p=(.09,.09,.1),b=(2.58,2.44),m='song'),'khocn':dict(p=(0,-.05,.12),l=(.12,.35),b=(2.34,2.5),m='meu'),'daT':dict(e='dau',m='rang')}
def net_t(ve,n,nt):
    d=NET_t[n];e=d.get('e','mo');m=d.get('m')
    for o in MAT[-1]+MAT[-2]+(MIENG[-2:] if m else []):o.hide_render=True
    for q in(-1,1):
        X=q*.4
        if e=='mo':
            ve([ell(X,2.12,.25,.26,40)],-.385,'#FFC93C');ve([ell(X,2.12,.21,.22,40)],-.41,'#FFDB6E')
            a,b,r=d['p'];ve([ell(X+a,2.12+b,r,r*1.25,26)],-.44,'#15141B');ve([ell(X+a+r*.4,2.12+b+r*.6,max(.028,r*.32),max(.03,r*.34),12)],-.465,'#FFFFFF',jit=.001)
            if 'l' in d:
                h,k=d['l'];g=lambda x:2.12+h+k*(abs(x)-.4);E=[p for p in ell(X,2.12,.29,.3,60) if p[1]>g(p[0])]
                i=max(range(len(E)),key=lambda j:math.dist(E[j],E[j-1]));E=E[i:]+E[:i];ve([E],-.48,'#3B3848',jit=.001,t=.024)
        if e=='cuoi':ve([ribbon([(X+.215*math.cos(a),2.0+.235*math.sin(a)) for a in [math.radians(8+164*i/22) for i in range(23)]],lambda u:.05*math.sin(math.pi*(.12+.76*u))+.01)],-.41,nt,t=.03,jit=.002)
        if e=='ngu':ve([ribbon([(X+.215*math.cos(a),2.17-.13*math.sin(a)) for a in [math.radians(6+168*i/22) for i in range(23)]],lambda u:.035*math.sin(math.pi*(.12+.76*u))+.01)],-.41,nt,t=.03,jit=.002)
        if e=='dau':ve([chi_t([(q*.62,2.28),(q*.26,2.1),(q*.62,1.94)],.045,0)],-.41,nt,t=.03,jit=.001)
        if 'b' in d:ve([ribbon([(q*.17,d['b'][0]),(q*.42,(d['b'][0]+d['b'][1])/2+.03),(q*.66,d['b'][1])],.042)],-.49,nt,t=.03,jit=.001)
    M='#7A1F18' if nt!='#FFC93C' else '#F29A90'
    if m=='meu':ve([ribbon([(.17*math.cos(a),1.67+.1*math.sin(a)) for a in [math.pi*k/14 for k in range(15)]],.026)],-.42,M,t=.02,jit=.001)
    if m=='cuoi':ve([ribbon([(.2*math.cos(a),1.76-.11*math.sin(a)) for a in [math.pi*k/14 for k in range(15)]],.028)],-.42,M,t=.02,jit=.001)
    if m=='thang':ve([ribbon([(-.16,1.74),(.16,1.74)],.024)],-.42,M,t=.02,jit=.001)
    if m=='song':ve([ribbon([(-.2+.4*i/24,1.73+.035*math.sin(i/24*4*math.pi)) for i in range(25)],.024)],-.42,M,t=.02,jit=.001)
    if m=='o':ve([ell(0,1.7,.08,.09,20)],-.42,'#7A1F18',jit=.001)
    if m=='rang':ve([hop(-.2,1.62,.2,1.8,.05)],-.42,'#FFFFFF',jit=.001);[ve([ribbon([(a,1.62),(a,1.8)],.01)],-.45,'#7A1F18',t=.01,jit=.001) for a in(-.1,0,.1)];ve([ribbon([(-.2,1.71),(.2,1.71)],.01)],-.45,'#7A1F18',t=.01,jit=.001)
    if m=='ha':ve([[(-.17,1.79),(0,1.81),(.17,1.79)]+[(.17*math.cos(a),1.79-.2*math.sin(a)) for a in [math.pi*k/16 for k in range(1,16)]]],-.42,'#8E261C',jit=.001);ve([ell(0,1.65,.085,.04,18)],-.44,'#E0736C',jit=.001)
def dau_t(x,z,s,m=DEN_t,y=0,net=None,xoay=0,them=None,quay=0):
    """riêng cái đầu mèo, tâm ở (x,z). quay: -1 tới 1, mặt ngoảnh sang trái hay phải"""
    cu=set(bpy.data.objects.keys());ve,d=meo(x,z-2.15*s+1.84,y,s,m,1,.6);d={o.name for o in d}
    for o in bpy.data.objects:
        if o.name not in cu and o.name not in d:o.hide_render=True
    if net:net_t(ve,{'cuoi':'vui'}.get(net,net),long_t(m)[2])
    if them:them(ve)
    if quay:
        bpy.context.view_layer.update();V=mathutils.Vector;g=V((cx+x,0,0));k=1-.2*abs(quay);tai={o.name for _,o in TAI}
        T=mathutils.Matrix.Translation(g+V((.2*quay*s,0,0)))@mathutils.Matrix.Diagonal(V((k,1,1,1)))@mathutils.Matrix.Translation(-g)
        for o in [o for o in bpy.data.objects if o.name not in cu and o.name not in tai]:
            if sum((o.matrix_world@V(c)).y for c in o.bound_box)/8<cy+y-.335*s:o.matrix_world=T@o.matrix_world
    if xoay:
        bpy.context.view_layer.update();g=mathutils.Vector((cx+x,0,2.02+z));R=mathutils.Matrix.Translation(g)@mathutils.Matrix.Rotation(math.radians(xoay),4,'Y')@mathutils.Matrix.Translation(-g)
        for o in [o for o in bpy.data.objects if o.name not in cu]:o.matrix_world=R@o.matrix_world
    return ve
def nguoi_t(x,z,s,m=DEN_t,y=.3,net=None,nghieng=0,tt=None,tp=None,ct=None,cp=None,ao=None,yt=-.12,duoi=-1,dau=(0,1.99),nga=0,lat=0,them=None,bung=1,giay=None,quay=0):
    """mèo đứng hai chân, chân ở (x,z), cao khoảng 2.85s. tt tp tay trái phải, ct cp chân, theo tọa độ của mèo"""
    a,b,_=long_t(m);L=lambda P:[(-u,v) for u,v in P];tt=tt or [(-.34,1.45),(-.58,1.15),(-.56,.85)];tp=tp or L(tt if tt[0][0]<0 and tt[-1]==(-.56,.85) else [(-.34,1.45),(-.58,1.15),(-.56,.85)])
    ct=ct or [(-.2,.8),(-.22,.45),(-.22,.14)];cp=cp or [(.2,.8),(.22,.45),(.22,.14)]
    def f():
        if duoi:O(chi_t([(duoi*.25,.72),(duoi*.72,.55),(duoi*.95,.95),(duoi*1.1,1.4)],.095),.16,a)
        for q,P in((-1,ct),(1,cp)):O(chi_t(P,.165),.08+.03*q,a);O(ell(P[-1][0]+.05*q,P[-1][1]-.03,.23,.13,24),.0+.03*q,giay or b,t=.06)
        W=lambda k:kin(bez((-.3*k,1.66),((-.5*k,1.3),(-.56*k*bung,.75),(-.32*k*bung,.6)),(.32*k*bung,.6),((.56*k*bung,.75),(.5*k,1.3),(.3*k,1.66))))
        O(W(1),0,a,t=.05)
        if ao:O([(u,v+.02) for u,v in W(1.07)],-.05,ao,t=.03)
        else:O(ell(0,1.02,.25*bung,.34,30),-.05,b,t=.02)
        for i,P in enumerate((tt,tp)):O(chi_t(P,.125),yt-.02*i,a,t=.05);O(ell(*P[-1],.16,.15,24),yt-.05-.02*i,b,t=.05)
        dau_t(*dau,.72,m,0,net,nghieng,them,quay)
    nhom_t(f,x,z,s,y,nga,lat)
def set_t(x,z,s,a=0,y=-.2,c='#D8281C'):
    """tia sét báo đau"""
    P=[(-.12,.5),(.16,.5),(.04,.12),(.2,.12),(-.14,-.55),(-.03,-.08),(-.19,-.08)];a=math.radians(a)
    O([(x+s*(u*math.cos(a)-v*math.sin(a)),z+s*(u*math.sin(a)+v*math.cos(a))) for u,v in P],y,c,t=.04)
def dau_nhan_t(x,z,s,y,dung=1):
    """dấu tích xanh hoặc dấu chéo đỏ"""
    if dung:O(chi_t([(x-.5*s,z),(x-.12*s,z-.38*s),(x+.55*s,z+.45*s)],.13*s,0),y,'#3F8069',t=.05)
    else:O(chi_t([(x-.42*s,z+.42*s),(x+.42*s,z-.42*s)],.13*s,0),y,'#D8281C',t=.05);O(chi_t([(x-.42*s,z-.42*s),(x+.42*s,z+.42*s)],.13*s,0),y-.03,'#D8281C',t=.05)
def muiten_t(P,w,y,c='#D8402C',r=2.6):
    """mũi tên theo đường P"""
    Q=cr(P) if len(P)>2 else P;a,b=Q[-1],Q[max(0,len(Q)-4)] if len(Q)>3 else Q[0];L=math.dist(a,b);dx,dz=(a[0]-b[0])/L,(a[1]-b[1])/L
    from shapely.geometry import LineString,Polygon
    k=w*r;h=Polygon([(a[0]+dx*k*1.1,a[1]+dz*k*1.1),(a[0]-dz*k,a[1]+dx*k),(a[0]+dz*k,a[1]-dx*k)]);g=LineString(Q).buffer(w,cap_style='flat').union(h).buffer(-.012).buffer(.024,quad_segs=5).simplify(.004)
    O(list((g if g.geom_type=='Polygon' else max(g.geoms,key=lambda i:i.area)).exterior.coords)[:-1],y,c,t=.05)
def dongho_t(x,z,r,y,h1=90,h2=0,quat=None,c='#C9402E'):
    """đồng hồ; h1 kim dài, h2 kim ngắn (độ, tính từ 12 giờ), quat: (từ, tới, màu) tô khoảng thời gian"""
    O(ell(x,z,r,r,44),y,c,t=.07);O(ell(x,z,r*.84,r*.84,40),y-.05,'#FFFFFF',t=.03)
    if quat:O([(x,z)]+[(x+r*.8*math.sin(math.radians(a)),z+r*.8*math.cos(math.radians(a))) for a in [quat[0]+(quat[1]-quat[0])*i/30 for i in range(31)]],y-.08,quat[2],t=.02)
    for i in range(12):a=math.radians(30*i);O(ell(x+r*.7*math.sin(a),z+r*.7*math.cos(a),r*.045*(1.6 if i%3==0 else 1),r*.045*(1.6 if i%3==0 else 1),10),y-.1,'#2C2A39',t=.014,jit=.001)
    for d,l,w in((h1,.6,.045),(h2,.4,.065)):a=math.radians(d);O(chi_t([(x,z),(x+r*l*math.sin(a),z+r*l*math.cos(a))],r*w,0),y-.13,'#2C2A39',t=.02,jit=.001)
    O(ell(x,z,r*.09,r*.09,12),y-.16,'#C9402E',t=.02)
def nghi_t(P,x,z,y,rx=.6,rz=.42):
    """bong bóng nghĩ: P là các chấm nối tới đầu"""
    for a,b,r in P:O(ell(a,b,r,r,20),y,'#FFFFFF',t=.04)
    O([(x+rx*(1+.09*abs(math.sin(4*t)))*math.cos(t),z+rz*(1+.12*abs(math.sin(4*t)))*math.sin(t)) for t in [i/80*2*math.pi for i in range(80)]],y,'#FFFFFF',t=.04)
def trang_t(x,z,r,y,c='#F0CE86'):O(kin(arc(x,z,r,r,60,300,30),[(x+r*.5*math.cos(t)*1.0+r*.0,z+r*.866*math.sin(t)) for t in [math.radians(270-180*i/20) for i in range(21)]]),y,c,t=.05)
def mattroi_t(x,z,r,y):
    for i in range(10):a=i*math.pi/5;O([(x+r*1.15*math.cos(a-.13),z+r*1.15*math.sin(a-.13)),(x+r*1.6*math.cos(a),z+r*1.6*math.sin(a)),(x+r*1.15*math.cos(a+.13),z+r*1.15*math.sin(a+.13))],y,'#F0923A',t=.04)
    O(ell(x,z,r,r,36),y-.02,'#F0B840',t=.05)
def nhietke_t(x,z,s,y,a=0,muc=1):
    def f():
        O(chi_t([(0,-.6),(0,.9)],.2,0),0,'#5B93A6',t=.05);O(ell(0,-.75,.32,.32,30),.01,'#5B93A6',t=.05);O(chi_t([(0,-.6),(0,.9)],.14,0),-.05,'#FFFFFF',t=.03);O(ell(0,-.75,.25,.25,30),-.06,'#D8281C',t=.04);O(chi_t([(0,-.7),(0,-.6+1.4*muc)],.075,0),-.09,'#D8281C',t=.03)
        for i in range(6):O(ribbon([(.08,-.3+i*.22),(.2,-.3+i*.22)],.014),-.09,'#2C2A39',t=.014)
    nhom_t(f,x,z,s,y,a)
def giuong_t(y=.5,c='#5B93A6',cd='#2F5E72',z=-.35):
    """giường nhìn từ chân: thành giường, gối ở sau; gọi chan_t để đắp chăn sau khi đặt mèo"""
    O(tay(-1.75,-1.3,1.75,z+1.15,.3),y,'#8A5A2C',t=.08);O(tay(-1.05,z-.05,1.05,z+.75,.28),y-.07,'#FFFFFF',t=.1)
def chan_t(y=-.1,c='#5B93A6',z=-.6,v='#CFE6E0'):
    O(tay(-1.72,-1.72,1.72,z,.2),y,c,t=.1);O(tay(-1.74,z-.26,1.74,z+.06,.08),y-.06,v,t=.06)
    for i in range(7):O([(-1.38+i*.46,z-.95),(-1.28+i*.46,z-.8),(-1.18+i*.46,z-.95),(-1.28+i*.46,z-1.1)],y-.07,v if i%2 else '#E9B24A',t=.02)
    for q in(-1,1):O(tay(q*1.66-.12,-1.92,q*1.66+.12,z+.1,.05),y-.08,'#7A3D2C',t=.08)
def lich_t(x,z,w,h,y,cot=5,hang=4):
    """tờ lịch treo, trả về hàm tâm ô (cột, hàng)"""
    O(tay(x-w,z-h,x+w,z+h,.05),y+.03,'#B5A48A',t=.05);O(tay(x-w,z-h+.03,x+w,z+h,.05),y,'#FFFFFF',t=.04);O(tay(x-w-.02,z+h-.42,x+w+.02,z+h+.02,.05),y-.03,'#C9402E',t=.05)
    for q in(-.55,.55):O(chi_t([(x+q*w,z+h-.12),(x+q*w,z+h+.14)],.05,0),y-.08,'#2C2A39',t=.05)
    g=lambda i,j:(x-w+2*w*(i+.5)/cot,z+h-.42-(2*h-.42)*(j+.5)/hang)
    for i in range(cot):
        for j in range(hang):a,b=g(i,j);O(hop(a-w/cot*.78,b-(h-.21)/hang*.78,a+w/cot*.78,b+(h-.21)/hang*.78,.03),y-.03,'#EBDDBD',t=.014)
    return g
def rang_t(x,z,s,y):
    O([(x+s*a,z+s*b) for a,b in kin(bez((-.5,.3),((-.5,.7),(-.15,.62),(0,.5)),((.15,.62),(.5,.7),(.5,.3)),((.5,-.0),(.4,-.2),(.34,-.55)),((.28,-.8),(.14,-.7),(.1,-.35)),((.05,-.2),(-.05,-.2),(-.1,-.35)),((-.14,-.7),(-.28,-.8),(-.34,-.55)),((-.4,-.2),(-.5,0),(-.5,.3))))],y,'#FFFFFF',t=.05)
def bang_t(x,z,s,y,a=0):
    """miếng băng dán"""
    def f():O(chi_t([(-.4,0),(.4,0)],.2,0),0,'#E9B98A',t=.04);O(hop(-.17,-.17,.17,.17,.03),-.04,'#F8EBCF',t=.02);[O(ell(p,q,.025,.025,8),-.03,'#B5784A',t=.014,jit=.001) for p in(-.42,-.3,.3,.42) for q in(-.07,.07)]
    nhom_t(f,x,z,s,y,a)
def boil_t():
    # mèo đứng hẳn bên trái nồi, cầm muôi khuấy
    def noi():
        for x in(-1.0,-.35,.35,1.0):lua_t(x,-1.72,.48,-.1)
        O(tay(-1.7,-1.9,1.7,-1.66,.06),-.2,'#2C2A39',t=.1)
        O(kin(bez((-1.45,.12),((-1.45,-.6),(-1.4,-1.32),(-1.1,-1.34)),(1.1,-1.34),((1.4,-1.32),(1.45,-.6),(1.45,.12)))),-.12,'#DDF0EE',t=.05)
        P=[(-1.4+2.8*i/40,-.16+.07*abs(math.sin(i*.62))) for i in range(41)]
        O(kin(P,bez((1.38,-.2),((1.36,-.7),(1.3,-1.24),(1.06,-1.26)),(-1.06,-1.26),((-1.3,-1.24),(-1.36,-.7),(-1.38,-.2)))),-.17,'#7FBCCB',t=.04)
        for x,z,a in((-.78,-.86,.25),(.02,-.92,-.2),(.8,-.84,.3)):
            O([(x+.3*math.sin(t)*math.cos(a)-(.38*math.cos(t)*(1.1 if math.cos(t)>0 else .92))*math.sin(a),z+.3*math.sin(t)*math.sin(a)+(.38*math.cos(t)*(1.1 if math.cos(t)>0 else .92))*math.cos(a)) for t in [i/40*2*math.pi for i in range(40)]],-.24,'#E59A56',t=.07);O(ell(x-.09,z+.12,.06,.09,12),-.3,'#FFFFFF',t=.014)
        for x,z,r in((-1.18,-.5,.08),(-.4,-.38,.1),(.42,-.36,.09),(1.16,-.45,.1),(-.38,-1.08,.07),(.42,-1.1,.07),(-1.05,-.14,.13),(-.6,-.08,.1),(.1,-.1,.14),(.66,-.1,.1),(1.12,-.12,.12)):O([ell(x,z,r,r,18),ell(x,z,r*.5,r*.5,12)],-.3,'#FFFFFF',t=.03,jit=.001)
        O(ribbon([(-1.5,.12),(1.5,.12)],.06),-.32,'#5B93A6',t=.06)
        for q in(-1,1):O([ell(q*1.62,-.12,.24,.18,22),ell(q*1.62,-.12,.13,.08,16)],-.16,'#2F5E72',t=.06)
    nhom_t(noi,.78,-.58,.68,-.05)
    nguoi_t(-1.12,-1.86,1.12,CAM_t,.5,'xuong',6,tp=[(.34,1.42),(.78,1.3),(1.12,1.62)],tt=[(-.34,1.42),(-.62,1.15),(-.36,.92)],yt=-.3,duoi=0,them=mu_t,ao='#3F8069')
    O(chi_t([(.12,.34),(.42,-.72)],.05,0),-.42,'#8A5A2C',t=.05);O(ell(.45,-.76,.2,.14,24),-.45,'#8A5A2C',t=.07);O(ell(.45,-.73,.14,.08,20),-.5,'#5A3A1C',t=.02);khoi_t(.75,-.3,1.3,.1,.09);khoi_t(1.35,-.3,1.3,.1,.09)

# ---------- chủ đề Sức khỏe ----------
def headache_t():
    ve=meo_t(0,-1.85,1.02,CAM_t,.5,1,'dau',.4)
    ve([ell(0,2.5,.42,.16,30)],-.42,'#D8281C',t=.02)
    for q in(-1,1):O(chi_t([(q*.75,-1.1),(q*1.4,-.85),(q*1.22,-.1),(q*.86,.3)],.17),-.2,'#DD8A3C',t=.06);O(ell(q*.82,.42,.25,.23,26),-.27,'#F0B26A',t=.06)
    set_t(-.55,1.62,.62,28);set_t(0,1.55,.72,0);set_t(.55,1.62,.62,-28);set_t(-1.4,1.05,.55,62);set_t(1.4,1.05,.55,-62)
def fever_t():
    giuong_t();ve=dau_t(-.15,.18,.92,KEM_t,.35,'met',-6)
    for q in(-1,1):O(ell(-.15+q*.6,-.1,.2,.15,24),-.16,'#E2572F',t=.02)
    # khăn mát trên trán, giọt mồ hôi
    O(tay(-.72,.44,.42,.74,.09),-.16,'#8FC9E0',t=.07);O(hop(-.7,.5,.4,.54,.01),-.21,'#FFFFFF',t=.014)
    chan_t(-.1,'#C9402E',-.55,'#F0CE86');nhietke_t(1.28,.5,1.15,-.35,14,1.0)
    for a,h in((-1.2,1.0),(-.75,1.18),(-.2,1.18)):khoi_t(a,h-.05,.62,.1,.08)
    giot_t(-1.2,.3,.1,-.1);giot_t(-1.32,-.1,.08,-.1)
def cough_t():
    # ban đêm, che miệng ho sù sụ
    O(tay(.25,.35,1.75,1.85,.08),.6,'#7A3D2C',t=.08);O(tay(.37,.47,1.63,1.73,.04),.54,'#23475A',t=.04);trang_t(1.08,1.15,.36,.48);[sao_t(a,b,.1,.48) for a,b in((.62,1.45),(.6,.75),(1.45,.7))]
    ve=meo_t(-.55,-1.85,1.08,DEN_t,.3,-1,'dau',.4)
    ve([ell(0,1.68,.2,.15,26)],-.45,'#8E261C');ve([ell(0,1.62,.1,.05,16)],-.47,'#E0736C')
    O(chi_t([(-1.2,-1.0),(-1.35,-.55),(-.85,-.38)],.16),-.35,'#2C2A39',t=.06);O(ell(-.72,-.36,.23,.2,24),-.42,'#4A4660',t=.06)
    # tiếng ho bật ra
    x,z=1.02,-.62;P=[(x+(.62 if i%2==0 else .36)*math.cos(i*math.pi/9),z+(.5 if i%2==0 else .3)*math.sin(i*math.pi/9)) for i in range(18)];O(P,-.1,'#F0923A',t=.04);O([(x+(u-x)*.66,z+(v-z)*.66) for u,v in P],-.15,'#F0CE86',t=.03)
    for a,b,r in((.02,-.3,.07),(.2,-.45,.09),(.12,-.12,.05),(1.72,-.2,.07),(1.78,-.85,.06),(.32,-.95,.06)):O(ell(a,b,r,r,14),-.25,'#8FC9E0',t=.04)
    for q,d in((-1,0),(1,0)):
        for r in(.0,.16):O(ribbon(arc(-.55+q*(1.02+r),.1,.2,.4,-50 if q>0 else 130,50 if q>0 else 230,12),.03),-.1,'#D8281C',t=.03)
def appointment_t():
    g=lich_t(-.35,.2,1.42,1.45,.2);a,b=g(3,1);O(ell(a,b,.36,.34,36),.12,'#5B93A6',t=.02);rang_t(a,b,.3,.07)
    for i,j in((0,0),(1,0),(2,0),(3,0),(4,0),(0,1),(1,1),(2,1)):p,q=g(i,j);O(chi_t([(p-.13,q-.12),(p+.13,q+.12)],.025,0),.13,'#B5A48A',t=.02)
    O([ell(a,b,.44,.42,40),ell(a,b,.35,.33,40)],.04,'#D8281C',t=.04)
    dongho_t(1.12,-1.02,.72,-.1,0,270,c='#235A52')
    O(chi_t([(a+.36,b-.36),(1.55,-.1)],.075,0),-.15,'#F0B840',t=.07);O([(a+.28,b-.28),(a+.43,b-.3),(a+.32,b-.42)],-.17,'#2C2A39',t=.06)
def medicine_t():
    # lọ thuốc, viên thuốc, thìa siro cạnh bát cơm đã ăn xong
    O(tay(-1.05,-1.5,.35,.75,.16),0,'#D9772E',t=.12);O(tay(-1.15,.7,.45,1.3,.08),-.03,'#FFFFFF',t=.14);[O(ribbon([(-1.0+i*.17,.78),(-1.0+i*.17,1.22)],.014),-.12,'#B5A48A',t=.014) for i in range(9)]
    O(tay(-.98,-1.05,.28,.3,.05),-.09,'#FFFFFF',t=.03);O([(-.47,.12),(-.23,.12),(-.23,-.23),(.12,-.23),(.12,-.5),(-.23,-.5),(-.23,-.87),(-.47,-.87),(-.47,-.5),(-.82,-.5),(-.82,-.23),(-.47,-.23)],-.13,'#D8281C',t=.03)
    def vien(x,z,a,c):nhom_t(lambda:(O(chi_t([(-.22,0),(.22,0)],.17,0),0,'#FFFFFF',t=.1),O(kin(arc(-.22,0,.175,.175,90,270,14),[(.0,-.175),(.0,.175)]),-.04,c,t=.1)),x,z,1,-.35,a)
    vien(-1.4,-1.5,-20,'#D8281C');vien(-.75,-1.68,12,'#5B93A6');vien(.05,-1.62,-35,'#3F8069')
    for a,b in((.5,-1.72),(-1.72,-1.1)):O(ell(a,b,.17,.13,20),-.35,'#FFFFFF',t=.08);O(ribbon([(a-.12,b),(a+.12,b)],.014),-.41,'#B5A48A',t=.014)
    # bát rỗng
    O(ell(1.22,-.62,.62,.15,34),-.2,'#F8EBCF',t=.05);O(ell(1.22,-.62,.52,.1,34),-.24,'#E0D0AE',t=.02);O(kin(arc(1.22,-.62,.62,.15,184,356,26),bez((1.84,-.62),((1.8,-1.05),(1.6,-1.22),(1.45,-1.24)),(.99,-1.24),((.84,-1.22),(.64,-1.05),(.6,-.62)))),-.3,'#5B93A6',t=.05)
    for d in(0,.13):O(chi_t([(.75+d,-.5),(1.55+d,.35)],.03,0),-.33,'#6B4436',t=.04)
def recover_t():
    # ốm nằm giường, mũi tên, rồi khỏe lại đi chơi
    def om():giuong_t();dau_t(0,.15,.95,CAM_t,.35,'met');O(tay(-.55,.42,.55,.72,.09),-.15,'#8FC9E0',t=.07);chan_t(-.1,'#8E98AD',-.55,'#CFD6DE');O(chi_t([(.1,-.3),(.75,-.05)],.055,0),-.22,'#FFFFFF',t=.05);O(ell(.78,-.04,.08,.08,14),-.25,'#D8281C',t=.05)
    nhom_t(om,-1.05,-.95,.52,.2)
    muiten_t([(-1.3,.35),(-.95,.95),(-.2,1.05)],.11,.1,'#3F8069')
    mattroi_t(1.45,1.45,.27,.5)
    nguoi_t(.95,-1.85,1.05,CAM_t,.2,'vui',5,tt=[(-.34,1.42),(-.75,1.6),(-.85,2.1)],tp=[(.34,1.42),(.75,1.6),(.85,2.1)],ct=[(-.2,.8),(-.35,.45),(-.3,.14)],cp=[(.2,.8),(.5,.62),(.62,.35)],duoi=1,ao='#3F8069')
def ban_chan_t(x,z,s,y,c,d,a=0):
    """lòng bàn chân mèo"""
    def f():
        O(ell(0,0,.5,.56,34),0,c,t=.08);O(ell(0,-.13,.24,.19,24),-.05,d,t=.03);[O(ell(p,q,.1,.12,16),-.05,d,t=.03) for p,q in((-.3,.16),(-.1,.31),(.1,.31),(.3,.16))]
    nhom_t(f,x,z,s,y,a)
def hurt_t():
    # ngồi bệt, hai bàn chân sưng đỏ chìa ra trước, giày để bên
    ve=meo_t(0,-1.5,.98,DEN_t,.6,1,'dau',.4)
    for q in(-1,1):
        O(chi_t([(q*.4,-1.0),(q*.9,-1.15)],.22,0),-.1,'#2C2A39',t=.06);O(ell(q*.95,-1.1,.72,.76,40),-.18,'#F0923A',t=.03);O(ell(q*.95,-1.1,.64,.69,40),-.21,'#D8281C',t=.03);ban_chan_t(q*.95,-1.1,1.0,-.27,'#2C2A39','#F29080',q*14)
        for a,r in((40,1),(75,1),(5,1)):t=math.radians(a);O(chi_t([(q*(.95+.8*math.cos(t)),-1.1+.84*math.sin(t)),(q*(.95+.95*math.cos(t)),-1.1+1.03*math.sin(t))],.04,0),-.3,'#D8281C',t=.04)
        O(chi_t([(q*.5,-.35),(q*.72,-.55),(q*.55,-.82)],.13),-.35,'#2C2A39',t=.05);O(ell(q*.55,-.86,.18,.16,20),-.42,'#4A4660',t=.05)
        giot_t(q*1.18,.8,.11,-.1,a=q*.4)
def healthy_t():
    nguoi_t(-.75,-1.85,1.2,CAM_t,.35,'vui',0,tt=[(-.34,1.42),(-.85,1.3),(-.75,1.85)],tp=[(.34,1.42),(.62,1.15),(.7,.8)],ao='#3F8069',duoi=0)
    O(ell(-1.62,-.1,.27,.2,24),-.1,'#DD8A3C',t=.06)
    tim_t(1.15,1.12,.045,.1,'#D8281C');dau_nhan_t(1.15,1.12,.5,-.02);O(chi_t([(.9,1.12),(1.09,.93),(1.42,1.34)],.065,0),-.06,'#FFFFFF',t=.03)
    dia_t(.72,-1.12,1.12,-.3);ca_t(.62,-.98,.72,-.42)
    cai_t(1.4,-.98,.36,-.46);cai_t(1.62,-1.12,.3,-.52);cachua_t(-.08,-1.18,.17,-.5);O(kin(arc(.28,-1.28,.2,.12,0,360,24)),-.52,'#F0CE86',t=.03)
    ban_t(-1.45,-.25,w=1.85)
def workout_t():
    m=[(-.34,1.42),(-.8,1.55),(-.82,2.25)]
    nguoi_t(0,-1.85,1.14,DEN_t,.35,'daT',0,tt=m,tp=[(-u,v) for u,v in m],ct=[(-.2,.8),(-.45,.5),(-.42,.14)],cp=[(.2,.8),(.45,.5),(.42,.14)],ao='#C9402E',yt=-.3,giay='#FFFFFF',them=lambda ve:(ve([bez((-.8,2.5),((-.3,2.7),(.3,2.7),(.8,2.5)),(.82,2.68),((.3,2.88),(-.3,2.88),(-.82,2.68)))],-.37,'#F0B840',t=.04)))
    O(chi_t([(-1.75,.84),(1.75,.84)],.055,0),-.05,'#B5A48A',t=.07)
    for q in(-1,1):O(tay(q*1.4-.11,.2,q*1.4+.11,1.48,.06),-.12,'#235A52',t=.16);O(tay(q*1.66-.09,.42,q*1.66+.09,1.26,.06),-.12,'#E9B24A',t=.14);giot_t(q*.95,1.42,.11,-.1,a=-q*.5);giot_t(q*.62,1.75,.09,-.1,a=-q*.3)
def getenoughsleep_t():
    # trái: ngủ có chút xíu, mệt lả, gạch chéo. phải: ngủ kín cả đêm, dấu tích
    dongho_t(-1.3,1.18,.46,.2,60,60,(0,60,'#5B93A6'));dau_t(-1.3,-.35,.62,DEN_t,.2,'met',-8);dau_nhan_t(-1.3,-1.35,.62,0,0)
    for q in(-1,1):O(ribbon(arc(-1.3+q*.25,-.47,.15,.1,200,340,10),.03),-.15,'#8A86A0',t=.02)
    O(ribbon([(-.62,-1.75),(-.62,1.75)],.02),.3,'#B5A48A',t=.02)
    dongho_t(.62,1.12,.6,.2,0,210,(-60,210,'#5B93A6'));trang_t(-.2,1.45,.24,.2);mattroi_t(1.55,1.4,.18,.2)
    nhom_t(lambda:(giuong_t(),dau_t(0,.12,.92,CAM_t,.35,'ngu',8),chan_t(-.1,'#3B5F8A',-.5,'#CFE6E0')),.65,-.3,.66,0)
    dau_nhan_t(.65,-1.72,.52,-.1)
def injury_t():
    # cầu thủ bó bột chân, chống nạng, bóng nằm một chỗ
    nguoi_t(-.35,-1.8,1.18,CAM_t,.3,'buon',-6,tp=[(.34,1.42),(.72,1.25),(.85,.95)],tt=[(-.34,1.42),(-.6,1.15),(-.5,.8)],cp=[(.2,.8),(.42,.6),(.62,.42)],ao='#3F8069',duoi=0,yt=-.35)
    O(chi_t([(.12,-1.12),(.55,-1.3)],.27,0),-.25,'#FFFFFF',t=.12);[O(ribbon([(.08+i*.16,-.86-i*.07),(-.02+i*.16,-1.36-i*.07)],.014),-.32,'#B5A48A',t=.014) for i in range(4)];O(ell(.78,-1.36,.2,.17,22),-.22,'#F0B26A',t=.06)
    # nạng
    O(chi_t([(.72,-.05),(1.0,-1.82)],.055,0),-.15,'#8A5A2C',t=.06);O(chi_t([(.98,-.0),(1.0,-1.82)],.055,0),-.12,'#8A5A2C',t=.06);O(chi_t([(.6,.02),(1.08,.06)],.1,0),-.2,'#C9402E',t=.08);O(chi_t([(.78,-.62),(1.02,-.62)],.05,0),-.18,'#8A5A2C',t=.06)
    bang_t(-.62,.98,.42,-.35,-30)
    x,z,r=1.42,-1.42,.42;O(ell(x,z,r,r,40),-.3,'#FFFFFF',t=.08);O([(x+.15*math.sin(i*2*math.pi/5),z+.15*math.cos(i*2*math.pi/5)) for i in range(5)],-.36,'#2C2A39',t=.02);[O(ell(x+.33*math.sin(i*2*math.pi/5+.63),z+.33*math.cos(i*2*math.pi/5+.63),.08,.08,8),-.36,'#2C2A39',t=.02) for i in range(5)]
def bong_tuyet_t(x,z,r,y,c='#8FC9E0'):
    from shapely.geometry import LineString
    from shapely.ops import unary_union
    P=lambda k,a:(x+r*k*math.cos(a),z+r*k*math.sin(a));L=[]
    for i in range(6):
        a=i*math.pi/3;L.append(LineString([(x,z),P(1,a)]).buffer(r*.12))
        for d in(-1,1):L.append(LineString([P(.5,a),(P(.5,a)[0]+r*.36*math.cos(a+d*.8),P(.5,a)[1]+r*.36*math.sin(a+d*.8))]).buffer(r*.09))
    O(list(unary_union(L).simplify(.004).exterior.coords)[:-1],y,c,t=.04)
def catchacold_t():
    # trời tuyết không mặc áo khoác: hắt hơi, sổ mũi, run
    ve=meo_t(-.15,-1.8,1.1,DEN_t,.4,-1,'dau',.4)
    ve([ell(0,1.9,.17,.12,22)],-.47,'#D8281C');ve([ell(0,1.6,.19,.13,24)],-.45,'#8E261C')
    for q in(-1,1):giot_t(-.15+q*.24,.0,.085,-.22,'#8FC9E0')
    # khăn giấy
    O([(.0,-.62),(.42,-.95),(.95,-.72),(1.05,-.25),(.78,-.38),(.6,-.05),(.38,-.32),(.1,-.18)],-.3,'#FFFFFF',t=.04);O(chi_t([(.75,-1.35),(1.1,-1.1),(.68,-.72)],.16),-.38,'#2C2A39',t=.06);O(ell(.62,-.66,.22,.2,22),-.45,'#4A4660',t=.06)
    for a,b,r in((-1.5,1.35,.34),(1.45,1.3,.36),(0,1.78,.2),(-1.62,.1,.24),(1.65,.25,.22),(-1.65,-.55,.2),(1.68,-.45,.2)):bong_tuyet_t(a,b,r,.1)
    for q in(-1,1):
        for d in(0,.16):O(ribbon([(-.15+q*(1.2+d+.04*math.sin(i*1.3)),-1.55+i*.09) for i in range(10)],.028),-.0,'#5B93A6',t=.03)
def dieu_t(x,z,s,y,a=0,khoi=1):
    def f():
        O(hop(-.75,-.1,.45,.1,.03),0,'#FFFFFF',t=.08);O(hop(-.75,-.105,-.3,.105,.03),-.03,'#D9893A',t=.08);O(hop(.42,-.1,.56,.1,.04),-.02,'#D8281C',t=.09)
    nhom_t(f,x,z,s,y,a)
def habit_t():
    # bảng theo dõi: ngày nào cũng lặp lại đúng những việc đó, ô nào cũng tô kín
    O(tay(-1.75,-1.35,1.8,1.8,.08),.3,'#8A5A2C',t=.08);O(tay(-1.65,-1.25,1.7,1.7,.05),.24,'#FFFFFF',t=.04)
    for j,z in enumerate((1.18,.22,-.74)):
        O(ell(-1.18,z,.4,.4,34),.18,['#CFE6E0','#F0CE86','#CFE6E0'][j],t=.03)
        for i in range(5):
            x=-.5+i*.47;O(tay(x-.19,z-.24,x+.19,z+.24,.04),.18,['#D8281C','#E9B24A','#5B93A6'][j],t=.04);O(chi_t([(x-.09,z),(x-.02,z-.08),(x+.1,z+.09)],.026,0),.13,'#FFFFFF',t=.02)
        if j<2:O(ribbon([(-1.55,z-.48),(1.6,z-.48)],.016),.18,'#B5A48A',t=.014)
    dieu_t(-1.12,1.12,.5,.12,-20);khoi_t(-.98,1.2,.42,.1,.04)
    # ly nước ngọt, tay cầm chơi game
    O([(-1.36,.42),(-1.0,.42),(-1.06,-.06),(-1.3,-.06)],.12,'#C9402E',t=.05);O(hop(-1.4,.4,-.96,.48,.02),.09,'#FFFFFF',t=.05);O(chi_t([(-1.16,.46),(-1.08,.66)],.025,0),.12,'#5B93A6',t=.03)
    O(hop(-1.44,-.8,-.92,-.52,.12),.12,'#2C2A39',t=.05);[O(chi_t([(-1.18+q*.17,-.72),(-1.18+q*.22,-.92)],.085),.13,'#2C2A39',t=.05) for q in(-1,1)];O(hop(-1.36,-.69,-1.2,-.64,.01),.07,'#FFFFFF',t=.02);O(hop(-1.305,-.745,-1.255,-.585,.01),.06,'#FFFFFF',t=.02);O(ell(-1.08,-.62,.035,.035,10),.07,'#E9B24A',t=.02);O(ell(-1.02,-.7,.035,.035,10),.07,'#D8281C',t=.02)
    # vòng lặp mỗi ngày và mèo làm theo quán tính
    muiten_t([(1.05+.52*math.cos(math.radians(a)),-1.25+.52*math.sin(math.radians(a))) for a in range(200,-70,-15)],.085,-.1,'#3F8069');dau_t(1.05,-1.28,.27,DEN_t,-.1,'chan')
def can_t(x,z,s,y):
    def f():O(tay(-.75,-.12,.75,.14,.06),0,'#5B93A6',t=.3);O(kin(arc(0,.1,.34,.26,0,180,20)),-.17,'#FFFFFF',t=.03);O(chi_t([(0,.12),(-.17,.27)],.02,0),-.2,'#D8281C',t=.02)
    nhom_t(f,x,z,s,y)
def loseweight_t():
    # béo thành thon: cùng một con mèo trên cân, mũi tên đi xuống
    O(ell(-1.05,-.92,.86,.74,44),.2,'#DD8A3C',t=.08);O(ell(-1.05,-.95,.62,.56,40),.14,'#F0B26A',t=.03)
    nguoi_t(-1.05,-1.72,.8,CAM_t,.35,'buon',0,tt=[(-.8,1.25),(-1.1,.95),(-1.0,.65)],tp=[(.8,1.25),(1.1,.95),(1.0,.65)],yt=-.2,duoi=0,dau=(0,2.25));can_t(-1.05,-1.78,1.0,.1)
    nguoi_t(1.15,-1.72,.86,CAM_t,.35,'vui',0,tt=[(-.32,1.42),(-.66,1.2),(-.4,.92)],tp=[(.32,1.42),(.7,1.6),(.75,2.05)],bung=.72,duoi=1);can_t(1.15,-1.78,1.0,.1)
    muiten_t([(-1.3,1.55),(-.5,1.45),(.35,1.05)],.13,.0,'#3F8069')
def pain_t():
    # nhăn nhó, đau nhói ở vai, hông và đầu gối, tay ôm chỗ đau
    nguoi_t(0,-1.88,1.24,CAM_t,.35,'daT',8,tt=[(-.34,1.42),(-.75,1.3),(-.4,1.0)],tp=[(.34,1.42),(.05,1.3),(-.28,1.5)],yt=-.4,duoi=0,ct=[(-.2,.8),(-.24,.45),(-.24,.14)],cp=[(.2,.8),(.44,.5),(.26,.14)])
    for x,z,k in((-.55,-.02,.8),(.42,-.95,.95)):
        for r,c,d in((.34,'#F0923A',0),(.23,'#E2572F',-.03),(.12,'#B51F14',-.06)):O(ell(x,z,r*k,r*k,30),-.2+d,c,t=.03)
    for x,z,s_,a in((-1.15,.15,.7,60),(-1.25,-.3,.5,95),(1.0,-.62,.7,-60),(1.1,-1.1,.6,-95),(1.05,1.35,.5,-40),(-1.0,1.5,.5,40)):set_t(x,z,s_,a)
# ---------- chủ đề Cảm xúc ----------
def roi_t(x,z,s,y,c='#2C2A39'):
    """đường rối, chỉ sự rối trí"""
    P=[(x+s*((.42+.2*math.sin(1.7*t))*math.cos(t)+.3*math.sin(.37*t)),z+s*((.32+.14*math.cos(2.3*t))*math.sin(t))) for t in [i/160*7*math.pi for i in range(161)]]
    for i in range(0,160,8):O(chi_t(P[i:i+9],.045*s,0),y-.006*(i//8),c,t=.014,jit=0)
def vali_t(x,z,s,y,c='#5B93A6'):
    def f():
        O([hop(-.3,.4,.3,.95,.12),hop(-.18,.3,.18,.82,.08)],.05,'#7A3D2C',t=.06);O(tay(-.72,-.6,.72,.6,.14),0,c,t=.12)
        for q in(-.42,.42):O(hop(q-.07,-.59,q+.07,.59,.02),-.07,'#7A3D2C',t=.03);O(hop(q-.12,.12,q+.12,.32,.03),-.1,'#E9B24A',t=.03)
    nhom_t(f,x,z,s,y)
def to_t(x,z,w,h,y,a=0,ve=None):
    """tờ giấy, ve: hàm vẽ nội dung quanh (0,0)"""
    def f():
        O(tay(-w,-h,w,h,.03),0,'#FFFFFF',t=.04);O(tay(-w-.02,-h-.05,w-.02,h-.05,.03),.04,'#B5A48A',t=.03)
        if ve:ve()
    nhom_t(f,x,z,1,y,a)
def excited_t():
    # hai mèo con nhảy cẫng cạnh vali, nghĩ tới chuyến đi biển
    h=[(-.34,1.42),(-.72,1.65),(-.78,2.15)];g=[(-u,v) for u,v in h]
    nghi_t([(-.35,.72,.07),(-.15,.9,.1)],.1,1.4,.5,1.0,.46)
    mattroi_t(-.42,1.52,.13,.42);O(kin([(-.6,1.12),(.85,1.12)],arc(.3,1.12,.55,.12,0,180,14)[1:-1]),.43,'#F0CE86',t=.03);O(tay(-.62,1.02,.8,1.14,.04),.4,'#5B93A6',t=.03)
    O(ribbon([(.35,1.15),(.42,1.38),(.4,1.6)],.03),.4,'#7A3D2C',t=.03)
    for a in(15,60,110,160,-15,195):q=math.radians(a);O(ribbon([(.4+.27*u*math.cos(q),1.6+.27*u*math.sin(q)-.12*u*u) for u in [i/6 for i in range(7)]],lambda u:.05*math.sin(math.pi*min(1,u*.9+.1))),.37-.003*a/15,'#3F8069',t=.02)
    nguoi_t(-1.05,-1.55,.8,CAM_t,.3,'vui',-6,tt=h,tp=g,ct=[(-.2,.8),(-.5,.62),(-.62,.32)],cp=[(.2,.8),(.48,.55),(.4,.2)],ao='#C9402E',duoi=0)
    nguoi_t(1.05,-1.42,.8,KEM_t,.3,'vui',6,tt=h,tp=g,ct=[(-.2,.8),(-.48,.55),(-.4,.2)],cp=[(.2,.8),(.5,.62),(.62,.32)],ao='#5B93A6',duoi=0)
    vali_t(0,-1.36,.68,-.1,'#E9B24A')
    for x in(-1.05,1.05):
        for d in(-.35,0,.35):O(chi_t([(x+d,-1.82),(x+d*1.15,-1.66)],.026,0),.1,'#F0923A',t=.03)
def ghe_t(x,z,s,y):
    def f():O(tay(-.62,-.1,.62,1.25,.12),.2,'#7A3D2C',t=.06);O(tay(-.74,-.12,.74,.08,.06),0,'#8A5A2C',t=.14);[O(chi_t([(q*.62,-.1),(q*.66,-.85)],.06,0),.02,'#7A3D2C',t=.07) for q in(-1,1)]
    nhom_t(f,x,z,s,y)
def nervous_t():
    # ngồi chờ phỏng vấn: cà vạt, ôm hồ sơ, gối run, ba người chấm đang nhìn trong bong bóng nghĩ
    ghe_t(-.55,-1.05,.95,.4)
    nguoi_t(-.55,-1.8,1.0,DEN_t,.2,'lo',0,tt=[(-.34,1.4),(-.62,1.1),(-.2,.98)],tp=[(.34,1.4),(.62,1.1),(.2,.98)],ao='#FFFFFF',duoi=0,yt=-.34)
    O([(-.63,-.28),(-.47,-.28),(-.45,-.85),(-.55,-.98),(-.65,-.85)],-.02,'#C9402E',t=.03);O(tay(-.92,-1.12,-.18,-.62,.04),-.06,'#D9A865',t=.06)
    for q in(-1,1):
        for d in(0,.14):O(ribbon([(-.55+q*(.62+d)+.045*math.sin(i*1.4),-1.75+i*.075) for i in range(9)],.026),-.1,'#D8281C',t=.03)
        giot_t(-.55+q*.86,.62,.1,.0,a=q*.4);giot_t(-.55+q*.95,.25,.075,.0,a=q*.4)
    nghi_t([(.35,.72,.07),(.55,.9,.1)],1.0,1.38,.45,.85,.5)
    for i,m in enumerate((KEM_t,CAM_t,KEM_t)):dau_t(.5+.5*i,1.45,.25,m,.4,'gian')
    O(tay(.3,1.05,1.7,1.24,.03),.2,'#8A5A2C',t=.05)
    dongho_t(1.25,-.05,.42,.1,350,300,c='#235A52')
def disappointed_t():
    # cầm bài bị gạch đỏ, trong đầu là cúp vàng đã vỡ mộng
    nguoi_t(-.5,-1.85,1.12,CAM_t,.3,'buon',-8,tt=[(-.36,1.35),(-.62,.98),(-.42,.62)],tp=[(.36,1.35),(.75,1.12),(1.0,.98)],ao='#5B93A6',duoi=0,yt=-.4)
    def nd():
        for i in range(3):O(ribbon([(-.36,.3-.3*i),(.1,.3-.3*i)],.035),-.03,'#B5A48A',t=.014);dau_nhan_t(.32,.3-.3*i,.26,-.04,0)
        O(chi_t([(-.3,.58),(.3,.58)],.045,0),-.03,'#D8281C',t=.02)
    to_t(1.02,-.72,.6,.78,-.2,8,nd)
    nghi_t([(.28,.78,.07),(.5,.95,.1)],1.08,1.4,.45,.75,.48)
    # cúp mờ bị gạch
    def cup():O(kin(bez((-.3,.32),((-.28,-.05),(-.1,-.12),(0,-.12)),((.1,-.12),(.28,-.05),(.3,.32)))),0,'#E9B24A',t=.04);O(hop(-.05,-.3,.05,-.08,.01),.01,'#B57F2E',t=.03);O(hop(-.2,-.38,.2,-.27,.03),0,'#7A3D2C',t=.04);[O(ribbon(bez((q*.28,.24),((q*.5,.26),(q*.45,-.02),(q*.16,.0))),.035),.03,'#B57F2E',t=.03) for q in(-1,1)]
    nhom_t(cup,1.08,1.42,.95,.36);O(chi_t([(.62,1.7),(1.52,1.1)],.05,0),.25,'#D8281C',t=.04)
    giot_t(-.86,.14,.075,-.25)
def embarrassed_t():
    # mèo kia chìa tay chào, mình quên tên, đỏ mặt che má
    ve=meo_t(-.8,-1.8,.96,KEM_t,.4,-1,'hoi',.2);ve([ell(0,2.42,.3,.09,24)],-.4,'#F09080',t=.02)
    for q in(-1,1):ve([ell(q*.6,1.78,.26,.2,26)],-.45,'#E2452F');giot_t(-.8+q*.98,.85,.1,.0,a=q*.4)
    for q in(-1,1):O(chi_t([(-.8+q*.6,-1.05),(-.8+q*.92,-.72),(-.8+q*.7,-.3)],.15),-.35,'#F8EBCF',t=.06);O(ell(-.8+q*.64,-.22,.2,.19,24),-.42,'#F0C98C',t=.06)
    nguoi_t(1.2,-1.8,.86,DEN_t,.0,'cuoi',0,tt=[(-.34,1.4),(-.7,1.15),(-1.05,1.15)],ao='#3F8069',duoi=0,yt=-.3)
    # thẻ tên trống trong bong bóng nghĩ
    nghi_t([(-.35,1.12,.06),(-.12,1.28,.08)],.5,1.5,.5,.62,.36);dau_t(.3,1.5,.2,DEN_t,.42);[O(ell(.62+i*.17,1.46,.05,.05,12),.4,'#D8281C',t=.03) for i in range(3)]
def jealous_t():
    # liếc sang con cá khổng lồ của mèo bên cạnh, mình chỉ có con cá tí hon
    nguoi_t(-1.05,-1.85,.98,DEN_t,.3,'liec',0,tt=[(-.34,1.4),(-.62,1.15),(-.3,.95)],tp=[(.34,1.4),(.62,1.15),(.3,.95)],duoi=0,yt=-.34)
    ca_t(-1.05,-.72,.22,-.2,'#8E98AD')
    for q in(-1,1):O(ell(-1.05+q*.42,-.08,.13,.09,18),-.3,'#5FA585',t=.02)
    nguoi_t(.95,-1.85,.98,CAM_t,.4,'vui',0,tt=[(-.34,1.4),(-.75,1.5),(-.8,2.4)],tp=[(.34,1.4),(.75,1.5),(.8,2.4)],duoi=0,yt=.05)
    ca_t(.85,1.15,1.02,.1,'#E9B24A');[sao_t(a,b,r,.0) for a,b,r in((-.25,1.75,.18),(1.8,1.75,.16),(.3,1.78,.12))]
def confident_t():
    # trên sân khấu, đèn rọi, ưỡn ngực chống hông, khán giả phía dưới
    for q in(-1,1):O(kin([(q*1.88,1.88),(q*1.0,1.88)],bez((q*1.0,1.88),((q*1.05,.6),(q*1.5,.1),(q*1.62,-1.1))),[(q*1.88,-1.1)]),.35,'#C9402E',t=.08);[O(ribbon(bez((q*(1.25+.2*i),1.8),((q*(1.3+.2*i),.8),(q*(1.6+.1*i),.2),(q*(1.68+.07*i),-1.0))),.018),.29,'#8E261C',t=.02) for i in range(3)]
    O([(-.18,1.9),(.18,1.9),(1.0,-1.12),(-1.0,-1.12)],.6,'#F0CE86',t=.03);O(tay(-1.88,-1.4,1.88,-1.05,.05),.1,'#8A5A2C',t=.1);O(tay(-1.9,1.68,1.9,1.92,.08),.2,'#8E261C',t=.08)
    nguoi_t(0,-1.12,.98,DEN_t,.2,'tuT',0,tt=[(-.34,1.42),(-.82,1.15),(-.4,.82)],tp=[(.34,1.42),(.82,1.15),(.4,.82)],ct=[(-.2,.8),(-.36,.45),(-.4,.14)],cp=[(.2,.8),(.36,.45),(.4,.14)],ao='#5B93A6',duoi=0)
    O([(( .2 if i%2==0 else .085)*math.sin(i*math.pi/5),-.1+(.2 if i%2==0 else .085)*math.cos(i*math.pi/5)) for i in range(10)],.08,'#F0B840',t=.03)
    for x,h in((-1.35,.3),(-.68,.22),(0,.3),(.68,.22),(1.35,.3)):
        z=-2.0+h;O([(x-.3,z-.25),(x-.33,z+.42),(x-.14,z+.27),(x+.14,z+.27),(x+.33,z+.42),(x+.3,z-.25)],-.2,'#2C2A39',t=.06)
def lonely_t():
    # một mèo ngồi thui thủi, nhóm mèo khác chơi bóng với nhau ở xa
    O(ell(.83,.16,1.0,.24,44),.62,'#8DB07A',t=.06)
    h=[(-.34,1.42),(-.72,1.65),(-.78,2.15)];g=[(-u,v) for u,v in h]
    nguoi_t(.2,.2,.38,CAM_t,.5,'vui',6,tt=h,tp=g,ao='#C9402E',duoi=0)
    nguoi_t(.85,.36,.38,KEM_t,.52,'vui',-4,tt=h,tp=g,ao='#5B93A6',duoi=0,ct=[(-.2,.8),(-.5,.62),(-.62,.32)],cp=[(.2,.8),(.48,.55),(.4,.2)])
    nguoi_t(1.46,.16,.38,CAM_t,.5,'vui',-8,tt=h,tp=g,ao='#E9B24A',duoi=0)
    O(ell(.6,1.66,.17,.17,26),.4,'#D8281C',t=.08);O(ribbon(arc(.6,1.66,.17,.06,180,360,12),.02),.33,'#FFFFFF',t=.02)
    O(ell(-.9,-1.72,.95,.16,40),.4,'#8E98AD',t=.05)
    ve=meo_t(-.95,-1.68,.72,DEN_t,.1,-1,'buon',.4);giot_t(-1.32,-.4,.065,-.28)
def grateful_t():
    # mèo kia bê giúp thùng đồ nặng, mình chắp tay cúi đầu cảm ơn
    nguoi_t(-1.12,-1.85,.94,CAM_t,.2,'camon',13,tt=[(-.34,1.4),(-.6,1.0),(-.07,1.12)],tp=[(.34,1.4),(.6,1.0),(.07,1.12)],ao='#C9402E',duoi=0,yt=-.5,nga=7,dau=(.06,1.8))
    nguoi_t(.98,-1.85,1.08,DEN_t,.4,'vui',-5,tt=[(-.34,1.4),(-.74,1.1),(-.62,.62)],tp=[(.34,1.4),(.74,1.1),(.62,.62)],duoi=0,yt=-.34,ao='#5B93A6',ct=[(-.2,.8),(-.34,.45),(-.36,.14)],cp=[(.2,.8),(.34,.45),(.36,.14)])
    # thùng đầy đồ
    O(tay(.3,-1.32,1.66,-.45,.03),-.05,'#D9A865',t=.24);O([(.3,-.47),(.98,-.47),(.86,-.68),(.12,-.68)],-.2,'#C48F4C',t=.04);O([(.98,-.47),(1.66,-.47),(1.84,-.68),(1.1,-.68)],-.21,'#C48F4C',t=.04);O(hop(.86,-1.3,1.1,-1.08,.01),-.19,'#F0CE86',t=.02)
    O(tay(.44,-.6,.68,-.1,.02),.04,'#3F8069',t=.06);O(tay(.7,-.6,.86,-.1,.02),.06,'#C9402E',t=.06);O(ell(1.3,-.4,.2,.2,24),.05,'#E9B24A',t=.06)
    for x in(.36,1.6):O(ell(x,-1.2,.17,.15,20),-.24,'#4A4660',t=.05)
    giot_t(.12,.95,.085,-.1,a=.5);giot_t(1.86,.95,.085,-.1,a=-.5)
def hoi_t(x,z,s,y,c='#D8281C',xoay=0):
    """dấu hỏi"""
    nhom_t(lambda:(O(chi_t([(-.26,.42),(-.17,.64),(.05,.72),(.26,.56),(.23,.32),(.03,.12),(.0,-.12)],.085),0,c,t=.05),O(ell(0,-.38,.105,.105,18),0,c,t=.05)),x,z,s,y,xoay)
def upset_t():
    # khoanh tay, ngoảnh mặt đi chỗ khác, mèo kia không hiểu vì sao mình bị giận
    # mèo giận là chính: to, đứng trước, mây dông trên đầu, mắt rơm rớm. mèo kia nhỏ, lùi sau, chỉ một dấu hỏi nhỏ
    nguoi_t(-.55,-1.88,1.24,DEN_t,.1,'doi',-9,tt=[(-.34,1.38),(-.62,1.02),(-.05,1.02),(.24,1.12)],tp=[(.34,1.38),(.62,1.0),(.05,.9),(-.26,.94)],ao='#C9402E',duoi=0,yt=-.2,quay=-1,dau=(-.06,1.99))
    giot_t(-1.2,.2,.08,-.62)
    may_t(-.62,1.62,.42,.2,'#5C5160');O([(-.5,1.5),(-.3,1.5),(-.42,1.3),(-.28,1.3),(-.6,.98),(-.52,1.22),(-.66,1.22)],.1,'#F0B840',t=.04)
    nguoi_t(1.22,-1.75,.76,CAM_t,.5,'lo',8,tt=[(-.34,1.4),(-.7,1.08),(-.86,1.36)],tp=[(.34,1.4),(.6,1.08),(.72,1.36)],ao='#5B93A6',duoi=0,yt=-.3,quay=-.5)
    hoi_t(1.3,.8,.42,.4,'#8E98AD',8)
def bored_t():
    # ở nhà cả ngày: chống cằm bên bàn, ngoài cửa sổ trời đẹp, đồ chơi vứt đó
    O(tay(-1.85,.05,-.35,1.8,.06),.6,'#8A5A2C',t=.08);O(tay(-1.72,.18,-.48,1.67,.03),.54,'#8FC9E0',t=.03);mattroi_t(-1.32,1.25,.17,.48);O(hop(-1.13,.18,-1.05,1.67,.01),.45,'#8A5A2C',t=.04);O(hop(-1.72,.85,-.48,.93,.01),.44,'#8A5A2C',t=.04)
    dongho_t(1.3,1.25,.48,.5,0,90,(0,270,'#CFE6E0'),c='#235A52')
    nguoi_t(.3,-1.95,1.12,CAM_t,.25,'chan',16,ao='#8E98AD',tt=[(-.34,1.3),(-.6,1.1),(-.7,.95)],tp=[(.4,1.2),(.95,1.0),(.62,1.6)],yt=-.4,duoi=0,dau=(.02,1.92))
    ban_t(-.92,-.3);O(chi_t([(-1.0,-.82),(-.55,-.8),(-.15,-.8)],.13,0),-.42,'#DD8A3C',t=.06);O(ell(-1.08,-.81,.17,.14,20),-.48,'#F0B26A',t=.05)
    for q in(-1,1):O(tay(q*1.5-.12,-1.9,q*1.5+.12,-1.2,.03),-.2,'#8A5A2C',t=.08)
    # cuộn len lăn lóc, tháp gỗ xếp dở
    O(ell(1.45,-.68,.24,.24,28),-.4,'#C9402E',t=.08);[O(ribbon(arc(1.45,-.68+.08*i,.22,.1,200,340,10),.016),-.46,'#F29080',t=.014) for i in(-1,0,1,2)];O(ribbon(bez((1.25,-.85),((1.0,-.95),(.85,-.75),(.7,-.88))),.018),-.42,'#C9402E',t=.03)
def confused_t():
    # đọc câu hỏi mà rối tung, gãi đầu
    nguoi_t(-.45,-1.85,1.15,KEM_t,.3,'hoi',14,tt=[(-.34,1.42),(-.85,1.55),(-.72,2.22)],tp=[(.34,1.38),(.7,1.12),(.95,1.0)],ao='#E9B24A',duoi=0,yt=-.42)
    def nd():
        # đề toán hình: hình đố, các ô chọn, mũi tên loạn
        O(kin([(-.4,.1),(.0,.6),(.4,.1)]),-.03,'#5B93A6',t=.02);O(ell(0,.25,.12,.12,18),-.06,'#F0B840',t=.02)
        for i,c in enumerate(('#C9402E','#3F8069','#E9B24A')):O(ell(-.32,-.15-.2*i,.06,.06,12),-.03,'#2C2A39',t=.014);O(ribbon([(-.16,-.15-.2*i),(.38,-.15-.2*i)],.03),-.03,'#B5A48A',t=.014)
    to_t(1.0,-.72,.56,.8,-.15,6,nd)
    roi_t(.55,1.35,.95,.0,'#C9402E');[O(ell(a,b,r,r,12),.0,'#C9402E',t=.03) for a,b,r in((.0,.95,.04),(.12,1.05,.055))]
    giot_t(-1.45,.6,.1,.0,a=.4)
def may_t(x,z,s,y,c):
    O([p for p in kin(bez((x-s,z-s*.3),((x-s*1.35,z-.0*s),(x-s*.95,z+s*.35),(x-s*.65,z+s*.2)),((x-s*.55,z+s*.7),(x+s*.1,z+s*.75),(x+s*.2,z+s*.35)),((x+s*.45,z+s*.6),(x+s*.9,z+s*.4),(x+s*.8,z+s*.1)),((x+s*1.3,z+s*.1),(x+s*1.2,z-s*.32),(x+s*.9,z-s*.3))))],y,c,t=.06)
def relieved_t():
    # nhận thư báo tin tốt, đặt tay lên ngực thở phào, mây đen dạt đi, nắng lên
    may_t(-1.2,1.35,.48,.4,'#6E7890');giot_t(-1.45,.85,.07,.4);giot_t(-1.12,.8,.07,.4);mattroi_t(1.3,1.35,.3,.45)
    nguoi_t(-.35,-1.85,1.12,CAM_t,.3,'nhe',-5,tt=[(-.34,1.4),(-.7,1.05),(-.08,1.12)],tp=[(.34,1.38),(.72,1.1),(.98,1.02)],ao='#CFE6E0',duoi=0,yt=-.32)
    # hơi thở phào
    for a,b,r in((.3,.02,.11),(.62,.1,.16),(1.05,.24,.22)):may_t(a,b,r,-.3,'#CFE6E0')
    def nd():tim_t(0,.3,.014,-.03);dau_nhan_t(0,-.18,.62,-.04)
    to_t(1.15,-.82,.52,.68,-.15,6,nd)
def annoyed_t():
    # đang đọc sách thì loa hàng xóm ầm ầm: bịt tai, cau mày
    ve=meo_t(-.85,-1.75,1.0,DEN_t,.35,-1,'gian',.2)
    for q in(-1,1):O(chi_t([(-.85+q*.6,-.95),(-.85+q*1.0,-.5),(-.85+q*.88,.35)],.15),-.2,'#2C2A39',t=.06);O(ell(-.85+q*.82,.62,.25,.27,24),-.28,'#4A4660',t=.06)
    # sách mở
    for q in(-1,1):O([(-.85,-1.8),(-.85+q*.75,-1.68),(-.85+q*.75,-1.12),(-.85,-1.24)],-.3,'#8E261C',t=.05);O([(-.85+q*.02,-1.72),(-.85+q*.68,-1.62),(-.85+q*.68,-1.05),(-.85+q*.02,-1.16)],-.35,'#FFFFFF',t=.03);[O(ribbon([(-.85+q*.14,-1.3-.12*i),(-.85+q*.56,-1.23-.12*i)],.02),-.39,'#B5A48A',t=.012) for i in range(3)]
    # loa thùng
    O(tay(.95,-1.85,1.88,.35,.08),.1,'#7A3D2C',t=.14)
    for z,r in((-.18,.26),(-1.12,.42)):O(ell(1.42,z,r,r,34),.0,'#2C2A39',t=.05);O(ell(1.42,z,r*.72,r*.72,30),-.04,'#5C5160',t=.03);O(ell(1.42,z,r*.3,r*.3,20),-.08,'#E9B24A',t=.03)
    for r in(.35,.62,.89):O(ribbon(arc(1.02,-.6,r,r*1.25,135,225,18),.05),-.1,'#D8281C',t=.04)
    for x,z,s in((.6,1.05,.9),(1.4,1.2,1.0)):O(ell(x,z,.17*s,.13*s,20),.05,'#D8281C',t=.05);O(chi_t([(x+.14*s,z),(x+.14*s,z+.55*s)],.035,0),.1,'#D8281C',t=.05);O([(x+.12*s,z+.58*s),(x+.45*s,z+.36*s),(x+.42*s,z+.2*s),(x+.12*s,z+.36*s)],.08,'#D8281C',t=.05)
def cheerup_t():
    # mèo buồn được bạn khoác vai, tặng bóng bay, mây tan có nắng
    nguoi_t(-.72,-1.85,1.05,KEM_t,.4,'buon',-8,tt=[(-.34,1.38),(-.58,1.0),(-.45,.7)],ao='#8E98AD',duoi=0)
    nguoi_t(.78,-1.85,1.05,CAM_t,.3,'vui',-8,tt=[(-.34,1.42),(-.8,1.42),(-1.08,1.5)],tp=[(.34,1.42),(.72,1.35),(.78,1.8)],ao='#E9B24A',duoi=0,yt=-.4)
    giot_t(-1.12,.05,.075,-.2)
    O(ribbon(bez((1.6,.1),((1.5,.5),(1.7,.6),(1.55,1.0))),.016),.0,'#7A3D2C',t=.02);O([(1.52+.34*math.cos(t),1.4+.4*math.sin(t)) for t in [i/40*2*math.pi for i in range(40)]],-.02,'#D8281C',t=.08)
    for q in(-1,1):O(ribbon(arc(1.52+q*.12,1.44,.06,.08,8,172,8),.018),-.08,'#FFFFFF',t=.02)
    O(ribbon(arc(1.52,1.36,.17,.14,200,340,12),.02),-.08,'#FFFFFF',t=.02)
    mattroi_t(-.35,1.5,.25,.5);may_t(-1.15,1.35,.42,.4,'#8E98AD')
def stressedout_t():
    # ôm đầu giữa đống hóa đơn, ví rỗng
    ve=meo_t(0,-1.55,1.0,DEN_t,.5,1,'daT',.2)
    for q in(-1,1):O(chi_t([(q*.68,-.85),(q*1.15,-.45),(q*.82,.42)],.16),-.1,'#2C2A39',t=.06);O(ell(q*.72,.66,.24,.23,24),-.17,'#4A4660',t=.06)
    roi_t(0,1.65,.72,.1,'#D8281C')
    for q in(-1,1):khoi_t(q*1.2,.75,.7,.2,.08);giot_t(q*1.25,.3,.1,-.1,a=q*.4)
    ban_t(-1.5,-.2)
    def hd():
        for i in range(4):O(ribbon([(-.26,.38-.16*i),(.0,.38-.16*i)],.025),-.03,'#B5A48A',t=.012);O(ribbon([(.1,.38-.16*i),(.27,.38-.16*i)],.03),-.03,'#5C5160',t=.012)
        O(hop(-.3,-.46,.3,-.28,.03),-.03,'#D8281C',t=.02)
    for i in range(6):O(tay(-1.75,-1.5+i*.09,-.95,-1.43+i*.09,.02),-.28-.01*i,['#FFFFFF','#EBDDBD'][i%2],t=.06)
    for x,z,a,y in((-1.35,-.55,-14,-.3),(-.62,-1.12,10,-.42),(1.5,-.6,14,-.3)):to_t(x,z,.38,.55,y,a,hd)
    # ví mở rỗng, đúng một đồng xu
    O([(.1,-1.5),(1.12,-1.5),(1.06,-1.02),(.16,-1.02)],-.45,'#5A2A20',t=.05);O([(.06,-1.55),(1.16,-1.55),(1.12,-1.2),(.1,-1.2)],-.52,'#8E4A34',t=.06);xu_t(1.4,-1.42,.16,-.5,.9)

# ---------- chủ đề Đi lại ----------
def banh_t(x,z,r,y):O(ell(x,z,r,r,30),y,'#2C2A39',t=.1);O(ell(x,z,r*.52,r*.52,24),y-.07,'#F8EBCF',t=.03);O(ell(x,z,r*.2,r*.2,14),y-.1,'#B5A48A',t=.02)
def oto_t(x,z,s,y,c,m=None,net=None,lat=0):
    """ô tô nhìn ngang, đầu xe bên phải, m: màu lông mèo lái"""
    def f():
        O(kin(bez((-1.3,-.1),((-1.3,.15),(-1.1,.18),(-.8,.2)),((-.6,.6),(-.45,.75),(-.2,.75)),(.3,.75),((.55,.75),(.7,.5),(.85,.2)),((1.2,.16),(1.35,.05),(1.35,-.15)),(1.35,-.4),(-1.3,-.4))),0,c,t=.12)
        O(kin(bez((-.62,.2),((-.5,.5),(-.35,.62),(-.2,.62)),(.25,.62),((.42,.62),(.55,.42),(.64,.2)))),-.07,'#CFEAF0',t=.02)
        if m is not None:dau_t(.16,.36,.27,m,.0,net)
        O(hop(-.06,.18,.0,.64,.01),-.24,c,t=.04) if m is None else None
        O(ribbon([(-1.28,-.05),(1.34,-.05)],.02),-.08,'#FBF5E6',t=.02);O(ell(1.27,-.08,.09,.1,14),-.1,'#F0CE86',t=.04);O(ell(-1.26,-.04,.06,.1,14),-.1,'#D8281C',t=.04)
        for q in(-.75,.78):banh_t(q,-.42,.27,-.1)
    nhom_t(f,x,z,s,y,0,lat)
def buyt_t(x,z,s,y,c='#C9402E',cua=0,nguoi=(),lat=0):
    """xe buýt nhìn ngang, đầu xe bên phải. cua: 1 thì cửa mở ở giữa"""
    def f():
        O(tay(-1.9,-.75,1.9,1.0,.18),0,c,t=.14);O(hop(-1.88,-.2,1.88,-.08,.02),-.09,'#FBF5E6',t=.02)
        for i,a in enumerate((-1.68,-1.0,-.32,.36)):
            if cua and i==2:continue
            O(tay(a,.08,a+.58,.78,.07),-.09,'#CFEAF0',t=.02)
        for i,m in nguoi:dau_t(-1.39+.68*i,.4,.3,m,-.05,'cuoi')
        O(tay(1.2,.0,1.84,.8,.07),-.09,'#CFEAF0',t=.02)
        if cua:O(tay(-.34,-.7,.32,.82,.04),-.1,'#23475A',t=.02);O(hop(-.42,-.72,-.32,.84,.02),-.13,'#7A3D2C',t=.05);O(hop(.3,-.72,.4,.84,.02),-.13,'#7A3D2C',t=.05)
        O(ell(1.82,-.42,.08,.12,14),-.1,'#F0CE86',t=.04);O(hop(-1.92,-.5,-1.82,-.28,.02),-.1,'#D8281C',t=.04)
        for q in(-1.15,1.1):banh_t(q,-.75,.32,-.1)
    nhom_t(f,x,z,s,y,0,lat)
def trambuyt_t(x,z,s,y):
    """biển trạm xe buýt, hình xe không chữ"""
    def f():
        O(chi_t([(0,-1.6),(0,.9)],.06,0),.03,'#8E98AD',t=.06);O(tay(-.46,.5,.46,1.4,.1),0,'#3B5F8A',t=.06);O(tay(-.3,.75,.3,1.2,.06),-.05,'#FFFFFF',t=.03);O(tay(-.23,.95,.23,1.12,.02),-.08,'#3B5F8A',t=.02);[O(ell(q*.17,.74,.07,.07,12),-.08,'#FFFFFF',t=.03) for q in(-1,1)]
    nhom_t(f,x,z,s,y)
def duong_t(z,y=.2,h=.3):O(tay(-1.9,z-h,1.9,z,.04),y,'#5C5160',t=.06);[O(hop(-1.75+i*.62,z-h/2-.025,-1.4+i*.62,z-h/2+.025,.01),y-.05,'#F8EBCF',t=.02) for i in range(6)]
def ghim_t(x,z,s,y,c='#D8281C'):
    """ghim bản đồ"""
    O([(x+s*a,z+s*b) for a,b in kin(bez((0,-.6),((-.12,-.25),(-.42,-.05),(-.42,.25)),((-.42,.8),(.42,.8),(.42,.25)),((.42,-.05),(.12,-.25),(0,-.6))))],y,c,t=.06);O(ell(x,z+s*.25,s*.17,s*.17,18),y-.05,'#FFFFFF',t=.03)
def nhaga_t(x,z,s,y,c='#E9B24A'):
    """nhà ga có đồng hồ và đầu tàu"""
    def f():
        O(tay(-.8,-.6,.8,.35,.03),0,c,t=.08);O([(-.95,.32),(.95,.32),(.55,.72),(-.55,.72)],-.03,'#8E261C',t=.08);dongho_t(0,.5,.26,-.08,60,0);O(tay(-.36,-.6,.36,.18,.16),-.06,'#23475A',t=.03)
        O(tay(-.26,-.55,.26,.1,.1),-.1,'#3F8069',t=.06);O(hop(-.18,-.22,.18,.02,.03),-.14,'#CFEAF0',t=.02);[O(ell(q*.15,-.38,.05,.05,12),-.14,'#F0CE86',t=.02) for q in(-1,1)]
    nhom_t(f,x,z,s,y)
def nhanho_t(x,z,s,y,c='#F6E3BC'):
    def f():O(tay(-.6,-.6,.6,.2,.02),0,c,t=.08);O([(-.8,.15),(.8,.15),(0,.85)],-.04,'#C9402E',t=.08);O(hop(-.14,-.6,.14,-.1,.03),-.06,'#7A3D2C',t=.03);[O(hop(q*.38-.12,-.2,q*.38+.12,.04,.01),-.06,'#F0B840',t=.02) for q in(-1,1)]
    nhom_t(f,x,z,s,y)
def trafficjam_t():
    # ba làn xe nối đuôi, đèn đỏ, tài xế ngán ngẩm
    for z in(.42,-.62,-1.66):O(tay(-1.9,z-.2,1.9,z+.1,.03),.5,'#5C5160',t=.05)
    cs=['#C9402E','#5B93A6','#E9B24A','#3F8069','#E8793A','#3B5F8A','#8E4A34','#5FA585'];ms=[CAM_t,DEN_t,KEM_t]
    for j,z in enumerate((.72,-.32,-1.36)):
        for i in range(3):oto_t(-1.28+i*1.24+(.08 if j%2 else -.04),z,.46,.3-.25*j,cs[(i+3*j)%8],ms[(i+j)%3],['chan','gian','met'][(i+2*j)%3])
    O(chi_t([(1.55,.9),(1.55,1.3)],.05,0),.5,'#2C2A39',t=.05);O(tay(1.3,1.1,1.8,1.92,.1),.4,'#2C2A39',t=.1);O(ell(1.55,1.7,.15,.15,20),.33,'#E2281C',t=.05);O(ell(1.55,1.48,.09,.09,16),.33,'#6A5A30',t=.03);O(ell(1.55,1.28,.09,.09,16),.33,'#2F5A48',t=.03)
    for x,z in((-1.2,1.35),(.05,1.4)):
        for a in(-30,0,30):t=math.radians(90+a);O(chi_t([(x+.12*math.cos(t),z+.12*math.sin(t)),(x+.34*math.cos(t),z+.34*math.sin(t))],.032,0),.2,'#D8281C',t=.04)
def missthebus_t():
    # xe đã chạy, mèo đuổi theo với tay
    O(tay(-.25,.05,1.9,.2,.04),.55,'#5C5160',t=.05);buyt_t(.95,.78,.6,.4)
    for a,b,r in((-.42,.32,.13),(-.68,.42,.1),(-.9,.36,.07)):may_t(a,b,r,.3,'#B5A48A')
    for z in(.65,.95,1.2):O(chi_t([(-.75,z),(-.38,z)],.025,0),.3,'#8E98AD',t=.03)
    trambuyt_t(-1.45,.38,.95,.5)
    nguoi_t(-.4,-1.8,.84,CAM_t,.1,'soc',10,tt=[(-.34,1.4),(-.75,1.2),(-.7,.8)],tp=[(.34,1.42),(.8,1.6),(1.25,1.85)],ct=[(-.2,.8),(-.55,.6),(-.95,.62)],cp=[(.2,.8),(.62,.62),(.66,.2)],ao='#5B93A6',nga=8,duoi=0,yt=-.3)
    O(tay(-1.9,-1.9,1.9,-1.72,.04),.4,'#8E98AD',t=.05)
    for x,z in((-1.25,-1.5),(-1.5,-1.32),(-1.05,-1.62)):O(ell(x,z,.12,.08,14),.05,'#D9C7A0',t=.03)
    giot_t(-1.0,.55,.085,.0,a=.6);giot_t(-1.12,.22,.07,.0,a=.9)
def maybay_t(x,z,s,y,a=0,c='#FFFFFF'):
    def f():
        O(kin(bez((-1.0,.1),((-.6,.26),(.6,.26),(.95,.05)),((1.05,-.05),(.9,-.18),(.7,-.18)),(-.7,-.12),(-1.0,.1))),0,c,t=.06);O([(-1.0,.08),(-1.2,.55),(-.95,.55),(-.68,.14)],-.02,'#5B93A6',t=.05);O([(.15,-.02),(-.35,-.6),(-.12,-.6),(.45,-.04)],-.06,'#5B93A6',t=.05);O([(.1,.18),(-.2,.55),(0,.55),(.38,.18)],.04,'#5B93A6',t=.05);[O(ell(-.45+i*.24,.06,.05,.05,10),-.05,'#23475A',t=.02) for i in range(5)]
    nhom_t(f,x,z,s,y,a)
def delay_t():
    # bảng giờ bay: chuyến của mình bị đẩy từ giờ xanh sang giờ đỏ, mèo ngồi chờ trên vali
    O(tay(-1.85,.2,1.85,1.88,.08),.3,'#23303F',t=.1);maybay_t(-1.2,1.12,.5,.2,-12)
    dongho_t(-.12,1.08,.46,.2,0,270,c='#3F8069');muiten_t([(.42,1.08),(.82,1.08)],.055,.16,'#F0923A');dongho_t(1.32,1.08,.46,.2,0,330,(270,330,'#F0803A'),c='#D8281C')
    vali_t(-.62,-1.3,.82,.2,'#5B93A6');vali_t(1.25,-1.42,.6,.2,'#E9B24A')
    nguoi_t(.3,-1.88,.78,DEN_t,.1,'chan',14,tt=[(-.34,1.4),(-.62,1.1),(-.5,.8)],tp=[(.34,1.3),(.72,1.1),(.5,1.55)],yt=-.4,ao='#C9402E',duoi=0)
def luggage_t():
    # xe đẩy chất vali cao ngất, mèo è cổ đẩy
    O(chi_t([(-.72,.55),(-.62,-1.42),(1.6,-1.42)],.06,0),.1,'#8E98AD',t=.08)
    for x in(-.35,1.35):banh_t(x,-1.66,.19,.0)
    vali_t(.5,-.75,1.05,-.05,'#5B93A6');vali_t(.42,.48,.82,-.08,'#C9402E');vali_t(.62,1.28,.52,-.1,'#E9B24A')
    O(tay(1.12,-1.3,1.78,-.35,.16),-.2,'#3F8069',t=.12);O(ribbon(arc(1.45,-.38,.17,.2,0,180,12),.035),-.16,'#7A3D2C',t=.05);O(tay(1.24,-1.12,1.66,-.78,.05),-.28,'#5FA585',t=.04)
    nguoi_t(-1.3,-1.85,.92,CAM_t,.1,'daT',12,tt=[(-.3,1.35),(.1,1.1),(.62,1.3)],tp=[(.34,1.4),(.5,1.45),(.7,1.5)],ct=[(-.2,.8),(-.42,.45),(-.55,.14)],ao='#E9B24A',duoi=0,yt=-.3)
    giot_t(-1.55,1.0,.1,.0,a=.4);giot_t(-1.15,1.15,.085,.0)
def passenger_t():
    # cắt dọc taxi: khách ngồi ghế sau sáng rõ, tài xế phía trước xám mờ
    XAM={k:'#A9A499' for k in CAM_t}
    O(kin(bez((-1.85,-.5),((-1.85,.0),(-1.7,.12),(-1.5,.15)),((-1.35,.95),(-1.1,1.15),(-.8,1.15)),(.65,1.15),((.95,1.15),(1.1,.75),(1.2,.12)),((1.6,.08),(1.85,-.1),(1.85,-.5)),(1.85,-.95),(-1.85,-.95))),.2,'#F0B840',t=.12)
    O(kin(bez((-1.32,-.6),((-1.3,.5),(-1.1,.98),(-.8,.98)),(-.18,.98),(-.18,-.6))),.12,'#EAF3EE',t=.03);O(kin(bez((-.02,-.6),(-.02,.98),(.6,.98),((.8,.98),(.95,.6),(1.02,.1)),(1.02,-.6))),.12,'#EAF3EE',t=.03)
    O(tay(-.3,1.14,.3,1.42,.06),.15,'#FFFFFF',t=.1);[O(hop(-.24+i*.16,1.2,-.16+i*.16,1.28,.005),.08,'#2C2A39',t=.02) for i in range(4)];[O(hop(-.16+i*.16,1.28,-.08+i*.16,1.36,.005),.08,'#2C2A39',t=.02) for i in range(3)]
    nhom_t(lambda:(O(tay(-.45,-.9,.45,.05,.12),.1,'#C9402E',t=.06),dau_t(0,.55,.62,CAM_t,.1,'vui')),-.78,-.05,.86,-.05)
    dau_t(.45,.34,.46,XAM,.0,'vui');O([ell(.86,-.22,.2,.27,24),ell(.86,-.22,.14,.2,20)],-.25,'#2C2A39',t=.04)
    O(tay(-1.86,-.95,1.86,-.42,.08),-.3,'#F0B840',t=.05);O(ribbon([(-.1,-.9),(-.1,-.46)],.014),-.34,'#B57F2E',t=.02);[O(hop(-1.7+i*.4,-.72,-1.5+i*.4,-.62,.01),-.34,'#2C2A39',t=.02) for i in range(9)]
    for q in(-1.1,1.12):banh_t(q,-1.0,.42,-.38)
    # mũi tên và khung sáng chỉ vào khách
    muiten_t([(-.78,1.95),(-.78,1.45)],.1,-.2,'#D8281C')
def getoff_t():
    # cửa xe mở, mèo bước xuống bậc, mũi tên từ xe ra vỉa hè
    buyt_t(.0,.3,.97,.5,cua=1,nguoi=((0,KEM_t),(3,DEN_t)))
    O(tay(-1.9,-1.9,1.9,-1.5,.05),.3,'#B5A48A',t=.08)
    O(tay(-.42,-.62,.42,-.48,.03),.2,'#8E98AD',t=.2)
    nguoi_t(.0,-1.5,.78,CAM_t,.0,'vui',-5,ct=[(-.2,.8),(-.42,.5),(-.5,.1)],cp=[(.2,.8),(.42,.85),(.42,.62)],tt=[(-.34,1.4),(-.72,1.25),(-.95,1.45)],tp=[(.34,1.4),(.68,1.3),(.62,1.75)],ao='#5B93A6',duoi=0,yt=-.3)
    muiten_t([(-.35,1.55),(-1.15,1.3),(-1.35,-.95)],.13,-.35,'#3F8069')
def direction_t():
    # biển có một mũi tên to nổi bật, mèo bình thản chỉ tay đúng hướng đó, la bàn nhỏ bên dưới
    O(chi_t([(1.0,-1.8),(1.0,1.8)],.09,0),.2,'#7A3D2C',t=.1);O(ell(1.0,-1.8,.5,.12,24),.12,'#3F8069',t=.06)
    O([(-.7,.72),(.95,.72),(.95,.38),(1.88,1.08),(.95,1.78),(.95,1.44),(-.7,1.44)],.0,'#D8281C',t=.1)
    O([(-.6,.8),(1.03,.8),(1.03,.57),(1.7,1.08),(1.03,1.59),(1.03,1.36),(-.6,1.36)],-.07,'#E8553F',t=.02)
    x,z,r=1.0,-1.0,.5;O(ell(x,z,r,r,44),.0,'#B57F2E',t=.1);O(ell(x,z,r*.84,r*.84,40),-.06,'#FFFFFF',t=.03)
    for i in range(4):a=i*math.pi/2;O(chi_t([(x+r*.62*math.cos(a),z+r*.62*math.sin(a)),(x+r*.74*math.cos(a),z+r*.74*math.sin(a))],.025,0),-.09,'#2C2A39',t=.02)
    for q,c in((1,'#D8281C'),(-1,'#5B93A6')):O([(x,z+.1),(x+q*.4,z),(x,z-.1)],-.12,c,t=.03)
    O(ell(x,z,.06,.06,14),-.16,'#E9B24A',t=.03)
    nguoi_t(-1.05,-1.85,.98,CAM_t,-.05,'diu',0,tp=[(.34,1.36),(.8,1.5),(1.25,1.58)],ao='#5B93A6',duoi=0,yt=-.4,quay=.6)
    O(chi_t([(.28,-.29),(.5,-.27)],.055,0),-.54,'#F0B26A',t=.05)
def oneway_t():
    # tấm vé tàu: từ ghim này sang ghim kia, chỉ có chiều đi, chiều về bị gạch
    P=[(-1.85,-1.1),(1.85,-1.1)]+arc(1.85,.15,.2,.2,-90,-270,12)+[(1.85,1.4),(-1.85,1.4)]+arc(-1.85,.15,.2,.2,90,-90,12)
    def ve():
        O([(a+.04,b-.06) for a,b in P],.12,'#B57F2E',t=.05);O(P,.05,'#F0CE86',t=.05);O(ribbon([(1.18,-1.0),(1.18,1.3)],.014),.0,'#B57F2E',t=.02)
        O(tay(-1.55,.98,1.02,1.24,.03),-.0,'#C9402E',t=.03)
        ghim_t(-1.2,.35,.5,-.02,'#5B93A6');ghim_t(.7,.35,.5,-.02,'#D8281C')
        muiten_t([(-.86,.42),(.22,.42)],.11,-.03,'#3F8069');muiten_t([(.38,-.45),(-.75,-.45)],.07,-.02,'#B5A48A');dau_nhan_t(-.15,-.45,.5,-.08,0)
        for i in range(7):O(ribbon([(1.32+i*.065,-.8),(1.32+i*.065,1.1)],.012+.01*(i%3)),-.0,'#2C2A39',t=.02)
    nhom_t(ve,0,.0,1,0,-6)
def getlost_t():
    # cầm bản đồ ngược, dấu chân vòng vèo giữa rừng ngã rẽ
    O([(1.86*math.cos(t)*(1+.03*math.sin(5*t)),-.55+1.3*math.sin(t)*(1+.03*math.cos(4*t))) for t in [i/60*2*math.pi for i in range(60)]],.6,'#8DB07A',t=.06)
    L=cr([(-1.55,-1.0),(-1.2,-1.5),(-.3,-1.6),(.9,-1.55),(1.5,-1.0),(1.35,-.3),(1.0,-.25),(.95,-.8),(1.35,-1.25)])
    for i in range(0,len(L),4):O(ell(*L[i],.055,.045,10),.1,'#C9402E',t=.03)
    for x,z,s in((-1.5,.35,.8),(1.55,.5,.85),(1.1,.95,.6),(-1.05,.85,.62)):
        O(chi_t([(x,z-.65*s),(x,z)],.07*s,0),.45,'#7A3D2C',t=.05);[O([(x-.5*s*(1-.22*i),z-.2*s+.36*s*i),(x+.5*s*(1-.22*i),z-.2*s+.36*s*i),(x,z+.45*s+.36*s*i)],.42-.03*i,['#2F6E63','#3F8069','#5FA585'][i],t=.05) for i in range(3)]
    nguoi_t(-.1,-1.5,1.0,CAM_t,.2,'lo',10,tt=[(-.34,1.4),(-.72,1.1),(-.62,.92)],tp=[(.34,1.4),(.72,1.1),(.62,.92)],ao='#5B93A6',duoi=0,yt=-.42)
    # bản đồ gấp ba
    for i in range(3):a=-.72+i*.42;d=.08*(i%2);O([(a,-1.02+d),(a+.42,-1.02+.08-d),(a+.42,-.4+.08-d),(a,-.4+d)],-.12,['#CFE6B8','#F3E6C8','#CFE6E0'][i],t=.03)
    O(ribbon([(-.62,-.9),(-.35,-.62),(-.05,-.8),(.2,-.55),(.42,-.66)],.03),-.17,'#C9402E',t=.02)
    for x in(-.72,.54):O(ell(x,-.66,.15,.15,18),-.22,'#F0B26A',t=.05)
    # hai biển chỉ ngược nhau trên đầu, mũi tên rối
    muiten_t([(-.35,1.45),(-.8,1.75),(-1.35,1.6)],.055,.1,'#D8402C');muiten_t([(.2,1.45),(.65,1.78),(1.2,1.6)],.055,.1,'#D8402C');muiten_t([(-.12,1.35),(-.1,1.6),(-.1,1.72)],.055,.1,'#D8402C')
def onfoot_t():
    # đi bộ từ nhà, để lại dấu chân; xe máy, ô tô bị gạch
    O(tay(-1.9,-1.9,1.9,-1.62,.05),.4,'#8DB07A',t=.06);nhanho_t(-1.35,-1.1,.62,.6)
    nguoi_t(.55,-1.68,1.08,CAM_t,.1,'vui',4,tt=[(-.34,1.4),(-.72,1.15),(-.88,.8)],tp=[(.34,1.4),(.7,1.15),(.95,1.3)],ct=[(-.18,.8),(-.42,.45),(-.75,.3)],cp=[(.18,.8),(.5,.5),(.52,.12)],ao='#C9402E',duoi=-1,yt=-.3,giay='#FFFFFF')
    for i,x in enumerate((-1.45,-1.05,-.62,-.18)):
        z=-1.72-.06*(i%2);O(ell(x,z,.085,.065,16),.0,'#F8EBCF',t=.03)
        for a in(-50,0,50):t=math.radians(a);O(ell(x+.15*math.cos(t),z+.12*math.sin(t),.036,.03,10),.0,'#F8EBCF',t=.03,jit=.001)
    for x,z,f in((-1.25,1.22,0),):
        O(ell(x,z,.6,.6,40),.2,'#FFFFFF',t=.04);oto_t(x,z,.38,.1,'#5B93A6');O([ell(x,z,.64,.64,44),ell(x,z,.52,.52,44)],-.05,'#D8281C',t=.05);O(chi_t([(x-.4,z+.4),(x+.4,z-.4)],.06,0),-.06,'#D8281C',t=.05)
def crowded_t():
    # toa tàu chật cứng mặt mèo, còn bao nhiêu người chen ở cửa
    O(tay(-1.9,-1.35,1.9,1.75,.3),.6,'#3F8069',t=.12);O(hop(-1.88,-.95,1.88,-.8,.02),.53,'#F8EBCF',t=.02);O(tay(-1.72,-.62,1.72,1.45,.12),.52,'#CFEAF0',t=.03)
    M=[CAM_t,DEN_t,KEM_t];n=0
    for j,(z,k,y0) in enumerate(((.98,5,.45),(.42,6,.2),(-.18,5,-.05))):
        for i in range(k):
            x=(-1.36+2.72*i/(k-1));dau_t(x,z+(.06 if i%2 else -.05),.42,M[(i+j)%3],y0-.02*i,['met','dau','lo','gian','chan'][(i*2+j)%5],[-10,6,-4,12,-7,9][i%6])
    O(tay(-1.9,-1.35,1.9,-.55,.12),-.35,'#3F8069',t=.06);O(hop(-1.86,-.98,1.86,-.84,.02),-.4,'#F0B840',t=.02)
    for x in(-.62,.62):O(ribbon([(x,-1.3),(x,-.6)],.016),-.4,'#235A52',t=.02)
    for q in(-1.2,-.6,.6,1.2):banh_t(q,-1.45,.2,-.3)
    O(hop(-1.9,-1.78,1.9,-1.68,.02),.1,'#5C5160',t=.06);[giot_t(a,b,.08,-.3) for a,b in((-1.62,1.2),(1.62,1.15),(.35,1.55))]
def gasstation_t():
    # trụ bơm, vòi cắm vào ô tô, mái che
    O(tay(-1.88,1.35,1.88,1.78,.08),.4,'#C9402E',t=.14);O(hop(-1.86,1.4,1.86,1.5,.02),.31,'#FFFFFF',t=.03);[O(tay(q*1.55-.1,-1.6,q*1.55+.1,1.4,.02),.5,'#B5A48A',t=.08) for q in(-1,1)]
    O(tay(-1.9,-1.88,1.9,-1.6,.04),.4,'#8E98AD',t=.06)
    O(tay(-1.45,-1.62,-.45,.9,.12),.0,'#D8402C',t=.14);O(tay(-1.28,.12,-.62,.7,.06),-.09,'#23475A',t=.03);O(hop(-1.2,.45,-.7,.58,.02),-.12,'#FFD23C',t=.02);O(hop(-1.2,.24,-.88,.36,.02),-.12,'#FFFFFF',t=.02)
    O(ell(-.95,-.62,.34,.34,30),-.09,'#FFFFFF',t=.03);giot_t(-.95,-.72,.16,-.13,'#2C2A39')
    O(chi_t([(-.45,.35),(-.1,.5),(.05,-.2),(-.1,-.75),(.2,-.72),(.42,-.42)],.055),-.1,'#2C2A39',t=.06)
    oto_t(1.02,-1.02,.8,.0,'#5B93A6',KEM_t,'vui');O(chi_t([(.4,-.42),(.44,-.74)],.075,0),-.25,'#2C2A39',t=.07);O(chi_t([(.44,-.74),(.62,-.84)],.045,0),-.22,'#8E98AD',t=.05)
def fare_t():
    # lên xe: thả xu vào hộp thu tiền cạnh bác tài, nhận vé
    O(tay(-1.88,-1.85,1.88,1.85,.16),.7,'#CFE6E0',t=.06);O(tay(.1,.35,1.75,1.65,.1),.62,'#8FC9E0',t=.03);O(tay(-1.88,-1.88,1.88,-1.55,.05),.5,'#5C5160',t=.06)
    nguoi_t(1.22,-1.55,.92,DEN_t,.45,'vui',0,tt=[(-.34,1.3),(-.6,1.05),(-.75,1.1)],ao='#3B5F8A',duoi=0,them=lambda ve:(ve([bez((-.62,2.62),((-.7,3.0),(.7,3.0),(.62,2.62)))],-.42,'#3B5F8A',t=.05),ve([hop(-.66,2.52,.66,2.68,.05)],-.46,'#23303F',t=.04)))
    O([ell(.5,-.55,.42,.42,36),ell(.5,-.55,.34,.34,32)],.2,'#2C2A39',t=.05)
    # hộp thu tiền trong suốt
    O(tay(-.42,-1.62,.42,-.32,.06),-.1,'#C9402E',t=.12);O(tay(-.32,-1.1,.32,-.42,.04),-.17,'#CFEAF0',t=.03);O(hop(-.46,-.34,.46,-.2,.03),-.14,'#7A3D2C',t=.14)
    for i,(a,b) in enumerate(((-.16,-1.0),(.12,-.98),(-.02,-.84),(.18,-.78))):xu_t(a,b,.11,-.2-.045*i,.8)
    nguoi_t(-1.2,-1.72,1.0,CAM_t,.1,'cuoi',4,tp=[(.34,1.4),(.75,1.4),(1.12,1.78)],tt=[(-.34,1.4),(-.55,1.1),(-.3,.95)],ao='#E9B24A',duoi=0,yt=-.4)
    xu_t(-.02,.3,.17,-.5);[O(chi_t([(a,.02),(a,-.1)],.02,0),-.4,'#F0923A',t=.03) for a in(-.12,-.02,.08)]
    def ve():O(tay(-.36,-.2,.36,.2,.03),0,'#F0CE86',t=.03);O(tay(-.26,-.06,.02,.12,.03),-.03,'#C9402E',t=.02);[O(ell(q,-.08,.04,.04,8),-.04,'#2C2A39',t=.02) for q in(-.2,-.04)];O(ribbon([(.12,-.18),(.12,.18)],.01),-.03,'#B57F2E',t=.014)
    nhom_t(ve,-1.35,-.72,1.0,-.42,-14)
def mubh_t(ve):
    """mũ bảo hiểm"""
    ve([kin(arc(0,2.45,.86,.72,0,180,30),[(-.86,2.36),(.86,2.36)])],-.41,'#D8281C',t=.06);ve([hop(-.9,2.3,.9,2.45,.05)],-.47,'#8E261C',t=.05);ve([ribbon([(-.3,3.08),(-.22,2.5)],.05)],-.46,'#FFFFFF',t=.02)
def givemearide_t():
    # mèo đứng đường vẫy xin đi nhờ, bạn dừng xe đưa mũ, trong bong bóng là ngôi nhà
    O(tay(-1.9,-1.9,1.9,-1.66,.05),.6,'#5C5160',t=.06)
    nhom_t(lambda:nguoi_t(-.25,-1.05,.98,DEN_t,.45,'vui',0,tt=[(-.34,1.35),(-.2,1.1),(.42,1.32)],ct=[(-.2,.8),(.1,.62),(.45,.4)],cp=[(.2,.8),(.4,.55),(.62,.3)],ao='#E9B24A',duoi=0,yt=-.2,them=mubh_t),1.05,-.3,.72,.2,0,1)
    nhom_t(xe,.88,-.82,.52,.1,0,1)
    nguoi_t(-1.18,-1.75,.98,CAM_t,.1,'vui',4,tp=[(.34,1.4),(.78,1.35),(.92,1.75)],ao='#5B93A6',duoi=0,yt=-.4)
    # ngón cái giơ lên xin đi nhờ
    O(chi_t([(-.28,.02),(-.28,.24)],.07,0),-.42,'#F0B26A',t=.06)
    nghi_t([(-.8,1.12,.06),(-.6,1.25,.085)],-.15,1.5,.4,.52,.38);nhanho_t(-.15,1.48,.36,.3)
    vali_t(-1.62,-1.5,.36,-.2,'#8E4A34')
def shortcut_t():
    # hai đường tới ga: đường lớn vòng vèo xám, đường tắt thẳng băng xuyên qua giữa
    O(tay(-1.9,-1.9,1.9,1.9,.14),.5,'#B5CF9A',t=.08)
    R=cr([(-1.35,-1.35),(-1.5,-.3),(-1.45,1.2),(-.75,1.55),(-.35,1.0),(-.2,.55),(.1,1.1),(.35,1.6),(.95,1.5)]);O(chi_t(R,.19,0),.42,'#8E8A94',t=.03);[O(chi_t([R[i],R[i+3]],.022,0),.38,'#FBF5E6',t=.02) for i in range(4,len(R)-4,7)]
    muiten_t([(-1.05,-1.12),(.62,.82)],.13,.3,'#D8281C')
    nhaga_t(1.15,1.18,.68,.25)
    for x,z,s in((.75,-.65,1),(1.4,-.2,.8),(1.35,-1.25,1.1),(.2,-1.35,.8),(-.85,.45,.6)):
        O(chi_t([(x,z-.4*s),(x,z)],.05*s,0),.35,'#7A3D2C',t=.04);O([(x+.36*s*(1+.09*math.cos(7*t))*math.cos(t),z+.18*s+.36*s*(1+.09*math.cos(7*t))*math.sin(t)) for t in [i/40*2*math.pi for i in range(40)]],.3,'#3F8069',t=.05)
    nguoi_t(-1.3,-1.8,.55,DEN_t,.1,'vui',5,tp=[(.34,1.4),(.75,1.55),(1.05,1.8)],ct=[(-.2,.8),(-.4,.45),(-.55,.2)],ao='#E9B24A',duoi=0)

# ---------- đồ dùng chung cho Công việc, Mua sắm, Nhà ở ----------
VEST_t='#33475F'
def caravat_t(x,z,s,y,c='#C9402E'):
    """cà vạt đè lên áo của nguoi_t cùng x z s y"""
    O([(x+s*a,z+s*b) for a,b in((-.08,1.5),(.08,1.5),(.05,1.36),(.12,.95),(0,.8),(-.12,.95),(-.05,1.36))],y-.1*s,c,t=.03)
def ban2_t(x0,x1,z,y,c='#B4764C',zb=-1.85):
    """bàn có mặt trước che chân"""
    O(tay(x0+.08,zb,x1-.08,z-.12,.05),y+.03,'#8E5A38',t=.06);O(tay(x0,z-.18,x1,z,.05),y,c,t=.14)
def may2_t(x,z,s,y,truoc=0,ve=None):
    """máy tính xách tay; truoc: 1 thì thấy màn hình"""
    def f():
        O(tay(-.62,0,.62,.8,.08),0,'#8E98AD',t=.05);O(tay(-.72,-.08,.72,.04,.04),-.05,'#6E7890',t=.12)
        if truoc:O(tay(-.54,.08,.54,.72,.04),-.05,'#CFEAF0',t=.02);ve and ve()
        else:O(ell(0,.42,.1,.1,20),-.05,'#CFE6E0',t=.02)
    nhom_t(f,x,z,s,y)
def dong_t(x0,x1,z,n,d,y=-.03,c='#B5A48A',w=.022):
    """các dòng kẻ thay cho chữ"""
    for i in range(n):O(ribbon([(x0,z-i*d),(x1-(.3*(x1-x0) if i==n-1 else 0),z-i*d)],w),y,c,t=.012)
def cv_t(x,z,s,y,a=0,m=None,dau=None):
    """đơn xin việc: ảnh chân dung và dòng kẻ. dau: 1 tích, 0 gạch"""
    def f():
        to_t(0,0,.42,.56,0);O(tay(-.34,.08,.02,.48,.03),-.05,'#8FC9E0',t=.02);dau_t(-.16,.26,.17,m or CAM_t,-.06,'cuoi');dong_t(.08,.34,.4,3,.12,-.05);dong_t(-.32,.34,-.06,4,.12,-.05)
        if dau is not None:dau_nhan_t(.24,-.36,.34,-.12,dau)
    nhom_t(f,x,z,s,y,a)
def phongbi_t(x,z,s,y,a=0):
    nhom_t(lambda:(O(tay(-.5,-.33,.5,.33,.03),0,'#FFFFFF',t=.05),O([(-.5,.33),(.5,.33),(0,-.05)],-.05,'#EBDDBD',t=.03),O(ell(0,.0,.09,.09,16),-.09,'#D8281C',t=.03)),x,z,s,y,a)
def thung_t(x,z,s,y,ve=None,mo=1):
    """thùng các tông, mo: 1 thì mở nắp; ve: đồ thò lên"""
    def f():
        if ve:ve()
        O(tay(-.7,-.45,.7,.42,.03),0,'#D9A865',t=.2);O(hop(-.12,-.44,.12,-.22,.01),-.13,'#F0CE86',t=.02)
        if mo:O([(-.7,.42),(0,.42),(-.12,.2),(-.9,.2)],-.14,'#C48F4C',t=.04);O([(0,.42),(.7,.42),(.9,.2),(.12,.2)],-.15,'#C48F4C',t=.04)
        else:O(hop(-.1,-.44,.1,.42,.01),-.12,'#F0CE86',t=.02)
    nhom_t(f,x,z,s,y)
def cay_t(x,z,s,y):
    """chậu cây nhỏ"""
    def f():
        for a in(-50,-20,15,48):q=math.radians(a);O([(.55*u*math.sin(q)+v*math.cos(q),.05+.62*u*math.cos(q)-v*math.sin(q)) for u,v in [(i/8,.1*math.sin(math.pi*i/8)) for i in range(9)]+[(1-i/8,-.1*math.sin(math.pi*i/8)) for i in range(1,8)]],.02+a*.0005,'#3F8069',t=.03)
        O([(-.24,.12),(.24,.12),(.17,-.35),(-.17,-.35)],-.05,'#C9402E',t=.08)
    nhom_t(f,x,z,s,y)
def cuaso_t(x,z,w,h,y,dem=1):
    O(tay(x-w,z-h,x+w,z+h,.05),y+.03,'#7A3D2C',t=.06);O(tay(x-w+.09,z-h+.09,x+w-.09,z+h-.09,.03),y,'#1F3A5A' if dem else '#8FC9E0',t=.03)
    if dem:trang_t(x+w*.25,z+h*.25,min(w,h)*.42,y-.04);[sao_t(x+a*w,z+b*h,.07,y-.04) for a,b in((-.55,.5),(-.4,-.35),(.55,-.5))]
    else:mattroi_t(x+w*.3,z+h*.3,.13,y-.04)
def catgio_t(x,z,s,y):
    """đồng hồ cát gần cạn"""
    def f():
        O(kin([(-.42,.62),(.42,.62)],[(.38,.35),(.05,.0),(.38,-.35)],[(.42,-.62),(-.42,-.62)],[(-.38,-.35),(-.05,0),(-.38,.35)]),0,'#CFEAF0',t=.05)
        O([(-.18,.2),(.18,.2),(.02,.02),(-.02,.02)],-.05,'#E9B24A',t=.03);O(kin([(-.38,-.6),(.38,-.6),(.36,-.42)],[(.0,-.18)],[(-.36,-.42)]),-.05,'#E9B24A',t=.03);O(ribbon([(0,.02),(0,-.2)],.014),-.05,'#E9B24A',t=.02)
        for q in(-1,1):O(tay(-.52,q*.68-.07,.52,q*.68+.07,.04),-.03,'#8E4A34',t=.14)
    nhom_t(f,x,z,s,y)
def densang_t(x,z,s,y):
    """bóng đèn ý tưởng"""
    def f():
        for a in range(-75,256,41):
            if not 200<a<340:q=math.radians(a);O(chi_t([(.5*math.cos(q),.12+.5*math.sin(q)),(.68*math.cos(q),.12+.68*math.sin(q))],.035,0),0,'#F0923A',t=.03)
        O(kin(bez((-.16,-.3),((-.18,-.1),(-.36,-.05),(-.36,.14)),((-.36,.6),(.36,.6),(.36,.14)),((.36,-.05),(.18,-.1),(.16,-.3)))),-.02,'#FFD23C',t=.05);O(tay(-.16,-.5,.16,-.28,.04),-.05,'#8E98AD',t=.06)
    nhom_t(f,x,z,s,y)
def noi_t(x,z,rx,rz,y,duoi,c='#FFFFFF'):
    """bong bóng lời nói, duoi: đầu nhọn chỉ tới người nói"""
    from shapely.geometry import Polygon
    a=math.atan2(duoi[1]-z,duoi[0]-x);p,q=[(x+rx*.75*math.cos(a+d),z+rz*.75*math.sin(a+d)) for d in(-.28,.28)]
    O(list(Polygon(hop(x-rx,z-rz,x+rx,z+rz,min(rx,rz)*.6)).union(Polygon([p,q,duoi])).exterior.coords)[:-1],y,c,t=.04)
# ---------- chủ đề Công việc ----------
def deadline_t():
    # các ngày trước đã gạch, ngày cuối khoanh đỏ, mèo ôm hồ sơ chạy cho kịp, cát sắp hết
    g=lich_t(.72,.68,1.12,1.12,.35,5,3)
    for i,j in [(i,0) for i in range(5)]+[(i,1) for i in range(4)]:a,b=g(i,j);O(chi_t([(a-.11,b-.09),(a+.11,b+.09)],.022,0),.27,'#8E98AD',t=.02)
    a,b=g(4,1);O(tay(a-.18,b-.16,a+.18,b+.16,.03),.26,'#F0A08A',t=.02);O([ell(a,b,.31,.29,34),ell(a,b,.23,.21,34)],.2,'#D8281C',t=.04)
    nguoi_t(-.85,-1.85,.98,CAM_t,.05,'soc',9,tt=[(-.34,1.4),(-.72,1.12),(-.62,.78)],tp=[(.34,1.4),(.75,1.15),(1.05,1.35)],ct=[(-.2,.8),(-.55,.6),(-.92,.62)],cp=[(.2,.8),(.6,.62),(.64,.2)],ao='#5B93A6',nga=6,duoi=0,yt=-.3)
    to_t(.42,-.42,.27,.36,-.42,10,lambda:dong_t(-.18,.18,.22,4,.13));giot_t(-1.6,.55,.09,0,a=.8);giot_t(-1.68,.2,.075,0,a=1)
    for z in(-1.2,-.9,-.6):O(chi_t([(-1.88,z),(-1.6,z)],.025,0),.2,'#8E98AD',t=.03)
    catgio_t(1.3,-1.18,.78,.0)
def applyfor_t():
    # đưa đơn xin việc cho người tuyển sau bàn, trong đầu hình dung mình ngồi bàn làm việc
    nguoi_t(1.12,-1.75,.98,DEN_t,.6,'vui',0,tt=[(-.34,1.4),(-.62,1.15),(-.8,1.12)],ao=VEST_t,duoi=0,yt=-.3);caravat_t(1.12,-1.75,.98,.55)
    ban2_t(.42,1.88,-.95,.05);may2_t(1.35,-.92,.5,.0)
    nguoi_t(-1.05,-1.85,1.0,CAM_t,.3,'cuoi',4,tt=[(-.34,1.4),(-.6,1.05),(-.5,.72)],tp=[(.34,1.4),(.75,1.2),(1.02,1.32)],ao='#FFFFFF',duoi=0,yt=-.3);caravat_t(-1.05,-1.85,1.0,.25)
    cv_t(.18,-.32,.86,-.3,6)
    nghi_t([(-.95,.95,.06),(-.85,1.08,.085)],-.35,1.5,.4,.86,.36)
    dau_t(-.52,1.55,.3,CAM_t,.32,'vui');O(tay(-.95,1.22,.25,1.32,.02),.22,'#B4764C',t=.06);may2_t(-.02,1.32,.32,.24)
def resign_t():
    # đặt thư xin nghỉ lên bàn sếp, ôm thùng đồ đi ra cửa
    O(tay(1.0,-1.7,1.88,1.35,.04),.7,'#7A3D2C',t=.06);O(tay(1.1,-1.65,1.8,1.25,.03),.65,'#CFEAF0',t=.03);mattroi_t(1.5,.92,.14,.6);O(tay(1.0,-1.88,1.88,-1.62,.03),.6,'#8DB07A',t=.05)
    nguoi_t(-1.18,-1.7,.95,DEN_t,.6,'soc',-4,tt=[(-.34,1.4),(-.62,1.15),(-.4,.98)],tp=[(.34,1.4),(.62,1.15),(.45,.98)],ao=VEST_t,duoi=0,yt=-.25);caravat_t(-1.18,-1.7,.95,.55)
    ban2_t(-1.88,-.45,-.88,.1);phongbi_t(-1.1,-.58,.78,-.05,-5)
    nguoi_t(.42,-1.85,1.0,CAM_t,.1,'cuoi',6,tt=[(-.34,1.4),(-.42,1.0),(-.1,.75)],tp=[(.34,1.4),(.74,1.1),(.86,.75)],ct=[(-.2,.8),(-.42,.45),(-.5,.18)],cp=[(.2,.8),(.42,.5),(.4,.12)],ao='#E9B24A',duoi=0,yt=-.35)
    thung_t(.8,-1.02,.6,-.3,lambda:(cay_t(-.32,.72,.75,.05),O(tay(.05,.3,.5,.85,.03),.06,'#5B93A6',t=.05)))
    muiten_t([(.15,1.35),(.85,1.35)],.1,.1,'#3F8069')
def promote_t():
    # từ bậc dưới lên bậc trên: vẫn con mèo đó, giờ có huy chương, sếp vỗ tay
    for i,(a,h) in enumerate(((-1.88,-1.5),(-.62,-1.05),(.62,-.55))):O(tay(a,-1.88,a+1.26,h,.03),.3-.0*i,['#CFE6E0','#8FC0CC','#5B93A6'][i],t=.2)
    nguoi_t(-1.25,-1.45,.62,CAM_t,.25,'chan',0,ao='#FFFFFF',duoi=0)
    nguoi_t(1.22,-.5,.82,CAM_t,.2,'vui',0,tt=[(-.34,1.42),(-.72,1.6),(-.74,2.05)],tp=[(.34,1.42),(.64,1.15),(.45,.82)],ao=VEST_t,duoi=0,yt=-.3);caravat_t(1.22,-.5,.82,.16)
    O(ell(1.42,.38,.12,.12,20),-.2,'#E9B24A',t=.04)
    muiten_t([(-1.3,.55),(-.95,1.15),(-.1,1.35),(.25,1.35)],.12,.1,'#3F8069')
    nguoi_t(-.02,-1.02,.72,DEN_t,.2,'vui',6,tt=[(-.34,1.4),(-.5,1.0),(.1,1.05)],tp=[(.34,1.4),(.62,1.05),(.24,1.12)],ao='#C9402E',duoi=0,yt=-.3)
def meeting_t():
    # cả nhóm ngồi quanh bàn, bảng biểu đồ, chín giờ
    O(tay(-1.0,.72,.72,1.85,.04),.9,'#7A3D2C',t=.05);O(tay(-.93,.79,.65,1.78,.03),.86,'#FFFFFF',t=.03)
    for i,h in enumerate((.25,.42,.34,.62)):O(hop(-.7+i*.34,.92,-.48+i*.34,.92+h,.01),.8,['#5B93A6','#E9B24A','#3F8069','#C9402E'][i],t=.03)
    dongho_t(1.35,1.42,.4,.8,0,270)
    nguoi_t(-.62,-1.55,.86,DEN_t,.6,'cuoi',4,ao='#C9402E',duoi=0);nguoi_t(.62,-1.55,.86,KEM_t,.6,'cuoi',-4,ao='#3F8069',duoi=0)
    O(ell(0,-1.0,1.5,.34,50),.25,'#8E5A38',t=.12);O(ell(0,-.95,1.5,.32,50),.2,'#B4764C',t=.06);O(tay(-.5,-1.75,.5,-1.2,.05),.3,'#8E5A38',t=.1)
    for x,c in((-.55,0),(.5,0),(0,0)):O([(x-.17,-1.04),(x+.13,-1.04),(x+.2,-.86),(x-.1,-.86)],.13,'#FFFFFF',t=.03)
    nguoi_t(-1.4,-1.85,.92,CAM_t,.05,'vui',6,tp=[(.34,1.4),(.6,1.2),(.72,1.5)],ao='#5B93A6',duoi=0,yt=-.3,quay=.7);nguoi_t(1.42,-1.85,.92,DEN_t,.05,'cuoi',-6,ao='#E9B24A',duoi=0,yt=-.3,quay=-.7)
def schedule_t():
    # thời gian biểu cả tuần, cột nào cũng kín việc
    O(tay(-1.85,-1.72,1.85,1.75,.06),.24,'#7A3D2C',t=.06);O(tay(-1.77,-1.64,1.77,1.67,.05),.2,'#FFFFFF',t=.04);O(tay(-1.77,1.25,1.77,1.67,.04),.15,'#C9402E',t=.03)
    C=['#5B93A6','#E9B24A','#3F8069','#E8793A','#8E98AD','#C9402E','#8FC0CC']
    for j,h in enumerate((240,0,120)):dongho_t(-1.45,.85-j*.98,.24,.12,0,h)
    K=[(.55,.9,1.45),(1.3,.75,.85),(.7,1.3,.9),(1.0,.6,1.3),(.8,1.15,.95)]
    for i in range(5):
        x=-.86+i*.6;O(ell(x,1.46,.1,.1,16),.1,'#FFFFFF',t=.02);z=1.18
        for j,h in enumerate(K[i]):
            O(tay(x-.27,z-h*.93+.05,x+.27,z,.05),.13,C[(i*2+j*3)%7],t=.04);O(ribbon([(x-.16,z-.14),(x+.14,z-.14)],.026),.08,'#FFFFFF',t=.02);O(ribbon([(x-.16,z-.27),(x+.04,z-.27)],.026),.08,'#FFFFFF',t=.02);z-=h*.93
def hire_t():
    # sếp bắt tay người mới, đơn được duyệt, thêm người thứ hai tới nhận việc
    nguoi_t(-1.12,-1.85,1.1,DEN_t,.4,'vui',4,tp=[(.34,1.4),(.7,1.15),(.98,1.2)],ao=VEST_t,duoi=0,yt=-.3);caravat_t(-1.12,-1.85,1.1,.34)
    nguoi_t(1.42,-1.72,.78,KEM_t,.6,'cuoi',4,tt=[(-.34,1.4),(-.5,1.0),(-.12,.95)],tp=[(.34,1.4),(.5,1.0),(.12,.95)],ao='#3F8069',duoi=0,yt=-.3)
    nguoi_t(.58,-1.85,.95,CAM_t,.25,'vui',-4,tt=[(-.34,1.4),(-.62,1.1),(-.75,1.42)],ao='#E9B24A',duoi=0,yt=-.42)
    cv_t(.12,1.32,.92,.2,-5,CAM_t,1);cv_t(1.15,1.28,.92,.25,5,KEM_t,1)
def workovertime_t():
    # đêm khuya vẫn ngồi máy, đồng hồ tô thêm mấy tiếng, bạn khác tan làm về
    cuaso_t(-1.12,1.12,.68,.66,.8);dongho_t(1.2,1.2,.58,.6,0,300,(180,300,'#F0803A'))
    nguoi_t(.0,-1.75,1.08,CAM_t,.5,'met',8,tt=[(-.34,1.35),(-.6,.95),(-.3,.85)],tp=[(.34,1.35),(.75,1.05),(.62,1.5)],ao='#FFFFFF',duoi=0,yt=-.35);caravat_t(0,-1.75,1.08,.42)
    ban2_t(-1.88,1.88,-1.0,.0);may2_t(-.3,-.95,.9,-.1)
    # đèn bàn sáng
    O([(-1.62,-.28),(-.95,-.28),(-.75,-.98),(-1.85,-.98)],.12,'#FFE9A0',t=.02);O(chi_t([(-1.75,-.95),(-1.8,-.35),(-1.35,-.02)],.04),-.02,'#2C2A39',t=.05);O([(-1.6,-.28),(-1.0,-.28),(-1.16,.05),(-1.44,.05)],-.06,'#D8281C',t=.07)
    for i in range(7):O(tay(.85,-1.0+i*.1,1.65,-.91+i*.1,.02),-.05-.005*i,['#FFFFFF','#EBDDBD'][i%2],t=.08)
def takenotes_t():
    # vừa nghe điện thoại vừa chép vào sổ
    nguoi_t(-.55,-1.7,1.12,DEN_t,.5,'xuong',6,tt=[(-.34,1.35),(-.72,1.05),(-.52,.72)],tp=[(.34,1.35),(.85,1.05),(.72,.62)],ao='#5B93A6',duoi=0,yt=-.35,them=lambda ve:(ve([ribbon(arc(0,2.2,.86,.78,10,170,24),.05)],-.42,'#C9402E',t=.05),[ve([ell(q*.86,2.2,.13,.22,20)],-.45,'#C9402E',t=.07) for q in(-1,1)]))
    ban2_t(-1.88,1.88,-1.05,.05)
    nhom_t(lambda:(O(tay(-.72,-.5,.72,.5,.04),.03,'#C9402E',t=.05),O(tay(-.68,-.46,-.02,.46,.03),0,'#FFFFFF',t=.03),O(tay(.02,-.46,.68,.46,.03),0,'#FFFFFF',t=.03),dong_t(-.58,-.12,.3,5,.15,-.03,'#2C2A39',.02),dong_t(.12,.56,.3,3,.15,-.03,'#2C2A39',.02)),-.3,-.98,1.0,-.2,0)
    O(chi_t([(.12,-1.02),(.42,-.35)],.05,0),-.38,'#E9B24A',t=.05);O(ell(.28,-.72,.18,.17,22),-.44,'#4A4660',t=.05)
    O(tay(1.02,-1.12,1.6,-.02,.1),-.1,'#2C2A39',t=.08);O(tay(1.09,-1.0,1.53,-.12,.04),-.16,'#CFEAF0',t=.02);dau_t(1.31,-.55,.24,CAM_t,-.18,'vui')
    noi_t(1.05,1.12,.75,.5,.2,(1.3,.12));dong_t(.55,1.5,1.35,3,.22,.15,'#2C2A39',.035)
def suggest_t():
    # giơ tay nêu một ý mới cho hai bạn đang nghe
    nguoi_t(-1.05,-1.85,1.12,CAM_t,.3,'vui',4,tt=[(-.34,1.4),(-.62,1.05),(-.5,.75)],tp=[(.34,1.4),(.75,1.2),(1.02,1.45)],ao='#C9402E',duoi=0,yt=-.35,quay=.4)
    noi_t(.55,1.22,.72,.6,.3,(-.4,.55));densang_t(.55,1.24,.82,.22)
    nguoi_t(.62,-1.7,.85,DEN_t,.5,'cuoi',-4,ao='#5B93A6',duoi=0,quay=-.6);nguoi_t(1.42,-1.85,.85,KEM_t,.3,'cuoi',-6,tt=[(-.34,1.4),(-.6,1.15),(-.3,1.42)],ao='#3F8069',duoi=0,yt=-.4,quay=-.6)
def document_t():
    # bìa hồ sơ đựng nhiều loại giấy tờ khác nhau: tờ khai có ảnh, giấy có dấu, bảng biểu, tờ chữ thường
    O(tay(-1.7,-1.5,1.7,.55,.06),.5,'#C48F4C',t=.06);O(tay(-1.7,.35,-.75,.8,.08),.52,'#C48F4C',t=.05)
    def to(x,z,a,y,ve):nhom_t(lambda:(O(tay(-.62,-.98,.62,.98,.02),0,'#FFFFFF',t=.035),O(tay(-.64,-1.02,.6,.94,.02),.03,'#B5A48A',t=.03),O(ribbon([(-.4,.8),(.4,.8)],.04),-.04,'#5C5160',t=.02),ve()),x,z,1,y,a)
    to(-1.0,.45,-14,.4,lambda:(O(tay(-.46,.15,.0,.62,.02),-.04,'#8FC9E0',t=.02),dau_t(-.23,.36,.2,CAM_t,-.05,'cuoi'),dong_t(.1,.48,.52,3,.15,-.04),dong_t(-.46,.48,-.05,5,.15,-.04)))
    to(-.32,.68,-4,.3,lambda:(dong_t(-.46,.46,.55,6,.15,-.04)))
    to(.38,.68,5,.2,lambda:([O(hop(-.44+i*.24,.05,-.28+i*.24,.2+[.2,.34,.12,.44][i],.01),-.05,['#C9402E','#E9B24A','#3F8069','#5B93A6'][i],t=.02) for i in range(4)],dong_t(-.46,.46,-.12,4,.15,-.04)))
    to(1.05,.42,15,.1,lambda:(dong_t(-.46,.46,.55,4,.15,-.04),O([ell(.2,-.15,.22,.22,30),ell(.2,-.15,.16,.16,26)],-.05,'#D8281C',t=.02),sao_t(.2,-.15,.13,-.05,'#D8281C')))
    O(tay(-1.8,-1.7,1.8,-.35,.07),-.05,'#E9B24A',t=.07);O(tay(-.62,-1.3,.62,-.75,.04),-.11,'#FFFFFF',t=.03);dong_t(-.42,.42,-.93,2,.2,-.15,'#5C5160',.03)
def dayoff_t():
    # lịch có một ngày tô nắng, cả ngày đó nằm võng, cặp đi làm để dưới đất
    g=lich_t(-.95,1.0,.86,.82,.6,5,3)
    a,b=g(0,1);O([ell(a,b,.24,.22,30),ell(a,b,.17,.15,30)],.5,'#D8281C',t=.03);mattroi_t(a,b,.075,.5)
    for x in(-1.7,1.7):O(chi_t([(x,-1.8),(x,.05 if x<0 else .8)],.08,0),.2,'#7A3D2C',t=.1)
    for a in(15,60,110,160,-15,195):q=math.radians(a);O(ribbon([(1.45+.0+.62*u*math.cos(q),.85+.62*u*math.sin(q)-.25*u*u) for u in [i/6 for i in range(7)]],lambda u:.1*math.sin(math.pi*min(1,u*.9+.1))),.15-.003*a/15,'#3F8069',t=.03)
    P=[(-1.7,-.25),(-1.0,-.85),(0,-1.1),(1.0,-.85),(1.7,-.25)]
    dau_t(-.72,-.32,.62,CAM_t,.1,'camon',-16);O(chi_t([(.95,-.7),(1.1,-.3)],.13,0),.02,'#DD8A3C',t=.06);O(ell(1.12,-.2,.16,.2,20),-.04,'#F0B26A',t=.05);O(chi_t([(.7,-.75),(.85,-.38)],.13,0),.06,'#DD8A3C',t=.06);O(ell(.87,-.28,.16,.2,20),.0,'#F0B26A',t=.05)
    Q=cr(P);O(kin(Q,[(a,b-.42*math.sin(math.pi*i/len(Q))) for i,(a,b) in list(enumerate(Q))[::-1]]),-.12,'#C9402E',t=.05);O(ribbon([(a,b-.2*math.sin(math.pi*i/len(Q))) for i,(a,b) in enumerate(Q)],.03),-.17,'#F0CE86',t=.02)
    O(chi_t([(-.35,-.72),(.1,-.7),(.25,-.42)],.11),-.2,'#DD8A3C',t=.05);O([(.12,.05),(.5,.05),(.42,-.45),(.2,-.45)],-.26,'#F0923A',t=.05);O(chi_t([(.32,.0),(.42,.3)],.025,0),-.24,'#D8281C',t=.03)
    O(tay(-1.9,-1.88,1.9,-1.72,.04),.4,'#8DB07A',t=.05)
def busywith_t():
    # cắm cúi với mô hình dự án, xua tay khi bạn rủ chơi bóng
    nguoi_t(-.62,-1.7,1.08,DEN_t,.5,'xuong',-4,tt=[(-.34,1.35),(-.75,1.05),(-.6,.8)],tp=[(.34,1.4),(.8,1.3),(1.0,1.75)],ao='#E9B24A',duoi=0,yt=-.35)
    ban2_t(-1.88,.75,-1.0,.05);may2_t(-.62,-.96,.72,-.05)
    for i in range(9):O(tay(-1.8,-1.0+i*.1,-1.2,-.91+i*.1,.02),-.02-.004*i,['#FFFFFF','#EBDDBD'][i%2],t=.08)
    for i in range(5):O(tay(.08,-1.0+i*.1,.62,-.91+i*.1,.02),-.02-.004*i,['#FFFFFF','#EBDDBD'][i%2],t=.08)
    giot_t(-1.45,.75,.1,.1,a=.4)
    for i,(x,z,c) in enumerate(((-1.45,1.5,'#FFD23C'),(-.95,1.62,'#8FC0CC'),(-.45,1.55,'#F0A08A'),(.05,1.62,'#FFD23C'))):nhom_t(lambda:(O(tay(-.2,-.2,.2,.2,.02),0,c,t=.03),dong_t(-.12,.12,.08,2,.12,-.03,'#5C5160')),x,z,1,.6,[-6,4,-3,6][i])
    nguoi_t(1.38,-1.85,.8,CAM_t,.2,'buon',6,tt=[(-.34,1.4),(-.55,1.05),(-.2,.92)],tp=[(.34,1.4),(.55,1.05),(.2,.92)],ao='#5B93A6',duoi=0,yt=-.2)
    O(ell(1.38,-1.05,.3,.3,34),-.15,'#D8281C',t=.1);O(ribbon(arc(1.38,-1.05,.3,.1,180,360,14),.03),-.22,'#FFFFFF',t=.02)

# ---------- chủ đề Mua sắm ----------
def tien_t(x,z,s,y,a=0):
    """tờ tiền"""
    nhom_t(lambda:(O(tay(-.55,-.28,.55,.28,.03),0,'#5FA585',t=.03),O(ell(0,0,.15,.17,22),-.03,'#CFE6B8',t=.02),[O(ell(q*.4,0,.05,.05,10),-.03,'#CFE6B8',t=.02) for q in(-1,1)]),x,z,s,y,a)
def coc_t(x,z,n,r,y):
    """cọc xu"""
    for i in range(n):xu_t(x+.02*((i*7)%3-1),z+i*r*.36,r,y-.05*i/max(1,n)*3,.36)
def the_t(x,z,s,y,a=0,c='#D8281C',ve=None):
    """thẻ giá treo dây"""
    def f():
        O(ribbon(bez((0,.5),((.1,.8),(-.12,.95),(.02,1.15))),.02),.03,'#7A3D2C',t=.02);O([(-.36,-.7),(.36,-.7),(.36,.3),(.16,.62),(-.16,.62),(-.36,.3)],0,c,t=.05);O(ell(0,.42,.075,.075,14),-.05,'#FBF5E6',t=.02)
        if ve:ve()
    nhom_t(f,x,z,s,y,a)
def giam_t():muiten_t([(0,.12),(0,-.32)],.1,-.05,'#FFFFFF')
def ao_t(x,z,s,y,c='#3F8069',moc=1,khoac=0):
    """áo; khoac: áo khoác dài có cổ, cúc"""
    def f():
        if moc:O(chi_t([(0,.5),(0,.72),(.1,.82),(0,.92)],.022),.03,'#2C2A39',t=.03)
        h=-1.0 if khoac else -.62
        O(kin(bez((-.2,.5),(.2,.5),((.4,.48),(.55,.4),(.66,.25)),(.95,-.35 if khoac else -.1),(.66,-.48 if khoac else -.24),(.44,.0),(.5 if khoac else .42,h),(-.5 if khoac else -.42,h),(-.44,.0),(-.66,-.48 if khoac else -.24),(-.95,-.35 if khoac else -.1),(-.66,.25),((-.55,.4),(-.4,.48),(-.2,.5)))),0,c,t=.06)
        if khoac:
            O(ribbon([(0,.35),(0,h+.02)],.016),-.05,'#5A2A20',t=.02);[O(ell(.1,.0-.27*i,.045,.045,12),-.05,'#F0CE86',t=.03) for i in range(3)];O([(-.22,.52),(0,.12),(-.34,.2)],-.05,'#F0CE86',t=.04);O([(.22,.52),(0,.12),(.34,.2)],-.06,'#F0CE86',t=.04);[O(hop(q*.28-.12,-.55,q*.28+.12,-.47,.02),-.05,'#F0CE86',t=.02) for q in(-1,1)]
        else:O(kin(arc(0,.5,.2,.14,180,360,14)),-.04,'#FBF5E6',t=.02)
    nhom_t(f,x,z,s,y)
def giay_t(x,z,s,y,c='#C9402E',lat=0,logo=0):
    """giày thể thao nhìn ngang, mũi bên phải"""
    def f():
        O(kin(bez((-.6,-.12),((-.62,.2),(-.6,.4),(-.5,.46)),(-.12,.42),((.05,.15),(.3,.08),(.52,.04)),((.72,.0),(.74,-.1),(.72,-.16)),(-.6,-.16))),0,c,t=.12);O(tay(-.66,-.28,.78,-.12,.05),-.02,'#FFFFFF',t=.14)
        for i in range(3):O(ribbon([(-.06+i*.12,.33-i*.085),(.05+i*.12,.42-i*.085)],.026),-.08,'#FFFFFF',t=.02)
        if logo:sao_t(-.3,.14,.17,-.09,'#FFD23C')
    nhom_t(f,x,z,s,y,0,lat)
def tuixach_t(x,z,s,y,c='#C9402E',logo=0):
    """túi xách"""
    def f():
        O(ribbon(arc(0,.25,.34,.42,0,180,20),.045),.04,'#7A3D2C',t=.05);O(kin(bez((-.5,.3),(.5,.3),((.62,-.1),(.62,-.35),(.52,-.5)),(-.52,-.5),((-.62,-.35),(-.62,-.1),(-.5,.3)))),0,c,t=.1);O(kin(bez((-.5,.31),(.5,.31),((.42,-.02),(.2,-.1),(0,-.1)),((-.2,-.1),(-.42,-.02),(-.5,.31)))),-.07,'#F0CE86' if c!='#E9B24A' else '#8E4A34',t=.03)
        if logo:sao_t(0,-.28,.17,-.09,'#FFD23C')
        else:O(ell(0,-.08,.07,.07,12),-.11,'#7A3D2C',t=.03)
    nhom_t(f,x,z,s,y)
def tuigiay_t(x,z,s,y,c='#5B93A6'):
    nhom_t(lambda:(O(ribbon(arc(0,.45,.2,.28,0,180,16),.025),-.03,'#7A3D2C',t=.03),O(tay(-.46,-.6,.46,.48,.02),0,c,t=.12),O(hop(-.45,.36,.45,.47,.01),-.08,'#FFFFFF',t=.02)),x,z,s,y)
def guong_t(x,z,w,h,y):O(tay(x-w,z-h,x+w,z+h,.2),y+.03,'#E9B24A',t=.07);O(tay(x-w+.1,z-h+.1,x+w-.1,z+h-.1,.16),y,'#CFEAF0',t=.03);O(chi_t([(x-w*.5,z+h*.45),(x-w*.15,z+h*.75)],.03,0),y-.03,'#FFFFFF',t=.02)
def quan_t(x,z,s,y,c='#3B5F8A',w=1):
    def f():
        O([(-.42*w,.6),(.42*w,.6),(.5*w,-.8),(.12*w,-.8),(0,.0),(-.12*w,-.8),(-.5*w,-.8)],0,c,t=.06);O(hop(-.43*w,.46,.43*w,.62,.01),-.04,'#2F4A6E',t=.03);O(ell(0,.54,.05,.05,10),-.07,'#E9B24A',t=.03);[O(ribbon(arc(q*.42*w,.46,.2,.24,270-(0 if q<0 else 90),360-(0 if q<0 else 90),8),.014),-.04,'#E9B24A',t=.014) for q in(-1,1)]
    nhom_t(f,x,z,s,y)
def quay_t(x,z,s,y):
    """máy tính tiền"""
    def f():
        O(tay(-.7,-.55,.7,-.2,.05),0,'#8E4A34',t=.2);O([(-.58,-.2),(.58,-.2),(.46,.25),(-.46,.25)],.0,'#C9402E',t=.16);O(tay(-.42,.3,.42,.62,.04),.02,'#23475A',t=.1);O(hop(-.3,.42,.3,.5,.01),-.05,'#8FE0B0',t=.02)
        for i in range(4):
            for j in range(2):O(hop(-.38+i*.21,-.12+j*.17,-.24+i*.21,-.01+j*.17,.02),-.1,'#FFFFFF',t=.03)
        O(hop(-.15,-.42,.15,-.34,.02),-.12,'#E9B24A',t=.03)
    nhom_t(f,x,z,s,y)
def dienthoai_t(x,z,s,y):nhom_t(lambda:(O(tay(-.3,-.58,.3,.58,.08),0,'#2C2A39',t=.08),O(tay(-.24,-.46,.24,.48,.04),-.06,'#8FC9E0',t=.02),[O(hop(-.18+(i%2)*.2,.18-(i//2)*.22,-.02+(i%2)*.2,.34-(i//2)*.22,.03),-.08,['#C9402E','#E9B24A','#3F8069','#FFFFFF'][i],t=.02) for i in range(4)]),x,z,s,y)
def hopqua_t(x,z,s,y,c='#C9402E'):
    nhom_t(lambda:(O(tay(-.45,-.45,.45,.25,.03),0,c,t=.16),O(tay(-.52,.18,.52,.4,.03),-.02,c,t=.18),O(hop(-.08,-.45,.08,.4,.01),-.12,'#F0CE86',t=.02),[O(ell(q*.17,.52,.18,.11,20),-.02,'#F0CE86',t=.05) for q in(-1,1)]),x,z,s,y)
def quantay_t(x0,x1,z,y,c='#B4764C'):ban2_t(x0,x1,z,y,c)
def receipt_t():
    # dải giấy dài cuộn ra từ máy tính tiền, có hình món đã mua và mã vạch, túi hàng bên cạnh
    quantay_t(-1.88,1.88,-1.2,.3);quay_t(-.75,-.72,1.1,.1)
    nhom_t(lambda:(O([(-.62,-1.25),(.62,-1.25)]+[(.62-1.24*i/10,1.3+(.12 if i%2 else 0)) for i in range(11)],0,'#FFFFFF',t=.03),
        ao_t(-.32,.9,.26,-.05,'#3F8069',0),giay_t(-.32,.44,.3,-.05),tuixach_t(-.32,-.0,.3,-.05,'#E9B24A'),[O(ribbon([(.1,.88-i*.44),(.48,.88-i*.44)],.04),-.03,'#5C5160',t=.014) for i in range(3)],
        O(ribbon([(-.5,-.3),(.5,-.3)],.02),-.03,'#5C5160',t=.014),O(ribbon([(-.05,-.5),(.48,-.5)],.06),-.03,'#D8281C',t=.02),[O(ribbon([(-.45+i*.075,-1.05),(-.45+i*.075,-.72)],.01+.009*(i*5%3)),-.03,'#2C2A39',t=.014) for i in range(13)]),-.75,.9,.76,.2)
    tuigiay_t(1.0,-.62,1.0,.0)
    O(ell(-.12,.62,.2,.18,22),-.14,'#F0B26A',t=.06);O(chi_t([(1.88,.95),(1.2,.72),(.5,.62),(-.02,.62)],.13),-.1,'#DD8A3C',t=.06)
def refund_t():
    # trả lại cái ấm vỡ, quầy trả tiền về tay khách
    nguoi_t(1.05,-1.65,.98,DEN_t,.6,'cuoi',-4,tt=[(-.34,1.4),(-.62,1.15),(-.85,1.2)],ao='#3F8069',duoi=0,yt=-.3)
    nguoi_t(-1.1,-1.8,1.02,CAM_t,.4,'cuoi',4,tp=[(.34,1.4),(.62,1.1),(.82,1.25)],ao='#C9402E',duoi=0,yt=-.3)
    quantay_t(-.35,1.88,-.95,.1)
    # áo rách trả lại nằm trên quầy
    ao_t(.95,-.58,.62,-.08,'#5B93A6',0);O([(.98,-.38),(1.06,-.52),(.96,-.62),(1.08,-.8),(.88,-.62),(.98,-.54),(.88,-.46)],-.2,'#2C2A39',t=.02)
    tien_t(-.08,-.42,.72,-.3,-12);tien_t(.0,-.3,.72,-.25,4)
    muiten_t([(-.95,1.25),(-.45,1.72),(.4,1.72),(.75,1.4)],.075,.2,'#5B93A6')
def discount_t():
    # sinh viên đội mũ cử nhân, kéo cắt bớt một phần thẻ giá
    nguoi_t(-1.02,-1.85,1.05,CAM_t,.3,'vui',4,tp=[(.34,1.4),(.78,1.25),(.95,1.5)],ao='#5B93A6',duoi=0,yt=-.3,them=lambda ve:(ve([[(-.55,2.62),(.55,2.62),(.5,2.95),(-.5,2.95)]],-.42,'#2C2A39',t=.05),ve([[(-1.05,3.02),(0,2.72),(1.05,3.02),(0,3.32)]],-.48,'#3F4560',t=.05),ve([ribbon([(.0,3.02),(.72,2.9),(.74,2.5)],.03)],-.54,'#E9B24A',t=.03)))
    nhom_t(lambda:(O([(-.72,-.95),(.72,-.95),(.72,.75),(.32,1.25),(-.32,1.25),(-.72,.75)],0,'#D8281C',t=.06),O(ell(0,.92,.13,.13,18),-.05,'#FBF5E6',t=.02),O(ribbon(bez((0,.95),((.2,1.4),(-.2,1.6),(.1,1.9))),.03),-.06,'#7A3D2C',t=.03),[xu_t((i%3-1)*.42,.42-(i//3)*.42,.17,-.07) for i in range(6)]),.92,.25,.86,.2,6)
    # miếng cắt rời ra với hai xu, đường cắt và kéo
    nhom_t(lambda:(O([(-.72,.28),(.72,.28),(.72,-.28),(-.72,-.28)],0,'#D8281C',t=.06),[xu_t(q*.42,0,.17,-.07) for q in(-1,0,1)]),.98,-1.32,.86,.15,16)
    O([ell(.08,-.62,.17,.13,22),ell(.08,-.62,.1,.07,18)],-.2,'#3F8069',t=.05);O([ell(.1,-.95,.17,.13,22),ell(.1,-.95,.1,.07,18)],-.22,'#3F8069',t=.05);O(kin([(.2,-.66),(1.0,-.92),(1.05,-.86),(.25,-.58)]),-.18,'#8E98AD',t=.04);O(kin([(.22,-.92),(1.0,-.66),(1.05,-.72),(.27,-1.0)]),-.24,'#CFD6DE',t=.04)
def tryon_t():
    # ngồi ghế xỏ thử giày mới, gương soi, hộp giày mở
    guong_t(1.25,.35,.52,1.35,.6);giay_t(1.25,-.55,.42,.5,'#C9402E',1)
    ghe_t(-.6,-.85,1.15,.6);nguoi_t(-.55,-1.55,1.08,CAM_t,.3,'vui',6,tt=[(-.34,1.4),(-.6,1.05),(-.5,.75)],tp=[(.34,1.4),(.75,1.0),(1.02,.72)],ct=[(-.2,.75),(-.3,.4),(-.3,.12)],cp=[(.2,.72),(.75,.6),(1.12,.42)],ao='#5B93A6',duoi=0,yt=-.4)
    giay_t(.78,-1.12,.62,-.35)
    O(tay(-1.85,-1.85,-1.05,-1.4,.03),-.1,'#5B93A6',t=.16);O(tay(-1.9,-1.45,-1.0,-1.3,.03),-.12,'#33475F',t=.18);giay_t(.55,-1.68,.5,-.3)
def fit_t():
    # quần chật không cài nổi, quần vừa vặn
    nguoi_t(-.95,-1.7,1.05,CAM_t,.3,'daT',-4,tt=[(-.34,1.35),(-.85,1.05),(-.5,.72)],tp=[(.34,1.35),(.85,1.05),(.5,.72)],duoi=0,yt=-.4,bung=1.5)
    O([(-1.42,-1.0),(-1.12,-.98),(-.95,-1.12),(-.78,-.98),(-.48,-1.0),(-.52,-1.6),(-.9,-1.6),(-.95,-1.3),(-1.0,-1.6),(-1.38,-1.6)],.02,'#3B5F8A',t=.05);O(ell(-1.12,-1.05,.04,.04,10),-.04,'#E9B24A',t=.03)
    for q in(-1,1):O(chi_t([(-.95+q*.72,-.62),(-.95+q*.88,-.55)],.028,0),-.1,'#D8281C',t=.03)
    nguoi_t(.98,-1.7,1.05,CAM_t,.3,'vui',4,tt=[(-.34,1.4),(-.7,1.1),(-.42,.85)],tp=[(.34,1.4),(.7,1.6),(.72,2.0)],duoi=0,yt=-.4)
    O([(.52,-.98),(1.44,-.98),(1.42,-1.62),(1.05,-1.62),(.98,-1.3),(.91,-1.62),(.54,-1.62)],.02,'#3B5F8A',t=.05);O(hop(.5,-1.06,1.46,-.94,.02),-.03,'#8E4A34',t=.03);O(hop(.91,-1.07,1.05,-.93,.02),-.06,'#E9B24A',t=.03)
    O(ribbon([(.02,-1.8),(.02,1.4)],.018),.4,'#B5A48A',t=.02);dau_nhan_t(-.95,1.52,.55,.1,0);dau_nhan_t(.98,1.52,.6,.1,1)
def bargain_t():
    # cùng cái áo khoác: chỗ kia đòi cả đống xu, ở đây một xu là mua được, mèo sướng rơn
    ao_t(-1.18,1.02,.8,.4,'#8E4A34',1,1);ao_t(1.0,1.02,.8,.4,'#8E4A34',1,1)
    for i,(x,n) in enumerate(((-1.6,6),(-1.22,8),(-.84,7))):coc_t(x,-1.55,n,.19,.2-.05*i)
    O(ribbon([(-.26,-1.8),(-.26,1.8)],.018),.5,'#B5A48A',t=.02);dau_nhan_t(-1.2,-.22,.42,-.1,0)
    nguoi_t(1.12,-1.88,.76,CAM_t,.2,'vui',6,tt=[(-.34,1.4),(-.72,1.2),(-1.0,1.35)],tp=[(.34,1.4),(.68,1.65),(.74,2.1)],ao='#5B93A6',duoi=0,yt=-.35)
    xu_t(.33,-.72,.2,-.35);dau_nhan_t(.12,-.12,.42,-.1,1)
    for x,z,r in((.2,1.35,.14),(1.75,1.45,.17),(1.8,.5,.1)):sao_t(x,z,r,.1,'#F0B840')
def cash_t():
    # xấp tiền giấy và xu, thẻ bị gạch chéo
    for i,a in enumerate((-34,-17,0,17,34)):q=math.radians(a);tien_t(-.42+.72*math.sin(q),-.15+.72*math.cos(q),1.25,.3-.05*i,a-90)
    O(chi_t([(-1.0,-1.85),(-.78,-.9),(-.42,-.42)],.24),-.0,'#DD8A3C',t=.08);O(ell(-.42,-.3,.36,.32,30),-.06,'#F0B26A',t=.07)
    for x,z in((.35,-1.55),(.8,-1.6),(.55,-1.25)):xu_t(x,z,.24,-.2-.05*x)
    nhom_t(lambda:(O(tay(-.62,-.4,.62,.4,.08),0,'#5B93A6',t=.05),O(hop(-.61,.1,.61,.25,.01),-.04,'#2C2A39',t=.02),O(tay(-.48,-.2,-.22,.0,.03),-.04,'#E9B24A',t=.03)),1.2,.05,.9,.0,8);dau_nhan_t(1.2,.05,1.1,-.15,0)
def exchange_t():
    # áo nhỏ đưa qua, áo cỡ lớn cùng kiểu đưa lại, hai mũi tên ngược chiều
    nguoi_t(-1.25,-1.85,.82,CAM_t,.4,'cuoi',4,tp=[(.34,1.4),(.65,1.15),(.85,1.4)],ao='#E9B24A',duoi=0,yt=-.3)
    nguoi_t(1.3,-1.7,.82,DEN_t,.6,'cuoi',-4,tt=[(-.34,1.4),(-.65,1.15),(-.85,1.4)],ao='#33475F',duoi=0,yt=-.3);quantay_t(.62,1.88,-1.05,.1)
    ao_t(-.95,1.2,.52,.3,'#C9402E',0);ao_t(.88,1.08,.92,.3,'#C9402E',0)
    muiten_t([(-.55,-.12),(-.1,.12),(.42,-.02)],.085,.0,'#3F8069');muiten_t([(.42,-.72),(-.05,-.95),(-.5,-.78)],.085,.0,'#F0923A')
def onsale_t():
    # cả kệ túi đều treo thẻ đỏ có mũi tên giảm, khách ùa tới
    O(tay(-1.85,1.35,1.85,1.85,.05),.3,'#D8281C',t=.08);[O(kin([(-1.85+i*.37,1.38),(-1.48+i*.37,1.38)],arc(-1.665+i*.37,1.38,.185,.2,0,-180,10)),.24,['#FFFFFF','#D8281C'][i%2],t=.05) for i in range(10)]
    O(tay(-1.8,-.55,1.8,1.4,.03),.6,'#F6E3BC',t=.05)
    for z in(.28,-.52):O(tay(-1.82,z-.1,1.82,z,.02),.35,'#8E5A38',t=.3)
    C=['#5B93A6','#E9B24A','#3F8069','#8E98AD','#E8793A','#8FC0CC','#C48F4C','#33475F']
    for j,z in enumerate((.6,-.2)):
        for i in range(4):x=-1.35+i*.9;tuixach_t(x,z+.02,.58,.2-.05*j,C[j*4+i]);the_t(x+.24,z-.1,.36,.02-.05*j,12,'#D8281C',giam_t)
    nguoi_t(-1.05,-1.85,.6,CAM_t,-.25,'vui',4,tt=[(-.34,1.42),(-.72,1.6),(-.74,2.05)],tp=[(.34,1.42),(.72,1.6),(.74,2.05)],ao='#5B93A6',duoi=0);nguoi_t(.02,-1.85,.6,DEN_t,-.3,'vui',-4,tt=[(-.34,1.42),(-.72,1.6),(-.74,2.05)],tp=[(.34,1.42),(.72,1.6),(.74,2.05)],ao='#E9B24A',duoi=0);nguoi_t(1.08,-1.85,.6,KEM_t,-.25,'vui',4,tt=[(-.34,1.42),(-.72,1.6),(-.74,2.05)],tp=[(.34,1.42),(.72,1.6),(.74,2.05)],ao='#C9402E',duoi=0)
def soldout_t():
    # quầy vé kéo cửa, kệ vé trống trơn, một người cầm vé cuối vui vẻ đi, người sau tiu nghỉu
    O(tay(-1.85,-1.8,.55,1.2,.04),.5,'#C9402E',t=.1);O(tay(-1.95,1.1,.65,1.6,.05),.44,'#8E261C',t=.14)
    nhom_t(lambda:(O(kin([(-.42,-.22),(.42,-.22)],arc(.42,0,.08,.08,-90,-270,8),[(.42,.22),(-.42,.22)],arc(-.42,0,.08,.08,90,-90,8)),0,'#F0CE86',t=.04),sao_t(0,0,.15,-.05,'#C9402E')),-.65,1.34,.9,.3)
    O(tay(-1.6,-.45,.3,.85,.03),.42,'#5A2A20',t=.03);[O(hop(-1.6,-.36+i*.17,.3,-.23+i*.17,.01),.38,'#B5A48A',t=.03) for i in range(7)];O(tay(-1.75,-.62,.45,-.42,.03),.3,'#F0CE86',t=.2)
    dau_nhan_t(-.65,.22,1.1,.25,0)
    nguoi_t(.62,-1.85,.92,CAM_t,.0,'buon',8,tt=[(-.34,1.4),(-.6,1.1),(-.42,.85)],tp=[(.34,1.4),(.6,1.1),(.42,.85)],ao='#5B93A6',duoi=0,yt=-.3);nguoi_t(1.45,-1.85,.8,KEM_t,.2,'met',-6,ao='#3F8069',duoi=0)
    for i in range(3):O(tay(-1.62+i*.62,-1.5,-1.12+i*.62,-.85,.02),.42,'#8E261C',t=.03)
def budget_t():
    # chia tiền tháng vào ba lọ: nhà, ăn, xe; ghi sổ
    nguoi_t(-.05,-1.45,1.0,DEN_t,.6,'xuong',6,tt=[(-.34,1.4),(-.72,1.2),(-.8,.92)],tp=[(.34,1.4),(.75,1.15),(.72,1.0)],ao='#E9B24A',duoi=0,yt=-.3)
    ban_t(-1.5,.1)
    for i,(x,n) in enumerate(((-1.25,5),(0,3),(1.25,2))):
        O(tay(x-.46,-1.5,x+.46,-.42,.12),.0,'#CFEAF0',t=.03);O(tay(x-.36,-.45,x+.36,-.32,.03),-.03,'#8E98AD',t=.06)
        coc_t(x-.17,-1.38,n,.17,-.08);coc_t(x+.19,-1.38,max(1,n-1),.17,-.1)
    # nhãn trên lọ: nhà, tô cơm, xe
    for x in(-1.25,0,1.25):O(tay(x-.33,-.98,x+.33,-.52,.05),-.32,'#FFFFFF',t=.03)
    nhanho_t(-1.25,-.76,.28,-.36);oto_t(1.25,-.74,.21,-.36,'#5B93A6');ca_t(0,-.75,.25,-.37,'#E8793A')
    for i,x in enumerate((-1.25,1.25)):xu_t(x,.35,.2,.0);muiten_t([(x,.05),(x,-.12)],.05,.0,'#F0923A')
    tien_t(-1.25,.95,.62,.0,-8);tien_t(1.25,.95,.62,.0,8)
def brand_t():
    # mọi món đều mang cùng một logo ngôi sao, biển hiệu cũng vậy
    O(tay(-1.1,.85,1.1,1.85,.08),.3,'#33475F',t=.08);O(ell(0,1.35,.42,.42,36),.23,'#C9402E',t=.05);sao_t(0,1.35,.38,.17,'#FFD23C')
    ao_t(-1.1,-.05,.85,.2,'#C9402E',0);sao_t(-1.1,-.12,.24,.1,'#FFD23C');giay_t(1.0,-.1,1.0,.2,'#C9402E',0,1);tuixach_t(-.85,-1.3,.92,.0,'#C9402E',1)
    # mũ lưỡi trai
    O(kin(arc(.95,-1.45,.52,.55,0,180,24)),.0,'#C9402E',t=.08);O(kin(bez((1.2,-1.47),((1.6,-1.4),(1.8,-1.5),(1.82,-1.58)),((1.5,-1.62),(1.2,-1.6),(.9,-1.58)))),-.06,'#8E261C',t=.06);sao_t(.95,-1.2,.2,-.08,'#FFD23C')
def fittingroom_t():
    # buồng có rèm kéo hở, gương bên trong, móc áo, mèo ló đầu
    O(tay(-1.45,-1.85,1.45,1.8,.05),.7,'#8E5A38',t=.08);O(tay(-1.25,-1.7,1.25,1.6,.03),.65,'#F6E3BC',t=.03);guong_t(.55,.1,.42,1.15,.58)
    O(chi_t([(-1.4,1.45),(1.4,1.45)],.05,0),.05,'#E9B24A',t=.06)
    nguoi_t(.12,-1.72,.98,CAM_t,.4,'vui',8,tp=[(.34,1.4),(.66,1.1),(.42,.9)],ao='#5B93A6',duoi=0,yt=-.2)
    O(kin([(-1.38,1.42),(-.12,1.42)],bez((-.12,1.42),((-.1,.6),(-.3,-.2),(-.2,-1.45))),[(-1.38,-1.5)]),-.1,'#C9402E',t=.05);[O(ribbon(cr([(-1.18+i*.27,1.4),(-1.2+i*.26,0),(-1.2+i*.25,-1.42)]),.03),-.15,'#8E261C',t=.03) for i in range(4)];[O([ell(-1.25+i*.27,1.47,.07,.08,14),ell(-1.25+i*.27,1.47,.04,.05,12)],-.12,'#7A3D2C',t=.03) for i in range(5)]
    ao_t(1.42,.45,.5,-.05,'#3F8069')
def lookfor_t():
    # cầm kính lúp lướt dọc kệ, trong đầu là hộp quà
    for z in(.45,-.45,-1.35):O(tay(-.1,z-.1,1.88,z,.02),.5,'#8E5A38',t=.3)
    O(tay(-.12,-1.85,1.88,1.5,.03),.72,'#F6E3BC',t=.05)
    tuixach_t(.35,.72,.5,.4,'#E9B24A');giay_t(1.25,.62,.6,.4);dienthoai_t(.35,-.05,.62,.4);cay_t(1.3,-.2,.75,.4);O(ell(.4,-1.0,.3,.33,30),.4,'#D8281C',t=.1);tuigiay_t(1.3,-.98,.55,.4)
    nguoi_t(-1.0,-1.85,1.08,CAM_t,.2,'hoi',6,tp=[(.34,1.4),(.78,1.05),(1.0,1.2)],tt=[(-.34,1.4),(-.68,1.05),(-.5,.75)],ao='#5B93A6',duoi=0,yt=-.4)
    O(chi_t([(.05,-.62),(.32,-.32)],.06,0),-.4,'#7A3D2C',t=.07);O([ell(.55,-.06,.42,.42,40),ell(.55,-.06,.33,.33,36)],-.42,'#2C2A39',t=.07)
    nghi_t([(-.9,1.12,.05),(-.85,1.2,.05)],-.98,1.52,.5,.62,.36);hopqua_t(-.98,1.48,.42,.42)
def waste_t():
    # vung tay ném tiền vào thùng rác đầy đồ vô dụng
    O([(.25,-.5),(1.55,-.5),(1.4,-1.85),(.4,-1.85)],.0,'#8E98AD',t=.2);[O(ribbon([(.55+i*.23,-.68),(.6+i*.2,-1.72)],.03),-.13,'#6E7890',t=.03) for i in range(4)];O(tay(.15,-.6,1.65,-.42,.05),-.04,'#6E7890',t=.24)
    tien_t(.62,-.18,.8,.08,-50);tien_t(1.12,-.12,.8,.1,35);xu_t(.9,-.22,.2,.05)
    nguoi_t(-.98,-1.85,1.12,CAM_t,.3,'cuoi',4,tp=[(.34,1.4),(.8,1.5),(1.08,1.85)],tt=[(-.34,1.4),(-.66,1.1),(-.3,.95)],ao='#5B93A6',duoi=0,yt=-.4)
    for x,z,a in((.55,.62,20),(1.25,1.12,-25),(1.6,.35,62)):tien_t(x,z,.7,.0,a)
    xu_t(1.05,.42,.17,-.05)
    tien_t(-1.3,-.85,.6,-.35,10)

# ---------- chủ đề Nhà ở ----------
XAM_t={k:'#A9A499' for k in CAM_t}
def khoa_t(x,z,s,y,a=0,c='#E9B24A'):
    """chìa khóa, đầu tròn bên trái"""
    nhom_t(lambda:(O([ell(-.42,0,.28,.28,28),ell(-.42,0,.13,.13,18)],0,c,t=.06),O(hop(-.18,-.07,.6,.07,.02),.01,c,t=.05),O(hop(.32,-.26,.42,0,.01),.01,c,t=.05),O(hop(.48,-.22,.58,0,.01),.01,c,t=.05)),x,z,s,y,a)
def chum_t(x,z,s,y):
    """chùm chìa khóa của chủ nhà"""
    O([ell(x,z,.26*s,.26*s,28),ell(x,z,.19*s,.19*s,24)],y,'#8E98AD',t=.05)
    for i,(a,c) in enumerate(((60,'#E9B24A'),(90,'#C9402E'),(120,'#5B93A6'))):q=math.radians(a);khoa_t(x+.75*s*math.cos(q),z-.72*s*math.sin(q),.8*s,y-.03*(i+1),a,c)
def chungcu_t(x,z,w,h,y,cot=2,hang=3,c='#C9785A',nha=()):
    """nhà nhiều phòng, nha: {(cột,hàng):hàm vẽ trong cửa sổ}"""
    O(tay(x-w,z-h,x+w,z+h,.03),y,c,t=.12);O(tay(x-w-.08,z+h-.08,x+w+.08,z+h+.1,.03),y-.04,'#8E261C',t=.16)
    nha=dict(nha);bw=2*w/cot;bh=(2*h-.55)/hang
    for i in range(cot):
        for j in range(hang):
            a,b=x-w+bw*(i+.5),z+h-.12-bh*(j+.5)
            O(tay(a-bw*.33,b-bh*.36,a+bw*.33,b+bh*.36,.02),y-.07,'#FBF5E6',t=.03);O(tay(a-bw*.27,b-bh*.29,a+bw*.27,b+bh*.29,.02),y-.1,'#FFD98A' if (i,j) in nha else '#5B7390',t=.02)
            if (i,j) in nha and nha[i,j]:nha[i,j](a,b)
    O(tay(x-.17,z-h,x+.17,z-h+.48,.03),y-.08,'#5A2A20',t=.04)
def sofa_t(x,z,s,y,c='#5B93A6',cu=0):
    d='#33475F' if c=='#5B93A6' else '#6E5A3E'
    def f():
        O(tay(-.95,-.1,.95,.62,.16),.1,c,t=.1);O(tay(-.85,-.3,.85,.08,.06),-.0,c,t=.14);O(ribbon([(0,-.28),(0,.05)],.014),-.08,d,t=.02)
        for q in(-1,1):O(tay(q*1.0-.2,-.42,q*1.0+.2,.3,.12),-.05,c,t=.18);O(hop(q*.9-.06,-.58,q*.9+.06,-.4,.01),.0,'#5A2A20',t=.08)
        O(tay(-.9,-.45,.9,-.26,.03),-.02,d,t=.12)
        if cu:
            O([(-.5,.5),(-.3,.42),(-.12,.52),(-.2,.3),(-.4,.22),(-.55,.3)],.03,'#F8EBCF',t=.02);nhom_t(lambda:(O(tay(-.16,-.14,.16,.14,.02),0,'#C9402E',t=.03),[O(ribbon([(q*.16-.04,b),(q*.16+.04,b)],.012),-.03,'#FBF5E6',t=.02) for q in(-1,1) for b in(-.07,.07)]),.45,.36,1,.03,10)
            O(chi_t([(.3+.09*(1 if i%2 else -1),.05+i*.07) for i in range(6)],.022,0),-.12,'#8E98AD',t=.03);O(chi_t([(-.98,-.2),(-1.05,-.02),(-.94,.12)],.02,0),-.16,'#2C2A39',t=.02)
    nhom_t(f,x,z,s,y)
def tulanh_t(x,z,s,y):nhom_t(lambda:(O(tay(-.45,-1.0,.45,1.0,.08),0,'#8FC0CC',t=.2),O(hop(-.44,.24,.44,.29,.01),-.12,'#33475F',t=.02),O(chi_t([(-.3,.42),(-.3,.7)],.03,0),-.14,'#FFFFFF',t=.04),O(chi_t([(-.3,.1),(-.3,-.35)],.03,0),-.14,'#FFFFFF',t=.04)),x,z,s,y)
def maygiat_t(x,z,s,y,quay=1):
    def f():
        O(tay(-.72,-.85,.72,.85,.06),0,'#FFFFFF',t=.24);O(tay(-.7,.52,.7,.82,.04),-.14,'#8FC0CC',t=.03);O(ell(.45,.67,.1,.1,18),-.17,'#33475F',t=.04);O(hop(-.55,.6,-.1,.74,.02),-.17,'#33475F',t=.02)
        O([ell(0,-.15,.52,.52,40),ell(0,-.15,.4,.4,36)],-.15,'#8E98AD',t=.06);O(ell(0,-.15,.41,.41,36),-.13,'#5B93A6' if quay else '#33475F',t=.02)
        if quay:
            O(kin(bez((-.3,-.1),((-.2,.1),(.0,.05),(.1,-.05)),((.2,-.2),(.0,-.35),(-.1,-.3)),((-.25,-.3),(-.35,-.2),(-.3,-.1)))),-.16,'#C9402E',t=.03);O(kin(bez((.05,.1),((.2,.15),(.3,.0),(.25,-.12)),((.1,-.1),(.0,.0),(.05,.1)))),-.17,'#E9B24A',t=.03);[O([ell(a,b,.07,.07,14),ell(a,b,.045,.045,12)],-.19,'#FFFFFF',t=.02) for a,b in((-.2,.08),(.12,-.38),(.28,.05),(-.28,-.3))]
    nhom_t(f,x,z,s,y)
def dencay_t(x,z,s,y):nhom_t(lambda:(O(chi_t([(0,-.9),(0,.4)],.04,0),0,'#5A2A20',t=.05),O(ell(0,-.92,.26,.07,20),0,'#5A2A20',t=.05),O([(-.34,.3),(.34,.3),(.2,.78),(-.2,.78)],-.05,'#F0B840',t=.08)),x,z,s,y)
def bucket_t(x,z,s,y,nuoc=1):nhom_t(lambda:(O(ribbon(arc(0,.3,.42,.45,0,180,20),.02),.03,'#5C5160',t=.03),O([(-.45,.32),(.45,.32),(.33,-.42),(-.33,-.42)],0,'#C9402E',t=.16),O(ell(0,.32,.45,.1,30),-.06,'#8E261C',t=.03),O(ell(0,.31,.39,.075,28),-.09,'#8FC9E0',t=.02) if nuoc else None),x,z,s,y)
def ghin_t(x,z,s,y,c,ve,a=0):nhom_t(lambda:(to_t(0,0,.52,.82,0),O(ell(0,.42,.27,.27,30),-.05,c,t=.03),ve(),dong_t(-.36,.0,-.06,3,.15,-.05),dong_t(.1,.38,-.06,3,.15,-.05,'#5C5160',.03),O(tay(-.42,-.72,.42,-.52,.03),-.05,'#D8281C',t=.02),O(ribbon([(.05,-.62),(.34,-.62)],.035),-.08,'#FFFFFF',t=.014)),x,z,s,y,a)
def rent_t():
    # tháng nào cũng trả tiền để được ở: ba tờ lịch, mỗi tờ một xu; khách đưa tiền, chủ nhà đưa chìa khóa
    for i,x in enumerate((-1.25,0,1.25)):
        O(tay(x-.36,1.05,x+.36,1.72,.04),.2,'#FFFFFF',t=.05);O(tay(x-.37,1.52,x+.37,1.76,.03),.15,'#C9402E',t=.04);xu_t(x,1.27,.17,.12)
        if i<2:muiten_t([(x+.46,1.38),(x+.68,1.38)],.05,.15,'#3F8069')
    nguoi_t(-1.25,-1.85,.92,CAM_t,.3,'cuoi',4,tp=[(.34,1.4),(.65,1.2),(.88,1.42)],ao='#5B93A6',duoi=0,yt=-.3)
    nguoi_t(1.28,-1.85,.92,DEN_t,.3,'cuoi',-4,tt=[(-.34,1.4),(-.65,1.2),(-.88,1.42)],ao='#C9402E',duoi=0,yt=-.3)
    tien_t(-.22,-.42,.62,-.05,-6);khoa_t(.32,-.42,.5,-.1,20)
    O(tay(-.55,-1.8,.55,-.95,.03),.5,'#F6E3BC',t=.1);O([(-.72,-.98),(.72,-.98),(0,-.62)],.45,'#8E261C',t=.08);O(tay(-.42,-1.62,.05,-1.3,.03),.42,'#5B93A6',t=.03);O(tay(.15,-1.8,.42,-1.2,.03),.42,'#7A3D2C',t=.03)
def landlord_t():
    # nhân vật chính là chủ nhà: đứng trước tòa nhà cho thuê, cầm chùm chìa khóa; khách thuê chỉ là mấy mặt nhỏ trong cửa sổ
    m=lambda c:lambda a,b:dau_t(a,b-.02,.2,c,.42,'cuoi')
    chungcu_t(.72,.0,1.1,1.75,.6,2,3,'#C9785A',{(0,0):m(KEM_t),(1,0):m(DEN_t),(1,1):m(KEM_t),(0,1):None,(1,2):m(DEN_t)})
    nguoi_t(-.75,-1.88,1.12,CAM_t,.1,'vui',4,tt=[(-.34,1.4),(-.64,1.1),(-.36,.88)],tp=[(.34,1.4),(.75,1.15),(.98,1.4)],ao=VEST_t,duoi=0,yt=-.3);caravat_t(-.75,-1.88,1.12,.04)
    chum_t(.42,-.45,.85,-.42);muiten_t([(-.75,1.95),(-.75,1.42)],.11,-.1,'#D8281C')
def tenant_t():
    # nhân vật chính là người thuê: vali, thùng đồ, nhận chìa khóa một phòng; chủ nhà xám mờ
    chungcu_t(.95,.25,.9,1.5,.7,2,3,'#C9785A',{(0,1):None});khoa_t(.55,.32,.26,.5,0,'#C9402E')
    nguoi_t(1.18,-1.8,.8,XAM_t,.35,'cuoi',-4,tt=[(-.34,1.4),(-.66,1.2),(-.92,1.4)],ao='#C9C2B2',duoi=0,yt=-.3)
    nguoi_t(-.55,-1.85,1.08,CAM_t,.1,'vui',6,tt=[(-.34,1.4),(-.62,1.05),(-.72,.62)],tp=[(.34,1.4),(.7,1.15),(.84,1.35)],ao='#5B93A6',duoi=0,yt=-.35)
    khoa_t(.45,-.18,.5,-.35,-60);vali_t(-1.45,-1.42,.62,-.2,'#C9402E');thung_t(-1.42,-.72,.5,-.15,lambda:cay_t(0,.78,.8,.05))
    muiten_t([(-.55,1.95),(-.55,1.42)],.11,-.1,'#D8281C')
def deposit_t():
    # đưa trước một ít tiền, chủ nhà cất vào két có hình nhà và ổ khóa, rồi mới được chìa khóa
    nguoi_t(-1.3,-1.85,.88,CAM_t,.3,'cuoi',4,tp=[(.34,1.4),(.65,1.2),(.85,1.4)],ao='#5B93A6',duoi=0,yt=-.3);coc_t(-.52,-.5,3,.17,-.1)
    muiten_t([(-.6,.15),(-.3,.42),(.02,.2)],.07,.1,'#F0923A')
    O(tay(-.4,-1.75,.75,-.35,.08),.2,'#6E7890',t=.3);O(tay(-.28,-1.63,.63,-.47,.06),.0,'#8E98AD',t=.04);nhanho_t(.18,-.85,.36,-.05);O(ribbon(arc(.18,-1.28,.1,.12,0,180,14),.03),-.06,'#33475F',t=.04);O(tay(.0,-1.5,.36,-1.26,.03),-.1,'#E9B24A',t=.06)
    muiten_t([(.42,.05),(.72,.42),(1.02,.18)],.07,.1,'#3F8069')
    nguoi_t(1.35,-1.85,.88,DEN_t,.35,'cuoi',-4,tt=[(-.34,1.4),(-.58,1.05),(-.42,1.3)],ao=VEST_t,duoi=0,yt=-.35);khoa_t(.96,-.85,.55,-.32,90)
def utilitybills_t():
    # ba hóa đơn: điện, nước, ga; phía sau là ngôi nhà có dây điện, vòi nước
    nhanho_t(0,.95,1.35,.8,'#F6E3BC')
    ghin_t(-1.12,-.5,1.15,.2,'#FFE9A0',lambda:densang_t(0,.45,.34,-.1),-7)
    ghin_t(.02,-.72,1.15,.05,'#CFEAF0',lambda:giot_t(0,.37,.1,-.1,'#3B8FC0'),0)
    ghin_t(1.15,-.5,1.15,-.1,'#F6D0B0',lambda:lua_t(0,.26,.34,-.1),7)
def phong_t(x0,x1,z0,z1,y,c='#CFE6E0'):O(tay(x0,z0,x1,z1,.04),y,c,t=.06);O(tay(x0,z0,x1,z0+.42,.03),y-.05,'#B4764C',t=.04);O(hop(x0,z0+.4,x1,z0+.47,.01),y-.08,'#FFFFFF',t=.03)
def furnished_t():
    # căn trống trơn đối lại căn đã có sẵn đủ đồ
    phong_t(-1.88,-.62,-.85,.75,.6);O(tay(-1.5,.05,-1.0,.5,.02),.53,'#8FC9E0',t=.03);dau_nhan_t(-1.25,-1.35,.5,.2,0)
    phong_t(-.45,1.88,-1.2,1.35,.6);cuaso_t(.75,.88,.36,.32,.5,0);sofa_t(.62,-.55,.62,.3,'#C9402E');dencay_t(-.2,-.2,.72,.35)
    tulanh_t(1.58,-.18,.62,.35);O(tay(.22,-1.1,1.02,-.95,.03),.05,'#7A3D2C',t=.2);[O(hop(a-.03,-1.18,a+.03,-1.0,.01),.08,'#7A3D2C',t=.05) for a in(.3,.94)];cay_t(.62,-.8,.42,.0);O(tay(-.05,.5,.25,.85,.02),.5,'#E9B24A',t=.04);tim_t(.1,.67,.007,.46)
    dau_nhan_t(.72,-1.58,.5,.0,1)
def spacious_t():
    # bếp rất rộng, mèo bé tí dang tay giữa phòng, mũi tên kéo ra hai bên
    O(tay(-1.88,-1.5,1.88,1.5,.04),.7,'#F6E3BC',t=.06);O([(-1.88,-1.5),(1.88,-1.5),(1.55,-.35),(-1.55,-.35)],.62,'#D9A865',t=.04)
    for a in(-1.1,-.4,.4,1.1):O(ribbon([(a*1.2,-1.48),(a*.95,-.37)],.014),.58,'#B57F2E',t=.02)
    for x in(-.62,.62):cuaso_t(x,.78,.42,.44,.6,0)
    O(tay(-1.8,-.62,-.95,.1,.03),.5,'#5B93A6',t=.2);O(tay(-1.84,.06,-.9,.18,.02),.45,'#FFFFFF',t=.26);O(tay(.95,-.62,1.45,.1,.03),.5,'#5B93A6',t=.2);O(tay(.9,.06,1.48,.18,.02),.45,'#FFFFFF',t=.26);tulanh_t(1.66,.05,.68,.45)
    O(tay(-1.55,.18,-1.15,.36,.03),.4,'#C9402E',t=.1);cay_t(1.15,.36,.36,.4)
    nguoi_t(0,-1.1,.4,CAM_t,.1,'vui',0,tt=[(-.34,1.42),(-.8,1.5),(-1.15,1.75)],tp=[(.34,1.42),(.8,1.5),(1.15,1.75)],ao='#C9402E',duoi=0)
    muiten_t([(-.72,-.98),(-1.5,-.98)],.085,.0,'#3F8069');muiten_t([(.72,-.98),(1.5,-.98)],.085,.0,'#3F8069')
def choi_t(x,z,s,y,a=0):nhom_t(lambda:(O(chi_t([(0,-.3),(0,1.5)],.045,0),.02,'#8A5A2C',t=.05),O([(-.16,-.25),(.16,-.25),(.36,-.85),(-.36,-.85)],0,'#E9B24A',t=.08),O(hop(-.18,-.34,.18,-.24,.02),-.05,'#C9402E',t=.03),[O(ribbon([(q*.08,-.4),(q*.18,-.82)],.012),-.05,'#A8721F',t=.02) for q in(-1,0,1)]),x,z,s,y,a)
def householdchores_t():
    # hai bạn chia nhau: người quét nhà, người rửa bát; rổ đồ giặt đang chờ; bảng phân công trên tường
    O(tay(-.95,.95,.95,1.88,.05),.6,'#7A3D2C',t=.05);O(tay(-.87,1.02,.87,1.81,.04),.55,'#FFFFFF',t=.03)
    choi_t(-.58,1.42,.32,.45);dia_t(0,1.42,.24,.45);ao_t(.58,1.42,.26,.45,'#5B93A6',0)
    for i,m in enumerate((CAM_t,DEN_t,CAM_t)):dau_t(-.58+.58*i,1.13,.11,m,.45,'cuoi')
    nguoi_t(-1.1,-1.85,.98,CAM_t,.3,'cuoi',4,tt=[(-.34,1.4),(-.55,1.1),(.12,1.0)],tp=[(.34,1.4),(.62,1.3),(.4,1.42)],ao='#5B93A6',duoi=0,yt=-.4);choi_t(-.72,-1.0,.86,-.18,-14)
    [O(ell(a,b,.05,.035,8),.0,'#8E98AD',t=.03) for a,b in((-.2,-1.75),(-.05,-1.65),(-.3,-1.6))]
    nguoi_t(1.05,-1.7,.98,DEN_t,.5,'cuoi',-4,tt=[(-.34,1.4),(-.62,1.05),(-.2,.98)],tp=[(.34,1.4),(.62,1.05),(.25,1.05)],ao='#E9B24A',duoi=0,yt=-.4)
    ban2_t(.2,1.88,-.95,.05,'#8FC0CC');O(ell(1.08,-.62,.3,.3,30),-.0,'#FFFFFF',t=.05);O([ell(1.08,-.62,.2,.2,26),ell(1.08,-.62,.17,.17,24)],-.05,'#5B93A6',t=.02);[O([ell(a,b,r,r,16),ell(a,b,r*.7,r*.7,14)],-.12,'#8FC9E0',t=.02) for a,b,r in((.75,-.82,.1),(1.38,-.8,.12),(.9,-.88,.07),(1.5,-.55,.07))];[dia_t(1.62,-.88+i*.07,.24,-.05-.02*i) for i in range(3)]
def dothelaundry_t():
    # cho quần áo vào máy giặt, rổ đồ bẩn, dây phơi đồ sạch
    O(ribbon(cr([(-1.85,1.6),(0,1.42),(1.85,1.6)]),.018),.5,'#7A3D2C',t=.03);ao_t(-1.25,1.1,.52,.45,'#E9B24A',0);quan_t(-.35,1.02,.5,.45);ao_t(.55,1.05,.52,.45,'#3F8069',0)
    for x in(-1.4,-1.1,-.5,-.2,.4,.7):O(hop(x-.03,1.35,x+.03,1.55,.01),.38,'#F0923A',t=.04)
    maygiat_t(1.0,-.85,1.12,.3);nguoi_t(-.72,-1.85,.98,CAM_t,.2,'vui',6,tp=[(.34,1.4),(.75,1.0),(1.1,.95)],ao='#C9402E',duoi=0,yt=-.45);ao_t(.46,-.95,.42,-.22,'#8FC0CC',0)
    O([(-1.88,-1.05),(-1.12,-1.05),(-1.2,-1.82),(-1.8,-1.82)],-.15,'#D9A865',t=.16);[O(ribbon([(-1.84,-1.25-i*.2),(-1.16,-1.25-i*.2)],.02),-.24,'#8A5A2C',t=.02) for i in range(3)];[O(ell(a,-1.0,.2,.15,18),-.08,c,t=.05) for a,c in((-1.68,'#C9402E'),(-1.32,'#5B93A6'),(-1.5,'#F8EBCF'))]
def tidyup_t():
    # sàn bừa đồ, mèo nhặt từng thứ bỏ vào thùng, kệ bên phải đã ngăn nắp
    O(tay(-1.9,-1.88,1.9,-1.3,.04),.5,'#D9A865',t=.05);O(tay(.62,-1.3,1.85,1.6,.03),.6,'#8E5A38',t=.08)
    for j in range(3):O(tay(.72,-1.12+j*.9,1.75,-.4+j*.9,.02),.55,'#F6E3BC',t=.03)
    for i in range(6):O(hop(.8+i*.15,.72,.92+i*.15,1.22-.06*(i%3),.01),.45,['#C9402E','#5B93A6','#E9B24A','#3F8069','#8E98AD','#E8793A'][i],t=.08)
    for i,c in enumerate(('#5B93A6','#C9402E','#FFFFFF')):O(tay(.85,-.18+i*.13,1.6,-.07+i*.13,.03),.45,c,t=.1)
    nguoi_t(-.72,-1.7,1.0,CAM_t,.2,'cuoi',6,tt=[(-.34,1.4),(-.62,1.05),(-.5,.75)],tp=[(.34,1.4),(.75,1.2),(.98,1.02)],ao='#5B93A6',duoi=0,yt=-.4)
    thung_t(.72,-1.32,.72,-.15);O(ell(.4,-.55,.19,.19,24),-.28,'#D8281C',t=.08);O(ribbon(arc(.4,-.55,.19,.06,180,360,12),.02),-.34,'#FFFFFF',t=.02);muiten_t([(.72,-.5),(.72,-.72)],.05,-.3,'#3F8069')
    nhom_t(lambda:ao_t(0,0,.42,0,'#E9B24A',0),-1.5,-1.55,1,-.1,35);O(tay(-1.05,-1.86,-.6,-1.74,.02),-.15,'#3F8069',t=.08);nhom_t(lambda:giay_t(0,0,.4,0),-1.6,-1.0,1,.1,-50);O(ell(-.2,-1.78,.1,.1,14),-.2,'#5B93A6',t=.06)
def leak_t():
    # mái ngói cũ thủng, nước nhỏ xuống xô, mèo ngao ngán
    O([(-1.88,.75),(0,1.85),(1.88,.75),(1.88,.5),(0,1.55),(-1.88,.5)],.2,'#A93226',t=.16)
    for q in(-1,1):
        for i in range(6):
            t=(i+.5)/6;O(tay(q*(1.75*t)-.15,1.72-1.02*t-.17,q*(1.75*t)+.15,1.72-1.02*t+.12,.05),.08-.004*i,['#C9402E','#CF6A4A'][i%2],t=.05)
    O(tay(-1.6,-1.8,1.6,1.0,.02),.6,'#F6E3BC',t=.05);O(tay(-1.75,-1.88,1.75,-1.68,.03),.4,'#B4764C',t=.08)
    O(kin([(.42+.3*(1+.3*(i%2))*math.cos(i*math.pi/7),1.14+.24*(1+.3*(i%2))*math.sin(i*math.pi/7)) for i in range(14)]),-.04,'#33475F',t=.03);O(ell(.45,.72,.28,.12,24),.5,'#8E98AD',t=.02)
    for z,r in((.78,.12),(.32,.14),(-.12,.13),(-.52,.11)):giot_t(.45,z,r,-.12,'#4FA0CC')
    bucket_t(.45,-1.32,.98,.0);[O(chi_t([(.45+q*.12,-.88),(.45+q*.28,-.7)],.03,0),-.15,'#4FA0CC',t=.03) for q in(-1,1)]
    nguoi_t(-.85,-1.72,.86,DEN_t,.15,'lo',8,tt=[(-.34,1.4),(-.7,1.6),(-.62,2.0)],tp=[(.34,1.4),(.68,1.12),(.5,.85)],ao='#E9B24A',duoi=0,yt=-.4)
def appliance_t():
    # nhiều đồ điện trong nhà, dây cắm chung một ổ
    tulanh_t(-1.3,.55,1.05,.3);maygiat_t(-.15,.3,.75,.3,0)
    nhom_t(lambda:(O(tay(-.62,-.42,.62,.42,.05),0,'#C9402E',t=.2),O(tay(-.5,-.3,.2,.3,.03),-.12,'#23475A',t=.03),[O(ell(.42,.2-.2*i,.06,.06,12),-.13,'#FFFFFF',t=.03) for i in range(3)]),1.18,.02,.95,.3)
    nhom_t(lambda:(O(kin(bez((-.35,-.4),((-.4,.1),(-.3,.4),(0,.42)),((.3,.4),(.4,.1),(.35,-.4)))),0,'#E9B24A',t=.12),O(ribbon(arc(.3,.05,.3,.28,-80,80,14),.05),.03,'#2C2A39',t=.05),O([(-.3,.15),(-.62,.3),(-.55,.05),(-.36,-.1)],.02,'#E9B24A',t=.05),O(ell(0,.47,.07,.07,12),-.02,'#2C2A39',t=.05)),1.18,.95,.85,.3)
    O(ell(-.12,1.42,.4,.4,34),.32,'#CFE6E0',t=.05);[O([(-.12+.33*u*math.cos(math.radians(a))-v*math.sin(math.radians(a)),1.42+.33*u*math.sin(math.radians(a))+v*math.cos(math.radians(a))) for u,v in((.1,-.03),(.7,-.14),(1,.0),(.7,.12),(.1,.03))],.26,'#5B93A6',t=.03) for a in(90,210,330)];O([ell(-.12,1.42,.43,.43,34),ell(-.12,1.42,.38,.38,34)],.22,'#33475F',t=.03);O(chi_t([(-.12,1.0),(-.12,.95)],.05,0),.34,'#33475F',t=.05)
    O(tay(-.95,-1.72,.95,-1.32,.08),.0,'#FFFFFF',t=.12)
    for i,(x,P) in enumerate(((-.66,[(-1.3,-.5),(-1.35,-.95),(-.8,-.9),(-.66,-1.2)]),(-.22,[(-.15,-.34),(-.3,-.7),(-.22,-1.2)]),(.22,[(1.0,-.36),(.85,-.75),(.3,-.8),(.22,-1.2)]),(.66,[(1.72,.7),(1.86,-.4),(1.5,-.95),(.75,-.85),(.66,-1.2)]))):
        O(chi_t(P,.032),.15-.02*i,'#2C2A39',t=.04);O(tay(x-.13,-1.55,x+.13,-1.15,.04),-.1,'#33475F',t=.08)
def neighborhood_t():
    # dãy nhà cạnh nhau, cây, đèn đường, hàng xóm đi dạo chào nhau
    C=['#F6E3BC','#CFE6E0','#F0CE86','#F3C4B0','#F6E3BC','#CFEAF0'];R=['#C9402E','#33475F','#8E261C','#3F8069','#5B93A6','#C9402E']
    for i in range(3):x=-1.2+i*1.2;nhom_t(lambda:(O(tay(-.5,-.6,.5,.25,.02),0,C[i+3],t=.08),O([(-.62,.2),(.62,.2),(0,.72)],-.04,R[i+3],t=.08),O(tay(-.2,-.25,.2,.08,.02),-.06,'#FFD98A',t=.03)),x,1.05,.9,.75)
    O(tay(-1.9,-.62,1.9,.5,.05),.7,'#A9CF86',t=.05)
    for i in range(3):x=-1.25+i*1.25;nhom_t(lambda:(O(tay(-.5,-.6,.5,.25,.02),0,C[i],t=.08),O([(-.64,.2),(.64,.2),(0,.78)],-.04,R[i],t=.08),O(tay(-.14,-.6,.14,-.12,.03),-.06,'#7A3D2C',t=.03),[O(tay(q*.32-.1,-.22,q*.32+.1,.02,.01),-.06,'#FFD98A',t=.03) for q in(-1,1)]),x,-.05,1,.45)
    O(tay(-1.9,-1.85,1.9,-.65,.05),.5,'#8E98AD',t=.05);[O(hop(-1.7+i*.75,-1.3,-1.3+i*.75,-1.22,.01),.45,'#FBF5E6',t=.02) for i in range(5)]
    for x in(-.62,.62):O(chi_t([(x,-.68),(x,-.25)],.05,0),.25,'#7A3D2C',t=.05);O(ell(x,.0,.24,.3,24),.2,'#3F8069',t=.08)
    nguoi_t(-1.0,-1.75,.42,CAM_t,.1,'cuoi',4,tp=[(.34,1.42),(.72,1.65),(.74,2.1)],ao='#C9402E',duoi=0);nguoi_t(.35,-1.72,.42,DEN_t,.1,'cuoi',-4,tt=[(-.34,1.42),(-.72,1.65),(-.74,2.1)],ao='#E9B24A',duoi=0);nguoi_t(1.25,-1.78,.42,KEM_t,.1,'cuoi',-4,ao='#3F8069',duoi=0)
def moveout_t():
    # căn nhà cũ to, bên trong trống trơn, cửa mở; mũi tên đi từ trong nhà ra; mèo vẫy tay chào nhà, xe tải nhỏ chở đồ đi
    O(tay(-1.9,-1.88,1.9,-1.62,.04),.7,'#8E98AD',t=.05)
    O(tay(-1.8,-1.65,.35,.75,.02),.6,'#F6E3BC',t=.08);O([(-1.95,.7),(.5,.7),(-.72,1.75)],.5,'#C9402E',t=.14)
    O(tay(-1.62,-1.5,.15,.52,.02),.54,'#CFE6E0',t=.03);O(tay(-1.62,-1.5,.15,-1.05,.02),.5,'#D9A865',t=.03)
    muiten_t([(-1.35,.22),(-.4,.22),(.85,.22)],.13,.3,'#3F8069')
    def xetai():
        O(tay(-1.15,-.55,.45,-.2,.03),-.06,'#33475F',t=.12);O(tay(.5,-.55,1.15,.5,.12),0,'#C9402E',t=.14);O(tay(.72,.02,1.08,.36,.05),-.09,'#CFEAF0',t=.02);[banh_t(q,-.6,.24,-.1) for q in(-.7,.8)]
        sofa_t(-.62,.0,.46,.0);thung_t(.12,-.12,.44,.02,None,0);thung_t(.12,.26,.38,.04,None,0);vali_t(-.6,.52,.36,.03,'#E9B24A')
    nhom_t(xetai,1.12,-1.12,.72,.1)
    nguoi_t(-.62,-1.86,.66,CAM_t,-.05,'buon',-6,tt=[(-.34,1.42),(-.72,1.6),(-.78,2.1)],tp=[(.34,1.4),(.74,1.1),(.86,.8)],ct=[(-.2,.8),(-.36,.45),(-.42,.16)],cp=[(.2,.8),(.42,.5),(.4,.12)],ao='#5B93A6',duoi=0,yt=-.35);thung_t(-.22,-1.32,.4,-.45,lambda:cay_t(0,.78,.8,.05))

def balcony_t():
    # mặt tiền tầng trên, ban công lan can nhô ra, mèo tưới chậu rau thơm
    O(tay(-1.85,-1.85,1.85,1.85,.04),.7,'#E8B79A',t=.08);O(tay(-.95,-.6,.95,1.5,.03),.62,'#FFFFFF',t=.05);O(tay(-.82,-.6,-.03,1.38,.02),.57,'#5B93A6',t=.03);O(tay(.03,-.6,.82,1.38,.02),.57,'#5B93A6',t=.03)
    for x in(-1.42,1.42):O(tay(x-.26,.2,x+.26,1.2,.02),.62,'#FFFFFF',t=.04);O(tay(x-.18,.28,x+.18,1.12,.02),.58,'#5B7390',t=.03)
    nguoi_t(-.42,-1.05,.82,CAM_t,.35,'cuoi',6,tp=[(.34,1.42),(.72,1.35),(.98,1.6)],ao='#C9402E',duoi=0,yt=-.3)
    nhom_t(lambda:(O(tay(-.26,-.2,.26,.24,.05),0,'#E9B24A',t=.1),O(chi_t([(.2,-.08),(.52,.2)],.045,0),.02,'#E9B24A',t=.05),O(ribbon(arc(-.26,.04,.17,.17,90,270,12),.03),.02,'#E9B24A',t=.04)),.58,.32,.8,.05,24)
    for i in range(3):giot_t(1.08+.06*i,.12-.17*i,.045,-.0,'#4FA0CC')
    O(tay(-1.75,-1.25,1.75,-.98,.03),.0,'#C48F6A',t=.6);O(hop(-1.7,-.32,1.7,-.2,.03),-.15,'#33475F',t=.08);[O(chi_t([(-1.62+i*.27,-1.0),(-1.62+i*.27,-.25)],.032,0),-.12,'#33475F',t=.04) for i in range(13)]
    for x,s in((1.18,.72),(-1.32,.7)):cay_t(x,.0,s,-.18)
    cay_t(.75,-.02,.5,-.2);[O([(q*1.3-.16,-1.25),(q*1.3+.16,-1.25),(q*1.3,-1.6)],.1,'#C48F6A',t=.1) for q in(-1,1)]
def blanket_t():
    # chăn gấp dày có hoa văn và tua, một mèo quấn chăn ấm
    ve=dau_t(-.75,.72,1.0,CAM_t,.2,'camon',-4)
    O(kin(bez((-.75,.32),((-1.3,.3),(-1.85,-.6),(-1.8,-1.6)),((-1.3,-1.85),(-.2,-1.85),(.3,-1.6)),((.35,-.6),(-.2,.3),(-.75,.32)))),-.25,'#5B93A6',t=.08);O(kin(bez((-.78,.3),((-.3,.2),(.0,-.5),(-.55,-1.72)),(-.72,-1.74),((-.3,-.6),(-.5,-.1),(-.95,.26)))),-.31,'#33475F',t=.03)
    for a,b in((-1.35,-.6),(-1.5,-1.25),(-.95,-1.2),(-1.0,-.25),(.02,-1.1)):O([(a,b+.13),(a+.1,b),(a,b-.13),(a-.1,b)],-.32,'#F0CE86',t=.02)
    for i,(c,d) in enumerate((('#C9402E','#F0CE86'),('#C9402E','#F0CE86'),('#C9402E','#F0CE86'))):
        z=-1.62+i*.36;O(hop(.5,z-.17,1.82,z+.17,.16),-.1-.03*i,c,t=.3);[O(hop(.72+k*.3,z-.165,.84+k*.3,z+.165,.01),-.27-.03*i,d,t=.02) for k in range(4)]
    for i in range(9):O(chi_t([(.62+i*.14,-1.78),(.62+i*.14,-1.9)],.02,0),-.2,'#F0CE86',t=.02)
def decorate_t():
    # treo đèn lồng, dây cờ đỏ và cành đào lên nhà đón Tết
    O(tay(-1.55,-1.8,1.0,.62,.03),.6,'#F6E3BC',t=.08);O([(-1.8,.55),(1.25,.55),(.75,1.35),(-1.3,1.35)],.5,'#A93226',t=.14);O(tay(-.62,-1.8,.05,-.35,.03),.54,'#7A3D2C',t=.04)
    O(ribbon(cr([(-1.6,.5),(-.9,.22),(-.3,.45),(.35,.2),(1.05,.48)]),.018),.35,'#7A3D2C',t=.02)
    for i,(a,b) in enumerate(((-1.35,.34),(-1.02,.2),(-.68,.24),(-.08,.32),(.22,.18))):O([(a-.12,b),(a+.12,b),(a,b-.25)],.3,['#D8281C','#F0B840'][i%2],t=.03)
    def den(x,z,s,y):nhom_t(lambda:(O(ribbon([(0,.3),(0,.6)],.02),.02,'#7A3D2C',t=.02),O(ell(0,0,.36,.3,30),0,'#D8281C',t=.14),[O(hop(-.17,q*.3-.05,.17,q*.3+.05,.01),-.05,'#F0B840',t=.08) for q in(-1,1)],[O(ribbon([(q*.12,.26),(q*.17,0),(q*.12,-.26)],.012),-.1,'#F0B840',t=.02) for q in(-1,1)],O(chi_t([(0,-.36),(0,-.62)],.035,0),0,'#F0B840',t=.03)),x,z,s,y)
    den(-1.15,-.42,.8,.25);den(.72,.0,.95,.0)
    # thang và mèo
    for q in(-1,1):O(chi_t([(.95+q*.27,-1.85),(.95+q*.18,-.55)],.05,0),.25,'#D9A865',t=.05)
    for i in range(4):O(chi_t([(.72,-1.62+i*.32),(1.18,-1.62+i*.32)],.045,0),.22,'#D9A865',t=.05)
    nguoi_t(1.2,-.72,.72,CAM_t,.15,'vui',-6,tt=[(-.34,1.42),(-.62,1.6),(-.62,1.95)],tp=[(.34,1.4),(.62,1.1),(.42,.85)],ao='#E9B24A',duoi=0,yt=-.35)
    # chậu đào
    O([(-1.88,-1.35),(-1.3,-1.35),(-1.4,-1.85),(-1.78,-1.85)],-.05,'#C9402E',t=.12);[O(chi_t(P,.035),.0,'#5A2A20',t=.04) for P in([(-1.6,-1.35),(-1.55,-.95),(-1.3,-.62)],[(-1.58,-1.1),(-1.78,-.8)],[(-1.45,-.82),(-1.6,-.55)])]
    for a,b in((-1.3,-.6),(-1.8,-.78),(-1.6,-.52),(-1.42,-.86),(-1.7,-1.02),(-1.45,-.66)):[O(ell(a+.06*math.cos(k*1.257),b+.06*math.sin(k*1.257),.052,.052,12),-.06,'#F08CA0',t=.02) for k in range(5)];O(ell(a,b,.03,.03,10),-.1,'#F0B840',t=.02)
def getridof_t():
    # đẩy cái sofa cũ rách ra bãi rác
    nguoi_t(-1.25,-1.8,.98,CAM_t,.3,'daT',10,tt=[(-.34,1.4),(.1,1.1),(.55,1.02)],tp=[(.34,1.4),(.6,1.2),(.72,1.25)],ct=[(-.2,.8),(-.5,.5),(-.72,.18)],cp=[(.2,.8),(.36,.5),(.24,.14)],ao='#5B93A6',nga=8,duoi=0,yt=-.4)
    sofa_t(.12,-1.12,.82,.1,'#A88F62',1)
    O(tay(1.08,-1.8,1.88,-.35,.05),.45,'#3F8069',t=.2);O(tay(1.0,-.42,1.94,-.22,.03),.4,'#235A52',t=.24)
    nhom_t(lambda:[muiten_t([(.3*math.cos(math.radians(a)),.3*math.sin(math.radians(a))) for a in range(k+100,k+20,-10)],.05,0,'#FFFFFF',2.2) for k in(0,120,240)],1.48,-.95,.7,.28)
    for a,b,c in((1.25,-.12,'#8E98AD'),(1.62,-.08,'#C48F4C')):O(ell(a,b,.24,.2,20),.5,c,t=.08)
    muiten_t([(-.1,.35),(.45,.72),(1.15,.35)],.12,.1,'#D8281C')
    for z in(-1.5,-1.2):O(chi_t([(-1.9,z),(-1.72,z)],.02,0),.2,'#8E98AD',t=.03)
def mortgage_t():
    # ngân hàng đưa một khoản lớn để mua nhà, nhà bị xích vào ngân hàng, trả dần từng xu qua nhiều tờ lịch
    O([(-1.88,.35),(-.45,.35),(-1.16,.95)],.4,'#8E98AD',t=.12);O(tay(-1.82,.2,-.5,.36,.02),.38,'#6E7890',t=.14);[O(tay(-1.72+i*.32,-.62,-1.56+i*.32,.2,.02),.42,'#CFD6DE',t=.1) for i in range(4)];O(tay(-1.88,-.8,-.44,-.6,.02),.38,'#6E7890',t=.16);xu_t(-1.16,.56,.15,.28)
    nhanho_t(1.2,-.05,1.0,.4)
    muiten_t([(-.95,1.25),(.1,1.6),(1.0,1.2)],.1,.2,'#3F8069');tien_t(.02,1.6,.72,.05,-3);tien_t(.1,1.45,.72,.0,6)
    for i in range(5):a=-.42+i*.24;O([ell(a,-.42+.05*math.sin(i),.16,.09,22),ell(a,-.42+.05*math.sin(i),.1,.045,18)],.25-.03*(i%2),'#33475F',t=.04)
    for i in range(6):
        x=1.55-i*.62;O(tay(x-.23,-1.72,x+.23,-1.25,.03),.2,'#FFFFFF',t=.04);O(tay(x-.24,-1.38,x+.24,-1.22,.02),.16,'#C9402E',t=.03);xu_t(x,-1.54,.11,.12)
    muiten_t([(1.6,-1.0),(-1.6,-1.0)],.05,.1,'#F0923A')
def renovate_t():
    # nửa bếp cũ nứt nẻ, nửa bếp mới sáng, thợ mèo đội mũ bảo hộ lăn sơn
    O(tay(-1.88,-1.5,0,1.5,.03),.7,'#B5A48A',t=.06);O(tay(0,-1.5,1.88,1.5,.03),.7,'#CFEAF0',t=.06)
    for P in([(-1.5,1.4),(-1.35,1.1),(-1.5,.9),(-1.3,.6)],[(-.6,1.45),(-.75,1.2),(-.6,1.0)],[(-1.8,.2),(-1.55,.1),(-1.4,.25)]):O(chi_t(P,.025,0),.62,'#5C5160',t=.02)
    O(tay(-1.82,-1.45,-.35,-.42,.02),.5,'#8A7355',t=.2);O(tay(-1.86,-.46,-.3,-.32,.02),.46,'#6E5A3E',t=.26);nhom_t(lambda:O(tay(-.3,-.42,.3,.42,.02),0,'#6E5A3E',t=.05),-1.45,-.98,1,.38,12);O(tay(-1.0,-1.35,-.45,-.55,.02),.38,'#6E5A3E',t=.04);O([(-1.6,.55),(-.85,.42),(-.85,.95),(-1.6,1.05)],.55,'#8A7355',t=.1)
    O(tay(.4,-1.45,1.85,-.42,.02),.5,'#3F8069',t=.2);O(tay(.35,-.46,1.88,-.32,.02),.46,'#FFFFFF',t=.26);[O(tay(a,-1.35,a+.55,-.55,.02),.38,'#5FA585',t=.04) for a in(.52,1.18)];[O(ell(a,-.75,.04,.04,10),.34,'#F0CE86',t=.03) for a in(1.0,1.25)];O(tay(.95,.5,1.75,1.1,.02),.55,'#3F8069',t=.1);cay_t(1.55,-.12,.4,.38);sao_t(.75,1.25,.15,.5,'#F0B840');sao_t(1.7,.25,.11,.5,'#F0B840')
    nguoi_t(-.12,-1.85,1.0,CAM_t,.1,'vui',5,tt=[(-.34,1.4),(-.65,1.1),(-.5,.8)],tp=[(.34,1.4),(.72,1.5),(.78,1.95)],ao='#5B93A6',duoi=0,yt=-.35,them=lambda ve:(ve([kin(arc(0,2.5,.7,.62,0,180,26))],-.42,'#F0B840',t=.06),ve([hop(-.86,2.44,.86,2.58,.05)],-.48,'#E09A20',t=.06),ve([hop(-.09,2.56,.09,3.12,.04)],-.46,'#E09A20',t=.04)))
    O(chi_t([(.66,-.05),(.66,.42),(.48,.5),(.48,.68)],.035,0),-.3,'#8E98AD',t=.04);O(hop(.1,.66,.86,.94,.1),-.32,'#C9402E',t=.16)

# ---------- chủ đề Giáo dục ----------
def mutn_t(ve):
    """mũ tốt nghiệp"""
    ve([hop(-.52,2.42,.52,2.78,.05)],-.42,'#23304A',t=.06);ve([[(-1.0,2.86),(0,2.52),(1.0,2.86),(0,3.2)]],-.5,'#33475F',t=.06);ve([chi_t([(0,2.86),(.74,2.78),(.78,2.4)],.03,0)],-.56,'#F0B840',t=.03);ve([ell(.78,2.32,.07,.12,12)],-.58,'#F0B840',t=.03)
def truong_t(x,z,s,y):
    """trường học: nhà dài có tháp đồng hồ và cờ"""
    def f():
        O(tay(-1.0,-.6,1.0,.2,.02),0,'#F6E3BC',t=.1);O([(-1.1,.16),(1.1,.16),(.95,.45),(-.95,.45)],-.03,'#A93226',t=.1);O(tay(-.3,-.6,.3,.62,.02),-.06,'#F0CE86',t=.1);O([(-.4,.58),(.4,.58),(0,.95)],-.1,'#A93226',t=.1)
        dongho_t(0,.33,.17,-.14,0,90);O(tay(-.13,-.6,.13,-.18,.03),-.13,'#7A3D2C',t=.03);O(chi_t([(0,.95),(0,1.35)],.025,0),-.08,'#7A3D2C',t=.03);O([(0,1.35),(.34,1.23),(0,1.1)],-.1,'#D8281C',t=.03)
        for q in(-1,1):
            for a in(.48,.8):O(tay(q*a-.1,-.28,q*a+.1,.0,.02),-.05,'#8FC9E0',t=.03)
    nhom_t(f,x,z,s,y)
def bangden_t(x0,z0,x1,z1,y):O(tay(x0,z0,x1,z1,.05),y,'#8A5A2C',t=.08);O(tay(x0+.08,z0+.08,x1-.08,z1-.08,.03),y-.05,'#2F5E4E',t=.03)
def sach_t(x,z,s,y,c='#C9402E',a=0):nhom_t(lambda:(O(tay(-.62,-.4,.62,.4,.03),.03,c,t=.05),O([(-.57,-.34),(0,-.4),(0,.36),(-.57,.4)],-.02,'#FFFFFF',t=.04),O([(.57,-.34),(0,-.4),(0,.36),(.57,.4)],-.02,'#FBF5E6',t=.04),dong_t(-.48,-.08,.24,4,.13,-.06),dong_t(.08,.48,.24,4,.13,-.06)),x,z,s,y,a)
def but_t(x,z,s,y,a=0,c='#F0B840'):nhom_t(lambda:(O(hop(-.07,-.3,.07,.55,.01),0,c,t=.06),O([(-.07,-.3),(.07,-.3),(0,-.5)],0,'#F6E3BC',t=.05),O(hop(-.07,.45,.07,.58,.02),-.02,'#E8827B',t=.06),O([(-.03,-.42),(.03,-.42),(0,-.5)],-.03,'#2C2A39',t=.03)),x,z,s,y,a)
def tuitien_t(x,z,s,y):nhom_t(lambda:(O(kin(bez((-.16,.3),((-.7,.0),(-.7,-.55),(-.3,-.55)),(.3,-.55),((.7,-.55),(.7,.0),(.16,.3)))),0,'#B4764C',t=.16),O([(-.16,.3),(.16,.3),(.3,.55),(0,.46),(-.3,.55)],.0,'#B4764C',t=.12),O(hop(-.2,.24,.2,.34,.03),-.1,'#F0B840',t=.05),xu_t(0,-.16,.2,-.12)),x,z,s,y)
def tuitionfees_t():
    # phụ huynh đóng tiền cho trường, để con được vào học
    truong_t(.72,.72,1.1,.6);nguoi_t(-1.1,-1.85,1.0,CAM_t,.3,'cuoi',4,tp=[(.34,1.4),(.72,1.15),(1.0,1.35)],ao='#5B93A6',duoi=0,yt=-.3)
    nguoi_t(-1.5,-1.88,.55,CAM_t,-.1,'cuoi',0,ao='#E9B24A',duoi=0)
    tien_t(.12,-.42,.62,-.05,-8);muiten_t([(.42,-.25),(.72,-.05)],.075,-.05,'#D8281C')
    O(tay(.35,-1.8,1.7,-.62,.05),.1,'#FFFFFF',t=.05);O(ell(.68,-.92,.17,.17,20),.04,'#CFE6E0',t=.03);nhom_t(lambda:truong_t(0,0,.14,0),.68,-.95,1,.0);dong_t(.95,1.55,-.85,2,.16,.04);dong_t(.5,1.0,-1.22,2,.16,.04);xu_t(1.32,-1.26,.14,.03);O(tay(.5,-1.68,1.55,-1.5,.03),.04,'#D8281C',t=.02)
def scholarship_t():
    # học sinh giỏi đội mũ được trao túi tiền có ruy băng để đi học, bằng khen bên cạnh
    truong_t(1.0,1.05,.72,.6);nguoi_t(-.7,-1.85,1.12,CAM_t,.2,'vui',4,tt=[(-.34,1.42),(-.72,1.6),(-.7,2.1)],tp=[(.34,1.4),(.72,1.15),(.95,1.2)],ao='#5B93A6',duoi=0,yt=-.35,them=mutn_t)
    nguoi_t(1.32,-1.85,.86,DEN_t,.35,'cuoi',-4,tt=[(-.34,1.4),(-.66,1.2),(-.92,1.3)],ao=VEST_t,duoi=0,yt=-.3);tuitien_t(.42,-.62,.66,-.22)
    O(ell(-.7,-.62,.15,.15,20),-.3,'#F0B840',t=.04);[O([(-.7+q*.02,-.72),(-.7+q*.14,-.98),(-.7+q*.0,-.92)],-.27,'#D8281C',t=.03) for q in(-1,1)]
def assignment_t():
    # thầy giao tờ bài tập, có ngày phải nộp
    bangden_t(-1.85,.55,.55,1.85,.7);O(tay(-1.55,.78,-.7,1.62,.02),.6,'#FFFFFF',t=.03);dong_t(-1.45,-.82,1.45,4,.15,.56);muiten_t([(-.5,1.2),(-.05,1.2)],.05,.6,'#F0B840')
    g=lich_t(1.25,1.12,.58,.62,.5,4,3);a,b=g(2,1);O([ell(a,b,.17,.17,24),ell(a,b,.12,.12,22)],.38,'#D8281C',t=.03)
    nguoi_t(-1.0,-1.85,1.05,DEN_t,.3,'cuoi',4,tp=[(.34,1.4),(.72,1.15),(.95,1.25)],ao=VEST_t,duoi=0,yt=-.3);caravat_t(-1.0,-1.85,1.05,.25)
    to_t(.12,-.5,.32,.44,-.12,6,lambda:(dong_t(-.05,.24,.3,1,.1),[(O([hop(-.24,q-.06,-.12,q+.06,.01),hop(-.21,q-.03,-.15,q+.03,.005)],-.05,'#33475F',t=.014),dong_t(-.05,.24,q,1,.1)) for q in(.12,-.06,-.24)]))
    nguoi_t(1.05,-1.85,.8,CAM_t,.2,'met',-4,tt=[(-.34,1.4),(-.66,1.25),(-.8,1.5)],ao='#E9B24A',duoi=0,yt=-.3);O(tay(1.32,-1.2,1.62,-.7,.08),.25,'#C9402E',t=.1)
def lecture_t():
    # giảng đường: thầy đứng bục nói trước màn chiếu, nhiều sinh viên ngồi quay lưng nghe
    bangden_t(-1.85,.05,.72,1.8,.7);O(ell(-1.1,1.2,.34,.34,30),.6,'#E9B24A',t=.03);O(chi_t([(-1.1,1.2),(-.75,1.2)],.03,0),.56,'#FFFFFF',t=.02);dong_t(-.55,.45,1.4,4,.2,.6,'#CFE6E0',.03);O(chi_t([(-1.6,.4),(-1.3,.62),(-1.05,.5),(-.7,.75)],.03,0),.6,'#FFFFFF',t=.02)
    nguoi_t(1.25,-.75,.86,DEN_t,.4,'tuT',-4,tt=[(-.34,1.42),(-.75,1.55),(-1.05,1.85)],ao=VEST_t,duoi=0,yt=-.3);O(tay(.9,-.95,1.62,.05,.03),.1,'#8E5A38',t=.12);O(tay(.84,.0,1.68,.12,.03),.05,'#B4764C',t=.18)
    for j,(z,n,s,y) in enumerate(((-.72,3,.26,.1),(-1.35,5,.32,-.2))):
        for i in range(n):
            x=(-1.45+i*.72) if n==5 else -1.35+i*.72;c=[('#DD8A3C','#A8501F'),('#2C2A39','#4A4660'),('#F8EBCF','#DD8A3C')][(i+j)%3]
            O(ell(x,z,s,s*.92,30),y,c[0],t=.08);[O([(x+q*s*.92,z+s*.35),(x+q*s*.85,z+s*1.35),(x+q*s*.2,z+s*.85)],y+.01,c[0],t=.06) for q in(-1,1)];[O(ribbon([(x+q*s*.3,z+s*.82),(x+q*s*.26,z+s*.4)],.022),y-.06,c[1],t=.02) for q in(-1,0,1)]
        O(tay(-1.88,z-.42,1.88 if n==5 else .72,z-.2,.03),y-.1,'#B4764C',t=.12)
def memorize_t():
    # nhắm mắt nhẩm lại, trang sách được chép vào trong đầu
    O(kin(arc(0,.95,1.35,.9,0,360,50)),.5,'#CFE6E0',t=.05);sach_t(-.0,1.12,1.0,.38);[O(ell(a,b,r,r,18),.45,'#CFE6E0',t=.05) for a,b,r in((-.62,.02,.12),(-.5,-.14,.07))]
    nguoi_t(-.3,-1.88,.92,CAM_t,.2,'ngu',-3,tt=[(-.34,1.42),(-.72,1.6),(-.55,2.05)],tp=[(.34,1.4),(.6,1.05),(.75,.95)],ao='#C9402E',duoi=0,yt=-.4)
    nhom_t(lambda:(O(tay(-.36,-.46,.36,.46,.03),0,'#5B93A6',t=.14),O(tay(-.28,-.38,.28,.38,.02),-.09,'#8FC0CC',t=.02)),.55,-1.02,.85,-.25,8);muiten_t([(.9,-.72),(1.42,-.15),(1.3,.42)],.08,.1,'#F0923A')
def dropout_t():
    # rời trường giữa chừng: con đường tới mũ tốt nghiệp đứt đoạn, mèo quay lưng đi ra
    truong_t(.85,.85,1.0,.6)
    for i in range(5):O(tay(-1.88+.0+i*.76,-1.88,-1.2+i*.76,-1.72+.0*i,.02),.5,'#B4764C',t=.08)
    nguoi_t(-.75,-1.72,1.05,CAM_t,.1,'buon',-8,tt=[(-.34,1.4),(-.55,1.05),(-.45,.75)],tp=[(.34,1.4),(.6,1.1),(.5,.8)],ct=[(-.2,.8),(-.5,.5),(-.62,.18)],cp=[(.2,.8),(.42,.45),(.55,.2)],ao='#5B93A6',duoi=0,yt=-.3,quay=-.8)
    muiten_t([(1.75,-.25),(.35,-.25)],.11,.3,'#D8281C')
    nhom_t(lambda:(O(tay(-.36,-.42,.36,.36,.1),0,'#C9402E',t=.16),O(tay(-.24,-.34,.24,-.02,.05),-.1,'#8E261C',t=.05),O(ribbon(arc(0,.36,.13,.14,0,180,12),.03),0,'#8E261C',t=.04)),1.35,-1.35,.62,.0,24);nhom_t(lambda:sach_t(0,0,.5,0,'#3F8069'),.62,-1.52,1,.0,-10)
def peerpressure_t():
    # cả nhóm vây quanh chìa thuốc lá, ép một bạn nhỏ đang ngại
    for i,(x,m,c,q) in enumerate(((-1.25,DEN_t,'#C9402E',1),(1.25,KEM_t,'#5B93A6',-1))):
        nguoi_t(x,-1.75,1.05,m,.35,'cuoi',7*q,tt=[(-.34,1.4),(-.6,1.1),(-.5,.8)] if q>0 else [(-.34,1.4),(-.7,1.15),(-.95,1.0)],tp=[(.34,1.4),(.7,1.15),(.95,1.0)] if q>0 else [(.34,1.4),(.6,1.1),(.5,.8)],ao=c,duoi=0,yt=-.4)
    noi_t(.0,1.5,.82,.34,.5,(-.75,.95));dieu_t(-.02,1.5,.85,.42,-8)
    nguoi_t(-.45,-1.1,.76,KEM_t,.6,'cuoi',6,ao='#3F8069',duoi=0,tp=[(.34,1.4),(.66,1.1),(.7,.8)]);nguoi_t(.45,-1.1,.76,DEN_t,.65,'cuoi',-6,ao='#E9B24A',duoi=0)
    nguoi_t(0,-1.88,.8,CAM_t,-.15,'lo',0,tt=[(-.34,1.4),(-.5,1.1),(-.12,1.2)],tp=[(.34,1.4),(.5,1.1),(.12,1.15)],ao='#8FC0CC',duoi=0,yt=-.35);giot_t(.58,.1,.06,-.6)
def distancelearning_t():
    # học ở nhà qua máy tính: thầy trên màn hình, trường ở rất xa, nối bằng đường chấm và sóng
    truong_t(1.18,1.2,.62,.5);nhanho_t(-1.3,1.12,.62,.5);[O(ell(-.62+i*.22,1.3+.16*math.sin((i+.5)/6*math.pi),.05,.05,12),.5,'#F0923A',t=.03) for i in range(6)]
    nguoi_t(-1.0,-1.85,1.02,CAM_t,.3,'cuoi',3,tp=[(.34,1.38),(.58,1.0),(.88,.95)],ao='#C9402E',duoi=0,yt=-.3);ban2_t(-1.0,1.88,-1.0,.1)
    def man():O(tay(-.54,.08,.54,.72,.03),-.055,'#2F5E4E',t=.02);dau_t(-.2,.36,.2,DEN_t,-.12,'cuoi');dong_t(.12,.44,.55,3,.13,-.09,'#FFFFFF',.02)
    may2_t(.78,-.95,1.42,.0,1,man);sach_t(-.45,-.9,.42,-.1,'#5B93A6')
def assess_t():
    # cô xem xét học sinh bằng nhiều cách: bài viết, thuyết trình, mô hình; tay cầm bảng chấm
    nguoi_t(-.95,-1.85,1.12,DEN_t,.2,'diu',4,tt=[(-.34,1.4),(-.62,1.05),(-.3,.98)],tp=[(.34,1.4),(.66,1.15),(.42,1.15)],ao='#C9402E',duoi=0,yt=-.4)
    nhom_t(lambda:(O(tay(-.42,-.55,.42,.55,.04),0,'#8A5A2C',t=.05),O(tay(-.36,-.48,.36,.44,.02),-.05,'#FFFFFF',t=.03),O(hop(-.14,.42,.14,.6,.03),-.08,'#8E98AD',t=.05),[(sao_t(-.24+.16*k,.24-.24*j,.09,-.08,'#F0B840' if k<[4,2,3][j] else '#D9D3C4')) for j in range(3) for k in range(4)]),-.85,-.75,.9,-.3);but_t(-.32,-.6,.6,-.45,30)
    for i in range(3):O(tay(.35,.72-i*1.28,1.85,1.85-i*1.28,.08),.5,['#CFE6E0','#F6D0B0','#CFEAF0'][i],t=.05)
    to_t(1.1,1.28,.34,.44,.4,4,lambda:dong_t(-.24,.24,.3,5,.14));but_t(1.6,1.25,.6,.3,25)
    dau_t(.8,-.08,.28,CAM_t,.35,'cuoi');noi_t(1.42,.12,.32,.22,.4,(1.08,-.1));dong_t(1.24,1.6,.18,2,.13,.36,'#33475F')
    dau_t(.78,-1.36,.28,CAM_t,.35,'cuoi');O(ell(1.4,-1.35,.2,.2,24),.35,'#F0B840',t=.06);O([ell(1.4,-1.35,.4,.16,30),ell(1.4,-1.35,.35,.12,28)],.3,'#8E98AD',t=.03);O(ell(1.76,-1.28,.08,.08,14),.25,'#5B93A6',t=.04)
def graduatefrom_t():
    # đội mũ, mặc áo choàng, cầm bằng cuộn, mũ tung lên, ngôi trường phía sau
    truong_t(.0,.42,1.05,.7)
    for x,z,a in((-1.4,1.5,-18),(1.4,1.55,16),(1.5,.55,-12)):nhom_t(lambda:(O([(-.5,0),(0,-.17),(.5,0),(0,.17)],0,'#33475F',t=.05),O(chi_t([(0,0),(.36,-.06),(.38,-.25)],.02,0),-.05,'#F0B840',t=.02)),x,z,.75,.4,a)
    for x,m,q,s,y in((-1.15,KEM_t,1,.86,.35),(1.15,DEN_t,-1,.86,.35)):nguoi_t(x,-1.85,s,m,y,'vui',4*q,ao='#33475F',duoi=0,them=mutn_t,yt=-.3)
    nguoi_t(0,-1.88,1.06,CAM_t,.0,'vui',0,tt=[(-.34,1.42),(-.7,1.55),(-.74,2.05)],tp=[(.34,1.4),(.62,1.1),(.36,.98)],ao='#23304A',duoi=0,yt=-.35,them=mutn_t);nhom_t(lambda:(O(hop(-.42,-.09,.42,.09,.05),0,'#FFFFFF',t=.12),O(hop(-.07,-.1,.07,.1,.02),-.08,'#D8281C',t=.04)),-.78,.38,.85,-.45,-35)
def concentrateon_t():
    # chăm chú vào một việc, tiếng ồn xung quanh bị chặn ngoài vòng
    O(ell(.0,-.55,1.28,1.28,60),.55,'#FFE9A0',t=.05)
    nguoi_t(0,-1.7,1.05,DEN_t,.25,'xuong',0,tt=[(-.34,1.38),(-.62,1.0),(-.36,.85)],tp=[(.34,1.38),(.62,1.05),(.3,.95)],ao='#5B93A6',duoi=0,yt=-.42);ban2_t(-1.15,1.15,-1.05,-.0);sach_t(-.12,-.92,.72,-.3,'#C9402E');but_t(.36,-.55,.6,-.5,28)
    dienthoai_t(-1.52,1.15,.62,.3);[O(ribbon(arc(-1.52,1.2,.36+.12*i,.36+.12*i,130,200,10),.02),.3,'#F0923A',t=.02) for i in range(2)]
    noi_t(1.3,1.35,.45,.3,.3,(1.62,.75));dong_t(1.05,1.55,1.44,2,.17,.25,'#8E98AD');nhom_t(lambda:(O([(-.3,-.12),(-.12,-.12),(.12,-.32),(.12,.32),(-.12,.12),(-.3,.12)],0,'#C9402E',t=.08),[O(ribbon(arc(.12,0,.2+.13*i,.2+.13*i,-45,45,10),.025),0,'#F0923A',t=.03) for i in range(2)]),0,1.62,.7,.3)
    for x,z in((-1.05,.72),(1.0,.72),(0,1.12)):
        L=math.hypot(x,z+.55);O(chi_t([(x-.16*(z+.55)/L,z+.16*x/L),(x+.16*(z+.55)/L,z-.16*x/L)],.05,0),.3,'#D8281C',t=.05)
def encourage_t():
    # học trò rụt rè giơ tay hỏi, thầy cổ vũ: giơ ngón cái, mèo nhỏ bạo dạn dần
    bangden_t(-1.85,.35,1.85,1.85,.75)
    nguoi_t(-.85,-1.85,1.18,DEN_t,.3,'vui',7,tt=[(-.34,1.42),(-.72,1.6),(-.8,2.05)],tp=[(.34,1.4),(.75,1.1),(1.0,1.0)],ao=VEST_t,duoi=0,yt=-.3);caravat_t(-.85,-1.85,1.18,.25)
    nguoi_t(.85,-1.85,.82,CAM_t,.15,'tuT',-4,tp=[(.34,1.42),(.72,1.65),(.72,2.2)],ao='#E9B24A',duoi=0,yt=-.3)
    noi_t(.62,1.32,.75,.38,.5,(-.12,.95));O(chi_t([(.36,1.18),(.36,1.4)],.1,0),.4,'#DD8A3C',t=.03);nhom_t(lambda:(O(tay(-.2,-.24,.22,.12,.08),0,'#F0B26A',t=.05),O(chi_t([(-.06,.1),(-.0,.42)],.09,0),.01,'#F0B26A',t=.05),[O(ribbon([(0,.05-.1*i),(.2,.05-.1*i)],.012),-.05,'#A8501F',t=.02) for i in range(3)]),.62,1.24,.85,.4);tim_t(1.08,1.32,.012,.4)
    muiten_t([(1.7,-1.1),(1.7,.1)],.075,.2,'#3F8069')
def vocationaltraining_t():
    # xưởng dạy nghề: thầy đội mũ thợ hướng dẫn học trò dùng búa và cưa, dụng cụ treo tường
    O(tay(-1.85,.62,1.85,1.88,.04),.7,'#E8C79A',t=.06)
    nhom_t(lambda:(O(hop(-.05,-.5,.05,.3,.02),0,'#8A5A2C',t=.06),O(hop(-.25,.28,.25,.48,.03),-.02,'#6E7890',t=.1)),-1.4,1.3,.9,.6)
    nhom_t(lambda:(O([(-.1,.3),(.1,.3),(.05,-.55),(-.12,-.55)],0,'#CFD6DE',t=.03),O([ell(0,.45,.18,.18,20),ell(0,.45,.08,.08,14)],-.02,'#C9402E',t=.06)),-.7,1.25,.9,.6,12)
    nhom_t(lambda:(O(hop(-.06,-.5,.06,.3,.03),0,'#6E7890',t=.05),O([(.2*math.cos(math.radians(a)),.42+.2*math.sin(math.radians(a))) for a in range(125,416,15)]+[(.06,.42),(-.06,.42)],0,'#6E7890',t=.05)),.0,1.25,.95,.6);nhom_t(lambda:(O(hop(-.05,-.1,.05,.5,.02),0,'#CFD6DE',t=.04),O(hop(-.09,-.5,.09,-.08,.05),-.02,'#F0923A',t=.08)),.65,1.25,.95,.6);banh_t(1.35,1.25,.36,.6)
    mu=lambda ve:(ve([kin(arc(0,2.5,.7,.62,0,180,26))],-.42,'#F0B840',t=.06),ve([hop(-.86,2.44,.86,2.58,.05)],-.48,'#E09A20',t=.06))
    nguoi_t(-.95,-1.8,1.02,DEN_t,.4,'cuoi',4,tp=[(.34,1.4),(.75,1.2),(1.12,.98)],ao='#C9402E',duoi=0,yt=-.3,them=mu);nguoi_t(.75,-1.8,.92,CAM_t,.35,'xuong',-3,tt=[(-.34,1.4),(-.6,1.05),(-.35,.95)],tp=[(.34,1.42),(.8,1.2),(1.02,1.6)],ao='#5B93A6',duoi=0,yt=-.4,them=mu)
    ban2_t(-.7,1.88,-1.12,-.1);nhom_t(lambda:(O(hop(-.06,-.45,.06,.4,.02),0,'#8A5A2C',t=.06),O(hop(-.28,.36,.28,.58,.03),-.02,'#6E7890',t=.12)),1.62,-.12,.72,-.3,-24)
    O(tay(.1,-1.12,1.2,-1.0,.02),-.2,'#E9B24A',t=.1);O(chi_t([(.68,-1.0),(.68,-.78)],.025,0),-.22,'#6E7890',t=.03);O(hop(.61,-.8,.75,-.75,.01),-.23,'#6E7890',t=.04)
# ---------- chủ đề Công nghệ ----------
def robot_t(x,z,s,y,vui=1,tt=None,tp=None,chan=1,c='#CFD6DE'):
    """robot đứng, chân ở (x,z), cao ~2.7s"""
    def f():
        if chan:
            for q in(-1,1):O(hop(q*.25-.1,.05,q*.25+.1,.7,.04),.05,'#6E7890',t=.1);O(hop(q*.28-.2,-.06,q*.28+.2,.14,.05),.0,'#33475F',t=.14)
        O(tay(-.55,.55,.55,1.45,.12),0,c,t=.16);O(tay(-.3,.85,.3,1.22,.05),-.1,'#33475F',t=.03);[O(ell(-.16+.16*i,1.04,.055,.055,12),-.13,['#D8281C','#F0B840','#5FA585'][i],t=.03) for i in range(3)]
        for q,P in((-1,tt or [(-.58,1.3),(-.85,1.0),(-.8,.65)]),(1,tp or [(.58,1.3),(.85,1.0),(.8,.65)])):O(chi_t(P,.085),-.1-.02*q,'#8E98AD',t=.06);O([p for p in ell(*P[-1],.16,.16,20)],-.16-.02*q,'#33475F',t=.06)
        O(hop(-.12,1.4,.12,1.62,.02),.03,'#6E7890',t=.08);O(tay(-.62,1.58,.62,2.42,.16),-.02,c,t=.2);O(tay(-.5,1.7,.5,2.3,.12),-.14,'#23475A',t=.03)
        for q in(-1,1):O(ell(q*.23,2.05,.11,.13,20),-.17,'#8FE0E0',t=.03);O(ell(q*.68,2.0,.1,.15,16),.02,'#F0923A',t=.1)
        O(ribbon(arc(0,1.88,.16,.08,180,360,12) if vui else [(-.14,1.82),(.14,1.82)],.025),-.17,'#8FE0E0',t=.02);O(chi_t([(0,2.4),(0,2.65)],.03,0),0,'#6E7890',t=.04);O(ell(0,2.72,.1,.1,16),-.02,'#D8281C',t=.08)
    nhom_t(f,x,z,s,y)
def dt_t(x,z,s,y,ve=None,a=0,c='#8FC9E0'):
    """điện thoại to, ve: nội dung màn hình quanh (0,0), khung ±.5 × ±.9"""
    def f():O(tay(-.62,-1.12,.62,1.12,.14),0,'#2C2A39',t=.12);O(tay(-.53,-.94,.53,.96,.05),-.07,c,t=.02);O(hop(-.13,-1.05,.13,-1.0,.02),-.07,'#6E7890',t=.02);ve and ve()
    nhom_t(f,x,z,s,y,a)
def okhoa_t(x,z,s,y,mo=0,c='#F0B840'):nhom_t(lambda:(O(ribbon([(p+(.0),q+(.14 if mo else 0)) for p,q in [(-.22,.0)]+arc(0,.3,.22,.24,180,0,16)+[(.22,.3 if mo else 0)]],.055),.03,'#6E7890',t=.06),O(tay(-.38,-.5,.38,.12,.06),0,c,t=.12),O(ell(0,-.13,.08,.08,14),-.08,'#33475F',t=.02),O([(-.035,-.15),(.035,-.15),(.055,-.34),(-.055,-.34)],-.08,'#33475F',t=.02)),x,z,s,y)
def wifi_t(x,z,s,y,c='#3F8069',n=3):O(ell(x,z,.09*s,.09*s,16),y,c,t=.04);[O(ribbon(arc(x,z,s*(.24+.2*i),s*(.24+.2*i),45,135,16),.055*s),y,c,t=.04) for i in range(n)]
def anh_t(x,z,s,y,a=0,k=0):nhom_t(lambda:(O(tay(-.34,-.28,.34,.28,.02),0,'#FFFFFF',t=.04),O(hop(-.29,-.23,.29,.23,.01),-.04,['#8FC9E0','#F6D0B0','#CFE6E0'][k],t=.02),dau_t(0,-.02,.15,[CAM_t,DEN_t,KEM_t][k],-.06,'cuoi')),x,z,s,y,a)
def device_t():
    # đủ loại thiết bị cầm tay: máy tính xách tay, máy tính bảng, điện thoại, đồng hồ
    app=lambda w,n,r:[O(tay(-w+(i%3)*w*.72,.0+.3*r-(i//3)*.34*r,-w+(i%3)*w*.72+.24*r,.24*r+.3*r-(i//3)*.34*r,.04),-.1,['#C9402E','#E9B24A','#3F8069','#FFFFFF','#F0923A','#5B7390'][i%6],t=.02) for i in range(n)]
    may2_t(-.35,.32,1.85,.5,1,lambda:(O(tay(-.45,.18,.05,.62,.02),-.09,'#FFFFFF',t=.02),O(tay(.12,.18,.45,.62,.02),-.09,'#E9B24A',t=.02)))
    nhom_t(lambda:(O(tay(-.75,-1.0,.75,1.0,.1),0,'#33475F',t=.1),O(tay(-.65,-.86,.65,.88,.03),-.06,'#8FC9E0',t=.02),app(.5,6,1.2)),-.75,-.85,.86,.1,-5)
    dt_t(.72,-.95,.72,-.05,lambda:app(.42,6,1.0),6)
    nhom_t(lambda:(O(hop(-.2,-.9,.2,.9,.06),.03,'#C9402E',t=.05),O(ell(0,0,.42,.42,34),0,'#2C2A39',t=.1),O(ell(0,0,.34,.34,30),-.07,'#CFEAF0',t=.02),O(chi_t([(0,.2),(0,0),(.14,-.06)],.03,0),-.1,'#2C2A39',t=.02)),1.52,-.35,.82,.1,8)
def artificialintelligence_t():
    # đầu robot có bộ não mạch điện
    nhom_t(lambda:(O(kin(bez((-.9,-.2),((-1.3,.1),(-1.1,.7),(-.7,.75)),((-.6,1.15),(-.1,1.15),(0,.92)),((.1,1.15),(.6,1.15),(.7,.75)),((1.1,.7),(1.3,.1),(.9,-.2)),(-.9,-.2))),0,'#F08CA0',t=.14),
        [O(chi_t(P,.035,0),-.1,'#23475A',t=.02) for P in([(0,-.15),(0,.8)],[(-.22,.0),(-.22,.42),(-.5,.42),(-.5,.82)],[(-.4,-.1),(-.4,.12),(-.8,.12),(-.8,.5)],[(.22,.0),(.22,.6),(.5,.6),(.5,.82)],[(.42,-.1),(.42,.26),(.8,.26),(.8,.52)])],
        [O(ell(a,b,.08,.08,16),-.13,'#FFD23C',t=.03) for a,b in((0,.8),(-.5,.82),(-.8,.5),(.5,.82),(.8,.52),(-.22,.0),(.22,.0))]),0,.72,1.12,.25)
    O(tay(-1.3,-1.45,1.3,.55,.35),.1,'#CFD6DE',t=.24);O(tay(-1.08,-1.1,1.08,.22,.25),-.06,'#23475A',t=.03)
    for q in(-1,1):O(ell(q*.5,-.3,.24,.28,30),-.1,'#8FE0E0',t=.03);O(ell(q*1.42,-.45,.2,.34,24),.12,'#F0923A',t=.14)
    O(ribbon(arc(0,-.65,.36,.2,180,360,18),.05),-.1,'#8FE0E0',t=.03);O(tay(-.45,-1.75,.45,-1.4,.05),.2,'#6E7890',t=.14)
def privacy_t():
    # người ta nhòm vào máy, mèo che màn hình bằng tấm rèm, có ổ khóa
    ban2_t(-1.88,1.88,-1.05,.2);may2_t(.12,-1.0,1.45,.1,1,lambda:(dau_t(-.24,.38,.17,CAM_t,-.1,'cuoi'),dong_t(.05,.42,.52,3,.13,-.08,'#5B93A6'))) 
    O(chi_t([(-1.1,.75),(1.3,.75)],.045,0),-.0,'#8A5A2C',t=.06);O([(.1,.72)]+[(.1+.12*i,.72) for i in range(1,11)]+[(1.28,-.9)]+[(1.2-.12*i,-.95+.05*(i%2)) for i in range(1,9)],-.1,'#C9402E',t=.06);[O(ribbon([(.25+.2*i,.7),(.27+.2*i,-.85)],.018),-.16,'#8E261C',t=.02) for i in range(5)];okhoa_t(.7,-.15,.62,-.2)
    nguoi_t(-1.25,-1.4,.95,CAM_t,.45,'gian',5,tp=[(.34,1.42),(.8,1.5),(1.35,1.95)],ao='#5B93A6',duoi=0,yt=-.6)
    for x,z,c,l in((.35,1.42,'#2C2A39','lieT'),(1.35,1.3,'#2C2A39','lieT')):dau_t(x,z,.4,DEN_t if x<1 else KEM_t,.35,l)
def databreach_t():
    # két dữ liệu bị nứt, thẻ hồ sơ người dùng tràn ra ngoài, kẻ trộm hứng lấy
    for i in range(3):O(tay(-1.75,-.35+i*.66,-.05,.22+i*.66,.08),.3,'#5B7390',t=.2);O(hop(-1.6,-.12+i*.66,-1.0,-.04+i*.66,.01),.18,'#23304A',t=.02);[O(ell(-.75+.2*k,-.07+i*.66,.06,.06,12),.18,['#5FA585','#F0B840','#D8281C'][k],t=.03) for k in range(3)]
    O([(-.05,1.3),(-.38,1.0),(-.22,.82),(-.5,.5),(-.28,.28),(-.45,-.05),(-.05,-.3)],.13,'#17202E',t=.04)
    the=lambda x,z,a,m,s=1:nhom_t(lambda:(O(tay(-.34,-.23,.34,.23,.04),0,'#FFFFFF',t=.04),O(hop(-.28,-.16,-.02,.16,.02),-.04,'#8FC9E0',t=.02),dau_t(-.15,-.01,.11,m,-.05,'cuoi'),dong_t(.04,.28,.1,3,.1,-.04)),x,z,s,.05,a)
    the(.2,1.2,-12,CAM_t);the(.75,.75,15,KEM_t);the(.25,.4,-22,DEN_t);the(.8,.12,10,CAM_t)
    okhoa_t(-1.0,-.85,.75,.1,1,'#D8281C')
    nguoi_t(1.1,-1.85,.98,KEM_t,-.05,'liec',-5,tt=[(-.34,1.4),(-.7,1.15),(-.85,1.35)],tp=[(.34,1.4),(.6,1.1),(.4,.9)],ao='#2C2A39',duoi=0,yt=-.35,them=lambda ve:(ve([kin(arc(0,2.44,.7,.6,0,180,26))],-.42,'#23222E',t=.06),ve([hop(-.74,2.36,.74,2.52,.05)],-.48,'#45435A',t=.05)));O(kin(bez((-.12,-1.0),((-.35,-1.2),(-.3,-1.8),(.1,-1.82)),((.5,-1.85),(.62,-1.4),(.35,-1.0)))),-.1,'#8E7A5A',t=.1);the(.12,-.92,12,DEN_t,.8)
def userfriendly_t():
    # điều khiển đầy nút rối rắm ✗, điều khiển một nút dễ bấm ✓
    O(chi_t([(0,-1.75),(0,1.6)],.02,0),.6,'#8E98AD',t=.02)
    O(tay(-1.72,.1,-.22,1.5,.08),.3,'#33475F',t=.1)
    for i in range(6):
        for j in range(5):O(ell(-1.55+i*.235,.27+j*.27,.075,.075,12) if (i+j)%3 else hop(-1.63+i*.235,.2+j*.27,-1.47+i*.235,.34+j*.27,.02),.22,['#C9402E','#E9B24A','#8E98AD','#5FA585'][(i*2+j)%4],t=.04)
    nguoi_t(-.98,-1.85,.66,DEN_t,.1,'lo',-6,tt=[(-.34,1.42),(-.7,1.6),(-.55,2.1)],tp=[(.34,1.42),(.7,1.6),(.55,2.1)],ao='#E9B24A',duoi=0,yt=-.3);dau_nhan_t(-1.62,-1.55,.42,.0,0);hoi_t(-.35,-.32,.3,.0)
    O(tay(.3,.1,1.75,1.5,.2),.3,'#CFE6E0',t=.1);O(ell(1.02,.8,.42,.42,34),.2,'#3F8069',t=.1);O([(.9,1.02),(.9,.58),(1.26,.8)],.12,'#FFFFFF',t=.03)
    nguoi_t(1.05,-1.85,.66,CAM_t,.05,'vui',3,tt=[(-.34,1.42),(-.95,2.0),(-.55,3.5)],ao='#5B93A6',duoi=0,yt=-.45);dau_nhan_t(1.62,-1.5,.46,.0,1)
def outofdate_t():
    # máy tính đời cũ to đùng phủ mạng nhện và bụi, đặt cạnh máy mới mỏng nhẹ sáng bóng
    O(tay(-1.85,-.35,.05,1.3,.12),.4,'#D9CBA6',t=.3);O(tay(-1.62,-.08,-.18,1.1,.14),.23,'#4E5A4A',t=.04);O(tay(-1.4,-.62,-.4,-.35,.03),.35,'#C4B48C',t=.2);O(tay(-1.85,-1.1,.05,-.6,.06),.3,'#D9CBA6',t=.24);O(hop(-.95,-.86,-.2,-.78,.01),.15,'#6E5A3E',t=.02);O(tay(-1.8,-1.55,.0,-1.2,.05),.15,'#C4B48C',t=.12);[O(hop(-1.7+.2*i,-1.44+.12*j,-1.56+.2*i,-1.36+.12*j,.01),.07,'#F6EBCB',t=.03) for i in range(8) for j in range(2)]
    # mạng nhện góc
    for a in(180,205,230,255,270):q=math.radians(a);O(chi_t([(.02,1.28),(.02+.78*math.cos(q),1.28+.78*math.sin(q))],.012,0),.12,'#FFFFFF',t=.014)
    for r in(.28,.5,.7):O(ribbon([(.02+r*(1 if i%2==0 else .88)*math.cos(math.radians(180+11.25*i)),1.28+r*(1 if i%2==0 else .88)*math.sin(math.radians(180+11.25*i))) for i in range(9)],.01),.11,'#FFFFFF',t=.012)
    O(ell(-.42,.62,.08,.07,14),.1,'#2C2A39',t=.05);[O(chi_t([(-.42,.62),(-.42+q*.16,.62+b)],.012,0),.1,'#2C2A39',t=.012) for q in(-1,1) for b in(-.1,0,.1)]
    O(chi_t([(-1.45,.85),(-1.2,.6),(-1.3,.4),(-1.05,.15)],.02,0),.19,'#FFFFFF',t=.014);O(chi_t([(-1.8,1.35),(-1.3,1.42),(-.8,1.35)],.05),.35,'#B5A48A',t=.05)
    muiten_t([(.15,1.45),(.62,1.72),(1.1,1.4)],.07,.3,'#F0923A');dt_t(1.1,.15,.82,.2,lambda:[O(tay(-.42+(i%3)*.3,.5-(i//3)*.36,-.2+(i%3)*.3,.72-(i//3)*.36,.05),-.1,['#C9402E','#E9B24A','#3F8069','#FFFFFF','#F0923A','#33475F'][i%6],t=.02) for i in range(9)]);sao_t(1.72,.98,.15,.0,'#F0B840');sao_t(.5,-.5,.11,.0,'#F0B840')
    dau_t(1.1,-1.42,.36,CAM_t,.1,'vui');dau_nhan_t(-.95,-1.72,.32,.0,0)
def automate_t():
    # cánh tay robot đóng hộp trên băng chuyền, thợ mèo ngồi nghỉ uống nước
    O(tay(-1.88,-1.25,1.88,-.92,.16),.1,'#33475F',t=.2);[O(ell(-1.65+i*.55,-1.08,.12,.12,18),-.03,'#8E98AD',t=.04) for i in range(7)];[O(hop(q*1.4-.08,-1.86,q*1.4+.08,-1.25,.02),.15,'#6E7890',t=.1) for q in(-1,1)]
    for x in(-1.52,-.68,.42):thung_t(x,-.66,.5,.1,None,0)
    for x,q in((-1.1,1),(.0,1)):
        O(tay(x-.3,1.5,x+.3,1.85,.05),.35,'#6E7890',t=.14);O(chi_t([(x,1.5),(x+.45*q,.95)],.12,0),.3,'#F0923A',t=.1);O(chi_t([(x+.45*q,.95),(x+.42*q,.25)],.1,0),.24,'#F0B840',t=.1);O(ell(x+.45*q,.95,.16,.16,20),.2,'#33475F',t=.08);[O(chi_t([(x+.42*q,.22),(x+.42*q+p*.18,.08),(x+.42*q+p*.12,-.12)],.045,0),.16,'#33475F',t=.06) for p in(-1,1)]
    muiten_t([(-.7,-1.6),(.7,-1.6)],.07,.1,'#3F8069')
    nguoi_t(1.4,-.92,.62,CAM_t,.5,'cuoi',5,tt=[(-.34,1.4),(-.58,1.1),(-.22,1.2)],tp=[(.34,1.42),(.75,1.7),(.5,2.1)],ao='#5B93A6',duoi=0,yt=-.35);nhom_t(lambda:(O([(-.15,.22),(.15,.22),(.1,-.22),(-.1,-.22)],0,'#C9402E',t=.08),O(chi_t([(.02,.2),(.08,.48)],.02,0),0,'#FFFFFF',t=.03)),1.28,-.12,.6,.1)
def password_t():
    # ô nhập có các chấm che kín, ổ khóa to và chìa
    O(tay(-1.85,-1.35,1.85,-.35,.2),.2,'#5B93A6',t=.1);O(tay(-1.65,-1.17,1.65,-.53,.12),.12,'#FFFFFF',t=.03);[O(ell(-1.28+i*.46,-.85,.115,.115,20),.07,'#23304A',t=.03) for i in range(5)];O(chi_t([(1.12,-1.03),(1.12,-.67)],.03,0),.07,'#D8281C',t=.02)
    okhoa_t(0,.72,1.75,.25);khoa_t(1.3,.45,.62,.1,35)
    O(ell(-1.25,.55,.42,.42,34),.25,'#CFE6E0',t=.06);dau_t(-1.25,.5,.26,CAM_t,.12,'cuoi')
def backup_t():
    # ảnh trong điện thoại được chép thêm một bản lên mây và một bản vào ổ cứng
    dt_t(-1.15,-.35,1.05,.2,lambda:[nhom_t(lambda:anh_t(0,0,.62,0,0,i%3),-.24+(i%2)*.48,.55-(i//2)*.46,1,-.09) for i in range(6)])
    may_t(1.0,1.05,.72,.4,'#FFFFFF');anh_t(.78,1.05,.62,.25,-6,0);anh_t(1.2,1.12,.62,.2,8,1)
    O(tay(.4,-1.65,1.75,-.55,.1),.3,'#33475F',t=.2);O(tay(.52,-1.0,1.63,-.67,.04),.18,'#6E7890',t=.03);O(ell(1.52,-1.45,.06,.06,12),.18,'#5FA585',t=.03);anh_t(.82,-1.25,.62,.1,-4,0);anh_t(1.22,-1.18,.62,.05,6,1)
    muiten_t([(-.35,.45),(-.05,.95),(.3,1.05)],.08,.1,'#3F8069');muiten_t([(-.35,-1.0),(.22,-1.1)],.08,.1,'#3F8069')
def addictedto_t():
    # chân bị xích vào điện thoại, nửa đêm vẫn dán mắt vào
    cuaso_t(-1.25,1.2,.55,.52,.6,1)
    dt_t(.98,-.7,1.0,.3,lambda:(tim_t(-.1,.42,.018,-.12),noi_t(.05,-.15,.34,.2,-.1,(-.35,-.55)),wifi_t(.25,.72,.35,-.12,'#FFFFFF')))
    nguoi_t(-.62,-1.85,1.15,CAM_t,.15,'soc',4,tt=[(-.34,1.4),(-.62,1.05),(-.12,1.08)],tp=[(.34,1.4),(.62,1.05),(.16,1.04)],ao='#5B93A6',duoi=0,yt=-.4);dienthoai_t(-.6,-.5,.62,-.45);[O(ribbon(arc(-.62-.46+.92*i,.18,.24,.14,200,340,12),.022),-.45,'#8E98AD',t=.02) for i in(0,1)]
    for i in range(7):O([ell(-.25+i*.17,-1.55+.09*math.sin(i*1.2)-.05*(i<2),.12,.075,18),ell(-.25+i*.17,-1.55+.09*math.sin(i*1.2)-.05*(i<2),.075,.035,14)],-.2-.03*(i%2),'#33475F',t=.04)
    O(ribbon([(-.62,-1.55),(-.1,-1.55)],.07),-.15,'#6E7890',t=.05)
def screentime_t():
    # đồng hồ đếm giờ nhìn màn hình của con; bố giơ tay ngăn
    nguoi_t(.95,-1.85,.72,CAM_t,.3,'soc',0,tt=[(-.34,1.4),(-.58,1.05),(-.14,1.1)],tp=[(.34,1.4),(.58,1.05),(.14,1.06)],ao='#E9B24A',duoi=0,yt=-.4);nhom_t(lambda:(O(tay(-.56,-.4,.56,.4,.07),0,'#2C2A39',t=.06),O(tay(-.47,-.31,.47,.31,.03),-.05,'#8FC9E0',t=.02),O([(-.13,.18),(-.13,-.18),(.2,0)],-.08,'#FFFFFF',t=.02)),.95,-1.12,.8,-.25)
    dongho_t(.95,1.0,.82,.5,0,60,(0,60,'#F0923A'),'#2C2A39')
    nguoi_t(-.85,-1.85,1.12,DEN_t,.2,'diu',4,tt=[(-.34,1.4),(-.62,1.05),(-.45,.8)],tp=[(.34,1.42),(.78,1.45),(1.0,1.9)],ao='#5B93A6',duoi=0,yt=-.35)
def update_t():
    # điện thoại: vòng mũi tên và thanh tiến trình, bản cũ thành bản mới
    dt_t(0,0,1.62,.3,lambda:([muiten_t([(.3*math.cos(math.radians(a)),.25+.3*math.sin(math.radians(a))) for a in range(k+165,k+25,-10)],.06,-.12,'#FFFFFF',2.2) for k in(0,180)],O(tay(-.42,-.62,.42,-.46,.05),-.1,'#FFFFFF',t=.02),O(tay(-.42,-.62,.2,-.46,.05),-.13,'#3F8069',t=.02)),0,'#5B93A6')
    O(tay(-1.75,-.05,-1.15,.55,.12),.2,'#B5A48A',t=.06);O(chi_t([(-1.6,.42),(-1.45,.22),(-1.5,.1)],.02,0),.14,'#6E5A3E',t=.02);O(tay(1.15,-.05,1.75,.55,.12),.2,'#F0923A',t=.06);sao_t(1.45,.25,.22,.12,'#FFFFFF');sao_t(1.78,.75,.12,.1,'#F0B840')
def replace_t():
    # robot ngồi vào ghế lái, tài xế mèo xách túi ra đi; mũi tên đổi chỗ
    O(tay(-1.88,-1.88,1.88,-1.55,.04),.6,'#8E98AD',t=.05)
    O(kin(bez((-.55,-.95),((-.5,-.6),(-.35,-.55),(-.1,-.5)),((.05,.1),(.2,.25),(.5,.25)),(1.1,.25),((1.4,.25),(1.55,-.1),(1.65,-.5)),((1.85,-.55),(1.9,-.7),(1.9,-.95)),(1.9,-1.35),(-.55,-1.35))),.3,'#E9B24A',t=.14);O(kin([(.12,-.48),(.35,.1),(1.2,.1),(1.45,-.48)]),.2,'#CFEAF0',t=.03);O(tay(.55,.25,1.0,.42,.03),.28,'#33475F',t=.1);[banh_t(q,-1.38,.3,.1) for q in(.02,1.42)]
    nhom_t(lambda:robot_t(0,-1.0,.5,0,1,chan=0),.72,-.17,.9,.1);O(kin([(-.5,-.55),(1.86,-.55),(1.88,-.95),(-.52,-.95)]),-.08,'#E9B24A',t=.03);O([ell(1.2,-.5,.17,.22,22),ell(1.2,-.5,.12,.17,20)],-.1,'#2C2A39',t=.05)
    nguoi_t(-1.2,-1.82,.95,CAM_t,.1,'buon',-6,tt=[(-.34,1.4),(-.55,1.05),(-.45,.75)],tp=[(.34,1.4),(.58,1.05),(.52,.78)],ct=[(-.2,.8),(-.4,.48),(-.5,.18)],ao='#5B93A6',duoi=0,yt=-.3);vali_t(-.62,-1.38,.4,-.25,'#8E5A38')
    muiten_t([(.45,.95),(-.35,1.35),(-1.15,.95)],.09,.2,'#D8281C')
def connect_t():
    # đang nối: mèo cầm phích bên điện thoại cắm vào ổ bên bộ phát sóng, tia sáng ở chỗ chạm
    dt_t(-1.35,-.62,.72,.3,lambda:wifi_t(0,-.12,.75,-.12,'#FFFFFF'),0,'#5B93A6');wifi_t(1.3,.12,.95,.3,'#3F8069');nhom_t(lambda:(O(tay(-.62,-.24,.62,.24,.1),0,'#FFFFFF',t=.2),[O(ell(-.3+.2*i,.0,.05,.05,10),-.12,'#5FA585',t=.03) for i in range(4)],[O(chi_t([(q*.45,.2),(q*.52,.8)],.045,0),.05,'#33475F',t=.06) for q in(-1,1)]),1.3,-.35,.85,.35)
    nguoi_t(0,-1.2,1.15,CAM_t,.45,'cuoi',0,tt=[(-.34,1.4),(-.66,1.05),(-.46,.7)],tp=[(.34,1.4),(.66,1.05),(.46,.7)],ao='#C9402E',duoi=0,yt=-.5)
    O(chi_t([(-1.35,-1.4),(-1.3,-1.72),(-.8,-1.6),(-.75,-.6),(-.5,-.42)],.05),-.02,'#33475F',t=.06);O(chi_t([(1.3,-.56),(1.3,-1.65),(.85,-1.6),(.78,-.6),(.5,-.42)],.05),-.02,'#33475F',t=.06)
    O(tay(-.58,-.6,-.2,-.24,.06),-.25,'#F0923A',t=.16);[O(hop(-.22,-.42+q*.09-.03,-.04,-.42+q*.09+.03,.01),-.22,'#8E98AD',t=.05) for q in(-1,1)];O(tay(.12,-.64,.58,-.2,.06),-.25,'#3F8069',t=.2);[O(ell(.2,-.42+q*.09,.04,.045,10),-.37,'#17202E',t=.02) for q in(-1,1)]
    for a in(60,90,120,240,270,300):q=math.radians(a);O(chi_t([(.04+.32*math.cos(q),-.42+.32*math.sin(q)),(.04+.5*math.cos(q),-.42+.5*math.sin(q))],.035,0),-.6,'#F0B840',t=.03)
def crash_t():
    # máy tính treo: màn hình xanh mặt buồn, khói bốc, mèo ôm đầu
    ban2_t(-.9,1.88,-1.0,.2);may2_t(.7,-.95,1.6,.1,1,lambda:(O(tay(-.54,.08,.54,.72,.04),-.06,'#2F6FB0',t=.02),[O(ell(q*.15,.5,.045,.055,14),-.09,'#FFFFFF',t=.02) for q in(-1,1)],O(ribbon(arc(0,.2,.17,.12,20,160,14),.025),-.09,'#FFFFFF',t=.02),O(chi_t([(.54,.72),(.36,.58),(.42,.48),(.26,.38)],.014,0),-.1,'#17202E',t=.012)))
    khoi_t(.25,.4,.95,.2,.1);khoi_t(1.1,.4,1.1,.25,.12);O([(1.62,.62),(1.82,.62),(1.7,.38),(1.84,.38),(1.52,.02),(1.62,.28),(1.48,.28)],.1,'#F0B840',t=.04)
    nguoi_t(-1.05,-1.85,1.05,CAM_t,.1,'lo',-6,tt=[(-.34,1.42),(-.78,1.6),(-.6,2.12)],tp=[(.34,1.42),(.78,1.6),(.6,2.12)],ao='#C9402E',duoi=0,yt=-.4)

# ---------- chủ đề Môi trường ----------
def qd_t(x,z,r,y,mat=None,c='#4F9CC4',l='#6FAE5E'):
    """trái đất; mat: 1 vui, 0 mệt"""
    from shapely.geometry import Polygon
    T=Polygon(ell(x,z,r*.985,r*.985,60));O(ell(x,z,r,r,60),y,c,t=.1)
    for a,b,p,q,k in((-.48,.42,.5,.42,1),(-.28,-.5,.3,.46,2),(.62,.18,.42,.5,3),(.4,-.72,.3,.2,4),(.2,.86,.34,.16,5)):
        g=Polygon([(x+r*(a+p*(1+.16*math.sin(3*t+k)+.1*math.sin(5*t+2*k))*math.cos(t)),z+r*(b+q*(1+.16*math.sin(3*t+k)+.1*math.sin(5*t+2*k))*math.sin(t))) for t in [i/40*2*math.pi for i in range(40)]]).buffer(0).intersection(T)
        for h in getattr(g,'geoms',[g]):O(list(h.exterior.coords)[:-1],y-.06-.012*k,l,t=.04)
    if mat is not None:
        for q in(-1,1):
            O(ell(x+q*r*.3,z+r*.1,r*.12,r*.15,22),y-.14,'#FFFFFF',t=.03);O(ell(x+q*r*.3,z+r*(.08 if mat else .05),r*.065,r*.09,16),y-.17,'#23304A',t=.02)
            if not mat:O(chi_t([(x+q*r*.16,z+r*.34),(x+q*r*.42,z+r*.24)],r*.03,0),y-.17,'#23304A',t=.02)
        O(ribbon(arc(x,z-r*.22,r*.17,r*.12,180,360,14) if mat else arc(x,z-r*.36,r*.17,r*.12,0,180,14),r*.035),y-.14,'#23304A',t=.02)
def ran_t(x,z,s,y,m='ho'):
    """mặt thú rừng: ho, gau, cao, nai, voi, cu"""
    C=dict(ho=('#E8893A','#FFFFFF'),gau=('#FFFFFF','#EBDDBD'),cao=('#D8602C','#FFFFFF'),nai=('#B4764C','#EBCFA0'),voi=('#8E98AD','#B9C1CF'),cu=('#8E5A38','#EBCFA0'),bong=('#B9B2A4','#E4DECF'))[m]
    def f():
        a,b=C
        if m=='voi':[O(ell(q*.62,.08,.42,.5,30),.08,a,t=.06) for q in(-1,1)];[O(ell(q*.62,.05,.28,.36,26),.03,'#E8A9A0',t=.03) for q in(-1,1)]
        elif m in('cao','cu'):[O([(q*.5,.2),(q*.52,.85),(q*.1,.45)],.05,a,t=.06) for q in(-1,1)]
        elif m=='nai':
            for q in(-1,1):O(nghieng_t(q*.58,.28,.28,.13,q*25),.05,a,t=.05);[O(chi_t(P,.045,0),.08,'#6E4A2C',t=.05) for P in([(q*.18,.4),(q*.32,.8),(q*.24,1.12)],[(q*.3,.72),(q*.58,.98)])]
        else:[O(ell(q*.42,.42,.2,.2,22),.05,a,t=.06) for q in(-1,1)];[O(ell(q*.42,.42,.11,.11,18),.0,'#F4B8A8' if m=='gau' else '#FFFFFF' if m=='ho' else b,t=.03) for q in(-1,1)]
        O(ell(0,0,.56 if m!='nai' else .42,.52,40),0,a,t=.12)
        if m in('ho','bong'):
            for q in(-1,1):[O([(q*.55,c+.05),(q*.55,c-.05),(q*.3,c)],-.08,'#2C2A39' if m=='ho' else '#7E7868',t=.02) for c in(-.02,-.18)];O(ell(q*.13,-.2,.18,.15,22),-.09,b,t=.03)
            for c in(-.14,0,.14):O([(c-.035,.5-abs(c)*.3),(c+.035,.5-abs(c)*.3),(c*.7,.24)],-.08,'#2C2A39' if m=='ho' else '#7E7868',t=.02)
        elif m=='cao':[O(kin(bez((0,-.12),((q*.2,-.05),(q*.45,.05),(q*.52,.02)),((q*.5,-.3),(q*.2,-.5),(0,-.5)),(0,-.12))),-.09,b,t=.03) for q in(-1,1)]
        elif m=='cu':[O(ell(q*.22,.08,.22,.22,26),-.09,b,t=.03) for q in(-1,1)]
        elif m=='voi':O(chi_t([(0,-.05),(0,-.45),(.05,-.78),(.26,-.86)],.13),-.12,a,t=.08);[O(chi_t([(q*.2,-.3),(q*.27,-.55)],.045,0),-.1,'#FFFFFF',t=.05) for q in(-1,1)]
        else:O(ell(0,-.22,.24,.2,26),-.09,b,t=.04)
        if m=='bong':return
        for q in(-1,1):O(ell(q*.22,.08,.075,.09,16),-.13,'#2C2A39',t=.03);O(ell(q*.22+.025,.12,.025,.025,8),-.17,'#FFFFFF',t=.012)
        if m=='cu':O([(-.07,-.04),(.07,-.04),(0,-.2)],-.14,'#F0B840',t=.04)
        elif m!='voi':O(ell(0,-.12 if m!='cao' else -.3,.08,.06,14),-.14,'#2C2A39',t=.04);O(ribbon(arc(0,-.24 if m!='cao' else -.36,.1,.07,180,360,10),.016),-.14,'#2C2A39',t=.014) if m!='cao' else None
    nhom_t(f,x,z,s,y)
def nghieng_t(x,z,a,b,g):g=math.radians(g);return [(x+u*math.cos(g)-v*math.sin(g),z+u*math.sin(g)+v*math.cos(g)) for u,v in ell(0,0,a,b,22)]
def cayto_t(x,z,s,y,c='#3F8069'):
    """cây xanh, gốc ở (x,z), cao ~1.5s"""
    nhom_t(lambda:(O([(-.1,0),(.1,0),(.07,.7),(-.07,.7)],.04,'#7A4A2C',t=.08),[O(ell(a,b,r,r*.95,28),.0-.02*i,c if i%2 else {'#3F8069':'#5FA585'}.get(c,c),t=.08) for i,(a,b,r) in enumerate(((-.28,.75,.32),(.28,.78,.32),(0,1.1,.38)))]),x,z,s,y)
def thong_t(x,z,s,y):nhom_t(lambda:(O(hop(-.08,0,.08,.4,.01),.05,'#7A4A2C',t=.08),[O([(-.5+.1*i,.3+.36*i),(.5-.1*i,.3+.36*i),(0,.92+.36*i)],.02-.03*i,['#2F6A55','#3F8069','#5FA585'][i],t=.05) for i in range(3)]),x,z,s,y)
def goc_t(x,z,s,y):nhom_t(lambda:(O([(-.28,0),(.28,0),(.2,.34),(-.2,.34)],0,'#8A5A2C',t=.1),O(ell(0,.34,.21,.08,22),-.06,'#E8C79A',t=.05),O([ell(0,.34,.13,.05,18),ell(0,.34,.1,.035,16)],-.09,'#B4764C',t=.014)),x,z,s,y)
def nhamay_t(x,z,s,y,khoi=3):
    def f():
        for i,a in enumerate((-.55,-.1)):
            O([(a-.14,0),(a+.14,0),(a+.1,1.05),(a-.1,1.05)],.05,'#8E4A34',t=.1);O(hop(a-.12,.85,a+.12,.97,.01),-.0,'#FBF5E6',t=.08)
            for k in range(khoi):may_t(a+.18*k+.05,1.3+.32*k,.24+.09*k,.08+.02*k+.01*i,['#5C5160','#6E7890','#8E8A94'][k%3])
        O(kin([(-.85,-.5),(.95,-.5),(.95,.35),(.65,.1),(.65,.35),(.35,.1),(.35,.35),(.05,.1),(-.85,.1)]),0,'#6E7890',t=.14);[O(tay(-.7+.38*i,-.28,-.5+.38*i,-.08,.01),-.09,'#F0B840',t=.02) for i in range(4)]
    nhom_t(f,x,z,s,y)
def nuoc_t(z,y,h,c='#4F9CC4',bien=.06,x0=-1.88,x1=1.88):
    n=60;O([(x0,z-h),(x1,z-h)]+[(x1-(x1-x0)*i/n,z+bien*math.sin(i/n*(x1-x0)*5.2)) for i in range(n+1)],y,c,t=.05)
def loa_t(x,z,s,y,a=0):nhom_t(lambda:(O([(-.35,-.1),(-.35,.1),(.35,.38),(.35,-.38)],0,'#C9402E',t=.1),O(ell(.35,0,.09,.38,24),-.05,'#8E261C',t=.06),O(hop(-.5,-.12,-.33,.12,.03),-.02,'#FFFFFF',t=.1),O(hop(-.24,-.38,-.12,-.06,.03),.02,'#33475F',t=.06)),x,z,s,y,a)
def la_t(x,z,s,y,a=0,c='#5FA585'):nhom_t(lambda:(O(kin(bez((0,-.5),((-.55,-.2),(-.4,.4),(0,.6)),((.4,.4),(.55,-.2),(0,-.5)))),0,c,t=.04),O(chi_t([(0,-.62),(0,.35)],.025,0),-.04,'#2F6A55',t=.02)),x,z,s,y,a)
def climatechange_t():
    # một nửa trái đất còn xanh, nửa kia nứt nẻ; quanh đó thời tiết đảo lộn: nắng gắt, bão, tuyết, lũ
    qd_t(0,-.1,1.12,.4)
    O(kin(arc(0,-.1,1.13,1.13,-90,90,40),[(.08,.7),(-.06,.35),(.1,-.05),(-.08,-.5),(.06,-.9)]),.28,'#D09A5A',t=.05)
    for P in([(.12,.55),(.45,.4),(.55,.05),(.95,-.05)],[(.45,.4),(.6,.72)],[(.55,.05),(.35,-.3),(.55,-.65),(.4,-.95)],[(.55,-.65),(.85,-.55)]):O(chi_t(P,.028,0),.22,'#6E4A2C',t=.02)
    mattroi_t(1.3,1.3,.3,.3);may_t(-1.25,1.3,.42,.3,'#5C6880');O([(-1.3,1.15),(-1.1,1.15),(-1.2,.95),(-1.06,.95),(-1.42,.55),(-1.32,.84),(-1.46,.84)],.2,'#F0B840',t=.04)
    nuoc_t(-1.4,.1,.4,'#4F9CC4',.07,-1.85,-.45);nhanho_t(-1.25,-1.18,.36,.18);lua_t(1.3,-1.7,.75,.1);lua_t(.95,-1.72,.5,.15)
    [O(chi_t([(1.62-.13*math.cos(a),.35-.13*math.sin(a)),(1.62+.13*math.cos(a),.35+.13*math.sin(a))],.022,0),.2-.02*i,'#8FC9E0',t=.02) for i,a in enumerate((0,1.05,2.1))]
    [O(chi_t([(-1.62-.15*math.cos(a),.05-.15*math.sin(a)),(-1.62+.15*math.cos(a),.05+.15*math.sin(a))],.026,0),.2-.02*i,'#5B93A6',t=.02) for i,a in enumerate((0,1.05,2.1))]
def pollution_t():
    # nhà máy nhả khói, trời xám, sông bẩn đầy rác, mèo phải đeo khẩu trang
    O(tay(-1.88,-1.2,1.88,1.2,.3),.8,'#C4BFB4',t=.05);nhamay_t(-.75,-.1,.88,.5);nuoc_t(-.9,.3,.95,'#7E8B5A',.05)
    O(chi_t([(-1.0,-.65),(-1.0,-.82)],.1,0),.32,'#5C5160',t=.1);[O(ell(a,b,.13,.05,14),.22,'#4E5A38',t=.02) for a,b in((-1.5,-1.35),(-.2,-1.55),(-.9,-1.65))]
    ca_t(-.95,-1.25,.3,.15,'#B5A48A');nhom_t(lambda:(O(hop(-.1,-.22,.1,.15,.03),0,'#8FC0CC',t=.05),O(hop(-.05,.14,.05,.26,.01),0,'#C9402E',t=.05)),-1.55,-1.0,.9,.15,60);O(tay(-.45,-1.2,-.2,-1.0,.03),.15,'#C9402E',t=.05)
    nguoi_t(1.05,-1.85,1.1,CAM_t,-.05,'lo',-3,tt=[(-.34,1.4),(-.62,1.1),(-.34,1.5)],tp=[(.34,1.4),(.6,1.05),(.55,.8)],ao='#5B93A6',duoi=0,yt=-.35,them=lambda ve:(ve([hop(-.42,1.42,.42,1.86,.12)],-.5,'#FFFFFF',t=.04),[ve([ribbon([(q*.4,1.75),(q*.72,1.95)],.025)],-.44,'#FFFFFF',t=.02) for q in(-1,1)],[ve([ribbon([(-.28,b),(.28,b)],.012)],-.54,'#B9C1CF',t=.014) for b in(1.55,1.66)]))
def recycle_t():
    # bỏ chai và giấy vào thùng tái chế, đồ mới ra
    nguoi_t(-1.15,-1.85,1.0,CAM_t,.3,'cuoi',5,tt=[(-.34,1.4),(-.6,1.05),(-.5,.8)],tp=[(.34,1.42),(.75,1.45),(1.02,1.7)],ao='#5B93A6',duoi=0,yt=-.3)
    O([(-.12,-.6),(1.2,-.6),(1.08,-1.82),(.0,-1.82)],.1,'#3F8069',t=.24);O(tay(-.2,-.68,1.28,-.5,.03),.02,'#235A52',t=.28)
    for k in(0,120,240):muiten_t([(.54+.34*math.cos(math.radians(a)),-1.2+.34*math.sin(math.radians(a))) for a in range(k+105,k+15,-10)],.07,-.08,'#FFFFFF',2.2)
    def chai(x,z,s,y,a,c):nhom_t(lambda:(O(kin(bez((-.2,-.5),((-.2,.1),(-.2,.15),(-.09,.32)),(-.09,.6),(.09,.6),(.09,.32),((.2,.15),(.2,.1),(.2,-.5)))),0,c,t=.08),O(hop(-.11,.55,.11,.68,.02),-.03,'#F0B840',t=.06),O(hop(-.19,-.25,.19,.02,.01),-.06,'#FFFFFF',t=.02)),x,z,s,y,a)
    chai(-.02,.12,.8,.0,30,'#5FA585');chai(.42,-.2,.7,.25,-8,'#8FC9E0');to_t(.85,-.18,.28,.36,.28,12,lambda:dong_t(-.18,.18,.2,4,.12));O(tay(.62,.35,1.02,.75,.03),.2,'#F6E3BC',t=.03);dong_t(.7,.94,.65,2,.12,.16)
    muiten_t([(.6,1.1),(1.05,1.3),(1.5,.95)],.07,.2,'#3F8069') ;chai(1.55,.35,.75,.2,0,'#5FA585');sao_t(1.78,.95,.12,.1,'#F0B840')
def renewableenergy_t():
    # quạt gió, pin mặt trời, nước chảy; nối dây tới bóng đèn
    O(kin(bez((-1.88,-1.0),((-1.0,-.45),(.4,-.5),(1.88,-1.0)),(1.88,-1.6),(-1.88,-1.6))),.5,'#8FBF6A',t=.06);mattroi_t(1.15,1.3,.33,.6)
    for x,z,s,g in((-1.15,.75,.95,20),(-.1,1.0,.75,65)):
        O([(x-.06,z),(x+.06,z),(x+.1,-.85),(x-.1,-.85)],.42,'#FFFFFF',t=.07)
        for k in range(3):q=math.radians(g+120*k);O([(x+s*(u*math.cos(q)-v*math.sin(q)),z+s*(u*math.sin(q)+v*math.cos(q))) for u,v in((.05,-.05),(.3,-.11),(.95,0),(.05,.06))],.34,'#FFFFFF',t=.04)
        O(ell(x,z,.1*s,.1*s,16),.28,'#C9402E',t=.05)
    for i,x in enumerate((.55,1.3)):
        O(chi_t([(x,-.9),(x,-.5)],.05,0),.3,'#6E7890',t=.05);O([(x-.4,-.62),(x+.26,-.62),(x+.42,.0),(x-.24,.0)],.25,'#23507A',t=.05);[O(ribbon([(x-.4+.165*k,-.62),(x-.24+.165*k,.0)],.012),.2,'#CFEAF0',t=.014) for k in range(1,4)];O(ribbon([(x-.32,-.31),(x+.34,-.31)],.012),.18,'#CFEAF0',t=.014)
    nuoc_t(-1.4,.2,.4,'#4F9CC4',.06);nuoc_t(-1.62,.12,.2,'#8FC9E0',.05);
    O(tay(-.42,-1.42,.42,-.82,.08),.0,'#3F8069',t=.1);O(hop(.42,-1.22,.52,-1.02,.02),.0,'#33475F',t=.08);set_t(0,-1.12,.45,0,-.08,'#FFD23C')
def fossilfuels_t():
    # than, dầu, khí đốt lấy từ dưới đất, chỗ có xương hóa thạch
    O(tay(-1.88,-1.85,1.88,-.42,.05),.5,'#A8743C',t=.08);O(tay(-1.88,-1.85,1.88,-.95,.04),.44,'#7A4A2C',t=.06);O(tay(-1.88,-1.85,1.88,-1.5,.04),.38,'#2C2A39',t=.06)
    # máy bơm dầu
    O([(-1.35,-.42),(-1.18,-.42),(-.95,.75),(-1.05,.75)],.4,'#6E7890',t=.06);O([(-.82,-.42),(-.65,-.42),(-.95,.75),(-1.05,.75)],.38,'#6E7890',t=.06);O(chi_t([(-1.7,1.0),(-.25,.52)],.08,0),.32,'#C9402E',t=.08);O(kin(arc(-1.68,.85,.3,.42,90,270,16)),.28,'#C9402E',t=.08);O(chi_t([(-1.82,.6),(-1.82,-1.55)],.035,0),.26,'#33475F',t=.05);O(ell(-.28,.3,.22,.28,22),.3,'#33475F',t=.1);giot_t(-1.0,1.35,.16,.3,'#2C2A39')
    # thùng dầu
    O(tay(-.02,-.42,.62,.5,.08),.2,'#33475F',t=.2);[O(hop(-.05,b,.65,b+.07,.02),.12,'#5B7390',t=.2) for b in(-.2,.2)];giot_t(.3,.0,.11,.06,'#F0B840')
    # ngọn lửa khí và đống than
    lua_t(.3,.72,.8,.2);[O([(x+r*(1+.12*math.sin(5*k))*math.cos(k*.9),z+r*.85*(1+.12*math.cos(3*k))*math.sin(k*.9)) for k in range(7)],y,c,t=.1) for x,z,r,y,c in((1.0,-.26,.2,.2,'#2C2A39'),(1.38,-.26,.22,.18,'#3B3848'),(1.7,-.28,.17,.2,'#2C2A39'),(1.2,.02,.2,.12,'#3B3848'),(1.55,.0,.19,.12,'#23222E'),(1.38,.27,.18,.08,'#2C2A39'))]
    # xương hóa thạch
    O(chi_t([(-.9,-1.2),(-.4,-1.12),(.2,-1.15),(.75,-1.25)],.045),.3,'#F6EBCB',t=.05);[O(chi_t([(-.45+.2*i,-1.1),(-.48+.2*i,-1.36)],.03,0),.28,'#F6EBCB',t=.04) for i in range(5)];O(kin(bez((-.85,-1.05),((-1.2,-.95),(-1.45,-1.15),(-1.4,-1.3)),((-1.2,-1.35),(-1.0,-1.35),(-.85,-1.3)),(-.85,-1.05))),.28,'#F6EBCB',t=.05);O(ell(-1.08,-1.14,.05,.05,10),.22,'#2C2A39',t=.02)
def endangeredspecies_t():
    # đàn hổ mất dần, chỉ còn bóng mờ, con cuối cùng được khoanh đỏ
    for j,(n,z) in enumerate(((5,1.4),(4,.72))):
        for i in range(n):ran_t((i-(n-1)/2)*.76,z,.5,.5-.05*j,'bong')
    [dau_nhan_t((i-(n-1)/2)*.76+.17,z-.17,.2,.2,0) for n,z in((5,1.4),(4,.72)) for i in range(n)]
    O([ell(0,-.95,.98,.92,50),ell(0,-.95,.88,.82,46)],.3,'#D8281C',t=.06);O(ell(0,-.95,.89,.83,46),.38,'#CFE6A8',t=.03);ran_t(0,-.98,.98,.1,'ho');giot_t(.42,-1.12,.07,-.1)
    muiten_t([(1.5,.25),(1.5,-1.4)],.1,.3,'#D8281C')
def deforestation_t():
    # rừng còn một góc, phần lớn chỉ là gốc cây, cưa máy và cây đang đổ
    O(tay(-1.88,-1.88,1.88,-.2,.06),.6,'#B4864C',t=.06)
    for x,z,s in((-1.55,-.3,1.0),(-1.0,-.25,1.1)):thong_t(x,z,s,.5)
    for x,z,s in((-.2,-.4,.7),(.55,-.35,.7),(1.4,-.4,.75),(-1.4,-1.25,.95),(1.5,-1.05,1.0),(-.5,-1.0,.9),(.95,-1.75,1.05)):goc_t(x,z,s,.3-(-z)*.12)
    nhom_t(lambda:thong_t(0,0,1.15,0),.2,-.1,1,.35,58)
    nhom_t(lambda:(O(tay(-.75,-.28,.0,.3,.1),0,'#F0923A',t=.2),O(ribbon(arc(-.38,.28,.26,.24,0,180,14),.05),.02,'#2C2A39',t=.06),O(tay(-.0,-.12,1.05,.14,.12),.03,'#CFD6DE',t=.05),[O([(.05+.14*i,q*.13+.01),(.15+.14*i,q*.13+.01),(.1+.14*i,q*.22+.01)],.03,'#6E7890',t=.04) for i in range(7) for q in(-1,1)],O(ell(-.52,.0,.12,.12,16),-.11,'#2C2A39',t=.03)),-.15,-1.45,.95,-.1,-8)
    [O(hop(a,b,a+.1,b+.05,.01),-.05,'#F0CE86',t=.03) for a,b in((.95,-1.25),(1.1,-1.42),(.85,-1.08))]
def habitat_t():
    # mỗi con ở đúng nhà của nó trong rừng: chim trong tổ, cáo trong hang, cá trong ao
    O(ell(0,-.05,1.85,1.8,70),.7,'#CFE6A8',t=.06)
    O([(-1.45,-.6),(-1.1,-.6),(-1.14,1.0),(-1.38,1.0)],.5,'#7A4A2C',t=.1);[O(ell(a,b,r,r*.9,26),.45-.01*i,c,t=.08) for i,(a,b,r,c) in enumerate(((-1.35,1.2,.36,'#3F8069'),(-.85,1.3,.4,'#5FA585'),(-1.05,.95,.32,'#3F8069')))];O(chi_t([(-1.2,.35),(-.3,.55)],.07,0),.42,'#7A4A2C',t=.08)
    O(kin(arc(-.2,.72,.42,.3,180,360,20)),.2,'#B4764C',t=.12);[O(chi_t([(-.6+.1*i,.7-.05*(i%3)),(-.35+.1*i,.52)],.018,0),.12,'#E8C79A',t=.02) for i in range(6)]
    O(ell(-.2,.92,.24,.24,26),.28,'#4F9CC4',t=.1);[O(ell(-.2+q*.09,.98,.035,.04,10),.2,'#2C2A39',t=.02) for q in(-1,1)];O([(-.27,.9),(-.13,.9),(-.2,.8)],.18,'#F0B840',t=.04);[O(ell(-.2+q*.32,.76,.1,.1,16),.24,'#8FC9E0',t=.06) for q in(-1,1)]
    O(kin(bez((.2,-.75),((.25,.35),(1.75,.4),(1.72,-.75)))),.4,'#8E9A5A',t=.12);O(kin(arc(.98,-.75,.5,.72,0,180,26)),.3,'#3A2A20',t=.03);ran_t(.98,-.38,.6,.2,'cao')
    O(ell(-.35,-1.18,1.05,.44,44),.3,'#4F9CC4',t=.05);ca_t(-.55,-1.18,.34,.2,'#F0923A');[O(ribbon(arc(a,b,.16,.05,180,360,10),.014),.22,'#CFEAF0',t=.014) for a,b in((.2,-1.05),(-.95,-1.35),(.05,-1.38))];[O(chi_t([(.62+.1*i,-1.5),(.6+.12*i,-1.05+.08*(i%2))],.03,0),.25,'#3F8069',t=.03) for i in range(3)]
def carbonfootprint_t():
    # bàn chân to bằng khói, trong đó có ô tô, máy bay, nhà máy
    O(kin(bez((-.25,-1.85),((-.9,-1.8),(-.75,-.9),(-.72,-.5)),((-.75,.0),(-1.05,.4),(-.85,.75)),((-.6,1.1),(.35,1.1),(.62,.7)),((.85,.2),(.45,-.3),(.42,-.7)),((.4,-1.2),(.4,-1.85),(-.25,-1.85)))),.4,'#4A4A58',t=.1)
    for a,b,r in((-.72,1.32,.3),(-.25,1.5,.21),(.12,1.48,.18),(.44,1.32,.16),(.7,1.08,.14)):O(ell(a,b,r*.85,r,24),.4,'#4A4A58',t=.1)
    maybay_t(-.12,.72,.52,.25,-12);oto_t(-.12,.12,.4,.25,'#C9402E');nhamay_t(-.22,-.98,.52,.25,2)
    for a,b,s in((1.15,.3,.34),(1.35,.85,.26),(1.1,-.4,.24)):may_t(a,b,s,.5,'#8E8A94')
def singleuseplastic_t():
    # ly, ống hút, túi, nĩa nhựa: dùng một lần rồi vứt
    v='#CFEAF0'
    O([(-1.75,.62),(-.95,.62),(-1.05,-.55),(-1.65,-.55)],.2,v,t=.12);O(kin(arc(-1.35,.62,.46,.34,0,180,24)),.18,'#FFFFFF',t=.12);O(chi_t([(-1.3,.8),(-1.18,1.55),(-.92,1.68)],.05,0),.24,'#D8281C',t=.05);O(ell(-1.35,.05,.2,.2,22),.12,'#8FC9E0',t=.02)
    [O(ribbon(arc(q*.33,.66,.17,.5,0,180,18),.055),.3,'#EEF4F4',t=.05) for q in(-1,1)];O(kin(bez((-.52,.7),((-.2,.55),(.2,.55),(.52,.7)),((.72,.1),(.72,-.35),(.55,-.55)),((.2,-.62),(-.2,-.62),(-.55,-.55)),((-.72,-.35),(-.72,.1),(-.52,.7)))),.24,'#FFFFFF',t=.1);tim_t(0,.02,.016,.16,'#D8281C');[O(chi_t([(q*.4,.5),(q*.46,.2)],.014,0),.16,'#B9C1CF',t=.014) for q in(-1,1)]
    nhom_t(lambda:(O(hop(-.06,-.8,.06,.1,.03),0,v,t=.05),O(kin([(-.18,.1),(.18,.1),(.18,.65),(.1,.65),(.1,.3),(.04,.3),(.04,.65),(-.04,.65),(-.04,.3),(-.1,.3),(-.1,.65),(-.18,.65)]),0,v,t=.05)),1.05,.35,1.05,.2,8);nhom_t(lambda:(O(hop(-.06,-.8,.06,.15,.03),0,v,t=.05),O(ell(0,.38,.17,.28,24),-.01,v,t=.05)),1.55,.35,1.05,.2,14)
    muiten_t([(-1.3,-.85),(-.6,-1.25),(.25,-1.25)],.1,.2,'#D8281C')
    O([(.5,-.85),(1.5,-.85),(1.38,-1.82),(.62,-1.82)],.1,'#6E7890',t=.2);O(tay(.42,-.92,1.58,-.76,.03),.05,'#4E5A70',t=.24);[O(ribbon([(.75+.17*i,-1.0),(.78+.15*i,-1.7)],.025),-.02,'#4E5A70',t=.02) for i in range(4)]
def nut_t(P,y,c='#7A4A2C',w=.03):[O(chi_t(p,w,0),y-.004*i,c,t=.02) for i,p in enumerate(P)]
def drought_t():
    # đất nứt nẻ, cây chết khô, nắng gắt, xô cạn
    mattroi_t(-.9,1.2,.42,.6);O(tay(-1.88,-1.88,1.88,-.35,.05),.5,'#D9A865',t=.08)
    nut_t(([(-1.85,-.8),(-1.2,-.95),(-.7,-.7),(0,-.95),(.7,-.75),(1.3,-1.0),(1.85,-.8)],[(-1.85,-1.45),(-1.3,-1.3),(-.6,-1.5),(.1,-1.35),(.8,-1.5),(1.4,-1.35),(1.85,-1.5)],[(-1.2,-.95),(-1.3,-1.3),(-1.1,-1.86)],[(-.7,-.7),(-.8,-.38)],[(0,-.95),(.1,-1.35),(.0,-1.86)],[(-.6,-1.5),(-.5,-1.86)],[(.7,-.75),(.6,-.38)],[(1.3,-1.0),(1.4,-1.35),(1.25,-1.86)]),.42)
    for P,w in(([(1.1,-.5),(1.08,.2),(1.2,.7)],.09),([(1.08,.1),(.65,.6),(.6,1.0)],.055),([(1.14,.4),(1.55,.8),(1.58,1.25)],.055),([(1.2,.7),(1.1,1.15)],.045),([(.75,.5),(.4,.65)],.035),([(1.5,.75),(1.78,.8)],.035)):O(chi_t(P,w,0),.35+w,'#7A4A2C',t=.08)
    nguoi_t(-.35,-1.7,.98,CAM_t,.1,'met',-4,tt=[(-.34,1.42),(-.7,1.6),(-.42,2.12)],tp=[(.34,1.4),(.6,1.05),(.62,.8)],ao='#5B93A6',duoi=0,yt=-.4);giot_t(.28,.55,.06,-.4);nhom_t(lambda:bucket_t(0,0,.72,0,0),.62,-1.35,1,-.1,40)
def flood_t():
    # nước ngập tới mái, mèo ngồi trên mái kêu cứu, đồ trôi
    for i in range(9):O(chi_t([(-1.6+i*.42,1.75-.12*(i%2)),(-1.68+i*.42,1.45-.12*(i%2))],.025,0),.7,'#5B93A6',t=.02)
    nhom_t(lambda:nhanho_t(0,0,1.55,0),-.55,-.35,1,.4);nhom_t(lambda:nhanho_t(0,0,.8,0,'#CFE6E0'),1.32,-.45,1,.55)
    nguoi_t(-.55,.35,.5,CAM_t,.1,'lo',0,tt=[(-.34,1.42),(-.72,1.7),(-.7,2.2)],tp=[(.34,1.42),(.72,1.7),(.7,2.2)],ao='#C9402E',duoi=0,yt=-.4)
    nuoc_t(-.62,.1,.6,'#4F9CC4',.08);nuoc_t(-1.05,.0,.55,'#3B82AE',.08);nuoc_t(-1.5,-.1,.35,'#2F6A94',.07)
    nhom_t(lambda:ghe_t(0,0,.4,0),1.0,-.75,1,.05,28);nhom_t(lambda:cayto_t(0,0,.6,0),-1.35,-1.0,1,.05,72);O(ell(.2,-1.02,.17,.17,20),-.05,'#D8281C',t=.08)
def protect_t():
    # mèo giơ khiên che cho rùa và cá, rác bị bật ra
    nuoc_t(-.55,.6,1.3,'#8FC9E0',.06)
    def rua():
        [O(nghieng_t(a,b,.26,.12,g),.04,'#6FAE5E',t=.05) for a,b,g in((-.45,-.22,40),(.4,-.25,-40),(.55,.1,10))];O(ell(-.66,.12,.2,.17,22),.02,'#6FAE5E',t=.08);O(ell(-.72,.17,.035,.04,10),-.06,'#2C2A39',t=.02);O(ribbon(arc(-.74,.08,.07,.05,200,340,8),.012),-.06,'#2C2A39',t=.012);O(kin(arc(0,0,.52,.44,0,360,34)),-.02,'#3F8069',t=.12);[O([(a+.13*math.cos(k*math.pi/3),b+.12*math.sin(k*math.pi/3)) for k in range(6)],-.1,'#8FBF6A',t=.02) for a,b in((0,.0),(-.26,.16),(.26,.16),(-.25,-.18),(.25,-.18))]
    nhom_t(rua,-1.0,-1.05,.85,.2);ca_t(-1.4,-1.6,.26,.15,'#F0923A');ca_t(-.55,-1.65,.24,.15,'#E2674A')
    nguoi_t(-.35,-1.45,1.1,CAM_t,.4,'gian',4,tt=[(-.34,1.4),(-.72,1.1),(-1.0,.95)],tp=[(.34,1.4),(.6,1.2),(.8,1.1)],ao='#C9402E',duoi=0,yt=-.3)
    O(kin(bez((.2,.75),((.5,.72),(.7,.82),(.85,.98)),((1.0,.82),(1.2,.72),(1.5,.75)),((1.55,-.3),(1.35,-.95),(.85,-1.25)),((.35,-.95),(.15,-.3),(.2,.75)))),-.05,'#33475F',t=.1);O(kin(bez((.32,.62),((.55,.6),(.7,.68),(.85,.8)),((1.0,.68),(1.15,.6),(1.38,.62)),((1.4,-.25),(1.22,-.8),(.85,-1.05)),((.48,-.8),(.3,-.25),(.32,.62)))),-.13,'#5B93A6',t=.04);tim_t(.85,-.1,.024,-.18,'#FFFFFF')
    nhom_t(lambda:(O(hop(-.13,-.3,.13,.15,.03),0,'#CFEAF0',t=.06),O(hop(-.06,.14,.06,.28,.01),0,'#C9402E',t=.06)),1.72,.95,.62,.0,40);O(tay(1.58,-.98,1.86,-.68,.03),.0,'#8E98AD',t=.06);[O(chi_t(P,.03,0),-.1,'#D8281C',t=.03) for P in([(1.52,.35),(1.72,.45)],[(1.5,-.15),(1.72,-.15)],[(1.4,-.55),(1.58,-.68)])]
def wildlife_t():
    # muông thú trong rừng
    O(tay(-1.88,-1.8,1.88,1.1,.3),.9,'#CFE6A8',t=.05)
    for x,z,s in((-1.45,-.1,1.25),(1.5,-.1,1.25),(-.55,.2,1.05),(.6,.2,1.05)):thong_t(x,z,s,.7)
    ran_t(0,.62,.85,.35,'voi');ran_t(-1.12,.1,.78,.15,'nai');ran_t(1.15,.08,.78,.15,'cu');ran_t(-.62,-.95,.92,-.1,'ho');ran_t(.72,-.95,.9,-.15,'cao')
    for i in range(12):O([(-1.85+i*.31,-1.85),(-1.55+i*.31,-1.85),(-1.72+i*.31,-1.42-.1*(i%2))],-.35-.01*(i%2),'#3F8069' if i%2 else '#5FA585',t=.04)
def emissions_t():
    # khói đen tuôn từ ống xả ô tô
    O(tay(-1.88,-1.75,1.88,-1.4,.04),.5,'#8E98AD',t=.05);oto_t(.78,-.88,.82,.1,'#C9402E',DEN_t,'cuoi');O(chi_t([(-.45,-1.18),(-.22,-1.18)],.06,0),.05,'#5C5160',t=.1)
    for a,b,s,c in((-.72,-1.08,.2,'#4A4A58'),(-1.08,-.75,.3,'#5C5A66'),(-1.2,-.12,.4,'#6E6C78'),(-.85,.62,.5,'#7E7C88'),(-.05,1.2,.52,'#8E8C98')):may_t(a,b,s,.0 if s<.35 else .15,c)
    muiten_t([(-1.5,-.95),(-1.78,-.2),(-1.68,.55)],.06,.1,'#D8281C')
def ecofriendly_t():
    # túi vải có lá, bình nước dùng lại, bàn chải tre: tích xanh; túi nhựa: dấu chéo
    O(kin([(-1.15,.55),(.35,.55),(.45,-1.35),(-1.25,-1.35)]),.2,'#F0DDB0',t=.12);O(ribbon(arc(-.4,.52,.42,.72,0,180,24),.06),.24,'#C48F4C',t=.06);la_t(-.55,-.42,.85,.08,-22);la_t(-.2,-.4,.75,.05,28,'#3F8069')
    O(tay(.7,-1.35,1.25,-.1,.12),.15,'#5FA585',t=.18);O(tay(.8,-.14,1.15,.12,.03),.12,'#D9A865',t=.18);la_t(.97,-.72,.38,.02,0,'#CFE6A8')
    dau_nhan_t(-.35,-1.62,.42,.0,1)
    nhom_t(lambda:(O(kin([(-.4,.4),(-.28,.4),(-.28,.78),(-.13,.78),(-.13,.4),(.13,.4),(.13,.78),(.28,.78),(.28,.4),(.4,.4),(.48,-.5),(-.48,-.5)]),0,'#DCE6EA',t=.05),dau_nhan_t(0,-.05,.62,-.08,0)),1.32,1.02,.95,.35)
    qd_t(-1.42,1.25,.4,.35,1)
def globalwarming_t():
    # trái đất toát mồ hôi, nhiệt kế đỏ tăng, băng tan, gấu trắng chơ vơ
    mattroi_t(-1.35,1.35,.34,.6);qd_t(-.25,.55,.92,.4,0,'#E8893A','#C9602C');[giot_t(a,b,.08,.1) for a,b in((-.98,1.0),(.52,.98),(.6,.45))];nhietke_t(1.38,.75,.95,.2)
    muiten_t([(1.82,.2),(1.82,1.4)],.045,.2,'#D8281C')
    nuoc_t(-1.15,.3,.7,'#4F9CC4',.06);O(kin([(-.95,-1.2),(-.8,-.82),(-.3,-.72),(.35,-.78),(.7,-.92),(.85,-1.25)]),.2,'#FFFFFF',t=.12);O(kin([(-.95,-1.2),(.85,-1.25),(.4,-1.55),(-.5,-1.5)]),.22,'#CFEAF0',t=.1);ran_t(-.05,-.62,.62,-.0,'gau');[giot_t(a,-1.02,.05,.05,'#4F9CC4') for a in(-.7,.5)];O([(1.2,-1.2),(1.4,-.92),(1.65,-1.2)],.25,'#FFFFFF',t=.08);O([(-1.7,-1.2),(-1.5,-.98),(-1.3,-1.2)],.25,'#FFFFFF',t=.08)
def runoutof_t():
    # nước vơi dần: bình đầy, còn nửa, hết sạch; mèo dốc ngược chai mà không còn giọt nào
    for i,(x,h) in enumerate(((-1.35,.92),(-.0,.45),(1.35,0))):
        O(tay(x-.42,.42,x+.42,1.5,.12),.3,'#FFFFFF',t=.1);O(tay(x-.35,.49,x+.35,1.43,.08),.24,'#E4EEF0',t=.02);O(hop(x-.3,1.48,x+.3,1.68,.04),.26,'#C9402E',t=.12)
        if h:O(tay(x-.35,.49,x+.35,.49+h*.92,.05),.21,'#4F9CC4',t=.03)
        if i<2:muiten_t([(x+.5,.95),(x+.82,.95)],.06,.2,'#F0923A')
    dau_nhan_t(1.35,.95,.55,.12,0)
    nguoi_t(.35,-1.85,.98,CAM_t,.2,'lo',5,tt=[(-.34,1.42),(-.7,1.45),(-.98,1.62)],tp=[(.34,1.4),(.66,1.1),(.62,.82)],ao='#C9402E',duoi=0,yt=-.4)
    nhom_t(lambda:(O(kin(bez((-.2,-.5),((-.2,.1),(-.2,.15),(-.09,.32)),(-.09,.55),(.09,.55),(.09,.32),((.2,.15),(.2,.1),(.2,-.5)))),0,'#CFEAF0',t=.08),O(hop(-.19,-.28,.19,.0,.01),-.06,'#FFFFFF',t=.02)),-.85,-.12,.95,-.4,-165);giot_t(-.98,-.98,.06,-.3,'#4F9CC4')
    O([(-1.3,-1.25),(-.66,-1.25),(-.74,-1.82),(-1.22,-1.82)],.1,'#E4EEF0',t=.08);O(ell(-.98,-1.25,.32,.06,20),.05,'#FFFFFF',t=.03)
def raiseawareness_t():
    # mèo cầm loa nói về trái đất, đám đông lần lượt sáng ra
    nguoi_t(-1.0,-1.8,1.1,CAM_t,.3,'vui',4,tt=[(-.34,1.4),(-.6,1.05),(-.5,.8)],tp=[(.34,1.42),(.65,1.2),(.72,1.5)],ao='#3F8069',duoi=0,yt=-.4);loa_t(-.02,-.05,.75,-.2,-14)
    [O(ribbon(arc(.18,.05,.2+.17*i,.2+.17*i,-25,55,12),.028),.1,'#F0923A',t=.03) for i in(1,2)]
    noi_t(.72,1.25,1.02,.58,.5,(-.3,.5));qd_t(.32,1.25,.42,.4,0);giot_t(.72,1.42,.05,.3);tim_t(1.25,1.25,.022,.4)
    for i,(x,m,c) in enumerate(((.38,DEN_t,'#C9402E'),(.98,KEM_t,'#5B93A6'),(1.55,CAM_t,'#E9B24A'))):nguoi_t(x,-1.85,.52,m,.0+.05*i,'tuT' if i==2 else 'cuoi',0,ao=c,duoi=0);densang_t(x,-.2,.3,.1)

# ---------- chủ đề Gia đình và quan hệ ----------
BAC_t={'#2C2A39':'#B4AEA2','#2B2937':'#9C968A','#2F2D3C':'#D9D3C6','#3B3848':'#857F74','#34313F':'#E4DECF','#4A4660':'#857F74','#6A6680':'#857F74','#C9402E':'#8E5A38','#FFC93C':'#5B7390','#FFDB6E':'#9FB4C4','#E8827B':'#D8A09A','#F7EEDC':'#5C564C'}
_long0_t=long_t
def long_t(m):return ('#B4AEA2','#D9D3C6','#3A3530') if m is BAC_t else _long0_t(m)
def kinh_t(ve):
    """kính lão"""
    for q in(-1,1):ve([ell(q*.4,2.1,.33,.31,30),ell(q*.4,2.1,.27,.25,28)],-.53,'#7A3D2C',t=.03,jit=.001)
    ve([ribbon([(-.09,2.14),(.09,2.14)],.03)],-.53,'#7A3D2C',t=.03)
def no_t(ve,c='#D8281C'):
    for q in(-1,1):ve([[(.5,2.72),(.5+q*.3,2.9),(.5+q*.3,2.54)]],-.5,c,t=.05)
    ve([ell(.5,2.72,.08,.09,14)],-.55,'#8E261C',t=.05)
def balo_t(ve):no_t(ve,'#F08CA0')
OM_t=dict(tt=[(-.34,1.4),(-.62,1.08),(-.2,1.0)],tp=[(.34,1.4),(.62,1.05),(.16,.96)])
def nam_t(q,xa=.95,cao=1.0):
    """tay phía q (−1 trái, 1 phải) chìa ra nắm tay bạn"""
    return [(q*.34,1.4),(q*.66,1.15),(q*xa,cao)]
def khung_t(x,z,w,h,y,c='#8A5A2C',nen='#F6E3BC'):O(tay(x-w,z-h,x+w,z+h,.03),y,c,t=.08);O(tay(x-w+.08,z-h+.08,x+w-.08,z+h-.08,.02),y-.05,nen,t=.03)
def day_t(P,y,w=.03,c='#7A3D2C'):O(chi_t(P,w,0),y,c,t=.03)
def relative_t():
    # cây gia đình: nhánh cô chú được khoanh đỏ, mình ở nhánh kia
    for P in([(-.75,1.3),(.75,1.3)],[(0,1.3),(0,.75)],[(-1.0,.75),(1.0,.75)],[(-1.0,.75),(-1.0,.2)],[(1.0,.75),(1.0,.2)],[(-1.0,-.0),(-1.0,-1.0)],[(1.0,.0),(1.0,-1.0)]):day_t(P,.5)
    for x,z,s,m,t in((-.42,1.32,.34,BAC_t,kinh_t),(.42,1.32,.34,BAC_t,no_t),(-1.0,.15,.36,CAM_t,None),(-1.0,-1.1,.5,CAM_t,None)):dau_t(x,z,s,m,.2,'cuoi',them=t)
    O([ell(1.0,-.42,.82,1.3,50),ell(1.0,-.42,.74,1.22,48)],.4,'#D8281C',t=.05)
    dau_t(.72,.15,.34,CAM_t,.2,'cuoi',them=no_t);dau_t(1.32,.15,.34,DEN_t,.15,'cuoi');dau_t(.72,-1.0,.3,KEM_t,.2,'cuoi');dau_t(1.32,-1.0,.3,DEN_t,.15,'cuoi')
    muiten_t([(-.55,-1.1),(.02,-.75)],.07,.2,'#F0923A')
def sibling_t():
    # cùng bố cùng mẹ: hai anh em khoác vai nhau, bố mẹ nhỏ phía trên nối xuống cả hai
    dau_t(-.45,1.4,.36,CAM_t,.3,'cuoi');dau_t(.45,1.4,.36,CAM_t,.3,'cuoi',them=no_t);tim_t(0,1.42,.007,.2)
    for P in([(0,1.25),(0,.78)],[(-.8,.78),(.8,.78)],[(-.8,.78),(-.8,.45)],[(.8,.78),(.8,.1)]):day_t(P,.55,.035)
    nguoi_t(-.62,-1.85,.86,CAM_t,.2,'cuoi',4,tp=[(.34,1.4),(.75,1.4),(1.15,1.05)],ao='#5B93A6',duoi=0,yt=-.3);nguoi_t(.62,-1.85,.7,CAM_t,.35,'vui',-4,tt=[(-.34,1.4),(-.7,1.2),(-1.0,1.0)],ao='#E9B24A',duoi=0,yt=-.3,them=balo_t)
def bringup_t():
    # nuôi con lớn dần: bế, dắt đi, đến lúc cao gần bằng mẹ
    for i,x in enumerate((-.62,.62)):muiten_t([(x-.17,.95),(x+.17,.95)],.06,.3,'#F0923A')
    nguoi_t(-1.25,-1.5,.72,CAM_t,.4,'camon',0,ao='#C9402E',duoi=0,yt=-.62,them=no_t,**OM_t);dau_t(-1.25,-.62,.24,CAM_t,.12,'ngu');O(kin(ell(-1.25,-.92,.3,.22,26)),.14,'#CFE6E0',t=.1)
    nguoi_t(-.18,-1.5,.72,CAM_t,.4,'cuoi',0,ao='#C9402E',duoi=0,tp=nam_t(1,.75,.75),them=no_t);nguoi_t(.42,-1.5,.38,CAM_t,.25,'cuoi',0,ao='#5B93A6',duoi=0)
    nguoi_t(1.02,-1.5,.66,CAM_t,.45,'cuoi',0,ao='#C9402E',duoi=0,them=no_t);nguoi_t(1.55,-1.6,.6,CAM_t,.2,'vui',0,ao='#5B93A6',duoi=0,them=mutn_t)
    O(tay(-1.88,-1.72,1.88,-1.55,.03),.6,'#A9CF86',t=.05)
def dom_t(ve):
    ve([ell(-.4,2.12,.36,.36,30)],-.36,'#33475F',t=.02);ve([ell(.2,1.45,.05,.05,10)],-.44,'#33475F',t=.02);no_t(ve)
def takeafter_t():
    # con giống mẹ như đúc: cùng vệt lông quanh mắt, cùng nơ, cùng dáng
    for x,s in((-.75,1.12),(1.05,.68)):nguoi_t(x,-1.85,s,KEM_t,.2,'cuoi',0,tt=[(-.34,1.42),(-.72,1.55),(-.74,2.0)],tp=[(.34,1.4),(.62,1.1),(.36,.9)],ao='#5B93A6',duoi=1,yt=-.35,them=dom_t)
    muiten_t([(.1,1.0),(.6,1.05),(1.0,.45)],.07,.1,'#F0923A');O(tay(.95,1.05,1.75,1.7,.05),.3,'#FFFFFF',t=.05);[O(hop(1.1,b-.05,1.6,b+.05,.02),.24,'#3F8069',t=.03) for b in(1.27,1.49)]
def nuclearfamily_t():
    # chỉ bố mẹ và hai con trong một mái nhà
    O([(-1.85,.65),(1.85,.65),(0,1.8)],.6,'#C9402E',t=.12);O(tay(-1.6,-1.85,1.6,.7,.03),.65,'#F6E3BC',t=.08);tim_t(0,1.05,.016,.5,'#FBF5E6')
    nguoi_t(-.85,-1.8,.88,CAM_t,.35,'cuoi',3,ao='#33475F',duoi=0,tp=nam_t(1,.7,.8));nguoi_t(.85,-1.8,.84,KEM_t,.35,'cuoi',-3,ao='#C9402E',duoi=0,tt=nam_t(-1,.7,.8),them=no_t)
    nguoi_t(-.28,-1.85,.48,CAM_t,.1,'vui',0,ao='#E9B24A',duoi=0);nguoi_t(.32,-1.85,.42,KEM_t,.05,'vui',0,ao='#5FA585',duoi=0)
def extendedfamily_t():
    # ông bà, bố mẹ, cô chú, con cháu quây quần
    O(tay(-1.75,1.3,1.75,1.85,.05),.7,'#A93226',t=.1);[O(ell(x,1.2,.16,.14,20),.5,'#D8281C',t=.1) for x in(-1.4,1.4)]
    for x,m,t,c in((-1.35,DEN_t,None,'#5B93A6'),(-.68,CAM_t,no_t,'#C9402E'),(.68,KEM_t,no_t,'#3F8069'),(1.35,DEN_t,None,'#E9B24A')):nguoi_t(x,-.72,.66,m,.6,'cuoi',0,ao=c,duoi=0,them=t)
    for x,t in((-.4,kinh_t),(.4,no_t)):nguoi_t(x,-1.4,.6,BAC_t,.3,'cuoi',0,ao='#8E4A34' if x<0 else '#6E5A8A',duoi=0,them=t)
    for i,(x,m,c) in enumerate(((-1.55,CAM_t,'#E9B24A'),(-1.05,KEM_t,'#5B93A6'),(1.05,DEN_t,'#5FA585'),(1.55,KEM_t,'#F0923A'))):nguoi_t(x,-1.86,.46,m,.05-.02*i,'vui',0,ao=c,duoi=0)
def divorced_t():
    # nhà bị xé đôi, bố một bên mẹ một bên, con đứng giữa, nhẫn rời nhau
    for q in(-1,1):nhom_t(lambda:(O([(0,-.6),(q*.75,-.6),(q*.75,.25),(0,.25),(.1,.0),(-.08,-.2),(.08,-.4)],0,'#F6E3BC',t=.08),O([(0,.2),(q*.95,.2),(0,.95),(.1,.6)],-.05,'#C9402E',t=.08)),q*.32,.95,.95,.5,q*8)
    nguoi_t(-1.2,-1.85,.94,CAM_t,.25,'doi',-5,ao='#5B93A6',duoi=0,yt=-.3,quay=-1,**OM_t);nguoi_t(1.2,-1.85,.9,KEM_t,.25,'liec',5,ao='#C9402E',duoi=0,yt=-.3,quay=1,them=no_t,**OM_t)
    nguoi_t(0,-1.85,.52,CAM_t,.1,'buon',0,ao='#E9B24A',duoi=0);[O([ell(q*.22,-.12,.15,.15,22),ell(q*.22,-.12,.1,.1,20)],.2,'#E9B24A',t=.05) for q in(-1,1)];O(chi_t([(.04,.1),(-.05,-.05),(.05,-.18),(-.04,-.34)],.022,0),.15,'#D8281C',t=.03)
def engaged_t():
    # đôi đã đính hôn: khoe nhẫn trên tay, nghĩ tới đám cưới sắp tới
    nguoi_t(-.72,-1.85,1.0,CAM_t,.35,'vui',6,ao='#33475F',duoi=0,tt=[(-.34,1.4),(-.62,1.1),(-.5,.8)],tp=[(.34,1.35),(.7,1.1),(1.1,1.05)]);nguoi_t(.5,-1.85,.94,KEM_t,.2,'vui',-6,ao='#F08CA0',duoi=0,them=no_t,tt=[(-.34,1.4),(-.6,1.1),(-.45,.85)],tp=[(.34,1.42),(.8,1.35),(1.15,1.55)],yt=-.4)
    O([ell(1.6,-.33,.1,.12,20),ell(1.6,-.33,.065,.085,18)],-.4,'#E9B24A',t=.08);O([(1.53,-.2),(1.67,-.2),(1.72,-.12),(1.65,-.04),(1.55,-.04),(1.48,-.12)],-.42,'#8FE0F0',t=.07);[O(chi_t([(1.6+.25*math.cos(a),-.12+.25*math.sin(a)),(1.6+.38*math.cos(a),-.12+.38*math.sin(a))],.022,0),-.3,'#F0B840',t=.02) for a in(.35,1.1,1.9)]
    nghi_t([(-.1,.55,.07),(-.02,.7,.1)],.15,1.28,.5,1.25,.5);dau_t(-.28,1.22,.3,CAM_t,.35,'cuoi');dau_t(.42,1.22,.3,KEM_t,.35,'cuoi');O([(.12,1.4),(.42,1.62),(.72,1.4),(.86,1.0),(.7,1.05),(.62,1.4),(.22,1.4),(.14,1.05),(-.0,1.0)],.2,'#FFFFFF',t=.03);O(tay(-.42,1.42,-.14,1.68,.02),.1,'#23304A',t=.05);O(hop(-.52,1.38,-.04,1.45,.02),.08,'#23304A',t=.06);tim_t(.07,1.3,.008,.2);g=lich_t(-1.3,1.35,.36,.38,.5,3,2);a,b=g(2,1);tim_t(a,b,.008,.4)
def trust_t():
    # nhắm mắt ngả người ra sau, biết chắc bạn sẽ đỡ
    nguoi_t(1.0,-1.85,1.05,DEN_t,.35,'cuoi',-3,tt=[(-.34,1.35),(-.75,.95),(-1.05,.75)],tp=[(.34,1.35),(.3,.95),(-.6,.6)],ct=[(-.2,.8),(-.4,.45),(-.42,.14)],cp=[(.2,.8),(.42,.45),(.5,.14)],ao='#5B93A6',duoi=0,yt=-.55)
    nguoi_t(-1.15,-1.72,1.0,CAM_t,.05,'camon',0,them=lambda ve:(ve([hop(-.74,1.92,.74,2.34,.05)],-.52,'#33475F',t=.04),ve([[(.6,2.2),(1.0,2.45),(.98,2.15)]],-.4,'#33475F',t=.03)),tt=[(-.34,1.42),(-.8,1.6),(-1.15,1.5)],tp=[(.34,1.42),(.8,1.6),(1.15,1.5)],ao='#C9402E',duoi=0,yt=-.3,nga=38)
    muiten_t([(-1.05,1.1),(-.45,1.45),(.2,1.25)],.07,.3,'#F0923A')
def arguewith_t():
    # hai chị em chống nạnh quát nhau, bong bóng sấm sét
    for q,m,c,t in((-1,CAM_t,'#C9402E',None),(1,DEN_t,'#5B93A6',no_t)):
        nguoi_t(q*1.0,-1.85,1.08,m,.3,'khocn' if q>0 else 'gian',-q*5,tt=[(-.34,1.4),(-.72,1.2),(-.85,1.55)] if q>0 else [(-.34,1.4),(-.72,1.1),(-.35,.85)],tp=[(.34,1.4),(.72,1.1),(.35,.85)] if q>0 else [(.34,1.4),(.72,1.2),(.85,1.55)],ao=c,duoi=0,yt=-.35,them=t)
        noi_t(q*.72,1.45,.62,.36,.45+.05*q,(q*.75,.85));set_t(q*.95,1.45,.45,8,.35,'#D8281C');O([(q*.5+(.2 if i%2 else .09)*math.cos(i*.628),1.45+(.2 if i%2 else .09)*math.sin(i*.628)) for i in range(10)],.35,'#2C2A39',t=.03)
def makeup_t():
    # hôm trước quay lưng giận nhau, hôm sau ôm nhau
    khung_t(-1.12,.0,.74,1.05,.5,'#6E7890','#C9D0DA');nguoi_t(-1.42,-.88,.5,CAM_t,.3,'doi',0,ao='#C9402E',duoi=0,quay=-1,**OM_t);nguoi_t(-.82,-.88,.5,DEN_t,.3,'liec',0,ao='#5B93A6',duoi=0,quay=1,**OM_t);may_t(-1.12,.75,.24,.3,'#5C5160')
    muiten_t([(-.32,.0),(.02,.0)],.08,.3,'#F0923A')
    O(ell(1.02,-.1,.9,1.35,50),.6,'#FFE9A0',t=.05);nguoi_t(.72,-1.3,.8,CAM_t,.3,'camon',9,tp=[(.34,1.35),(.7,1.15),(.95,1.2)],ao='#C9402E',duoi=0,yt=-.5);nguoi_t(1.38,-1.3,.8,DEN_t,.35,'camon',-9,tt=[(-.34,1.3),(-.7,1.0),(-.95,.95)],ao='#5B93A6',duoi=0,yt=-.6);tim_t(1.05,1.25,.017,.2)
def generationgap_t():
    # ông và cháu đứng hai bên khe vực, bên đài cổ bên điện thoại
    for q in(-1,1):O([(q*1.88,-1.88),(q*1.88,-.75),(q*.38,-.75),(q*.52,-1.1),(q*.34,-1.4),(q*.55,-1.88)],.3,'#8A5A2C',t=.2);O([(q*1.88,-.62),(q*1.88,-.8),(q*.36,-.8),(q*.36,-.62)],.25,'#6FAE5E',t=.24)
    nguoi_t(-1.1,-.65,.72,BAC_t,.2,'hoi',0,ao='#8E4A34',duoi=0,them=kinh_t);O(chi_t([(-.55,-.62),(-.55,.1),(-.62,.18),(-.72,.12)],.035,0),.0,'#5A2A20',t=.05)
    nguoi_t(1.1,-.65,.58,CAM_t,.2,'chan',0,ao='#E9B24A',duoi=0,them=lambda ve:(ve([ribbon(arc(0,2.3,.8,.75,0,180,24),.06)],-.3,'#D8281C',t=.06),[ve([ell(q*.8,2.2,.14,.24,18)],-.35,'#D8281C',t=.12) for q in(-1,1)]))
    noi_t(-1.05,1.55,.62,.28,.4,(-1.05,1.0));O(tay(-1.4,1.38,-.7,1.72,.04),.33,'#B4764C',t=.05);O(ell(-1.22,1.55,.11,.11,18),.28,'#33475F',t=.03);[O(ribbon([(-1.02,1.47+.08*i),(-.78,1.47+.08*i)],.014),.28,'#33475F',t=.02) for i in range(3)]
    noi_t(1.05,1.5,.62,.33,.4,(1.05,.85));dienthoai_t(1.05,1.5,.45,.33);hoi_t(0,.1,.42,.2);
def childhood_t():
    # người lớn nhớ lại hồi bé: thả diều, gấu bông, xích đu
    nghi_t([(-.95,-.35,.09),(-.78,-.15,.13)],.12,.85,.5,1.62,.92)
    nguoi_t(.1,.18,.42,CAM_t,.35,'vui',0,tp=[(.34,1.42),(.72,1.6),(.85,2.0)],ao='#E9B24A',duoi=0);O([(1.0,1.5),(1.25,1.22),(1.0,.8),(.75,1.22)],.35,'#D8281C',t=.04);day_t([(.46,1.0),(.75,1.2),(1.0,1.22)],.3,.012);O(chi_t([(1.0,.8),(1.08,.62),(.98,.5)],.02),.35,'#F0B840',t=.03)
    [O(ell(-.75+a,.55+b,r,r,22),.4-.01*i,'#B4764C',t=.08) for i,(a,b,r) in enumerate(((0,-.12,.2),(0,.17,.16),(-.13,.3,.07),(.13,.3,.07)))];[O(ell(-.75+q*.05,.75,.018,.02,8),.28,'#2C2A39',t=.02) for q in(-1,1)];O(ell(1.35,.45,.17,.17,20),.4,'#5B93A6',t=.08)
    nguoi_t(-1.2,-1.88,.66,CAM_t,.1,'camon',4,ao='#33475F',duoi=0,tp=[(.34,1.4),(.6,1.2),(.3,1.5)],yt=-.4);caravat_t(-1.2,-1.88,.66,.06);O(tay(-.2,-1.85,1.6,-.55,.05),.3,'#8A5A2C',t=.08);O(tay(-.1,-1.75,.65,-.65,.02),.22,'#FBF5E6',t=.03);O(tay(.75,-1.75,1.5,-.65,.02),.22,'#FBF5E6',t=.03);anh_t(.28,-1.0,.75,.15,-4,0);anh_t(1.12,-1.15,.85,.15,5,0);tim_t(.28,-1.48,.01,.15)
def closeto_t():
    # người ngồi xa cách thì mờ xám; hai bà cháu thì ngồi sát, ôm nhau
    khung_t(0,1.12,1.85,.68,.6,'#8E98AD','#E4E6EA');O(tay(-1.6,.6,1.6,.78,.03),.5,'#A9A499',t=.12);nguoi_t(-1.3,.7,.34,BAC_t,.4,'chan',0,ao='#8E98AD',duoi=0);nguoi_t(1.3,.7,.34,DEN_t,.4,'chan',0,ao='#8E98AD',duoi=0);muiten_t([(.2,1.15),(-.75,1.15)],.05,.45,'#8E98AD');muiten_t([(-.2,1.15),(.75,1.15)],.05,.44,'#8E98AD')
    O(tay(-1.45,-1.6,1.45,-.35,.25),.6,'#C9785A',t=.2);O(tay(-1.5,-1.8,1.5,-1.3,.12),.3,'#A85A40',t=.24)
    nguoi_t(-.38,-1.75,.85,BAC_t,.2,'camon',10,ao='#6E5A8A',duoi=0,them=kinh_t,yt=-.35,tp=[(.34,1.35),(.85,1.2),(1.25,.95)]);nguoi_t(.42,-1.75,.76,CAM_t,.1,'camon',-14,ao='#E9B24A',duoi=0,yt=-.4,tt=[(-.34,1.35),(-.65,1.05),(-.45,.85)])
    muiten_t([(-1.72,-.95),(-1.18,-.95)],.06,-.2,'#D8281C');muiten_t([(1.72,-.95),(1.18,-.95)],.06,-.2,'#D8281C');tim_t(1.15,.05,.016,.1)
def lookupto_t():
    # em nhỏ ngước nhìn anh trên bục huy chương, mắt lấp lánh
    O(tay(-.1,-1.85,1.5,-1.1,.04),.4,'#E9B24A',t=.2);nguoi_t(.7,-1.12,.98,CAM_t,.3,'cuoi',0,ao='#33475F',duoi=0,tt=[(-.34,1.4),(-.7,1.15),(-.35,.85)],tp=[(.34,1.42),(.75,1.55),(.72,2.0)]);O([(.55,.25),(.62,.27),(.7,-.05),(.78,.27),(.85,.25),(.73,-.2),(.67,-.2)],.0,'#D8281C',t=.03);O(ell(.7,-.25,.16,.16,22),-.05,'#F0B840',t=.05)
    nguoi_t(-1.1,-1.85,.7,CAM_t,.1,'hoi',14,ao='#E9B24A',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.45,1.1),(-.06,1.18)],tp=[(.34,1.4),(.45,1.1),(.08,1.14)])
    muiten_t([(-.72,.05),(-.2,.85)],.06,.2,'#F0923A');tim_t(-1.35,.65,.013,.2);sao_t(-1.0,1.05,.16,.2,'#F0B840');sao_t(-.5,1.35,.12,.2,'#F0B840');sao_t(1.6,1.3,.14,.2,'#F0B840')
def incommon_t():
    # hai vòng giao nhau: phần chung là những thứ cả hai cùng thích
    from shapely.geometry import Polygon
    A,B=Polygon(ell(-.62,.45,1.2,1.2,60)),Polygon(ell(.62,.45,1.2,1.2,60))
    O(ell(-.62,.45,1.2,1.2,60),.6,'#F6C89A',t=.04);O(ell(.62,.45,1.2,1.2,60),.55,'#A9CFE0',t=.04);O(list(A.intersection(B).exterior.coords)[:-1],.49,'#BFDDA0',t=.04)
    ca_t(0,1.0,.3,.4,'#F0923A');O(ell(0,.45,.2,.2,24),.4,'#D8281C',t=.08);nhom_t(lambda:sach_t(0,0,.42,0),0,-.05,1,.4);ao_t(-1.3,.55,.4,.45,'#C9402E',0);cay_t(1.3,.5,.6,.45)
    nguoi_t(-.95,-1.88,.62,CAM_t,.1,'vui',0,ao='#E9B24A',duoi=0,tp=[(.34,1.42),(.75,1.6),(.98,2.0)]);nguoi_t(.95,-1.88,.62,DEN_t,.1,'vui',0,ao='#5B93A6',duoi=0,tt=[(-.34,1.42),(-.75,1.6),(-.98,2.0)])
def strict_t():
    # bố nghiêm mặt chỉ tay, con đứng nghiêm; kẹo, trò chơi, tivi đều bị cấm
    nguoi_t(-.75,-1.85,1.25,DEN_t,.2,'gian',0,ao=VEST_t,duoi=0,yt=-.35,tt=[(-.34,1.4),(-.72,1.1),(-.35,.85)],tp=[(.34,1.42),(.72,1.35),(.98,1.5)]);caravat_t(-.75,-1.85,1.25,.15)
    nguoi_t(1.05,-1.85,.66,CAM_t,.1,'buon',0,ao='#E9B24A',duoi=0,tt=[(-.34,1.4),(-.42,1.05),(-.4,.75)],tp=[(.34,1.4),(.42,1.05),(.4,.75)])
    for i,x in enumerate((.45,1.05,1.62)):
        O([ell(x,1.3-.1*(i%2),.27,.27,30),ell(x,1.3-.1*(i%2),.21,.21,28)],.2,'#D8281C',t=.05);O(ell(x,1.3-.1*(i%2),.22,.22,28),.3,'#FFFFFF',t=.03);O(chi_t([(x-.17,1.47-.1*(i%2)),(x+.17,1.13-.1*(i%2))],.03,0),.12,'#D8281C',t=.03)
    O(ell(.45,1.3,.09,.09,16),.25,'#F08CA0',t=.04);[O([(.45+q*.07,1.3),(.45+q*.18,1.37),(.45+q*.18,1.23)],.25,'#F08CA0',t=.04) for q in(-1,1)];dienthoai_t(1.05,1.2,.28,.25);O(tay(1.48,1.24,1.76,1.42,.02),.25,'#33475F',t=.04);day_t([(1.55,1.2),(1.7,1.2)],.25,.02,'#33475F')
def support_t():
    # cả nhà ở phía sau đẩy và cổ vũ con leo dốc
    O([(-1.88,-1.88),(1.88,-1.88),(1.88,.1)],.5,'#8FBF6A',t=.1);O(chi_t([(1.6,-.1),(1.6,.95)],.03,0),.4,'#7A3D2C',t=.04);O([(1.6,.95),(1.6,.55),(1.05,.75)],.4,'#D8281C',t=.03)
    nguoi_t(.55,-.85,.72,CAM_t,.2,'vui',6,ao='#E9B24A',duoi=0,nga=6,tp=[(.34,1.42),(.75,1.4),(1.0,1.7)],ct=[(-.2,.8),(-.35,.45),(-.4,.12)],cp=[(.2,.8),(.5,.7),(.52,.35)])
    nguoi_t(-.35,-1.45,.82,CAM_t,.3,'cuoi',6,ao='#33475F',duoi=0,nga=10,tt=[(-.34,1.4),(.2,1.15),(.75,1.15)],tp=[(.34,1.4),(.6,1.3),(.82,1.35)]);nguoi_t(-1.15,-1.8,.82,KEM_t,.15,'cuoi',6,ao='#C9402E',duoi=0,nga=8,them=no_t,tt=[(-.34,1.4),(.2,1.2),(.72,1.35)],tp=[(.34,1.4),(.6,1.3),(.85,1.5)])
    tim_t(-.9,1.2,.018,.2);tim_t(-.3,1.45,.012,.2)
def breakup_t():
    # đôi yêu nhau chia tay: tim vỡ ở giữa, mỗi người đi một ngả
    for q in(-1,1):O([(q*abs(.045*16*math.sin(a)**3)+q*.09,.9+.045*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in [i/30*math.pi for i in range(1,30)]]+[(q*.09+.12,.35),(q*.09-.1,.7),(q*.09+.12,1.0)],.4,'#D8281C',t=.08)
    nguoi_t(-1.0,-1.85,.95,CAM_t,.2,'buon',-8,ao='#5B93A6',duoi=0,quay=-1,ct=[(-.2,.8),(-.45,.48),(-.55,.16)]);nguoi_t(1.0,-1.85,.95,KEM_t,.2,'buon',8,ao='#F08CA0',duoi=0,quay=1,them=no_t,cp=[(.2,.8),(.45,.48),(.55,.16)]);giot_t(-1.5,-.35,.07,-.4);giot_t(1.5,-.35,.07,-.4)
    muiten_t([(-.12,-1.5),(-.42,-1.5)],.05,.0,'#6E7890');muiten_t([(.12,-1.5),(.42,-1.5)],.05,.0,'#6E7890')
def keepintouch_t():
    # hai bạn ở hai thành phố xa nhau vẫn gọi điện, nhắn tin, gửi thư
    for q,c in((-1,'#5B7390'),(1,'#C9785A')):O(tay(q*1.2-.62,-1.85,q*1.2+.62,.1,.05),.6,'#CFE6E0' if q<0 else '#F6E3BC',t=.06);[O(tay(q*1.2+a-.13,-1.85,q*1.2+a+.13,b,.02),.55,c,t=.05) for a,b in((-.42,-.3),(.42,-.55))]
    nguoi_t(-1.2,-1.88,.72,CAM_t,.2,'vui',5,ao='#E9B24A',duoi=0,tp=[(.34,1.4),(.68,1.4),(.62,1.8)],yt=-.45);dienthoai_t(-.72,-.5,.4,-.2);nguoi_t(1.2,-1.88,.72,DEN_t,.2,'vui',-5,ao='#C9402E',duoi=0,tt=[(-.34,1.4),(-.68,1.4),(-.62,1.8)],yt=-.45);dienthoai_t(.72,-.5,.4,-.2)
    muiten_t([(-1.0,.55),(0,1.25),(1.0,.62)],.05,.4,'#F0923A');muiten_t([(.8,.3),(0,.62),(-.75,.28)],.05,.4,'#3F8069');phongbi_t(0,1.4,.6,.2,-6);noi_t(0,.5,.3,.2,.2,(.2,.18));tim_t(0,.5,.008,.12)
# ---------- chủ đề Thể thao ----------
def bong_t(x,z,r,y):
    """quả bóng đá"""
    O(ell(x,z,r,r,36),y,'#FFFFFF',t=.12);O([(x+r*.34*math.sin(i*1.2566),z+r*.34*math.cos(i*1.2566)) for i in range(5)],y-.1,'#2C2A39',t=.02)
    for i in range(5):a=i*1.2566;O([(x+r*.92*math.sin(a-.24),z+r*.92*math.cos(a-.24)),(x+r*.66*math.sin(a),z+r*.66*math.cos(a)),(x+r*.92*math.sin(a+.24),z+r*.92*math.cos(a+.24))],y-.1,'#2C2A39',t=.02);O(chi_t([(x+r*.34*math.sin(a),z+r*.34*math.cos(a)),(x+r*.66*math.sin(a),z+r*.66*math.cos(a))],r*.035,0),y-.09,'#2C2A39',t=.014)
def cup_t(x,z,s,y):nhom_t(lambda:([O([ell(q*.42,.3,.24,.26,22),ell(q*.42,.3,.15,.17,20)],.04,'#E09A20',t=.06) for q in(-1,1)],O(kin(bez((-.45,.65),((-.45,.05),(-.25,-.1),(-.1,-.2)),(-.08,-.45),(.08,-.45),(.1,-.2),((.25,-.1),(.45,.05),(.45,.65)))),0,'#F0B840',t=.12),O(ell(0,.65,.45,.08,26),-.05,'#C98A1C',t=.05),O(tay(-.3,-.68,.3,-.44,.04),0,'#7A3D2C',t=.14),sao_t(0,.28,.2,-.12,'#FFFFFF')),x,z,s,y)
def san_t(z,y=.6,h=None):O(tay(-1.88,-1.88,1.88,z,.05),y,'#7FB069',t=.06)
def goal_t(x,z,s,y):nhom_t(lambda:([O(ribbon([(-.8+.2*i,0),(-.8+.2*i,1.1)],.01),.05,'#FFFFFF',t=.014) for i in range(1,8)],[O(ribbon([(-.8,.18*i),(.8,.18*i)],.01),.06,'#FFFFFF',t=.014) for i in range(1,6)],O(chi_t([(-.8,0),(-.8,1.1),(.8,1.1),(.8,0)],.05,0),0,'#FFFFFF',t=.07)),x,z,s,y)
def coi_t(x,z,s,y):nhom_t(lambda:(O(ell(.1,0,.22,.22,24),0,'#F0B840',t=.12),O(hop(-.38,.02,.1,.22,.03),0,'#F0B840',t=.12),O(ell(.1,0,.09,.09,14),-.08,'#7A3D2C',t=.03)),x,z,s,y)
def match_t():
    # hai đội tranh bóng trên sân, bảng tỉ số bằng cờ hai màu
    san_t(-.1);O([ell(0,-1.0,.75,.45,40),ell(0,-1.0,.69,.4,40)],.54,'#FFFFFF',t=.02);O(ribbon([(0,-1.86),(0,-.12)],.025),.53,'#FFFFFF',t=.02);goal_t(-1.45,-.1,.5,.45);goal_t(1.45,-.1,.5,.45)
    O(tay(-1.0,1.1,1.0,1.8,.06),.5,'#23304A',t=.1);[O([(q*.6-.25,1.68),(q*.6+.25,1.68),(q*.6+.25,1.4),(q*.6,1.2),(q*.6-.25,1.4)],.4,'#D8281C' if q<0 else '#5B93A6',t=.04) for q in(-1,1)];[O(ell(0,b,.06,.06,12),.4,'#F0B840',t=.03) for b in(1.35,1.57)]
    for x,z,s,m,c,y in((-1.1,-.95,.5,KEM_t,'#D8281C',.35),(1.1,-.95,.5,CAM_t,'#5B93A6',.35)):nguoi_t(x,z,s,m,y,'cuoi',0,ao=c,duoi=0)
    nguoi_t(-.72,-1.82,.78,CAM_t,.1,'daT',6,ao='#D8281C',duoi=0,cp=[(.2,.8),(.5,.55),(.72,.28)]);nguoi_t(.78,-1.82,.78,DEN_t,.15,'daT',-6,ao='#5B93A6',duoi=0,ct=[(-.2,.8),(-.5,.55),(-.72,.3)]);bong_t(.02,-1.55,.2,-.15)
def opponent_t():
    # võ đài: mình bé nhỏ, mũi tên chỉ đối thủ to lớn bên kia
    O(tay(-1.88,-1.88,1.88,-1.4,.03),.6,'#CFE6E0',t=.1);[O(chi_t([(-1.8,b),(1.8,b)],.035,0),.55,['#D8281C','#FFFFFF'][i%2],t=.04) for i,b in enumerate((-.9,-.4,.1))];[O(hop(q*1.8-.07,-1.5,q*1.8+.07,.3,.02),.5,'#33475F',t=.1) for q in(-1,1)]
    g=lambda x,z,r,y,c:O(ell(x,z,r,r*.95,24),y,c,t=.14)
    nguoi_t(-1.15,-1.7,.68,CAM_t,.2,'lo',4,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.6,1.1),(-.2,1.35)],tp=[(.34,1.4),(.66,1.2),(.5,1.55)]);g(-1.28,-.78,.16,-.15,'#5B93A6');g(-.8,-.66,.16,-.15,'#5B93A6')
    nguoi_t(.72,-1.7,1.15,DEN_t,.25,'gian',-4,ao='#C9402E',duoi=0,tt=[(-.34,1.4),(-.72,1.2),(-.52,1.6)],tp=[(.34,1.4),(.68,1.1),(.25,1.35)],bung=1.2);g(.1,.12,.25,-.3,'#D8281C');g(1.02,-.15,.25,-.35,'#D8281C')
    muiten_t([(.72,1.88),(.72,1.42)],.11,-.1,'#F0923A')
def draw_t():
    # hai đội điểm bằng nhau: mỗi bên hai quả bóng, bắt tay
    for q,c in((-1,'#D8281C'),(1,'#5B93A6')):O(tay(q*.95-.85,.72,q*.95+.85,1.75,.06),.5,c,t=.08);[bong_t(q*.95+a,1.23,.27,.4) for a in(-.38,.38)]
    O(ell(0,1.23,.3,.3,28),.25,'#FFFFFF',t=.05);[O(hop(-.16,1.23+b-.04,.16,1.23+b+.04,.01),.18,'#23304A',t=.03) for b in(-.08,.08)]
    nguoi_t(-.85,-1.85,.86,CAM_t,.2,'chan',0,ao='#D8281C',duoi=0,tp=nam_t(1,.92,1.0));nguoi_t(.85,-1.85,.86,DEN_t,.25,'chan',0,ao='#5B93A6',duoi=0,tt=nam_t(-1,.92,1.0))
def referee_t():
    # áo sọc, thổi còi, giơ thẻ
    san_t(-1.3);nguoi_t(0,-1.8,1.2,DEN_t,.2,'soc',0,ao='#FFFFFF',duoi=0,tt=[(-.34,1.42),(-.75,1.45),(-.42,1.7)],tp=[(.34,1.42),(.78,1.65),(.82,2.2)],yt=-.4)
    from shapely.geometry import Polygon
    A=Polygon([(-.55,-1.05),(-.6,-.6),(-.35,.18),(.35,.18),(.6,-.6),(.55,-1.05)]).intersection(Polygon([(1.2*u,-1.8+1.2*v) for u,v in kin(bez((-.32,1.66),((-.53,1.3),(-.6,.75),(-.34,.6)),(.34,.6),((.6,.75),(.53,1.3),(.32,1.66))))]).buffer(0))
    for x in(-.45,-.15,.15,.45):
        g=A.intersection(Polygon(hop(x-.07,-1.3,x+.07,.4,.01)))
        for h in getattr(g,'geoms',[g]):O(list(h.exterior.coords)[:-1],.07,'#23222E',t=.02)
    coi_t(-.28,.2,.6,-.5);O(tay(.82,.82,1.22,1.42,.03),-.35,'#D8281C',t=.05);[O(ribbon(arc(-.75,.3,.2+.14*i,.2+.14*i,140,215,10),.02),.0,'#F0923A',t=.02) for i in(1,2)];bong_t(1.25,-1.55,.27,.1)
def coach_t():
    # huấn luyện viên đội mũ, cầm bảng chiến thuật, hò hét chỉ đạo từ ngoài sân
    san_t(-1.2);nguoi_t(-.7,-1.8,1.15,DEN_t,.2,'hat',4,ao='#D8281C',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.62,1.05),(-.4,.95)],tp=[(.34,1.42),(.78,1.45),(1.12,1.65)],them=lambda ve:(ve([kin(arc(0,2.44,.68,.55,0,180,26))],-.42,'#5B93A6',t=.06),ve([hop(-.2,2.38,.95,2.5,.05)],-.48,'#33475F',t=.05)));coi_t(-.68,-.52,.42,-.35);day_t([(-.95,.15),(-.75,-.4),(-.5,.15)],-.25,.018,'#33475F')
    O(tay(-1.75,-1.05,-.95,-.25,.03),-.35,'#2F5E4E',t=.05);[O(ell(a,b,.05,.05,10),-.42,'#FFFFFF',t=.02) for a,b in((-1.6,-.45),(-1.55,-.85),(-1.1,-.9))];muiten_t([(-1.45,-.8),(-1.3,-.5),(-1.1,-.45)],.025,-.42,'#F0B840')
    for i,(x,z,m) in enumerate(((.75,-1.55,CAM_t),(1.4,-1.35,KEM_t))):nguoi_t(x,z,.6,m,.3+.1*i,'cuoi',6,ao='#5B93A6',duoi=0,nga=8,ct=[(-.2,.8),(-.5,.6),(-.75,.6)],cp=[(.2,.8),(.45,.5),(.4,.14)],tt=[(-.34,1.4),(-.65,1.2),(-.5,.9)],tp=[(.34,1.4),(.6,1.1),(.8,1.35)])
    bong_t(1.7,-1.7,.16,.1);[O(chi_t([(.62+.0*i,1.0-.22*i),(1.05,1.12-.26*i)],.035,0),.1,'#F0923A',t=.03) for i in range(3)]
def warmup_t():
    # khởi động trước khi chạy: hai mèo giãn cơ, đường chạy và vạch xuất phát chờ sẵn
    for i in range(4):O(hop(-1.88,-1.85+.2*i,1.88,-1.68+.2*i,.01),.6,'#C9603C' if i%2 else '#D8764C',t=.05)
    nguoi_t(-.9,-1.65,1.0,CAM_t,.2,'cuoi',-14,ao='#5B93A6',duoi=0,nga=-6,tt=[(-.34,1.4),(-.72,1.1),(-.4,.85)],tp=[(.34,1.42),(.55,2.1),(-.1,2.95)],ct=[(-.2,.8),(-.45,.45),(-.5,.14)],cp=[(.2,.8),(.5,.45),(.62,.14)],yt=-.5)
    nguoi_t(.95,-1.65,1.0,DEN_t,.25,'cuoi',0,ao='#C9402E',duoi=0,ct=[(-.2,.8),(-.75,.6),(-.7,.14)],cp=[(.2,.8),(.6,.45),(.85,.14)],tt=[(-.34,1.42),(-.75,1.42),(-.95,1.2)],tp=[(.34,1.42),(.7,1.42),(.8,1.2)])
    O(ribbon(arc(-.9,.2,1.05,1.3,70,115,14),.03),.4,'#F0923A',t=.03);dongho_t(.15,1.4,.3,.4,60,0,(0,60,'#F0923A'),'#33475F');[lua_t(x,1.05,.4,.4) for x in(1.5,)]
def ta_t(x,z,s,y,a=0):nhom_t(lambda:(O(hop(-.5,-.04,.5,.04,.02),0,'#8E98AD',t=.05),[O(hop(q*.42-.09,-.24,q*.42+.09,.24,.03),-.02,'#33475F',t=.12) for q in(-1,1)],[O(hop(q*.58-.06,-.17,q*.58+.06,.17,.03),-.01,'#C9402E',t=.1) for q in(-1,1)]),x,z,s,y,a)
def teamwork_t():
    # cả đội xếp thang người cùng đưa bóng lên rổ
    for i,(x,z,m,c,y) in enumerate(((-1.0,-1.85,CAM_t,'#C9402E',.3),(0,-1.85,DEN_t,'#C9402E',.35),(1.0,-1.85,KEM_t,'#C9402E',.3))):nguoi_t(x,z,.58,m,y,'cuoi',0,ao=c,duoi=0,tt=[(-.34,1.42),(-.76,1.75),(-.74,2.7)],tp=[(.34,1.42),(.76,1.75),(.74,2.7)])
    O(ribbon([(-1.5,-.2),(1.5,-.2)],.05),.15,'#D9A865',t=.12);nguoi_t(-.45,-.18,.5,KEM_t,.2,'cuoi',0,ao='#C9402E',duoi=0,tp=[(.34,1.42),(.7,1.6),(.75,2.1)]);nguoi_t(.42,-.18,.5,CAM_t,.2,'vui',0,ao='#C9402E',duoi=0,tt=[(-.34,1.42),(-.7,1.6),(-.75,2.1)],tp=[(.34,1.42),(.75,1.7),(.8,2.3)]);cup_t(.0,1.35,.55,.1)
def beat_t():
    # vật tay: người thắng đè tay người thua xuống bàn
    ban2_t(-1.6,1.6,-1.0,.1);nguoi_t(-.95,-1.8,1.05,CAM_t,.5,'vui',10,ao='#C9402E',duoi=0,yt=-.62,tt=[(-.34,1.42),(-.75,1.6),(-.75,2.1)],tp=[(.34,1.3),(.72,.98),(1.25,1.0)]);nguoi_t(1.1,-1.8,.95,DEN_t,.55,'khocn',14,ao='#5B93A6',duoi=0,yt=-.55,tt=[(-.34,1.3),(-.4,1.0),(-.72,.9)])
    cup_t(-1.45,1.35,.5,.2);[O(chi_t([(.4+.0*a,-.35),(.4+a,-.1)],.025,0),-.3,'#F0B840',t=.03) for a in(-.18,.0,.18)];O(ell(.32,-.78,.21,.19,24),-.3,'#F0B26A',t=.08)
def championship_t():
    # nhánh đấu dẫn tới chiếc cúp, đội vô địch trên bục
    for q in(-1,1):
        for b in(1.55,.95):
            for P in([(q*1.75,b+.17),(q*1.4,b+.17),(q*1.4,b-.17),(q*1.75,b-.17)],):day_t(P,.5,.035,'#33475F')
            day_t([(q*1.4,b),(q*1.0,b)],.48,.035,'#33475F')
        day_t([(q*1.0,1.55),(q*1.0,.95)],.47,.035,'#33475F');day_t([(q*1.0,1.25),(q*.62,1.25)],.46,.035,'#F0923A')
    cup_t(0,1.12,.95,.3)
    for x,h,m,c in((0,-.95,CAM_t,'#D8281C'),(-1.0,-1.3,DEN_t,'#5B93A6'),(1.0,-1.45,KEM_t,'#3F8069')):O(tay(x-.48,-1.88,x+.48,h,.03),.3,'#E9B24A' if x==0 else '#C9CFD8' if x<0 else '#C48F4C',t=.2);nguoi_t(x,h,.42 if x else .45,m,.25,'vui',0,ao=c,duoi=0,tt=[(-.34,1.42),(-.72,1.7),(-.7,2.2)],tp=[(.34,1.42),(.72,1.7),(.7,2.2)])
def spectator_t():
    # khán giả ngồi trên khán đài cổ vũ, mũi tên chỉ một người
    san_t(-1.45);bong_t(1.1,-1.65,.16,.4)
    for j,(z,y) in enumerate(((.55,.6),(-.25,.35),(-1.05,.1))):
        O(tay(-1.88,z-.5,1.88,z-.12,.03),y,'#8E98AD',t=.2)
        for i in range(4+j%2):x=(i-(3+j%2)/2)*.85;m=[CAM_t,DEN_t,KEM_t][(i+j)%3];nguoi_t(x,z-.55,.44,m,y+.06,'vui',0,ao=['#D8281C','#F0B840','#5B93A6'][(i*2+j)%3],duoi=0,tp=[(.34,1.42),(.72,1.7),(.7,2.2)] if i%2 else None)
    O([(-1.55,1.1),(-1.55,1.65),(-1.05,1.38)],.4,'#D8281C',t=.03);day_t([(-1.55,.6),(-1.55,1.68)],.4);O([(1.45,1.1),(1.45,1.65),(.95,1.38)],.4,'#D8281C',t=.03);day_t([(1.45,.6),(1.45,1.68)],.4)
def xedap_t(x,z,s,y,c='#C9402E'):
    def f():
        for q in(-.72,.72):O([ell(q,0,.46,.46,40),ell(q,0,.38,.38,38)],.05,'#2C2A39',t=.06);[O(ribbon([(q-.38*math.cos(a),-.38*math.sin(a)),(q+.38*math.cos(a),.38*math.sin(a))],.008),.05,'#8E98AD',t=.014) for a in(0,.8,1.57,2.36)]
        [O(chi_t(P,.045,0),0-.004*i,c,t=.06) for i,P in enumerate(([(-.72,0),(-.32,.55),(.42,.55),(.02,-.05),(-.72,0)],[(-.32,.55),(.02,-.05)],[(.72,0),(.38,.8)]))];O(chi_t([(.38,.8),(.6,.88)],.04,0),-.05,'#2C2A39',t=.06);O(hop(-.52,.62,-.14,.72,.04),-.05,'#2C2A39',t=.1);O(ell(.02,-.05,.1,.1,16),-.08,'#33475F',t=.04)
    nhom_t(f,x,z,s,y)
def keepfit_t():
    # mèo khỏe khoắn gồng tay, quanh là các cách giữ dáng: đạp xe, chạy, tạ, ăn táo, tim khỏe
    O(ell(0,-.35,1.05,1.45,50),.7,'#CFE6A8',t=.04);nguoi_t(0,-1.8,1.12,CAM_t,.2,'vui',0,ao='#5B93A6',duoi=0,yt=-.35,tt=[(-.34,1.4),(-.85,1.3),(-.72,1.85)],tp=[(.34,1.4),(.85,1.3),(.72,1.85)],them=lambda ve:ve([hop(-.68,2.44,.68,2.62,.04)],-.44,'#D8281C',t=.05));tim_t(0,-.55,.018,-.15);O(chi_t([(-.22,-.55),(-.08,-.55),(-.02,-.42),(.06,-.68),(.12,-.55),(.24,-.55)],.018,0),-.22,'#FFFFFF',t=.02)
    xedap_t(-1.25,1.2,.48,.4);ta_t(1.3,1.25,.7,.4,-18);nhom_t(lambda:giay_t(0,0,.42,0),-1.45,-1.35,1,.2,0);cachua_t(1.45,-1.3,.27,.2);g=lich_t(1.5,.1,.34,.42,.45,3,3);[dau_nhan_t(*g(i,j),.13,.35,1) for i in range(3) for j in range(3)];nhom_t(lambda:(O(ribbon(arc(0,0,.3,.5,180,360,20),.03),0,'#D8281C',t=.04),[O(hop(q*.3-.05,-.02,q*.3+.05,.24,.02),-.02,'#33475F',t=.06) for q in(-1,1)]),-1.5,.1,1,.4)
def leisuretime_t():
    # đồng hồ, việc đã dẹp sang bên; mèo thong thả đọc sách, nghe nhạc, câu cá
    dongho_t(-1.25,1.2,.5,.5,0,120,(120,270,'#8FBF6A'),'#3F8069');O(ell(.0,-.9,1.85,.95,60),.7,'#CFE6A8',t=.05);cayto_t(1.35,-.75,1.55,.55)
    nguoi_t(-.3,-1.65,1.0,CAM_t,.2,'camon',-10,ao='#E9B24A',duoi=0,nga=-12,ct=[(-.2,.8),(.1,.62),(.62,.75)],cp=[(.2,.8),(.55,.45),(1.05,.42)],yt=-.4,**OM_t);sach_t(-.38,-.42,.55,-.35)
    nhom_t(lambda:(O(kin(bez((0,.2),((-.3,.3),(-.35,-.0),(-.25,-.1)),((-.5,-.3),(-.4,-.75),(0,-.75)),((.4,-.75),(.5,-.3),(.25,-.1)),((.35,.0),(.3,.3),(0,.2)))),0,'#C48F4C',t=.12),O(ell(0,-.25,.12,.12,18),-.08,'#3A2A20',t=.03),O(hop(-.05,.1,.05,1.0,.01),-.05,'#5A2A20',t=.06),O(hop(-.1,.95,.1,1.2,.03),-.05,'#5A2A20',t=.07)),1.2,-1.0,.72,.0,14)
    for x,z in((-.35,1.35),(.15,1.55)):O(ell(x,z,.09,.07,14),.4,'#33475F',t=.04);day_t([(x+.08,z),(x+.08,z+.32)],.4,.02,'#33475F')
def hangout_t():
    # nhóm bạn ngồi quán cà phê cười đùa
    O([(-1.6,1.2),(1.6,1.2),(1.35,1.75),(-1.35,1.75)],.5,'#C9402E',t=.12);[O(kin(arc(-1.4+.4*i,1.2,.2,.18,180,360,12)),.45,'#FFFFFF' if i%2 else '#C9402E',t=.1) for i in range(8)]
    for x,m,c,n,y in((-1.2,CAM_t,'#5B93A6',8,.3),(0,KEM_t,'#3F8069',0,.45),(1.2,DEN_t,'#E9B24A',-8,.3)):nguoi_t(x,-1.75 if x else -1.35,.9,m,y,'vui',n,ao=c,duoi=0,tt=[(-.34,1.4),(-.65,1.15),(-.62,.85)] if x<=0 else [(-.34,1.4),(-.62,1.2),(-.72,1.45)])
    O(ell(0,-.95,.85,.22,40),.0,'#B4764C',t=.1);O(hop(-.07,-1.8,.07,-.95,.02),.1,'#7A3D2C',t=.08);O(ell(0,-1.82,.4,.08,24),.1,'#7A3D2C',t=.06)
    for x,c in((-.45,'#FFFFFF'),(.05,'#C9402E'),(.5,'#FFFFFF')):O([(x-.13,-.68),(x+.13,-.68),(x+.1,-.95),(x-.1,-.95)],-.12,c,t=.1);O(ell(x,-.68,.13,.035,16),-.16,'#7A4A2C',t=.02);khoi_t(x,-.6,.3,-.1,.03)
def boardgame_t():
    # bàn cờ có ô đường đi, quân cờ, xúc xắc, bốn mèo chơi quanh bàn
    for x,m,c in((-.95,CAM_t,'#C9402E'),(.95,DEN_t,'#5B93A6')):nguoi_t(x,-.55,.8,m,.6,'vui',-6 if x>0 else 6,ao=c,duoi=0)
    O([(-1.55,.0),(1.55,.0),(1.88,-1.75),(-1.88,-1.75)],.2,'#3F8069',t=.12);N=[(-1.35+.45*i,-.22) for i in range(7)]+[(1.42,-.62),(1.5,-1.02)]+[(1.4-.47*i,-1.45) for i in range(7)]+[(-1.5,-1.02),(-1.42,-.62)]
    for i,(a,b) in enumerate(N):O(hop(a-.19,b-.16,a+.19,b+.16,.03),.1,['#F0B840','#D8281C','#FFFFFF','#5B93A6'][i%4],t=.03)
    for a,b,c in((-.9,-.1,'#D8281C'),(.45,-.1,'#2C2A39'),(1.5,-.85,'#F0923A'),(-.0,-1.3,'#5B93A6')):O([(a-.12,b-.1),(a+.12,b-.1),(a+.05,b+.18),(a-.05,b+.18)],-.02,c,t=.1);O(ell(a,b+.25,.09,.09,16),-.03,c,t=.1)
    for a,b,g in((-.35,-.82,12),(.3,-.78,-18)):nhom_t(lambda:(O(tay(-.19,-.19,.19,.19,.05),0,'#FFFFFF',t=.16),[O(ell(p,q,.035,.035,10),-.11,'#D8281C',t=.02) for p,q in((-.09,.09),(.09,-.09),(0,0),(.09,.09),(-.09,-.09))]),a,b,1,.0,g)
def outdoor_t():
    # mở cửa ra khỏi nhà: núi, cây, lều, nắng
    O(tay(-1.88,-1.7,1.88,1.6,.25),.9,'#CFEAF0',t=.05);mattroi_t(1.15,1.05,.28,.75);O([(-1.6,-.4),(-.6,1.1),(.3,-.4)],.8,'#8E98AD',t=.05);O([(-.86,.7),(-.6,1.1),(-.32,.7),(-.5,.6),(-.65,.72)],.76,'#FFFFFF',t=.03);O([(-.3,-.4),(.55,.65),(1.5,-.4)],.78,'#6E7890',t=.05);O(tay(-1.88,-1.7,1.88,-.3,.05),.7,'#8FBF6A',t=.05);thong_t(1.6,-.75,.8,.55)
    O(tay(-1.88,-1.7,-.95,.1,.02),.45,'#F6E3BC',t=.1);O([(-1.88,.05),(-.8,.05),(-1.1,.55),(-1.88,.55)],.4,'#C9402E',t=.1);O(tay(-1.62,-1.65,-1.12,-.45,.03),.36,'#5A2A20',t=.04);muiten_t([(-1.38,-1.0),(-.62,-1.0)],.09,.0,'#D8281C');xedap_t(1.15,-1.3,.6,.3);nguoi_t(1.05,-1.3,.5,DEN_t,.22,'vui',6,ao='#E9B24A',duoi=0,nga=12,tp=[(.34,1.4),(.6,1.15),(.72,1.0)],cp=[(.2,.8),(.5,.5),(.3,.12)]);nguoi_t(-.05,-1.62,.62,CAM_t,.1,'vui',0,ao='#C9402E',duoi=0,tp=[(.34,1.42),(.72,1.7),(.85,2.1)]);O([(.95,.95),(1.15,.68),(.95,.32),(.75,.68)],.35,'#D8281C',t=.04);day_t([(.48,-.32),(.75,.2),(.95,.5)],.3,.012)
def sweat_t():
    # tập tạ mồ hôi nhễ nhại, khăn trên cổ, vũng nước dưới chân
    nguoi_t(0,-1.7,1.2,CAM_t,.2,'daT',0,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.8,1.55),(-.95,2.1)],tp=[(.34,1.42),(.8,1.55),(.95,2.1)]);O(hop(-1.75,.95,1.75,1.05,.03),-.3,'#8E98AD',t=.06);[O(hop(q*1.5-.12,.5,q*1.5+.12,1.5,.04),-.33,'#33475F',t=.14) for q in(-1,1)];[O(hop(q*1.75-.08,.68,q*1.75+.08,1.32,.04),-.31,'#C9402E',t=.12) for q in(-1,1)]
    for a,b,r in((-.62,.75,.1),(.62,.8,.1),(-.95,.25,.12),(.92,.2,.12),(-.42,.45,.07),(.45,.4,.07),(-.3,-.35,.08),(.25,-.55,.08),(-.8,-.75,.1),(.82,-.8,.1)):giot_t(a,b,r,-.65,'#4FA0CC')
    O(ell(0,-1.75,1.0,.12,40),.1,'#8FC9E0',t=.03)
def record_t():
    # phá kỷ lục: nhảy cao vượt qua mọi vạch cũ, đồng hồ bấm giờ và huy chương lấp lánh
    O(tay(-1.88,-1.88,1.88,-1.6,.03),.6,'#C9603C',t=.06);O(hop(.95,-1.7,1.05,1.75,.02),.5,'#33475F',t=.06);[O(ribbon([(.95,-1.4+.28*i),(1.2,-1.4+.28*i)],.018),.44,'#33475F',t=.02) for i in range(11)]
    for i,(z,c) in enumerate(((-.75,'#8E98AD'),(-.25,'#8E98AD'))):O(ribbon([(-1.75,z),(.95,z)],.025),.45,c,t=.03);dau_t(-1.5,z+.24,.2,[DEN_t,KEM_t][i],.4,'chan')
    O(ribbon([(-1.75,.35),(.95,.35)],.045),.42,'#D8281C',t=.04);nguoi_t(-.25,.3,.52,CAM_t,.2,'vui',0,ao='#F0B840',duoi=0,tt=[(-.34,1.42),(-.75,1.7),(-.72,2.2)],tp=[(.34,1.42),(.75,1.7),(.72,2.2)],ct=[(-.2,.8),(-.5,.6),(-.65,.3)],cp=[(.2,.8),(.5,.6),(.65,.3)])
    muiten_t([(1.5,-.4),(1.5,.9)],.1,.4,'#3F8069');sao_t(-1.35,1.3,.22,.3,'#F0B840');sao_t(.55,1.5,.17,.3,'#F0B840');sao_t(-1.0,.75,.12,.3,'#F0B840');dongho_t(1.45,-1.05,.36,.3,45,0,None,'#F0B840')
# ---------- chủ đề Truyền thông ----------
def bao_t(x,z,s,y,a=0,ve=None,to=1):
    """tờ báo; ve: ảnh chính quanh (0,0)"""
    def f():
        O(tay(-1.0,-1.25,1.0,1.25,.03),.03,'#CFC6B0',t=.08);O(tay(-.98,-1.2,.96,1.25,.03),0,'#FFFFFF',t=.05);O(hop(-.88,1.05,.86,1.1,.01),-.05,'#33475F',t=.014)
        if to:O(hop(-.86,.76,.84,.96,.02),-.05,'#23222E',t=.03);O(hop(-.86,.5,.4,.68,.02),-.05,'#23222E',t=.03)
        if ve:O(tay(-.86,-.42,.84,.38,.02),-.05,'#CFE6E0',t=.02);ve()
        dong_t(-.86,-.08,-.58,4,.15,-.06,'#8E98AD',.026);dong_t(.08,.84,-.58,4,.15,-.06,'#8E98AD',.026)
    nhom_t(f,x,z,s,y,a)
def mic_t(x,z,s,y,a=0,c='#D8281C'):nhom_t(lambda:(O(hop(-.07,-.62,.07,.1,.03),.02,'#33475F',t=.08),O(tay(-.2,-.05,.2,.2,.03),-.02,c,t=.14),O(ell(0,.35,.2,.24,24),0,'#4A4660',t=.14),[O(ribbon([(-.17,.35+q),(.17,.35+q)],.01),-.1,'#8E98AD',t=.012) for q in(-.09,0,.09)]),x,z,s,y,a)
def mayquay_t(x,z,s,y,lat=0):nhom_t(lambda:(O(tay(-.55,-.35,.45,.35,.06),0,'#33475F',t=.2),O([(.45,-.14),(.8,-.3),(.8,.3),(.45,.14)],0,'#2C2A39',t=.16),[O([ell(-.3+.5*i,.55,.25,.25,26),ell(-.3+.5*i,.55,.08,.08,14)],.0,'#6E7890',t=.1) for i in(0,1)],O(ell(-.35,.05,.09,.09,14),-.13,'#D8281C',t=.04),[O(chi_t([(0,-.35),(q*.4,-1.2)],.045,0),.05,'#6E7890',t=.05) for q in(-1,0,1)]),x,z,s,y,0,lat)
def tivi_t(x,z,s,y,ve,nen='#8FC9E0'):nhom_t(lambda:(O(tay(-1.0,-.62,1.0,.7,.1),0,'#2C2A39',t=.14),O(tay(-.88,-.5,.88,.58,.06),-.08,nen,t=.02),O([(-.3,-.62),(.3,-.62),(.42,-.82),(-.42,-.82)],0,'#2C2A39',t=.1),ve()),x,z,s,y)
def like_t(x,z,s,y):nhom_t(lambda:(O(tay(-.2,-.24,.22,.12,.08),0,'#5B93A6',t=.05),O(chi_t([(-.06,.1),(0,.42)],.09,0),.01,'#5B93A6',t=.05)),x,z,s,y)
def headline_t():
    # dòng tít to đùng trên trang nhất, được khoanh đỏ
    bao_t(0,-.12,1.35,.4,0,lambda:(nhanho_t(-.35,-.05,.45,-.1),lua_t(.35,-.35,.62,-.12)))
    from shapely.geometry import Polygon
    A=ell(0,1.02,1.5,.5,60);O([A,ell(0,1.02,1.41,.41,60)],.2,'#D8281C',t=.06);muiten_t([(1.6,-.1),(1.38,.62)],.09,.15,'#D8281C')
def fakenews_t():
    # tờ báo đưa cá mọc cánh bay, dấu chéo; mèo nói dối mũi dài
    bao_t(.72,.32,1.05,.4,5,lambda:(ca_t(0,-.02,.4,-.1,'#F0923A'),[O([(.0,.1),(q*.35+.05,.34),(q*.1+.1,.08)],-.09,'#FFFFFF',t=.03) for q in(-1,1)]));dau_nhan_t(.72,.35,1.5,.1,0)
    nguoi_t(-1.05,-1.85,1.05,CAM_t,.2,'lieT',3,ao='#C9402E',duoi=0,yt=-.4,tp=[(.34,1.4),(.75,1.1),(1.1,1.15)],them=lambda ve:ve([[(0,2.02),(-1.0,1.94),(-1.0,1.84),(0,1.82)]],-.56,'#E08A6A',t=.08))
def broadcast_t():
    # biên tập viên trước máy quay, sóng phát từ tháp tới tivi
    day_t([(0,.35),(0,1.55)],.5,.05,'#6E7890');day_t([(-.35,.35),(0,.8),(.35,.35)],.52,.035,'#6E7890');O(ell(0,1.7,.13,.13,18),.45,'#D8281C',t=.08);[O(ribbon(arc(0,1.7,.3+.22*i,.3+.22*i,a-35,a+35,12),.04),.5,'#F0923A',t=.03) for i in range(3) for a in(0,180)]
    ban2_t(-1.88,-.2,-1.15,.0);nguoi_t(-1.05,-1.8,.88,DEN_t,.3,'tuT',0,ao=VEST_t,duoi=0,yt=-.3,**OM_t);caravat_t(-1.05,-1.8,.88,.28);mic_t(-.55,-.88,.55,-.1,-10)
    tivi_t(1.12,-.75,.75,.3,lambda:(dau_t(0,.05,.42,DEN_t,-.15,'tuT'),O(hop(-.88,-.5,.88,-.32,.01),-.4,'#D8281C',t=.02)));dau_t(.75,-1.68,.24,CAM_t,.1,'cuoi');dau_t(1.4,-1.68,.24,KEM_t,.1,'cuoi')
def journalist_t():
    # nhà báo đeo thẻ, chìa micro và ghi chép, hỏi dồn một nhân vật
    nguoi_t(-.75,-1.85,1.15,CAM_t,.2,'tuT',5,ao='#B4864C',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.62,1.05),(-.35,.95)],tp=[(.34,1.42),(.75,1.3),(1.0,1.05)],them=lambda ve:(ve([kin(arc(0,2.46,.62,.42,0,180,24))],-.42,'#8A5A2C',t=.06),ve([hop(-.85,2.4,.85,2.52,.05)],-.48,'#7A3D2C',t=.05),ve([tay(.2,2.5,.55,2.85,.02)],-.52,'#FFFFFF',t=.03)))
    mic_t(.62,-.42,.75,-.35,35);to_t(-1.2,-.82,.3,.4,-.35,-8,lambda:dong_t(-.2,.2,.24,4,.14));but_t(-.95,-.6,.55,-.45,30);mayanh_t(-.65,-1.0,.5,-.3)
    nguoi_t(1.15,-1.85,.95,DEN_t,.3,'lo',-3,ao='#5B93A6',duoi=0);hoi_t(.25,1.35,.6,.3,'#F0923A')
def mayanh_t(x,z,s,y):nhom_t(lambda:(O(tay(-.45,-.28,.45,.28,.06),0,'#2C2A39',t=.14),O(hop(-.18,.24,.18,.4,.03),0,'#2C2A39',t=.12),O(ell(0,-.02,.21,.21,26),-.1,'#8E98AD',t=.08),O(ell(0,-.02,.14,.14,22),-.15,'#23507A',t=.03)),x,z,s,y)
def goviral_t():
    # một video từ điện thoại tỏa ra vô số người xem, càng ra xa càng nhiều
    for i in range(6):
        a=math.radians(60*i+30);p=(1.0*math.cos(a),1.0*math.sin(a));day_t([(0,0),p],.6,.03,'#F0923A')
        for d in(-24,0,24):b=a+math.radians(d);q=(1.62*math.cos(b),1.62*math.sin(b));day_t([p,q],.62,.018,'#F0B840');dau_t(q[0],q[1],.2,[CAM_t,DEN_t,KEM_t][(i+d//24)%3],.4,'cuoi')
        O(ell(*p,.25,.25,22),.45,'#FFFFFF',t=.03);dau_t(p[0],p[1]-.02,.2,[KEM_t,CAM_t,DEN_t][i%3],.35,'cuoi')
    dt_t(0,0,.68,.2,lambda:(O(ell(0,.05,.36,.36,26),-.1,'#D8281C',t=.03),O([(-.12,.25),(-.12,-.15),(.22,.05)],-.14,'#FFFFFF',t=.02)))
def audience_t():
    # hàng ghế khán giả chật kín nhìn lên sân khấu sáng đèn
    O(tay(-1.7,.2,1.7,1.8,.05),.8,'#FFE9A0',t=.05);[O(kin([(q*1.85,1.85),(q*1.2,1.85)],[(q*1.35,1.0),(q*1.6,.15),(q*1.85,.15)]),.6,'#C9402E',t=.14) for q in(-1,1)];O(hop(-1.88,1.62,1.88,1.86,.02),.5,'#8E261C',t=.14);O(tay(-1.8,.0,1.8,.25,.03),.6,'#8A5A2C',t=.2);nguoi_t(0,.22,.42,KEM_t,.55,'hat',0,ao='#D8281C',duoi=0);
    for j,(z,n,s,y) in enumerate(((-.42,6,.25,.3),(-.98,5,.31,.1),(-1.6,5,.36,-.1))):
        for i in range(n):
            x=(i-(n-1)/2)*(.58 if n==6 else .7);c=[('#DD8A3C','#A8501F'),('#2C2A39','#4A4660'),('#F8EBCF','#DD8A3C')][(i+j)%3]
            O(ell(x,z,s,s*.92,30),y,c[0],t=.08);[O([(x+q*s*.92,z+s*.35),(x+q*s*.85,z+s*1.35),(x+q*s*.2,z+s*.85)],y+.01,c[0],t=.06) for q in(-1,1)];[O(ribbon([(x+q*s*.3,z+s*.82),(x+q*s*.26,z+s*.4)],.022),y-.06,c[1],t=.02) for q in(-1,0,1)]
        O(tay(-1.88,z-s*1.35,1.88,z-s*.62,.05),y-.1,'#A93226',t=.1)
def advertisement_t():
    # biển quảng cáo lớn bên đường: mèo mẫu khoe lon nước, ngôi sao, đèn rọi
    [O(hop(q*.9-.08,-1.88,q*.9+.08,-.4,.02),.6,'#6E7890',t=.1) for q in(-1,1)];O(tay(-1.85,-.62,1.85,1.5,.05),.5,'#33475F',t=.14);O(tay(-1.72,-.5,1.72,1.38,.03),.42,'#F0B840',t=.03)
    O([(.75+(.85 if i%2 else .6)*math.cos(i*math.pi/12),.45+(.85 if i%2 else .6)*math.sin(i*math.pi/12)) for i in range(24)],.36,'#D8281C',t=.04);nhom_t(lambda:(O(tay(-.3,-.55,.3,.55,.08),0,'#5B93A6',t=.14),O(ell(0,.55,.27,.07,22),-.03,'#C9CFD8',t=.06),O(ell(0,-.0,.2,.2,22),-.1,'#FFFFFF',t=.02),giot_t(0,-.06,.08,-.14,'#D8281C')),.75,.42,.95,.25,8)
    nguoi_t(-.85,-.55,.68,CAM_t,.25,'vui',0,ao='#C9402E',duoi=0,tp=[(.34,1.42),(.78,1.4),(1.15,1.5)]);[O([(x-.1,1.75),(x+.1,1.75),(x+.17,1.55),(x-.17,1.55)],.3,'#2C2A39',t=.08) for x in(-1.1,0,1.1)]
    dau_t(-.45,-1.5,.3,DEN_t,.2,'hoi');dau_t(.35,-1.5,.3,KEM_t,.2,'hoi')
def subscribeto_t():
    # bấm nút đỏ có chuông dưới kênh video, video mới tự bay về hộp
    O(tay(-1.7,-.3,1.7,1.8,.08),.5,'#2C2A39',t=.1);O(tay(-1.58,-.18,1.58,1.68,.04),.42,'#CFE6E0',t=.03);dau_t(-.55,.72,.62,KEM_t,.25,'vui');O([(.45,1.15),(.45,.35),(1.12,.75)],.3,'#FFFFFF',t=.06)
    O(tay(-1.25,-1.2,.85,-.55,.25),.2,'#D8281C',t=.14);nhom_t(lambda:(O(kin(bez((-.32,-.2),((-.22,-.05),(-.24,.3),(0,.32)),((.24,.3),(.22,-.05),(.32,-.2)))),0,'#FFFFFF',t=.05),O(ell(0,-.25,.08,.06,14),0,'#FFFFFF',t=.05),O(ell(0,.35,.05,.05,10),0,'#FFFFFF',t=.05)),-.72,-.88,.85,.08);O(chi_t([(-.1,-.86),(.05,-1.02),(.35,-.7)],.06,0),.08,'#FFFFFF',t=.03)
    O(chi_t([(1.45,-1.85),(1.0,-1.35),(.6,-1.05)],.17),-.05,'#DD8A3C',t=.08);O(ell(.58,-1.02,.23,.21,24),-.12,'#F0B26A',t=.08);[O(chi_t([(.58+.3*math.cos(a),-1.0+.3*math.sin(a)),(.58+.44*math.cos(a),-1.0+.44*math.sin(a))],.028,0),-.1,'#F0B840',t=.03) for a in(.6,1.3,2.0)]
def influence_t():
    # ngôi sao trong điện thoại khoe túi đỏ; mèo xem xong đổi ý bỏ túi xanh, mua đúng cái túi đỏ
    kd=lambda ve:([ve([ell(q*.38,2.1,.3,.26,26)],-.53,'#23222E',t=.04) for q in(-1,1)],ve([ribbon([(-.1,2.14),(.1,2.14)],.03)],-.53,'#23222E',t=.03))
    dt_t(-1.1,.45,1.2,.4,lambda:([O([(.5*math.cos(a),.1+.5*math.sin(a)),(.5*math.cos(a+.2),.1+.5*math.sin(a+.2)),(0,.1)],-.08,'#FFE9A0',t=.02) for a in [k*.628 for k in range(10)]],dau_t(-.08,.3,.4,KEM_t,-.12,'cuoi',them=kd),tuixach_t(.1,-.4,.42,-.15,'#D8281C'),tim_t(-.32,-.72,.008,-.1),tim_t(-.1,-.78,.006,-.1)))
    nguoi_t(.85,-1.85,1.1,CAM_t,.2,'vui',-4,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.62,1.05),(-.5,.75)],tp=[(.34,1.4),(.66,1.05),(.58,.72)]);tuixach_t(1.5,-1.4,.55,-.3,'#D8281C')
    nghi_t([(.62,1.02,.05)],1.0,1.42,.4,.72,.36);tuixach_t(1.0,1.38,.36,.3,'#D8281C');muiten_t([(-.25,1.15),(.0,1.4),(.2,1.42)],.06,.3,'#F0923A');tuixach_t(-.35,-1.55,.4,.1,'#8E98AD');dau_nhan_t(-.35,-1.55,.4,-.1,0)
def censorship_t():
    # cuộn phim bị kéo cắt bỏ một cảnh, cảnh khác bị bôi đen
    O(tay(-1.88,-.15,1.88,1.35,.03),.5,'#23222E',t=.06);[O(hop(-1.73+.3*i,b-.06,-1.57+.3*i,b+.06,.02),.44,'#FBF5E6',t=.02) for i in range(12) for b in(1.2,.0)]
    for i,c in enumerate(('#CFE6E0','#F6D0B0','#CFE6E0')):O(tay(-1.75+1.2*i,.15,-.65+1.2*i,1.05,.02),.42,c,t=.02)
    dau_t(-1.2,.55,.4,CAM_t,.3,'cuoi');dau_t(0,.55,.4,KEM_t,.3,'cuoi');dau_t(1.2,.55,.4,DEN_t,.3,'cuoi');O(tay(-.55,.42,.55,.9,.01),-.02,'#17161F',t=.05);O(tay(.75,.15,1.65,.95,.01),-.04,'#17161F',t=.05);dau_nhan_t(1.2,.55,.6,-.12,0)
    nhom_t(lambda:([O([ell(q*.25,-.75,.24,.24,24),ell(q*.25,-.75,.13,.13,20)],-.02*q,'#C9402E',t=.08) for q in(-1,1)],[O([(q*.16,-.55),(q*.05,-.6),(-q*.2,.75),(-q*.1,.8)],-.02*q,'#C9CFD8',t=.05) for q in(-1,1)]),.6,-.85,1.0,.0,0);nguoi_t(-.95,-1.86,.62,DEN_t,.3,'gian',0,ao=VEST_t,duoi=0,tp=[(.34,1.42),(.8,1.3),(1.35,.9)])
def follower_t():
    # một mèo nổi tiếng phía trước, đoàn người bám theo sau cầm điện thoại; biểu tượng người thêm vào
    dt_t(-.95,.05,1.5,.3,lambda:(O(ell(0,.42,.32,.32,30),-.1,'#FFFFFF',t=.03),dau_t(0,.4,.24,CAM_t,-.15,'cuoi'),[dau_t(-.32+.32*(i%3),-.2-.32*(i//3),.14,[DEN_t,KEM_t,CAM_t][(i+i//3)%3],-.12,'cuoi') for i in range(6)]))
    for i,(x,z,m,c) in enumerate(((.55,-1.6,DEN_t,'#C9402E'),(1.1,-1.35,KEM_t,'#5B93A6'),(1.6,-1.1,CAM_t,'#E9B24A'))):nguoi_t(x,z,.62-.05*i,m,.0+.2*i,'vui',-4,ao=c,duoi=0,tt=[(-.34,1.42),(-.72,1.5),(-.8,1.9)]);tim_t(x-.1,z+1.95,.011,.0+.2*i)
    muiten_t([(1.5,1.25),(.85,1.4),(.2,1.0)],.07,.2,'#F0923A')
def commenton_t():
    # một tấm ảnh được đăng, ba người viết lời bình luận chĩa vào nó
    O(tay(-1.85,-.75,.05,1.75,.06),.5,'#FFFFFF',t=.08);dau_t(-1.55,1.48,.18,KEM_t,.4,'cuoi');dong_t(-1.25,-.35,1.5,1,.16,.44);O(tay(-1.72,-.32,-.08,1.22,.03),.43,'#8FC9E0',t=.02);mattroi_t(-.45,.85,.15,.38);O([(-1.72,-.32),(-1.15,.6),(-.55,-.32)],.4,'#5FA585',t=.02);O([(-1.0,-.32),(-.5,.35),(-.08,-.1),(-.08,-.32)],.38,'#3F8069',t=.02);tim_t(-1.5,-.56,.009,.42);noi_t(-1.1,-.53,.16,.1,.42,(-1.2,-.7),'#5B93A6')
    for x,z,m,k in((.55,1.35,DEN_t,0),(.55,.55,CAM_t,1),(.55,-.25,KEM_t,2)):
        O(tay(x-.3,z-.32,x+1.33,z+.32,.18),.25-.03*k,['#CFE6E0','#F6D0B0','#CFE6E0'][k],t=.06);O([(x-.28,z+.12),(x-.62,z-.05),(x-.28,z-.12)],.25-.03*k,['#CFE6E0','#F6D0B0','#CFE6E0'][k],t=.06);dau_t(x,z-.02,.25,m,.1-.03*k,'cuoi');dong_t(x+.38,x+1.18,z+.12,2,.2,.18-.03*k,'#33475F',.032)
    O(tay(-1.7,-1.75,1.7,-1.0,.12),.3,'#33475F',t=.1);O(tay(-1.55,-1.25,1.0,-1.08,.04),.22,'#FFFFFF',t=.02);dong_t(-1.45,-.3,-1.165,1,.1,.18,'#33475F');day_t([(-.15,-1.23),(-.15,-1.1)],.17,.018,'#D8281C');O(tay(1.08,-1.27,1.55,-1.06,.05),.22,'#3F8069',t=.03);O([(1.22,-1.23),(1.22,-1.1),(1.44,-1.165)],.17,'#FFFFFF',t=.02)
    [O(hop(-1.55+.31*i,-1.48-.18*j,-1.3+.31*i,-1.34-.18*j,.02),.22,'#CFD6DE',t=.03) for i in range(10) for j in(0,1)];[O(ell(*p,.2,.18,20),.05,'#F0B26A',t=.08) for p in((-.75,-1.62),(.75,-1.62))];[O(chi_t([(q*1.05,-1.88),(q*.78,-1.68)],.14),.1,'#DD8A3C',t=.06) for q in(-1,1)]
def documentary_t():
    # quay phim về ong ngoài thiên nhiên, chiếu lên tivi
    def ong(x,z,s,y,a=0):nhom_t(lambda:([O(ell(q*.12-.02,.28,.15,.24,20),.03,'#CFEAF0',t=.03) for q in(-1,1)],O(ell(0,0,.38,.26,28),0,'#F0B840',t=.12),[O(hop(b-.04,-.22,b+.04,.22,.02),-.09,'#23222E',t=.03) for b in(-.02,.16)],O(ell(-.25,.04,.04,.05,10),-.1,'#23222E',t=.03)),x,z,s,y,a)
    def hoa(x,z,s,y,c):nhom_t(lambda:(day_t([(0,-.9),(0,0)],.05,.04,'#3F8069'),[O(ell(.2*math.cos(k*1.047),.2*math.sin(k*1.047),.13,.13,16),0,c,t=.05) for k in range(6)],O(ell(0,0,.12,.12,16),-.05,'#F0B840',t=.05)),x,z,s,y)
    tivi_t(0,.62,1.65,.6,lambda:(O(hop(-.86,-.48,.86,-.2,.01),-.1,'#8FBF6A',t=.02),hoa(-.45,.0,.5,-.12,'#F08CA0'),hoa(.55,-.05,.42,-.12,'#FFFFFF'),ong(-.05,.18,.85,-.15,-8),ong(.6,.38,.35,-.12)),'#CFEAF0')
    mayquay_t(-1.2,-1.05,.62,.1)
    for x,m in((.3,CAM_t),(1.2,DEN_t)):
        c=('#DD8A3C','#A8501F') if m is CAM_t else ('#2C2A39','#4A4660');s=.36;z=-1.42;O(ell(x,z,s,s*.92,30),.1,c[0],t=.08);[O([(x+q*s*.92,z+s*.35),(x+q*s*.85,z+s*1.35),(x+q*s*.2,z+s*.85)],.11,c[0],t=.06) for q in(-1,1)];[O(ribbon([(x+q*s*.3,z+s*.82),(x+q*s*.26,z+s*.4)],.022),.04,c[1],t=.02) for q in(-1,0,1)]
    O(tay(-.25,-1.88,1.75,-1.62,.08),.0,'#A93226',t=.1)

# ---------- chủ đề Pháp luật ----------
def mucs_t(ve):
    """mũ cảnh sát"""
    ve([kin(bez((-.6,2.5),((-.95,2.75),(-.8,3.05),(0,3.05)),((.8,3.05),(.95,2.75),(.6,2.5))))],-.42,'#33475F',t=.07);ve([kin(arc(0,2.5,.66,.2,180,360,20))],-.5,'#17161F',t=.05);ve([ell(0,2.76,.13,.15,18)],-.52,'#F0B840',t=.05)
def trom_t(ve):
    """mặt nạ và mũ len của kẻ trộm"""
    ve([[(-.8,2.36),(0,2.42),(.8,2.36),(.82,1.92),(.3,1.84),(0,1.96),(-.3,1.84),(-.82,1.92)],ell(-.37,2.1,.24,.2,22),ell(.37,2.1,.24,.2,22)],-.56,'#23222E',t=.03)
def lup_t(x,z,s,y,a=0,nen='#CFEAF0'):
    """kính lúp, tâm mặt kính ở (0,0)"""
    def f():
        O([ell(0,0,.5,.5,40),ell(0,0,.4,.4,38)],0,'#2C2A39',t=.1);O(chi_t([(.36,-.36),(.92,-.92)],.09,0),.02,'#7A3D2C',t=.09)
        if nen:O(ell(0,0,.42,.42,36),.06,nen,t=.02)
    nhom_t(f,x,z,s,y,a)
def bua_t(x,z,s,y,a=0):nhom_t(lambda:(O(tay(-.45,-.2,.45,.2,.05),0,'#8A5A2C',t=.18),[O(hop(q*.3-.05,-.22,q*.3+.05,.22,.02),-.05,'#F0B840',t=.18) for q in(-1,1)],O(chi_t([(0,-.2),(0,-1.1)],.06,0),.05,'#7A3D2C',t=.08)),x,z,s,y,a)
def cong_t(x,z,s,y,mo=0):
    """còng tay; mo=1: mở"""
    def f():
        for q in(-1,1):
            L=arc(q*.36,0,.25,.25,(100 if q<0 else -80),(100 if q<0 else -80)+(360 if not mo else 270),34)
            O([ell(q*.36,0,.28,.28,30),ell(q*.36,0,.19,.19,26)] if not mo else ribbon(L,.05),0,'#8E98AD',t=.08)
        O(chi_t([(-.1,-.02),(0,-.1),(.1,-.02)],.04),-.03,'#6E7890',t=.05)
    nhom_t(f,x,z,s,y)
def congly_t(x,z,s,y):nhom_t(lambda:(O(chi_t([(0,-.8),(0,.7)],.05,0),0,'#D9A030',t=.07),O(chi_t([(-.7,.55),(.7,.55)],.04,0),-.02,'#D9A030',t=.06),O(tay(-.35,-.9,.35,-.76,.03),0,'#D9A030',t=.14),O(ell(0,.75,.1,.1,14),0,'#D9A030',t=.08),[(O(ribbon([(q*.7-.27,-.05),(q*.7,.55),(q*.7+.27,-.05)],.014),.0,'#8A5A2C',t=.02),O(kin(arc(q*.7,-.05,.32,.22,180,360,18)),-.02,'#F0B840',t=.09)) for q in(-1,1)]),x,z,s,y)
def song_t(x0,x1,z0,z1,n,y,c='#33475F'):
    for i in range(n):x=x0+(x1-x0)*i/(n-1);O(chi_t([(x,z0),(x,z1)],.035,0),y,c,t=.06)
    for z in(z0,z1):O(hop(x0-.06,z-.05,x1+.06,z+.05,.02),y-.02,c,t=.08)
def baotien_t(x,z,s,y):
    """bao tải trộm được, thò tiền và dây chuyền"""
    nhom_t(lambda:(tien_t(-.12,.55,.5,.06,20),tien_t(.18,.6,.5,.08,-14),tuitien_t(0,0,1,0)),x,z,s,y)
def dengt_t(x,z,s,y,k=0):nhom_t(lambda:(O(hop(-.05,-1.6,.05,-.5,.01),.04,'#6E7890',t=.07),O(tay(-.24,-.6,.24,.62,.08),0,'#23222E',t=.14),[O(ell(0,.38-.37*i,.14,.14,20),-.09,(['#E8322A','#F0B840','#4FA66A'] if i==k else ['#5A2A2A','#5E5028','#2A4A38'])[i],t=.04) for i in range(3)]),x,z,s,y)
def tham_t(ve):
    """tóc và áo choàng thẩm phán chỉ là bộ tóc trắng cuộn"""
    for q in(-1,1):[ve([ell(q*(.7-.03*i),2.35-.25*i,.15,.14,16)],-.4-.01*i,'#EDE6D6',t=.1) for i in range(4)]
    ve([kin(arc(0,2.42,.68,.46,0,180,22))],-.42,'#EDE6D6',t=.08)
def quantoa_t(x,s,y,net='lo',**k):
    """thẩm phán ngồi bục cao"""
    nguoi_t(x,-1.05*s,.95*s,DEN_t,y+.2,net,0,ao='#4A4660',duoi=0,them=tham_t,**k);O(tay(x-.8*s,-1.85,x+.8*s,.0*s-.0,.04),y,'#8A5A2C',t=.24);O(hop(x-.9*s,-.08,x+.9*s,.08,.02),y-.04,'#7A3D2C',t=.28)
def witness_t():
    # qua cửa sổ, mèo tròn mắt nhìn thấy đúng lúc kẻ trộm giật túi
    O(tay(-1.88,-.1,-.25,1.85,.04),.6,'#C9785A',t=.08);cuaso_t(-1.05,.9,1.05,1.3,.5,1);dau_t(-1.05,.72,.62,DEN_t,.2,'soc');[O(ell(-1.05+q*.42,.33,.12,.1,14),.1,'#4A4660',t=.08) for q in(-1,1)]
    O([(-.85,.75),(.35,-.2),(1.6,-.4),(1.75,.5)],.65,'#FFE9A0',t=.03);muiten_t([(-.35,.75),(.45,.4)],.06,.1,'#D8281C')
    nguoi_t(1.05,-1.8,.8,CAM_t,.2,'lieT',0,nga=10,ao='#6E7890',duoi=0,them=trom_t,tt=[(-.34,1.4),(-.7,1.1),(-1.02,.95)],ct=[(-.2,.8),(-.5,.6),(-.75,.55)],cp=[(.2,.8),(.5,.5),(.45,.12)]);nguoi_t(-.7,-1.8,.68,KEM_t,.3,'khocn',-6,ao='#F08CA0',duoi=0,them=no_t,tp=[(.34,1.4),(.75,1.2),(1.2,1.1)]);tuixach_t(.18,-1.2,.42,-.1,'#D8281C')
def evidence_t():
    # túi vật chứng niêm phong có găng tay, dấu chân, mảnh kính; kính lúp soi dấu vân tay
    O(tay(-1.7,-1.75,.75,1.3,.08),.4,'#CFE6E0',t=.05);O(tay(-1.7,1.05,.75,1.45,.03),.34,'#D8281C',t=.06);O(ell(-.48,1.25,.13,.13,16),.27,'#FBF5E6',t=.03)
    nhom_t(lambda:(O([(-.1,-.6),(.1,-.6),(.13,.05),(-.13,.05)],0,'#7A3D2C',t=.12),O([(-.13,.05),(.13,.05),(.14,.7),(0,1.0),(-.13,.8)],.0,'#C9CFD8',t=.06),O([(.14,.5),(.14,.7),(0,1.0),(-.02,.7)],-.05,'#D8281C',t=.03)),-1.1,-.25,.95,.25,14);khoa_t(-.15,.35,.6,.25,30);O([(-.6,-.95),(-.15,-.75),(.35,-1.0),(.3,-1.45),(-.35,-1.5)],.3,'#FFFFFF',t=.04);O(ell(-.0,-1.15,.13,.17,18),.24,'#D8281C',t=.03)
    lup_t(.85,-.1,1.35,-.05,0,'#FFFFFF')
    for r in(.09,.2,.31,.42):O(ribbon(arc(.85,-.18,r*.85,r*1.1,-40,220,24),.025),-.08,'#33475F',t=.02)
def arrest_t():
    # cảnh sát còng tay kẻ trộm, xe cảnh sát sau lưng
    oto_t(-.95,.95,.72,.6,'#33475F');O(hop(-1.2,1.52,-.98,1.68,.03),.5,'#D8281C',t=.1);O(hop(-.96,1.52,-.74,1.68,.03),.5,'#4F9CC4',t=.1)
    nguoi_t(-.72,-1.85,1.12,DEN_t,.3,'tuT',0,ao='#33475F',duoi=0,them=mucs_t,tt=[(-.34,1.4),(-.7,1.1),(-.35,.85)],tp=[(.34,1.4),(.75,1.15),(1.12,.95)],yt=-.4);O(sao_p(-.95,-.65,.13),-.0,'#F0B840',t=.05)
    nguoi_t(.92,-1.85,1.0,CAM_t,.25,'buon',4,ao='#8E98AD',duoi=0,them=trom_t,tt=[(-.34,1.4),(-.58,1.08),(-.22,.92)],tp=[(.34,1.4),(.58,1.08),(.22,.92)],yt=-.4);cong_t(.92,-.92,.72,-.35)
def sao_p(x,z,r):return [(x+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5),z+(r if i%2==0 else r*.45)*math.cos(i*math.pi/5)) for i in range(10)]
def innocent_t():
    # được tha: còng mở rơi, vòng thiên thần, bồ câu, dấu kiểm của tòa
    nguoi_t(-.35,-1.85,1.2,KEM_t,.2,'cuoi',0,ao='#8FC9E0',duoi=0,tt=[(-.34,1.42),(-.82,1.4),(-.98,1.75)],tp=[(.34,1.42),(.82,1.4),(.98,1.75)],yt=-.35);O([ell(-.35,1.55,.45,.13,34),ell(-.35,1.55,.35,.075,30)],.1,'#F0B840',t=.06);cong_t(-1.3,-1.45,.75,.0,1)
    congly_t(1.28,-.95,.85,.3);O(ell(1.25,.95,.45,.45,34),.35,'#3F8069',t=.08);O(chi_t([(1.03,.95),(1.2,.75),(1.5,1.15)],.065,0),.26,'#FFFFFF',t=.05)
def guilty_t():
    # quan tòa chỉ vào kẻ bị kết tội còn ôm bao tiền; dấu X đỏ trên cán cân
    quantoa_t(-1.0,.95,.3,'gian',tt=[(-.34,1.4),(-.7,1.2),(-.95,1.45)],tp=[(.34,1.4),(.8,1.3),(1.25,1.12)])
    nguoi_t(1.05,-1.85,.95,CAM_t,.2,'xuong',6,ao='#F0923A',duoi=0,them=trom_t,tt=[(-.34,1.4),(-.58,1.08),(-.22,.92)],tp=[(.34,1.4),(.58,1.08),(.22,.92)],yt=-.4);cong_t(1.05,-.98,.68,-.35);baotien_t(.32,-1.55,.52,.0);O(ell(1.1,1.35,.42,.42,34),.35,'#D8281C',t=.08);[O(chi_t([(1.1-.19,1.35-.19*q),(1.1+.19,1.35+.19*q)],.065,0),.26-.01*q,'#FFFFFF',t=.05) for q in(-1,1)]
def sentence_t():
    # quan tòa gõ búa tuyên án: từ miệng ông là nhà giam và cuốn lịch dài
    quantoa_t(-.9,1.1,.3,'hat',tp=[(.34,1.4),(.75,1.45),(.95,1.75)]);bua_t(.38,.95,.62,-.1,35);pass
    O(tay(.35,-.55,1.88,.62,.12),.35,'#FFFFFF',t=.05);O([(.42,-.05),(.0,-.2),(.42,-.25)],.36,'#FFFFFF',t=.05);O(tay(.5,-.42,1.05,.48,.03),.29,'#C9CFD8',t=.03);dau_t(.78,-.0,.24,CAM_t,.2,'buon');song_t(.54,1.02,-.4,.46,4,.02,'#33475F');g=lich_t(1.47,.0,.32,.42,.28,3,3);[dau_nhan_t(*g(i,j),.09,.15,0) for i in range(3) for j in range(3)]
    nguoi_t(1.1,-1.88,.44,CAM_t,.2,'buon',0,ao='#F0923A',duoi=0,**OM_t)
def fine_t():
    # đỗ xe chỗ cấm: phiếu phạt kẹp kính xe, cảnh sát xòe tay lấy tiền
    duong_t(-1.5,.6,.35);oto_t(-.55,-1.0,1.05,.35,'#5B93A6');to_t(-.35,-.32,.3,.4,.05,-10,lambda:(O(hop(-.16,.1,.16,.2,.01),-.03,'#D8281C',t=.02),dong_t(-.2,.2,.0,3,.12)))
    O(hop(-1.55,-1.2,-1.45,1.0,.01),.5,'#6E7890',t=.07);O(ell(-1.35,1.3,.5,.5,36),.42,'#D8281C',t=.08);O(ell(-1.35,1.3,.38,.38,34),.36,'#33507A',t=.03);O(chi_t([(-1.62,1.57),(-1.08,1.03)],.05,0),.3,'#D8281C',t=.03)
    nguoi_t(1.15,-1.85,1.02,DEN_t,.2,'gian',0,ao='#33475F',duoi=0,them=mucs_t,yt=-.4,tt=[(-.34,1.4),(-.75,1.25),(-1.0,1.4)],tp=[(.34,1.4),(.65,1.1),(.3,.9)]);tien_t(-.02,.95,.8,.1,10);tien_t(.1,1.3,.8,.14,-8)
def prison_t():
    # phòng giam có song sắt, tường gạch, tháp canh
    O(tay(-1.75,-1.85,1.75,1.0,.03),.6,'#8E98AD',t=.12);[O(hop(-1.7+.44*i+(.2 if j%2 else 0),-1.75+.3*j,-1.32+.44*i+(.2 if j%2 else 0),-1.52+.3*j,.02),.52,'#A3ACBE',t=.02) for j in range(9) for i in range(7 if j%2 else 8) ]
    for q in(-1,1):O(tay(q*1.45-.38,-1.85,q*1.45+.38,1.35,.03),.42,'#6E7890',t=.2);O([(q*1.45-.45,1.33),(q*1.45+.45,1.33),(q*1.45,1.85)],.36,'#C9402E',t=.2);O(tay(q*1.45-.16,.65,q*1.45+.16,1.05,.03),.28,'#F0D080',t=.03)
    O(tay(-.95,-1.6,.95,.7,.04),.4,'#3A3F55',t=.05);nguoi_t(0,-1.6,.85,CAM_t,.2,'buon',0,ao='#F0923A',duoi=0,tt=[(-.34,1.4),(-.62,1.1),(-.5,1.3)],tp=[(.34,1.4),(.62,1.1),(.5,1.3)]);song_t(-.9,.9,-1.6,.7,7,-.3,'#23222E')
def breakthelaw_t():
    # xe phóng qua đèn đỏ, cảnh sát thổi còi đuổi theo
    duong_t(-1.45,.6,.45);dengt_t(1.35,.75,1.0,.4,0);[O(tay(.1+.2*i,-1.72,.22+.2*i,-1.25,.01),.38,'#FFFFFF',t=.03) for i in range(8)]
    oto_t(.35,-.98,1.12,.1,'#D8281C',CAM_t,'cuoi',lat=0);[O(chi_t([(-.95,b),(-.62,b)],.03,0),.1,'#8E98AD',t=.03) for b in(-.3,-.62,-.95)]
    nguoi_t(-1.35,-1.85,.85,DEN_t,.0,'gian',0,ao='#33475F',duoi=0,them=mucs_t,yt=-.4,tt=[(-.34,1.4),(-.62,1.3),(-.3,1.62)],tp=[(.34,1.42),(.78,1.5),(.95,1.9)]);coi_t(-1.5,-.42,.4,-.55);sach_t(-.45,1.2,1.1,.4,'#33475F');nut_t([[(-.45,1.7),(-.33,1.4),(-.55,1.15),(-.38,.75)]],.2,'#D8281C')
def victim_t():
    # bị cướp: ngồi bệt băng đầu khóc, mũi tên chỉ vào; kẻ cướp chạy xa, cảnh sát đỡ
    nguoi_t(1.35,.15,.5,KEM_t,.5,'lieT',0,nga=12,ao='#8E98AD',duoi=0,them=trom_t,ct=[(-.2,.8),(-.5,.6),(-.8,.6)],cp=[(.2,.8),(.5,.55),(.5,.15)]);tuixach_t(1.72,.4,.24,.3,'#D8281C')
    O(ell(-.35,-1.5,1.35,.3,50),.6,'#CFE6A8',t=.04);nguoi_t(-.45,-1.95,1.1,CAM_t,.25,'khocn',0,ao='#F08CA0',duoi=0,ct=[(-.2,.75),(-.55,.55),(-.75,.28)],cp=[(.2,.75),(.55,.55),(.75,.28)],yt=-.3,tt=[(-.34,1.4),(-.72,1.4),(-.55,1.85)],them=lambda ve:(ve([hop(-.68,2.4,.68,2.62,.04)],-.44,'#FFFFFF',t=.05),ve([hop(.2,2.44,.42,2.58,.01)],-.5,'#D8281C',t=.02),ve([hop(.25,2.4,.37,2.62,.01)],-.505,'#D8281C',t=.02)))
    nguoi_t(1.05,-1.85,.8,DEN_t,.35,'lo',-6,ao='#33475F',duoi=0,them=mucs_t,tt=[(-.34,1.4),(-.8,1.25),(-1.1,1.1)]);muiten_t([(-.45,1.85),(-.45,1.3)],.1,.1,'#D8281C')
def theft_t():
    # kẻ trộm cắt khóa dắt trộm xe đạp
    O(hop(-1.6,-1.6,-1.5,.2,.02),.5,'#6E7890',t=.08);O(chi_t([(-1.55,-.6),(-1.2,-.8),(-1.05,-.7)],.05),.2,'#33475F',t=.06);O(chi_t([(-.8,-.85),(-.65,-.7),(-.62,-.9)],.05),.2,'#33475F',t=.06);okhoa_t(-1.3,-1.45,.45,.1,1)
    xedap_t(.35,-1.35,1.25,.2,'#5B93A6');nguoi_t(.1,-1.55,1.0,CAM_t,.45,'lieT',8,ao='#4A4660',duoi=0,nga=8,them=trom_t,tp=[(.34,1.4),(.65,1.15),(.8,1.1)],tt=[(-.34,1.4),(-.6,1.1),(-.35,.95)])
    trang_t(-1.3,1.35,.32,.6);muiten_t([(1.15,1.0),(1.7,1.0)],.08,.3,'#D8281C')
def fraud_t():
    # lừa trên mạng: kẻ gian cầm mặt nạ hiền thò tay khỏi màn hình câu lấy thẻ
    O(tay(-1.85,-.75,.55,1.45,.08),.5,'#2C2A39',t=.12);O(tay(-1.72,-.62,.42,1.32,.04),.42,'#CFE6E0',t=.03);O(tay(-1.95+.1,-.95,.75,-.75,.03),.45,'#6E7890',t=.3)
    nguoi_t(-.95,-.62,.78,CAM_t,.3,'lieT',0,ao='#4A4660',duoi=0,them=trom_t,tp=[(.34,1.42),(.8,1.5),(1.15,1.85)],tt=[(-.34,1.4),(-.7,1.1),(-.5,.8)]);dau_t(-.32,-.12,.34,KEM_t,.0,'cuoi');O(chi_t([(-.32,-.4),(-.32,-.62)],.03,0),.05,'#8A5A2C',t=.03)
    O(chi_t([(-.05,.75),(.95,1.6)],.04,0),.0,'#8A5A2C',t=.05);day_t([(.95,1.58),(.95,-.05)],.0,.012,'#33475F');O(ribbon(arc(.86,-.05,.1,.14,0,-200,14),.025),-.02,'#33475F',t=.03);the_t(.78,-.3,.75,-.05,-12)
    nguoi_t(1.3,-1.88,.8,DEN_t,.1,'soc',-6,ao='#E9B24A',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.7,1.6),(-.75,1.95)]);tuitien_t(-.6,-1.45,.6,.0);muiten_t([(.55,-1.45),(-.1,-1.45)],.06,.1,'#D8281C')
def lawyer_t():
    # luật sư mặc vest, cặp và sách luật, đứng ra bênh thân chủ trước cán cân công lý
    congly_t(1.0,1.0,.85,.6);nguoi_t(-.45,-1.85,1.22,CAM_t,.2,'tuT',0,ao=VEST_t,duoi=0,yt=-.4,tt=[(-.34,1.4),(-.62,1.05),(-.62,.7)],tp=[(.34,1.42),(.82,1.4),(1.05,1.72)]);O([(-.62,-.2),(-.28,-.2),(-.45,-.65)],-.03,'#FFFFFF',t=.03);caravat_t(-.45,-1.85,1.22,-.08)
    nhom_t(lambda:(O(tay(-.42,-.3,.42,.3,.05),0,'#8A5A2C',t=.14),O(ribbon([(-.15,.3),(-.15,.42),(.15,.42),(.15,.3)],.03),0,'#5A2A20',t=.05),O(hop(-.07,-.03,.07,.1,.01),-.09,'#F0B840',t=.03)),-1.25,-1.3,1,-.1);nguoi_t(1.15,-1.85,.7,KEM_t,.35,'lo',0,ao='#F0923A',duoi=0,tt=[(-.34,1.4),(-.5,1.1),(-.1,1.0)],tp=[(.34,1.4),(.5,1.1),(.1,1.0)])
    noi_t(-1.35,1.45,.46,.34,.4,(-1.0,.95));sach_t(-1.35,1.45,.4,.3,'#33475F')
def investigate_t():
    # thám tử mũ hai vành soi kính lúp theo dấu chân
    nguoi_t(-.75,-1.85,1.15,CAM_t,.2,'liec',10,ao='#B4864C',duoi=0,yt=-.35,nga=6,tp=[(.34,1.4),(.8,1.1),(1.1,.85)],tt=[(-.34,1.4),(-.7,1.1),(-.35,.9)],them=lambda ve:(ve([kin(arc(0,2.42,.68,.56,0,180,26))],-.42,'#8A5A2C',t=.07),ve([hop(-.98,2.32,.98,2.46,.06)],-.48,'#7A3D2C',t=.05),[ve([hop(q*.3-.03,2.46,q*.3+.03,2.88,.01)],-.47,'#C48F4C',t=.02) for q in(-1,1)]))
    lup_t(.85,-1.05,.95,-.35,0)
    ve=lambda x,z,s,y:(O(ell(x,z,.17*s,.14*s,18),y,'#7A3D2C',t=.03),[O(ell(x+(-.18+.12*i)*s,z+(.2 if i in(1,2) else .13)*s,.06*s,.075*s,12),y,'#7A3D2C',t=.03) for i in range(4)])
    ve(.85,-1.12,1.35,-.32);ve(1.55,-.5,.8,.2);ve(1.2,.1,.75,.2);ve(1.6,.65,.7,.2);ve(1.25,1.15,.65,.2);hoi_t(.55,1.35,.55,.2,'#D8281C')
def suspect_t():
    # ba kẻ đứng trước vạch đo chiều cao, một kẻ bị khoanh đỏ kèm dấu hỏi
    O(tay(-1.88,-1.85,1.88,1.1,.03),.6,'#E4E0D4',t=.06);[O(ribbon([(-1.88,-1.2+.4*i),(1.88,-1.2+.4*i)],.02),.54,'#8E98AD',t=.02) for i in range(6)]
    for x,s,m,c,n in((-1.25,.8,CAM_t,'#5B93A6','chan'),(0,.98,DEN_t,'#6E7890','lieT'),(1.25,.72,KEM_t,'#E9B24A','lo')):nguoi_t(x,-1.8,s,m,.3,n,0,ao=c,duoi=0)
    O([ell(0,-.3,.88,1.5,56),ell(0,-.3,.79,1.41,54)],-.2,'#D8281C',t=.05);hoi_t(1.2,1.42,.52,.2,'#D8281C')
def illegal_t():
    # bán lén ngà voi và rùa quý: bị cấm
    nguoi_t(0,-1.1,.98,CAM_t,.6,'lieT',0,ao='#4A4660',duoi=0,them=trom_t,tt=[(-.34,1.4),(-.8,1.2),(-1.0,1.35)],tp=[(.34,1.4),(.8,1.2),(1.0,1.35)]);O(tay(-1.55,-1.6,1.55,-.55,.03),.3,'#8A5A2C',t=.2)
    for q in(-1,1):O(kin(bez((-.95+q*.12,-.5),((-.95+q*.5,-.3),(-.95+q*.5,.15),(-.95+q*.2,.4)),((-.95+q*.35,.1),(-.95+q*.3,-.2),(-.95-q*.04,-.35)))),.1,'#FFFFFF',t=.1)
    ran_t(.0,-.3,.36,.1,'voi');O(kin(arc(.95,-.45,.42,.4,0,180,24)),.1,'#3F8069',t=.14);[O(ell(.95+a,-.25+b,.09,.08,12),-.0,'#8FBF6A',t=.03) for a,b in((-.18,-.05),(.18,-.05),(0,.08))];O(ell(1.45,-.35,.13,.11,16),.12,'#8FBF6A',t=.1)
    O([ell(0,0,1.8,1.8,70),ell(0,0,1.6,1.6,68)],-.3,'#D8281C',t=.08);O(chi_t([(-1.2,1.2),(1.2,-1.2)],.09,0),-.38,'#D8281C',t=.05)
def prevent_t():
    # khiên có đèn và khóa chặn kẻ trộm trước cửa nhà
    nhanho_t(-1.0,-.95,1.05,.5);O(chi_t([(.05,-1.8),(.05,1.45),(.45,1.45)],.05,0),.4,'#33475F',t=.07);O([(.32,1.45),(.58,1.45),(.68,1.25),(.22,1.25)],.35,'#33475F',t=.12);O([(.25,1.25),(.65,1.25),(1.3,-1.8),(-.1,-1.8)],.55,'#FFE9A0',t=.03)
    O(kin([(.05,.25),(-.42,.05),(-.42,-.45)],bez((-.42,-.45),((-.4,-.95),(-.1,-1.15),(.05,-1.25)),((.2,-1.15),(.5,-.95),(.52,-.45))),[(.52,.05)]),-.0,'#3F8069',t=.1);O(chi_t([(-.18,-.45),(.0,-.68),(.3,-.2)],.06,0),-.1,'#FFFFFF',t=.04)
    nguoi_t(1.18,-1.85,.8,CAM_t,.2,'soc',10,ao='#6E7890',duoi=0,them=trom_t,nga=8,tt=[(-.34,1.42),(-.65,1.6),(-.6,2.0)]) ;muiten_t([(.72,.35),(1.4,.75),(1.65,.6)],.06,.1,'#D8281C')
# ---------- chủ đề Tiền bạc và kinh doanh ----------
def cuahang_t(x,z,s,y,c='#C9402E',tuong='#F6E3BC',dong=0):
    """cửa hàng nhỏ, đáy ở z−.9s, đỉnh z+.95s, rộng ±1s"""
    def f():
        O(tay(-.95,-.9,.95,.6,.03),.05,tuong,t=.12);[O(kin([(-1.0+.4*i,.75),(-.6+.4*i,.75)],arc(-.8+.4*i,.4,.2,.14,0,-180,10)),-.08,c if i%2==0 else '#FFFFFF',t=.14) for i in range(5)];O(tay(-.7,.72,.7,.98,.04),-.02,c,t=.1)
        O(tay(-.82,-.55,.1,.2,.02),-.03,'#8FC9E0' if not dong else '#8E98AD',t=.03);O(tay(.28,-.9,.75,.2,.02),-.03,'#7A3D2C' if not dong else '#6E7890',t=.04)
    nhom_t(f,x,z,s,y)
def cotbd_t(x,z,H,y,w=.26,k=.4,c='#5FA585'):
    for i,h in enumerate(H):O(tay(x+i*k-w/2,z,x+i*k+w/2,z+h,.02),y,c,t=.12)
def nhabank_t(x,z,s,y):nhom_t(lambda:(O([(-1.0,.45),(1.0,.45),(0,1.0)],0,'#5B7390',t=.16),O(tay(-.92,.3,.92,.46,.02),-.02,'#FBF5E6',t=.18),[O(tay(-.8+.4*i-.09,-.65,-.8+.4*i+.09,.32,.02),0,'#FBF5E6',t=.14) for i in range(5)],O(tay(-.85,-.65,.85,.32,.01),.12,'#8E98AD',t=.05),O(tay(-1.02,-.82,1.02,-.64,.02),-.03,'#C9CFD8',t=.2),xu_t(0,.66,.16,-.12)),x,z,s,y)
def profit_t():
    # bán được nhiều xu hơn tiền mua vào; phần dư được khoanh giữ lại
    cuahang_t(-1.0,1.05,.8,.5);O(tay(-1.75,-1.75,-.95,-1.62,.02),.3,'#7A3D2C',t=.2);O(tay(-.25,-1.75,.55,-1.62,.02),.3,'#7A3D2C',t=.2)
    coc_t(-1.35,-1.6,4,.32,.3);thung_t(-1.35,-.4,.45,.35);coc_t(.15,-1.6,9,.32,.3);O(ribbon([(-1.75,-.97),(.7,-.97)],.02),.0,'#D8281C',t=.02);O([ell(.15,-.35,.58,.62,44),ell(.15,-.35,.5,.54,42)],.0,'#3F8069',t=.05);muiten_t([(.72,-.2),(1.05,.0)],.07,.1,'#3F8069')
    nguoi_t(1.3,-1.85,.8,CAM_t,.2,'vui',0,ao='#C9402E',duoi=0,tt=[(-.34,1.42),(-.62,1.6),(-.55,2.0)],yt=-.4);tuitien_t(1.2,.98,.72,.3);muiten_t([(-.95,-1.2),(-.55,-1.2)],.05,.2,'#F0923A')
def investin_t():
    # bỏ tiền mua mảnh đất cắm cờ, sau này đất mọc lên nhà và tiền nhiều hơn
    O([(-1.0,-1.6),(1.7,-1.6),(1.35,-.7),(-.65,-.7)],.4,'#8FBF6A',t=.18);O([(-1.0,-1.62),(1.7,-1.62),(1.7,-1.85),(-1.0,-1.85)],.36,'#8A5A2C',t=.2);O(chi_t([(-.35,-1.2),(-.35,-.2)],.03,0),.1,'#7A3D2C',t=.04);O([(-.35,-.2),(-.35,-.55),(.1,-.38)],.1,'#D8281C',t=.03)
    O(ell(.75,-.95,.24,.08,22),.2,'#7A4A2C',t=.05);O(chi_t([(.75,-.95),(.75,.15)],.05,0),.2,'#3F8069',t=.06);[la_t(.75+q*.22,-.35+.2*(q>0),.5,.15,-q*50) for q in(-1,1)];[xu_t(.75+a,b,.21,.1) for a,b in((-.42,.3),(.42,.35),(0,.62),(-.32,.85),(.36,.88))]
    nguoi_t(-1.25,-1.85,.95,CAM_t,.1,'cuoi',0,ao='#33475F',duoi=0,yt=-.4,tp=[(.34,1.42),(.85,1.3),(1.35,1.2)]);[xu_t(.1+.0*i,-.55-.0*i,.17,-.2) for i in(0,)];muiten_t([(.08,-.72),(.35,-1.0),(.6,-.95)],.045,-.1,'#F0923A');muiten_t([(1.6,-.3),(1.6,1.2)],.08,.2,'#3F8069')
def loan_t():
    # ngân hàng đưa túi tiền cho sinh viên, mũi tên vòng về: phải trả lại
    nhabank_t(-.95,.75,.85,.5);truong_t(1.2,.75,.5,.5)
    nguoi_t(-1.05,-1.85,.85,DEN_t,.2,'cuoi',0,ao=VEST_t,duoi=0,yt=-.4,tp=[(.34,1.42),(.8,1.25),(1.05,1.25)]);caravat_t(-1.05,-1.85,.85,.16);nguoi_t(1.05,-1.85,.85,CAM_t,.2,'cuoi',0,ao='#E9B24A',duoi=0,them=mutn_t,yt=-.4,tt=[(-.34,1.42),(-.8,1.25),(-1.05,1.25)]);tuitien_t(0,-.75,.62,.0)
    muiten_t([(-.4,-.2),(0,-.05),(.4,-.2)],.055,.1,'#3F8069');muiten_t([(.42,-1.5),(0,-1.68),(-.42,-1.5)],.055,.1,'#D8281C')
def debt_t():
    # chìm dưới hố hóa đơn, chân đeo quả tạ, ví rỗng
    for i,(x,z,a) in enumerate(((-1.3,-1.2,-14),(-.7,-1.45,8),(1.35,-1.15,14),(.8,-1.45,-8),(0,-1.5,3),(-1.5,-.5,20),(1.5,-.45,-18))):to_t(x,z,.36,.46,.0-.03*i,a,lambda:(O(hop(-.22,.24,.22,.34,.01),-.03,'#D8281C',t=.02),dong_t(-.22,.22,.1,3,.12)))
    nguoi_t(0,-1.75,1.2,CAM_t,.4,'met',0,ao='#8E98AD',duoi=0,tt=[(-.34,1.4),(-.75,1.6),(-.62,2.0)],tp=[(.34,1.4),(.75,1.6),(.62,2.0)]);xu_t(-1.2,1.3,.3,.3);O(chi_t([(-1.52,1.02),(-.88,1.58)],.06,0),.15,'#D8281C',t=.04)
def income_t():
    # ngày lĩnh lương: phong bì tiền chảy vào ví, cột lương tăng dần
    g=lich_t(-1.3,1.25,.5,.45,.5,4,3);a,b=g(3,2);O(ell(a,b,.13,.13,16),.38,'#D8281C',t=.03);nguoi_t(-.85,-1.85,1.05,KEM_t,.2,'vui',0,ao='#5B93A6',duoi=0,them=no_t,yt=-.4,tp=[(.34,1.42),(.75,1.2),(1.0,1.1)],tt=[(-.34,1.42),(-.65,1.1),(-.35,.9)])
    O(tay(-.05,-1.15,.85,-.6,.06),.1,'#8A5A2C',t=.14);O(tay(.55,-.98,.88,-.78,.04),.0,'#7A3D2C',t=.05);[tien_t(.18+.24*i,-.45+.06*i,.5,.2+.02*i,70+14*i) for i in range(3)];muiten_t([(-.0,1.2),(.4,.9),(.42,.15)],.08,.3,'#3F8069');[xu_t(.0+.25*i,1.45-.3*i+.0,.13,.2) for i in range(0)]
    cotbd_t(1.05,-1.8,(.5,1.0,1.55),.4,.24,.3,'#5FA585');[xu_t(1.05+.3*i,-1.8+(.5,1.0,1.55)[i]+.18,.13,.35) for i in range(3)]
def expense_t():
    # tờ kê các khoản chi: nhà, ăn, điện, áo, mỗi dòng trừ đi một chồng xu; nhà tốn nhất; ví cạn, mèo xót
    O(kin([(-1.75,1.8),(.45,1.8),(.45,-1.7)],[(.45-.2*i,-1.7-(.13 if i%2 else 0)) for i in range(1,11)],[(-1.75,-1.7)]),.5,'#FFFFFF',t=.08);O(tay(-1.5,1.42,.2,1.6,.02),.43,'#D8281C',t=.03)
    nhanho_t(-1.2,.75,.42,.35);cachua_t(-1.2,-.02,.23,.35);set_t(-1.2,-.62,.55,0,.35,'#F0B840');nhom_t(lambda:ao_t(0,0,.3,0,'#5B93A6',0),-1.2,-1.2,1,.35)
    for z,n in((.75,5),(-.02,2),(-.62,1),(-1.2,2)):O(hop(-.78,z-.035,-.58,z+.035,.01),.4,'#D8281C',t=.03);[xu_t(-.38+.17*i,z,.14,.38-.03*i) for i in range(n)]
    O(ribbon([(-1.6,.32),(.3,.32)],.012),.42,'#8E98AD',t=.02);nguoi_t(1.15,-1.85,.95,CAM_t,.2,'met',0,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.6,1.1),(-.3,.95)],tp=[(.34,1.4),(.6,1.1),(.3,.95)]);O(tay(.82,-1.05,1.48,-.62,.05),-.3,'#8A5A2C',t=.14);O(tay(1.25,-.92,1.52,-.76,.03),-.42,'#7A3D2C',t=.05)
    muiten_t([(1.15,.95),(.95,1.35),(.55,1.2)],.07,.2,'#D8281C')
def launch_t():
    # kéo tấm vải đỏ khỏi sản phẩm mới trên sân khấu, đèn rọi, khán giả chụp ảnh
    [O([(q*1.5-.08,1.8),(q*1.5+.08,1.8),(.75-q*.0,-.9),(-.55,-.9)],.75-.02*q,'#FFE9A0',t=.02) for q in(-1,1)];O(tay(-1.7,-1.35,1.7,-1.0,.04),.5,'#33475F',t=.3);O(tay(-.35,-1.0,.65,-.6,.03),.3,'#C9CFD8',t=.2);dt_t(.15,.25,.78,.25,lambda:([O([(0,.0),(.42*math.cos(a),.42*math.sin(a)),(.42*math.cos(a+.3),.42*math.sin(a+.3))],-.1,'#FBF5E6',t=.02) for a in [k*.785 for k in range(8)]],O(ell(0,0,.2,.2,22),-.14,'#F0923A',t=.03)))
    O(kin(bez((.75,1.35),((1.0,1.2),(1.15,.9),(1.4,.75)),((1.7,.3),(1.75,-.4),(1.65,-.95)),((1.3,-.8),(1.1,-.98),(.85,-.9)),((1.1,-.2),(1.0,.6),(.75,1.35)))),.1,'#D8281C',t=.12)
    nguoi_t(-1.05,-1.0,.72,CAM_t,.2,'vui',0,ao='#4A4660',duoi=0,tp=[(.34,1.42),(.8,1.45),(1.05,1.6)],yt=-.45);[sao_t(x,z,.15,.2,'#F0B840') for x,z in((-.45,1.45),(.35,1.6),(-.3,.85))]
    for x,m in((-1.2,DEN_t),(-.4,CAM_t),(.4,KEM_t),(1.2,DEN_t)):
        c=('#DD8A3C','#A8501F') if m is CAM_t else ('#2C2A39','#4A4660') if m is DEN_t else('#F8EBCF','#DD8A3C');s=.3;z=-1.62;O(ell(x,z,s,s*.8,30),.0,c[0],t=.08);[O([(x+q*s*.92,z+s*.3),(x+q*s*.85,z+s*1.3),(x+q*s*.2,z+s*.75)],.01,c[0],t=.06) for q in(-1,1)]
def competitor_t():
    # hai quán cạnh nhau lườm nhau, quán bên kia hạ giá kéo hết khách
    cuahang_t(-.95,.65,.88,.5,'#5B93A6');cuahang_t(.95,.65,.88,.5,'#C9402E');nguoi_t(-1.35,-1.75,.78,CAM_t,.2,'gian',5,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.72,1.1),(-.35,.85)],tp=[(.34,1.4),(.72,1.1),(.35,.85)]);nguoi_t(.35,-1.75,.78,DEN_t,.2,'lieT',-5,ao='#C9402E',duoi=0,tt=[(-.34,1.4),(-.72,1.1),(-.35,.85)],tp=[(.34,1.4),(.72,1.1),(.35,.85)])
    set_t(-.5,.35,.9,0,-.1,'#F0B840');nhom_t(lambda:(O([(-.35,.2),(.2,.2),(.4,0),(.2,-.2),(-.35,-.2)],0,'#F0B840',t=.05),O(ell(.22,0,.05,.05,10),-.04,'#7A3D2C',t=.02),muiten_t([(-.1,.14),(-.1,-.15)],.045,-.05,'#D8281C')),1.55,1.55,.75,.2,15)
    for i,(x,m) in enumerate(((1.0,KEM_t),(1.38,CAM_t),(1.72,DEN_t))):nguoi_t(x,-1.8+.08*i,.42,m,.1+.1*i,'cuoi',0,ao=['#E9B24A','#3F8069','#F08CA0'][i],duoi=0)
def bankrupt_t():
    # cửa hàng đóng ván chéo, chủ ngồi lộn túi rỗng, biểu đồ cắm đầu
    cuahang_t(-.6,.55,1.2,.5,'#8E98AD','#C9C2B2',1)
    for a,b,w in((.0,.35,18),(-.12,.35,-18)):nhom_t(lambda:O(hop(-1.0,-.08,1.0,.08,.02),0,'#B4864C',t=.07),-.6,.32+a*.2,1,.2+a,w)
    O(chi_t([(.75,1.6),(1.0,1.25),(1.2,1.4),(1.7,.35)],.05,0),.3,'#D8281C',t=.05);O([(1.52,.42),(1.85,.5),(1.75,.15)],.29,'#D8281C',t=.05)
    nguoi_t(.75,-1.85,1.0,CAM_t,.1,'buon',0,ao='#33475F',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.72,1.1),(-.72,.72)],tp=[(.34,1.4),(.72,1.1),(.72,.72)]);[O([(.75+q*.5,-1.05),(.75+q*.68,-1.2),(.75+q*.7,-1.55),(.75+q*.5,-1.5)],-.3,'#FFFFFF',t=.05) for q in(-1,1)];nut_t([[(-1.4,1.0),(-1.25,.7),(-1.4,.45)]],.2)
def tax_t():
    # từ chồng tiền lương, một phần cắt ra nộp cho nhà nước để làm đường, trường, bệnh viện
    nhom_t(lambda:(O([(-1.0,.35),(1.0,.35),(0,.85)],0,'#C9402E',t=.14),[O(tay(-.8+.4*i-.08,-.55,-.8+.4*i+.08,.35,.02),0,'#FBF5E6',t=.12) for i in range(5)],O(tay(-.9,-.55,.9,.35,.01),.1,'#E9C98A',t=.05),O(tay(-1.05,-.72,1.05,-.54,.02),-.02,'#C9CFD8',t=.18),day_t([(0,.8),(0,1.35)],.0,.02),O([(0,1.35),(0,1.08),(.4,1.21)],0,'#D8281C',t=.03)),.75,.45,.95,.5)
    nguoi_t(-1.2,-1.85,.95,CAM_t,.2,'chan',0,ao='#E9B24A',duoi=0,yt=-.4,tp=[(.34,1.42),(.8,1.2),(1.0,1.05)]);coc_t(-.0,-1.75,6,.28,.2)
    O(tay(-.32,-.82,.35,-.8,.001),.1,'#D8281C',t=.01);coc_t(.05,-.55,2,.28,.15);muiten_t([(.38,-.5),(.75,-.5),(.78,-.3)],.06,.05,'#D8281C')
    O(tay(.6,-1.85,1.85,-.95,.05),.4,'#CFE6E0',t=.05);truong_t(.92,-1.75,.32,.3);nhom_t(lambda:(O(tay(-.3,-.3,.3,.35,.03),0,'#FFFFFF',t=.1),O(hop(-.05,-.05,.05,.25,.01),-.08,'#D8281C',t=.03),O(hop(-.15,.05,.15,.15,.01),-.085,'#D8281C',t=.03)),1.5,-1.38,.95,.3)
def inflation_t():
    # cùng một ổ bánh mì: trước một xu, giờ cả chồng xu; mũi tên lên
    lm=lambda x,z,s,y:nhom_t(lambda:(O(kin(bez((-.6,-.2),((-.75,.2),(-.4,.32),(0,.32)),((.4,.32),(.75,.2),(.6,-.2)))),0,'#D9A25C',t=.2),[O(chi_t([(-.32+.3*i,-.02),(-.18+.3*i,.2)],.03,0),-.12,'#A8722E',t=.03) for i in range(3)]),x,z,s,y)
    for i,(x,n) in enumerate(((-1.3,1),(-.2,4),(1.1,10))):lm(x,-1.55,.72,.2);coc_t(x,-1.2,n,.3,.3)
    muiten_t([(-1.45,.0),(-.4,.75),(.35,1.6)],.1,.4,'#D8281C');O(tay(-1.88,-1.88,1.88,-1.7,.03),.3,'#8A5A2C',t=.24);dau_t(-1.35,1.35,.42,CAM_t,.3,'soc')
def savings_t():
    # heo đất đầy xu để dành, xu bỏ vào từng ngày, mơ mở cửa hàng
    O(ell(-.35,-.85,1.0,.75,50),.2,'#F08CA0',t=.3);[O(hop(-.35+a-.13,-1.8,-.35+a+.13,-1.4,.05),.2,'#E07A90',t=.2) for a in(-.55,.55)];O(ell(.62,-.85,.24,.27,24),.0,'#E07A90',t=.12);[O(ell(.62+q*.08,-.85,.04,.07,10),-.1,'#8E3A50',t=.02) for q in(-1,1)];O(ell(.3,-.5,.06,.07,12),-.0,'#23222E',t=.03);O([(-.05,-.2),(.3,-.25),(.25,.15)],.0,'#E07A90',t=.08);O(ribbon(arc(-1.45,-.7,.14,.14,0,300,16),.04),.2,'#E07A90',t=.06);O(hop(-.65,-.17,-.25,-.1,.02),.0,'#8E3A50',t=.04)
    xu_t(-.45,.25,.26,.1);muiten_t([(-.45,.95),(-.45,.6)],.06,.1,'#F0923A');nguoi_t(1.3,-1.85,.8,CAM_t,.2,'cuoi',0,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.7,1.6),(-.95,1.9)]);nghi_t([(1.25,.68,.07)],.95,1.3,.4,.85,.5);cuahang_t(.95,1.3,.42,.25);g=lich_t(-1.3,1.25,.45,.45,.4,4,3);[xu_t(*g(i,j),.06,.3) for i in range(4) for j in range(3)]
def negotiate_t():
    # người mua trả một ít xu, người bán đòi nhiều xu, quả dừa giữa quầy
    ban2_t(-.75,.75,-1.0,.1);O(ell(0,-.62,.42,.36,34),.0,'#3F8069',t=.2);[O(ribbon(arc(0,-.62,.12+.16*i,.35,60,-60,12),.02),-.12,'#8FBF6A',t=.02) for i in(0,1)]
    for q,m,c,n in((-1,CAM_t,'#E9B24A',2),(1,DEN_t,'#C9402E',6)):
        nguoi_t(q*1.15,-1.85,1.0,m,.2,'tuT' if q<0 else 'liec',-q*4,ao=c,duoi=0,yt=-.4,tt=[(-.34,1.4),(-.7,1.1),(-.4,.85)] if q<0 else [(-.34,1.4),(-.65,1.2),(-.9,1.4)],tp=[(.34,1.4),(.65,1.2),(.9,1.4)] if q<0 else [(.34,1.4),(.7,1.1),(.4,.85)]);noi_t(q*1.0,1.4,.68,.4,.4,(q*1.05,.85));[xu_t(q*1.0+(i%3-((min(n,3)-1)/2))*.36,1.4+(.0 if n<4 else .17-.34*(i//3)),.15,.3) for i in range(n)]
    muiten_t([(-.25,.2),(.25,.2)],.05,.3,'#F0923A');muiten_t([(.25,-.05),(-.25,-.05)],.05,.3,'#3F8069')
def contract_t():
    # tờ hợp đồng nhiều điều khoản, bút ký dưới cùng, con dấu, hai bàn tay bắt
    to_t(-.15,.15,1.15,1.6,.4,0,lambda:(O(hop(-.6,1.12,.6,1.28,.02),-.04,'#33475F',t=.02),dong_t(-.9,.9,.85,8,.19,-.04,'#8E98AD',.026)))
    O(ribbon([(-1.05,-1.05),(-.2,-1.05)],.02),.33,'#33475F',t=.02);O(chi_t([(-1.0,-.95),(-.85,-.7),(-.8,-1.0),(-.62,-.75),(-.55,-.98),(-.35,-.85),(-.25,-.92)],.025),.3,'#23507A',t=.02);but_t(.12,-.62,.95,.1,-38);O(ell(.68,-1.0,.27,.27,28),.3,'#D8281C',t=.05);O(sao_p(.68,-1.0,.14),.24,'#FBF5E6',t=.02);[O([(.6+q*.1,-1.2),(.76+q*.1,-1.2),(.8+q*.18,-1.6),(.68+q*.18,-1.52),(.56+q*.18,-1.6)],.32,'#D8281C',t=.02) for q in(-1,1)]
    nguoi_t(1.42,-1.85,.62,CAM_t,.0,'tuT',-6,ao=VEST_t,duoi=0,**OM_t)
def entrepreneur_t():
    # mèo trẻ có ý tưởng, tự mở tiệm đầu tiên, tay cầm kéo cắt băng
    cuahang_t(.75,.45,1.05,.5,'#F0923A');nguoi_t(-.75,-1.85,1.12,CAM_t,.2,'vui',0,ao=VEST_t,duoi=0,yt=-.4,tt=[(-.34,1.4),(-.72,1.1),(-.35,.85)],tp=[(.34,1.42),(.8,1.45),(1.05,1.7)]);caravat_t(-.75,-1.85,1.12,.14,'#F0923A')
    O(ell(-1.2,1.42,.28,.28,26),.4,'#F0D060',t=.08);O(hop(-1.31,1.02,-1.09,1.17,.03),.38,'#8E98AD',t=.08);[O(chi_t([(-1.2+.38*math.cos(a),1.42+.38*math.sin(a)),(-1.2+.5*math.cos(a),1.42+.5*math.sin(a))],.022,0),.4,'#F0923A',t=.03) for a in(.0,.7,2.44,3.14)]
    O(ell(-.75,-1.82,.85,.1,30),.6,'#F0D060',t=.04);muiten_t([(-.3,1.85),(-.62,1.45)],.1,.05,'#D8281C');muiten_t([(.35,-1.1),(.75,-.75)],.06,.1,'#3F8069');coc_t(1.45,-1.75,6,.26,.2);coc_t(.95,-1.75,3,.26,.2)
def demand_t():
    # đám đông giơ tay giơ tiền đòi mua gạo, bao gạo chẳng còn mấy; cột tăng
    bg=lambda x,z,s,y:nhom_t(lambda:(O(kin(bez((-.35,.45),((-.55,.1),(-.5,-.5),(-.35,-.5)),(.35,-.5),((.5,-.5),(.55,.1),(.35,.45)))),0,'#E4D3A8',t=.2),O(chi_t([(-.35,.42),(.35,.42)],.05,0),-.08,'#B4764C',t=.05),[O(ell(a,b,.05,.1,10),-.12,'#FFFFFF',t=.03) for a,b in((-.12,-.1),(.05,.02),(.15,-.18))]),x,z,s,y)
    O(tay(.55,-1.85,1.85,-1.0,.03),.4,'#8A5A2C',t=.24);bg(1.2,-.6,.8,.3);cotbd_t(.6,.3,(.35,.65,1.0),.6,.24,.32,'#5FA585');muiten_t([(.45,.95),(1.6,1.7)],.07,.45,'#D8281C')
    for i,(x,z,s,m,y) in enumerate(((-1.45,-1.1,.62,DEN_t,.5),(-.75,-1.1,.62,KEM_t,.52),(-.05,-1.1,.62,CAM_t,.5),(-1.35,-1.85,.68,CAM_t,.2),(-.55,-1.85,.68,DEN_t,.18),(.2,-1.85,.68,KEM_t,.2))):nguoi_t(x,z,s,m,y,'hat',6,ao=['#C9402E','#E9B24A','#5B93A6','#3F8069','#F08CA0','#F0923A'][i],duoi=0,tp=[(.34,1.42),(.76,1.65),(.9,2.2)],yt=-.35);tien_t(x+s*.95,z+s*2.4,.34,y-.3,14) if i<6 else None
def runabusiness_t():
    # bà chủ nhiều tay: tính tiền, hàng hóa, nhân viên, điện thoại quanh cửa tiệm
    cuahang_t(0,1.15,.75,.6);nguoi_t(0,-1.85,1.05,CAM_t,.2,'met',0,ao=VEST_t,duoi=0,yt=-.4,tt=[(-.34,1.42),(-.8,1.35),(-1.0,1.6)],tp=[(.34,1.42),(.8,1.35),(1.0,1.6)]);caravat_t(0,-1.85,1.05,.14)
    thung_t(-1.35,.35,.5,.3);dienthoai_t(1.35,.35,.5,.3);coc_t(-1.35,-1.75,4,.24,.3);cotbd_t(1.1,-1.75,(.3,.55,.8),.3,.16,.22)
    
# ---------- chủ đề Khoa học ----------
def blu_t(ve):
    """kính bảo hộ"""
    ve([hop(-.76,1.84,.76,2.36,.12),ell(-.37,2.1,.28,.22,24),ell(.37,2.1,.28,.22,24)],-.55,'#4FA0A0',t=.04)
def binh_t(x,z,s,y,c,muc=.5):
    """bình tam giác đựng nước màu"""
    nhom_t(lambda:(O([(-.12,.6),(.12,.6),(.12,.2),(.48,-.55),(-.48,-.55),(-.12,.2)],.03,'#DCEBEE',t=.06),O([(-.12-.36*muc*1.1+.02,.2-.75*(1-muc)-.05),(.12+.36*muc*1.1-.02,.2-.75*(1-muc)-.05),(.43,-.51),(-.43,-.51)],-.03,c,t=.05),O(hop(-.17,.56,.17,.66,.03),-.0,'#B8CDD4',t=.09),[O(ell(a,b,.045,.045,10),-.08,'#FFFFFF',t=.02) for a,b in((-.1,-.3),(.12,-.38),(.04,-.18))]),x,z,s,y)
def ongn_t(x,z,s,y,c):nhom_t(lambda:(O(kin([(-.11,.5)],arc(0,-.4,.11,.11,180,360,12),[(.11,.5)]),.02,'#DCEBEE',t=.07),O(kin([(-.08,.05)],arc(0,-.4,.08,.08,180,360,12),[(.08,.05)]),-.03,c,t=.05)),x,z,s,y)
def hienvi_t(x,z,s,y):nhom_t(lambda:(O(tay(-.5,-.9,.5,-.72,.05),0,'#33475F',t=.24),O(ribbon(arc(-.02,-.2,.5,.55,-80,70,20),.09),.05,'#5B7390',t=.12),O(tay(-.42,-.42,.25,-.33,.02),-.02,'#33475F',t=.16),nhom_t(lambda:(O(tay(-.12,-.3,.12,.55,.03),0,'#5B7390',t=.16),O(tay(-.09,.55,.09,.75,.02),0,'#23222E',t=.13),O(tay(-.08,-.48,.08,-.3,.02),0,'#23222E',t=.13)),-.05,.2,1,-.03,18)),x,z,s,y)
def experiment_t():
    # đổ hai chất vào nhau, bình sủi bọt phun khói
    ban2_t(-1.75,1.75,-1.05,.2);nguoi_t(-.75,-1.85,1.12,CAM_t,.5,'soc',4,ao='#FFFFFF',duoi=0,them=blu_t,yt=-.4,tp=[(.34,1.42),(.85,1.5),(1.05,1.75)],tt=[(-.34,1.42),(-.75,1.3),(-.8,1.0)]);nhom_t(lambda:ongn_t(0,0,.9,0,'#D8281C'),.5,.28,1,-.0,-115);[giot_t(.88,-.02-.17*i,.05,-.02,'#D8281C') for i in(0,1)]
    binh_t(.85,-.62,.95,-.0,'#8FBF6A',.7);[O(ell(a,b,r,r,20),.15-.02*i,c,t=.06) for i,(a,b,r,c) in enumerate(((1.1,.45,.2,'#BFE0A0'),(1.38,.75,.28,'#CFE6B8'),(1.0,.95,.25,'#DDF0CC'),(1.35,1.3,.32,'#E6F4DA')))];ongn_t(-1.45,-.58,.8,.0,'#5B93A6');ongn_t(-1.2,-.58,.8,.0,'#F0B840')
def research_t():
    # vùi đầu tra cứu: chồng sách, ghi chép, kính lúp, bảng số liệu
    ban2_t(-1.8,1.8,-1.05,.2);nguoi_t(0,-1.75,1.12,CAM_t,.5,'xuong',0,ao='#FFFFFF',duoi=0,them=kinh_t,yt=-.4,tt=[(-.34,1.4),(-.65,1.05),(-.42,.8)],tp=[(.34,1.4),(.7,1.1),(.62,.85)])
    for i,c in enumerate(('#C9402E','#3F8069','#5B93A6','#E9B24A','#6E5A8A')):O(tay(-1.7+.05*(i%2),-1.02+.2*i,-.8+.05*(i%2),-.84+.2*i,.02),.1,c,t=.26)
    to_t(-.1,-.92,.5,.24,-.1,0,lambda:dong_t(-.35,.35,.1,2,.1));lup_t(.42,-.78,.42,-.25);hienvi_t(1.25,-.3,.78,.1);O(tay(-1.75,.75,-.75,1.7,.03),.6,'#FFFFFF',t=.05);O(chi_t([(-1.6,.95),(-1.35,1.25),(-1.15,1.12),(-.9,1.52)],.035,0),.54,'#D8281C',t=.03);O(tay(.8,.8,1.75,1.7,.03),.6,'#FFFFFF',t=.05);cotbd_t(1.0,.92,(.3,.5,.4),.54,.16,.25,'#5B93A6')
def discover_t():
    # vén lá rừng, lần đầu gặp con vật lạ chưa ai biết
    O(tay(-1.88,-1.88,1.88,-1.5,.04),.7,'#6FAE5E',t=.08);[la_t(x,z,s,.55+.1*x,a,c) for x,z,s,a,c in((1.35,.85,1.0,60,'#3F8069'),(1.3,.2,.95,100,'#5FA585'),(.5,1.2,1.0,-5,'#3F8069'),(1.0,1.3,1.0,30,'#5FA585'))]
    nhom_t(lambda:(O(ell(0,-.3,.4,.42,30),0,'#8E6AC0',t=.16),O(ell(0,.25,.42,.36,30),-.05,'#8E6AC0',t=.16),[O(ell(q*.17,.3,.13,.15,20),-.15,'#FFFFFF',t=.04) for q in(-1,1)],[O(ell(q*.17,.28,.06,.08,14),-.19,'#23222E',t=.02) for q in(-1,1)],[(O(chi_t([(q*.15,.55),(q*.3,.85)],.03,0),0,'#8E6AC0',t=.04),O(ell(q*.32,.9,.08,.08,12),-.02,'#F0B840',t=.06)) for q in(-1,1)],O(ribbon(arc(0,.15,.12,.08,200,340,10),.02),-.15,'#23222E',t=.02),[O(ell(a,b,.07,.07,12),-.1,'#F0D060',t=.02) for a,b in((-.18,-.25),(.15,-.4),(.05,-.12))]),.95,-.95,.95,.2)
    nguoi_t(-.85,-1.85,1.1,CAM_t,.2,'soc',6,ao='#B4864C',duoi=0,yt=-.4,tp=[(.34,1.42),(.8,1.5),(1.05,1.85)],them=lambda ve:(ve([kin(arc(0,2.46,.52,.46,0,180,24))],-.42,'#C48F4C',t=.06),ve([ell(0,2.44,.98,.13,30)],-.48,'#B4764C',t=.05)));la_t(.42,.35,1.0,-.15,-35,'#3F8069')
    [O(chi_t([(.95+.85*math.cos(a),-.7+.95*math.sin(a)),(.95+1.0*math.cos(a),-.7+1.12*math.sin(a))],.03,0),.1,'#F0B840',t=.03) for a in(.5,1.0,1.57,2.2)]
def bongden_t(x,z,s,y):nhom_t(lambda:(O(kin(bez((-.16,-.35),((-.18,-.1),(-.42,-.0),(-.42,.25)),((-.42,.8),(.42,.8),(.42,.25)),((.42,.0),(.18,-.1),(.16,-.35)))),0,'#F0D060',t=.14),O(ribbon([(-.12,-.3),(-.12,.15),(0,.3),(.12,.15),(.12,-.3)],.025),-.09,'#E08A2A',t=.03),O(tay(-.18,-.62,.18,-.35,.04),0,'#8E98AD',t=.14)),x,z,s,y)
def invention_t():
    # người tiền sử vừa làm ra bánh xe đầu tiên, bóng đèn ý tưởng
    O(tay(-1.88,-1.88,1.88,-1.62,.03),.6,'#C9A878',t=.08);O(ell(.85,-.85,.8,.8,48),.2,'#A9A499',t=.22);O(ell(.85,-.85,.62,.62,44),.08,'#C2BDB0',t=.03);O(ell(.85,-.85,.16,.16,22),.04,'#4A4660',t=.04);[O(chi_t(P,.02,0),.05,'#8E887A',t=.02) for P in([(.4,-.6),(.55,-.5)],[(1.1,-1.25),(1.3,-1.15)],[(.6,-1.25),(.7,-1.1)])]
    nguoi_t(-.8,-1.8,1.12,CAM_t,.2,'vui',0,ao='#C48F4C',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.82,1.45),(-1.0,1.85)],tp=[(.34,1.42),(.75,1.2),(.98,1.2)],them=lambda ve:(ve([hop(-.35,2.62,.35,2.74,.05)],-.45,'#FFFFFF',t=.08),[ve([ell(q*.36,p,.08,.08,10)],-.46,'#FFFFFF',t=.08) for q in(-1,1) for p in(2.62,2.74)]));nhom_t(lambda:(O(chi_t([(0,-.4),(0,.3)],.05,0),0,'#7A3D2C',t=.06),O([(-.3,.45),(.3,.42),(.22,.1),(-.22,.12)],-.05,'#8E98AD',t=.12)),-1.62,-1.3,.7,.0,15)
    [O(ell(-.62+a,-.62+b,.06,.06,10),.0,'#7A4A2C',t=.03) for a,b in((-.2,-.1),(.1,.05),(-.35,-.35),(.2,-.3))];bongden_t(.35,1.15,.72,.3);[O(chi_t([(.35+.52*math.cos(a),1.32+.52*math.sin(a)),(.35+.68*math.cos(a),1.32+.68*math.sin(a))],.03,0),.3,'#F0923A',t=.03) for a in(-.3,.3,2.84,3.44)];muiten_t(arc(.85,-.85,1.0,1.0,75,20,8),.06,.1,'#F0923A')
def laboratory_t():
    # căn phòng thí nghiệm: tủ hóa chất, kính hiển vi, bình đun, mèo áo trắng
    O(tay(-1.88,-1.88,1.88,1.6,.04),.9,'#CFE6E0',t=.06);O(tay(-1.88,-1.88,1.88,-1.3,.02),.82,'#8E98AD',t=.05)
    for j in range(2):
        O(hop(-1.7,.55+.55*j,1.7,.63+.55*j,.02),.6,'#7A4A2C',t=.2)
        for i in range(6):x=-1.4+.56*i;c=['#D8281C','#5B93A6','#8FBF6A','#F0B840','#8E6AC0','#F0923A'][(i+2*j)%6];binh_t(x,.82+.55*j,.34,.5,c,.7) if (i+j)%2 else ongn_t(x,.8+.55*j,.4,.5,c)
    O(tay(-1.8,-1.0,1.8,-.8,.02),.1,'#FBF5E6',t=.3);O(tay(-1.7,-1.8,1.7,-1.0,.02),.2,'#5B93A6',t=.2);hienvi_t(-1.3,-.25,.62,.0);binh_t(-.65,-.52,.5,.0,'#D8281C',.6);binh_t(1.35,-.42,.62,.0,'#8FBF6A',.7);ongn_t(.9,-.6,.45,.0,'#F0B840')
    nguoi_t(.2,-1.65,.88,CAM_t,.4,'cuoi',0,ao='#FFFFFF',duoi=0,them=blu_t,tt=[(-.34,1.4),(-.65,1.15),(-.7,1.3)])
def cure_t():
    # trước ốm run trên giường, uống thuốc, sau khỏe nhảy lên
    khung_t(-1.12,.35,.72,1.1,.5,'#6E7890','#C9D0DA');nguoi_t(-1.12,-.7,.62,CAM_t,.3,'met',0,ao='#8E98AD',duoi=0);nhietke_t(-.72,.55,.42,.0,20);[O(ell(-1.12+a,1.18+b,.06,.06,10),.3,'#8FBF6A',t=.03) for a,b in((-.35,0),(0,.08),(.32,-.05))]
    nhom_t(lambda:(O(tay(-.3,-.5,.3,.3,.07),0,'#F0923A',t=.16),O(tay(-.22,.32,.22,.52,.03),0,'#FFFFFF',t=.18),O(tay(-.26,-.35,.26,.12,.02),-.1,'#FFFFFF',t=.02),O(hop(-.05,-.28,.05,.05,.01),-.13,'#D8281C',t=.02),O(hop(-.17,-.165,.17,-.065,.01),-.135,'#D8281C',t=.02)),0,-1.2,1.0,.1);muiten_t([(-.32,.35),(.28,.35)],.09,.2,'#3F8069')
    khung_t(1.12,.35,.72,1.1,.5,'#3F8069','#FFE9A0');nguoi_t(1.12,-.62,.62,CAM_t,.3,'vui',0,ao='#D8281C',duoi=0,tt=[(-.34,1.42),(-.75,1.7),(-.72,2.2)],tp=[(.34,1.42),(.75,1.7),(.72,2.2)]);tim_t(1.12,-1.3,.018,.2);[O(ell(-1.12+a,-1.3,.15,.15,16),.2,'#8FBF6A',t=.08) for a in(0,)];[O(chi_t([(-1.12+.15*math.cos(a),-1.3+.15*math.sin(a)),(-1.12+.24*math.cos(a),-1.3+.24*math.sin(a))],.025,0),.21,'#5F8F4A',t=.04) for a in [k*.785 for k in range(8)]]
def vaccine_t():
    # ống tiêm và lọ thuốc tiêm vào tay mèo, khiên chặn vi trùng
    nguoi_t(-.7,-1.85,1.15,CAM_t,.2,'nhe',0,ao='#5B93A6',duoi=0,yt=-.4,tp=[(.34,1.42),(.72,1.15),(.7,.8)]);
    nhom_t(lambda:(O(tay(-.45,-.14,.35,.14,.03),0,'#DCEBEE',t=.14),O(tay(-.42,-.1,.05,.1,.02),-.08,'#5FC0A0',t=.03),O(hop(-.95,-.018,-.45,.018,.005),0,'#6E7890',t=.02),O(hop(.35,-.04,.75,.04,.01),0,'#8E98AD',t=.05),O(hop(.72,-.17,.8,.17,.02),0,'#8E98AD',t=.07),[O(hop(-.3+.15*i,.04,-.28+.15*i,.12,.005),-.1,'#33475F',t=.01) for i in range(4)]),.98,-.3,1.0,-.35,14)
    nhom_t(lambda:(O(tay(-.25,-.4,.25,.25,.06),0,'#DCEBEE',t=.14),O(tay(-.21,-.36,.21,.05,.03),-.08,'#5FC0A0',t=.03),O(tay(-.17,.27,.17,.48,.03),0,'#D8281C',t=.15)),1.05,-1.35,.95,.0)
    O(kin([(.55,1.75),(.1,1.6),(.1,1.2)],bez((.1,1.2),((.12,.75),(.4,.6),(.55,.52)),((.7,.6),(.98,.75),(1.0,1.2))),[(1.0,1.6)]),.4,'#3F8069',t=.1);O(chi_t([(.33,1.18),(.5,.98),(.8,1.42)],.06,0),.3,'#FFFFFF',t=.04)
    for x,z,r in((1.5,1.5,.17),(1.62,.85,.14),(1.25,.45,.0001)):O(ell(x,z,r,r,18),.4,'#8E6AC0',t=.09);[O(chi_t([(x+r*math.cos(a),z+r*math.sin(a)),(x+r*1.55*math.cos(a),z+r*1.55*math.sin(a))],r*.17,0),.41,'#6E4AA0',t=.04) for a in [k*.785 for k in range(8)]] if r>.01 else None
def analyze_t():
    # soi kính lúp vào biểu đồ, tách từng phần
    O(tay(-1.85,-.7,1.1,1.75,.05),.5,'#FFFFFF',t=.08);cotbd_t(-1.55,.35,(.4,.85,.6,1.1),.42,.22,.33,'#5B93A6');O(ribbon([(-1.75,.33),(-.25,.33)],.02),.4,'#33475F',t=.02)
    for a,b,c in((90,210,'#D8281C'),(210,300,'#F0B840'),(300,450,'#5FA585')):m=math.radians((a+b)/2);O(kin([(.5+.05*math.cos(m),1.05+.05*math.sin(m))],arc(.5+.05*math.cos(m),1.05+.05*math.sin(m),.45,.45,a,b,20)),.42,c,t=.05)
    O(chi_t([(-1.6,-.45),(-1.15,-.1),(-.7,-.3),(-.2,.1),(.35,-.15),(.95,.2)],.035,0),.42,'#D8281C',t=.03);nguoi_t(1.15,-1.85,1.02,CAM_t,.1,'liec',-6,ao='#FFFFFF',duoi=0,quay=-1,them=kinh_t,yt=-.4,tt=[(-.34,1.42),(-.85,1.2),(-1.2,1.25)],tp=[(.34,1.4),(.7,1.1),(.35,.88)])
    lup_t(-.62,-.15,1.05,.0,0);cotbd_t(-.85,-.4,(.3,.55),-.02,.17,.26,'#5B93A6');O(ribbon([(-.98,-.42),(-.3,-.42)],.018),-.03,'#33475F',t=.02);O(ell(-.4,-.05,.09,.09,14),-.05,'#D8281C',t=.03)
    to_t(-1.2,-1.35,.55,.42,.2,-4,lambda:([O(ell(-.35,.2-.2*i,.055,.055,12),-.03,['#D8281C','#F0B840','#5FA585'][i],t=.02) for i in range(3)],dong_t(-.2,.38,.2,3,.2)))
def tenlua2_t(x,z,s,y,a=0,m=1):
    def f():
        O(kin(bez((0,1.2),((.42,.7),(.42,-.1),(.28,-.6)),(-.28,-.6),((-.42,-.1),(-.42,.7),(0,1.2)))),0,'#FBF5E6',t=.2);O(kin([(-.24,.82)],bez((-.24,.82),((-.15,1.05),(-.05,1.15),(0,1.22)),((.05,1.15),(.15,1.05),(.24,.82)))),-.03,'#D8281C',t=.21);[O([(q*.3,-.1),(q*.62,-.75),(q*.26,-.55)],.04,'#D8281C',t=.1) for q in(-1,1)];O([ell(0,.3,.23,.23,26),ell(0,.3,.17,.17,24)],-.14,'#8E98AD',t=.05);O(ell(0,.3,.18,.18,24),-.11,'#8FC9E0',t=.02)
        if m:dau_t(0,.27,.17,CAM_t,-.18,'cuoi')
        lua_t(0,-1.15,.6,.06)
    nhom_t(f,x,z,s,y,a)
def spaceexploration_t():
    # tên lửa bay giữa các hành tinh, phi hành gia cắm cờ
    O(ell(0,0,1.85,1.85,70),.9,'#33406A',t=.06);[O(ell(1.7*r*math.cos(a),1.7*r*math.sin(a),.03,.03,8),.84,'#FFFFFF',t=.02) for r,a in((.9,.3),(.8,1.2),(.95,2.0),(.6,2.6),(.92,3.5),(.35,1.5),(.85,5.9),(.5,.2))]
    qd_t(-1.05,.85,.42,.7);tenlua2_t(.25,.55,.68,.4,-40);O(ell(0,-1.35,1.45,.5,50),.6,'#B8B4A8',t=.1);[O(ell(a,b,r,r*.45,18),.5,'#9A968A',t=.02) for a,b,r in((-.95,-1.2,.14),(.3,-1.55,.17),(.9,-1.2,.13))]
    nguoi_t(-.55,-1.22,.5,CAM_t,.2,'cuoi',0,ao='#FFFFFF',duoi=0,tp=[(.34,1.42),(.75,1.4),(1.0,1.45)],them=lambda ve:ve([ell(0,2.12,1.0,.98,40),ell(0,2.1,.83,.8,38)],-.55,'#FFFFFF',t=.07));O(chi_t([(.0,-1.25),(.0,-.15)],.025,0),.1,'#C9CFD8',t=.03);O([(.0,-.15),(.0,-.48),(.45,-.31)],.1,'#D8281C',t=.03)
    O(ell(1.2,-.5,.25,.25,26),.6,'#E08A5A',t=.1);O([ell(1.2,-.5,.45,.1,30),ell(1.2,-.5,.35,.06,28)],.45,'#F0D080',t=.03)
def planet_t():
    # một hành tinh có vành to, vài hành tinh nhỏ quay quanh mặt trời
    O(ell(0,0,1.85,1.85,70),.9,'#33406A',t=.06);[O(ell(1.75*r*math.cos(a),1.75*r*math.sin(a),.03,.03,8),.84,'#FFFFFF',t=.02) for r,a in((.9,.3),(.8,1.2),(.95,2.0),(.9,2.6),(.92,3.5),(.95,4.4),(.85,5.9),(.9,5.2))]
    for q in(0,1):nhom_t(lambda:O(ribbon(arc(0,0,1.45,.38,180 if q==0 else 0,360 if q==0 else 180,40),.13),0,'#F0D080',t=.05),.1,-.15,1,.0 if q==0 else .7,14)
    O(ell(.1,-.15,.88,.88,56),.35,'#E09A5A',t=.28)
    from shapely.geometry import Polygon
    B=Polygon(ell(.1,-.15,.87,.87,56))
    for z,c,w in((.25,'#F0C080',.12),(-.3,'#C9704A',.13),(-.68,'#F0C080',.08)):O(list(B.intersection(Polygon([(-1.0,z-w-.1),(1.2,z-w+.14),(1.2,z+w+.14),(-1.0,z+w-.1)])).exterior.coords)[:-1],.19,c,t=.02)
    O(ell(-1.15,1.0,.26,.26,28),.5,'#4F9CC4',t=.14);O(ell(1.1,1.15,.2,.2,26),.5,'#D8584A',t=.12);O(ell(-1.2,-1.05,.17,.17,22),.5,'#C9C2B2',t=.1)
def gravity_t():
    # Newton: táo rơi khỏi cây trúng đầu, mũi tên xuống trái đất
    cayto_t(-1.05,-1.0,1.75,.6);[O(ell(a,b,.11,.11,16),.3,'#D8281C',t=.1) for a,b in((-1.5,.95),(-.75,1.25),(-1.1,.6))];tao=lambda x,z,r,y:(O(ell(x-.3*r,z,.75*r,.9*r,22),y,'#D8281C',t=.14),O(ell(x+.3*r,z,.75*r,.9*r,22),y-.005,'#D8281C',t=.14),O(chi_t([(x,z+.7*r),(x+.12*r,z+1.25*r)],.1*r,0),y,'#7A3D2C',t=.04),la_t(x+.4*r,z+1.15*r,.9*r,y-.02,-60))
    tao(.45,1.15,.26,.1);[O(chi_t([(.45+a,1.52),(.45+a,1.8)],.025,0),.2,'#8E98AD',t=.03) for a in(-.2,0,.2)]
    from shapely.geometry import Polygon
    A=Polygon(ell(0,-3.1,2.6,2.0,90)).intersection(Polygon([(-1.88,-1.88),(1.88,-1.88),(1.88,0),(-1.88,0)]));O(list(A.exterior.coords)[:-1],.5,'#6FAE5E',t=.16)
    nguoi_t(.45,-1.6,.88,CAM_t,.2,'hoi',0,ao='#33475F',duoi=0);muiten_t([(1.4,1.35),(1.4,-.75)],.14,.2,'#F0923A')
def gene_t():
    # chuỗi xoắn kép, một đoạn được khoanh nối tới con mắt màu xanh
    P=lambda q,t:(-.75+.52*math.sin(t*2*math.pi*1.5+q*math.pi),-1.75+3.5*t)
    for i in range(16):t=(i+.5)/16;a,b=P(0,t),P(1,t);O(chi_t([a,b],.035,0),.35,['#F0B840','#5FA585','#F08CA0','#8E6AC0'][i%4],t=.05) if abs(a[0]-b[0])>.12 else None
    for q,c in((0,'#5B93A6'),(1,'#D8281C')):
        for k in range(24):t0,t1=k/24,(k+1.1)/24;d=math.cos((t0+.02)*2*math.pi*1.5+q*math.pi);O(chi_t([P(q,t0),P(q,min(t1,1))],.075,0),.35-.18*d,c,t=.07)
    O([ell(-.75,.6,.72,.34,40),ell(-.75,.6,.64,.27,38)],-.05,'#23222E',t=.05);muiten_t([(-.0,.6),(.42,.6)],.06,.1,'#23222E')
    O(kin(bez((.5,.6),((.8,1.15),(1.5,1.15),(1.85,.6)),((1.5,.05),(.8,.05),(.5,.6)))),.3,'#FFFFFF',t=.08);O(ell(1.17,.6,.33,.33,34),.2,'#3FA06A',t=.05);O(ell(1.17,.6,.15,.15,22),.14,'#23222E',t=.03);O(ell(1.27,.72,.06,.06,12),.1,'#FFFFFF',t=.02)
    dau_t(1.05,-.95,.62,KEM_t,.2,'soc')
def accurate_t():
    # bia: cả ba mũi tên cắm trúng hồng tâm
    for i,(r,c) in enumerate(((1.6,'#FBF5E6'),(1.28,'#5B93A6'),(.96,'#FBF5E6'),(.64,'#D8281C'),(.3,'#F0B840'))):O(ell(-.2,-.2,r,r,64),.5-.05*i,c,t=.06)
    for a,b,g in((-.2,-.2,0),(-.05,-.08,10),(-.32,-.1,-8)):
        g=math.radians(40+g);O(chi_t([(a,b),(a+1.25*math.cos(g),b+1.25*math.sin(g))],.035,0),.1-.02*a,'#7A3D2C',t=.05)
        e=(a+1.25*math.cos(g),b+1.25*math.sin(g));n=(-math.sin(g),math.cos(g));u=(math.cos(g),math.sin(g))
        for q in(-1,1):O([(e[0]-.25*u[0],e[1]-.25*u[1]),(e[0]+.12*u[0]+q*.14*n[0],e[1]+.12*u[1]+q*.14*n[1]),(e[0]+.35*u[0]+q*.14*n[0],e[1]+.35*u[1]+q*.14*n[1]),(e[0]+.1*u[0],e[1]+.1*u[1])],.05-.02*a,'#3F8069',t=.03)
    O(ell(1.35,-1.35,.45,.45,34),.0,'#3F8069',t=.08);O(chi_t([(1.13,-1.35),(1.3,-1.55),(1.6,-1.15)],.065,0),-.1,'#FFFFFF',t=.05)
def nhanqua_t(k):
    """vỏ chuối làm ngã: k=0 khoanh nguyên nhân, k=1 khoanh hậu quả"""
    c=('#D8281C','#B8B4A8')if k==0 else('#B8B4A8','#D8281C')
    for i,x in enumerate((-.98,.98)):O([ell(x,-.35,.86,1.2,54),ell(x,-.35,.86-(.1 if (i==k) else .04),1.2-(.1 if i==k else .04),52)],.4,c[i],t=.06);O(ell(x,-.35,.78,1.12,50),.6,'#FFE9A0' if i==k else '#ECE8DC',t=.03)
    muiten_t([(-.9,1.12),(0,1.62),(.85,1.15)],.08,.2,'#F0923A')
def vochuoi_t(x,z,s,y):nhom_t(lambda:([O(kin(bez((0,.25),((q*.3,.25),(q*.65,.05),(q*.8,-.3)),((q*.55,-.2),(q*.2,-.1),(0,-.0)))),.0-.01*q,'#F0C840',t=.07) for q in(-1,1)],O(kin(bez((-.1,.2),((-.15,-.1),(-.1,-.35),(0,-.42)),((.12,-.35),(.15,-.1),(.1,.2)))),-.06,'#F0D868',t=.06),O(tay(-.07,.2,.07,.48,.02),-.03,'#8A6A2C',t=.07)),x,z,s,y)
def cause_t():
    # vỏ chuối to, khoanh đỏ, mũi tên chỉ: nó gây ra cú ngã nhỏ mờ phía sau
    O([ell(-.65,-.55,1.2,1.2,60),ell(-.65,-.55,1.06,1.06,58)],.4,'#D8281C',t=.08);O(ell(-.65,-.55,1.08,1.08,58),.6,'#FFE9A0',t=.03);vochuoi_t(-.65,-.55,1.25,.1);muiten_t([(-.65,1.8),(-.65,.85)],.14,.1,'#D8281C')
    O(ell(1.2,.95,.66,.66,44),.6,'#E4E6EA',t=.03);O([ell(1.2,.95,.66,.66,44),ell(1.2,.95,.62,.62,42)],.5,'#A9AEB8',t=.04);nguoi_t(1.5,.62,.32,BAC_t,.3,'khocn',0,ao='#8E98AD',duoi=0,nga=-72,ct=[(-.2,.8),(-.5,.5),(-.4,.1)],cp=[(.2,.8),(.55,.6),(.7,.3)]);muiten_t([(.4,-.2),(1.05,-.15),(1.25,.2)],.05,.3,'#A9AEB8')
def effect_t():
    nhanqua_t(1);nhom_t(lambda:trang_t(0,0,.45,0),-.98,.05,1,.2);O(tay(-1.55,-.95,-.4,-.65,.05),.2,'#5B93A6',t=.14);dau_t(-1.25,-.52,.3,CAM_t,.05,'ngu');O(tay(-1.05,-.72,-.42,-.45,.08),.1,'#CFE6E0',t=.1)
    dau_t(.98,-.85,.55,CAM_t,.2,'vui');nao=[(.98+a,.22+b,r) for a,b,r in((-.27,.0,.22),(.0,.14,.24),(.27,.0,.22),(-.15,-.14,.2),(.15,-.14,.2))];[O(ell(a,b,r,r*.9,20),.2-.01*i,'#F0A0B0',t=.1) for i,(a,b,r) in enumerate(nao)];[O(ribbon(arc(.98+a,.2+b,.12,.1,20,200,10),.022),.06,'#C86A80',t=.02) for a,b in((-.22,.0),(.05,.12),(.22,-.08),(-.05,-.15))];[O(chi_t([(.98+.52*math.cos(a),.25+.42*math.sin(a)),(.98+.64*math.cos(a),.25+.54*math.sin(a))],.025,0),.2,'#F0923A',t=.03) for a in(.4,.95,1.57,2.2,2.75)]
def thuoc_t(x,z,s,y,a=0,n=9):nhom_t(lambda:(O(tay(-1.0,-.16,1.0,.16,.02),0,'#F0B840',t=.05),[O(hop(-.9+1.8*i/(n-1)-.012,.16-(.17 if i%2==0 else .1),-.9+1.8*i/(n-1)+.012,.15,.002),-.035,'#33475F',t=.015) for i in range(n)]),x,z,s,y,a)
def measure_t():
    # đo chiều dài con cá bằng thước, kẹp hai đầu
    ca_t(-.1,.55,1.25,.3,'#F0923A');thuoc_t(0,-.55,1.8,.2,0,17);[O(ribbon([(x,1.35),(x,-.3)],.018),.1,'#D8281C',t=.02) for x in(-1.35,1.15)];muiten_t([(-.1,1.45),(-1.3,1.45)],.05,.1,'#D8281C');muiten_t([(-.1,1.45),(1.1,1.45)],.05,.09,'#D8281C')
    nguoi_t(1.0,-1.88,.72,CAM_t,.0,'tuT',-6,ao='#FFFFFF',duoi=0,them=kinh_t,yt=-.35,tt=[(-.34,1.42),(-.75,1.6),(-.95,1.8)],tp=[(.34,1.42),(.7,1.6),(.75,1.9)]);to_t(-1.1,-1.4,.42,.34,.1,-6,lambda:dong_t(-.25,.25,.12,3,.13))

# ---------- chủ đề Văn hóa và du lịch ----------
def denlong_t(x,z,s,y,c='#D8281C'):nhom_t(lambda:(O(chi_t([(0,.3),(0,.55)],.02,0),.02,'#7A3D2C',t=.02),O(ell(0,0,.34,.3,28),0,c,t=.14),[O(ribbon(arc(0,0,.05+.13*i,.29,90*q-0,90*q+180,14),.012),-.09,'#F0B840',t=.015) for i in(1,) for q in(-1,1)],[O(hop(-.16,q*.29-.04,.16,q*.29+.04,.02),-.05,'#F0B840',t=.14) for q in(-1,1)],O(chi_t([(0,-.32),(0,-.6)],.03,0),0,'#F0B840',t=.03)),x,z,s,y)
def balolung_t(x,z,s,y,c='#3F8069'):nhom_t(lambda:(O(tay(-.42,-.55,.42,.45,.2),0,c,t=.22),O(tay(-.3,-.45,.3,-.05,.08),-.13,'#F0923A',t=.06),O(hop(-.07,-.12,.07,-.02,.02),-.18,'#F0B840',t=.03),O(ribbon(arc(0,.42,.14,.16,0,180,12),.03),.02,'#23222E',t=.05)),x,z,s,y)
def khachsan_t(x,z,s,y,c='#5B93A6'):
    """khách sạn có mái hiên và sao; đáy z−1s, đỉnh z+1.1s, rộng ±.75s"""
    nhom_t(lambda:(O(tay(-.72,-1.0,.72,.85,.04),0,c,t=.16),[O(tay(-.42+.42*i-.13,-.22+.36*j-.12,-.42+.42*i+.13,-.22+.36*j+.13,.02),-.1,'#F6DA90',t=.03) for i in range(3) for j in range(3)],O(tay(-.2,-1.0,.2,-.5,.02),-.1,'#7A3D2C',t=.04),O(tay(-.38,-.52,.38,-.4,.03),-.12,'#C9402E',t=.22),[sao_v(x0,.98,.13) for x0 in(-.36,0,.36)]),x,z,s,y)
def sao_v(x,z,r,y=0):O(sao_p(x,z,r),y,'#F0B840',t=.06)
def cauhoian_t(x,z,s,y):
    """chùa Cầu: cầu vòm mái ngói"""
    nhom_t(lambda:(O(kin([(-1.5,-.35)],[(-1.5,-.05),(1.5,-.05),(1.5,-.35)],arc(0,-.75,.55,.5,0,180,20)),0,'#C9785A',t=.2),[O(tay(q*1.15-.22,-.75,q*1.15+.22,-.3,.02),.0,'#B4664A',t=.2) for q in(-1,1)],O(tay(-1.2,-.05,1.2,.45,.02),.02,'#A93226',t=.14),[O(tay(-1.0+.5*i-.14,.02,-1.0+.5*i+.14,.38,.02),-.07,'#F6DA90',t=.03) for i in range(5)],O(kin(bez((-1.6,.4),((-1.2,.5),(-1.1,.75),(-.95,.85)),(.95,.85),((1.1,.75),(1.2,.5),(1.6,.4)))),-.03,'#5C5A62',t=.22),O(kin(bez((-.7,.82),((-.5,.9),(-.45,1.05),(-.38,1.12)),(.38,1.12),((.45,1.05),(.5,.9),(.7,.82)))),-.06,'#6E6C76',t=.22)),x,z,s,y)
def non_t(ve):
    """nón lá"""
    ve([[(-1.0,2.42),(0,3.05),(1.0,2.42),(0,2.3)]],-.5,'#EAD29A',t=.08)
def tradition_t():
    # ông bà, bố mẹ, con cháu năm nào cũng gói bánh chưng ngày Tết
    bc=lambda x,z,s,y:nhom_t(lambda:(O(tay(-.4,-.4,.4,.4,.04),0,'#3F8F4F',t=.24),[O(chi_t(P,.03,0),-.13,'#F0E0B0',t=.03) for P in([(-.4,.13),(.4,.13)],[(-.4,-.13),(.4,-.13)],[(-.13,-.4),(-.13,.4)],[(.13,-.4),(.13,.4)])]),x,z,s,y)
    for q in(-1,1):denlong_t(q*1.6,1.2,.62,.5)
    for i,(x,m,s,c,t) in enumerate(((-1.15,BAC_t,.95,'#8E4A34',kinh_t),(0,CAM_t,.92,'#C9402E',no_t),(1.15,CAM_t,.72,'#E9B24A',None))):nguoi_t(x,-1.6 if x<1 else -1.35,s,m,.5,'cuoi',0,ao=c,duoi=0,them=t,tt=[(-.34,1.35),(-.6,1.05),(-.3,.88)],tp=[(.34,1.35),(.6,1.05),(.3,.88)])
    ban2_t(-1.8,1.8,-1.05,.1);[bc(x,-.72,.72,.0) for x in(-1.15,0,1.1)];muiten_t([(-.9,1.35),(0,1.62),(.9,1.35)],.07,.4,'#F0923A')
def heritagesite_t():
    # chùa Cầu cổ trong vòng bảo vệ, đèn lồng, bia đá; bàn tay nâng niu
    O(ell(0,.1,1.75,1.55,70),.8,'#F6E3BC',t=.05);O([ell(0,.1,1.84,1.64,70),ell(0,.1,1.72,1.52,70)],.7,'#D9A030',t=.08);cauhoian_t(0,.1,.95,.4);nhom_t(lambda:nuoc_t(-.62,0,.3,'#8FC9E0',.05,-1.35,1.35),0,-.0,1,.5)
    for q in(-1,1):denlong_t(q*1.05,1.08,.42,.35)
    O(tay(-.62,-1.88,.62,-1.05,.1),.1,'#A9A499',t=.2);O(ell(0,-1.45,.27,.27,28),-.02,'#D9A030',t=.05);O(ell(0,-1.45,.2,.2,26),-.06,'#FBF5E6',t=.03);nhom_t(lambda:(O([(-.13,-.02),(.13,-.02),(0,.13)],0,'#D9A030',t=.02),O(hop(-.1,-.12,.1,-.01,.01),0,'#D9A030',t=.02)),0,-1.45,1,-.09)
def touristattraction_t():
    # cây cầu cong nổi tiếng, đông khách giơ máy chụp, ghim bản đồ
    nuoc_t(-.55,.6,.6,'#8FC9E0',.05);O(ribbon(arc(0,-.35,1.6,1.05,0,180,34),.13),.4,'#C9402E',t=.12);O(tay(-1.85,-.12,1.85,.06,.02),.42,'#8E98AD',t=.2);[O(ribbon([(x,.0),(x,-.35+1.05*math.sqrt(1-(x/1.6)**2))],.022),.45,'#C9402E',t=.03) for x in(-1.2,-.8,-.4,0,.4,.8,1.2)];ghim_t(0,1.35,.72,.2)
    for x,m,c in((-1.25,CAM_t,'#E9B24A'),(0,KEM_t,'#3F8069'),(1.25,DEN_t,'#C9402E')):nguoi_t(x,-1.88,.62,m,.0,'vui',0,ao=c,duoi=0,tt=[(-.34,1.4),(-.62,1.2),(-.3,1.3)],tp=[(.34,1.4),(.62,1.2),(.3,1.3)]);mayanh_t(x,-1.05,.5,-.35)
def souvenir_t():
    # quầy lưu niệm: nón lá, quạt, đèn lồng, tháp nhỏ; mèo mua một món cho mẹ
    O([(-1.75,1.35),(1.0,1.35),(1.15,.98),(-1.88,.98)],.4,'#E9B24A',t=.2);[O(hop(x-.05,-1.85,x+.05,1.0,.01),.5,'#7A3D2C',t=.08) for x in(-1.72,.95)]
    [O(hop(-1.75,z-.05,1.0,z+.05,.02),.45,'#8A5A2C',t=.3) for z in(-.95,.0)];O(tay(-1.8,-1.85,1.02,-1.65,.02),.45,'#8A5A2C',t=.3);denlong_t(-1.3,.6,.5,.3);O([(-.75,.2),(.05,.2),(-.35,.72)],.3,'#EAD29A',t=.08);O(kin([(.55,.1)],arc(.55,.1,.42,.42,20,160,16)),.3,'#D8281C',t=.04)
    nhom_t(lambda:cauhoian_t(0,0,.38,0),-1.05,-.55,1,.2);ao_t(-.1,-.55,.38,.25,'#5B93A6',0);nhom_t(lambda:(O(ell(0,.1,.3,.3,26),0,'#CFEAF0',t=.12),O(tay(-.25,-.3,.25,-.15,.03),0,'#7A3D2C',t=.18),thong_t(0,-.1,.3,-.1)),.6,-.6,.85,.2);[O(ell(x,-1.4,.16,.2,18),.2,c,t=.14) for x,c in((-1.3,'#C9402E'),(-.75,'#3F8069'),(-.2,'#5B93A6'))]
    nguoi_t(1.2,-1.88,.92,CAM_t,.0,'vui',-4,ao='#C9402E',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.62,1.2),(-.35,1.0)],tp=[(.34,1.4),(.62,1.2),(.3,1.0)]);denlong_t(1.2,-.95,.42,-.45,'#F0923A');nghi_t([(1.3,.72,.06)],1.4,1.2,.35,.45,.38);dau_t(1.4,1.12,.26,CAM_t,.2,'cuoi',them=no_t)
def festival_t():
    # múa lân, trống, đèn lồng, pháo hoa
    [O(chi_t([(x+.12*r*math.cos(a),z+.12*r*math.sin(a)),(x+.34*r*math.cos(a),z+.34*r*math.sin(a))],.03,0),.6,c,t=.03) for x,z,r,c in((-1.25,1.2,1.4,'#D8281C'),(.1,1.42,1.2,'#F0B840'),(1.3,1.15,1.4,'#5B93A6')) for a in [k*.628 for k in range(10)]]
    O(chi_t([(-1.85,.55),(-.9,.35),(0,.3),(.9,.35),(1.85,.55)],.02),.55,'#7A3D2C',t=.02);[denlong_t(x,.08,.36,.5,c) for x,c in((-1.35,'#D8281C'),(-.68,'#F0923A'),(.68,'#F0923A'),(1.35,'#D8281C'))]
    nhom_t(lambda:(O(ell(0,0,.8,.72,40),0,'#D8281C',t=.24),[O(ell(q*.36,.22,.22,.22,24),-.16,'#FFFFFF',t=.06) for q in(-1,1)],[O(ell(q*.36,.2,.11,.12,18),-.21,'#23222E',t=.03) for q in(-1,1)],[O(ribbon(arc(q*.36,.24,.28,.28,20,160,12),.06),-.18,'#F0B840',t=.06) for q in(-1,1)],O(kin(bez((-.55,-.2),((-.3,-.35),(.3,-.35),(.55,-.2)),((.45,-.62),(-.45,-.62),(-.55,-.2)))),-.16,'#7A1F16',t=.04),[O(hop(-.38+.2*i,-.36,-.24+.2*i,-.24,.01),-.2,'#FFFFFF',t=.03) for i in range(4)],O(ell(0,-.05,.13,.1,16),-.2,'#F0B840',t=.06),O(ell(0,.62,.16,.2,18),-.12,'#F0B840',t=.1),[O(ell(-.75+.25*i,.62-.0*i+.12*math.sin(i*.6+.2),.12,.12,14),.05,'#FBF5E6',t=.1) for i in range(7)]),-.2,-.72,.85,.2)
    for x in(-.55,.15):O(tay(x-.12,-1.75,x+.12,-1.25,.03),.25,'#F0B840',t=.12);O(ell(x,-1.78,.17,.08,16),.2,'#23222E',t=.12)
    O(tay(-1.75,-1.7,-1.1,-1.05,.08),.2,'#D8281C',t=.2);O(ell(-1.42,-1.05,.33,.08,22),.14,'#FBF5E6',t=.16);nguoi_t(1.3,-1.85,.72,CAM_t,.1,'vui',0,ao='#E9B24A',duoi=0,tt=[(-.34,1.42),(-.75,1.7),(-.72,2.2)],tp=[(.34,1.42),(.75,1.7),(.72,2.2)]);dau_t(-1.42,-.68,.3,KEM_t,.35,'vui')
def cultureshock_t():
    # du khách tròn mắt giữa nơi khác hẳn quê mình: cách chào, món lạ, xe chạy ngược
    qd_t(-1.3,1.3,.42,.5);maybay_t(-.55,1.55,.38,.4,-10);nguoi_t(0,-1.85,1.05,CAM_t,.2,'soc',0,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.8,1.55),(-.62,2.0)],tp=[(.34,1.42),(.8,1.55),(.62,2.0)]);vali_t(-.72,-1.5,.6,.1,'#E9B24A')
    noi_t(1.2,1.25,.6,.42,.4,(.75,.7));dia_t(1.2,1.12,.38,.3);nhom_t(lambda:(O(ell(0,0,.2,.15,18),0,'#6E4AA0',t=.08),[O(chi_t([(q*.12,.0),(q*.3,.12),(q*.34,-.05)],.022),.0,'#6E4AA0',t=.03) for q in(-1,1)],[O(ell(q*.07,.1,.04,.05,10),-.06,'#FFFFFF',t=.02) for q in(-1,1)]),1.2,1.2,.9,.15)
    for q,x in((-1,-1.4),(1,1.4)):nguoi_t(x,-1.6,.62,DEN_t,.3,'camon',-q*24,ao='#C9402E',duoi=0,nga=-q*18,them=non_t,tt=[(-.34,1.4),(-.45,1.15),(-.05,1.2)],tp=[(.34,1.4),(.45,1.15),(.05,1.2)])
    hoi_t(-.85,.95,.42,.2,'#D8281C');O(tay(.68,.72,.8,1.1,.04),.2,'#D8281C',t=.06);O(ell(.74,.58,.07,.07,12),.2,'#D8281C',t=.06)
def bookaroom_t():
    # điện thoại hiện giường đôi, chọn ngày, bấm nút xác nhận
    khachsan_t(1.15,.75,.95,.5);dt_t(-.55,.0,1.68,.3,lambda:(O(tay(-.46,.28,.46,.8,.04),-.08,'#F6E3BC',t=.02),nhom_t(lambda:(O(tay(-.4,-.12,.4,.08,.03),0,'#5B93A6',t=.05),O(tay(-.42,-.2,-.36,.3,.01),0,'#7A3D2C',t=.05),O(tay(.36,-.2,.42,.14,.01),0,'#7A3D2C',t=.05),[O(tay(-.33+.18*i,.06,-.18+.18*i,.17,.03),-.03,'#FFFFFF',t=.04) for i in range(2)]),0,.48,.9,-.11),[O(tay(-.42+.22*i,-.1-.2*j,-.26+.22*i,.05-.2*j,.02),-.08,'#D8281C' if (j==1 and i in(1,2)) else '#FFFFFF',t=.02) for i in range(4) for j in range(3)],O(tay(-.42,-.92,.42,-.68,.06),-.08,'#3F8069',t=.04),O(chi_t([(-.12,-.8),(-.03,-.87),(.14,-.72)],.035,0),-.13,'#FFFFFF',t=.02)))
    O(chi_t([(.85,-1.88),(.35,-1.55),(-.1,-1.35)],.17),-.05,'#DD8A3C',t=.08);O(ell(-.14,-1.33,.23,.21,24),-.12,'#F0B26A',t=.08);khoa_t(1.2,-1.05,.95,.2,-30)
    for x in(.9,1.45):dau_t(x,-.62,.26,CAM_t if x<1 else KEM_t,.3,'cuoi')
def accommodation_t():
    # các kiểu chỗ ở: khách sạn, nhà nghỉ, lều, đều có giường
    khachsan_t(-.95,.65,1.05,.5);nhanho_t(1.0,.75,.9,.5,'#F6E3BC');O([(-1.75,-1.75),(-.25,-1.75),(-1.0,-.6)],.4,'#F0923A',t=.14);O([(-1.22,-1.75),(-.78,-1.75),(-1.0,-1.0)],.3,'#7A3D2C',t=.03)
    O(tay(.15,-1.55,1.8,-1.2,.05),.2,'#5B93A6',t=.16);O(tay(.08,-1.75,.2,-.65,.02),.2,'#7A3D2C',t=.16);O(tay(1.74,-1.75,1.86,-1.0,.02),.2,'#7A3D2C',t=.16);O(tay(.24,-1.22,.7,-.98,.08),.1,'#FFFFFF',t=.12);dau_t(.52,-.88,.3,CAM_t,.0,'ngu');O(kin(bez((.7,-1.22),((.8,-.85),(1.6,-.85),(1.74,-1.22)))),.06,'#CFE6E0',t=.16);trang_t(.05,1.45,.24,.4)
def itinerary_t():
    # tờ lịch trình: các chặng nối nhau theo giờ, mỗi chặng một điểm
    O(tay(-1.7,-1.85,1.15,1.85,.06),.5,'#FFFFFF',t=.08);O(tay(-1.7,1.5,1.15,1.85,.04),.43,'#5B93A6',t=.03);N=[(-1.2,1.05),(.5,.55),(-1.1,-.05),(.5,-.65),(-1.1,-1.3)]
    for i in range(4):
        (a,b),(c,d)=N[i],N[i+1]
        for k in range(1,7):t=k/7;O(ell(a+(c-a)*t,b+(d-b)*t,.045,.045,10),.42,'#D8281C',t=.02)
    for i,(a,b) in enumerate(N):O(ell(a,b,.34,.31,30),.4,['#CFE6E0','#F6D0B0','#FFE9A0','#CFE6E0','#F6D0B0'][i],t=.04)
    maybay_t(-1.2,1.05,.3,.28);nhom_t(lambda:khachsan_t(0,0,.24,0),.5,.55,1,.3);nhom_t(lambda:cauhoian_t(0,0,.18,0),-1.1,-.08,1,.3);nhom_t(lambda:(dia_t(0,0,.22,0),ca_t(0,0,.16,-.06,'#F0923A')),.5,-.65,1,.3);thong_t(-1.1,-1.35,.38,.3)
    for i,(a,b) in enumerate(((-.62,1.12),(-.1,.62),(-.52,.0),(-.1,-.6),(-.52,-1.25))):dongho_t(a,b,.13,.35,30+60*i,60*i)
    nguoi_t(1.3,-1.85,.82,CAM_t,.1,'cuoi',-4,ao='#C9402E',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.75,1.4),(-.95,1.7)]);balolung_t(1.45,-1.45,.42,-.35)
def sightseeing_t():
    # xe buýt mui trần chở khách ngắm phố cổ, giơ ống nhòm, máy ảnh
    for x,h,c in((-1.45,1.0,'#F0C060'),(-.75,1.35,'#E9A050'),(.0,1.1,'#F0C060'),(.75,1.45,'#D98A4A'),(1.45,1.05,'#F0C060')):O(tay(x-.35,-.9,x+.35,h,.02),.7,c,t=.1);O([(x-.42,h),(x+.42,h),(x+.3,h+.25),(x-.3,h+.25)],.64,'#8E4A34',t=.12);O(tay(x-.14,h-.6,x+.14,h-.22,.03),.62,'#5B7390',t=.03)
    for x,m,n in((-.95,CAM_t,'vui'),(-.1,KEM_t,'soc'),(.75,DEN_t,'vui')):nguoi_t(x,-1.0,.62,m,.35,n,0,ao='#5B93A6' if x<0 else '#E9B24A',duoi=0,tt=[(-.34,1.42),(-.6,1.25),(-.3,1.35)] if n=='vui' else None,tp=[(.34,1.42),(.6,1.25),(.3,1.35)] if n=='vui' else [(.34,1.42),(.75,1.7),(1.0,2.1)])
    mayanh_t(-.95,-.12,.46,.0);nhom_t(lambda:[(O(tay(q*.16-.12,-.16,q*.16+.12,.16,.04),0,'#23222E',t=.2),O(ell(q*.16,0,.09,.09,14),-.12,'#5B93A6',t=.03)) for q in(-1,1)],.75,.24,.8,-.1)
    O(tay(-1.6,-1.6,1.6,-.5,.1),.15,'#D8281C',t=.3);O(hop(-1.6,-.98,1.6,-.88,.01),-.02,'#FBF5E6',t=.03);banh_t(-.95,-1.6,.27,.0);banh_t(.95,-1.6,.27,.0)
def abroad_t():
    # bay từ nhà sang nước khác bên kia trái đất: tháp và tượng lạ
    qd_t(0,-1.05,.95,.5);nhanho_t(-1.35,-.1,.55,.4);O(chi_t([(-1.35,.5),(-.75,1.3),(0,1.5),(.75,1.3),(1.2,.75)],.018),.4,'#D8281C',t=.02);maybay_t(.0,1.45,.62,.2,-6);muiten_t([(1.0,1.1),(1.3,.72)],.05,.35,'#D8281C')
    nhom_t(lambda:(O(kin(bez((-.4,-.7),((-.15,-.4),(-.08,.2),(-.03,.8)),(.03,.8),((.08,.2),(.15,-.4),(.4,-.7)),(.24,-.7),((.15,-.45),(-.15,-.45),(-.24,-.7)))),0,'#8E6A5A',t=.1),O(hop(-.24,-.32,.24,-.22,.01),-.04,'#6E4A3C',t=.1),O(hop(-.13,.14,.13,.22,.01),-.04,'#6E4A3C',t=.1)),1.35,-.0,.8,.35);ghim_t(.55,-.55,.42,.25);nguoi_t(1.2,-1.85,.6,CAM_t,.1,'vui',0,ao='#C9402E',duoi=0,tt=[(-.34,1.42),(-.75,1.7),(-.72,2.2)]);vali_t(1.68,-1.65,.38,.0,'#E9B24A');ghim_t(-.6,-.6,.3,.25,'#5B93A6')
def breathtaking_t():
    # đứng trên mỏm đá, há miệng ôm ngực trước thung lũng thác nước hoàng hôn
    O(tay(-1.88,-1.88,1.88,1.85,.12),.95,'#F6B88A',t=.05);O(tay(-1.88,-.2,1.88,1.0,.02),.92,'#F9D49A',t=.02);mattroi_t(.55,.75,.34,.88);[O(P,.82-.05*i,c,t=.05) for i,(P,c) in enumerate((([(-1.88,-.9),(-1.2,1.0),(-.3,-.9)],'#8E7AA8'),([(.2,-.9),(1.3,1.25),(1.88,.4),(1.88,-.9)],'#7A6A9C'),([(-1.88,-1.4),(-1.88,.0),(-1.0,-.4),(0,-.7),(1.0,-.3),(1.88,-.1),(1.88,-1.4)],'#5FA585')))]
    O(kin(bez((1.05,.25),((.95,-.2),(1.0,-.6),(.9,-1.0)),(1.4,-1.0),((1.35,-.6),(1.3,-.2),(1.25,.25)))),.6,'#DFF2F8',t=.05);nuoc_t(-.95,.55,.4,'#4F9CC4',.05);O([(-1.88,-1.88),(-1.88,-1.05),(.2,-1.05),(.0,-1.4),(-.3,-1.88)],.3,'#7A5A4A',t=.3)
    nguoi_t(-.8,-1.05,.85,CAM_t,.1,'soc',6,ao='#C9402E',duoi=0,tt=[(-.34,1.4),(-.62,1.15),(-.1,1.15)],tp=[(.34,1.42),(.8,1.45),(1.1,1.7)]);[sao_t(x,z,.17,.2,'#FFFFFF') for x,z in((.1,1.45),(1.5,1.55),(.4,.1))]
def offthebeatentrack_t():
    # đám đông đi đường lớn; hai mèo rẽ lối mòn vào rừng tới bãi vắng
    O(kin(bez((-1.88,-1.0),((-1.2,-.6),(-1.0,.3),(-1.2,1.4)),(-.45,1.4),((-.3,.3),(-.4,-1.0),(-1.0,-1.88)),(-1.88,-1.88))),.8,'#A9A499',t=.05);cauhoian_t(-.95,1.35,.42,.6)
    for i,(x,z) in enumerate(((-1.1,.45),(-.7,.3),(-1.15,-.1),(-.72,-.3),(-1.25,-.62),(-.85,-.85))):nguoi_t(x,z-.2,.3,[KEM_t,DEN_t,CAM_t][i%3],.6-.08*(i//2),'cuoi',0,ao=['#5B93A6','#E9B24A','#6E7890'][i%3],duoi=0)
    for k in range(9):t=k/8;x=-.5+1.75*t+.2*math.sin(t*6);z=-1.65+2.4*t;O(ell(x,z,.11,.07,14),.7,'#C9A070',t=.03)
    for x,z,s in((.1,-.35,1.0),(1.55,-.95,1.05),(.45,.35,.85),(1.6,.1,.85),(.0,-1.05+.2,.7)):thong_t(x,z,s,.5-.1*(z<-.5))
    O(ell(1.15,1.3,.62,.42,34),.65,'#8FC9E0',t=.06);O(ell(1.15,1.02,.6,.16,30),.6,'#F0DDB0',t=.06);sao_t(1.65,1.65,.15,.4,'#F0B840');nguoi_t(.62,-1.75,.52,CAM_t,.1,'vui',0,ao='#C9402E',duoi=0,tp=[(.34,1.42),(.75,1.6),(.95,2.1)]);nguoi_t(1.1,-1.2,.45,DEN_t,.2,'vui',0,ao='#3F8069',duoi=0);muiten_t([(-.3,-1.7),(.25,-1.45)],.07,.1,'#D8281C')
def hospitality_t():
    # chủ nhà mở cửa, đưa khay trà và dép mời khách vào, khách mang vali
    O(tay(-1.85,-1.85,.35,1.2,.03),.7,'#F6E3BC',t=.08);O([(-1.88,1.1),(.5,1.1),(.1,1.75),(-1.6,1.75)],.6,'#C9402E',t=.12);O(tay(-1.45,-1.85,-.15,.95,.03),.6,'#FFE9A0',t=.04);O([(-1.5,-1.85),(-1.5,.98),(-1.85,1.12),(-1.85,-1.85)],.5,'#7A3D2C',t=.05)
    nguoi_t(-.75,-1.75,1.0,KEM_t,.3,'vui',4,ao='#C9402E',duoi=0,them=no_t,yt=-.4,tt=[(-.34,1.42),(-.75,1.2),(-.95,1.45)],tp=[(.34,1.4),(.65,1.1),(.95,1.12)]);O(tay(-.0,-.7,.75,-.6,.03),-.1,'#8A5A2C',t=.24);[(O([(x-.1,-.38),(x+.1,-.38),(x+.07,-.6),(x-.07,-.6)],-.12,'#5B93A6',t=.1),khoi_t(x,-.32,.28,-.1,.028)) for x in(.2,.52)]
    nguoi_t(1.3,-1.75,.88,CAM_t,.3,'cuoi',-5,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.65,1.25),(-.75,1.05)]);vali_t(1.62,-1.5,.5,.0,'#E9B24A');O(tay(-.85,-1.88,.75,-1.75,.03),.2,'#D8281C',t=.3);tim_t(.62,.85,.026,.3);tim_t(1.05,1.15,.015,.3)
def checkin_t():
    # quầy lễ tân: lễ tân trao chìa khóa, khách đứng với vali, chuông bàn
    O(tay(-1.85,-.2,.4,1.7,.04),.8,'#8E4A34',t=.08);[(O(chi_t([(-1.5+.38*i,1.2-.5*j),(-1.5+.38*i,1.08-.5*j)],.02,0),.7,'#F0B840',t=.03),khoa_t(-1.5+.38*i,.92-.5*j,.25,.68,90)) for i in range(5) for j in range(2)];nguoi_t(-.85,-1.65,1.0,DEN_t,.5,'cuoi',0,ao='#C9402E',duoi=0,yt=-.4,tp=[(.34,1.42),(.8,1.25),(1.1,1.2)]);caravat_t(-.85,-1.65,1.0,.35,'#33475F')
    O(tay(-1.85,-1.85,.25,-.85,.03),.15,'#B4764C',t=.24);O(tay(-1.88,-.92,.38,-.78,.03),.08,'#7A4A2C',t=.34);O(kin(arc(-1.45,-.78,.18,.16,0,180,16)),-.02,'#F0B840',t=.16);O(ell(-1.45,-.6,.04,.04,10),-.02,'#F0B840',t=.05);khoa_t(.42,-.25,.7,-.0,-70)
    nguoi_t(1.05,-1.85,.98,CAM_t,.2,'cuoi',0,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.65,1.35),(-.72,1.5)],tp=[(.34,1.4),(.65,1.1),(.62,.75)]);vali_t(1.6,-1.55,.62,.0,'#E9B24A');dongho_t(1.2,1.4,.34,.5,-30,60)
def travellight_t():
    # một ba lô nhỏ tung tăng, bên kia người còng lưng dưới núi vali
    nguoi_t(-.62,-1.85,1.1,CAM_t,.2,'vui',0,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.6,1.1),(-.45,.9)],tp=[(.34,1.42),(.8,1.5),(.98,1.95)],ct=[(-.2,.8),(-.45,.55),(-.68,.42)],cp=[(.2,.8),(.42,.5),(.4,.14)]);balolung_t(-1.38,-.72,.66,.1);sao_t(-1.5,1.05,.15,.3,'#F0B840');sao_t(.15,1.3,.15,.3,'#F0B840');nhom_t(lambda:O(kin(bez((-.4,-.1),((-.2,.25),(.2,.3),(.45,.15)),((.2,-.05),(-.1,-.2),(-.4,-.1)))),0,'#FBF5E6',t=.04),-1.35,1.45,.9,.3)
    nguoi_t(1.2,-1.85,.68,DEN_t,.3,'met',0,ao='#8E98AD',duoi=0);[vali_t(1.2+a,z,s,y,c) for a,z,s,y,c in((-.45,-1.6,.42,.1,'#C9402E'),(.45,-1.6,.42,.1,'#E9B24A'),(.0,.28,.7,.3,'#C9402E'),(-.12,.95,.6,.32,'#3F8069'),(.05,1.5,.42,.3,'#E9B24A'))]
def peakseason_t():
    # bãi biển mùa hè chật kín khách, giá phòng vọt lên
    mattroi_t(-1.35,1.35,.33,.6);nuoc_t(.35,.7,.7,'#5FB4D4',.05);O(tay(-1.88,-1.88,1.88,-.1,.05),.6,'#F0DDB0',t=.06)
    for i,(x,z,c) in enumerate(((-1.4,-.2,'#D8281C'),(-.5,-.1,'#F0B840'),(.4,-.2,'#5B93A6'),(1.3,-.1,'#3F8069'))):O(chi_t([(x,z-.45),(x,z+.4)],.025,0),.45,'#7A3D2C',t=.03);O(kin(arc(x,z+.3,.44,.36,0,180,20)),.42,c,t=.1)
    for i in range(12):x=-1.5+.6*(i%6);z=-1.05 if i<6 else -1.62;x+=.0 if i<6 else .02;dau_t(x,z,.3,[CAM_t,KEM_t,DEN_t][(i+i//6)%3],.3-.15*(i//6),['vui','chan','cuoi'][i%3])
    khachsan_t(.75,1.2,.52,.5,'#C9785A');muiten_t([(1.5,.62),(1.5,1.75)],.1,.3,'#D8281C');[xu_t(.05-.0*i,.85+.22*i,.14,.3) for i in range(0)];coc_t(-.35,.75,5,.2,.3)
def diverse_t():
    # một thành phố đủ kiểu cư dân: áo quần, món ăn, nhạc cụ, kiến trúc khác nhau quanh địa cầu
    [toa_t(x,h,.24,.85,c,-.6) for x,h,c in((-1.3,1.7,'#5B7390'),(-.75,2.3,'#6E8AA8'),(-.2,1.9,'#8E98AD'),(.35,2.4,'#5B7390'),(.9,1.8,'#6E8AA8'),(1.4,2.1,'#8E98AD'))];non=lambda ve:non_t(ve);kh=lambda ve:(ve([kin(arc(0,2.4,.7,.62,0,180,24))],-.42,'#F0923A',t=.08),ve([ell(0,2.72,.1,.12,12)],-.5,'#5B93A6',t=.04));cb=lambda ve:(ve([ell(0,2.44,1.05,.14,30)],-.46,'#8A5A2C',t=.05),ve([tay(-.45,2.45,.45,2.95,.12)],-.44,'#8A5A2C',t=.07));rn=lambda ve:(ve([kin(arc(0,2.36,.72,.64,0,180,24))],-.42,'#5B93A6',t=.08),ve([hop(-.72,2.3,.72,2.48,.05)],-.47,'#FFFFFF',t=.07),ve([ell(0,3.0,.14,.14,14)],-.45,'#FFFFFF',t=.1))
    for i,(x,z,s,m,c,t) in enumerate(((-1.45,-1.0,.62,CAM_t,'#C9402E',non),(1.45,-1.0,.62,KEM_t,'#8A5A2C',cb),(-.95,-1.86,.72,DEN_t,'#6E4AA0',kh),(0,-1.86,.74,BAC_t,'#E9B24A',no_t),(.95,-1.86,.72,CAM_t,'#3F8069',rn))):nguoi_t(x,z,s,m,.4 if z>-1.5 else .1,'vui',0,ao=c,duoi=0,them=t,tt=nam_t(-1,.72,1.0),tp=nam_t(1,.72,1.0))
# ---------- chủ đề Thành phố và nông thôn ----------
def toa_t(x,h,w,y,c,z0=-1.85,o='#F6DA90'):
    """tòa nhà từ z0 cao h"""
    O(tay(x-w,z0,x+w,z0+h,.02),y,c,t=.14);n=max(1,int(w*2/.24));m=max(1,int(h/.32))
    for i in range(n):
        for j in range(m):a=x-w+(i+.5)*2*w/n;b=z0+(j+.5)*h/m;O(hop(a-.06,b-.08,a+.06,b+.08,.01),y-.08,o,t=.02)
def con_t(x,z,s,y,m='bo'):
    """vật nuôi nhìn thẳng: bo, heo, ga, de"""
    def f():
        c={'bo':'#FBF5E6','heo':'#F0A0B0','de':'#E4DACA','trau':'#6E6A74','cuu':'#4A4650'}.get(m)
        if m=='ga':
            O(ell(0,-.15,.38,.36,28),0,'#FBF5E6',t=.16);O(ell(.15,.25,.2,.22,20),-.03,'#FBF5E6',t=.14);[O(ell(.07+.09*i,.48,.07,.08,12),.0,'#D8281C',t=.07) for i in range(3)];O([(.33,.3),(.33,.18),(.5,.23)],-.05,'#F0A030',t=.06);O(ell(.2,.29,.035,.04,10),-.12,'#23222E',t=.02);O(ell(-.08,-.12,.2,.14,18),-.1,'#E4DACA',t=.04);[O(chi_t([(q*.12,-.45),(q*.12,-.68)],.022,0),.02,'#F0A030',t=.03) for q in(-1,1)];return
        O(tay(-.6,-.42,.45,.22,.2),.08,c,t=.24) if m!='cuu' else [O(ell(-.1+.4*math.cos(k*.785),-.08+.26*math.sin(k*.785),.24,.22,16),.08+.006*k,'#FBF5E6',t=.2) for k in range(8)]+[O(ell(-.1,-.08,.4,.28,20),.04,'#FBF5E6',t=.2)];[O(tay(a-.08,-.75,a+.08,-.3,.03),.1,c,t=.12) for a in(-.45,-.2,.12,.34)]
        if m=='bo':[O(ell(a,b,r,r*.8,18),-.06,'#23222E',t=.03) for a,b,r in((-.38,.05,.15),(-.05,-.2,.13))]
        O(tay(.18,-.02,.72,.55,.17),-.1,c,t=.18);[O(ell(.45+q*.33,.42,.13,.08,14) if m!='heo' else [(.45+q*.08,.48),(.45+q*.3,.74),(.45+q*.3,.4)],-.08,c if m!='bo' else '#23222E',t=.06) for q in(-1,1)];O(ell(.45,.1,.23,.13,20),-.2,'#E07A90' if m=='heo' else '#6E6A74' if m=='cuu' else '#F0B0A8' if m!='trau' else '#4A4650',t=.06);[O(ell(.45+q*.08,.1,.03,.04,8),-.24,'#7A3D3C',t=.02) for q in(-1,1)];[O(ell(.45+q*.12,.33,.04,.05,10),-.2,'#23222E' if m!='cuu' else '#FBF5E6',t=.02) for q in(-1,1)];O(ell(.45,.55,.2,.12,16),-.16,'#FBF5E6',t=.1) if m=='cuu' else None
        if m in('bo','trau','de'):[O(ribbon(arc(.45+q*.3,.62,.18,.18,-90,0 if q>0 else -180,10),.035),-.08,'#C9A878',t=.05) for q in(-1,1)]
        O(chi_t([(-.6,.1),(-.74,-.05),(-.72,-.3)],.025),.08,c,t=.03)
    nhom_t(f,x,z,s,y)
def dongruong_t(z,y=.6,c='#8FBF6A'):
    O(tay(-1.88,-1.88,1.88,z,.05),y,c,t=.06);[O(chi_t([(.35*i,z-.05),(.95*i,-1.85)],.03,0),y-.05,'#5FA54A',t=.03) for i in range(-2,3)]
def urban_t():
    # khối nhà cao, đường, xe, đèn: phố thị dày đặc lấn ra cánh đồng
    for x,h,w,c,y in((-1.55,2.3,.27,'#5B7390',.6),(-.95,3.1,.28,'#6E8AA8',.7),(-.35,2.6,.27,'#8E98AD',.6),(.25,3.4,.28,'#5B7390',.7),(.85,2.4,.27,'#6E8AA8',.6),(1.5,2.9,.3,'#8E98AD',.7)):toa_t(x,h,w,y,c,-1.6)
    duong_t(-1.5,.3,.4);oto_t(-1.05,-1.2,.45,.1,'#D8281C');buyt_t(.25,-1.0,.42,.15,'#E9B24A');dengt_t(1.35,-.5,.6,.1,2)
def rural_t():
    # làng quê: ruộng lúa, nhà tranh, trâu, thành phố bé xíu phía xa
    O(ell(-1.0,-.05,1.0+.2-.35,.6,40),.75,'#5FA585',t=.05);O(ell(.4,-.1,1.2,.5,40),.77,'#7FB069',t=.05);[O(hop(1.2+.17*i,-.1,1.32+.17*i,.3+h,.01),.85,'#B8C0CC',t=.03) for i,h in enumerate((.1,.3,.0))];mattroi_t(-1.3,1.25,.3,.7);may_t(.55,1.3,.4,.7,'#FFFFFF');dongruong_t(-.2,.6)
    nhom_t(lambda:(O(tay(-.6,-.55,.6,.2,.02),0,'#E4C98A',t=.14),O([(-.85,.12),(.85,.12),(.5,.7),(-.5,.7)],-.05,'#B48A4A',t=.2),O(tay(-.15,-.55,.15,.05,.02),-.1,'#7A4A2C',t=.04)),-.95,-.25,.85,.4);cayto_t(.95,-.75,1.2,.45);con_t(.55,-1.15,.75,.1,'trau');nguoi_t(-1.05,-1.88,.62,CAM_t,.1,'cuoi',0,ao='#8A5A2C',duoi=0,them=non_t)
    for x in(-.35,1.45,1.7):[O(chi_t([(x,-1.8),(x+q*.12,-1.35)],.02,0),.1+.01*q,'#D9B040',t=.03) for q in(-1,0,1)]
def infrastructure_t():
    # cầu đường, đường sắt, cột điện, ống nước dưới đất đang được xây
    [O(chi_t([(x,-.05),(x,1.65)],.045,0),.7,'#6E7890',t=.06) for x in(-1.4,1.4)];[O(chi_t([(x-.35,b),(x+.35,b)],.03,0),.66,'#6E7890',t=.05) for x in(-1.4,1.4) for b in(1.45,1.2)];[O(chi_t([(-1.4+q*.3,b),(0,b-.28),(1.4+q*.3,b)],.012),.62,'#33475F',t=.015) for q in(-1,1) for b in(1.45,)]
    O(ribbon(arc(0,-.2,1.2,.85,0,180,30),.07),.55,'#C9402E',t=.08);O(tay(-1.88,-.2,1.88,.05,.02),.4,'#4A4660',t=.24);[O(tay(-1.7+.45*i,-.1,-1.5+.45*i,-.05,.005),.26,'#FFFFFF',t=.02) for i in range(8)];oto_t(-.55,.3,.3,.2,'#5B93A6');buyt_t(.65,.35,.26,.2)
    [O(tay(q*.85-.13,-.95,q*.85+.13,-.2,.02),.45,'#8E98AD',t=.2) for q in(-1,1)];O(tay(-1.88,-1.88,1.88,-.95,.03),.5,'#8A5A2C',t=.1);O(tay(-1.88,-1.0,1.88,-.88,.02),.42,'#6FAE5E',t=.14)
    O(chi_t([(-1.85,-1.35),(-.4,-1.35),(-.4,-1.65),(1.85,-1.65)],.11,0),.35,'#4F9CC4',t=.12);O(chi_t([(.6,-1.65),(.6,-1.2),(1.85,-1.2)],.08,0),.33,'#8FBF6A',t=.1);[O(tay(a-.07,b-.17,a+.07,b+.17,.02),.25,'#33475F',t=.12) for a,b in((-1.1,-1.35),(1.25,-1.65))]
def publictransport_t():
    # xe buýt, tàu điện, thuyền chung cho mọi người, ghim trạm chờ
    nhom_t(lambda:(O(tay(-1.2,-.4,1.05,.42,.18),0,'#5B93A6',t=.24),O(kin([(1.0,-.4),(1.0,.42)],bez((1.0,.42),((1.4,.4),(1.6,.0),(1.6,-.4)))),.0,'#5B93A6',t=.24),[O(tay(-1.05+.52*i,-.02,-.65+.52*i,.28,.04),-.13,'#CFEAF0',t=.03) for i in range(4)],O(hop(-1.2,-.22,1.5,-.12,.01),-.13,'#FBF5E6',t=.02),[O(ell(a,-.44,.13,.13,16),-.03,'#33475F',t=.12) for a in(-.85,-.5,.5,.85)]),-.15,1.15,1.0,.4);O(tay(-1.85,.5,1.85,.6,.01),.4,'#6E7890',t=.2);[dau_t(-1.0+.52*i,1.24,.17,[CAM_t,KEM_t,DEN_t,CAM_t][i],.24,'cuoi') for i in range(4)]
    buyt_t(-.45,-.65,.78,.2,'#C9402E',0,((0,CAM_t),(2,DEN_t)));duong_t(-1.5,.3,.3);trambuyt_t(1.45,-.75,.62,.2)
    for x,m,c in((.95,KEM_t,'#E9B24A'),(1.42,DEN_t,'#3F8069')):nguoi_t(x,-1.85,.42,m,.0,'cuoi',0,ao=c,duoi=0)
def rushhour_t():
    # giờ tan tầm: đồng hồ, xe kẹt cứng nối đuôi mọi làn, bấm còi
    dongho_t(-1.2,1.25,.5,.5,-90,150,(120,180,'#D8281C'));[toa_t(x,h,.24,.8,'#C9CFD8',.0,'#FBF5E6') for x,h in((-.2,1.2),(.4,1.6),(1.0,1.3),(1.55,1.7))];O(tay(-1.88,-1.85,1.88,.25,.03),.7,'#4A4660',t=.06)
    for j,(z,y) in enumerate(((-.12,.55),(-.82,.35),(-1.52,.15))):
        for i in range(3):oto_t(-1.22+1.22*i+(.1 if j==1 else 0),z,.5,y,['#D8281C','#5B93A6','#E9B24A','#3F8069','#FBF5E6'][(i*2+j)%5],[CAM_t,DEN_t,KEM_t][(i+j)%3],'gian')
    set_t(.0,.5,.45,0,.2,'#D8281C');set_t(1.3,.5,.45,0,.2,'#D8281C')
def suburb_t():
    # trung tâm cao tầng ở giữa mờ xám, vòng nhà vườn quanh rìa được chỉ
    O(ell(0,-.1,1.86,1.7,70),.8,'#A9CF86',t=.05);O(ell(0,.0,.88,.8,50),.75,'#B8C0CC',t=.05);[toa_t(x,h,.14,.6+.03*i,'#8E98AD',-.45,'#C9CFD8') for i,(x,h) in enumerate(((-.5,.8),(-.17,1.15),(.17,.95),(.5,.7)))]
    for i in range(9):a=math.radians(90+40*i+20);x=1.38*math.cos(a);z=-.1+1.25*math.sin(a);nhanho_t(x,z,.42,.4,['#F6E3BC','#FBF5E6','#CFE6E0'][i%3])
    [cayto_t(x,z-.25,.42,.45) for x,z in((0,-1.25+.25),(1.0,-.75),(-1.05,-.7),(-.0,1.4))];muiten_t([(.25,.25),(.95,.62)],.08,.2,'#D8281C')
def skyscraper_t():
    # một tòa cao chọc mây, nhà bên thấp tè, mèo ngước nhìn
    O(tay(-.38,-1.7,.38,1.1,.02),.4,'#5B7390',t=.24);O(tay(-.27,1.1,.27,1.45,.02),.42,'#6E8AA8',t=.2);O(chi_t([(0,1.45),(0,1.85)],.03,0),.42,'#D8281C',t=.04);[O(hop(-.28+.19*i-.06,-1.4+.27*j-.08,-.28+.19*i+.06,-1.4+.27*j+.08,.01),.26,'#F6DA90',t=.02) for i in range(4) for j in range(9)]
    may_t(-.55,.75,.5,.1,'#FFFFFF');may_t(.65,.3,.42,.12,'#FFFFFF');nhanho_t(-1.2,-1.25,.62,.4);nhanho_t(1.2,-1.3,.52,.4,'#CFE6E0');O(tay(-1.88,-1.88,1.88,-1.7,.03),.5,'#8FBF6A',t=.3);nguoi_t(.78,-1.86,.42,CAM_t,.0,'soc',-14,ao='#C9402E',duoi=0);muiten_t([(1.55,-.6),(1.55,1.5)],.09,.4,'#F0923A')
def costofliving_t():
    # cân đòn: nhà, đồ ăn, điện, xăng nặng trĩu kéo ví tiền lên cao
    O(chi_t([(0,-1.6),(0,.45)],.07,0),.4,'#8A5A2C',t=.1);O(tay(-.5,-1.78,.5,-1.6,.03),.4,'#8A5A2C',t=.2);O(chi_t([(-1.2,-.1),(1.2,.95)],.06,0),.32,'#D9A030',t=.08)
    for x,z in((-1.15,-.08),(1.15,.92)):O(ribbon([(x-.55,z-.75),(x,z),(x+.55,z-.75)],.018),.33,'#7A3D2C',t=.02);O(kin(arc(x,z-.75,.62,.28,180,360,20)),.25,'#F0B840',t=.16)
    nhanho_t(-1.35,-.42,.42,.15);cachua_t(-.85,-.62,.17,.05);ghin_t(-.72,-.1,.3,.12,'#F0B840',lambda:set_t(0,.42,.35,0,-.1,'#FFFFFF'));nhom_t(lambda:ao_t(0,0,.26,0,'#5B93A6',0),-1.3,.22,1,.1)
    O(tay(.92,.2,1.38,.5,.05),.15,'#8A5A2C',t=.14);tien_t(1.1,.55,.3,.2,80);nguoi_t(1.25,-1.85,.68,CAM_t,.1,'met',0,ao='#E9B24A',duoi=0,tt=[(-.34,1.42),(-.7,1.1),(-.35,.9)],tp=[(.34,1.42),(.7,1.1),(.35,.9)])
def overcrowded_t():
    # xe buýt nhồi chật, mặt ép kính, tay chân thò ra, còn người ngoài cố chen
    O(tay(-1.8,-1.35,1.8,1.35,.18),.5,'#E9B24A',t=.2);O(tay(-1.65,-.35,1.65,1.1,.08),.38,'#CFEAF0',t=.03);
    for j in range(3):
        for i in range(6):x=-1.38+.55*i+(.0 if j%2 else .02);dau_t(x,-.1+.42*j,.33,[CAM_t,DEN_t,KEM_t][(i+j)%3],.25-.06*(2-j)-.01*i,['met','khocn','daT','lo'][(i*2+j)%4])
    O(tay(-1.8,-1.35,1.8,-.35,.1),-.1,'#E9B24A',t=.12);O(hop(-1.8,-.75,1.8,-.62,.01),-.18,'#D8281C',t=.03);banh_t(-1.0,-1.4,.36,-.2);banh_t(1.0,-1.4,.36,-.2);[tay_t([(x,-.3),(x+d,-.75)],m,.1,-.2,.12) for x,d,m in((-.55,-.12,CAM_t),(.45,.12,CAM_t))];set_t(-1.45,1.6,.4,20,.2);set_t(1.45,1.6,.4,-20,.2)
def facilities_t():
    # công viên đủ thứ: xích đu cầu trượt, ghế, vòi nước, nhà vệ sinh, sân bóng, đèn
    O(tay(-1.88,-1.85,1.88,1.6,.2),.9,'#CFE6A8',t=.05)
    nhom_t(lambda:(O(chi_t([(-.5,-.5),(-.35,.5),(.5,.5),(.65,-.5)],.04,0),.05,'#D8281C',t=.05),[O(chi_t([(a,.48),(a,-.15)],.014,0),0,'#6E7890',t=.02) for a in(-.12,.12,.28,.5)],[O(hop(a-.15,-.2,a+.15,-.13,.02),-.03,'#5B93A6',t=.08) for a in(0,.39)]),-1.15,.95,.85,.5);nhom_t(lambda:(O(chi_t([(-.3,-.5),(-.3,.4)],.04,0),0,'#5B93A6',t=.05),O(chi_t([(-.3,.4),(.0,.25),(.35,-.35),(.55,-.45)],.09),-.04,'#F0B840',t=.08),[O(hop(-.5,-.4+.2*i,-.3,-.35+.2*i,.01),-.02,'#5B93A6',t=.03) for i in range(4)]),.1,.95,.85,.5)
    nhom_t(lambda:(O(tay(-.45,-.5,.45,.3,.02),0,'#FBF5E6',t=.12),O([(-.55,.28),(.55,.28),(0,.6)],-.03,'#C9402E',t=.16),O(tay(-.32,-.5,-.06,.1,.02),-.08,'#5B93A6',t=.03),O(tay(.06,-.5,.32,.1,.02),-.08,'#F08CA0',t=.03)),1.25,.9,.85,.5)
    ghe2=lambda x,z,s,y:nhom_t(lambda:(O(hop(-.5,-.08,.5,.04,.02),0,'#8A5A2C',t=.2),O(hop(-.5,.14,.5,.32,.02),.08,'#8A5A2C',t=.05),[O(hop(q*.38-.04,-.35,q*.38+.04,-.05,.01),.02,'#33475F',t=.12) for q in(-1,1)]),x,z,s,y);ghe2(-1.2,-.45,.85,.4);nhom_t(lambda:(O(chi_t([(0,-.5),(0,.25),(.25,.25),(.25,.1)],.06,0),0,'#6E7890',t=.07),giot_t(.25,-.12,.07,-.02),O(tay(-.1,-.55,.5,-.38,.04),0,'#8E98AD',t=.18)),-.1,-.3,.85,.4)
    goal_t(1.05,-.85,.75,.4);bong_t(.75,-.95,.13,.2);xedap_t(-1.05,-1.45,.55,.3);O(tay(-1.75,-1.75,-.4,-1.68,.01),.32,'#6E7890',t=.1);nguoi_t(.1,-1.85,.42,CAM_t,.2,'vui',0,ao='#C9402E',duoi=0);nguoi_t(1.45,-1.85,.4,DEN_t,.2,'vui',0,ao='#E9B24A',duoi=0)
def pedestrian_t():
    # người đi bộ qua vạch trắng, xe dừng lại nhường, mũi tên chỉ
    O(tay(-1.88,-1.88,1.88,-.1,.03),.7,'#4A4660',t=.06);[O([(-1.0+.5*i,-1.8),(-.72+.5*i,-1.8),(-.68+.44*i,-.2),(-.92+.44*i,-.2)],.62,'#FFFFFF',t=.03) for i in range(5)];oto_t(1.12,.15,.78,.5,'#D8281C',DEN_t,'cuoi');nguoi_t(-.35,-1.65,.95,CAM_t,.1,'cuoi',4,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.6,1.1),(-.75,.8)],tp=[(.34,1.4),(.6,1.1),(.72,1.3)],ct=[(-.2,.8),(-.4,.45),(-.55,.16)],cp=[(.2,.8),(.4,.5),(.5,.12)])
    O(chi_t([(-1.5,-.1),(-1.5,1.0)],.04,0),.6,'#6E7890',t=.05);O(tay(-1.85,.65,-1.15,1.35,.05),.52,'#33507A',t=.06);[(O(ell(a,b,.1,.08,16),.46,'#FFFFFF',t=.03),[O(ell(a-.11+.073*i,b+(.12 if i in(1,2) else .07),.033,.045,10),.46,'#FFFFFF',t=.03) for i in range(4)]) for a,b in((-1.64,.82),(-1.38,1.08))];muiten_t([(-.35,1.8),(-.35,1.2)],.1,.1,'#F0923A')
def migrate_t():
    # dòng người khuân đồ đạc rời làng ra thành phố lớn
    O(tay(-1.88,-1.88,-.2,-.2,.05),.8,'#A9CF86',t=.05);nhanho_t(-1.35,.1,.6,.6,'#E4C98A');cayto_t(-.75,-.2,.7,.65);[toa_t(x,h,.2,.6,c,-.2) for x,h,c in((.65,1.3,'#5B7390'),(1.1,1.95,'#6E8AA8'),(1.55,1.55,'#8E98AD'))]
    for x,s,m,c,t in((-.95,.92,CAM_t,'#33475F',None),(.15,.86,KEM_t,'#C9402E',no_t),(.95,.52,CAM_t,'#E9B24A',None)):nguoi_t(x,-1.85,s,m,.1,'cuoi',5,ao=c,duoi=0,nga=5,them=t,ct=[(-.2,.8),(-.38,.45),(-.5,.16)],cp=[(.2,.8),(.4,.5),(.5,.12)])
    balolung_t(-1.5,-1.0,.62,.3,'#8A5A2C');vali_t(-.4,-1.5,.55,-.2,'#8A5A2C');vali_t(.62,-1.55,.42,-.2,'#E9B24A');nhom_t(lambda:(O(tay(-.3,-.12,.3,.12,.1),0,'#CFE6E0',t=.2),[O(hop(a-.03,-.13,a+.03,.13,.01),-.11,'#C9402E',t=.02) for a in(-.12,.12)]),-1.5,-.5,.9,.3);muiten_t([(-1.05,1.1),(-.3,1.5),(.35,1.3)],.1,.4,'#D8281C');muiten_t([(1.25,-1.4),(1.75,-1.4)],.09,.1,'#D8281C')
def agriculture_t():
    # máy cày trên luống, lúa chín, bao thóc, rau quả
    mattroi_t(1.3,1.3,.32,.7);O(tay(-1.88,-1.85,1.88,.1,.05),.8,'#8A5A2C',t=.05)
    for j,z in enumerate((-.1,-.5,-.9)):
        for i in range(11):x=-1.7+.34*i;[O(chi_t([(x,z-.28),(x+q*.1,z+.06)],.028,0),.7-.12*j+.01*q,'#5FA54A' if j!=1 else '#D9B040',t=.04) for q in(-1,0,1)]
    nhom_t(lambda:(O(tay(-.55,-.1,.5,.3,.06),0,'#D8281C',t=.24),O(ribbon([(-.55,.3),(-.55,.95),(.0,.95),(.05,.3)],.05),0,'#D8281C',t=.12),O(tay(-.62,.92,.1,1.04,.02),-.02,'#33475F',t=.26),dau_t(-.25,.55,.32,CAM_t,-.05,'cuoi'),O(ell(-.4,-.2,.46,.46,36),-.14,'#23222E',t=.14),O(ell(-.4,-.2,.22,.22,24),-.23,'#F0B840',t=.05),O(ell(.45,-.38,.27,.27,28),-.14,'#23222E',t=.14),O(ell(.45,-.38,.12,.12,18),-.23,'#F0B840',t=.05),O(chi_t([(.35,.3),(.35,.7)],.04,0),0,'#33475F',t=.05),khoi_t(.35,.8,.35,0,.05)),-.35,.55,.95,.25)
    for x,c in((1.05,'#F0923A'),(1.5,'#D8281C')):cachua_t(x,-1.35,.2,.1)
    O(tay(.75,-1.85,1.82,-1.42,.03),.0,'#B4864C',t=.2);[O(hop(.75,b,1.82,b+.03,.005),-.11,'#7A4A2C',t=.02) for b in(-1.7,-1.56)];nguoi_t(-1.2,-1.86,.66,DEN_t,.1,'cuoi',0,ao='#5B93A6',duoi=0,them=non_t);nguoi_t(-.35,-1.86,.6,KEM_t,.1,'cuoi',0,ao='#C9402E',duoi=0,them=non_t)
def livestock_t():
    # bò, heo, dê, gà trong hàng rào
    O(tay(-1.88,-1.85,1.88,.2,.05),.9,'#A9CF86',t=.05);[O(hop(-1.8,b-.05,1.8,b+.05,.01),.8,'#8A5A2C',t=.05) for b in(.35,.7)];[O(tay(-1.75+.7*i-.07,-.1,-1.75+.7*i+.07,.95,.02),.75,'#8A5A2C',t=.07) for i in range(6)]
    con_t(-1.0,.0,.95,.5,'bo');con_t(.7,.05,.95,.5,'cuu');con_t(-.95,-1.15,.9,.2,'heo');con_t(.35,-1.1,.78,.2,'de');con_t(1.4,-1.1,.75,.1,'ga');con_t(-.2,-1.55,.42,.0,'ga')
def noise_t():
    # nằm giường bịt tai, ngoài cửa sổ khoan đường, còi, loa ầm ĩ
    O(tay(-1.7,-1.75,1.7,-1.15,.08),.3,'#5B93A6',t=.24);O(tay(-1.82,-1.88,-1.62,-.1,.03),.3,'#7A3D2C',t=.24);O(tay(-1.6,-1.2,-.4,-.85,.12),.2,'#FFFFFF',t=.2);dau_t(-.95,-.55,.82,CAM_t,.0,'khocn');[O(ell(-.95+q*.82,-.35,.2,.2,20),-.15,'#F0B26A',t=.1) for q in(-1,1)];O(kin(bez((-.6,-1.2),((-.3,-.65),(1.3,-.65),(1.65,-1.2)),(1.65,-1.6),(-.6,-1.6))),.05,'#CFE6E0',t=.2)
    loa_t(1.3,.25,.62,.2,180);oto_t(-1.05,1.25,.5,.4,'#D8281C')
    nhom_t(lambda:(O(tay(-.15,-.2,.15,.45,.05),0,'#F0B840',t=.16),O(chi_t([(-.32,.45),(.32,.45)],.05,0),0,'#33475F',t=.08),O(hop(-.045,-.65,.045,-.2,.01),.02,'#6E7890',t=.07),[O(chi_t([(q*.15,-.62),(q*.32,-.48)],.025,0),0,'#8A5A2C',t=.03) for q in(-1,1)]),.35,1.05,.95,.3)
    [O(ribbon(arc(1.3,.25,.62+.2*i,.62+.2*i,155,205,10),.035),.2,'#D8281C',t=.03) for i in(0,1)];[set_t(x,z,.42,a,.2,'#D8281C') for x,z,a in((-.35,.62,20),(-1.55,.62,-15),(.95,1.35,10))]
def community_t():
    # hàng xóm nắm tay quây vòng giữa những ngôi nhà
    for x,z,c in((-1.35,1.05,'#F6E3BC'),(0,1.3,'#CFE6E0'),(1.35,1.05,'#FBF5E6')):nhanho_t(x,z,.6,.8,c)
    O(ell(0,-.7,1.8,1.05,60),.75,'#CFE6A8',t=.05);V=[(-.75,-.35,CAM_t,'#C9402E',None),(0,-.2,BAC_t,'#8E4A34',kinh_t),(.75,-.35,DEN_t,'#5B93A6',None),(-1.25,-1.15,KEM_t,'#E9B24A',no_t),(1.25,-1.15,CAM_t,'#3F8069',no_t),(-.65,-1.8,DEN_t,'#F08CA0',None),(.1,-1.85,CAM_t,'#5B93A6',None),(.8,-1.8,KEM_t,'#F0923A',None)]
    for x,z,m,c,t in V:nguoi_t(x,z,.5,m,.5+.2*(z+.6)/1.2-.2,'vui',0,ao=c,duoi=0,them=t,tt=nam_t(-1,.8,1.1),tp=nam_t(1,.8,1.1))
    tim_t(0,-.95,.026,.3)
def slum_t():
    # nhà tôn vá chằng vá đụp chen chúc, rác, vũng nước; cao ốc sáng bên kia tường
    [toa_t(x,h,.24,.9,'#B8C0CC',.2,'#FBF5E6') for x,h in((-1.4,1.2),(-.8,1.6),(1.1,1.65),(1.6,1.2))];O(hop(-1.88,.1,1.88,.35,.01),.85,'#8E98AD',t=.05)
    for x,z,w,h,c,a,y in((-1.35,-.35,.45,.6,'#9A7A5C',-4,.6),(-.45,-.2,.45,.62,'#7E8A8C',3,.62),(.45,-.35,.46,.6,'#A8684A',-3,.6),(1.35,-.2,.44,.62,'#8A8470',4,.62),(-.95,-1.15,.5,.62,'#7E8A8C',4,.35),(.1,-1.2,.5,.6,'#9A7A5C',-4,.35),(1.1,-1.15,.5,.62,'#6E7A7C',3,.35)):
        nhom_t(lambda:(O(tay(-w,-h/2,w,h/2,.02),0,c,t=.12),O([(-w-.1,h/2+.02),(w+.12,h/2-.06),(w+.08,h/2+.12),(-w-.06,h/2+.2)],-.05,'#8E5A40',t=.2),O(tay(-w*.7,-h/2,-w*.2,h*.15,.01),-.08,'#4A3A34',t=.02),O(tay(w*.1,-.1,w*.75,h*.25,.01),-.08,'#C9A878',t=.03),O(chi_t([(w*.1,-.1),(w*.75,h*.25)],.02,0),-.11,'#7A5A44',t=.02)),x,z,1,y,a)
    day_t([(-1.3,-.65),(-.5,-.75),(.4,-.65)],.2,.012);[O(tay(x-.1,-.92,x+.1,-.7,.02),.18,c,t=.03) for x,c in((-.95,'#C9402E'),(-.55,'#E9B24A'),(-.1,'#5B93A6'))];O(ell(.55,-1.75,.55,.09,26),.2,'#7A8A8C',t=.03);[O(ell(-1.5+.22*i,-1.7+.05*(i%2),.14,.12,14),.15,c,t=.08) for i,c in enumerate(('#33475F','#6E7890','#4A4660'))];nguoi_t(-.45,-1.86,.4,CAM_t,.1,'buon',0,ao='#8E98AD',duoi=0);nguoi_t(1.45,-1.86,.4,KEM_t,.1,'buon',0,ao='#9A7A5C',duoi=0)
def convenient_t():
    # nhà ở giữa, vài bước là tới chợ, bến xe, bệnh viện, trường
    nhanho_t(0,-.05,.85,.4);nguoi_t(0,-1.2,.52,CAM_t,.1,'vui',0,ao='#C9402E',duoi=0,tt=[(-.34,1.42),(-.75,1.7),(-.72,2.2)],tp=[(.34,1.42),(.75,1.7),(.72,2.2)])
    cuahang_t(-1.2,1.2,.58,.5);nhom_t(lambda:(O(tay(-.55,-.55,.55,.5,.03),0,'#FBF5E6',t=.16),O(hop(-.07,-.05,.07,.4,.01),-.1,'#D8281C',t=.04),O(hop(-.22,.1,.22,.24,.01),-.105,'#D8281C',t=.04),O(tay(-.14,-.55,.14,-.18,.01),-.1,'#5B93A6',t=.03)),1.25,1.2,.95,.5);buyt_t(-1.2,-1.15,.5,.4);truong_t(1.25,-1.4,.52,.4)
    for a,b in(((-.45,.35),(-.75,.7)),((.45,.35),(.75,.7)),((-.45,-.5),(-.72,-.8)),((.45,-.5),(.72,-.8))):muiten_t([a,b],.05,.2,'#3F8069')
    dongho_t(0,1.45,.3,.4,90,45,(45,90,'#8FBF6A'),'#3F8069')
def greenspace_t():
    # khoảnh công viên xanh giữa rừng nhà xám
    for x,h,y in((-1.6,2.4,.8),(-1.05,3.0,.85),(-.45,2.5,.8),(.1,3.3,.85),(.65,2.7,.8),(1.15,3.1,.85),(1.62,2.3,.8)):toa_t(x,h,.24,y,'#A3ACBE',-1.4,'#C9CFD8')
    O(ell(0,-1.05,1.82,.8,60),.5,'#6FAE5E',t=.08);[cayto_t(x,z,s,y) for x,z,s,y in((-1.2,-1.0,1.25,.4),(1.2,-1.0,1.3,.4),(0,-.6,1.05,.45))];O(ell(.35,-1.35,.45,.16,26),.4,'#8FC9E0',t=.04);nguoi_t(-.5,-1.7,.5,CAM_t,.1,'camon',0,ao='#E9B24A',duoi=0);nguoi_t(1.05,-1.75,.42,KEM_t,.1,'vui',0,ao='#C9402E',duoi=0);[(O(ell(x,-1.62,.05,.05,10),.2,c,t=.04)) for x,c in((-1.3,'#F08CA0'),(-1.0,'#F0B840'),(.1,'#F08CA0'))]

# ---------- chủ đề Nghệ thuật ----------
def tranh_t(x,z,w,h,y,k=0,c='#D9A030'):
    """tranh treo khung; k: 0 phong cảnh, 1 mèo, 2 hoa, 3 trừu tượng, 4 biển"""
    O(tay(x-w,z-h,x+w,z+h,.02),y,c,t=.1);a=w-.07;b=h-.07;O(tay(x-a,z-b,x+a,z+b,.01),y-.07,['#8FC9E0','#F6D0B0','#CFE6E0','#FBF5E6','#CFEAF0'][k],t=.02);u=y-.1
    if k==0:O([(x-a,z-b),(x-a*.3,z+b*.4),(x+a*.3,z-b)],u,'#5FA585',t=.02);O([(x-a*.2,z-b),(x+a*.4,z+b*.1),(x+a,z-b)],u-.03,'#3F8069',t=.02);O(ell(x+a*.5,z+b*.5,b*.2,b*.2,14),u,'#F0B840',t=.02)
    if k==1:dau_t(x,z-b*.1,min(a,b)*.62,DEN_t,u-.05,'tuT')
    if k==2:O(chi_t([(x,z-b*.8),(x,z)],.03,0),u,'#3F8069',t=.02);[O(ell(x+b*.3*math.cos(i*1.047),z+b*.2+b*.3*math.sin(i*1.047),b*.17,b*.17,12),u-.02,'#D8281C',t=.02) for i in range(6)];O(ell(x,z+b*.2,b*.17,b*.17,12),u-.05,'#F0B840',t=.02)
    if k==3:O(hop(x-a*.8,z-b*.2,x-a*.1,z+b*.8,.01),u,'#D8281C',t=.02);O(hop(x+.0,z-b*.8,x+a*.8,z+b*.1,.01),u,'#5B93A6',t=.02);O(ell(x+a*.4,z+b*.5,b*.25,b*.25,16),u,'#F0B840',t=.02)
    if k==4:O(tay(x-a,z-b,x+a,z-b*.2,.01),u,'#4F9CC4',t=.02);O([(x-.0,z-b*.15),(x,z+b*.7),(x+a*.5,z-b*.1)],u-.03,'#FFFFFF',t=.02);O([(x-a*.4,z-b*.2),(x+a*.6,z-b*.2),(x+a*.4,z-b*.5),(x-a*.2,z-b*.5)],u-.03,'#7A3D2C',t=.02)
def bangve_t(x,z,s,y,c):
    """bảng pha màu"""
    nhom_t(lambda:(O([ell(0,0,.42,.32,32),ell(.2,-.12,.07,.07,14)],0,'#D9A25C',t=.05),[O(ell(a,b,.075,.07,12),-.04,m,t=.03) for a,b,m in((-.25,.02,'#D8281C'),(-.13,.17,'#F0B840'),(.06,.2,'#5FA585'),(.25,.1,'#5B93A6'),(-.18,-.15,'#8E6AC0'))]),x,z,s,y)
def covem_t(x,z,s,y,a=0,c='#D8281C'):nhom_t(lambda:(O(chi_t([(0,-.7),(0,.2)],.045,0),0,'#B4764C',t=.05),O(hop(-.07,.15,.07,.32,.01),-.01,'#C9CFD8',t=.08),O(kin(bez((-.08,.32),((-.12,.5),(-.02,.6),(0,.72)),((.03,.6),(.12,.5),(.08,.32)))),-.02,c,t=.07)),x,z,s,y,a)
def sankhau_t(den=1,san=-1.15):
    """sân khấu có màn đỏ và đèn rọi"""
    O(tay(-1.7,san,1.7,1.75,.02),.95,'#5A2A3A',t=.05)
    if den:O([(-.25,1.7),(.25,1.7),(.95,san),(-.95,san)],.88,'#FFE9A0',t=.02)
    [O(kin([(q*1.86,1.8),(q*1.15,1.8)],bez((q*1.15,1.8),((q*1.2,.8),(q*1.5,.2),(q*1.45,san))),[(q*1.86,san)]),.7,'#C9402E',t=.16) for q in(-1,1)];[O(kin(arc(-1.4+.7*i,1.72,.36,.32,180,360,14)),.6,'#A93226',t=.12) for i in range(5)];O(hop(-1.88,1.66,1.88,1.86,.02),.55,'#8E261C',t=.16);O(tay(-1.88,san-.32,1.88,san+.05,.03),.5,'#8A5A2C',t=.3)
def gay_t(x,z,s,m,y):
    """đầu mèo nhìn từ sau"""
    c=('#DD8A3C','#A8501F') if m is CAM_t else ('#2C2A39','#4A4660') if m is DEN_t else('#F8EBCF','#DD8A3C')
    O(ell(x,z,s,s*.88,30),y,c[0],t=.08);[O([(x+q*s*.92,z+s*.33),(x+q*s*.85,z+s*1.32),(x+q*s*.2,z+s*.82)],y+.01,c[0],t=.06) for q in(-1,1)];[O(ribbon([(x+q*s*.3,z+s*.8),(x+q*s*.26,z+s*.4)],.022),y-.06,c[1],t=.02) for q in(-1,0,1)]
def danghita_t(x,z,s,y,a=0):nhom_t(lambda:(O(kin(bez((0,.2),((-.3,.3),(-.35,-.0),(-.25,-.1)),((-.5,-.3),(-.4,-.75),(0,-.75)),((.4,-.75),(.5,-.3),(.25,-.1)),((.35,.0),(.3,.3),(0,.2)))),0,'#C48F4C',t=.12),O(ell(0,-.25,.12,.12,18),-.08,'#3A2A20',t=.03),O(hop(-.05,.1,.05,1.0,.01),-.05,'#5A2A20',t=.06),O(hop(-.1,.95,.1,1.2,.03),-.05,'#5A2A20',t=.07)),x,z,s,y,a)
def nhac_t(x,z,s,y,c='#33475F'):O(ell(x,z,.12*s,.09*s,14),y,c,t=.04);day_t([(x+.1*s,z),(x+.1*s,z+.42*s)],y,.025*s,c);O([(x+.09*s,z+.45*s),(x+.3*s,z+.3*s),(x+.1*s,z+.28*s)],y,c,t=.03)
def tuong_t(x,z,s,y):
    """tượng mèo bằng đá trên bệ"""
    nhom_t(lambda:(O(tay(-.55,-1.0,.55,-.55,.03),0,'#8E98AD',t=.26),O(tay(-.65,-.6,.65,-.48,.02),-.03,'#A3ACBE',t=.3),O(kin(bez((-.4,-.48),((-.5,.0),(-.25,.3),(0,.3)),((.25,.3),(.5,.0),(.4,-.48)))),0,'#C2C6CC',t=.2),O(ell(0,.55,.36,.32,28),-.05,'#CED2D8',t=.2),[O([(q*.34,.62),(q*.32,1.05),(q*.06,.82)],-.02,'#C2C6CC',t=.14) for q in(-1,1)],[O(ribbon(arc(q*.14,.55,.07,.06,200,340,8),.02),-.17,'#7E8694',t=.02) for q in(-1,1)],O(ribbon(arc(0,.44,.06,.05,190,350,8),.018),-.17,'#7E8694',t=.02),[O(chi_t([(q*.15,-.1),(q*.15,-.46)],.07,0),-.1,'#CED2D8',t=.1) for q in(-1,1)]),x,z,s,y)
def exhibition_t():
    # khai mạc triển lãm: dây đỏ, tranh và tượng, khách xếp hàng xem
    O(tay(-1.88,-1.2,1.88,1.25,.02),.95,'#F6E3BC',t=.05);O(tay(-1.88,-1.88,1.88,-1.15,.02),.9,'#C9A070',t=.05);O(tay(-1.6,1.35,1.6,1.82,.04),.8,'#D8281C',t=.08);[sao_v(x,1.58,.13,.72) for x in(-1.0,0,1.0)];tranh_t(-1.3,.55,.4,.42,.85,4);tranh_t(1.3,.55,.4,.42,.85,2);tuong_t(0,.1,.78,.6)
    [O(chi_t([(x,-1.35),(x,-.7)],.04,0),.3,'#D9A030',t=.05) for x in(-.75,.75)];O(chi_t([(-.75,-.75),(0,-1.05),(.75,-.75)],.04),.28,'#D8281C',t=.05)
    for x,m,c in((-1.35,CAM_t,'#C9402E'),(-.8,DEN_t,'#5B93A6'),(.8,KEM_t,'#E9B24A'),(1.35,CAM_t,'#3F8069')):gay_t(x,-1.05,.27,m,.1);O(kin(bez((x-.22,-1.3),((x-.38,-1.5),(x-.35,-1.7),(x-.3,-1.86)),(x+.3,-1.86),((x+.35,-1.7),(x+.38,-1.5),(x+.22,-1.3)))),.14,c,t=.1)
def sculpture_t():
    # nghệ sĩ cầm đục búa tạc tượng mèo đá
    tuong_t(.8,-.35,1.42,.3);nguoi_t(-.95,-1.85,1.0,CAM_t,.2,'cuoi',4,ao='#B4764C',duoi=0,yt=-.4,tt=[(-.34,1.42),(-.8,1.55),(-.75,2.0)],tp=[(.34,1.4),(.75,1.2),(1.0,1.25)]);O(chi_t([(.05,-.6),(.42,-.55)],.04,0),-.1,'#8E98AD',t=.06);nhom_t(lambda:(O(chi_t([(0,-.3),(0,.3)],.045,0),0,'#8A5A2C',t=.06),O(tay(-.24,.24,.24,.5,.03),-.02,'#5C5A62',t=.16)),-1.62,.35,.85,-.15,20)
    [O([(a,b),(a+.12,b+.05),(a+.06,b+.14)],.0,'#A3ACBE',t=.08) for a,b in((.1,-1.75),(.3,-1.82),(-.15,-1.8),(.2,-.25),(.05,-.1))]
def masterpiece_t():
    # bức tranh tuyệt tác khung vàng tỏa sáng, có dây chắn và khách trầm trồ
    [O(chi_t([(0+1.35*math.cos(a),.55+1.0*math.sin(a)),(1.75*math.cos(a),.55+1.28*math.sin(a))],.05,0),.8,'#F0B840',t=.03) for a in [k*math.pi/8 for k in range(-1,10)]]
    O(tay(-1.05,-.35,1.05,1.45,.04),.5,'#D9A030',t=.2);O(tay(-.88,-.18,.88,1.28,.02),.38,'#33475F',t=.03);[O(ell(q*1.05,z,.14,.14,16),.36,'#F0C850',t=.12) for q in(-1,1) for z in(-.35,1.45)];O(kin(bez((-.5,-.18),((-.6,.15),(-.3,.3),(0,.3)),((.3,.3),(.6,.15),(.5,-.18)))),.33,'#5A2A20',t=.04);dau_t(0,.58,.48,KEM_t,.25,'tuT');O(tay(-.2,-.52,.2,-.4,.01),.4,'#F0C850',t=.05)
    [O(chi_t([(x,-1.8),(x,-1.0)],.05,0),.2,'#D9A030',t=.06) for x in(-.65,.65)];O(chi_t([(-.65,-1.05),(0,-1.35),(.65,-1.05)],.05),.18,'#D8281C',t=.06)
    nguoi_t(-1.35,-1.85,.62,CAM_t,.1,'soc',-8,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.62,1.3),(-.45,1.6)],tp=[(.34,1.4),(.62,1.3),(.45,1.6)]);nguoi_t(1.35,-1.85,.62,DEN_t,.1,'soc',8,ao='#E9B24A',duoi=0,tt=[(-.34,1.4),(-.62,1.3),(-.45,1.6)],tp=[(.34,1.4),(.62,1.3),(.45,1.6)])
def performance_t():
    # vở diễn đang diễn ra: vua, hiệp sĩ, rồng trên sân khấu có phông cảnh
    sankhau_t(0,-1.0);O(tay(-1.3,-.95,1.3,1.4,.02),.9,'#33406A',t=.03);trang_t(.75,.95,.22,.85);[O(tay(x-.16,-.95,x+.16,h,.01),.86,'#6E7890',t=.03) for x,h in((-.95,.5),(-.55,.2),(-.2,.45))]
    vm=lambda ve:ve([[(-.5,2.5),(-.6,3.0),(-.28,2.75),(0,3.1),(.28,2.75),(.6,3.0),(.5,2.5)]],-.46,'#F0B840',t=.07)
    nguoi_t(-.65,-.98,.68,KEM_t,.45,'khocn',4,ao='#8E6AC0',duoi=0,them=vm,tt=[(-.34,1.42),(-.75,1.6),(-.8,2.1)],tp=[(.34,1.42),(.75,1.3),(1.0,1.5)]);nguoi_t(.65,-.98,.68,DEN_t,.45,'hat',-4,ao='#8E98AD',duoi=0,tp=[(.34,1.42),(.75,1.6),(.9,2.1)],tt=[(-.34,1.42),(-.65,1.1),(-.35,.9)]);O([(1.24,.42),(1.32,.42),(1.36,1.2),(1.28,1.32),(1.2,1.2)],.2,'#C9CFD8',t=.05)
    for x,m in((-1.3,CAM_t),(-.45,DEN_t),(.4,KEM_t),(1.25,CAM_t)):gay_t(x,-1.62,.3,m,.0)
def creative_t():
    # vẽ gì cũng ra: từ đầu tuôn ra cá bay, nhà nấm, cầu vồng, tên lửa
    nguoi_t(-.0,-1.85,1.05,CAM_t,.2,'vui',0,ao='#F0B840',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.75,1.2),(-1.0,1.4)],tp=[(.34,1.42),(.75,1.4),(1.0,1.75)]);bangve_t(-1.15,-.35,.9,-.1,0);covem_t(1.1,.15,.85,-.1,-15)
    for i,c in enumerate(('#D8281C','#F0923A','#F0D060','#5FA585','#5B93A6')):O(ribbon(arc(0,.75,1.05-.12*i,.95-.12*i,0,180,30),.06),.6,c,t=.04)
    nhom_t(lambda:ca_t(0,0,.3,0,'#F0923A'),-1.45,1.25,1,.3,20);nhom_t(lambda:(O(tay(-.18,-.3,.18,.05,.03),0,'#FBF5E6',t=.1),O(kin(arc(0,.02,.38,.36,0,180,20)),-.03,'#D8281C',t=.14),[O(ell(a,b,.06,.05,10),-.12,'#FFFFFF',t=.02) for a,b in((-.18,.14),(.05,.24),(.2,.1))],O(tay(-.07,-.3,.07,-.1,.02),-.06,'#7A3D2C',t=.03)),1.45,1.15,1,.3);nhom_t(lambda:tenlua2_t(0,0,.32,0,25,0),-1.5,.45,.9,.3);[sao_v(x,z,.12,.3) for x,z in((1.6,.5),(-.95,1.72),(.9,1.75))]
    [O(ell(x,z,.13,.1,14),.1,c,t=.03) for x,z,c in((-1.5,-1.7,'#D8281C'),(1.3,-1.75,'#5B93A6'),(-1.15,-1.8,'#F0B840'),(1.62,-1.6,'#5FA585'))]
def inspire_t():
    # xem ca sĩ hát, tim lóe sáng, về ôm đàn tập hát theo
    O(tay(-1.85,-.35,-.05,1.8,.06),.7,'#33406A',t=.06);O([(-1.15,1.75),(-.75,1.75),(-.35,-.3),(-1.55,-.3)],.62,'#FFE9A0',t=.02);nguoi_t(-.95,-.25,.66,KEM_t,.4,'hat',0,ao='#D8281C',duoi=0,tp=[(.34,1.4),(.6,1.3),(.35,1.55)]);mic_t(-.7,.72,.4,.1,20);nhac_t(-1.6,1.3,.8,.4,'#F0B840');nhac_t(-.35,1.35,.8,.4,'#F0B840')
    muiten_t([(.1,1.1),(.55,1.35),(.9,1.0)],.08,.3,'#F0923A');nguoi_t(.85,-1.85,1.05,CAM_t,.2,'vui',5,ao='#5B93A6',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.62,1.05),(-.3,.8)],tp=[(.34,1.4),(.75,1.2),(.7,1.3)]);danghita_t(.8,-.95,.85,-.15,-50);tim_t(1.45,1.1,.022,.2);[O(chi_t([(1.45+.36*math.cos(a),1.12+.36*math.sin(a)),(1.45+.5*math.cos(a),1.12+.5*math.sin(a))],.025,0),.2,'#F0B840',t=.03) for a in(.2,.9,1.57,2.24)]
    dau_t(-1.05,-1.15,.42,CAM_t,.3,'vui');[O(chi_t([(-1.05+.58*math.cos(a),-1.05+.58*math.sin(a)),(-1.05+.7*math.cos(a),-1.05+.7*math.sin(a))],.025,0),.3,'#F0B840',t=.03) for a in(.1,.7,2.44,3.04)];muiten_t([(-.35,-1.2),(.05,-1.2)],.07,.3,'#F0923A')
def novel_t():
    # quyển truyện dày bìa có mèo và lâu đài, mèo đọc say sưa dưới đèn
    nhom_t(lambda:(O(tay(-.72,-.98,.78,.98,.03),.1,'#FBF5E6',t=.3),O(tay(-.8,-1.02,.72,1.02,.04),-.06,'#33475F',t=.08),O(tay(-.8,-1.02,-.62,1.02,.02),-.12,'#23304A',t=.05),trang_t(.35,.62,.2,-.14),[O(tay(x-.12,-.25,x+.12,h,.01),-.13,'#8E98AD',t=.03) for x,h in((-.25,.35),(.1,.6),(.42,.3))],[O([(x-.17,h),(x+.17,h),(x,h+.24)],-.14,'#C9402E',t=.03) for x,h in((-.25,.35),(.1,.6),(.42,.3))],dau_t(.05,-.55,.3,CAM_t,-.18,'soc'),O([(.5,-1.02),(.62,-1.02),(.62,-1.3),(.56,-1.22),(.5,-1.3)],.0,'#D8281C',t=.03)),-.85,.4,1.05,.3,4)
    nguoi_t(1.0,-1.85,1.0,CAM_t,.2,'xuong',0,ao='#C9402E',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.62,1.05),(-.45,.9)],tp=[(.34,1.4),(.62,1.05),(.45,.9)]);sach_t(1.0,-.95,.95,-.35,'#33475F');O(tay(-1.6,-1.85,.3,-1.0,.03),.6,'#8A5A2C',t=.1);[O(tay(-1.5+.22*i,-1.82,-1.32+.22*i,-1.2+.1*(i%3),.01),.45,c,t=.14) for i,c in enumerate(('#C9402E','#3F8069','#E9B24A','#5B93A6','#8E6AC0','#F0923A','#33475F','#C9785A'))]
def plot_t():
    # đường truyện trong sách: mở đầu êm, dâng lên đỉnh gặp rồng, rồi kết vui
    O([(-1.85,-1.2),(0,-1.5),(0,-1.75),(-1.85,-1.5)],.6,'#C9402E',t=.1);O([(1.85,-1.2),(0,-1.5),(0,-1.75),(1.85,-1.5)],.6,'#C9402E',t=.1);O([(-1.75,-1.05),(0,-1.4),(0,-1.65),(-1.75,-1.35)],.5,'#FFFFFF',t=.08);O([(1.75,-1.05),(0,-1.4),(0,-1.65),(1.75,-1.35)],.5,'#FFFFFF',t=.08)
    N=[(-1.6,-.6),(-1.0,-.45),(-.45,.25),(.2,1.0),(.75,.2),(1.15,-.45),(1.65,-.55)];O(ribbon(cr(N),.06),.4,'#D8281C',t=.05)
    nhanho_t(-1.45,.0,.5,.3);dau_t(-.95,-.12,.24,CAM_t,.15,'cuoi');nguoi_t(-.62,.38,.32,CAM_t,.2,'daT',10,ao='#8E98AD',duoi=0,nga=15)
    nhom_t(lambda:(O(ell(0,0,.42,.34,28),0,'#3F8069',t=.16),[O([(q*.3,.18),(q*.36,.55),(q*.1,.3)],.02,'#F0B840',t=.08) for q in(-1,1)],[O(ell(q*.17,.1,.09,.1,14),-.1,'#F0D060',t=.03) for q in(-1,1)],[O(ell(q*.17,.09,.035,.07,10),-.13,'#23222E',t=.02) for q in(-1,1)],O(kin(arc(0,-.08,.25,.17,180,360,14)),-.1,'#7A1F16',t=.03),[O([(q-.05,-.08),(q+.05,-.08),(q,-.18)],-.13,'#FFFFFF',t=.02) for q in(-.13,0,.13)],nhom_t(lambda:lua_t(0,0,.5,0),.62,-.12,1,0,-80)),.25,1.42,.95,.2)
    dau_t(1.15,.2,.27,CAM_t,.15,'vui');dau_t(1.62,.2,.27,KEM_t,.15,'vui',them=no_t);tim_t(1.4,.65,.014,.2)
def character_t():
    # nhân vật mèo hiệp sĩ bước ra từ trang sách, mũi tên chỉ vào
    O([(-1.8,-1.1),(0,-1.4),(0,-1.75),(-1.8,-1.45)],.6,'#33475F',t=.12);O([(1.8,-1.1),(0,-1.4),(0,-1.75),(1.8,-1.45)],.6,'#33475F',t=.12);O(kin(bez((-1.7,-.75),((-1.2,-.55),(-.5,-.7),(0,-1.05)),(0,-1.55),((-.5,-1.3),(-1.2,-1.2),(-1.7,-1.3)))),.5,'#FFFFFF',t=.06);O(kin(bez((1.7,-.75),((1.2,-.55),(.5,-.7),(0,-1.05)),(0,-1.55),((.5,-1.3),(1.2,-1.2),(1.7,-1.3)))),.5,'#FFFFFF',t=.06)
    O(ell(0,.25,1.15,1.35,50),.8,'#FFE9A0',t=.04);O(kin(bez((-.3,.45),((-.9,.1),(-.95,-.6),(-.8,-1.0)),((-.3,-.8),(.3,-.8),(.8,-1.0)),((.95,-.6),(.9,.1),(.3,.45)))),.45,'#D8281C',t=.08)
    nguoi_t(0,-1.2,.98,CAM_t,.2,'cuoi',0,ao='#33475F',duoi=0,tt=[(-.34,1.4),(-.7,1.1),(-.35,.85)],tp=[(.34,1.42),(.8,1.55),(.98,2.0)],them=lambda ve:(ve([ell(0,2.5,.98,.14,30)],-.5,'#5A2A20',t=.06),ve([kin(arc(0,2.5,.55,.5,0,180,22))],-.44,'#5A2A20',t=.07),ve([[(.35,2.6),(.95,3.1),(1.0,2.85),(.5,2.5)]],-.56,'#F0B840',t=.05)));O([(.93,.78),(.99,.78),(1.1,1.75),(1.02,1.8)],-.1,'#C9CFD8',t=.05);O(chi_t([(.82,.85),(1.12,.8)],.035,0),-.14,'#F0B840',t=.05);muiten_t([(-1.55,1.35),(-.95,.95)],.1,.1,'#D8281C')
def lyrics_t():
    # tờ lời bài hát: khuông nhạc, dưới mỗi nốt là chữ; hàng chữ được khoanh và chỉ
    O(tay(-1.75,-1.0,1.55,1.85,.04),.5,'#FFFFFF',t=.08)
    for j,z in enumerate((1.3,.0)):
        [O(ribbon([(-1.55,z+.1*k-.1),(1.35,z+.1*k-.1)],.008),.44,'#8E98AD',t=.012) for k in range(5)]
        for i,h in enumerate((0,.15,.05,.25,.1,.2)):nhac_t(-1.3+.5*i,z-.05+h,.75,.4,'#33475F')
        for i,l in enumerate((.34,.3,.38,.26,.36,.3)):O(hop(-1.35+.5*i-l/2,z-.52,-1.35+.5*i+l/2,z-.38,.03),.42,'#F0923A' if j==0 else '#C9785A',t=.04)
    O([ell(-.1,.85,1.68,.24,60),ell(-.1,.85,1.61,.17,58)],.25,'#D8281C',t=.05);muiten_t([(1.75,.1),(1.6,.6)],.09,.2,'#D8281C')
    nguoi_t(.9,-1.86,.78,CAM_t,.1,'hat',0,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.6,1.3),(-.32,1.5)]);mic_t(.58,-.78,.42,-.3,-15)
    O(tay(-1.75,-1.75,.05,-1.2,.12),.2,'#FFE9A0',t=.05);O([(-.05,-1.4),(.45,-1.0),(-.05,-1.55)],.23,'#FFE9A0',t=.05);[O(hop(a,-1.55,a+l,-1.41,.03),.13,'#F0923A',t=.03) for a,l in((-1.6,.34),(-1.15,.3),(-.75,.38),(-.28,.2))]
def livemusic_t():
    # ban nhạc chơi ngay tại quán, khách ngồi bàn nâng ly
    O(tay(-1.75,-.85,1.75,1.75,.04),.95,'#5A2A3A',t=.05);[O([(x-.12,1.7),(x+.12,1.7),(x+.55,-.6),(x-.55,-.6)],.9-.01*i,c,t=.015) for i,(x,c) in enumerate(((-1.0,'#F6C89A'),(0,'#FFE9A0'),(1.0,'#A9CFE0')))];O(tay(-1.85,-.98,1.85,-.6,.03),.6,'#8A5A2C',t=.3)
    nguoi_t(-1.05,-.6,.66,DEN_t,.4,'cuoi',0,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.62,1.05),(-.3,.8)],tp=[(.34,1.4),(.65,1.1),(.5,1.2)]);danghita_t(-1.05,-.05,.5,.2,-50);nguoi_t(0,-.6,.7,CAM_t,.4,'hat',0,ao='#D8281C',duoi=0,tp=[(.34,1.4),(.6,1.3),(.3,1.5)]);mic_t(.2,.42,.4,.1,10)
    nguoi_t(1.1,-.45,.62,KEM_t,.5,'vui',0,ao='#E9B24A',duoi=0,tt=[(-.34,1.42),(-.7,1.3),(-.75,1.7)],tp=[(.34,1.42),(.7,1.3),(.75,1.7)]);O(ell(1.1,-.35,.32,.3,26),.3,'#C9402E',t=.2);O(ell(1.1,-.35,.25,.23,24),.18,'#FBF5E6',t=.03);[O(ell(1.1+q*.42,.0,.2,.07,20),.25,'#E9B24A' if q<0 else '#FBF5E6',t=.08) for q in(-1,1)];nhac_t(-.62,1.25,.8,.4,'#F0B840');nhac_t(.55,1.3,.8,.4,'#F0B840')
    for x,m,c in((-1.2,KEM_t,'#3F8069'),(.0,DEN_t,'#C9402E'),(1.2,CAM_t,'#5B93A6')):gay_t(x,-1.3,.3,m,.1);O(kin(arc(x,-1.88,.4,.42,0,180,16)),.15,c,t=.1);O([(x+.42,-1.0),(x+.6,-1.0),(x+.57,-1.28),(x+.45,-1.28)],-.02,'#F0B840',t=.08);O(chi_t([(x+.3,-1.65),(x+.5,-1.3)],.06,0),.05,'#DD8A3C' if m is CAM_t else '#2C2A39' if m is DEN_t else '#F8EBCF',t=.07)
def audition_t():
    # một mình diễn trước ba giám khảo ngồi bàn chấm, bên ngoài còn hàng ghế chờ
    O([(-1.0,1.8),(-.6,1.8),(.0,-1.75),(-1.6,-1.75)],.8,'#FFE9A0',t=.02);O(ell(-.8,-1.75,.85,.12,34),.7,'#F0D060',t=.04);nguoi_t(-.8,-1.75,.98,KEM_t,.3,'hat',0,ao='#F08CA0',duoi=0,them=no_t,yt=-.45,tt=[(-.34,1.42),(-.8,1.5),(-1.0,1.9)],tp=[(.34,1.4),(.6,1.3),(.35,1.55)]);mic_t(-.45,-.25,.5,-.2,15);nhac_t(-1.6,1.1,.8,.4);nhac_t(-.05,1.35,.8,.4)
    for i,(z,m,n) in enumerate(((.75,DEN_t,'tuT'),(-.2,CAM_t,'liec'),(-1.15,BAC_t,'cuoi'))):nguoi_t(1.25,z-.75,.55,m,.5-.15*i,n,0,ao=['#33475F','#C9402E','#6E5A8A'][i],duoi=0,them=kinh_t if i==2 else None);O(tay(.65,z-.42,1.85,z-.1,.03),.25-.15*i,'#8A5A2C',t=.2);to_t(1.05,z-.1,.17,.2,.1-.15*i,8);O(ell(1.55,z-.24,.12,.12,16),.1-.15*i,['#D8281C','#D8281C','#3F8069'][i],t=.05)
def review_t():
    # xem phim xong viết bài chấm sao: bảng phim, tờ bài có sao và ngón cái
    nhom_t(lambda:(O(tay(-.75,-.55,.75,.35,.03),0,'#23222E',t=.1),nhom_t(lambda:(O(hop(-.75,-.02,.78,.2,.01),0,'#23222E',t=.1),[O([(-.6+.4*i,-.02),(-.42+.4*i,-.02),(-.3+.4*i,.2),(-.48+.4*i,.2)],-.07,'#FFFFFF',t=.02) for i in range(4)]),0,.4,1,-.01,10),[O([(-.62+.4*i,.18),(-.44+.4*i,.18),(-.56+.4*i,.35),(-.74+.4*i,.35)],-.07,'#FFFFFF',t=.02) for i in range(4)],O([(-.15,-.35),(-.15,.05),(.22,-.15)],-.07,'#F0B840',t=.03)),-1.05,1.05,.95,.3)
    O(tay(-.15,-.95,1.85,1.75,.05),.5,'#FFFFFF',t=.08);[O(sao_p(.12+.37*i,1.42,.19),.42,'#F0B840' if i<4 else '#D9D3C6',t=.05) for i in range(5)];dong_t(.05,1.65,1.0,7,.2,.44,'#8E98AD',.026);like_v(1.4,-.62,.8,.4)
    nguoi_t(-.75,-1.85,.95,CAM_t,.1,'tuT',4,ao='#C9402E',duoi=0,yt=-.4,them=kinh_t,tt=[(-.34,1.4),(-.7,1.1),(-.35,.85)],tp=[(.34,1.42),(.8,1.35),(1.1,1.5)]);but_t(.35,-.3,.75,-.1,25)
def like_v(x,z,s,y):nhom_t(lambda:(O(tay(-.1,-.3,.38,.18,.1),0,'#F0B26A',t=.1),O(chi_t([(.02,.1),(.1,.45)],.1,0),.01,'#F0B26A',t=.1),O(tay(-.36,-.32,-.12,.16,.03),-.02,'#5B93A6',t=.12),[O(ribbon([(.12,-.18+.12*i),(.36,-.18+.12*i)],.012),-.06,'#C98A4A',t=.015) for i in range(3)]),x,z,s,y)
def talent_t():
    # cùng vẽ bông hoa: hai bạn nguệch ngoạc, bé mèo ở giữa vẽ tuyệt đẹp, tỏa sáng
    O([(-.25,1.85),(.25,1.85),(.95,-1.8),(-.95,-1.8)],.95,'#FFE9A0',t=.02);[sao_v(x,z,r,.3) for x,z,r in((-.85,1.5,.16),(.85,1.5,.16),(0,1.68,.2))]
    [O(chi_t([(q*.62,-1.0),(q*.35,1.2)],.04,0),.75,'#8A5A2C',t=.05) for q in(-1,1)];tranh_t(0,.55,.62,.68,.6,4);nguoi_t(0,-1.85,.78,CAM_t,.2,'vui',0,ao='#F0B840',duoi=0,tt=[(-.34,1.4),(-.72,1.2),(-.8,.95)],tp=[(.34,1.42),(.75,1.5),(.72,1.95)]);covem_t(.6,.0,.62,-.05,10);bangve_t(-.68,-1.1,.55,-.1,0)
    for q,m,c in((-1,DEN_t,'#5B93A6'),(1,KEM_t,'#C9402E')):
        nguoi_t(q*1.35,-1.85,.68,m,.3,'soc',0,ao=c,duoi=0);O(tay(q*1.42-.36,.1,q*1.42+.36,.95,.02),.5,'#FFFFFF',t=.05);O(chi_t([(q*1.42-.2,.3),(q*1.42,.36),(q*1.42+.2,.28)],.022,0),.42,'#33475F',t=.02);O(chi_t([(q*1.42,.36),(q*1.42+.03,.75),(q*1.42+.17,.45),(q*1.42,.5)],.022,0),.41,'#33475F',t=.02)
def applause_t():
    # khán giả đứng dậy vỗ tay, hoa ném lên, diễn viên cúi chào
    sankhau_t(1,.05);nguoi_t(0,.1,.5,KEM_t,.45,'camon',0,ao='#D8281C',duoi=0,them=no_t);[O(ell(x,z,.08,.08,10),.3,c,t=.05) for x,z,c in((-.6,.6,'#F08CA0'),(.6,.75,'#F0B840'),(-.45,.2,'#D8281C'),(.5,.25,'#F08CA0'))]
    for i,(x,z,m) in enumerate(((-1.2,-1.5,CAM_t),(0,-1.55,DEN_t),(1.2,-1.5,KEM_t))):
        c='#F0B26A' if m is CAM_t else '#4A4660' if m is DEN_t else '#FBF5E6';d='#DD8A3C' if m is CAM_t else '#2C2A39' if m is DEN_t else '#F8EBCF'
        gay_t(x,z,.36,m,.1)
        for q in(-1,1):O(chi_t([(x+q*.42,-1.88),(x+q*.4,-1.2),(x+q*.12,-.78)],.08),.0,d,t=.09);O(ell(x+q*.1,-.68,.11,.17,18),-.06+.02*q,c,t=.08)
        [O(chi_t([(x+.27*math.cos(a),-.62+.27*math.sin(a)),(x+.4*math.cos(a),-.62+.4*math.sin(a))],.025,0),-.0,'#F0923A',t=.03) for a in(.35,.95,1.57,2.2,2.8)]
def stage_t():
    # sân khấu lớn trống trải, một mèo bé tí giữa vệt đèn
    sankhau_t(1,-1.05);nguoi_t(0,-1.02,.34,KEM_t,.4,'cuoi',0,ao='#D8281C',duoi=0);mic_t(.3,-.62,.35,.35);[O([(x-.1,1.55),(x+.1,1.55),(x+.17,1.38),(x-.17,1.38)],.45,'#23222E',t=.12) for x in(-.8,0,.8)];[O(tay(-.5-.12*i,-1.55-.14*i,.5+.12*i,-1.4-.14*i,.02),.3-.08*i,'#A87238',t=.14) for i in range(3)];muiten_t([(-1.6,-1.72),(-.98,-1.72)],.07,.0,'#D8281C');muiten_t([(1.6,-1.72),(.98,-1.72)],.07,.0,'#D8281C')
def handmade_t():
    # nặn bát gốm trên bàn xoay bằng tay; máy móc bị gạch
    nguoi_t(-.2,-1.7,1.05,CAM_t,.4,'cuoi',0,ao='#B4764C',duoi=0,yt=-.45,tt=[(-.34,1.35),(-.75,1.05),(-.42,.72)],tp=[(.34,1.35),(.75,1.05),(.42,.72)]);O(kin(bez((-.58,-.55),((-.6,-.85),(-.42,-1.1),(-.35,-1.12)),(-.05,-1.12),((.02,-1.1),(.2,-.85),(.18,-.55)))),-.05,'#C9785A',t=.2);O(ell(-.2,-.55,.38,.08,26),-.12,'#A85A40',t=.12);O(ell(-.2,-1.18,.68,.12,34),.0,'#8E98AD',t=.2);O(tay(-.32,-1.7,-.08,-1.2,.02),.1,'#6E7890',t=.12);O(ell(-.2,-1.76,.55,.1,30),.1,'#6E7890',t=.12);[O(ell(-.2+q*.44,-.82,.15,.17,18),-.2,'#F0B26A',t=.1) for q in(-1,1)]
    O(hop(.85,-.55,1.85,-.45,.02),.4,'#8A5A2C',t=.24);O(hop(.85,-1.25,1.85,-1.15,.02),.4,'#8A5A2C',t=.24);[O(kin(arc(x,z,.21,.24,180,360,16)),.25,c,t=.14) for x,z,c in((1.1,-.2,'#5B93A6'),(1.6,-.2,'#C9785A'),(1.1,-.9,'#E9B24A'),(1.6,-.9,'#3F8069'))];tim_t(-1.35,1.1,.02,.3)
    nhamay_t(1.25,1.05,.5,.5,1);dau_nhan_t(1.25,1.05,.95,.15,0)
def gallery_t():
    # phòng tranh: tường kín tranh lớn nhỏ, ghế băng, một mèo thong thả ngắm
    O(tay(-1.88,-1.05,1.88,1.8,.02),.95,'#CFD6DE',t=.05);O([(-1.88,-1.05),(1.88,-1.05),(1.88,-1.85),(-1.88,-1.85)],.92,'#B4864C',t=.05);O(hop(-1.88,-1.1,1.88,-.98,.01),.88,'#FBF5E6',t=.05)
    for x,z,w,h,k in((-1.25,.95,.48,.55,1),(-.15,1.15,.45,.38,0),(1.1,.95,.62,.55,4),(-1.35,-.3,.38,.38,2),(-.15,.05,.55,.45,3),(1.3,-.3,.42,.42,2)):tranh_t(x,z,w,h,.85,k);O([(x-.09,z+h+.17),(x+.09,z+h+.17),(x+.13,z+h+.08),(x-.13,z+h+.08)],.8,'#33475F',t=.08)
    O(hop(.25,-1.35,1.45,-1.2,.03),.3,'#7A3D2C',t=.3);[O(hop(x-.05,-1.7,x+.05,-1.35,.01),.32,'#33475F',t=.12) for x in(.4,1.3)];gay_t(-.55,-.72,.32,CAM_t,.2);O(kin(bez((-.75,-1.0),((-1.0,-1.2),(-.95,-1.5),(-.82,-1.62)),(-.28,-1.62),((-.15,-1.5),(-.1,-1.2),(-.35,-1.0)))),.25,'#5B93A6',t=.12);[O(hop(x-.09,-1.82,x+.09,-1.55,.02),.27,'#DD8A3C',t=.1) for x in(-.7,-.4)]
# ---------- chủ đề Xã hội ----------
def co_t(x,z,s,y,c='#D8281C'):
    """cờ trên cán, chân cán ở (x,z)"""
    O(chi_t([(x,z),(x,z+1.0*s)],.03*s,0),y,'#7A3D2C',t=.04);O(tay(x,z+.6*s,x+.55*s,z+1.0*s,.01),y,c,t=.03);sao_v(x+.27*s,z+.8*s,.12*s,y-.03)
def quochoi_t(x,z,s,y):
    """tòa nhà chính phủ mái vòm, đáy z−.75s, đỉnh z+1.6s"""
    nhom_t(lambda:(O(tay(-1.25,-.6,1.25,.15,.02),.05,'#F6E3BC',t=.16),O([(-.62,.12),(.62,.12),(0,.5)],-.05,'#E4C98A',t=.2),[O(tay(-1.1+.314*i-.07,-.58,-1.1+.314*i+.07,.12,.01),-.05,'#FFFFFF',t=.12) for i in range(8)],O(tay(-1.4,-.75,1.4,-.58,.02),-.06,'#C9CFD8',t=.24),O(tay(-.42,.3,.42,.6,.02),.08,'#F6E3BC',t=.16),O(kin(arc(0,.58,.45,.5,0,180,26)),.06,'#5B93A6',t=.18),co_t(0,1.05,.6,.05)),x,z,s,y)
def thungphieu_t(x,z,s,y,p=1):nhom_t(lambda:(O(tay(-.6,-.55,.6,.4,.04),0,'#5B93A6',t=.26),O(tay(-.66,.36,.66,.52,.03),-.03,'#33475F',t=.32),O(hop(-.32,.42,.32,.47,.01),-.2,'#17161F',t=.02),O(ell(0,-.08,.27,.27,26),-.14,'#FBF5E6',t=.03),O(chi_t([(-.13,-.08),(-.03,-.19),(.15,.06)],.04,0),-.18,'#D8281C',t=.03),phieu_t(0,.72,.62,.1,4) if p else None),x,z,s,y)
def phieu_t(x,z,s,y,a=0):nhom_t(lambda:(O(tay(-.32,-.42,.32,.42,.02),0,'#FFFFFF',t=.04),[(O([hop(-.23,b-.07,-.09,b+.07,.01),hop(-.2,b-.04,-.12,b+.04,.01)],-.03,'#33475F',t=.02),O(hop(-.02,b-.025,.24,b+.025,.01),-.03,'#8E98AD',t=.02)) for b in(.22,0,-.22)],O(chi_t([(-.22,.0),(-.16,-.06),(-.04,.1)],.022,0),-.06,'#D8281C',t=.02)),x,z,s,y,a)
def bucnoi_t(x,z,s,y,c='#8A5A2C'):nhom_t(lambda:(O([(-.42,.35),(.42,.35),(.34,-.7),(-.34,-.7)],0,c,t=.2),O(tay(-.5,.3,.5,.45,.03),-.04,'#7A3D2C',t=.26),O(chi_t([(.15,.45),(.1,.72)],.022),-.1,'#23222E',t=.03),O(ell(.09,.76,.055,.07,12),-.1,'#23222E',t=.06)),x,z,s,y)
def bat_t(x,z,s,y,c='#8E98AD',xu=1):nhom_t(lambda:([xu_t(a,.08,.13,.02) for a in(-.12,.1)] if xu else None,O(kin(arc(0,.05,.34,.3,180,360,18)),0,c,t=.16),O(ell(0,.05,.34,.06,22),-.05,'#5C5A62',t=.08) if not xu else None),x,z,s,y)
def va_t(ve):
    """mảnh vá trên áo"""
    for a,b,c in((-.2,.95,'#E9B24A'),(.18,1.2,'#5B93A6')):ve([tay(a-.11,b-.11,a+.11,b+.11,.01)],-.3,c,t=.02)
def government_t():
    # tòa nhà nhà nước có cờ, các vị mặc vest đứng trước, bàn tay xây trường
    quochoi_t(0,.35,1.08,.7)
    for x,m,c in((-1.2,DEN_t,'#33475F'),(-.4,BAC_t,'#4A4660'),(.4,KEM_t,'#33475F'),(1.2,CAM_t,'#4A4660')):nguoi_t(x,-1.85,.58,m,.2,'tuT',0,ao=c,duoi=0,tt=[(-.34,1.4),(-.6,1.1),(-.3,.9)],tp=[(.34,1.4),(.6,1.1),(.3,.9)]);caravat_t(x,-1.85,.58,.1,'#D8281C')
def election_t():
    # ngày bầu cử: hàng cử tri, hòm phiếu, hai áp phích ứng viên, cờ
    for q,m,c in((-1,DEN_t,'#D8281C'),(1,KEM_t,'#5B93A6')):O(tay(q*.95-.62,.45,q*.95+.62,1.8,.04),.7,c,t=.07);O(tay(q*.95-.5,.72,q*.95+.5,1.68,.02),.64,'#FBF5E6',t=.02);dau_t(q*.95,1.1,.42,m,.5,'cuoi');[sao_v(q*.95+a,.58,.09,.62) for a in(-.3,0,.3)]
    thungphieu_t(1.05,-1.2,.95,.2)
    for i,(x,m,c) in enumerate(((.05,CAM_t,'#E9B24A'),(-.55,DEN_t,'#C9402E'),(-1.1,KEM_t,'#3F8069'),(-1.6,CAM_t,'#5B93A6'))):nguoi_t(x,-1.85+.06*i,.62-.03*i,m,.1+.12*i,'cuoi',0,ao=c,duoi=0,tp=[(.34,1.42),(.65,1.3),(.72,1.6)]);phieu_t(x+.42,-.75+.05*i,.3,.12*i,-6)
def citizen_t():
    # thẻ căn cước có ảnh mèo và cờ nước, mèo đặt tay lên ngực dưới quốc kỳ
    O(tay(-1.85,-.1,.85,1.6,.1),.5,'#CFE6E0',t=.08);O(tay(-1.85,1.2,.85,1.6,.08),.44,'#D8281C',t=.04);sao_v(-1.5,1.4,.13,.38);O(hop(-1.25,1.35,.3,1.45,.02),.38,'#FBF5E6',t=.02);O(tay(-1.68,.08,-.78,1.05,.03),.43,'#FFFFFF',t=.02);dau_t(-1.23,.5,.36,CAM_t,.3,'chan');dong_t(-.6,.65,.9,3,.22,.43,'#33475F',.032);[O(ribbon(arc(.35,.25,.05+.06*i,.07+.07*i,0,300,14),.014),.42,'#D8281C',t=.02) for i in range(3)]
    O(chi_t([(.95,-1.85),(.95,1.75)],.04,0),.75,'#7A3D2C',t=.05);O(kin(bez((.97,1.75),((1.2,1.85),(1.5,1.6),(1.85,1.72)),(1.85,1.12),((1.5,1.0),(1.2,1.25),(.97,1.15)))),.75,'#D8281C',t=.05);sao_v(1.4,1.45,.2,.7);nguoi_t(1.05,-1.85,.95,CAM_t,.2,'cuoi',0,ao='#5B93A6',duoi=0,yt=-.4,tp=[(.34,1.4),(.65,1.1),(.1,1.12)]);qd_t(-.9,-1.1,.55,.4);ghim_t(-.75,-.75,.42,.15)
def inequality_t():
    # hai mèo cùng đứng: một bên núi tiền biệt thự, một bên một xu; cân lệch
    O(tay(-1.88,-1.85,-.1,-.75,.02),.6,'#E9B24A',t=.16);O(tay(.1,-1.85,1.88,-1.62,.02),.6,'#8E98AD',t=.16);nguoi_t(-.65,-.72,.72,KEM_t,.2,'cuoi',0,ao='#33475F',duoi=0,them=lambda ve:(ve([tay(-.4,2.5,.4,3.05,.02)],-.45,'#23222E',t=.07),ve([hop(-.7,2.42,.7,2.54,.03)],-.5,'#23222E',t=.07)));[coc_t(-1.65+.42*i,-.62,n,.2,.25+.05*i) for i,n in enumerate((9,6))];chungcu_t(-1.35,1.1,.4,.55,.7,2,3,'#F6E3BC');tien_t(-.0,-.3,.4,.1,20)
    nguoi_t(1.05,-1.6,.72,CAM_t,.2,'buon',0,ao='#9A7A5C',duoi=0,them=va_t,tt=[(-.34,1.4),(-.6,1.1),(-.25,.95)],tp=[(.34,1.4),(.6,1.1),(.25,.95)]);xu_t(1.05,-.9,.13,-.2);O([hop(.55,.75,1.55,.9,.02)],.3,'#D8281C',t=.05);O([hop(.55,1.1,1.55,1.25,.02)],.3,'#D8281C',t=.05);O(chi_t([(.8,.5),(1.3,1.5)],.06,0),.22,'#D8281C',t=.05)
def poverty_t():
    # gia đình nghèo: mái lá dột, áo vá, bát không, ví rỗng
    O(tay(-1.55,-1.7,1.55,.55,.02),.8,'#9A7A5C',t=.06);[O(ribbon([(-1.55+.44*i,-1.7),(-1.55+.44*i,.55)],.012),.75,'#6E5440',t=.02) for i in range(1,7)];O([(-1.85,.5),(-1.3,1.45),(-.2,1.35),(-.05,1.1),(.2,1.5),(1.3,1.35),(1.85,.45)],.6,'#A88A4A',t=.16);O([(.0,.75),(.35,.95),(.45,.68),(.2,.58)],.5,'#33406A',t=.02);[giot_t(.25,.35-.28*i,.06,.4,'#4F9CC4') for i in range(3)];nut_t([[(-1.3,.1),(-1.1,-.2),(-1.25,-.5)]],.7,'#3A2A20')
    nguoi_t(-.85,-1.85,.8,CAM_t,.3,'buon',0,ao='#8E98AD',duoi=0,them=va_t,tp=[(.34,1.4),(.6,1.1),(.4,.95)]);nguoi_t(.9,-1.85,.76,KEM_t,.3,'met',0,ao='#9A7A5C',duoi=0,them=va_t);nguoi_t(.05,-1.85,.5,CAM_t,.1,'buon',0,ao='#C9A878',duoi=0,them=va_t,tt=[(-.34,1.4),(-.55,1.1),(-.2,.95)],tp=[(.34,1.4),(.55,1.1),(.2,.95)]);bat_t(.05,-1.4,.62,-.15,'#E4DACA',0);O(tay(1.3,-1.85,1.8,-1.5,.03),.0,'#8A5A2C',t=.12);O(ell(-1.5,-1.65,.2,.16,16),.1,'#8E98AD',t=.1)
def unemployment_t():
    # bị cho nghỉ: ôm thùng đồ, cửa công ty đóng, hàng người tìm việc, cặp gạch
    O(tay(-1.85,-1.0,-.35,1.7,.03),.8,'#8E98AD',t=.1);[O(hop(-1.65+.42*i,.15+.5*j,-1.4+.42*i,.45+.5*j,.01),.72,'#CFD6DE',t=.02) for i in range(3) for j in range(3)];O(tay(-1.4,-1.0,-.8,-.1,.02),.7,'#4A4660',t=.04);O([ell(-1.1,-.5,.27,.27,26),ell(-1.1,-.5,.19,.19,24)],.6,'#D8281C',t=.04);O(chi_t([(-1.28,-.32),(-.92,-.68)],.035,0),.55,'#D8281C',t=.03)
    nguoi_t(.35,-1.85,1.0,CAM_t,.2,'buon',4,ao='#33475F',duoi=0,yt=-.4,tt=[(-.34,1.4),(-.65,1.1),(-.45,.8)],tp=[(.34,1.4),(.65,1.1),(.45,.8)]);caravat_t(.35,-1.85,1.0,.14);thung_t(.35,-1.15,.62,-.25,lambda:cay_t(0,.25,.4,.05))
    nghi_t([(.85,.72,.07)],1.2,1.3,.5,.62,.45);nhom_t(lambda:(O(tay(-.32,-.22,.32,.22,.04),0,'#8A5A2C',t=.1),O(ribbon([(-.12,.22),(-.12,.32),(.12,.32),(.12,.22)],.025),0,'#5A2A20',t=.04)),1.2,1.27,1,.35);dau_nhan_t(1.2,1.28,.5,.2,0)
    for x,z,m in((1.25,-1.5,DEN_t),(1.65,-1.3,KEM_t)):nguoi_t(x,z-.3,.5,m,.4+.1*(x>1.5),'chan',0,ao='#8E98AD',duoi=0,tt=[(-.34,1.4),(-.6,1.1),(-.25,.95)],tp=[(.34,1.4),(.6,1.1),(.25,.95)]);to_t(x,z+.18,.14,.17,.15+.1*(x>1.5),0,lambda:dong_t(-.08,.08,.06,3,.06))
def charity_t():
    # nhà của hội từ thiện có trái tim, người của hội phát đồ ăn áo ấm cho mèo nghèo
    O(tay(-1.85,-.55,.35,1.05,.03),.8,'#F6E3BC',t=.1);O([(-1.88,1.0),(.45,1.0),(-.72,1.8)],.7,'#D8281C',t=.14);tim_t(-.72,1.25,.02,.55,'#FBF5E6');[O(tay(x-.2,.1,x+.2,.6,.02),.72,'#8FC9E0',t=.03) for x in(-1.4,-.05)];O(ell(-.72,.45,.36,.36,30),.7,'#FBF5E6',t=.04);tim_t(-.72,.47,.017,.6)
    nguoi_t(-1.05,-1.85,.85,CAM_t,.2,'cuoi',4,ao='#3F8069',duoi=0,tp=[(.34,1.42),(.75,1.2),(1.0,1.2)]);tim_t(-1.05,-1.03,.013,-.05);O(tay(-.45,-1.75,.3,-1.0,.03),.1,'#C48F4C',t=.24);tim_t(-.08,-1.36,.013,-.08);cachua_t(-.28,-.88,.15,.2);thung2_t(.0,-.9,.3,.18);nhom_t(lambda:ao_t(0,0,.3,0,'#5B93A6',0),.25,-.75,1,.22,-12);muiten_t([(.1,-.15),(.65,-.15)],.07,.2,'#F0923A')
    nguoi_t(.95,-1.85,.8,KEM_t,.2,'cuoi',-3,ao='#9A7A5C',duoi=0,them=va_t,tt=[(-.34,1.42),(-.7,1.2),(-.85,1.0)]);nguoi_t(1.55,-1.85,.52,KEM_t,.05,'vui',-3,ao='#8E98AD',duoi=0,them=va_t);tim_t(1.0,1.1,.026,.3);tim_t(1.5,.75,.014,.3)
def ran_v(x,z,s,y):
    """gấu bông"""
    [O(ell(x+a*s,z+b*s,r*s,r*s,22),y-.01*i,'#B4764C',t=.1) for i,(a,b,r) in enumerate(((0,-.2,.42),(0,.42,.34),(-.27,.68,.14),(.27,.68,.14)))];[O(ell(x+q*.12*s,z+.47*s,.04*s,.045*s,8),y-.12,'#23222E',t=.02) for q in(-1,1)]
def thung2_t(x,z,s,y):
    """hộp đồ ăn"""
    O(tay(x-.35*s,z-.6*s,x+.35*s,z+.4*s,.04),y,'#D8281C',t=.14);O(ell(x,z+.42*s,.33*s,.08*s,20),y-.03,'#C9CFD8',t=.1);O(tay(x-.35*s,z-.35*s,x+.35*s,z+.15*s,.01),y-.09,'#FBF5E6',t=.02);ca_t(x,z-.1*s,.22*s,y-.13,'#F0923A')
def volunteer_t():
    # giơ tay xin giúp không lấy tiền: áo có tim, dọn chuồng, cho chó ăn, dắt chó
    ck=lambda x,z,s,y,c,t:nhom_t(lambda:(O(tay(-.62,-.45,.3,.05,.18),.08,c,t=.2),[O(tay(a-.08,-.8,a+.08,-.3,.03),.1,c,t=.12) for a in(-.48,-.22,.05,.22)],O(chi_t([(-.6,-.0),(-.8,.2),(-.78,.38)],.04),.08,c,t=.05),O(ell(.28,.28,.34,.3,28),-.05,c,t=.2),[O(kin(bez((.28+q*.25,.48),((.28+q*.5,.5),(.28+q*.52,.15),(.28+q*.4,.0)),((.28+q*.3,.05),(.28+q*.27,.25),(.28+q*.25,.48)))),-.1,t,t=.08) for q in(-1,1)],O(ell(.28,.18,.18,.13,20),-.18,'#FBF5E6',t=.06),O(ell(.28,.25,.07,.05,12),-.23,'#23222E',t=.04),[O(ell(.28+q*.13,.38,.04,.05,10),-.18,'#23222E',t=.02) for q in(-1,1)]),x,z,s,y)
    for x,s,m,a,b in((-.95,.98,CAM_t,None,[(.34,1.42),(.72,1.7),(.75,2.5)]),(.85,.98,KEM_t,[(-.34,1.42),(-.72,1.7),(-.75,2.5)],[(.34,1.4),(.65,1.1),(.72,.8)])):nguoi_t(x,-1.8,s,m,.35,'vui',0,ao='#3F8069',duoi=0,yt=-.4,tt=a,tp=b);tim_t(x,-.85,.016,.1)
    ck(-.1,-1.25,.72,.0,'#C48F4C','#8A5A2C');bat_t(.5,-1.78,.42,-.2,'#D8281C',0);choi_t(-1.62,-.95,.75,.1,0);xu_t(-.0,1.35,.3,.3);dau_nhan_t(0,1.35,.55,.15,0);tim_t(-1.5,1.4,.018,.3);tim_t(1.5,1.4,.018,.3)
def homeless_t():
    # ngủ ngoài vỉa hè trên ghế đá, đắp bìa các tông, trời mưa, nhà sáng đèn phía sau
    O(tay(-1.88,-1.1,1.88,1.2,.02),.95,'#33406A',t=.05);[O(tay(x-.36,-1.1,x+.36,h,.01),.9,'#4A5578',t=.04) for x,h in((-1.3,.7),(-.45,1.0),(.45,.8),(1.3,1.05))];[O(hop(x-.1,z-.1,x+.1,z+.1,.01),.84,'#F0D080',t=.02) for x,z in((-1.3,.4),(-.6,.7),(-.3,.35),(.45,.5),(1.15,.75),(1.45,.4))];[O(ribbon([(x,z),(x-.06,z-.24)],.014),.3,'#8FC9E0',t=.02) for x,z in((-1.6,1.0),(-1.0,.8),(-.3,1.05),(.3,.7),(.8,1.05),(1.6,.85),(-1.5,.2),(.05,.15),(1.0,.2),(1.7,.1))]
    O(tay(-1.88,-1.88,1.88,-1.05,.02),.8,'#8E98AD',t=.06);O(tay(-1.6,-1.7,1.35,-1.5,.03),.3,'#C48F4C',t=.2);dau_t(-1.05,-1.12,.5,CAM_t,.05,'met');O(kin(bez((-.8,-1.52),((-.5,-.85),(.9,-.85),(1.25,-1.52)))),.1,'#A8722E',t=.2);[O(tay(a-.11,b-.11,a+.11,b+.11,.01),-.03,c,t=.02) for a,b,c in((-.05,-1.2,'#E9B24A'),(.55,-1.22,'#8E98AD'))];bat_t(1.6,-1.6,.6,.1);tuigiay_v(1.45,-1.05,.45,.3)
def tuigiay_v(x,z,s,y):O(kin(bez((x-.4*s,z-.5*s),((x-.6*s,z+.1*s),(x-.3*s,z+.4*s),(x-.1*s,z+.4*s)),(x+.1*s,z+.4*s),((x+.3*s,z+.4*s),(x+.6*s,z+.1*s),(x+.4*s,z-.5*s)))),y,'#5C5160',t=.16);O([(x-.1*s,z+.38*s),(x+.1*s,z+.38*s),(x+.2*s,z+.65*s),(x-.2*s,z+.65*s)],y,'#5C5160',t=.1)
def agingpopulation_t():
    # dân số: người già ngày một đông, trẻ con chỉ còn một; biểu đồ
    for i,(x,z) in enumerate(((-1.35,-.2),(-.45,-.2),(.45,-.2),(1.35,-.2),(-1.4,-1.35),(-.55,-1.35),(.3,-1.35))):nguoi_t(x,z-.5,.6,BAC_t,.6-.35*(i//4),'hoi' if i%3==2 else 'cuoi',0,ao=['#8E4A34','#6E5A8A','#33475F','#5C5A62'][i%4],duoi=0,them=kinh_t if i%2==0 else no_t);O(chi_t([(x+.34,z-.5),(x+.34,z+.12),(x+.28,z+.18),(x+.2,z+.13)],.025,0),.3-.35*(i//4),'#5A2A20',t=.04)
    nguoi_t(1.35,-1.85,.4,CAM_t,.1,'hoi',0,ao='#E9B24A',duoi=0);cotbd_t(-1.3,1.22,(.15,.32,.55),.6,.3,.42,'#8E98AD');dau_t(-.0,1.5,.2,BAC_t,.5,'chan',them=kinh_t);muiten_t([(.32,1.3),(.32,1.8)],.07,.5,'#D8281C');dau_t(.95,1.5,.18,CAM_t,.5,'cuoi');muiten_t([(1.3,1.8),(1.3,1.3)],.07,.5,'#5B93A6')
def genderequality_t():
    # cân thăng bằng: mèo đực và mèo cái ngang nhau, cùng chồng lương, dấu bằng
    O(chi_t([(0,-1.6),(0,1.15)],.07,0),.5,'#D9A030',t=.1);O(tay(-.55,-1.85,.55,-1.65,.03),.5,'#D9A030',t=.2);O(chi_t([(-1.1,1.0),(1.1,1.0)],.06,0),.42,'#D9A030',t=.08);O(ell(0,1.2,.13,.13,16),.4,'#F0B840',t=.12)
    for q,m,c,t in((-1,DEN_t,'#5B93A6',None),(1,KEM_t,'#F08CA0',no_t)):
        x=q*1.05;O(ribbon([(x-.68,-.95),(x,1.0),(x+.68,-.95)],.018),.6,'#7A3D2C',t=.02);O(kin(arc(x,-.95,.78,.3,180,360,24)),.1,'#F0B840',t=.24);nguoi_t(x-.12,-.95,.62,m,.3,'cuoi',0,ao=c,duoi=0,them=t);coc_t(x+.45,-.85,4,.16,.15)
        nhom_t(lambda:(O([ell(0,0,.2,.2,24),ell(0,0,.13,.13,22)],0,c,t=.05),muiten_t([(.13,.13),(.36,.36)],.035,0,c) if q<0 else (O(chi_t([(0,-.2),(0,-.48)],.035,0),0,c,t=.05),O(chi_t([(-.13,-.35),(.13,-.35)],.035,0),-.0,c,t=.05))),q*1.35,1.42,.85,.3)
    O(ell(0,.0,.32,.32,28),.3,'#3F8069',t=.06);[O(hop(-.17,b-.045,.17,b+.045,.01),.22,'#FFFFFF',t=.03) for b in(-.09,.09)]
def discrimination_t():
    # ông chủ chỉ mở cửa cho mèo trắng, chặn mèo đen dù cùng cầm hồ sơ như nhau
    O(tay(.3,-1.7,1.85,1.55,.03),.8,'#8E98AD',t=.1);O(tay(.65,-1.7,1.55,.6,.02),.7,'#FFE9A0',t=.03);[O(hop(.5+.38*i,.9,.75+.38*i,1.25,.01),.7,'#CFD6DE',t=.02) for i in range(3)]
    nguoi_t(.12,-1.85,.95,KEM_t,.1,'gian',0,ao=VEST_t,duoi=0,yt=-.4,tt=[(-.34,1.42),(-.75,1.45),(-.88,1.75)],tp=[(.34,1.4),(.75,1.2),(1.0,1.2)]);caravat_t(.12,-1.85,.95,.02);O(ell(-.75,-.12,.2,.22,20),-.2,'#F0E0C0',t=.08)
    nguoi_t(1.3,-1.75,.62,KEM_t,.4,'vui',0,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.55,1.1),(-.2,.95)],tp=[(.34,1.4),(.55,1.1),(.2,.95)]);to_t(1.3,-1.12,.16,.2,.1,0,lambda:dong_t(-.09,.09,.06,3,.07));O(ell(1.3,.3,.27,.27,26),.35,'#3F8069',t=.05);O(chi_t([(1.17,.3),(1.27,.18),(1.45,.44)],.04,0),.3,'#FFFFFF',t=.03)
    nguoi_t(-1.35,-1.85,.72,DEN_t,.1,'buon',0,ao='#5B93A6',duoi=0,tt=[(-.34,1.4),(-.55,1.1),(-.2,.95)],tp=[(.34,1.4),(.55,1.1),(.2,.95)]);to_t(-1.35,-1.12,.17,.22,-.2,0,lambda:dong_t(-.09,.09,.06,3,.07));O(ell(-1.35,.85,.33,.33,28),.35,'#D8281C',t=.05);[O(chi_t([(-1.5,.85-.15*q),(-1.2,.85+.15*q)],.05,0),.3-.01*q,'#FFFFFF',t=.03) for q in(-1,1)]
def minority_t():
    # trong đám đông giơ thẻ xanh chỉ có hai mèo giơ thẻ đỏ, được khoanh
    V=[(-1.45,.55),(-.75,.62),(-.05,.62),(.65,.62),(1.4,.55),(-1.45,-.45),(-.75,-.4),(-.05,-.4),(.65,-.4),(1.4,-.45),(-1.4,-1.5),(-.7,-1.5),(0,-1.5),(.72,-1.5),(1.45,-1.5)]
    for i,(x,z) in enumerate(V):
        it=i in(12,13);y=.7-.35*(i//5);m=DEN_t if it else KEM_t;dau_t(x,z,.32,m,y,'cuoi' if it else 'chan');O(chi_t([(x+.28,z-.3),(x+.3,z+.3)],.05,0),y+.05,'#2C2A39' if it else '#F8EBCF',t=.06);O(tay(x+.14,z+.28,x+.46,z+.68,.02),y,'#D8281C' if it else '#5FA585',t=.05)
    O([ell(.42,-1.3,.88,.6,46),ell(.42,-1.3,.8,.52,44)],-.4,'#D8281C',t=.05);muiten_t([(-.95,-1.86),(-.55,-1.7)],.08,-.4,'#D8281C')
def debate_t():
    # hai diễn giả sau bục tranh luận, bong bóng trái ngược, người điều khiển ở giữa
    for q,m,c,n in((-1,CAM_t,'#C9402E','hat'),(1,DEN_t,'#5B93A6','tuT')):
        nguoi_t(q*1.1,-1.6,.98,m,.4,n,0,ao=c,duoi=0,yt=-.45,tt=[(-.34,1.42),(-.7,1.2),(-.4,.95)] if q<0 else [(-.34,1.42),(-.72,1.5),(-.85,1.95)],tp=[(.34,1.42),(.72,1.5),(.85,1.95)] if q<0 else [(.34,1.42),(.7,1.2),(.4,.95)]);bucnoi_t(q*1.1,-1.15,.95,.0);noi_t(q*1.05,1.42,.7,.38,.4+.03*q,(q*1.15,.88))
        like_v(q*1.05-.02,1.42,.62,.3) if q<0 else nhom_t(lambda:like_v(0,0,.62,0),1.05,1.42,1,.3,180)
    nguoi_t(0,-1.85,.5,KEM_t,.5,'liec',0,ao='#33475F',duoi=0,them=kinh_t);set_t(0,.25,.7,0,.3,'#F0B840');[O(ell(q*1.1,-1.35,.16,.16,18),-.15,'#FBF5E6',t=.03) for q in(-1,1)]
def votefor_t():
    # tay mèo đánh dấu vào ô của một ứng viên rồi bỏ phiếu
    O(tay(-1.75,-1.75,.95,1.8,.05),.5,'#FFFFFF',t=.08);O(tay(-1.75,1.45,.95,1.8,.04),.43,'#33475F',t=.03);[sao_v(-.4+.35*q,1.62,.1,.37) for q in(-1,0,1)]
    for i,(z,m) in enumerate(((.85,DEN_t),(-.1,KEM_t),(-1.05,BAC_t))):
        O(tay(-1.6,z-.42,.8,z+.42,.04),.43,'#FFE9A0' if i==1 else '#ECE8DC',t=.02);dau_t(-1.2,z-.05,.32,m,.3,'cuoi',them=no_t if i==1 else None);dong_t(-.7,.05,z+.1,2,.2,.4,'#33475F',.03);O([tay(.25,z-.22,.69,z+.22,.03),tay(.31,z-.16,.63,z+.16,.02)],.4,'#33475F',t=.03)
    O(chi_t([(.32,-.1),(.45,-.27),(.8,.28)],.06,0),.32,'#D8281C',t=.04);O(chi_t([(1.85,-1.5),(1.45,-.8),(1.1,-.35)],.17),-.05,'#DD8A3C',t=.08);O(ell(1.08,-.3,.22,.2,24),-.12,'#F0B26A',t=.08);but_t(.98,.05,.85,-.2,-28)

TU={'order':order_t,'ingredient':ingredient_t,'spicy':spicy_t,'leftovers':leftovers_t,'vegetarian':vegetarian_t,'boil':boil_t,'fry':fry_t,'taste':taste_t,'bill':bill_t,'tip':tip_t,'fresh':fresh_t,'full':full_t,'allergic-to':allergic_t,'eat-out':eatout_t,'snack':snack_t}
TU.update({'headache':headache_t,'fever':fever_t,'cough':cough_t,'appointment':appointment_t,'medicine':medicine_t,'recover':recover_t,'hurt':hurt_t,'healthy':healthy_t,'work-out':workout_t,'get-enough-sleep':getenoughsleep_t,'injury':injury_t,'catch-a-cold':catchacold_t,'habit':habit_t,'lose-weight':loseweight_t,'pain':pain_t})
TU.update({'excited':excited_t,'nervous':nervous_t,'disappointed':disappointed_t,'embarrassed':embarrassed_t,'jealous':jealous_t,'confident':confident_t,'lonely':lonely_t,'grateful':grateful_t,'upset':upset_t,'bored':bored_t,'confused':confused_t,'relieved':relieved_t,'annoyed':annoyed_t,'cheer-up':cheerup_t,'stressed-out':stressedout_t})
TU.update({'traffic-jam':trafficjam_t,'miss-the-bus':missthebus_t,'delay':delay_t,'luggage':luggage_t,'passenger':passenger_t,'get-off':getoff_t,'direction':direction_t,'one-way':oneway_t,'get-lost':getlost_t,'on-foot':onfoot_t,'crowded':crowded_t,'gas-station':gasstation_t,'fare':fare_t,'give-me-a-ride':givemearide_t,'shortcut':shortcut_t})
TU.update({'deadline':deadline_t,'apply-for':applyfor_t,'resign':resign_t,'promote':promote_t,'meeting':meeting_t,'schedule':schedule_t,'hire':hire_t,'work-overtime':workovertime_t,'take-notes':takenotes_t,'suggest':suggest_t,'document':document_t,'day-off':dayoff_t,'busy-with':busywith_t})
TU.update({'receipt':receipt_t,'refund':refund_t,'discount':discount_t,'try-on':tryon_t,'fit':fit_t,'bargain':bargain_t,'cash':cash_t,'exchange':exchange_t,'on-sale':onsale_t,'sold-out':soldout_t,'budget':budget_t,'brand':brand_t,'fitting-room':fittingroom_t,'look-for':lookfor_t,'waste':waste_t})
TU.update({'rent':rent_t,'landlord':landlord_t,'tenant':tenant_t,'deposit':deposit_t,'utility-bills':utilitybills_t,'furnished':furnished_t,'spacious':spacious_t,'household-chores':householdchores_t,'do-the-laundry':dothelaundry_t,'tidy-up':tidyup_t,'leak':leak_t,'appliance':appliance_t,'neighborhood':neighborhood_t,'move-out':moveout_t,'balcony':balcony_t,'blanket':blanket_t,'decorate':decorate_t,'get-rid-of':getridof_t,'mortgage':mortgage_t,'renovate':renovate_t})
TU.update({'tuition-fees':tuitionfees_t,'scholarship':scholarship_t,'assignment':assignment_t,'lecture':lecture_t,'memorize':memorize_t,'drop-out':dropout_t,'peer-pressure':peerpressure_t,'distance-learning':distancelearning_t,'assess':assess_t,'graduate-from':graduatefrom_t,'concentrate-on':concentrateon_t,'encourage':encourage_t,'vocational-training':vocationaltraining_t,'device':device_t,'artificial-intelligence':artificialintelligence_t,'privacy':privacy_t,'data-breach':databreach_t,'user-friendly':userfriendly_t,'out-of-date':outofdate_t,'automate':automate_t,'password':password_t,'back-up':backup_t,'addicted-to':addictedto_t,'screen-time':screentime_t,'update':update_t,'replace':replace_t,'connect':connect_t,'crash':crash_t})
TU.update({'climate-change':climatechange_t,'pollution':pollution_t,'recycle':recycle_t,'renewable-energy':renewableenergy_t,'fossil-fuels':fossilfuels_t,'endangered-species':endangeredspecies_t,'deforestation':deforestation_t,'habitat':habitat_t,'carbon-footprint':carbonfootprint_t,'single-use-plastic':singleuseplastic_t,'drought':drought_t,'flood':flood_t,'protect':protect_t,'wildlife':wildlife_t,'emissions':emissions_t,'eco-friendly':ecofriendly_t,'global-warming':globalwarming_t,'run-out-of':runoutof_t,'raise-awareness':raiseawareness_t})
TU.update({'relative':relative_t,'sibling':sibling_t,'bring-up':bringup_t,'take-after':takeafter_t,'nuclear-family':nuclearfamily_t,'extended-family':extendedfamily_t,'divorced':divorced_t,'engaged':engaged_t,'trust':trust_t,'argue-with':arguewith_t,'make-up':makeup_t,'generation-gap':generationgap_t,'childhood':childhood_t,'close-to':closeto_t,'look-up-to':lookupto_t,'in-common':incommon_t,'strict':strict_t,'support':support_t,'break-up':breakup_t,'keep-in-touch':keepintouch_t,'match':match_t,'opponent':opponent_t,'draw':draw_t,'referee':referee_t,'coach':coach_t,'warm-up':warmup_t,'teamwork':teamwork_t,'beat':beat_t,'championship':championship_t,'spectator':spectator_t,'keep-fit':keepfit_t,'leisure-time':leisuretime_t,'hang-out':hangout_t,'board-game':boardgame_t,'outdoor':outdoor_t,'sweat':sweat_t,'record':record_t,'headline':headline_t,'fake-news':fakenews_t,'broadcast':broadcast_t,'journalist':journalist_t,'go-viral':goviral_t,'audience':audience_t,'advertisement':advertisement_t,'subscribe-to':subscribeto_t,'influence':influence_t,'censorship':censorship_t,'follower':follower_t,'comment-on':commenton_t,'documentary':documentary_t})
TU.update({'witness':witness_t,'evidence':evidence_t,'arrest':arrest_t,'innocent':innocent_t,'guilty':guilty_t,'sentence':sentence_t,'fine':fine_t,'prison':prison_t,'break-the-law':breakthelaw_t,'victim':victim_t,'theft':theft_t,'fraud':fraud_t,'lawyer':lawyer_t,'investigate':investigate_t,'suspect':suspect_t,'illegal':illegal_t,'prevent':prevent_t,'profit':profit_t,'invest-in':investin_t,'loan':loan_t,'debt':debt_t,'income':income_t,'expense':expense_t,'launch':launch_t,'competitor':competitor_t,'bankrupt':bankrupt_t,'tax':tax_t,'inflation':inflation_t,'savings':savings_t,'negotiate':negotiate_t,'contract':contract_t,'entrepreneur':entrepreneur_t,'demand':demand_t,'run-a-business':runabusiness_t,'experiment':experiment_t,'research':research_t,'discover':discover_t,'invention':invention_t,'laboratory':laboratory_t,'cure':cure_t,'vaccine':vaccine_t,'analyze':analyze_t,'space-exploration':spaceexploration_t,'planet':planet_t,'gravity':gravity_t,'gene':gene_t,'accurate':accurate_t,'cause':cause_t,'effect':effect_t,'measure':measure_t})
TU.update({'tradition':tradition_t,'heritage-site':heritagesite_t,'tourist-attraction':touristattraction_t,'souvenir':souvenir_t,'festival':festival_t,'culture-shock':cultureshock_t,'book-a-room':bookaroom_t,'accommodation':accommodation_t,'itinerary':itinerary_t,'sightseeing':sightseeing_t,'abroad':abroad_t,'breathtaking':breathtaking_t,'off-the-beaten-track':offthebeatentrack_t,'hospitality':hospitality_t,'check-in':checkin_t,'travel-light':travellight_t,'peak-season':peakseason_t,'diverse':diverse_t,'urban':urban_t,'rural':rural_t,'infrastructure':infrastructure_t,'public-transport':publictransport_t,'rush-hour':rushhour_t,'suburb':suburb_t,'skyscraper':skyscraper_t,'cost-of-living':costofliving_t,'overcrowded':overcrowded_t,'facilities':facilities_t,'pedestrian':pedestrian_t,'migrate':migrate_t,'agriculture':agriculture_t,'livestock':livestock_t,'noise':noise_t,'community':community_t,'slum':slum_t,'convenient':convenient_t,'green-space':greenspace_t})
TU.update({'exhibition':exhibition_t,'sculpture':sculpture_t,'masterpiece':masterpiece_t,'performance':performance_t,'creative':creative_t,'inspire':inspire_t,'novel':novel_t,'plot':plot_t,'character':character_t,'lyrics':lyrics_t,'live-music':livemusic_t,'audition':audition_t,'review':review_t,'talent':talent_t,'applause':applause_t,'stage':stage_t,'handmade':handmade_t,'gallery':gallery_t,'government':government_t,'election':election_t,'citizen':citizen_t,'inequality':inequality_t,'poverty':poverty_t,'unemployment':unemployment_t,'charity':charity_t,'volunteer':volunteer_t,'homeless':homeless_t,'aging-population':agingpopulation_t,'gender-equality':genderequality_t,'discrimination':discrimination_t,'minority':minority_t,'debate':debate_t,'vote-for':votefor_t})

goc=os.path.join(os.path.dirname(os.path.abspath(__file__)),'lang-giay.py')
src=open(goc,encoding='utf-8').read();MOC='\nif MODE in VAT:\n'
assert src.count(MOC)==1,'lang-giay.py đã đổi, tìm lại chỗ chèn VAT'
src=src.replace(MOC,'\nVAT.update(TU)'+MOC)
png=os.path.splitext(ra)[0]+'.png';sys.argv=[goc,co_,co_,mau_,png,ma]
exec(compile(src,goc,'exec'),globals())
assert ma in VAT,'chưa có hàm vẽ cho '+ma
Image.open(png).convert('RGBA').resize((320,320),Image.LANCZOS).save(ra,quality=86,method=6)
