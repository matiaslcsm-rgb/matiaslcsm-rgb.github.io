# Convierte los modelos .glb de "Lluvia" (catedral, plaza, estación, municipalidad) a un formato chico para el juego.
# Uso: python3 lugares.py <carpeta de lluvia> <salida lugares.js>
import json,struct,sys,base64
import numpy as np
LL,OUT=sys.argv[1:3];OX,OY=6110,4704
d=json.load(open(LL+'/tools/models/landmarks.json'));res={}
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
for n in ['catedral','plaza','estacion','municipalidad']:
    b=open(f'{LL}/models/{n}.glb','rb').read();l=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+l]);bin_=b[20+l+8:]
    def acc(i,k):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0)
        return np.frombuffer(bin_,CT[a['componentType']],a['count']*k,o).reshape(-1,k) if k>1 else np.frombuffer(bin_,CT[a['componentType']],a['count'],o)
    P=[];I=[];M=[];off=0;lights=[]
    for p in g['meshes'][0]['primitives']:
        pos=acc(p['attributes']['POSITION'],3).astype(float);ix=acc(p['indices'],1).astype(int);mt=g['materials'][p['material']]
        q=np.round(pos*50).astype(int);u,inv=np.unique(q,axis=0,return_inverse=True);inv=inv.reshape(-1);t=inv[ix].reshape(-1,3);t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
        c=mt['pbrMetallicRoughness']['baseColorFactor'][:3];M.append([mt['name'],len(t)]+[round(x*255) for x in c])
        P.append(u);I.append(t+off);off+=len(u)
        if mt['name']=='globo':
            pts=pos.copy()
            while len(pts):
                near=np.linalg.norm(pts-pts[0],axis=1)<1.2;lights.append([round(float(v),1) for v in pts[near].mean(0)]);pts=pts[~near]
    P=np.concatenate(P).astype('<i2');I=np.concatenate(I);assert off<65536
    a=d[n]['anchor'];res[n]={'x':round(a[0]-OX,2),'z':round(a[1]-OY,2),'m':M,'l':lights,'p':base64.b64encode(P.tobytes()).decode(),'i':base64.b64encode(I.astype('<u2').tobytes()).decode()};print(n,off,len(I),len(lights))
open(OUT,'w').write('// Catedral, plaza, estación y municipalidad: modelos hechos en Blender para "Lluvia", convertidos por herramientas/lugares.py.\nwindow.LUGARES='+json.dumps(res,separators=(',',':'))+';\n')
