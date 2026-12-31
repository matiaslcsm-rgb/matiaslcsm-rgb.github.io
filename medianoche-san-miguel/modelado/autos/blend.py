"""Pasa las piezas a un .blend: cada pieza es una colección, z arriba, frente hacia -Y"""
import sys; from motor import *
SAL=sys.argv[1]; bpy.ops.wm.read_factory_settings(use_empty=True)
COL=dict(pintura=(.76,.38,.01),negro=(.01,.01,.012),plastico=(.02,.02,.022),vidrio=(.02,.03,.035),vidriofaro=(.8,.85,.9),oscuro=(.003,.003,.003),cromo=(.6,.62,.64),luz=(1,1,1),rojo=(1,.03,.02),rojov=(.15,.005,.005),gris=(.05,.055,.06),tapiz=(.03,.035,.04),plata=(.1,.11,.12),cristal=(.6,.7,.75),patente=(.01,.01,.012))
mt={}
for k,c in COL.items():
    m=bpy.data.materials.new(k); m.diffuse_color=(*c,1); m.use_nodes=True; b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value={'pintura':.18,'cromo':.08,'plastico':.6,'tapiz':.9,'oscuro':1}.get(k,.25); b.inputs['Metallic'].default_value=1. if k=='cromo' else 0.
    if k.startswith('vidrio'): b.inputs['Alpha'].default_value=.6 if k=='vidrio' else .15
    mt[k]=m
d={}
for mat,m,p,s in O:
    if s==2: d.setdefault((p+'_i',mat),[]).append(m); d.setdefault((p+'_d',mat),[]).append(espejo(m))
    else: d.setdefault((p,mat),[]).extend([m,espejo(m)] if s==1 else [m])
C={}
for (p,mat),L in d.items():
    m=unir([Malla(x.p,x.t,x.n) for x in L]); 
    if p not in C: C[p]=bpy.data.collections.new(p); bpy.context.scene.collection.children.link(C[p])
    m.p=np.round(m.p,4); me=bpy.data.meshes.new(p+' '+mat); me.from_pydata(np.c_[m.p[:,0],-m.p[:,2],m.p[:,1]].tolist(),[],m.t.tolist()); me.materials.append(mt[mat]); me.shade_smooth(); me.normals_split_custom_set_from_vertices(np.c_[m.n[:,0],-m.n[:,2],m.n[:,1]].tolist()); C[p].objects.link(bpy.data.objects.new(p+' '+mat,me))
bpy.ops.wm.save_as_mainfile(filepath=SAL,compress=True); print(len(d),'objetos',len(C),'piezas')
