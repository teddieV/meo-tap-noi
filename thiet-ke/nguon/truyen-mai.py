# Bản thử: cảnh "6 giờ sáng" trong truyện của Mai, dựng bằng giấy. Mượn cách làm giấy, đèn lồng và mèo từ lang-giay.py.
# Cài: python3.13 -m pip install bpy
# Chạy: python3.13 truyen-mai.py RỘNG CAO SỐ_MẪU /đường/dẫn/tuyệt/đối/ra.png     thử nhanh: 640 360 16, bản nét: 1600 900 96
import os,sys
W,Hh,SPP,OUT=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
_s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'lang-giay.py'),encoding='utf8').read()
_a=lambda x:_s.index(x)
sys.argv=['x',str(W),str(Hh),str(SPP),OUT,'wide']
exec(_s[:_a('# ---------- nền phát sáng')])
exec(_s[_a('def lantern('):_a('_t=set(bpy.data.objects.keys());lantern')])
exec(_s[_a("K='#2C2A39';cx,cy,cz"):_a('_ve,_dau=meo()')].replace('CX,.55,.18','0,0,0'))
R=lambda a,b,c,d:[(a,b),(c,b),(c,d),(a,d)]
def day(P,r=.012,col='#5A3426'):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;p=c.splines.new('POLY');p.points.add(len(P)-1)
    for i,q in enumerate(P):p.points[i].co=(*q,1)
    o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);c.materials.append(mat(col))
def dac(h):
    """giấy phủ khối đặc: cạnh bên cùng màu mặt trên, không lộ lõi"""
    m=mat(h).copy()
    for n in m.node_tree.nodes:
        if n.type=='MIX_RGB' or n.type=='MIX':
            for l in list(n.inputs[0].links):m.node_tree.links.remove(l)
            n.inputs[0].default_value=0
    return m
def ban(x0,x1,y0,y1,z,h,col):
    """tấm nằm ngang dày h"""
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,z-h/2),scale=(x1-x0,y1-y0,h));bpy.context.object.data.materials.append(dac(col))
def tron(x,y,z,r,h,col,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r if r2 is None else r2,depth=h,location=(x,y,z+h/2));o=bpy.context.object;o.data.materials.append(dac(col));return o
# ---------- ngoài cửa sổ: trời sáng dần, nhà ống nhiều lớp ----------
bpy.ops.mesh.primitive_plane_add(size=22,location=(0,9.2,4),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(emi('#FFD08A',2.1))
sheet([[(-9,-2)]+[(-9+i*.3,3.3+.35*math.sin(i*.42)) for i in range(61)]+[(9,-2)]],8.4,'#F3A878',t=.03,tr=.4)
sheet([ell(-1.75,4.75,.62,.62,60)],8.2,'#FFE9B5',t=.03,tr=.7)
def may(x,z,s,y):sheet([bez((-1.2,0),((-1.3,.42),(-.8,.5),(-.62,.34)),((-.5,.8),(.2,.86),(.36,.42)),((.6,.66),(1.15,.5),(1.15,0)))],y,'#FFF1D6',loc=(x,z),scale=s,tr=.4)
may(1.9,5.35,.62,7.6);may(-.2,5.75,.4,7.9)
def nha(x,w,h,y,col,mai_,den=()):
    lo=[]
    for r in range(int(h/.62)):
        for q in(0,1):
            X=x-w/2+w*(.16+.42*q);Z=h-.42-r*.62;P=R(X,Z,X+w*.26,Z+.3);lo.append(P)
            if (r*2+q) in den:sheet([R(X-.03,Z-.03,X+w*.26+.03,Z+.33)],y+.09,'#FFD27A',t=.01,jit=0).data.materials[0]=emi('#FFC766',2.4)
            else:sheet([R(X-.03,Z-.03,X+w*.26+.03,Z+.33)],y+.09,'#5B4A63',t=.01,jit=0)
    sheet([R(x-w/2,-2,x+w/2,h)]+lo,y,col,t=.05)
    if mai_=='doc':sheet([[(x-w/2-.08,h-.04),(x+w/2+.08,h-.04),(x,h+w*.42)]],y-.06,'#C2583A',t=.04)
    elif mai_=='bon':sheet([bez((x-w*.3,h+.1),((x-w*.3,h+.34),(x+w*.3,h+.34),(x+w*.3,h+.1)))],y-.03,'#B5A48A');sheet([R(x-w/2-.06,h-.05,x+w/2+.06,h+.08)],y-.06,'#F3D9AE')
    else:sheet([R(x-w/2-.06,h-.05,x+w/2+.06,h+.08)],y-.06,'#B98A6A')
for a in[(-3.0,.9,4.0,'bang'),(-2.15,.7,4.45,'bon'),(-.95,.95,3.8,'doc'),(.35,.8,4.35,'bon'),(1.35,.85,3.9,'doc'),(2.35,.8,4.6,'bang'),(3.2,.9,4.1,'bon')]:nha(a[0],a[1],a[2],7.0,'#D99A86',a[3],(1,) if a[0]<0 else (2,))
for a in[(-3.3,.95,3.35,'doc'),(-2.45,.8,3.75,'bang'),(-1.6,.78,3.1,'bon'),(-.4,.9,3.45,'bang'),(.85,.8,3.2,'doc'),(1.8,.85,3.55,'bon'),(2.75,.95,3.2,'doc')]:nha(a[0],a[1],a[2],6.1,'#9C7488',a[3],(0,3))
# ---------- tường, khung cửa, rèm ----------
TX0,TX1,TZ0,TZ1=-2.85,2.85,2.15,5.55
sheet([R(-9,-3,9,9),R(TX0,TZ0,TX1,TZ1)[::-1]],3.2,'#8E7F9E',t=.05)
for i in range(13):
    x=-8.4+i*1.4
    for j in range(7):
        z=.6+j*1.0+(i%2)*.5
        if TX0-.5<x<TX1+.5 and TZ0-.5<z<TZ1+.4:continue
        sheet([[(x+.09*(.45+.55*abs(math.cos(a*2)))*math.cos(a)*1.5,z+.09*(.45+.55*abs(math.cos(a*2)))*math.sin(a)*1.5) for a in [k/40*2*math.pi for k in range(40)]]],3.14,'#A798B4',t=.012,jit=.001)
sheet([R(TX0-.2,TZ0-.2,TX1+.2,TZ1+.2),R(TX0,TZ0,TX1,TZ1)[::-1]],3.1,'#F3E6C8',t=.09)
sheet([R(-.06,TZ0,.06,TZ1)],3.12,'#F3E6C8',t=.07);sheet([R(TX0,4.2,TX1,4.3)],3.13,'#F3E6C8',t=.06)
ban(TX0-.35,TX1+.35,2.55,3.1,TZ0-.18,.14,'#F8EBCF')
for q in(-1,1):
    for k in range(5):
        x=q*(2.6+.29*k);sheet([bez((x-.24,5.95),(x+.24,5.95),((x+.28,4.6),(x+q*.3+.26,3.1),(x+q*.12+.27,1.2)),(x+q*.12-.27,1.2),((x+q*.3-.26,3.1),(x-.28,4.6),(x-.24,5.95)))],2.75-.07*(k%2)-.02*k,['#C96A4A','#D98055'][k%2],t=.024,tilt=(0,0,q*(.16 if k%2 else -.16)),tr=.35)
    sheet([ell(q*4.15,5.97,.13,.13,24)],2.55,'#E9B24A')
day([(-4.15,2.62,5.97),(4.15,2.62,5.97)],.05,'#6B4436')
# ---------- kệ sách bên phải, chậu cây ----------
ban(4.05,6.9,2.2,3.1,3.55,.1,'#7A5140');ban(4.05,6.9,2.2,3.1,1.95,.1,'#7A5140')
for x,h,w,c in[(4.4,.95,.26,'#C9402E'),(4.68,1.15,.24,'#3F8069'),(4.94,.88,.24,'#E9B24A'),(5.2,1.08,.26,'#5B93A6'),(5.5,1.0,.24,'#F3E6C8')]:
    ban(x-w/2,x+w/2,2.3,2.95,3.55+h,h,c);sheet([R(x-w/2+.04,3.55+h*.7,x+w/2-.04,3.55+h*.78)],2.28,'#F8EBCF',t=.01,jit=.001)
def cay(x,y,z,s,mau_=('#3F8069','#5FA585')):
    tron(x,y,z,.3*s,.55*s,'#C2583A',.4*s);tron(x,y,z+.5*s,.44*s,.12*s,'#D9704C')
    for i in range(9):
        a=math.radians(20+i*17.5);L=(1.25-.35*abs(i-4)/4)*s
        P=[(math.cos(a)*L*u*(1+.2*u),L*1.15*math.sin(a)*u-.35*L*u*u*abs(math.cos(a))) for u in [k/16 for k in range(17)]]
        sheet([ribbon(P,lambda u:.16*s*math.sin(math.pi*min(1,u*.94+.05))**.8)],y-.03*(i%3)+.02,mau_[i%2],loc=(x,z+.6*s),t=.016,tilt=(random.uniform(-.25,.1),0,random.uniform(-.3,.3)),jit=.002)
cay(6.2,2.6,3.55,.72);cay(5.4,2.55,1.95,.6,('#5FA585','#8DB07A'));cay(-4.9,1.7,.75,1.55)
ban(-5.7,-4.1,1.2,2.2,.75,.12,'#7A5140')
# ---------- đèn lồng treo ----------
lantern(-3.35,1.1,4.75,.52,'#E8793A')
# ---------- Mai: mèo tam thể, đeo nơ, mặc áo len ----------
DEN_,CAM_='#2D2B3A','#E08A3E';AO,AO2='#2F7880','#256068'
TAM={K:'#FBF1DC','#3B3848':'#E2D3B8','#2B2937':'#ECE0C9','#2F2D3C':'#FFF8EA','#6A6680':'#B9A88A','#34313F':'#FFF8EA','#4A4660':'#DCCBAC','#F7EEDC':'#8A7A66','#FFC93C':'#D9A03A','#FFDB6E':'#F2CB6B','#C9402E':AO2,'#F0B840':AO2,'#7E4A1E':AO2}
S_=1.22;MY=.35
ve,_=meo(0,.55,MY,S_,TAM,-1,.8)
ve([bez((-.9,2.4),(-.91,3.05),(-.35,2.66),((-.12,2.62),(-.08,2.42),(-.16,2.28)),((-.3,2.5),(-.62,2.46),(-.72,2.2)),(-.86,2.1))],-.325,DEN_,t=.014)
ve([bez((.9,2.4),(.91,3.05),(.35,2.66),((.16,2.66),(.1,2.5),(.2,2.4)),((.4,2.52),(.66,2.44),(.7,2.14)),(.85,2.1))],-.325,CAM_,t=.014)
ve([bez((-.95,-.05),((-1.08,.7),(-.84,1.36),(-.46,1.56)),((-.15,1.4),(.15,1.4),(.46,1.56)),((.84,1.36),(1.08,.7),(.95,-.05)))],-.235,AO,t=.03)
for k in range(5):
    for i in range(9):
        x=-.68+i*.17;z=1.22-k*.17
        if abs(x)>.62+.06*k:continue
        ve([ribbon([(x-.05,z+.04),(x,z-.03),(x+.05,z+.04)],.013)],-.255,'#5FA5A0',t=.01,jit=.001)
# nơ
for q in(-1,1):ve([bez((0,0),((q*.14,.2),(q*.32,.24),(q*.36,.12)),((q*.38,0),(q*.38,-.06),(q*.34,-.14)),((q*.26,-.2),(q*.12,-.14),(0,0)))],-.44,'#D0452F',tilt=(0,-.25,q*.3)).location=(.62*S_+0,MY-.46*S_,.55+2.83*S_)
o=ve([ell(0,0,.085,.085,24)],-.5,'#F0B841');o.location=(.62*S_,MY-.52*S_,.55+2.83*S_)
# ---------- bàn ----------
BZ=1.62
ban(-8,8,-1.75,-.12,BZ,.16,'#A9694A');ban(-8,8,-1.68,-.3,BZ-.16,4,'#7A4434')
for x in(-3.6,3.6):
    sheet([R(x-1.25,BZ-1.0,x+1.25,BZ-.32)],-1.72,'#94573F',t=.05);tron(x,-1.78,BZ-.72,.08,.12,'#E9B24A')
for i in range(3):day([(-8,-1.757,BZ-.04-.04*i),(8,-1.757,BZ-.04-.04*i)],.006,'#8A4E38')
# khăn trải ở giữa, viền răng cưa
P=[(-1.75+.25*i*.5,BZ-.02 if i in(0,28) else BZ-.56-.09*(i%2)) for i in range(29)];sheet([[(-1.75,BZ+.012)]+P[1:-1]+[(1.75,BZ+.012)]],-1.79,'#F8EBCF',t=.016,jit=.002)
ban(-1.75,1.75,-1.78,-.3,BZ+.014,.012,'#F8EBCF')
for i in range(9):sheet([[(-1.5+i*.375-.09,BZ-.3),(-1.5+i*.375,BZ-.2),(-1.5+i*.375+.09,BZ-.3),(-1.5+i*.375,BZ-.4)]],-1.81,['#C9402E','#2F7880'][i%2],t=.012,jit=.002)
# hai tay Mai đặt trên bàn, ôm cốc
for q in(-1,1):
    sheet([ribbon(cr([(q*.72,BZ+.86),(q*.93,BZ+.5),(q*.8,BZ+.24),(q*.46,BZ+.2)]),lambda u:.19-.03*u)],-.62,AO,t=.035)
    sheet([ell(q*.4,BZ+.2,.19,.17,32)],-.7,'#FFF8EA',t=.035)
    for d in(-.06,.02):day([(q*.36+d*q,-.725,BZ+.1),(q*.36+d*q,-.725,BZ+.18)],.007,'#B9A88A')
def coc(x,y,s,col,hoa):
    tron(x,y,BZ+.02,.25*s,.52*s,col,.3*s);tron(x,y,BZ+.525*s,.265*s,.02,'#5A3426')
    bpy.ops.mesh.primitive_torus_add(major_radius=.15*s,minor_radius=.036*s,location=(x+.36*s,y,BZ+.3*s),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(dac(col))
    sheet([ell(x,BZ+.27*s,.1*s,.1*s,24)],y-.3*s,hoa,t=.014,jit=.001)
def khoi(x,y,z,s):
    for k,dx in enumerate((-.1,.1)):sheet([ribbon([(x+dx*s+.07*s*math.sin(u*6.5+k*1.6),z+s*u*(.85+.2*k)) for u in [i/24 for i in range(25)]],lambda u:.045*s*math.sin(math.pi*min(1,u*.92+.05))+.004)],y+.05*k,'#FFF8EA',t=.012,tr=.6)
coc(0,-.98,.86,'#C9402E','#F0B840');khoi(.02,-.9,BZ+.58,.4)
# phin cà phê trên ly thủy tinh giấy
fx,fy=-2.5,-.95
tron(fx,fy,BZ,.24,.42,'#7A4A30',.27);tron(fx,fy,BZ+.40,.275,.12,'#EBD9B4',.28);tron(fx,fy,BZ+.52,.42,.04,'#C9CCD2');tron(fx,fy,BZ+.56,.25,.36,'#B9BEC8',.27);tron(fx,fy,BZ+.92,.3,.05,'#D8DBE0');tron(fx,fy,BZ+.97,.06,.08,'#8E93A0')
for i in range(3):day([(fx-.262,fy-.02,BZ+.64+.09*i),(fx-.19,fy-.19,BZ+.64+.09*i),(fx,fy-.268,BZ+.64+.09*i),(fx+.19,fy-.19,BZ+.64+.09*i),(fx+.262,fy-.02,BZ+.64+.09*i)],.008,'#8E93A0')
khoi(fx,fy,BZ+1.1,.55)
# đĩa bánh mì
tron(-3.65,-1.0,BZ,.3,.05,'#F8EBCF',.5)
for i,(a,c) in enumerate(((0,'#D98944'),(.24,'#E9A95C'))):sheet([bez((-.42,0),((-.46,.24),(-.2,.3),(0,.3)),((.22,.3),(.46,.24),(.42,0)),((.2,-.1),(-.2,-.1),(-.42,0)))],-.9-.16*i,c,loc=(-3.68+.12*i,BZ+.17),t=.09)
for i in range(3):sheet([ribbon([(-.05,-.09),(.05,.09)],.022)],-1.12,'#F8EBCF',loc=(-3.76+i*.2,BZ+.27),t=.012,jit=.001)
# ---------- Mực: mèo đen ngồi trên bàn ----------
mvc,_=meo(1.8,BZ+.02,-.95,.56,{},-1,.6)
# ---------- đèn, máy quay ----------
area((-6,-8,9),(6,9,-6.5),2.2,1150,(1,.9,.78));area((7.5,-8,4.5),(-7,8.5,-2),5,330,(.66,.78,1))
area((0,5.4,5.6),(0,-5,-3),3.6,620,(1,.72,.45)) # nắng sớm lọt qua cửa sổ
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(.2,.2,.3,1);wd.node_tree.nodes['Background'].inputs[1].default_value=.75
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
tgt=bpy.data.objects.new('t',None);sc.collection.objects.link(tgt);co.location=(.25,-13.5,3.9);tgt.location=(.1,0,2.72);cam.lens=45
tk=co.constraints.new('TRACK_TO');tk.target=tgt;tk.track_axis='TRACK_NEGATIVE_Z';tk.up_axis='UP_Y'
cam.dof.use_dof=True;cam.dof.focus_distance=13;cam.dof.aperture_fstop=.42
r=sc.render;r.engine='CYCLES';c=sc.cycles;c.samples=SPP;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.max_bounces=6;c.diffuse_bounces=4;c.transmission_bounces=4;c.sample_clamp_indirect=4;c.device='CPU'
r.resolution_x=W;r.resolution_y=Hh;r.image_settings.file_format='PNG';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.45
bpy.ops.render.render(write_still=True)
