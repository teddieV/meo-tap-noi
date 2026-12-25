# Ba bản nhạc nền tự tạo bằng công thức, không dùng mẫu thu sẵn nên không vướng bản quyền. Cần numpy, scipy, ffmpeg.
# Chạy: python3 nhac-nen.py THƯ_MỤC_RA. Mỗi bản khoảng 64 giây, đoạn ngân cuối bài vòng về đầu bài nên lặp không hụt tiếng.
import sys,os,subprocess,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;OUT=sys.argv[1];rng=np.random.default_rng(7)
hz=lambda n:440*2**((n-69)/12)
def t_(d):return np.arange(int(d*SR))/SR
def loc(x,f,k='low'):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def vuot(x,a,r):
    n=len(x);e=np.ones(n);i=int(a*SR);j=min(int(r*SR),n);e[:i]=.5-.5*np.cos(np.pi*np.arange(i)/i);e[n-j:]*=.5+.5*np.cos(np.pi*np.arange(j)/j);return x*e
def hop_nhac(n,v=1):
    """hộp nhạc: vài âm bội lệch, tắt nhanh"""
    f=hz(n);t=t_(3.2);x=sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*d) for k,a,d in((1,1,1.6),(2.0,.28,2.6),(3.01,.12,5),(5.4,.06,11)));return vuot(x*v,.004,.3)
def go_phim(n,d,v=1):
    """piano điện: điều tần nhẹ, ấm"""
    f=hz(n);t=t_(d+1.2);m=np.sin(2*np.pi*f*t)*(.9*np.exp(-t*2.2)+.12);x=np.sin(2*np.pi*f*t+m)*np.exp(-t*.75)+.1*np.sin(2*np.pi*f*14*t)*np.exp(-t*16);x*=1+.12*np.sin(2*np.pi*4.3*t);return vuot(x*v,.006,1.1)
def day_gay(n,v=1,d=3.4):
    """dây gảy (Karplus-Strong), nghe gần đàn tranh"""
    f=hz(n);N=int(SR/f);b=rng.uniform(-1,1,N);b=np.convolve(b,np.ones(6)/6,'same');L=int(d*SR);y=np.zeros(L+N);y[:N]=b;g=.9965
    for s in range(N,L+N,N):
        e=min(s+N,L+N);p=y[s-N:e-N];q=np.concatenate(([y[s-N-1] if s>N else 0],p[:-1]));y[s:e]=g*.5*(p+q)
    k=f*(N+.5)/SR;y=np.interp(np.arange(int(L/max(k,1)))*k,np.arange(L),y[:L]) # độ trễ phải là số nguyên nên nốt hơi lệch, kéo lại cho đúng cao độ
    return vuot(loc(y,4200)*v*1.7,.003,.6)
def nen(ns,d,v=1):
    """nền dài, vào ra chậm"""
    t=t_(d+2.4);x=0
    for n in ns:
        for c in(-.05,.04):f=hz(n+c);x=x+np.sin(2*np.pi*f*t+rng.uniform(0,6))+.22*np.sin(4*np.pi*f*t)+.08*np.sin(6*np.pi*f*t)
    return vuot(loc(x,1500)*v/len(ns),1.6,2.3)
def tram(n,d,v=1):
    t=t_(d+.3);f=hz(n);return vuot((np.sin(2*np.pi*f*t)+.18*np.sin(4*np.pi*f*t))*np.exp(-t*.7)*v,.02,.3)
class Ban:
    def __init__(s,giay):s.n=int(giay*SR);s.x=np.zeros((2,s.n));s.v=np.zeros((2,s.n))
    def dat(s,giay,x,lech=0,vang=.3):
        i=(int(giay*SR)+np.arange(len(x)))%s.n;g=(np.cos((lech+1)*np.pi/4),np.sin((lech+1)*np.pi/4))
        for c in(0,1):np.add.at(s.x[c],i,x*g[c]);np.add.at(s.v[c],i,x*g[c]*vang)
    def xuat(s,ten,cao=9000):
        L=int(2.6*SR);k=np.exp(-np.arange(L)/SR*2.6);out=[]
        for c in(0,1):
            ir=loc(rng.normal(size=L)*k,3600);ir/=np.sqrt((ir**2).sum());w=fftconvolve(np.concatenate((s.v[c],s.v[c])),ir)[s.n:2*s.n] # chập vòng: tiếng vang cuối bài chảy sang đầu bài
            y=np.concatenate((s.x[c]+w,)*2);y=loc(loc(y,cao),45,'high')[s.n:];out.append(y)
        y=np.array(out);y*=10**(-23/20)/np.sqrt((y**2).mean());y=np.tanh(y*1.1)/1.1
        p=f'{OUT}/{ten}.mp3';subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','64k',p],input=y.T.astype('<f4').tobytes(),check=True)
        print(ten,f'{s.n/SR:.0f} giây',os.path.getsize(p)//1024,'KB, đỉnh',round(20*np.log10(abs(y).max()),1),'dB, chỗ nối lệch',round(float(abs(y[:,0]-y[:,-1]).max()),4))
def som():
    """A. Sáng sớm: hộp nhạc thưa trên nền ấm, Đô trưởng, 60 nhịp một phút"""
    b=Ban(64);H=[(48,55,64,67),(45,52,60,67),(41,53,60,64),(43,50,59,62)]*4
    M=[[(0,76),(1.5,79),(3,72)],[(0,72),(2,76)],[(.5,69),(1.5,72),(2.5,77)],[(0,74),(2,71)],[(0,79),(1,76),(2.5,84)],[(.5,81),(2,79)],[(0,77),(1.5,76),(3,72)],[(0,74),(2.5,79)]]*2
    for i,h in enumerate(H):
        b.dat(i*4,nen(h[1:],4,.3),-.2,.4);b.dat(i*4,tram(h[0],3.4,.3))
        for q,n in M[i]:b.dat(i*4+q+rng.uniform(-.015,.02),hop_nhac(n,.42*rng.uniform(.8,1)),rng.uniform(-.4,.4),.5)
        if i%2:b.dat(i*4+3.5,hop_nhac(h[2]+12,.2),.5,.6)
    b.xuat('a-sang-som')
def mua():
    """B. Chiều mưa: piano điện chậm, hợp âm bảy, tiếng mưa rất nhỏ"""
    P=60/75;b=Ban(80*P);H=[(41,57,60,64,67),(40,55,59,62,67),(38,53,57,60,64),(43,53,59,62,64),(45,55,60,64,67)] # 80 phách
    D=[0,1,2,3,0,1,2,3,0,4,2,3,0,1,2,3,0,4,2,3]
    G=[[(1.5,76),(2.5,79)],[(1,74)],[(.5,72),(1.5,76),(3,74)],[],[(1,81),(2.5,79)],[(1.5,74),(3,71)],[(1,77),(2,76)],[]]
    for i,d in enumerate(D):
        h=H[d]
        for q,v in((0,.3),(2.5,.17)):
            for k,n in enumerate(h[1:]):b.dat((i*4+q)*P+k*.018,go_phim(n,1.7 if q else 2.4,v*rng.uniform(.85,1)),-.3+.2*k,.28)
        b.dat(i*4*P,tram(h[0],1.9,.5));b.dat((i*4+2.5)*P,tram(h[0],1.1,.3))
        for q,n in G[i%8]:b.dat((i*4+q)*P,go_phim(n,1.4,.24),.25,.45)
    n=b.n;m=[]
    for c in(0,1):
        z=np.concatenate((rng.normal(size=n),)*2);m.append(loc(loc(z,5200),700,'high')[n:])
    b.x+=np.array(m)*.018;b.xuat('b-chieu-mua',7500)
def dem():
    """C. Đêm làng giấy: dây gảy ngũ cung, nền dài, 56 nhịp một phút"""
    P=60/56;b=Ban(60*P);H=[(50,57,62,66),(47,54,59,66),(43,55,59,62),(45,57,61,64),(50,57,62,69)]*3
    S=[[(0,74),(.75,76),(1.5,78),(3,81)],[(0,78),(2,76)],[(.5,74),(1.5,71),(2.5,74)],[(0,76),(1.5,69)],[(0,74),(2,69),(3,71)],[(0,81),(1,83),(2.5,78)],[(.5,78),(2,74)],[(0,71),(1.5,74),(3,76)],[(0,76),(2,81)],[(0,78),(1.5,74)],[(0,69),(1,71),(2,74),(3,78)],[(0,76),(2.5,74)],[(.5,71),(2,74)],[(0,73),(1.5,76)],[(0,74)]]
    for i,h in enumerate(H):
        b.dat(i*4*P,nen(h[1:],4*P,.28),.1,.45);b.dat(i*4*P,tram(h[0],3.6,.32))
        for k,n in enumerate(h[1:]):b.dat((i*4+.5*k)*P,day_gay(n,.2),-.45,.35)
        for q,n in S[i]:b.dat((i*4+q)*P+rng.uniform(-.01,.02),day_gay(n,.42*rng.uniform(.8,1)),.2,.5)
    b.xuat('c-dem-lang-giay')
som();mua();dem()
