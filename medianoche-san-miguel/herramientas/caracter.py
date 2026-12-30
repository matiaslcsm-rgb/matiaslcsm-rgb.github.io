import asyncio
from prueba import *
# carácter: cómo dobla cada auto a fondo y soltando, y una vuelta entera con cada uno
async def main():
  async with P() as s:
    print(await s.pg.evaluate("""()=>{const o=[];touch=false;save.put={};save.own={};window.__sinperfil=1;const cb=chocarBorde;chocarBorde=()=>{};
     for(const k of[11,1,12,18,4,30,34,14,10,3,5,29]){save.k=k;const R=[];for(const m of['gas','suelta']){tuPr=null;save.rwP=0;largar(PRUEBA);const c=cerca(pl.x,pl.z);const f=v=>{pl.vx=Math.sin(pl.h)*v;pl.vz=Math.cos(pl.h)*v;pl.v=v;pl.mar=3};f(20);let mx=0,giro=0,h0=pl.h,l=pl.h;for(let i=0;i<100;i++){inp.g=m=='gas'?1:0;inp.r=1;paso(1/60);giro+=Math.abs(angd(pl.h-l));l=pl.h;mx=Math.max(mx,Math.abs(Math.atan2(pl.sl,Math.max(1,pl.v)))*57)}inp.r=0;inp.g=0;R.push(m+' gira '+(giro*57|0)+'° cola '+mx.toFixed(0)+'° v '+Math.hypot(pl.vx,pl.vz).toFixed(0))}o.push(CARS[k].n+' '+CARS[k].tr+': '+R.join(' | '))}chocarBorde=cb;return o.join('\\n')}"""))
    print(await s.pg.evaluate("""()=>{touch=true;const o=[];const e=CAP[1].ev.find(e=>e.t=='circuito')||CAP[0].ev[0];save.dif=1;for(let k=0;k<CARS.length;k++){save.k=k;save.put={};largar(e);let n=0,q=0;while(mode=='count')paso(1/60);while(mode!='end'&&n<60*300){pil();paso(1/60);n++;if(Math.abs(pl.v)<2)q++}o.push([NIVA[k]+1,CARS[k].n,(n/60).toFixed(1),q>240?'QUIETO '+(q/60|0):''])}return e.n+'\\n'+o.sort((a,b)=>a[0]-b[0]||a[2]-b[2]).map(x=>x.join(' ')).join(', ')}"""))
    print([e for e in s.err if 'GL_' not in e][:3])
asyncio.run(main())
