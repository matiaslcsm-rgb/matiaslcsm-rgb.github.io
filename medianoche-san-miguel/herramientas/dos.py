import asyncio
from prueba import *
async def main():
  async with P() as s:
    print(await s.pg.evaluate("""()=>{const E=[],ok=(c,t)=>c||E.push(t);touch=true;const c0=save.cash,b0=JSON.stringify(save.best);
     for(const n of[0,3]){const e={...RAP.filter(dosPuede)[n],dos:1};largar(e);ok(DOS.on&&ai.length==1&&ai[0].hum,'arma');while(mode=='count')paso(1/60);let i=0;const P=pil;while(mode!='end'&&i<60*300){touch=true;P();const K={...inp};comoDos(ai[0],()=>{P();Object.assign(DOS.i,inp)});Object.assign(inp,K);inp.g=1;DOS.i.g=1;paso(1/60);i++;if(i%400==0){dibujar(1/60);dosZonas();dosHud(1)}}ok(i<60*300,'termina '+e.n);for(let j=0;j<600&&$('end').hidden;j++)paso(1/60);ok(!$('end').hidden,'fin');E.push('i:'+e.n+' '+$('et').textContent+' '+$('el').textContent)}
     ok(save.cash==c0&&JSON.stringify(save.best)==b0,'sin premio');largar(CAP[0].ev[0]);ok(!DOS.on&&ai.length==3,'vuelve');aMenu();return E}"""))
    print([e for e in s.err if 'GL_' not in e][:4])
    await s.pg.set_viewport_size({'width':1568,'height':698})
    await s.pg.evaluate("""()=>{touch=false;document.body.classList.remove('touch');$('menu').hidden=true;largar({...RAP.filter(dosPuede)[0],dos:1});while(mode=='count')paso(1/60);for(let i=0;i<300;i++){inp.g=1;DOS.i.g=i>40?1:0;paso(1/60)}for(let i=0;i<60;i++)zonas(pl.x,pl.z);dosZonas();for(let i=0;i<5;i++)dibujar(1/60);dosHud(1);hud(1)}""");await s.pg.wait_for_timeout(300);await s.pg.screenshot(path='/tmp/do.png',timeout=90000)
asyncio.run(main())
