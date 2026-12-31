import numpy as np,json,base64
from base import *
def guardar(partes,sal,esp=True):
    d={}
    for i,(mat,m,*nom) in enumerate(partes):
        d.setdefault((nom[0] if nom else 'c',mat),[]).append(m)
    o=[]
    for (nom,mat),L in d.items():
        L=[x for x in L if x is not None and len(x.t)]
        for x in L: x.a={}
        m=unir(L+[espejo(x) for x in L]) if esp and not nom.startswith('_') else unir(L)
        b=lambda a,t:base64.b64encode(a.astype(t).tobytes()).decode()
        o.append(dict(n=nom,m=mat,p=b(m.p,'<f4'),q=b(np.round(m.n*32767),'<i2'),i=b(m.t,'<u4'),v=len(m.p),t=len(m.t)))
    open(sal,'w').write('window.CHAPA='+json.dumps(o)); print(sal,'verts',sum(x['v'] for x in o),'tris',sum(x['t'] for x in o))
def guardar2(O,sal,var='CHAPA'):
    d={}
    for mat,m,pieza,sim in O:
        if sim==2: d.setdefault((pieza+'_i',mat),[]).append(m); d.setdefault((pieza+'_d',mat),[]).append(espejo(m))
        else:
            d.setdefault((pieza,mat),[]).append(m)
            if sim==1: d[(pieza,mat)].append(espejo(m))
    o=[];b=lambda a,t:base64.b64encode(a.astype(t).tobytes()).decode();cu={}
    for (n,mat),L in d.items():
        L=[Malla(x.p,x.t,x.n) for x in L if len(x.t)]; m=unir(L); o.append(dict(n=n,m=mat,p=b(m.p,'<f4'),q=b(np.round(m.n*32767),'<i2'),i=b(m.t,'<u4'),v=len(m.p),t=len(m.t))); cu[n]=cu.get(n,0)+len(m.t)
    open(sal,'w').write('window.%s='%var+json.dumps(o)); print(sal,'verts',sum(x['v'] for x in o),'tris',sum(x['t'] for x in o)); print(cu)
