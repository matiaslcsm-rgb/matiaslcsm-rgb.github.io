import asyncio
from prueba import *
# perfiles por tipo de carrera, ajuste fino, prueba desde el taller y nitro aparte
async def main():
  async with P() as s:
    await s.pg.evaluate("()=>{window.__sinperfil=0}")
    print(await s.pg.evaluate("""()=>{const E=[],ok=(c,t)=>c||E.push(t),J=x=>JSON.stringify(x);touch=false;save.k=0;save.cf={};save.put={};save.own={};save.cars=[0,1];CASA=false;save.tab=3;grupo=0;menu();
      ok(!pl.car.C.ni,'nitro de serie');ok(PARTS.ni.o[0]=='Sin nitro','nombre');
      save.own={0:[]};for(const k of REND)for(const v of[3,8,13])save.own[0].push(k+v);save.put={0:{pd:2}};
      const G={};for(const e of CAP.flatMap(c=>c.ev)){largar(e);const n=CONF[cfA()].n;(G[e.t+(e.w==1?'+lluvia':'')]=G[e.t+(e.w==1?'+lluvia':'')]||new Set).add(n+' go'+tuneo().go+' mo'+tuneo().mo);ok(tuneo().pd==2,'estética')}
      aMenu();save.tab=3;menu();ponerConf(0);tuneo().go=13;anota();ponerConf(2);ponerConf(0);ok(tuneo().go==13,'manual');
      // compra de nivel mayor: entra donde conviene
      ponerConf(4);save.own[0].push('go4');alComprar('go',4);ok(cfDe(0).s[0].go==4,'compra '+J(cfDe(0)));ok(perfil(0,4).go==8,'lluvia sigue');
      usar(1);ok(cfDe(1).s[0].go==4&&cfA()==4,'auto nuevo');usar(0);
      grupo=2;menu();ok($('op').querySelectorAll('button').length==5,'afinar');afi='xc';menu();$('op').querySelectorAll('button')[4].click();ok(tuneo().xc==2&&cfDe(0).m[4],'xc');ok(!$('cfb').hidden,'boton');$('cfb').click();ok(!cfDe(0).m[4]&&!tuneo().xc,'solo');
      grupo=0;parte='mo';prob={k:'mo',v:5};menu();$('go').click();ok(mode=='free'&&ev===PRUEBA&&pl.car.tu.mo==5,'prueba');ok(clima==1,'mojado');
      const F=n=>{for(let i=0;i<n;i++)paso(1/60)};inp.g=1;F(600);hudT=0;for(let i=0;i<7;i++){hudT=0;hud(.1)}inp.g=0;inp.b=1;F(500);inp.b=0;
      const r=J(TES.r);for(let i=0;i<5;i++){dispatchEvent(new KeyboardEvent('keydown',{code:'Digit'+(i+1),key:''+(i+1)}));ok(cfA()==i,'tecla '+i)}dispatchEvent(new KeyboardEvent('keydown',{code:'KeyL',key:'l'}));
      ponle=0;volverTaller();ok(mode=='menu'&&save.tab==3&&prob==null,'vuelta '+J(prob));prob={k:'mo',v:5};probar();volverTaller();ok(prob&&prob.v==5&&$('tes').hidden,'vuelve con la pieza');
      for(let i=0;i<5;i++){prob=null;ponerConf(i);menu();probar();const c=cerca(pl.x,pl.z);if(c.d>1)E.push('lugar '+i+' '+c.d.toFixed(1));inp.g=1;F(200);inp.g=0;if(Math.abs(pl.v)<8)E.push('trabado '+i+' '+pl.v);volverTaller()}
      return[E,r,Object.entries(G).map(([k,v])=>k+': '+[...v].join(' / '))]}"""))
    print(await s.pg.evaluate("""()=>{const o=[];save.own={};save.cf={};save.put={};touch=false;const cor=[11,1,18,36,4,30,14,15,5,29,3];for(const k of cor){save.k=k;tuPr=null;save.rwP=0;largar(PRUEBA);const F=(n,f)=>{for(let i=0;i<n;i++){f&&f(i);paso(1/60)}};const c0=CAP[0].ev[1];const e=CAP.flatMap(c=>c.ev).find(e=>e.t=='picada'),t=preparar(e,0);SEG.forEach(s=>{s.on=true});const p=t.at(0);pl.x=p.x;pl.z=p.z;pl.h=Math.atan2(p.tx,p.tz);pl.vx=pl.vz=pl.w=0;apoyar(pl);TES.r={};inp.g=1;let i=0;F(60*22,()=>{if(++i,pl.v>27.9)inp.b=1,inp.g=0;if(inp.b&&pl.v<1){inp.b=0}});inp.g=inp.b=0;
      o.push([CARS[k].n,'niv'+(NIVA[k]+1),CARS[k].top.toFixed(1),CARS[k].acc.toFixed(1),'0-100',(TES.r.c||0).toFixed(2),'100-0',(TES.r.f||0).toFixed(0),fichaAuto(CARS[k])].join(' '))}inp.g=inp.b=0;return o.join('\\n')}"""))
    print([e for e in s.err if 'GL_' not in e][:3])
asyncio.run(main())
