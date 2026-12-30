/* SMU (San Miguel Underground) · autos: carrocerías inventadas, piezas de tuneo y tránsito. */
const lam=(c,e=0)=>new T.MeshLambertMaterial({color:c,emissive:e});
const caja=(w,h,d,m,x,y,z,g)=>{const k=new T.Mesh(new T.BoxGeometry(w,h,d),m);k.position.set(x,y,z);g.add(k);return k};
// une todas las mallas de un grupo que comparten material: menos llamadas de dibujo
function fundir(g){const by=new Map();g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert();g.traverse(o=>{if(!o.isMesh)return;let q=by.get(o.material);q||by.set(o.material,q={p:[],n:[],u:[],m:o.material});const e=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();e.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));if(!e.attributes.normal)e.computeVertexNormals();const c=e.attributes.position.count,U=e.attributes.uv;for(const v of e.attributes.position.array)q.p.push(v);for(const v of e.attributes.normal.array)q.n.push(v);for(let i=0;i<c;i++)o.userData.liso||!U?q.u.push(.004,.004):q.u.push(U.getX(i),U.getY(i))});g.clear();by.forEach(q=>{const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(q.p,3));e.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));e.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));g.add(new T.Mesh(e,q.m))})}
// lo que refleja la carrocería: cielo de noche, tubos y luces de la calle
const env=(()=>{const lado=(l,seed)=>cv(128,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0a1418');q.addColorStop(.44,'#2c3f45');q.addColorStop(.495,'#6d7f80');q.addColorStop(.51,'#1a1712');q.addColorStop(1,'#050606');g.fillStyle=q;g.fillRect(0,0,w,h);let r=seed;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<9;i++){const x=R()*w,hh=14+R()*30;g.fillStyle='#0c1316';g.fillRect(x,64-hh,10+R()*16,hh);for(let j=0;j<5;j++){g.fillStyle=R()<.5?'#ffd79a':'#a8d6e8';g.fillRect(x+2+R()*10,64-hh+3+R()*(hh-8),2,3)}}l.forEach(([c,x,y,a,b])=>{g.shadowColor=c;g.shadowBlur=6;g.fillStyle=c;g.fillRect(x,y,a,b)})});
  const t=new T.CubeTexture([lado([['#fff1d0',14,36,22,7],['#fff',78,28,30,6]],7),lado([['#9fe4ff',24,34,42,5],['#ffd9a0',92,40,20,9]],99),cv(128,128,g=>{g.fillStyle='#0b1518';g.fillRect(0,0,128,128);g.shadowColor='#fff';g.shadowBlur=8;g.fillStyle='#fff4dc';g.fillRect(8,40,112,9);g.fillRect(8,84,112,9)}),cv(128,128,g=>{g.fillStyle='#070808';g.fillRect(0,0,128,128)}),lado([['#fff',40,30,46,6]],33),lado([['#ff9a4d',20,42,16,6],['#fff1d0',70,32,34,7]],512)]);t.needsUpdate=true;return t})();
// brillo de laca: refleja poco de frente y mucho de costado
const laca=(o,fr=.92,perla=0)=>{const m=new T.MeshPhongMaterial({envMap:env,combine:T.MixOperation,side:T.DoubleSide,...o});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <envmap_fragment>',T.ShaderChunk.envmap_fragment.replace('specularStrength * reflectivity','specularStrength * mix(reflectivity,'+fr.toFixed(2)+',pow(1.-min(1.,abs(dot(normalize(normal),normalize(vViewPosition)))),3.2))')).replace('#include <lights_phong_fragment>',(perla?'{float pf=1.-min(1.,abs(dot(normalize(normal),normalize(vViewPosition))));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.brg*1.15+vec3(.05,.02,.12),smoothstep(.15,.85,pf)*.85);}':'')+'\n#include <lights_phong_fragment>')};m.customProgramCacheKey=()=>'laca'+fr+perla;return m};

/* ---------- CARROCERÍAS ----------
   Inventadas, con proporciones de los noventas. S: [z, piso, techo del panel, medio ancho, medio ancho arriba].
   cab: base de la luneta, fin del techo, comienzo del techo, base del parabrisas. f: tipo de faros. */
const CARS=[
{n:"Hatch '92",d:'Tracción delantera y liviano. Dobla enseguida, pero se abre si acelerás en la curva.',di:1.28,bal:0,pd:.13,pt:.03,fre:1.07,pe:.86,s:'Doblada',top:56,acc:14.6,turn:1.13,rf:1.4,len:.9,f:'ancho',cab:[-2.02,-1.5,.28,1.06],S:[[-2.1,.36,.86,.77,.71],[-2.0,.24,.93,.85,.77],[-1.3,.2,.94,.885,.8],[.5,.2,.91,.885,.8],[1.2,.2,.84,.88,.78],[1.85,.23,.74,.85,.73],[2.1,.3,.66,.75,.65]]},
{n:"Cuadrado '88",d:'Tracción trasera. Sale fuerte y mueve la cola: el más fácil para derrapar.',di:1,bal:.035,pt:.27,fre:.95,pe:1,s:'Arranque',top:57,acc:16.2,turn:.97,rf:1.44,len:.98,f:'doble',cab:[-1.38,-1.0,.26,.8],S:[[-2.12,.32,.89,.81,.78],[-2.06,.25,.95,.85,.82],[-1.3,.2,.96,.865,.83],[.6,.2,.95,.865,.83],[1.3,.2,.92,.86,.82],[2.03,.24,.86,.845,.8],[2.1,.29,.82,.82,.78]]},
{n:"Sedán '95",d:'Equilibrado. No sobresale en nada y perdona los errores.',di:1.05,bal:-.012,pd:.03,pt:.08,fre:1.02,pe:1.05,s:'Parejo',top:59,acc:15.4,turn:1.02,rf:1.37,len:1.05,f:'ancho',cab:[-1.62,-.92,.3,1.06],S:[[-2.1,.35,.84,.77,.71],[-2.0,.23,.93,.86,.79],[-1.4,.2,.96,.89,.81],[.5,.2,.92,.89,.81],[1.2,.2,.85,.88,.78],[1.85,.21,.73,.86,.73],[2.1,.28,.63,.75,.64]]},
{n:"Cupé '98",d:'Tracción trasera y baja. La más rápida en avenida, pide mano en las esquinas.',di:.96,bal:.018,pt:.21,fre:1.03,pe:.97,s:'Velocidad',top:62,acc:14.8,turn:1.03,rf:1.26,len:1,f:'fino',cab:[-1.62,-.7,.2,1.1],S:[[-2.1,.35,.8,.77,.71],[-2.02,.23,.91,.86,.78],[-1.5,.2,.95,.92,.81],[-.6,.2,.93,.9,.81],[.5,.2,.9,.9,.81],[1.2,.2,.82,.91,.78],[1.85,.2,.69,.88,.71],[2.1,.27,.57,.75,.6]]},
{n:"Pick-up '94",d:'Pesada. Empuja a los rivales y arranca como nadie, pero tarda en frenar y en doblar.',di:.8,bal:-.02,pt:.24,fre:.88,pe:1.4,s:'Empuje',top:58,acc:17.4,turn:.94,rf:1.49,len:1.1,f:'ancho',cab:[-.46,-.32,.42,.92],caja:1,S:[[-2.1,.36,.99,.82,.79],[-2.04,.28,1.01,.86,.83],[-.5,.24,1.01,.87,.83],[.6,.22,.99,.87,.83],[1.2,.22,.94,.87,.82],[1.95,.24,.87,.85,.79],[2.1,.3,.81,.8,.75]]},
{n:"Deportivo '99",d:'Tracción en las cuatro. Clavado al piso y con los mejores frenos.',di:1.15,bal:0,pd:.03,pt:.05,fre:1.12,pe:1.02,s:'Todo',top:66,acc:17,turn:1.1,rf:1.19,len:1.02,f:'fino',ro:1,cab:[-1.72,-.55,.1,1.2],S:[[-2.1,.36,.81,.81,.75],[-2.0,.2,.93,.9,.79],[-1.4,.18,.95,.95,.8],[-.5,.18,.89,.91,.79],[.5,.18,.85,.91,.79],[1.25,.18,.79,.94,.77],[1.85,.18,.63,.9,.69],[2.1,.25,.5,.75,.56]]}];
const PRECIO=[0,0,5500,9000,7000,18000];
/* ---------- PIEZAS ----------
   p: precio, nv: nivel de reputación que la habilita, es: estrellas que pide (piezas exclusivas).
   g: 0 rendimiento, 1 estética. f: dónde mira la cámara del taller [ángulo, altura, distancia]. */
const PARTS={
mo:{n:'Motor',g:0,o:['De serie','Admisión','Turbo','Turbo doble'],p:[0,1500,3500,6500],nv:[1,1,5,11],f:[.5,1.5,5.4]},
cj:{n:'Caja',g:0,o:['De serie','Relación corta','Seis marchas','Secuencial'],p:[0,1100,2800,5200],nv:[1,2,7,13],f:[1.5,1,5.8]},
ni:{n:'Nitro',g:0,o:['Chico','Mediano','Grande','Doble tubo'],p:[0,1000,2500,4500],nv:[1,1,6,12],f:[2.6,1.2,5.4]},
go:{n:'Gomas',g:0,o:['Comunes','Deportivas','Semi slick','Slick'],p:[0,1200,2800,5000],nv:[1,2,6,12],f:[1.25,.45,4.2]},
fr:{n:'Frenos',g:0,o:['De serie','Ventilados','Perforados','Cerámicos'],p:[0,900,2200,4200],nv:[1,3,8,14],f:[1.05,.45,3.9]},
su:{n:'Suspensión',g:0,o:['De serie','Baja','Al piso'],p:[0,500,900],nv:[1,1,3],f:[1.57,.5,5.6]},
pd:{n:'Trompa',g:1,o:['De serie','Deportiva','Callejera','Extrema'],p:[0,600,1300,2400],nv:[1,2,5,10],f:[.35,.8,4.8]},
pt:{n:'Cola',g:1,o:['De serie','Deportiva','Difusor'],p:[0,500,1500],nv:[1,2,8],f:[2.8,.8,4.8]},
ki:{n:'Costados',g:1,o:['Sin','Polleras','Ancho'],p:[0,700,2200],nv:[1,2,9],f:[1.3,.6,5.4]},
al:{n:'Alerón',g:1,o:['Sin','Cola de pato','Alto','Doble','Competición'],p:[0,400,900,1600,2800],nv:[1,1,3,6,12],f:[2.5,1.9,5]},
ca:{n:'Capó',g:1,o:['Liso','Toma','Carbono','Carbono y toma','Ventilado'],p:[0,500,1100,1500,2200],nv:[1,1,4,7,10],f:[.3,2.3,4.8]},
ll:{n:'Llantas',g:1,o:['Chapa','Cinco rayos','Multirrayo','Doradas','Estrella doble','Turbina','Cromo hondo'],p:[0,600,1000,1500,1900,2400,3600],nv:[1,1,3,5,8,11,15],f:[1.35,.4,3.7]},
es:{n:'Escape',g:1,o:['De serie','Ancho','Doble','Cuádruple titanio'],p:[0,350,800,2000],nv:[1,1,4,11],f:[2.85,.5,4]},
fa:{n:'Faros',g:1,o:['De serie','Xenón','Aros','Ahumados'],p:[0,500,1200,900],nv:[1,2,7,5],f:[.3,.7,4.2]},
tl:{n:'Luces traseras',g:1,o:['De serie','Redondas','Barra led'],p:[0,500,1400],nv:[1,3,9],f:[2.9,.8,4.2]},
pi:{n:'Acabado',g:1,o:['Brillante','Metalizado','Mate','Perlado','Cromado'],p:[0,600,1100,2600,0],nv:[1,3,6,10,1],es:[0,0,0,0,45],f:[.8,1.4,6]},
vi:{n:'Vinilo',g:1,o:['Sin','Rayas','Lateral','Dos tonos','Cuadros','Zarpazo','Llamas','Tribal','San Miguel'],p:[0,300,300,600,900,1100,1500,1800,0],nv:[1,1,1,2,4,6,8,10,1],es:[0,0,0,0,0,0,0,0,20],f:[1.35,1.2,6]}};
const VCOL=['#f3f6ee','#101315','#c8f135','#37d6ff','#ff3d9a','#ffb52e','#e33b1e','#8b5bff'];

// curva suave que pasa por las secciones sin inventar panzas
function curva(P,k){const n=P.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][k]-P[i][k])/(P[i+1][0]-P[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return z=>{z=clamp(z,P[0][0],P[n-1][0]);let i=0;while(i<n-2&&P[i+1][0]<z)i++;const h=P[i+1][0]-P[i][0],t=(z-P[i][0])/h,a=t*t,b=a*t;return(2*b-3*a+1)*P[i][k]+(b-2*a+t)*h*m[i]+(3*a-2*b)*P[i+1][k]+(b-a)*h*m[i+1]}}
// malla de una grilla de puntos, con normales suaves adentro y filo en los bordes
function grilla(R,uv,mat,inv){const m=R[0].length,p=[],u=[],ix=[];R.forEach((r,i)=>r.forEach((v,j)=>{p.push(...v);const w=uv?uv(v,i,j):[.004,.004];u.push(w[0],w[1])}));for(let i=0;i<R.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;inv?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return new T.Mesh(g,mat)}

// hoja de pintura de 1024 × 1024: costado derecho, costado izquierdo y vista de arriba
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const PXM=1024/4.7;
function pintura(C,col,tu,chica){const N=chica?512:1024,K=N/1024,L=C.len,A=-2.1*L,Q=i=>tu[i]||0,claro=['#e9ecea','#c9ced0','#f2c313'].includes(col),vc=VCOL[(tu.vc??(claro?1:0))%VCOL.length];return cv(N,N,g=>{g.scale(K,K);g.fillStyle=col;g.fillRect(0,0,1024,1024);
  const zx=(z,s)=>s>0?(2.35-z)*PXM:(z+2.35)*PXM; // z → x de la hoja
  const v=Q('vi');for(const s of[1,-1]){const y0=s>0?256:512,D=s>0?-1:1,X=z=>zx(z*L,s),Y=y=>y0-y*PXM;g.save();g.beginPath();g.rect(0,y0-256,1024,256);g.clip();g.fillStyle=g.strokeStyle=vc;const pol=P=>{g.beginPath();P.forEach(([z,y],i)=>g[i?'lineTo':'moveTo'](X(z),Y(y)));g.closePath();g.fill()};
    if(v==2){pol([[2.1,.6],[-.2,.66],[-2.1,.86],[-2.1,.7],[-.2,.55],[2.1,.54]]);pol([[2.1,.51],[-.4,.5],[-2.1,.62],[-2.1,.58],[-.4,.47],[2.1,.49]])}
    if(v==3)pol([[2.2,.56],[.9,.52],[-.4,.6],[-2.2,.74],[-2.2,0],[2.2,0]]);
    if(v==4)for(let i=0;i<26;i++)for(let j=0;j<4;j++)if((i+j)%2){const z=.9-i*.12;const a=Math.min(1,(26-i)/12);g.globalAlpha=a;g.fillRect(Math.min(X(z),X(z-.12)),Y(.38+j*.1),.12*L*PXM+1,.1*PXM+1)}
    if(v==5)for(let i=0;i<4;i++){const z=.2-i*.34;pol([[z+.62,.92],[z+.5,.93],[z+.02,.5],[z-.42,.24],[z-.02,.4]])}
    if(v==6)for(const[c,k]of[[vc,1],['#ffd24a',.6]]){g.fillStyle=c;g.beginPath();g.moveTo(X(2.15),Y(.2));g.lineTo(X(2.15),Y(.2+.5*k));for(let i=0;i<7;i++){const z=1.75-i*.42*(k<1?.86:1),t=.36+.1*k+(i%2)*.1*k;g.bezierCurveTo(X(z+.1),Y(t+.26*k),X(z-.25),Y(t+.22*k),X(z-.62*k),Y(t+.16*k));g.bezierCurveTo(X(z-.3),Y(t+.1),X(z-.16),Y(t),X(z-.12),Y(t-.05))}g.lineTo(X(-.8),Y(.2));g.closePath();g.fill()}
    if(v==7){for(const[a,b]of[[1.3,1],[.3,1.15],[-.8,1.25]]){const E=(z,y)=>[X(a-z*b),Y(.58+y*b)];const cu=(...P)=>{g.beginPath();g.moveTo(...E(...P[0]));for(let i=1;i<P.length;i+=2)g.quadraticCurveTo(...E(...P[i]),...E(...P[i+1]));g.closePath();g.fill()};cu([0,0],[.5,.34],[1.2,.2],[.6,.22],[.34,.02],[.2,-.04],[0,0]);cu([.1,-.03],[.6,-.3],[1.05,-.22],[.6,-.18],[.36,-.02],[.25,.02],[.1,-.03]);cu([.3,.03],[.7,.12],[1.3,.02],[.8,-.02],[.3,.03],[.3,.03],[.3,.03])}}
    if(v==8){let q=7;const R=()=>(q=(q*16807)%2147483647)/2147483647;g.globalAlpha=.92;let z=-.4;while(z>-2.1){const w=.1+R()*.14,h=.12+R()*.24;pol([[z,.3],[z,.3+h],[z-w,.3+h],[z-w,.3]]);z-=w+.015}pol([[-.62,.3],[-.62,.76],[-.69,.97],[-.76,.76],[-.76,.3]]);g.globalAlpha=1;g.font='italic 800 '+.235*PXM+'px '+TIP;g.textAlign='center';g.textBaseline='middle';g.lineWidth=5;g.strokeStyle=col;const x=X(.26);g.strokeText('SAN MIGUEL',x,Y(.4));g.fillText('SAN MIGUEL',x,Y(.4))}
    g.restore();
    // sombra de abajo, juntas de puertas y tapa de nafta
    const oc=g.createLinearGradient(0,Y(.5),0,Y(.18));oc.addColorStop(0,'#0000');oc.addColorStop(1,'#0008');g.fillStyle=oc;g.fillRect(0,y0-256,1024,256);g.strokeStyle='#000a';g.lineWidth=2.4;const cb=C.cab,za=cb[3]-.12,zb=C.caja?-.38:lerp(cb[0],cb[3],.44);g.beginPath();g.moveTo(X(za),Y(1.1));g.lineTo(X(za-.03),Y(.6));g.lineTo(X(za-.1),Y(.27));g.lineTo(X(zb+.02),Y(.27));g.lineTo(X(zb-.04),Y(.6));g.lineTo(X(zb),Y(1.1));if(!C.caja&&!C.ro&&C.f!='fino'){g.moveTo(X(zb-.05),Y(.27));g.lineTo(X(Math.max(-1,cb[0]+.55)),Y(.3));g.lineTo(X(-.92),Y(.72));g.lineTo(X(-1.02),Y(1.1))}g.moveTo(X(1.86),Y(.2));g.lineTo(X(1.82),Y(.8));g.moveTo(X(-1.86),Y(.2));g.lineTo(X(-1.84),Y(.9));g.stroke();g.strokeStyle='#ffffff30';g.lineWidth=1;g.stroke();if(s>0){g.strokeStyle='#0009';g.lineWidth=2;g.strokeRect(X(-1.55),Y(.82),.13*PXM,.12*PXM)}}
  // arriba
  const X=x=>768+x*PXM,Y=z=>zx(z*L,-1);g.save();g.beginPath();g.rect(0,512,1024,512);g.clip();const T1=(z,x)=>[Y(z),768+x*PXM];g.fillStyle=vc;const pt=P=>{g.beginPath();P.forEach(([z,x],i)=>g[i?'lineTo':'moveTo'](...T1(z,x)));g.closePath();g.fill()};
  if(v==1)for(const s of[-1,1]){pt([[2.2,s*.08],[2.2,s*.32],[-2.2,s*.32],[-2.2,s*.08]]);pt([[2.2,s*.36],[2.2,s*.39],[-2.2,s*.39],[-2.2,s*.36]])}
  if(v==4)for(let i=0;i<10;i++)for(let j=0;j<14;j++)if((i+j)%2)pt([[2.15-i*.1,-.7+j*.1],[2.15-i*.1,-.6+j*.1],[2.05-i*.1,-.6+j*.1],[2.05-i*.1,-.7+j*.1]]);
  if(v==5)for(let i=0;i<4;i++)pt([[2.1,-.45+i*.26],[2.1,-.38+i*.26],[1.1,-.2+i*.26],[.7,-.22+i*.26]]);
  if(v==6)for(const[c,k]of[[vc,1],['#ffd24a',.6]]){g.fillStyle=c;g.beginPath();g.moveTo(...T1(2.2,-.85));for(let i=0;i<8;i++){const x=-.85+i*.2125,l=(1.3-(i%2)*.35)*k;g.quadraticCurveTo(...T1(2.1-l*.5,x+.02),...T1(2.1-l,x+.1));g.quadraticCurveTo(...T1(2.1-l*.5,x+.12),...T1(2-.2*k,x+.2125))}g.lineTo(...T1(2.2,.85));g.closePath();g.fill()}
  if(v==7)for(const s of[-1,1]){pt([[2,s*.1],[1.5,s*.42],[.9,s*.3],[1.4,s*.3]]);pt([[1.8,s*.05],[1.2,s*.2],[.7,s*.1],[1.2,s*.1]])}
  if(v==3)pt([[2.2,-.9],[2.2,.9],[1.72,.9],[1.5,0],[1.72,-.9]]);
  g.strokeStyle='#000a';g.lineWidth=2.6;const h0=C.cab[3]+.03,tr0=C.cab[0]-.04;g.beginPath();g.moveTo(...T1(h0,-.7));g.lineTo(...T1(1.98,-.6));g.lineTo(...T1(2.03,0));g.lineTo(...T1(1.98,.6));g.lineTo(...T1(h0,.7));if(!C.caja&&tr0>-1.9){g.moveTo(...T1(tr0,-.62));g.lineTo(...T1(-2.03,-.62));g.moveTo(...T1(tr0,.62));g.lineTo(...T1(-2.03,.62))}g.stroke();g.restore();
  g.fillStyle=col;g.fillRect(0,1008,16,16)})}

const CARBT=(()=>{const t=tex(cv(64,64,g=>{g.fillStyle='#15181a';g.fillRect(0,0,64,64);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#23282b':'#0e1011';g.fillRect(i*8,j*8,8,8);g.fillStyle='#ffffff0d';(i+j)%2?g.fillRect(i*8,j*8,8,3):g.fillRect(i*8,j*8,3,8)}}),true);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const fija=g=>{g.userData.fija=1;return g};
const GOMA=fija(new T.LatheGeometry([[.225,-.115],[.3,-.122],[.326,-.1],[.333,-.06],[.333,.06],[.326,.1],[.3,.122],[.225,.115]].map(([r,y])=>new T.Vector2(r,y)),24).rotateZ(-Math.PI/2)),
  TINA=fija((()=>{const g=new Geo,K=14;for(let i=0;i<K;i++){const a=-.12+i/K*(Math.PI+.24),b=-.12+(i+1)/K*(Math.PI+.24),A=[Math.sin(a)*.385,Math.cos(a)*.385],B=[Math.sin(b)*.385,Math.cos(b)*.385];g.quad([-.15,A[0],A[1]],[.15,A[0],A[1]],[.15,B[0],B[1]],[-.15,B[0],B[1]])}const m=g.mesh(MAT.liso).geometry;m.computeVertexNormals();return m})());
// llantas: cada una es un disco hundido más sus rayos, dibujados para el lado de afuera (x positivo)
function llanta(q,s,M){const g=new T.Group,met=M.met[q]||M.met[0],put=(geo,m,x=0)=>{const k=new T.Mesh(geo,m);k.position.x=x;g.add(k);return k},R=(p,m)=>put(new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),22).rotateZ(-Math.PI/2),m);
  const hondo=[.02,.05,.045,.085,.05,.055,.1][q];R([[.228,.118],[.236,.112],[.216,.1],[.208,.118-hondo]],q==3||q==6?M.cromo:met);R([[0,.0],[.21,-.02]],M.neg);
  const rayo=(a,w0,w1,x0,x1,gr=.02,gi=0)=>{const P=[[.03,-w0,x0],[.03,w0,x0],[.216,w1,x1],[.216,-w1,x1]],c=Math.cos(a),n=Math.sin(a),v=(r,t,x)=>[x,r*c-t*n,r*n+t*c],F=P.map(p=>v(...p)),B=P.map(p=>v(p[0],p[1]*1.15,p[2]-gr-(p[1]>0?gi:0)));put((()=>{const e=new Geo;e.quad(F[0],F[1],F[2],F[3]);e.quad(F[0],B[0],B[3],F[3]);e.quad(F[1],B[1],B[2],F[2]);const m=e.mesh(met);m.geometry.computeVertexNormals();return m.geometry})(),met)},x1=.118-hondo*.45;
  if(q==0){R([[.0,.075],[.09,.085],[.2,.06],[.212,.09]],met);for(let i=0;i<8;i++){const a=i/8*TAU,h=put(new T.CylinderGeometry(.021,.021,.012,8).rotateZ(Math.PI/2),M.neg,.079);h.position.y=Math.cos(a)*.15;h.position.z=Math.sin(a)*.15}}
  if(q==1)for(let i=0;i<5;i++)rayo(i/5*TAU,.036,.03,.075,x1);
  if(q==2)for(let i=0;i<12;i++)rayo(i/12*TAU,.011,.013,.07,x1);
  if(q==3)for(let i=0;i<6;i++)rayo(i/6*TAU,.03,.036,.045,x1);
  if(q==4)for(let i=0;i<5;i++)for(const d of[-.17,.17])rayo(i/5*TAU+d,.014,.013,.08,x1);
  if(q==5)for(let i=0;i<9;i++)rayo(i/9*TAU,.03,.052,.08,x1,.03,.04);
  if(q==6)for(let i=0;i<5;i++)rayo(i/5*TAU,.04,.022,.03,.05);
  put(new T.CylinderGeometry(.034,.042,.02,10).rotateZ(-Math.PI/2),q==0?M.neg:M.cromo,[.09,.085,.08,.055,.09,.09,.045][q]);if(s<0)g.rotation.y=Math.PI;return g}

function makeCar(k,color,neonC,tu={},chica=false){const C=CARS[k],Q=i=>tu[i]||0,g=new T.Group,b=new T.Group,L=C.len;g.rotation.order='YXZ';g.add(b);
  const pi=Q('pi'),hoja=new T.CanvasTexture(pintura(C,color,tu,chica));hoja.anisotropy=4;
  const paint=laca({color:0xffffff,map:hoja,reflectivity:[.2,.26,.04,.24,.82][pi],shininess:[90,40,12,70,140][pi],specular:[0xffffff,0xbfc8cc,0x222222,0xe8d8ff,0xffffff][pi]},[.85,.9,.12,.92,1][pi],pi==3?1:0),
    glass=laca({color:0x07090b,reflectivity:.14,shininess:140,specular:0xffffff},.55),blk=lam(0x101213),gris=lam(0x2a2e31),carb=laca({color:0xffffff,map:CARBT,reflectivity:.12,shininess:110,specular:0xffffff},.8),cromo=laca({color:0xc4ccd0,reflectivity:.6,shininess:140,specular:0xffffff},.95),malla=lam(0x050607,0x000000);
  const add=(m,liso)=>{if(liso)m.userData.liso=1;b.add(m);return m},bx=(w,h,d,m,x,y,z)=>add(caja(w,h,d,m,x,y,z,b),m==paint);
  const F=[0,1,2,3,4].map(i=>i?curva(C.S,i):null),RW=[1.32,-1.3],ancho=Q('ki')==2?.075:0,AR=.4,AY=.33;
  const S=[];for(let i=0;i<=54;i++){const t=i/54;S.push(lerp(-2.1,2.1,t))}
  // pega secciones justo en los bordes de los pasarruedas para que el arco salga redondo
  for(const z of RW)for(let i=0;i<=12;i++)S.push(z+Math.cos(i/12*Math.PI)*(AR-.001)/L);for(const e of[-2.1,2.1])S.push(e*.985,e*.995);S.sort((a,c)=>a-c);const Z=S.filter((z,i)=>!i||z-S[i-1]>.004);
  const arco=z=>{let y=0;for(const w of RW){const d=(z-w)*L;if(Math.abs(d)<AR)y=Math.max(y,AY+Math.sqrt(AR*AR-d*d))}return y},ens=z=>{let e=0;for(const w of RW){const d=Math.abs(z-w)*L;e=Math.max(e,1-smooth(AR*.9,AR*1.55,d))}return e*(.022+ancho)};
  const perfil=z=>{const yb=F[1](z),yt=F[2](z),a=arco(z),e=ens(z),w=F[3](z)+e,wt=F[4](z)+e*.35,y1=Math.max(yb,a),y2=Math.max(lerp(yb,yt,.42),a+.012),y3=Math.max(lerp(yb,yt,.74),a+.05);return[[w*.82,y1],[w*.965,y1],[w,y2],[w*.988,y3],[wt+.012,yt-.05],[wt*.95,yt-.006],[wt*.52,yt+.02],[0,yt+.03]]};
  const P=Z.map(perfil),fr=2.35;
  for(const s of[1,-1]){const uvL=v=>[(s>0?fr-v[2]:v[2]+fr)*PXM/1024,1-((s>0?256:512)-v[1]*PXM)/1024],uvT=v=>[(v[2]+fr)*PXM/1024,1-(768+v[0]*PXM)/1024];
    for(const[a,c,u]of[[0,1,0],[1,2,1],[2,4,1],[4,5,1],[5,7,2]])add(grilla(P.map((p,i)=>p.slice(a,c+1).map(([x,y])=>[x*s,y,Z[i]*L])),u==1?uvL:u==2?uvT:null,u?paint:blk,s<0))}
  // tapas de adelante y atrás
  for(const e of[0,P.length-1]){const p=P[e],G=new Geo,z=Z[e]*L,c=[0,(p[1][1]+p[7][1])/2,z];const R=[...p.slice(1),...p.slice(1,7).reverse().map(([x,y])=>[-x,y])];for(let i=0;i<R.length;i++){const q=R[i],r=R[(i+1)%R.length];G.quad(c,[q[0],q[1],z],[r[0],r[1],z],c)}const m=G.mesh(paint);m.geometry.computeVertexNormals();add(m,1)}
  bx(1.5,.06,3.9*L,blk,0,.24,0);
  // ---- cabina
  const[c0,c1,c2,c3]=C.cab,H=C.rf,wb=z=>F[4](z)-.035,wr=Math.min(.6,wb(0)-.14),yb=z=>F[2](z)+.004,arc=(x,n)=>1-(x*x)/(n*n);
  const techo=[];for(let i=0;i<=8;i++){const t=i/8,z=lerp(c1,c2,t),r=[];for(let j=-4;j<=4;j++){const x=j/4*wr;r.push([x,H-.035+.045*arc(x,wr)+.018*Math.sin(t*Math.PI),z*L])}techo.push(r)}const uvT=v=>[(v[2]+fr)*PXM/1024,1-(768+v[0]*PXM)/1024];add(grilla(techo,uvT,paint,true));
  const vidrio=(z0,z1,m,k0,k1,o)=>{const R=[];for(let i=0;i<=5;i++){const t=lerp(k0,k1,i/5),z=lerp(z0,z1,t),y=lerp(yb(z0),H-.035,t),w=lerp(wb(z0),wr,t)*(o?.9:1),r=[];for(let j=-4;j<=4;j++){const x=j/4*w,c=arc(x,w);r.push([x,y+.045*c*t+(o?.008:0),(z+Math.sign(z0-z1)*.07*c*(1-t*.6))*L+(o?Math.sign(z0-z1)*.006:0)])}R.push(r)}add(grilla(R,null,m,z0>z1),m==paint)};
  vidrio(c3,c2,paint,0,1,0);vidrio(c3,c2,glass,.05,.95,1);vidrio(c0,c1,paint,0,1,0);vidrio(c0,c1,glass,C.caja?.2:.07,.93,1);
  for(const s of[1,-1]){const pto=(t,v,o)=>{const z=lerp(lerp(c0,c3,t),lerp(c1,c2,t),v),zb=lerp(c0,c3,t);return[s*(lerp(wb(zb),wr,v)+o+.03*Math.sin(v*Math.PI)*.5),lerp(yb(zb),H-.035,v),z*L]},pan=(a,c,d,e,m,o)=>{const R=[];for(let i=0;i<=6;i++)R.push([0,.25,.5,.75,1].map(v=>pto(lerp(a,c,i/6),lerp(d,e,v),o)));add(grilla(R,null,m,s<0),m==paint)};
    pan(0,1,0,1,paint,0);const tb=C.caja?0:.44;if(C.caja)pan(.1,.9,.08,.9,glass,.007);else{pan(tb+.025,.92,.08,.9,glass,.007);pan(C.f=='fino'?.2:.1,tb-.015,.08,.9,glass,.007)}
    // manija, espejo, junta inferior
    bx(.018,.03,.15,k>2?paint:blk,s*(F[3](lerp(c0,c3,tb))+.004),F[2](0)-.17,(lerp(c0,c3,tb)+.14)*L);const zr=lerp(c3,c2,.16);bx(.1,.03,.05,blk,s*(wb(c3)+.05),yb(c3)+.07,zr*L);const es=bx(.09,.11,.15,paint,s*(wb(c3)+.15),yb(c3)+.12,zr*L);bx(.075,.085,.012,cromo,s*(wb(c3)+.15),yb(c3)+.12,zr*L-.078)}
  // ---- trompa
  const zf=2.1*L,yf=C.S[C.S.length-1],wf=yf[3],tf=yf[2],pf=yf[1],fa=Q('fa'),luz=new T.MeshBasicMaterial({color:[0xfff0cf,0xe6f5ff,0xf4faff,0xcfe4ee][fa]}),oro=new T.MeshBasicMaterial({color:0xff9a2e}),opt=laca({color:fa==3?0x0a0c0d:0x8f9aa0,reflectivity:.35,shininess:140,specular:0xffffff},.9);
  const cil=(r,d,m,x,y,z,n=14,r2=r)=>add(new T.Mesh(new T.CylinderGeometry(r,r2,d,n).rotateX(Math.PI/2),m)).position.set(x,y,z);
  for(const s of[-1,1]){const y=tf-.105,x=s*(wf-.2);if(C.f=='doble'){bx(.4,.16,.03,blk,x,y,zf+.005);for(const d of[-.09,.09]){cil(.068,.03,opt,x+d,y,zf+.02);cil(fa==3?.02:.05,.034,luz,x+d,y,zf+.024)}}
    else{const w=C.f=='fino'?.36:.38,h=C.f=='fino'?.09:.13,m=bx(w,h,.05,opt,x,y,zf);m.rotation.z=s*(C.f=='fino'?.16:.03);if(fa==3)bx(w*.8,.018,.054,luz,x,y-.02,zf+.004).rotation.z=s*.1;else if(fa==2)for(const d of[-.085,.085]){const a=add(new T.Mesh(new T.TorusGeometry(h*.42,.009,6,18),luz));a.position.set(x+d,y,zf+.03);cil(h*.24,.02,luz,x+d,y,zf+.026)}else{bx(w*.52,h*.72,.054,luz,x-s*.04,y,zf+.003).rotation.z=m.rotation.z;}bx(.06,h*.8,.052,oro,s*(wf-.035),y,zf-.006)}}
  const pd=Q('pd'),yg=(pf+tf)/2-.03,alto=tf-.2-pf;
  if(!pd){bx(wf*1.72,.035,.05,blk,0,yg,zf+.012);bx(.62,.06,.02,blk,0,tf-.1,zf+.004);bx(.9,Math.max(.07,alto*.42),.02,malla,0,pf+alto*.25,zf+.004)}
  else{const w=[0,1,1.18,1.34][pd]*wf/.76,h=alto*[0,.62,.86,.98][pd];bx(w,h,.03,malla,0,pf+h/2+.015,zf+.004);for(let i=1;i<4;i++)bx(w*.96,.008,.034,gris,0,pf+h*i/4+.015,zf+.006);if(pd>1){bx(w*.7,h*.5,.03,cromo,0,pf+h*.42,zf-.006+.012);for(let i=0;i<7;i++)bx(.012,h*.5,.036,blk,(i-3)*w*.1,pf+h*.42,zf+.008)}
    const m=pd==3?carb:pd==2?blk:paint,l=[0,.09,.13,.18][pd];bx(wf*2.02,.028,l+.16,m,0,pf-.035,zf+l/2-.08);for(const s of[-1,1]){bx(.022,.07+pd*.012,l+.06,m,s*wf*1.0,pf-.005,zf+l/2-.09);if(pd==1)cil(.05,.03,luz,s*(wf-.13),pf+.09,zf+.012);if(pd>1){bx(.2,.018,.12,m,s*(wf+.02),pf+.12,zf-.12).rotation.z=s*-.25;if(pd==3)bx(.2,.018,.12,m,s*(wf+.03),pf+.22,zf-.15).rotation.z=s*-.25}if(pd==3)for(const d of[.24,.38])bx(.016,h*.9,.05,carb,s*w*d,pf+h/2,zf+.014)}}
  bx(.3,.075,.012,new T.MeshBasicMaterial({color:0xb9bdb6}),0,pd?pf+alto*.82:yg-.075,zf+.03);
  // ---- mecánica a la vista: radiador del turbo, tomas y picos de purga
  const mo=Q('mo'),nx=Q('ni');if(mo>1&&pd<2){bx(wf*1.25,Math.max(.09,alto*.5),.03,cromo,0,pf+alto*.27,zf+.012);for(let i=0;i<9;i++)bx(.012,Math.max(.09,alto*.5),.036,blk,(i-4)*wf*.14,pf+alto*.27,zf+.013)}
  if(mo)for(const s of mo>2?[-1,1]:[1]){const z=1.5;bx(.17,.035,.24,blk,s*.42,F[2](z)+.018,z*L)}
  if(nx)for(const s of nx>1?[-1,1]:[1]){const z=c3+.16,m=add(new T.Mesh(new T.CylinderGeometry(.012,.012,.09,8),cromo));m.position.set(s*.5,F[2](z)+.045,z*L)}
  if(C.caja)for(let i=0;i<nx;i++){const m=add(new T.Mesh(new T.CylinderGeometry(.09,.09,.62,12).rotateZ(Math.PI/2),laca({color:0x1c63d6,reflectivity:.25,shininess:100,specular:0xffffff},.8)));m.position.set(0,1.13,(-.8-.24*i)*L)}
  // ---- cola
  const zt=-2.1*L,ra=C.S[0],wt=ra[3],tt=ra[2],pt=ra[1],tl=Q('tl')||(C.ro?1:0),roja=new T.MeshBasicMaterial({color:0xff1a12}),base=new T.MeshBasicMaterial({color:0x5a0a08}),yl=tt-.15;
  if(tl==2){bx(wt*1.84,.05,.03,blk,0,yl,zt-.004);bx(wt*1.76,.022,.034,roja,0,yl,zt-.008)}
  for(const s of[-1,1]){if(tl==1){bx(.42,.17,.02,blk,s*(wt-.26),yl,zt-.004);for(const d of[-.1,.1]){cil(.076,.03,base,s*(wt-.26)+d,yl,zt-.012);const a=add(new T.Mesh(new T.TorusGeometry(.055,.015,6,16),roja));a.position.set(s*(wt-.26)+d,yl,zt-.028)}}else if(!tl){bx(.38,.15,.03,base,s*(wt-.22),yl,zt-.006);bx(.24,.1,.034,roja,s*(wt-.17),yl+.012,zt-.009);bx(.09,.1,.034,oro,s*(wt-.36),yl+.012,zt-.009)}}
  bx(.4,.12,.014,new T.MeshBasicMaterial({color:0xc9cdc4}),0,yl-(tl==2?.13:.01),zt-.012);
  const pb=Q('pt'),yp=pt+.02;if(!pb)bx(wt*1.8,.04,.05,blk,0,(pt+yl)/2-.02,zt-.012);else{bx(wt*1.9,.13,.1,pb==2?carb:paint,0,yp,zt-.03);for(const s of[-1,1])bx(.16,.05,.02,malla,s*(wt-.18),yp+.13,zt-.006);if(pb==2)for(let i=0;i<6;i++)bx(.014,.13,.3,carb,(i-2.5)*.16,yp-.05,zt+.06)}
  const es=Q('es'),tit=es==3?laca({color:0x6f8fd6,reflectivity:.4,shininess:120,specular:0xffd0ff},.9):cromo;for(const[x,r]of[[[.48,.032]],[[.48,.058]],[[-.46,.05],[.46,.05]],[[-.52,.046],[-.4,.046],[.4,.046],[.52,.046]]][es]){cil(r,.2,tit,x,yp-.04,zt-.05,14,r*.92);cil(r*.78,.012,malla,x,yp-.04,zt-.152)}
  // ---- costados
  if(Q('ki')){for(const s of[-1,1]){bx(.07,.1,1.72*L,Q('ki')==2?carb:paint,s*(.88+ancho*.4),.215,0);bx(.12,.018,1.72*L,blk,s*(.91+ancho*.5),.165,0);if(Q('ki')==2)for(const z of RW)for(let i=1;i<7;i++){const a=i/7*Math.PI,m=add(new T.Mesh(new T.CylinderGeometry(.009,.009,.012,6).rotateZ(Math.PI/2),gris));m.position.set(s*(F[3](z)+.024+ancho),AY+Math.sin(a)*(AR+.035),z*L+Math.cos(a)*(AR+.035))}}}
  // ---- capó
  const at=(z,k)=>F[k](z),hoja2=(x0,x1,z0,z1,m,up)=>{const R=[];for(let i=0;i<=14;i++){const z=lerp(z0,z1,i/14),w=F[4](z)*.95;R.push([0,.25,.5,.75,1].map(t=>{const x=lerp(x0,x1,t);return[x,F[2](z)+.03-.036*Math.min(1,(x/w)**2)+up,z*L]}))}add(grilla(R,v=>[v[0]*5,v[2]*5],m,true))},ca=Q('ca'),hz=c3+.09;
  if(ca>1)hoja2(-.6,.6,hz,1.97,carb,.007);if(ca==1||ca==3){const y=at(1.32,2),m=ca==3?carb:paint;bx(.54,.09,.46,m,0,y+.06,1.28*L).rotation.x=.12;bx(.46,.05,.03,malla,0,y+.065,1.28*L+.235)}
  if(ca==4)for(const s of[-1,1])for(let i=0;i<4;i++){const z=1.72-i*.13;bx(.26,.014,.07,blk,s*.27,at(z,2)+.045,z*L).rotation.x=-.35}
  // ---- alerón
  const sp=Q('al'),dk=at(-1.95,2)+.02,alto5=H>1.35&&c0<-1.9;if(sp==1){if(alto5)bx(1.16,.04,.24,paint,0,H+.02,(c1-.08)*L).rotation.x=.12;else bx(wt*1.86,.035,.24,paint,0,dk+.05,-2.02*L).rotation.x=.4}
  if(sp>1){const h=sp==4?Math.max(H+.1,dk+.52):alto5?H+.13:dk+(sp==3?.4:.27),za=alto5&&sp<4?(c1-.12)*L:-1.96*L,yb2=alto5&&sp<4?H-.02:dk-.02,m=sp==4?carb:paint;const ala=(w,y,z,c,inc,mm)=>{const R=[];for(let i=0;i<=6;i++){const t=i/6,q=(t-.5)*c;R.push([-w/2,-w/4,0,w/4,w/2].map(x=>[x,y+Math.sin(t*Math.PI)*.022-q*inc,z+q]))}add(grilla(R,v=>[v[0]*5,v[2]*5],mm,true),mm==paint);bx(w,.012,c*.96,mm==paint?blk:mm,0,y-.008,z).rotation.x=inc};
    const w=sp==4?1.74:1.6;ala(w,h,za,sp==4?.36:.3,.16,m);if(sp==3)ala(w*.96,h-.17,za-.02,.22,.1,blk);if(sp==4)ala(w,h+.07,za-.22,.13,.45,carb);for(const s of[-1,1]){bx(sp==4?.022:.05,h-yb2,sp==4?.13:.17,sp==4?blk:paint,s*(sp==4?.4:.52),(h+yb2)/2,za+.02);bx(.022,sp==4?.24:.15,sp==4?.5:.34,m,s*w/2,h+(sp==4?.02:-.02),za-(sp==4?.06:0))}}
  if(C.caja){bx(1.5,.02,1.52*L,blk,0,1.045,-1.27*L);for(const s of[-1,1])bx(.05,.06,1.58*L,paint,s*.77,1.065,-1.27*L);bx(1.54,.06,.05,paint,0,1.065,-2.05*L);for(const s of[-1,1]){const t=add(new T.Mesh(new T.CylinderGeometry(.028,.028,.36,8),cromo));t.position.set(s*.52,1.24,-.6*L)}const t=add(new T.Mesh(new T.CylinderGeometry(.028,.028,1.08,8).rotateZ(Math.PI/2),cromo));t.position.set(0,1.42,-.6*L)}
  // ---- ruedas
  const M={neg:blk,cromo,met:[lam(0x7d8486,0x15181a),laca({color:0xc9d0d3,reflectivity:.25,shininess:110,specular:0xffffff},.8),laca({color:0xaab2b6,reflectivity:.25,shininess:110,specular:0xffffff},.8),laca({color:0xd39a24,reflectivity:.2,shininess:110,specular:0xffe9b0},.75),laca({color:0x25292c,reflectivity:.2,shininess:110,specular:0xffffff},.8),laca({color:0xe9eef0,reflectivity:.15,shininess:90,specular:0xffffff},.7),cromo]},goma=lam(0x0b0c0d),disco=lam(0x6d7476,0x101213),pinza=lam([0x3a3f42,0xd8b11e,0xe33b1e,0x8b5bff][Q('fr')],[0,0x2a2204,0x2e0a04,0x160c2e][Q('fr')]);
  const wh=[];for(const z of RW)for(const s of[-1,1]){const w=new T.Group,xw=F[3](z)+.012+ancho-.125,spin=new T.Group;{const gm=new T.Mesh(GOMA,goma);gm.scale.x=1+Q('go')*.07;spin.add(gm,llanta(Q('ll'),s,M));if(Q('go')){const r=new T.Mesh(new T.TorusGeometry(.277,[0,.005,.008,.011][Q('go')],5,30).rotateY(Math.PI/2),new T.MeshBasicMaterial({color:[0,0xb9bdb6,0xe2ae1e,0xd8291a][Q('go')]}));r.position.x=s*(.119+Q('go')*.0085);spin.add(r)}}if(Q('fr')||Q('ll')){const d=new T.Mesh(new T.CylinderGeometry(.15+Q('fr')*.014,.15+Q('fr')*.014,.02,20).rotateZ(Math.PI/2),disco);d.position.x=s*.03;spin.add(d)}fundir(spin);w.add(spin);const pz=caja(.05,.15+Q('fr')*.012,.09,Q('fr')?new T.MeshBasicMaterial({color:[0,0xa3170e,0xc79212,0x1f7fd0][Q('fr')]}):pinza,s*.045,.03,.15,w);w.position.set(s*xw,AY,z*L);w.userData.spin=spin;g.add(w);wh.push(w);const ar=new T.Mesh(TINA,blk);ar.position.set(s*(xw-.06),AY+.02,z*L);b.add(ar);const fo=new T.Mesh(new T.CircleGeometry(.385,18,-.12,Math.PI+.24).rotateY(s*Math.PI/2),blk);fo.position.set(s*(xw-.2),AY+.02,z*L);b.add(fo)}
  fundir(b);
  const adm=(m,c,o)=>new T.MeshBasicMaterial({map:m,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false});
  const nm=adm(SUAVE,neonC,1),n=new T.Mesh(new T.PlaneGeometry(4.8,7.4).rotateX(-Math.PI/2),nm);n.position.y=.06;n.renderOrder=5;g.add(n);const n2=n.clone();n2.scale.set(.6,1,.75);n2.position.y=.07;g.add(n2);
  const bm=new T.Mesh(new T.PlaneGeometry(11,24).rotateX(-Math.PI/2),adm(beamT,[0xffe8bd,0xcfe6ff,0xdcefff,0xbfd8ea][fa],.55));bm.position.set(0,.09,14);bm.renderOrder=5;g.add(bm);
  const hal=[-1,1].map(s=>{const h=new T.Sprite(new T.SpriteMaterial({map:SUAVE,color:[0xffe2ac,0xbfe0ff,0xcfeaff,0x9fc4da][fa],blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:fa==3?.25:.5}));h.scale.set(1,.8,1);h.position.set(s*(wf-.2),tf-.1,zf+.12);g.add(h);return h});
  const br=new T.Sprite(new T.SpriteMaterial({map:SUAVE,color:0xff2010,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));br.scale.set(3,1.5,1);br.position.set(0,.7,-2.3*L);g.add(br);
  const fl=[-1,1].map(s=>{const f=new T.Sprite(new T.SpriteMaterial({map:SUAVE,color:0x4fc8ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));f.position.set(s*(es>1?.46:.48),.27,-2.6*L);f.visible=false;g.add(f);return f});
  sc.add(g);return{tu,g,b,wh,br,fl,nm,bm,hal,paint,hoja,low:[0,.045,.085][Q('su')],C:afinado(C,tu)}}
// lo que cambian las piezas de rendimiento
function afinado(C,tu={}){const Q=i=>tu[i]||0;return{...C,top:C.top+Q('mo')*2.3+Q('cj')*.7,acc:C.acc+Q('mo')*1.1+Q('cj')*.5,turn:C.turn+Q('go')*.035+Q('su')*.012,grip:1+Q('go')*.09,cap:1+Q('ni')*.4,fre:(C.fre||1)+Q('fr')*.09}}
const potencia=(k,tu)=>{const c=afinado(CARS[k],tu);return Math.round((c.top-54)*13+(c.acc-14)*28+(c.turn-.9)*330+(c.grip-1)*420+(c.cap-1)*70+(c.fre-1)*260+100)};
const estilo=tu=>Object.keys(PARTS).filter(k=>PARTS[k].g).reduce((s,k)=>s+(tu[k]?.35+.65*tu[k]/(PARTS[k].o.length-1):0),0)/11*10;
const beamT=tex(cv(128,256,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=(h-y)/h,s=.1+d*.36,u=Math.abs(x/w-.5)/s,a=Math.max(0,1-u*u)*Math.pow(1-d,1.3)*Math.min(1,d*8),i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=a*255}g.putImageData(im,0,0)}));
function quitar(c){c.g.parent&&c.g.parent.remove(c.g);c.g.traverse(o=>{if(o.isMesh&&!o.geometry.userData.fija)o.geometry.dispose()});c.hoja.dispose()}

/* ---------- TRÁNSITO ---------- */
const TT={auto:{l:4.2,w:1.7},chata:{l:4.6,w:1.8},taxi:{l:4.3,w:1.7},bondi:{l:11.5,w:2.5},furgon:{l:5.4,w:2}},TCOL=[[.5,.5,.5],[.28,.05,.05],[.09,.14,.26],[.62,.62,.6],[.1,.1,.11],[.32,.3,.2],[.08,.2,.14]],BCOL=[[[.8,.55,.03],[.8,.55,.03]],[[.8,.55,.03],[.8,.55,.03]],[[.5,.07,.06],[.62,.62,.6]],[[.8,.55,.03],[.8,.55,.03]]],TGEO={};
function armarTransito(tipo,ci){const key=tipo+ci;if(!TGEO[key]){const G=new Geo,L=new Geo,d=TT[tipo],l=d.l,w=d.w,n=[.025,.03,.035];if(tipo=='bondi'){const[c,f]=BCOL[ci%4];G.box(0,0,.35,w,1,l,0,c);G.box(0,0,1.35,w-.02,1.05,l-.1,0,n);G.box(0,0,2.4,w,.55,l,0,f);G.box(0,0,1.02,w+.03,.09,l-.3,0,[.8,.8,.78]);G.box(0,0,.3,w+.04,.14,l-.1,0,[.1,.1,.11]);G.box(0,-l*.1,2.95,w*.7,.22,2.4,0,f.map(v=>v*.8));for(const e of[-1,1]){L.quad([-w*.42,1.25,e*(l/2+.02)],[w*.42,1.25,e*(l/2+.02)],[w*.42,2.4,e*(l/2+.02)],[-w*.42,2.4,e*(l/2+.02)],null,[.035,.045,.055],[.09,.11,.13]);for(const s of[-1,1]){G.box(s*(w/2+.16),e>0?l/2-.1:-l/2+.1,e>0?1.7:.01,e>0?.14:.01,e>0?.42:.01,.2,0,[.04,.04,.045])}}for(const s of[-1,1])for(let k=0;k<3;k++)L.quad([s*(w/2-.2)-.09,.95+k*.24,-l/2-.03],[s*(w/2-.2)+.09,.95+k*.24,-l/2-.03],[s*(w/2-.2)+.09,1.13+k*.24,-l/2-.03],[s*(w/2-.2)-.09,1.13+k*.24,-l/2-.03],null,k==1?[1,.45,.05]:[.9,.06,.04]);L.quad([w/2-.1,2.45,l/2+.02],[-w/2+.1,2.45,l/2+.02],[-w/2+.1,2.8,l/2+.02],[w/2-.1,2.8,l/2+.02],null,[1,.62,.15]);for(const s of[-1,1])for(let i=0;i<7;i++){const z=-l/2+1+i*1.4,x=s*(w/2+.012);L.quad([x,1.45,z],[x,1.45,z+1.1],[x,2.3,z+1.1],[x,2.3,z],null,[.62,.58,.42])}}
    else{const c=tipo=='taxi'?[.04,.04,.045]:TCOL[ci%TCOL.length],k=tipo=='furgon'?3:tipo=='chata'?2:tipo=='taxi'||ci%3?0:1;autoBajo(L,0,0,0,0,k,c,w);if(tipo=='taxi')G.box(0,-.16,1.41,w*.78,.03,1.15,0,[.6,.45,.04]);if(tipo=='taxi')L.quad([.3,1.42,-.1],[-.3,1.42,-.1],[-.3,1.6,-.1],[.3,1.6,-.1],null,[1,.9,.4])}
    if(tipo=='bondi')for(const z of[l*.31,-l*.31])for(const s of[-1,1]){const K=10,P=(i,r,x)=>[x,.46+Math.cos(i/K*TAU)*r,z+Math.sin(i/K*TAU)*r];for(let i=0;i<K;i++){const x=s*(w/2+.03);L.quad([x,.46,z],P(i,.46,x),P(i+1,.46,x),P(i+1,.46,x),null,[.018,.018,.02]);L.quad([x+s*.01,.46,z],P(i,.27,x+s*.01),P(i+1,.27,x+s*.01),P(i+1,.27,x+s*.01),null,[.3,.31,.32])}}
    for(const s of[-1,1]){L.quad([s*w*.32+.18,.6,l/2+.02],[s*w*.32-.18,.6,l/2+.02],[s*w*.32-.18,.76,l/2+.02],[s*w*.32+.18,.76,l/2+.02],null,[1,.97,.85]);L.quad([s*w*.36-.16,.62,-l/2-.02],[s*w*.36+.16,.62,-l/2-.02],[s*w*.36+.16,.82,-l/2-.02],[s*w*.36-.16,.82,-l/2-.02],null,[1,.08,.05])}
    const a=G.mesh(MAT.prop),b=L.mesh(MAT.liso);a.geometry.computeVertexNormals();for(const m of[a,b])m.geometry.deleteAttribute('hy');TGEO[key]=[a.geometry,b.geometry]}
  const g=new T.Group;g.rotation.order='YXZ';g.add(new T.Mesh(TGEO[key][0],MAT.prop),new T.Mesh(TGEO[key][1],MAT.liso));
  const h=new T.Mesh(HAZ,HAZM);h.position.set(0,.09,TT[tipo].l/2+8);h.renderOrder=5;g.add(h);sc.add(g);return{g,tipo,...TT[tipo]}}
const HAZ=new T.PlaneGeometry(6,15).rotateX(-Math.PI/2),HAZM=new T.MeshBasicMaterial({map:beamT,color:0xffe9c0,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false});
const tipoAzar=()=>{const r=Math.random();return r<.2?'bondi':r<.34?'taxi':r<.46?'chata':r<.56?'furgon':'auto'};
