import asyncio,sys,io,os
sys.path.insert(0,'/home/claude/v2')
from prueba import *
from PIL import Image
# aerea.py prueba | todo : saca la foto aérea de la ciudad del juego, por cuadros de 360 m
T=360;E=2 # metros por cuadro, píxeles por metro
X0,Z0,NX,NZ=-3000,-1880,14,11
async def main():
  os.makedirs('/home/claude/aerea',exist_ok=True)
  async with P() as s:
    pg=s.pg;await pg.set_viewport_size({'width':T*E,'height':T*E})
    await pg.evaluate("""T=>{dispatchEvent(new Event('resize'));save.cal=1;$('menu').hidden=true;document.body.insertAdjacentHTML('beforeend','<style>body>*:not(canvas){display:none!important}</style>');aMenu();PR=1;tam();ponerClima(0);
     window.sacarA=(x,z)=>{VER=T*.75;for(let n=0;n<60;n++)if(!zonas(x,z))break;for(const Z of ZONA.values())if(Z.on){Z.g.visible=true}sc.fog.near=1e6;sc.fog.far=2e6;sc.userData.sky.visible=false;sc.background.set('#05070a');const H=3000;cam.clearViewOffset();cam.fov=2*Math.atan(T/2/H)*180/Math.PI;cam.aspect=1;cam.near=H-400;cam.far=H+200;cam.up.set(0,0,-1);cam.position.set(x,H,z);cam.lookAt(x,0,z);cam.updateProjectionMatrix();pl.car&&(pl.car.g.visible=false);LUZ_CH.value=0;ren.render(sc,cam)}}""",T)
    todo=sys.argv[1]=='todo'
    L=[(i,j) for j in range(NZ) for i in range(NX)] if todo else [(8,5),(7,4)]
    for i,j in L:
      p=f'/home/claude/aerea/{i}_{j}.png'
      if todo and os.path.exists(p): continue
      await pg.evaluate("([x,z])=>{sacarA(x,z);sacarA(x,z)}",[X0+(i+.5)*T,Z0+(j+.5)*T]);await pg.screenshot(path=p);print(i,j,flush=True)
    print(s.err[:3])
asyncio.run(main())
