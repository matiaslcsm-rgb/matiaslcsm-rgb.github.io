/* SMU — la carrera de introducción y los desafíos del modo libre. Se carga antes que carrera.js y sólo define cosas. */

/* ---------- LA PRIMERA NOCHE ----------
   La primera vez, el juego arranca corriendo: el auto de Alucard, a tope, en una vuelta grande que pasa por la plaza, la
   catedral, Belgrano, Balbín, Lemos, el shopping, Perón, la estación y los dos pasos a nivel. Mientras corrés aparecen los
   comandos, uno por vez. Al final te lo saca y elegís tu primer auto. */
const INT={on:false,i:0,t:0,a:0,fin:0,g:-1},INICIALES=[6,1,12,36,11];
const INTRO={id:'intro',t:'circuito',n:'La primera noche',r:['Bel×Sar','Bel×Mun','Bal×Mun','Bal×Ill','@873,-1205','Roc×Ill','Per×Roc','Per×Tri','Tri×Paz','Bal×Paz','Bal×Sar'],v:1,ini:[150,-95],w:0,c:0,i:0,ab:false,rapida:1,dia:'intro',intro:1,fi:1,$:0,get prest(){const[,k,c,n,t]=CORR[4];return{k,c,n,t:{...t,mo:4,cj:4,ni:9,go:4,fr:4,su:4}}}};
const intPasos=()=>[
 ['Acelerá cuando diga ¡Ya!',touch?'El auto acelera solo':PAD.on?'Gatillo derecho':'↑ o W',()=>mode!='count',()=>mode=='race'&&pl.v>14,14],
 ['Frená antes de la esquina y doblá',touch?'Freno con el pulgar izquierdo. '+celDoblar():PAD.on?joyN('b')+' para frenar':tecN('b')+' para frenar, '+tecN('l')+' y '+tecN('r')+' para doblar',()=>intCurva()<75,()=>INT.g>=0&&intPaso(INT.g),16],
 ['En la próxima, derrapá: doblá y tocá el derrape',touch?'Derrape, arriba del freno':PAD.on?joyN('h'):tecN('h')+' mientras doblás',()=>intCurva()<80,dt=>{if(Math.abs(pl.sl||0)>4)INT.a+=dt;return INT.a>.35},16],
 ['Meté nitro en la recta',touch?'Nitro, con el pulgar derecho':PAD.on?'A':'Shift',()=>pl.v>22&&intCurva()>90,dt=>{pl.nit=Math.max(pl.nit,.5);if(pl.nitOn)INT.a+=dt;return INT.a>.7},12],
 ['Pegate atrás de otro auto: te chupa y vas más rápido','Se llama rebufo',()=>pl.pos>1&&pl.v>18&&intCurva()>70,()=>pl.reb>.5,8],
 [touch?'Si te trabás, volvés solo a la calle':'Si te trabás, volvés a la calle con '+(PAD.on?joyN('re'):tecN('re')),touch?'Pausa está arriba a la izquierda':PAD.on?'Y cambia la cámara':'C cambia la cámara',()=>pl.v>15,()=>false,5],
 ['Último tramo: es todo tuyo','Pasalos a todos',()=>intVa()>.72,()=>false,4.5]];
const intVa=()=>pl.tot/trk.dist;
// cartel con el nombre del lugar por donde se está pasando
const INTL=[['Plaza Sarmiento y catedral',60,10,70],['Calle Belgrano',230,-185,60],['Avenida Balbín',430,-590,70],['Estación Lemos',915,-1165,80],['Terrazas de Mayo',790,-1275,110],['Avenida Perón',-330,-370,80],['Estación San Miguel',-190,60,110],['Paso a nivel',-480,290,70]];
function intLugar(){const l=INTL.find((q,i)=>!INT.vl[i]&&Math.hypot(q[1]-pl.x,q[2]-pl.z)<q[3]);if(!l)return;INT.vl[INTL.indexOf(l)]=1;const e=$('lgr');e.textContent=l[0];e.classList.remove('va');void e.offsetWidth;e.classList.add('va')}
// metros hasta la próxima esquina, y si la que se estaba mirando ya pasó
function intCurva(){let m=1e9;for(const g of trk.giros){const d=(((g.i-pl.idx)%trk.K)+trk.K)%trk.K*trk.ds;if(d<m){m=d;INT.p=g.i}}return m}
const intPaso=i=>{const d=(((pl.idx-i)%trk.K)+trk.K)%trk.K*trk.ds;return d>14&&d<200};
function introIni(){$('pri').hidden=true;INT.on=true;INT.i=0;INT.t=0;INT.a=0;INT.fin=0;INT.g=-1;INT.v=0;INT.L=intPasos();INT.vl=[];$('menu').hidden=true;largar(INTRO);pl.nit=1;difC=0;const dk=[1,1.025,1.055][save.dif]||1;ai.forEach((a,i)=>{a.sk*=(1.09-i*.02)*dk;a.max*=1.31-i*.03})}
function introMostrar(p){$('lec').hidden=false;$('lec').innerHTML='<b></b><span></span><i></i>';const[b,c,d]=$('lec').children;b.textContent=p[0];c.textContent=p[1];d.style.width='0';$('lec').classList.remove('ok')}
function introPaso(dt){if(!INT.on)return;if(mode=='menu'||ev!==INTRO){INT.on=false;$('lec').hidden=true;return}if(mode=='end'){$('lec').hidden=true;return}if(mode=='race')intLugar();const p=INT.L[INT.i];if(!p){return}
 if(INT.f>0){INT.f-=dt;if(INT.f<=0){$('lec').hidden=true;INT.i++;INT.v=0;INT.a=0;INT.t=0;INT.g=-1}return}
 if(!INT.v){if(INT.i==0||p[2]()){INT.v=1;INT.t=0;INT.g=INT.p??-1;if(!JEF.on)introMostrar(p)}else if(INT.i==4&&intVa()>.5){INT.i++}return}
 INT.t+=dt;$('lec').lastChild.style.width=Math.min(100,INT.t/p[4]*100)+'%';const bien=p[3](dt);if(bien||INT.t>p[4]){INT.f=bien?.7:.05;if(bien){$('lec').classList.add('ok');tono(880,.08);setTimeout(()=>tono(1175,.12),90)}}}
function introFin(){INT.on=false;INT.fin=1;$('lec').hidden=true;$('end').hidden=true;decir('');avisar('');const g=pl.ok&&pl.pos==1;JEF.on=true;JEF.t=0;JEF.a=pl;document.body.classList.add('jefe');$('jef').hidden=false;$('jez').textContent=g?'Ganaste':'Llegaste '+pl.pos+'º';$('jen').textContent='Alucard';$('jea').textContent='Dueño del auto que acabás de manejar';$('jef1').textContent='“'+(save.nom?save.nom+'. ':'')+(g?'Manejás bien. Pero ese auto es mío. Armate uno, ganate la calle zona por zona y vení a buscarme.':'Ni con mi auto. Armate uno tuyo, aprendé la calle zona por zona y vení a buscarme.')+'”';$('jes').textContent=touch?'Tocá para seguir':PAD.on?'A para seguir':'Enter para seguir'}
const empezo=()=>Object.keys(save.hecho).length||(save.xp||0)>0||save.cars.length>2;
function introSalir(){INT.on=false;INT.fin=0;JEF.on=false;JEF.a=null;$('lec').hidden=true;$('jef').hidden=true;document.body.classList.remove('jefe');const nuevo_=!save.tut;save.tut=1;if(nuevo_&&!empezo()){elegirPrimero();return}aMenu();menu();foco()}
/* elegir el primer auto, en el taller */
const ELE={on:false,k:0};
// cinco formas de empezar. t: en qué se destaca; d: qué significa al manejar; o: lo que cuesta; p: la pieza que ya trae puesta; b: la barra que resalta
const INIC={
6:{t:'El más veloz',d:'En las avenidas no lo alcanza nadie.',o:'Tarda un poco en arrancar.',p:['mo11'],b:0,i:'<path d="M5 25a13 13 0 1126 0M18 25l6-9M9 15l2 1M18 9v3"/>'},
1:{t:'El que mejor arranca',d:'Sale primero en cada esquina y derrapa fácil.',o:'Se le va la cola: pide mano firme.',p:['cj6'],b:1,i:'<path d="M20 4L9 20h8l-2 12L27 15h-9z"/>'},
12:{t:'El que más dobla',d:'Entra en cualquier esquina sin abrirse.',o:'En las rectas largas lo pasan.',p:['su6'],b:2,i:'<path d="M8 31V18a8 8 0 018-8h12M22 4l6 6-6 6"/>'},
36:{t:'La más fuerte',d:'Pesa el doble: en los choques, el que se mueve es el otro. Y frena muy bien.',o:'En las curvas se va ancha.',p:['fr11'],b:3,i:'<path d="M18 4l12 5v8c0 8-5 13-12 15C11 30 6 25 6 17V9z"/>'},
11:{t:'El que más cobra',d:'Viene con llantas, vinilo y neón: con más estilo, cada carrera paga más.',o:'Es el menos potente de los cinco.',p:['ll1','vi1','ne1'],b:4,i:'<path d="M18 4l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z"/>'}};
function elegirPrimero(){save.k=INICIALES[0];save.cars=[...INICIALES];save.put={};save.own={};save.cf={};save.col={};save.sep=1;INICIALES.forEach((k,i)=>{save.own[k]=[...INIC[k].p];save.put[k]={ne:0};for(const q of INIC[k].p)save.put[k][q.slice(0,2)]=+q.slice(2);save.col[k]=[[2,0,5,3,7][i],[0,3,1,0,2][i],2]});[save.p,save.n,save.n2]=save.col[save.k];save.tab=3;CASA=false;aMenu();ELE.on=true;$('menu').hidden=true;$('ele').hidden=false;elegirVer();typeof serDice=='function'&&serDice('Ninguno es malo. Fijate qué dice en amarillo y elegí el que va con vos.','',null,'men ch')}
function elegirVer(){const mide=k=>{const c=afinado(CARS[k],tuDe(k));return[...BARR.map(b=>b[1](c)),estilo(tuDe(k))/3.2]},T=INICIALES.map(mide);
 botones('elb',INICIALES,k=>save.k==k,(b,k)=>{b.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true">'+INIC[k].i+'</svg><span><b></b><small></small></span>';b.querySelector('b').textContent=CARS[k].n;b.querySelector('small').textContent=INIC[k].t},k=>{if(k!=save.k)usar(k);ponerAuto(true);elegirVer()});
 const k=save.k,I=INIC[k],m=mide(k);$('eln').textContent=CARS[k].n;$('elt').textContent=I.d;$('elq').innerHTML='';['Velocidad','Arranque','Agarre','Frenos','Estilo'].forEach((n,j)=>{const L=T.map(t=>t[j]),a=Math.min(...L),z=Math.max(...L),v=j==I.b?5:Math.round(1+3*(m[j]-a)/Math.max(.001,z-a)),d=document.createElement('div');d.innerHTML='<span>'+n+'</span><b>'+[1,2,3,4,5].map(i=>'<i'+(i<=v?' class="si"':'')+'></i>').join('')+'</b>';if(j==I.b)d.className='top';$('elq').append(d)});
 enfocar(null);$('elx').textContent='Ojo: '+I.o[0].toLowerCase()+I.o.slice(1);$('elo').textContent='Empezar con '+(k==36?'la ':'el ')+CARS[k].n;const b=$('elb').querySelector('[aria-pressed=true]');b&&!touch&&b.focus()}
$('elo').onclick=()=>{const k=save.k;save.cars=[k];for(const q of['put','own','cf','col'])for(const c in save[q])if(c!=k)delete save[q][c];anota();save.cash+=500;save.tab=0;ELE.on=false;$('ele').hidden=true;caja_();aMenu();CASA=grande();$('menu').hidden=false;menu();guardar();foco()};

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
 {t:'fino',n:'Finito por Perón',a:'Per×Esp',m:[2,5,8],s:45},
 // las rampas van en cuadras largas y tranquilas: c es el medio de la cuadra
 {t:'salto',n:'Salto de Serrano',c:[-582,-1164],m:[16,26,36]},
 {t:'salto',n:'Salto de Urquiza',c:[164,-695],m:[16,26,36]},
 {t:'salto',n:'Salto de Sáenz Peña',c:[-754,605],m:[16,26,36]},
 {t:'salto',n:'Salto de Malnatti',c:[337,-891],m:[16,26,36]},
 {t:'salto',n:'Salto de San Nicolás',c:[-1150,843],s:-1,m:[16,26,36]},
 {t:'duelo',n:'Duelo a la ruta 8',r:['Bel×Sar','Bel×Mun','Bal×Mun','Bal×Ill'],q:[7,5,0]},
 {t:'duelo',n:'Duelo de Muñiz',r:['Cab×Mun','Mun×SJo','SJo×Pau','Pau×Cab'],q:[6,1,3]},
 {t:'duelo',n:'Duelo del otro lado',r:['Esp×Per','Per×Bal','Bal×Zuv'],q:[5,2,4]},
 {t:'caza',n:'Que no se escape Ryoga',r:['Per×Con','Per×Tri','Tri×Sar','Sar×Con'],q:[1,1,1],m:[1,.7,.45]},
 {t:'caza',n:'Atrapar a Spike',r:['Per×Bal','Bal×Urq','Urq×Con'],q:[2,2,2],m:[1,.7,.45]},
 {t:'caza',n:'Atrapar a Takumi',r:['Ita×Sar','Ita×Mun','Bal×Mun','Bal×Ros'],q:[3,3,3],m:[1,.7,.45]},
 // entregas: r es el recorrido sugerido, p las paradas (parte del recorrido), og el tiempo de oro. Los nuevos van siempre al final: el número es la clave de lo guardado
 {t:'envio',n:'Pizzas en Muñiz',q:'las pizzas',r:['Cab×Mun','Mun×SJo','SJo×Pau','Bal×Pau','Bal×Ros'],p:[.3,.65,1],og:76},
 {t:'envio',n:'Empanadas del otro lado',q:'las empanadas',r:['Per×Ita','Per×Tri','Tri×Paz','Bal×Paz','Bal×Gel'],p:[.3,.65,1],og:56},
 {t:'envio',n:'Helado a Gaspar Campos',q:'el helado',r:['Con×Sar','Con×Mun','Bal×Mun','Bal×Cam'],p:[.3,.6,1],og:82},
 {t:'envio',n:'Sándwiches a la ruta 8',q:'los sándwiches de miga',r:['Bal×Sar','Bal×Mun','Bal×Ill'],p:[.25,.5,.75,1],og:51},
 {t:'bondi',n:'El colectivo de Perón',r:['Per×Cha','Per×Roc'],m:[50,70,88]},
 {t:'bondi',n:'El colectivo de Balbín',r:['Bal×Pau','Bal×Ill'],m:[50,70,88]},
 {t:'bondi',n:'El colectivo del otro lado',r:['Esp×Per','Per×Bal','Bal×Zuv'],m:[50,70,88]}].map((d,i)=>({...d,id:'d'+i,i})),
 DESN={radar:'Radar',cola:'Derrape',ruta:'Contrarreloj',fino:'Pasar finito',salto:'Salto',duelo:'Duelo',caza:'Persecución',envio:'Entrega',bondi:'Seguir al colectivo'},DEC={radar:0x37d6ff,cola:0xff3d9a,ruta:0xffb52e,fino:0x8b5bff,salto:0xfff14a,duelo:0xff3a2e,caza:0x3f7bff,envio:0x4dff7a,bondi:0xe8f2f5},DEH={radar:'#37d6ff',cola:'#ff3d9a',ruta:'#ffb52e',fino:'#a98bff',salto:'#fff14a',duelo:'#ff3a2e',caza:'#6f9bff',envio:'#4dff7a',bondi:'#e8f2f5'},NIVD=['','Bronce','Plata','Oro'];
const DA={on:false,d:null},DEG={g:null};
const desEst=d=>(save.des||{})[d.id]||0,desTot=()=>DES.reduce((s,d)=>s+desEst(d),0),desPaga=(d,n)=>[0,300,500,900][n];
function desLugar(d){if(d.x!=null)return;if(d.t=='radar'){const A=N[nodo(d.a)],B=N[nodo(d.b)],l=Math.hypot(B.x-A.x,B.z-A.z)||1,c={...cerca((A.x+B.x)/2,(A.z+B.z)/2,s=>!!s.w)};d.x=c.cx;d.z=c.cz;d.dx=c.s?c.s.dx:(B.x-A.x)/l;d.dz=c.s?c.s.dz:(B.z-A.z)/l;d.hw=c.s?c.s.r:6;return}
 if(d.t=='salto'){let w=null,b=1e9;for(const q of W){if(q.len<120||q.tun||q.paseo)continue;const m=sobre(q,q.len/2),e=Math.hypot(m.x-d.c[0],m.z-d.c[1]);if(e<b){b=e;w=q}}const s=w.mano<0||!w.mano&&d.s?-1:1,u=w.len*(s>0?.4:.6),p=sobre(w,u);d.w=w;d.R={k:1.3,m:10,h:1.5,w:1.8,dx:p.dx*s,dz:p.dz*s,x:p.x-p.dx*s*5,z:p.z-p.dz*s*5};d.x=p.x;d.z=p.z;return}
 const n=N[nodo(d.r?d.r[0]:d.a)];d.x=n.x;d.z=n.z;if(d.t=='ruta'){const e={t:'sprint',id:'q'+d.i,n:d.n,r:d.r,v:1,w:0,c:0,i:0,ab:true};d.o=preparar(e,0);SEG.forEach(s=>{s.on=true});const f=d.o.S[d.o.K-1];d.fx=f.x;d.fz=f.z;d.m=[d.og*1.75,d.og*1.3,d.og]}
 // si en esa esquina ya hay una carrera, se corre unos metros por la calle
 const cer=(x,z)=>marcas.some(m=>Math.hypot(m.x-x,m.z-z)<17);if(cer(d.x,d.z))for(let k=0;k<24;k++){const R=24+12*(k>>3),h=(k%8)*Math.PI/4,x=d.x+Math.sin(h)*R,z=d.z+Math.cos(h)*R;if(!cer(x,z)&&cerca(x,z).d<-2){d.x=x;d.z=z;break}}}
const luzHaz=(c,r,h)=>new T.Mesh(new T.CylinderGeometry(r,r,h,18,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));
function desIni(){desFin();if(ev.id!='libre'||ev.taller||LEC.on)return;save.des=save.des||{};const G=DEG.g=new T.Group;DES.forEach(d=>{desLugar(d);const y=altura(d.x,d.z);
  if(d.t=='radar'){for(const s of[-1,1]){const x=d.x-d.dz*(d.hw+1.95)*s,z=d.z+d.dx*(d.hw+1.95)*s,Y=altura(x,z),p=new T.Mesh(new T.BoxGeometry(.14,3.2,.14),new T.MeshLambertMaterial({color:0x2a3034,emissive:0x101416})),c=new T.Mesh(new T.BoxGeometry(.5,.36,.62),new T.MeshLambertMaterial({color:0xd8dcdc,emissive:0x5a6062})),l=new T.Mesh(new T.BoxGeometry(.3,.22,.06),new T.MeshBasicMaterial({color:DEC.radar}));p.position.set(x,Y+1.6,z);c.position.set(x,Y+3.25,z);c.rotation.y=Math.atan2(d.dx,d.dz);l.position.set(x+d.dx*.34,Y+3.25,z+d.dz*.34);l.rotation.y=c.rotation.y;G.add(p,c,l)}const h=luzHaz(DEC.radar,1,1);h.geometry=new T.PlaneGeometry(d.hw*2+3.6,1.1);h.position.set(d.x,y+4.1,d.z);h.rotation.y=Math.atan2(d.dx,d.dz);G.add(h)}
  else if(d.t=='salto'){d.w.sal=1;d.on=-9;RAMPAS.push(d.R);G.add(rampaDib(d.R))}
  else{const h=luzHaz(DEC[d.t],3.4,34);h.position.set(d.x,16+y,d.z);G.add(h);marcas.push({d,x:d.x,z:d.z,e:{n:d.n}})}});sc.add(G)}
// la rampa: tablones sobre un caballete de caños, con flechas y balizas
function rampaDib(R){const P=[],C=[],F=[],n=10,A=(t,v,y)=>{const x=R.x+R.dx*t-R.dz*v,z=R.z+R.dz*t+R.dx*v;return[x,altura(x,z)+y,z]},H=t=>R.h*(Math.max(0,t)/R.m)**R.k,q=(o,a,b,c,d,k)=>{for(const p of[a,b,c,a,c,d])o.push(...p);if(k)for(let i=0;i<6;i++)C.push(...k)},w=R.w;
 for(let i=0;i<n;i++){const a=i*R.m/n,b=(i+1)*R.m/n;for(let j=0;j<6;j++){const u=-w+j*w/3,v=u+w/3-.03,k=.36+.16*hash(i>>1,j);q(P,A(a,u,H(a)+.02),A(a,v,H(a)+.02),A(b,v,H(b)+.02),A(b,u,H(b)+.02),[k,k*.72,k*.45])}
  for(const e of[-w,w]){const f=i%2?[.85,.1,.07]:[.9,.9,.86];q(P,A(a,e,Math.max(-.05,H(a)-.28)),A(b,e,Math.max(-.05,H(b)-.28)),A(b,e,H(b)+.05),A(a,e,H(a)+.05),f)}}
 const pal=(t,v,y0,y1,r)=>{for(const[a,b,c,d]of[[-r,-r,r,-r],[r,-r,r,r],[r,r,-r,r],[-r,r,-r,-r]])q(P,A(t+a,v+b,y0),A(t+c,v+d,y0),A(t+c,v+d,y1),A(t+a,v+b,y1),[.3,.32,.34])};
 for(const t of[3.4,6.7,R.m-.1])for(const v of[-w+.06,w-.06])pal(t,v,-.1,H(t),.05);for(const t of[6.7,R.m-.1])q(P,A(t,-w,.3),A(t,-w,.4),A(t,w,H(t)-.1),A(t,w,H(t)-.2),[.3,.32,.34]);
 for(const v of[-w-.25,w+.25])pal(R.m,v,-.1,2.5,.04);
 for(let k=0;k<3;k++)for(const e of[-1,1]){const t=2+k*2.5,y=.05;q(F,A(t,0+e*1.1,H(t)+y),A(t+.55,e*1.1,H(t+.55)+y),A(t+1.65,0,H(t+1.65)+y),A(t+1.1,0,H(t+1.1)+y))}
 for(const v of[-w-.25,w+.25]){const y=2.5,r=.13;for(const[a,b,c,d]of[[-r,-r,r,-r],[r,-r,r,r],[r,r,-r,r],[-r,r,-r,-r]])q(F,A(R.m+a,v+b,y),A(R.m+c,v+d,y),A(R.m+c,v+d,y+.32),A(R.m+a,v+b,y+.32))}
 const g=new T.Group,M=(p,c,m)=>{const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(p,3));if(c)G.setAttribute('color',new T.Float32BufferAttribute(c,3));G.computeVertexNormals();g.add(new T.Mesh(G,m))};
 M(P,C,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x15120d}));M(F,null,new T.MeshBasicMaterial({color:DEC.salto,side:T.DoubleSide}));
 for(const e of[-1,1]){const h=luzHaz(DEC.salto,.22,30),v=e*(w+.25);h.position.set(R.x+R.dx*R.m-R.dz*v,17.8+altura(R.x,R.z),R.z+R.dz*R.m+R.dx*v);h.material.opacity=.4;g.add(h)}return g}
/* el rival de los duelos y las persecuciones: corre sobre su propia pista con la misma cabeza que en las carreras */
const DUE={a:null,o:null,t:0,SA:null};
function dueSaca(){if(DUE.a){quitar(DUE.a.car);const i=ai.indexOf(DUE.a);i>=0&&ai.splice(i,1)}DUE.a=DUE.o=null}
function dueArma(d){dueSaca();const L=desEst(d)<3?desEst(d):2;if(!d.o){const e={t:'sprint',id:'q'+d.i,n:d.n,r:d.r,v:1,w:0,c:0,i:0,ab:true};d.o=preparar(e,0);SEG.forEach(s=>{s.on=true});d.o.bon=d.o.bon.filter(b=>b.ra||b.dk);const f=d.o.S[Math.min(d.o.K-1,Math.round((d.o.sx+d.o.dist)/d.o.ds))];d.fx=f.x;d.fz=f.z}
 const o=d.o,q=CORR[d.q[L]],a=nuevo(autoRival(q[1],q[2],q[3],q[4],touch||save.cal==2)),cz=d.t=='caza',t=pl.car.C.top;a.name=q[0];a.lat=0;a.car.g.visible=true;
 ubicar(pl,o,o.sx-2,cz?0:-2.2);ubicar(a,o,o.sx+(cz?44+L*8:-2),cz?0:2.2);pl.lejos=0;a.sk=cz?[.7,.76,.83][L]:[.67,.78,.9][L];a.max=t*(cz?[.8,.85,.9][L]:[.82,.92,.99][L]);ai.push(a);DUE.a=a;DUE.o=o;DUE.c=(pl.car.C.acc*(cz?.8:[.72,.86,.97][L])-RIVAC)/.7;DA.cu=cz?1.2:3;DA.ap=0;DA.le=0;DA.L=L;camIni=true}
// un paso del rival, prestándole la pista a las funciones de carrera
function duePaso(dt){const a=DUE.a;if(!a)return;const t0=trk,c0=PASEO.c;trk=DUE.o;PASEO.c=DUE.c;try{buscar(pl,trk);const p=trk.S[pl.idx];pl.off=(pl.x-p.x)*-p.tz+(pl.z-p.z)*p.tx;
  if(DA.on&&DA.cu>0)plano(a,dt,0);else{const S=Math.sin(a.hb??a.h),K=Math.cos(a.hb??a.h);for(const t of tran){const x=t.x-a.x,z=t.z-a.z,l=x*S+z*K,v=x*K-z*S;if(l>0&&l<16+a.v*1.1&&Math.abs(v)<4.5){const of=a.off-v;if(Math.abs(of-(a.to??a.off))<2.3){const h=trk.S[a.idx].hw-1.3,i=of-2.9,d=of+2.9;a.to=i<-h?d:d>h?i:Math.abs(i-a.off)<Math.abs(d-a.off)?i:d}if(l<9&&Math.abs(v)<1.7)a.v=Math.min(a.v,Math.max(4,t.v+2))}}rival(a,dt)}}finally{trk=t0;PASEO.c=c0;if(c0===undefined)delete PASEO.c}
 if(!DA.on&&((DUE.t-=dt)<0||Math.hypot(a.x-pl.x,a.z-pl.z)>140))dueSaca()}
function desFin(){dueSaca();bonSaca();typeof edLimpia=='function'&&edLimpia();for(let i=RAMPAS.length;i--;)RAMPAS[i].k&&RAMPAS.splice(i,1);DUE.SA=null;DES.forEach(d=>{if(d.w)d.w.sal=0});if(DEG.g){sc.remove(DEG.g);DEG.g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}if(DEG.m){sc.remove(DEG.m);DEG.m=null}DEG.g=null;DA.on=false;DA.d=null}
function desArranca(d){desLugar(d);DA.on=true;DA.d=d;DA.t=0;DA.n=0;DA.s0=pl.sum;pl.pts=pl.cad=0;tono(880,.25);if(d.t=='envio')return envIni(d);if(d.t=='bondi')return bonIni(d);if(d.t=='duelo'||d.t=='caza'){radioMomento(3);dueArma(d);const h=DEG.m=luzHaz(DEC[d.t],5,60);h.position.set(d.fx,30+altura(d.fx,d.fz),d.fz);sc.add(h);RUTAD.o=null;avisar(d.t=='duelo'?DUE.a.name+' te corre por '+NIVD[DA.L+1].toLowerCase()+': primero en llegar a la luz roja':'Alcanzá a '+DUE.a.name+' y quedate pegado 3 segundos',3);return}if(d.t=='ruta'){const h=DEG.m=luzHaz(DEC.ruta,5,60);h.position.set(d.fx,30+altura(d.fx,d.fz),d.fz);sc.add(h);RUTAD.o=null;avisar('Llegá a la luz naranja. Oro: '+tiempo(d.m[2]),2.6)}else if(d.t=='cola')avisar(d.s+' segundos para derrapar acá. Oro: '+d.m[2].toLocaleString('es-AR'),2.6);else avisar('Pasá pegado a '+d.m[2]+' autos en '+d.s+' segundos',2.6)}
function desTermina(n,txt){const d=DA.d;DA.on=false;if(DEG.m){sc.remove(DEG.m);DEG.m=null}bonSuelta();if(DUE.a){DUE.a.done=1;DUE.t=7;radioMomento(1,1)}desPagar(d,n,txt)}
function desPagar(d,n,txt){const a=desEst(d);let $$=0,rep=0;for(let k=a+1;k<=n;k++){$$+=desPaga(d,k);rep+=[0,30,50,80][k]}if(n&&!$$){$$=80;rep=10}const r0=nivelDe(save.xp).n;if(n>a)save.des[d.id]=n;save.cash+=$$;save.xp+=rep;const r1=nivelDe(save.xp).n;guardar();const el=$('dsf');el.hidden=false;el.className=n?'n'+n:'';el.innerHTML='<b></b><span></span><em></em>';el.children[0].textContent=n?NIVD[n]+(n>a&&a?' (mejoraste)':''):'No llegaste';el.children[1].textContent=d.n+' · '+txt;el.children[2].textContent=n?'+'+plata($$)+' · +'+rep+' de reputación'+(r1>r0?' · ¡Subiste a nivel '+r1+'!':''):d.t=='duelo'?'Probá de nuevo cuando quieras':d.t=='caza'?'Pegate atrás antes de que llegue':d.t=='bondi'?'Quedate entre 6 y 32 metros':d.t=='ruta'||d.t=='envio'?'Bronce: '+tiempo(d.m[0]):'Bronce: '+d.m[0].toLocaleString('es-AR');clearTimeout(DA.o);DA.o=setTimeout(()=>{el.hidden=true},4200);n?caja_():tono(200,.3)}
const nivelD=(d,v)=>d.t=='ruta'||d.t=='envio'||d.t=='caza'?(v<=d.m[2]?3:v<=d.m[1]?2:v<=d.m[0]?1:0):(v>=d.m[2]?3:v>=d.m[1]?2:v>=d.m[0]?1:0);
function desPaso(dt){if(!DEG.g)return;
 for(const d of DES)if(d.t=='radar'){const ex=pl.x-d.x,ez=pl.z-d.z;if(ex*ex+ez*ez>900){d.u=null;continue}const u=ex*d.dx+ez*d.dz,v=Math.abs(-ex*d.dz+ez*d.dx);if(d.u!=null&&d.u*u<=0&&v<d.hw+1.6&&Math.abs(d.u-u)<6){const k=Math.round(Math.abs(pl.v)*3.6),n=nivelD(d,k);if(k>45){$('fla').classList.remove('ya');void $('fla').offsetWidth;$('fla').classList.add('ya');desPagar(d,n,k+' km/h')}}d.u=u}
 saltoPaso();duePaso(dt);bonPaso(dt);
 if(!DA.on)return;const d=DA.d;if(d.t=='envio')return envPaso(dt);if(d.t=='bondi')return;if(DUE.a&&DA.cu>0){const n=Math.ceil(DA.cu);DA.cu-=dt;pl.v=pl.vx=pl.vz=pl.w=0;ubicarQuieto(d);if(d.t=='duelo'){if(!DA.dn||DA.dn!=n){DA.dn=n;decir(n);tono(440,.16)}if(DA.cu<=0){DA.dn=0;decir('¡YA!',.8);tono(880,.35)}}return}DA.t+=dt;
 if(d.t=='duelo'||d.t=='caza'){const a=DUE.a,o=DUE.o,D=Math.hypot(a.x-pl.x,a.z-pl.z),va=clamp(a.tot/o.dist,0,1);DA.le=pl.lejos||D>220?DA.le+dt:0;
  if(d.t=='duelo'){if(Math.hypot(pl.x-d.fx,pl.z-d.fz)<11||pl.tot>=o.dist)desTermina(DA.L+1,'le ganaste a '+a.name);else if(a.tot>=o.dist-7)desTermina(0,'ganó '+a.name);else if(DA.le>7)desTermina(0,'te fuiste del recorrido')}
  else{DA.ap=clamp(DA.ap+(D<13?dt:-dt*.35),0,3);if(DA.ap>=3)desTermina(nivelD(d,va),'lo agarraste');else if(a.tot>=o.dist-7)desTermina(0,'se te escapó '+a.name);else if(DA.le>9)desTermina(0,'lo perdiste')}return}
 if(d.t=='ruta'){if(Math.hypot(pl.x-d.fx,pl.z-d.fz)<9)desTermina(nivelD(d,DA.t),tiempo(DA.t));else if(DA.t>d.m[0]+.5)desTermina(0,'se acabó el tiempo')}
 else if(d.t=='cola'){if(DA.t>=d.s){if(pl.pts)cobrar(pl);const v=pl.sum-DA.s0;desTermina(nivelD(d,v),Math.round(v).toLocaleString('es-AR')+' puntos')}else if(Math.hypot(pl.x-d.x,pl.z-d.z)>130)desTermina(0,'te fuiste de la zona')}
 else if(DA.t>=d.s||DA.n>=d.m[2])desTermina(nivelD(d,DA.n),DA.n+(DA.n==1?' auto':' autos'))}
function ubicarQuieto(d){ubicar(pl,DUE.o,DUE.o.sx-2,d.t=='caza'?0:-2.2)}
// cuánto se voló desde que se despegó de una rampa
function saltoPaso(){for(const d of DES)if(d.t=='salto'){const R=d.R,x=pl.x-R.x,z=pl.z-R.z;if(x*x+z*z>400)continue;const t=x*R.dx+z*R.dz,v=-x*R.dz+z*R.dx;if(t>1&&t<R.m+.2&&Math.abs(v)<R.w+.3)d.on=reloj}
 const A=DUE.SA;if(!A){if(pl.aire>0){const d=DES.find(d=>d.t=='salto'&&reloj-d.on<.25);if(d)DUE.SA={d,x:pl.x,z:pl.z}}}else if(!(pl.aire>0)){DUE.SA=null;const m=Math.hypot(pl.x-A.x,pl.z-A.z);if(m>7&&!DA.on)desPagar(A.d,nivelD(A.d,m),m.toFixed(1).replace('.',',')+' metros')}}
/* ENTREGAS: varias paradas contra reloj. En cada una hay que arrimarse y frenar. Cada golpe suma tres segundos, porque se da vuelta el pedido. */
const ENVG=3;
function desRuta(d){if(d.o)return d.o;const e={t:'sprint',id:'q'+d.i,n:d.n,r:d.r,v:1,w:0,c:0,i:0,ab:true};d.o=preparar(e,0);SEG.forEach(s=>{s.on=true});return d.o}
function envIni(d){const o=desRuta(d);d.L=d.L||d.p.map(f=>{const q=o.S[Math.min(o.K-1,Math.round((o.sx+o.dist*f)/o.ds))],v=Math.max(0,q.hw-2.6);return{x:q.x-q.tz*v,z:q.z+q.tx*v}});d.m=[d.og*1.75,d.og*1.3,d.og];DA.k=0;DA.q=0;DA.g=pl.gol=0;RUTAD.o=null;const h=DEG.m=luzHaz(DEC.envio,4,60);sc.add(h);envLuz(d);avisar('Llevá '+d.q+': '+d.L.length+' paradas. Frená en cada luz verde. Oro: '+tiempo(d.og),3.2)}
function envLuz(d){const q=d.L[DA.k];d.fx=q.x;d.fz=q.z;DEG.m.position.set(q.x,30+altura(q.x,q.z),q.z)}
const envT=()=>DA.t+(pl.gol||0)*ENVG;
function envPaso(dt){const d=DA.d,D=Math.hypot(pl.x-d.fx,pl.z-d.fz),v=Math.abs(pl.v||0);DA.t+=dt;if((pl.gol||0)>DA.g){DA.g=pl.gol;avisar('Se golpeó el pedido: +'+ENVG+' segundos',1.4)}
 if(D<9&&v<7){DA.q+=dt;if(DA.q>.35){DA.q=0;if(++DA.k>=d.L.length){desTermina(nivelD(d,envT()),'entregaste todo en '+tiempo(envT()));return}tono(988,.12);avisar('Entregado. '+(d.L.length-DA.k==1?'Queda una':'Quedan '+(d.L.length-DA.k)),1.3);envLuz(d)}}else DA.q=0;
 if(envT()>d.m[0]+.5)desTermina(0,'llegó frío')}
function envHud(){const d=DA.d,t=envT(),D=Math.hypot(pl.x-d.fx,pl.z-d.fz),k=[2,1,0].find(k=>t<=d.m[k])??0;pone('pos',tiempo(t));pone('info',D<26&&Math.abs(pl.v)>7?'¡Frená en la luz!':'Entrega '+(DA.k+1)+' de '+d.L.length+'   '+Math.round(D)+' m   '+NIVD[k+1]+' hasta '+tiempo(d.m[k]))}
/* SEGUIR AL COLECTIVO: hace su recorrido, frena en las paradas y vos tenés que quedarte entre 6 y 32 metros. Cuenta qué parte del viaje lo lograste. */
const BON={t:null,o:null},BOMI=6,BOMA=32;
function bonSaca(){if(!BON.t)return;const i=tran.indexOf(BON.t);i>=0&&tran.splice(i,1);sc.remove(BON.t.m.g);BON.t=null}
function bonSuelta(){if(BON.t)BON.fin=8}
function bonIni(d){bonSaca();const o=desRuta(d),m=armarTransito('bondi',d.i%7),t=BON.t={m,bo:1,x:0,z:0,h:0,v:0,y:0};tran.push(t);BON.o=o;BON.L=Math.min(o.dist,680);BON.s=o.sx+22;BON.fin=0;BON.pa=150;BON.q=0;BON.es=1.6;BON.tr=0;DA.b=0;DA.le=0;DA.gr=0;const f=o.S[Math.min(o.K-1,Math.round((o.sx+BON.L)/o.ds))];d.fx=f.x;d.fz=f.z;RUTAD.o=null;ubicar(pl,o,o.sx-2,o.S[Math.round(o.sx/o.ds)].hw*.3);pl.lejos=0;camIni=true;bonPone(0);avisar('Seguí al colectivo: ni muy cerca ni muy lejos, entre '+BOMI+' y '+BOMA+' metros',3.2)}
function bonPone(dt){const o=BON.o,t=BON.t,i=clamp(Math.round(BON.s/o.ds),0,o.K-1),p=o.S[i],q=o.S[Math.min(o.K-1,i+Math.round(5/o.ds))],of=clamp(p.hw*.42,0,p.hw-1.7)*1,x=p.x-p.tz*of,z=p.z+p.tx*of,h=Math.atan2(q.x-p.x||p.tx,q.z-p.z||p.tz),k=dt?Math.min(1,dt*5):1;t.x=dt?lerp(t.x,x,Math.min(1,dt*9)):x;t.z=dt?lerp(t.z,z,Math.min(1,dt*9)):z;t.h+=angd(h-t.h)*k;t.y=suelo(t.x,t.z,!!p.tun);const a=Math.sin(t.h)*1.6,b=Math.cos(t.h)*1.6;t.m.g.position.set(t.x,t.y,t.z);t.m.g.rotation.y=t.h;t.m.g.rotation.x=-Math.atan((suelo(t.x+a,t.z+b,!!p.tun)-suelo(t.x-a,t.z-b,!!p.tun))/3.2);detalleTransito(t.m,Math.hypot(t.x-pl.x,t.z-pl.z),t.v*dt)}
function bonPaso(dt){const t=BON.t;if(!t)return;const o=BON.o,d=DA.d,va=BON.s-o.sx,S=Math.sin(t.h),K=Math.cos(t.h);
 let tv=13.5;const i=Math.round(BON.s/o.ds);for(let k=0;k<26;k+=3){const q=o.S[Math.min(o.K-1,i+Math.round(k/o.ds))];tv=Math.min(tv,Math.max(5,q.v*.52)+k*.12)}
 // paradas: cada tanto frena de golpe, espera y arranca
 if(BON.es>0){BON.es-=dt;tv=0}else if(va>BON.pa-16&&va<BON.L-60){tv=Math.min(tv,Math.max(0,(BON.pa-va)*.75));if(va>BON.pa-1.2||t.v<.4&&va>BON.pa-4){BON.es=2.1;BON.pa+=165+45*hash(BON.pa|0,d?d.i:1)}}
 // no se lleva puesto a nadie; si lo traban mucho, sigue
 let tr=0;for(const q of tran){if(q===t||q.x>9e4)continue;const dx=q.x-t.x,dz=q.z-t.z,l=dx*S+dz*K;if(l>0&&l<t.m.l/2+q.m.l/2+3+t.v*.7&&Math.abs(dx*K-dz*S)<2)tr=1}if(tr&&BON.tr<3.5){tv=0;if(t.v<1)BON.tr+=dt}else if(!tr)BON.tr=0;
 t.v+=clamp(tv-t.v,-7*dt,2.6*dt);BON.s=Math.min(BON.s+t.v*dt,o.sx+BON.L+30);bonPone(dt);
 if(!(DA.on&&d.t=='bondi')){if((BON.fin-=dt)<0||Math.hypot(t.x-pl.x,t.z-pl.z)>150)bonSaca();return}
 DA.t+=dt;const D=Math.max(0,Math.hypot(t.x-pl.x,t.z-pl.z)-t.m.l/2-2);DA.D=D;if(DA.t<3)return;DA.gr+=dt;const ok=D>=BOMI&&D<=BOMA;if(ok)DA.b+=dt;DA.le=D>BOMA?DA.le+dt:0;
 if(DA.le>9||D>130)desTermina(0,'lo perdiste');else if(va>=BON.L-8){const p=Math.round(DA.b/DA.gr*100);desTermina(nivelD(d,p),'lo seguiste bien el '+p+' % del viaje')}}
function bonHud(){const D=DA.D||0,p=DA.gr>1?Math.round(DA.b/DA.gr*100):100,o=BON.o;pone('pos',Math.round(D)+' m');pone('info',(D<BOMI?'Muy cerca':D>BOMA?'¡Se te va!':'Bien ahí')+'   '+p+' %   Oro: '+DA.d.m[2]+' %   Faltan '+Math.max(0,Math.round(o.sx+BON.L-BON.s))+' m')}
const RUTAD={o:null,p:null};
function desHud(){if(DUE.a&&DA.on){const a=DUE.a,d=DA.d,D=Math.round(Math.hypot(a.x-pl.x,a.z-pl.z));if(d.t=='duelo'){$('pos').innerHTML=(pl.tot>=a.tot?1:2)+'º <small>de 2</small>';pone('info','Contra '+a.name+'   '+Math.max(0,Math.round(DUE.o.dist-pl.tot))+' m')}else{pone('pos',DA.ap>0?(3-DA.ap).toFixed(1).replace('.',','):D+' m');pone('info',DA.ap>0?'¡Seguí pegado!':a.name+' se escapa: le faltan '+Math.max(0,Math.round(DUE.o.dist-a.tot))+' m')}return}if(DA.d.t=='envio')return envHud();if(DA.d.t=='bondi')return bonHud();const d=DA.d,v=d.t=='ruta'?DA.t:d.s-DA.t,m=d.t=='cola'?Math.round(pl.sum-DA.s0+(pl.pts||0)*(pl.mul||1)):DA.n;pone('pos',d.t=='ruta'?tiempo(v):Math.max(0,v).toFixed(1).replace('.',','));const sig=[0,1,2].find(k=>d.t=='ruta'?v<=d.m[2-k]:m<d.m[k]);pone('info',d.t=='ruta'?NIVD[3-(sig??2)]+' hasta '+tiempo(d.m[2-(sig??2)])+'   '+Math.round(Math.hypot(pl.x-d.fx,pl.z-d.fz))+' m':(d.t=='cola'?m.toLocaleString('es-AR')+' puntos':m+' autos')+(sig!=null?'   '+NIVD[sig+1]+': '+d.m[sig].toLocaleString('es-AR'):'   ¡Oro!'))}
// en el mapa chico: dónde están, y el camino de la contrarreloj
function desMapa(g){if(!DEG.g)return;if(DA.on&&DA.d.o){if(RUTAD.o!=DA.d.o){RUTAD.o=DA.d.o;RUTAD.p=rutaPath(DA.d.o,1,0,0)}g.strokeStyle='#ffb52e';g.lineWidth=11;g.lineJoin='round';g.stroke(RUTAD.p);punto(g,{x:DA.d.fx,z:DA.d.fz},'#fff',14)}for(const d of DES)if(Math.hypot(d.x-pl.x,d.z-pl.z)<260)punto(g,d,DEH[d.t],desEst(d)==3?8:14)}
const desIr=c=>c.d?(desEst(c.d)?DESN[c.d.t]+': '+c.d.n+' ('+NIVD[desEst(c.d)].toLowerCase()+')':DESN[c.d.t]+': '+c.d.n):'Correr: '+c.e.n;
