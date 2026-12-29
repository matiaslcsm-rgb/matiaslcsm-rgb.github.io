/* Medianoche San Miguel · la ciudad: calles, edificios, luces y consultas de espacio.
   Los datos vienen de mapa.js (MAPA) y lugares.js (LUGARES). x = este, z = sur, en metros; (0,0) = centro de la plaza. */
const $=i=>document.getElementById(i),T=window.THREE,TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,angd=a=>Math.atan2(Math.sin(a),Math.cos(a));
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0];
const hash=(a,b=0)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

/* ---------- MAPA ---------- */
const corto=n=>n.replace('Avenida ','Av. ').replace('Presidente Juan Domingo','Pte.').replace('Presidente Arturo Umberto','Pte.').replace('Doctor Ricardo','Dr. R.').replace('Concejal','Conc.').replace('Coronel Luis María','Cnel.').replace('Coronel L. M.','Cnel.').replace('Coronel','Cnel.').replace('Maestro Ángel','Mtro.').replace('Domingo Faustino','D. F.').replace('Monseñor Arnoldo','Mons.').replace('General Juan Gregorio','Gral.').replace('General','Gral.').replace('Teniente','Tte.').replace('Intendente J.','Int.').replace('Intendente','Int.').replace('César Horacio','C. H.').replace('Sargento','Sgto.').replace('Sir Alexander','A.');
const N=[],W=[],SEG=[],GS=40,grid=new Map();
for(let i=0;i<MAPA.nodes.length;i+=2)N.push({x:MAPA.nodes[i]/2,z:MAPA.nodes[i+1]/2,w:[]});
const dec=a=>{const o=[];let x=0,z=0;for(let i=0;i<a.length;i+=2){x+=a[i];z+=a[i+1];o.push({x:x/2,z:z/2})}return o};
// Mano de cada calle, leída en OpenStreetMap: rumbo de circulación. Las que no están se toman como doble mano.
const NE=[.67,-.74],SO=[-.67,.74],NO=[-.76,-.65],SE=[.76,.65],MANO={'España':NE,'Belgrano':NE,'Italia':NE,'Sargento Cabral':NE,'Concejal Tribulato':SO,'Coronel Charlone':SO,'Rodríguez Peña':SO,'Las Heras':SO,'Avenida Presidente Juan Domingo Perón':NO,'Urquiza':NO,'Muñoz':NO,'Paunero':NO,'Monseñor Arnoldo Blois':NO,'Farías':NO,'Zuviría':NO,'Domingo Faustino Sarmiento':SE,'Serrano':SE,"Maestro Ángel D'Elía":SE,'Leandro N. Alem':SE,'José María Paz':SE};
MAPA.ways.forEach((w,i)=>{const t=MAPA.types[w[1]],a=w[2],b=w[3],p=[N[a],...dec(w[4]),N[b]].map(q=>({x:q.x,z:q.z})),name=MAPA.names[w[0]],o={i,name,s:corto(name),t,hw:MAPA.hw[w[1]],a,b,p,av:t=='primary'||t=='secondary',on:true,len:0,mano:0};
  for(let k=1;k<p.length;k++)o.len+=Math.hypot(p[k].x-p[k-1].x,p[k].z-p[k-1].z);const d=MANO[name];if(d)o.mano=(p[p.length-1].x-p[0].x)*d[0]+(p[p.length-1].z-p[0].z)*d[1]>0?1:-1;W.push(o);N[a].w.push(o);if(a!=b)N[b].w.push(o)});
W.forEach(o=>{for(let k=1;k<o.p.length;k++){const p=o.p[k-1],q=o.p[k],l=Math.hypot(q.x-p.x,q.z-p.z)||.01;SEG.push({w:o,x:p.x,z:p.z,dx:(q.x-p.x)/l,dz:(q.z-p.z)/l,l,r:o.hw,on:true})}});
N.forEach(n=>{n.r=Math.max(4,...n.w.map(w=>w.hw));n.av=n.w.filter(w=>w.av).length;if(n.w.length>1)SEG.push({n,x:n.x,z:n.z,dx:1,dz:0,l:0,r:(n.r+1.7)*1.46-1.7,on:true})});
SEG.forEach(s=>{const e=24,x0=Math.min(s.x,s.x+s.dx*s.l)-e,x1=Math.max(s.x,s.x+s.dx*s.l)+e,z0=Math.min(s.z,s.z+s.dz*s.l)-e,z1=Math.max(s.z,s.z+s.dz*s.l)+e;for(let x=Math.floor(x0/GS);x<=Math.floor(x1/GS);x++)for(let z=Math.floor(z0/GS);z<=Math.floor(z1/GS);z++){const k=x*4096+z;let c=grid.get(k);c||grid.set(k,c=[]);c.push(s)}});
const NR={d:0,cx:0,cz:0,s:null};
// distancia al borde de la calle más cercana (negativa = adentro). f filtra tramos.
function cerca(x,z,f){let bd=1e9,b=null,bx=0,bz=0;const c=grid.get(Math.floor(x/GS)*4096+Math.floor(z/GS));if(c)for(const s of c){if(f&&!f(s))continue;const u=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.l),cx=s.x+s.dx*u,cz=s.z+s.dz*u,d=Math.hypot(x-cx,z-cz)-s.r;if(d<bd){bd=d;b=s;bx=cx;bz=cz}}NR.d=bd;NR.s=b;NR.cx=bx;NR.cz=bz;return NR}
const soloVias=s=>!!s.w,activos=s=>s.on;
function calle(x,z,h){let bd=1e9,b=null;const c=grid.get(Math.floor(x/GS)*4096+Math.floor(z/GS))||[];for(const s of c){if(!s.w)continue;const u=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.l),d=Math.hypot(x-s.x-s.dx*u,z-s.z-s.dz*u)-Math.abs(s.dx*Math.sin(h)+s.dz*Math.cos(h))*5;if(d<bd){bd=d;b=s}}return b&&b.w}
const PARK=MAPA.parks.map(p=>{const q=dec(p[2]),b=[1e9,-1e9,1e9,-1e9];q.forEach(v=>{b[0]=Math.min(b[0],v.x);b[1]=Math.max(b[1],v.x);b[2]=Math.min(b[2],v.z);b[3]=Math.max(b[3],v.z)});return{k:p[0],n:p[1],p:q,b}});
const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i].z>z)!=(p[j].z>z)&&x<(p[j].x-p[i].x)*(z-p[i].z)/(p[j].z-p[i].z)+p[i].x)c=!c;return c};
const enParque=(x,z)=>PARK.some(p=>x>p.b[0]&&x<p.b[1]&&z>p.b[2]&&z<p.b[3]&&dentro(p.p,x,z));

/* ---------- MOTOR 3D ---------- */
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance',stencil:true});
let PR=Math.min(devicePixelRatio||1,1.75);ren.setPixelRatio(PR);
const sc=new T.Scene(),FOG=0x16211f;sc.fog=new T.Fog(FOG,40,430);sc.background=new T.Color(FOG);
const cam=new T.PerspectiveCamera(62,1,.3,1600);
sc.add(new T.HemisphereLight(0xa8c4d0,0x4a3018,.75));{const s=new T.DirectionalLight(0xffc37a,.85);s.position.set(40,90,30);sc.add(s)}
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,rep)=>{const t=new T.CanvasTexture(c);t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const TIP='"Barlow Condensed","Arial Narrow",Impact,sans-serif';
class Geo{constructor(){this.p=[];this.u=[];this.c=[];this.i=[]}
  quad(a,b,c,d,u,lo,hi){const p=this.p,n=p.length/3,t=u||U01;lo=lo||BL;const h=hi||lo;p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],d[0],d[1],d[2]);this.u.push(t[0],t[1],t[2],t[1],t[2],t[3],t[0],t[3]);for(let k=0;k<4;k++){const q=k<2?lo:h;this.c.push(q[0],q[1],q[2])}this.i.push(n,n+1,n+2,n,n+2,n+3)}
  flat(a,b,c,d,u,col){ // cara hacia arriba
    const s=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);if(s>=0)this.quad(a,b,c,d,u,col);else this.quad(b,a,d,c,u&&[u[2],u[1],u[0],u[3]],col)}
  box(x,z,y,w,h,d,ry,col,top){const s=Math.sin(ry),c=Math.cos(ry),q=(u,v)=>[x+u*c+v*s,z-u*s+v*c],A=[q(-w/2,-d/2),q(w/2,-d/2),q(w/2,d/2),q(-w/2,d/2)];for(let i=0;i<4;i++){const a=A[(i+1)%4],b=A[i],k=i%2?.85:1,cc=[col[0]*k,col[1]*k,col[2]*k];this.quad([a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]],null,cc)}this.flat([A[0][0],y+h,A[0][1]],[A[1][0],y+h,A[1][1]],[A[2][0],y+h,A[2][1]],[A[3][0],y+h,A[3][1]],null,top||col)}
  mesh(m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return new T.Mesh(g,m)}}
const U01=[0,0,1,1],BL=[1,1,1];
{const c=cv(8,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#060b10');l.addColorStop(.3,'#0c1719');l.addColorStop(.47,'#2b2c20');l.addColorStop(.52,'#16211f');l.addColorStop(1,'#16211f');g.fillStyle=l;g.fillRect(0,0,w,h)});
 const s=new T.Mesh(new T.SphereGeometry(1400,24,24),new T.MeshBasicMaterial({map:tex(c),side:T.BackSide,fog:false,depthWrite:false}));s.renderOrder=-20;sc.add(s);sc.userData.sky=s}

/* ---------- TEXTURAS ---------- */
function asfalto(av){return tex(cv(256,512,(g,w,h)=>{const im=g.createImageData(w,h),n=[];for(let i=0;i<14;i++)n.push([R()*w,R()*h,rr(16,58)]);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let p=0;for(const[a,b,r]of n){const dx=Math.min(Math.abs(x-a),w-Math.abs(x-a)),dy=Math.min(Math.abs(y-b),h-Math.abs(y-b));p=Math.max(p,1-Math.hypot(dx*1.5,dy*.8)/r)}const k=22+R()*16,i=(y*w+x)*4;im.data[i]=k+3;im.data[i+1]=k+4;im.data[i+2]=k+4;im.data[i+3]=228-90*clamp(p*2,0,1)}
  g.putImageData(im,0,0);if(av==2){g.fillStyle='#cfc9a8cc';for(const x of[.27,.5,.73])g.fillRect(w*x-2,0,4,h*.42)}else if(av){g.fillStyle='#cfc9a8cc';for(const x of[.25,.75])g.fillRect(w*x-2,0,4,h*.45);g.fillStyle='#e0a83acc';g.fillRect(w*.5-5,0,3,h);g.fillRect(w*.5+3,0,3,h)}}),true)}
const ADOQ=tex(cv(256,256,g=>{g.fillStyle='#0f1010';g.fillRect(0,0,256,256);for(let j=0;j<16;j++)for(let i=-1;i<9;i++){const k=34+R()*26|0;g.fillStyle=`rgb(${k+6},${k+3},${k})`;g.fillRect(i*32+(j%2)*16+1.5,j*16+1.5,29,13)}}),true);
const BALD=tex(cv(128,128,g=>{g.fillStyle='#6b6a62';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const k=90+R()*22|0;g.fillStyle=`rgb(${k},${k-2},${k-10})`;g.fillRect(i*16+1,j*16+1,14,14)}}),true);
// 0 revoque, 1 ladrillo con balcones, 2 torre clara con franjas, 3 vidriado
const LUZ=['#ffd28a','#ffe2b0','#cfe6ff','#ffbe6a','#fff0cf'];
const PARED=[0,1,2,3].map(k=>tex(cv(512,512,(g,w,h)=>{const b=[[82,79,72],[92,50,36],[98,96,88],[40,50,56]][k];g.fillStyle=`rgb(${b})`;g.fillRect(0,0,w,h);
  if(k==1)for(let y=0;y<h;y+=8){g.fillStyle='#0003';g.fillRect(0,y,w,1.5);for(let x=(y/8%2)*8;x<w;x+=16){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,150,110'},${R()*.12})`;g.fillRect(x,y,15,7)}}
  for(let i=0;i<700;i++){g.fillStyle=`rgba(0,0,0,${R()*.08})`;g.fillRect(R()*w,R()*h,rr(2,30),rr(2,60))}
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const X=x*128,Y=y*128,on=R()<.36,c=on?pick(LUZ):'#0f171b';
    if(k==0){g.fillStyle='#2b2925';g.fillRect(X+28,Y+26,72,66);g.fillStyle=c;g.fillRect(X+33,Y+31,29,56);g.fillRect(X+66,Y+31,29,56);if(R()<.55){g.fillStyle='#8d8878cc';g.fillRect(X+33,Y+31,62,rr(8,46))}g.fillStyle='#a8a292';g.fillRect(X+24,Y+92,80,5)}
    else if(k==1){g.fillStyle='#17130f';g.fillRect(X+14,Y+18,100,92);g.fillStyle=c;g.fillRect(X+18,Y+22,44,84);g.fillRect(X+66,Y+22,44,84);if(on&&R()<.5){g.fillStyle='#0008';g.fillRect(X+66,Y+22,44,84)}g.fillStyle='#b9b1a0';g.fillRect(X+4,Y+100,120,9);g.fillStyle='#6d675c';for(let i=0;i<15;i++)g.fillRect(X+7+i*8,Y+76,2,24);g.fillRect(X+4,Y+74,120,3)}
    else if(k==2){g.fillStyle='#4f5553';g.fillRect(X,Y+100,128,14);g.fillStyle='#23282a';g.fillRect(X+20,Y+22,88,70);g.fillStyle=c;g.fillRect(X+24,Y+26,38,62);g.fillRect(X+66,Y+26,38,62)}
    else{g.fillStyle='#18262d';g.fillRect(X+3,Y+4,122,104);if(on||R()<.2){g.fillStyle=c+'cc';g.fillRect(X+6,Y+8,56,96);if(R()<.6)g.fillRect(X+66,Y+8,56,96)}g.fillStyle='#707a7c';g.fillRect(X,Y+110,128,6);g.fillRect(X+62,Y+4,3,104)}}}),true));
// Rubros: el orden es el de MAPA.sigs. Los nombres propios de los comercios no se usan.
const RUB={farmacia:['FARMACIA','#3dff9a','#06301c'],banco:['BANCO','#7fc4ff','#0a2446'],pizzeria:['PIZZERÍA','#ff5a36','#2a0d06'],bar:['BAR','#ff3d7f','#26081a'],cafe:['CAFÉ','#ffc266','#2c1808'],hamburguesas:['HAMBURGUESAS','#ffdf3d','#7a1410'],parrilla:['PARRILLA','#ff9d2e','#3b1500'],kiosco:['KIOSCO 24 HS','#ffdf3d','#b3121f'],supermercado:['SUPERMERCADO','#fff','#b3121f'],almacen:['ALMACÉN','#ffe9b0','#1c4a2a'],ropa:['INDUMENTARIA','#fff','#2a2a33'],peluqueria:['PELUQUERÍA','#ff9be0','#33103a'],ferreteria:['FERRETERÍA','#ffd000','#1a2b52'],taller:['TALLER MECÁNICO','#ffb52e','#20242a'],repuestos:['REPUESTOS','#fff','#a3160f'],automotores:['AUTOMOTORES','#7fe3ff','#0c1c2c'],gym:['GYM','#c8f135','#141a08'],celulares:['CELULARES','#c8f135','#1d2a05'],libreria:['LIBRERÍA','#fff','#6a1fb0'],inmobiliaria:['INMOBILIARIA','#fff','#0f5a4a'],veterinaria:['VETERINARIA','#a6ffcf','#0b3a34'],clinica:['CENTRO MÉDICO','#dff6ff','#0d5a86'],instituto:['INSTITUTO','#ffe9b0','#472015'],hotel:['HOTEL','#37d6ff','#0b1a2a'],jugueteria:['JUGUETERÍA','#ffef5a','#c2215a'],'florería':['FLORERÍA','#ffb3d9','#1d4a24'],'estacion de servicio':['ESTACIÓN DE SERVICIO','#fff','#0d47a1'],teatro:['TEATRO','#ffd27a','#4a0b12'],galeria:['GALERÍA','#ffd27a','#26313a'],iglesia:['TEMPLO','#fff3d0','#3a3222'],local:['LOCAL','#ffe9b0','#30343a'],heladeria:['HELADERÍA','#ff7ad1','#3a0b2b']};
const SG=MAPA.sigs.map(s=>RUB[s]||RUB.local),NSG=SG.length,CEL=48; // 32 rubros + 6 persianas + 10 frentes de casa
const BRI=SG.map(s=>'#'+new T.Color(s[1]).multiplyScalar(.42).getHexString());
const celda=i=>{const x=(i%4)/4,y=1-((i>>2)+1)/12;return[x+.002,y+.0015,x+.248,y+1/12-.0015]};
function atlasLocales(){return cv(2048,3072,g=>{for(let i=0;i<CEL;i++){const s=SG[i];g.save();g.translate((i%4)*512,(i>>2)*256);g.beginPath();g.rect(0,0,512,256);g.clip();g.fillStyle=['#38352f','#2f3233','#3b302a'][i%3];g.fillRect(0,0,512,256);
  if(s){const l=g.createLinearGradient(0,70,0,256);l.addColorStop(0,'#fff0c9');l.addColorStop(1,'#8d6f42');g.fillStyle=l;g.fillRect(22,78,300,178);g.fillRect(350,78,140,178);for(let k=0;k<26;k++){g.fillStyle=`hsla(${R()*360},55%,42%,.8)`;g.fillRect(30+R()*270,150+(k%3)*32,rr(8,26),24)}g.fillStyle='#1c1a17';for(const x of[22,120,220,318,350,486])g.fillRect(x,78,5,178);
    g.fillStyle=s[2];g.fillRect(8,8,496,62);g.strokeStyle=s[1];g.lineWidth=4;g.strokeRect(12,12,488,54);let f=50;do g.font=`italic 800 ${f--}px ${TIP}`;while(g.measureText(s[0]).width>460);g.textAlign='center';g.textBaseline='middle';g.shadowColor=s[1];g.shadowBlur=9;g.fillStyle=s[1];g.fillText(s[0],256,41);g.shadowBlur=0;g.fillText(s[0],256,41)}
  else if(i<NSG+6){g.fillStyle='#4e5353';g.fillRect(24,44,210,212);g.fillStyle=pick(['#51463a','#3f4a58','#5a3b35']);g.fillRect(262,44,220,212);for(let y=44;y<256;y+=9){g.fillStyle='#0004';g.fillRect(24,y,458,3)}g.lineWidth=9;g.lineCap='round';for(let k=0;k<3;k++){g.strokeStyle=`hsl(${R()*360},70%,52%)`;g.beginPath();let x=rr(40,90)+k*130,y=170;g.moveTo(x,y);for(let q=0;q<5;q++)g.quadraticCurveTo(x+rr(-10,40),y+rr(-70,60),x+=rr(12,30),y=rr(120,220));g.stroke()}}
  else{const c=[[120,112,96],[134,96,74],[96,108,104],[142,130,104],[108,92,92],[88,96,112],[130,122,112],[116,82,66],[126,128,110],[100,86,76]][i-NSG-6];g.fillStyle=`rgb(${c})`;g.fillRect(0,0,512,256);g.fillStyle='#0003';g.fillRect(0,214,512,42);g.fillStyle='#fff1';g.fillRect(0,0,512,14);const L=pick(LUZ),on=R()<.6;
    g.fillStyle=['#5a3d28','#3c4a42','#6b6f70'][i%3];g.fillRect(40,70,66,186);g.fillStyle='#0004';g.fillRect(48,84,50,60);g.fillRect(48,156,50,80);g.fillStyle='#e8d9b0';g.fillRect(112,96,8,14);g.fillStyle='#1d2224';g.fillRect(150,84,120,100);g.fillStyle=on?L:'#131a1d';g.fillRect(156,90,108,88);g.fillStyle='#23282a';for(let x=156;x<266;x+=12)g.fillRect(x,84,3,100);g.fillRect(150,132,120,3);
    if(i%2){g.fillStyle='#474c4c';g.fillRect(310,72,170,184);g.fillStyle='#0004';for(let y=72;y<256;y+=14)g.fillRect(310,y,170,3)}else{g.fillStyle='#1d2224';g.fillRect(320,84,130,100);g.fillStyle=R()<.5?pick(LUZ):'#131a1d';g.fillRect(326,90,118,88);g.fillStyle='#8d8878';g.fillRect(326,90,118,rr(10,70))}}
  g.restore()}})}
const LOC=tex(atlasLocales()),VERT=['BAR','HOTEL','GYM','TATTOO','PARKING','POOL','CAFÉ','AUDIO'].map((s,i)=>[s,['#ff3d7f','#37d6ff','#c8f135','#ff5a36','#5b8cff','#3dff9a','#ffc266','#d27bff'][i]]);
const NEO=tex(cv(1024,512,g=>VERT.forEach((s,i)=>{g.save();g.translate(i*128,0);g.fillStyle='#0b0d10';g.fillRect(6,6,116,500);g.strokeStyle=s[1];g.lineWidth=7;g.shadowColor=s[1];g.shadowBlur=18;g.strokeRect(14,14,100,484);g.fillStyle=s[1];g.textAlign='center';g.textBaseline='middle';const n=s[0].length,h=440/n;g.font=`800 ${Math.min(96,h*1.05)}px ${TIP}`;[...s[0]].forEach((c,k)=>{g.fillText(c,64,36+h*(k+.5));g.fillText(c,64,36+h*(k+.5))});g.restore()})));
const NOM=[...new Set(W.filter(w=>w.name).map(w=>w.s))],nomI=new Map(NOM.map((n,i)=>[n,i])),FIL=Math.ceil(NOM.length/4);
const CHA=tex(cv(2048,2048,(g,w,h)=>{const H=h/FIL;NOM.forEach((s,i)=>{g.save();g.translate((i%4)*512,(i>>2)*H);g.fillStyle='#174a9c';g.fillRect(2,2,508,H-4);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(7,7,498,H-14);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let f=H*.66;do{g.font=`700 ${f}px ${TIP}`;f-=2}while(g.measureText(s).width>474);g.fillText(s,256,H*.54);g.restore()})}));
const SUAVE=tex(cv(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.18,'#ffffff99');r.addColorStop(.5,'#ffffff22');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,128,128)}));
document.fonts&&Promise.all(['italic 800 50px "Barlow Condensed"','700 40px "Barlow Condensed"'].map(f=>document.fonts.load(f))).then(()=>{if(document.fonts.check('italic 800 50px "Barlow Condensed"')){const o=seed;seed=99;LOC.image=atlasLocales();LOC.needsUpdate=true;seed=o}}).catch(()=>{});

/* ---------- MATERIALES ----------
   El reflejo del asfalto mojado: 1) la calle marca el stencil, 2) la ciudad espejada se dibuja sólo ahí,
   3) el piso se dibuja fuera de esa marca, 4) el asfalto semitransparente va encima. */
const mb=(o,s)=>new T.MeshBasicMaterial(Object.assign({vertexColors:true},o)),DS={side:T.DoubleSide};
const espejo=m=>{const k=m.clone();k.stencilWrite=true;k.stencilRef=1;k.stencilFunc=T.EqualStencilFunc;return k};
const MAT={mask:mb({colorWrite:false,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp,vertexColors:false}),
  av:mb({map:asfalto(1),transparent:true}),a1:mb({map:asfalto(2),transparent:true}),ca:mb({map:asfalto(0),transparent:true}),ad:mb({map:ADOQ}),pint:mb({transparent:true,opacity:.75,depthWrite:false}),
  ver:mb({map:BALD}),liso:mb(DS),loc:mb({map:LOC,...DS}),neo:mb({map:NEO}),cha:mb({map:CHA}),prop:new T.MeshLambertMaterial({vertexColors:true}),
  luz:mb({map:SUAVE,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),cable:new T.LineBasicMaterial({color:0x0a0d0d}),
  piso:mb({stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc})};
PARED.forEach((t,i)=>MAT['p'+i]=mb({map:t,...DS}));
const ESP={};for(const k of['p0','p1','p2','p3','liso','loc','neo'])ESP[k]=espejo(MAT[k]);
const chispa=op=>new T.ShaderMaterial({uniforms:{t:{value:SUAVE},h:{value:600},o:{value:op},tin:{value:new T.Color(1,1,1)},far:{value:430}},vertexShader:'attribute float size;attribute vec3 color;varying vec3 c;varying float f;uniform float h,far;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);f=clamp(1.-(-m.z)/far,0.,1.);gl_PointSize=min(size*h/max(-m.z,1.),240.);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform sampler2D t;uniform float o;uniform vec3 tin;varying vec3 c;varying float f;void main(){gl_FragColor=vec4(c*tin*texture2D(t,gl_PointCoord).a*f*o,1.);}',transparent:true,blending:T.AdditiveBlending,depthWrite:false});
const PM=[],mk=o=>{const m=chispa(o);PM.push(m);return m},GL=mk(.8),GE=mk(.45),SA=mk(1),SB=mk(1);GE.stencilWrite=true;GE.stencilRef=1;GE.stencilFunc=T.EqualStencilFunc;
const puntos=(a,m)=>{const g=new T.BufferGeometry(),p=[],c=[],s=[],k=new T.Color;a.forEach(q=>{p.push(q.x,q.y,q.z);k.set(q.c);c.push(k.r,k.g,k.b);s.push(q.s)});g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('size',new T.Float32BufferAttribute(s,1));return new T.Points(g,m)};
const mundo=new T.Group,refl=new T.Group;refl.scale.y=-1;sc.add(mundo,refl);

/* ---------- ZONAS (se arman cerca del auto y se sueltan lejos) ---------- */
const ZT=180,ZONA=new Map(),zk=(x,z)=>Math.floor(x/ZT)*4096+Math.floor(z/ZT);
const cel=(x,z)=>{const k=zk(x,z);let c=ZONA.get(k);c||ZONA.set(k,c={k,x:(Math.floor(x/ZT)+.5)*ZT,z:(Math.floor(z/ZT)+.5)*ZT,b:[],w:[],n:[],r:[],pk:[],on:null});return c};
const EDG=26,EG=new Map(),TORRE=[];// índice fino de edificios para saber si hay pared detrás de la vereda
const BLD=MAPA.b.map((a,i)=>{const p=dec(a.slice(4));let x=0,z=0;p.forEach(q=>{x+=q.x;z+=q.z});x/=p.length;z/=p.length;const o={i,k:a[0],f:a[1],r:a[2],s:a[3],p,x,z};if(o.f>=11)TORRE.push(o);else cel(x,z).b.push(o);
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;p.forEach(q=>{x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z)});for(let u=Math.floor(x0/EDG);u<=Math.floor(x1/EDG);u++)for(let v=Math.floor(z0/EDG);v<=Math.floor(z1/EDG);v++){const k=u*4096+v;let c=EG.get(k);c||EG.set(k,c=[]);c.push(o)}return o});
const enEdif=(x,z)=>(EG.get(Math.floor(x/EDG)*4096+Math.floor(z/EDG))||[]).some(b=>dentro(b.p,x,z));
W.forEach(w=>{const m=w.p[w.p.length>>1],a=w.p.length==2?{x:(w.p[0].x+w.p[1].x)/2,z:(w.p[0].z+w.p[1].z)/2}:m;cel(a.x,a.z).w.push(w)});N.forEach(n=>n.w.length&&cel(n.x,n.z).n.push(n));PARK.forEach(p=>cel((p.b[0]+p.b[1])/2,(p.b[2]+p.b[3])/2).pk.push(p));
const RIEL=MAPA.rail.map(r=>({n:r[0],p:dec(r[1])}));RIEL.forEach(r=>{for(let i=1;i<r.p.length;i++){const p=r.p[i-1],q=r.p[i],l=Math.hypot(q.x-p.x,q.z-p.z),n=Math.max(1,Math.ceil(l/60));for(let k=0;k<n;k++){const a={x:lerp(p.x,q.x,k/n),z:lerp(p.z,q.z,k/n)},b={x:lerp(p.x,q.x,(k+1)/n),z:lerp(p.z,q.z,(k+1)/n)};cel((a.x+b.x)/2,(a.z+b.z)/2).r.push([a,b])}}});
// pasos a nivel: donde una vía cruza una calle
const PASO=[];SEG.forEach(s=>{if(!s.w||!s.l)return;RIEL.forEach(r=>{for(let i=1;i<r.p.length;i++){const p=r.p[i-1],ex=r.p[i].x-p.x,ez=r.p[i].z-p.z,D=s.dx*ez-s.dz*ex;if(Math.abs(D)<1e-6)continue;const t=((p.x-s.x)*ez-(p.z-s.z)*ex)/D,u=((p.x-s.x)*s.dz-(p.z-s.z)*s.dx)/D;if(t>=0&&t<=s.l&&u>=0&&u<=1){const x=s.x+s.dx*t,z=s.z+s.dz*t;if(!PASO.some(q=>Math.hypot(q.x-x,q.z-z)<16))PASO.push({x,z,dx:s.dx,dz:s.dz,hw:s.w.hw})}}})});
const v3=(p,y)=>[p.x,y,p.z];
const COLC=[[1.15,1.05,.88],[.95,1,1.02],[1.12,.9,.76],[.9,1.02,.92],[1.2,1.14,.92],[1.02,.92,.95],[1.1,1.1,1.08]];
const DS1=b=>Math.hypot(b.x,b.z);
function edificio(b,G,gl){const h=hash(b.i,3),n=b.p.length,H=b.f<=1?(b.k==1||b.k==9?2.7:b.k==8?6:3.6):b.f*3+.5,cen=DS1(b)<520,alto=b.f>=5,tipo=alto?(h<.42?1:h<.8?2:3):0,tk=.72+h*.36,base=COLC[(h*97|0)%COLC.length],col=base.map(v=>v*tk),lo=col.map(v=>v*1.22),hi=col.map(v=>v*(b.f>6?.62:.86)),gris=(b.k==1||b.k==8||b.k==9),pc=gris?[.26,.27,.27]:[.3*col[0],.29*col[1],.26*col[2]];let y0=0,frente=0;
  for(let i=0;i<n;i++){const p=b.p[i],q=b.p[(i+1)%n],dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz);if(l<.4)continue;const nx=dz/l,nz=-dx/l,mx=(p.x+q.x)/2,mz=(p.z+q.z)/2,e=cerca(mx,mz,soloVias);let cara=false;if(e.s&&e.d<11){const D=Math.hypot(e.cx-mx,e.cz-mz)||1;cara=((e.cx-mx)*nx+(e.cz-mz)*nz)/D>.6}
    // vista desde afuera, la izquierda es q
    const a=q,c=p;y0=0;
    if(cara&&l>2.6&&!gris){const av=e.s.w.av,loc=b.s>=0||b.k==2||(cen&&(av||hash(b.i,9)<.42)&&b.k!=5)||(av&&hash(b.i,5)<.6),m=Math.max(1,Math.round(l/7.5)),y1=loc?4:Math.min(H,3.4);frente++;
      for(let k=0;k<m;k++){const u=k/m,v=(k+1)/m,A={x:lerp(a.x,c.x,u),z:lerp(a.z,c.z,u)},B={x:lerp(a.x,c.x,v),z:lerp(a.z,c.z,v)};let s;const g=hash(b.i*7+k,i);if(loc)s=b.s>=0&&k==(m>>1)?b.s:g<.34?NSG+(g*17.6|0):[0,2,3,4,6,7,9,10,10,11,12,17,18,19,30,10,31][(g-.34)*25.7|0];else s=NSG+6+(hash(b.i,k)*10|0);
        G.loc.quad(v3(A,.1),v3(B,.1),v3(B,y1),v3(A,y1),celda(s),loc?(s<NSG?[1.05,1.02,.96]:[.9,.85,.75]):[.92*col[0],.9*col[1],.86*col[2]]);if(loc&&s<NSG)gl.push({x:(A.x+B.x)/2+nx*1.1,y:2,z:(A.z+B.z)/2+nz*1.1,c:BRI[s],s:6})}
      y0=y1;
      if(loc&&(av||cen)&&hash(b.i,i+20)<.3){const m=.2+.6*h,P={x:lerp(a.x,c.x,m),z:lerp(a.z,c.z,m)},Q={x:P.x+nx*1.4,z:P.z+nz*1.4},s=hash(b.i,31)*8|0,y=4.3,hh=3.4+h*1.6,uv=[s/8,0,(s+1)/8,1],w=[1.2,1.2,1.2];G.neo.quad(v3(P,y),v3(Q,y),v3(Q,y+hh),v3(P,y+hh),uv,w);G.neo.quad(v3(Q,y),v3(P,y),v3(P,y+hh),v3(Q,y+hh),uv,w);gl.push({x:Q.x,y:y+hh/2,z:Q.z,c:VERT[s][1],s:12})}}
    if(H<=y0+.15)continue;
    if((cara||(alto&&l>5)||(b.f>1&&l>5&&hash(b.i,i)<.35))&&!gris){const U=Math.max(1,Math.round(l/3.3))/4,V=Math.max(1,Math.round((H-y0)/3))/4,o=(hash(b.i,i)*4|0)/4,r=(hash(b.i,i+50)*4|0)/4;G['p'+tipo].quad(v3(a,y0),v3(c,y0),v3(c,H),v3(a,H),[o,r,o+U,r+V],lo,hi)}
    else G.liso.quad(v3(a,y0),v3(c,y0),v3(c,H),v3(a,H),null,pc,pc.map(v=>v*.7))}
  // techo
  const tc=b.r==1?[.2,.09,.06]:b.r==2?[.14,.155,.16]:[.085,.09,.09];
  if(b.r==1&&b.f<=2&&n<=7&&!gris){const Y=H+1.5;for(let i=0;i<n;i++){const p=b.p[i],q=b.p[(i+1)%n],k=.75+.5*hash(i,b.i),c=tc.map(v=>v*k);G.liso.quad(v3(q,H-.1),v3(p,H-.1),[b.x,Y,b.z],[b.x,Y,b.z],null,c)}}
  else{const t=T.ShapeUtils.triangulateShape(b.p.map(q=>new T.Vector2(q.x,q.z)),[]);const L=G.liso,o=L.p.length/3;b.p.forEach(q=>{L.p.push(q.x,H,q.z);L.u.push(0,0);L.c.push(...tc)});t.forEach(f=>L.i.push(o+f[0],o+f[1],o+f[2]))}
  if(!gris&&b.f<4&&hash(b.i,77)<.3){G.prop.box(b.x+.8,b.z+.5,H,.1,1.1,.1,0,[.25,.25,.25]);G.prop.box(b.x+.8,b.z+.5,H+1,1.15,1.2,1.15,h,h<.5?[.13,.16,.2]:[.42,.43,.42])}
  if(b.f>13)gl.push({x:b.x,y:H+4,z:b.z,c:'#ff2a1a',s:9})}
// puntos a lo largo de una calle: [x,z,dx,dz] a distancia u
function sobre(w,u){for(let k=1;k<w.p.length;k++){const p=w.p[k-1],q=w.p[k],l=Math.hypot(q.x-p.x,q.z-p.z)||.01;if(u<=l||k==w.p.length-1){const t=clamp(u/l,0,1);return{x:lerp(p.x,q.x,t),z:lerp(p.z,q.z,t),dx:(q.x-p.x)/l,dz:(q.z-p.z)/l}}u-=l}}
// recorte de la calle en cada esquina, según las calles que cruza
function recorte(w,n,ini){const p=ini?w.p[0]:w.p[w.p.length-1],q=ini?w.p[1]:w.p[w.p.length-2],l=Math.hypot(q.x-p.x,q.z-p.z)||1,dx=(q.x-p.x)/l,dz=(q.z-p.z)/l;let t=0;n.w.forEach(o=>{if(o==w)return;const i2=N[o.a]==n,a=i2?o.p[0]:o.p[o.p.length-1],b=i2?o.p[1]:o.p[o.p.length-2],m=Math.hypot(b.x-a.x,b.z-a.z)||1,s=Math.abs(dx*(b.z-a.z)/m-dz*(b.x-a.x)/m);if(s>.45)t=Math.max(t,Math.min(o.hw/s,o.hw*1.6))});return Math.min(t,w.len*.42)}
W.forEach(w=>{w.t0=recorte(w,N[w.a],true);w.t1=recorte(w,N[w.b],false)});
const esq=(w,n,lado)=>{const ini=N[w.a]==n,u=ini?w.t0:w.len-w.t1,p=sobre(w,u),s=ini?1:-1;return{x:p.x-p.dz*s*w.hw*lado,z:p.z+p.dx*s*w.hw*lado,dx:p.dx*s,dz:p.dz*s,ang:Math.atan2(p.dz*s,p.dx*s)}};
const SW=2.6;
function armar(Z){let sd=seed;seed=(Z.k*7919+13)%2147483646||1;const G={},gl=[],sa=[],sb=[],cab=[];for(const k of['p0','p1','p2','p3','liso','loc','neo','av','a1','ca','ad','mask','pint','ver','cha','prop','luz','piso'])G[k]=new Geo;
  Z.b.forEach(b=>edificio(b,G,gl));
  Z.w.forEach(w=>{const adoq=w.name=='Belgrano'&&N[w.a].z<30&&N[w.a].z>-270&&N[w.a].x>0,M=adoq?G.ad:w.av?(w.mano?G.a1:G.av):G.ca,pts=[],a=w.t0,b=w.len-w.t1;let s=0;pts.push([a,sobre(w,a)]);for(let k=1;k<w.p.length-1;k++){s+=Math.hypot(w.p[k].x-w.p[k-1].x,w.p[k].z-w.p[k-1].z);if(s>a+.5&&s<b-.5){const P=w.p[k-1],Q=w.p[k],S=w.p[k+1],l1=Math.hypot(Q.x-P.x,Q.z-P.z),l2=Math.hypot(S.x-Q.x,S.z-Q.z);let dx=(Q.x-P.x)/l1+(S.x-Q.x)/l2,dz=(Q.z-P.z)/l1+(S.z-Q.z)/l2;const m=Math.hypot(dx,dz)||1;pts.push([s,{x:Q.x,z:Q.z,dx:dx/m,dz:dz/m}])}}pts.push([b,sobre(w,b)]);
    const at=(q,v,y)=>[q.x-q.dz*v,y,q.z+q.dx*v];
    for(let k=1;k<pts.length;k++){const[u,p]=pts[k-1],[v,q]=pts[k],h=w.hw;M.flat(at(p,-h,0),at(p,h,0),at(q,h,0),at(q,-h,0),adoq?[0,u/4,h/2,v/4]:[0,u/16,1,v/16],BL);if(!adoq)G.mask.flat(at(p,-h,0),at(p,h,0),at(q,h,0),at(q,-h,0),null,BL);
      for(const s of[-1,1]){const A=at(p,h*s,.13),B=at(p,(h+SW)*s,.13),C=at(q,(h+SW)*s,.13),D=at(q,h*s,.13),c=[.44,.43,.4];G.ver.flat(A,B,C,D,null,c);const n=G.ver.u.length;[A,B,C,D].forEach((_,i)=>{const j=(n/2-4+i)*3+0,o=G.ver.p.length-12+i*3;G.ver.u[n-8+i*2]=G.ver.p[o]*.12;G.ver.u[n-7+i*2]=G.ver.p[o+2]*.12});G.liso.quad(at(p,h*s,0),at(q,h*s,0),D,A,null,[.42,.4,.35])}}
    const L=b-a,res=!w.av&&w.t!='tertiary';
    // sendas peatonales
    if(L>22)for(const[u,n]of[[a+1.1,N[w.a]],[b-3.5,N[w.b]]]){if(n.w.length<3||!(n.av||w.av||Math.hypot(n.x,n.z)<620))continue;const p=sobre(w,u),q=sobre(w,u+2.4);for(let v=-w.hw+.7;v<w.hw-.5;v+=1.25)G.pint.flat(at(p,v,.015),at(p,v+.6,.015),at(q,v+.6,.015),at(q,v,.015),null,[.42,.42,.37])}
    // farolas, árboles, postes con cables
    let s2=hash(w.i)<.5?1:-1;for(let u=a+9;u<b-5;u+=27){s2=-s2;const p=sobre(w,u),x=p.x-p.dz*(w.hw+.7)*s2,z=p.z+p.dx*(w.hw+.7)*s2,ix=p.dz*s2,iz=-p.dx*s2,cl=w.av?[.34,.3,.23]:[.4,.22,.07],X=x+ix*3,Zz=z+iz*3,r=11;G.prop.box(x,z,0,.18,8,.18,0,w.av?[.62,.64,.62]:[.3,.33,.32]);G.prop.box(x+ix*1.1,z+iz*1.1,7.9,.12,.12,2.4,Math.atan2(ix,iz),[.4,.42,.4]);gl.push({x:x+ix*2.2,y:7.8,z:z+iz*2.2,c:w.av?'#fff1d0':'#ffa63d',s:9});G.luz.flat([X-r,.15,Zz-r],[X-r,.15,Zz+r],[X+r,.15,Zz+r],[X+r,.15,Zz-r],U01,cl)}
    if(res||w.t=='tertiary')for(const s of[-1,1])for(let u=a+6+R()*8;u<b-6;u+=rr(9,20)){if(R()<(DS1(N[w.a])<450?.72:.42))continue;const p=sobre(w,u);arbol(G.prop,p.x-p.dz*(w.hw+1.15)*s,p.z+p.dx*(w.hw+1.15)*s,rr(.75,1.2))}
    if(res&&L>30){const s=hash(w.i,4)<.5?1:-1;let pv=null;for(let u=a+3;u<=b-1;u+=(L-4)/Math.max(1,Math.round(L/34))){const p=sobre(w,u),x=p.x-p.dz*(w.hw+1.9)*s,z=p.z+p.dx*(w.hw+1.9)*s;G.prop.box(x,z,0,.22,7.4,.22,0,[.2,.15,.1]);G.prop.box(x,z,6.9,1.5,.1,.1,Math.atan2(p.dx,p.dz)+Math.PI/2,[.2,.15,.1]);if(pv)for(const o of[-.6,0,.6]){const ax=-p.dz*o,az=p.dx*o;let q=null;for(let k=0;k<=4;k++){const t=k/4,c=[lerp(pv[0],x,t)+ax,7-1.1*Math.sin(t*Math.PI)*.8,lerp(pv[1],z,t)+az];if(q)cab.push(...q,...c);q=c}}pv=[x,z]}}
    // medianeras y rejas donde no hay edificio: muestran hasta dónde se puede manejar
    for(const s of[-1,1]){const n=Math.max(1,Math.round(L/5)),off=w.hw+SW+.15;for(let k=0;k<n;k++){const u=a+SW+(L-2*SW)*k/n,v=a+SW+(L-2*SW)*(k+1)/n,p=sobre(w,u),q=sobre(w,v),m=sobre(w,(u+v)/2),mx=m.x-m.dz*off*s,mz=m.z+m.dx*off*s;if(cerca(mx,mz,soloVias).d<SW-.4)continue;const bx=m.x-m.dz*(off+1.1)*s,bz=m.z+m.dx*(off+1.1)*s;if(enEdif(bx,bz))continue;const pk=enParque(bx,bz),g=hash(w.i*3+(k>>1),s+5),h=pk?.45:g<.3?1:g<.75?2.1:2.8,c=pk?[.36,.2,.15]:COLC[(g*31|0)%7].map(v=>v*(.2+.14*g));if(Math.hypot(mx,mz)<95)continue;G.liso.quad(at(p,off*s,.1),at(q,off*s,.1),at(q,off*s,h),at(p,off*s,h),null,c.map(v=>v*1.2),c)}}});
  Z.n.forEach(n=>{const V=n.w.map(w=>w).filter((w,i,a)=>a.indexOf(w)==i&&w.a!=w.b);if(!V.length)return;const av=n.av>1||V.some(w=>w.av),M=G.ca,E=V.map(w=>({w,l:esq(w,n,1),r:esq(w,n,-1)})).sort((a,b)=>a.l.ang-b.l.ang),y=-.004;
    const P=[];E.forEach(e=>P.push(e.l,e.r));const hu=casco(P.length>3?P:P.concat([{x:n.x+n.r,z:n.z},{x:n.x-n.r,z:n.z},{x:n.x,z:n.z+n.r},{x:n.x,z:n.z-n.r}]));for(let i=1;i<hu.length-1;i++){const q=p=>[p.x,y,p.z],u=[.02,.45,.47,.95];M.flat(q(hu[0]),q(hu[i]),q(hu[i+1]),q(hu[i+1]),u,BL);G.mask.flat(q(hu[0]),q(hu[i]),q(hu[i+1]),q(hu[i+1]),null,BL)}
    // vereda enfrente de una T o en la punta de una calle
    if(E.length>1)E.forEach((e,i)=>{const f=E[(i+1)%E.length];let g=f.l.ang-e.l.ang;while(g<=0)g+=TAU;if(g<2.6)return;const A=e.l,B=f.r,ax=-A.dz,az=A.dx,bx=B.dz,bz=-B.dx,h=.13;G.ver.flat([A.x,h,A.z],[A.x+ax*SW,h,A.z+az*SW],[B.x+bx*SW,h,B.z+bz*SW],[B.x,h,B.z],null,[.44,.43,.4])});
    // semáforos y chapas con el nombre
    if(n.w.length>=3){const sem=n.av>=2&&n.w.length>3;E.forEach((e,i)=>{if(sem){const A=Math.abs(e.l.dx*.76+e.l.dz*.65)>.7,c=e.r,x=c.x+c.dz*-.0-c.dx*-.6+c.dz*.7,z=c.z+c.dz*.6-c.dx*.7;G.prop.box(x,z,0,.16,5.2,.16,0,[.2,.22,.21]);G.prop.box(x,z,4.7,.42,1.1,.42,Math.atan2(c.dx,c.dz),[.1,.11,.11]);(A?sa:sb).push({x:x+c.dx*.3,y:5.3,z:z+c.dz*.3,c:'#fff',s:5})}});
      const nn=[...new Set(V.filter(w=>w.name).map(w=>w.s))].slice(0,2);if(nn.length>1&&E.length>2)for(const i of[0,2]){const e=E[i%E.length],c=e.l,x=c.x-c.dz*.9+c.dx*.4,z=c.z+c.dx*.9+c.dz*.4;G.prop.box(x,z,0,.09,3.6,.09,0,[.6,.62,.6]);nn.forEach((s,k)=>{const w=V.find(w=>w.s==s),p=sobre(w,w.len/2),ux=p.dx,uz=p.dz,id=nomI.get(s),u=(id%4)/4,v=1-((id>>2)+1)/FIL,yy=3.05+k*.5;for(const f of[1,-1])G.cha.quad([x-ux*1.3*f,yy,z-uz*1.3*f],[x+ux*1.3*f,yy,z+uz*1.3*f],[x+ux*1.3*f,yy+.44,z+uz*1.3*f],[x-ux*1.3*f,yy+.44,z-uz*1.3*f],[u,v,u+.25,v+1/FIL],[1.1,1.1,1.1])})}}});
  Z.r.forEach(([p,q])=>{const l=Math.hypot(q.x-p.x,q.z-p.z)||1,dx=(q.x-p.x)/l,dz=(q.z-p.z)/l,a=(u,v,y)=>[p.x+dx*u-dz*v,y,p.z+dz*u+dx*v];G.piso.flat(a(0,-2.1,-.01),a(0,2.1,-.01),a(l,2.1,-.01),a(l,-2.1,-.01),null,[.13,.115,.095]);for(const o of[-.75,.75])G.pint.flat(a(0,o-.08,.03),a(0,o+.08,.03),a(l,o+.08,.03),a(l,o-.08,.03),null,[.7,.72,.72]);for(let u=.5;u<l;u+=1.5)G.piso.flat(a(u,-1.3,0),a(u,1.3,0),a(u+.4,1.3,0),a(u+.4,-1.3,0),null,[.075,.06,.045])});
  Z.pk.forEach(p=>{const t=T.ShapeUtils.triangulateShape(p.p.map(q=>new T.Vector2(q.x,q.z)),[]),pl=/plaza|square/.test(p.k),c=p.k=='pitch'?[.05,.13,.08]:pl?[.17,.16,.14]:[.06,.1,.04];t.forEach(f=>{const q=f.map(i=>[p.p[i].x,.02,p.p[i].z]);G.piso.flat(q[0],q[1],q[2],q[2],null,c)});if(p.k!='pitch'&&Math.hypot((p.b[0]+p.b[1])/2,(p.b[2]+p.b[3])/2)>90){const A=(p.b[1]-p.b[0])*(p.b[3]-p.b[2]);for(let i=0;i<Math.min(70,A/160);i++){const x=rr(p.b[0],p.b[1]),z=rr(p.b[2],p.b[3]);if(dentro(p.p,x,z)&&cerca(x,z,soloVias).d>2)arbol(G.prop,x,z,rr(.9,1.6))}}});
  Z.g=new T.Group;Z.e=new T.Group;const put=(k,ro)=>{if(!G[k].i.length)return;const m=G[k].mesh(MAT[k]);if(k=='prop')m.geometry.computeVertexNormals();m.renderOrder=ro||0;Z.g.add(m);if(ESP[k]){const e=new T.Mesh(m.geometry,ESP[k]);e.renderOrder=-8;Z.e.add(e)}};
  put('mask',-9);put('piso',-7);for(const k of['p0','p1','p2','p3','liso','loc','neo','cha','prop','ver','ad'])put(k);put('av',1);put('a1',1);put('ca',1);put('pint',2);put('luz',4);
  if(gl.length){const a=puntos(gl,GL);a.renderOrder=6;Z.g.add(a);const b=new T.Points(a.geometry,GE);b.renderOrder=0;Z.e.add(b)}if(sa.length){const a=puntos(sa,SA);a.renderOrder=6;Z.g.add(a)}if(sb.length){const a=puntos(sb,SB);a.renderOrder=6;Z.g.add(a)}
  if(cab.length){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(cab,3));Z.g.add(new T.LineSegments(g,MAT.cable))}
  Z.g.traverse(o=>{o.matrixAutoUpdate=false});Z.e.traverse(o=>{o.matrixAutoUpdate=false});mundo.add(Z.g);refl.add(Z.e);Z.on=true;seed=sd}
function arbol(P,x,z,s){const c=.6+R()*.45,a=R()*3;P.box(x,z,0,.24*s,2.5*s,.24*s,a,[.17,.13,.09]);
  for(const[ox,oy,r]of[[0,.2,1.55],[.9,-.1,1.05],[-.75,.35,1.1]]){const X=x+ox*s*Math.cos(a),Z=z+ox*s*Math.sin(a),Y=(3.1+oy)*s,q=r*s,K=6,an=[];for(const[h,w,l]of[[-.62,.62,.05],[.02,1,.085],[.6,.68,.125]]){const o=[];for(let i=0;i<K;i++){const t=a+i/K*TAU+h,m=q*w*(.86+.28*R());o.push([X+Math.cos(t)*m,Y+q*h,Z+Math.sin(t)*m])}an.push([o,[l*c*.85,l*c*1.25,l*c*.55]])}
    for(let i=0;i<K;i++){const n=(i+1)%K;for(let k=0;k<2;k++)P.quad(an[k][0][n],an[k][0][i],an[k+1][0][i],an[k+1][0][n],null,an[k][1],an[k+1][1]);P.quad(an[2][0][n],an[2][0][i],[X,Y+q*.95,Z],[X,Y+q*.95,Z],null,an[2][1],[.16*c,.23*c,.1*c]);P.quad(an[0][0][i],an[0][0][n],[X,Y-q*.8,Z],[X,Y-q*.8,Z],null,an[0][1])}}}
function casco(P){const s=P.map(p=>({x:p.x,z:p.z})).sort((a,b)=>a.x-b.x||a.z-b.z),cr=(o,a,b)=>(a.x-o.x)*(b.z-o.z)-(a.z-o.z)*(b.x-o.x),f=L=>{const h=[];for(const p of L){while(h.length>1&&cr(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}h.pop();return h};return f(s).concat(f(s.reverse()))}
function soltar(Z){for(const g of[Z.g,Z.e]){g.parent.remove(g);g.children.forEach(o=>g==Z.g&&o.geometry.dispose())}Z.g=Z.e=null;Z.on=false}
let VER=430,REFL=true;
function zonas(x,z,todas){let b=null,bd=1e9;for(const Z of ZONA.values()){const d=Math.hypot(Z.x-x,Z.z-z);if(!Z.on){if(d<VER+130&&d<bd){bd=d;b=Z}}else{if(d>VER+420){soltar(Z);continue}Z.g.visible=d<VER+130;Z.e.visible=REFL&&d<300}}if(b){armar(b);if(todas)zonas(x,z,todas)}return!!b}

/* ---------- LO QUE ESTÁ SIEMPRE: piso, torres, lugares ---------- */
{const g=new T.PlaneGeometry(9000,9000).rotateX(-Math.PI/2),t=tex(cv(128,128,c=>{for(let i=0;i<64;i++)for(let j=0;j<64;j++){const k=20+R()*13|0;c.fillStyle=`rgb(${k+2},${k+2},${k-3})`;c.fillRect(i*2,j*2,2,2)}}),true);t.repeat.set(700,700);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc}));m.position.y=-.03;m.renderOrder=-7;sc.add(m)}
{const G={},gl=[];for(const k of['p0','p1','p2','p3','liso','loc','neo','prop'])G[k]=new Geo;TORRE.forEach(b=>edificio(b,G,gl));
 // las torres se ven de lejos: su niebla llega más lejos que la del resto
 const lejos=m=>{const k=m.clone();k.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar*2.6,fogDepth)*.93);')};k.customProgramCacheKey=()=>'lejos';return k};
 for(const k in G){if(!G[k].i.length)continue;const a=G[k].mesh(k=='prop'?MAT.prop:lejos(MAT[k]));if(k=='prop')a.geometry.computeVertexNormals();a.frustumCulled=false;sc.add(a);if(ESP[k]){const e=new T.Mesh(a.geometry,ESP[k]);e.scale.y=-1;e.renderOrder=-8;e.frustumCulled=false;sc.add(e)}}
 const a=puntos(gl,mk(.8));a.material.uniforms.far.value=1100;a.frustumCulled=false;a.renderOrder=6;sc.add(a)}
{const b64=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)},gl=[];
 for(const k in LUGARES){const L=LUGARES[k],P=b64(L.p,Int16Array),I=b64(L.i,Uint16Array),p=new Float32Array(I.length*3),c=new Float32Array(I.length*3);let o=0;for(const[n,t,r,g,b]of L.m){const e=n=='vidrio'||n=='globo'?2.2:k=='plaza'?.5:1,w=n=='vidrio'?[1,.74,.36]:n=='globo'?[1,1,.9]:[r/255,g/255,b/255];for(let i=0;i<t*3;i++,o++){const q=I[o]*3;p[o*3]=P[q]/50;p[o*3+1]=P[q+1]/50;p[o*3+2]=P[q+2]/50;c[o*3]=w[0]*e;c[o*3+1]=w[1]*e;c[o*3+2]=w[2]*e}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:k=='catedral'?0x4a3a20:0x1a1712}),a=new T.Mesh(g,m);a.position.set(L.x,0,L.z);sc.add(a);if(k!='estacion'){const e=new T.Mesh(g,espejo(m));e.scale.y=-1;e.position.copy(a.position);e.renderOrder=-8;sc.add(e)}
  L.l.forEach(q=>gl.push({x:L.x+q[0],y:q[1],z:L.z+q[2],c:'#ffeec4',s:7}));if(k=='catedral')for(const[x,z]of[[-24,-4],[-12,-14],[-33,8]])gl.push({x:L.x+x,y:2,z:L.z+z,c:'#ffb650',s:16})}
 const G=new Geo;PASO.forEach(p=>{for(const s of[-1,1]){const x=p.x+p.dx*6*s-p.dz*(p.hw+.8)*s,z=p.z+p.dz*6*s+p.dx*(p.hw+.8)*s;G.box(x,z,0,.24,3.6,.24,0,[.8,.8,.78]);G.box(x,z,3.2,1.5,.2,.1,Math.atan2(p.dx,p.dz)+.0,[.9,.85,.8]);G.box(x,z,3.5,.2,5.2,.2,Math.atan2(p.dx,p.dz),[.75,.15,.1])}});const m=G.mesh(MAT.prop);m.geometry.computeVertexNormals();sc.add(m);
 const a=puntos(gl,GL);a.renderOrder=6;a.frustumCulled=false;sc.add(a);const r=puntos(PASO.flatMap(p=>[-1,1].map(s=>({x:p.x+p.dx*6*s-p.dz*(p.hw+.8)*s,y:3,z:p.z+p.dz*6*s+p.dx*(p.hw+.8)*s,c:'#ff2a1a',s:6}))),mk(1));r.renderOrder=6;r.frustumCulled=false;sc.add(r);sc.userData.rojas=r}
let relojS=0;function semaforos(t){const f=t%24;const v=new T.Color('#3dffa0'),r=new T.Color('#ff2a1a'),y=new T.Color('#ffb52e');SA.uniforms.tin.value=f<10?v:f<12?y:r;SB.uniforms.tin.value=f<12?r:f<22?v:y;relojS=f}
const verde=(dx,dz)=>Math.abs(dx*.76+dz*.65)>.7?relojS<10:(relojS>=12&&relojS<22);
