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
    nguoi_t(1.35,-1.85,.88,DEN_t,.35,'cuoi',-4,tt=[(-.34,1.4),(-.58,1.05),(-.42,1.3)],ao=VEST_t,duoi=0,yt=-.35);khoa_t(.98,-.38,.55,-.3,-90)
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

TU={'order':order_t,'ingredient':ingredient_t,'spicy':spicy_t,'leftovers':leftovers_t,'vegetarian':vegetarian_t,'boil':boil_t,'fry':fry_t,'taste':taste_t,'bill':bill_t,'tip':tip_t,'fresh':fresh_t,'full':full_t,'allergic-to':allergic_t,'eat-out':eatout_t,'snack':snack_t}
TU.update({'headache':headache_t,'fever':fever_t,'cough':cough_t,'appointment':appointment_t,'medicine':medicine_t,'recover':recover_t,'hurt':hurt_t,'healthy':healthy_t,'work-out':workout_t,'get-enough-sleep':getenoughsleep_t,'injury':injury_t,'catch-a-cold':catchacold_t,'habit':habit_t,'lose-weight':loseweight_t,'pain':pain_t})
TU.update({'excited':excited_t,'nervous':nervous_t,'disappointed':disappointed_t,'embarrassed':embarrassed_t,'jealous':jealous_t,'confident':confident_t,'lonely':lonely_t,'grateful':grateful_t,'upset':upset_t,'bored':bored_t,'confused':confused_t,'relieved':relieved_t,'annoyed':annoyed_t,'cheer-up':cheerup_t,'stressed-out':stressedout_t})
TU.update({'traffic-jam':trafficjam_t,'miss-the-bus':missthebus_t,'delay':delay_t,'luggage':luggage_t,'passenger':passenger_t,'get-off':getoff_t,'direction':direction_t,'one-way':oneway_t,'get-lost':getlost_t,'on-foot':onfoot_t,'crowded':crowded_t,'gas-station':gasstation_t,'fare':fare_t,'give-me-a-ride':givemearide_t,'shortcut':shortcut_t})
TU.update({'deadline':deadline_t,'apply-for':applyfor_t,'resign':resign_t,'promote':promote_t,'meeting':meeting_t,'schedule':schedule_t,'hire':hire_t,'work-overtime':workovertime_t,'take-notes':takenotes_t,'suggest':suggest_t,'document':document_t,'day-off':dayoff_t,'busy-with':busywith_t})
TU.update({'receipt':receipt_t,'refund':refund_t,'discount':discount_t,'try-on':tryon_t,'fit':fit_t,'bargain':bargain_t,'cash':cash_t,'exchange':exchange_t,'on-sale':onsale_t,'sold-out':soldout_t,'budget':budget_t,'brand':brand_t,'fitting-room':fittingroom_t,'look-for':lookfor_t,'waste':waste_t})
TU.update({'rent':rent_t,'landlord':landlord_t,'tenant':tenant_t,'deposit':deposit_t,'utility-bills':utilitybills_t,'furnished':furnished_t,'spacious':spacious_t,'household-chores':householdchores_t,'do-the-laundry':dothelaundry_t,'tidy-up':tidyup_t,'leak':leak_t,'appliance':appliance_t,'neighborhood':neighborhood_t,'move-out':moveout_t,'balcony':balcony_t,'blanket':blanket_t,'decorate':decorate_t,'get-rid-of':getridof_t,'mortgage':mortgage_t,'renovate':renovate_t})

goc=os.path.join(os.path.dirname(os.path.abspath(__file__)),'lang-giay.py')
src=open(goc,encoding='utf-8').read();MOC='\nif MODE in VAT:\n'
assert src.count(MOC)==1,'lang-giay.py đã đổi, tìm lại chỗ chèn VAT'
src=src.replace(MOC,'\nVAT.update(TU)'+MOC)
png=os.path.splitext(ra)[0]+'.png';sys.argv=[goc,co_,co_,mau_,png,ma]
exec(compile(src,goc,'exec'),globals())
assert ma in VAT,'chưa có hàm vẽ cho '+ma
Image.open(png).convert('RGBA').resize((320,320),Image.LANCZOS).save(ra,quality=86,method=6)
