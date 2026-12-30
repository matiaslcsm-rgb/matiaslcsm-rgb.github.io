import asyncio,sys
from prueba import *
from PIL import Image
async def main():
  async with P() as s:
    c=await s.b.new_context(viewport={'width':1568,'height':698});g=await c.new_page();er=[]
    g.on('pageerror',lambda e:(er.append(str(e)),print('ERR',str(e)[:300],(e.stack or '')[:500])))
    await g.add_init_script('window.__noloop=1;window.__portada=1')
    await g.goto('file://'+RAIZ+'index.html');await g.wait_for_function("document.getElementById('ini').classList.contains('ya')",timeout=60000)
    src=await s.pg.evaluate('()=>String(window.pil)');await g.evaluate('window.pil0='+src+';window.pil=()=>{pil0();inp.g=inp.b?0:1};0')
    I=[];Z="for(let i=0;i<60;i++)zonas(pl.x,pl.z);for(let i=0;i<4;i++)dibujar(1/60);if(mode!='menu'){hudT=0;hud(1)}"
    async def f(js):
      r=await g.evaluate(js);await g.wait_for_timeout(300);await g.screenshot(path='/tmp/i.png',timeout=90000);I.append(Image.open('/tmp/i.png').convert('RGB'));r and print(r)
    print(await g.evaluate("""()=>{touch=false;save.tut=1;cerrarPortada();save.k=11;save.cars=[11];const t0=performance.now();largar(PASEO);const o=['ini ms '+(performance.now()-t0|0)];
     for(const d of DES){const c={...cerca(d.x,d.z)};o.push([d.id,d.t,d.n,d.x.toFixed(0),d.z.toFixed(0),'calle '+(c.s&&c.s.w?c.s.w.name:'cruce')+' d'+c.d.toFixed(1),d.o?'len '+d.o.len.toFixed(0)+' m '+d.m.map(v=>v.toFixed(0)):''].join(' '))}return o.join('\\n')}"""))
    print(await g.evaluate("""()=>{const o=[];
     // contrarreloj con piloto automático: se maneja sobre la pista propia
     for(const k of [11,5])for(const d of DES.filter(d=>d.t=='ruta')){save.k=k;largar(PASEO);desArranca(d);const T=d.o;const A=T.S[0];pl.x=d.x;pl.z=d.z;pl.h=Math.atan2(T.S[4].x-A.x,T.S[4].z-A.z);pl.v=0;apoyar(pl);let n=0,ix=0;while(DA.on&&n++<60*120){let b=1e9;for(let j=ix;j<Math.min(T.K,ix+30);j++){const e=Math.hypot(T.S[j].x-pl.x,T.S[j].z-pl.z);if(e<b){b=e;ix=j}}const q=T.S[Math.min(T.K-1,ix+Math.round((6+pl.v*.3)/T.ds))],a=angd(Math.atan2(q.x-pl.x,q.z-pl.z)-pl.h);inp.s=clamp(-a*2.4,-1,1);const v=T.S[Math.min(T.K-1,ix+Math.round(pl.v*.2/T.ds))].v;inp.b=pl.v>v+.5?1:0;inp.g=inp.b?0:1;paso(1/60)}o.push([CARS[k].n,d.n,'t',DA.t.toFixed(1),'metas',d.m.map(v=>v.toFixed(0)),$('dsf').innerText.replace(/\\n/g,' / ')].join(' '))}
     // radares: pasar a fondo
     save.des={};for(const k of [11,5])for(const d of DES.filter(d=>d.t=='radar')){save.k=k;largar(PASEO);const s=cerca(d.x,d.z,q=>!!q.w).s;let r=[];for(const L of[250]){pl.x=d.x-d.dx*L;pl.z=d.z-d.dz*L;pl.h=Math.atan2(d.dx,d.dz);pl.v=0;pl.vx=pl.vz=0;apoyar(pl);$('dsf').innerText='';let n=0;while(!$('dsf').textContent&&n++<60*25){const e=-(pl.x-d.x)*d.dz+(pl.z-d.z)*d.dx;const a=angd(Math.atan2(d.dx,d.dz)+0-pl.h)+clamp(e*.03,-.2,.2);inp.s=clamp(-a*2,-1,1);inp.g=1;inp.b=0;paso(1/60)}}o.push(CARS[k].n+' '+d.n+' metas '+d.m+' → '+$('dsf').innerText.replace(/\\n/g,' / '))}
     return o.join('\\n')}"""))
    print(await g.evaluate("()=>{save.des={};return 'plata '+save.cash+' xp '+save.xp}"))
    await f("()=>{save.k=11;largar(PASEO);const d=DES[1];pl.x=d.x-d.dx*22;pl.z=d.z-d.dz*22;pl.h=Math.atan2(d.dx,d.dz);apoyar(pl);for(let i=0;i<30;i++){paso(1/60);camara(1/60)}"+Z+"}")
    await f("()=>{const d=DES[7],c=cerca(d.x,d.z-20,q=>!!q.w);pl.x=c.cx-c.s.dx*20;pl.z=c.cz-c.s.dz*20;pl.h=Math.atan2(d.x-pl.x,d.z-pl.z);pl.vx=pl.vz=pl.v=0;apoyar(pl);for(let i=0;i<30;i++){inp.g=0;paso(1/60);camara(1/60)}"+Z+"}")
    await f("()=>{const d=DES[11];pl.x=d.x;pl.z=d.z;const A=d.o.S[0],B=d.o.S[4];pl.h=Math.atan2(B.x-A.x,B.z-A.z);pl.vx=pl.vz=pl.v=0;apoyar(pl);for(let i=0;i<10;i++){paso(1/60)}hudT=0;hud(1);const h=$('ir').hidden,t=$('ir').textContent;$('ir').click();for(let i=0;i<90;i++){inp.g=1;paso(1/60);camara(1/60)}"+Z+"return h+' '+t}")
    await f("()=>{desTermina(3,tiempo(31.2));"+Z+"}")
    print(await g.evaluate("""()=>{const o=[];save.des={};largar(PASEO);let d=DES[14];d=DES.find(q=>q.t=='fino');desArranca(d);for(let i=0;i<5;i++)finito(1);for(let i=0;i<60*46&&DA.on;i++)paso(1/60);o.push($('dsf').innerText.replace(/\\n/g,'/'));d=DES.find(q=>q.t=='cola');pl.x=d.x;pl.z=d.z;apoyar(pl);desArranca(d);for(let i=0;i<60*26&&DA.on;i++){inp.g=1;inp.s=1;inp.h=1;paso(1/60)}inp.h=0;o.push($('dsf').innerText.replace(/\\n/g,'/'));aMenu();menu();o.push('limpio '+(DEG.g==null)+' '+JSON.stringify(save.des));return o.join('\\n')}"""))
    m=Image.new('RGB',(1568*2,698*2))
    for k,q in enumerate(I[:4]):m.paste(q,(k%2*1568,k//2*698))
    m.resize((2000,890)).save('/tmp/li.jpg');print('errores',er)
asyncio.run(main())
