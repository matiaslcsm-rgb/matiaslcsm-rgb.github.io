"""Corta la chapa de cualquier auto en piezas reales, según su ficha."""
from forma import *
import exportar
from shapely.geometry import box, MultiPolygon
from shapely.ops import unary_union
LIV=os.environ.get('LIV')=='1'; LUZ=.0028; O=[]
def pon(mat,m,pieza,sim):
    if m is None or not len(m.t): return m
    if sim==1 and m.entero: sim=0
    if len(m.t)>900 and m.a and mat in('oscuro','vidrio','vidriofaro'): m=aliviar(m,int(DET[0]*(350 if mat=='oscuro' else 900)*max(area(m),.25)+150))
    if m.entero and sim==1: sim=0
    O.append((mat,m,pieza,sim)); return m
zy=lambda M:(M.p[:,2],M.p[:,1]); sh=lambda M:(M.a['s'],M.a['h']); rg=lambda M:(LARGO-M.a['s'],M.a['g']); ry=lambda M:(LARGO-M.a['s'],M.p[:,1]); xy=lambda M:(M.p[:,0],M.p[:,1])
def P_(P,r=.02): return P if not isinstance(P,list) else red(P,r)
def dentro(P,co,r=.02,m=LUZ): Q=P_(P,r); return lambda M:dist(Q,*co(M))+m
def afuera(P,co,r=.02,m=LUZ): Q=P_(P,r); return lambda M:-dist(Q,*co(M))+m
nocentro=lambda c:np.abs(c[:,0])>.004
def chapa(M,h=.016,**k): return con_pared(M,h,filtro=nocentro,**k) if len(M.t) else None
def suaviza(P,r):
    if P.is_empty: return P
    P=P.buffer(-r).buffer(2*r,quad_segs=8).buffer(-r); return max(P.geoms,key=lambda g:g.area) if isinstance(P,MultiPolygon) else P
RA=RR*1.165
SM=float(np.interp(zf+RA+.06,G[:len(U)//2,40,2][::-1],ARC[:len(U)//2][::-1])); SR=LARGO-float(np.interp(-(zr-RA-.06),-G[len(U)//2:,40,2],ARC[len(U)//2:]))
yvF=lambda v:piA+(hn-piA)*v; yvT=lambda v:piT+(bel(zT)-piT)*v
def quad(q,n,S,yv,N=72):
    a=np.linspace(0,2*np.pi,N,endpoint=False); c,d=np.cos(a),np.sin(a); k=(np.abs(c)**n+np.abs(d)**n)**(-1/n); x=(c*k+1)/2; y=(d*k+1)/2
    s=(q[0]*(1-y)+q[2]*y)*(1-x)+(q[6]*(1-y)+q[4]*y)*x; v=(q[1]*(1-y)+q[3]*y)*(1-x)+(q[7]*(1-y)+q[5]*y)*x; return Polygon(np.c_[s*S,yv(v)]).buffer(0)
simq=lambda r:quad([-r[0],r[2],-r[1],r[3],r[1],r[3],r[0],r[2]],r[4],SM,yvF)
# ---------- región del costado ----------
kA=tensor(P0,[gu[iA]],np.linspace(gv[8],vmax,60))[0]; te_=tensor(P0,np.linspace(gu[iA],gu[iC] if SED else gu[-NC],160),[vmax])[:,0]; be_=tensor(P0,np.linspace(gu[iA],gu[iC] if SED else gu[-NC],160),[gv[8]])[:,0]; kC=tensor(P0,[gu[iC] if SED else gu[-NC]],np.linspace(gv[8],vmax,60))[0]
REG=Polygon([(p[2],p[1]) for p in np.r_[kA,te_,kC[::-1],be_[::-1]]]).buffer(0)
tz=lambda y,a,b:None
CAJA=A.get('caja'); zB=A['pB'] if 'pB' in A else 0.
if A.get('simple'): zB=zC8+.13
incB=.055  # el parante del medio se inclina apenas hacia atrás
yb0,yt0=float(bel(zB)),float(roj(zB)); lB=lambda y:zB-incB*(y-yb0)
def media(l,lado,y0=-.5,y1=3): # semiplano a un lado de la línea z=l(y)
    return Polygon([(l(y0),y0),(l(y1),y1),(9*lado,y1),(9*lado,y0)])
vq=A['vq']; zV0=zT+dl+.10+vq[0]; zV1=zT+dt+.10+vq[1]
if SED: zV0=max(zC8+vq[0]*.55,zr-RA*A.get('vmin',9)); zV1=zC11+vq[1]*.5
yV0,yV1=float(bel(zV0)),float(roj(zV1)); lV=lambda y:zV0+(zV1-zV0)*(y-yV0)/(yV1-yV0)
DLO=REG.buffer(-A.get('mar',.034))
VID=DLO.intersection(media(lV,1)); sB=.030
p5=A['p']==5; SB=(.030 if p5 else .034)
vid_d=suaviza(VID.intersection(media(lambda y:lB(y)+SB,1)),.018); vid_2=suaviza(VID.intersection(media(lambda y:lB(y)-SB,-1)),.02)
vid_3=None; T3=A.get('terc',.40)   # dónde empieza la ventanilla de atrás de todo
if A.get('tercera'):
    z3=lV; vid_2=suaviza(VID.intersection(media(lambda y:lB(y)-SB,-1)).intersection(media(lambda y:lV(y)+T3+.04-.10*(y-yV0),1)),.02); vid_3=suaviza(VID.intersection(media(lambda y:lV(y)+T3-.035-.10*(y-yV0),-1)),.02)
if A.get('furgon') or A.get('simple'): vid_2=None
zD=zf-RA-.085; y0=.265 if piM<.25 else piM+.06
bajoD=Polygon([(zD-.015,y0),(zD+.01,.50),(zD-.005,.72),(min(zD-.02,zA8+.06),yb0+.0),(zA8-.03,yb0+.05),(-3,yb0+.05),(-3,y0)])
sup_=REG.buffer(-.014)
ENT=unary_union([sup_,bajoD.intersection(box(-4,0,4,yb0+.02))]).buffer(.012).buffer(-.012)
pta_d=suaviza(ENT.intersection(media(lB,1)),.022)
pta_t=None
if p5:
    ar=Point(zr,RR).buffer(RA+.045,quad_segs=40); fin=(lambda y:lV(y)-.045) if not A.get('tercera') else (lambda y:lV(y)+T3-.10*(y-yV0))
    zq=max(zr+RA*.30,0*fin(yV0)+fin(yV0)); lF=Polygon([(6,0),(6,al+.1),(fin(al+.1),al+.1),(fin(yb0),yb0)]+([(fin(yb0)+.03,y0+.2),(fin(yb0)+.05,0)] if CAJA else [(fin(yb0)+.0,yb0-.12),(zr+RA*.62,.70),(zr+RA+.05,.42),(zr+RA+.06,0)]))
    pta_t=suaviza(ENT.intersection(media(lB,-1)).intersection(lF).difference(ar),.022)
pts=[('puerta_d',pta_d,vid_d)]+([('puerta_t',pta_t,vid_2)] if p5 else [])
# ---------- contornos de trompa y cola ----------
polF=lambda L,S,yv,r=.012:red([(x*S,float(yv(y))) for x,y in L],r)
simP=lambda L:red([(x*SM,float(yvF(y))) for x,y in L]+[(-x*SM,float(yvF(y))) for x,y in L[::-1] if x>0],.014)
faro=polF(A['fP'],SM,yvF) if A.get('fP') else quad(A['faro'][:8],A['faro'][8],SM,yvF); parr=simP(A['pP']) if A.get('pP') else simq(A['parr']) if A.get('parr') else None; toma=simP(A['tP']) if A.get('tP') else simq(A['toma']) if A.get('toma') else None
POZ=[polF(Q,SM,yvF,.012) for Q in A.get('pozo',[])]
vb=A['top']; Yb=yvF(vb); par_d=box(-1,-1,9,Yb); Yt=yvT(.56 if A['top']>.52 else .50); par_t=box(-1,-1,9,Yt)
if A.get('caja'): A['cola']=[(W-.205)/SR,(W-.005)/SR]+A['cola'][2:]; par_t=box(-1,-1,W+.13,Yt)
q=A['cola']; cola=polF(A['cP'],SR,yvT,.016) if A.get('cP') else quad([q[0],q[2],q[0],q[3],q[1],q[3],q[1],q[2]],A['cn'],SR,yvT)
wg=A['gate']; lu=A['lun']; yh=float(bel(zT))
if SED: gate=Polygon([(-1,Yt+.0),(wg,Yt),(wg+.03,yh+.2),(-1,yh+.2)]).buffer(-.02).buffer(.02); vent=None
else:
    xt=float(te_[-1,0]); yT=float(roj(zT+dt)); gate=red([(-1,Yt),(wg,Yt),(wg+.035,yh),(min(wg+.03,xt+.02),lerp(yh,yT,.35) if 0 else yh+(yT-yh)*.35),(xt-.045,yT-.012),(-1,yT-.004)],.03)
    yv0,yv1=yh+(yT-yh)*.10,yT-(yT-yh)*.13; vent=red([(-1,yv0),(lu[0]*W/.85*.98,yv0),(lu[1]*W/.85*.98,yv1),(-1,yv1+.004)],.035)
if not SED and lu[0]>wg-.03: vent=vent.intersection(gate.buffer(-.028))
ad=lambda M:M.a['s']-(SM+.42); at=lambda M:(LARGO-SR-.45)-M.a['s']; sill=lambda M:(y0-.008)-M.p[:,1]
rueda_=lambda r:(lambda M:np.maximum(r-np.hypot(M.p[:,2]-zf,M.p[:,1]-RR),r-np.hypot(M.p[:,2]-zr,M.p[:,1]-RR)))
C0=cortar(COST,rueda_(RA)); C1=cortar(C0,sill)
DEL=lambda M:M.p[:,2]>zf-.02; TRA=lambda M:M.p[:,2]<zr+.02
lim=lambda c,F_:(lambda M:np.where(c(M),F_(M),-1.))
# molduras de goma del costado
MO=A.get('mold')
def moldura(P,n,sim=2):
    if not MO or LIV and 0: return
    b=box(zr+RA+.05,MO[0],zf-RA-.05,MO[1]).intersection(P.buffer(-.004) if P is not None else box(-9,0,9,3))
    if b.is_empty: return
    q=cortar(C1,dentro(b,zy,m=0)); 
    if len(q.t): q=correr(q,.013); pon('plastico',con_pared(q,.014,n=150),n,sim)
# ---------- puertas ----------
negB=A.get('nb')
for n,p,v in pts:
    q=cortar(C1,dentro(p,zy)); 
    if v is not None:
        q=cortar(q,afuera(v,zy,m=0)); g=cortar(C1,dentro(v,zy,m=-.004)); pon('vidrio',correr(g,-.009),'vidrio_'+n,2)
        b=cortar(cortar(C1,dentro(v,zy,m=-.014)),afuera(v,zy,m=-.003)); pon('negro',con_pared(correr(b,.0022),.012),n,2)
    pon('pintura',chapa(q,.02),n,2); moldura(p,n)
if A.get('nb') and p5:
    pil=VID.buffer(.012).intersection(REG.buffer(-.016)).intersection(media(lambda y:lB(y)+SB+.014,-1)).intersection(media(lambda y:lB(y)-SB-.014,1)); pm=cortar(cortar(C1,dentro(pil,zy,m=0)),lambda M:-np.minimum(dist(vid_d,*zy(M)),dist(vid_2,*zy(M)))+.001)
    for n,l in(('puerta_d',1),('puerta_t',-1)): q=cortar(pm,lambda M:l*(lB(M.p[:,1])-M.p[:,2])+LUZ); pon('negro',con_pared(correr(q,.0016),.01),n,2)
CU=[]
if not p5 and vid_2 is not None: CU.append(vid_2)
if vid_3 is not None: CU.append(vid_3)
for v in CU:
    g=cortar(C1,dentro(v,zy,m=-.004)); pon('vidrio',correr(g,-.007),'vidrio_cuarto',2); b=cortar(cortar(C1,dentro(v,zy,m=-.014)),afuera(v,zy,m=-.003)); pon('negro',con_pared(correr(b,.0018),.012),'lateral',2)
PTAS=unary_union([p for _,p,_ in pts]).buffer(.004).buffer(-.004)
# ---------- guardabarros, lateral ----------
sF=max(np.array(faro.exterior.coords)[:,0].max()-.035,SM*.8)
g0=cortar(C1,lambda M:(zA8-.35)-M.p[:,2]); g0=cortar(g0,lambda M:-dist(pta_d,*zy(M))+LUZ); g0=cortar(g0,lim(DEL,afuera(par_d,sh))); g0=cortar(g0,lim(DEL,afuera(faro,sh))); g0=cortar(g0,lambda M:M.p[:,1]-float(bel(zA8))-.004)
gd=cortar(g0,lambda M:sF-M.a['s']+LUZ); pon('pintura',chapa(gd),'guardabarro',2)
fr_=cortar(g0,lambda M:M.a['s']-sF+LUZ)
if parr is not None: fr_=cortar(fr_,afuera(parr,sh,m=0))
if A.get('ran'): ran=box(-1,yvF(A['ran'][1]),A['ran'][0]*SM,yvF(A['ran'][2])).buffer(-.004).buffer(.004); fr_=cortar(fr_,afuera(ran,sh,m=0)); pon('oscuro',correr(cortar(COST,dentro(ran.buffer(.004),sh,m=0)),-.03),'frente',1)
pon('pintura',chapa(fr_),'frente',1)
la_=cortar(C1,lambda M:-dist(PTAS,*zy(M))+LUZ); la_=cortar(la_,lambda M:M.p[:,2]-(zA8-.03)); 
la_=cortar(la_,lambda M:np.where((M.p[:,2]>zA8-.12)&(M.p[:,1]<float(bel(zA8))-.03),1.,-1.),veces=0)
la_=cortar(la_,lim(TRA,afuera(par_t,rg))); la_=cortar(la_,lim(TRA,afuera(cola,rg)))
xyg=lambda M:np.where(LARGO-M.a['s']<SR+.35,-dist(gate,*xy(M))+LUZ,-1.); la_=cortar(la_,lim(TRA,xyg))
for v in CU: la_=cortar(la_,afuera(v,zy,m=0))
ZG=zC8-.035
if CAJA: la_=cortar(la_,lambda M:.006-np.abs(M.p[:,2]-ZG+.0))
pon('pintura',chapa(la_),'lateral',2)
if not p5: moldura(box(zr+RA+.05,0,lB(.5)-.003,2),'lateral')
if A.get('filete'):
    b=box(zT+.12,.795,zN-.16,.809); q=cortar(cortar(C1,dentro(b,zy,m=0)),lambda M:.55-M.p[:,0]); pon('cromo',con_pared(correr(q,.006),.007,n=260),'lateral',2)
# ---------- paragolpes ----------
fren=cortar(C0,ad); tras=cortar(C0,at); PBM=A['pbm']; vo=.018 if PBM!='pintura' else .012
if PBM=='cromo':   # paragolpes de metal, separado de la chapa
    MATP='cromo'
    pdz=cortar(fren,dentro(box(-1,-1,9,yvF(.50)),sh)); pon('pintura',chapa(pdz),'frente',1); pdt=cortar(tras,dentro(par_t,rg)); pon('pintura',chapa(pdt),'lateral',1)
    def metal(M,co,ya,yb_,pieza,e):
        q=cortar(M,dentro(box(-1,ya,SM*.99 if e>0 else SR*.99,yb_).buffer(-.02).buffer(.02),co,m=0)); ym=(ya+yb_)/2; hh_=(yb_-ya)/2; q=refinar(q,lambda M:co(M)[1]-ym,.2,1); q=correr(q,lambda M:.045+.035*np.sqrt(np.clip(1-((co(M)[1]-ym)/hh_)**2,0,1))); pon('cromo',con_pared(q,.03,filtro=nocentro,n=1500),pieza,1)
        g=cortar(q,lambda M:np.abs(co(M)[1]-ym)-.012); pon('negro',con_pared(correr(g,.006),.01,filtro=nocentro,n=300),pieza,1)
    metal(fren,sh,yvF(.22),yvF(.43),'paragolpe_d',1); metal(tras,rg,yvT(.22),yvT(.43),'paragolpe_t',-1)
else:
    env=lambda co,Y,o:(lambda M:o*ss(Y+.001,Y-.05,co(M)[1])+.006)
    pd=cortar(fren,dentro(par_d,sh)); 
    if toma is not None: pd=cortar(pd,afuera(toma,sh,m=0))
    pd=refinar(pd,lambda M:M.a['h']-Yb+.02,.03,1); pd=correr(pd,env(sh,Yb,vo)); 
    AN=A.get('anti'); an_s=Point(AN[0]*SM,yvF(AN[1])).buffer(AN[2]*1.5) if AN else None
    if AN: pd=cortar(pd,afuera(an_s,sh,m=0))
    for Z in POZ: pd=cortar(pd,afuera(Z,sh,m=0))
    FA=A.get('falda')
    if FA: pon('plastico',con_pared(cortar(pd,lambda M:M.a['h']-yvF(FA[0])),.03,filtro=nocentro),'paragolpe_d',1); pd=cortar(pd,lambda M:yvF(FA[0])-M.a['h'])
    pon(PBM,con_pared(pd,.035,filtro=nocentro),'paragolpe_d',1)
    pt=cortar(tras,dentro(par_t,rg)); pt=refinar(pt,lambda M:M.a['g']-Yt+.02,.03,1); pt=correr(pt,env(rg,Yt,vo)); 
    if FA: pon('plastico',con_pared(cortar(pt,lambda M:M.a['g']-yvT(FA[1])),.03,filtro=nocentro),'paragolpe_t',1); pt=cortar(pt,lambda M:yvT(FA[1])-M.a['g'])
    pon(A.get('pbtm',PBM),con_pared(pt,.03,filtro=nocentro),'paragolpe_t',1)
    if PBM=='pintura' and not A.get('pbs'): # goma a lo largo
        for M,co,yv,S,n in((pd,sh,yvF,SM,'paragolpe_d'),(pt,rg,yvT,SR,'paragolpe_t')):
            v=.40; b=box(-1,yv(v-.045),S*.97,yv(v+.045)).buffer(-.008).buffer(.008); q=cortar(M,dentro(b,co,m=0)); pon('plastico',con_pared(correr(q,.010),.012,filtro=nocentro,n=420),n,1)
OFF=vo+.006 if PBM!='cromo' else 0
def malla(M0,Q,tipo,prof,n,pieza,off=0.):
    """rejilla: barras acostadas o panal"""
    sep,g,cor={'barras':(.030,.010,0),'panal':(.030,.0075,.045),'gruesa':(.056,.026,0),'dientes':(.085,.030,0)}[tipo]
    if LIV: sep,g,cor=sep*1.8,g*1.8,0
    b=cortar(M0,dentro(Q,sh,m=0)); y0_=Q.bounds[1]
    def f_(M):
        s,y=M.a['s'],M.a['h']; yy=((s+sep/2) if tipo=='dientes' else (y-y0_))/sep; fi=np.floor(yy); h=np.abs(yy-fi-.5)*sep; a=(.5*sep-h)-g/2
        if cor: c=np.abs(((s/cor+.5*(fi%2))%1)-.5)*cor; a=np.minimum(a,.5*cor-c-g/2)
        return a
    q=correr(cortar(b,f_,cerca=.02,veces=1),-prof+off); n='pintura' if tipo=='dientes' else 'plata' if tipo=='gruesa' else n; pon(n,aliviar(q,400) if LIV else con_pared(q,.010,n=1500),pieza,1)
    pon('oscuro',correr(cortar(M0,dentro(Q.buffer(.004),sh,m=0)),-.05+off),pieza,1)
    k=cortar(cortar(M0,dentro(Q,sh,m=-.001)),afuera(Q.buffer(-.012),sh,m=0)); pon('cromo' if (A.get('filete') or A.get('crp')) and pieza=='frente' else 'negro',con_pared(correr(k,.003+off),.02,filtro=nocentro),pieza,1)
if parr is not None: malla(fren,parr,A.get('parrt') or (A['parr'][5] if A.get('parr') else 'barras'),.012,'negro','frente')
if toma is not None: malla(fren,toma,A.get('tomat') or ('barras' if A['pbm']=='plastico' else 'panal'),.010,'negro','paragolpe_d',OFF*.8)
if A.get('barra') and parr is not None:  # travesaño de color que parte la parrilla
    b=parr.buffer(.004).intersection(box(-1,yvF(A['barra'])-.020,9,yvF(A['barra'])+.020)); q=cortar(fren,dentro(b,sh,m=0)); pon('cromo' if A.get('barrac') else 'pintura',con_pared(correr(q,.007),.03,filtro=nocentro,n=500),'frente',1)
if A.get('parte') and parr is not None: b=parr.buffer(.004).intersection(box(-1,-1,A['parte'],9)); q=cortar(fren,dentro(b,sh,m=0)); pon('pintura',con_pared(correr(q,.004),.03,filtro=nocentro,n=260),'frente',1)
if PBM!='cromo' and A.get('anti'):
    b_=correr(cortar(fren,dentro(an_s,sh,m=-.001)),-.016+OFF); pon('negro',unir([b_,pared(b_,-.018)]),'paragolpe_d',2)
# ---------- ópticas ----------
fz=cortar(fren,dentro(faro,sh)); pon('vidriofaro',aliviar(fz,320),'optica',2); pon('negro',pared(fz,.05),'optica',2); pon('negro',correr(cortar(fren,dentro(faro,sh,m=-.002)),-.055),'optica',2)
def disco(c,n,P,mat,pieza):
    n=n/np.linalg.norm(n); u=np.cross([0,1,0],n);u/=np.linalg.norm(u);w=np.cross(n,u); a=np.linspace(0,2*np.pi,25); m=grilla(np.array([[c+(u*np.cos(t)+w*np.sin(t))*rr+n*d for t in a] for rr,d in P])); pon(mat,orientar(m,c-n*.2),pieza,2)
def pto(s0,h0,k='h',co=None): 
    i=np.argsort((COST.a['s']-s0)**2+(COST.a[k]-h0)**2)[:4]; return COST.p[i].mean(0),COST.n[i].mean(0)
for Z in POZ:   # nichos del paragolpes, con su antiniebla
    z_=cortar(fren,dentro(Z,sh,m=0)); pon('negro',pared(correr(z_,OFF),.055),'paragolpe_d',2); pon('oscuro',correr(z_.copia(),-.048),'paragolpe_d',2)
    k=cortar(z_,afuera(Z.buffer(-.009),sh,m=0)); pon('negro',con_pared(correr(k,OFF+.002),.012,n=200),'paragolpe_d',2)
if A.get('niebla'):
    c,n=pto(A['niebla'][0]*SM,float(yvF(A['niebla'][1]))); n=n*[.5,.2,1]; r_=A['niebla'][2]; c=c-n/np.linalg.norm(n)*.022
    disco(c,n,[(r_*1.25,-.03),(r_*1.25,.008),(r_*1.06,.011),(r_*1.0,-.002)],'plata','paragolpe_d'); disco(c,n,[(r_,-.0),(r_*.6,.008),(.0001,.011)],'cristal','paragolpe_d')
from shapely.geometry import LineString
def filos(L,M,co,S,yv,pz):  # tiras finas de cromo o de plástico que siguen una línea
    for pts_,w,mat,d in L:
        b=LineString([(x*S,float(yv(y))) for x,y in pts_]).buffer(w/2,cap_style=2,join_style=1); en=pts_[0][0]<=0
        q=cortar(M,dentro(b,co,m=0)); pz_=pz[0] if pts_[0][1]>pz[2] else pz[1]
        if len(q.t): pon(mat,con_pared(correr(q,d+(OFF if pz_==pz[1] else 0)),.010,filtro=nocentro,n=500),pz_,1)
filos(A.get('filoF',[]),fren,sh,SM,yvF,('frente','paragolpe_d',A['top']))
filos(A.get('filoT',[]),tras,rg,SR,yvT,('porton','paragolpe_t',.56))
x0,y0_,x1,y1_=faro.bounds
if A.get('redondo'):
    fa_=cortar(fren,dentro(faro,sh,m=0)); pon('oscuro',correr(fa_,-.012),'optica',2)
    for t in((.27,.73) if A['redondo']==1 else (.5,)):
        c,n=pto(x0+(x1-x0)*t,(y0_+y1_)/2); n=n*[.35,.2,1]; r=min((y1_-y0_)*.44,(x1-x0)*(.24 if A['redondo']==1 else .46))
        disco(c,n,[(r*1.10,-.012),(r*1.10,.010),(r*.96,.012),(r*.92,-.004),(r*.85,-.02)],'cromo','optica'); disco(c,n,[(r*.93,-.002),(r*.7,.010),(r*.4,.016),(.0001,.018)],'cristal','optica'); disco(c,n,[(r*.42,-.004),(.0001,.0)],'luz','optica')
else:
    gi=A.get('giro'); xi=x0+(x1-x0)*(gi[0] if gi else 1.2); rf=faro.buffer(-.007)
    a_=rf.intersection(box(-1,-1,xi-.004,9)); b_=rf.intersection(box(xi+.004,-1,9,9))
    q=cortar(fren,dentro(a_,sh,m=0)); cx,cy=a_.centroid.x,a_.centroid.y; ex,ey=(a_.bounds[2]-a_.bounds[0])/2,(a_.bounds[3]-a_.bounds[1])/2
    # reflector: cuenco cromado con estrías y la lámpara en el medio
    LU=A.get('luz'); f_=lambda M:-.016-.030*np.clip(1-((M.a['s']-cx)/ex)**2*.9-((M.a['h']-cy)/ey)**2*.9,0,1)+.0022*np.sin(M.a['s']*190)
    q=refinar(q,lambda M:M.p[:,0]*0,.1,1); q=correr(q,f_); 
    if LU=='led':   # caja oscura, dos lupas y la tira de led por abajo
        pon('negro',aliviar(correr(cortar(fren,dentro(a_,sh,m=0)),-.034),500),'optica',2); hh_=y1_-y0_
        for t,k in((.36,1.),(.62,.86)):
            sx=x0+(x1-x0)*t; col=a_.intersection(box(sx-.002,-1,sx+.002,9)); yc_=(col.bounds[1]+col.bounds[3])/2; r_=min(.036,(col.bounds[3]-col.bounds[1])*.36)*k; c,n=pto(sx,yc_); n=n*[.6,.2,1]; c=c-n/np.linalg.norm(n)*.030
            disco(c,n,[(r_*1.22,-.004),(r_*1.22,.010),(r_*1.03,.012),(r_*.98,-.004)],'cromo','optica'); disco(c,n,[(r_*1.0,-.002),(r_*.7,.010),(r_*.4,.015),(.0001,.017)],'cristal','optica')
        bo=a_.buffer(-.006).difference(a_.buffer(-.015)); bo=bo.intersection(Polygon([(x0-1,y0_-1),(9,y0_-1),(9,y1_),(x1-(x1-x0)*.14,y1_-hh_*.05),(x1-(x1-x0)*.2,y0_+hh_*.62),(x0+(x1-x0)*.10,y0_+hh_*.40),(x0-1,y0_+hh_*.40)])); bo=max(bo.geoms,key=lambda g:g.area) if isinstance(bo,MultiPolygon) else bo
        w=refinar(cortar(fren,dentro(a_,sh,m=0)),lambda M:dist(bo,*sh(M)),.03,1); w=cortar(w,dentro(bo,sh,m=0)); pon('luz',aliviar(correr(w,-.012),500),'optica',2)
    else: pon('cromo',aliviar(q,900),'optica',2)
    c,n=pto(cx,cy)
    if LU=='doble':
        for t in(.30,.66): c,n=pto(x0+(x1-x0)*t,cy); disco(c-n*.030,n*[.5,.2,1],[(.044*ey/.05,-.004),(.040*ey/.05,.012),(.030*ey/.05,.0),(.0001,-.004)],'plata','optica'); disco(c-n*.026,n*[.5,.2,1],[(.018*ey/.05,-.0),(.0001,.010)],'luz','optica')
    elif LU!='led': disco(c-n*.030,n*[.5,.2,1],[(.024*ey/.05,-.004),(.018*ey/.05,.008),(.0001,.013)],'luz','optica')
    if not b_.is_empty: q=cortar(fren,dentro(b_,sh,m=0)); pon('naranja',aliviar(correr(q,-.008),220),'optica',2)
# ---------- cola ----------
if not SED or 1:
    po=cortar(tras,(lambda M:np.where(LARGO-M.a['s']<SR+.35,dist(gate,*xy(M))+LUZ,1.))); po=cortar(po,afuera(par_t,rg)); po=cortar(po,afuera(cola,rg))
    if vent is not None:
        vx=lambda M:dist(vent,*xy(M)); p1=cortar(po,lambda M:-vx(M)); pon('pintura',chapa(p1,.02),'porton',1)
        g=cortar(tras,lambda M:np.maximum(vx(M)-.004,LARGO-M.a['s']-SR-.35)); pon('vidrio',correr(g,-.006),'vidrio_porton',1); b=cortar(cortar(po,lambda M:vx(M)-.012),lambda M:-vx(M)-.010); pon('negro',con_pared(correr(b,.0014),.01,filtro=nocentro),'porton',1)
    else: pon('pintura',chapa(po,.02),'porton',1)
cz=cortar(tras,dentro(cola,rg)); pon('vidriofaro',aliviar(cz,300),'faro_t',2); pon('negro',unir([correr(cz,-.028),pared(cz,.03)]),'faro_t',2)
X0,Y0,X1,Y1=cola.bounds; c_=cola.buffer(-.008); alt=(Y1-Y0)>(X1-X0)*.8; ln=[(0,.62,'rojo'),(.64,.80,'cristal'),(.82,1.,'rojov')] if not alt and A.get('mod') else [(0,.30,'naranja'),(.32,.80,'rojo'),(.82,1.,'cristal')] if not alt else [(0,.24,'rojov'),(.26,.40,'cristal'),(.42,.62,'naranja'),(.64,1,'rojo')]
if A.get('tachos'):   # cuatro luces redondas
    pon('negro',aliviar(correr(cz,-.004),260),'faro_t',2); ln=[]; H_=Y1-Y0
    for t,k,mt in((.24,.47,'rojo'),(.74,.40,'rojo')):
        i=np.argsort((LARGO-COST.a['s']-(X0+(X1-X0)*t))**2+(COST.a['g']-(Y0+Y1)/2)**2)[:4]; c_r=COST.p[i].mean(0); n=COST.n[i].mean(0)*[.35,.2,1]; r_=H_*k; disco(c_r,n,[(r_*1.08,-.01),(r_*1.08,.010),(r_*.98,.013),(r_*.94,-.0)],'plata','faro_t'); disco(c_r,n,[(r_*.95,.001),(r_*.6,.010),(.0001,.014)],'rojov','faro_t'); disco(c_r,n,[(r_*.80,.0085),(r_*.66,.0125),(r_*.52,.0135)],mt,'faro_t')
elif A.get('mod') and A.get('cP'):   # fondo rojo oscuro y la firma de led por el borde
    pon('rojov',aliviar(correr(cz,-.014),260),'faro_t',2); bo=cola.buffer(-.010).difference(cola.buffer(-.024)); w=refinar(cz,lambda M:dist(bo,*rg(M)),.03,1); pon('rojo',aliviar(correr(cortar(w,dentro(bo,rg,m=0)),-.006),700),'faro_t',2); ln=[]
for a,b,mt in ln:
    bb=box(X0-1,Y0+(Y1-Y0)*a+.002,9,Y0+(Y1-Y0)*b-.002) if alt else box(X1-(X1-X0)*b+.002,-1,X1-(X1-X0)*a-.002,9)
    if alt and a==0: bb=box(X0-1,Y0-1,9,Y0+(Y1-Y0)*b-.002)
    q=cortar(cz,dentro(c_.intersection(bb),rg,m=0)); 
    if len(q.t): q=aliviar(correr(q,-.007),260); pon(mt,q,'faro_t',2)
# ventanilla de atrás partida: el parante fino que separa el vidrio que baja del fijo
if A.get('div') and vid_2 is not None and not LIV:
    zd=zV0+A['div']; b=vid_2.intersection(Polygon([(zd,0),(zd+.026,0),(zd-.012,3),(zd-.038,3)])); q=cortar(C1,dentro(b,zy,m=0)) if not b.is_empty else None
    if q is not None and len(q.t): pon('negro',con_pared(correr(q,.0005),.008,n=120),'puerta_t' if p5 else 'lateral',2)
# ---------- terminaciones que distinguen a cada uno: tira entre luces, hueco de patente, cromados, reflectores ----------
V_=A['patt']; yP=float(yvT(V_*.9 if V_<.5 else .45+(V_-.5)*1.1))-.040
def banda(M,b,co,d,mat,pieza,n=300,h=.008): 
    q=cortar(M,dentro(b,co,m=0)); pon(mat,con_pared(correr(q,d),h,filtro=nocentro,n=n),pieza,1) if len(q.t) else None
if SED and not CAJA and V_>.5:   # la patente va hundida en la tapa del baúl
    banda(tras,red(box(-1,yP-.078,.235,yP+.078),.02),rg,.0016,'plastico','porton'); banda(tras,box(-1,yP+.080,.20,yP+.092),rg,.014,'plastico','porton',160)
TI=A.get('tira')
if TI:
    y_=float(yvT(TI[0])) if TI[0]<2 else yP+(.105 if A.get('mod') else .135); lx=X0-.012 if TI[3] is None else TI[3]*SR; b=box(-1,y_-TI[1],lx,y_+TI[1]).buffer(-.004).buffer(.004)
    banda(tras,b,rg,.008 if TI[2]!='rojov' else .004,TI[2],'porton',420)
if A.get('mod') and not CAJA:    # reflectores del paragolpes
    RF=A.get('refl',[.64,.86,.235]); yR=float(yvT(RF[2])); banda(tras,red(box(RF[0]*SR,yR-.013,RF[1]*SR,yR+.013),.008),rg,vo+.010,'rojov','paragolpe_t',120)
if A.get('mod') and SED and not CAJA:   # tercera luz, arriba de la luneta
    yL=LUNETA.p[:,1].max(); q=cortar(LUNETA,lambda M:np.maximum(np.abs(M.p[:,0])-.15,np.abs(M.p[:,1]-(yL-.052))-.009)); pon('rojov',correr(q,.004),'vidrio_porton',1) if len(q.t) else None
if A.get('vcr') and not LIV:     # cromado al pie de las ventanillas
    from shapely.affinity import translate
    U_=unary_union([v.buffer(.03) for v in(vid_d,vid_2,vid_3) if v is not None]).buffer(-.03); b=U_.buffer(.017).difference(U_.buffer(.006)).difference(translate(U_.buffer(.022),0,.034))
    q=cortar(C1,dentro(b,zy,m=0)) if not isinstance(b,MultiPolygon) else cortar(C1,dentro(max(b.geoms,key=lambda g:g.area),zy,m=0))
    if len(q.t): pon('cromo',con_pared(correr(q,.005),.008,n=420),'lateral',2)
# ---------- capó, techo, vidrios de arriba ----------
pon('pintura',con_pared(CAPO,.02,filtro=nocentro,n=2400),'capo',1); pon('oscuro',correr(CAPO.copia(),-.022),'capo',1)
def pano(PQ,MM,nom,marco):
    L=np.r_[PQ[:,-1]]; pol=Polygon([(p[0],p[1]) for p in L]+[(-1,L[-1][1]+(.02 if L[-1][1]>L[0][1] else -.05)),(-1,L[0][1]+(-.05 if L[-1][1]>L[0][1] else .02))]).buffer(0)
    w=MM.a; m=MM; ylo,yhi=min(PQ[0,0,1],PQ[-1,0,1]),max(PQ[0,0,1],PQ[-1,0,1])
    li=lambda M:dist(pol,*xy(M)); v=cortar(m,lambda M:np.maximum(li(M)+.004,M.p[:,1]-yhi+.006)); pon('vidrio',correr(v,-.004),nom,1)
    k=cortar(m,lambda M:np.minimum(-(li(M)+marco),np.minimum(yhi-.035-M.p[:,1],M.p[:,1]-ylo-.03))); pon('negro',aliviar(correr(k,-.002),800),'cabina',1)
pano(PB,PARAB,'vidrio_parabrisas',.036); pon('pintura',aliviar(TECHO,int(1500*DET[0])),'techo',1)
if SED: pano(LB,LUNETA,'vidrio_porton',.036); (None if CAJA else pon('pintura',con_pared(BAUL,.02,filtro=nocentro,n=1300),'porton',1))
def limpia(x0,x1,dz=0):
    P=[]
    for t in np.linspace(0,1,7):
        x=x0+(x1-x0)*t; e=(PARAB.p[:,0]-abs(x))**2+(PARAB.p[:,1]-(hc+.02+.03*t+dz))**2; i=np.argsort(e)[:6]; w=1/(e[i]+1e-7); w/=w.sum(); q=(PARAB.p[i]*w[:,None]).sum(0)+PARAB.n[i[0]]*.013; P.append((x,q[1],q[2]))
    P=np.array(P); B_,_=bs(P,3); return orientar(barra(B_(np.linspace(0,len(P)-3,20)),oval(.007,.007,8)),P.mean(0))
kx=W/.8695
pon('oscuro',limpia(.52*kx,-.02),'cabina',0); pon('oscuro',limpia(-.06,-.60*kx,.005),'cabina',0)
# ---------- zócalo y pasarruedas ----------
zo=cortar(C0,lambda M:M.p[:,1]-y0-.004); zo=cortar(zo,lambda M:np.maximum(M.p[:,2]-(zf-RA*.8),(zr+RA*.8)-M.p[:,2])); pon('plastico',con_pared(correr(zo,-.004),.05,n=240),'zocalo',2)
an_=A.get('arco',0)
for z_ in(zf,zr):
    pd_=lambda M:np.hypot(M.p[:,2]-z_,M.p[:,1]-RR)
    if an_:
        q=cortar(COST,lambda M:np.maximum(pd_(M)-(RA+an_+.012),RA-.010-pd_(M))); q=cortar(q,lambda M:np.where(M.p[:,2]<zr,piT+.01,piM+.01)-M.p[:,1]); m_=an_+.02; e=lambda M:.011*np.sqrt(np.clip(1-((pd_(M)-(RA+an_/2))/(m_/2+.004))**2,0,1))+.002
        q=correr(refinar(q,lambda M:pd_(M)-(RA+an_),.03,1),e); pon('plastico',con_pared(q,.09,hacia=(-1,0,0),filtro=lambda c:np.hypot(c[:,2]-z_,c[:,1]-RR)<RA),'pasarrueda',2)
    else:
        q=cortar(COST,lambda M:np.maximum(pd_(M)-(RA+.018),RA-.002-pd_(M))); q=cortar(q,lambda M:np.where(M.p[:,2]<zr,piT+.01,piM+.01)-M.p[:,1]); e=lambda M:.007*np.sqrt(np.clip(1-((pd_(M)-(RA+.006))/.013)**2,0,1))+.0006
        q=correr(refinar(q,lambda M:pd_(M)-(RA+.008),.03,1),e); 
        if PBM=='plastico' : q=cortar(q,lambda M:np.where((M.p[:,2]>zf)&(M.a['h']<Yb)|(M.p[:,2]<zr)&(M.a['g']<Yt),1.,-1.),veces=0)
        fi_=lambda c:np.hypot(c[:,2]-z_,c[:,1]-RR)<RA+.004; pon('pintura',con_pared(q,.020,hacia=(-1,0,0),filtro=fi_),'pasarrueda',2); o_=pared(correr(q,-.0015),.085,hacia=(-1,0,0),filtro=fi_); pon('oscuro',o_,'pasarrueda',2)
    a=np.linspace(-.35,np.pi+.35,30); R_=RA-.012; xa=W-.07; T_=np.array([[(x,RR+R_*np.sin(t),z_+R_*np.cos(t)) for x in(xa,xa-.28)] for t in a]); T_=np.concatenate([T_,np.array([[(xa-.28,RR,z_)]]*30)],1); pon('oscuro',grilla(T_),'piso',2)
# ---------- cáscara negra de atrás ----------
vids=[v for v in(vid_d,vid_2,vid_3) if v is not None]
hue=lambda M:np.maximum.reduce([-dist(v,*zy(M))-.012 for v in vids]+[np.where(TRA(M),-dist(vent,*xy(M))-.01,-9) if vent is not None else np.full(len(M.p),-9.)]+[np.where(M.a['s']<SM+.2,-dist(P,*sh(M)),-9) for P in(faro,parr,toma,*POZ) if P is not None]+[np.where(LARGO-M.a['s']<SR+.2,-dist(cola,*rg(M)),-9)])
pon('oscuro',correr(cortar(C0,hue),-.024),'piso',1)
PISO=piT+.30
if SED and not CAJA: pon('oscuro',correr(BAUL.copia(),-.022),'porton',1)
if CAJA:  # caja de carga: piso acanalado, paredes, pasarruedas, bordes de goma y pared de la cabina
    z0c,z1c=zT+.075,zLb+.02; be=linea(gu[iC],umax,gv[8]); xb=lambda z:float(np.interp(-z,-be[:,2],be[:,0])); yb_=lambda z:float(np.interp(-z,-be[:,2],be[:,1])); xi=min(xb((z0c+z1c)/2),xb(z1c-.05))-.065
    def plano(P,mat,pieza,sim,cen): m=grilla(np.array(P,float)); pon(mat,orientar(m,cen),pieza,sim)
    X_=np.linspace(0,xi,46); plano([[(x,PISO+.012*(abs((x/.11)%1-.5)<.28),z) for x in X_] for z in(z0c,z1c)],'plastico','caja_carga',1,(0,PISO-1,(z0c+z1c)/2))
    plano([[(xi,PISO,z),(xi,yb_(z)-.012,z),(xi+.05,yb_(z)+.002,z)] for z in np.linspace(z0c,z1c-.03,12)],'pintura','caja_carga',2,(xi+1,PISO,-9))
    plano([[(x,PISO,z1c),(x,hg+.02,z1c)] for x in(0,xi)],'pintura','caja_carga',1,(0,PISO,z1c+1)); plano([[(x,PISO-.02,ZG-.0),(x,hg+.012,zLb-.004)] for x in(0,eC[0])],'oscuro','cabina',1,(0,PISO,5))
    pon('pintura',orientar(caja((xi-.11,PISO+.13,zr),(.12,.14,RA*.92),.1),(xi-.11,PISO,zr)),'caja_carga',2)
    zz=np.linspace(ZG-.03,zT+.10,16); bg=barra(np.array([(xb(z)-.035,yb_(z)+.006,z) for z in zz]),oval(.040,.014,12,4)); pon('plastico',orientar(bg,(xi,ht,zr)),'caja_carga',2)
    plano([[(x,PISO,z0c),(x,yh-.01,z0c-.004),(x,yh+.004,zT+.02)] for x in(0,min(wg-.01,xi))],'plastico','porton',1,(0,PISO+.2,zT-1))
    pon('negro',orientar(caja((0,Yt+(yh-Yt)*.72,zT-.004),(.085,.028,.018),.1),(0,Yt,zT+.2)),'porton',0)
    if A.get('jaula'):
        for dz_,h_ in((.10,al-.09),(.34,al-.22)):
            zj=ZG-dz_; P=[(xi+.02,ht,zj-.02),(xi-.02,ht+(h_-ht)*.45,zj),(xi-.10,h_-.04,zj),(xi-.20,h_,zj),(.25,h_+.008,zj),(0,h_+.01,zj)]; B_,_=bs(np.array(P),3); C_=B_(np.linspace(0,len(P)-3,26)); C_[-1,0]=0; pon('plata',orientar(barra(C_,oval(.028,.028,12)),(xi*.5,ht,zj)),'jaula',1)
an2=lambda z:max(.02,np.max(COST.p[(np.abs(COST.p[:,2]-z)<.03)&(COST.p[:,1]<.36),0],initial=.02)-.035); fy=lambda z:piM+.02+(piT-piM)*ss(zr-.15,zr-.45,z); xi_=W-.37
pi_=grilla(np.array([[(0,fy(z),z),(min(xi_,an2(z)),fy(z),z),(an2(z) if min(abs(z-zf),abs(z-zr))>RA+.02 else min(xi_,an2(z)),fy(z)+.005,z)] for z in np.linspace(zT+.10,zN-.10,80)])); pon('oscuro',orientar(pi_,(0,.6,0)),'piso',1)
# ---------- espejos y manijas ----------
eb=be_[0]; D_=np.array([eb[0]-.778,eb[1]-.945,zA8-.62-.03]); c=np.array([.945,1.005,.50]); MES='pintura' if A.get('mod') else 'plastico'
cu=3.0 if hom>.5 else 7.; L=[]
for dz,kx_,ky in((-.045,.86,.86),(-.048,1.,1.),(-.02,1.03,1.03),(.03,.98,.96),(.06,.82,.80),(.082,.52,.50),(.09,.02,.02)):
    o=oval(.100*kx_,.060*ky,28,cu); L.append([(c[0]+p[0],c[1]+p[1]*(1+.12*p[0]/.108),c[2]+dz-.05*(p[0]/.108)) for p in o])
if A.get('filete'): # espejo redondo cromado de los viejos
    q=np.array(L); q[...,0]=c[0]-.03+(q[...,0]-c[0])*.62; q[...,2]=c[2]+(q[...,2]-c[2])*.5; L=q; MES='cromo'
pon(MES,orientar(grilla(np.array(L)+D_),c+D_),'espejo',2)
if not A.get('filete'):
    o=oval(.090,.051,28,cu); q=np.array([[(c[0]+p[0]*k,c[1]+p[1]*k*(1+.12*p[0]*k/.108),c[2]-.0485-.05*(p[0]*k/.108)) for p in o] for k in(1,.5,.001)]); m=grilla(q+D_); m.n[:]=(0,0,-1); pon('cromo',orientar(m,c+D_),'espejo',2)
pie=barra(bs(np.array([(.765,.950,.47),(.80,.955,.475),(.84,.958,.48),(.88,.965,.485)])+D_,3)[0](np.linspace(0,1,8)),oval(.032,.014,12,3)); pon(MES,orientar(pie,c+D_-[.1,.04,0]),'espejo',2)
def manija(z,y):
    i=np.argmin((C1.p[:,2]-z)**2+(C1.p[:,1]-y)**2+(C1.p[:,0]<.7)); x=C1.p[i,0]; m=caja((x+.006,y,z),(.012,.017,.078),.1); return orientar(m,(x,y,z))
yM=float(bel(zB))-.115; HM='cromo' if A.get('filete') else 'pintura' if A.get('mod') else 'plastico'
pon(HM,manija(zB+.14,yM),'puerta_d',2)
if p5: pon(HM,manija(max(zV0+.12,zr+RA*.35),yM),'puerta_t',2)
if A.get('alet'):   # labio del techo
    Lr=tensor(P0,np.linspace(gu[-NC],umax,200),[vmax])[:,0]; o=np.argsort(Lr[:,0]); xa_=Lr[:,0].max()*.96
    def sp(t,k):
        x=xa_*t; y=np.interp(x,Lr[o,0],Lr[o,1]); z=np.interp(x,Lr[o,0],Lr[o,2]); w=1-.75*t**7; return [(x,y+.010,z+.07),(x,y+.012,z-.03*w),(x,y+.004,z-.13*w),(x,y-.010,z-.138*w),(x*.985,y-.022,z-.115*w),(x*.97,y-.045,z-.02)][k]
    pon('pintura',orientar(grilla(np.array([[sp(t,k) for k in range(6)] for t in np.linspace(0,1,24)])),(0,yT-.02,zT+dt)),'aleron',1)
    a_=np.array([sp(1,k) for k in range(6)]); pon('pintura',orientar(grilla(np.array([a_+[.002,0,0],np.repeat(a_.mean(0)[None],6,0)])),(xa_-.2,yT,zT+dt)),'aleron',2)
if A.get('baul') and SED:   # alerón de baúl: labio pegado, o ala con dos patas
    zb=zT+(.10 if not A.get('ala') else .16); xw=W*.80; hb_=A['baul']
    def su(x,z): i=np.argsort((BAUL.p[:,0]-abs(x))**2+(BAUL.p[:,2]-z)**2)[:4]; return BAUL.p[i,1].mean()
    def sp2(t,k):
        x=xw*t; y=su(x*.96,zb+.02)+(hb_ if A.get('ala') else hb_*(1-t**4*.75)); d=.018 if A.get('ala') else 0
        if A.get('ala'): return [(x,y,zb+.10),(x,y+.016,zb+.05),(x,y+.020,zb-.05),(x,y+.012,zb-.13),(x,y-.004,zb-.12),(x,y-.010,zb+.0)][k]
        y0b=su(x*.96,zb+.02); return [(x,y0b-.004,zb+.10),(x,y0b+(y-y0b)*.5,zb+.05),(x,y-.004,zb-.02),(x,y,zb-.09),(x,y-.016,zb-.095),(x,y0b-.012,zb-.045)][k]
    G_=np.array([[sp2(t,k) for k in range(6)]+[sp2(t,0)] for t in np.linspace(0,1,24)]); y_=G_[...,1].mean(); pon('pintura',orientar(grilla(G_),(0,y_-(0 if A.get('ala') else .05),zb)),'aleron',1)
    a_=np.array([sp2(1,k) for k in range(6)]+[sp2(1,0)]); pon('pintura',orientar(grilla(np.array([a_,np.repeat(a_.mean(0)[None],7,0)])),(xw-.2,y_,zb)),'aleron',2)
    if A.get('ala'): ys=su(xw*.72,zb); pon('pintura',orientar(caja((xw*.72,ys+hb_/2,zb-.01),(.014,hb_/2+.012,.06),.1),(xw*.72,ys+hb_/2,zb)),'aleron',2)
# ---------- techo: antena, barras, rueda de auxilio ----------
if not A.get('aux'): pon('oscuro',orientar(barra(np.array([(0,yTc+.008,zTc-.05),(0,yTc+.03,zTc-.09),(0,yTc+.20,zTc-.30)]),oval(.004,.004,8)),(0,yTc,zTc)),'techo',0)
if A.get('barras'):
    k=np.linspace(.12,.86,14); xs=np.interp(k,np.linspace(0,1,160),te_[:,0])-.035; ys=np.interp(k,np.linspace(0,1,160),te_[:,1])+.045; zs=np.interp(k,np.linspace(0,1,160),te_[:,2]); C_r=np.c_[xs,ys+.012*np.sin(np.pi*(k-.12)/.74),zs]; C_r[[0,-1],1]-=.04
    pon('plastico',orientar(barra(C_r,oval(.014,.012,10,3)),C_r.mean(0)),'techo',2)
if A.get('aux'):
    zz=zT-.02; yy=(Yt+yh)/2+.10; n=np.array([0,0,-1.]); cc=np.array([0,yy,zz]); r=RR*.98
    def dd(P,mat): a=np.linspace(0,2*np.pi,41); m=grilla(np.array([[cc+np.array([np.cos(t)*rr,np.sin(t)*rr,-d]) for t in a] for rr,d in P])); pon(mat,orientar(m,cc+[0,0,-.09]),'porton',0)
    dd([(.001,0),(r*.9,0),(r,.03),(r,.15),(r*.9,.185),(r*.72,.187)],'plastico'); dd([(r*.72,.186),(r*.70,.196),(.001,.204)],'pintura')
# ---------- interior ----------
kz=zC-1.03; ky=(al/1.456)
def but(x,z,an=.24):
    b=.50*ky; pon('tapiz',caja((x,b,z),(an,.085,.25),.1),'interior',0); m=caja((0,.31,0),(an*.96,.33,.075),.1); r=.32; p=m.p.copy(); m.p=np.c_[p[:,0]+x,b+.02+p[:,1]*np.cos(r)*ky**.5+p[:,2]*np.sin(r),z-.24+p[:,2]*np.cos(r)-p[:,1]*np.sin(r)]; pon('tapiz',m,'interior',0); an<.3 and pon('tapiz',caja((x,b+.65*ky**.5,z-.47),(.13,.085,.045),.1),'interior',0)
for x in(.36*kx,-.36*kx): but(x,max(.02+kz*.6,zC8+.54) if A.get('simple') else .02+kz*.6)
if not A.get('furgon') and not A.get('simple'): but(0,zC8+.42 if CAJA else max(zr+.40,-.86+kz*.3),.56*kx)
dy=hc-.985; xd=(eb[0]-.03)/.75
db=np.array([[(x*xd,.80+dy,.98-c+kz),(x*xd,.955+dy,.86-c+kz),(x*xd,.955+dy,.72-c*.8+kz),(x*xd,.88+dy,.62-c*.5+kz),(x*xd,.70+dy,.60-c*.4+kz),(x*xd,.45,.62-c*.3+kz)] for x,c in((q,.40*(abs(q)/.74)**2.4) for q in np.linspace(-.72,.72,21))]); pon('gris',orientar(grilla(db),(0,.7,.9+kz)),'interior',0)
pon('gris',grilla(np.array([[(x*kx,piM+.11,z) for x in(-.74,.74)] for z in(zf-.38,(zC8+.04) if CAJA else zr-.38)])),'interior',0); (None if CAJA else pon('gris',caja((0,yh-.10,zT+dl+(.36 if not SED else .16)),(.58*kx,.02,.22),.1),'interior',0))
vo_=[]
for i in range(33): t=i/32*2*np.pi; d=np.array([np.cos(t),np.sin(t)*.9,-np.sin(t)*.42]); vo_.append(np.array([.36*kx,.92+dy,.50+kz])+d*.18)
pon('oscuro',orientar(barra(np.array(vo_),oval(.014,.014,8)),(.36*kx,.92+dy,.5+kz)),'interior',0)
# ---------- motor: el del 208, acomodado al hueco de cada auto ----------
yk=float(np.interp(zf+.10,CAPO.p[np.argsort(CAPO.p[:,2]),2],CAPO.p[np.argsort(CAPO.p[:,2]),1]))-.055; kY=min(1.12,yk/.845)
def mz(z): z=np.asarray(z,float); return np.where(z>1.27,zf+(z-1.27)*(vd-.10)/.745,zf+(z-1.27)*min(1.,(pa+.02)/.30))
def en_motor(m,sim=0):
    if m is None: return
    m.p=np.c_[m.p[:,0]*kx*.97,m.p[:,1]*kY,mz(m.p[:,2])]; return m
