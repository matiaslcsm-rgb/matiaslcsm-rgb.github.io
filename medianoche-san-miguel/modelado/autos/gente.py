"""SMU · cuerpos de la gente: se arman con volúmenes suaves, Blender los simplifica y salen con huesos y zonas de color.
Uso: python3 gente.py → ../gente.js"""
import numpy as np,bpy,json,base64
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
REM,PIEL,PANT,PELO,ZAP,MANGA,PIERNA=0,1,2,3,4,5,6
def cap(p,a,b,ra,rb):
    a=np.array(a,float);b=np.array(b,float);d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1); return np.linalg.norm(p-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def eli(p,c,r): q=(p-np.array(c))/np.array(r); k=np.linalg.norm(q,axis=-1); return (k-1)*min(r)*(.6+.4*np.clip(k,0,1))
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def cuerpo(mujer=0,chico=0,gorra=0):
    an=.88 if mujer else 1.; ca=1.06 if mujer else 1.; X=[]   # (grupo, función, zona)
    T=[]; add=lambda g,f,z:X.append((g,f,z))
    add('t',lambda p:eli(p,(0,.935,-.005),(.158*ca,.115,.112)),PANT); add('t',lambda p:eli(p,(0,1.11,.0),(.142*an,.17,.100)),REM); add('t',lambda p:eli(p,(0,1.285,.002),(.172*an,.15,.112)),REM)
    if mujer:
        for s in(1,-1): add('t',lambda p,s=s:eli(p,(s*.068,1.285,.078),(.062,.062,.058)),REM)
    sh=.168*an; add('t',lambda p:cap(p,(-sh,1.405,-.005),(sh,1.405,-.005),.060,.060),REM); add('t',lambda p:cap(p,(0,1.42,-.01),(0,1.53,.008),.052 if not mujer else .043,.046 if not mujer else .040),PIEL)
    add('c',lambda p:eli(p,(0,1.64,.010),(.076,.108,.092)),PIEL); add('c',lambda p:eli(p,(0,1.575,.035),(.052,.050,.058)),PIEL); add('c',lambda p:eli(p,(0,1.625,.102),(.013,.022,.016)),PIEL)
    for s in(1,-1): add('c',lambda p,s=s:eli(p,(s*.078,1.63,.0),(.012,.026,.017)),PIEL)
    add('h',lambda p:np.maximum(eli(p,(0,1.665,-.006),(.090,.100,.104)),np.minimum(p[...,2]-.052,1.70-p[...,1])) if not gorra else np.maximum(eli(p,(0,1.665,-.004),(.092,.098,.106)),1.672-p[...,1]),PELO)
    if gorra: add('h',lambda p:eli(p,(0,1.682,.125),(.070,.011,.062)),PELO)
    if mujer: add('h',lambda p:np.maximum(eli(p,(0,1.53,-.062),(.088,.185,.052)),1.36-p[...,1]),PELO)
    for s in(1,-1):
        g='b%d'%s; a0=(s*(sh+.028),1.40,-.005); a1=(s*(sh+.062),1.135,-.012); a2=(s*(sh+.074),.905,.045); k=.86 if mujer else 1
        add(g,lambda p,a=a0,b=a1,k=k:cap(p,a,b,.052*k,.039*k),REM); add(g,lambda p,a=a1,b=a2,k=k:cap(p,a,b,.037*k,.026*k),MANGA); add(g,lambda p,s=s:eli(p,(s*(sh+.077),.845,.060),(.021,.056,.034)),PIEL); add(g,lambda p,s=s:cap(p,(s*(sh+.068),.875,.080),(s*(sh+.066),.835,.098),.011,.009),PIEL)
        g='p%d'%s; x=s*.088*ca
        add(g,lambda p,x=x:cap(p,(x,.92,-.004),(x*1.03,.50,.008),.088*(1.03 if mujer else 1),.058),PANT); add(g,lambda p,x=x:cap(p,(x*1.03,.50,.008),(x*1.05,.105,-.016),.056,.040),PIERNA); add(g,lambda p,x=x:np.maximum(eli(p,(x*1.08,.050,.045),(.044,.052,.128)),-p[...,1]),ZAP)
    return X
def malla(X,n):
    h=.0105; ax=[np.arange(-.40,.401,h),np.arange(-.02,1.82,h),np.arange(-.20,.24,h)]; P=np.stack(np.meshgrid(*ax,indexing='ij'),-1); G={}
    for g,f,z in X: v=f(P); G[g]=v if g not in G else smin(G[g],v,.030 if g[0] in 'tbp' else .012)
    t=G['t']
    for g in G:
        if g[0]=='b': t=smin(t,G[g],.003+.019*np.clip((P[...,1]-1.12)/.2,0,1))
        if g[0]=='p': t=np.minimum(t,G[g]) if 0 else smin(t,G[g],.018)
    t=smin(t,G['c'],.012); t=np.minimum(t,G['h'])
    v,f,_,_=marching_cubes(t,0,spacing=(h,)*3); v+=[a[0] for a in ax]; f=f[:,::-1]
    me=bpy.data.meshes.new('g'); me.from_pydata(v.tolist(),[],f.tolist()); ob=bpy.data.objects.new('g',me); bpy.context.scene.collection.objects.link(ob)
    s=ob.modifiers.new('s','SMOOTH'); s.iterations=2; s.factor=.4; d=ob.modifiers.new('d','DECIMATE'); d.ratio=n/len(f); d.use_symmetry=False
    m=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); q=np.array([x.co[:] for x in m.vertices]); m.calc_loop_triangles(); T=np.array([x.vertices[:] for x in m.loop_triangles]); bpy.data.objects.remove(ob)
    # normales de la superficie original
    e=v[f]; N=np.cross(e[:,1]-e[:,0],e[:,2]-e[:,0]); nv=np.zeros_like(v); [np.add.at(nv,f[:,i],N) for i in range(3)]; nv/=np.linalg.norm(nv,axis=1,keepdims=True)+1e-9; c=v.mean(0)
    if ((e.mean(1)-[0,.9,0])*N).sum()<0: nv=-nv
    dd,k=cKDTree(v).query(q,k=8); nn=nv[k].mean(1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)
    E=q[T]; M=np.cross(E[:,1]-E[:,0],E[:,2]-E[:,0]); fl=(M*nn[T].mean(1)).sum(1)<0; T[fl]=T[fl][:,::-1]
    # zona de cada triángulo: el volumen más cercano
    ce=q[T].mean(1); D=np.stack([fu(ce) for _,fu,_ in X],1); Z=np.array([z for *_,z in X])[D.argmin(1)]; gr=np.array([g for g,*_ in X])[D.argmin(1)]
    # vértices separados por zona, así el color no se mezcla
    key={}; V=[];O=[];Tz=[]
    for t,z,g in zip(T,Z,gr):
        r=[]
        for i in t:
            c_=(int(i),int(z)); 
            if c_ not in key: key[c_]=len(V); V.append(i); O.append(z)
            r.append(key[c_])
        Tz.append(r)
    V=np.array(V); p=q[V]; ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
    lado=np.sign(p[:,0]); y=p[:,1]; ax_=np.abs(p[:,0])
    pie=ss(.97,.84,y)*(~np.isin(np.array(O),(PIEL,MANGA))); rod=ss(.54,.46,y); xb=np.interp(y,[.8,1.1,1.30,1.38,1.45],[.170,.168,.182,.172,.18]); brazo=ss(xb-.012,xb+.028,ax_)*(y>.78)*(y<1.47); esq=(y>.90)*(ax_<.19)*(y<1.2); brazo=np.where((ax_<.155)|np.isin(np.array(O),(PANT,PELO,PIERNA,ZAP)),0,brazo); cod=ss(1.17,1.09,y)*brazo
    B=np.stack([pie*(1-brazo),rod*(1-brazo),brazo,cod],1)
    return dict(p=p,n=nn[V],z=np.array(O),b=B,l=lado,t=np.array(Tz))
b64=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode(); S={}
for nom,k in(('h',{}),('m',dict(mujer=1)),('g',dict(gorra=1))):
    for lod,n in(('',1150),('l',430)):
        m=malla(cuerpo(**k),n); S[nom+lod]=[b64(np.round(m['p']*16000),'<i2'),b64(np.round(m['n']*127),'i1'),b64(np.c_[m['z'],np.round(m['b']*255)],'u1'),b64(m['t'],'<u2')]; print(nom+lod,len(m['p']),len(m['t']))
open('../gente.js','w').write('/* SMU · cuerpos de la gente (modelado/autos/gente.py): [posición, normal, zona y huesos, triángulos] */window.CUERPOS='+json.dumps(S,separators=(',',':'))+';\n')
