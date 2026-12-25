# Mèo dùng chung, chép nguyên từ thiet-ke/nguon/hinh-tu.py trên nhánh hinh-tu-vung để hai bên vẽ cùng một con mèo.
# Đừng sửa mèo ở đây. Khi hai nhánh gộp lại thì nạp thẳng file gốc và bỏ file này.
import mathutils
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
def giot_t(x,z,r,y,c='#8FC9E0',a=0):
    R=lambda u,v:(x+u*math.cos(a)-v*math.sin(a),z+u*math.sin(a)+v*math.cos(a))
    O([R(u,v) for u,v in [(r*math.cos(t),r*math.sin(t)) for t in [math.radians(150+240*i/20) for i in range(21)]]+[(0,r*2.1)]],y,c,t=.03,jit=.002)
def sao_t(x,z,r,y,c='#F0CE86'):
    O([(x+(r if i%2==0 else r*.26)*math.sin(i*math.pi/4),z+(r if i%2==0 else r*.26)*math.cos(i*math.pi/4)) for i in range(8)],y,c,t=.03,jit=.002)
def tim_t(x,z,s,y,c='#D8402C'):
    O([(x+s*16*math.sin(a)**3,z+s*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in [i/50*2*math.pi for i in range(50)] if abs(a-math.pi)>.1],y,c,t=.045)
def ca_t(x,z,s,y,c='#5B93A6',xuong=0,k=1):
    """con cá nhìn ngang, đầu bên trái"""
    X=lambda P:[(x+s*k*a,z+s*b) for a,b in P]
    O(X(kin(bez((-1,.0),((-.7,.5),(.1,.5),(.62,.08)),(1.0,.4),(.9,0),(1.0,-.4),(.62,-.08),((.1,-.5),(-.7,-.5),(-1,0))))),y,c,t=.05)
    O(X(ribbon(arc(-.72,0,.2,.36,-62,62,12),.03)),y-.04,'#2F5E72' if c=='#5B93A6' else '#8A5A20',t=.02);O(ell(x-s*k*.74,z+s*.1,s*.075,s*.075,16),y-.05,'#FFFFFF',t=.02,jit=.001);O(ell(x-s*k*.74,z+s*.1,s*.04,s*.04,10),y-.075,'#2C2A39',t=.015,jit=.001)
def chi_t(P,w,cong=1):
    """tay, chân, ống: đường P bọc tròn đều, hai đầu tròn, gập gắt vẫn không lòi nét"""
    from shapely.geometry import LineString
    return list(LineString(cr(P) if cong and len(P)>2 else P).buffer(w,quad_segs=8).simplify(.004).exterior.coords)[:-1]
def nhom_t(f,x=0,z=0,s=1,y=0,xoay=0,lat=0):
    """chạy f quanh gốc rồi dời, phóng, xoay (độ, thuận chiều kim đồng hồ), lật cả nhóm"""
    cu=set(bpy.data.objects.keys());f();bpy.context.view_layer.update();V=mathutils.Vector;M=mathutils.Matrix
    T=M.Translation(V((cx+x,cy+y,2.02+z)))@M.Rotation(math.radians(xoay),4,'Y')@M.Diagonal(V((-s if lat else s,s,s,1)))@M.Translation(V((-cx,-cy,-2.02)))
    for o in [o for o in bpy.data.objects if o.name not in cu and not o.parent]:o.matrix_world=T@o.matrix_world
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
def nghi_t(P,x,z,y,rx=.6,rz=.42):
    """bong bóng nghĩ: P là các chấm nối tới đầu"""
    for a,b,r in P:O(ell(a,b,r,r,20),y,'#FFFFFF',t=.04)
    O([(x+rx*(1+.09*abs(math.sin(4*t)))*math.cos(t),z+rz*(1+.12*abs(math.sin(4*t)))*math.sin(t)) for t in [i/80*2*math.pi for i in range(80)]],y,'#FFFFFF',t=.04)
def muiten_t(P,w,y,c='#D8402C',r=2.6):
    """mũi tên theo đường P"""
    Q=cr(P) if len(P)>2 else P;a,b=Q[-1],Q[max(0,len(Q)-4)] if len(Q)>3 else Q[0];L=math.dist(a,b);dx,dz=(a[0]-b[0])/L,(a[1]-b[1])/L
    from shapely.geometry import LineString,Polygon
    k=w*r;h=Polygon([(a[0]+dx*k*1.1,a[1]+dz*k*1.1),(a[0]-dz*k,a[1]+dx*k),(a[0]+dz*k,a[1]-dx*k)]);g=LineString(Q).buffer(w,cap_style='flat').union(h).buffer(-.012).buffer(.024,quad_segs=5).simplify(.004)
    O(list((g if g.geom_type=='Polygon' else max(g.geoms,key=lambda i:i.area)).exterior.coords)[:-1],y,c,t=.05)
def may_t(x,z,s,y,c):
    O([p for p in kin(bez((x-s,z-s*.3),((x-s*1.35,z-.0*s),(x-s*.95,z+s*.35),(x-s*.65,z+s*.2)),((x-s*.55,z+s*.7),(x+s*.1,z+s*.75),(x+s*.2,z+s*.35)),((x+s*.45,z+s*.6),(x+s*.9,z+s*.4),(x+s*.8,z+s*.1)),((x+s*1.3,z+s*.1),(x+s*1.2,z-s*.32),(x+s*.9,z-s*.3))))],y,c,t=.06)
def set_t(x,z,s,a=0,y=-.2,c='#D8281C'):
    """tia sét báo đau"""
    P=[(-.12,.5),(.16,.5),(.04,.12),(.2,.12),(-.14,-.55),(-.03,-.08),(-.19,-.08)];a=math.radians(a)
    O([(x+s*(u*math.cos(a)-v*math.sin(a)),z+s*(u*math.sin(a)+v*math.cos(a))) for u,v in P],y,c,t=.04)
def mattroi_t(x,z,r,y):
    for i in range(10):a=i*math.pi/5;O([(x+r*1.15*math.cos(a-.13),z+r*1.15*math.sin(a-.13)),(x+r*1.6*math.cos(a),z+r*1.6*math.sin(a)),(x+r*1.15*math.cos(a+.13),z+r*1.15*math.sin(a+.13))],y,'#F0923A',t=.04)
    O(ell(x,z,r,r,36),y-.02,'#F0B840',t=.05)
def mu_t(ve):
    """mũ đầu bếp"""
    for a,b,r in((-.3,3.02,.27),(.3,3.02,.27),(0,3.16,.33)):ve([ell(a,b,r,r*.92,30)],-.40,'#FFFFFF')
    ve([[(-.4,2.6),(.4,2.6),(.44,2.96),(-.44,2.96)]],-.46,'#FBF5E6',t=.04)
    ve([[(-.4,2.6),(.4,2.6),(.41,2.69),(-.41,2.69)]],-.5,'#C9402E',t=.02)
