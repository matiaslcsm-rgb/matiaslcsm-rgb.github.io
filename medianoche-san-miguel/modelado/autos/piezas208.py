from filoso import *
import exportar
LUZ=.0028   # media luz entre chapas
O=[]        # (material, malla, pieza, simetría) simetría: 2 = una de cada lado, 1 = cruza el centro, 0 = tal cual
def pon(mat,m,pieza,sim):
    if sim==1 and m is not None and m.entero: sim=0
    if m is not None and len(m.t)>900 and m.a: m=aliviar(m,int(DET[0]*(700 if mat=='oscuro' else 1000)*max(area(m),.25)+150)) if mat in('oscuro','vidrio','vidriofaro') else m
    if m is not None and m.entero and sim==1: sim=0
    if m is not None and len(m.t): O.append((mat,m,pieza,sim)); 
    return m
zy=lambda M:(M.p[:,2],M.p[:,1]); sy=lambda M:(M.a['s'],M.p[:,1]); ry=lambda M:(LARGO-M.a['s'],M.p[:,1]); xy=lambda M:(M.p[:,0],M.p[:,1]); xz=lambda M:(M.p[:,0],M.p[:,2])
def dentro(P,co,r=.02,m=LUZ): Q=red(P,r) if not isinstance(P,Polygon) else P; return lambda M:dist(Q,*co(M))+m
def afuera(P,co,r=.02,m=LUZ): Q=red(P,r) if not isinstance(P,Polygon) else P; return lambda M:-dist(Q,*co(M))+m
nocentro=lambda c:np.abs(c[:,0])>.004
def chapa(M,h=.016,**k): return con_pared(M,h,filtro=nocentro,**k)
rueda_=lambda r:(lambda M:np.maximum(r-np.hypot(M.p[:,2]-1.27,M.p[:,1]-.31),r-np.hypot(M.p[:,2]+1.27,M.p[:,1]-.31)))
RA=.372
# ---------- contornos ----------
pta_d=[(.535,.27),(.60,.55),(.615,.80),(.56,.955),(.335,1.10),(.085,1.235),(-.085,1.322),(-.37,1.351),(-.345,.95),(-.325,.27)]
pta_t=[(-.325,.27),(-.345,.95),(-.37,1.351),(-.78,1.348),(-.965,1.312),(-1.065,1.19),(-1.095,1.02),(-1.065,.88),(-.985,.765),(-.875,.63),(-.835,.50),(-.825,.27)]
vid_d=[(.435,.985),(.262,1.098),(.03,1.223),(-.105,1.290),(-.342,1.314),(-.318,.985)]
vid_t=[(-.385,.987),(-.408,1.316),(-.76,1.312),(-.925,1.280),(-1.0,1.185),(-1.035,1.03),(-1.02,1.0)]
faro=[(.515,.742),(.80,.772),(1.085,.812),(1.075,.765),(.955,.662),(.74,.632),(.56,.684)]
luzdia=[(.865,.612),(.905,.622),(.985,.40),(.968,.372),(.945,.385)]
parr=[(-.5,.708),(.46,.722),(.505,.700),(.50,.655),(.385,.385),(.33,.345),(-.5,.330)]
toma=[(-.5,.302),(.36,.312),(.43,.335),(.70,.432),(.725,.418),(.50,.245),(.42,.222),(-.5,.215)]
par_d=[(-.5,.0),(-.5,.9),(1.075,.9),(1.085,.80),(1.075,.70),(1.10,.50),(1.3,.0)]
vent=[(-.6,1.062),(.44,1.066),(.525,1.082),(.535,1.10),(.435,1.262),(.40,1.283),(-.6,1.292)]
banda=[(-.5,.815),(-.5,.918),(.56,.922),(.86,.930),(1.02,.905),(1.0,.852),(.90,.792),(.62,.792),(.45,.812)]
porton=[(-.5,.578),(.52,.585),(.592,.635),(.625,.80),(.70,.93),(.685,1.0),(.60,1.16),(.52,1.31),(.50,1.40),(-.5,1.40)]
par_t=[(-.5,.0),(-.5,.578),(.52,.585),(.592,.635),(.615,.792),(.90,.792),(.985,.845),(1.03,.78),(1.05,.62),(1.02,.0)]
difu=[(-.5,.515),(.47,.512),(.545,.485),(.64,.40),(.655,.35),(.62,.24),(-.5,.24)]
Pr={k:red(v,r) for k,v,r in [('pta_d',pta_d,.03),('pta_t',pta_t,.03),('vid_d',vid_d,.022),('vid_t',vid_t,.022),('faro',faro,.012),('dia',luzdia,.01),('parr',parr,.025),('toma',toma,.012),('par_d',par_d,.02),('vent',vent,.03),('banda',banda,.015),('porton',porton,.03),('par_t',par_t,.02),('difu',difu,.03)]}
D=lambda k,co,m=LUZ:dentro(Pr[k],co,m=m); A=lambda k,co,m=LUZ:afuera(Pr[k],co,m=m)
# zona de adelante / costado / cola: para que un dibujo de la trompa no recorte el costado
ad=lambda M:M.a['s']-1.7; at=lambda M:(LARGO-1.45)-M.a['s']
sill=lambda M:.262-M.p[:,1]
C0=cortar(COST,rueda_(RA)); 
# ---------- puertas ----------
C1=cortar(C0,sill)
for n,p,v in(('puerta_d','pta_d','vid_d'),('puerta_t','pta_t','vid_t')):
    q=cortar(C1,D(p,zy)); q=cortar(q,A(v,zy,m=0)); pon('pintura',chapa(q,.02),n,2)
    # vidrio y burlete
    g=cortar(C1,D(v,zy,m=-.004)); pon('vidrio',correr(g,-.009),'vidrio_'+n,2)
    b=cortar(cortar(C1,D(v,zy,m=-.017)),A(v,zy,m=-.003)); b=correr(b,.0022); pon('negro',con_pared(b,.012),n,2)
# parante del medio negro
pm=cortar(cortar(C1,lambda M:np.maximum(M.p[:,1]-1.325,.972-M.p[:,1])),lambda M:np.abs(M.p[:,2]+.345+.04*(M.p[:,1]-.95)*1.6)-.045); 
for n,s in(('puerta_d',1),('puerta_t',-1)): q=cortar(pm,lambda M:s*(-.345-.0625*(M.p[:,1]-.95)-M.p[:,2])+LUZ); q=correr(q,.0016); pon('negro',con_pared(q,.01),n,2)
# ---------- guardabarros, lateral, paragolpes ----------
fren=cortar(C0,ad); med=lambda M:.262-M.p[:,1]
gd=cortar(cortar(cortar(C1,lambda M:M.a['s']-2.6),lambda M:-dist(Pr['pta_d'],*zy(M))+LUZ),lambda M:np.where(M.a['s']<1.6,-dist(Pr['par_d'],*sy(M))+LUZ,-1.))
gd=cortar(cortar(gd,lambda M:np.where(M.a['s']<1.6,-dist(Pr['faro'],*sy(M))+LUZ,-1.)),lambda M:M.p[:,1]-(.945+.0*M.p[:,2])); gd=cortar(gd,lambda M:.50-M.p[:,2]) 
pon('pintura',chapa(gd),'guardabarro',2)
la=cortar(cortar(C1,lambda M:-dist(Pr['pta_d'].union(Pr['pta_t']).buffer(.004).buffer(-.004),*zy(M))+LUZ),lambda M:M.p[:,2]-.66)
la=cortar(la,lambda M:np.where((M.p[:,2]>.56)&(M.p[:,1]<.93),1.,-1.),veces=0)
la=cortar(la,lambda M:np.where(LARGO-M.a['s']<1.4,-dist(Pr['par_t'],*ry(M))+LUZ,-1.)); la=cortar(la,lambda M:np.where(LARGO-M.a['s']<1.4,-dist(Pr['banda'],*ry(M))+LUZ,-1.)); la=cortar(la,lambda M:np.where(LARGO-M.a['s']<1.4,-dist(Pr['porton'],*ry(M))+LUZ,-1.))
pon('pintura',chapa(la),'lateral',2)
pd=cortar(fren,D('par_d',sy)); pd=cortar(pd,A('faro',sy)); 
for k in('dia','parr','toma'): pd=cortar(pd,A(k,sy,m=0))
pd=cortar(pd,lambda M:M.a['v']-gv[6]+.03,veces=0); pon('pintura',con_pared(pd,.035,filtro=nocentro),'paragolpe_d',1)
# ---------- parrilla: malla de barritas de verdad ----------
fo=cortar(fren,D('parr',sy,m=-.004)); pon('oscuro',correr(fo,-.045),'paragolpe_d',1)
mk=cortar(cortar(fren,D('parr',sy,m=-.001)),A('parr',sy,m=-.017)); mk=correr(mk,.002); pon('negro',con_pared(mk,.02,filtro=nocentro),'paragolpe_d',1)
def malla(k,sep,g,prof,mat,cor=0,m=.0):
    """rejilla: barras horizontales onduladas y nervios cortos trabados"""
    b=cortar(fren,D(k,sy,m=m)); L=[]; y0=.2
    def f(M):
        s,y=M.a['s'],M.p[:,1]; yy=(y-y0)/sep; fi=np.floor(yy); h=np.abs(yy-fi-.5)*sep; a=(.5*sep-h)-g/2
        if cor: c=np.abs(((s/cor+.5*(fi%2))%1)-.5)*cor; a=np.minimum(a,.5*cor-c-g/2)
        return a
    q=cortar(b,f,cerca=.02,veces=1); q=correr(q,-prof); return con_pared(q,.012,n=4500 if k=='parr' else 1500)
pon('plata',malla('parr',.0285,.0075,.012,'plata',.062),'paragolpe_d',1)
pon('oscuro',correr(cortar(fren,D('toma',sy,m=-.004)),-.05),'paragolpe_d',1); pon('negro',malla('toma',.021,.008,.018,'negro'),'paragolpe_d',1)
# luz de día
q=correr(cortar(fren,D('dia',sy,m=.004)),-.004); pon('luz',q,'optica',2); q=cortar(cortar(fren,D('dia',sy,m=.0)),A('dia',sy,m=-.0035)); pon('negro',con_pared(q,.02),'optica',2)
# ---------- ópticas ----------
fz=cortar(fren,D('faro',sy)); pon('vidriofaro',fz,'optica',2); pon('negro',pared(fz,.05),'optica',2); fd=correr(cortar(fren,D('faro',sy,m=-.002)),-.05); pon('negro',fd,'optica',2)
def lente(s0,y0,r,prof,mat='cromo'):
    i=np.argmin((COST.a['s']-s0)**2+(COST.p[:,1]-y0)**2); c=COST.p[i]-COST.n[i]*prof; n=np.array([.25,0,1.]); n/=np.linalg.norm(n); u=np.cross([0,1,0],n);u/=np.linalg.norm(u);w=np.cross(n,u); a=np.linspace(0,2*np.pi,25)
    def disco(P): return grilla(np.array([[c+(u*np.cos(t)+w*np.sin(t))*rr+n*d for t in a] for rr,d in P]))
    for P,mt in(([(r*1.22,.0),(r*1.2,.012),(r*1.06,.012),(r,.002),(r*.86,-.018)],mat),([(r*.9,-.012),(r*.7,.004),(r*.4,.012),(.0001,.014)],'cristal')):
        m=disco(P); m=orientar(m,c-n*.2); pon(mt,m,'optica',2)
lente(.665,.700,.030,.034); lente(.775,.712,.030,.036)
# firma de luz: tres trazos inclinados
for k in range(3):
    s0=.865+k*.052; P=[(s0,.690+k*.008),(s0+.017,.692+k*.008),(s0+.047,.762+k*.012),(s0+.030,.760+k*.012)]; q=cortar(fren,dentro(P,sy,.004,0)); q=correr(q,-.02); pon('luz',q,'optica',2); pon('negro',pared(q,.02),'optica',2)
# ---------- cola ----------
tras=cortar(C0,at); rr=lambda k,m=LUZ:D(k,ry,m); ra=lambda k,m=LUZ:A(k,ry,m)
po=cortar(tras,rr('porton')); vx=lambda M:dist(Pr['vent'],*xy(M))
esp=lambda M:np.maximum(M.p[:,1]-1.318,-9)
p1=cortar(cortar(cortar(po,ra('banda',0)),lambda M:-vx(M)),esp); pon('pintura',chapa(p1,.02),'porton',1)
g=cortar(po,lambda M:vx(M)-.004); pon('vidrio',correr(g,-.006),'vidrio_porton',1); b=cortar(cortar(po,lambda M:vx(M)-.012),lambda M:-vx(M)-.012); b=correr(b,.0012); pon('negro',con_pared(b,.01,filtro=nocentro),'porton',1)
ba=cortar(tras,rr('banda')); ba=correr(ba,.002)
b1=cortar(ba,lambda M:LARGO-M.a['s']-.565); pon('negro',chapa(b1,.02),'porton',1)
b2=cortar(ba,lambda M:.569-(LARGO-M.a['s'])); pon('vidriofaro',b2,'faro_t',2); pon('negro',unir([correr(b2,-.03),pared(b2,.032)]),'faro_t',2)
for k in range(3):
    r0=.625+k*.095; P=[(r0,.815),(r0+.022,.815),(r0+.042,.908),(r0+.020,.908)]; q=correr(cortar(tras,dentro(P,ry,.004,0)),-.012); pon('rojo',q,'faro_t',2); pon('negro',pared(q,.018),'faro_t',2)
P=[(.60,.803),(.93,.808),(.965,.836),(.60,.8175)]; q=correr(cortar(tras,dentro(P,ry,.003,0)),-.012); pon('rojov',q,'faro_t',2)
pt=cortar(tras,rr('par_t')); pp=cortar(pt,ra('difu',0)); pon('pintura',con_pared(pp,.03,filtro=nocentro),'paragolpe_t',1)
di=cortar(pt,rr('difu',.002)); 
def hund(M): r=LARGO-M.a['s'];y=M.p[:,1]; e=-dist(Pr['difu'],r,y); return -.022*ss(.0,.03,e)*(y>.34)-.02*ss(.36,.33,y)*ss(0,.03,e)*(1+.0*r)
d2=correr(refinar(di,lambda M:dist(Pr['difu'],*ry(M)),.05,1),hund); pon('negro',unir([aliviar(d2,1500),pared(aliviar(di,1200),.03)]),'paragolpe_t',1)
P=[(.44,.365),(.57,.375),(.585,.392),(.45,.386)]; q=correr(cortar(tras,dentro(P,ry,.003,0)),-.016); pon('rojov',q,'paragolpe_t',2)
# alerón del techo
f=np.linspace(0,1,26); 
def sp(t,k): 
    x=.505*t; z0=-1.40+.055*t**2.5; y0=1.374-.046*t**2.4; return {0:(x,y0+.004,z0),1:(x,y0+.004,z0-.10),2:(x*1.0,y0-.002,z0-.205+.03*t**4),3:(x*1.0,y0-.013,z0-.212+.03*t**4),4:(x*.985,y0-.022,z0-.19+.03*t**4),5:(x*.97,y0-.05,z0-.09)}[k]
al=grilla(np.array([[sp(t,k) for k in range(6)] for t in np.r_[f]])); al=orientar(al,(0,1.33,-1.46)); pon('negro',al,'aleron',1)
tap=grilla(np.array([[np.array(sp(1,k))+(np.array([.004,-.004,0])) for k in range(6)],[np.array(sp(1,k))*[.97,1,1]+[0,-.02,0] for k in range(6)]])); tap=orientar(tap,(0,1.33,-1.46)); pon('negro',tap,'aleron',2)
P=[(-.2,0),(.13,0),(.13,.014),(-.2,.014)]
# ---------- capó, parabrisas, techo ----------
cb=lambda M:gv[6]*0+0
def orilla(M): # distancia al borde del paño de arriba
    return None
pon('pintura',con_pared(CAPO,.02,filtro=nocentro,n=5200),'capo',1)
# parabrisas: vidrio con serigrafía negra en el borde
LP=Polygon([(-.9,.0)]+[(0,0)]) if 0 else None
def uvp(M): return M
pb_poly=Polygon([(p[0],p[1]) for p in np.r_[PB[:,-1]][::1]]+[(-1,1.6),(-1,.98)]) 
lim=lambda M:dist(pb_poly,*xy(M))
v1=cortar(PARAB,lambda M:np.maximum(lim(M)+.004,np.maximum(M.p[:,1]-1.405,-9))); pon('vidrio',correr(v1,-.004),'vidrio_parabrisas',1)
mb=cortar(PARAB,lambda M:np.minimum(-(lim(M)+.045),np.minimum(1.365-M.p[:,1],M.p[:,1]-1.03))); pon('negro',aliviar(correr(mb,-.002),900),'cabina',1)
pon('pintura',aliviar(TECHO,int(1700*DET[0])),'techo',1)
# bandeja negra debajo del parabrisas y limpiaparabrisas
bz=np.array([[(x,.972-.012*(x/.7)**2-.01*k,1.045-.075*(x/.25)**2*.25 -.40*max(0,(x-.45))**1.3 -.03+.05*k) for k in(0,1)] for x in np.linspace(0,.66,24)])
def limpia(x0,x1,dz=0):
    P=[]; 
    for t in np.linspace(0,1,7):
        x=x0+(x1-x0)*t; e=(PARAB.p[:,0]-abs(x))**2+(PARAB.p[:,1]-(1.0+.03*t+dz))**2; i=np.argsort(e)[:6]; w=1/(e[i]+1e-7); w/=w.sum(); q=(PARAB.p[i]*w[:,None]).sum(0)+PARAB.n[i[0]]*.013; P.append((x,q[1],q[2]))
    P=np.array(P); B,_=bs(P,3); return orientar(barra(B(np.linspace(0,len(P)-3,20)),oval(.007,.007,8)),P.mean(0))
pon('oscuro',limpia(.52,-.02),'cabina',0); pon('oscuro',limpia(-.06,-.60,.005),'cabina',0)
# ---------- plásticos: zócalo y pasarruedas ----------
zo=cortar(C0,lambda M:M.p[:,1]-.268); zo=cortar(zo,lambda M:np.maximum(M.a['s']-(LARGO-1.42),1.45-M.a['s'])); pon('plastico',con_pared(correr(zo,-.004),.05,n=260),'zocalo',2)
for zr in(1.27,-1.27):
    pd_=lambda M:np.hypot(M.p[:,2]-zr,M.p[:,1]-.31); q=cortar(COST,lambda M:np.maximum(pd_(M)-(RA+.043),RA-.012-pd_(M))); q=cortar(q,lambda M:np.where(M.p[:,2]<-1.27,.27,.215)-M.p[:,1]); e=lambda M:.009*np.sqrt(np.clip(1-((pd_(M)-(RA+.014))/.031)**2,0,1))+.001
    q=correr(refinar(q,lambda M:pd_(M)-(RA+.043),.03,1),e); pon('plastico',con_pared(q,.09,hacia=(-1,0,0),filtro=lambda c:np.hypot(c[:,2]-zr,c[:,1]-.31)<RA+.0),'pasarrueda',2)
    # tina de la rueda
    a=np.linspace(-.35,np.pi+.35,30); R=RA-.012; T_=np.array([[(x,.31+R*np.sin(t),zr+R*np.cos(t)) for x in(.80,.52)] for t in a]); T_=np.concatenate([T_,np.array([[(.52,.31+R*.0,zr)]*1]*30)],1); m=grilla(T_); pon('oscuro',m,'piso',2)
# ---------- cáscara negra de atrás: tapa las rendijas ----------
hue=lambda M:np.maximum.reduce([-dist(Pr['vid_d'],*zy(M))-.012,-dist(Pr['vid_t'],*zy(M))-.012,np.where(M.p[:,2]<-1.3,-vx(M)-.01,-9),np.where(M.a['s']<1.2,-dist(Pr['faro'],*sy(M))-.0,-9),np.where(M.a['s']<1.2,-dist(Pr['parr'],*sy(M)),-9),np.where(M.a['s']<1.2,-dist(Pr['toma'],*sy(M)),-9)])
ne=cortar(C0,hue); pon('oscuro',correr(ne,-.024),'piso',1)
ca=CAPO.copia(); pon('oscuro',correr(ca,-.022),'capo',1)
# piso
an=lambda z:max(.02,np.max(COST.p[(np.abs(COST.p[:,2]-z)<.03)&(COST.p[:,1]<.32),0],initial=.02)-.035)
fy=lambda z:.21+.075*ss(-1.45,-1.75,z)
pi=grilla(np.array([[(0,fy(z),z),(min(.50,an(z)),fy(z),z),(an(z) if abs(abs(z)-1.27)>.40 else min(.50,an(z)),fy(z)+.005,z)] for z in np.linspace(-1.80,1.99,80)])); pi=orientar(pi,(0,.6,0)); pon('oscuro',pi,'piso',1)
# ---------- espejos y manijas ----------
c=np.array([.945,1.005,.50]); 
def casco(k,h,w): 
    a=oval(1,1,24,3.2); return a
Rm=[]
for dz,kx,ky in((-.045,.86,.86),(-.048,1.,1.),(-.02,1.03,1.03),(.03,.98,.96),(.06,.82,.80),(.082,.52,.50),(.09,.02,.02)):
    o=oval(.108*kx,.068*ky,28,3.4); Rm.append([(c[0]+p[0]+.012*(p[1]/.068),c[1]+p[1]*(1+.12*p[0]/.108),c[2]+dz-.05*(p[0]/.108)*1.0-.0) for p in o])
m=orientar(grilla(np.array(Rm)),c); pon('negro',m,'espejo',2)
o=oval(.096,.058,28,3.4); q=np.array([[(c[0]+p[0]*k+.012*(p[1]*k/.068),c[1]+p[1]*k*(1+.12*p[0]*k/.108),c[2]-.0485-.05*(p[0]*k/.108)) for p in o] for k in(1,.5,.001)]); m=grilla(q); m.n[:]=(0,0,-1); m=orientar(m,c); pon('cromo',m,'espejo',2)
pie=barra(bs(np.array([(.775,.955,.47),(.80,.955,.475),(.84,.958,.48),(.88,.965,.485)]),3)[0](np.linspace(0,1,8)),oval(.032,.014,12,3)); pon('negro',orientar(pie,(.83,.96,.48)),'espejo',2)
def manija(z,y):
    i=np.argmin((C1.p[:,2]-z)**2+(C1.p[:,1]-y)**2+(C1.p[:,0]<.7)); x=C1.p[i,0]; T=np.linspace(0,1,14); 
    Cc=np.array([(x+.004+.024*np.sin(np.pi*t)**.55,y+.004*t,z+.095-.19*t) for t in T]); sec=np.array([oval(.0085+.005*np.sin(np.pi*t),.013+.004*np.sin(np.pi*t),12,3) for t in T]); m=barra(Cc,sec); return orientar(m,Cc.mean(0)),orientar(caja((x-.003,y,z),(.006,.026,.075),.1),(x-.02,y,z))
for n,z in(('puerta_d',-.20),('puerta_t',-.83)): a_,b_=manija(z,.815); pon('pintura',a_,n,2); 
# ---------- patente, caños, antena ----------
def placa(z,y,inc,pieza,e):
    m=caja((0,y,z),(.262/1.05,.066,.006),.1); pon('patente',m,pieza,0)
placa(2.128,.475,0,'paragolpe_d',1); placa(-1.944,.445,0,'paragolpe_t',-1)
an=barra(np.array([(0,1.445,-1.10),(0,1.47,-1.13),(0,1.60,-1.27)]),oval(.004,.004,8)); pon('oscuro',orientar(an,(0,1.5,-1.17)),'techo',0); pon('negro',orientar(caja((0,1.448,-1.09),(.018,.018,.04),.1),(0,1.44,-1.09)),'techo',0)
ca_=barra(np.array([(.40,.25,-1.55),(.40,.25,-1.75),(.40,.25,-1.888)]),oval(.034,.028,20)); pon('cromo',orientar(ca_,(.40,.25,-1.7)),'paragolpe_t',0); ci=barra(np.array([(.40,.25,-1.80),(.40,.25,-1.887)]),oval(.029,.023,20)); ci=orientar(ci,(.40,.25,-1.85)); ci.n*=-1; ci.t=ci.t[:,::-1]; pon('oscuro',ci,'paragolpe_t',0)
# ---------- interior ----------
def but(x,z,an=.24):
    pon('tapiz',caja((x,.50,z),(an,.085,.25),.1),'interior',0); m=caja((0,.31,0),(an*.96,.33,.075),.1); r=.32; p=m.p.copy(); m.p=np.c_[p[:,0]+x,.52+p[:,1]*np.cos(r)+p[:,2]*np.sin(r),z-.24+p[:,2]*np.cos(r)-p[:,1]*np.sin(r)]; pon('tapiz',m,'interior',0)
    pon('tapiz',caja((x,1.17,z-.47),(.13,.085,.045),.1),'interior',0)
for x in(.36,-.36): but(x,.02)
but(0,-.80,.58)
db=np.array([[(x,.80,.98-c),(x,.965,.86-c),(x,.965,.72-c*.8),(x,.90,.62-c*.5),(x,.70,.60-c*.4),(x,.45,.62-c*.3)] for x,c in((q,.40*(abs(q)/.74)**2.4) for q in np.linspace(-.72,.72,21))]); pon('gris',orientar(grilla(db),(0,.7,.9)),'interior',0)
pon('gris',grilla(np.array([[(x,.32,z) for x in(-.76,.76)] for z in(.9,-1.7)])),'interior',0); pon('gris',caja((0,.84,-1.42),(.60,.03,.24),.1),'interior',0)
vo=[]; 
for i in range(33): t=i/32*2*np.pi; d=np.array([np.cos(t),np.sin(t)*.9,-np.sin(t)*.42]); vo.append(np.array([.36,.93,.50])+d*.18)
pon('oscuro',orientar(barra(np.array(vo),oval(.014,.014,8)),(.36,.93,.5)),'interior',0)
if __name__=='__main__':
    exportar.guardar2(O,'f208.js')
