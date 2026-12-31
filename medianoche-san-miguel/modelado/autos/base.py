"""SMU · carrocerías por piezas. Superficies suaves a partir de una grilla de puntos, cortadas en paneles reales
(capó, puertas, guardabarros, paragolpes…) con su luz entre chapas. x costado, y alto, z adelante; metros."""
import numpy as np, shapely, os
from shapely.geometry import Polygon, LineString, Point
from scipy.interpolate import BSpline, make_interp_spline
def bs(P,n):
    """B-spline cúbica que pasa cerca de los puntos (muy suave), por el eje 0"""
    P=np.asarray(P,float); Q=P.copy()
    m=len(P); k=np.r_[[0]*3,np.arange(m-2),[m-3]*3].astype(float)
    g=np.array([k[i+1:i+4].mean() for i in range(m)])
    for _ in range(12): Q+= .8*(P-BSpline(k,Q,3)(g))*np.r_[1,np.ones(m-2)*.82,1].reshape([-1]+[1]*(P.ndim-1))
    return BSpline(k,Q,3),g
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
class Malla:
    """triángulos con atributos por vértice"""
    def __init__(s,p,t,n=None,a=None): s.p=np.asarray(p,float);s.t=np.asarray(t,int);s.n=n;s.a=a or {}
    entero=False
    def copia(s): return Malla(s.p.copy(),s.t.copy(),None if s.n is None else s.n.copy(),{k:v.copy() for k,v in s.a.items()})
def grilla(G,atr=None,inv=False):
    G=np.asarray(G,float); m,n=G.shape[:2]; I=np.arange(m*n).reshape(m,n); a,b,c,d=I[:-1,:-1].ravel(),I[1:,:-1].ravel(),I[1:,1:].ravel(),I[:-1,1:].ravel()
    T=np.r_[np.c_[a,b,c],np.c_[a,c,d]]; T=T[:,::-1] if inv else T
    du=np.gradient(G,axis=0); dv=np.gradient(G,axis=1); N=np.cross(du,dv); N=N if not inv else -N; N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-12
    M=Malla(G.reshape(-1,3),T,N.reshape(-1,3),{k:np.asarray(v,float).reshape(-1) for k,v in (atr or {}).items()})
    q=np.linalg.norm(np.cross(M.p[T[:,1]]-M.p[T[:,0]],M.p[T[:,2]]-M.p[T[:,0]]),axis=1); M.t=T[q>1e-10]; return M
def _nuevo(M,i,j,w):
    r={k:v[i]*(1-w)+v[j]*w for k,v in M.a.items()}; n=M.n[i]*(1-w)[:,None]+M.n[j]*w[:,None]; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12
    return M.p[i]*(1-w)[:,None]+M.p[j]*w[:,None],n,r
def refinar(M,f,cerca,veces=1):
    """parte en cuatro los triángulos cercanos al corte para que las esquinas salgan limpias"""
    for _ in range(veces):
        v=f(M); T=M.t; q=np.min(np.abs(v[T]),axis=1)<cerca; L=T[q]
        if not len(L): return M
        E=np.sort(np.r_[L[:,[0,1]],L[:,[1,2]],L[:,[2,0]]],axis=1); U,iv=np.unique(E,axis=0,return_inverse=True); iv=iv.ravel()
        p,n,a=_nuevo(M,U[:,0],U[:,1],np.full(len(U),.5)); o=len(M.p); k=len(L); ab,bc,ca=o+iv[:k],o+iv[k:2*k],o+iv[2*k:]; A,B,C=L.T
        # vecinos: se parten por el mismo punto para no dejar rendijas
        d={tuple(e):o+i for i,e in enumerate(U.tolist())}; R=[]
        for t in T[~q].tolist():
            m=[d.get((min(t[i],t[(i+1)%3]),max(t[i],t[(i+1)%3]))) for i in range(3)]; c=sum(x is not None for x in m)
            if c==0: R.append(t); continue
            P=[]
            for i in range(3):
                P.append(t[i]); 
                if m[i] is not None: P.append(m[i])
            if c==1:
                i=[j for j,x in enumerate(P) if x>=o][0]; P=P[i:]+P[:i]; R+=[[P[0],P[1],P[2]],[P[0],P[2],P[3]]]
            elif c==2:
                i=[j for j,x in enumerate(P) if x<o and P[j-1]>=o and P[(j+1)%5]>=o][0]; P=P[i:]+P[:i]; R+=[[P[0],P[1],P[4]],[P[1],P[2],P[4]],[P[2],P[3],P[4]]]
            else: R+=[[t[0],m[0],m[2]],[t[1],m[1],m[0]],[t[2],m[2],m[1]],m]
        M=Malla(np.r_[M.p,p],np.r_[np.array(R,int).reshape(-1,3),np.c_[A,ab,ca],np.c_[B,bc,ab],np.c_[C,ca,bc],np.c_[ab,bc,ca]],np.r_[M.n,n],{k:np.r_[M.a[k],a[k]] for k in M.a})
    return M
def cortar(M,f,cerca=.03,veces=1):
    """se queda con la parte donde f<0"""
    M=refinar(M,f,cerca,veces) if veces else M; v=f(M); v=np.where(np.abs(v)<1e-7,1e-7,v); d=v<0; T=M.t; c=d[T].sum(1); R=[T[c==3]]
    P=[];ed={}
    I=[];J=[];o=len(M.p)
    def e(i,j):
        k=(min(i,j),max(i,j))
        if k not in ed: ed[k]=o+len(I); I.append(i);J.append(j)
        return ed[k]
    for t in T[(c==1)|(c==2)].tolist():
        q=[d[i] for i in t]
        if sum(q)==1: i=q.index(True); a,b,g=t[i],t[(i+1)%3],t[(i+2)%3]; P.append([a,e(a,b),e(a,g)])
        else: i=q.index(False); a,b,g=t[i],t[(i+1)%3],t[(i+2)%3]; x,y=e(a,b),e(a,g); P+=[[x,b,g],[x,g,y]]
    if I:
        I=np.array(I);J=np.array(J); w=v[I]/(v[I]-v[J]); p,n,a=_nuevo(M,I,J,w); M=Malla(np.r_[M.p,p],M.t,np.r_[M.n,n],{k:np.r_[M.a[k],a[k]] for k in M.a})
    T=np.r_[R[0],np.array(P,int).reshape(-1,3)]
    u,iv=np.unique(T,return_inverse=True); return Malla(M.p[u],iv.reshape(-1,3),M.n[u],{k:x[u] for k,x in M.a.items()})
def dist(pol,x,y):
    """distancia con signo a un polígono: negativa adentro"""
    q=shapely.points(np.c_[x,y]); d=shapely.distance(pol.boundary,q); return np.where(shapely.contains(pol,q),-d,d)
def red(P,r): return Polygon(P).buffer(-r).buffer(r,quad_segs=8)
def borde(M):
    E=np.r_[M.t[:,[0,1]],M.t[:,[1,2]],M.t[:,[2,0]]]; 
    # une vértices repetidos por posición
    _,iv=np.unique(np.round(M.p*20000),axis=0,return_inverse=True); iv=iv.ravel(); F=np.sort(iv[E],axis=1); _,ix,ct=np.unique(F,axis=0,return_index=True,return_counts=True); return E[ix[ct==1]]
def pared(M,h,hacia=None,filtro=None,fuera=0.):
    """canto de la chapa: dobla hacia adentro h metros, con un filo apenas redondeado"""
    if os.environ.get("LIV")=="1": return None
    E=borde(M)
    if filtro is not None and len(E): E=E[filtro(M.p[E].mean(1))]
    if not len(E): return None
    a,b=M.p[E[:,0]],M.p[E[:,1]]; na,nb=M.n[E[:,0]],M.n[E[:,1]]; D=(lambda n:-n) if hacia is None else (lambda n:np.broadcast_to(np.asarray(hacia,float),n.shape))
    A=a+D(na)*h;B=b+D(nb)*h; N=np.cross(b-a,D((na+nb)/2)); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12
    n=len(E); p=np.r_[a,b,B,A]; i=np.arange(n); s=.45; na2=na*s+N*(1-s); nb2=nb*s+N*(1-s)
    return Malla(p,np.r_[np.c_[i,i+2*n,i+n],np.c_[i,i+3*n,i+2*n]],np.r_[na2,nb2,N,N],{k:np.r_[v[E[:,0]],v[E[:,1]],v[E[:,1]],v[E[:,0]]] for k,v in M.a.items()})
def correr(M,d): q=M.copia(); q.p=q.p+q.n*(d(q) if callable(d) else d)[...,None] if callable(d) else q.p+q.n*d; return q
def unir(L):
    L=[m for m in L if m is not None and len(m.t)]; o=0;T=[]
    for m in L: T.append(m.t+o);o+=len(m.p)
    K=set.intersection(*[set(m.a) for m in L]); R=Malla(np.concatenate([m.p for m in L]),np.concatenate(T),np.concatenate([m.n for m in L]),{k:np.concatenate([m.a[k] for m in L]) for k in K}); R.entero=L[0].entero; return R
def espejo(M): q=M.copia(); q.p[:,0]*=-1; q.n[:,0]*=-1; q.t=q.t[:,::-1]; return q
def barra(C,sec,arriba=(0,1,0),tapas=True):
    """tubo con sección propia siguiendo una curva"""
    C=np.asarray(C,float); t=np.gradient(C,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); up=np.asarray(arriba,float); s=np.cross(t,up); s/=np.linalg.norm(s,axis=1,keepdims=True)+1e-9; u=np.cross(s,t); S=np.asarray(sec,float)
    if S.ndim==2: S=np.broadcast_to(S,(len(C),)+S.shape)
    G=C[:,None]+s[:,None]*S[...,0:1]+u[:,None]*S[...,1:2]; return grilla(G,inv=False)
def oval(a,b,n=16,k=2.): t=np.linspace(0,2*np.pi,n+1); c,s=np.cos(t),np.sin(t); return np.c_[a*np.sign(c)*np.abs(c)**(2/k),b*np.sign(s)*np.abs(s)**(2/k)]
def caja(c,h,r=.0,seg=1):
    """caja de cantos redondeados"""
    c=np.asarray(c,float);h=np.asarray(h,float);n=5 if os.environ.get('LIV')=='1' else 8;L=[]
    a=np.linspace(-np.pi/2,np.pi/2,n);b=np.linspace(0,2*np.pi,2*n+5)
    A,B=np.meshgrid(a,b,indexing='ij'); e=.22 if r else .05; g=lambda v:np.sign(v)*np.abs(v)**e
    X=np.stack([g(np.cos(A))*g(np.cos(B))*h[0],g(np.sin(A))*h[1],g(np.cos(A))*g(np.sin(B))*h[2]],-1)+c; return grilla(X,inv=False)
def orientar(M,centro):
    f=np.cross(M.p[M.t[:,1]]-M.p[M.t[:,0]],M.p[M.t[:,2]]-M.p[M.t[:,0]]); 
    if ((M.p[M.t].mean(1)-np.asarray(centro))*f).sum()<0: M.t=M.t[:,::-1]
    N=np.zeros_like(M.p); f=np.cross(M.p[M.t[:,1]]-M.p[M.t[:,0]],M.p[M.t[:,2]]-M.p[M.t[:,0]])
    if (M.n[M.t].mean(1)*f).sum()<0: M.n=-M.n
    return M
import bpy
from scipy.spatial import cKDTree
def aliviar(M,n):
    """Blender simplifica la chapa; las normales se toman de la superficie original para que el reflejo siga liso"""
    if len(M.t)<=n: return M
    ce=np.abs(M.p[:,0])<1e-4
    if ce.sum()>4 and not M.entero and M.p[:,0].min()>-1e-3: M=M.copia(); M.p[ce,0]=0; M=unir([M,espejo(M)]); M.entero=True; n*=2
    en=M.entero
    _,ix,iv=np.unique(np.round(M.p*50000),axis=0,return_index=True,return_inverse=True); iv=iv.ravel(); T=iv[M.t]; T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,2]!=T[:,0])]; p=M.p[ix]
    me=bpy.data.meshes.new('x'); me.from_pydata(p.tolist(),[],T.tolist()); ob=bpy.data.objects.new('x',me); bpy.context.scene.collection.objects.link(ob)
    d=ob.modifiers.new('d','DECIMATE'); d.ratio=n/len(T); d.use_collapse_triangulate=True
    e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); m=e.to_mesh(); q=np.zeros(len(m.vertices)*3); m.vertices.foreach_get('co',q); q=q.reshape(-1,3); m.calc_loop_triangles(); t=np.zeros(len(m.loop_triangles)*3,int); m.loop_triangles.foreach_get('vertices',t); t=t.reshape(-1,3)
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    d_,k=cKDTree(M.p).query(q,k=14); w=np.exp(-(d_/.012)**2)+1e-9; w/=w.sum(1,keepdims=True); N=(M.n[k]*w[...,None]).sum(1); N/=np.linalg.norm(N,axis=1,keepdims=True)
    # sobre el eje del auto la normal no puede mirar de costado
    R=Malla(q,t,N,{a:(v[k]*w).sum(1) for a,v in M.a.items()}); R.entero=en; return R
def area(M): return np.linalg.norm(np.cross(M.p[M.t[:,1]]-M.p[M.t[:,0]],M.p[M.t[:,2]]-M.p[M.t[:,0]]),axis=1).sum()/2
import os
DET=[float(os.environ.get("DET","1"))]
def con_pared(M,h,n=None,**k):
    if n is None: E=borde(M); L=np.linalg.norm(M.p[E[:,0]]-M.p[E[:,1]],axis=1).sum(); n=int((1000*area(M)+(70 if area(M)>.05 else 38)*L+12))
    m=aliviar(M,int(n*DET[0])); return unir([m,pared(m,h,**k)])
