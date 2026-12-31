"""Uso: python3 armar.py  →  ../autos/208.js  (completa y liviana, con las guías para apoyar el tuning)"""
import subprocess,sys,os,pickle,json,base64,numpy as np
"""python3 armar.py "Uno"  arma otro auto desde su ficha (fichas.py)"""
AUTO=os.environ.get('AUTO') or (sys.argv[1] if len(sys.argv)>1 and not sys.argv[1].endswith('.pkl') else ''); NOM=AUTO or '208'
if AUTO: os.environ['AUTO']=AUTO
ARCH=''.join(c for c in NOM.lower().replace('ú','u').replace('é','e').replace('á','a') if c.isalnum())
if len(sys.argv)>1 and sys.argv[1].endswith('.pkl'):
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
    J=10 if AUTO else 6; J=8 if AUTO else 6; vt_=gv[J]
    if AUTO:
        z0_,z1_=zT+.0,zN; yA,yB=piA-.0,float(max(hb,ht,hg))+.02; zh0=zC-.35; zh1=zN-.08; sF_,sT_=SM,SR; Fy=(piA+.004,yvF(.486),hn); Ty=(piT+.004,yvT(.45),float(bel(zT))); xh1=W-.09; xt_=.12
    else: z0_,z1_=-1.9,2.02; yA,yB=.18,1.; zh0,zh1=.60,2.02; sF_=sT_=1.03; Fy=(.178,.462,.762); Ty=(.288,.57,.945); xh1=.78
    def frente(sm,yb,ym,yt,rev):
        R=[]
        for s in np.linspace(0,1,33):
            a=s*sm; u=np.interp(LARGO-a if rev else a,(dUu if AUTO else dU),fU); q=tensor(P0,[u],np.linspace(0,vt_,80))[0]; yy=np.r_[np.linspace(yb,ym,13),np.linspace(ym,yt,13)[1:]]; yy=np.clip(yy,q[0,1],None); R.append([[abs(np.interp(y,q[:,1],q[:,0])) if s else 0.,y,np.interp(y,q[:,1],q[:,2])] for y in yy])
        return np.array(R)
    FR=frente(sF_,*Fy,False); TR=frente(sT_,*Ty,True)
    if AUTO and A['pbm']!='cromo': # el paragolpes sobresale: las piezas de tuning se apoyan encima
        for Q_,e,Y in((FR,1,Yb),(TR,-1,Yt)):
            t_=np.gradient(Q_,axis=0); n_=np.stack([-t_[...,2],0*t_[...,0],t_[...,0]],-1)*e; n_/=np.linalg.norm(n_,axis=2,keepdims=True)+1e-9; n_[0,:,0]=0; Q_+=n_*((vo*ss(Y+.001,Y-.05,Q_[...,1])+.006)*(Q_[...,1]<Y))[...,None]
    zz=np.linspace(z0_,z1_ if AUTO else 2.0,79); yy=np.linspace(yA,yB,42); C=COST; ok=(C.n[:,0]>.12); K_=cKDTree(np.c_[C.p[ok][:,2],C.p[ok][:,1]]); dd,kk=K_.query(np.stack(np.meshgrid(zz,yy,indexing='ij'),-1).reshape(-1,2),k=3); w=1/(dd+1e-4); LA=((C.p[ok][:,0][kk]*w).sum(1)/w.sum(1)).reshape(79,42)
    xh=np.linspace(0,xh1,27); zh=np.linspace(zh0,zh1,48); H=CAPO; K_=cKDTree(H.p[:,[0,2]]); dd,kk=K_.query(np.stack(np.meshgrid(xh,zh,indexing='ij'),-1).reshape(-1,2),k=4); w=1/(dd+1e-4); CP=((H.p[:,1][kk]*w).sum(1)/w.sum(1)).reshape(27,48)
    bo=tensor(P0,np.linspace(gu[0],gu[-1] if AUTO else gu[17],200),[0,vt_]); o=np.argsort(bo[:,0,2]); o6=np.argsort(bo[:,1,2]); z1=np.linspace(z0_,z1_,60)
    F=[np.interp(z1,bo[o,0,2],bo[o,0,1]),np.interp(z1,bo[o6,1,2],bo[o6,1,1]),np.array([LA[np.argmin(abs(zz-z))].max() for z in z1]),np.interp(z1,bo[o6,1,2],bo[o6,1,0])]
    META=None
    if AUTO:
        r_=lambda L:[round(float(x),4) for x in L]
        def Q4(P,q,g):
            if P:
                x=[p[0] for p in P]; a,b=min(x),max(x); pl=Polygon(P); R=[]
                for t in(.08,.88): l=pl.intersection(LineString([(a+(b-a)*t,-1),(a+(b-a)*t,2)])).bounds; R.append((a+(b-a)*t,l[1],l[3]))
                q=[R[0][0],R[0][1],R[0][0],R[0][2],min(.99,R[1][0]),R[1][2],min(.99,R[1][0]),R[1][1]]
            return [v if i%2==0 else g(v) for i,v in enumerate(q)]
        gv_=lambda f_:min(.985,f_/.45*.5 if f_<.45 else .5+(f_-.45)/.55*.5)
        META=dict(q=round(.33/RR,5),dz=round(la/2-vd-ba/2,4),r=r_([z0_,z1_,yA,yB,xh1,zh0,zh1]),zt=round(float(zT),4),pv=[.40 if A['pbm']=='cromo' else .42 if A.get('tP') else .5 if A.get('toma') is None or A['toma'][3]<.2 else .42,A['patt']],
          pi={'capo':r_([0,hc,zC-.10]),'paragolpe_d':r_([-W*.9,.5,zf+.25]),'paragolpe_t':r_([W*.88,.5,zr-.35]),'puerta_d':r_([W,.6,zD-.01]),'puerta_t':r_([W,.6,zB]),'porton':r_([0,al-.05,zT+dt+.05] if not SED else [0,Yt+.01,zT+.03] if A.get('caja') else [0,hg+.01,zT+dl-.03]),'espejo':r_([eb[0]+.02,eb[1]+.02,zA8-.12])},fq=r_(Q4(A.get('fP'),A['faro'][:8],lambda v:v)),cq=r_(Q4(A.get('cP'),[A['cola'][0],A['cola'][2],A['cola'][0],A['cola'][3],A['cola'][1],A['cola'][3],A['cola'][1],A['cola'][2]],gv_)),cb=int(A['pbm']=='cromo'),se=2 if A.get('caja') else int(SED),pz=round(float(piT+.30),3),po=.016 if A['pbm']=='pintura' and not A.get('pbs') else .088 if A['pbm']=='cromo' else .005)
    pickle.dump(dict(P=P,FR=FR,TR=TR,LA=LA,CP=CP,F=F,META=META),open(sys.argv[1],'wb')); sys.exit()
def corre(sal,**e): subprocess.run([sys.executable,'armar.py',sal],env={**os.environ,**e},check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); return pickle.load(open(sal,'rb'))
A=corre('/tmp/a_%s.pkl'%ARCH,DET='.55' if AUTO else '.8'); B=corre('/tmp/b_%s.pkl'%ARCH,DET='.35',LIV='1')
b=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode(); EX_=round(max([2.3]+[float(np.abs(m.p).max())+.01 for X in(A,B) for _,_,m in X['P']]),6); ESC=EX_/32767
def lista(X):
    R=[];n=0
    for p,mat,m in X['P']:
        # vértices repetidos afuera
        k=np.c_[np.round(m.p/ESC),np.round(np.nan_to_num(m.n)*32767)].astype(int); u,iv=np.unique(k,axis=0,return_inverse=True); iv=iv.ravel(); t=iv[m.t]; assert len(u)<65536,p
        R.append([p,mat,b(u[:,:3],'<i2'),b(np.clip(u[:,3:],-32767,32767),'<i2'),b(t,'<u2')]); n+=len(t)
    return R,n
LA_,na=lista(A); LB_,nb=lista(B); r=lambda x:np.round(np.asarray(x),4).tolist()
o=dict(FR=r(A['FR']),TR=r(A['TR']),LA=r(A['LA']),CP=r(A['CP']),F=r(A['F']),l=LB_)
if A['META']: o['m']=dict(A['META'],e=round(EX_,6))
os.makedirs('../autos',exist_ok=True); J_=lambda x:json.dumps(x,separators=(',',':'))
# dos archivos: la liviana con las guías carga siempre; la completa, sólo cuando hace falta
open('../autos/%s.js'%ARCH,'w').write('/* SMU · carrocería por piezas (modelado/autos) */(window.CHAPAS=window.CHAPAS||{})[%s]='%json.dumps(NOM,ensure_ascii=False)+J_(o)+';\n')
open('../autos/%s-c.js'%ARCH,'w').write('/* SMU · piezas completas */CHAPAS[%s].c='%json.dumps(NOM,ensure_ascii=False)+J_(LA_)+';\n')
print(NOM,'completa',na,'liviana',nb,os.path.getsize('../autos/%s.js'%ARCH)//1024,'+',os.path.getsize('../autos/%s-c.js'%ARCH)//1024,'KB')
c={}
for p,mat,m in A['P']: c[p]=c.get(p,0)+len(m.t)
print(sorted(c.items(),key=lambda x:-x[1])[:14])
