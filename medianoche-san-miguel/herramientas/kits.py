import asyncio,sys
from prueba import *
from PIL import Image,ImageDraw
# python3 au9g.py "[(auto,pintura,'{piezas}',a,h,d,'texto'),...]" columnas salida
async def main():
  V=eval(sys.argv[1]);co=int(sys.argv[2]);out=sys.argv[3]
  async with P() as s:
    pg=s.pg;await pg.set_viewport_size({'width':760,'height':420})
    await pg.evaluate("()=>{eval(\"$('menu').hidden=true;tam();window.tomar=(k,p,n,t,a,h,d)=>{const c=makeCar(k,PAINT[p],NEON[n],t);alTaller(c);talCam.a=a;talCam.h=h;talCam.d=d;talCam.man=9;camTaller(.01);cam.clearViewOffset();cam.fov=42;cam.updateProjectionMatrix();ren.render(TAL,cam);componer(0,0,1)}\")}")
    w,h_=560,309;im=Image.new('RGB',(w*co,h_*(-(-len(V)//co))));dr=ImageDraw.Draw(im)
    for i,(k,p,t,a,h,d,tx) in enumerate(V):
      await pg.evaluate("j=>{eval(j)}",f"document.querySelectorAll('body>div').forEach(d=>d.style.display='none');tomar({k},{p},0,{t},{a},{h},{d})");await pg.screenshot(path='/tmp/d.png');x,y=(i%co)*w,i//co*h_;im.paste(Image.open('/tmp/d.png').convert('RGB').resize((w,h_)),(x,y));dr.text((x+8,y+6),tx,fill=(255,255,0))
    im.save(out);print([e for e in s.err if 'GL_' not in e][:3])
asyncio.run(main())
