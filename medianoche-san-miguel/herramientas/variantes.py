import asyncio
from prueba import *
# todas las opciones de todas las piezas sobre autos distintos, potencia de cada variante, y compra desde el menú
async def main():
  async with P() as s:
    print(await s.pg.evaluate("""()=>{const o=[];const PF=['mo','cj','ni','go','fr','su'];for(const v of[0,1,2])o.push([1,2,3,4,5].map(n=>potencia(0,Object.fromEntries(PF.map(k=>[k,n+5*v])))-potencia(0,{})).join('/'));for(const k in PARTS){const P=PARTS[k],n=[1,2,3,4,5].map(t=>P.ti.filter((x,i)=>i&&x==t).length).join('');if(n!='33333'||P.o.length!=P.p.length||P.o.length!=P.ti.length||P.o.some(x=>!x))o.push('MAL '+k+' '+n)}return JSON.stringify(o)}"""))
    n=await s.pg.evaluate("""()=>{let n=0,E=[];const AU=[37,36,4,11,20,5,30,1];let q=0;for(const k in PARTS)PARTS[k].o.forEach((_,i)=>{const a=AU[q++%AU.length];try{const c=makeCar(a,'#888','#000',{[k]:i});let ok=1;c.g.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position.array;for(let j=0;j<p.length;j+=7)if(!isFinite(p[j])){ok=0;break}}});if(!ok)E.push(k+i+' nan en '+a);quitar(c);n++}catch(e){E.push(k+i+' '+e.message)}});return[n,E.slice(0,8)]}""");print(n)
    print(await s.pg.evaluate("""()=>{const E=[];save.hecho={'0.4':1,'1.4':1,'2.4':1,'3.4':1};save.cash=9e6;save.est={};for(let i=0;i<20;i++)save.est['x'+i]=7;save.own={};save.put={};save.k=0;save.tab=3;CASA=false;let n=0;for(const g of[0,1]){grupo=g;for(const k of Object.keys(PARTS).filter(k=>PARTS[k].g==g))for(let t=1;t<=5;t++)for(let v=1;v<=3;v++){parte=k;nivP='';prob=null;menu();document.querySelectorAll('#niv button')[t-1].click();const B=[...document.querySelectorAll('#op button')];if(B.length<4){E.push(k+t+' '+B.length);continue}B[v].click();const c=$('cmp');if(c.hidden||c.disabled)E.push(k+t+v+' '+c.textContent);else{c.click();n++}}}return[n,save.own[0].length,new Set(save.own[0]).size,E.slice(0,6)]}"""))
    print(s.err[:3])
asyncio.run(main())
