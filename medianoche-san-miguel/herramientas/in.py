import asyncio,sys
from prueba import *
from PIL import Image
async def main():
  async with P() as s:
    c=await s.b.new_context(viewport={'width':1568,'height':698});g=await c.new_page();er=[]
    g.on('pageerror',lambda e:(er.append(str(e)),print('ERR',str(e)[:300],(e.stack or '')[:500])));g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None)
    await g.add_init_script('window.__noloop=1;window.__portada=1')
    await g.goto('file://'+RAIZ+'index.html');await g.wait_for_function("document.getElementById('ini').classList.contains('ya')",timeout=60000)
    src=await s.pg.evaluate('()=>String(window.pil)');await g.evaluate('window.pil0='+src+';window.pil=()=>{pil0();inp.g=inp.b?0:1};0')
    I=[];Z="for(let i=0;i<60;i++)zonas(pl.x,pl.z);for(let i=0;i<4;i++)dibujar(1/60);if(mode!='menu'){hudT=0;hud(1)}"
    async def f(js):
      r=await g.evaluate(js);await g.wait_for_timeout(300);await g.screenshot(path='/tmp/i.png',timeout=90000);I.append(Image.open('/tmp/i.png').convert('RGB'));r and print(r)
    await f("()=>{touch=false;cerrarPortada();for(let i=0;i<120;i++)paso(1/60);"+Z+"return JSON.stringify([ev.id,mode,pl.car&&CARS[kC()].n,save.tut,save.k,trk.len|0])}")
    LOG="const vis=[];window.cor=(hasta)=>{let n=0,u=-1;while(n++<60*200&&mode!='end'&&INT.i<hasta){pil();if(INT.i==2&&INT.v&&Math.abs(inp.s)>.3&&pl.v>12)inp.b=0;paso(1/60);introPaso(1/60);if(INT.i!=u){u=INT.i;vis.push(u+'@'+raceT().toFixed(0))}}return vis.join(' ')};window.raceT=()=>typeof T0=='number'?T0:(window.nn=(window.nn||0)+1)/1;"
    await g.evaluate("()=>{"+LOG.replace('const vis','window.vis').replace("vis.","window.vis.")+"}")
    await f("()=>{while(mode=='count')paso(1/60);for(let i=0;i<90;i++){pil();paso(1/60);introPaso(1/60)}"+Z+"return INT.i+' '+$('lec').innerText}")
    for k in range(2,6):
      await f("()=>{let n=0;while(n++<60*60&&mode!='end'&&!(INT.i>="+str(k)+"&&INT.v)){pil();paso(1/60);introPaso(1/60)}for(let i=0;i<12;i++){pil();paso(1/60);introPaso(1/60)}"+Z+"return INT.i+' v'+INT.v+' '+(n/60|0)+'s '+$('lec').innerText.replace(/\\n/g,' / ')}")
    await f("()=>{let n=0;while(mode!='end'&&n++<60*300){pil();paso(1/60);introPaso(1/60)}n=0;while(!INT.fin&&n++<900)paso(1/60);for(let i=0;i<40;i++){paso(1/60);introPaso(1/60);camara(1/60)}"+Z+"return [mode,INT.fin,'pos',pl.pos,'t',pl.done,ai.map(a=>a.name+':'+(a.done||0).toFixed(0)+'/'+(trk.dist-a.tot|0)).join(' '),save.cash,save.xp,$('jef').innerText.replace(/\\n/g,' / ')].join(' ')}")
    await f("()=>{for(let i=0;i<60;i++)jefeCam(.02);jefeFin();for(let i=0;i<4;i++)dibujar(.3);return ELE.on+' '+mode+' '+save.cars+' '+$('ele').innerText.replace(/\\n/g,' / ')}")
    await f("()=>{$('elb').children[1].click();$('elo').click();for(let i=0;i<4;i++)dibujar(.3);return [save.k,JSON.stringify(save.cars),save.cash,save.tut,mode,JSON.stringify(save.rec||{})].join(' ')}")
    await f("()=>{save.tab=1;CASA=false;save.rq=0;menu();for(let i=0;i<4;i++)dibujar(.3)}")
    m=Image.new('RGB',(1568*2,698*5))
    for k,q in enumerate(I[:10]):m.paste(q,(k%2*1568,k//2*698))
    m.resize((2000,2226)).save('/tmp/in.jpg');print('errores',er)
asyncio.run(main())
