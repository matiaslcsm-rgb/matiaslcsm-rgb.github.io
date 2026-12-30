"""SMU · piezas modeladas en Blender.
Uso:  python -m venv bl && bl/bin/pip install bpy shapely && bl/bin/python modelar.py
Sale: piezas.blend y piezas.glb (para abrir y retocar en Blender o en cualquier motor) y ../piezas.js (lo que carga el juego).
Medidas en metros. En Blender el eje de la rueda es Z y la cara de afuera mira a +Z; al exportar al juego pasa a +X."""
import bpy, math, base64, os, sys
import numpy as np
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
from shapely import affinity
AQUI=os.path.dirname(os.path.abspath(__file__)); TAU=math.tau
bpy.ops.wm.read_factory_settings(use_empty=True)
COL=bpy.context.scene.collection
pol=lambda r,a:(r*math.cos(a),r*math.sin(a))
def aplicar(ob):
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); ob2=bpy.data.objects.new(ob.name,me); COL.objects.link(ob2); bpy.data.objects.remove(ob); return ob2
def placa(nombre,forma,z0,z1,bisel=.003,seg=1,fz=None,paso=.017):
    """Una placa con agujeros y cantos redondeados. fz(x,y) la curva a lo alto."""
    cu=bpy.data.curves.new(nombre,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=max(0,(z1-z0)/2-bisel); cu.bevel_depth=bisel; cu.bevel_resolution=seg
    forma=forma.buffer(-bisel,join_style=1)
    for P in (forma.geoms if hasattr(forma,'geoms') else [forma]):
        for anillo in [P.exterior,*P.interiors]:
            n=max(8,int(anillo.length/paso)); pts=[anillo.interpolate(i/n,normalized=True).coords[0] for i in range(n)]
            s=cu.splines.new('POLY'); s.points.add(n-1); s.use_cyclic_u=True
            for i,p in enumerate(pts): s.points[i].co=(p[0],p[1],0,1)
    ob=bpy.data.objects.new(nombre,cu); COL.objects.link(ob); ob.location.z=(z0+z1)/2; ob=aplicar(ob); me=ob.data
    zc=(z0+z1)/2
    for v in me.vertices: v.co.z+=zc+(fz(v.co.x,v.co.y) if fz else 0)
    ob.location.z=0; soldar(ob); return ob
def soldar(ob,ang=38):
    import bmesh
    b=bmesh.new(); b.from_mesh(ob.data); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(ob.data); b.free()
    for p in ob.data.polygons: p.use_smooth=True
    ob.data.set_sharp_from_angle(angle=math.radians(ang))
def torno(nombre,perfil,n=48,ang=38):
    """Perfil (radio, altura) girado alrededor del eje."""
    V=[];F=[];m=len(perfil)
    for i in range(n):
        a=i/n*TAU
        for r,z in perfil: V.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(n):
        for j in range(m-1): F.append((i*m+j,((i+1)%n)*m+j,((i+1)%n)*m+j+1,i*m+j+1))
    me=bpy.data.meshes.new(nombre); me.from_pydata(V,[],F); ob=bpy.data.objects.new(nombre,me); COL.objects.link(ob); soldar(ob,ang); return ob
def unir(nombre,obs):
    import bmesh
    b=bmesh.new()
    for o in obs: b.from_mesh(o.data)
    me=bpy.data.meshes.new(nombre); b.to_mesh(me); b.free()
    for o in obs: bpy.data.objects.remove(o)
    ob=bpy.data.objects.new(nombre,me); COL.objects.link(ob)
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=math.radians(38)); return ob
def disco(r,n=64,x=0,y=0): return Polygon([(x+r*math.cos(i/n*TAU),y+r*math.sin(i/n*TAU)) for i in range(n)])
def redondo(p,r): return p.buffer(-r,join_style=1).buffer(2*r,join_style=1).buffer(-r,join_style=1)

# ------------------------------------------------------------------ LLANTAS
RO=.2125
def barra(a,r0,r1,w0,w1,giro=0,n=10):
    """Un rayo de ancho variable; giro lo tuerce como una turbina."""
    I=[];D=[]
    for i in range(n+1):
        t=i/n;r=r0+(r1-r0)*t;w=w0+(w1-w0)*t;b=a+giro*t*t;c=(r*math.cos(b),r*math.sin(b));q=b+math.pi/2+giro*t*.9
        I.append((c[0]+w*math.cos(q),c[1]+w*math.sin(q)));D.append((c[0]-w*math.cos(q),c[1]-w*math.sin(q)))
    return Polygon(I+D[::-1]).buffer(0)
def bulones(n,r,z,rad=.0088):
    obs=[]
    for i in range(n):
        x,y=pol(r,(i+.5)/n*TAU); hexa=Polygon([(x+rad*math.cos(k/6*TAU),y+rad*math.sin(k/6*TAU)) for k in range(6)]); obs.append(placa('b',hexa,z-.004,z+.009,.0016,1,paso=.006))
    return obs
def llanta(nombre,rayos,z0,z1,grosor,hueco=.012,cubo=.056,agujeros=None,nb=5,rb=.036,labio=0):
    """rayos: figuras; z0: altura en el cubo, z1: altura en el borde (cóncava si z1>z0)."""
    aro=disco(RO).difference(disco(RO-.0125)); cara=redondo(unary_union([aro,disco(cubo),*rayos]).intersection(disco(RO)),.0035)
    if agujeros: cara=cara.difference(unary_union(agujeros))
    f=lambda x,y:(lambda t:(z1-z0)*(t*t*(1.55-.55*t)))(min(1,max(0,(math.hypot(x,y)-.035)/(RO-.035))))
    cuerpo=placa(nombre+'_cara',cara,z0-grosor,z0,.0034,1,f,.016)
    # borde torneado y tambor
    b=[(.2365,.1185),(.2355,.1225),(.2325,.1235),(.2255,.1205),(.2205,.1155),(.2145,.112-labio),(RO-.002,z1-.002),(RO-.006,z1-grosor)]
    borde=torno('bo',b,44)
    ob=unir(nombre,[cuerpo,borde]+bulones(nb,rb,z0-.0025)); return ob
T5=[i/5*TAU for i in range(5)]
L={}
L[1]=llanta('llanta_5rayos',[barra(a,.03,.21,.030,.021) for a in T5]+[barra(a,.17,.21,.019,.034) for a in T5],.066,.098,.024,agujeros=[barra(a,.085,.182,.0062,.0045,n=6).buffer(.002) for a in T5])
L[2]=llanta('llanta_multirayo',[barra(i/14*TAU,.045,.21,.0062,.0072) for i in range(14)],.060,.097,.022,cubo=.062)
L[3]=llanta('llanta_honda',[barra(i/6*TAU,.03,.21,.023,.030) for i in range(6)],.026,.074,.028,labio=.03,cubo=.06,agujeros=[disco(.0085,20,*pol(.155,i/6*TAU)) for i in range(6)])
L[4]=llanta('llanta_doble',[barra(a+s*.055,.04,.21,.0098,.0092,s*.13) for a in T5 for s in(-1,1)],.070,.097,.023,cubo=.057)
L[5]=llanta('llanta_turbina',[barra(i/9*TAU,.045,.212,.016,.030,.34) for i in range(9)],.072,.098,.02,cubo=.064)
L[6]=llanta('llanta_estrella',[barra(a,.03,.212,.040,.017) for a in T5],.022,.060,.034,labio=.045,cubo=.066,agujeros=[barra(a,.09,.165,.0085,.005,n=6).buffer(.002) for a in T5])
# tapa central con borde y hundido
tapa=torno('tapa_centro',[(0,.0095),(.016,.0092),(.0185,.0075),(.0195,.0075),(.0215,.0102),(.0245,.0098),(.0268,.006),(.0275,-.006)],28)
# ------------------------------------------------------------------ FRENOS (radio 1 = disco de .150; el juego lo agranda)
RD=.150
ag=[disco(.0042,6,*pol(RD*q,(i+.33*k)/14*TAU)) for k,q in enumerate((.68,.88)) for i in range(12)]
def ranura(a): return barra(a,RD*.6,RD*.95,.0011,.0011,-.22,8)
pista=disco(RD,72).difference(disco(RD*.53,48))
def freno(nombre,agujeros):
    a=placa('d1',pista.difference(unary_union(agujeros)) if agujeros else pista,.0035,.0105,.0012,1,paso=.014); d=placa('d2',pista,-.0105,-.0035,.0012,1,paso=.02)
    al=[placa('al',barra(i/16*TAU,RD*.56,RD*.97,.0018,.0026,.12,2),-.0036,.0036,.0004,1,paso=.02) for i in range(16)]
    return unir(nombre,[a,d]+al)
D0=freno('disco_liso',None); D1=freno('disco_perforado',ag); D2=freno('disco_rayado',[ranura(i/8*TAU) for i in range(8)])
campana=torno('disco_campana',[(.030,.033),(.058,.033),(.0625,.0305),(.0655,.024),(.067,.0105),(.083,.0095),(.0835,.004)],40)
def pinza(nombre,ab,pist,lar=.052):
    """La pinza abraza el disco: dos mitades unidas por un puente, con la forma del disco, pistones marcados y bulones."""
    a0,a1=math.pi/2-ab/2,math.pi/2+ab/2
    def sector(r0,r1,x0=a0,x1=a1,n=20): return Polygon([pol(r1,x0+(x1-x0)*i/n) for i in range(n+1)]+[pol(r0,x1-(x1-x0)*i/n) for i in range(n+1)])
    ce=redondo(sector(.097,.168),.009); vent=redondo(sector(.128,.152,a0+ab*.2,a1-ab*.2),.004); obs=[]
    fz=lambda x,y:-.0055*((math.atan2(y,x)-math.pi/2)/(ab/2))**2
    obs.append(placa('p1',ce,.0135,.0345,.0052,3,fz,.007)); obs.append(placa('p2',ce,-.031,-.0135,.004,2,None,.012))
    for x0,x1 in((a0,a0+ab*.24),(a1-ab*.24,a1),(math.pi/2-ab*.07,math.pi/2+ab*.07)): obs.append(placa('pu',redondo(sector(.1525,.1715,x0,x1),.003),-.028,.0315,.003,2,None,.01))
    for i in range(pist):
        x,y=pol(.124,math.pi/2+(i-(pist-1)/2)*ab/(pist+.35)); obs.append(placa('pi',disco(.0165 if pist<3 else .0135,28,x,y),.03,.0375,.0025,2,None,.006)); obs.append(placa('pj',disco(.0085,18,x,y),.034,.0395,.0012,1,None,.006))
    for s in(-1,1):
        x,y=pol(.105,math.pi/2+s*ab*.44); obs.append(placa('bu',disco(.0062,12,x,y),.02,.0365,.0014,1,None,.005))
    return unir(nombre,obs)
P1=pinza('pinza_serie',.78,1); P2=pinza('pinza_4p',.98,2); P3=pinza('pinza_6p',1.22,3)
# mangueta: lo que se ve detrás del disco
maza=unir('maza',[torno('m1',[(0,.035),(.022,.035),(.027,.031),(.0295,.022),(.0295,-.05)],24),placa('m2',redondo(unary_union([disco(.05),barra(math.pi/2,0,.12,.022,.014),barra(-math.pi/2,0,.12,.022,.014)]),.006),-.05,-.032,.004,1)])

# ------------------------------------------------------------------ SALIDA
PZ={**{f'll{i}':L[i] for i in L},'tapa':tapa,'d0':D0,'d1':D1,'d2':D2,'camp':campana,'p1':P1,'p2':P2,'p3':P3,'maza':maza}
def bajar(ob):
    me=ob.data; me.calc_loop_triangles(); cn=me.corner_normals; ver={};P=[];N=[];I=[]
    for t in me.loop_triangles:
        for li in t.loops:
            v=me.loops[li].vertex_index; c=me.vertices[v].co; n=cn[li].vector; k=(v,round(n.x,2),round(n.y,2),round(n.z,2)); j=ver.get(k)
            if j is None: j=ver[k]=len(P); P.append((c.z,c.y,-c.x)); N.append((n.z,n.y,-n.x))
            I.append(j)
    P=np.array(P);N=np.array(N); return P,N,np.array(I)
b64=lambda a:base64.b64encode(a.tobytes()).decode()
txt=['// SMU · piezas modeladas en Blender. No se edita a mano: lo escribe modelado/modelar.py','const PIEZAS={'];tot=0
for k,ob in PZ.items():
    P,N,I=bajar(ob); assert len(P)<65536; tot+=len(I)//3; print(k,ob.name,'verts',len(P),'tris',len(I)//3)
    txt.append(f"{k}:['{b64((P*65000).round().astype(np.int16))}','{b64((N*127).round().astype(np.int8))}','{b64(I.astype(np.uint16))}'],")
txt.append('};'); open(os.path.join(AQUI,'..','piezas.js'),'w').write('\n'.join(txt)); print('total',tot,'tris', os.path.getsize(os.path.join(AQUI,'..','piezas.js'))//1024,'KB')
for i,(k,ob) in enumerate(PZ.items()): ob.location=((i%5)*.55,-(i//5)*.55,0)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(AQUI,'piezas.blend'),compress=True)
try: bpy.ops.export_scene.gltf(filepath=os.path.join(AQUI,'piezas.glb'))
except Exception as e: print('glb no',e)
