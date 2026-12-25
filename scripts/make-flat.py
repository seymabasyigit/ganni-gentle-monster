"""Evens out studio backdrops so product photos sit on the product page's single grey. src/assets/X.jpg -> src/assets/flat-X.jpg"""
import cv2,numpy as np,os,sys
A=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src/assets/');P=242
def flat(im):
    h,w=im.shape[:2];s=cv2.resize(im,(160,round(160*h/w)),interpolation=cv2.INTER_AREA).astype(np.float32);H,W=s.shape[:2]
    y,x=np.mgrid[0:H,0:W];xx=x/W*2-1;yy=y/H*2-1
    ok=(s.max(2)-s.min(2)<14)&(s.min(2)>165)&((np.abs(xx)>.8)|(np.abs(yy)>.62))
    B=np.stack([np.ones_like(xx),xx,yy,xx*yy,xx*xx,yy*yy],-1);g=np.ones((H,W,3),np.float32)
    for c in range(3):
        m=ok.copy();f=np.full((H,W),P,np.float32)
        for _ in range(4):
            f=B@np.linalg.lstsq(B[m],s[...,c][m],rcond=None)[0];m=ok&(np.abs(s[...,c]-f)<8)
        g[...,c]=P/np.clip(f,120,255)
    return np.clip(im*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC),0,255).astype(np.uint8)
if __name__=='__main__':
    for n in sys.argv[1:]: cv2.imwrite(A+f'flat-{n}.jpg',flat(cv2.imread(A+n+'.jpg')),[1,86])
