/* SMU (San Miguel Underground) · pista: guías en las curvas, cortes de calle, cosas que vuelan, agarre del piso y abolladuras. */

/* ---------- GUÍAS EN LAS CURVAS ----------
   Del lado de afuera de cada esquina que se dobla va una defensa curva: acompaña la trayectoria en vez de ser una pared de frente. */
const FLE=tex(cv(256,64,(g,w,h)=>{g.fillStyle='#17130a';g.fillRect(0,0,w,h);g.fillStyle='#ffb52e';for(let i=0;i<4;i++){const x=i*64+10;g.beginPath();g.moveTo(x,6);g.lineTo(x+20,6);g.lineTo(x+44,32);g.lineTo(x+20,58);g.lineTo(x,58);g.lineTo(x+24,32);g.fill()}}),true),VAL=tex(cv(128,64,(g,w,h)=>{g.fillStyle='#e8e4da';g.fillRect(0,0,w,h);g.fillStyle='#c4261d';for(let x=-64;x<w+64;x+=64){g.beginPath();g.moveTo(x,h);g.lineTo(x+32,h);g.lineTo(x+64,0);g.lineTo(x+32,0);g.fill()}}),true),MFLE=mb({map:FLE,...DS}),MVAL=mb({map:VAL,...DS});
const MURO=2.45;/* contra la línea de edificación: la vereda queda libre para abrirse en la curva */
function armarMuros(o,pasos){o.mur=[];o.giros=[];const n=pasos.length,veces=new Map;pasos.forEach(q=>veces.set(q.a,(veces.get(q.a)||0)+1));
  pasos.forEach((q,i)=>{if(o.ab&&i==n-1||veces.get(q.a)>1)return;const sig=pasos[(i+1)%n].w,nd=N[q.a],lado=w=>{const ini=w.a==q.a,p=sobre(w,ini?Math.min(12,w.len/2):w.len-Math.min(12,w.len/2)),l=Math.hypot(p.x-nd.x,p.z-nd.z)||1;return[(p.x-nd.x)/l,(p.z-nd.z)/l]},a=lado(q.w),b=lado(sig);if(Math.abs(a[0]*b[1]-a[1]*b[0])<.5)return;
    let c=0,bd=1e9;o.S.forEach((p,j)=>{const d=(p.x-nd.x)**2+(p.z-nd.z)**2;if(d<bd){bd=d;c=j}});if(bd>220)return;const p=o.S[c];if(p.tun)return;{const ox=nd.x-p.x,oz=nd.z-p.z,ol=Math.hypot(ox,oz)||1;/* si por ahí sale una variante, queda abierto */if(o.alt&&nd.w.some(w=>o.alt.has(w)&&(()=>{const d=lado(w);return(d[0]*ox+d[1]*oz)/ol>.25})()))return}const m=(nd.x-p.x)*-p.tz+(nd.z-p.z)*p.tx;if(Math.abs(m)<1.5)return;const s=Math.sign(m),R=Math.ceil(25/o.ds),h0=q.w.hw,h1=sig.hw,P=[];
    for(let k=-R;k<=R;k++){if(o.ab&&(c+k<4||c+k>o.K-5))continue;const e=o.at(c+k);if(e.tun)continue;const t=smooth(-R*.5,R*.5,k),of=(lerp(h0,h1,t)+MURO)*s,x=e.x-e.tz*of,z=e.z+e.tx*of,g=cerca(x,z,w=>!w.w||o.ways.has(w.w));P.push({x,z,i:(c+k+o.K)%o.K,s,ok:g.d<MURO+.35})}
    for(let k=1;k<P.length;k++){const u=P[k-1],v=P[k];if(!u.ok&&!v.ok)continue;const dx=v.x-u.x,dz=v.z-u.z,l=Math.hypot(dx,dz);if(l<.05)continue;
      // si la guía cae encima de otra parte del recorrido, no va
      if(o.S.some((r,j)=>{let d=Math.abs(j-u.i);if(!o.ab)d=Math.min(d,o.K-d);return d>R+8&&Math.hypot(r.x-u.x,r.z-u.z)<r.hw+2}))continue;
      o.mur.push({x:u.x,z:u.z,dx:dx/l,dz:dz/l,l,nx:dz/l*s,nz:-dx/l*s,i:u.i,s})}
    o.giros.push({i:c,s:-s,R})});
  // nada de guías cruzadas en una calle que quedó abierta como atajo
  // adentro de un edificio los puestos ya marcan el borde
  {const ad=[...o.ways].filter(w=>w.adn);if(ad.length)o.mur=o.mur.filter(m=>bordeDe(ad,m.x+m.dx*m.l/2,m.z+m.dz*m.l/2)>2.6)}
  if(o.alt&&o.alt.size)o.mur=o.mur.filter(m=>bordeDe(o.alt,m.x+m.dx*m.l/2,m.z+m.dz*m.l/2)>-.8)}
// distancia al borde de un grupo de calles: negativa adentro
function bordeDe(set,x,z){let b=99;for(const w of set)for(let k=1;k<w.p.length;k++){const p=w.p[k-1],q=w.p[k],l=Math.hypot(q.x-p.x,q.z-p.z)||1,dx=(q.x-p.x)/l,dz=(q.z-p.z)/l,u=clamp((x-p.x)*dx+(z-p.z)*dz,0,l);b=Math.min(b,Math.hypot(x-p.x-dx*u,z-p.z-dz*u)-w.hw)}return b}
// las vallas se dibujan sólo donde de verdad cierran: se les saca lo que pisa una calle abierta
function recortarVallas(o){const S=new Set([...o.ways,...(o.alt||[])]);o.val.forEach(v=>{v.tr=[];if(v.punta){v.tr.push([-v.w,v.w]);return}const n=Math.ceil(v.w*2/.6),C=[...S].filter(w=>w.p.some((p,i)=>i&&(()=>{const q=w.p[i-1],m=Math.hypot(p.x-q.x,p.z-q.z)/2;return Math.hypot((p.x+q.x)/2-v.x,(p.z+q.z)/2-v.z)<m+v.w+w.hw+3})()));let a=null;for(let i=0;i<=n;i++){const t=-v.w+i*v.w*2/n,ok=i<n&&bordeDe(C,v.x-v.dz*(t+.3),v.z+v.dx*(t+.3))>.35;if(ok&&a==null)a=t;if(!ok&&a!=null){if(t-a>1.6)v.tr.push([a,t]);a=null}}});o.val=o.val.filter(v=>v.tr.length);
 // y son macizas: cada tramo dibujado choca
 o.vmu=o.val.flatMap(v=>v.tr.map(([a,b])=>({x:v.x-v.dz*a,z:v.z+v.dx*a,dx:-v.dz,dz:v.dx,l:b-a,nx:-v.dx,nz:-v.dz})))}
// las defensas chocan siempre, se venga de donde se venga; el lado lo decide dónde está el auto, no la punta que toca
function chocarMuro(o,r,cb){const yo=Math.abs(o.x-pl.x)<2.5&&Math.abs(o.z-pl.z)<2.5;const da=(m,dos)=>{const ex=o.x-m.x,ez=o.z-m.z,u=ex*m.dx+ez*m.dz;if(u<-.15||u>m.l+.15)return;const q=ex*m.nx+ez*m.nz;if(Math.abs(q)>3.2)return;const c=yo?(pl.x-m.x)*m.nx+(pl.z-m.z)*m.nz:q,s=c<(dos?0:-.9)?-1:1;if(q*s<r){const k=r-q*s;o.x+=m.nx*k*s;o.z+=m.nz*k*s;cb&&cb(m.nx*s,m.nz*s)}};
  if(trk&&trk.mur)for(const m of trk.mur)if(Math.abs(m.x-o.x)<6&&Math.abs(m.z-o.z)<6)da(m);
  if(trk&&trk.vmu&&!pl.tun)for(const m of trk.vmu)if(Math.abs(m.x-o.x)<m.l+3&&Math.abs(m.z-o.z)<m.l+3)da(m);
  if(trk&&trk.oby)for(const m of trk.oby)if(Math.abs(m.x-o.x)<m.l+3&&Math.abs(m.z-o.z)<m.l+3)da(m,1);
  // rampas de salto: los costados y la cara de atrás son macizos
  for(const R of RAMPAS){if(!R.k||Math.abs(o.x-R.x)>14||Math.abs(o.z-R.z)>14)continue;const a=pl.x-R.x,b=pl.z-R.z,t=a*R.dx+b*R.dz,v=-a*R.dz+b*R.dx;if(Math.abs(v)>=R.w)for(const e of[-1,1])da({x:R.x+R.dx*2.2-R.dz*R.w*e,z:R.z+R.dz*2.2+R.dx*R.w*e,dx:R.dx,dz:R.dz,l:R.m-2.2,nx:-R.dz*e,nz:R.dx*e});else if(t>R.m&&pl.y-altura(pl.x,pl.z)<R.h*.6)da({x:R.x+R.dx*R.m+R.dz*R.w,z:R.z+R.dz*R.m-R.dx*R.w,dx:-R.dz,dz:R.dx,l:R.w*2,nx:R.dx,nz:R.dz})}
  // costado de la chata y de la parte alta de las rampas
  if(RMP.on&&Math.abs(o.x-RMP.x)<24&&Math.abs(o.z-RMP.z)<24&&!(yo&&pl.y-altura(pl.x,pl.z)>.42)){if(!RMP.m){const R=RMP,L=R.md+R.l*.6;RMP.m={x:R.x+R.dx*(R.uc-L)-R.dz*R.v1,z:R.z+R.dz*(R.uc-L)+R.dx*R.v1,dx:R.dx,dz:R.dz,l:L*2,nx:-R.dz,nz:R.dx}}da(RMP.m,1)}}
function dibujarMuros(o,g){const a=new Geo,b=new Geo;let u=0,ant=-9;for(const m of o.mur){if(m.i!=ant+1)u=0;ant=m.i;const B=(y,k)=>[k?m.x+m.dx*m.l:m.x,y,k?m.z+m.dz*m.l:m.z],v=u+m.l/2.4,G=m.s<0;
    // la flecha apunta para donde sigue la calle
    b.quad(B(.04,0),B(.04,1),B(.78,1),B(.78,0),[u,0,v,1],[.8,.77,.72]);const f=[G?-u:u,0,G?-v:v,1];a.quad(B(.86,0),B(.86,1),B(1.62,1),B(1.62,0),f,[1.5,1.5,1.5]);u=v}
  // flechas en el piso donde arranca cada variante
  const fl=new Geo;for(const v of o.vari||[]){if(v.fijo)continue;const w=v.w[0],ini=w.a==v.de,s=ini?1:-1;for(let k=0;k<4;k++){const u=Math.min(w.len*.8,N[v.de].r+5+k*3.4),q=sobre(w,ini?u:w.len-u),dx=q.dx*s,dz=q.dz*s,A=(f,l)=>[q.x+dx*f-dz*l,.06,q.z+dz*f+dx*l];for(const m of[-1,1])fl.flat(A(1.5,0),A(0,1.7*m),A(-.7,1.7*m),A(.8,0),null,[1.4,.75,.12])}}if(fl.i.length){const m=fl.mesh(MAT.pint);m.renderOrder=3;g.add(m)}
  const post=new Geo;o.mur.forEach((m,i)=>{if(i%2==0)post.box(m.x-m.nx*.12,m.z-m.nz*.12,0,.1,1.7,.1,0,[.16,.17,.17])});if(a.i.length)g.add(a.mesh(MFLE));if(b.i.length)g.add(b.mesh(MVAL));if(post.i.length)g.add(post.mesh(MAT.liso))}

/* ---------- DONDE TERMINA EL MAPA: calle cortada por obra ---------- */
{const g=new Geo,l=new Geo;N.forEach(n=>{if(n.w.length!=1||n.w[0].len<20||n.w[0].paseo||n.w[0]===TUN)return;const w=n.w[0],ini=n===N[w.a],p=sobre(w,ini?1.2:w.len-1.2),s=ini?1:-1,dx=p.dx*s,dz=p.dz*s,H=w.hw+1.6,at=(v,y,f=0)=>[p.x+dx*f-dz*v,y,p.z+dz*f+dx*v],n2=H/1.6;
    g.quad(at(-H,.5),at(H,.5),at(H,.82),at(-H,.82),[0,0,n2,1],[.95,.92,.85]);g.quad(at(-H,.98),at(H,.98),at(H,1.3),at(-H,1.3),[0,0,n2,1],[.95,.92,.85]);
    for(let i=0;i<=3;i++){const v=lerp(-H,H,i/3),q=at(v,0,-.1);l.box(q[0],q[2],0,.1,1.35,.5,Math.atan2(dx,dz),[.3,.3,.28]);l.box(q[0],q[2],1.35,.16,.2,.16,0,[1.5,.7,.1])}
    const h=at(0,0,-3.4);// montículo de tierra y caños de la obra
    const T0=[h[0],1.5,h[2]],K=9,R=i=>{const a=i/K*TAU,r=(i%2?1:.82);return[h[0]+(-dz*Math.cos(a)*H*.75+dx*Math.sin(a)*2.3)*r,.02,h[2]+(dx*Math.cos(a)*H*.75+dz*Math.sin(a)*2.3)*r]};for(let i=0;i<K;i++){const a=R(i),b=R((i+1)%K),k=.8+.3*(i%3)/2;l.quad(a,b,T0,T0,null,[.17*k,.13*k,.09*k],[.24*k,.18*k,.12*k])}});
  const a=g.mesh(MVAL),b=l.mesh(MAT.liso);a.frustumCulled=b.frustumCulled=false;sc.add(a,b)}

/* ---------- COSAS SUELTAS EN LA VEREDA ----------
   Conos, tachos, caballetes, sillas y cajones. Quietos no cuestan nada; al golpearlos vuelan, rebotan y quedan tirados. */
const COSA=(()=>{const G=()=>new Geo,o={};let g=G();{const K=8,an=(y,r)=>Array.from({length:K},(_,i)=>[Math.cos(i/K*TAU)*r,y,Math.sin(i/K*TAU)*r]),L=[[.03,.19,[.9,.28,.05]],[.24,.135,[.9,.28,.05]],[.25,.133,[.95,.95,.9]],[.4,.092,[.95,.95,.9]],[.41,.09,[.9,.28,.05]],[.68,.03,[.8,.24,.04]]];for(let k=1;k<L.length;k++){const a=an(L[k-1][0],L[k-1][1]),b=an(L[k][0],L[k][1]);for(let i=0;i<K;i++){const n=(i+1)%K;g.quad(a[n],a[i],b[i],b[n],null,L[k-1][2])}}g.box(0,0,0,.42,.04,.42,0,[.1,.1,.1])}o.cono={g,m:.25,r:.2,h:.68};
  g=G();g.box(0,0,.12,.52,.8,.56,0,[.05,.22,.12],[.04,.16,.09]);g.box(0,.02,.92,.58,.1,.64,0,[.04,.17,.1]);for(const s of[-1,1])g.box(s*.24,-.24,0,.07,.2,.2,0,[.03,.03,.03]);o.tacho={g,m:.9,r:.3,h:1.02};
  g=G();for(const s of[-1,1]){const A=[-.32,0,s*.26],B=[.32,0,s*.26],C=[.32,1,s*.03],D=[-.32,1,s*.03];s>0?g.quad(A,B,C,D,null,[.62,.6,.5]):g.quad(B,A,D,C,null,[.62,.6,.5]);const e=(x,y,w,h,c)=>{const z=s*(.26-.23*y+.008),z2=s*(.26-.23*(y+h)+.008),a=[x-w,y,z],b=[x+w,y,z],d=[x+w,y+h,z2],f=[x-w,y+h,z2];s>0?g.quad(a,b,d,f,null,c):g.quad(b,a,f,d,null,c)};e(0,.12,.27,.78,[.07,.09,.08]);e(0,.7,.2,.09,[.8,.62,.2]);e(-.03,.52,.17,.05,[.75,.75,.7]);e(.02,.4,.2,.05,[.75,.75,.7]);e(-.05,.28,.14,.05,[.75,.75,.7])}o.cartel={g,m:.4,r:.28,h:1};
  g=G();{const c=[.72,.73,.72];for(const x of[-.2,.2])for(const z of[-.2,.2])g.box(x,z,0,.045,.44,.045,0,c);g.box(0,0,.43,.46,.05,.46,0,c);g.box(0,-.21,.48,.44,.42,.04,0,c);for(const x of[-.22,.22])g.box(x,0,.64,.04,.04,.4,0,c)}o.silla={g,m:.22,r:.24,h:.9};
  g=G();{const c=[.45,.31,.17];for(let i=0;i<3;i++){g.box(0,-.2,i*.12,.56,.09,.03,0,c);g.box(0,.2,i*.12,.56,.09,.03,0,c);g.box(-.27,0,i*.12,.03,.09,.4,0,c);g.box(.27,0,i*.12,.03,.09,.4,0,c)}g.box(0,0,.02,.52,.02,.38,0,[.33,.22,.12]);g.box(0,0,.1,.48,.2,.34,.1,[.55,.2,.05])}o.cajon={g,m:.45,r:.24,h:.36};return o})();
const CMAX=70,CMAT=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x15130f}),CTIP=Object.keys(COSA);
for(const k of CTIP){const q=COSA[k],m=new T.Mesh;const e=q.g.mesh(CMAT).geometry;e.computeVertexNormals();e.translate(0,-q.h/2,0);q.i=new T.InstancedMesh(e,CMAT,CMAX);q.i.frustumCulled=false;q.i.count=0;sc.add(q.i)}
const cGrid=new Map,cAct=[],cMov=new Set;let cPista=[],cT=0;
const cosa=(t,x,z,a)=>({t,x,z,a,x0:x,z0:z,y:null,v:null});
W.forEach(w=>{if(w===TUN||w.paseo||w.len<44||w.t=='living_street')return;for(const s of[-1,1]){if(w.est.includes(s))continue;for(let u=w.t0+10+hash(w.i,s+90)*16,k=0;u<w.len-w.t1-9;u+=22+hash(w.i*7+k,s+91)*30,k++){const p=sobre(w,u),of=(w.hw+1.12)*s,x=p.x-p.dz*of,z=p.z+p.dx*of;if(cerca(x,z,o=>!!o.w&&o.w!==w).d<3)continue;const q=hash(w.i*13+k,s+92),h=Math.atan2(-p.dz*s,p.dx*s)+Math.PI/2,A=[];
    if(w.cen||w.av)q<.3?A.push(['cartel',0,h]):q<.55?A.push(['silla',-.5,h+.5],['silla',.55,h-2.4]):q<.75?A.push(['tacho',0,h+Math.PI/2]):q<.9&&A.push(['cajon',-.3,h],['cajon',.34,h+.3]);else q<.42?A.push(['tacho',0,h+Math.PI/2]):q<.55?A.push(['cajon',0,h+.4]):q<.63&&A.push(['cono',-.6,0],['cono',.6,0]);
    for(const[t,d,a]of A){const c=cosa(t,x+p.dx*d,z+p.dz*d,a),K=Math.floor(c.x/40)*4096+Math.floor(c.z/40);cGrid.has(K)?cGrid.get(K).push(c):cGrid.set(K,[c])}}}});
function cosasPista(o){cGrid.forEach(L=>L.forEach(c=>{if(c.y!=null){c.x=c.x0;c.z=c.z0;c.y=null;c.v=null}}));cMov.clear();cPista=[];cT=0;if(!o||ev.t=='picada')return;
  // conos delante de cada guía y una fila cerrando el vértice de adentro
  let k=0;for(const m of o.mur){if(k++%2)continue;cPista.push(cosa('cono',m.x+m.nx*.75,m.z+m.nz*.75,0))}}
const cM4=new T.Matrix4,cQ=new T.Quaternion,cE=new T.Euler,cP=new T.Vector3,c1=new T.Vector3(1,1,1);
function cosas(dt){cT-=dt;if(cT<=0){cT=.3;cAct.length=0;const X=Math.floor(pl.x/40),Z=Math.floor(pl.z/40);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const L=cGrid.get((X+i)*4096+Z+j);L&&cAct.push(...L)}for(const c of cPista)if((c.x-pl.x)**2+(c.z-pl.z)**2<19600)cAct.push(c);for(const c of cAct)if(c.y==null){c.y=altura(c.x,c.z)+COSA[c.t].h/2+.02;c.rx=c.rz=0}}
  const autos=mode=='menu'?[]:[pl,...ai.filter(a=>!a.fuera)];
  for(const a of autos){const s=Math.sin(a.h),k=Math.cos(a.h),L=2.15,A=.92,v=Math.hypot(a.vx,a.vz)||Math.abs(a.v);if(a!=pl&&Math.hypot(a.x-pl.x,a.z-pl.z)>120||v<.5)continue;
    for(const c of cAct){const dx=c.x-a.x,dz=c.z-a.z;if(dx*dx+dz*dz>8)continue;const lz=dx*s+dz*k,lx=dx*k-dz*s,q=COSA[c.t];if(Math.abs(lz)>L+q.r||Math.abs(lx)>A+q.r||Math.abs(c.y-q.h/2-a.y)>1.1||c.inm>reloj)continue;
      const VX=a==pl?a.vx:s*a.v,VZ=a==pl?a.vz:k*a.v,o=(Math.sign(lx)||1)*rr0(.05,.28)*v+lx*2;c.v={x:VX*rr0(.85,1.2)+k*o,y:1.2+v*rr0(.07,.17),z:VZ*rr0(.85,1.2)-s*o,a:rr0(-9,9),b:rr0(-6,6),c:rr0(-9,9)};c.inm=reloj+.25;c.q=0;cMov.add(c);
      if(a==pl){const f=1-q.m*.045;pl.vx*=f;pl.vz*=f;shake=Math.min(1,shake+.06+q.m*.12);c.t=='tacho'?suena('medio',.4,1.35):suena('plas',c.t=='cono'?.5:.7,c.t=='cono'?1.1:.8);if(mode=='race'||mode=='free')pl.nit=Math.min(1,pl.nit+.008)}}}
  for(const c of cMov){const v=c.v,q=COSA[c.t],piso=altura(c.x,c.z);c.x+=v.x*dt;c.z+=v.z*dt;c.y+=v.y*dt;v.y-=16*dt;c.rx+=v.a*dt;c.a+=v.b*dt;c.rz+=v.c*dt;const b=piso+q.r*.8;
    if(c.y<b){c.y=b;const f=Math.exp(-dt*4);if(v.y<-1.2){v.y*=-.36;v.a*=.6;v.c*=.6}else{v.y=0;c.q+=dt}v.x*=f;v.z*=f;v.a*=f;v.c*=f;v.b*=f;
      // al frenarse queda acostado
      if(Math.hypot(v.x,v.z)<2.5){const g=Math.round((c.rz-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2,k=1-Math.exp(-dt*9);c.rz=lerp(c.rz,g,k);c.rx=lerp(c.rx,Math.round(c.rx/TAU)*TAU,k)}}
    const n=cerca(c.x,c.z,soloVias);if(n.s&&n.d>2.5){const D=Math.hypot(c.x-n.cx,c.z-n.cz)||1,nx=(n.cx-c.x)/D,nz=(n.cz-c.z)/D,vn=v.x*nx+v.z*nz;c.x+=nx*(n.d-2.5);c.z+=nz*(n.d-2.5);if(vn<0){v.x-=nx*vn*1.4;v.z-=nz*vn*1.4}}
    if(c.q>1.6){cMov.delete(c)}}
  for(const k of CTIP)COSA[k].i.count=0;for(const c of cAct){const I=COSA[c.t].i;if(I.count>=CMAX)continue;cE.set(c.rx,c.a,c.rz,'YXZ');cM4.compose(cP.set(c.x,c.y,c.z),cQ.setFromEuler(cE),c1);I.setMatrixAt(I.count++,cM4)}for(const k of CTIP)COSA[k].i.instanceMatrix.needsUpdate=true;
  if(trk)FLE.offset.x=-(reloj*.9%1)}

/* ---------- AGARRE SEGÚN EL PISO ---------- */
const agarreVia=w=>w?w.adoq?clima==1?.74:.86:w.horm?.97:1:1;
function piso(c,dt){const n=cerca(c.x,c.z,c.tun?abajo:soloVias),w=n.s&&n.s.w,v=Math.abs(c.v),ver=n.d>.1&&!c.tun;c.adoq=!!(w&&w.adoq);c.pasto=n.d>2&&!c.tun&&!!enLibre(c.x,c.z);c.agr=c.pasto?.8:ver?.92:agarreVia(w);if(c.aire)return;
  // el adoquín hace temblar el auto; los rieles pegan un salto seco
  if(c.adoq&&v>4)c.vhu=(c.vhu||0)+Math.sin(reloj*61)*Math.min(1,v/16)*.1;
  let r=0;if(v>6)for(const p of PASO){const dx=c.x-p.x,dz=c.z-p.z;if(dx*dx+dz*dz<90&&Math.abs(dx*p.dx+dz*p.dz)<1.6)r=1}if(r&&!c.riel){c.vhu=(c.vhu||0)-.55*Math.min(1,v/20);shake=Math.min(1,shake+.1);suena('leve',.4,.6);setTimeout(()=>suena('leve',.34,.62),2600/v);}c.riel=r}

/* ---------- ABOLLADURAS ----------
   Hunde los vértices de la chapa cerca del golpe. La cuenta del daño está en chapa.js. */
function abollaVieja(car,[px,py,pz,dx,dz,R,H]){/* autos que todavía no están hechos por piezas */H=Math.min(H,.14);
  car.b.children.forEach(m=>{if(!m.isMesh||!m.material||!m.material.map||m.userData.sana)return;const G=m.geometry;if(G.userData.fija)return;const a=G.attributes.position;let tocado=false;if(!G.userData.o)G.userData.o=a.array.slice();const O=G.userData.o,rot=m.rotation.x||m.rotation.y||m.rotation.z;if(rot)return;for(let i=0;i<a.count;i++){const X=a.getX(i)+m.position.x,Y=a.getY(i)+m.position.y,Z=a.getZ(i)+m.position.z,d=Math.hypot(X-px,(Y-py)*.9,Z-pz);if(d>R||Y>1.02)continue;const w=(1-d/R)**1.4*H*(.75+.5*hash(Math.round(X*40),Math.round(Z*40))),nX=a.getX(i)+dx*w,nZ=a.getZ(i)+dz*w;a.setX(i,clamp(nX,O[i*3]-.16,O[i*3]+.16));a.setZ(i,clamp(nZ,O[i*3+2]-.18,O[i*3+2]+.18));tocado=true}if(!tocado)return;a.needsUpdate=true;
   // la malla viene en triángulos sueltos: las normales se promedian por punto original para que no quede facetada
   const n=G.attributes.normal,M=new Map,K=G.userData.w||(G.userData.w=(()=>{const w=new Int32Array(a.count),m=new Map;for(let i=0;i<a.count;i++){const k=Math.round(O[i*3]*500)+','+Math.round(O[i*3+1]*500)+','+Math.round(O[i*3+2]*500);let q=m.get(k);q===undefined&&m.set(k,q=m.size);w[i]=q}return w})()),N0=G.userData.n||(G.userData.n=n.array.slice()),A=a.array,S=[];
   for(let i=0;i<a.count;i+=3){const p=i*3,ux=A[p+3]-A[p],uy=A[p+4]-A[p+1],uz=A[p+5]-A[p+2],wx=A[p+6]-A[p],wy=A[p+7]-A[p+1],wz=A[p+8]-A[p+2],f=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];S.push(f);for(let j=0;j<3;j++){let q=M.get(K[i+j]);q||M.set(K[i+j],q=[]);q.push(f)}}
   for(let i=0;i<a.count;i++){const p=i*3,d=Math.hypot(A[p]-O[p],A[p+1]-O[p+1],A[p+2]-O[p+2]);if(d<1e-4)continue;const f=S[i/3|0],fl=Math.hypot(...f)||1;let x=0,y=0,z=0;for(const g of M.get(K[i])){const l=Math.hypot(...g)||1;if((g[0]*f[0]+g[1]*f[1]+g[2]*f[2])/l/fl>.45){x+=g[0];y+=g[1];z+=g[2]}}let l=Math.hypot(x,y,z)||1;if(x*N0[p]+y*N0[p+1]+z*N0[p+2]<0)l=-l;const w=Math.min(1,d*40),X=N0[p]*(1-w)+x/l*w,Y=N0[p+1]*(1-w)+y/l*w,Z=N0[p+2]*(1-w)+z/l*w,L=Math.hypot(X,Y,Z)||1;n.setXYZ(i,X/L,Y/L,Z/L)}n.needsUpdate=true})}

/* ---------- GENTE EN LA VEREDA ----------
   Caminan por el fondo de la vereda. Si un auto se sube, se meten para adentro. Tres mallas repetidas: cuerpo y cada pierna. */
const VECI=['h','m','g'].map(n=>{const i=tandaGente(n,110,MGEN);sc.add(i);return i});
const ROPA=[[.55,.1,.09],[.1,.18,.42],[.6,.6,.58],[.12,.12,.13],[.5,.42,.2],[.14,.36,.22],[.55,.32,.45],[.7,.55,.42]].map(c=>new T.Color(...c)),genGrid=new Map;
W.forEach(w=>{if(w===TUN||w.paseo||w.len<40||w.t=='living_street')return;const pa=gentePor(w);for(const s of[-1,1])for(let u=w.t0+5,k=0;u<w.len-w.t1-5&&!(w.gem&&s!=w.mano);u+=6.5,k++){const q=hash(w.i*17+k,s+120);if(q>pa)continue;const p=sobre(w,u);if(cerca(p.x-p.dz*(w.hw+2.1)*s,p.z+p.dx*(w.hw+2.1)*s,o=>!!o.w&&o.w!==w&&!o.w.paseo).d<.7)continue;const g=1+(q<pa*.35?1:0);for(let j=0;j<g;j++){const o={w,s,u:u+j*.75,of:w.hw+2.02+.28*hash(k*3+j,w.i),d:q*1e4%2<1?1:-1,v:q<pa*.3?0:.9+hash(k,w.i+j)*.6,f:q*50,c:(q*991+j*3|0)%8,t:.92+.14*hash(j,k),l0:w.t0+4,l1:w.len-w.t1-4},K=Math.floor(p.x/60)*4096+Math.floor(p.z/60);genGrid.has(K)?genGrid.get(K).push(o):genGrid.set(K,[o])}}});
const gM=new T.Matrix4;
function gente(dt){const L=[],n=save.cal==2||touch&&save.cal==0?30:150;if(!(pl.tun||mode=='menu'&&!(typeof MC!='undefined'&&MC.on))){const X=Math.floor(pl.x/60),Z=Math.floor(pl.z/60);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const g=genGrid.get((X+i)*4096+Z+j);g&&L.push(...g)}}for(const I of VECI)I.count=0;let k=0;for(const o of L){if(k>=n)break;if(clima==1&&o.c%3==0)continue;const w=o.w;if(o.v){o.u+=o.v*o.d*dt;if(o.u>o.l1||o.u<o.l0)o.d*=-1}const p=sobre(w,o.u);{const ex=p.x-p.dz*o.of*o.s-pl.x,ez=p.z+p.dx*o.of*o.s-pl.z,q=mode!='menu'&&ex*ex+ez*ez<(5+Math.abs(pl.v||0)*.45)**2&&(pl.cor>.03||ex*ex+ez*ez<9);o.hu=clamp((o.hu||0)+(q?4.5:-1.2)*dt,0,1.7)}const of=o.of+o.hu;if(o.hu>1.6)continue;const x=p.x-p.dz*of*o.s,z=p.z+p.dx*of*o.s;if((x-pl.x)**2+(z-pl.z)**2>17000)continue;const y=altura(x,z)+.13,h=o.v?Math.atan2(p.dx*o.d,p.dz*o.d):Math.atan2(p.dz*o.s,-p.dx*o.s)+(o.c-4)*.12;gM.makeRotationY(h).setPosition(x,y,z);const e=o.t*(o.c%3==2?.90:o.c%3==1?.95:1);gM.scale(cP.set(e,e,e));const I=VECI[o.c%3],q=I.count++,A=I.geometry.attributes.aP.array;I.setMatrixAt(q,gM);I.setColorAt(q,ROPA[(o.c+(o.f|0))%8]);A[q*4]=o.v?1:o.c%5==3?5:0;A[q*4+1]=o.f;A[q*4+2]=o.v;A[q*4+3]=hash(o.c*13+(o.f*7|0),w.i);k++}
  CUER.t.value=(CUER.t.value+dt)%2000;for(const I of VECI){I.visible=I.count>0;I.instanceMatrix.needsUpdate=I.geometry.attributes.aP.needsUpdate=true;if(I.instanceColor)I.instanceColor.needsUpdate=true}}
/* Cierres: donde el borde de la pista corta una calle que se ve libre (la otra calzada de una avenida, la punta de una esquina)
   va una defensa de chapa. Así nunca hay una pared que no se vea. */
function cierres(o,g){const G=new Geo,no=s=>!!s.w&&!s.w.paseo&&s.w!==TUN&&!s.on,ab=(x,z)=>cerca(x,z,no).d<-.3&&!enEdif(x,z),va=(x,z)=>o.val.some(v=>Math.hypot(v.x-x,v.z-z)<16&&v.tr.some(([a,b])=>{const u=clamp(-(x-v.x)*v.dz+(z-v.z)*v.dx,a,b);return Math.hypot(v.x-v.dz*u-x,v.z+v.dx*u-z)<.7}))||o.mur.some(m=>{const u=clamp((x-m.x)*m.dx+(z-m.z)*m.dz,0,m.l);return Math.hypot(m.x+m.dx*u-x,m.z+m.dz*u-z)<.6}),
  // lo que queda del otro lado de una valla no se alcanza
  tras=(x,z)=>o.vmu.some(m=>{const ex=x-m.x,ez=z-m.z,u=ex*m.dx+ez*m.dz,q=ex*m.nx+ez*m.nz;return u>.9&&u<m.l-.9&&q<.2&&q>-9}),
  sirve=(x,z,nx,nz)=>{const d=cerca(x,z,activos).d;return d>1.3&&d<2.4&&!enLibre(x,z)&&[1,2.2,3.4].some(t=>ab(x+nx*t,z+nz*t))&&!va(x,z)&&!tras(x,z)},
  C=[];const tira=L=>{let c=[];const fin=()=>{if(c.length>1)C.push(c);c=[]};L.forEach(q=>{if(q&&sirve(...q))c.push(q);else fin()});fin()};
  for(const w of new Set([...o.ways,...(o.alt||[])])){if(w.paseo||w.adn||w===TUN)continue;for(const s of[-1,1]){const L=[];for(let u=0;u<=w.len;u+=1.2){const p=sobre(w,u),v=w.hw+1.82;L.push([p.x-p.dz*v*s,p.z+p.dx*v*s,-p.dz*s,p.dx*s])}tira(L)}}
  o.nodos.forEach(i=>{const n=N[i],R0=(SEG.find(s=>!s.w&&s.ni===i)||n).r+1.82,q=Math.max(16,Math.ceil(TAU*R0)),L=[];for(let k=0;k<=q+4;k++){const a=k/q*TAU,c=Math.cos(a),e=Math.sin(a);L.push([n.x+c*R0,n.z+e*R0,c,e])}tira(L)});
  const k0=[.5,.52,.54],k1=[.3,.31,.33];C.forEach(c=>{for(let i=1;i<c.length;i++){const[a,b]=[c[i-1],c[i]],q=(p,y,d)=>[p[0]+p[2]*d,y,p[1]+p[3]*d];for(const[y0,y1,d0,d1,e]of[[.42,.55,0,.05,k0],[.55,.63,.05,.05,k1],[.63,.76,.05,0,k0]]){G.quad(q(a,y0,d0),q(b,y0,d0),q(b,y1,d1),q(a,y1,d1),null,e);G.quad(q(b,y0,d0),q(a,y0,d0),q(a,y1,d1),q(b,y1,d1),null,e.map(v=>v*.8))}if(i%2){G.box(a[0]+a[2]*.12,a[1]+a[3]*.12,0,.09,.78,.09,Math.atan2(a[2],a[3]),k1);const z=q(a,.6,-.02),w=.1,tx=-a[3],tz=a[2];G.quad([z[0]-tx*w,.55,z[2]-tz*w],[z[0]+tx*w,.55,z[2]+tz*w],[z[0]+tx*w,.63,z[2]+tz*w],[z[0]-tx*w,.63,z[2]-tz*w],null,[1.5,.35,.08]);G.quad([z[0]+tx*w,.55,z[2]+tz*w],[z[0]-tx*w,.55,z[2]-tz*w],[z[0]-tx*w,.63,z[2]-tz*w],[z[0]+tx*w,.63,z[2]+tz*w],null,[1.5,.35,.08])}}});
  o.cim=C.flatMap(c=>c.slice(1).map((b,i)=>{const a=c[i],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return{x:a[0],z:a[1],dx:dx/l,dz:dz/l,l}}));
  if(G.i.length)g.add(G.mesh(MAT.liso));o.cie=C.length}

/* ---------- ATAJOS: los caminos abiertos que acortan de verdad llevan señal de desvío en la esquina, flechas en el piso y línea en el mapa ----------
   e.ata: [desde, hasta] elige el atajo a mano (puntos del mapa); si no, valen las variantes que acorten más de 25 m.
   De cada uno se guarda dónde se entra (i0), la mitad del camino (m) y cuánto acorta (g). */
const ATJ={m:null,hit:null,ok:0};
function atajosDe(e,o){if(e.ata&&!o.ab){const P=e.ata.map(q=>({x:q[0],z:q[1]})),n=P.length,A=i=>i<0?{x:2*P[0].x-P[1].x,z:2*P[0].z-P[1].z}:i>=n?{x:2*P[n-1].x-P[n-2].x,z:2*P[n-1].z-P[n-2].z}:P[i],p=[];
  for(let i=0;i<n-1;i++){const[a,b,c,d]=[A(i-1),A(i),A(i+1),A(i+2)],m=Math.max(1,Math.round(Math.hypot(c.x-b.x,c.z-b.z)/4)),f=(k,u)=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u);for(let t=0;t<m;t++)p.push({x:f('x',t/m),z:f('z',t/m)})}p.push({...P[n-1]});
  let L=0;p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],l=Math.hypot(b.x-a.x,b.z-a.z)||1;q.dx=(b.x-a.x)/l;q.dz=(b.z-a.z)/l;if(i)L+=Math.hypot(q.x-a.x,q.z-a.z)});o.vari=[{w:[{hw:3.3}],p,L,fijo:1}]}
 for(const v of o.vari){let u=v.de,L=v.L||0;if(!v.fijo){v.p=[];for(const w of v.w){const ini=w.a==u,n=Math.max(1,Math.round(w.len/4));for(let k=0;k<n;k++){const q=sobre(w,ini?k*w.len/n:w.len-k*w.len/n);v.p.push({x:q.x,z:q.z,dx:ini?q.dx:-q.dx,dz:ini?q.dz:-q.dz})}L+=w.len;u=ini?w.b:w.a}}
  const pg=q=>{let d=1e9,k=0;o.S.forEach((p,i)=>{const e=(p.x-q.x)**2+(p.z-q.z)**2;if(e<d){d=e;k=i}});return k};v.i0=pg(v.fijo?v.p[0]:N[v.de]);v.i1=pg(v.fijo?v.p[v.p.length-1]:N[u]);let d=v.i1-v.i0;if(!o.ab&&d<0)d+=o.K;v.g=Math.round(d*o.ds-L);v.m=v.p[v.p.length>>1];v.at=v.g>25}}
function atajoCartel(o,g){/* señal vial de desvío: rombo amarillo con flecha, en un poste de la esquina, del tamaño de las de verdad */if(!ATJ.m)ATJ.m=[-1,1].map(d=>new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,color:0xd8d8d8,map:tex(cv(128,128,(c,w,h)=>{const r=(k,q)=>{c.fillStyle=q;c.beginPath();c.moveTo(64,k);c.lineTo(128-k,64);c.lineTo(64,128-k);c.lineTo(k,64);c.fill()};r(2,'#14120c');r(7,'#f2b91d');c.save();c.translate(64,64);c.scale(d,1);c.strokeStyle='#14120c';c.lineWidth=11;c.lineJoin='round';c.beginPath();c.moveTo(-15,30);c.lineTo(-15,2);c.quadraticCurveTo(-15,-12,0,-12);c.lineTo(10,-12);c.stroke();c.fillStyle='#14120c';c.beginPath();c.moveTo(8,-29);c.lineTo(30,-12);c.lineTo(8,5);c.fill();c.restore()}))}));
 const fl=new Geo;for(const v of o.vari){if(!v.at)continue;const r=o.at(v.i0-3),z=Math.sign(-v.p[Math.min(4,v.p.length-1)].dx*r.tz+v.p[Math.min(4,v.p.length-1)].dz*r.tx)||1,/* lado para el que se dobla: se apoya en la vereda de ese lado, un poco antes de la esquina */k=o.at(v.i0-Math.round(((v.w[0].hw||4)+7)/o.ds)),x=k.x-k.tz*(k.hw+1)*z,y=k.z+k.tx*(k.hw+1)*z,Y=altura(x,y),m=new T.Mesh(new T.PlaneGeometry(1.05,1.05),ATJ.m[z>0?1:0]);m.position.set(x,2.45+Y,y);m.rotation.y=Math.atan2(-k.tx,-k.tz);g.add(m);caja(.07,2.5,.07,lam(0x8c9296,0x15171a),x+k.tx*.05,1.25+Y,y+k.tz*.05,g);
  // en un atajo elegido a mano las flechas acompañan todo el camino
  if(v.fijo)for(let i=2;i<v.p.length-3;i+=i<8?2:6){const p=v.p[i],A=(f,l)=>[p.x+p.dx*f-p.dz*l,.07,p.z+p.dz*f+p.dx*l];for(const m of[-1,1])fl.flat(A(1.5,0),A(0,1.5*m),A(-.7,1.5*m),A(.8,0),null,[1.5,.85,.14])}}
 if(fl.i.length){const m=fl.mesh(MAT.pint);m.renderOrder=3;g.add(m)}}
// metros que faltan para la entrada del próximo atajo
const atajoCerca=()=>{let m=1e9,r=null;if(trk&&trk.vari)for(const v of trk.vari){if(!v.at)continue;let d=v.i0-pl.idx;if(!trk.ab&&d<0)d+=trk.K;d*=trk.ds;if(d>=0&&d<m){m=d;r=v}}ATJ.v=r;return m};
// metros que le faltan al atajo por el que vas
const atajoFalta=()=>{let m=1e9,r=1e9;for(const v of trk.vari)if(v.at)v.p.forEach((p,i)=>{const d=(p.x-pl.x)**2+(p.z-pl.z)**2;if(d<m){m=d;r=(v.p.length-1-i)*4}});return m<400?r:1e9};
function atajo(){if(mode!='race'||!trk||!trk.vari||ev.t=='picada')return;if(!pl.lejos){if(ATJ.hit){const v=ATJ.hit;ATJ.hit=null;let d=pl.idx-v.i0;if(!trk.ab&&d<0)d+=trk.K;if(d*trk.ds>v.g){ATJ.ok++;avisar('¡Atajo! '+v.g+' metros menos',2);suena('elige',.4,1.2,0,.25)}}return}
 for(const v of trk.vari)if(v.at&&(pl.x-v.m.x)**2+(pl.z-v.m.z)**2<400)ATJ.hit=v}
