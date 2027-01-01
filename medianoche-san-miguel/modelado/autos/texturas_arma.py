import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter as gf
D='/tmp/claude-tool-results/763178ae-6583-5fe0-bc10-ded06fd2de68/mcp-remote-browser-blob-'
O='/home/claude/v2/texturas/'
def lee(n,N=1024):
    im=Image.open(D+n).convert('RGB');w,h=im.size;x0=149;im=im.crop((x0,0,x0+959,min(h,959)));return np.asarray(im.resize((N,N),Image.LANCZOS)).astype(np.float32)/255
def lum(a):return a@np.array([.3,.59,.11],np.float32)
def borde(a,m=24):  # empareja los bordes: el recorte pudo perder algún píxel
    N=a.shape[0];w=np.ones(N);w[:m]=np.linspace(0,1,m);w[-m:]=np.linspace(1,0,m);b=np.roll(a,N//2,0);W=w[:,None] if a.ndim==2 else w[:,None,None];a=a*W+b*(1-W)*1+0;b=np.roll(a,N//2,1);W=w[None,:] if a.ndim==2 else w[None,:,None];return a*W+b*(1-W)
def plano(l,s=90):return l/gf(l,s,mode='wrap')        # sin manchas grandes: no se nota la repetición
def normal(h,k):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;n=np.sqrt(gx*gx+gy*gy+1);return -gx/n,-gy/n
def sale(n,nx,ny,l,N=1024,q=86):
    A=np.stack([nx*.5+.5,ny*.5+.5,np.clip(l*.5,0,1)],-1);Image.fromarray((np.clip(A,0,1)*255+.5).astype(np.uint8)).resize((N,N),Image.LANCZOS).save(O+n,quality=q,subsampling=0);print(n,'lum',l.mean().round(3),l.std().round(3))
# asfalto: foto y relieve de la misma superficie
a=borde(lee('1798835471669-42gc18-7301dd0f.jpg'));n=borde(lee('1798835506705-hndtzg-6b2d06ca.jpg'));l=plano(lum(a))
nx,ny=(n[...,0]-.5)*2,(n[...,1]-.5)*2;nx-=nx.mean();ny-=ny.mean();mx,my=normal(gf(l,.7,mode='wrap'),.5);l=1+(l-1)*1.15
sale('asfalto.jpg',np.clip(nx*1.6+mx,-1,1),np.clip(-ny*1.6+my,-1,1),l)
# hormigón: rayado y poros del escaneo, más árido fino
h=plano(lum(borde(lee('1798835507339-j7tnjh-727bb18e.jpg'))));r=np.random.default_rng(4);g=r.normal(size=h.shape);f=gf(g,.9,mode='wrap')*1.0+gf(r.normal(size=h.shape),2.6,mode='wrap')*1.6;h=1+(h-1)*1.5+f*.13
po=gf((r.random(h.shape)>.9988).astype(np.float32),1.5,mode='wrap')*14;h=h-np.clip(po,0,.45);nx,ny=normal(h,.75);sale('hormigon.jpg',nx,ny,h)
# vereda: baldosa vainilla de 20 cm, tres barras por lado, sobre el mismo cemento. 8 x 8 baldosas
N=1024;B=N//8;H=np.zeros((N,N),np.float32);C=np.ones((N,N),np.float32);yy,xx=np.mgrid[0:B,0:B]/B
def liso(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
for i in range(8):
  for j in range(8):
    u,v=(xx,yy) ;k=(u*6)%1;t=liso(.06,.2,k)*liso(.94,.8,k)*liso(.03,.09,v)*liso(.97,.91,v);m=liso(0,.035,np.minimum(np.minimum(u,1-u),np.minimum(v,1-v)));q=r.random();H[i*B:i*B+B,j*B:j*B+B]=(t*.55+.45)*m+(q-.5)*.06;C[i*B:i*B+B,j*B:j*B+B]=(.86+.26*r.random())*(.55+.45*m)*(.84+.16*t)
    if r.random()<.05: C[i*B:i*B+B,j*B:j*B+B]*=.8
H=gf(H,1,mode='wrap');nx,ny=normal(H,3.2);hx,hy=normal(h,.5);sale('vereda.jpg',np.clip(nx+hx,-1,1),np.clip(ny+hy,-1,1),C*(1+(h-1)*.8))
# corteza y ladrillo: color de verdad, emparejado
def color(n,src,N,s,mez,q=84):
    a=borde(lee(src));l=lum(a)[...,None];g=gf(l[...,0],s,mode='wrap')[...,None];a=a/g*.5;a=a*(1-mez)+(l/g*.5)*mez;Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).resize((N,N),Image.LANCZOS).save(O+n,quality=q);print(n)
color('corteza.jpg','1798835490065-1le6dk-ed5b81b0.jpg',512,60,.55)
color('ladrillo.jpg','1798835508711-kmcbb2-28648ae1.jpg',1024,140,.25)
color('pasto.jpg','1798835491469-k56je1-6399c39a.jpg',1024,80,.1)
m=Image.new('RGB',(1536,1024))
for i,n in enumerate(['asfalto','hormigon','vereda','corteza','ladrillo','pasto']):m.paste(Image.open(O+n+'.jpg').resize((512,512)),(i%3*512,i//3*512))
m.save('/tmp/tx/hoja.jpg')
