import asyncio,sys
from prueba import *
from PIL import Image
# cv.py salida cols ancho alto  "k,{tu},a,h,d" ...
async def main():
  o,co,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);L=sys.argv[5:]
  async with P() as s:
    pg=s.pg;await pg.set_viewport_size({'width':w,'height':h})
    await pg.evaluate("""([W,H])=>{touch=false;document.body.classList.remove('touch');aMenu();document.getElementById('menu').style.display='none';window.foto=(k,tu,a,h,d,col)=>{const c=makeCar(k,col||'#c9ced0',NEON[0],tu);alTaller(c);cam.clearViewOffset();cam.aspect=W/H;cam.fov=24;cam.position.set(Math.sin(a)*d,h,Math.cos(a)*d);cam.lookAt(0,.6,0);cam.updateProjectionMatrix();reflejar();ren.setSize(W,H,false);prob=null;ren.setRenderTarget(null);if(typeof fxFoto=='function')fxFoto();else ren.render(TAL,cam)}}""",[w,h])
    m=Image.new('RGB',(w*co,h*((len(L)+co-1)//co)))
    for i,q in enumerate(L):
      await pg.evaluate(f"()=>foto({q})");await pg.screenshot(path='kz.png');m.paste(Image.open('kz.png').convert('RGB'),(i%co*w,i//co*h))
    m.save(o);print(s.err[:3])
asyncio.run(main())
