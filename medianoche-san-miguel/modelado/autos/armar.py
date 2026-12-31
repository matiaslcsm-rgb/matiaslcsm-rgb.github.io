"""Uso: python3 armar.py  →  ../autos/208.js  (completa y liviana, con las guías para apoyar el tuning)"""
import subprocess,sys,os,pickle,json,base64,numpy as np
NOM,MOD='208','motor'
if len(sys.argv)>1:
    from motor import *
    d={}
    for mat,m,p,s in O:
        if LIV and p in('motor','interior') and mat!='tapiz': continue
        if s==2: d.setdefault((p+'_i',mat),[]).append(m); d.setdefault((p+'_d',mat),[]).append(espejo(m))
        else: d.setdefault((p,mat),[]).extend([m,espejo(m)] if s==1 else [m])
    P=[(p,mat,unir([Malla(x.p,x.t,x.n) for x in L if len(x.t)])) for (p,mat),L in d.items() if any(len(x.t) for x in L)]
    if LIV: # todo junto por material
        e={}
        for p,mat,m in P: e.setdefault('pintura' if mat=='pintura' else mat,[]).append(m)
        CU=dict(pintura=3800,negro=1500,vidrio=700,vidriofaro=260,oscuro=900,plastico=500,plata=300,luz=160,rojo=160,tapiz=700)
        P=[]
        for mat,L in e.items(): m=unir(L); m.entero=True; P.append(('todo',mat,aliviar(m,CU.get(mat,200))))
    # guías: trompa y cola como función de [costado, altura], medio ancho del costado y altura del capó
    iv=np.linspace(0,gv[6],60)
    def frente(sm,yb,ym,yt,rev):
        R=[]
        for s in np.linspace(0,1,33):
            a=s*sm; u=np.interp(LARGO-a if rev else a,dU,fU); q=tensor(P0,[u],np.linspace(0,gv[6],80))[0]; yy=np.r_[np.linspace(yb,ym,13),np.linspace(ym,yt,13)[1:]]; yy=np.clip(yy,q[0,1],None); R.append([[abs(np.interp(y,q[:,1],q[:,0])) if s else 0.,y,np.interp(y,q[:,1],q[:,2])] for y in yy])
        return np.array(R)
    FR=frente(1.03,.178,.462,.762,False); TR=frente(1.03,.288,.57,.945,True)
    zz=np.linspace(-1.9,2.0,79); yy=np.linspace(.18,1.0,42); C=COST; ok=(C.n[:,0]>.12); A=cKDTree(np.c_[C.p[ok][:,2],C.p[ok][:,1]]); dd,kk=A.query(np.stack(np.meshgrid(zz,yy,indexing='ij'),-1).reshape(-1,2),k=3); w=1/(dd+1e-4); LA=((C.p[ok][:,0][kk]*w).sum(1)/w.sum(1)).reshape(79,42)
    xh=np.linspace(0,.78,27); zh=np.linspace(.60,2.02,48); H=CAPO; A=cKDTree(H.p[:,[0,2]]); dd,kk=A.query(np.stack(np.meshgrid(xh,zh,indexing='ij'),-1).reshape(-1,2),k=4); w=1/(dd+1e-4); CP=((H.p[:,1][kk]*w).sum(1)/w.sum(1)).reshape(27,48)
    bo=tensor(P0,np.linspace(gu[0],gu[17],200),[0,gv[6]]); o=np.argsort(bo[:,0,2]); o6=np.argsort(bo[:,1,2]); z1=np.linspace(-1.9,2.02,60)
    F=[np.interp(z1,bo[o,0,2],bo[o,0,1]),np.interp(z1,bo[o6,1,2],bo[o6,1,1]),np.array([LA[np.argmin(abs(zz-z))].max() for z in z1]),np.interp(z1,bo[o6,1,2],bo[o6,1,0])]
    pickle.dump(dict(P=P,FR=FR,TR=TR,LA=LA,CP=CP,F=F),open(sys.argv[1],'wb')); sys.exit()
def corre(sal,**e): subprocess.run([sys.executable,'armar.py',sal],env={**os.environ,**e},check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); return pickle.load(open(sal,'rb'))
A=corre('/tmp/a.pkl',DET='.8'); B=corre('/tmp/b.pkl',DET='.35',LIV='1')
b=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode(); ESC=2.3/32767
def lista(X):
    R=[];n=0
    for p,mat,m in X['P']:
        # vértices repetidos afuera
        k=np.c_[np.round(m.p/ESC),np.round(np.nan_to_num(m.n)*32767)].astype(int); u,iv=np.unique(k,axis=0,return_inverse=True); iv=iv.ravel(); t=iv[m.t]; assert len(u)<65536,p
        R.append([p,mat,b(u[:,:3],'<i2'),b(np.clip(u[:,3:],-32767,32767),'<i2'),b(t,'<u2')]); n+=len(t)
    return R,n
LA_,na=lista(A); LB_,nb=lista(B); r=lambda x:np.round(np.asarray(x),4).tolist()
o=dict(FR=r(A['FR']),TR=r(A['TR']),LA=r(A['LA']),CP=r(A['CP']),F=r(A['F']),c=LA_,l=LB_)
os.makedirs('../autos',exist_ok=True); open('../autos/%s.js'%NOM,'w').write('/* SMU · carrocería por piezas (modelado/autos) */(window.CHAPAS=window.CHAPAS||{})[%s]='%json.dumps(NOM)+json.dumps(o,separators=(',',':'))+';\n')
print('completa',na,'liviana',nb,os.path.getsize('../autos/%s.js'%NOM)//1024,'KB')
c={}
for p,mat,m in A['P']: c[p]=c.get(p,0)+len(m.t)
print(sorted(c.items(),key=lambda x:-x[1])[:14])
