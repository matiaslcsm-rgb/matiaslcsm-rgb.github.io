import asyncio
from prueba import *
# jefes, fantasma, repetición, desafío del día y tuercas
async def main():
  async with P() as s:
    print(await s.pg.evaluate("""async()=>{const E=[],ok=(c,t)=>c||E.push(t);window.__sinperfil=0;window.__sinjefe=0;touch=true;save.k=0;save.own={};save.put={};save.best={};
     const corre=(n=60*300)=>{let i=0;while(mode=='count')paso(1/60);while(mode!='end'&&i<n){pil();paso(1/60);i++}for(let j=0;j<60*9&&$('end').hidden;j++)paso(1/60)};
     // jefe
     for(let c=0;c<5;c++){largar(CAP[c].ev[4]);ok(JEF.on&&!$('jef').hidden&&$('jen').textContent==CAP[c].j,'jefe '+c+' '+$('jen').textContent);for(let i=0;i<120;i++)paso(1/60);dibujar(1/60);jefeFin();ok(cd<=6.2&&!$('pre').hidden,'salta')}
     largar(CAP[0].ev[4]);let k=0;while(JEF.on&&k++<2000)paso(1/60);ok(k<400,'dura '+k);
     // fantasma
     const e=CAP[0].ev[0];largar(e);ok(!FAN.c,'sin fantasma');corre();const t1=save.best['0.0'],s1=localStorage.getItem('smuf.0.0');ok(s1,'guardó '+t1);largar(e);ok(FAN.c&&FAN.L.length>300,'fantasma');while(mode=='count')paso(1/60);for(let i=0;i<600;i++){pil();paso(1/60)}dibujar(1/60);const d=$('fdi').textContent;ok(/récord [−+]/.test(d),'dif '+d);const p=FAN.c.g.position,q=FAN.L[100];ok(Math.hypot(p.x-q[0],p.z-q[2])<6,'lugar');
     // repetición
     corre();ok(!$('are').hidden,'botón');repVer();ok(REP.on&&$('end').hidden,'rep');const V=new Set;for(let i=0;i<900;i++){repPaso(1/30);if(i%3==0){camara(1/30);V.add(REP.P.x.toFixed(0))}}dibujar(1/60);ok(V.size>4,'cámaras '+V.size);repTecla('KeyC');dibujar(1/60);repCerrar();ok(!$('end').hidden,'cierra');
     // desafío
     const D=desafio();save.tab=1;save.rq=RAP.length-1;CASA=false;menu();const c0=save.cash;largar(D);ok(CARS.findIndex(c=>c.n==pl.car.C.n)==D.prest.k,'prestado '+pl.car.C.n);ok(clima==D.w,'clima');mode='race';pl.gol=0;pl.sum=9000;ai.forEach(a=>a.tot=-99);finalizar();resultado();ok(diaHecho()&&save.cash-c0>=1500,'cobra '+(save.cash-c0));const c1=save.cash;largar(D);mode='race';pl.sum=9000;finalizar();resultado();ok(diaCobrar()=='','dos veces');aMenu();ok(pl.car.C.n==CARS[0].n,'vuelve');save.dia.f='2000-01-01';ok(diaRacha()==0,'racha');
     // tuercas
     save.tue={};largar(PASEO);ok(TUE.L.length==20,'20: '+TUE.L.length);const mal=TUE.L.filter(t=>{const c=cerca(t.x,t.z);return c.d>1.6&&!enLibre(t.x,t.z)});ok(!mal.length,'lejos '+mal.map(t=>t.n));const c2=save.cash;for(let i=0;i<20;i++){const t=TUE.L[i];pl.x=t.x;pl.z=t.z;pl.y=t.y;tuePaso(.016)}ok(tueTot()==20&&save.oro&&save.cash-c2==5000+13000,'tuercas '+tueTot()+' '+(save.cash-c2));
     return[E,t1,s1.length,d,V.size,[D.t,D.l,CARS[D.prest.k].n,D.w]]}"""))
    print([e for e in s.err if 'GL_' not in e][:4])
asyncio.run(main())
