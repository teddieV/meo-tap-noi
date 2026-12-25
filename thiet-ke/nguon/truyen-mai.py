# Năm cảnh trong truyện của Mai, dựng bằng giấy. Mượn cách làm giấy, đèn lồng và mèo từ lang-giay.py.
# Cài: python3.13 -m pip install bpy
# Chạy: python3.13 truyen-mai.py RỘNG CAO SỐ_MẪU /thư/mục/ra CẢNH [nen]     CẢNH: sang ngay toi ho cho. Có chữ nen thì chỉ dựng nền.
# Ra CẢNH.png, mỗi nét mặt hay chỗ ngồi khác một ảnh chỉ vẽ phần đổi, và CẢNH.json ghi vị trí. truyen-ghep.py cắt chúng thành hinh/truyen.
import os,sys
import json
W,Hh,SPP,RA,CANH=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5];CHI_NEN='nen' in sys.argv[6:]
OUT=f'{RA}/{CANH}.png';PHONG=CANH in('sang','ngay','toi');MAY=CANH in('ngay','toi')
_s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'lang-giay.py'),encoding='utf8').read()
_a=lambda x:_s.index(x)
sys.argv=['x',str(W),str(Hh),str(SPP),OUT,'wide']
exec(_s[:_a('# ---------- nền phát sáng')])
exec(_s[_a('def lantern('):_a('_t=set(bpy.data.objects.keys());lantern')])
exec(_s[_a("K='#2C2A39';cx,cy,cz"):_a('_ve,_dau=meo()')].replace('CX,.55,.18','0,0,0'))
R=lambda a,b,c,d:[(a,b),(c,b),(c,d),(a,d)]
def dac(h):
    """giấy phủ khối đặc: cạnh bên cùng màu mặt trên, không lộ lõi"""
    m=mat(h).copy()
    for n in m.node_tree.nodes:
        if n.type=='MIX_RGB' or n.type=='MIX':
            for l in list(n.inputs[0].links):m.node_tree.links.remove(l)
            n.inputs[0].default_value=0
    return m
def day(P,r=.012,col='#5A3426'):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;p=c.splines.new('POLY');p.points.add(len(P)-1)
    for i,q in enumerate(P):p.points[i].co=(*q,1)
    o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);c.materials.append(dac(col))
def ban(x0,x1,y0,y1,z,h,col):
    """tấm nằm ngang dày h"""
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,z-h/2),scale=(x1-x0,y1-y0,h));bpy.context.object.data.materials.append(dac(col))
def tron(x,y,z,r,h,col,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r if r2 is None else r2,depth=h,location=(x,y,z+h/2));o=bpy.context.object;o.data.materials.append(dac(col));return o
CX_=0
TG={'sang':dict(troi=('#FFD08A',2.1),chan='#F3A878',mat=(-1.75,4.75,.62,.62),may='#FFF1D6',sm=2.3,den=('#FFC766',2.4),kinh='#5B4A63',xa='#D99A86',gan='#9C7488',s1=(1,),s2=(2,),s3=(0,3)),
 'ngay':dict(troi=('#8CCBE8',1.7),chan='#BFE0E4',mat=(-1.75,5.25,.4,.4),may='#FFFFFF',sm=2.0,den=('#FFC766',1.2),kinh='#5F8792',xa='#E9C9A0',gan='#D98F6E',s1=(),s2=(),s3=()),
 'toi':dict(troi=('#1B2350',.85),chan='#33407A',mat=(1.75,5.05,.42,.42),may='#4A5590',sm=1.0,den=('#FFC766',3.0),kinh='#20223F',xa='#3A4275',gan='#4A3F6B',s1=(1,4),s2=(2,5),s3=(0,3,5))}.get(CANH,dict(den=('#FFC766',2.4),kinh='#5B4A63',may='#FFFFFF' if CANH=='ho' else '#FFF1D6',sm=1.9 if CANH=='ho' else 2.0))
BZ=1.62;LX=-1.12
def nha(x,w,h,y,col,mai_,den=()):
    lo=[]
    for r in range(int(h/.62)):
        for q in(0,1):
            X=x-w/2+w*(.16+.42*q);Z=h-.42-r*.62;P=R(X,Z,X+w*.26,Z+.3);lo.append(P)
            if (r*2+q) in den:sheet([R(X-.03,Z-.03,X+w*.26+.03,Z+.33)],y+.09,'#FFD27A',t=.01,jit=0).data.materials[0]=emi(*TG['den'])
            else:sheet([R(X-.03,Z-.03,X+w*.26+.03,Z+.33)],y+.09,TG['kinh'],t=.01,jit=0)
    sheet([R(x-w/2,-2,x+w/2,h)]+lo,y,col,t=.05)
    if mai_=='doc':sheet([[(x-w/2-.08,h-.04),(x+w/2+.08,h-.04),(x,h+w*.42)]],y-.06,'#C2583A',t=.04)
    elif mai_=='bon':sheet([bez((x-w*.3,h+.1),((x-w*.3,h+.34),(x+w*.3,h+.34),(x+w*.3,h+.1)))],y-.03,'#B5A48A');sheet([R(x-w/2-.06,h-.05,x+w/2+.06,h+.08)],y-.06,'#F3D9AE')
    else:sheet([R(x-w/2-.06,h-.05,x+w/2+.06,h+.08)],y-.06,'#B98A6A')
def may(x,z,s,y):sheet([bez((-1.2,0),((-1.3,.42),(-.8,.5),(-.62,.34)),((-.5,.8),(.2,.86),(.36,.42)),((.6,.66),(1.15,.5),(1.15,0)))],y,TG['may'],loc=(x,z),scale=s,tr=.4).data.materials.__setitem__(0,emi(TG['may'],TG['sm']))
def cay(x,y,z,s,mau_=('#3F8069','#5FA585')):
    tron(x,y,z,.3*s,.55*s,'#C2583A',.4*s);tron(x,y,z+.5*s,.44*s,.12*s,'#D9704C')
    for i in range(9):
        a=math.radians(20+i*17.5);L=(1.25-.35*abs(i-4)/4)*s
        P=[(math.cos(a)*L*u*(1+.2*u),L*1.15*math.sin(a)*u-.35*L*u*u*abs(math.cos(a))) for u in [k/16 for k in range(17)]]
        sheet([ribbon(P,lambda u:.16*s*math.sin(math.pi*min(1,u*.94+.05))**.8)],y-.03*(i%3)+.02,mau_[i%2],loc=(x,z+.6*s),t=.016,tilt=(random.uniform(-.25,.1),0,random.uniform(-.3,.3)),jit=.002)
def coc(x,y,s,col,hoa):
    tron(x,y,BZ+.02,.25*s,.52*s,col,.3*s);tron(x,y,BZ+.525*s,.265*s,.02,'#5A3426')
    bpy.ops.mesh.primitive_torus_add(major_radius=.15*s,minor_radius=.036*s,location=(x+.36*s,y,BZ+.3*s),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(dac(col))
    sheet([ell(x,BZ+.27*s,.1*s,.1*s,24)],y-.3*s,hoa,t=.014,jit=.001)
def khoi(x,y,z,s):
    for k,dx in enumerate((-.1,.1)):sheet([ribbon([(x+dx*s+.07*s*math.sin(u*6.5+k*1.6),z+s*u*(.85+.2*k)) for u in [i/24 for i in range(25)]],lambda u:.045*s*math.sin(math.pi*min(1,u*.92+.05))+.004)],y+.05*k,'#FFF8EA',t=.012,tr=.6)
# ---------- Mai: mèo tam thể, đeo nơ, mặc áo len ----------
DEN_,CAM_='#2D2B3A','#E08A3E';AO,AO2='#2F7880','#256068'
TAM={K:'#FBF1DC','#3B3848':'#E2D3B8','#2B2937':'#ECE0C9','#2F2D3C':'#FFF8EA','#6A6680':'#B9A88A','#34313F':'#FFF8EA','#4A4660':'#DCCBAC','#F7EEDC':'#8A7A66','#FFC93C':'#D9A03A','#FFDB6E':'#F2CB6B','#C9402E':AO2,'#F0B840':AO2,'#7E4A1E':AO2}
S_=1.22;MY=.35
def hai_tay(A,z=None,nan=True):
    z=BZ if z is None else z
    for q,x,y in A:
        sheet([ribbon(cr([(q*.72,z+.86),(q*.93 if abs(x)<.6 else x+q*.3,z+.5),((x+q*.4),z+.24),(x+q*.06,z+.2)]),lambda u:.19-.03*u)],y+.08,AO,t=.035)
        sheet([ell(x,z+.2,.19,.17,32)],y,'#FFF8EA',t=.035)
        for d in(-.06,.02):day([(x-q*.04+d*q,y-.025,z+.1),(x-q*.04+d*q,y-.025,z+.18)],.007,'#B9A88A')
if PHONG:
    # ---------- ngoài cửa sổ: trời sáng dần, nhà ống nhiều lớp ----------
    bpy.ops.mesh.primitive_plane_add(size=22,location=(0,9.2,4),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(emi(*TG['troi']))
    sheet([[(-9,-2)]+[(-9+i*.3,3.3+.35*math.sin(i*.42)) for i in range(61)]+[(9,-2)]],8.4,TG['chan'],t=.03,tr=.4)
    sheet([ell(*TG['mat'],60)],8.2,'#FFE9B5',t=.03,tr=.7).data.materials[0]=emi('#FFE9B5',dict(sang=2.8,ngay=2.6,toi=1.7)[CANH])
    if CANH=='toi':
        for x,z in((-2.2,5.5),(-1.3,5.05),(-.5,5.7),(.35,5.3),(2.6,5.75),(-2.9,4.95)):sheet([[(x+(.09 if k%2==0 else .035)*math.sin(k*math.pi/5),z+(.09 if k%2==0 else .035)*math.cos(k*math.pi/5)) for k in range(10)]],8.1,'#FFE9B5',t=.02,jit=0).data.materials[0]=emi('#FFE9B5',1.5)
    may(1.9,5.35,.62,7.6);may(-.2,5.75,.4,7.9)
    for a in[(-3.0,.9,4.0,'bang'),(-2.15,.7,4.45,'bon'),(-.95,.95,3.8,'doc'),(.35,.8,4.35,'bon'),(1.35,.85,3.9,'doc'),(2.35,.8,4.6,'bang'),(3.2,.9,4.1,'bon')]:nha(a[0],a[1],a[2],7.0,TG['xa'],a[3],TG['s1'] if a[0]<0 else TG['s2'])
    for a in[(-3.3,.95,3.35,'doc'),(-2.45,.8,3.75,'bang'),(-1.6,.78,3.1,'bon'),(-.4,.9,3.45,'bang'),(.85,.8,3.2,'doc'),(1.8,.85,3.55,'bon'),(2.75,.95,3.2,'doc')]:nha(a[0],a[1],a[2],6.1,TG['gan'],a[3],TG['s3'])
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
    cay(6.2,2.6,3.55,.72);cay(5.4,2.55,1.95,.6,('#5FA585','#8DB07A'));cay(-4.9,1.7,.75,1.55)
    ban(-5.7,-4.1,1.2,2.2,.75,.12,'#7A5140')
    # ---------- đèn lồng treo ----------
    lantern(-3.35,1.1,4.75,.52,'#E8793A')
if CANH!='ho':
    ve,_=meo(0,.55,MY,S_,TAM,-1,.8);MAI_MAT,MAI_MIENG=MAT[-2:],MIENG[-2:]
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
if PHONG:
    # ---------- bàn ----------
    ban(-8,8,-1.75,-.12,BZ,.16,'#A9694A');ban(-8,8,-1.68,-.3,BZ-.16,4,'#7A4434')
    for x in(-3.6,3.6):
        sheet([R(x-1.25,BZ-1.0,x+1.25,BZ-.32)],-1.72,'#94573F',t=.05);tron(x,-1.78,BZ-.72,.08,.12,'#E9B24A')
    for i in range(3):day([(-8,-1.757,BZ-.04-.04*i),(8,-1.757,BZ-.04-.04*i)],.006,'#8A4E38')
    # khăn trải ở giữa, viền răng cưa
    P=[(-1.75+.25*i*.5,BZ-.02 if i in(0,28) else BZ-.56-.09*(i%2)) for i in range(29)];sheet([[(-1.75,BZ+.012)]+P[1:-1]+[(1.75,BZ+.012)]],-1.79,'#F8EBCF',t=.016,jit=.002)
    ban(-1.75,1.75,-1.78,-.3,BZ+.014,.012,'#F8EBCF')
    for i in range(9):sheet([[(-1.5+i*.375-.09,BZ-.3),(-1.5+i*.375,BZ-.2),(-1.5+i*.375+.09,BZ-.3),(-1.5+i*.375,BZ-.4)]],-1.81,['#C9402E','#2F7880'][i%2],t=.012,jit=.002)
    if MAY:
        # laptop: nắp quay lưng về phía mình, bàn phím ở phía Mai
        ban(LX-.78,LX+.78,-1.12,-.45,BZ+.05,.05,'#B9BEC8')
        sheet([bez((-.8,0),(.8,0),(.8,.74),((.8,.8),(.76,.82),(.72,.82)),(-.72,.82),((-.76,.82),(-.8,.8),(-.8,.74)))],-1.17,'#C9CCD2',loc=(LX,BZ+.02),t=.05,tilt=(.1,0,0))
        sheet([ell(0,.36,.1,.085,24)],-1.235,'#F0B840',loc=(LX,BZ+.02),t=.014,jit=.001)
        for q in(-.11,-.04,.04,.11):sheet([ell(q,.47+.03*(abs(q)<.1),.028,.036,16)],-1.24,'#F0B840',loc=(LX,BZ+.02),t=.014,jit=.001)
        hai_tay([(-1,-.62,-.72),(1,.62,-.62)]);coc(.82,-1.02,.86,'#C9402E','#F0B840');khoi(.84,-.94,BZ+.58,.4)
    else:
        hai_tay([(-1,-.4,-.7),(1,.4,-.7)]);coc(0,-.98,.86,'#C9402E','#F0B840');khoi(.02,-.9,BZ+.58,.4)
    # phin cà phê trên ly thủy tinh giấy
    fx,fy=-2.5,-.95
    tron(fx,fy,BZ,.24,.42,'#7A4A30',.27);tron(fx,fy,BZ+.40,.275,.12,'#EBD9B4',.28);tron(fx,fy,BZ+.52,.42,.04,'#C9CCD2');tron(fx,fy,BZ+.56,.25,.36,'#B9BEC8',.27);tron(fx,fy,BZ+.92,.3,.05,'#D8DBE0');tron(fx,fy,BZ+.97,.06,.08,'#8E93A0')
    for i in range(3):day([(fx-.262,fy-.02,BZ+.64+.09*i),(fx-.19,fy-.19,BZ+.64+.09*i),(fx,fy-.268,BZ+.64+.09*i),(fx+.19,fy-.19,BZ+.64+.09*i),(fx+.262,fy-.02,BZ+.64+.09*i)],.008,'#8E93A0')
    khoi(fx,fy,BZ+1.1,.55)
    # đĩa bánh mì
    tron(-3.65,-1.0,BZ,.3,.05,'#F8EBCF',.5)
    for i,(a,c) in enumerate(((0,'#D98944'),(.24,'#E9A95C'))):sheet([bez((-.42,0),((-.46,.24),(-.2,.3),(0,.3)),((.22,.3),(.46,.24),(.42,0)),((.2,-.1),(-.2,-.1),(-.42,0)))],-.9-.16*i,c,loc=(-3.68+.12*i,BZ+.17),t=.09)
    for i in range(3):sheet([ribbon([(-.05,-.09),(.05,.09)],.022)],-1.12,'#F8EBCF',loc=(-3.76+i*.2,BZ+.27),t=.012,jit=.001)
if CANH=='ho':
    # ---------- bờ hồ lúc trưa, nhìn Mai và Mực từ sau lưng ----------
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,11,4),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(emi('#A9DCE6',1.5))
    may(-2.6,5.0,.62,9.6);may(2.4,5.2,.7,9.8);may(.2,5.5,.42,9.9)
    for i,(x,w,h) in enumerate(((-6.2,.9,3.9),(-5.2,.8,4.3),(-4.3,.95,3.75),(-3.2,.75,4.2),(3.0,.8,4.1),(3.9,.95,3.8),(4.9,.8,4.4),(5.9,.9,3.9))):nha(x,w,h,9.0,['#E9C9A0','#D9A08A'][i%2],['doc','bon','bang'][i%3])
    def bui(y,z,col,s,n):
        P=[(-9,-2)]
        for i in range(n):
            x=-9+18*i/n;w=18/n;P+=[(x+w*k/12,z+s*math.sin(math.pi*k/12)**.7*(1+.35*math.sin(i*2.3))) for k in range(12)]
        sheet([P+[(9,-2)]],y,col,t=.05)
    bui(8.2,3.0,'#7FB59A',.5,9);bui(7.6,2.75,'#3F8069',.42,13)
    # mặt hồ: nhiều lớp giấy cắt sóng
    for k in range(9):
        z=2.62-.235*k;y=7.0-.72*k;P=[(-9+.1*i,z+.055*math.sin(i*.52+k*1.7)+.03*math.sin(i*.21+k)) for i in range(181)]
        sheet([[(-9,-3)]+P+[(9,-3)]],y,['#8CCAD0','#6FB4BE','#57A0AE'][k%3],t=.03,tr=.3)
    def sen(x,z,y,s):
        sheet([ell(0,0,.62,.15,40)],y,'#3F8069',loc=(x-.3*s,z-.05*s),scale=s);sheet([ell(0,0,.5,.12,40)],y-.05,'#5FA585',loc=(x+.55*s,z-.13*s),scale=s)
        for k,a in enumerate((-60,60,-32,32,0)):sheet([bez((0,0),((-.17,.16),(-.15,.42),(0,.6)),((.15,.42),(.17,.16),(0,0)))],y-.08-.02*k,['#E58F95','#F2B5B4'][k%2],loc=(x,z),scale=s,tilt=(0,math.radians(a),0))
    sen(-3.4,1.75,3.6,1.0);sen(-2.2,2.25,5.4,.62);sen(3.6,1.95,4.3,.8);sen(2.5,2.4,5.8,.5)
    # bờ cỏ và lối đi
    P=[(-9+.12*i,.62+.05*math.sin(i*.4)) for i in range(151)];sheet([[(-9,-3)]+P+[(9,-3)]],.95,'#3F8069',t=.05)
    P=[(-9+.12*i,.34+.04*math.sin(i*.3+1)) for i in range(151)];sheet([[(-9,-3)]+P+[(9,-3)]],.75,'#5FA585',t=.05)
    P=[(-9+.12*i,.08+.03*math.sin(i*.25)) for i in range(151)];sheet([[(-9,-3)]+P+[(9,-3)]],-1.6,'#E3C58E',t=.05)
    for i in range(70):
        x=-7+i*.2+random.uniform(-.07,.07)
        sheet([[(x-.05,0),(x+random.uniform(-.1,.1),random.uniform(.25,.5)),(x+.05,0)]],-1.68-.02*(i%3),['#3F8069','#5FA585','#8DB07A'][i%3],loc=(0,.02),t=.012)
    # Mai nhìn từ sau: hai mảng lông đổi bên so với lúc nhìn trước mặt
    def ve(l,y,col,**k):return sheet(l,.55+y*S_,col,loc=(0,MY),scale=S_,jit=k.pop('jit',.004),**k)
    ve([bez((-1.0,.5),((-1.02,.8),(-.84,1.36),(-.46,1.62)),((-.15,1.7),(.15,1.7),(.46,1.62)),((.84,1.36),(1.02,.8),(1.0,.5)))],0,AO,t=.034)
    ve([bez((-.46,1.62),((-.2,1.4),(.2,1.4),(.46,1.62)),((.3,1.8),(-.3,1.8),(-.46,1.62)))],-.05,AO2)
    for k in range(5):
        for i in range(9):
            x=-.68+i*.17;z=1.28-k*.17
            if abs(x)<=.62+.06*k:ve([ribbon([(x-.05,z+.04),(x,z-.03),(x+.05,z+.04)],.013)],-.04,'#5FA5A0',t=.01,jit=.001)
    ve([bez((-.86,2.02),((-.93,2.35),(-.95,2.75),(-.93,3.12)),(-.36,2.68),((-.15,2.75),(.15,2.75),(.36,2.68)),(.93,3.12),((.95,2.75),(.93,2.35),(.86,2.02)),((.74,1.42),(-.74,1.42),(-.86,2.02)))],-.2,'#FBF1DC',t=.034)
    ve([bez((.9,2.4),(.91,3.05),(.35,2.66),((.12,2.62),(.02,2.4),(.1,2.2)),((.3,2.02),(.7,2.0),(.86,2.1)))],-.235,DEN_,t=.014)
    ve([bez((-.9,2.4),(-.91,3.05),(-.35,2.66),((-.16,2.66),(-.1,2.45),(-.2,2.3)),((-.4,2.16),(-.7,2.16),(-.87,2.2)))],-.235,CAM_,t=.014)
    for d in(-.15,0,.15):ve([[(d*1.1-.03,2.66-abs(d)*.1),(d*1.1+.03,2.66-abs(d)*.1),(d*.8,2.36)]],-.26,'#E2D3B8',t=.014,jit=.002)
    for q in(-1,1):
        for k in range(2):ve([ribbon([(q*(.8+.3*i/6),1.9-.08*k-.03*(i/6)**2) for i in range(7)],lambda u:.011*(1-u)+.003)],-.15,'#B9A88A',t=.008,jit=.0005)
        ve([bez((0,0),((q*.14,.2),(q*.32,.24),(q*.36,.12)),((q*.38,0),(q*.38,-.06),(q*.34,-.14)),((q*.26,-.2),(q*.12,-.14),(0,0)))],-.3,'#D0452F',tilt=(0,.25,0)).location=(-.62*S_,.55-.3*S_,MY+2.83*S_)
    ve([ell(0,0,.085,.085,24)],-.36,'#F0B841').location=(-.62*S_,.55-.36*S_,MY+2.83*S_)
    # Mực
    def vm(l,y,col,**k):return sheet(l,.4+y*.66,col,loc=(1.95,1.2),scale=.66,jit=.004,**k)
    vm([bez((-.78,0),((-.98,.55),(-.72,1.3),(-.42,1.62)),((-.15,1.75),(.15,1.75),(.42,1.62)),((.72,1.3),(.98,.55),(.78,0)))],0,K,t=.03)
    vm([bez((-.86,2.02),((-.93,2.35),(-.95,2.75),(-.93,3.12)),(-.36,2.68),((-.15,2.75),(.15,2.75),(.36,2.68)),(.93,3.12),((.95,2.75),(.93,2.35),(.86,2.02)),((.74,1.42),(-.74,1.42),(-.86,2.02)))],-.2,K,t=.034)
    vm([bez((-.5,1.5),((-.2,1.4),(.2,1.4),(.5,1.5)),(.48,1.66),((.2,1.56),(-.2,1.56),(-.48,1.66)))],-.26,'#C9402E')
    for d in(-.15,0,.15):vm([[(d*1.1-.03,2.66-abs(d)*.1),(d*1.1+.03,2.66-abs(d)*.1),(d*.8,2.36)]],-.25,'#4A4660',t=.014)
    # ghế gỗ
    for z in(1.22,1.62):ban(-2.75,2.95,-.5,-.36,z+.28,.28,'#A9694A')
    ban(-2.85,3.05,-.62,.7,.98,.14,'#8A4E38')
    for x in(-2.45,2.65):ban(x-.09,x+.09,-.6,-.48,1.98,2.1,'#6B3F30')
    # đuôi thò qua khe ghế, thả xuống trước
    for P,w,col in(([(-.75,1.08),(-.78,.8),(-.7,.45),(-.42,.2),(-.1,.24),(.02,.46)],.115,'#FBF1DC'),([(2.0,1.08),(1.98,.8),(2.06,.52),(2.28,.36),(2.5,.46)],.085,K)):
        sheet([ribbon(cr(P),lambda u:w*(1 if u<.9 else math.sqrt(max(.02,1-((u-.9)/.1)**2)))*(1 if u>.06 else math.sqrt(max(.05,1-((.06-u)/.06)**2))))],-.72,col,t=.034)
    # cây bên phải, tán lá rủ
    sheet([bez((3.9,-1),((3.95,1.5),(4.0,3.4),(3.75,6.4)),(4.6,6.4),((4.55,3.4),(4.7,1.4),(4.95,-1)))],-.2,'#7A5140',t=.09)
    for i in range(15):
        x=1.7+i*.36;L=.75+.35*math.sin(i*1.9)+.5*(i>9);sheet([ribbon([(x+.06*math.sin(u*5+i),5.6-L*u) for u in [k/12 for k in range(13)]],.014)],-.55-.03*(i%3),'#3F8069',t=.012)
        for k in range(6):
            u=.2+.16*k;z=5.6-L*u
            for q in(-1,1):sheet([bez((0,0),((q*.05,.07),(q*.2,.05),(q*.25,-.05)),((q*.16,-.1),(q*.05,-.07),(0,0)))],-.58-.03*(i%3),['#3F8069','#5FA585','#8DB07A'][(i+k)%3],loc=(x+.06*math.sin(u*5+i),z),t=.012,tr=.4)
if CANH=='cho':
    # ---------- chợ lúc 4 giờ chiều ----------
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,9.2,4),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(emi('#FFD69A',1.7))
    may(1.2,5.5,.5,8.6);may(-1.5,5.3,.42,8.7)
    for i,a in enumerate(((-6.0,1.15,5.0,'bang'),(-4.75,1.05,5.6,'bon'),(-3.6,1.0,4.8,'doc'),(-2.5,.95,5.3,'bang'),(-1.45,.9,4.6,'bon'),(-.45,.9,4.9,'doc'),(.6,.95,4.55,'bang'),(1.65,.95,5.1,'bon'),(2.75,1.05,4.7,'doc'),(3.9,1.05,5.5,'bang'),(5.05,1.05,4.9,'bon'),(6.2,1.05,5.3,'doc'))):
        nha(a[0],a[1],a[2],5.6-.12*(i%2),['#E0A65E','#7FA08E','#D98068','#EBCB95','#8E7F9E'][i%5],a[3],(2,) if i%3==0 else ())
    # dây cờ giấy
    for z0,y in((5.05,2.6),(4.7,1.9)):
        f=lambda x:z0-.42*math.cos(x*.24)+.35
        day([(x*.25,y,f(x*.25)) for x in range(-30,31)],.012,'#6B4436')
        for k in range(26):
            x=-6.5+k*.52;sheet([[(x-.17,f(x-.17)),(x+.17,f(x+.17)),(x,f(x)-.34)]],y-.02,['#C9402E','#F0B840','#2F7880','#F8EBCF'][k%4],t=.012,tr=.4)
    ban(-9,9,-3,6,.3,.1,'#B08F7C')
    for r_ in range(7):
        for i in range(17):ban(-7.4+i*.92+(r_%2)*.46-.4,-7.4+i*.92+(r_%2)*.46+.4,-2.7+r_*.62,-2.7+r_*.62+.54,.34,.04,['#C4A48E','#A98774','#B7978A'][(i+r_*2)%3])
    def sap(x,w,y,c1,c2):
        for q in(-1,1):day([(x+q*(w/2-.1),y-.35,.3),(x+q*(w/2-.1),y-.35,3.5)],.05,'#6B4436')
        n=8;b=w/n
        for i in range(n):
            u=x-w/2+i*b;sheet([[(u,.95),(u+b,.95),(u+b,.1)]+[(u+b/2+b/2*math.cos(a),.1-.14*math.sin(a)) for a in [math.pi*k/12 for k in range(1,12)]]+[(u,.1)]],y-.75,[c1,c2][i%2],loc=(0,3.0),t=.03,tilt=(.55,0,0),tr=.35)
        ban(x-w/2+.1,x+w/2-.1,y-.75,y+.35,1.62,.12,'#C98A5C');ban(x-w/2+.16,x+w/2-.16,y-.68,y+.3,1.5,1.2,'#8A4E38')
        for k in range(3):sheet([R(x-w/2+.2,.42+k*.36,x+w/2-.2,.7+k*.36)],y-.71,'#A9694A',t=.03)
    sap(-3.35,2.7,.9,'#2F7880','#F8EBCF');sap(3.65,2.6,.9,'#C9402E','#F8EBCF')
    # cá trên lá chuối
    ban(-4.5,-2.2,.2,1.1,1.66,.04,'#DDE8EA')
    for i,x in enumerate((-4.15,-3.35,-2.55)):
        sheet([ell(x,1.72,.42,.12,30)],.22,'#5FA585',t=.02,tilt=(-.3,0,0))
        sheet([bez((-.4,0),((-.2,.22),(.12,.18),(.26,.03)),(.44,.17),(.4,0),(.44,-.17),(.26,-.03),((.12,-.18),(-.2,-.2),(-.4,0)))],.12,['#7FA6BA','#5B93A6'][i%2],loc=(x,1.93),t=.05);sheet([ell(x-.25,1.96,.035,.035,16)],.08,'#15141B',t=.01,jit=0)
        for k in range(3):sheet([ribbon([(x-.08+.11*k,1.86),(x-.04+.11*k,1.93),(x-.08+.11*k,2.0)],.01)],.085,'#D8E6EA',t=.01,jit=0)
    # trái cây chất đống
    for g,c in enumerate(('#D9573F','#F0A93A','#6FA85C')):
        for r_ in range(3):
            for i in range(3-r_):
                x=2.85+g*.8+(i-(2-r_)/2)*.25;z=1.76+r_*.2
                bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.14,location=(x,.4-.05*r_,z));bpy.context.object.data.materials.append(dac(c))
                sheet([bez((0,0),((.03,.07),(.1,.08),(.13,.05)),((.09,0),(.04,-.01),(0,0)))],.25-.05*r_,'#3F8069',loc=(x,z+.11),t=.01,jit=0)
    lantern(-2.2,1.2,4.35,.3,'#E8793A');lantern(2.35,1.2,4.3,.3,'#D8402C')
    # thùng gỗ cho Mực ngồi
    ban(1.2,2.42,-1.4,-.35,1.42,.1,'#C98A5C');ban(1.26,2.36,-1.34,-.4,1.34,1.05,'#6B3F30')
    for k in range(3):sheet([R(1.22,.36+k*.34,2.4,.64+k*.34)],-1.37,'#A9694A',t=.04)
    # giỏ của Mai
    G=.62
    for i,(x,h_,c) in enumerate(((-.5,1.0,'#5FA585'),(-.3,1.15,'#3F8069'),(-.1,.95,'#8DB07A'))):
        for d in(-.16,0,.16):sheet([ribbon([(x+d*u*1.3,.75+h_*u) for u in [k/10 for k in range(11)]],lambda u:.075*math.sin(math.pi*min(1,.25+.72*u)))],-.8-.03*i,c,loc=(0,G),t=.014)
    sheet([bez((-.5,0),((-.56,.18),(-.3,.26),(0,.26)),((.3,.26),(.56,.18),(.5,0)),((.3,-.1),(-.3,-.1),(-.5,0)))],-.82,'#D98944',loc=(.42,G+1.12),t=.1,tilt=(0,-.9,0))
    for k in(-.16,.0,.16):sheet([ribbon([(-.05,-.08),(.05,.08)],.02)],-.9,'#F8EBCF',loc=(.42+k*.62,G+1.2+k*.78),t=.012,tilt=(0,-.9,0),jit=.001)
    sheet([bez((-.8,.85),(.8,.85),((.76,.4),(.66,.1),(.58,0)),(-.58,0),((-.66,.1),(-.76,.4),(-.8,.85)))],-1.0,'#C58B4E',loc=(0,G),t=.06)
    for r_ in range(5):
        z=.1+r_*.155;w=.6+.2*(z/.85)**.9
        for i in range(8):
            x=-w+2*w*(i+.5)/8
            if (i+r_)%2:sheet([R(x-w/8+.01,z-.065,x+w/8-.01,z+.065)],-1.05,'#E3B878',loc=(0,G),t=.02,jit=.003)
    sheet([ribbon([(-.84,.86),(.84,.86)],.07)],-1.06,'#8A4E38',loc=(0,G),t=.04)
    hai_tay([(-1,-.62,-1.12),(1,.62,-1.12)],z=G+.62)
# ---------- nét mặt và chỗ ngồi khác: mỗi cái một nhóm, chỉ hiện lúc vẽ mảnh của nó ----------
NHOM={}  # tên mảnh: (vật hiện thêm, vật giấu đi, vật dùng để đo khung)
def ten():return set(o.name for o in bpy.data.objects)
def net(C,net_,mat_,mieng,mau_):
    """dựng một nét mặt, trả về các mảnh giấy mới"""
    N=[]
    if net_ in('cuoi','met'):
        for q in(-1,1):
            P=[(q*.4+.215*math.cos(a),(2.0+.235*math.sin(a)) if net_=='cuoi' else (2.17-.13*math.sin(a))) for a in [math.radians(8+164*i/22) for i in range(23)]]
            N.append(C([ribbon(P,lambda u:.04*math.sin(math.pi*(.12+.76*u))+.01)],-.40,mau_,t=.03,jit=.002))
    if net_=='cuoi':
        N.append(C([[(-.15,1.775),(0,1.8),(.15,1.775)]+[(.15*math.cos(a),1.775-.15*math.sin(a)) for a in [math.pi*k/16 for k in range(1,16)]]],-.40,'#8E261C',jit=.001))
        N.append(C([ell(0,1.665,.075,.035,20)],-.42,'#E8827B',jit=.001))
        for q in(-1,1):N.append(C([ribbon([(q*(.1-.1*math.cos(a)),1.835-.065*math.sin(a)) for a in [math.pi*k/12 for k in range(13)]],.014)],-.445,'#E8827B',t=.01,jit=.0005))
    if net_=='met':N.append(C([ribbon([(-.14+.28*i/12,1.71+.06*math.sin(math.pi*i/12)) for i in range(13)],.016)],-.4,'#A8443C',t=.012,jit=.0005))
    if net_=='hoang':
        for q in(-1,1):N+=[C([ell(q*.4,2.12,.195,.205,40)],-.41,'#FFDB6E'),C([ell(q*.4,2.13,.05,.115,30)],-.445,'#15141B'),C([ell(q*.4+.03,2.19,.026,.028,16)],-.47,'#FFFFFF',jit=.001)]
        N.append(C([ell(0,1.715,.075,.095,28)],-.4,'#8E261C',jit=.001))
    cu=mieng+[o for m in mat_ for o in (m[1:] if net_=='hoang' else m)]
    return N,cu
def them_net(ten_,C,net_,mat_,mieng,mau_):
    N,cu=net(C,net_,mat_,mieng,mau_)
    for o in N:o.hide_render=True
    NHOM[ten_]=(N,cu,N+[o for m in mat_ for o in m])
def muc(x,z,y,huong,dai,s=.56):
    a=ten();C,_=meo(x,z,y,s,{},huong,dai);return C,[bpy.data.objects[n] for n in ten()-a],MAT[-2:],MIENG[-2:]
if CANH!='ho':
    for n in('cuoi','hoang','met'):them_net('mai-'+n,ve,n,MAI_MAT,MAI_MIENG,'#2D2B3A')
    C,VB,m,g=muc(1.8,(BZ if PHONG else 1.42)+.02,-.95,-1,.6);them_net('muc-vui',C,'cuoi',m,g,'#FFC93C')
if MAY:
    # Mực ngồi lên bàn phím: chỗ cũ trống, chỗ mới có mèo
    C,VM,m,g=muc(LX-.38,BZ+.07,-.72,-1,.75)
    N,cu=net(C,'cuoi',m,g,'#FFC93C')
    for o in VM+N:o.hide_render=True
    NHOM['muc-trong']=([],VB,VB);NHOM['may']=(VM,VB,VM);NHOM['may-vui']=(VM+N,VB+cu,N+[o for k in m for o in k])
# ---------- đèn, máy quay ----------
D=dict(sang=(1150,(1,.9,.78),330,620,(1,.72,.45),(.2,.2,.3,1),.75),ngay=(1350,(1,.96,.88),420,820,(.85,.94,1),(.34,.38,.42,1),.95),toi=(520,(1,.72,.45),150,260,(.42,.52,1),(.09,.1,.24,1),.8),
 ho=(1900,(1,.95,.84),480,500,(1,.95,.85),(.42,.52,.55,1),1.0),cho=(1500,(1,.82,.58),360,500,(1,.75,.45),(.4,.34,.34,1),.95))[CANH]
area((-6,-8,9),(6,9,-6.5),2.2,D[0],D[1]);area((7.5,-8,4.5),(-7,8.5,-2),5,D[2],(.66,.78,1))
area((0,5.4,5.6),(0,-5,-3),3.6,D[3],D[4]) # ánh ngoài trời lọt vào từ phía sau
if CANH=='toi':area((-3.35,-.6,4.3),(1.2,-.2,-1),1.0,95,(1,.62,.28)) # đèn lồng hắt lên mặt Mai
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=D[5];wd.node_tree.nodes['Background'].inputs[1].default_value=D[6]
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
tgt=bpy.data.objects.new('t',None);sc.collection.objects.link(tgt);co.location=(.25,-13.5,3.75);tgt.location=(.1,0,2.4);cam.lens=45
tk=co.constraints.new('TRACK_TO');tk.target=tgt;tk.track_axis='TRACK_NEGATIVE_Z';tk.up_axis='UP_Y'
cam.dof.use_dof=True;cam.dof.focus_distance=13;cam.dof.aperture_fstop=.42
r=sc.render;r.engine='CYCLES';c=sc.cycles;c.samples=SPP;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.max_bounces=6;c.diffuse_bounces=4;c.transmission_bounces=4;c.sample_clamp_indirect=4;c.device='CPU'
r.use_persistent_data=True # giữ sẵn cảnh giữa các lần vẽ mảnh, đỡ dựng lại
r.resolution_x=W;r.resolution_y=Hh;r.image_settings.file_format='PNG';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.45
bpy.ops.render.render(write_still=True)
# ---------- vẽ từng mảnh, chỉ trong khung của nó ----------
from bpy_extras.object_utils import world_to_camera_view
bpy.context.view_layer.update();KHUNG={}
for t,(hien,giau,do) in NHOM.items():
    P=[world_to_camera_view(sc,co,o.matrix_world@mathutils.Vector(v)) for o in do for v in o.bound_box]
    k=.016;x0,x1=min(p.x for p in P)-k,max(p.x for p in P)+k;z0,z1=min(p.y for p in P)-k*1.7,max(p.y for p in P)+k*1.7
    KHUNG[t]=[round(v,4) for v in(max(0,x0),max(0,1-z1),min(1,x1),min(1,1-z0))]
    if CHI_NEN:continue
    for o in hien:o.hide_render=False
    for o in giau:o.hide_render=True
    r.use_border=True;r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=max(0,x0),min(1,x1),max(0,z0),min(1,z1);r.filepath=f'{RA}/{CANH}-{t}.png'
    bpy.ops.render.render(write_still=True)
    for o in giau:o.hide_render=False
    for o in hien:o.hide_render=True
json.dump(KHUNG,open(f'{RA}/{CANH}.json','w'))
