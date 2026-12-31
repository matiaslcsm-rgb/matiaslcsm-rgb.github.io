from base import *
import sys
# ---------- GRILLA: 18 estaciones (del centro de la trompa al centro de la cola) x 10 alturas ----------
# cada estación: lista de (x,y,z) de abajo hacia arriba; las del costado siguen hasta el techo
def E(*L): return [tuple(p) for p in L]
F=[ # trompa: labio, toma, paragolpes, parrilla alta, borde del capó
 E((0,.175,2.03),(0,.235,2.085),(0,.35,2.115),(0,.47,2.115),(0,.60,2.10),(0,.70,2.072),(0,.762,2.02)),
 E((.30,.172,2.01),(.30,.232,2.066),(.30,.35,2.095),(.30,.47,2.093),(.30,.60,2.078),(.30,.702,2.048),(.29,.766,1.99)),
 E((.56,.168,1.945),(.565,.23,2.0),(.57,.35,2.02),(.565,.47,2.01),(.555,.60,1.99),(.545,.708,1.955),(.52,.778,1.89)),
 E((.725,.168,1.82),(.735,.235,1.865),(.74,.35,1.875),(.735,.48,1.86),(.722,.61,1.835),(.70,.725,1.795),(.65,.80,1.74)),
 E((.80,.17,1.67),(.822,.245,1.70),(.832,.36,1.70),(.832,.49,1.69),(.82,.62,1.67),(.79,.745,1.64),(.715,.828,1.60)),
 E((.815,.18,1.50),(.848,.26,1.51),(.862,.38,1.51),(.866,.51,1.50),(.857,.65,1.49),(.822,.78,1.475),(.74,.858,1.455)),
 E((.81,.19,1.27),(.85,.27,1.27),(.868,.39,1.27),(.876,.53,1.27),(.872,.68,1.27),(.838,.822,1.26),(.752,.893,1.24)),
 E((.80,.195,1.0),(.842,.27,1.0),(.858,.39,1.0),(.868,.53,1.0),(.868,.69,1.0),(.842,.845,1.0),(.765,.921,.98)),
 # base del parante A y para arriba el parante
 E((.80,.20,.66),(.842,.265,.66),(.852,.38,.66),(.862,.52,.66),(.866,.68,.655),(.846,.85,.65),(.778,.945,.62),(.70,1.09,.36),(.632,1.235,.10),(.575,1.343,-.10)),
 E((.80,.20,.36),(.844,.262,.36),(.85,.375,.36),(.862,.52,.36),(.868,.68,.355),(.85,.848,.34),(.79,.945,.30),(.725,1.10,.10),(.655,1.25,-.12),(.588,1.362,-.27)),
 E((.80,.20,-.05),(.845,.262,-.05),(.85,.375,-.05),(.862,.52,-.05),(.869,.68,-.06),(.853,.848,-.08),(.795,.946,-.11),(.735,1.10,-.23),(.668,1.255,-.36),(.598,1.375,-.45)),
 E((.80,.20,-.48),(.844,.265,-.48),(.852,.38,-.48),(.863,.52,-.48),(.870,.68,-.485),(.855,.852,-.50),(.796,.953,-.52),(.735,1.105,-.575),(.668,1.258,-.63),(.598,1.375,-.68)),
 E((.80,.205,-.90),(.844,.275,-.90),(.858,.39,-.90),(.870,.53,-.90),(.877,.69,-.90),(.861,.862,-.90),(.798,.968,-.905),(.730,1.115,-.915),(.66,1.26,-.925),(.588,1.368,-.93)),
 E((.80,.22,-1.27),(.845,.30,-1.27),(.866,.42,-1.27),(.880,.56,-1.27),(.884,.71,-1.27),(.866,.875,-1.265),(.79,.985,-1.25),(.712,1.125,-1.21),(.638,1.255,-1.18),(.566,1.350,-1.16)),
 E((.79,.25,-1.60),(.832,.33,-1.605),(.852,.45,-1.61),(.862,.58,-1.61),(.860,.72,-1.60),(.832,.875,-1.575),(.748,.99,-1.525),(.665,1.12,-1.45),(.590,1.24,-1.39),(.522,1.328,-1.34)),
 E((.69,.275,-1.80),(.728,.35,-1.812),(.748,.47,-1.825),(.752,.59,-1.825),(.742,.72,-1.81),(.708,.87,-1.775),(.63,.99,-1.70),(.555,1.115,-1.605),(.49,1.235,-1.525),(.43,1.327,-1.455)),
 E((.38,.285,-1.885),(.40,.36,-1.90),(.41,.48,-1.915),(.41,.60,-1.915),(.40,.73,-1.90),(.385,.87,-1.862),(.35,.99,-1.785),(.315,1.115,-1.685),(.285,1.24,-1.59),(.25,1.338,-1.505)),
 E((0,.285,-1.905),(0,.36,-1.92),(0,.48,-1.935),(0,.60,-1.935),(0,.73,-1.92),(0,.872,-1.882),(0,.992,-1.805),(0,1.118,-1.705),(0,1.245,-1.605),(0,1.343,-1.518))]
NB=7
def suave(U,V,filas,n):  # superficie: primero a lo largo, después a lo alto
    G=np.array([f[:n] for f in filas]); B,gu=bs(G,3); C=B(U); B2,gv=bs(C.transpose(1,0,2),3); return B2(V).transpose(1,0,2),gu,gv
def param(g,i): return g[i]
# lo de abajo, toda la vuelta; lo de arriba, desde el parante A
NU,NV=420,64
_,gu=bs(np.zeros((18,3)),3); _,gv=bs(np.zeros((10,3)),3)
def lado(NU,NV):
    # la parte de arriba de las estaciones de adelante se inventa siguiendo la caja: sólo sirve para que la curva no pegue un salto
    P=np.zeros((18,10,3))
    for i,f in enumerate(F):
        P[i,:len(f)]=f
        if len(f)<10:
            for j in range(7,10):
                q=np.array(F[8][j])-np.array(F[8][6]); P[i,j]=np.array(f[6])+q*np.array([1,1,.75])
    BU,_=bs(P,3); Bv,_=bs(P.transpose(1,0,2),3)
    # tensor completo
    def S(u,v):
        A=BU(np.asarray(u)); return A
    return P
P0=lado(0,0)
# la grilla sigue del otro lado del eje, en espejo: así la trompa y la cola cruzan el centro sin quiebre
_m=np.array([-1,1,1.])
def ext(P): return np.concatenate([P[2:0:-1]*_m,P,P[-2:-4:-1]*_m])
def tensor(P,u,v):
    A,_=bs(ext(P),3); X=A(np.asarray(u,float)); B,_=bs(X.transpose(1,0,2),3); return B(v).transpose(1,0,2)
_k=np.r_[[0]*3,np.arange(20),[19]*3]; gu=np.array([_k[i+1:i+4].mean() for i in range(22)])[2:20]; gv=np.array([np.r_[[0]*3,np.arange(8),[7]*3][i+1:i+4].mean() for i in range(10)])
u0,umax,vmax=gu[0],gu[17],7
# paso parejo en metros
def parejo(P,n,eje=0):
    f=np.linspace(u0 if eje==0 else 0,umax if eje==0 else vmax,2000); C=tensor(P,f,gv[[4]])[:,0] if eje==0 else tensor(P,gu[[10]],f)[0]
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]; return np.interp(np.linspace(0,d[-1],n),d,f),d,f
U,dU,fU=parejo(P0,300); V,dV,fV=parejo(P0,96,1)
V=np.sort(np.r_[V,gv[6]]); 
G=tensor(P0,U,V); print('eje',abs(G[0,:,0]).max(),abs(G[-1,:,0]).max()); G[0,:,0]=0; G[-1,:,0]=0
ARC=np.interp(U,fU,dU); LARGO=dU[-1]
E_=lambda n:None
def rasgos(G):
    """nervios y panza: se suman sobre la superficie lisa"""
    x,y,z=G[...,0],G[...,1],G[...,2]; dx=np.zeros_like(x)
    c=(np.abs(z)<1.9)*(x>.45)
    # pasarruedas: la chapa sale un poco alrededor de la rueda
    for zr in(1.27,-1.27):
        d=np.hypot(z-zr,y-.31); dx+=.014*np.exp(-((d-.40)/.075)**2)*(y>.2)*c
    # nervio de abajo de las puertas, que sube hacia atrás
    l=.335+.05*(.7-z)/1.6; t=(y-l)/.045; k=ss(.86,.62,z)*ss(-.95,-.72,z); dx+=k*(-.016*np.exp(-(np.minimum(t,0)+0)**2/3)*(t<0)-.016*np.exp(-t*1.2)*(t>=0))*(y<.62)
    # filo del hombro
    h=.86+.035*(.9-z)/1.8; t=(y-h)/.03; k=ss(1.62,1.2,z)*ss(-1.75,-1.3,z); dx+=k*.007*np.exp(-t*t)
    G=G.copy(); G[...,0]+=dx*np.clip(x/.8,0,1)**2; return G
G=rasgos(G)
uu=np.repeat(ARC[:,None],len(V),1); vv=np.repeat(V[None],len(U),0); uk=np.repeat(U[:,None],len(V),1)
COST=grilla(G,{'s':uu,'v':vv,'u':uk})
# mitad de adelante sólo hasta el borde del capó
iA=np.argmin(abs(U-gu[8])); iV=np.argmin(abs(V-gv[6]))
COST=cortar(COST,lambda M:np.minimum(M.a['v']-gv[6],gu[8]-M.a['u']),veces=0)
# ---------- PAÑOS DE ARRIBA ----------
def coons(a,b,c,d,n,m,bomba=None):
    """a: borde de adelante (centro→afuera), b: borde de atrás, c: línea del centro (adelante→atrás), d: borde de afuera"""
    def r(L,k):
        L=L[np.r_[True,np.linalg.norm(np.diff(L,axis=0),axis=1)>1e-6]]; w=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))]; return make_interp_spline(w/w[-1],L,k=3)(np.linspace(0,1,k))
    a,b,c,d=r(np.asarray(a,float),n),r(np.asarray(b,float),n),r(np.asarray(c,float),m),r(np.asarray(d,float),m); s=np.linspace(0,1,n)[None,:,None];t=np.linspace(0,1,m)[:,None,None]
    X=(1-t)*a[None]+t*b[None]+(1-s)*c[:,None]+s*d[:,None]-((1-s)*(1-t)*a[0]+s*(1-t)*a[-1]+(1-s)*t*b[0]+s*t*b[-1])
    return X
def curva(P,n=60): B,_=bs(np.array(P,float),3); return B(np.linspace(0,len(P)-3,n))
borde_cap=tensor(P0,np.linspace(u0,gu[8],400),[gv[6]])[:,0]; ie=int(400*(gu[3]-u0)/(gu[8]-u0))
borde_cap[0,0]=0
par=tensor(P0,[gu[8]],np.linspace(gv[6],vmax,80))[0]
techo=tensor(P0,np.linspace(gu[8],umax,400),[vmax])[:,0]; techo[-1,0]=0; it=int(400*(gu[14]-gu[8])/(umax-gu[8]))
cowl=curva([(0,.985,1.03),(.25,.984,1.015),(.5,.975,.94),(.68,.96,.79),borde_cap[-1]])
cen_cap=curva([borde_cap[0],(0,.835,1.86),(0,.895,1.62),(0,.945,1.32),(0,.985,1.03)])
CAP=coons(borde_cap[:ie],cowl,cen_cap,borde_cap[ie-1:],70,90)
def capo_forma(X):
    x,z=X[...,0],X[...,2]; X=X.copy(); t=np.clip((2.02-z)/1.0,0,1); 
    b=np.sin(np.pi*np.clip(t,0,1))**.8*np.clip(1-(x/.80)**2,0,1); X[...,1]+=.022*b
    xc=.37+.23*t; k=ss(-.02,.45,t)*ss(1.08,.75,t); X[...,1]+=k*.017*ss(xc+.04,xc-.02,x); return X
CAPO=grilla(capo_forma(CAP),{'w':CAP[...,0]})
bajo_par=cowl
par_t=curva([(0,1.418,.055),(.25,1.413,.04),(.42,1.40,-.0),(.53,1.375,-.055),par[-1]])
cen_par=curva([(0,.985,1.03),(0,1.13,.73),(0,1.29,.36),(0,1.418,.055)])
PB=coons(cowl,par_t,cen_par,par,60,60); PARAB=grilla(PB,{'w':PB[...,0]})
cen_te=curva([(0,1.418,.055),(0,1.448,-.25),(0,1.456,-.60),(0,1.432,-1.05),(0,1.392,-1.36),techo[-1]])
TE=coons(par_t,techo[it:][::-1],cen_te,techo[:it+1],50,110); TECHO=grilla(TE,{'w':TE[...,0]})
BASE=dict(COST=COST,CAPO=CAPO,PARAB=PARAB,TECHO=TECHO)
CEN=(0,.7,0)
for m in BASE.values():
    orientar(m,CEN); c=np.abs(m.p[:,0])<1e-4; m.n[c,0]=0; m.n[c]/=np.linalg.norm(m.n[c],axis=1,keepdims=True)
if __name__=='__main__':
    print({k:(len(m.p),len(m.t),m.p.min(0).round(2),m.p.max(0).round(2)) for k,m in BASE.items()}); print(LARGO)
    import exportar; exportar.guardar([('pintura',m) for m in BASE.values()],'prueba.js')
