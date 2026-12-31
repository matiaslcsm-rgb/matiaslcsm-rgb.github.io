import asyncio,sys
from prueba import *
from PIL import Image
# ch.py salida cols ancho alto archivo color "a,h,d[,fov,ty,tx,tz]" ...
async def main():
  o,co,w,h,ar,col=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5],sys.argv[6];L=sys.argv[7:]
  async with P() as s:
    pg=s.pg;await pg.set_viewport_size({'width':w,'height':h});await pg.add_script_tag(path=ar)
    await pg.evaluate(open('chapa/ver.js').read());await pg.evaluate(f"([a,b,c])=>armar(a,b,c)",[w,h,col])
    import os
    if os.environ.get('ROTO'): await pg.evaluate('romper()')
    if os.environ.get('CAPO'): await pg.evaluate("girar('capo',[0,.955,.86],[-.85,0,0])")
    m=Image.new('RGB',(w*co,h*((len(L)+co-1)//co)))
    for i,q in enumerate(L):
      await pg.evaluate(f"()=>foto2({q})");await pg.screenshot(path='kz.png');m.paste(Image.open('kz.png').convert('RGB'),(i%co*w,i//co*h))
    m.save(o);print(s.err[:3])
asyncio.run(main())
