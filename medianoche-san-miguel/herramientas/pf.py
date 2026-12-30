import asyncio,sys
from prueba import *
# paredes invisibles: desde cada punto de la pista sale en 16 direcciones; donde el auto choca y más allá hay calle o plaza, tiene que haber algo dibujado
async def main():
  async with P() as s:
    print(await s.pg.evaluate("""(RV)=>{const r=[],R=new T.Raycaster,V=new T.Vector3,D=new T.Vector3;let tot=0,cho=0;touch=false;
     for(const e of [...LUG,...CAP.flatMap(c=>c.ev),...(RV?LIBRES:[])]){save.rd=RV&&e.rapida?1:0;save.rt=0;largar(e);deco.updateMatrixWorld(true);const F=[],o=trk;ai.forEach(a=>quitar(a.car));ai=[];
      for(let i=0;i<o.K;i+=3){const p=o.S[i];if(p.tun)continue;for(let a=0;a<16;a++){const dx=Math.sin(a/16*TAU),dz=Math.cos(a/16*TAU);let x=p.x,z=p.z;for(let k=0;k<70;k++){const q={x:x+dx*.5,z:z+dz*.5};let toc=0,NX=dx,NZ=dz;const w={x:q.x,z:q.z};pl.x=x;pl.z=z;chocarBorde(w,.95,(a,b)=>{toc=1;NX=-a;NZ=-b},false);if(toc||Math.hypot(w.x-q.x,w.z-q.z)>.04){cho++;const mas=[1.6,2.4,3.4].filter(t=>{const X=x+dx*(t+.5),Z=z+dz*(t+.5);return cerca(X,Z,s=>!!s.w&&!s.w.paseo&&s.w!==TUN).d<-.4&&!enEdif(X,Z)}).length;if(mas>=2){const y=0;let h=0;for(const yy of[.5,.7]){for(const[ex,ez]of[[dx,dz],[NX,NZ]])for(const m of[1,-1]){const dx=ex,dz=ez;V.set(x+(m>0?-dx:dx*4.6),y+yy,z+(m>0?-dz:dz*4.6));D.set(dx*m,0,dz*m);R.set(V,D);R.far=5.6;if(R.intersectObject(deco,true).length)h=1}}
          // autos estacionados, árboles y edificios también se ven
          if(!h){let n=0;const g={x:q.x,z:q.z};chocarPalos(g,.95,()=>n=1);chocarObst(g,.95,()=>n=1);if(n)h=1}
          if(!h&&!F.some(f=>Math.hypot(f.x-x,f.z-z)<6)){const n={...cerca(x+dx*2.5,z+dz*2.5,s=>!!s.w)},c={...cerca(x,z,activos)};F.push({x,z,n:(n.s?n.s.w.name+(n.s.on?' ON':' off'):'?')+' desde '+(c.s?(c.s.w?c.s.w.name:'cruce'):'')+' d'+c.d.toFixed(1)})}}break}x=q.x;z=q.z}}}
      tot+=F.length;if(F.length)r.push(e.id+' '+e.n+' ('+F.length+'): '+F.slice(0,7).map(f=>Math.round(f.x)+','+Math.round(f.z)+' '+f.n).join(' | '))}
     return 'choques mirados '+cho+' invisibles '+tot+'\\n'+r.join('\\n')}""",int(sys.argv[1]) if len(sys.argv)>1 else 0))
asyncio.run(main())
