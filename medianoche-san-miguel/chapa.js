/* SMU · carrocerías por piezas y daño.
   Cada auto rehecho trae su archivo autos/<nombre>.js con las piezas sueltas (capó, puertas, paragolpes, vidrios…) y unas guías
   de su superficie, para que las piezas de tuning de carro.js se apoyen en la chapa nueva. Los autos que todavía no tienen
   archivo siguen con la carrocería de carro.js, y también se abollan. */
let RIV_=0;function autoRival(...a){RIV_=1;try{return makeCar(...a)}finally{RIV_=0}}
// medidas de cada auto: q escala, dy y dz dónde queda, r hasta dónde llegan las guías, pv altura de las patentes, pi goznes
const M208={q:1.0338,dy:.009,dz:-.129,r:[-1.9,2.02,.18,1,.78,.6,2.02],zt:-1.835,pv:[.5,.27],fq:[.60,.79,.55,.93,.99,.985,.93,.83],cq:[.60,.80,.60,.965,.90,.965,.88,.80]};
/* Cada auto son dos archivos: el liviano con las guías carga con el juego; el completo se pide cuando hace falta ver las piezas. */
const CHPED=new Set,archChapa=n=>'autos/'+n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')+'-c.js';
function pedirChapa(n){const o=window.CHAPAS&&CHAPAS[n];if(!o||o.c||CHPED.has(n))return;CHPED.add(n);const s=document.createElement('script'),v=(document.querySelector('script[src*="chapa.js?v="]')||{src:''}).src.split('?')[1];s.src=archChapa(n)+(v?'?'+v:'');
 s.onload=()=>{try{if(!pl||!pl.car||CARS[pl.car.k==null?0:pl.car.k].n!=n||pl.car.md)return;if(mode=='menu')ponerAuto(true);else if((mode=='free'||mode=='race'&&cd>0)&&!ev.dos){const o={...pl};ponerAuto();for(const k of['x','y','z','h','vx','vz','v','w','yaw','st','sl','nit','mar','rev','name'])if(o[k]!==undefined)pl[k]=o[k];apoyar(pl)}}catch(e){console.warn(e)}};
 s.onerror=()=>{setTimeout(()=>CHPED.delete(n),4000)};document.body.append(s)}
const CHD=new Map;
function chapaDatos(n){let d=CHD.get(n);if(d!==undefined)return d;const o=window.CHAPAS&&CHAPAS[n];if(!o){CHD.set(n,null);return null}const M=o.m?{dy:0,...o.m}:M208,{q:CHQ,dy:CHDY,dz:CHDZ}=M,CHESC=(M.e||2.3)/32767*CHQ;
 const bin=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)},
  geo=([p,mat,P,N,I])=>{const a=bin(P,Int16Array);let n=bin(N,Int16Array),J=bin(I,Uint16Array),V,U;const m=a.length/3;V=new Float32Array(m*3);U=new Float32Array(m*2);const fr=2.4,vid=mat=='vidrio'||mat=='vidriofaro',top=p=='capo'||p=='techo',cl=new Uint8Array(m),uvEn=(i,k)=>{const x=V[i*3],y=V[i*3+1],z=V[i*3+2];if(!k){U[i*2]=(z+fr)*PXM/1024;U[i*2+1]=1-(768+x*PXM)/1024}else{U[i*2]=(k==1?fr-z:z+fr)*PXM/1024;U[i*2+1]=1-((k==1?256:512)-Math.min(y,1.19)*PXM)/1024}};
   for(let i=0;i<m;i++){const x=V[i*3]=a[i*3]*CHESC,y=V[i*3+1]=a[i*3+1]*CHESC+CHDY*CHQ,z=V[i*3+2]=a[i*3+2]*CHESC+CHDZ*CHQ;
    if(vid){U[i*2]=z*.9+x*.75;U[i*2+1]=y*.9}
    else uvEn(i,cl[i]=top||p=='todo'&&n[i*3+1]>19000&&y>.72?0:x>0?1:2)}
   /* la pintura tiene tres hojas: techo, lado derecho y lado izquierdo. Un triángulo que pisa dos hojas estiraba el dibujo de una a
      otra y se veía roto en el medio del baúl: cada triángulo usa una sola, y el vértice que comparte se repite con la otra hoja */
   if(!vid){const X=[],M=new Map;for(let t=0;t<J.length;t+=3){const q=[J[t],J[t+1],J[t+2]],c=q.map(i=>cl[i]);if(c[0]==c[1]&&c[1]==c[2])continue;const ar=c.filter(k=>!k).length,k=ar>1?0:V[q[0]*3]+V[q[1]*3]+V[q[2]*3]>0?1:2;for(let j=0;j<3;j++)if(c[j]!=k){const h=q[j]*3+k;let d=M.get(h);if(d==null){d=m+X.length;M.set(h,d);X.push([q[j],k])}J[t+j]=d}}
    if(X.length&&m+X.length<65536){const V2=new Float32Array((m+X.length)*3),U2=new Float32Array((m+X.length)*2),n2=new Int16Array((m+X.length)*3);V2.set(V);U2.set(U);n2.set(n);X.forEach(([i,k],e)=>{const d=m+e;for(let j=0;j<3;j++){V2[d*3+j]=V[i*3+j];n2[d*3+j]=n[i*3+j]}});V=V2;U=U2;n=n2;X.forEach(([i,k],e)=>uvEn(m+e,k))}else if(X.length)J=bin(I,Uint16Array)}
   let col=null;if(mat=='rojo'){let c=0,X=0,Y=0,Z=0,a=9,b=-9;for(let i=0;i<m;i++)if(V[i*3+2]<-1){const x=Math.abs(V[i*3]);c++;X+=x;Y+=V[i*3+1];Z+=V[i*3+2];a=Math.min(a,x);b=Math.max(b,x)}if(c)col=[X/c,Y/c,Z/c,b-a]}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(V,3));g.setAttribute('normal',new T.BufferAttribute(n,3,true));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(J,1));return{p,mat,g:fija(g),col}};
 const m2=(q)=>q.map(r=>r.map(([x,y,z])=>[x*CHQ,(y+CHDY)*CHQ,(z+CHDZ)*CHQ]));
 d={o,M,FR:m2(o.FR),TR:m2(o.TR),_c:null,_l:null,get c(){return this._c||(o.c?this._c=o.c.map(geo):null)},get l(){return this._l||(this._l=o.l.map(geo))}};
 CHD.set(n,d);return d}
/* guías de la superficie, en la medida que usa carro.js. L: largo del auto (z va dividida por L) */
function chapaDe(C,ch){const d=chapaDatos(C.n);if(!d)return null;const L=C.len,o=d.o,{q:CHQ,dy:CHDY,dz:CHDZ,r:RG}=d.M,z0=RG[0],dz_=RG[1]-RG[0],lz=dz_-(o.m?0:.02),red2=(G,a,b)=>{const m=G.length-1,n=G[0].length-1,i=clamp(a,0,1)*m,j=clamp(b,0,1)*n,I=Math.min(m-1,i|0),J=Math.min(n-1,j|0),u=i-I,v=j-J;return[I,J,u,v]},
  esc=(G,a,b)=>{const[I,J,u,v]=red2(G,a,b);return(G[I][J]*(1-u)+G[I+1][J]*u)*(1-v)+(G[I][J+1]*(1-u)+G[I+1][J+1]*u)*v},
  sup=(G,e)=>{const P=(s,v)=>{const[I,J,a,b]=red2(G,Math.abs(s),v),q=k=>(G[I][J][k]*(1-a)+G[I+1][J][k]*a)*(1-b)+(G[I][J+1][k]*(1-a)+G[I+1][J+1][k]*a)*b;return[q(0)*(s<0?-1:1),q(1),q(2)]};
   return(s,v,o=0)=>{const p=P(s,v);if(!o)return p;const h=.03,A=P(Math.min(1,Math.abs(s)+h),v),B=P(Math.max(0,Math.abs(s)-h),v),E=P(Math.abs(s),Math.min(1,v+h)),F=P(Math.abs(s),Math.max(0,v-h)),ux=A[0]-B[0],uy=A[1]-B[1],uz=A[2]-B[2],wx=E[0]-F[0],wy=E[1]-F[1],wz=E[2]-F[2];let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=Math.hypot(nx,ny,nz)||1,m=nz*e+nx*.5<0?-1:1;return[p[0]+nx/l*o*m*(s<0?-1:1),p[1]+ny/l*o*m,p[2]+nz/l*o*m]}},
  rz=z=>z*L/CHQ-CHDZ,f=i=>z=>{const q=clamp((rz(z)-z0)/dz_,0,1)*59,I=Math.min(58,q|0);return lerp(o.F[i][I],o.F[i][I+1],q-I)*CHQ+(i<2?CHDY*CHQ:0)};
 const en=!ch&&!RIV_&&!!o.c;if(!ch&&!RIV_&&!o.c)pedirChapa(C.n);
 return{d,Fr:sup(d.FR,1),Tr:sup(d.TR,-1),F:[0,f(0),f(1),f(2),f(3)],lado:(z,y)=>esc(o.LA,(rz(z)-z0)/lz,(y/CHQ-CHDY-RG[2])/(RG[3]-RG[2]))*CHQ,
  tapa:(x,z)=>(esc(o.CP,Math.abs(x)/CHQ/RG[4],(rz(z)-RG[5])/(RG[6]-RG[5]))+CHDY)*CHQ,pj:o.m&&o.m.se==2?(o.m.pz)*CHQ:0,G:en?d.c:d.l,pz:en,zt:(d.M.zt+CHDZ)*CHQ,pv:d.M.pv,po:d.M.po||0,fq:d.M.fq,cq:d.M.cq,yp:o.m?Math.min(o.m.se==2?.6:.3,(d.TR[0][0][1])+.0):.27,M:d.M}}
const goz=(n,M)=>{const D=PZD[n]||{},p=M.pi&&D.g&&M.pi[n.replace(/_[id]$/,m=>n=='paragolpe_d'?m:'')];let R=D;if(p){const e=n.startsWith('puerta')||n.startsWith('espejo')?(n.endsWith('_d')&&!/^puerta_d$/.test(n)?-1:1):1;R={...D,g:[p[0]*e*M.q,(p[1]+(M.dy||0))*M.q,(p[2]+M.dz)*M.q]}}if(M.se&&n=='vidrio_porton')R={...D,de:null,ca:.3};return R};

/* ---------- PIEZAS ----------
   gozne: punto y eje por donde cuelga; afloja y cae: cuánto golpe aguanta. */
const PZD={capo:{g:[0,.985,.755],af:.11,ca:.30},paragolpe_d:{g:[-.78,.52,1.45],af:.13,ca:.34},paragolpe_t:{g:[.74,.52,-1.72],af:.14,ca:.34},
 puerta_d_i:{g:[.86,.6,.47],af:.17,ca:.40},puerta_d_d:{g:[-.86,.6,.47],af:.17,ca:.40},puerta_t_i:{g:[.86,.6,-.47],af:.17,ca:.40},puerta_t_d:{g:[-.86,.6,-.47],af:.17,ca:.40},
 porton:{g:[0,1.37,-1.62],af:.17,ca:.46},espejo_i:{g:[.8,.97,.36],af:.05,ca:.09},espejo_d:{g:[-.8,.97,.36],af:.05,ca:.09},aleron:{g:[0,1.38,-1.6],af:.2,ca:.26},
 optica_i:{luz:1,af:.05,ca:.12},optica_d:{luz:1,af:.05,ca:.12},faro_t_i:{luz:1,af:.05,ca:.12},faro_t_d:{luz:1,af:.05,ca:.12},
 vidrio_puerta_d_i:{v:1,de:'puerta_d_i',af:.05,ca:.11},vidrio_puerta_d_d:{v:1,de:'puerta_d_d',af:.05,ca:.11},vidrio_puerta_t_i:{v:1,de:'puerta_t_i',af:.05,ca:.11},vidrio_puerta_t_d:{v:1,de:'puerta_t_d',af:.05,ca:.11},vidrio_porton:{v:1,de:'porton',af:.06,ca:.13},vidrio_cuarto_i:{v:1,af:.05,ca:.11},vidrio_cuarto_d:{v:1,af:.05,ca:.11},vidrio_parabrisas:{v:1,af:.06,ca:.3}};
// vidrio astillado: telaraña con centro y anillos
const RAJA=(()=>{let t;return()=>t||(t=tex(cv(512,512,g=>{let r=17;const R=()=>(r=(r*16807)%2147483647)/2147483647;g.clearRect(0,0,512,512);g.fillStyle='#ffffff10';g.fillRect(0,0,512,512);g.lineCap='round';for(let k=0;k<5;k++){const cx=[130,390,250,70,440][k],cy=[150,110,330,420,400][k],n=15,A=[];for(let i=0;i<n;i++)A.push(i/n*TAU+R()*.25);g.strokeStyle='#eaf6ffcc';for(const a of A){g.lineWidth=.8+R()*1.6;g.beginPath();g.moveTo(cx,cy);let x=cx,y=cy;const l=70+R()*110;for(let q=1;q<6;q++){x=cx+Math.cos(a+(R()-.5)*.18)*l*q/5;y=cy+Math.sin(a+(R()-.5)*.18)*l*q/5;g.lineTo(x,y)}g.stroke()}for(let q=1;q<5;q++){g.lineWidth=.9;g.beginPath();A.forEach((a,i)=>{const l=q*q*5+R()*7;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*l,cy+Math.sin(a)*l)});g.closePath();g.stroke()}g.fillStyle='#f4fbffaa';g.beginPath();g.arc(cx,cy,5,0,TAU);g.fill()}})),t.wrapS=t.wrapT=T.RepeatWrapping,t)})();
// pintura que se raspa: deja ver el metal en rayas a lo largo
function raspable(m){const v=m.onBeforeCompile,k0=v.toString();m.onBeforeCompile=(s,r)=>{v.call(m,s,r);s.vertexShader='attribute float raya;varying float vRy;varying vec3 vPy;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRy=raya;vPy=position;');
  s.fragmentShader='varying float vRy;varying vec3 vPy;\nfloat ruR(float a){return fract(sin(a*127.1)*43758.5);}\nfloat suR(float a){float i=floor(a),f=fract(a);return mix(ruR(i),ruR(i+1.),f*f*(3.-2.*f));}\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(vRy>.01){float q=suR(vPy.y*150.+suR(vPy.z*3.)*4.)*.6+suR(vPy.y*46.+vPy.x*9.)*.4,e=suR(vPy.z*7.+vPy.y*3.)*.5+suR(vPy.z*2.3)*.5;float k=smoothstep(.62,.86,vRy*.85+q*.42*e+.08);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.21,.22)*(.6+q*.8),k*.9);diffuseColor.rgb*=1.-.35*smoothstep(.35,.62,vRy*.85+q*.3)*(1.-k);}`)};
 m.customProgramCacheKey=()=>'ry'+k0;return m}
/* arma las piezas adentro de b (el grupo de la carrocería). X: materiales de carro.js; EX: piezas de tuning ya apoyadas */
function ponerChapa(b,MD,X,EX,ch,tu){const cap=ch==2,al=niv5(tu.al)>0,fa=niv5(tu.fa),fv=var5(tu.fa),tl=niv5(tu.tl),tv=var5(tu.tl),
  M={pintura:X.paint,negro:X.negro||(X.negro=laca({color:0x0c0d0f,reflectivity:.08,shininess:200,specular:0x999999},.9)),plastico:X.plas,vidrio:X.vidr,lentet:laca({color:0xffc8c0,reflectivity:.10,shininess:260,specular:0xffe0d8,transparent:true,opacity:.07,depthWrite:false},.3),cristalt:laca({color:0x737d80,reflectivity:.14,shininess:160,specular:0x999999},.35),vidriofaro:fa>2?laca({color:0x20262a,reflectivity:.2,shininess:320,specular:0xffffff,transparent:true,opacity:.42,depthWrite:false},1):X.lente,oscuro:X.osc||(X.osc=new T.MeshLambertMaterial({color:0x040506,side:T.DoubleSide})),cromo:X.cromo,cristal:laca({color:fa>1?0x8fb4d8:0xa9bcc4,reflectivity:.34,shininess:300,specular:0xffffff},.7),
   luz:cap?laca({color:0x9aa4a8,reflectivity:.3,shininess:200},.9):new T.MeshBasicMaterial({color:fa?[[0xffffff,0xdff0ff,0xcfe6ff,0xb8dcff,0xff5a3c],[0xffe2a0,0xffcf6a,0xffb52e,0xffa21a,0x3cff70],[0xcfe0ff,0x9cc4ff,0x7ab0ff,0x5a9aff,0xa858ff]][fv][fa-1]:0xf2f8ff}),
   rojo:cap||tl?laca({color:cap?0x5a0a08:tl>3?0x2a0606:0x6e0c08,reflectivity:.12,shininess:200},.9):new T.MeshBasicMaterial({color:tl?[[0xff2a1c,0xff4a2c,0xff1408,0xff2a1c,0xff0a2a],[0xff6a4c,0xff8a6c,0xffb0a0,0xff3020,0xff5a10],[0xb0140c,0x900c08,0xd01208,0xff1408,0xff2050]][tv][tl-1]:0xff2a1c}),rojov:laca({color:tl>2?0x1c0506:0x6a0a0a,reflectivity:.12,shininess:220,specular:0xffffff},.9),gris:X.gris,tapiz:X.tapiz,naranja:laca({color:0xc4600c,reflectivity:.12,shininess:180,specular:0xffffff},.8),plata:laca({color:0x4d5458,reflectivity:.3,shininess:120,specular:0xffffff},.8)};
 if(M.rojo.isMeshBasicMaterial){M.rojo.userData.c=M.rojo.color.clone();M.rojo.color.multiplyScalar(.72);b.userData.roj=M.rojo}
 const pz={},gr=n=>{let q=pz[n];if(!q){const D=goz(n,MD.M),g=new T.Group;g.name=n;b.add(g);q=pz[n]={n,g,L:[],d:0,e:0,D,a:0,va:0,b:0,vb:0};if(D.g){g.position.set(...D.g);g.userData.piv=D.g}}return q},
  va=(q,m)=>{if(q.D.g)m.position.set(-q.D.g[0],-q.D.g[1],-q.D.g[2]);q.g.add(m);q.L.push(m)};
 for(const{p,mat,g}of MD.G){if(p.startsWith('aleron')&&al||MD.M.cb&&(p=='paragolpe_d'&&niv5(tu.pd)||p=='paragolpe_t'&&niv5(tu.pt)))continue;const m=new T.Mesh(g,mat=='plastico'&&(p=='paragolpe_d'&&niv5(tu.pd)||p=='paragolpe_t'&&niv5(tu.pt))?M.pintura:p.startsWith('faro_t')&&mat=='vidriofaro'?M.lentet:p.startsWith('faro_t')&&mat=='cristal'?M.cristalt:M[mat]);m.userData.mt=m.material===M.pintura?'pintura':mat;if(mat.startsWith('vidrio'))m.renderOrder=1;const q=gr(p);va(q,m)}
 for(const n in EX){const e=EX[n];fundir(e);const q=gr(MD.pz?n:'todo');for(const m of[...e.children]){m.userData.mt='tuning';m.userData.liso=0;if(m.material===X.vidr||m.material===X.lente)m.renderOrder=1;va(q,m)}}
 // el vidrio de cada puerta va con su puerta
 for(const n in pz){const q=pz[n],de=q.D.de&&pz[q.D.de];if(de){b.remove(q.g);for(const m of q.L)m.position.copy(de.L[0].position);de.g.add(q.g)}}
 return pz}

/* ---------- ABOLLAR ----------
   Un golpe: [x,y,z, hacia dónde empuja x,z, radio, hondo], en el espacio del auto. Se guarda tal cual, así al volver a armar el
   auto queda igual de golpeado. La chapa dobla en pliegues grandes, no en ruido fino. */
const plg=t=>1-2*Math.abs((t%1+1)%1*2-1);
function partirTri(g,x,y,z,R,lim){/* divide los triángulos grandes cerca del golpe; por arista, así no quedan rendijas */
 for(let v=0;v<3;v++){const P=g.attributes.position.array,ix=g.index.array,E=new Map,nv=g.attributes.position.count,I=[],l2=lim*lim,A=[],lar=(a,b)=>{const dx=P[a*3]-P[b*3],dy=P[a*3+1]-P[b*3+1],dz=P[a*3+2]-P[b*3+2];if(dx*dx+dy*dy+dz*dz<l2)return 0;const mx=(P[a*3]+P[b*3])/2-x,my=(P[a*3+1]+P[b*3+1])/2-y,mz=(P[a*3+2]+P[b*3+2])/2-z;return mx*mx+my*my+mz*mz<R*R},med=(a,b)=>{const k=a<b?a*1e6+b:b*1e6+a;let m=E.get(k);if(m===undefined){m=nv+A.length;A.push([a,b]);E.set(k,m)}return m};
  for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2],p=lar(a,b)?med(a,b):-1,q=lar(b,c)?med(b,c):-1,r=lar(c,a)?med(c,a):-1,n=(p>=0)+(q>=0)+(r>=0);
   if(!n)I.push(a,b,c);else if(n==3)I.push(a,p,r,p,b,q,r,q,c,p,q,r);else if(n==1)p>=0?I.push(a,p,c,p,b,c):q>=0?I.push(a,b,q,a,q,c):I.push(a,b,r,r,b,c);else p<0?I.push(a,b,q,a,q,r,r,q,c):q<0?I.push(a,p,r,p,b,c,p,c,r):I.push(p,b,q,a,p,q,a,q,c)}
  if(!A.length)return;const N=nv+A.length;for(const k in g.attributes){const t=g.attributes[k],s=t.itemSize,o=t.array,w=new o.constructor(N*s);w.set(o);A.forEach(([a,b],i)=>{for(let j=0;j<s;j++)w[(nv+i)*s+j]=(o[a*s+j]+o[b*s+j])/2});g.setAttribute(k,new T.BufferAttribute(w,s,t.normalized))}g.setIndex(new T.BufferAttribute(N>65535?new Uint32Array(I):new Uint16Array(I),1));if(N>60000)return}}
function propia(m){if(!m.geometry.userData.fija)return m.geometry;const g=m.geometry.clone();g.userData={};if(!g.index){const n=g.attributes.position.count,I=new Uint32Array(n);for(let i=0;i<n;i++)I[i]=i;g.setIndex(new T.BufferAttribute(I,1))}return m.geometry=g}
function hundir(car,G,vivo){const[px,py,pz_,dx,dz,R,H]=G,CE=car.C.esc||1,RR=R*R;
 for(const n in car.pz){const q=car.pz[n];if(q.e==2&&q.D.g||n=='motor'||n=='interior'&&H<.12)continue;let mx=0;const flo=n=='motor'||n=='interior'?.3:n=='pasarrueda_i'||n=='pasarrueda_d'?.8:1;
  for(const m of q.L){let g=m.geometry;const bs=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);if(Math.hypot(bs.center.x-px,bs.center.y-py,bs.center.z-pz_)>bs.radius+R)continue;const mt=m.userData.mt,vi=mt.startsWith('vidrio');g=propia(m);if(!g.index){const c=g.attributes.position.count,I=new Uint32Array(c);for(let i=0;i<c;i++)I[i]=i;g.setIndex(new T.BufferAttribute(I,1))}
   if(H>.018&&(mt=='pintura'||mt=='negro'||mt=='oscuro'||mt=='tuning'||mt=='plastico'))partirTri(g,px,py,pz_,R,H>.07?.065:.09);
   const P=g.attributes.position,a=P.array,c=P.count;let ra=g.attributes.raya;if((mt=='pintura'||mt=='tuning')&&!ra){ra=new T.BufferAttribute(new Float32Array(c),1);g.setAttribute('raya',ra)}const W=new Float32Array(c);let t=0;
   for(let i=0;i<c;i++){const x=a[i*3],y=a[i*3+1],z=a[i*3+2],ex=x-px,ey=(y-py)*.8,ez=z-pz_,d2=ex*ex+ey*ey+ez*ez;if(d2>RR)continue;const k=Math.pow(1-Math.sqrt(d2)/R,1.2);if(k>mx)mx=k;W[i]=k;t=1;
    const p1=.6*plg(x*2.1+y*2.7-z*1.3+.4)+.4*plg(-x*2.6+y*1.7+z*3.1),p2=plg(x*5.3-y*4.1+z*2.2)*plg(z*4.7+y*3.3),h=H*flo*(vi?.6:mt=='oscuro'?1.45:1)+(mt=='oscuro'?.02:0),s=h*k*(1+p1*.38)+h*.18*p2*Math.sqrt(k);a[i*3]=x+dx*s;a[i*3+1]=y+h*k*(.12*plg(z*1.9-x*2.3)-.03);a[i*3+2]=z+dz*s;if(ra)ra.array[i]=Math.min(1,Math.max(ra.array[i],Math.min(1,k*(.45+H*4.5))))}
   if(!t)continue;P.needsUpdate=true;if(ra)ra.needsUpdate=true;g.boundingSphere=null;
   // normales nuevas sólo donde se movió
   const I=g.index.array,S=new Float32Array(c*3);for(let i=0;i<I.length;i+=3){const A=I[i],B=I[i+1],C=I[i+2];if(!W[A]&&!W[B]&&!W[C])continue;const ax=a[A*3],ay=a[A*3+1],az=a[A*3+2],ux=a[B*3]-ax,uy=a[B*3+1]-ay,uz=a[B*3+2]-az,wx=a[C*3]-ax,wy=a[C*3+1]-ay,wz=a[C*3+2]-az,nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;for(const j of[A,B,C]){S[j*3]+=nx;S[j*3+1]+=ny;S[j*3+2]+=nz}}
   const N=g.attributes.normal,na=N.array,e=N.normalized?32767:1;for(let i=0;i<c;i++){const k=W[i];if(!k)continue;const l=Math.hypot(S[i*3],S[i*3+1],S[i*3+2]);if(l<1e-12)continue;let x=S[i*3]/l,y=S[i*3+1]/l,z=S[i*3+2]/l;const ox=na[i*3]/e,oy=na[i*3+1]/e,oz=na[i*3+2]/e;if(x*ox+y*oy+z*oz<-.15){x=-x;y=-y;z=-z}const w=Math.min(1,k*H*60),vx=ox*(1-w)+x*w,vy=oy*(1-w)+y*w,vz=oz*(1-w)+z*w,L=Math.hypot(vx,vy,vz)||1;na[i*3]=vx/L*e;na[i*3+1]=vy/L*e;na[i*3+2]=vz/L*e}N.needsUpdate=true}
  if(mx>0&&q.D.af){const v=mx*H;q.d+=v*(vivo&&v<.012?.3:1);estadoPieza(car,q,vivo,px,pz_)}}}
function estadoPieza(car,q,vivo,px,pz_){const D=q.D,e=q.d>D.ca?2:q.d>D.af?1:0;if(e<=q.e)return;q.e=e;const c=vivo;
 if(D.v){for(const m of q.L){if(e==1){const n=m.material.clone();n.map=RAJA();n.color.set(0xffffff);n.opacity=.75;n.onBeforeCompile=m.material.onBeforeCompile;LACAS.add(n);n.color.setHex(0xaeb8bd);m.material=n}else m.visible=false}if(c){suena('vid',e==2?.5:.25,e==2?.9:1.3);if(e==2)vidriada(c,q)}return}
 if(D.luz){for(const m of q.L){const t=m.userData.mt;if(e==1&&t=='vidriofaro'){const n=m.material.clone();n.map=RAJA();n.opacity=.6;n.onBeforeCompile=m.material.onBeforeCompile;LACAS.add(n);m.material=n}if(e==2){if(t=='vidriofaro'||t=='tuning')m.visible=false;if(t=='luz'||t=='rojo')m.material=LUZROTA}}
  if(e==2&&q.n.startsWith('optica')){const h=car.hal[q.n.endsWith('_i')?1:0];if(h)h.visible=false;if(car.hal.every(x=>!x.visible))car.bm.material.opacity*=.35}if(c){suena('vid',e==2?.35:.18,1.1);if(e==2)vidriada(c,q)}return}
 if(e==1){q.a=q.n=='capo'?.1:q.n.startsWith('puerta')?.12:q.n=='porton'?.1:.05;if(c&&c===pl)avisoPieza(q.n,1)}
 if(e==2){if(c&&mode!='menu')soltarPieza(c,q);else q.g.visible=false;if(c&&c===pl)avisoPieza(q.n,2)}}
const LUZROTA=new T.MeshLambertMaterial({color:0x1a1d1f});
const NOMP={capo:['Se levantó el capó','Perdiste el capó'],paragolpe_d:['Se aflojó el paragolpes','Perdiste el paragolpes'],paragolpe_t:['Se aflojó el paragolpes de atrás','Perdiste el paragolpes de atrás'],puerta:['Se abrió una puerta','Perdiste una puerta'],porton:['Se abrió el baúl','Perdiste el portón'],espejo:['','Perdiste un espejo'],aleron:['Se aflojó el alerón','Perdiste el alerón']};
function avisoPieza(n,e){const t=NOMP[n]||NOMP[n.split('_')[0]];if(t&&t[e-1]&&mode!='menu')avisar(t[e-1],1.3)}
function vidriada(c,q){const v=new T.Vector3;(q.L[0].geometry.boundingSphere||(q.L[0].geometry.computeBoundingSphere(),q.L[0].geometry.boundingSphere));v.copy(q.L[0].geometry.boundingSphere.center);c.car.b.localToWorld(v);if(typeof trozosVidrio=='function')trozosVidrio(v.x,v.y,v.z,c.vx||0,c.vz||0)}
function trozosVidrio(x,y,z,vx,vz){if(save.cal==2)return;for(let k=0;k<14;k++){if(TZ.L.length>=TZ.N)TZ.L.shift();TZ.L.push({ti:2,e:rz(.025,.08),x:x+rz(-.3,.3),y:y+rz(-.15,.15),z:z+rz(-.3,.3),vx:rz(-2.5,2.5)+vx*rz(.4,.9),vy:rz(.5,3),vz:rz(-2.5,2.5)+vz*rz(.4,.9),a:rz(0,6),b:rz(0,6),va:rz(-14,14),vb:rz(-14,14),t:rz(3,5),c:TZV})}}
/* pieza que se cae: queda en la calle con su propio movimiento */
const CAID=[];function soltarPieza(c,q){const g=q.g,W=new T.Matrix4;c.car.g.updateMatrixWorld(true);W.copy(g.matrixWorld);g.parent.remove(g);sc.add(g);W.decompose(g.position,g.quaternion,g.scale);const s=Math.sin(c.h),k=Math.cos(c.h),D=q.D.g,l=Math.sign(D[0])||(Math.random()<.5?1:-1);
 CAID.push({g,q,vx:(c.vx||0)*.72+k*l*rz(1,2.6),vy:q.n=='capo'?rz(3.6,5):rz(1,2.4),vz:(c.vz||0)*.72-s*l*rz(1,2.6),wx:q.n=='capo'?-rz(3,5):rz(-3,3),wy:rz(-2.5,2.5),wz:rz(-3,3),t:26,so:0});if(CAID.length>7){const v=CAID.shift().g;v.parent&&v.parent.remove(v)}suena('n2',.5,.8)}
function caidas(dt){for(let i=CAID.length-1;i>=0;i--){const o=CAID[i],g=o.g;o.t-=dt;if(o.t<0){g.parent&&g.parent.remove(g);CAID.splice(i,1);continue}if(o.so>2)continue;o.vy-=13*dt;g.position.x+=o.vx*dt;g.position.y+=o.vy*dt;g.position.z+=o.vz*dt;const y=suelo(g.position.x,g.position.z,pl&&pl.tun)+(o.q.n.startsWith('puerta')?.1:o.q.n=='capo'?.05:.16);if(g.position.y<y){g.position.y=y;const v=Math.hypot(o.vx,o.vz);if(o.vy<-1.5&&pl){const d=Math.hypot(g.position.x-pl.x,g.position.z-pl.z);if(d<50)suena('plas',clamp(-o.vy*.06,.08,.4)*(1-d/55),.6,lado(g.position.x,g.position.z),.1)}if(v>4&&Math.random()<.5)chispas(g.position.x,g.position.z,2);o.vy*=-.28;const f=Math.exp(-dt*(v>2?1.6:6));o.vx*=f;o.vz*=f;o.wy*=Math.exp(-dt*1.4);o.wx*=.86;o.wz*=.86;/* se acuesta */const pu=o.q.n.startsWith('puerta'),e=new T.Euler().setFromQuaternion(g.quaternion,'YXZ'),tz=pu?(e.z>0?Math.PI/2:-Math.PI/2):0;e.x+=(0-e.x)*Math.min(1,dt*7);e.z+=(tz-e.z)*Math.min(1,dt*7);g.quaternion.setFromEuler(e);if(v<.3)o.so+=dt*4}
  if(o.so<1){const q=new T.Quaternion().setFromEuler(new T.Euler(o.wx*dt,o.wy*dt,o.wz*dt));g.quaternion.premultiply(q)}}}
function limpiarCaidas(){for(const o of CAID)o.g.parent&&o.g.parent.remove(o.g);CAID.length=0}
/* lo que quedó flojo se mueve con el auto: el capó flamea con el viento, las puertas se abren en las curvas y el paragolpes arrastra */
function piezasFlojas(c,dt){const P=c.car.pz;if(!P||!c.car.md)return;const v=Math.abs(c.v||0),la=clamp(-(c.w||0)*v*.05,-1.4,1.4),ac=clamp((c.ax||0)*.03,-.7,.7),t=reloj;for(const n in P){const q=P[n];if(q.e!=1||!q.D.g)continue;const d=Math.min(dt,.04),res=(k,fr,ob,lo,hi)=>{q.va+=((ob-q.a)*k-q.va*fr)*d;q.a+=q.va*d;if(q.a<lo){q.a=lo;if(q.va<-1.2&&c===pl&&v>3)suena('plas',Math.min(.3,-q.va*.06),.7,0,.12);q.va*=-.3}if(q.a>hi){q.a=hi;q.va*=-.3}};
  if(n=='capo'){res(26,3,.09+clamp((v-8)*.012,0,.34)+Math.sin(t*17)*v*.0009-ac*.1,.03,.62);q.g.rotation.x=-q.a}
  else if(n.startsWith('puerta')){const s=n.endsWith('_i')?1:-1;res(5,1.6,.16+s*la*.9+ac*.5-v*.0035,.02,1.05);q.g.rotation.y=-s*q.a}
  else if(n=='porton'){res(16,2.4,.14+ac*.3+Math.sin(t*13)*v*.0008,.03,.7);q.g.rotation.x=c.car.se==2?-q.a*1.9:q.a}
  else if(n.startsWith('paragolpe')){res(60,5,.10+Math.sin(t*23+c.x)*v*.0011,.02,.17);const s=n=='paragolpe_d'?1:-1;q.g.rotation.z=-s*q.a;q.g.rotation.y=s*q.a*.35;if(c===pl&&v>12&&Math.random()<d*9){const h=c.h,f=n=='paragolpe_d'?1.7:-1.9,l=s*.7;chispas(c.x+Math.sin(h)*f+Math.cos(h)*l,c.z+Math.cos(h)*f-Math.sin(h)*l,3)}}
  else if(n.startsWith('espejo')){q.g.rotation.z=(n.endsWith('_i')?-1:1)*(.9+Math.sin(t*19)*Math.min(.25,v*.01))}
  else if(n=='aleron')q.g.rotation.z=.07+Math.sin(t*21)*v*.0006}}

/* ---------- CUENTA DEL DAÑO ----------
   save.dan[auto] = {z:[frente, izquierda, derecha, atrás] de 0 a 1, g:[golpes]}. Es sólo a la vista: el auto maneja siempre igual. */
const DAN_MAX=26,danoDe=k=>save.dan&&save.dan[k]||null,danoOn=()=>save.dno??1;// se apaga en Ajustes
function danoNivel(D){return D?clamp(D.z[0]*.4+(D.z[1]+D.z[2])*.2+D.z[3]*.2,0,1):0}
function danoSuma(c,G,f){const k=c.car.k,s=save.dan||(save.dan={}),D=s[k]||(s[k]={z:[0,0,0,0],g:[]}),[px,,pz_,,,,H]=G,v=Math.max(0,f-6)*.0088;if(Math.abs(pz_)>1.25||Math.abs(px)<.6)D.z[pz_>0?0:3]=Math.min(1,D.z[pz_>0?0:3]+v);if(Math.abs(px)>.45)D.z[px>0?1:2]=Math.min(1,D.z[px>0?1:2]+v*.8);
 // muchos golpes chicos en el mismo lugar cuentan como uno
 const i=D.g.findIndex(q=>Math.hypot(q[0]-px,q[2]-pz_)<.22&&q[6]<=H+.01);if(i>=0&&D.g.length>12)D.g.splice(i,1);D.g.push(G);if(D.g.length>DAN_MAX){let m=0;D.g.forEach((q,j)=>{if(q[6]<D.g[m][6])m=j});D.g.splice(m,1)}}
/* el auto se arregla solo al terminar: largar() y aMenu() llaman a arreglar(). Correr con el auto chocado resta reputación, sin bajar nunca de nivel */
const danoHay=k=>{const D=danoOn()&&danoDe(k);return!!(D&&D.g.length)},danoPct=k=>danoHay(k)?Math.round(danoNivel(danoDe(k))*100):0,autoSano=k=>danoPct(k)<6;
const danoResta=k=>danoHay(k)?Math.max(danoPct(k)<1?0:10,Math.round(danoNivel(danoDe(k))*90)*5):0;
function restaRep(v){const N=nivelDe(save.xp),t=Math.min(v,N.n>=NMAX?v:Math.floor(N.r*pide(N.n)+.5));save.xp-=t;return t}
function danoAplicar(car,k){car.k=k;const D=danoDe(k);if(!D||!danoOn())return;for(const G of D.g)if(car.pz)hundir(car,G,null);else abollaVieja(car,G);if(car.pz&&car.md){const c={car,v:0,w:0,ax:0,x:0,z:0,h:0};for(let i=0;i<40;i++)piezasFlojas(c,.03)}}
function arreglar(k){if(save.dan)delete save.dan[k]}
/* la entrada desde los choques. nx,nz: hacia afuera de lo golpeado; f: velocidad del golpe */
function abollar(c,nx,nz,f,e=0){if(f<4||!danoOn()&&c===pl||(c.abT||0)>reloj)return;c.abT=reloj+.16;const s=Math.sin(c.h),k=Math.cos(c.h),x=-(nx*k-nz*s),z=-(nx*s+nz*k);if(c===pl&&z<-.5)f*=.6;/* que te choquen de atrás no es culpa tuya */if(f<4)return;const E=c.car.C.esc||1,LZ=Math.max(1.6,c.car.C.len*2.1-.03),t=Math.min(.86/Math.max(.001,Math.abs(x)),LZ/Math.max(.001,Math.abs(z)));
 let px=clamp(x*t,-.86,.86),pz_=clamp(z*t+(Math.abs(x)>.6?e*1.25:0),-LZ,LZ);if(Math.abs(z)>.75)px=clamp(px+rz(-.45,.45),-.8,.8);const r2=v=>Math.round(v*1e3)/1e3,G=[r2(px),r2(f>9?rz(.42,.62):rz(.4,.7)),r2(pz_),r2(-x),r2(-z),r2(.42+Math.min(.62,f*.02)),r2(clamp(.006+(f-4)*.0062,.006,.19))];
 if(c.car.pz)hundir(c.car,G,c);else abollaVieja(c.car,G);
 if(c===pl&&(mode=='race'||mode=='free')&&!ev.dos&&!PREST)danoSuma(c,G,f)}
