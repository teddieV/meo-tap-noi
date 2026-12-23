# Dựng cảnh giấy bằng Blender. Cài: python3.13 -m pip install bpy
# Chạy: python3.13 lang-giay.py RỘNG CAO SỐ_MẪU /đường/dẫn/tuyệt/đối/ra.png CHẾ_ĐỘ
#   wide: cả cảnh, ngang      tall: cả cảnh, cho điện thoại
#   bg:   cảnh mờ, không mèo  cat:  riêng mèo, nền trong suốt
#   pho, xe: riêng từng vật, nền trong suốt, cùng đèn với cat, nên xuất khung vuông
# Vật mới: thêm một hàm vào VAT, vẽ quanh gốc (0,0) trong khoảng -1.9 tới 1.9.
# Thử nhanh: 640 344 16. Bản nét: 1600 860 40, mất vài phút trên máy 2 nhân.
# Vật mới: ghép từ sheet(), ell(), bez(), ribbon(); xem house() và lantern() làm mẫu.
import bpy,math,random,sys,mathutils
W,Hh,SPP,OUT,MODE=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],(sys.argv[5] if len(sys.argv)>5 else 'wide')
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def lin(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
mats={}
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
    l.new(ed.outputs[0],d.inputs['Base Color']);l.new(ed.outputs[0],t.inputs['Color'])
    b=N('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.02;a2=N('ShaderNodeMath');a2.operation='ADD';l.new(fine.outputs[0],a2.inputs[0]);l.new(fib.outputs[0],a2.inputs[1]);l.new(a2.outputs[0],b.inputs['Height']);l.new(b.outputs[0],d.inputs['Normal'])
    l.new(d.outputs[0],mx.inputs[1]);l.new(t.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],out.inputs[0]);mats[k]=m;return m
def emi(h,s):
    m=bpy.data.materials.new('e');m.use_nodes=True;n=m.node_tree.nodes;n.clear();o=n.new('ShaderNodeOutputMaterial');e=n.new('ShaderNodeEmission');e.inputs[0].default_value=lin(h);e.inputs[1].default_value=s;m.node_tree.links.new(e.outputs[0],o.inputs[0]);return m
def sheet(loops,y,col,t=.022,tilt=(0,0,0),loc=(0,0),scale=1,jit=.006,tr=.18,parent=None):
    """tấm giấy đứng: loops là danh sách đường kín (x,z)"""
    cu=bpy.data.curves.new('s','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=t/2;cu.bevel_depth=.0025;cu.bevel_resolution=0
    for L in loops:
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
lantern(.62,1.15,4.35,.5,'#CF2F20');lantern(-5.7,1.5,4.3,.42,'#E8793A');lantern(1.75,2.0,5.35,.33,'#E8793A')
_before=set(o.name for o in bpy.data.objects)
# ---------- mèo ----------
K='#2C2A39';cx,cy,cz=CX,.55,.18;S=1.0
def C(l,y,col,**k):return sheet(l,cy+y,col,loc=(cx,cz),jit=k.pop('jit',.004),**k)
tail=[(.35,.18),(.95,.1),(1.35,.35),(1.42,.85),(1.3,1.25),(1.45,1.6),(1.72,1.66)]
def cr(p,n=10):
    o=[]
    for i in range(len(p)-1):
        a=p[max(0,i-1)];b=p[i];c=p[i+1];d=p[min(len(p)-1,i+2)]
        for k in range(n):
            t=k/n;o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return o+[p[-1]]
C([ribbon(cr(tail),lambda u:.155*(1-.25*u)*(1 if u<.97 else .75))],.16,K,tilt=(0,0,-.12))
for i in range(5):
    q=cr(tail)[22+i*7];C([ell(q[0],q[1],.1,.018,12)],.1,'#3B3848',jit=.001)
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
hd=bez((-.86,2.02),((-.93,2.35),(-.95,2.75),(-.93,3.12)),(-.36,2.68),((-.15,2.75),(.15,2.75),(.36,2.68)),(.93,3.12),((.95,2.75),(.93,2.35),(.86,2.02)),((.74,1.42),(-.74,1.42),(-.86,2.02)))
C([hd],-.3,K,t=.034)
for q in(-1,1):
    C([[(q*.8,2.48),(q*.83,2.93),(q*.48,2.62)]],-.335,'#E07F78',jit=.004)
    for d in range(3):C([[(q*(.79-.09*d),2.44+.03*d),(q*(.76-.09*d),2.72-.03*d),(q*(.70-.09*d),2.47+.03*d)]],-.36,'#3B3848',t=.012)
    C([ell(q*.4,2.12,.285,.295,40)],-.345,'#3B3848');C([ell(q*.4,2.12,.25,.26,40)],-.385,'#FFC93C');C([ell(q*.4,2.12,.18,.2,40)],-.41,'#FFDB6E')
    C([ell(q*.385,2.12,.075,.2,30)],-.445,'#15141B');C([ell(q*.385+.045,2.215,.042,.045,16)],-.47,'#FFFFFF',jit=.001)
    for k in range(3):
        a=math.radians([14,2,-10][k]);C([ribbon([(q*(.5+.62*u*math.cos(a)),1.86+.03*(1-k)+.62*u*math.sin(a)-.06*u*u) for u in [i/8 for i in range(9)]],lambda u:.011*(1-u)+.002)],-.46-.02*k,'#F7EEDC',t=.008,jit=.0005,tilt=(0,0,q*.2))
    # má
    C([[(q*.86,2.0),(q*.98,1.9),(q*.83,1.86),(q*.92,1.74),(q*.74,1.74),(q*.7,1.98)]],-.27,'#2B2937')
C([ell(0,1.82,.27,.17,30)],-.35,'#34313F');C([[(-.085,1.95),(.085,1.95),(.03,1.87),(0,1.85),(-.03,1.87)]],-.39,'#E8827B')
for q in(-1,1):C([ribbon([(0,1.85),(q*.03,1.77),(q*.1,1.75),(q*.16,1.79)],.012)],-.385,'#E8827B',t=.01,jit=.001)
for d in(-.15,0,.15):C([[(d*1.1-.03,2.66-abs(d)*.1),(d*1.1+.03,2.66-abs(d)*.1),(d*.8,2.4)]],-.335,'#4A4660',t=.014,jit=.002)
# khăn đỏ
C([bez((-.5,1.5),((-.2,1.32),(.2,1.32),(.5,1.5)),(.46,1.64),((.2,1.48),(-.2,1.48),(-.46,1.64)))],-.25,'#C9402E');C([ell(0,1.36,.1,.1,24)],-.32,'#F0B840');C([ribbon([(-.05,1.33),(.05,1.33)],.01)],-.345,'#7E4A1E',t=.01,jit=0)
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
    O(ribbon([(-.4,-1.2),(-1.0,-1.28),(-1.85,-1.16)],lambda u:.06+.05*u),-.06,'#8C879C',t=.06)
    O(ribbon([(.86,.7),(1.16,WZ)],.07),-.03,'#8C879C',t=.05)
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
VAT={'pho':pho,'xe':xe}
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
        if o.type=='LIGHT' and o.data.type=='POINT':o.hide_render=True
    area((3,6,7),(-5,-6,-4.5),3,900,(1,.72,.4));area((-7,5,6),(6,-5,-4),3,500,(.6,.85,1))
    cam.dof.use_dof=False;co.location=(CX+.15,-13,2.5);tgt.location=(CX+.02,.4,2.02);cam.lens=112
    if MODE in VAT:co.location=(CX+.15,-13,2.5);tgt.location=(CX,.4,2.05);cam.lens=106
    sc.render.film_transparent=True;sc.render.image_settings.color_mode='RGBA'
r=sc.render;r.engine='CYCLES';c=sc.cycles;c.samples=SPP;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.max_bounces=6;c.diffuse_bounces=4;c.transmission_bounces=4;c.sample_clamp_indirect=4;c.device='CPU'
r.resolution_x=W;r.resolution_y=Hh;r.image_settings.file_format='PNG';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.45
bpy.ops.render.render(write_still=True)
