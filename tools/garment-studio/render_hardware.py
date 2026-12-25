"""چوب‌لباسی گردو، گیره‌ی شلوار و گیره‌ی میله را با نورپردازی محاسباتی می‌سازد.

خروجی: apps/site/assets/hardware/{hanger-wood,hanger-clip,rail-peg}.webp
"""
from pathlib import Path
import numpy as np,cv2
from PIL import Image
OUT=Path(__file__).resolve().parents[2]/'apps/site/assets/hardware'
K=8 # نمونه‌برداری؛ خروجی نصف
rng=np.random.default_rng(4)
def grid(w,h): 
    y,x=np.mgrid[0:h*K,0:w*K].astype(np.float32);return (x+.5)/K,(y+.5)/K
def bez(p,n=60):
    t=np.linspace(0,1,n)[:,None];p=[np.array(q,float) for q in p]
    return (1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
def near(x,y,P):
    best=np.full(x.shape,1e9,np.float32);idx=np.zeros(x.shape,np.int32)
    for i,(a,b) in enumerate(P):
        d=(x-a)**2+(y-b)**2;m=d<best;best[m]=d[m];idx[m]=i
    return np.sqrt(best),idx
def sm(e): return np.clip(e*K+.5,0,1)
def over(C,A,c,a):
    a=a[...,None];o=a+A*(1-a);C[:]=np.where(o>1e-5,(c*a+C*A*(1-a))/np.maximum(o,1e-5),0);A[:]=o
def chrome(nx,ny):
    v=np.clip(ny*.9+nx*.55,-1,1);g=np.interp(v,[-1,-.72,-.42,-.1,.08,.3,.55,.8,1],[.62,.97,1,.86,.30,.17,.42,.78,.55])
    return np.stack([g*.985,g*1.0,np.minimum(1,g*1.02+.01)],-1)
def tube(C,A,x,y,P,r,ball=0):
    P=np.array(P);d,i=near(x,y,P);R=np.full(len(P),r);
    if ball: R=np.maximum(R,ball*np.sqrt(np.clip(1-((P-P[0])**2).sum(1)/ball**2,0,1)))
    rr=R[i];nx=(x-P[i,0])/rr;ny=(y-P[i,1])/rr;over(C,A,chrome(nx,ny),sm(rr-d))
def hookpath(cx,cy=14,R=10.5,foot=48):
    a=np.radians(np.linspace(202,412,220));arc=np.stack([cx+R*np.cos(a),cy+R*np.sin(a)],1)
    e=arc[-1];t=np.array([-np.sin(a[-1]),np.cos(a[-1])])
    return np.vstack([arc,bez([e,e+t*5.5,(cx,26),(cx,33)]),np.stack([np.full(60,cx),np.linspace(33,foot,60)],1)])
def ferrule(C,A,x,y,cx,y0,y1,r):
    nx=(x-cx)/r;m=sm(r-abs(x-cx))*sm(np.minimum(y-y0,y1-y));c=chrome(np.clip(nx,-1,1)*1.5,nx*0-.1)*np.where(abs(y-(y0+1.1))<.35,.55,1)[...,None];over(C,A,c,m)
def out(C,A,f,q=88):
    im=np.dstack([np.clip(C,0,1)*A,A]);im=cv2.resize(im.astype(np.float32),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);a=im[...,3:]
    im=np.dstack([im[...,:3]/np.maximum(a,1e-4),a]);im=Image.fromarray((im*255+.5).clip(0,255).astype(np.uint8));im.save(OUT/(f+'.webp'),lossless=True);return im
def noise(sx,sy,shape):
    n=rng.random((max(2,int(shape[0]/sy)),max(2,int(shape[1]/sx)))).astype(np.float32);return cv2.resize(n,shape[::-1],interpolation=cv2.INTER_CUBIC)
def wood():
    w,h=160,96;x,y=grid(w,h);C=np.zeros((h*K,w*K,3));A=np.zeros((h*K,w*K,1));cx=80
    tube(C,A,x,y,hookpath(cx),1.45,1.9)
    X=np.linspace(10,150,900);t=abs(X-cx)/70;Y=54.5+3*t+21*t**1.75
    R=6.3-1.5*np.exp(-((t-.42)/.24)**2)+1.3*np.clip((t-.62)/.38,0,1)**1.5
    P=np.stack([X,Y],1);best=np.full(x.shape,-1e9,np.float32);idx=np.zeros(x.shape,np.int32)
    for i in range(0,900,2):
        e=R[i]-np.hypot(x-X[i],y-Y[i]);m=e>best;best[m]=e[m];idx[m]=i
    r=R[idx];u=X[idx];v=(y-Y[idx])/r;ux=(x-u)/r;q=np.clip(np.sqrt(v*v+ux*ux),0,1)
    k=q**2.2/np.maximum(q,1e-4);nx,ny=ux*k,v*k;nz=np.sqrt(np.clip(1-nx*nx-ny*ny,0,1))
    W=(1024,2048);g=noise(420,16,W)*.5+noise(260,7,W)*.32+noise(120,3,W)*.18
    gx=(u/160*2047);gy=(v*.5+.5)*560+200+60*np.sin(u/23)
    G=cv2.remap(g.astype(np.float32),gx.astype(np.float32),gy.astype(np.float32),cv2.INTER_LINEAR);G=np.clip((G-.5)*1.7+.5,0,1)
    base=np.array([.30,.165,.095])*(1-G[...,None])+np.array([.60,.385,.235])*G[...,None]
    L=np.array([-.38,-.72,.58]);L/=np.linalg.norm(L);df=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1)
    H=L+np.array([0,0,1]);H/=np.linalg.norm(H);sp=np.clip(nx*H[0]+ny*H[1]+nz*H[2],0,1)
    c=base*(.42+.86*df)[...,None]+(.30*sp**38+.10*sp**9)[...,None]
    # نشان حک‌شده
    s=7.6/168;lx=(x-(cx-65*s))/s;ly=(y-(54.9-84*s))/s;M=np.zeros(x.shape,np.uint8)
    f=lambda pts:(np.array([[(cx-65*s+a*s)*K,(54.9-84*s+b*s)*K] for a,b in pts])).round().astype(np.int32)
    cv2.fillPoly(M,[f([(0,38),(30,28),(30,138),(0,130)])],255,cv2.LINE_AA);cv2.fillPoly(M,[f([(44,15),(80,0),(128,38),(128,116),(80,166),(44,140)])],255,cv2.LINE_AA);cv2.fillPoly(M,[f([(74,42),(74,136),(100,106),(100,56)])],0,cv2.LINE_AA)
    M=cv2.GaussianBlur(M,(0,0),1)/255.;sh=np.roll(M,3,0);c=c*(1-.62*M[...,None])+.22*np.clip(sh-M,0,1)[...,None]
    over(C,A,c,sm(best));ferrule(C,A,x,y,cx,44.6,49.4,3.3);return out(C,A,'hanger-wood')
def clip():
    w,h=130,84;x,y=grid(w,h);C=np.zeros((h*K,w*K,3));A=np.zeros((h*K,w*K,1));cx=65
    tube(C,A,x,y,hookpath(cx,foot=50),1.45,1.9);X=np.linspace(4,126,600);tube(C,A,x,y,np.stack([X,np.full(600,51.)],1),1.7)
    for e in(4,126): 
        a=np.radians(np.linspace(0,360,40));d=np.hypot(x-e,y-51)/2.6;over(C,A,chrome((x-e)/2.6,(y-51)/2.6),sm(2.6-d*2.6))
    for c0 in(26,104):
        def box(x0,x1,y0,y1,r): return r-np.hypot(np.maximum(abs(x-(x0+x1)/2)-(x1-x0)/2+r,0),np.maximum(abs(y-(y0+y1)/2)-(y1-y0)/2+r,0))
        b=box(c0-7,c0+7,46.5,71,2.2);ed=np.clip(b/1.3,0,1);u=np.clip((x-c0)/7,-1,1);l=np.clip((y-46.5)/24.5,0,1)
        g=np.interp(l,[0,.08,.3,.62,.8,1],[.42,.34,.19,.14,.20,.10])*(1-.22*u)+np.where(b<1.3,(1-ed)*np.where((y<49)|(x<c0-5),.5,-.02),0)
        over(C,A,np.stack([g,g*1.01,g*1.04],-1),sm(b))
        for yy in(63.5,66,68.5): over(C,A,np.full(C.shape,.05),sm(.35-abs(y-yy))*sm(5.4-abs(x-c0))*.8);over(C,A,np.full(C.shape,.42),sm(.22-abs(y-yy-.55))*sm(5.4-abs(x-c0))*.6)
        r=box(c0-3.1,c0+3.1,49.6,55.4,1.4);over(C,A,chrome((x-c0)/4.2,(y-52.4)/3),sm(r))
    ferrule(C,A,x,y,cx,46,52.8,3);return out(C,A,'hanger-clip')
def peg():
    w,h=24,24;x,y=grid(w,h);C=np.zeros((h*K,w*K,3));A=np.zeros((h*K,w*K,1));cx,cy=12,12
    ny=np.clip((y-cy)/5.5,-1,1);g=np.interp(ny,[-1,-.7,-.35,.1,.45,.8,1],[.62,.98,.9,.5,.3,.24,.34])
    b=1.2-np.hypot(np.maximum(abs(x-cx)-5.2+1.2,0),np.maximum(abs(y-cy)-5.5+1.2,0));over(C,A,np.stack([g,g,g*1.02],-1),sm(b))
    d=np.hypot(x-cx,y-cy);over(C,A,np.full(C.shape,.06),np.clip(1-(np.hypot(x-cx,y-cy-1)-4.6)/1.8,0,1)*.45*(A[...,0]))
    n=np.clip(d/4.7,0,1);k=np.where(n>.72,1,0.0);nx=(x-cx)/4.7*k;ny=(y-cy)/4.7*k
    c=np.where((n>.72)[...,None],chrome(nx,ny),np.repeat((.74+.2*np.clip((cy-y+(cx-x)*.5)/5,-1,1))[...,None],3,2));over(C,A,c,sm(4.7-d));return out(C,A,'rail-peg')
if __name__ == '__main__':
    wood(); clip(); peg()
