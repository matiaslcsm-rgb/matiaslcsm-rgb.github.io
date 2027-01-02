import json,base64,glob,numpy as np,fast_simplification as fs,io
from PIL import Image
from scipy.ndimage import grey_closing,gaussian_filter,map_coordinates,distance_transform_edt,binary_opening,label
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
E=170
def im(r,v,m):
    W,H,b=r[v+str(m)];return np.frombuffer(base64.b64decode(b),np.uint8).reshape(H,W,4)[::-1].astype(np.float32)
def prof(r,v):
    a=im(r,v,2);d=(a[...,0]+a[...,1]/255)/255;ok=a[...,3]>0;return np.where(ok,5-d*10 if 0 else 10-(5+d*10),-9.),ok   # distancia al centro, hacia la cámara
def solido(r):
    g=.02;xs=np.arange(0,1.3,g);ys=np.arange(-.06,2.2,g);zs=np.arange(-3.1,3.1,g);X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij')
    f=lambda D,c,l:map_coordinates(D,[l,c],order=0,mode='constant',cval=-9)
    L,_=prof(r,'lado');Tt,_=prof(r,'top');F,_=prof(r,'fre');C,_=prof(r,'cola')
    # cámaras a distancia 10 del origen
    wi=f(L,(3.2-Z)*E,(2.4-Y)*E);hi=f(Tt,(Z+3.2)*E,(1.4-X)*E);fz=f(F,(X+1.4)*E,(2.4-Y)*E);cz=f(C,(1.4-X)*E,(2.4-Y)*E)
    s=(X<=wi)&(Y<=hi)&(Z<=fz)&(-Z<=cz)
    s=np.concatenate([s[:0:-1],s],0);s=binary_opening(binary_opening(s,iterations=1),np.ones((6,1,1)));n,q=label(s);s=n==(np.bincount(n.ravel())[1:].argmax()+1)
    global SUA;SUA=(np.pad(gaussian_filter(s.astype(np.float32),2.6),2),g,np.array([-xs[-1],ys[0],zs[0]]));v=np.pad(gaussian_filter(s.astype(np.float32),1.15),2);V,fc,N,_=marching_cubes(v,.5);V=(V-2)*g+np.array([-xs[-1],ys[0],zs[0]]);return V,fc[:,::-1]
import pymeshlab,os
NIV=[int(x) for x in os.environ.get('NIV','2800,920,210').split(',')];SAL=os.environ.get('SAL','/home/claude/v2/calle.js')
def malla(V,f,n):
    m=pymeshlab.MeshSet();m.add_mesh(pymeshlab.Mesh(V.astype(np.float64),f.astype(np.int32)));m.meshing_decimation_quadric_edge_collapse(targetfacenum=n,preservenormal=True,preservetopology=True,optimalplacement=True,planarquadric=True,qualitythr=.35)
    c=m.current_mesh();return c.vertex_matrix(),c.face_matrix().astype(np.int32)
CW,CH=384,464   # celda por auto: lado, techo, frente|cola
def celda(r):
    zm=max(np.where(im(r,'lado',2)[...,3].max(0)>0)[0].ptp() if hasattr(np.ndarray,'ptp') else np.ptp(np.where(im(r,'lado',2)[...,3].max(0)>0)[0]),1)/E
    k=(CW-8)/ (zm+.1)   # píxeles por metro
    col=np.nonzero(im(r,'lado',2)[...,3].max(0)>0)[0];z1=3.2-col[0]/E+.05;z0=3.2-col[-1]/E-.05
    A=np.zeros((CH,CW,3));M=np.zeros((CH,CW,3));R={}
    def pone(v,x0,x1,y0,y1,X,Y,esp=None):  # recorte en metros del dibujo -> celda
        w,h=int(round((x1-x0)*k)),int(round((y1-y0)*k))
        for D,m in((A,0),(M,1)):
            a=im(r,v,m);al=a[...,3]>0;a=a[...,:3]*al[...,None]
            i=distance_transform_edt(~al,return_distances=False,return_indices=True);a=a[i[0],i[1]]
            a=grey_closing(a,(9,9,1)) if v=='top' else a;c=Image.fromarray(a.astype(np.uint8)).crop((round(x0*E),round(y0*E),round(x1*E),round(y1*E))).resize((w,h),Image.LANCZOS);D[Y:Y+h,X:X+w]=np.asarray(c)[:CH-Y,:CW-X]
        R[v]=(X,Y,x0,y0);return h
    yt=2.4-(np.nonzero(im(r,'lado',2)[...,3].sum(1)>255*25)[0][0]/E)+.04;ht=yt+.03;wx=1.0
    h1=pone('lado',3.2-z1,3.2-z0,2.4-yt,2.43,4,2);h2=pone('top',z0+3.2,z1+3.2,1.4-wx,1.4+wx,4,h1+6);
    y3=h1+h2+10;k3=k;h3=CH-y3-2;
    global _e
    w3=(CW-12)/2;kk=min(w3/(2*wx),h3/ht);R['kk']=kk
    def pone3(v,X):
        w,h=int(2*wx*kk),int(ht*kk)
        for D,m in((A,0),(M,1)):
            a=im(r,v,m);al=a[...,3]>0;a=a[...,:3]*al[...,None];i=distance_transform_edt(~al,return_distances=False,return_indices=True);a=a[i[0],i[1]]
            D[y3:y3+h,X:X+w]=np.asarray(Image.fromarray(a.astype(np.uint8)).crop((round((1.4-wx)*E),round((2.4-yt)*E),round((1.4+wx)*E),round(2.43*E))).resize((w,h),Image.LANCZOS))
        R[v]=(X,y3)
    pone3('fre',4);pone3('cola',int(w3)+8);R.update(k=k,yt=yt,z0=z0,z1=z1,wx=wx);return A,M,R
def uvs(V,f,R,sn=None,r=None):
    T=V[f];n0=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);n0/=np.maximum(np.linalg.norm(n0,axis=1,keepdims=True),1e-9);n=n0 if sn is None else n0*.35+sn*.65;n=n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
    e=np.stack([np.abs(n[:,0])*1.45,np.where(n[:,1]>0,n[:,1]*1.0,0),np.abs(n[:,2])*1.05],1);e[n[:,1]<-.8]=[1,0,0];cy_=T[...,1].mean(1);e[(cy_>R['yt']*.72)&(np.abs(n[:,0])>.28)&(np.abs(n[:,2])<.5)]=[1,0,0];
    if r is not None:  # una cara sólo toma la vista desde la que de verdad se la ve (si no, los pasarruedas salían pintados de trompa)
        c=T.mean(1);x_,y_,z_=c.T;sm=lambda D,cc,l:map_coordinates(D,[l,cc],order=0,mode='constant',cval=-9);ax=np.abs(x_)
        di=[sm(prof(r,'lado')[0],(3.2-z_)*E,(2.4-y_)*E)-ax,sm(prof(r,'top')[0],(z_+3.2)*E,(1.4-ax)*E)-y_,np.where(n[:,2]>0,sm(prof(r,'fre')[0],(x_+1.4)*E,(2.4-y_)*E)-z_,sm(prof(r,'cola')[0],(1.4-x_)*E,(2.4-y_)*E)+z_)]
        e=e*np.stack([np.where(d<.07,1.,.12) for d in di],1);e[:,0]+=.03
    q=e.argmax(1);q=np.where(q==2,np.where(n[:,2]>0,2,3),q)
    x,y,z=T[...,0],T[...,1],T[...,2];k=R['k'];kk=R['kk'];cx=np.clip(x,-R['wx'],R['wx']);u=np.zeros(x.shape);v=np.zeros(x.shape);yt=R['yt'];yy=np.clip(y,-.02,yt)
    o=[(R['lado'][0]+(R['z1']-z)*k,R['lado'][1]+(yt-yy)*k),(R['top'][0]+(z-R['z0'])*k,R['top'][1]+(R['wx']-cx)*k),(R['fre'][0]+(cx+R['wx'])*kk,R['fre'][1]+(yt-yy)*kk),(R['cola'][0]+(R['wx']-cx)*kk,R['cola'][1]+(yt-yy)*kk)]
    for i,(a,b) in enumerate(o):s=q==i;u[s]=a[s];v[s]=b[s]
    return u,v,n0,q
if __name__=='__main__':
    fl=sorted(glob.glob('/tmp/tx/v_*.json'),key=lambda f:int(f.split('_')[-1][:-5]));fl=[f for f in fl if not os.environ.get('SOLO') or f.split('_')[-1][:-5] in os.environ['SOLO'].split(',')];NC=9;NR=-(-len(fl)//NC);AT=np.zeros((NR*CH,NC*CW,3),np.uint8);MT=AT.copy();o={};tot=0
    for c,fn in enumerate(fl):
        k=int(fn.split('_')[-1][:-5]);r=json.load(open(fn));A,M,R=celda(r);cx,cy=c%NC*CW,c//NC*CH;AT[cy:cy+CH,cx:cx+CW]=A;MT[cy:cy+CH,cx:cx+CW]=M
        V,f=solido(r);from_=V[f].mean(1);fn_=np.cross(V[f[:,1]]-V[f[:,0]],V[f[:,2]]-V[f[:,0]]);
        if (fn_*(from_-[0,.7,0])).sum()<0:f=f[:,::-1];fn_=-fn_
        B,gg,o0=SUA;gr=[np.gradient(B,axis=a) for a in range(3)];ci=((V-o0)/gg+2).T;vn=-np.stack([map_coordinates(a,ci,order=1) for a in gr],1);vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9)
        t=cKDTree(V);rr=[]
        for n in NIV:
            v,g=malla(V,f,n);N=vn[t.query(v[g].reshape(-1,3))[1]];u,w,nn,q=uvs(v,g,R,N.reshape(-1,3,3).mean(1),r)
            fnr=np.repeat(nn,3,0);mal=(N*fnr).sum(1)<.3;N[mal]=fnr[mal]
            d=np.concatenate([np.round(v[g].reshape(-1,3)/3.2*32767),np.round((u.ravel()+cx)[:,None]/(NC*CW)*32767),np.round((w.ravel()+cy)[:,None]/(NR*CH)*32767),np.round(N*120)],1).astype(np.int32)
            U,inv=np.unique(d,axis=0,return_inverse=True);inv=inv.ravel();b=U[:,:5].astype('<i2').tobytes()+U[:,5:].astype(np.int8).tobytes();b+=b'\0'*(len(b)%2)+inv.astype('<u2').tobytes();rr.append([len(U),len(inv),base64.b64encode(b).decode()]);tot+=len(b)
        o[k]=rr;print(k,r['n'],rr[0][:2],rr[1][:2],end=' | ',flush=True)
    def jp(a,z,q):
        b=io.BytesIO();i=Image.fromarray(a);i=i.resize((int(i.width*z),int(i.height*z)),Image.LANCZOS) if z!=1 else i;i.save(b,'JPEG',quality=q,optimize=True);i.save(f'/tmp/tx/at{z}.jpg',quality=q);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
    a,m=jp(AT,1,80),jp(MT,.5,76);print(AT.shape,len(a),len(m),tot)
    open(SAL,'w').write('/* Los autos de la calle: cada modelo del juego pasado a una malla liviana (cerca y lejos) y una lámina con sus vistas.\n   Por modelo: [vértices, índices, datos]: posición y lugar en la lámina (5 x int16), normal (3 x int8), índices (uint16). */\nconst CALLE_D='+json.dumps(o,separators=(',',':'))+f",\n LAMI_A='{a}',\n LAMI_M='{m}';\n")
