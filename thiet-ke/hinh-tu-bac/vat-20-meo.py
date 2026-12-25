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
def tay_t(P,m,w=.14,y=-.1,r=.17):
    """cánh tay mèo theo đường P, bàn chân ở điểm cuối"""
    a,b,_=long_t(m);O(ribbon(cr(P),w),y,a,t=.05);O(ell(*P[-1],r,r*.92,26),y-.05,b,t=.05)
def tap_t(ve):
    """yếm phục vụ và nơ"""
    ve([bez((-.36,1.3),((-.2,1.2),(.2,1.2),(.36,1.3)),(.46,.72),((.8,.6),(.74,.2),(.66,.0)),(-.66,.0),((-.74,.2),(-.8,.6),(-.46,.72)))],-.27,'#FBF5E6',t=.03)
    for q in(-1,1):ve([[(q*.03,1.42),(q*.34,1.58),(q*.34,1.24)]],-.38,'#D8402C',t=.04)
    ve([ell(0,1.42,.075,.085,16)],-.42,'#8E261C',t=.04)
def lua_t(x,z,h,y):
    for k,c,d in((1,'#E2572F',0),(.62,'#F0A030',-.04),(.32,'#FFDB6E',-.08)):
        O(kin(bez((x,z),((x-h*.5*k,z),(x-h*.42*k,z+h*.45*k),(x-h*.08*k,z+h*k)),((x+h*.02*k,z+h*.7*k),(x+h*.5*k,z+h*.5*k),(x+h*.3*k,z+h*.1*k)),((x+h*.2*k,z),(x+.05*k,z),(x,z)))),y+d,c,t=.03)
def khoi_t(x,z,h,y,w=.07):
    O(ribbon([(x+.12*math.sin(u*6.2),z+h*u) for u in [i/24 for i in range(25)]],lambda u:w*math.sin(math.pi*min(1,u*.9+.08))+.008),y,'#F3E6C8',tilt=(0,0,.12))
def ban_t(z,y=-.2,c='#B4764C',w=1.9):
    O(tay(-w,z-.3,w,z,.06),y,c,t=.12);O(hop(-w+.02,z-.1,w-.02,z-.03,.03),y-.08,'#D99A62',t=.02)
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
def dau_nhan_t(x,z,s,y,dung=1):
    """dấu tích xanh hoặc dấu chéo đỏ"""
    if dung:O(chi_t([(x-.5*s,z),(x-.12*s,z-.38*s),(x+.55*s,z+.45*s)],.13*s,0),y,'#3F8069',t=.05)
    else:O(chi_t([(x-.42*s,z+.42*s),(x+.42*s,z-.42*s)],.13*s,0),y,'#D8281C',t=.05);O(chi_t([(x-.42*s,z-.42*s),(x+.42*s,z+.42*s)],.13*s,0),y-.03,'#D8281C',t=.05)
def dongho_t(x,z,r,y,h1=90,h2=0,quat=None,c='#C9402E'):
    """đồng hồ; h1 kim dài, h2 kim ngắn (độ, tính từ 12 giờ), quat: (từ, tới, màu) tô khoảng thời gian"""
    O(ell(x,z,r,r,44),y,c,t=.07);O(ell(x,z,r*.84,r*.84,40),y-.05,'#FFFFFF',t=.03)
    if quat:O([(x,z)]+[(x+r*.8*math.sin(math.radians(a)),z+r*.8*math.cos(math.radians(a))) for a in [quat[0]+(quat[1]-quat[0])*i/30 for i in range(31)]],y-.08,quat[2],t=.02)
    for i in range(12):a=math.radians(30*i);O(ell(x+r*.7*math.sin(a),z+r*.7*math.cos(a),r*.045*(1.6 if i%3==0 else 1),r*.045*(1.6 if i%3==0 else 1),10),y-.1,'#2C2A39',t=.014,jit=.001)
    for d,l,w in((h1,.6,.045),(h2,.4,.065)):a=math.radians(d);O(chi_t([(x,z),(x+r*l*math.sin(a),z+r*l*math.cos(a))],r*w,0),y-.13,'#2C2A39',t=.02,jit=.001)
    O(ell(x,z,r*.09,r*.09,12),y-.16,'#C9402E',t=.02)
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
def workout_t():
    m=[(-.34,1.42),(-.8,1.55),(-.82,2.25)]
    nguoi_t(0,-1.85,1.14,DEN_t,.35,'daT',0,tt=m,tp=[(-u,v) for u,v in m],ct=[(-.2,.8),(-.45,.5),(-.42,.14)],cp=[(.2,.8),(.45,.5),(.42,.14)],ao='#C9402E',yt=-.3,giay='#FFFFFF',them=lambda ve:(ve([bez((-.8,2.5),((-.3,2.7),(.3,2.7),(.8,2.5)),(.82,2.68),((.3,2.88),(-.3,2.88),(-.82,2.68)))],-.37,'#F0B840',t=.04)))
    O(chi_t([(-1.75,.84),(1.75,.84)],.055,0),-.05,'#B5A48A',t=.07)
    for q in(-1,1):O(tay(q*1.4-.11,.2,q*1.4+.11,1.48,.06),-.12,'#235A52',t=.16);O(tay(q*1.66-.09,.42,q*1.66+.09,1.26,.06),-.12,'#E9B24A',t=.14);giot_t(q*.95,1.42,.11,-.1,a=-q*.5);giot_t(q*.62,1.75,.09,-.1,a=-q*.3)
def pain_t():
    # nhăn nhó, đau nhói ở vai, hông và đầu gối, tay ôm chỗ đau
    nguoi_t(0,-1.88,1.24,CAM_t,.35,'daT',8,tt=[(-.34,1.42),(-.75,1.3),(-.4,1.0)],tp=[(.34,1.42),(.05,1.3),(-.28,1.5)],yt=-.4,duoi=0,ct=[(-.2,.8),(-.24,.45),(-.24,.14)],cp=[(.2,.8),(.44,.5),(.26,.14)])
    for x,z,k in((-.55,-.02,.8),(.42,-.95,.95)):
        for r,c,d in((.34,'#F0923A',0),(.23,'#E2572F',-.03),(.12,'#B51F14',-.06)):O(ell(x,z,r*k,r*k,30),-.2+d,c,t=.03)
    for x,z,s_,a in((-1.15,.15,.7,60),(-1.25,-.3,.5,95),(1.0,-.62,.7,-60),(1.1,-1.1,.6,-95),(1.05,1.35,.5,-40),(-1.0,1.5,.5,40)):set_t(x,z,s_,a)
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
def relieved_t():
    # nhận thư báo tin tốt, đặt tay lên ngực thở phào, mây đen dạt đi, nắng lên
    may_t(-1.2,1.35,.48,.4,'#6E7890');giot_t(-1.45,.85,.07,.4);giot_t(-1.12,.8,.07,.4);mattroi_t(1.3,1.35,.3,.45)
    nguoi_t(-.35,-1.85,1.12,CAM_t,.3,'nhe',-5,tt=[(-.34,1.4),(-.7,1.05),(-.08,1.12)],tp=[(.34,1.38),(.72,1.1),(.98,1.02)],ao='#CFE6E0',duoi=0,yt=-.32)
    # hơi thở phào
    for a,b,r in((.3,.02,.11),(.62,.1,.16),(1.05,.24,.22)):may_t(a,b,r,-.3,'#CFE6E0')
    def nd():tim_t(0,.3,.014,-.03);dau_nhan_t(0,-.18,.62,-.04)
    to_t(1.15,-.82,.52,.68,-.15,6,nd)
def banh_t(x,z,r,y):O(ell(x,z,r,r,30),y,'#2C2A39',t=.1);O(ell(x,z,r*.52,r*.52,24),y-.07,'#F8EBCF',t=.03);O(ell(x,z,r*.2,r*.2,14),y-.1,'#B5A48A',t=.02)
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
# từ nào hai nhánh cùng có thì dùng chung một hình vẽ
TU.update({'excited':excited_t,'nervous':nervous_t,'disappointed':disappointed_t,'embarrassing':embarrassed_t,'lonely':lonely_t,'grateful':grateful_t,'upset':upset_t,'bored':bored_t,'confused':confused_t,'relief':relieved_t,'confident':confident_t,'envy':jealous_t,'headache':headache_t,'fever':fever_t,'pain':pain_t,'exercise':workout_t,'boil':boil_t,'taste':taste_t,'order':order_t,'passenger':passenger_t})
