import base64,io
from PIL import Image
D='/home/claude/v2/texturas/';o=["// Texturas de verdad: escaneos de Poly Haven (CC0), emparejados. En asfalto, hormigón y vereda: rojo y verde = relieve, azul = tono.\nconst TEXB={"]
for n,N,q in[('asfalto',1024,80),('hormigon',768,80),('vereda',768,82),('corteza',512,80),('ladrillo',768,78)]:
    b=io.BytesIO();Image.open(D+n+'.jpg').resize((N,N),Image.LANCZOS).save(b,'JPEG',quality=q,subsampling=0 if n in('asfalto','hormigon','vereda') else 2,optimize=True);print(n,len(b.getvalue()));o.append(f"{n}:'data:image/jpeg;base64,{base64.b64encode(b.getvalue()).decode()}',\n")
open('/home/claude/v2/texturas.js','w').write(''.join(o)+'};\n')
