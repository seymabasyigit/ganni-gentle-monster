"""Recolours the glossy arm tips of set-puppy.jpg (same pixels in all three set photos). Shape comes from the alpha of an existing tips layer."""
import cv2,numpy as np,os
A=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src/assets/')
src=[f for f in('tips-pink.webp','tips-fuchsia.webp') if os.path.exists(A+f)][0]
a=cv2.imread(A+src,cv2.IMREAD_UNCHANGED)[...,3];p=cv2.imread(A+'set-puppy.jpg').astype(np.float32)
L=p@np.array([.114,.587,.299],np.float32)
# the rim is mixed with the backdrop in the photo: rebuild it from the tip's own inside, or pale colours get a white halo
core=(cv2.erode(a,np.ones((11,11),np.uint8))>200).astype(np.float32);k=(31,31)
inside=cv2.GaussianBlur(L*core,k,0)/np.maximum(cv2.GaussianBlur(core,k,0),1e-3);L=np.where(core>0,L,np.minimum(L,np.clip(inside,20,90)))
hexrgb=lambda h:np.array([int(h[i:i+2],16) for i in(5,3,1)],np.float32)
# brightness in the photo -> colour: shadow, body, soft light, highlight
T=[4,22,48,80,115,170]
C={'brown':['#120b08','#241711','#38251c','#5b4133','#927868','#d8c9bf'],
   'blue': ['#6483a0','#86a5c1','#a9c5dd','#c3d9ea','#dfecf6','#ffffff'],
   'pink': ['#a86076','#cd8499','#e6a5b6','#f0bfcb','#f9dde4','#ffffff']}
for n,c in C.items():
    c=np.stack([hexrgb(x) for x in c]);o=np.stack([np.interp(L,T,c[:,k]) for k in range(3)],-1)
    cv2.imwrite(A+f'tips-{n}.webp',np.dstack([o,a]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
