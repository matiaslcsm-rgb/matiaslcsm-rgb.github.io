# aereajunta.py : une los cuadros de aerea.py, les da la luz de la noche y arma aerea.js
import numpy as np,base64,io,os
from PIL import Image,ImageFilter
NX,NZ=14,11;im=Image.new('RGB',(NX*720,NZ*720))
for j in range(NZ):
  for i in range(NX): im.paste(Image.open(f'/home/claude/aerea/{i}_{j}.png').convert('RGB'),(i*720,j*720))
W,H=4096,round(4096*NZ/NX);im=im.resize((W,H),Image.LANCZOS)
a=np.asarray(im).astype(np.float32)/255;L=a@np.array([.3,.59,.11],np.float32)
# los techos blancos no encandilan
k=np.where(L>.62,(.62+(L-.62)*.12)/np.maximum(L,1e-3),1);a*=k[...,None]
# las calles, con la luz ámbar de los faroles; lo oscuro, azulado
L=a@np.array([.3,.59,.11],np.float32);sat=a.max(2)-a.min(2);c=np.clip((L-.12)/.3,0,1)*np.clip(1-sat/.16,0,1)
a*=1+c[...,None]*(np.array([1.42,.98,.5],np.float32)-1);a+=(1-np.clip(L/.2,0,1))[...,None]*np.array([.008,.016,.034],np.float32)
o=Image.fromarray((np.clip((a-.035)*1.16,0,1)*255).astype(np.uint8));g=np.asarray(o.filter(ImageFilter.GaussianBlur(9))).astype(np.float32)/255
b=np.asarray(o).astype(np.float32)/255;b=1-(1-b)*(1-g*.34);o=Image.fromarray((np.clip(b,0,1)*255).astype(np.uint8));o.save('/tmp/aerea.png')
f=io.BytesIO();o.save(f,'WEBP',quality=74,method=6);d=f.getvalue();open('/home/claude/v2/aerea.js','w').write("window.AEREA='data:image/webp;base64,"+base64.b64encode(d).decode()+"';\n");print(W,H,len(d))
o.resize((1400,1100)).save('/tmp/aerea_m.jpg',quality=85);o.crop((2100,1250,3000,1900)).save('/tmp/aerea_d.jpg',quality=88)
