"""src/assets/flat-charm-*.jpg -> src/assets/cut-charm-*.webp: transparent background, mirror glass kept. Needs rembg, opencv-python, numpy, Pillow."""
import glob,os,cv2,numpy as np
from PIL import Image
from rembg import remove,new_session
A=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src/assets');s=new_session('isnet-general-use')
for f in sorted(glob.glob(A+'/flat-charm-*.jpg')):
    im=Image.open(f).convert('RGB');a=np.array(remove(im,session=s))[...,3]
    n,lab=cv2.connectedComponents((a<128).astype('uint8'));glass=(lab==lab[640,510]).astype('uint8');assert glass.any() and lab[640,510]!=lab[0,0]
    glass=cv2.dilate(glass,np.ones((9,9),'uint8'));a=np.maximum(a,glass*255)
    # largest object only
    n,lab,st,_=cv2.connectedComponentsWithStats((a>20).astype('uint8'));a[lab!=1+st[1:,4].argmax()]=0
    o=Image.fromarray(np.dstack([np.array(im),a]));o=o.crop(o.getbbox());o.thumbnail((400,400),Image.LANCZOS);o.save(f'{A}/cut-{os.path.basename(f)[5:-4]}.webp',quality=88)
