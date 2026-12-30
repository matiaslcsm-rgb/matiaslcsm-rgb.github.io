import asyncio,sys
from prueba import *
# progresión esperada: auto que ganaste en la zona anterior, con mejoras parciales; y uno flojo (el de la zona de atrás a medio armar)
async def main():
  async with P() as s:
    for tag,cars in (('bien',[0,2,4,3,20]),('flojo',[1,0,2,4,3]),('muy flojo',[11,1,0,2,4])):
      for c in range(5):
        print(tag,c+1,await s.pg.evaluate("""([c,k,tag])=>{const o=[];save.dif=1;save.own={};{const n0=tag=='bien'?c+1:tag=='flojo'?c:0,m0=Math.max(0,n0-1),B=window.VB||0,n=n0?n0+5*B:0,m=m0?m0+5*B:0;save.put={[k]:{mo:n,go:n,ni:m,cj:m,fr:m,su:m}}}save.k=k;for(const e of CAP[c].ev){if(e.t=='derrape')continue;const R=[];for(let q=0;q<2;q++){largar(e);let n=0;while(mode!='end'&&n<60*400){pil();paso(1/60);n++}const V=ai.filter(a=>!a.fuera);R.push(pl.pos+'º '+(V.length?Math.round(Math.min(...V.map(a=>trk.dist-a.tot))):'')+'m')}o.push(e.t+' '+R.join(' '))}return potencia(k,save.put[k])+' | '+o.join(' | ')}""",[c,cars[c],tag]),flush=True)
    print([e for e in s.err if 'GL_' not in e][:3])
asyncio.run(main())
