"""src/assets/slider-0N.jpg -> slider-0N-m.jpg: square phone pictures at the full height of the original. Slide 6 needs more width to
hold all three people, so there the bare ceiling is lengthened a little; nobody in the picture is touched. Needs opencv-python."""
import os,cv2,numpy as np
A=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src/assets');S=1080
CENTER={1:.5,2:.53,3:.5,4:.5,5:.5,7:.5,8:.5} # middle of the crop, as a share of the width
def save(n,o):cv2.imwrite(f'{A}/slider-0{n}-m.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,84])
for n,m in CENTER.items():
    im=cv2.imread(f'{A}/slider-0{n}.jpg');h,w=im.shape[:2];x=int(min(max(m*w-h/2,0),w-h));save(n,cv2.resize(im[:,x:x+h],(S,S),interpolation=cv2.INTER_AREA))
c=cv2.imread(A+'/slider-06.jpg')[:,430:1806];h=round(c.shape[0]*S/c.shape[1]);top=S-h;n=270
step=np.ones(S);t=np.linspace(0,1,n);w=1-(3*t**2-2*t**3);step[:n]=1-w*top/w.sum();assert step.min()>.1
r=np.cumsum(step);r=(r-r[0])*(c.shape[0]-1)/(r[-1]-r[0])
xs=np.tile(np.linspace(0,c.shape[1]-1,S,dtype='float32'),(S,1));ys=np.repeat(r.astype('float32')[:,None],S,1)
save(6,cv2.remap(cv2.GaussianBlur(c,(0,0),.6),xs,ys,cv2.INTER_CUBIC))
