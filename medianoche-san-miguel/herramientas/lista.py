import asyncio
from prueba import *
from PIL import Image,ImageDraw,ImageFont
import glob
async def main():
  async with P() as s:
    pg=s.pg;await pg.set_viewport_size({'width':760,'height':400})
    await pg.evaluate("()=>{eval(\"$('menu').hidden=true;tam();window.tomar=(k,p,n,t,a,h,d)=>{const c=makeCar(k,PAINT[p],NEON[n],t);alTaller(c);talCam.a=a;talCam.h=h;talCam.d=d;talCam.man=9;camTaller(.01);cam.clearViewOffset();cam.fov=40;cam.updateProjectionMatrix();ren.render(TAL,cam);componer(0,0,1)}\")}")
    NV=await pg.evaluate("()=>NIVELES.map(n=>[n.n,n.a.map(([k,P,$])=>[k,CARS[k].n,P,CARS[k].caja?(CARS[k].dc?'camioneta doble cabina':'camioneta'):CARS[k].fu?'furgoneta':CARS[k].ba?'todoterreno chica':CARS[k].cab[0]>-1.8?(CARS[k].p5||k==1||k==2?'sedán':'cupé'):'compacto',CARS[k].d])])")
    f=lambda z,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),z)
    cw,ch,co=460,300,4;rows=sum(-(-len(a)//co) for _,a in NV);W=cw*co;Hh=rows*ch+len(NV)*56;im=Image.new('RGB',(W,Hh),(12,16,19));d=ImageDraw.Draw(im);y=0;n=0;T=[]
    for i,(nm,a) in enumerate(NV):
      d.rectangle((0,y,W,y+52),fill=(20,70,88));d.text((18,y+10),f'NIVEL {i+1} · {nm.upper()}',font=f(26),fill='white');y+=56
      for j,(k,name,pw,tp,ds) in enumerate(a):
        n+=1;await pg.evaluate("j=>{eval(j)}",f"document.querySelectorAll('body>div').forEach(d=>d.style.display='none');tomar({k},{[0,2,3,1,5,7][n%6]},0,{{}},.78,1.15,4.7)");await pg.screenshot(path='/tmp/d.png')
        x=(j%co)*cw;yy=y+(j//co)*ch;im.paste(Image.open('/tmp/d.png').convert('RGB').resize((cw-8,238)),(x+4,yy));d.text((x+14,yy+242),f'{n}. {name}',font=f(23),fill=(255,214,60));d.text((x+14,yy+271),tp,font=f(15,0),fill=(190,205,210));T.append((n,k,name,i+1,tp,ds))
      y+=-(-len(a)//co)*ch
    im.save('SMU lista de autos.jpg',quality=88);print(im.size)
    for t in T:print('|'.join(map(str,t)))
    print([e for e in s.err if 'GL_' not in e][:3])
asyncio.run(main())
