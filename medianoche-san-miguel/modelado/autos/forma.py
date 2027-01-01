"""Chapa de un auto a partir de su ficha: arma una grilla de puntos (trompa → costado → cola, por alturas) y de ahí las superficies."""
from base import *
import os
from fichas import F as FICHAS
AUTO=os.environ['AUTO']; A=FICHAS[AUTO]
la,an,al,ba,vd,pa,ra=A['MED']; hn,hm,hc,hb,hg,ht=A['h']; dl,dt,rs=A['cab']; SED=A['tipo']=='sedan'
RR=ra*1.05; zf,zr=ba/2,-ba/2; zN=zf+vd; zT=zN-la; W=an/2; cv=A['cv']; hom=A.get('hom',1.); cro=A.get('crown',.07)
piA,piM,piT=A.get('pi',[.18,.19,.26]); zC=zf-pa
def pchip(x,y):
    from scipy.interpolate import PchipInterpolator as Q; o=np.argsort(x); x=np.array(x)[o];y=np.array(y)[o]; g=Q(x,y,extrapolate=False); return lambda z:g(np.clip(z,x[0],x[-1]))
cE=.030+.014*hom   # el borde del capó va más bajo que su centro
zA8=zC-cv*.95; zA11=zC-rs-cv*.42
cvC=A.get('cvC',cv*.62)
zC8=zT+dl+cvC; zC11=zT+dt+cvC*.45
bel=pchip([zT,zT+.12,zr-.05,(zf+zr)/2-.1,zA8-.1,zC,zf+vd*.35,zN-.12,zN],[ht-(.02 if SED else 0),hg if not SED else ht-.012,(hg+hb)/2 if not SED else (ht*.45+hb*.55),hb,(hb+hc-cE)/2,hc-cE,hm-cE+.0*hom,hn+.006,hn])
bot=pchip([zT,zr-.2,zr+.3,zf-.3,zf+.25,zN],[piT,piT-.02,piM,piM,piM,piA])
roj=pchip([zT,zC11,(zA11+zC11)/2+.1,zA11],[al-cro-.035-.02*SED,al-cro-.028,al-cro+.012,al-cro-.018])
fr=np.array([0,.09,.22,.36,.50,.64,.78,.915,1.]); NB=8
PF=np.array(A['pf']); PS=np.array([.058,.022,.012,.004,0,.001,.006+.004*hom,.012+.018*hom,.032+.048*hom])
PR=np.array(A.get('pr',[.075,.03,.008,0,.004,.022,.028+.12*dl*(not SED),.04+.42*dl*(not SED),(dl if not SED else .075)]))
def contorno(d,n,N):
    a=(np.linspace(0,1,1500)**1.5)*np.pi/2; x=np.sin(a)**(2/n); c=np.clip(np.cos(a),0,1)**(2/n); X=np.c_[x*W,c*d]; D=np.gradient(X,axis=0); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(X,axis=0),axis=1))]; ang=np.arctan2(-D[:,1],D[:,0]); ang[0]=0; ang=np.maximum.accumulate(np.clip(ang,0,np.pi/2))
    q=.5*L/L[-1]+.5*ang/(np.pi/2); i=np.array([np.argmin(abs(q-t)) for t in np.linspace(0,1,N)]); i[-1]=len(X)-1; an_=ang[i]; an_[-1]=np.pi/2; return x[i]*W,c[i]*d,an_
NC=9
df=vd-.17; dr_=max(.30,(zr-zT)-.17)
if SED: dr_=min(dr_,dl+cvC-.12)
xF,cF,aF=contorno(df,A['nf'],NC); xR,cR,aR=contorno(dr_,A['nr'],NC)
side=[zf-.02,zf-.24]; 
if zA8>zf-.38: side=[zf+.02]
zE=zT+dr_ ; zl=[z for z in side if z>zA8+.12]+[zA8]
last=zC8 if SED else zE
n_=5; mid=list(np.linspace(zA8,last,n_+2)[1:-1]); zl+=mid
if SED: zl+= [zC8]+([(zC8+zE)/2] if zC8-zE>.24 else [])
ST=[('f',i) for i in range(NC)]+[('s',z) for z in zl]+[('r',i) for i in range(NC-1,-1,-1)]
wr=A['wr']; x8=W-PS[8]
XJ=lambda j,k=1.:{9:x8+(x8*wr-x8)*.30+.010*hom+.004,10:x8+(x8*wr-x8)*.66+.012*hom+.004,11:x8*wr}[j]*k
fj={9:.33,10:.68,11:1.}
P0=np.zeros((len(ST),12,3)); iA=NC+zl.index(zA8); iC=NC+zl.index(zC8) if SED else None
def cuerpo(cx,cz,nx,nz,PQ,zz):
    ins=PQ*nz**2+PS*nx**2; yb,yt=bot(zz),bel(zz); y=yb+(yt-yb)*fr; return np.c_[cx-nx*ins,y,cz-np.sign(zz)*nz*ins if False else cz],ins
for i,(t,k) in enumerate(ST):
    if t=='s': z=k; yb,yt=bot(z),bel(z); w=1-.012*((z)/1.3)**2; P0[i,:9]=np.c_[(W-PS)*w,yb+(yt-yb)*fr,np.full(9,z)]
    else:
        fre=t=='f'; x,c,a=(xF,cF,aF) if fre else (xR,cR,aR); nx,nz=np.sin(a[k]),np.cos(a[k]); e=1 if fre else -1; z0=(zN-df) if fre else (zT+dr_); PQ=PF if fre else PR; ins=PQ*nz**2+PS*nx**2; w=1-.012*(abs(z0)/1.3)**2
        z=z0+e*c[k]; yb,yt=bot(z),bel(z); ks=nx; P0[i,:9]=np.c_[np.maximum(x[k]*w-nx*ins,0),yb+(yt-yb)*fr,z-e*nz*ins]
        if k==0: P0[i,:,0]=0
# parante A, techo y luneta
yA=lambda j,z8,z11,y11:None
def col(z8,z11,y8,k=1.):
    y11=roj(z11); return {j:np.array([XJ(j,k),y8+(y11-y8)*fj[j]+(.012 if j<11 else 0),z8+(z11-z8)*fj[j]]) for j in(9,10,11)}
A_=col(zA8,zA11,P0[iA,8,1],.985); C_=col(zC8,zC11,P0[iC,8,1],.965) if SED else None
dU=dr_*.62
def tras(j,k):
    f_=fj[j]; ins=dl+(dt-dl)*f_-.018*np.sin(np.pi*f_)*(1 if hom>.5 else .4); y8=P0[len(ST)-1-k,8,1]; z=zT+ins+dU*(1-cR[k]/dr_); y11=roj(zT+dt)-.022*(cR[k]/dr_)+.022*(cR[k]/dr_); return np.array([xR[k]/W*XJ(j,.955),y8+(y11-y8)*f_,z])
for i,(t,k) in enumerate(ST):
    for j in(9,10,11):
        if i<iA: P0[i,j]=P0[i,8]+(A_[j]-P0[iA,8])*[1,1,.75]
        elif SED and i>iC: P0[i,j]=P0[i,8]+(C_[j]-P0[iC,8])*[1,1,.75]
        elif t=='r': P0[i,j]=tras(j,k)
        else:
            E8=P0[iC,8] if SED else P0[NC+len(zl),8]; Ej=C_[j] if SED else tras(j,NC-1); q=(k-zA8)/(E8[2]-zA8); z=A_[j][2]+(Ej[2]-A_[j][2])*q; z11=A_[11][2]+((C_[11] if SED else tras(11,NC-1))[2]-A_[11][2])*q
            y8=P0[i,8,1]; y11=roj(z11); P0[i,j]=[A_[j][0]+(Ej[0]-A_[j][0])*q**2,y8+(y11-y8)*fj[j]+(.012 if j<11 else 0),z]
N,M_=P0.shape[:2]
_m=np.array([-1,1,1.])
def ext(P): return np.concatenate([P[2:0:-1]*_m,P,P[-2:-4:-1]*_m])
def tensor(P,u,v):
    B_,_=bs(ext(P),3); X=B_(np.asarray(u,float)); B2,_=bs(X.transpose(1,0,2),3); return B2(v).transpose(1,0,2)
grev=lambda m:np.array([np.r_[[0]*3,np.arange(m-2),[m-3]*3][i+1:i+4].mean() for i in range(m)])
gu=grev(N+4)[2:N+2]; gv=grev(M_); u0,umax,vmax=gu[0],gu[-1],M_-3
def parejo(P,n,eje=0):
    f_=np.linspace(u0 if eje==0 else 0,umax if eje==0 else vmax,2400); C=tensor(P,f_,gv[[4]])[:,0] if eje==0 else tensor(P,gu[[iA+2]],f_)[0]
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]; return np.interp(np.linspace(0,d[-1],n),d,f_),d,f_
U,dUu,fU=parejo(P0,320); V,dV,fV=parejo(P0,100,1); V=np.sort(np.r_[V,gv[8]])
G=tensor(P0,U,V); G[0,:,0]=0; G[-1,:,0]=0; ARC=np.interp(U,fU,dUu); LARGO=dUu[-1]
fn=np.interp(V,gv[:9],fr); fn[V>gv[8]]=1+(V[V>gv[8]]-gv[8])
HF=piA+fn*(hn-piA); HT=piT+fn*(bel(zT)-piT)
FL=A.get('fl',.014)
def rasgos(G):
    x,y,z=G[...,0],G[...,1],G[...,2]; dx=np.zeros_like(x); c=(z<zN-.32)*(z>zT+.30)*(x>.4)
    for zz in(zf,zr): d=np.hypot(z-zz,y-RR); dx+=FL*np.exp(-((d-RR*1.25)/.07)**2)*(y>.2)*c
    n=A.get('nerv')
    if n:
        t=(y-n[0]-.018*(-z)/1.5)/.022; k=ss(zf+.35,zf-.05,z)*ss(zT+.32,zr-.15,z); dx+=k*n[1]*(1.45 if A.get('mod') else 1)*(np.exp(-np.minimum(t,0)**2/5)*(t<0)+np.exp(-t*t*1.6)*(t>=0))
    if A.get('mod') and A.get('pf') is not None and hom>.6: # nervio bajo que sube hacia atrás
        l=.335+.06*(.7-z)/1.6; t=(y-l)/.045; k=ss(zf-.42,zf-.66,z)*ss(zr+.34,zr+.55,z); dx+=k*(-.017*np.exp(-np.minimum(t,0)**2/3)*(t<0)-.017*np.exp(-t*1.2)*(t>=0))*(y<.66)
    y0=.36; t=(y-y0)/.05; k=ss(zf-.40,zf-.6,z)*ss(zr+.40,zr+.6,z); dx-=k*.010*np.exp(-t*t)
    G=G.copy(); G[...,0]+=dx*np.clip(x/.7,0,1)**2; return G
G=rasgos(G)
uu=np.repeat(ARC[:,None],len(V),1); vv=np.repeat(V[None],len(U),0); uk=np.repeat(U[:,None],len(V),1); hh=np.repeat(HF[None],len(U),0); gg=np.repeat(HT[None],len(U),0)
COST=grilla(G,{'s':uu,'v':vv,'u':uk,'h':hh,'g':gg})
def arriba(M):
    d=gu[iA]-M.a['u']
    if SED: d=np.maximum(d,M.a['u']-gu[iC])
    return np.minimum(M.a['v']-gv[8],d)
# para que el borde del parante salga limpio se corta fino
COST=cortar(COST,arriba,cerca=.6,veces=0)
def coons(a,b,c,d,n,m):
    def r(L,k):
        L=L[np.r_[True,np.linalg.norm(np.diff(L,axis=0),axis=1)>1e-6]]; w=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))]; return make_interp_spline(w/w[-1],L,k=3)(np.linspace(0,1,k))
    a,b,c,d=r(np.asarray(a,float),n),r(np.asarray(b,float),n),r(np.asarray(c,float),m),r(np.asarray(d,float),m); s=np.linspace(0,1,n)[None,:,None];t=np.linspace(0,1,m)[:,None,None]
    s=np.concatenate([s,s**2.3,s],2) # el lomo es redondo de lado a lado, no en punta
    return (1-t)*a[None]+t*b[None]+(1-s)*c[:,None]+s*d[:,None]-((1-s)*(1-t)*a[0]+s*(1-t)*a[-1]+(1-s)*t*b[0]+s*t*b[-1])
def curva(P,n=60): B_,_=bs(np.array(P,float),3); return B_(np.linspace(0,len(P)-3,n))
def linea(u1,u2,v,n=400): L=tensor(P0,np.linspace(u1,u2,n),[v])[:,0]; return L
# --- capó
bc=linea(u0,gu[iA],gv[8]); bc[0,0]=0; kE=int(np.argmin(abs(aF-np.pi/4))); ie=int(400*(gu[kE]-u0)/(gu[iA]-u0))
eA=bc[-1]; yc=hc
def arco(x1,y0,y1,z0,z1,p=2.2,n=9):  # curva de lado a lado: del centro al borde
    return [(x1*t,y0+(y1-y0)*t**p,z0+(z1-z0)*t**p) for t in np.linspace(0,1,n)]
cowl=curva(arco(eA[0],yc,eA[1],zC,eA[2],2.0)); cowl[-1]=eA
f0=bc[0]; cen=curva([f0,(0,f0[1]+(hm-f0[1])*.42,f0[2]-(f0[2]-zC)*.16),(0,hm,zC+(f0[2]-zC)*.55),(0,hm+(yc-hm)*.55,zC+(f0[2]-zC)*.26),(0,yc,zC)]); cen[0]=f0; cen[-1]=cowl[0]
CAP=coons(bc[:ie],cowl,cen,bc[ie-1:],70,90)
def capo_forma(X):
    x,z=X[...,0],X[...,2]; X=X.copy(); t=np.clip((f0[2]-z)/(f0[2]-zC),0,1); xc=.36*W+.26*W*t; k=ss(.02,.4,t)*ss(1.05,.75,t); X[...,1]+=k*(.012 if hom>.5 else .007)*ss(xc+.035,xc-.02,x); return X
CAPO=grilla(capo_forma(CAP),{'w':CAP[...,0]})
# --- parabrisas
par=tensor(P0,[gu[iA]],np.linspace(gv[8],vmax,80))[0]; tA=par[-1]
zTc=zC-rs; yTc=al-.028-cro*.18
par_t=curva(arco(tA[0],yTc,tA[1],zTc,tA[2],2.4)); par_t[-1]=tA
pc=(np.array([0,yc,zC]),np.array([0,yTc,zTc])); cp=lambda t,b:pc[0]*(1-t)+pc[1]*t+np.array([0,.8,.6])*b*np.sin(np.pi*t)
cen_p=curva([pc[0],cp(.33,.02),cp(.67,.02),pc[1]]); cen_p[0]=cowl[0]; cen_p[-1]=par_t[0]
PB=coons(cowl,par_t,cen_p,par,60,60); PARAB=grilla(PB,{'w':PB[...,0]})
BASE=dict(COST=COST,CAPO=CAPO,PARAB=PARAB)
# --- techo (y luneta y baúl en los sedanes)
zm=(zTc+zT+dt)/2; yE=al-.036-cro*.2
if SED:
    tC=linea(gu[iC],gu[iC]+1e-6,vmax,2)[0]; zEc=zT+dt; lun_t=curva(arco(tC[0],yE,tC[1],zEc,tC[2],2.4)); lun_t[-1]=tC
    cen_te=curva([par_t[0],(0,al-.006,zTc-.18),(0,al,zm+.1),(0,al-.006,zm-.35),(0,yE+.012,zEc+.12),lun_t[0]]); cen_te[0]=par_t[0]; cen_te[-1]=lun_t[0]
    TE=coons(par_t,lun_t,cen_te,linea(gu[iA],gu[iC],vmax),50,110)
    parC=tensor(P0,[gu[iC]],np.linspace(gv[8],vmax,80))[0]; eC=parC[0]; zLb=zT+dl; lun_b=curva(arco(eC[0],hg,eC[1],zLb,eC[2],2.0)); lun_b[-1]=eC
    c0,c1=lun_t[0],lun_b[0]; cl=lambda t:c0*(1-t)+c1*t+np.array([0,.8,-.6])*.018*np.sin(np.pi*t); cen_l=curva([c0,cl(.33),cl(.67),c1]); cen_l[0]=c0; cen_l[-1]=c1
    LB=coons(lun_t,lun_b,cen_l,parC[::-1],60,60); LUNETA=grilla(LB,{'w':LB[...,0]})
    bt=linea(gu[iC],umax,gv[8])[::-1]; bt[0,0]=0; ib=int(400*(gu[N-1]-gu[N-1-int(np.argmin(abs(aR-np.pi/4)))])/(umax-gu[iC])); c0=bt[0]; cen_b=curva([c0,(0,ht+.004,c0[2]+.05),(0,ht+.010,(c0[2]+zLb)/2),(0,(ht+hg)/2+.006,zLb-(zLb-c0[2])*.2),lun_b[0]]); cen_b[0]=c0; cen_b[-1]=lun_b[0]
    BB=coons(bt[:ib],lun_b,cen_b,bt[ib-1:],60,60); BAUL=grilla(BB,{'w':BB[...,0]}); BASE.update(LUNETA=LUNETA,BAUL=BAUL)
else:
    te=linea(gu[iA],umax,vmax); te[-1,0]=0; it=int(400*(gu[N-1-int(np.argmin(abs(aR-np.pi/4)))]-gu[iA])/(umax-gu[iA])); e_=te[-1]
    cen_te=curva([par_t[0],(0,al-.006,zTc-.18),(0,al,zm+.15),(0,al-.008,zm-.35),(0,max(e_[1]+.016,al-.05),e_[2]+.13),e_]); cen_te[0]=par_t[0]; cen_te[-1]=e_
    TE=coons(par_t,te[it:][::-1],cen_te,te[:it+1],50,110)
TECHO=grilla(TE,{'w':TE[...,0]}); BASE['TECHO']=TECHO
CEN=(0,.6,0)
for m in BASE.values():
    orientar(m,CEN); c=np.abs(m.p[:,0])<1e-4; m.n[c,0]=0; m.n[c]/=np.linalg.norm(m.n[c],axis=1,keepdims=True)+1e-9
if __name__=='__main__': print({k:(len(m.t),m.p.min(0).round(2),m.p.max(0).round(2)) for k,m in BASE.items()},LARGO)
