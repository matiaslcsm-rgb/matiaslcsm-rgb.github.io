# muestras.py : arma muestras.js. Motores de cuatro, seis y ocho cilindros a varias vueltas (con y sin el pie) y ruidos grabados.
import numpy as np,subprocess,base64,re,os,sys
S='/home/claude/son/';SR=22050
def lee(f,sr=48000):
  return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(np.float64)
def circ(x,m): # cambia el largo de un bucle cerrado sin tocar la unión
  F=np.fft.rfft(x);k=min(len(F),m//2+1);G=np.zeros(m//2+1,complex);G[:k]=F[:k];return np.fft.irfft(G,m)*m/len(x)
def mu(x): # 8 bits logarítmicos
  x=np.clip(x,-1,1);return (np.round((np.sign(x)*np.log1p(255*np.abs(x))/np.log(256))*127)+128).astype(np.uint8)
V=S+'tesla-pi/static/sounds/';out=[];blob=b''
def mete(n,x,**k):
  global blob
  x=x/np.abs(x).max()*.97;b=mu(x).tobytes();out.append('{'+','.join([f"n:'{n}'",f'i:{len(blob)}',f'l:{len(b)}']+[f'{a}:{v}' for a,v in k.items()])+'}');blob+=b
SEL={'i4':[1000,1500,2200,2900,3800,4900,6300,8200],'i6':None,'v8':None}
for c in SEL:
  R=sorted(int(re.search(r'-(\d+)\.ogg',f)[1]) for f in os.listdir(V) if re.fullmatch(c+r'-es-on-\d+\.ogg',f));R=SEL[c] or R[::2]
  for g in('on','off'):
    for r in R:
      a,b=lee(f'{V}{c}-es-{g}-{r}.ogg'),lee(f'{V}{c}-ex-{g}-{r}.ogg')
      k=min(len(a),len(b));a,b=a[:k],b[:k];x=b/np.sqrt((b**2).mean())*.75+a/np.sqrt((a**2).mean())*.6
      # menos retumbe y más cuerpo arriba, para que se entienda en parlantes chicos
      F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/48000);x=np.fft.irfft(F*(.45+.55*np.clip(f/90,0,1))*(1+3.2*f/(f+700)),len(x))
      # bucle cerrado propio: ciclos enteros de motor, buscando dónde se parecen más el principio y el final
      q=int(.18*48000);cic=int((len(x)-q)/48000*r/120*.985);L0=cic*120/r*48000;best=(-9,0)
      for L in range(int(L0*.992),min(int(L0*1.008),len(x)-q),2):
        u,w=x[:q:3],x[L:L+q:3];co=(u*w).sum()/np.sqrt((u*u).sum()*(w*w).sum())
        if co>best[0]: best=(co,L)
      co,L=best;t_=np.linspace(0,1,q);g0,g1=(np.sqrt(t_),np.sqrt(1-t_)) if co<.5 else (t_,1-t_);y=x[:L].copy();y[:q]=x[:q]*g0+x[L:L+q]*g1
      m=round(L*SR/48000);mete(c,circ(y,m),r=r,c=1 if g=='on' else 0,v=cic);print(c,g,r,'parecido',round(co,2),cic,round(L/48000,2))
def corte(f,a,b,e0=.004,e1=.06):
  x=lee(f,SR)[int(a*SR):int(b*SR)];n0,n1=int(e0*SR),int(e1*SR);x=x.copy();x[:n0]*=np.linspace(0,1,n0);x[-n1:]*=np.linspace(1,0,n1)**2;return x
def lazo(f,a,b,c=.25):
  x=lee(f,SR);n=int((b-a)*SR);k=int(c*SR);y=x[int(a*SR):int(a*SR)+n+k].copy();w=np.linspace(0,1,k);h=y[:n].copy();h[:k]=y[:k]*np.sqrt(w)+y[n:n+k]*np.sqrt(1-w)
  e=np.sqrt(np.convolve(np.r_[h,h,h]**2,np.ones(2205)/2205,'same'))[n:2*n];return h/(e+.15*e.max())
C=S+'car-engine-sound-library/audio/';K=S+'Trackstorm/assets/audio/kenney/impact/impactMetal_'
mete('arN',corte(C+'start-stop/ignition-cycle.flac',.02,.95,e1=.25));mete('arV',corte(C+'failed-start/failed-crank.flac',.38,1.75,e1=.12));mete('arD',corte(C+'start-stop/3008-cycle.flac',0,1.05,e1=.2))
mete('chilla',lazo(C+'tires/skid-01.flac',.25,1.5));mete('goma',corte(C+'tires/skid-02.flac',.38,.85,e1=.15))
for a,b in((1.9,2.28),(2.95,3.3)): mete('chilla2',corte(C+'tires/skid-04.flac',a,b,e1=.12))
for n in('light_000','medium_000','medium_001','heavy_000'): mete('k_'+n[0],corte(K+n+'.ogg',0,9,e1=.02))
open('/home/claude/v2/muestras.js','w').write('''/* SMU — grabaciones y motores de uso libre, en 8 bits logarítmicos a 22.050 Hz. Lo arma herramientas/muestras.py; créditos en NOTAS.md.
   n nombre, i dónde empieza, l largo, r vueltas, c 1 con el pie a fondo, v ciclos de motor. */
const MUE_I=['''+',\n'.join(out)+'''];
const MUE_D=\''''+base64.b64encode(blob).decode()+'''\';
''');print(len(out),len(blob))
