import asyncio
from prueba import *
# árboles y postes: ninguno en la calzada, y todos los que se pueden alcanzar chocan
async def main():
  async with P() as s:
    print(await s.pg.evaluate("""()=>{const C={},E={},ej=[];let n=0;aMenu();SEG.forEach(s=>s.on=true);for(const Z of ZONA.values()){if(!Z.on)armar(Z);for(const[t,L]of[['arbol',Z.arb],['',Z.pal]])for(const o of L){n++;const k=o.t||t;C[k]=(C[k]||0)+1;const c=cerca(o.x,o.z,s=>!!s.w&&!s.w.paseo&&s.w!==TUN);let m='';if(c.d<.3)m='calle';else if(cerca(o.x,o.z,s=>!!s.w&&!!s.w.paseo).d<.2)m='paseo';else if(enEdif(o.x,o.z))m='edificio';if(m){E[k+' '+m]=(E[k+' '+m]||0)+1;if(ej.length<40&&m=='calle'&&Math.random()<.06)ej.push(k+' '+o.x.toFixed(0)+','+o.z.toFixed(0)+' '+c.s.w.name+' '+c.d.toFixed(1))}}if(Z.k&&!Z.fijo)soltar(Z)}return JSON.stringify([n,C,E])+'\\n'+ej.join('\\n')}"""))
asyncio.run(main())
