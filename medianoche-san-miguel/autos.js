/* SMU (San Miguel Underground) · autos: carrocerías inventadas, piezas de tuneo y tránsito. */
const lam=(c,e=0)=>new T.MeshLambertMaterial({color:c,emissive:e});
const caja=(w,h,d,m,x,y,z,g)=>{const k=new T.Mesh(new T.BoxGeometry(w,h,d),m);k.position.set(x,y,z);g.add(k);return k};
// une todas las mallas de un grupo que comparten material: menos llamadas de dibujo
function fundir(g){const by=new Map();g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert();g.traverse(o=>{if(!o.isMesh)return;let q=by.get(o.material);q||by.set(o.material,q={p:[],n:[],u:[],m:o.material});const e=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();e.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));if(!e.attributes.normal)e.computeVertexNormals();const c=e.attributes.position.count,U=e.attributes.uv;for(const v of e.attributes.position.array)q.p.push(v);for(const v of e.attributes.normal.array)q.n.push(v);for(let i=0;i<c;i++)o.userData.liso||!U?q.u.push(.004,.004):q.u.push(U.getX(i),U.getY(i))});g.clear();by.forEach(q=>{const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(q.p,3));e.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));e.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));g.add(new T.Mesh(e,q.m))})}
// lo que refleja la carrocería: cielo de noche, tubos y luces de la calle
const env=(()=>{const lado=(l,seed)=>cv(128,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0a1418');q.addColorStop(.44,'#2c3f45');q.addColorStop(.495,'#6d7f80');q.addColorStop(.51,'#1a1712');q.addColorStop(1,'#050606');g.fillStyle=q;g.fillRect(0,0,w,h);let r=seed;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<9;i++){const x=R()*w,hh=14+R()*30;g.fillStyle='#0c1316';g.fillRect(x,64-hh,10+R()*16,hh);for(let j=0;j<5;j++){g.fillStyle=R()<.5?'#ffd79a':'#a8d6e8';g.fillRect(x+2+R()*10,64-hh+3+R()*(hh-8),2,3)}}l.forEach(([c,x,y,a,b])=>{g.shadowColor=c;g.shadowBlur=6;g.fillStyle=c;g.fillRect(x,y,a,b)})});
  const t=new T.CubeTexture([lado([['#fff1d0',14,36,22,7],['#fff',78,28,30,6]],7),lado([['#9fe4ff',24,34,42,5],['#ffd9a0',92,40,20,9]],99),cv(128,128,g=>{g.fillStyle='#0b1518';g.fillRect(0,0,128,128);g.shadowColor='#fff';g.shadowBlur=8;g.fillStyle='#fff4dc';g.fillRect(8,40,112,9);g.fillRect(8,84,112,9)}),cv(128,128,g=>{g.fillStyle='#070808';g.fillRect(0,0,128,128)}),lado([['#fff',40,30,46,6]],33),lado([['#ff9a4d',20,42,16,6],['#fff1d0',70,32,34,7]],512)]);t.needsUpdate=true;return t})();
// Laca de auto: color de base que se oscurece de costado, brillo metalizado con el reflejo borroso, y arriba una capa transparente
// que refleja nítido y mucho más de costado que de frente. fr: reflejo de costado; met: metalizado; esc: escamas que chispean.
const LUZ_CH={value:1},LACAS=new Set,laca=(o,fr=.92,perla=0,met=0,esc=0)=>{const m=new T.MeshPhongMaterial({envMap:typeof REV_!='undefined'&&REV_.act||env,combine:T.MixOperation,side:T.DoubleSide,...o});m.onBeforeCompile=s=>{s.uniforms.LZ_=LUZ_CH;s.fragmentShader='uniform float LZ_;\n'+s.fragmentShader.replace('#include <envmap_fragment>',`
#ifdef USE_ENVMAP
{vec3 V_=normalize(vViewPosition);float nv=min(1.,abs(dot(normal,V_)));vec3 wn=inverseTransformDirection(normal,viewMatrix),rv=reflect(normalize(vWorldPosition-cameraPosition),wn);vec3 q=vec3(flipEnvMap*rv.x,rv.yz);
 float F=mix(reflectivity,${fr.toFixed(2)},pow(1.-nv,4.2));vec3 e=textureCube(envMap,q).rgb;{float l_=max(e.r,max(e.g,e.b));e*=.45+2.9*l_*l_;}vec3 eb=textureCube(envMap,q,4.).rgb;
 outgoingLight*=LZ_*(.42+.58*nv)*(1.-.5*F);outgoingLight+=diffuseColor.rgb*eb*${(met*1.5).toFixed(2)}*(.5+.5*nv);
 ${esc?'{vec2 g_=vUv*1500.;float k_=fract(sin(dot(floor(g_),vec2(12.99,78.23)))*43758.55);float w_=1.-smoothstep(.35,1.1,fwidth(g_.x)+fwidth(g_.y));outgoingLight+=(diffuseColor.rgb*.7+.3)*step(.94,k_)*w_*(.06+eb*1.6);}':''}
 outgoingLight+=e*F;diffuseColor.a=min(1.,diffuseColor.a+F*max(e.r,max(e.g,e.b)));}
#endif`).replace('#include <lights_phong_fragment>',(perla?'{float pf=1.-min(1.,abs(dot(normalize(normal),normalize(vViewPosition))));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.brg*1.15+vec3(.05,.02,.12),smoothstep(.15,.85,pf)*.85);}':'')+'\n#include <lights_phong_fragment>')};m.customProgramCacheKey=()=>'laca'+fr+perla+met+esc;m.extensions={derivatives:true};LACAS.add(m);return m};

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
const PXM=1024/4.8;
function pintura(C,col,tu,chica){const N=chica?1024:2048,K=N/1024,L=C.len,A=-2.1*L,Q=i=>tu[i]||0,claro=['#e9ecea','#c9ced0','#f2c313'].includes(col),vc=VCOL[(tu.vc??(claro?1:0))%VCOL.length];return cv(N,N,g=>{g.scale(K,K);g.fillStyle=col;g.fillRect(0,0,1024,1024);
  const zx=(z,s)=>s>0?(2.4-z)*PXM:(z+2.4)*PXM; // z → x de la hoja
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
    const oc=g.createLinearGradient(0,Y(.5),0,Y(.18));oc.addColorStop(0,'#0000');oc.addColorStop(1,'#0008');g.fillStyle=oc;g.fillRect(0,y0-256,1024,256);g.strokeStyle='#000b';g.lineWidth=1.7;g.lineJoin='round';const cb=C.cab,za=cb[3]-.12,zb=C.caja?-.38:lerp(cb[0],cb[3],.44);g.beginPath();g.moveTo(X(za),Y(1.1));g.lineTo(X(za-.03),Y(.6));g.lineTo(X(za-.1),Y(.27));g.lineTo(X(zb+.02),Y(.27));g.lineTo(X(zb-.04),Y(.6));g.lineTo(X(zb),Y(1.1));if(!C.caja&&!C.ro&&C.f!='fino'){g.moveTo(X(zb-.05),Y(.27));g.lineTo(X(Math.max(-1,cb[0]+.55)),Y(.3));g.lineTo(X(-.92),Y(.72));g.lineTo(X(-1.02),Y(1.1))}g.moveTo(X(1.86),Y(.2));g.lineTo(X(1.82),Y(.8));g.moveTo(X(-1.86),Y(.2));g.lineTo(X(-1.84),Y(.9));g.stroke();g.strokeStyle='#ffffff30';g.lineWidth=1;g.stroke();if(s>0){g.strokeStyle='#0009';g.lineWidth=2;g.strokeRect(X(-1.55),Y(.82),.13*PXM,.12*PXM)}}
  // arriba
  const X=x=>768+x*PXM,Y=z=>zx(z*L,-1);g.save();g.beginPath();g.rect(0,512,1024,512);g.clip();const T1=(z,x)=>[Y(z),768+x*PXM];g.fillStyle=vc;const pt=P=>{g.beginPath();P.forEach(([z,x],i)=>g[i?'lineTo':'moveTo'](...T1(z,x)));g.closePath();g.fill()};
  if(v==1)for(const s of[-1,1]){pt([[2.2,s*.08],[2.2,s*.32],[-2.2,s*.32],[-2.2,s*.08]]);pt([[2.2,s*.36],[2.2,s*.39],[-2.2,s*.39],[-2.2,s*.36]])}
  if(v==4)for(let i=0;i<10;i++)for(let j=0;j<14;j++)if((i+j)%2)pt([[2.15-i*.1,-.7+j*.1],[2.15-i*.1,-.6+j*.1],[2.05-i*.1,-.6+j*.1],[2.05-i*.1,-.7+j*.1]]);
  if(v==5)for(let i=0;i<4;i++)pt([[2.1,-.45+i*.26],[2.1,-.38+i*.26],[1.1,-.2+i*.26],[.7,-.22+i*.26]]);
  if(v==6)for(const[c,k]of[[vc,1],['#ffd24a',.6]]){g.fillStyle=c;g.beginPath();g.moveTo(...T1(2.2,-.85));for(let i=0;i<8;i++){const x=-.85+i*.2125,l=(1.3-(i%2)*.35)*k;g.quadraticCurveTo(...T1(2.1-l*.5,x+.02),...T1(2.1-l,x+.1));g.quadraticCurveTo(...T1(2.1-l*.5,x+.12),...T1(2-.2*k,x+.2125))}g.lineTo(...T1(2.2,.85));g.closePath();g.fill()}
  if(v==7)for(const s of[-1,1]){pt([[2,s*.1],[1.5,s*.42],[.9,s*.3],[1.4,s*.3]]);pt([[1.8,s*.05],[1.2,s*.2],[.7,s*.1],[1.2,s*.1]])}
  if(v==3)pt([[2.2,-.9],[2.2,.9],[1.72,.9],[1.5,0],[1.72,-.9]]);
  g.strokeStyle='#000b';g.lineWidth=1.8;const h0=C.cab[3]+.03,tr0=C.cab[0]-.04;g.beginPath();g.moveTo(...T1(h0,-.7));g.lineTo(...T1(1.98,-.6));g.lineTo(...T1(2.03,0));g.lineTo(...T1(1.98,.6));g.lineTo(...T1(h0,.7));if(!C.caja&&tr0>-1.9){g.moveTo(...T1(tr0,-.62));g.lineTo(...T1(-2.03,-.62));g.moveTo(...T1(tr0,.62));g.lineTo(...T1(-2.03,.62))}g.stroke();g.restore();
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

// lo que cambian las piezas de rendimiento
function afinado(C,tu={}){const Q=i=>tu[i]||0;return{...C,top:C.top+Q('mo')*2.3+Q('cj')*.7,acc:C.acc+Q('mo')*1.1+Q('cj')*.5,turn:C.turn+Q('go')*.035+Q('su')*.012,grip:1+Q('go')*.09,cap:1+Q('ni')*.4,fre:(C.fre||1)+Q('fr')*.09}}
const potencia=(k,tu)=>{const c=afinado(CARS[k],tu);return Math.round((c.top-54)*13+(c.acc-14)*28+(c.turn-.9)*330+(c.grip-1)*420+(c.cap-1)*70+(c.fre-1)*260+100)};
const estilo=tu=>Object.keys(PARTS).filter(k=>PARTS[k].g).reduce((s,k)=>s+(tu[k]?.35+.65*tu[k]/(PARTS[k].o.length-1):0),0)/11*10;
const beamT=tex(cv(128,256,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=(h-y)/h,s=.1+d*.36,u=Math.abs(x/w-.5)/s,a=Math.max(0,1-u*u)*Math.pow(1-d,1.3)*Math.min(1,d*8),i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=a*255}g.putImageData(im,0,0)}));
function quitar(c){c.g.traverse(o=>{if(o.isMesh)LACAS.delete(o.material)});c.g.parent&&c.g.parent.remove(c.g);c.g.traverse(o=>{if(o.isMesh&&!o.geometry.userData.fija)o.geometry.dispose()});c.hoja.dispose()}

/* ---------- TRÁNSITO ---------- */
const TT={auto:{l:4.2,w:1.7},chata:{l:4.6,w:1.8},taxi:{l:4.3,w:1.7},bondi:{l:11.5,w:2.5},furgon:{l:5.4,w:2}},TCOL=[[.5,.5,.5],[.28,.05,.05],[.09,.14,.26],[.62,.62,.6],[.1,.1,.11],[.32,.3,.2],[.08,.2,.14]],TGEO={};
/* Colectivos: blancos con guardas azules y rojas, como los de la 182, y los amarillos que pasan por Perón. Sin marcas. */
const LINEAS=[{b:'#eceeee',g:['#1f4fa3','#c8242c'],n:'182',d:'SAN MIGUEL'},{b:'#eceeee',g:['#1f4fa3','#c8242c'],n:'182',d:'JOSÉ C. PAZ'},{b:'#e0a312',g:['#1a1c1f','#e9e6da'],n:'',d:'SAN MIGUEL X EST.'},{b:'#b3222a',g:['#ecebe6','#1d3f86'],n:'',d:'BELLA VISTA'}],BONDI={};
function colectivo(ci){const k=ci%LINEAS.length;if(BONDI[k])return BONDI[k];const Q=LINEAS[k],l=11.5,w=2.5;
  // hoja: arriba el costado, abajo frente y cola
  const pinta=(g,em)=>{g.fillStyle=em?'#000':Q.b;g.fillRect(0,0,1024,512);
    const lado=()=>{const Y0=0,YV=58,YF=158,H=256;if(!em){g.fillStyle=Q.g[0];g.beginPath();g.moveTo(0,H-66);g.lineTo(330,H-66);g.lineTo(470,YF+6);g.lineTo(560,YF+6);g.lineTo(400,H-34);g.lineTo(0,H-34);g.fill();g.fillStyle=Q.g[1];g.beginPath();g.moveTo(420,H-34);g.lineTo(590,YF+6);g.lineTo(640,YF+6);g.lineTo(500,H-34);g.fill();g.fillStyle='#0002';g.fillRect(0,Y0+44,1024,3);g.fillRect(0,YF+10,1024,2);for(const x of[150,430,690,860])g.fillRect(x,YF+10,2,86);g.fillStyle='#17191b';g.fillRect(0,H-26,1024,26);g.fillStyle='#101518';g.fillRect(16,YV-8,992,YF-YV+12);for(const z of[-.31,.31]){const x=512+z*1024;g.beginPath();g.arc(x,H-14,54,Math.PI,TAU);g.fill()}if(Q.n){g.fillStyle=Q.g[0];g.font='800 34px Arial,sans-serif';g.textBaseline='middle';g.fillText(Q.n,660,202)}}
      for(let i=0;i<7;i++){const x=24+i*141,W=132;const q=g.createLinearGradient(0,YV,0,YF);if(em){q.addColorStop(0,'#c9d6d0');q.addColorStop(.25,'#8d9a94');q.addColorStop(1,'#2f3634')}else{q.addColorStop(0,'#5b6664');q.addColorStop(1,'#1d2425')}g.fillStyle=q;g.fillRect(x,YV-2,W,YF-YV-4);g.fillStyle=em?'#fff':'#dfe8e4';g.fillRect(x,YV+4,W,5);g.fillStyle=em?'#0a0c0d':'#0c0f11';for(let j=0;j<3;j++){const a=x+10+j*42,hay=(i*7+j*5+k)%3;g.fillRect(a,YF-40,26,36);if(hay){g.beginPath();g.arc(a+13,YF-54,9,0,TAU);g.fill();g.fillRect(a+1,YF-46,24,20)}}g.fillRect(x,YV+30,W,3)}};
    lado();g.save();g.translate(0,256);
    const cara=(X,fr)=>{g.save();g.translate(X,0);if(!em){g.fillStyle=Q.b;g.fillRect(0,0,256,256);g.fillStyle=fr?Q.g[0]:Q.g[1];g.fillRect(0,186,256,14);g.fillStyle='#15181a';g.fillRect(0,226,256,30);g.fillStyle='#0d1113';g.fillRect(12,fr?8:14,232,fr?152:96);if(fr){const q=g.createLinearGradient(0,50,0,158);q.addColorStop(0,'#56625f');q.addColorStop(1,'#1a2022');g.fillStyle=q;g.fillRect(18,54,220,102);g.fillStyle='#0a0c0d';g.fillRect(126,54,4,102);g.fillRect(150,104,40,50);g.beginPath();g.arc(170,94,14,0,TAU);g.fill();g.strokeStyle='#050606';g.lineWidth=4;g.beginPath();g.moveTo(40,158);g.lineTo(108,96);g.moveTo(146,158);g.lineTo(214,96);g.stroke()}g.fillStyle='#22272a';g.fillRect(fr?84:70,204,fr?88:116,16);g.fillStyle='#f2f2ee';g.fillRect(104,228,48,17);g.fillStyle='#111';g.font='700 13px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('SMU '+(180+k),128,237);if(!fr){g.fillStyle='#262b2e';g.fillRect(40,122,176,52);g.fillStyle='#0008';for(let y=126;y<172;y+=7)g.fillRect(40,y,176,3)}}
      if(fr){g.fillStyle=em?'#000':'#07090a';g.fillRect(18,12,220,38);g.fillStyle='#ff9420';g.textAlign='center';g.textBaseline='middle';let f=30;const t=(Q.n?Q.n+' ':'')+Q.d;do g.font=`800 ${f--}px "Courier New",monospace`;while(g.measureText(t).width>208);g.fillText(t,128,32);g.fillStyle=em?'#ffffff':'#e9f0f2';for(const x of[20,190]){g.fillRect(x,202,46,18)}g.fillStyle='#ff9d2a';for(const x of[70,176])g.fillRect(x,203,10,16)}
      else{g.fillStyle='#ff9420';g.font='800 26px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';if(Q.n)g.fillText(Q.n,128,30);g.fillStyle=em?'#c4140e':'#b01410';for(const x of[14,216])g.fillRect(x,150,26,40);g.fillStyle=em?'#8a4a08':'#d98a1c';for(const x of[14,216])g.fillRect(x,194,26,16);g.fillStyle=em?'#333':'#ddd';for(const x of[14,216])g.fillRect(x,212,26,10)}g.restore()};cara(0,1);cara(256,0);g.restore();if(em){g.fillStyle='#000';g.fillRect(512,256,512,256)}else{g.fillStyle=Q.b;g.fillRect(512,256,512,256)}};
  const mapa=tex(cv(1024,512,g=>pinta(g,0))),luz=tex(cv(1024,512,g=>pinta(g,1)));
  // carrocería: sección redondeada estirada a lo largo, con las puntas apenas más angostas
  const S=[[1,.32],[1,.6],[1,2.55],[.985,2.8],[.93,2.98],[.8,3.08],[.4,3.12],[0,3.13]],Z=[-1,-.988,-.96,-.9,.9,.955,.985,1],ap=[.93,.972,.992,1,1,.992,.972,.92],P=[],U=[],I=[],LL=l/2;
  for(const sd of[1,-1])for(let i=0;i<Z.length;i++)for(let j=0;j<S.length;j++){const[u,y]=S[j],e=ap[i];P.push(u*w/2*e*sd,y>2.6?lerp(2.6,y,e**2.2):y,Z[i]*LL);U.push(sd>0?.5-Z[i]*.498:.5+Z[i]*.498,j>3?.998:.5+Math.min(.498,(y-.32)/2.8*.5))}
  const n=S.length,m=Z.length;for(let d=0;d<2;d++)for(let i=1;i<m;i++)for(let j=1;j<n;j++){const o=d*m*n,a=o+(i-1)*n+j-1,b=o+i*n+j-1;if(d)I.push(a,b,b+1,a,b+1,a+1);else I.push(a,b+1,b,a,a+1,b+1)}
  for(const fr of[1,0]){const i=fr?m-1:0,z=Z[i]*LL,e=ap[i],o=P.length/3,A=[];for(const sd of[1,-1])for(let j=0;j<n;j++){const q=(sd>0?0:m*n)+i*n+j;A.push([P[q*3],P[q*3+1]])}const izq=A.slice(n),der=A.slice(0,n);for(let j=0;j<n;j++)for(const v of[izq[j],der[j]]){P.push(v[0],v[1],z+(fr?.05:-.03)*(1-Math.abs(v[0])/(w/2)));const uu=.5+(fr?-1:1)*v[0]/w*.98;U.push((fr?0:.25)+.25*(fr?1-uu:uu)*1,Math.min(.498,(v[1]-.32)/2.82*.498))}for(let j=1;j<n;j++){const a=o+(j-1)*2;I.push(a,a+1,a+3,a,a+3,a+2)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
  const mat=laca({map:mapa,emissiveMap:luz,emissive:0xffffff,emissiveIntensity:.8,specular:0x444444,shininess:50,reflectivity:.05},.4);mat.color.setScalar(1.05);
  // ruedas, espejos y equipo de aire
  const X=new Geo,ng=[.03,.03,.033];for(const z of[l*.31,-l*.31])for(const s of[-1,1]){const K=16,V=(i,r,x)=>[x,.48+Math.cos(i/K*TAU)*r,z+Math.sin(i/K*TAU)*r],x=s*(w/2+.015);for(let i=0;i<K;i++){X.quad([x,.48,z],V(i,.48,x),V(i+1,.48,x),V(i+1,.48,x),null,[.022,.022,.025]);X.quad(V(i,.48,x),V(i+1,.48,x),V(i+1,.48,x-s*.35),V(i,.48,x-s*.35),null,[.03,.03,.032]);X.quad([x+s*.012,.48,z],V(i,.27,x+s*.012),V(i+1,.27,x+s*.012),V(i+1,.27,x+s*.012),null,i%2?[.42,.43,.44]:[.3,.31,.32]);X.quad([x+s*.03,.48,z],V(i,.1,x+s*.03),V(i+1,.1,x+s*.03),V(i+1,.1,x+s*.03),null,[.16,.17,.18])}}
  for(const s of[-1,1]){X.box(s*(w/2+.2),l/2+.05,2.42,.34,.06,.06,0,ng);X.box(s*(w/2+.33),l/2+.05,1.78,.16,.62,.12,0,ng)}X.box(0,-l*.12,3.1,w*.66,.24,2.6,0,[.55,.56,.56]);X.box(0,l*.2,3.1,w*.4,.1,1,0,[.4,.41,.41]);X.box(0,0,.18,w*.9,.2,l*.93,0,[.02,.02,.022]);
  const x=X.mesh(MAT.liso);x.geometry.deleteAttribute('hy');return BONDI[k]=[g,mat,x.geometry]}
let CHAPA_T=null;
function armarTransito(tipo,ci){const g=new T.Group;g.rotation.order='YXZ';const h=new T.Mesh(HAZ,HAZM);h.position.set(0,.09,TT[tipo].l/2+8);h.renderOrder=5;
  if(tipo=='bondi'){const[a,m,b]=colectivo(ci);g.add(new T.Mesh(a,m),new T.Mesh(b,MAT.liso),h);sc.add(g);return{g,tipo,...TT[tipo]}}
  const key=tipo+ci;if(!TGEO[key]){const G=new Geo,L=new Geo,N1=new Geo,d=TT[tipo],l=d.l,w=d.w,c=tipo=='taxi'?[.04,.04,.045]:TCOL[ci%TCOL.length],k=tipo=='furgon'?3:tipo=='chata'?2:tipo=='taxi'||ci%3?0:1;autoBajo(L,0,0,0,0,k,c,w);
    if(tipo=='taxi'){G.box(0,-.16,1.41,w*.78,.03,1.15,0,[.6,.45,.04]);N1.quad([.3,1.42,-.1],[-.3,1.42,-.1],[-.3,1.6,-.1],[.3,1.6,-.1],null,[1,.9,.4])}else G.box(0,0,.12,w*.8,.12,l*.8,0,[.02,.02,.022]);
    const z0=PERF[k].l;for(const s of[-1,1]){N1.quad([s*w*.32+.18,.6,z0+.06],[s*w*.32-.18,.6,z0+.06],[s*w*.32-.18,.76,z0+.06],[s*w*.32+.18,.76,z0+.06],null,[1,.97,.85]);N1.quad([s*w*.36-.16,.62,-z0-.06],[s*w*.36+.16,.62,-z0-.06],[s*w*.36+.16,.82,-z0-.06],[s*w*.36-.16,.82,-z0-.06],null,[1,.08,.05])}
    N1.quad([-.2,.42,-z0-.07],[.2,.42,-z0-.07],[.2,.55,-z0-.07],[-.2,.55,-z0-.07],null,[.8,.8,.76]);
    const a=G.mesh(MAT.prop),b=L.mesh(MAT.liso),e=N1.mesh(MAT.liso);a.geometry.computeVertexNormals();for(const m of[a,b,e])m.geometry.deleteAttribute('hy');let bg=b.geometry;bg=bg.index?bg.toNonIndexed():bg;bg.computeVertexNormals();soldar([bg],.5);TGEO[key]=[a.geometry,bg,e.geometry]}
  CHAPA_T=CHAPA_T||(()=>{const m=laca({vertexColors:true,specular:0x777777,shininess:70,reflectivity:.05},.42);m.color.setScalar(1.3);return m})();const q=TGEO[key];g.add(new T.Mesh(q[0],MAT.prop),new T.Mesh(q[1],CHAPA_T),new T.Mesh(q[2],MAT.liso),h);sc.add(g);return{g,tipo,...TT[tipo]}}
const HAZ=new T.PlaneGeometry(6,15).rotateX(-Math.PI/2),HAZM=new T.MeshBasicMaterial({map:beamT,color:0xffe9c0,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false});
const tipoAzar=()=>{const r=Math.random();return r<.2?'bondi':r<.34?'taxi':r<.46?'chata':r<.56?'furgon':'auto'};
