/* SMU (San Miguel Underground) · el modelo de los autos: carrocería, trompa, cola, cabina, faros y ruedas.
   La carrocería se arma con cuatro superficies que se tocan: costado, trompa, cola y tapa. */

// suaviza las normales donde dos paños se tocan, salvo que el quiebre sea a propósito
function soldar(L,cs=.62){const M=new Map,t=new T.Vector3;L.forEach((g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)*400)+','+Math.round(p.getY(i)*400)+','+Math.round(p.getZ(i)*400);let q=M.get(k);q||M.set(k,q=[]);q.push([a,i])}});M.forEach(q=>{if(q.length<2)return;const N=q.map(([a,i])=>new T.Vector3().fromBufferAttribute(L[a].attributes.normal,i));q.forEach(([a,i],j)=>{t.set(0,0,0);for(const n of N)if(n.dot(N[j])>cs)t.add(n);t.normalize();L[a].attributes.normal.setXYZ(i,t.x,t.y,t.z)})})}

/* ---------- HOJA DE CARAS: faros, parrillas, luces y patente ----------
   1024 × 512. Una lámina con el dibujo y otra con lo que brilla solo. */
const CARAS=new Map;
function caras(f,fa,tl,pd){const key=f+fa+tl+pd;if(CARAS.has(key))return CARAS.get(key);
  const cromar=(g,x,y,w,h)=>{const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#e8eef0');q.addColorStop(.35,'#8d989d');q.addColorStop(.5,'#3a4347');q.addColorStop(.56,'#b9c4c8');q.addColorStop(1,'#5c676b');g.fillStyle=q;g.fillRect(x,y,w,h)},
    hum=fa==3,cl=['#ffe7b8','#dcebff','#e8f4ff','#cfe2ea'][fa],
    optica=(g,x,y,r,E)=>{if(E){const q=g.createRadialGradient(x,y,0,x,y,r*(hum?.55:.98));q.addColorStop(0,'#fff');q.addColorStop(.3,cl);q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();if(fa==2){g.strokeStyle='#fff';g.lineWidth=r*.13;g.beginPath();g.arc(x,y,r*.86,0,TAU);g.stroke()}return}
      let q=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r*1.1);q.addColorStop(0,'#fff');q.addColorStop(.5,hum?'#3c464a':'#aeb9bd');q.addColorStop(.8,'#2a3134');q.addColorStop(1,'#dfe7ea');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle='#0a0c0d';g.lineWidth=r*.09;g.beginPath();g.arc(x,y,r*1.03,0,TAU);g.stroke();g.fillStyle=hum?'#1a2022':'#5d686c';g.beginPath();g.arc(x,y,r*.42,0,TAU);g.fill()};
  const dib=E=>cv(1024,512,g=>{g.fillStyle=E?'#000':'#0b0d0e';g.fillRect(0,0,1024,512);
    // faro, de adentro (izquierda) hacia el guardabarros (derecha)
    g.save();g.beginPath();g.rect(0,0,512,192);g.clip();if(!E){g.fillStyle=hum?'#0d1011':'#20272a';g.fillRect(0,0,512,192)}
    if(f=='doble'){for(const x of[118,320])optica(g,x,96,80,E);if(!E){g.fillStyle='#c26a12';g.fillRect(430,20,74,152)}else{g.fillStyle='#4a2604';g.fillRect(430,20,74,152)}}
    else if(f=='fino'){if(!E){cromar(g,0,14,512,164);g.fillStyle=hum?'#0c0f10ee':'#0c0f1099';g.fillRect(0,14,512,164)}for(const[x,r]of[[110,62],[262,56]])optica(g,x,98,r,E);g.fillStyle=E?'#5a2f06':'#d07a1a';g.beginPath();g.moveTo(350,40);g.lineTo(505,60);g.lineTo(505,130);g.lineTo(350,152);g.fill()}
    else{if(!E){cromar(g,10,16,344,160);if(hum){g.fillStyle='#0c0f10d8';g.fillRect(10,16,344,160)}}if(fa==2)for(const x of[104,262])optica(g,x,96,66,E);else{const q=g.createRadialGradient(170,96,4,170,96,190);if(E){q.addColorStop(0,'#fff');q.addColorStop(.35,cl);q.addColorStop(.75,hum?'#0a0a0a':'#6b6350');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(10,16,344,160)}}g.fillStyle=E?'#00000040':'#ffffff22';for(let i=0;i<21;i++)g.fillRect(14+i*16.4,16,3,160);if(!E){g.fillStyle='#0a0c0d';g.fillRect(354,0,12,192)}g.fillStyle=E?'#5a2f06':'#cf7413';g.fillRect(366,18,136,156);if(!E){g.fillStyle='#ffffff26';for(let i=0;i<9;i++)g.fillRect(366,22+i*17,136,4)}}
    if(!E){g.strokeStyle='#050606';g.lineWidth=10;g.strokeRect(4,4,504,184)}g.restore();
    // luz trasera, de adentro hacia el guardabarros
    g.save();g.translate(512,0);g.beginPath();g.rect(0,0,512,192);g.clip();if(!E){g.fillStyle=tl?'#0c0e0f':'#3a0706';g.fillRect(0,0,512,192)}
    if(tl==1)for(const[x,r]of[[130,74],[330,82]]){if(!E){const q=g.createRadialGradient(x,96,4,x,96,r*1.2);q.addColorStop(0,'#c0170f');q.addColorStop(1,'#3a0604');g.fillStyle=q;g.beginPath();g.arc(x,96,r,0,TAU);g.fill();g.strokeStyle='#c9d1d4';g.lineWidth=7;g.beginPath();g.arc(x,96,r+5,0,TAU);g.stroke()}else{g.strokeStyle='#ff1c10';g.lineWidth=20;g.beginPath();g.arc(x,96,r*.72,0,TAU);g.stroke();const q=g.createRadialGradient(x,96,0,x,96,r*.4);q.addColorStop(0,'#ff6a4a');q.addColorStop(1,'#300');g.fillStyle=q;g.beginPath();g.arc(x,96,r*.3,0,TAU);g.fill()}}
    else if(tl==2){if(!E){g.fillStyle='#4a0907';g.fillRect(14,20,484,152)}else for(let j=0;j<3;j++){g.fillStyle=j==1?'#ff3a24':'#e0140c';for(let i=0;i<22;i++)g.fillRect(20+i*22,38+j*44,17,20)}}
    else{const P=[[8,120,'#8d9291','#2a2a28'],[136,110,'#8c480b','#3a1c03'],[254,250,'#94100a','#ff2412']];for(const[x,w,c,e]of P){if(E){const q=g.createRadialGradient(x+w/2,96,6,x+w/2,96,w*.75);q.addColorStop(0,e);q.addColorStop(1,'#120100');g.fillStyle=q}else g.fillStyle=c;g.fillRect(x,14,w-6,164);if(!E){g.fillStyle='#0000002e';for(let i=0;i<w/12-1;i++)g.fillRect(x+4+i*12,14,4,164);g.fillStyle='#ffffff20';g.fillRect(x,20,w-6,26)}}}
    if(!E){g.strokeStyle='#060707';g.lineWidth=10;g.strokeRect(4,4,504,184)}g.restore();
    if(!E){const rej=(x,y,w,h,panal)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#040505';g.fillRect(x,y,w,h);if(panal){g.strokeStyle='#4a5357';g.lineWidth=3;for(let j=-1;j<h/13;j++)for(let i=-1;i<w/22;i++){const X=x+i*22+(j%2?11:0),Y=y+j*13;g.beginPath();g.moveTo(X,Y);g.lineTo(X+8,Y+6);g.lineTo(X+14,Y+6);g.lineTo(X+22,Y);g.moveTo(X+8,Y+6);g.lineTo(X+8,Y+13);g.stroke()}}else for(let i=0;i<h/18;i++){const q=g.createLinearGradient(0,y+i*18,0,y+i*18+18);q.addColorStop(0,'#59636700');q.addColorStop(.5,'#6a757a');q.addColorStop(.72,'#1b2022');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(x,y+i*18,w,18)}
        const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,'#000d');s.addColorStop(.4,'#0002');s.addColorStop(1,'#0000');g.fillStyle=s;g.fillRect(x,y,w,h);g.strokeStyle='#0a0c0d';g.lineWidth=9;g.strokeRect(x+3,y+3,w-6,h-6);g.restore()};
      rej(0,192,512,128,pd>0);rej(512,192,512,128,pd>1);
      // patente negra de las viejas, con letras blancas
      g.fillStyle='#d8dcda';g.fillRect(0,328,256,92);g.fillStyle='#0b0c0d';g.fillRect(5,333,246,82);g.fillStyle='#e9ecea';g.textAlign='center';g.textBaseline='middle';g.font='700 62px "Arial Narrow",Arial,sans-serif';g.fillText('SMU 663',128,382);g.font='700 13px Arial,sans-serif';g.fillText('SAN MIGUEL',128,343);
      rej(264,328,120,92,1);g.fillStyle='#6a0d0a';g.fillRect(392,328,120,92)}
    // antiniebla
    const X=572,Y=374;optica(g,X,Y,40,E);if(E){g.fillStyle='#0009';g.fillRect(520,328,104,92)}
    // chapita cromada
    if(!E){cromar(g,640,328,120,92)}});
  const mk=c=>{const t=new T.CanvasTexture(c);t.anisotropy=8;return t},r={m:mk(dib(0)),e:mk(dib(1))};r.mat=laca({color:0xffffff,map:r.m,emissive:0xffffff,emissiveIntensity:1.7,emissiveMap:r.e,reflectivity:.05,shininess:160,specular:0xffffff,polygonOffset:true,polygonOffsetFactor:-1},.7);CARAS.set(key,r);return r}
const CUV={faro:[0,0,512,192],cola:[512,0,512,192],parr:[0,192,512,128],toma:[512,192,512,128],pat:[0,328,256,92],anti:[524,328,96,92],crom:[640,328,120,92],rejC:[264,328,120,92]};

// flanco de la goma: letras en relieve y surcos
const FLANCO=(()=>{const t=tex(cv(1024,64,g=>{g.fillStyle='#17191a';g.fillRect(0,0,1024,64);g.fillStyle='#0c0d0e';g.fillRect(0,0,1024,12);g.fillStyle='#24282a';g.fillRect(0,50,1024,3);g.fillStyle='#4a4f51';g.font='italic 800 25px '+TIP;g.textBaseline='middle';for(let i=0;i<4;i++){g.fillText('TRASNOCHE',20+i*256,32);g.font='600 13px '+TIP;g.fillText('195/50 R15',160+i*256,32);g.font='italic 800 25px '+TIP}}),true);t.wrapS=T.RepeatWrapping;return t})(),
  BANDA=(()=>{const t=tex(cv(64,64,g=>{g.fillStyle='#151718';g.fillRect(0,0,64,64);g.fillStyle='#050606';for(const x of[14,30,46])g.fillRect(x,0,4,64);for(let i=0;i<4;i++){g.save();g.translate(0,i*16);g.fillRect(0,0,14,3);g.fillRect(50,8,14,3);g.fillRect(18,5,12,2);g.fillRect(34,11,12,2);g.restore()}}),true);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const RUE=(()=>{const lat=(P,n)=>fija(new T.LatheGeometry(P.map(([r,y])=>new T.Vector2(r,y)),n).rotateZ(-Math.PI/2)),fl=s=>{const g=new T.BufferGeometry,p=[],u=[],ix=[],N=36,Pr=[[.236,.106],[.262,.121],[.298,.123],[.322,.106]];for(let i=0;i<=N;i++){const a=i/N*TAU;Pr.forEach(([r,x],j)=>{p.push(x*s,Math.cos(a)*r,Math.sin(a)*r*s);u.push(-i/N*2,j/3)})}for(let i=0;i<N;i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+1,c=a+4,d=c+1;ix.push(a,b,c,b,d,c)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return fija(g)};
  const b=lat([[.322,-.106],[.333,-.088],[.334,0],[.333,.088],[.322,.106]],36);{const u=b.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*1,u.getX(i)*22)}
  return{der:fl(1),izq:fl(-1),banda:b,barril:lat([[.236,.106],[.228,.112],[.217,.1],[.212,.05],[.2,-.02],[.2,-.1]],36)}})();
const mGoma=lam(0xffffff);mGoma.map=FLANCO;mGoma.side=T.DoubleSide;const mBanda=lam(0xffffff);mBanda.map=BANDA;mBanda.side=T.DoubleSide;const mNegro=lam(0x08090a);mNegro.side=T.DoubleSide;

// rayos con volumen: lomo redondeado, costados y hueco entre uno y otro
function rayos(put,met,n,o){const{r0=.035,r1=.214,w0,w1,x0,x1,gr=.03,pan=0,des=[0],gi=0}=o;for(let i=0;i<n;i++)for(const d of des){const a=i/n*TAU+d,c=Math.cos(a),q=Math.sin(a),R=[];for(let j=0;j<=5;j++){const t=j/5,r=lerp(r0,r1,t),w=lerp(w0,w1,t*t*(o.cv||1)+t*(1-(o.cv||1))),x=lerp(x0,x1,t)+pan*Math.sin(t*Math.PI),g=gi*t*t;R.push([[-w*1.1,-gr],[-w,-.004],[-w*.6,.004],[0,.006],[w*.6,.004],[w,-.004],[w*1.1,-gr]].map(([u,y])=>{const v=u+g;return[x+y,r*c-v*q,r*q+v*c]}))}const m=grilla(R,null,met);put(m.geometry,met)}}
function rueda(q,s,M,go){const g=new T.Group,met=M.met[q]||M.met[0],put=(geo,m,x=0)=>{const k=new T.Mesh(geo,m);k.position.x=x;g.add(k);return k},anc=1+go*.07;
  const gm=put(RUE.der,mGoma);gm.scale.x=anc;put(RUE.banda,mBanda).scale.x=anc;put(RUE.barril,q==3||q==6?M.cromo:met);put(new T.CircleGeometry(.21,28).rotateY(Math.PI/2),mNegro,-.045);
  if(q==0){const R=[];for(let i=0;i<=8;i++){const t=i/8,r=.02+t*.196,x=.06+.028*Math.sin(t*Math.PI*1.5)*(t<.67?1:-.6)+(t>.8?(t-.8)*.09:0);R.push([r,x])}put(new T.LatheGeometry(R.map(([r,x])=>new T.Vector2(r,x)),36).rotateZ(-Math.PI/2),met);for(let i=0;i<10;i++){const a=i/10*TAU,h=put(new T.CylinderGeometry(.017,.017,.016,12).rotateZ(Math.PI/2),mNegro,.064);h.position.y=Math.cos(a)*.158;h.position.z=Math.sin(a)*.158}}
  if(q==1)rayos(put,met,5,{w0:.03,w1:.026,x0:.07,x1:.094,pan:-.004});
  if(q==2)rayos(put,met,14,{w0:.0075,w1:.009,x0:.066,x1:.09,gr:.022});
  if(q==3)rayos(put,met,6,{w0:.026,w1:.034,x0:.03,x1:.084,gr:.03});
  if(q==4)rayos(put,met,5,{w0:.011,w1:.01,x0:.076,x1:.092,des:[-.16,.16]});
  if(q==5)rayos(put,met,10,{w0:.014,w1:.024,x0:.07,x1:.092,gi:.05,gr:.024});
  if(q==6)rayos(put,met,5,{w0:.034,w1:.018,x0:.0,x1:.05,pan:-.012});
  const xc=[.082,.08,.072,.042,.085,.08,.015][q];put(new T.CylinderGeometry(.03,.044,.022,18).rotateZ(-Math.PI/2),met,xc);put(new T.CylinderGeometry(.018,.024,.012,14).rotateZ(-Math.PI/2),M.cromo,xc+.014);if(q)for(let i=0;i<5;i++){const a=(i+.5)/5*TAU,h=put(new T.CylinderGeometry(.0065,.0065,.012,6).rotateZ(Math.PI/2),M.cromo,xc-.002);h.position.y=Math.cos(a)*.047;h.position.z=Math.sin(a)*.047}
  if(go)put(new T.TorusGeometry(.29,[0,.0045,.007,.0095][go],5,40).rotateY(Math.PI/2),M.linea,.123*anc);
  if(s<0)g.rotation.y=Math.PI;return g}

/* ---------- EL AUTO ---------- */
// contorno de la trompa vista de arriba, recorrido a paso parejo: [ancho, avance] de 0 (centro) a 1 (guardabarros)
const contorno=n=>{const P=[[0,1,0]];for(let i=1;i<=600;i++){const a=(i/600)**2*Math.PI/2,x=Math.sin(a)**(2/n),z=Math.max(0,Math.cos(a))**(2/n),q=P[P.length-1];P.push([x,z,q[2]+Math.hypot((x-q[0])*.86,(z-q[1])*.42)])}const l=P[600][2];return t=>{t=clamp(t,0,1)*l;let a=0,b=600;while(b-a>1){const m=a+b>>1;P[m][2]<t?a=m:b=m}const f=(t-P[a][2])/(P[b][2]-P[a][2]||1);return[lerp(P[a][0],P[b][0],f),lerp(P[a][1],P[b][1],f)]}};
const FORMA=[{n:3.4,cu:.13,bo:.055,mol:1},{n:6,cu:.05,bo:.05,mol:1},{n:3.2,cu:.14,bo:.055,mol:1},{n:2.6,cu:.2,bo:.05,mol:0},{n:4.6,cu:.09,bo:.07,mol:1},{n:2.5,cu:.24,bo:.045,mol:0}];
function makeCar(k,color,neonC,tu={},chica=false){const C=CARS[k],Q=i=>tu[i]||0,g=new T.Group,b=new T.Group,L=C.len,fo=FORMA[k];g.rotation.order='YXZ';g.add(b);
  const pi=Q('pi'),hoja=new T.CanvasTexture(pintura(C,color,tu,chica));hoja.anisotropy=8;
  const paint=laca({color:0xffffff,map:hoja,reflectivity:[.1,.12,.02,.13,.78][pi],shininess:[190,70,10,120,200][pi],specular:[0x9a9a9a,0xaab2b8,0x161616,0xb8a8d0,0xffffff][pi]},[.95,.95,.12,1,1][pi],pi==3?1:0,[.35,1.25,.12,1.0,.1][pi],pi==1||pi==3),
    vidr=laca({color:0x0b1013,reflectivity:.07,shininess:220,specular:0xffffff,transparent:true,opacity:.6,depthWrite:false},.95),blk=lam(0x0e1011),plas=laca({color:0x15181a,reflectivity:.03,shininess:40,specular:0x555555},.35),gris=lam(0x2a2e31),carb=laca({color:0xffffff,map:CARBT,reflectivity:.07,shininess:180,specular:0xaaaaaa},.9),cromo=laca({color:0x9aa4a8,reflectivity:.62,shininess:200,specular:0xffffff},1),malla=lam(0x050607),tapiz=lam(0x23272a,0x0c0e10),butaca=lam(Q('mo')>1?0x7a1710:0x2c3033,Q('mo')>1?0x1c0503:0x101214);malla.side=blk.side=T.DoubleSide;
  const cara=caras(C.f,Q('fa'),Q('tl')||(C.ro?1:0),Q('pd')).mat;
  const PG=[],add=(m,liso)=>{if(liso)m.userData.liso=1;b.add(m);if(m.material===paint&&m.userData.gr)PG.push(m.geometry);return m},sup=(R,uv,m,inv)=>{const q=grilla(R,uv,m,inv);q.userData.gr=1;if(m===paint&&!uv)q.userData.liso=1;return add(q)},bx=(w,h,d,m,x,y,z)=>add(caja(w,h,d,m,x,y,z,b),m==paint),
    cil=(r,d,m,x,y,z,n=16,r2=r,eje='z')=>{const q=new T.CylinderGeometry(r,r2,d,n);eje=='z'?q.rotateX(Math.PI/2):eje=='x'&&q.rotateZ(Math.PI/2);const o=add(new T.Mesh(q,m));o.position.set(x,y,z);return o};
  const F=[0,1,2,3,4].map(i=>i?curva(C.S,i):null),RW=[1.32,-1.3],ancho=Q('ki')==2?.075:0,AR=.385,AY=.33,fr=2.4;
  const uvL=v=>[(v[0]>0?fr-v[2]:v[2]+fr)*PXM/1024,1-((v[0]>0?256:512)-v[1]*PXM)/1024],uvT=v=>[(v[2]+fr)*PXM/1024,1-(768+v[0]*PXM)/1024],uvS=s=>v=>[(s>0?fr-v[2]:v[2]+fr)*PXM/1024,1-((s>0?256:512)-v[1]*PXM)/1024];
  const Z1=RW[0]+(AR+.035)/L,Z0=RW[1]-(AR+.035)/L;
  const arco=z=>{let y=0;for(const w of RW){const d=(z-w)*L;if(Math.abs(d)<AR)y=Math.max(y,AY+Math.sqrt(AR*AR-d*d))}return y},ens=z=>{let e=0;for(const w of RW){const d=Math.abs(z-w)*L;e=Math.max(e,1-smooth(AR*.86,AR*1.6,d))}return e*(.026+ancho)};
  // medio ancho del costado según la altura: zócalo metido, panza, nervio y hombro
  const YN=[[0,.9],[.05,.945],[.14,.975],[.34,.996],[.52,1],[.66,.994],[.7,.983],[.86,.962],[.95,.93],[1,.885]],pn=curva(YN,1);
  const X0=z=>F[3](z),ladoP=(z,y)=>{const yb=F[1](z),yt=F[2](z),n=clamp((y-yb)/(yt-yb),0,1),q=F[4](z)/F[3](z)/.885,w=X0(z)*pn(n)*(n>.7?lerp(1,q,smooth(.7,1,n)):1);return w+ens(z)*(1-smooth(.62,1,n)*.75)};
  const NV=[0,.05,.14,.26,.4,.54,.66,.7,.8,.9,.96,1];
  // tapa: capó y baúl con lomo y dos nervios
  const capo=(x,z)=>{const w=F[4](z)+.02,t=Math.abs(x)/w;return F[2](z)+.034*(1-t*t)+(z>C.cab[3]-.1?.012*(1-smooth(.5,.66,t))*smooth(C.cab[3]-.1,C.cab[3]+.2,z)*(1-smooth(1.7,2.05,z)):0)};
  // ---- costados
  const zs=[Z0,Z1];for(const z of RW)for(let i=0;i<=20;i++)zs.push(z-Math.cos(i/20*Math.PI)*(AR-.0008)/L);for(let i=1;i<40;i++){const z=lerp(Z0,Z1,i/40);if(zs.every(q=>Math.abs(q-z)>.026))zs.push(z)}zs.sort((a,c)=>a-c);const Z=zs.filter((z,i)=>!i||z-zs[i-1]>.0005);
  for(const s of[1,-1]){sup(Z.map(z=>{const yb=Math.max(F[1](z),arco(z)),yt=F[2](z);return NV.map(n=>{const y=lerp(yb,yt,n);return[s*ladoP(z,y),y,z*L]})}),uvS(s),paint,s<0);
    // labio del pasarruedas
    for(const w of RW){const R=[];for(let i=0;i<=22;i++){const a=(i/22-.5)*(Math.PI*1.02),y=AY+Math.cos(a)*AR,z=w+Math.sin(a)*AR/L,X=ladoP(z,Math.max(y,F[1](z)));R.push([[X-.05,AR-.004],[X+.001,AR-.006],[X+.009,AR+.004],[X+.007,AR+.018],[X-.002,AR+.026]].map(([x,r])=>[s*x,AY+Math.cos(a)*r,w*L+Math.sin(a)*r]))}sup(R,uvS(s),paint,s<0)}
    // moldura de goma en las puertas
    if(fo.mol&&Q('ki')<2){const R=[];for(let i=0;i<=20;i++){const z=lerp(-1.3+(AR+.05)/L,1.32-(AR+.05)/L,i/20),y=.5;R.push([[.0,-.025],[.014,-.018],[.014,.018],[.0,.025]].map(([o,h])=>[s*(ladoP(z,y+h)+o),y+h,z*L]))}sup(R,null,plas,s<0)}}
  // ---- trompa y cola: el contorno dobla en la esquina, no termina en una tapa
  const punta=e=>{const zf=e>0?Z1:Z0,q=e>0?C.S[C.S.length-1]:C.S[0],pf=q[1]-.05,tf=q[2],tip=2.1*L+fo.bo-Math.abs(zf)*L,cu=fo.cu*(e>0?1:.5),PF=[[0,-.075],[.06,-.03],[.16,0],[.36,.004],[.47,-.006],[.52,-.034],[.62,-.045],[.8,-.05-cu*.35],[.93,-.055-cu*.75],[1,-.075-cu]],pz=curva(PF,1),co=contorno(fo.n);
    return(s,v,o=0)=>{const P=(s,v)=>{const[cx,c]=co(Math.abs(s)),yb=F[1](zf),yt=F[2](zf),y0=lerp(yb,yt,v),x=ladoP(zf,y0)*cx,D=tip+pz(v),yf=lerp(pf,tf,v);let y=lerp(y0,yf,Math.pow(c,.8));const z=e*(Math.abs(zf)*L+D*c);if(v>.93){const yc=capo(x*.98,z/L);y=lerp(y,yc,smooth(.93,1,v))}return[Math.sign(s||1)*x,y,z]};const p=P(s,v);if(!o)return p;const d=.01,A=P(s+d,v),B=P(s-d,v),E=P(s,Math.min(1,v+d)),G=P(s,Math.max(0,v-d)),ux=A[0]-B[0],uy=A[1]-B[1],uz=A[2]-B[2],wx=E[0]-G[0],wy=E[1]-G[1],wz=E[2]-G[2];let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=Math.hypot(nx,ny,nz)||1,m=nz*e+nx*Math.sign(s)*.5<0?-1:1;return[p[0]+nx/l*o*m,p[1]+ny/l*o*m,p[2]+nz/l*o*m]}};
  const NP=[0,.03,.06,.11,.16,.26,.36,.42,.47,.495,.52,.57,.62,.71,.8,.87,.93,.965,1],Fr=punta(1),Tr=punta(-1);
  for(const[P,e]of[[Fr,1],[Tr,-1]])for(const s of[1,-1]){const R=[];for(let i=0;i<=18;i++){const u=i/18;R.push(NP.map(v=>P(s*(u||1e-6),v)))}sup(R,uvS(s),paint,s*e<0);
    // tapa que llega hasta el borde curvo
    const K=[];for(let i=0;i<=18;i++){const u=i/18,q=P(s*(u||1e-6),1),zc=(e>0?Z1:Z0)*L;K.push([0,.25,.5,.75,.9,1].map(t=>{const x=q[0]*t,z=lerp(zc,q[2],i==18?t:1);return t==1?q:[x,capo(x,z/L),i==18?zc:q[2]]}))}sup(K,uvT,paint,s*e>0)}
  // ---- tapa entre las ruedas
  {const R=[];for(const z of Z){const w=ladoP(z,F[2](z));R.push([-1,-.9,-.75,-.5,-.25,0,.25,.5,.75,.9,1].map(t=>[w*t,Math.abs(t)==1?F[2](z):capo(w*t,z),z*L]))}sup(R,uvT,paint,true)}
  bx(1.4,.05,3.5*L,blk,0,F[1](0)+.02,0);
  // parches pegados a la trompa o la cola con el dibujo de la hoja de caras
  const parche=(P,r,s0,s1,v0,v1,o,inv,m=cara,nx=8,ny=5)=>{const U=CUV[r],R=[];for(let i=0;i<=nx;i++){const a=lerp(s0,s1,i/nx),q=[];for(let j=0;j<=ny;j++){const v=lerp(v0,v1,j/ny);q.push(P(a,v,o))}R.push(q)}const g=grilla(R,(v,i,j)=>[(U[0]+3+(U[2]-6)*(i/nx))/1024,1-(U[1]+3+(U[3]-6)*(1-j/ny))/512],m,inv);return add(g)},
    placa=(P,e,v)=>{const a=P(1e-6,v-.09),c=P(1e-6,v+.09),d=P(1e-6,v),q=new T.PlaneGeometry(.35,.115),u=q.attributes.uv,U=CUV.pat;for(let i=0;i<4;i++)u.setXY(i,(U[0]+u.getX(i)*U[2])/1024,1-(U[1]+(1-u.getY(i))*U[3])/512);const m=add(new T.Mesh(q,cara));m.position.set(0,d[1],Math.max(a[2]*e,c[2]*e)*e+e*(pd0?.012:.03));if(e<0)m.rotation.y=Math.PI;const f=bx(.37,.13,.012,plas,0,d[1],m.position.z-e*.009)},pd0=Q('pd')>1||!fo.mol,
    tira=(P,s0,s1,v0,v1,o,m,inv,nx=14)=>{const R=[];for(let i=0;i<=nx;i++){const a=lerp(s0,s1,i/nx)||1e-6;R.push([P(a,v0,.001),P(a,v0,o),P(a,v1,o),P(a,v1,.001)])}return add(grilla(R,null,m,inv))};
  // ---- cara de adelante
  const pd=Q('pd'),fino=C.f=='fino',s0=C.f=='doble'?.36:fino?.4:.38,s1=C.f=='doble'?.67:fino?.8:.78,v0=fino?.68:.61,v1=fino?.87:.885,ys=C.S[C.S.length-1],pf=ys[1],tf=ys[2],wf=ys[3],zf=2.1*L+fo.bo;
  for(const s of[1,-1]){parche(Fr,'faro',s*s0,s*s1,v0,v1,.004,s<0,cara,14,6);tira(Fr,s*(s0-.012),s*(s1+.008),v1,v1+.018,.012,plas,s<0);tira(Fr,s*(s0-.012),s*(s1+.008),v0-.018,v0,.01,plas,s<0)}
  parche(Fr,'parr',-(s0-.03),s0-.03,fino?.72:.64,fino?.8:.85,.003,false,cara,12,3);if(!fino)tira(Fr,-(s0-.03),s0-.03,.855,.872,.014,k==1||k==4?cromo:plas,false);
  tira(Fr,-1,-.001,.5,.512,.002,blk,false,16);tira(Fr,.001,1,.5,.512,.002,blk,false,16);
  if(fo.mol&&pd<2)for(const s of[1,-1])tira(Fr,s*.002,s*.97,.33,.4,.022,plas,s<0,16);
  {const h=[.1,.15,.2,.26][pd],w=[.32,.4,.46,.5][pd];parche(Fr,'toma',-w,w,.06+(pd?0:.02),.08+h,.003,false,cara,12,3);for(const s of[1,-1]){if(pd==1||pd==0&&fino)parche(Fr,'anti',s*.5,s*.6,.12,.27,.004,s<0,cara,4,3);if(pd>1)parche(Fr,'rejC',s*.56,s*.74,.08,.3,.003,s<0,cara,6,3)}
    placa(Fr,1,pd>1?.4:.3);
    if(pd){const m=pd==3?carb:pd==2?plas:paint,l=[0,.05,.09,.13][pd],R=[];for(const s of[-1,1])for(let i=0;i<=12;i++){if(s>0&&!i)continue;const u=s<0?-1+i/12:i/12,q=Fr(Math.abs(u)<1e-3?1e-3:u*.97,.02),nx=q[0]/ .9,h=1-.5*Math.abs(u);R.push([[q[0]*.93,q[1]+.0,q[2]-.09],[q[0]*(1+l*.35),q[1]+.012,q[2]+l*h],[q[0]*(1+l*.35),q[1]-.012,q[2]+l*h],[q[0]*.93,q[1]-.02,q[2]-.09]])}add(grilla(R,v=>[v[0]*5,v[2]*5],m,true));
      if(pd>1)for(const s of[-1,1])for(let i=0;i<pd-1;i++){const q=Fr(s*.76,.2+i*.14,.03);const c=bx(.17,.012,.13,m,q[0]+s*.03,q[1],q[2]-.05);c.rotation.z=s*-.3;c.rotation.y=s*.35}
      if(pd==3)for(const s of[-1,1])bx(.012,.13,.2,carb,s*(wf+.04),pf+.03,zf-.17)}}
  // ---- cara de atrás
  const tl=Q('tl')||(C.ro?1:0),ra=C.S[0],wt=ra[3],tt=ra[2],pt=ra[1],zt=-2.1*L-fo.bo,cj=C.caja;
  for(const s of[1,-1]){parche(Tr,'cola',s*(tl==1?.36:.38),s*(tl==1?.67:.8),.64,.86,.004,s>0,cara,12,5)}
  if(tl==2)parche(Tr,'cola',-.41,.41,.72,.8,.0045,true,cara,10,2);else tira(Tr,-.37,.37,.6,.612,.002,blk,true);placa(Tr,-1,tl==2?.6:.72);
  tira(Tr,-1,-.001,.5,.512,.002,blk,true,16);tira(Tr,.001,1,.5,.512,.002,blk,true,16);const pb=Q('pt');if(fo.mol&&!pb)for(const s of[1,-1])tira(Tr,s*.002,s*.97,.33,.4,.022,plas,s>0,16);
  if(!cj)for(const s of[1,-1])tira(Tr,s*.375,s*.37,.6,.97,.002,blk,s>0,2);
  const yp=pt+.02;if(pb){for(const s of[1,-1])parche(Tr,'rejC',s*.54,s*.7,.12,.3,.003,s>0,cara,6,3);const m=pb==2?carb:plas;parche(Tr,'toma',-.42,.42,.03,.26,.003,true,cara,10,3);if(pb==2)for(let i=0;i<7;i++)bx(.012,.13,.3,carb,(i-3)*.14,yp+.02,zt+.08)}
  const es=Q('es'),tit=es==3?laca({color:0x4f6fc0,reflectivity:.4,shininess:150,specular:0xffd0ff},1):cromo;for(const[x,r]of[[[.48,.028]],[[.48,.052]],[[-.46,.046],[.46,.046]],[[-.52,.042],[-.41,.042],[.41,.042],[.52,.042]]][es]){const R=[];for(const[rr,d]of[[r*.9,.12],[r,-.1],[r*.99,-.112],[r*.84,-.11],[r*.82,.0]])R.push(new T.Vector2(rr,d));const m=add(new T.Mesh(new T.LatheGeometry(R,20).rotateX(Math.PI/2),tit));m.position.set(x,yp-.015,zt+.02);cil(r*.83,.004,malla,x,yp-.015,zt+.02)}
  // ---- cabina: marcos con ventanas de esquina redonda, vidrio que deja ver adentro
  const[c0,c1,c2,c3]=C.cab,H=C.rf,wb=z=>F[4](z)-.03,wr=Math.min(.6,wb(0)-.13),yb=z=>F[2](z)+.004,arc=(x,n)=>1-(x*x)/(n*n);
  const R0=[];for(let i=0;i<=10;i++){const t=i/10,z=lerp(c1,c2,t),r=[];for(let j=-6;j<=6;j++){const x=j/6*wr;r.push([x,H-.032+.042*arc(x,wr)+.016*Math.sin(t*Math.PI),z*L])}R0.push(r)}sup(R0,uvT,k==5||Q('ca')==4?plas===0?paint:paint:paint,true);
  const hueco=(pto,a0,a1,b0,b1,e,m,inv,uv)=>{const N=52,A=[],D=[],V=[],cx=(a0+a1)/2,cy=(b0+b1)/2,hx=(a1-a0)/2,hy=(b1-b0)/2;for(let i=0;i<=N;i++){const q=i%N,l=q/13|0,f=(q%13)/13*2-1,[u,v]=[[f,-1],[1,f],[-f,1],[-1,-f]][l],k=Math.pow(Math.abs(u)**8+Math.abs(v)**8,-1/8),iu=cx+u*k*hx,iv=cy+v*k*hy,ou=e[0]+(u+1)/2*(e[1]-e[0]),ov=e[2]+(v+1)/2*(e[3]-e[2]);A.push([pto(ou,ov,0),pto(lerp(ou,iu,.5),lerp(ov,iv,.5),0),pto(iu,iv,0),pto(iu,iv,-.018)]);D.push([[1.045,.0015],[1,.0015],[.97,.0005]].map(([w,o])=>pto(cx+(iu-cx)*w,cy+(iv-cy)*w,o)));V.push([1,.75,.5,.25,.001].map(w=>pto(cx+(iu-cx)*w,cy+(iv-cy)*w,-.008)))}
    sup(A,uv||null,m,inv);add(grilla(D,null,plas,inv));add(grilla(V,null,vidr,inv))};
  const luna=(z0,z1)=>(u,v,o)=>{const x=u*2-1,z=lerp(z0,z1,v),w=lerp(wb(z0),wr,v),c=arc(x*w,w),d=Math.sign(z0-z1);return[x*w,lerp(yb(z0),H-.032,v)+.042*c*v+o,(z+d*.1*c*(1-v*.55))*L+d*o*.7]};
  hueco(luna(c3,c2),.055,.945,.07,.93,[0,1,0,1],paint,false);hueco(luna(c0,c1),cj?.12:.09,cj?.88:.91,cj?.2:.1,.92,[0,1,0,1],paint,true);
  for(const s of[1,-1]){const pto=(t,v,o)=>{const zb=lerp(c0,c3,t),z=lerp(zb,lerp(c1,c2,t),v);return[s*(lerp(wb(zb),wr,v)+o+.02*Math.sin(v*Math.PI)),lerp(yb(zb),H-.032,v),z*L]},inv=s<0;
    if(cj)hueco(pto,.08,.93,.1,.9,[0,1,0,1],paint,inv);else{const tb=.44;hueco(pto,tb+.022,.945,.1,.91,[tb,1,0,1],paint,inv);hueco(pto,fino?.17:.09,tb-.022,.1,.91,[0,tb,0,1],paint,inv)}
    // manija, espejo
    const tb=cj?.03:.44,zm=(lerp(c0,c3,tb)+.13),ym=F[2](0)-.13;bx(.012,.045,.17,blk,s*(ladoP(zm,ym)+.001),ym,zm*L);bx(.022,.022,.15,fo.mol?plas:paint,s*(ladoP(zm,ym)+.01),ym+.006,zm*L);
    const zr=lerp(c3,c2,.13),mx=s*(wb(c3)+.13),my=yb(c3)+.1;const e=add(new T.Mesh(new T.SphereGeometry(1,18,12),paint),1);e.scale.set(.095,.062,.075);e.position.set(mx,my,zr*L);bx(.1,.026,.05,plas,s*(wb(c3)+.045),my-.035,zr*L);const v=add(new T.Mesh(new T.CircleGeometry(1,18).rotateY(Math.PI),cromo));v.scale.set(.08,.048,1);v.position.set(mx,my,zr*L-.04);
    // limpiaparabrisas
    const lp=bx(.5,.008,.012,blk,s*.02+.22*(s>0?1:-1),yb(c3)+.035,(c3+.05)*L);lp.rotation.z=.05*s;lp.rotation.y=s*.12}
  // interior
  const yi=F[1](0)+.2,hs=Math.min(1,(H-yi-.13)/.9),za=lerp(c1,c2,.42),zd=lerp(c3,c2,.32);bx(1.3,.05,(c3-c0)*L*.86,tapiz,0,yi,(c0+c3)/2*L);bx(1.36,.2,.34,tapiz,0,F[2](c3)-.1,zd*L+.12);for(const s of[-1,1]){const x=s*.34;const a=bx(.46,.14,.48,butaca,x,yi+.1,za*L+.1);const r=bx(.44,.56*hs,.13,butaca,x,yi+.42*hs,za*L-.2);r.rotation.x=-.2;const h=bx(.24,.15*hs,.09,butaca,x,yi+.76*hs,za*L-.28);h.rotation.x=-.15}
  {const v=add(new T.Mesh(new T.TorusGeometry(.165,.018,8,24),blk));v.position.set(.34,F[2](c3)+.02,zd*L-.12);v.rotation.x=-.45;if(!cj){bx(1.2,.42*hs,.14,butaca,0,yi+.3*hs,(c0+.55)*L)}if(Q('ki')==2||Q('mo')==3)for(const s of[-1,1]){const j=cil(.022,H-yi-.08,cromo,s*.52,(H+yi)/2-.05,(za-.36)*L,8,.022,'y')}}
  // ---- mecánica a la vista
  const mo=Q('mo'),nx=Q('ni');if(mo>1&&pd<2){tira(Fr,-.34,.34,.07,.2,.006,cromo,false)}
  const at=(z,x=0)=>capo(x,z);if(mo)for(const s of mo>2?[-1,1]:[1]){const z=1.45,R=[];for(let i=0;i<=6;i++){const u=i/6;R.push([-.09,-.05,0,.05,.09].map((x,j)=>[s*.42+x,at(z+.13-u*.26,.42)+.002+(j==0||j==4?0:.028*Math.sin(Math.min(1,(1-u)*1.3)*Math.PI/2)),(z+.13-u*.26)*L]))}add(grilla(R,null,paint,false),1);bx(.15,.022,.006,malla,s*.42,at(z+.13,.42)+.012,(z+.128)*L)}
  if(nx)for(const s of nx>1?[-1,1]:[1]){const z=c3+.16;cil(.011,.08,cromo,s*.5,at(z,.5)+.035,z*L,10,.011,'y')}
  if(cj)for(let i=0;i<nx;i++)cil(.09,.62,laca({color:0x1450b8,reflectivity:.1,shininess:150,specular:0xffffff},.9),0,1.13,(-.8-.24*i)*L,18,.09,'x');
  // ---- costados
  if(Q('ki')){const m=Q('ki')==2?carb:paint;for(const s of[-1,1]){const R=[];for(let i=0;i<=14;i++){const z=lerp(-1.3+(AR+.02)/L,1.32-(AR+.02)/L,i/14),e=smooth(0,.12,i/14)*(1-smooth(.88,1,i/14)),x=ladoP(z,F[1](z)+.04),w=(.045+ancho*.6)*(.15+.85*e);R.push([[x-.02,F[1](z)+.09],[x+w*.8,F[1](z)+.06],[x+w,F[1](z)+.0],[x+w*.9,F[1](z)-.055],[x-.1,F[1](z)-.06]].map(([X,Y])=>[s*X,Y,z*L]))}add(grilla(R,m==carb?v=>[v[1]*5,v[2]*5]:uvS(s),m,s<0));if(Q('ki')==2)for(const z of RW)for(let i=1;i<8;i++){const a=(i/8-.5)*Math.PI*.96,y=AY+Math.cos(a)*(AR+.04),zz=z+Math.sin(a)*(AR+.04)/L;cil(.008,.01,cromo,s*(ladoP(zz,y)+.001),y,zz*L,8,.008,'x')}}}
  // ---- capó
  const hoja2=(x0,x1,z0,z1,m,up)=>{const R=[];for(let i=0;i<=16;i++){const z=lerp(z0,z1,i/16);R.push([0,.12,.25,.38,.5,.62,.75,.88,1].map(t=>{const x=lerp(x0,x1,t)*(1-.06*smooth(.6,1,i/16));return[x,capo(x,z)+up,z*L]}))}add(grilla(R,v=>[v[0]*5,v[2]*5],m,true))},ca=Q('ca'),hz=c3+.09;
  if(ca>1)hoja2(-.6,.6,hz,1.93,carb,.005);if(ca==1||ca==3){const m=ca==3?carb:paint,R=[];for(let i=0;i<=8;i++){const u=i/8,z=1.52-u*.5,h=.085*Math.pow(1-u,.7);R.push([-.27,-.23,-.12,0,.12,.23,.27].map((x,j)=>[x,at(z,x)+(j==0||j==6?.002:h*(j==1||j==5?.8:1)+.006),z*L]))}add(grilla(R,v=>[v[0]*5,v[2]*5],m,true),m==paint);const q=bx(.44,.055,.01,malla,0,at(1.52)+.04,1.519*L)}
  if(ca==4)for(const s of[-1,1])for(let i=0;i<5;i++){const z=1.74-i*.12,q=bx(.27,.01,.075,plas,s*.27,at(z,.27)+.014,z*L);q.rotation.x=-.35;bx(.27,.004,.05,malla,s*.27,at(z-.03,.27)+.008,(z-.03)*L)}
  // ---- alerón
  const sp=Q('al'),dk=at(-1.95)+.0,alto5=H>1.35&&c0<-1.9;if(sp==1){const zc=alto5?c1-.02:-1.93,R=[];for(let i=0;i<=16;i++){const u=i/8-1,w=alto5?wr*.98:wt*.9,y=alto5?H-.03+.04*arc(u*w,w):capo(u*w,-1.93),q=1-smooth(.82,1,Math.abs(u));R.push([[.12,0],[.02,.03*q],[-.09,.075*q],[-.1,.062*q],[-.04,.0]].map(([d,h])=>[u*w,y+h+.002,zc*L+d]))}add(grilla(R,null,paint,true),1)}
  if(sp>1){const h=sp==4?Math.max(H+.1,dk+.52):alto5?H+.13:dk+(sp==3?.4:.27),za=alto5&&sp<4?(c1-.12)*L:-1.96*L,yb2=alto5&&sp<4?H-.02:dk-.02,m=sp==4?carb:paint;const ala=(w,y,z,c,inc,mm)=>{const R=[];const N=12;for(let i=0;i<=10;i++){const P=[];for(let j=0;j<=N;j++){const a=j/N*TAU,u=(Math.cos(a)+1)/2,e=.055*Math.sqrt(u)*(1-u)*2.2*Math.sin(a)*.62,q=(u-.5)*c,x=(i/10-.5)*w;P.push([x,y+e+(-q)*inc+.012*(1-(2*i/10-1)**2),z-q*-1])}R.push(P)}add(grilla(R,v=>[v[0]*5,v[2]*5],mm,false),mm==paint)};
    const w=sp==4?1.74:1.56;ala(w,h,za,sp==4?.34:.28,.16,m);if(sp==3)ala(w*.96,h-.17,za-.02,.2,.1,plas);if(sp==4)ala(w,h+.07,za-.2,.12,.5,carb);
    for(const s of[-1,1]){const pie=(x,y0,y1,z,a0,a1,m)=>{const R=[];for(let i=0;i<=4;i++){const t=i/4,l=lerp(a0,a1,t);R.push([[0,l/2],[.018,l*.2],[.016,-l*.3],[0,-l/2],[-.016,-l*.3],[-.018,l*.2],[0,l/2]].map(([d,q])=>[x+d,lerp(y0,y1,t),z+q+(1-t)*.05]))}add(grilla(R,null,m,true),m==paint)};pie(s*(sp==4?.42:.52),yb2,h-.005,za+.02,.2,.12,sp==4?plas:paint);
      const R=[],hh=sp==4?.24:.13,ll=sp==4?.46:.33;for(let i=0;i<=1;i++){R.push([]);for(let j=0;j<=16;j++){const a=j/16*TAU,q=Math.pow(Math.abs(Math.cos(a))**5+Math.abs(Math.sin(a))**5,-.2);R[i].push([s*(w/2+i*.014),h+(sp==4?0:-.02)+Math.sin(a)*q*hh/2,za-(sp==4?.05:0)+Math.cos(a)*q*ll/2])}}add(grilla(R,null,m,s>0),m==paint);for(const i of[0,1]){const c=[s*(w/2+i*.014),h+(sp==4?0:-.02),za-(sp==4?.05:0)];add(grilla(R[i].map(p=>[p,c]),v=>[v[1]*5,v[2]*5],m,(s>0)==(i>0)),m==paint)}}}
  if(cj){bx(1.44,.02,1.44*L,blk,0,1.06,-1.27*L);for(const s of[-1,1])add(new T.Mesh(new T.BoxGeometry(.05,.05,1.5*L),plas)).position.set(s*.76,1.075,-1.27*L);bx(1.5,.05,.05,plas,0,1.075,-2.0*L);const R=[];for(let i=0;i<=20;i++){const a=i/20*Math.PI;}for(const s of[-1,1])cil(.028,.36,cromo,s*.52,1.24,-.6*L,12,.028,'y');cil(.028,1.08,cromo,0,1.42,-.6*L,12,.028,'x')}
  // antena
  {const a=cil(.004,.42,blk,-(wb(c0)-.08),F[2](c0)+.2,(c0+.08)*L,5,.003,'y');a.rotation.x=-.35}
  soldar(PG);
  // ---- ruedas
  const alu=(c,r,m=.6)=>laca({color:c,reflectivity:r,shininess:120,specular:0xffffff},.9,0,m),M={neg:blk,cromo,linea:new T.MeshBasicMaterial({color:[0,0xb9bdb6,0xe2ae1e,0xd8291a][Q('go')]}),met:[alu(0x6f777a,.05,.3),alu(0x9aa2a6,.12),alu(0x828a8e,.12),alu(0xa8741a,.12),alu(0x1b1f21,.09,.3),alu(0xc4cacc,.06,.3),cromo]},disco=laca({color:0x6b7274,reflectivity:.2,shininess:60,specular:0xffffff},.6),pinza=laca({color:[0x3a3f42,0xb01a10,0xd09a12,0x1f7fd0][Q('fr')],emissive:[0,0x2a0502,0x2e2002,0x04182c][Q('fr')],reflectivity:.05,shininess:120},.6);
  const wh=[];for(const z of RW)for(const s of[-1,1]){const w=new T.Group,xw=ladoP(z,AY+AR)+.0-.118*(1+Q('go')*.07)+(ancho?.01:-.012),spin=new T.Group;spin.add(rueda(Q('ll'),s,M,Q('go')));const rd=.15+Q('fr')*.014,d=new T.Mesh(new T.CylinderGeometry(rd,rd,.018,30).rotateZ(Math.PI/2),disco);d.position.x=s*.0;spin.add(d);if(Q('fr')>1)for(let i=0;i<12;i++){const a=i/12*TAU,h=new T.Mesh(new T.CircleGeometry(.007,6).rotateY(s*Math.PI/2),mNegro);h.position.set(s*.0095,Math.cos(a)*rd*(i%2?.72:.88),Math.sin(a)*rd*(i%2?.72:.88));spin.add(h)}fundir(spin);w.add(spin);const pz=caja(.045,.16+Q('fr')*.012,.085,pinza,s*.02,.02,.125,w);w.position.set(s*xw,AY,z*L);w.userData.spin=spin;g.add(w);wh.push(w);
    const ar=new T.Mesh(TINA,mNegro);ar.scale.set(1.25,1,1);ar.position.set(s*(ladoP(z,AY+AR)-.2),AY,z*L);b.add(ar);const f2=new T.Mesh(new T.CircleGeometry(.39,22),mNegro);f2.rotation.y=s*Math.PI/2;f2.position.set(s*(xw-.17),AY,z*L);b.add(f2)}
  fundir(b);b.children.forEach(m=>{if(m.material===vidr)m.renderOrder=1});
  const adm=(m,c,o)=>new T.MeshBasicMaterial({map:m,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}),fa=Q('fa');
  const nm=adm(SUAVE,neonC,1),n=new T.Mesh(new T.PlaneGeometry(4.8,7.4).rotateX(-Math.PI/2),nm);n.position.y=.06;n.renderOrder=5;g.add(n);const n2=n.clone();n2.scale.set(.6,1,.75);n2.position.y=.07;g.add(n2);
  const bm=new T.Mesh(new T.PlaneGeometry(11,24).rotateX(-Math.PI/2),adm(beamT,[0xffe8bd,0xcfe6ff,0xdcefff,0xbfd8ea][fa],.55));bm.position.set(0,.09,14);bm.renderOrder=5;g.add(bm);
  const q1=Fr((s0+s1)/2-.06,(v0+v1)/2,.06),hal=[-1,1].map(s=>{const h=new T.Sprite(new T.SpriteMaterial({map:SUAVE,color:[0xffe2ac,0xbfe0ff,0xcfeaff,0x9fc4da][fa],blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:fa==3?.2:.36}));h.scale.set(.8,.62,1);h.position.set(s*q1[0],q1[1],q1[2]);g.add(h);return h});
  const br=new T.Sprite(new T.SpriteMaterial({map:SUAVE,color:0xff2010,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));br.scale.set(3,1.5,1);br.position.set(0,.7,-2.1*L-.36);g.add(br);for(const s of[-1,1]){const q=new T.Sprite(br.material);q.scale.set(1.15,.62,1);q.position.set(s*.6,.66,-2.1*L-.3);g.add(q)}
  const fl=[-1,1].map(s=>{const f=new T.Sprite(new T.SpriteMaterial({map:SUAVE,color:0x4fc8ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));f.position.set(s*(es>1?.46:.48),.27,-2.6*L);f.visible=false;g.add(f);return f});
  sc.add(g);return{tu,g,b,wh,br,fl,nm,bm,hal,paint,hoja,low:[0,.045,.085][Q('su')],C:afinado(C,tu)}}

/* ---------- REFLEJO VIVO ----------
   La ciudad que rodea al jugador se dibuja chiquita en seis caras, una por cuadro: por la chapa pasan
   los faroles, los carteles y los otros autos de verdad. En calidad liviana queda una imagen fija. */
const REV_={cam:null,rt:null,i:0,on:false,tal:null};
function reflejoTaller(){const rt=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),c=new T.CubeCamera(.4,40,rt);c.position.set(0,.75,0);const v=talGira.visible,w=talEsp.visible;talGira.visible=talEsp.visible=false;TAL.add(c);/* pantallas de luz que sólo ve el reflejo, como en un estudio de fotos */const P=new T.Group,pl_=(w,h,x,y,z,col)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col,side:T.DoubleSide,fog:false}));m.position.set(x,y,z);m.lookAt(0,.7,0);P.add(m)};pl_(11,.5,0,2.1,-6.6,0xeaf6ff);pl_(11,.5,0,2.1,7.4,0xfff0d8);pl_(9,.42,-7,2.3,0,0x9fdcff);pl_(9,.42,7,2.3,0,0xffe2b0);for(const x of[-2.1,0,2.1])pl_(.45,6.5,x,4,0,0xffffff);TAL.add(P);c.updateMatrixWorld(true);c.update(ren,TAL);TAL.remove(c);TAL.remove(P);talGira.visible=v;talEsp.visible=w;REV_.tal=rt.texture;ponerReflejo(rt.texture)}
function ponerReflejo(t){if(REV_.act===t)return;REV_.act=t;for(const m of LACAS)m.envMap=t}
function reflejar(){LUZ_CH.value=mode=='menu'?1:.74;if(mode=='menu'){if(!REV_.tal)reflejoTaller();ponerReflejo(REV_.tal);return}
  if(!FX.on||save.cal==2||touch){ponerReflejo(env);return}
  if(!REV_.rt){REV_.rt=new T.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});REV_.cam=new T.CubeCamera(.6,150,REV_.rt);REV_.n=0}
  const c=REV_.cam,k=REV_.n<6?6:1;c.position.set(pl.x,(pl.y||0)+1,pl.z);c.updateMatrixWorld(true);const v=pl.car.g.visible,rv=refl.visible;pl.car.g.visible=false;refl.visible=false;const ant=ren.getRenderTarget();/* nadie puede usar el reflejo mientras se lo dibuja */for(const m of LACAS)m.envMap=env;for(let j=0;j<k;j++){const i=REV_.i=(REV_.i+1)%6;ren.setRenderTarget(REV_.rt,i);ren.clear();ren.render(sc,c.children[i])}ren.setRenderTarget(ant);for(const m of LACAS)m.envMap=REV_.act||env;REV_.n+=k;pl.car.g.visible=v;refl.visible=rv;if(REV_.n>=6)ponerReflejo(REV_.rt.texture)}
