"""public/media/*.mp4 -> src/frames/*.txt, one base64 WebP per line. Used by `npm run build:single`."""
import cv2,base64,glob,io,os
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.makedirs(R+'/src/frames',exist_ok=True)
for p in sorted(glob.glob(R+'/public/media/*.mp4')):
    n=os.path.basename(p)[:-4];step=2 if n=='blindbox-unbox' else 1;c=cv2.VideoCapture(p);out=[];i=0
    while True:
        ok,f=c.read()
        if not ok:break
        if i%step==0:
            f=cv2.resize(f,(1120,630),interpolation=cv2.INTER_AREA);b=io.BytesIO();Image.fromarray(f[...,::-1]).save(b,'WEBP',quality=70,method=2);out.append(base64.b64encode(b.getvalue()).decode())
        i+=1
    open(f'{R}/src/frames/{n}.txt','w').write('\n'.join(out));print(n,len(out),'of',i,os.path.getsize(f'{R}/src/frames/{n}.txt')//1000,'KB')
