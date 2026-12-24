# Dựng cảnh giấy bằng Blender. Cài: python3.13 -m pip install bpy
# Chạy: python3.13 lang-giay.py RỘNG CAO SỐ_MẪU /đường/dẫn/tuyệt/đối/ra.png CHẾ_ĐỘ
#   wide: cả cảnh, ngang      tall: cả cảnh, cho điện thoại
#   dan:  dàn mèo đứng cạnh nhau, nền trong suốt, hợp khung 2000 760. Thêm chữ cam, trang, tamthe, con ở sau để xuất riêng một con; thêm dau để lấy khung nửa người như cat, thêm nham để nhắm mắt
#   bg:   cảnh mờ, không mèo  cat:  riêng mèo, nền trong suốt
#   pho, xe, cap, tui, tim, mat, mu, may, dat, me, nha, cup, bao, can, tien, binh, vali, lang, bang, phieu: riêng từng vật, nền trong suốt, cùng đèn với cat, nên xuất khung vuông
# Nhân vật trong app là mèo, không vẽ người. Mèo dựng bằng meo().
# Nét mặt mèo: thêm chữ thứ sáu sau cat: thuong, cuoi, nghieng, nham, xuong, gio. Thân, đèn và khung giữ y nguyên.
# Lớp động cho trang chính: wide lop, tall lop. OUT là thư mục có sẵn, xuất nhiều ảnh cùng máy quay và đèn, rồi ghép bằng ghep-lop.py.
# Vật mới: thêm một hàm vào VAT, vẽ quanh gốc (0,0) trong khoảng -1.9 tới 1.9.
# Thử nhanh: 640 344 16. Bản nét: 1600 860 40, mất vài phút trên máy 2 nhân.
# Vật mới: ghép từ sheet(), ell(), bez(), ribbon(); xem house() và lantern() làm mẫu.
import bpy,math,random,sys,mathutils
W,Hh,SPP,OUT,MODE=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],(sys.argv[5] if len(sys.argv)>5 else 'wide')
NET=sys.argv[6] if len(sys.argv)>6 else 'thuong'
DAU_='dau' in sys.argv[7:];NHAM='nham' in sys.argv[7:] # dan cam dau nham: khung nửa người như cat, mắt nhắm
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def lin(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
mats={}
# Hình chủ đề: giấy trắng tự sáng nhẹ để ra trắng ấm, không ngả xám vì đèn xanh
VAT_LE=MODE not in('wide','tall','bg','cat','card','btn','dan');TRANG={'#F8EBCF','#FFFFFF','#FBF5E6','#F3E6C8','#F6E3BC'}
def mat(h,tr=.18,bump=.62):
    k=(h,tr,bump)
    if k in mats:return mats[k]
    m=bpy.data.materials.new('p'+h);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
    N=lambda t:n.new(t)
    out=N('ShaderNodeOutputMaterial');mx=N('ShaderNodeMixShader');mx.inputs[0].default_value=tr
    d=N('ShaderNodeBsdfPrincipled');d.inputs['Roughness'].default_value=.86;d.inputs['Specular IOR Level'].default_value=.22
    t=N('ShaderNodeBsdfTranslucent');tc=N('ShaderNodeTexCoord');oi=N('ShaderNodeObjectInfo')
    add=N('ShaderNodeVectorMath');add.operation='ADD';l.new(tc.outputs['Object'],add.inputs[0]);cm=N('ShaderNodeCombineXYZ');ml=N('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=37;l.new(oi.outputs['Random'],ml.inputs[0]);l.new(ml.outputs[0],cm.inputs[0]);l.new(ml.outputs[0],cm.inputs[1]);l.new(cm.outputs[0],add.inputs[1])
    def noise(s,det,sc3=None):
        q=N('ShaderNodeTexNoise');q.inputs['Scale'].default_value=s;q.inputs['Detail'].default_value=det
        if sc3:
            mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=sc3;mp.inputs['Rotation'].default_value=(0,.5,.6);l.new(add.outputs[0],mp.inputs[0]);l.new(mp.outputs[0],q.inputs['Vector'])
        else:l.new(add.outputs[0],q.inputs['Vector'])
        return q
    fine=noise(42,5);fib=noise(16,3,(1,1,9));big=noise(1.6,3)
    # màu loang nhẹ + sợi giấy
    hsv=N('ShaderNodeHueSaturation');hsv.inputs['Color'].default_value=lin(h)
    mr=N('ShaderNodeMapRange');mr.inputs[1].default_value=.3;mr.inputs[2].default_value=.7;mr.inputs[3].default_value=.82;mr.inputs[4].default_value=1.16
    av=N('ShaderNodeMath');av.operation='ADD';h1=N('ShaderNodeMath');h1.operation='MULTIPLY';h1.inputs[1].default_value=.5;h2=N('ShaderNodeMath');h2.operation='MULTIPLY';h2.inputs[1].default_value=.5
    l.new(fine.outputs[0],h1.inputs[0]);l.new(big.outputs[0],h2.inputs[0]);l.new(h1.outputs[0],av.inputs[0]);l.new(h2.outputs[0],av.inputs[1]);l.new(av.outputs[0],mr.inputs[0]);l.new(mr.outputs[0],hsv.inputs['Value'])
    # mép cắt lộ lõi giấy sáng
    ge=N('ShaderNodeNewGeometry');sp=N('ShaderNodeSeparateXYZ');tn=N('ShaderNodeVectorTransform');tn.vector_type='NORMAL';tn.convert_from='WORLD';tn.convert_to='OBJECT';l.new(ge.outputs['True Normal'],tn.inputs[0]);l.new(tn.outputs[0],sp.inputs[0]);ab=N('ShaderNodeMath');ab.operation='ABSOLUTE';l.new(sp.outputs[2],ab.inputs[0]);lt=N('ShaderNodeMath');lt.operation='LESS_THAN';lt.inputs[1].default_value=.5;l.new(ab.outputs[0],lt.inputs[0])
    ed=N('ShaderNodeMixRGB');c=lin(h);ed.inputs[2].default_value=tuple(c[i]*.45+.5*.62 for i in range(3))+(1,);l.new(lt.outputs[0],ed.inputs[0]);l.new(hsv.outputs[0],ed.inputs[1])
    if VAT_LE and h in TRANG:ed.inputs[2].default_value=lin('#EBD9B4');hsv.inputs['Color'].default_value=lin('#FFF4DC');d.inputs['Emission Color'].default_value=lin('#FFD890');d.inputs['Emission Strength'].default_value=.52
    if VAT_LE and h=='#F0CE86':d.inputs['Emission Color'].default_value=lin('#F0B84A');d.inputs['Emission Strength'].default_value=.3
    l.new(ed.outputs[0],d.inputs['Base Color']);l.new(ed.outputs[0],t.inputs['Color'])
    b=N('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.02;a2=N('ShaderNodeMath');a2.operation='ADD';l.new(fine.outputs[0],a2.inputs[0]);l.new(fib.outputs[0],a2.inputs[1]);l.new(a2.outputs[0],b.inputs['Height']);l.new(b.outputs[0],d.inputs['Normal'])
    l.new(d.outputs[0],mx.inputs[1]);l.new(t.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],out.inputs[0]);mats[k]=m;return m
def emi(h,s):
    m=bpy.data.materials.new('e');m.use_nodes=True;n=m.node_tree.nodes;n.clear();o=n.new('ShaderNodeOutputMaterial');e=n.new('ShaderNodeEmission');e.inputs[0].default_value=lin(h);e.inputs[1].default_value=s;m.node_tree.links.new(e.outputs[0],o.inputs[0]);return m
def sheet(loops,y,col,t=.022,tilt=(0,0,0),loc=(0,0),scale=1,jit=.006,tr=.18,parent=None):
    """tấm giấy đứng: loops là danh sách đường kín (x,z)"""
    cu=bpy.data.curves.new('s','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=t/2;cu.bevel_depth=.0025;cu.bevel_resolution=0
    for L in loops:
        if VAT_LE:L=[p for i,p in enumerate(L) if math.dist(p,L[i-1])>.006]
        s=cu.splines.new('POLY');s.points.add(len(L)-1);s.use_cyclic_u=True
        for i,(x,z) in enumerate(L): s.points[i].co=(x+random.uniform(-jit,jit),z+random.uniform(-jit,jit),0,1)
    o=bpy.data.objects.new('s',cu);sc.collection.objects.link(o);cu.materials.append(mat(col,tr))
    o.rotation_euler=(math.pi/2+tilt[0],tilt[1],tilt[2]);o.location=(loc[0],y,loc[1]);o.scale=(scale,)*3
    if parent:o.parent=parent
    return o
def bez(*segs,n=14):
    """[(p0),(c1,c2,p)...] nối liền"""
    P=[segs[0]];a=segs[0]
    for s in segs[1:]:
        if len(s)==2 and not isinstance(s[0],tuple):P.append(s);a=s;continue
        c1,c2,b=s if len(s)==3 else (s[0],s[0],s[1])
        for i in range(1,n+1):
            u=i/n;v=1-u;P.append(tuple(v**3*a[k]+3*v*v*u*c1[k]+3*v*u*u*c2[k]+u**3*b[k] for k in (0,1)))
        a=b
    return P
def ell(cx,cz,rx,rz,n=48,a0=0,a1=2*math.pi):return [(cx+rx*math.cos(a0+(a1-a0)*i/n),cz+rz*math.sin(a0+(a1-a0)*i/n)) for i in range(n if a1-a0>6 else n+1)]
def ribbon(pts,w):
    A=[];B=[]
    for i,(x,z) in enumerate(pts):
        p=pts[max(0,i-1)];q=pts[min(len(pts)-1,i+1)];dx,dz=q[0]-p[0],q[1]-p[1];L=math.hypot(dx,dz) or 1;k=w(i/(len(pts)-1)) if callable(w) else w
        A.append((x-dz/L*k,z+dx/L*k));B.append((x+dz/L*k,z-dx/L*k))
    return A+B[::-1]
def area(loc,rot,size,e,col):
    a=bpy.data.lights.new('a','AREA');a.size=size;a.energy=e;a.color=col;o=bpy.data.objects.new('a',a);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=mathutils.Vector(rot).to_track_quat('-Z','Y').to_euler()
if MODE in('card','btn'):
    def rr(w,h,j=.03):
        P=[];q=60
        for (a,b),(c,d) in [((-w,-h),(w,-h)),((w,-h),(w,h)),((w,h),(-w,h)),((-w,h),(-w,-h))]:P+=[(a+(c-a)*i/q,b+(d-b)*i/q) for i in range(q)]
        return P
    if MODE=='card':
        sheet([rr(2.02,1.62)],.12,'#C9402E',t=.03,tilt=(0,.028,0),jit=.004);sheet([rr(2.0,1.6),ell(-1.7,1.36,.06,.06,20),ell(1.7,1.36,.06,.06,20)],0,'#F8EBCF',t=.035,tilt=(0,-.012,0),jit=.005,tr=.05)
        for q in(-1.7,1.7):sheet([ell(0,0,.11,.11,30),ell(0,0,.06,.06,20)],-.03,'#E9B24A',loc=(q,1.36),jit=.001)
        w,h=4.6,3.8
    else:
        sheet([rr(1.7,.3)],.05,'#8E261C',t=.03,tilt=(0,.012,0));sheet([rr(1.68,.28)],-.02,'#C9402E',t=.03,tilt=(0,-.006,0));w,h=3.7,.86
    area((-5,-7,7),(5,7,-7),1.2,620,(1,.95,.86));area((5,-8,1),(-5,8,-1),6,90,(.75,.86,1))
    wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(.8,.85,1,1);wd.node_tree.nodes['Background'].inputs[1].default_value=.35
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=max(w,h);co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;co.location=(0,-9,0);co.rotation_euler=(math.pi/2,0,0)
    r=sc.render;r.engine='CYCLES';r.film_transparent=True;c=sc.cycles;c.samples=SPP;c.use_denoising=False;r.resolution_x=W;r.resolution_y=Hh;r.filepath=OUT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';sc.view_settings.view_transform='Standard'
    bpy.ops.render.render(write_still=True);sys.exit()
# ---------- nền phát sáng và các khung trời ----------
bpy.ops.mesh.primitive_plane_add(size=26,location=(0,9.4,3.5),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(emi('#FFD692',2.6))
CX=-1.5
def ring(y,rx,rz,col,k,ph,amp):
    hole=[]
    for i in range(220):
        a=i/220*2*math.pi;r=1+amp*abs(math.sin(a*k/2+ph))-amp*.5;hole.append((CX+rx*r*math.cos(a),3.7+rz*r*math.sin(a)))
    sheet([[(-13,-4),(13,-4),(13,12),(-13,12)],hole],y,col,t=.03,tr=.3)
ring(8.7,2.05,2.05,'#FFE9B5',2,0,0);ring(8.1,2.9,2.75,'#F8C978',14,.4,.07);ring(7.4,4.1,3.55,'#EE9F5B',16,1,.075);ring(6.6,5.5,4.4,'#5FA39A',18,.2,.075);ring(5.7,7.1,5.3,'#2F7880',20,.9,.07)
# ---------- mây ----------
def cloud(x,z,s,y,col='#FBF1DC'):
    for j,(dx,dz,k,dy) in enumerate([(0,0,1,0),(.18,-.05,.72,-.16)]):
        P=[(-1.3,0)]
        for cx,cz,r,a0,a1 in[(-.95,.12,.34,math.pi*1.05,math.pi*.35),(-.35,.36,.46,math.pi*.95,math.pi*.2),(.4,.3,.42,math.pi*.85,math.pi*.05),(1.0,.1,.32,math.pi*.7,-math.pi*.25)]:P+=[(cx+r*math.cos(a0+(a1-a0)*i/14),cz+r*math.sin(a0+(a1-a0)*i/14)) for i in range(15)]
        P+=[(1.2,0)];sheet([P],y+dy,col if j==0 else '#FFFFFF',loc=(x+dx*s,z+dz*s),scale=s*k,tilt=(0,0,random.uniform(-.1,.1)))
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=.007;p=c.splines.new('POLY');p.points.add(1);p.points[0].co=(x,y+.02,z+.3*s,1);p.points[1].co=(x,y+.02,11,1);o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);c.materials.append(mat('#F3E6C8'))
cloud(-5.0,5.7,.95,5.2);cloud(2.6,6.3,.8,5.4);cloud(5.6,5.6,1.0,4.9)
# ---------- đồi ----------
def hill(y,z0,a,k,ph,col):
    P=[(-13,-5)]+[(-13+i*.13,z0+a*math.sin((-13+i*.13)*k+ph)+a*.35*math.sin((-13+i*.13)*k*2.3+ph)) for i in range(201)]+[(13,-5)]
    return sheet([P],y,col,t=.03,tilt=(random.uniform(-.02,.02),0,0)),(lambda x:z0+a*math.sin(x*k+ph)+a*.35*math.sin(x*k*2.3+ph))
_,h1=hill(5.0,1.75,.42,.55,.6,'#E9B765');_,h2=hill(4.2,1.25,.34,.62,2.4,'#8DB07A');_,h3=hill(3.3,.78,.2,.7,.2,'#4F8F78');_,h4=hill(2.1,.32,.14,.8,1.7,'#2F6E63');
# đồi có nếp cắt cong
for (y,h,col,rows) in((4.17,h2,'#9DBE86',3),(3.27,h3,'#5F9F86',2)):
    for r in range(rows):
        for i in range(34):
            x=-9+i*.55+(r%2)*.27;z=h(x)-.24-r*.27
            sheet([ribbon(ell(0,0,.17,.12,10,0,math.pi),lambda u:.022*math.sin(math.pi*u)+.004)],y,col,loc=(x,z),t=.02,tilt=(-.25,0,0),jit=.002)
# ---------- cây ----------
def tree(x,y,z,s,c1,c2):
    sheet([[(-.07,-.4),(.07,-.4),(.045,.9),(-.045,.9)]],y,'#6B4436',loc=(x,z),scale=s)
    for j in range(3):
        P=[];n=9;R=[.72,.55,.36][j]
        for i in range(180):
            a=i/180*2*math.pi;r=R*(1+.09*abs(math.sin(a*n/2+j)));P.append((r*math.cos(a),1.35+r*1.12*math.sin(a)))
        sheet([P],y-.08-.09*j,[c1,c2,c1][j],loc=(x+[-.02,.05,-.03][j]*s,z+[0,.02,.06][j]*s),scale=s,tilt=(random.uniform(-.08,.08),0,random.uniform(-.12,.12)))
tree(-6.1,3.8,1.2,1.25,'#3F8069','#5FA585');tree(-5.0,3.5,.85,.95,'#D98944','#F0B25E');tree(1.5,3.9,1.2,.9,'#3F8069','#5FA585');tree(6.4,3.4,.8,1.25,'#3F8069','#5FA585');tree(5.3,3.7,1.0,.9,'#D98944','#F0B25E')
def palm(x,y,z,h,s=1):
    sheet([ribbon([(0.22*math.sin(u*1.3),u*h) for u in [i/14 for i in range(15)]],lambda u:.085*(1-u*.45))],y,'#7A5140',loc=(x,z))
    tx,tz=x+.22*math.sin(1.3),z+h
    for i in range(9):
        a=math.radians(-28+i*29.5);L=1.35*s;P=[(math.cos(a)*L*u,math.sin(a)*L*u*.75-(.75*u*u)*L*.55) for u in [j/22 for j in range(23)]]
        up=[];dn=[]
        for j,(px,pz) in enumerate(P):
            q=P[min(22,j+1)];p=P[max(0,j-1)];dx,dz=q[0]-p[0],q[1]-p[1];l=math.hypot(dx,dz);u=j/22;w=.21*s*math.sin(math.pi*min(1,u*.92+.08))**.7*(1 if j%2 else .35);up.append((px-dz/l*w-dx/l*w*.0,pz+dx/l*w));dn.append((px+dz/l*w+dx/l*w*.5,pz-dx/l*w))
        sheet([up+dn[::-1]],y-.05-.035*(i%3),['#3F8069','#5FA585','#2F6E63'][i%3],loc=(tx,tz),tilt=(random.uniform(-.3,.3),0,random.uniform(-.35,.35)),jit=.003)
palm(-3.55,3.15,.75,2.75,1.0);palm(3.6,3.0,.65,3.0,1.05)
# ---------- nhà gấp ----------
def house(x,y,z,s,ang,wall='#F6E3BC',roof=('#B93A2A','#CF4F36','#A93226','#D9603F')):
    e=bpy.data.objects.new('h',None);sc.collection.objects.link(e);e.location=(x,y,z);e.rotation_euler=(0,0,ang);e.scale=(s,)*3
    w,hh,d=1.05,.95,.8
    def rect(a,b,c,dd):return [(a,b),(c,b),(c,dd),(a,dd)]
    wins=[]
    for cx in(-.66,.66):
        for i in(0,1):
            for j in(0,1):wins.append(rect(cx-.21+i*.22,.36+j*.2,cx-.02+i*.22,.53+j*.2))
    sheet([rect(-w,-.3,w,hh)]+wins+[rect(-.2,0,.2,.68)],-d,wall,parent=e,jit=.003)
    sheet([rect(-w,-.3,w,hh)],d-.35,'#F3B45C',parent=e)
    for q in(-1,1):
        o=sheet([rect(-d,-.3,d,hh)],0,wall,parent=e);o.location=(q*w,0,0);o.rotation_euler=(math.pi/2,0,math.pi/2)
    sheet([rect(-.2,0,-.02,.68)],-d-.09,'#8A4A38',parent=e,tilt=(0,0,-.0));o=sheet([rect(0,0,.18,.68)],-d-.02,'#8A4A38',parent=e);o.location=(.2,-d-.02,0);o.rotation_euler=(math.pi/2,0,math.pi+.9)
    # bậc thềm, cột
    for q in(-.98,-.36,.36,.98):sheet([rect(-.03,-.3,.03,hh)],-d-.12,'#8A4A38',parent=e,loc=(q,0))
    # mái: các dải ngói lượn sóng xếp chồng
    rise,run=.82,1.12;sl=math.atan2(rise,run);LN=math.hypot(rise,run);R=6
    for side in(-1,1):
        for r in range(R):
            u=r/R;half=1.42-.42*u;n=15;P=[];st=2*half/n
            for i in range(n):P+=[(-half+st*(i+.5)-st*.5*math.cos(math.pi*k/7),-.1*math.sin(math.pi*k/7)) for k in range(8)]
            P+=[(half-.05,LN/R*1.45),(-half+.05,LN/R*1.45)]
            o=sheet([P],0,roof[(r+(side>0))%4],parent=e,jit=.003,t=.024)
            yy=side*run*(1-u);zz=hh-.02+rise*u;o.location=(0,yy+side*.03,zz+.035);o.rotation_euler=((math.pi/2-(math.pi/2-sl)-.07) if side<0 else (math.pi-(math.pi/2-(math.pi/2-sl)-.07)),0,0)
            if side>0:o.rotation_euler=(-(math.pi/2-(math.pi/2-sl)-.07),math.pi,math.pi) if False else (math.pi-sl+.07,0,0)
    o=sheet([rect(-1.02,-.06,1.02,.08)],-.02,'#7E2620',parent=e,loc=(0,hh+rise),t=.12)
    li=bpy.data.lights.new('l','POINT');li.energy=60*s*s;li.color=(1,.66,.3);li.shadow_soft_size=.12;lo=bpy.data.objects.new('l',li);sc.collection.objects.link(lo);lo.parent=e;lo.location=(0,0,.5)
house(-4.35,2.75,.78,1.0,.22);house(1.75,2.65,.72,.95,-.2)
# ---------- đèn lồng xếp nếp ----------
def lantern(x,y,z,r,col='#D8402C'):
    n=112;m=28;V=[];F=[]
    for j in range(m+1):
        t=j/m*math.pi
        t=.42+(math.pi-.84)*j/m
        for i in range(n):
            a=i/n*2*math.pi;q=r*math.sin(t)*(1+.05*math.cos(a*14));V.append((q*math.cos(a),q*math.sin(a),r*.86*math.cos(t)))
    for j in range(m):
        for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    me=bpy.data.meshes.new('n');me.from_pydata(V,[],F);o=bpy.data.objects.new('n',me);sc.collection.objects.link(o);o.location=(x,y,z);me.materials.append(mat(col,.5,.25))
    for q in(-1,1):
        bpy.ops.mesh.primitive_cylinder_add(radius=r*.45,depth=r*.17,location=(x,y,z+q*r*.82));bpy.context.object.data.materials.append(mat('#E9B24A'))
    for k in range(9):
        a=k/9*2*math.pi;c=sheet([[(-.012,0),(.012,0),(.014,-r*.85),(-.014,-r*.85)]],y+r*.22*math.sin(a),'#E9B24A',loc=(x+r*.22*math.cos(a),z-r*.88),tilt=(random.uniform(-.1,.1),random.uniform(-.06,.06),a),t=.008,jit=.002)
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=.009;p=c.splines.new('POLY');p.points.add(1);p.points[0].co=(x,y,z+r*.8,1);p.points[1].co=(x,y,12,1);oo=bpy.data.objects.new('t',c);sc.collection.objects.link(oo);c.materials.append(mat('#F3E6C8'))
    li=bpy.data.lights.new('l','POINT');li.energy=62*r*r;li.color=(1,.62,.26);li.shadow_soft_size=r*.3;lo=bpy.data.objects.new('l',li);sc.collection.objects.link(lo);lo.location=(x,y,z)
_t=set(bpy.data.objects.keys());lantern(.62,1.15,4.35,.5,'#CF2F20');lantern(-5.7,1.5,4.3,.42,'#E8793A');lantern(1.75,2.0,5.35,.33,'#E8793A');DEN=[o for o in bpy.data.objects if o.name not in _t and o.type!='LIGHT']
_before=set(o.name for o in bpy.data.objects)
# ---------- mèo ----------
K='#2C2A39';cx,cy,cz=CX,.55,.18;S=1.0
tail=[(.35,.18),(.95,.1),(1.35,.35),(1.42,.85),(1.3,1.25),(1.45,1.6),(1.72,1.66)]
def cr(p,n=10):
    o=[]
    for i in range(len(p)-1):
        a=p[max(0,i-1)];b=p[i];c=p[i+1];d=p[min(len(p)-1,i+2)]
        for k in range(n):
            t=k/n;o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return o+[p[-1]]
MAT,MIENG,DUOI,TAI,DAU=[],[],[],[],[]
def meo(dx=0,dz=0,dy=0,s=1,mau={},huong=1,dai=1):
    """mèo ngồi: dời, phóng, đổi màu theo bảng mau, hướng đuôi và độ dài đuôi"""
    def C(l,y,col,**k):return sheet(l,cy+dy+y*s,mau.get(col,col),loc=(cx+dx,cz+dz),scale=s,jit=k.pop('jit',.004),**k)
    T=[(x*huong*(dai if x>.4 else 1),z) for x,z in tail]
    DUOI.append(C([ribbon(cr(T),lambda u:.155*(1-.25*u)*(1 if u<.97 else .75))],.16,K,tilt=(0,0,-.12*huong)))
    for i in range(5):
        q=cr(T)[22+i*7];DUOI.append(C([ell(q[0],q[1],.1,.018,12)],.1,'#3B3848',jit=.001))
    C([bez((-.78,0),((-.98,.55),(-.72,1.3),(-.42,1.62)),((-.15,1.75),(.15,1.75),(.42,1.62)),((.72,1.3),(.98,.55),(.78,0)))],0,K,t=.03)
    # đùi, chân trước
    for q in(-1,1):
        C([bez((q*.2,0),((q*.2,.5),(q*.4,.78),(q*.66,.68)),((q*.96,.55),(q*.95,.12),(q*.84,-.02)))],-.07,'#2B2937',tilt=(0,0,q*.1))
        C([bez((q*.03,-.03),((q*.05,.5),(q*.1,.85),(q*.2,1.1)),((q*.36,.8),(q*.38,.3),(q*.36,-.03)))],-.14,K,tilt=(0,0,q*.06))
        C([ell(q*.2,-.0,.2,.1,24)],-.2,'#2F2D3C')
        for d in(-.07,.0,.07):C([ribbon([(q*.2+d,-.05),(q*.2+d,.04)],.009)],-.225,'#6A6680',t=.01,jit=.001)
    # lông ngực xếp lớp
    for r in range(4):
        n=6-r;P=[];w=.36-.06*r;z=1.36-.2*r
        for i in range(n):P+=[(-w+2*w*(i)/n,z),(-w+2*w*(i+.5)/n,z-.2)]
        P+=[(w,z),(w*.9,z+.16),(-w*.9,z+.16)];C([P],-.19-.0*r+.022*r,['#3B3848','#34313F'][r%2],tilt=(-.12,0,0),jit=.004)
    # đầu
    _dau=set(bpy.data.objects.keys())
    hd=bez((-.86,2.02),((-.93,2.35),(-.95,2.75),(-.93,3.12)),(-.36,2.68),((-.15,2.75),(.15,2.75),(.36,2.68)),(.93,3.12),((.95,2.75),(.93,2.35),(.86,2.02)),((.74,1.42),(-.74,1.42),(-.86,2.02)))
    DAU.append(C([hd],-.3,K,t=.034))
    for q in(-1,1):
        TAI.append((q,C([[(q*.8,2.48),(q*.83,2.93),(q*.48,2.62)]],-.335,'#E07F78',jit=.004)))
        for d in range(3):TAI.append((q,C([[(q*(.79-.09*d),2.44+.03*d),(q*(.76-.09*d),2.72-.03*d),(q*(.70-.09*d),2.47+.03*d)]],-.36,'#3B3848',t=.012)))
        C([ell(q*.4,2.12,.285,.295,40)],-.345,'#3B3848');mat_=[C([ell(q*.4,2.12,.25,.26,40)],-.385,'#FFC93C'),C([ell(q*.4,2.12,.18,.2,40)],-.41,'#FFDB6E')]
        mat_+=[C([ell(q*.385,2.12,.075,.2,30)],-.445,'#15141B'),C([ell(q*.385+.045,2.215,.042,.045,16)],-.47,'#FFFFFF',jit=.001)];MAT.append(mat_)
        for k in range(3):
            a=math.radians([14,2,-10][k]);C([ribbon([(q*(.5+.62*u*math.cos(a)),1.86+.03*(1-k)+.62*u*math.sin(a)-.06*u*u) for u in [i/8 for i in range(9)]],lambda u:.011*(1-u)+.002)],-.46-.02*k,'#F7EEDC',t=.008,jit=.0005,tilt=(0,0,q*.2))
        # má
        C([[(q*.86,2.0),(q*.98,1.9),(q*.83,1.86),(q*.92,1.74),(q*.74,1.74),(q*.7,1.98)]],-.27,'#2B2937')
    C([ell(0,1.82,.27,.17,30)],-.35,'#34313F');C([[(-.085,1.95),(.085,1.95),(.03,1.87),(0,1.85),(-.03,1.87)]],-.39,'#E8827B')
    for q in(-1,1):MIENG.append(C([ribbon([(0,1.85),(q*.03,1.77),(q*.1,1.75),(q*.16,1.79)],.012)],-.385,'#E8827B',t=.01,jit=.001))
    for d in(-.15,0,.15):C([[(d*1.1-.03,2.66-abs(d)*.1),(d*1.1+.03,2.66-abs(d)*.1),(d*.8,2.4)]],-.335,'#4A4660',t=.014,jit=.002)
    dau=[o for o in bpy.data.objects if o.name not in _dau]
    # khăn đỏ
    C([bez((-.5,1.5),((-.2,1.32),(.2,1.32),(.5,1.5)),(.46,1.64),((.2,1.48),(-.2,1.48),(-.46,1.64)))],-.25,'#C9402E');C([ell(0,1.36,.1,.1,24)],-.32,'#F0B840');C([ribbon([(-.05,1.33),(.05,1.33)],.01)],-.345,'#7E4A1E',t=.01,jit=0)
    return C,dau
_ve,_dau=meo()
def net_mat(net,C=_ve,mi='#FFC93C',thu=0):
    """Đổi nét mặt. Mảnh cũ chỉ ẩn đi, mảnh mới dựng sau cùng, nên vân giấy và mép cắt chỗ khác không đổi."""
    moi=[]
    if net in('cuoi','gio'):
        for o in MAT[0]+MAT[1]+MIENG:o.hide_render=True;o.name='an-'+o.name
        for q in(-1,1):
            P=[(q*.4+.215*math.cos(a),2.0+.235*math.sin(a)) for a in [math.radians(8+164*i/22) for i in range(23)]]
            moi.append(C([ribbon(P,lambda u:.05*math.sin(math.pi*(.12+.76*u))+.008)],-.40,'#FFC93C',t=.03,jit=.002))
        # miệng há: nửa hình tròn, môi trên là hai đường cong đối xứng nằm trước
        moi.append(C([[(-.15,1.775),(0,1.8),(.15,1.775)]+[(.15*math.cos(a),1.775-.15*math.sin(a)) for a in [math.pi*k/16 for k in range(1,16)]]],-.40,'#8E261C',jit=.001))
        moi.append(C([ell(0,1.665,.075,.035,20)],-.42,'#E8827B',jit=.001))
        for q in(-1,1):moi.append(C([ribbon([(q*(.1-.1*math.cos(a)),1.835-.065*math.sin(a)) for a in [math.pi*k/12 for k in range(13)]],.014)],-.445,'#E8827B',t=.01,jit=.0005))
    if net=='nham':
        # mí khép: đường cong võng xuống, khác mắt cười cong lên
        for o in MAT[thu]+MAT[thu+1]:o.hide_render=True;o.name='an-'+o.name
        for q in(-1,1):
            P=[(q*.4+.215*math.cos(a),2.17-.13*math.sin(a)) for a in [math.radians(6+168*i/22) for i in range(23)]]
            moi.append(C([ribbon(P,lambda u:.03*math.sin(math.pi*(.12+.76*u))+.008)],-.40,mi,t=.03,jit=.002))
    if net=='xuong':
        # nhìn xuống ô gõ: đồng tử to và hạ sát mép dưới của mắt
        for m,q in zip(MAT,(-1,1)):
            for o in m[1:]:o.hide_render=True;o.name='an-'+o.name
            moi+=[C([ell(q*.4,2.05,.18,.17,40)],-.41,'#FFDB6E'),C([ell(q*.375,2.01,.125,.145,30)],-.445,'#15141B'),C([ell(q*.375+.05,2.07,.042,.044,16)],-.47,'#FFFFFF',jit=.001)]
    if net=='gio':
        # hai chân giơ hai bên má, lòng bàn chân quay ra trước
        # ria dài sẽ lòi ra ngoài cánh tay, nên thay bằng ria ngắn nằm gọn phía trong
        for o in _dau:
            if o.data.materials and o.data.materials[0].name.startswith('p#F7EEDC'):o.hide_render=True;o.name='an-'+o.name
        for q in(-1,1):
            for k in range(3):
                a=math.radians([14,2,-10][k]);moi.append(C([ribbon([(q*(.5+.24*u*math.cos(a)),1.86+.03*(1-k)+.24*u*math.sin(a)) for u in [i/8 for i in range(9)]],lambda u:.011*(1-.7*u)+.002)],-.46-.02*k,'#F7EEDC',t=.008,jit=.0005))
        for q in(-1,1):
            A=[(q*.6,.95),(q*.8,1.35),(q*.88,1.85),(q*.86,2.3)]
            moi.append(C([ribbon(cr(A),lambda u:.15-.02*u)],-.50,K,t=.034))
            moi.append(C([ell(q*.86,2.42,.205,.215,40)],-.53,'#34313F',t=.034))
            moi.append(C([ell(q*.86,2.35,.095,.075,24)],-.57,'#E07F78',jit=.002))
            for d,h in((-.115,2.45),(-.04,2.52),(.04,2.52),(.115,2.45)):moi.append(C([ell(q*.86+d,h,.034,.042,16)],-.57,'#E07F78',jit=.001))
    if net=='nghieng':
        # đồng tử to và tròn hơn, đầu nghiêng quanh cổ, hạ và dịch trái một chút để tai không chạm mép khung
        for m,q in zip(MAT,(-1,1)):
            for o in m[2:]:o.hide_render=True;o.name='an-'+o.name
            moi.append(C([ell(q*.385,2.12,.125,.19,30)],-.445,'#15141B'));moi.append(C([ell(q*.385+.05,2.205,.048,.05,16)],-.47,'#FFFFFF',jit=.001))
        g=mathutils.Vector((cx,0,cz+1.62));R=mathutils.Matrix.Translation(g-mathutils.Vector((.08,0,.1)))@mathutils.Matrix.Rotation(math.radians(8),4,'Y')@mathutils.Matrix.Translation(-g)
        bpy.context.view_layer.update()
        for o in _dau+moi:o.matrix_world=R@o.matrix_world
_cat=set(o.name for o in bpy.data.objects)-_before
# ---------- vật rời, mỗi vật một hình cho một chủ đề ----------
def O(l,y,col,**k):return sheet(l if isinstance(l[0],list) else [l],cy+y,col,loc=(cx,2.02),jit=k.pop('jit',.004),t=k.pop('t',.034),**k)
def arc(x,z,rx,rz,a,b,n=30):return ell(x,z,rx,rz,n,math.radians(a),math.radians(b))
def pho():
    R='#C9402E';D='#8E261C';G='#5FA585';N='#F8EBCF'
    # khói
    for x,h,y in((-.75,1.72,.5),(-.15,1.9,.56)):O(ribbon([(x+.13*math.sin(u*6.2),.75+(h-.75)*u) for u in [i/24 for i in range(25)]],lambda u:.075*math.sin(math.pi*min(1,u*.9+.08))+.008),y,'#F3E6C8',tilt=(0,0,.12))
    # lòng tô, nước dùng
    O(ell(0,.2,1.79,.56),.46,N,t=.04);O(ell(0,.2,1.66,.47),.42,D);O(ell(0,.2,1.56,.42),.36,'#E9A23B')
    # bánh phở cuộn
    for i,(x,z,r) in enumerate([(-.78,.24,.62),(.0,.34,.8),(.74,.24,.62),(-.3,.12,.55),(.42,.1,.55)]):
        for k in range(4):O(ribbon(arc(x,z,r-.14*k,(r-.14*k)*.66,-6,186),.056),.3-.05*i-.012*k,[N,'#E6CFA0'][k%2],t=.022)
    # thịt bò: ba lát tái, viền mỡ sáng, xếp gối nhau
    for n,(x,z,a) in enumerate([(-1.02,.36,.3),(-.62,.5,.12),(-.24,.4,-.1)]):
        P=[(x+.36*math.cos(q)*(1+.05*math.sin(5*q+n)),z+.25*math.sin(q)*(1+.07*math.cos(4*q+n))) for q in [i/40*2*math.pi for i in range(40)]]
        O(P,.05-n*.05,'#F0C6A6',tilt=(-.2,a,0));O([(x+(u-x)*.84,z+(v-z)*.8+.012) for u,v in P],.025-n*.05,['#B4604C','#A04A3A','#B4604C'][n],t=.02,tilt=(-.2,a,0))
    # rau thơm
    for x,z,a,s,c in((.42,.5,74,.8,'#3F8069'),(.66,.46,40,.74,G),(.24,.48,112,.62,G)):
        q=math.radians(a);O(ribbon([(x+s*u*math.cos(q),z+s*u*math.sin(q)) for u in [i/14 for i in range(15)]],lambda u:.17*math.sin(math.pi*min(1,u*.93+.06))**.8*(1+.12*math.sin(u*26))),.04-.03*s,c,tilt=(-.1,0,.25));O(ribbon([(x+s*.85*u*math.cos(q),z+s*.85*u*math.sin(q)) for u in(0,.5,1)],.012),-.03*s-.01,'#2F6E63',t=.012)
    # hành, ớt
    for x,z in((.02,.14),(.34,.34),(-.55,.1),(.5,.1),(.98,.24)):O([ell(x,z,.1,.075,20),ell(x,z,.05,.035,14)],-.12,G,t=.03,jit=.002)
    for x,z in((.72,.34),(-.2,.02)):O([ell(x,z,.115,.085,20),ell(x,z,.055,.036,14)],-.15,'#D8402C',t=.03,jit=.002)
    # đũa
    for d in(0,.17):O(ribbon([(.55+d,.3-d*.3),(1.62+d*1.2,1.78-d)],lambda u:.042+.022*u),.12-d*.4,'#6B4436',t=.05);O(ribbon([(1.47+d*1.17,1.573-d*.92),(1.62+d*1.2,1.78-d)],.068),.09-d*.4,'#E9B24A',t=.05)
    # thân tô, vành, hoa văn
    O([(-.72,-1.3),(.72,-1.3),(.62,-1.66),(-.62,-1.66)],-.2,D)
    O(arc(0,.2,1.72,.5,184,356,50)+bez((1.72,.2),((1.62,-.75),(1.15,-1.25),(.72,-1.42)),((.3,-1.5),(-.3,-1.5),(-.72,-1.42)),((-1.15,-1.25),(-1.62,-.75),(-1.72,.2)))[1:-1],-.3,R,t=.045)
    O(arc(0,.2,1.79,.56,184,356,50)+arc(0,.24,1.64,.42,354,186,50),-.36,N,t=.04)
    O(ribbon(arc(0,-.32,1.5,.47,196,344,40),.035),-.36,'#E9B24A',t=.02)
    for i in range(7):
        q=math.radians(206+i*21.3);x,z=1.36*math.cos(q),-.55+.47*math.sin(q);O([(x-.1,z),(x,z+.13),(x+.1,z),(x,z-.13)],-.37,N if i%2 else '#E9B24A',t=.024)
def xe():
    B='#3F8069';L='#5FA585';D='#235A52';K1='#2C2A39';N='#F8EBCF';Y='#E9B24A'
    W1,W2,WZ=-1.12,1.16,-1.08
    for x in(W1,W2):
        O([ell(x,WZ,.6,.6,50),ell(x,WZ,.36,.36,40)],.1,K1,t=.12);O(ell(x,WZ,.4,.4,40),.12,'#C8B78F');O([ell(x,WZ,.37,.37,40),ell(x,WZ,.28,.28,30)],.02,N,t=.03);O(ell(x,WZ,.13,.13,24),-.02,Y)
    # ống xả, chắn bùn trước, càng
    O(ribbon([(-.4,-1.2),(-1.0,-1.28),(-1.85,-1.16)],lambda u:.06+.05*u),-.06,'#B5A48A',t=.06)
    O(ribbon([(.86,.7),(1.16,WZ)],.07),-.03,'#B5A48A',t=.05)
    O(arc(W2,WZ+.03,.72,.72,12,172,30)+arc(W2,WZ+.1,.5,.45,172,12,20),-.12,B)
    # sàn để chân, yếm
    O(bez((-.5,-1.2),((0,-1.22),(.4,-1.24),(.72,-1.14)),((.86,-1.05),(.8,-.9),(.62,-.9)),((.3,-.94),(-.1,-.94),(-.5,-.9))),-.1,D,t=.08)
    O(bez((.42,-1.0),((.6,-.6),(.62,.2),(.5,.98)),(.86,1.04),((1.2,.5),(1.2,-.3),(.86,-1.1))),-.2,B,t=.045);O(bez((.66,-.72),((.76,-.3),(.77,.2),(.7,.7)),(.84,.72),((1.02,.3),(1.0,-.3),(.84,-.8))),-.25,N,t=.024)
    # thân sau ôm bánh
    O(bez((-.28,-.98),((-.2,-.5),(-.22,-.1),(-.32,.16)),((-.8,.26),(-1.3,.24),(-1.62,.1)),((-1.95,-.15),(-2.0,-.5),(-1.92,-.86)))+arc(W1,WZ,.66,.66,160,14,24),-.14,B,t=.045)
    O(bez((-.5,-.62),((-.5,-.2),(-.8,-.04),(-1.12,-.06)),((-1.5,-.08),(-1.76,-.3),(-1.72,-.56)),((-1.45,-.28),(-.95,-.26),(-.5,-.62))),-.2,L);O(ribbon([(-.42,.0),(-1.0,.09),(-1.62,-.04)],.025),-.2,Y,t=.018)
    O(ell(-1.9,-.28,.1,.15,20),-.2,'#D8402C')
    # yên
    O(bez((-.2,.2),((-.16,.42),(-.4,.48),(-.75,.42)),((-1.05,.4),(-1.2,.58),(-1.5,.56)),((-1.78,.52),(-1.8,.3),(-1.66,.14)),((-1.2,.24),(-.7,.26),(-.2,.2))),-.2,'#8A4A38',t=.06);O(ribbon([(-.34,.33),(-.8,.33),(-1.25,.4),(-1.62,.38)],.014),-.25,'#F0C6A6',t=.012)
    # đầu xe, đèn, tay lái, gương
    O(ribbon([(.62,1.22),(.4,1.78)],.036),0,K1);O(ell(.36,1.8,.19,.14,24),-.03,K1);O(ell(.36,1.8,.14,.095,24),-.07,'#BFE0D8',t=.02)
    O(ribbon([(.75,1.2),(.42,1.26),(.1,1.2)],.055),-.12,K1,t=.06)
    O(bez((.46,.98),((.46,1.3),(.7,1.46),(.96,1.42)),((1.2,1.38),(1.26,1.0),(1.1,.92)),((.9,.86),(.6,.86),(.46,.98))),-.26,B,t=.05);O(ell(1.1,1.16,.17,.21,30),-.31,N);O(ell(1.11,1.16,.12,.155,30),-.35,'#FFC93C')
def kin(*ps):
    """nối các đoạn thành một đường kín, bỏ điểm trùng (điểm trùng làm mép giấy lòi sợi)"""
    P=[]
    for p in ps:
        for q in p:
            if not P or math.dist(P[-1],q)>.012:P.append(q)
    while math.dist(P[0],P[-1])<=.012:P.pop()
    return P
def hop(x0,z0,x1,z1,r=.1,n=6):return kin(arc(x1-r,z1-r,r,r,0,90,n),arc(x0+r,z1-r,r,r,90,180,n),arc(x0+r,z0+r,r,r,180,270,n),arc(x1-r,z0+r,r,r,270,360,n))
def tay(x0,z0,x1,z1,r=.1,n=0):
    """như hop nhưng cắt tay: góc lệch, bốn góc tròn khác nhau, cạnh hơi gợn"""
    k=min(.045,.07*min(x1-x0,z1-z0));u=random.uniform;G=[(x+u(-k,k),z+u(-k,k)) for x,z in((x1,z1),(x0,z1),(x0,z0),(x1,z0))];P=[]
    for i,(x,z) in enumerate(G):
        p,q=G[i-1],G[(i+1)%4];R=r*u(.55,1.5);A,B=[(x+(a-x)/math.dist((x,z),(a,b))*R,z+(b-z)/math.dist((x,z),(a,b))*R) for a,b in(p,q)]
        for t in(0,.3,.65,1):P.append(tuple((1-t)**2*A[j]+2*t*(1-t)*(x,z)[j]+t*t*B[j] for j in(0,1)))
        L=math.dist(B,q);m=int(L/.45)
        for e in range(1,m):P.append(tuple(B[j]+(q[j]-B[j])*e/m*(1-R/L)+u(-k,k)*.38 for j in(0,1)))
    return kin(P)
def cap():
    hop=tay
    L='#B4604C';D='#7A3D2C';K='#5A3426';Y='#E9B24A';N='#F8EBCF'
    # giấy tờ ló ra
    O(hop(-1.25,-.6,.1,1.55,.05),.3,N,tilt=(0,-.09,0));O(hop(-.15,-.6,1.15,1.4,.05),.24,'#BFE0D8',tilt=(0,.1,0))
    for z,b in((1.2,-.25),(.98,-.45)):O(ribbon([(-1.05,z),(b,z)],.035),.27,'#B5A48A',t=.014,tilt=(0,-.09,0))
    # quai, thân, đáy
    O([hop(-.66,.4,.66,1.24,.3),hop(-.42,.3,.42,1.0,.18)],.08,K,t=.08)
    O(hop(-1.8,-1.5,1.8,.78,.26),0,D,t=.1)
    F=[(1.83,.42),(1.8,.66),(1.62,.79),(1.0,.8),(.4,.765),(-.3,.8),(-1.0,.77),(-1.56,.81),(-1.76,.7),(-1.84,.5),(-1.81,.1),(-1.83,-.1),(-1.4,-.29),(-.9,-.43),(-.4,-.47),(.15,-.51),(.7,-.45),(1.2,-.36),(1.6,-.2),(1.8,-.09),(1.79,.15)]
    O(F,-.12,L,t=.05);O(ribbon(bez((-1.7,-.02),((-1.05,-.48),(1.05,-.48),(1.7,-.02))),.018),-.16,'#F0C6A6',t=.014)
    for q in(-1,1):
        x=q*1.02;O(hop(x-.15,-1.02,x+.15,.8,.06),-.2,K,t=.035);O([hop(x-.23,-.86,x+.23,-.44,.06),hop(x-.12,-.75,x+.12,-.55,.04)],-.26,Y,t=.035)
    O(hop(-.24,-.66,.24,-.14,.08),-.22,Y,t=.045);O(ell(0,-.34,.07,.07,18),-.27,K,t=.02);O(ribbon([(0,-.36),(0,-.52)],.03),-.27,K,t=.02)
def tui():
    Y='#E9B24A';R='#C9402E';D='#8E261C';G='#5FA585';N='#F8EBCF'
    O(ribbon(arc(-.2,.7,.5,.95,0,180),.05),.24,D,t=.03)
    O([(.62,-1.62),(.98,-1.36),(.86,.98),(.5,.84)],.06,'#B57F2E',t=.05);O([(-1.36,.84),(.5,.84),(.86,.98),(-1.05,.98)],.2,'#8F6224')
    O([(-1.72,-1.62),(.62,-1.62),(.5,.84),(-1.6,.84)],0,Y,t=.05)
    O([(-1.61,.62),(.51,.62),(.52,.36),(-1.62,.36)],-.05,N,t=.02)
    for i in range(6):x=-1.4+i*.34;O([(x-.09,.49),(x,.6),(x+.09,.49),(x,.38)],-.08,R if i%2 else G,t=.018)
    O(ribbon(arc(-.55,.7,.5,.95,0,180),.055),-.06,R,t=.035)
    for x in(-1.05,-.05):O(ell(x,.72,.075,.075,18),-.1,D,t=.02)
    # bông hoa giữa túi
    O([(-.72+(.52*(.6+.4*abs(math.cos(a*2.5))))*math.cos(a),-.55+(.52*(.6+.4*abs(math.cos(a*2.5))))*math.sin(a)) for a in [i/90*2*math.pi for i in range(90)]],-.07,R,tilt=(0,.2,0),t=.024);O(ell(-.8,-.55,.14,.14,20),-.12,N,tilt=(0,.2,0))
    # túi nhỏ, giấy gói
    O([(.42,-.3),(.55,.12),(.72,-.12),(.92,.24),(1.12,-.06),(1.34,.2),(1.5,-.08),(1.66,.1),(1.76,-.3)],-.2,N)
    O(ribbon(arc(1.08,-.36,.3,.5,0,180),.042),-.34,D,t=.03)
    O([(.28,-1.68),(1.88,-1.68),(1.8,-.26),(.36,-.26)],-.28,G,t=.05);O([(.35,-.42),(1.81,-.42),(1.82,-.6),(.34,-.6)],-.33,'#3F8069',t=.02)
    O(ell(1.08,-1.1,.28,.28,28),-.33,Y,t=.024)
def tim():
    R='#C9402E';D='#8E261C';K='#2C2A39';Y='#E9B24A';M='#B5A48A'
    H=lambda s,dx=0,dz=0:kin([(dx+s*16*math.sin(a)**3,dz+s*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in [i/90*2*math.pi for i in range(90) if abs(i-45)>3]])
    O(H(.108,.04,-.12),.12,D,t=.05);O(H(.1,-.02,-.05),0,R,t=.06)
    O(bez((-1.3,.35),((-1.36,.9),(-.95,1.06),(-.66,1.0)),((-.98,.9),(-1.12,.7),(-1.1,.36)),((-1.13,.3),(-1.26,.28),(-1.29,.33))),-.06,'#EE8F78',t=.02)
    # ống nghe
    T=.075
    O(ribbon(bez((-.62,1.72),((-1.0,1.1),(-.75,.5),(-.2,.28))),.05),-.2,M,t=.05);O(ribbon(bez((.42,1.72),((.75,1.1),(.4,.5),(-.2,.28))),.05),-.24,M,t=.05)
    for a in((-.58,1.78),(.38,1.78)):O(ell(*a,.13,.1,20),-.28,K,t=.06)
    O(ribbon(bez((-.2,.42),((-.2,-.3),(-.35,-1.25),(.35,-1.25)),((1.05,-1.25),(.75,-.4),(1.12,-.1))),T),-.3,K,t=.08);O(ell(-.2,.32,.15,.13,20),-.36,K)
    O(ell(1.18,.12,.44,.44,40),-.34,K,t=.06);O(ell(1.18,.12,.36,.36,36),-.4,Y,t=.03);O(ell(1.18,.12,.23,.23,30),-.44,'#F8EBCF',t=.024)
def mat_():
    K='#2C2A39';N='#FFFFFF';R='#C9402E';B='#5B93A6'
    # mặt nạ mèo: hai tai liền mặt, lòng tai hồng
    def mat_na(x,z,k,y,vien,mau):
        def mep(k):return kin(arc(x,z,k,k*.94,142,398,50),[(x+k*.92,z+k*1.2),(x+k*.36,z+k*.89)],arc(x,z,k,k*.94,68,112,8),[(x-k*.36,z+k*.89),(x-k*.92,z+k*1.2)])
        O(mep(k*1.06),y+.1,vien,t=.05);O(mep(k),y,mau,t=.05)
        for q in(-1,1):O([(x+q*k*.8,z+k*1.0),(x+q*k*.75,z+k*.7),(x+q*k*.47,z+k*.86)],y-.05,'#E8827B',t=.02)
        for q in(-1,1):
            for d in(0,1):O(ribbon([(x+q*k*.8,z-k*(.1+.14*d)),(x+q*k*1.2,z-k*(.04+.24*d))],.016),y-.08,K,t=.012,jit=.001)
        O([(x-.1*k,z-.02*k),(x+.1*k,z-.02*k),(x,z-.13*k)],y-.09,'#8E261C',t=.02)
    x,z=.95,.62
    mat_na(x,z,.88,.2,'#2F5E72',B)
    for q in(-1,1):
        O(ell(x+q*.34,z+.08,.12,.15,24),.14,K);O(ell(x+q*.34+.04,z+.13,.04,.045,14),.1,N,jit=.001,t=.02)
        O(ribbon(bez((x+q*.56,z+.3),((x+q*.45,z+.36),(x+q*.3,z+.46),(x+q*.2,z+.5))),.04),.14,'#23475A')
    O(ribbon(arc(x,z-.62,.27,.24,18,162),.048),.14,'#23475A')
    O(bez((x+.42,z-.12),((x+.62,z-.42),(x+.6,z-.62),(x+.42,z-.62)),((x+.24,z-.62),(x+.24,z-.42),(x+.4,z-.13))),.08,'#CFEAF0')
    x,z=-.62,-.62
    mat_na(x,z,1.05,-.2,'#B4762A','#F0B840')
    for q in(-1,1):
        O(ribbon(arc(x+q*.42,z+.18,.21,.24,8,172),lambda u:.03+.035*math.sin(math.pi*u)),-.27,K);O(ell(x+q*.7,z-.2,.16,.12,24),-.25,'#E88A62',t=.02)
    O(kin([(x-.46,z-.26),(x,z-.2),(x+.46,z-.26)],bez((x+.46,z-.26),((x+.4,z-.9),(x-.4,z-.9),(x-.46,z-.26)))),-.27,'#7A2018');O(kin(arc(x,z-.7,.22,.16,14,166,16),bez((x-.21,z-.66),((x-.1,z-.75),(x+.1,z-.75),(x+.21,z-.66)))),-.31,'#E8827B',t=.018)
    for q in(-1,1):O([(x+q*.32,z-.25),(x+q*.2,z-.24),(x+q*.25,z-.39)],-.31,'#FBF5E6',t=.018)
def mu():
    R='#C9402E';Y='#E9B24A';N='#F8EBCF';G='#3F8069';D='#235A52'
    # ba cuốn sách
    O(hop(-1.6,-1.72,1.5,-1.14,.1),0,R,t=.09)
    for x in(-1.2,1.05):O(hop(x-.06,-1.72,x+.06,-1.14,.02),-.07,Y,t=.016)
    O(hop(-.5,-1.52,.4,-1.34,.04),-.07,N,t=.018)
    O(hop(-1.3,-1.13,1.66,-.62,.05),.02,'#B57F2E',t=.09);O(hop(-1.12,-1.05,1.7,-.7,.03),-.06,N,t=.03)
    for z in(-.96,-.87,-.78):O(ribbon([(-1.05,z),(1.66,z+.01)],.012),-.085,'#C8B78F',t=.01,jit=.002)
    O(hop(-1.5,-.61,1.3,-.16,.09),0,'#5B93A6',t=.09)
    for x in(-1.12,.9):O(hop(x-.05,-.61,x+.05,-.16,.02),-.07,N,t=.016)
    # mũ
    O(kin([(.92,.7),(-.92,.7)],bez((-.92,-.06),((-.5,-.36),(.5,-.36),(.92,-.06)))),-.2,D,t=.06)
    O([(-1.86,.8),(0,1.44),(1.86,.8),(0,.14)],-.3,'#17433F',t=.05);O([(-1.84,.9),(0,1.54),(1.84,.9),(0,.26)],-.36,G,t=.05)
    O(ribbon(bez((0,.92),((.5,.86),(1.1,.78),(1.36,.66)),((1.44,.5),(1.42,.2),(1.42,.0))),.038),-.44,Y,t=.03);O(ell(0,.92,.13,.085,22),-.46,Y,t=.04)
    O([(1.3,.0),(1.54,.0),(1.62,-.56),(1.52,-.5),(1.43,-.58),(1.33,-.5),(1.22,-.56)],-.46,Y,t=.04);O(hop(1.29,-.1,1.55,.04,.03),-.5,R,t=.024)
def may():
    hop=tay
    K='#2C2A39';M='#F8EBCF';Y='#F0B840';N='#F8EBCF'
    O(hop(-1.5,-.82,1.5,1.36,.16),.1,'#B5A48A',t=.07);O(hop(-1.46,-.8,1.46,1.32,.14),.04,M,t=.04)
    O(hop(-1.28,-.62,1.28,1.14,.06),-.01,'#174A50',t=.024)
    # </>
    for q in(-1,1):O(ribbon([(q*.5,.78),(q*.98,.36),(q*.5,-.06)],.085),-.07,Y,t=.04)
    O(ribbon([(.2,.9),(-.2,-.18)],.08),-.07,'#E2674A',t=.04)
    for a,b,c in((-1.1,-.5,'#5FA585'),(-.36,.3,N),(.44,1.05,'#5FA585')):O(hop(a,-.44,b,-.33,.04),-.05,c,t=.02)
    # bàn phím
    O([(-1.47,-.8),(-.5,-.83),(.4,-.81),(1.45,-.84),(1.68,-1.14),(1.9,-1.51),(-1.86,-1.49),(-1.69,-1.2)],-.22,M,t=.05);O(hop(-1.9,-1.66,1.9,-1.47,.07),-.28,'#B5A48A',t=.06)
    for r in range(3):
        z=-.93-r*.135;w=1.36+r*.082;n=10
        for i in range(n):
            a=-w+2*w*i/n+.025;b=-w+2*w*(i+1)/n-.025;O([(a,z),(b,z),(b*1.03,z-.09),(a*1.03,z-.09)],-.27,K if (r,i)!=(1,9) else '#E2674A',t=.022,jit=.012)
    O([(-.42,-1.34),(.42,-1.34),(.45,-1.45),(-.45,-1.45)],-.27,'#B5A48A',t=.016)
def dat():
    B='#5B93A6';G='#5FA585';D='#3F8069'
    x,z=0,-.5
    O(ell(x+.04,z-.04,1.24,1.22,60),.14,'#2F5E72',t=.05);O(ell(x,z,1.18,1.16,60),.04,B,t=.06)
    L=[bez((-1.08,-.2),((-.95,.2),(-.5,.62),(-.1,.62)),((.1,.5),(-.12,.34),(-.2,.2)),((-.1,.0),(-.32,-.1),(-.46,-.12)),((-.6,-.4),(-.8,-.5),(-1.08,-.22))),
       bez((-.42,-.42),((-.1,-.36),(.08,-.62),(.02,-.86)),((-.06,-1.2),(-.2,-1.4),(-.32,-1.46)),((-.5,-1.2),(-.62,-.7),(-.43,-.44))),
       bez((.34,.5),((.7,.44),(1.0,.1),(1.12,-.3)),((1.1,-.5),(.86,-.42),(.72,-.6)),((.5,-.7),(.5,-.3),(.3,-.2)),((.12,.02),(.4,.2),(.33,.47))),
       bez((.5,-.98),((.7,-.84),(.9,-.9),(.88,-1.02)),((.74,-1.26),(.5,-1.24),(.49,-1.01)))]
    for p in L:
        p=kin(p);O(p,-.05,G,t=.035);O([(u+.035,v-.045) for u,v in p],-.01,D,t=.03)
    # mầm cây mọc trên đỉnh
    O(kin(arc(0,.6,.5,.2,8,172,14)),-.1,'#8A4A38',t=.05)
    O(ribbon(bez((0,.66),((.03,.9),(-.03,1.05),(0,1.2))),.055),-.14,D,t=.05)
    for q,s,c,y in((-1,1.12,G,-.17),(1,1.0,D,-.2)):
        O(kin(bez((0,1.12),((q*.12*s,1.62),(q*.7*s,1.84),(q*1.12*s,1.72)),((q*1.05*s,1.2),(q*.55*s,.92),(0,1.1)))),y,c,t=.03,tilt=(0,0,q*.16));O(ribbon(bez((q*.1,1.16),((q*.35*s,1.38),(q*.6*s,1.52),(q*.92*s,1.6))),.018),y-.05,'#235A52',t=.014,tilt=(0,0,q*.16))
def nha():
    G='#3F8069'
    house(cx,cy,1.06,1.24,-.1)
    O(kin(bez((-1.86,-1.5),((-1.4,-1.12),(1.4,-1.12),(1.86,-1.5)),((1.3,-1.76),(-1.3,-1.76),(-1.84,-1.52)))),-1.36,G,t=.05)
    # bụi cây, chậu hoa
    for x,z,s,c in((-1.42,-1.3,.36,'#5FA585'),(1.42,-1.28,.4,'#5FA585')):O([(x+s*(1+.14*abs(math.sin(a*3.5)))*math.cos(a),z+s*(1+.14*abs(math.sin(a*3.5)))*math.sin(a)*.95) for a in [i/60*2*math.pi for i in range(60)]],-1.44,c,t=.04)
    for x,z in((-1.52,-1.2),(-1.3,-1.36),(1.3,-1.18),(1.52,-1.36)):O(ell(x,z,.075,.075,14),-1.5,'#D8402C' if x<0 else '#E9B24A',t=.024)
def cup():
    Y='#E9B24A';V='#B57F2E';K='#2C2A39';N='#F8EBCF';R='#C9402E'
    x=-.42
    for q in(-1,1):O(ribbon(bez((x+q*.78,1.28),((x+q*1.5,1.36),(x+q*1.4,.3),(x+q*.5,.16))),.085),.16,V,t=.05)
    O(hop(x-.13,-1.0,x+.13,-.1,.03),.12,V,t=.05);O(kin([(x-.46,-1.16),(x+.46,-1.16),(x+.2,-.84),(x-.2,-.84)]),.08,Y)
    O(hop(x-.78,-1.7,x+.78,-1.14,.06),.06,'#7A3D2C',t=.07);O(hop(x-.42,-1.54,x+.42,-1.3,.03),.0,Y,t=.02)
    O(kin(bez((x-.94,1.5),((x-.92,.5),(x-.6,-.12),(x,-.16)),((x+.6,-.12),(x+.92,.5),(x+.94,1.5)))),.06,Y,t=.06);O(hop(x-1.02,1.42,x+1.02,1.64,.08),.0,V,t=.05)
    O([(x+(.4 if i%2==0 else .17)*math.sin(i*math.pi/5),.8+(.4 if i%2==0 else .17)*math.cos(i*math.pi/5)) for i in range(10)],.0,R,t=.035)
    # bóng
    x,z,r=.86,-.82,.88
    O(ell(x+.03,z-.03,r+.05,r+.05,50),-.12,'#A3917A',t=.05);O(ell(x,z,r,r,50),-.2,N,t=.06)
    ngu=lambda a,b,k,t:[(a+k*math.sin(t+i*2*math.pi/5),b+k*math.cos(t+i*2*math.pi/5)) for i in range(5)]
    O(ngu(x,z,.3,0),-.26,K,t=.024)
    for i in range(5):
        a=i*2*math.pi/5;O(ribbon([(x+.28*math.sin(a),z+.28*math.cos(a)),(x+.56*math.sin(a),z+.56*math.cos(a))],.024),-.25,K,t=.014,jit=.001)
        P=[(x+k*math.sin(a+d),z+k*math.cos(a+d)) for k,d in((.54,0),(.66,.34),(.85,.27),(.86,0),(.85,-.27),(.66,-.34))];O(P,-.26,K,t=.024)
        b=a+math.pi/5;O(ribbon([(x+.66*math.sin(a+.34),z+.66*math.cos(a+.34)),(x+.58*math.sin(b),z+.58*math.cos(b)),(x+.66*math.sin(a+.917),z+.66*math.cos(a+.917))],.02),-.25,K,t=.014,jit=.001)
def bao():
    K='#2C2A39';N='#F8EBCF';M='#B5A48A';R='#C9402E'
    T=(0,.07,0)
    O(tay(-1.72,-1.62,.78,1.42,.04),.16,'#D6BF95',tilt=(0,.0,0),t=.05);O(tay(-1.78,-1.52,.76,1.56,.04),.06,N,tilt=T,t=.04)
    O(tay(-1.56,1.06,.54,1.38,.02),.0,K,tilt=T,t=.024);O(hop(-1.56,.88,.54,.94,.01),.0,R,tilt=T,t=.016)
    O(tay(-1.56,-.32,-.36,.72,.03),.0,'#5B93A6',tilt=T,t=.024);O(ell(-.74,.42,.17,.17,24),-.03,'#F0B840',tilt=T,t=.016);O(kin([(-1.54,-.3),(-.38,-.3),(-.38,-.02),(-.7,.16),(-.98,-.06),(-1.24,.2),(-1.54,-.04)]),-.05,'#3F8069',tilt=T,t=.018)
    for z in(.6,.4,.2,.0,-.2):O(ribbon([(-.2,z),(.52,z)],.042),.0,M,tilt=T,t=.014)
    for z in(-.54,-.74,-.94,-1.14,-1.34):
        for a,b in((-1.54,-.62),(-.44,.52 if z>-1.3 else .1)):O(ribbon([(a,z),(b,z)],.042),.0,M,tilt=T,t=.014)
    # micro phóng viên
    T=(0,.16,0)
    O(kin([(.86,-1.72),(1.18,-1.72),(1.28,-.2),(.76,-.2)]),-.2,K,tilt=T,t=.08);O(hop(.7,-.42,1.34,.22,.05),-.27,R,tilt=T,t=.08);O([(1.02+(.22 if i%2==0 else .1)*math.sin(i*math.pi/5),-.1+(.22 if i%2==0 else .1)*math.cos(i*math.pi/5)) for i in range(10)],-.33,'#F0B840',tilt=T,t=.02)
    O(ell(1.02,.72,.5,.58,40),-.22,'#4A4458',tilt=T,t=.08);O(hop(.62,.16,1.42,.3,.05),-.29,'#B5A48A',tilt=T,t=.05)
    for i in range(5):
        for j in range(4):
            a=.72+j*.2+(i%2)*.1;b=.42+i*.16
            if ((a-1.02)/.42)**2+((b-.72)/.5)**2<1:O(ell(a,b,.035,.035,10),-.27,K,tilt=T,t=.014,jit=.001)
def can():
    Y='#E9B24A';V='#B57F2E';W='#7A3D2C';R='#C9402E'
    O(hop(-.85,-1.7,.85,-1.42,.07),0,W,t=.1);O(kin(bez((-.6,-1.42),((-.5,-1.14),(-.2,-1.16),(-.13,-.95)),(.13,-.95),((.2,-1.16),(.5,-1.14),(.6,-1.42)))),-.02,V,t=.08)
    O(kin([(-.13,-1.0),(.13,-1.0),(.09,1.24),(-.09,1.24)]),-.0,Y,t=.07)
    O(kin(bez((-1.36,1.12),((-.9,1.2),(-.5,1.44),(0,1.42)),((.5,1.44),(.9,1.2),(1.36,1.12)),(1.34,.96),((.9,1.02),(.5,1.2),(0,1.18)),((-.5,1.2),(-.9,1.02),(-1.34,.96)))),-.08,Y,t=.06)
    O(ell(0,1.32,.24,.24,30),-.14,R,t=.04);O(ell(0,1.32,.11,.11,20),-.18,Y,t=.024);O(kin([(-.1,1.54),(.1,1.54),(0,1.84)]),-.06,V,t=.05)
    for q in(-1,1):
        x=q*1.18
        for d in(-1,1):O(ribbon([(x,1.0),(x+d*.6,-.2)],.03),-.1,W,t=.03)
        O(ell(x,1.04,.09,.09,16),-.14,V,t=.04)
        O(ell(x,-.2,.69,.13,40),-.1,W,t=.04);O(kin(arc(x,-.2,.7,.52,180,360,30)+arc(x,-.2,.7,.1,0,-180,16)),-.16,Y,t=.05);O(ribbon(arc(x,-.24,.56,.26,200,340,16),.03),-.2,V,t=.016)
def me():
    """nhà mèo: hai mèo lớn, mèo con ngồi trước, cùng khối dựng với mèo của app"""
    cam={'#2C2A39':'#DD8A3C','#2B2937':'#CB7429','#2F2D3C':'#F0B26A','#3B3848':'#B5602A','#34313F':'#F3C88E','#4A4660':'#A8501F','#6A6680':'#A8501F','#C9402E':'#235A52','#FFC93C':'#7FB069','#FFDB6E':'#A9CF86','#E8827B':'#C9402E','#F7EEDC':'#7A3D2C'}
    kem={'#2C2A39':'#F8EBCF','#2B2937':'#F0C98C','#2F2D3C':'#FFFFFF','#3B3848':'#DD8A3C','#34313F':'#FFFFFF','#4A4660':'#DD8A3C','#6A6680':'#B5602A','#C9402E':'#C9402E','#FFC93C':'#5B93A6','#FFDB6E':'#8FC0CC','#E8827B':'#D8604F','#F7EEDC':'#7A3D2C'}
    z=.68
    meo(-.92,z,.25,.76,{},-1,.72);meo(.92,z,.05,.76,cam,1,.72);meo(0,z-.12,-.75,.5,kem,1,.5)
    O([(.026*16*math.sin(a)**3,1.32+.026*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in [i/50*2*math.pi for i in range(50)] if abs(a-math.pi)>.1],-.1,'#C9402E',t=.05)
def tien():
    Y='#E9B24A';V='#B57F2E';L='#FFC93C';R='#C9402E'
    # ba chồng xu cao dần
    for j,(x,n) in enumerate([(-1.22,3),(-.1,6),(1.05,9)]):
        for i in range(n):
            z=-1.52+i*.235;d=random.uniform(-.05,.05);O(tay(x+d-.52,z-.12,x+d+.52,z+.11,.09),.1-.03*j,[Y,'#D99A35'][i%2],t=.12)
            for q in(-.34,-.12,.12,.34):O(ribbon([(x+d+q,z-.07),(x+d+q,z+.06)],.018),.02-.03*j,V,t=.014,jit=.001)
        z=-1.52+n*.235-.1;O(ell(x,z,.5,.12,30),.0-.03*j,L,t=.05)
    # mũi tên đi lên
    O(kin([(-1.72,-.42),(-1.6,-.62),(-.62,.3),(-.3,.02),(.62,1.0),(.86,.78),(1.0,1.62),(.18,1.5),(.42,1.24),(-.3,.42),(-.62,.7)]),-.12,R,t=.05)
    # đồng xu cổ lỗ vuông
    x,z=-.92,-1.02
    O([ell(x,z,.74,.74,44),[(x-.2,z-.2),(x+.2,z-.2),(x+.2,z+.2),(x-.2,z+.2)]],-.3,V,t=.07);O([ell(x,z,.66,.66,44),[(x-.25,z-.25),(x+.25,z-.25),(x+.25,z+.25),(x-.25,z+.25)]],-.36,Y,t=.04)
    O([ell(x,z,.56,.56,40),ell(x,z,.5,.5,40)],-.4,V,t=.016)
def binh():
    X='#CFE6E0';K='#2C2A39';N='#F8EBCF'
    # ống nghiệm phía sau
    O(kin([(.98,1.0),(1.42,1.0)],arc(1.2,-1.1,.22,.3,360,180,14)),.16,X,t=.04,tilt=(0,.16,0));O(kin([(1.02,.1),(1.38,.1)],arc(1.2,-1.1,.18,.25,360,180,14)),.1,'#E9B24A',t=.03,tilt=(0,.16,0));O(hop(.9,.94,1.5,1.12,.05),.08,'#B5A48A',tilt=(0,.16,0))
    # bình tam giác
    B=kin([(-.62,1.1),(.12,1.1),(.12,.35)],bez((.12,.35),((.4,-.2),(1.0,-1.1),(1.14,-1.36)),((1.24,-1.6),(1.1,-1.7),(.92,-1.7)),(-1.42,-1.7),((-1.6,-1.7),(-1.74,-1.6),(-1.64,-1.36)),((-1.5,-1.1),(-.9,-.2),(-.62,.35))))
    O(B,0,X,t=.06)
    W=kin(bez((-1.02,-.42),((-.7,-.24),(-.5,-.6),(-.2,-.4)),((.1,-.24),(.3,-.5),(.5,-.42)),((.8,-.95),(.95,-1.15),(1.04,-1.36)),((1.1,-1.52),(1.04,-1.6),(.9,-1.6)),(-1.4,-1.6),((-1.54,-1.6),(-1.6,-1.52),(-1.54,-1.36)),((-1.45,-1.15),(-1.25,-.85),(-1.03,-.45))))
    O(W,-.07,'#C9402E',t=.04)
    O(kin([(-1.36,-1.12),(-.9,-1.0),(-.4,-1.18),(.2,-1.02),(.86,-1.14),(1.0,-1.36),(.94,-1.56),(-1.42,-1.56),(-1.5,-1.38)]),-.11,'#8E261C',t=.024)
    for x,z,r in((-.75,-.8,.13),(-.1,-.72,.17),(.35,-.86,.1),(-.35,-1.28,.12),(.3,-1.3,.14)):O(ell(x,z,r,r,20),-.15,'#EE8F78',t=.024)
    for x,z,r in((-.3,.1,.12),(-.12,.55,.09),(-.34,1.42,.13),(.02,1.66,.1)):O(ell(x,z,r,r,18),-.12,'#E8604A',t=.024)
    O(tay(-.76,1.02,.26,1.22,.06),-.1,'#B5A48A',t=.06)
    O(ribbon([(-.46,.8),(-.46,.3),(-.82,-.28)],.04),-.1,'#FFFFFF',t=.014)
    for z in(-.62,-.86,-1.1):O(ribbon([(.42-.5*(z+.62),z),(.2-.5*(z+.62),z)],.024),-.15,N,t=.014)
def vali():
    Y='#E9B24A';V='#B57F2E';K='#2C2A39';N='#F8EBCF';R='#C9402E';c=-.42
    # tay kéo, bánh xe, thân
    O([hop(c-.56,.2,c+.56,1.84,.12),hop(c-.4,.1,c+.4,1.66,.06)],.2,'#7A3D2C',t=.06)
    for x in(c-.8,c+.8):O(ell(x,-1.64,.19,.19,22),.08,K,t=.16);O(ell(x,-1.64,.08,.08,14),-.02,'#B5A48A',t=.02)
    O(tay(c-1.24,-1.55,c+1.24,1.0,.28),.06,V,t=.14);O(tay(c-1.18,-1.5,c+1.18,.96,.26),-.06,'#5B93A6',t=.06)
    for x in(c-.76,c+.76):O(tay(x-.1,-1.49,x+.1,.95,.02),-.12,'#7A3D2C',t=.024);O([hop(x-.18,.3,x+.18,.62,.03),hop(x-.09,.39,x+.09,.53,.02)],-.15,Y,t=.024)
    # nhãn dán: máy bay, hoa
    a,b=c-.06,.36;O(ell(a,b,.4,.4,32),-.12,'#F0B840',t=.02);O([(a+1.45*(u-.23),b+1.45*(v+.42)) for u,v in((.02,-.5),(.18,-.42),(.1,-.22),(.18,-.24),(.32,-.36),(.44,-.3),(.42,-.38),(.34,-.46),(.36,-.64),(.29,-.62),(.22,-.5),(.08,-.56))],-.15,'#235A52',t=.02)
    O([(c-.2+(.3*(.6+.4*abs(math.cos(q*2.5))))*math.cos(q),-.55+(.3*(.6+.4*abs(math.cos(q*2.5))))*math.sin(q)) for q in [i/70*2*math.pi for i in range(70)]],-.12,R,t=.02);O(ell(c-.2,-.55,.08,.08,14),-.15,'#F0B840',t=.014)
    # nón lá dựa vào vali, xoay quanh chân nón
    k=.1;X=lambda x,z:(.7+.8*(x*math.cos(k)+z*math.sin(k)),-1.5+.8*(-x*math.sin(k)+z*math.cos(k))+.08)
    Q=lambda P:[X(x,z) for x,z in P]
    O(Q(kin(bez((-1.5,.0),((-1.0,.4),(-.3,1.1),(0,1.4)),((.3,1.1),(1.0,.4),(1.5,.0)),((.95,-.24),(-.95,-.24),(-1.48,-.02))))),-.36,'#F0CE86',t=.05)
    O(ribbon(Q(bez((-.95,-.12),((-.8,-.5),(-.2,-.45),(.1,-.2)))),.035),-.3,R,t=.02)
    for w,z in((1.18,.14),(.9,.4),(.6,.7),(.31,1.02)):O(ribbon(Q([(-w+2*w*u,z-.17*(w/1.3)*math.sin(math.pi*u)) for u in [i/12 for i in range(13)]]),.02),-.41,'#B98F4E',t=.014,jit=.001)
def pho_lang():
    K='#2C2A39';Y='#F0B840';N='#F8EBCF';G='#5FA585';D='#3F8069'
    # nhà cao tầng bên trái
    for x0,x1,h,c,y,n,m in((-1.0,-.2,1.72,'#5B93A6',.2,2,7),(-1.75,-1.05,.95,'#C9402E',.1,2,5),(-.42,.24,.62,'#E9B24A',.06,2,4)):
        O(tay(x0,-1.7,x1,h,.03),y,c,t=.1);O(tay(x0-.05,h-.08,x1+.05,h+.07,.02),y-.06,'#7A3D2C' if c!='#5B93A6' else '#2F5E72',t=.06)
        for i in range(n):
            for j in range(m):w=(x1-x0)/n;a=x0+w*(i+.22);z=h-.4-j*.3;O(hop(a,z,a+w*.56,z+.18,.01),y-.07,N if (i+j)%3 else '#FFD98A' if c!='#E9B24A' else '#7A3D2C',t=.016,jit=.003)
    O(ribbon([(-.6,1.7),(-.6,2.0)],.025),.2,K)
    # đồi, ruộng bậc thang bên phải
    O(kin(bez((-.1,-1.5),((.2,-.3),(.7,.12),(1.1,.1)),((1.5,.08),(1.75,-.5),(1.86,-1.5)))),0,'#8DB07A',t=.05)
    # nhà lá
    O([(.72,.0),(1.38,.0),(1.38,.42),(.72,.42)],-.05,N,t=.04);O(hop(.96,.0,1.14,.32,.02),-.09,'#7A3D2C',t=.02);O([(.52,.36),(1.58,.36),(1.26,.88),(.84,.88)],-.12,'#B57F2E',t=.05)
    for i in range(6):x=.66+i*.155;O(ribbon([(x,.42),(x+(1.05-x)*.32,.82)],.014),-.16,'#8A5A20',t=.012)
    for i,(z,c) in enumerate([(-.02,D),(-.42,G),(-.82,'#E9B24A'),(-1.2,D)]):
        O(kin([(-.0-.42*i,-1.7)],bez((-.0-.42*i,z-.28),((.4-.2*i,z+.06),(.8,z-.2),(1.1,z-.08)),((1.4,z+.02),(1.6,z-.14),(1.86,z-.1))),[(1.86,-1.7)]),-.18-.08*i,c,t=.04)
    # cây cau
    O(ribbon(bez((1.66,-.6),((1.7,.0),(1.62,.4),(1.68,.86))),.045),-.2,'#7A3D2C')
    for a in(20,62,118,160,-14,194):q=math.radians(a);O(ribbon([(1.68+.42*u*math.cos(q),.86+.42*u*math.sin(q)-.2*u*u) for u in [i/8 for i in range(9)]],lambda u:.075*math.sin(math.pi*min(1,u*.9+.1))),-.24,D,t=.02)
def bang():
    W='#C98B4A';D='#8A5A2C';K='#2C2A39'
    P=kin(bez((-1.78,-.2),((-1.82,.75),(-.95,1.35),(.1,1.28)),((1.1,1.2),(1.72,.6),(1.66,-.02)),((1.6,-.5),(1.1,-.36),(.86,-.6)),((.62,-.86),(.95,-1.1),(.62,-1.36)),((.2,-1.62),(-1.72,-1.4),(-1.78,-.24))))
    H=ell(.32,-.84,.24,.2,26);O([[(x+.05,z-.07) for x,z in P],[(x+.05,z-.07) for x,z in H]],.1,D,t=.05);O([P,H],0,W,t=.06)
    for i,(x,z,c,h) in enumerate([(-1.28,-.1,'#C9402E','#E8604A'),(-.98,.56,'#F0B840','#FFDB6E'),(-.28,.86,'#5FA585','#8FC9A6'),(.48,.78,'#5B93A6','#8FC0CC'),(1.1,.32,'#F8EBCF','#FFFFFF'),(-.96,-.8,'#2C2A39','#4A4458')]):
        r=.27;O([(x+r*(1+.13*math.sin(3*a+i)+.06*math.sin(5*a+i*2))*math.cos(a),z+r*(1+.13*math.sin(3*a+i)+.06*math.sin(5*a))*math.sin(a)*.88) for a in [k/40*2*math.pi for k in range(40)]],-.07,c,t=.045);O(ell(x-.07,z+.07,.1,.07,16),-.11,h,t=.018)
    # cọ vẽ đặt chéo
    A=(1.66,1.8);B=(-.5,-.36);d=lambda u:(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u)
    O(ribbon([d(u) for u in(0,.2,.45,.68)],lambda u:.045+.05*u),-.26,'#235A52',t=.07);O(ribbon([d(.66),d(.8)],.115),-.29,'#B5A48A',t=.07)
    O(kin([(d(.79)[0]-.09,d(.79)[1]+.09)],bez((d(.79)[0]-.09,d(.79)[1]+.09),((d(.95)[0]-.2,d(.95)[1]+.2),(d(1.02)[0]-.1,d(1.02)[1]),(d(1.1)[0],d(1.1)[1]-.05)),((d(1.0)[0]+.1,d(1.0)[1]-.1),(d(.95)[0]+.2,d(.95)[1]-.2),(d(.79)[0]+.09,d(.79)[1]-.09)))),-.27,'#C9402E',t=.06)
def phieu():
    B='#3F8069';D='#235A52';L='#5FA585';N='#F8EBCF';R='#C9402E';Y='#E9B24A'
    # lá phiếu đang bỏ vào thùng
    T=(0,.1,0);O(tay(-.72,-.1,.78,1.78,.04),.02,N,t=.04,tilt=T)
    O([hop(-.36,.72,.38,1.46,.05),hop(-.25,.83,.27,1.35,.03)],-.03,'#B5A48A',t=.02,tilt=T);O(kin(ribbon([(-.24,1.12),(-.02,.88),(.52,1.62)],lambda u:.075)),-.07,R,t=.04,tilt=T)
    for z in(.56,.4):O(ribbon([(-.4,z),(.46,z)],.032),-.03,'#B5A48A',t=.014,tilt=T)
    # nắp thùng, khe
    O([(-1.38,.42),(1.38,.42),(1.7,.0),(-1.7,.0)],.1,L,t=.04);O(kin([(-.95,.3),(.95,.3),(1.02,.18),(-1.02,.18)]),.07,'#17433F',t=.02)
    O([(-1.7,.04),(1.7,.04),(1.62,.18),(-1.62,.18)],-.06,L,t=.04)
    O(tay(-1.62,-1.66,1.62,.02,.05),-.08,B,t=.1);O(tay(-1.76,-.16,1.76,.08,.05),-.18,D,t=.06);O(tay(-1.7,-1.72,1.7,-1.54,.04),-.16,D,t=.05)
    # ngôi sao và khóa
    O(ell(0,-.86,.5,.5,40),-.16,N,t=.03);O([(( .4 if i%2==0 else .17)*math.sin(i*math.pi/5),-.86+(.4 if i%2==0 else .17)*math.cos(i*math.pi/5)) for i in range(10)],-.2,Y,t=.03)
    for q in(-1,1):O(tay(q*1.2-.14,-.3,q*1.2+.14,.02,.03),-.24,Y,t=.03);O(ell(q*1.2,-.2,.04,.04,12),-.27,D,t=.014)
def phe():
    N='#F8EBCF';M='#B9B2C4';MD='#8C879C';C='#5A3426';CD='#3E241B';Y='#E9B24A';R='#C9402E';D='#8E261C';G='#CFEAF0'
    # khói
    for x,h,y in((-.42,1.92,.5),(.3,1.86,.56)):O(ribbon([(x+.12*math.sin(u*6.2),1.15+(h-1.15)*u) for u in [i/24 for i in range(25)]],lambda u:.07*math.sin(math.pi*min(1,u*.9+.08))+.008),y,'#F3E6C8',tilt=(0,0,.12))
    # đĩa lót
    O(ell(0,-1.44,1.66,.3,56),.1,D,t=.05);O(ell(0,-1.38,1.62,.27,56),.02,R,t=.05);O(ell(0,-1.36,1.12,.17,48),-.04,D,t=.02)
    # ly thủy tinh: cà phê đen trên, sữa đặc dưới
    w=lambda z:.72+.2*(z+1.4)/1.75
    q=lambda a,b,k=1:[(-w(a)*k,a),(w(a)*k,a),(w(b)*k,b),(-w(b)*k,b)]
    O(kin(arc(0,-1.3,.72,.16,180,360,20),[(w(.42),.42),(-w(.42),.42)]),-.1,G,t=.06)
    O(kin(arc(0,-1.22,.62,.12,180,360,20),[(w(-.72)*.87,-.72),(-w(-.72)*.87,-.72)]),-.17,'#F3E6C8',t=.03)
    O(kin([(-w(-.8)*.87,-.78)],bez((-w(-.8)*.87,-.78),((-.3,-.62),(.25,-.92),(w(-.8)*.87,-.76))),[(w(.12)*.87,.12),(-w(.12)*.87,.12)]),-.2,C,t=.035)
    O(kin(bez((-w(-.78)*.87,-.7),((-.3,-.54),(.25,-.84),(w(-.78)*.87,-.68)),((.25,-.94),(-.3,-.72),(-w(-.78)*.87,-.8)))),-.24,'#B57F2E',t=.02)
    O(ell(0,.12,w(.12)*.87,.09,40),-.23,CD,t=.02)
    O(ribbon([(-.6,.0),(-.52,-1.1)],.05),-.29,'#FFFFFF',t=.02)
    # phin nhôm: đế, thân, quai, nắp
    O(kin(arc(0,.44,1.16,.13,0,360,50)),-.24,MD,t=.05);O(ell(0,.5,1.12,.12,50),-.29,M,t=.04)
    O(ribbon(arc(.72,.86,.36,.24,-80,80),.055),-.2,MD,t=.05)
    O(hop(-.7,.5,.7,1.16,.08),-.3,M,t=.07)
    O(hop(-.6,.58,-.42,1.1,.05),-.36,'#EDE6F0',t=.016);O(hop(-.7,.72,.7,.8,.03),-.37,Y,t=.02)
    O(kin(arc(0,1.16,.8,.24,0,180,30)),-.34,MD,t=.05);O(ell(0,1.16,.84,.09,44),-.38,M,t=.04);O(ell(0,1.42,.14,.11,22),-.38,R,t=.04)
    # hai hạt cà phê
    for x,z,a in((-1.3,-1.3,.5),(1.26,-1.42,-.4),(.98,-1.18,.9)):
        O([(x+.24*math.cos(u)*math.cos(a)-.16*math.sin(u)*math.sin(a),z+.24*math.cos(u)*math.sin(a)+.16*math.sin(u)*math.cos(a)) for u in [i/30*2*math.pi for i in range(30)]],-.4,C,t=.06)
        O(ribbon([(x+.18*v*math.cos(a)-.04*math.sin(v*3)*math.sin(a),z+.18*v*math.sin(a)+.04*math.sin(v*3)*math.cos(a)) for v in [i/8-1 for i in range(17)]],.02),-.45,'#B4764C',t=.014)
VAT={'phe':phe,'pho':pho,'xe':xe,'cap':cap,'tui':tui,'tim':tim,'mat':mat_,'mu':mu,'may':may,'dat':dat,'me':me,'nha':nha,'cup':cup,'bao':bao,'can':can,
    'tien':tien,'binh':binh,'vali':vali,'lang':pho_lang,'bang':bang,'phieu':phieu}
if MODE in VAT:
    _before=set(o.name for o in bpy.data.objects);VAT[MODE]();_cat=set(o.name for o in bpy.data.objects)-_before
# ---------- cỏ, hoa phía trước ----------
def blade(x,y,h,w,b,col):
    n=9;up=[(b*(i/n)**2,h*i/n) for i in range(n+1)];sheet([ribbon(up,lambda u:w*(1-u)**.75+.002)],y,col,loc=(x,-.75),tilt=(random.uniform(-.32,.2),0,random.uniform(-.5,.5)),t=.014,jit=.003)
hill(1.35,-.05,.06,.9,.4,'#235A52');hill(-.35,-.42,.06,1.1,2,'#17433F')
for i in range(80):
    x=-7+i*.178+random.uniform(-.07,.07);blade(x,1.22-random.random()*.15,.95+random.random()*.35,.06,random.uniform(-.3,.3),random.choice(['#3F8069','#2F6E63','#5FA585']))
for i in range(92):
    x=-7+i*.155+random.uniform(-.07,.07);near=abs(x-CX)<1.15;blade(x,-.5-random.random()*.35,(.55 if near else .8)+random.random()*(.2 if near else .55),.07,random.uniform(-.35,.35),random.choice(['#17433F','#1F5A52','#123632','#2F6E63']))
def flower(x,y,z,s,col):
    for j in range(2):
        P=[]
        for i in range(120):a=i/120*2*math.pi;r=(.2-.06*j)*(.55+.45*abs(math.cos(a*2.5+j*.6)));P.append((r*math.cos(a),r*math.sin(a)))
        sheet([P],y-.04*j,col if j==0 else '#F6E3BC',loc=(x,z),scale=s,tilt=(random.uniform(-.3,.3),0,random.uniform(-.3,.3)),jit=.002)
    sheet([ell(0,0,.05,.05,16)],y-.09,'#F0B840',loc=(x,z),scale=s,jit=.001);sheet([[(-.015,0),(.015,0),(.015,-1),(-.015,-1)]],y+.03,'#3F8069',loc=(x,z))
for x,z,s,c in[(-6.1,.35,1.1,'#D8402C'),(-5.2,.12,.85,'#F0894A'),(-3.7,.3,1.05,'#D8402C'),(.45,.2,.95,'#F0894A'),(1.3,.42,1.15,'#D8402C'),(3.0,.2,.9,'#F0894A'),(4.4,.4,1.1,'#D8402C'),(6.0,.25,1,'#F0894A')]:flower(x,-.75,z,s,c)
# đường mòn
sheet([[(-13,-2),(13,-2)]+[(13-i*.26,.08+.06*math.sin((13-i*.26)*.8+1)) for i in range(101)]],1.0,'#D9A865',t=.03)
# ---------- đèn chiếu, máy ảnh ----------
def area(loc,rot,size,e,col):
    a=bpy.data.lights.new('a','AREA');a.size=size;a.energy=e;a.color=col;o=bpy.data.objects.new('a',a);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=mathutils.Vector(rot).to_track_quat('-Z','Y').to_euler()
area((-8.5,-7,10.5),(7.5,9,-8),1.6,1750,(1,.9,.76));area((9,-9,4),(-8,10,-1),6,420,(.6,.78,1))
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(.10,.17,.24,1);wd.node_tree.nodes['Background'].inputs[1].default_value=.7
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
tgt=bpy.data.objects.new('t',None);sc.collection.objects.link(tgt)
if MODE in('wide','bg'):co.location=(.9,-13.5,3.5);tgt.location=(.55,2,2.72);cam.lens=39
else:co.location=(CX+.5,-13,3.3);tgt.location=(CX+.25,1,2.75);cam.lens=52;
tk=co.constraints.new('TRACK_TO');tk.target=tgt;tk.track_axis='TRACK_NEGATIVE_Z';tk.up_axis='UP_Y'
cam.dof.use_dof=True;cam.dof.focus_distance=13.3;cam.dof.aperture_fstop=.23 if MODE=='wide' else .32
if MODE=='bg':
    for o in bpy.data.objects:
        if o.name in _cat:o.hide_render=True
    cam.dof.aperture_fstop=.09;cam.dof.focus_distance=9.5
if MODE=='cat' or MODE in VAT:
    for o in bpy.data.objects:
        if o.name not in _cat and o.type not in('CAMERA','LIGHT','EMPTY'):o.hide_render=True
    for o in bpy.data.objects:
        if o.type=='LIGHT' and o.data.type=='POINT' and o.name not in _cat:o.hide_render=True
    area((3,6,7),(-5,-6,-4.5),3,900,(1,.72,.4));area((-7,5,6),(6,-5,-4),3,500,(.6,.85,1))
    cam.dof.use_dof=False;co.location=(CX+.15,-13,2.5);tgt.location=(CX+.02,.4,2.02);cam.lens=112
    if MODE in VAT:co.location=(CX+.15,-13,2.5);tgt.location=(CX,.4,2.05);cam.lens=106
    sc.render.film_transparent=True;sc.render.image_settings.color_mode='RGBA'
def dan_meo():
    """Mèo cam, trắng đeo kính, tam thể: cùng thân với mèo đen, đổi màu giấy. Mèo con ngủ thì cuộn tròn."""
    CAM={K:'#E58A3C','#3B3848':'#C8622A','#2B2937':'#DB7C33','#2F2D3C':'#FBEBD0','#6A6680':'#C98A50','#34313F':'#FBEBD0','#4A4660':'#BC5A22','#FFC93C':'#8FBF4F','#FFDB6E':'#BBDD7C','#E07F78':'#F2B49A','#C9402E':'#2F7880'}
    TRANG_={K:'#FBF1DC','#3B3848':'#E2D3B8','#2B2937':'#ECE0C9','#2F2D3C':'#FFF8EA','#6A6680':'#B9A88A','#34313F':'#FFF8EA','#4A4660':'#DCCBAC','#FFC93C':'#6FAECB','#FFDB6E':'#A6D3E6','#F7EEDC':'#8A7A66','#C9402E':'#C9402E'}
    TAM={**TRANG_,'#FFC93C':'#D9A03A','#FFDB6E':'#F2CB6B','#C9402E':'#3F8069'}
    cho={'cam':-5,'trang':-2.5,'thuong':0,'tamthe':2.5,'con':4.95} if NET=='thuong' else {NET:0}
    for ten,dx in cho.items():
        if ten in('thuong',):ve,_=meo(dx,dai=.72)
        if ten=='cam':ve,_=meo(dx,mau=CAM,dai=.72)
        if ten=='trang':
            ve,_=meo(dx,mau=TRANG_,dai=.72)
            for q in(-1,1):
                ve([ell(q*.4,2.11,.345,.35,44),ell(q*.4,2.11,.29,.295,44)[::-1]],-.5,'#5A3A2E',t=.03,jit=.001)
                ve([ribbon([(q*.74,2.14),(q*.9,2.2)],.024)],-.49,'#5A3A2E',t=.02,jit=.001)
            ve([ribbon([(-.07,2.15),(0,2.19),(.07,2.15)],.026)],-.505,'#5A3A2E',t=.03,jit=.001)
        if ten=='tamthe':
            ve,_=meo(dx,mau=TAM,dai=.72);DEN_,CAM_='#2D2B3A','#E08A3E'
            for o in DUOI[-6:]:o.data.materials.clear();o.data.materials.append(mat(DEN_))
            # mảng lông dán lên đầu và thân, nằm trong mép giấy
            ve([bez((-.9,2.4),(-.91,3.05),(-.35,2.66),((-.12,2.62),(-.08,2.42),(-.16,2.28)),((-.3,2.5),(-.62,2.46),(-.72,2.2)),(-.86,2.1))],-.325,DEN_,t=.014)
            ve([bez((.9,2.4),(.91,3.05),(.35,2.66),((.16,2.66),(.1,2.5),(.2,2.4)),((.4,2.52),(.66,2.44),(.7,2.14)),(.85,2.1))],-.325,CAM_,t=.014)
            ve([bez((.62,1.0),((.72,.8),(.83,.45),(.76,.12)),((.6,.3),(.42,.6),(.44,.98)),((.48,1.16),(.56,1.16),(.62,1.0)))],-.13,CAM_,t=.014)
            ve([bez((-.44,1.42),((-.62,1.2),(-.78,.85),(-.8,.5)),((-.66,.62),(-.5,.85),(-.42,1.1)),((-.36,1.26),(-.36,1.4),(-.44,1.42)))],-.05,DEN_,t=.014)
        if NHAM and ten!='con':net_mat('nham',ve,'#5A3A2E',len(MAT)-2)
        if ten=='con':
            LO,DAM,SANG='#8E98AD','#6E7890','#E9E6DE'
            def C(l,y,col,**k):return sheet(l,cy+y,col,loc=(cx+dx,cz),jit=k.pop('jit',.003),**k)
            # gối, thân cuộn tròn, đuôi quấn phía trước, đầu gục lên chân
            C([bez((-1.25,.1),((-1.3,-.1),(1.3,-.1),(1.25,.1)),((1.2,.34),(-1.2,.34),(-1.25,.1)))],-.02,'#C9402E',t=.05)
            C([bez((-.95,.2),((-1.02,.75),(-.6,1.12),(0,1.12)),((.65,1.12),(1.08,.72),(1.0,.2)),((.6,.08),(-.6,.08),(-.95,.2)))],-.06,LO,t=.03)
            for i in range(4):C([ribbon([(.3+.17*i,1.02-.05*i*i*.6),(.34+.17*i,.78-.05*i*i*.6)],lambda u:.03*(1-u)+.004)],-.09,DAM,t=.012,jit=.001)
            C([ribbon(cr([(.98,.36),(.8,.14),(.3,.08),(-.2,.1),(-.46,.2)]),lambda u:.125*(1-.3*u))],-.42,LO,t=.03)
            for u in(6,13,20,27):q=cr([(.98,.36),(.8,.14),(.3,.08),(-.2,.1),(-.46,.2)])[u];C([ell(q[0],q[1],.022,.1,12)],-.45,DAM,t=.012,jit=.001)
            for q in(-1,1):C([ell(-.38+q*.2,.16,.17,.09,24)],-.36,SANG)
            hx,hz=-.38,.62
            C([bez((hx-.6,hz),((hx-.64,hz+.2),(hx-.64,hz+.45),(hx-.58,hz+.68)),(hx-.24,hz+.42),((hx-.1,hz+.46),(hx+.1,hz+.46),(hx+.24,hz+.42)),(hx+.58,hz+.68),((hx+.64,hz+.45),(hx+.64,hz+.2),(hx+.6,hz)),((hx+.5,hz-.46),(hx-.5,hz-.46),(hx-.6,hz)))],-.26,LO,t=.034)
            for q in(-1,1):
                C([[(hx+q*.51,hz+.28),(hx+q*.52,hz+.55),(hx+q*.31,hz+.38)]],-.295,'#F0B0A4')
                C([ribbon([(hx+q*.28+.15*math.cos(a),hz+.08-.075*math.sin(a)) for a in [math.pi*k/12 for k in range(13)]],lambda u:.02*math.sin(math.pi*(.15+.7*u))+.004)],-.33,'#34313F',t=.012,jit=.0005)
                for k in range(2):C([ribbon([(hx+q*(.36+.4*u),hz-.13+.05*(1-k)+.03*u*(1-2*k)) for u in [i/6 for i in range(7)]],lambda u:.008*(1-u)+.002)],-.36,'#F7EEDC',t=.008,jit=.0005)
            C([ell(hx,hz-.16,.18,.115,26)],-.3,SANG);C([[(hx-.055,hz-.075),(hx+.055,hz-.075),(hx,hz-.14)]],-.335,'#E8827B',jit=.001)
            for q in(-1,1):C([ribbon([(hx,hz-.14),(hx+q*.03,hz-.19),(hx+q*.08,hz-.19)],.009)],-.335,'#C9645C',t=.01,jit=.0005)
            for d in(-.1,0,.1):C([[(hx+d*1.1-.02,hz+.4),(hx+d*1.1+.02,hz+.4),(hx+d*.8,hz+.24)]],-.29,DAM,t=.012,jit=.001)
if MODE=='dan':
    cu=set(bpy.data.objects.keys());dan_meo()
    for o in bpy.data.objects:
        if o.name in cu and (o.type not in('CAMERA','LIGHT','EMPTY') or o.type=='LIGHT' and o.data.type=='POINT'):o.hide_render=True
    area((CX+4.5,6,7),(-5,-6,-4.5),5,1300,(1,.72,.4));area((CX-5.5,5,6),(6,-5,-4),5,800,(.6,.85,1))
    if DAU_:
        for o in [o for o in bpy.data.objects if o.name not in cu and o.type=='LIGHT']:bpy.data.objects.remove(o)
        area((3,6,7),(-5,-6,-4.5),3,900,(1,.72,.4));area((-7,5,6),(6,-5,-4),3,500,(.6,.85,1))
    mot=NET!='thuong';cam.dof.use_dof=False;co.location=(CX+(.15 if mot else 0),-26 if not mot else -13,2.5);tgt.location=(CX+(.12 if mot else .1),.4,1.72);cam.lens=106 if mot else 68
    if DAU_:co.location=(CX+.15,-13,2.5);tgt.location=(CX+.02,.4,2.02);cam.lens=112
    sc.render.film_transparent=True;sc.render.image_settings.color_mode='RGBA'
elif NET not in('thuong','lop'):net_mat(NET)
r=sc.render;r.engine='CYCLES';c=sc.cycles;c.samples=SPP;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.max_bounces=6;c.diffuse_bounces=4;c.transmission_bounces=4;c.sample_clamp_indirect=4;c.device='CPU'
r.resolution_x=W;r.resolution_y=Hh;r.image_settings.file_format='PNG';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.45
def xuat_lop():
    """Xuất từng lớp. Vật không thuộc lớp chỉ khuất khỏi máy quay, vẫn hắt sáng và đổ bóng, nên các lớp khớp nhau."""
    vat=[o for o in bpy.data.objects if o.type not in('CAMERA','LIGHT','EMPTY')]
    def chup(ten,hien=None,an=()):
        for o in vat:o.visible_camera=(hien is None or o in hien) and o not in an
        r.film_transparent=hien is not None;r.image_settings.color_mode='RGBA' if hien is not None else 'RGB';r.filepath=OUT+'/'+ten+'.png';bpy.ops.render.render(write_still=True)
    co=[o for o in vat if o.type=='CURVE' and o.location.y<-.45 and not o.parent];x0=-5.2 if MODE=='wide' else -3.9;x1=1.3 if MODE=='wide' else -.2
    cum=[[o for o in co if o.location.x<x0+(x1-x0)*.42],[o for o in co if x0+(x1-x0)*.42<=o.location.x<x1],[o for o in co if o.location.x>=x1]]
    meo_=[o for o in vat if o.name in _cat]
    chup('goc');chup('den',DEN);chup('duoi',DUOI);chup('than',[o for o in meo_ if o not in DUOI]);chup('co1',cum[0]);chup('co2',cum[1]);chup('co3',cum[2])
    # cửa sổ tối bớt
    nha_=[o for o in bpy.data.objects if o.type=='LIGHT' and o.parent];cu_=[o.data.energy for o in nha_]
    for o in nha_:o.data.energy*=.45
    chup('toi')
    for o,e in zip(nha_,cu_):o.data.energy=e
    # nền: bỏ đèn, đuôi, cỏ trước và tai bên phải; đầu thay bằng đầu cụt tai
    tai=[o for q,o in TAI if q>0];DAU[0].hide_render=True
    for o in tai:o.hide_render=True
    moi=_ve([bez((-.86,2.02),((-.93,2.35),(-.95,2.75),(-.93,3.12)),(-.36,2.68),((-.15,2.75),(.15,2.75),(.36,2.68)),((.6,2.6),(.84,2.5),(.86,2.02)),((.74,1.42),(-.74,1.42),(-.86,2.02)))],-.3,K,t=.034)
    chup('nen',None,set(DEN+DUOI+co));moi.hide_render=True;DAU[0].hide_render=False
    for o in tai:o.hide_render=False
    chup('tai',[DAU[0]]+tai)
    truoc=set(bpy.data.objects)
    for net in('nham','cuoi'):
        net_mat(net);chup(net)
        for o in bpy.data.objects:
            if o not in truoc:o.hide_render=True
        for o in MAT[0]+MAT[1]+MIENG:o.hide_render=False;o.name=o.name.replace('an-','')
        vat[:]=[o for o in bpy.data.objects if o.type not in('CAMERA','LIGHT','EMPTY')]
if NET=='lop':xuat_lop()
else:bpy.ops.render.render(write_still=True)
