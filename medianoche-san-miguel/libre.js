/* SMU — la carrera de introducción y los desafíos del modo libre. Se carga antes que carrera.js y sólo define cosas. */

/* ---------- LA PRIMERA NOCHE ----------
   La primera vez, el juego arranca corriendo: el auto de La Sombra, a tope, en una vuelta grande que pasa por la plaza, la
   catedral, Belgrano, Balbín, Lemos, el shopping, Perón, la estación y los dos pasos a nivel. Mientras corrés aparecen los
   comandos, uno por vez. Al final te lo saca y elegís tu primer auto. */
const INT={on:false,i:0,t:0,a:0,fin:0,g:-1},INICIALES=[6,11,1];
const INTRO={id:'intro',t:'circuito',n:'La primera noche',r:['Bel×Sar','Bel×Mun','Bal×Mun','Bal×Ill','@873,-1205','Roc×Ill','Per×Roc','Per×Tri','Tri×Paz','Bal×Paz','Bal×Sar'],v:1,ini:[150,-95],w:0,c:0,i:0,ab:false,rapida:1,dia:'intro',intro:1,fi:1,$:0,get prest(){const[,k,c,n,t]=CORR[4];return{k,c,n,t:{...t,mo:4,cj:4,ni:9,go:4,fr:4,su:4}}}};
const intPasos=()=>[
 ['Acelerá cuando diga ¡Ya!',touch?'El auto acelera solo':PAD.on?'Gatillo derecho':'↑ o W',()=>mode!='count',()=>mode=='race'&&pl.v>14,14],
 ['Frená antes de la esquina y doblá',touch?'Botón Freno y las flechas':PAD.on?'Gatillo izquierdo y palanca':'↓ para frenar, ← y → para doblar',()=>intCurva()<75,()=>INT.g>=0&&intPaso(INT.g),16],
 ['En la próxima, derrapá: doblá y tocá el derrape',touch?'Botón Derrape':PAD.on?'B':'Espacio mientras doblás',()=>intCurva()<80,dt=>{if(Math.abs(pl.sl||0)>4)INT.a+=dt;return INT.a>.35},16],
 ['Meté nitro en la recta',touch?'Botón Nitro':PAD.on?'A':'Shift',()=>pl.v>22&&intCurva()>90,dt=>{pl.nit=Math.max(pl.nit,.5);if(pl.nitOn)INT.a+=dt;return INT.a>.7},12],
 ['Pegate atrás de otro auto: te chupa y vas más rápido','Se llama rebufo',()=>pl.pos>1&&pl.v>18&&intCurva()>70,()=>pl.reb>.5,8],
 [touch?'Si te trabás, volvés solo a la calle':'Si te trabás, volvés a la calle con '+(PAD.on?'la cruz para arriba':'R'),touch?'Pausa está arriba a la izquierda':PAD.on?'Y cambia la cámara':'C cambia la cámara',()=>pl.v>15,()=>false,5],
 ['Último tramo: es todo tuyo','Pasalos a todos',()=>intVa()>.72,()=>false,4.5]];
const intVa=()=>pl.tot/trk.dist;
// cartel con el nombre del lugar por donde se está pasando
const INTL=[['Plaza Sarmiento y catedral',60,10,70],['Calle Belgrano',230,-185,60],['Avenida Balbín',430,-590,70],['Estación Lemos',915,-1165,80],['Terrazas de Mayo',790,-1275,110],['Avenida Perón',-330,-370,80],['Estación San Miguel',-190,60,110],['Paso a nivel',-480,290,70]];
function intLugar(){const l=INTL.find((q,i)=>!INT.vl[i]&&Math.hypot(q[1]-pl.x,q[2]-pl.z)<q[3]);if(!l)return;INT.vl[INTL.indexOf(l)]=1;const e=$('lgr');e.textContent=l[0];e.classList.remove('va');void e.offsetWidth;e.classList.add('va')}
// metros hasta la próxima esquina, y si la que se estaba mirando ya pasó
function intCurva(){let m=1e9;for(const g of trk.giros){const d=(((g.i-pl.idx)%trk.K)+trk.K)%trk.K*trk.ds;if(d<m){m=d;INT.p=g.i}}return m}
const intPaso=i=>{const d=(((pl.idx-i)%trk.K)+trk.K)%trk.K*trk.ds;return d>14&&d<200};
function introIni(){$('pri').hidden=true;INT.on=true;INT.i=0;INT.t=0;INT.a=0;INT.fin=0;INT.g=-1;INT.v=0;INT.L=intPasos();INT.vl=[];$('menu').hidden=true;largar(INTRO);pl.nit=1;difC=0;ai.forEach((a,i)=>{a.sk*=1.09-i*.02;a.max*=1.31-i*.03})}
function introMostrar(p){$('lec').hidden=false;$('lec').innerHTML='<b></b><span></span><i></i>';const[b,c,d]=$('lec').children;b.textContent=p[0];c.textContent=p[1];d.style.width='0';$('lec').classList.remove('ok')}
function introPaso(dt){if(!INT.on)return;if(mode=='menu'||ev!==INTRO){INT.on=false;$('lec').hidden=true;return}if(mode=='end'){$('lec').hidden=true;return}if(mode=='race')intLugar();const p=INT.L[INT.i];if(!p){return}
 if(INT.f>0){INT.f-=dt;if(INT.f<=0){$('lec').hidden=true;INT.i++;INT.v=0;INT.a=0;INT.t=0;INT.g=-1}return}
 if(!INT.v){if(INT.i==0||p[2]()){INT.v=1;INT.t=0;INT.g=INT.p??-1;if(!JEF.on)introMostrar(p)}else if(INT.i==4&&intVa()>.5){INT.i++}return}
 INT.t+=dt;$('lec').lastChild.style.width=Math.min(100,INT.t/p[4]*100)+'%';const bien=p[3](dt);if(bien||INT.t>p[4]){INT.f=bien?.7:.05;if(bien){$('lec').classList.add('ok');tono(880,.08);setTimeout(()=>tono(1175,.12),90)}}}
function introFin(){INT.on=false;INT.fin=1;$('lec').hidden=true;$('end').hidden=true;decir('');avisar('');const g=pl.ok&&pl.pos==1;JEF.on=true;JEF.t=0;JEF.a=pl;document.body.classList.add('jefe');$('jef').hidden=false;$('jez').textContent=g?'Ganaste':'Llegaste '+pl.pos+'º';$('jen').textContent='La Sombra';$('jea').textContent='Dueño del auto que acabás de manejar';$('jef1').textContent='“'+(g?'Manejás bien. Pero ese auto es mío. Armate uno, ganate la calle zona por zona y vení a buscarme.':'Ni con mi auto. Armate uno tuyo, aprendé la calle zona por zona y vení a buscarme.')+'”';$('jes').textContent=touch?'Tocá para seguir':PAD.on?'A para seguir':'Enter para seguir'}
const empezo=()=>Object.keys(save.hecho).length||(save.xp||0)>0||save.cars.length>2;
function introSalir(){INT.on=false;INT.fin=0;JEF.on=false;JEF.a=null;$('lec').hidden=true;$('jef').hidden=true;document.body.classList.remove('jefe');const nuevo_=!save.tut;save.tut=1;if(nuevo_&&!empezo()){elegirPrimero();return}aMenu();menu();foco()}
/* elegir el primer auto, en el taller */
const ELE={on:false,k:0};
function elegirPrimero(){save.k=INICIALES[0];save.cars=[...INICIALES];save.put={};save.own={};save.cf={};save.tab=3;CASA=false;aMenu();ELE.on=true;$('menu').hidden=true;$('ele').hidden=false;elegirVer()}
function elegirVer(){botones('elb',INICIALES,k=>save.k==k,(b,k)=>doble(b,CARS[k].n,potencia(k,{})+' de potencia'),k=>{save.k=k;ponerAuto(true);elegirVer()});const C=CARS[save.k];$('eln').textContent=C.n;$('elt').textContent=fichaAuto(C)+'. '+C.d;$('elo').textContent='Empezar con el '+C.n;const b=$('elb').querySelector('[aria-pressed=true]');b&&!touch&&b.focus()}
$('elo').onclick=()=>{save.cars=[save.k];save.put={};save.own={};save.cf={};save.cash+=500;save.tab=0;ELE.on=false;$('ele').hidden=true;caja_();aMenu();CASA=grande();$('menu').hidden=false;menu();guardar();foco()};

/* ---------- DESAFÍOS DEL MODO LIBRE ----------
   Sueltos por la ciudad, sin pantalla de carga. Cada uno tiene bronce, plata y oro, y pagan plata y reputación. */
const DES=[
 {t:'radar',n:'Radar de Perón',a:'Per×Bel',b:'Per×Cha',m:[130,190,250]},
 {t:'radar',n:'Radar de Balbín',a:'Bal×Ser',b:'Bal×Urq',m:[130,190,250]},
 {t:'radar',n:'Radar de Belgrano',a:'Bel×Per',b:'Bel×Pau',m:[115,175,235]},
 {t:'radar',n:'Radar de Conesa',a:'Con×Pau',b:'Con×Del',m:[125,185,240]},
 {t:'radar',n:'Radar de las vías',a:'Bal×Zuv',b:'Bal×Gel',m:[135,195,260]},
 {t:'radar',n:'Radar de Gaspar Campos',a:'Cam×Roc',b:'Cam×Gue',m:[135,200,265]},
 {t:'radar',n:'Radar de la ruta 8',a:'Ill×Con',b:'Ill×Cab',m:[140,205,270]},
 {t:'cola',n:'Cola en la plaza',a:'Bel×Mun',m:[400,1000,2000],s:40},
 {t:'cola',n:'Cola en Muñiz',a:'Mun×Cha',m:[450,1100,2200],s:40},
 {t:'cola',n:'Cola en Las Heras',a:'Her×Pau',m:[500,1200,2500],s:40},
 {t:'cola',n:'Cola del otro lado',a:'Esp×Zuv',m:[600,1500,3000],s:40},
 {t:'ruta',n:'De la plaza a Muñiz',r:['Sar×Ita','Con×Sar','Con×Mun'],og:31},
 {t:'ruta',n:'De Muñiz a la ruta 8',r:['Bal×Mun','Bal×Ros'],og:21},
 {t:'ruta',n:'Cruzar las vías',r:['Per×Ita','Per×Tri','Tri×Paz'],og:35},
 {t:'ruta',n:'Hasta Gaspar Campos',r:['Bal×Paz','Bal×Cam'],og:22},
 {t:'ruta',n:'Volver al centro',r:['Con×Lor','Con×Sar'],og:41},
 {t:'fino',n:'Finito por Balbín',a:'Bal×Pau',m:[2,4,7],s:45},
 {t:'fino',n:'Finito por Perón',a:'Per×Esp',m:[2,5,8],s:45}].map((d,i)=>({...d,id:'d'+i,i})),
 DESN={radar:'Radar',cola:'Derrape',ruta:'Contrarreloj',fino:'Pasar finito'},DEC={radar:0x37d6ff,cola:0xff3d9a,ruta:0xffb52e,fino:0x8b5bff},DEH={radar:'#37d6ff',cola:'#ff3d9a',ruta:'#ffb52e',fino:'#a98bff'},NIVD=['','Bronce','Plata','Oro'];
const DA={on:false,d:null},DEG={g:null};
const desEst=d=>(save.des||{})[d.id]||0,desTot=()=>DES.reduce((s,d)=>s+desEst(d),0),desPaga=(d,n)=>[0,300,500,900][n];
function desLugar(d){if(d.x!=null)return;if(d.t=='radar'){const A=N[nodo(d.a)],B=N[nodo(d.b)],l=Math.hypot(B.x-A.x,B.z-A.z)||1,c={...cerca((A.x+B.x)/2,(A.z+B.z)/2,s=>!!s.w)};d.x=c.cx;d.z=c.cz;d.dx=c.s?c.s.dx:(B.x-A.x)/l;d.dz=c.s?c.s.dz:(B.z-A.z)/l;d.hw=c.s?c.s.r:6;return}
 const n=N[nodo(d.r?d.r[0]:d.a)];d.x=n.x;d.z=n.z;if(d.t=='ruta'){const e={t:'sprint',id:'q'+d.i,n:d.n,r:d.r,v:1,w:0,c:0,i:0,ab:true};d.o=preparar(e,0);SEG.forEach(s=>{s.on=true});const f=d.o.S[d.o.K-1];d.fx=f.x;d.fz=f.z;d.m=[d.og*1.75,d.og*1.3,d.og]}
 // si en esa esquina ya hay una carrera, se corre unos metros por la calle
 if(marcas.some(m=>Math.hypot(m.x-d.x,m.z-d.z)<14))for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const c=cerca(d.x+a*24,d.z+b*24);if(c.d<-2){d.x+=a*24;d.z+=b*24;break}}}
const luzHaz=(c,r,h)=>new T.Mesh(new T.CylinderGeometry(r,r,h,18,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));
function desIni(){desFin();if(ev.id!='libre'||ev.taller||LEC.on)return;save.des=save.des||{};const G=DEG.g=new T.Group;DES.forEach(d=>{desLugar(d);const y=altura(d.x,d.z);
  if(d.t=='radar'){for(const s of[-1,1]){const x=d.x-d.dz*(d.hw+1.95)*s,z=d.z+d.dx*(d.hw+1.95)*s,Y=altura(x,z),p=new T.Mesh(new T.BoxGeometry(.14,3.2,.14),new T.MeshLambertMaterial({color:0x2a3034,emissive:0x101416})),c=new T.Mesh(new T.BoxGeometry(.5,.36,.62),new T.MeshLambertMaterial({color:0xd8dcdc,emissive:0x5a6062})),l=new T.Mesh(new T.BoxGeometry(.3,.22,.06),new T.MeshBasicMaterial({color:DEC.radar}));p.position.set(x,Y+1.6,z);c.position.set(x,Y+3.25,z);c.rotation.y=Math.atan2(d.dx,d.dz);l.position.set(x+d.dx*.34,Y+3.25,z+d.dz*.34);l.rotation.y=c.rotation.y;G.add(p,c,l)}const h=luzHaz(DEC.radar,1,1);h.geometry=new T.PlaneGeometry(d.hw*2+3.6,1.1);h.position.set(d.x,y+4.1,d.z);h.rotation.y=Math.atan2(d.dx,d.dz);G.add(h)}
  else{const h=luzHaz(DEC[d.t],3.4,34);h.position.set(d.x,16+y,d.z);G.add(h);marcas.push({d,x:d.x,z:d.z,e:{n:d.n}})}});sc.add(G)}
function desFin(){if(DEG.g){sc.remove(DEG.g);DEG.g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}if(DEG.m){sc.remove(DEG.m);DEG.m=null}DEG.g=null;DA.on=false;DA.d=null}
function desArranca(d){desLugar(d);DA.on=true;DA.d=d;DA.t=0;DA.n=0;DA.s0=pl.sum;pl.pts=pl.cad=0;tono(880,.25);if(d.t=='ruta'){const h=DEG.m=luzHaz(DEC.ruta,5,60);h.position.set(d.fx,30+altura(d.fx,d.fz),d.fz);sc.add(h);RUTAD.o=null;avisar('Llegá a la luz naranja. Oro: '+tiempo(d.m[2]),2.6)}else if(d.t=='cola')avisar(d.s+' segundos para derrapar acá. Oro: '+d.m[2].toLocaleString('es-AR'),2.6);else avisar('Pasá pegado a '+d.m[2]+' autos en '+d.s+' segundos',2.6)}
function desTermina(n,txt){const d=DA.d;DA.on=false;if(DEG.m){sc.remove(DEG.m);DEG.m=null}desPagar(d,n,txt)}
function desPagar(d,n,txt){const a=desEst(d);let $$=0,rep=0;for(let k=a+1;k<=n;k++){$$+=desPaga(d,k);rep+=[0,30,50,80][k]}if(n&&!$$){$$=80;rep=10}const r0=nivelDe(save.xp).n;if(n>a)save.des[d.id]=n;save.cash+=$$;save.xp+=rep;const r1=nivelDe(save.xp).n;guardar();const el=$('dsf');el.hidden=false;el.className=n?'n'+n:'';el.innerHTML='<b></b><span></span><em></em>';el.children[0].textContent=n?NIVD[n]+(n>a&&a?' (mejoraste)':''):'No llegaste';el.children[1].textContent=d.n+' · '+txt;el.children[2].textContent=n?'+'+plata($$)+' · +'+rep+' de reputación'+(r1>r0?' · ¡Subiste a nivel '+r1+'!':''):d.t=='ruta'?'Bronce: '+tiempo(d.m[0]):'Bronce: '+d.m[0].toLocaleString('es-AR');clearTimeout(DA.o);DA.o=setTimeout(()=>{el.hidden=true},4200);n?caja_():tono(200,.3)}
const nivelD=(d,v)=>d.t=='ruta'?(v<=d.m[2]?3:v<=d.m[1]?2:v<=d.m[0]?1:0):(v>=d.m[2]?3:v>=d.m[1]?2:v>=d.m[0]?1:0);
function desPaso(dt){if(!DEG.g)return;
 for(const d of DES)if(d.t=='radar'){const ex=pl.x-d.x,ez=pl.z-d.z;if(ex*ex+ez*ez>900){d.u=null;continue}const u=ex*d.dx+ez*d.dz,v=Math.abs(-ex*d.dz+ez*d.dx);if(d.u!=null&&d.u*u<=0&&v<d.hw+1.6&&Math.abs(d.u-u)<6){const k=Math.round(Math.abs(pl.v)*3.6),n=nivelD(d,k);if(k>45){$('fla').classList.remove('ya');void $('fla').offsetWidth;$('fla').classList.add('ya');desPagar(d,n,k+' km/h')}}d.u=u}
 if(!DA.on)return;const d=DA.d;DA.t+=dt;
 if(d.t=='ruta'){if(Math.hypot(pl.x-d.fx,pl.z-d.fz)<9)desTermina(nivelD(d,DA.t),tiempo(DA.t));else if(DA.t>d.m[0]+.5)desTermina(0,'se acabó el tiempo')}
 else if(d.t=='cola'){if(DA.t>=d.s){if(pl.pts)cobrar(pl);const v=pl.sum-DA.s0;desTermina(nivelD(d,v),Math.round(v).toLocaleString('es-AR')+' puntos')}else if(Math.hypot(pl.x-d.x,pl.z-d.z)>130)desTermina(0,'te fuiste de la zona')}
 else if(DA.t>=d.s||DA.n>=d.m[2])desTermina(nivelD(d,DA.n),DA.n+(DA.n==1?' auto':' autos'))}
const RUTAD={o:null,p:null};
function desHud(){const d=DA.d,v=d.t=='ruta'?DA.t:d.s-DA.t,m=d.t=='cola'?Math.round(pl.sum-DA.s0+(pl.pts||0)*(pl.mul||1)):DA.n;pone('pos',d.t=='ruta'?tiempo(v):Math.max(0,v).toFixed(1).replace('.',','));const sig=[0,1,2].find(k=>d.t=='ruta'?v<=d.m[2-k]:m<d.m[k]);pone('info',d.t=='ruta'?NIVD[3-(sig??2)]+' hasta '+tiempo(d.m[2-(sig??2)])+'   '+Math.round(Math.hypot(pl.x-d.fx,pl.z-d.fz))+' m':(d.t=='cola'?m.toLocaleString('es-AR')+' puntos':m+' autos')+(sig!=null?'   '+NIVD[sig+1]+': '+d.m[sig].toLocaleString('es-AR'):'   ¡Oro!'))}
// en el mapa chico: dónde están, y el camino de la contrarreloj
function desMapa(g){if(!DEG.g)return;if(DA.on&&DA.d.o){if(RUTAD.o!=DA.d.o){RUTAD.o=DA.d.o;RUTAD.p=rutaPath(DA.d.o,1,0,0)}g.strokeStyle='#ffb52e';g.lineWidth=11;g.lineJoin='round';g.stroke(RUTAD.p);punto(g,{x:DA.d.fx,z:DA.d.fz},'#fff',14)}for(const d of DES)if(Math.hypot(d.x-pl.x,d.z-pl.z)<260)punto(g,d,DEH[d.t],desEst(d)==3?8:14)}
const desIr=c=>c.d?(desEst(c.d)?DESN[c.d.t]+': '+c.d.n+' ('+NIVD[desEst(c.d)].toLowerCase()+')':DESN[c.d.t]+': '+c.d.n):'Correr: '+c.e.n;
