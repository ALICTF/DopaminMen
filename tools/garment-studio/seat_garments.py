"""هر لباس را روی چوب‌لباسی خودش می‌نشاند.

ورودی: brand-assets/garments/*.webp (لباس با پس‌زمینه‌ی شفاف) و seats.py
خروجی: apps/site/assets/{garments,hardware} و src/components/garment/fits.json
"""
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from seats import CREAM, FAM, FIX, GARMENTS, HOODS, REF, WAIST

ROOT=Path(__file__).resolve().parents[2];SITE=ROOT/'apps/site/assets'
# عکس معیار هر خانواده؛ مقیاس چوب از روی آن حساب می‌شود
LEAD=('polo-blue','half-zip-burgundy','hoodie-navy','polo-ivory','lamer-shirt-brown','lamer-jacket-ivory','hybrid-hoodie-navy','trench-brown','fit-shirt-white','fit-shirt-black')

def sq(y,H):  # کلاه هودی روی پشت یقه می‌افتد
    n=.285*H;return np.where(y<n,n-(n-y)*.31,y)
U={}
def ov(k,unit,H):
    cx,wt,ct,P=FAM[k];h=cv2.cvtColor(np.array(Image.open(SITE/'hardware/hanger-wood.webp')),cv2.COLOR_RGBA2BGRA).astype(float)/255;hh,ww=h.shape[:2]
    P=[(x,float(sq(np.float64(y),H)) if k in HOODS else y) for x,y in P]
    q=lambda x,y:(((x-cx)/unit+80)*4,((y-wt)/unit+48.2)*4)
    M=np.zeros((hh,ww),np.uint8);cv2.fillPoly(M,[np.array([q(*p) for p in P]).round().astype(np.int32)],255,cv2.LINE_AA)
    D=cv2.distanceTransform((cv2.copyMakeBorder(M,1,1,1,1,cv2.BORDER_CONSTANT,value=0)>127).astype(np.uint8),cv2.DIST_L2,5)[1:-1,1:-1];M=cv2.GaussianBlur(M,(0,0),1.1)/255
    yy=np.arange(hh)[:,None];in_=np.clip((yy-q(0,ct)[1])/6,0,1)
    ao=1-(1-np.clip(D/20,0,1))**2*.62*np.clip((yy-44*4)/14,0,1)
    a=h[...,3];rgb=h[...,:3]*ao[...,None]
    sh=cv2.GaussianBlur(np.roll(np.roll(a,9,0),4,1),(0,0),5)*.62*in_
    A=a+sh*(1-a);C=np.where(A[...,None]>1e-4,rgb*a[...,None]/np.maximum(A,1e-4)[...,None],0);A*=M
    im=Image.fromarray((np.dstack([C[...,2::-1],A])*255).clip(0,255).astype(np.uint8));im.save(SITE/f'hardware/hanger-in-{k}.webp',lossless=True)
G={}
for f in sorted(GARMENTS,key=lambda g:g not in LEAD):
    p=cv2.cvtColor(np.array(Image.open(ROOT/f'brand-assets/garments/{f}.webp').convert('RGBA')),cv2.COLOR_RGBA2BGRA);k=GARMENTS[f];H,W=p.shape[:2]
    if f in FIX:
        m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(FIX[f])],255,cv2.LINE_AA);p[...,3]=np.maximum(p[...,3],cv2.GaussianBlur(m,(0,0),.9))
    if k is None:
        b_,g_,r_=[p[...,i].astype(int) for i in range(3)];bad=((r_-b_)>(60 if f in CREAM else 22))
        a=np.where(bad,0,p[...,3]).astype(np.uint8);e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7))
        h=(a>127).astype(np.uint8);h=cv2.morphologyEx(cv2.morphologyEx(h,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)),cv2.MORPH_OPEN,e)
        n,l,st,_=cv2.connectedComponentsWithStats(h);h=(l==1+st[1:,4].argmax()).astype(np.uint8)*255
        p[...,3]=np.minimum(p[...,3],cv2.GaussianBlur(h,(0,0),1))
        x0,y0,x1,y1=WAIST[f];cx,wt=(x0+x1)/2,(y0+y1)/2;RM=cv2.getRotationMatrix2D((cx,wt),np.degrees(np.arctan2(y1-y0,x1-x0)),1);RM[0,2]+=60;RM[1,2]+=20
        q=p.astype(np.float32);q[...,:3]*=q[...,3:]/255;q=cv2.warpAffine(q,RM,(W+120,H+60),flags=cv2.INTER_CUBIC);q[...,:3]=q[...,:3]/np.maximum(q[...,3:],1)*255;p=q.clip(0,255).astype(np.uint8);cx+=60;wt+=20
    elif k in HOODS:
        n=.285*H;top=n-n*.31;Y=np.arange(H,dtype=np.float32);src=np.where(Y<n,n-(n-Y)/.31,Y).astype(np.float32)
        my=np.repeat(src[:,None],W,1);mx=np.repeat(np.arange(W,dtype=np.float32)[None],H,0);p=cv2.remap(p,mx,my,cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    im=Image.fromarray(cv2.cvtColor(p,cv2.COLOR_BGRA2RGBA));bx,by,X2,Y2=im.getchannel('A').point(lambda v:255*(v>40)).getbbox();bw,bh=X2-bx,Y2-by
    if k in FAM:
        z=W/REF[k];cx,wt=FAM[k][0]*z,FAM[k][1]*z
        if k not in U: U[k]=bw/300/z;ov(k,U[k],H/z)
        unit=U[k]*z;cw,cc,wy=160,80,48.2
    else: unit=bw/150;cw,cc,wy=130,65,55.5
    pegy=wt+(9.5-wy)*unit
    im=im.crop((bx,by,X2,Y2));im.save(SITE/f'garments/{f}.webp',quality=94,method=6)
    G[f]=dict(width=bw,height=bh,hanger=f'hanger-in-{k}' if k in FAM else 'hanger-clip',left=round((cx-cc*unit-bx)/bw*100,2),top=round((wt-wy*unit-by)/bh*100,2),hangerWidth=round(cw*unit/bw*100,2),drop=round((by-pegy)/bw*100,2),shift=round(50-(cx-bx)/bw*100,2))
(ROOT/'apps/site/src/components/garment').mkdir(parents=True,exist_ok=True)
(ROOT/'apps/site/src/components/garment/fits.json').write_text(json.dumps({g:G[g] for g in GARMENTS},indent=2)+'\n',encoding='utf8')
print(len(G),'garments seated')
