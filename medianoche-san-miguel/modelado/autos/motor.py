import os
if os.environ.get('AUTO'): from piezas import *
else: from piezas208 import *
_n0=len(O)
def cj(c,h,mat): pon(mat,caja(c,h,.1),'motor',0)
def tubo(P,r,mat): B,_=bs(np.array(P,float),3); C=B(np.linspace(0,len(P)-3,26)); pon(mat,orientar(barra(C,oval(r,r,12)),C.mean(0)),'motor',0)
def cil(c,r,h,mat,eje=1):
    a=np.linspace(0,2*np.pi,25); L=[]
    for rr,y in((.001,-h),(r,-h),(r,h),(r*.93,h+.004),(.001,h+.004)): L.append([[rr*np.cos(t),y,rr*np.sin(t)] for t in a])
    G=np.array(L); G=G[...,[1,0,2]] if eje==0 else G[...,[0,2,1]] if eje==2 else G; m=grilla(G+np.array(c)); pon(mat,orientar(m,c),'motor',0)
cj((0,.50,1.42),(.30,.17,.16),'gris'); cj((0,.695,1.42),(.29,.035,.13),'plastico'); cj((0,.735,1.42),(.24,.018,.085),'rojov')
for x in(-.15,-.05,.05,.15): cil((x,.757,1.42),.018,.012,'plata')
cil((-.33,.60,1.42),.075,.02,'plata',0); cil((-.33,.44,1.50),.055,.02,'plata',0); cil((-.33,.47,1.33),.05,.02,'plata',0)
cj((.47,.62,1.32),(.10,.09,.13),'plastico'); cj((.47,.715,1.32),(.098,.008,.128),'gris'); cil((.42,.73,1.24),.014,.012,'cromo'); cil((.52,.73,1.40),.014,.012,'cromo')
cj((-.45,.66,1.18),(.13,.08,.11),'plastico'); cil((-.47,.70,1.50),.055,.055,'cristal'); cil((-.47,.765,1.50),.028,.012,'negro')
cj((0,.50,1.90),(.42,.19,.018),'plata'); cj((0,.50,1.865),(.44,.20,.012),'plastico'); cil((0,.50,1.845),.15,.012,'gris',2)
tubo([(.20,.66,1.55),(.24,.70,1.62),(.30,.69,1.74),(.34,.64,1.85)],.024,'oscuro'); tubo([(-.18,.42,1.55),(-.24,.36,1.66),(-.30,.34,1.78),(-.33,.36,1.85)],.024,'oscuro'); tubo([(-.20,.74,1.36),(-.28,.80,1.32),(-.38,.79,1.25),(-.42,.74,1.2)],.034,'plastico')
for x in(.56,-.56): cil((x,.80,1.27),.07,.02,'plata'); cil((x,.825,1.27),.03,.012,'negro')
cj((0,.80,.98),(.68,.10,.03),'plastico')
if os.environ.get('AUTO'):
    for _m in O[_n0:]: en_motor(_m[1])
if __name__=='__main__':
    import sys; exportar.guardar2(O,sys.argv[1] if len(sys.argv)>1 else 'f208.js')
    if os.environ.get('AUTO'): import json; open(sys.argv[1],'a').write(';window.VD='+json.dumps(dict(n=AUTO,x=W-.10,z=zf,r=RR)))
