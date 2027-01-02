/* SMU — la ciudad desde el cielo: la foto aérea para los mapas del menú, la bajada desde arriba cuando salís a la calle en
   modo libre, y la memoria corta que te devuelve a lo que estabas haciendo si la página se recarga.
   aerea.js trae la foto (AEREA): sale de mirar la ciudad del juego desde arriba con aerea.py, así que coincide con las calles. */
const AER={im:null,ok:false,x:-3000,z:-1880,w:5040,h:3960,tx:null};
// la foto pesa: se pide cuando el juego ya arrancó. Hasta que llega, va el mapa dibujado
function aereaPide(){if(AER.im)return;AER.im=new Image;const s=document.createElement('script');s.src='aerea.js?v=1';s.onload=()=>{AER.im.onload=()=>{AER.ok=true;if(mode=='menu'&&save.tab<2&&!TIT.on)menu()};AER.im.src=window.AEREA;window.AEREA=null};s.onerror=()=>{s.remove();AER.im=null};document.body.append(s)}
const aereaEn=g=>AER.ok?g.drawImage(AER.im,AER.x,AER.z,AER.w,AER.h):g.drawImage(MB,-3000,-1880,1660/ME,1260/ME);

/* ---------- EL MAPA DEL MENÚ ---------- */
const VIS={o:null,c:null};
vista=function(e){const c=$('mm'),o=preparar(e,e.rapida&&save.rd&&!e.dia&&!e.cla),W=720,H=472;let a=-1100,b=1100,c1=-1100,d=1100;if(o){a=c1=1e9;b=d=-1e9;o.S.forEach(p=>{a=Math.min(a,p.x);b=Math.max(b,p.x);c1=Math.min(c1,p.z);d=Math.max(d,p.z)})}
 const k=Math.min((W-130)/(b-a),(H-110)/(d-c1),1.6),x=(a+b)/2,z=(c1+d)/2,B=VIS.c=VIS.c||document.createElement('canvas'),g=B.getContext('2d');c.classList.toggle('ch',save.tab==1);B.width=W;B.height=H;
 g.save();g.translate(W/2,H/2);g.scale(k,k);g.translate(-x,-z);g.imageSmoothingQuality='high';aereaEn(g);g.restore();
 // la noche baja un poco para que la pista mande
 g.fillStyle=o?'#03081055':'#03081022';g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,H/2);g.scale(k,k);g.translate(-x,-z);g.lineJoin=g.lineCap='round';
 if(o){if(o.vari)for(const v of o.vari)if(v.at){g.strokeStyle='#ffc23c';g.lineWidth=5/k;g.setLineDash([12/k,9/k]);g.beginPath();v.p.forEach((p,i)=>g[i?'lineTo':'moveTo'](p.x,p.z));g.stroke();g.setLineDash([])}
  const R=rutaPath(o,1,0,0);g.shadowColor=GAMA.neo;g.shadowBlur=26;g.strokeStyle=GAMA.neo;g.lineWidth=11/k;g.stroke(R);g.shadowBlur=0;g.strokeStyle='#eafcff';g.lineWidth=3.4/k;g.stroke(R);const f=(s,q,r)=>{g.shadowColor=q;g.shadowBlur=18;punto(g,o.at(Math.round(s/o.ds)),q,r/k);g.shadowBlur=0};f(o.sx,'#fff',11);if(o.ab)f(o.meta,'#ff5a36',11)}g.restore();
 // los bordes se pierden en lo oscuro
 g.globalCompositeOperation='destination-in';const m=g.createRadialGradient(0,0,.55,0,0,1);m.addColorStop(0,'#000');m.addColorStop(1,'#0000');g.save();g.translate(W/2,H/2);g.scale(W/2,H/2);g.fillStyle=m;g.fillRect(-1,-1,2,2);g.restore();g.globalCompositeOperation='source-over';
 Object.assign(VIS,{o,k,x,z,t:0});vistaAnima(0);return o};
// una luz recorre la pista, para ver para qué lado se corre
function vistaAnima(dt){const o=VIS.o,c=$('mm'),g=c.getContext('2d');if(!VIS.c)return;if(dt){if(mode!='menu'||save.tab>1||CASA&&grande()||!o)return;VIS.a=(VIS.a||0)+dt;if(VIS.a<.033)return;dt=VIS.a;VIS.a=0}VIS.t+=dt;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,720,472);g.drawImage(VIS.c,0,0);if(!o)return;const L=o.ab?o.meta-o.sx:o.len,u=VIS.t/clamp(L/260,5,11)%1*L;g.translate(360,236);g.scale(VIS.k,VIS.k);g.translate(-VIS.x,-VIS.z);
 for(let i=0;i<14;i++){const s=u-i*L*.006;if(s<0&&o.ab)break;const p=o.at(Math.round((o.sx+s)/o.ds));g.globalAlpha=(1-i/14)*.95;punto(g,p,'#fff',(8-i*.4)/VIS.k)}g.globalAlpha=1}

/* ---------- LA BAJADA ----------
   Tres saltos hacia arriba desde donde estabas, un paneo por el cielo hasta la pista y tres saltos hacia abajo.
   r: la ciudad de verdad vista de arriba; a: la foto aérea. Mientras tanto la carrera ya está armada, pero quieta. */
const CIE={on:false,i:0,t:0,S:null,L:null,g:null};
{const d=document.createElement('div');d.id='cie';d.hidden=true;d.innerHTML='<b></b><span></span><i></i>';document.body.append(d)}
function cieMundo(){if(!CIE.sc){CIE.sc=new T.Scene;CIE.sc.background=new T.Color('#04070b');const g=new T.PlaneGeometry(AER.w,AER.h);g.rotateX(-Math.PI/2);CIE.pl=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff}));CIE.pl.position.set(AER.x+AER.w/2,0,AER.z+AER.h/2);CIE.sc.add(CIE.pl)}
 if(AER.ok&&!AER.tx){const t=AER.tx=new T.Texture(AER.im);t.anisotropy=8;t.needsUpdate=true;CIE.pl.material.map=t;CIE.pl.material.needsUpdate=true}else if(!AER.ok&&!CIE.pl.material.map){const c=cv(2048,1609,g=>{g.fillStyle='#0b1411';g.fillRect(0,0,2048,1609);g.scale(2048/AER.w,1609/AER.h);g.translate(-AER.x,-AER.z);aereaEn(g)});CIE.pl.material.map=new T.CanvasTexture(c);CIE.pl.material.needsUpdate=true}}
// la pista dibujada con luz, para la foto y para la ciudad de verdad. an: ancho en metros
function cieLinea(o,an,c){const n=o.K,p=[],ix=[];for(let i=0;i<=n;i+=2){const q=o.at(Math.min(i,o.ab?n-1:i)),y=altura(q.x,q.z)+.6;p.push(q.x-q.tz*an,y,q.z+q.tx*an,q.x+q.tz*an,y,q.z-q.tx*an);const k=p.length/3;if(k>2)ix.push(k-4,k-3,k-2,k-3,k-1,k-2)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,transparent:true,opacity:.9,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false}));m.renderOrder=20;m.frustumCulled=false;return m}
function cieVa(e){const D={x:pl.x,z:pl.z};cieMundo();Object.assign(CIE,{on:true,i:0,t:0,e,L:null,D,F:null,hecho:false});
 // si la pista queda cerca de donde estabas, alcanza con subir menos
 CIE.S=[{k:'r',t:.5,a:40,b:47},{k:'r',t:.5,a:150,b:168},{k:'a',t:.5,a:620,b:670},{k:'a',t:1.9,a:1750,b:1750,pan:1},{k:'a',t:.5,a:640,b:590,f:1},{k:'r',t:.5,a:168,b:150,f:1},{k:'r',t:.55,a:46,b:38,f:1}];
 const d=$('cie');d.children[0].textContent=e.n;d.children[1].textContent=e.t=='libre'?'San Miguel':TIPO[e.t]+(e.l?' · '+e.l:'');d.children[2].innerHTML=touch?'Tocá para saltar':'<kbd>Espacio</kbd> Saltar';document.body.classList.add('cielo');d.hidden=false;$('menu').hidden=true;$('ser').hidden=true;audio();cieCorte()}
function cieCorte(){CIE.g=1;suena('cambio',.5,.55,0,.5);suena('elige',.28,.45,0,.6)}
function cieArma(){if(CIE.hecho)return;CIE.hecho=true;CIE.pasa=true;largar(CIE.e);CIE.pasa=false;if(mode=='count')for(let i=0;i<3;i++)paso(1/120);$('hud').hidden=true;$('pre').hidden=true;$('ser').hidden=true;CIE.F={x:pl.x,z:pl.z};if(trk){CIE.L=[cieLinea(trk,15,GAMA.neo),cieLinea(trk,4,'#ffffff'),cieLinea(trk,6,GAMA.neo),cieLinea(trk,1.6,'#ffffff')];CIE.Lr=[cieLinea(trk,1.3,GAMA.neo)];CIE.sc.add(...CIE.L);CIE.Lr.forEach(m=>sc.add(m))}}
function cieFin(){cieArma();CIE.on=false;for(const[s,L]of[[CIE.sc,CIE.L],[sc,CIE.Lr]])(L||[]).forEach(m=>{s.remove(m);m.geometry.dispose();m.material.dispose()});CIE.L=CIE.Lr=null;cam.up.set(0,1,0);cam.near=.3;cam.far=1600;cam.clearViewOffset();ponerClima(clima);document.body.classList.remove('cielo');$('cie').hidden=true;$('hud').hidden=false;if(mode=='count')$('pre').hidden=false;camIni=true;zonas(pl.x,pl.z,true);tam();soltarTodo()}
function cieCuadro(raw){const C=CIE;let dt=Math.min(.05,raw);C.t+=dt;C.g*=Math.exp(-dt*7);let s=C.S[C.i];
 if(C.t>=s.t){C.t=0;C.i++;if(C.i>=C.S.length){cieFin();return}s=C.S[C.i];cieCorte();if(s.pan)cieArma()}
 const u=s.t?C.t/s.t:0,q=s.pan?u*u*u*(u*(u*6-15)+10):0,A=C.D,B=C.F||A,P=s.f?B:s.pan?{x:lerp(A.x,B.x,q),z:lerp(A.z,B.z,q)}:A,far=Math.hypot(A.x-B.x,A.z-B.z),h=(s.pan?clamp(far*.9,900,1750)*(1+.12*Math.sin(u*Math.PI)):lerp(s.a,s.b,u))*(1+.1*C.g);
 if(C.hecho){const f=performance.now()+7;while(performance.now()<f&&zonas(B.x,B.z));}else zonas(A.x,A.z);
 cam.clearViewOffset();cam.fov=innerWidth<innerHeight?66:46;cam.near=Math.max(1,h-130);cam.far=h+400;cam.up.set(0,0,-1);cam.position.set(P.x,h+(s.k=='r'?altura(P.x,P.z):0),P.z);cam.lookAt(P.x,0,P.z);cam.updateProjectionMatrix();
 // más cerca, línea más fina; al llegar se apaga
 if(C.L){C.L.forEach((m,i)=>m.visible=(h>800)==(i<2));C.Lr[0].material.opacity=C.i==C.S.length-1?.4*(1-u):.75}
 if(s.k=='a')ren.render(C.sc,cam);else{sc.fog.near=5e5;sc.fog.far=1e6;const k=sc.userData.sky.visible;sc.userData.sky.visible=false;lluvia.visible=false;ren.render(sc,cam);sc.userData.sky.visible=k}
 componer(.02+.1*C.g,0,dt);$('cie').style.setProperty('--g',C.g.toFixed(3));$('cie').classList.toggle('ya',C.i>2)}
const cieSalta=()=>{if(CIE.on)cieFin()};
addEventListener('keydown',e=>{if(!CIE.on)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&CIE.i>0&&/^(Space|Enter|Escape)$/.test(e.code))cieSalta()},true);$('cie').addEventListener('pointerdown',()=>CIE.i>0&&cieSalta());
{const l0=largar;largar=function(e,...r){if(!CIE.pasa&&!CIE.on&&mode=='menu'&&save.tab==1&&!CASA&&!e.taller&&!e.edp&&!e.dos&&(!window.__noloop||window.__cielo)){cieVa(e);return}return l0(e,...r)};
 const c0=cuadro;cuadro=function(t){if(CIE.on){requestAnimationFrame(cuadro);const raw=(t-last)/1000||.016;last=t;if(!document.hidden){cieCuadro(raw);sonar()}return}c0(t);vistaAnima(.016)}}

/* ---------- SI LA PÁGINA SE RECARGA ----------
   Cada dos segundos se anota qué estabas haciendo. Si la página vuelve a abrir enseguida (se actualizó, se quedó sin memoria,
   se tocó F5), no pasa por la portada: vuelve a esa carrera, a ese lugar de la ciudad o a esa sección del menú. */
const VUE={k:'smu-sigue',r:null,ya:false};try{VUE.r=JSON.parse(localStorage.getItem(VUE.k))}catch(e){}
function vueAnota(){try{if(!VUE.ya||TIT.on||CIE.on||typeof ED!='undefined'&&ED.on)return;const r={t:Date.now(),m:mode,tab:save.tab,ca:CASA?1:0,cap:save.cap,sel:save.sel,rq:save.rq};if(mode=='race'||mode=='count'){if(ev.taller||INT.on||LEC.on||ev.dos||ev.edp)return;r.id=ev.id;r.rap=ev.rapida?1:0}else if(mode=='free'){if(ev.taller)return;r.id=ev.id;r.p=[pl.x,pl.z,pl.h].map(v=>+v.toFixed(2))}localStorage.setItem(VUE.k,JSON.stringify(r))}catch(e){}}
function vueSigue(){const r=VUE.r;VUE.ya=true;try{localStorage.removeItem(VUE.k)}catch(e){}if(!r||Date.now()-r.t>25e3||Date.now()<r.t||!save.nom||!save.tut)return false;
 try{const n=+sessionStorage.getItem(VUE.k)||0;if(n>3)return false;sessionStorage.setItem(VUE.k,n+1);setTimeout(()=>sessionStorage.removeItem(VUE.k),60e3)}catch(e){}
 TIT.on=true;cerrarPortada();save.tab=serTab(r.tab)?r.tab:0;save.cap=r.cap;save.sel=r.sel;save.rq=r.rq;CASA=!!r.ca&&grande();MC.on=false;menu();
 const abrir=()=>{removeEventListener('pointerdown',abrir);removeEventListener('keydown',abrir);audio();radioModo(mode=='menu')};addEventListener('pointerdown',abrir);addEventListener('keydown',abrir);
 if(r.id==null)return true;const e=(r.rap?RAP:CAP.flatMap(c=>c.ev)).find(q=>q.id==r.id)||RAP.find(q=>q.id==r.id);if(!e||!r.rap&&e.t!='libre'&&!evAb(e))return true;
 CIE.pasa=true;largar(e);CIE.pasa=false;if(r.p&&mode=='free'){[pl.x,pl.z,pl.h]=r.p;pl.vx=pl.vz=pl.v=0;apoyar(pl);camIni=true;zonas(pl.x,pl.z,true)}avisar(mode=='free'?'Seguís donde estabas':'Se recargó la página: largás de nuevo',3);return true}
if(!window.__noloop)setInterval(vueAnota,2000);
// si la placa de video se cae, la página vuelve a abrir sola y sigue donde estabas
ren.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();vueAnota();let n=0;try{n=+sessionStorage.getItem('smu-gl')||0;sessionStorage.setItem('smu-gl',n+1)}catch(x){}if(n<3)setTimeout(()=>location.reload(),400)});
// corriendo, Alt+flecha o Ctrl+R no tienen que sacarte de la página
addEventListener('keydown',e=>{if((mode=='race'||mode=='count'||mode=='free')&&(e.altKey&&/^Arrow/.test(e.code)||(e.ctrlKey||e.metaKey)&&/^Key[RSDWAP]$/.test(e.code)))e.preventDefault()},true);
