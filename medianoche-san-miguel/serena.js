/* SMU (San Miguel Underground) · Serena: te lleva de la mano en las cinco primeras carreras.
   Cada carrera enseña una cosa y abre una parte del juego. save.ser dice por cuál vas (5 = recorrido terminado);
   sin definir es una partida de antes, y ahí pregunta. Se puede saltear cuando quieras desde Ajustes. */
const SERF=5,guiado=()=>save.ser!=null&&save.ser<SERF,
 // qué secciones del menú y qué piezas están a la vista
 serTab=i=>!guiado()||i==0||i==4||i==3&&save.ser>0,
 serPieza=k=>!guiado()||(PARTS[k].g?save.ser>2:['go','fr','su'].includes(k)||save.ser>1),
 serSpon=()=>!guiado()||save.ser>3;
const SER={run:-1,L:[],a:null,t:0,gap:0,ac:0,fa:0,pin:null,gol:0};

/* ---------- SU SEÑAL: un asistente de a bordo, flecha verde de navegador con la voz abajo ---------- */
const SERI='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="sg1" cx=".5" cy=".46" r=".62"><stop offset="0" stop-color="#0d3a26"/><stop offset=".6" stop-color="#07180f"/><stop offset="1" stop-color="#040b08"/></radialGradient><linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8ffdd"/><stop offset=".45" stop-color="#4dff97"/><stop offset="1" stop-color="#14b45c"/></linearGradient><linearGradient id="sg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5bf09b"/><stop offset="1" stop-color="#0a7a3c"/></linearGradient></defs><rect width="120" height="120" fill="url(#sg1)"/><g transform="translate(0 -8)"><g fill="none" stroke="#3dff8a"><circle class="on" cx="60" cy="54" r="40" stroke-width="1.6" opacity=".5"/><circle class="on o2" cx="60" cy="54" r="40" stroke-width="1.6" opacity=".25"/></g><g class="tri" stroke-linejoin="round" stroke-width="5"><path d="M60 24 L34 78 L60 67Z" fill="url(#sg2)" stroke="url(#sg2)"/><path d="M60 24 L86 78 L60 67Z" fill="url(#sg3)" stroke="url(#sg3)"/></g><g class="voz" fill="#3dff8a"><rect x="40" y="94" width="5" height="12" rx="2.5"/><rect x="49" y="94" width="5" height="12" rx="2.5"/><rect x="58" y="94" width="5" height="12" rx="2.5"/><rect x="67" y="94" width="5" height="12" rx="2.5"/><rect x="76" y="94" width="5" height="12" rx="2.5"/></g></g></svg>';
{const d=document.createElement('div');d.id='ser';d.hidden=true;d.innerHTML='<div class="fo">'+SERI+'</div><div class="tx"><small>Serena</small><p></p><span></span><div class="bo"></div></div>';document.body.append(d)}
// muestra un mensaje. k: la tecla que hace falta. bot: [[texto, acción], …]
function serDice(t,k,bot,cla){const e=$('ser'),[p,s,b]=[e.querySelector('p'),e.querySelector('span'),e.querySelector('.bo')],nu=e.hidden||p.textContent!==t;p.textContent=t;s.innerHTML=k||'';s.hidden=!k;b.innerHTML='';for(const[n,f]of bot||[]){const q=document.createElement('button');q.type='button';q.textContent=n;q.onclick=()=>{suena('elige',.32,1,0,.2);f()};b.append(q)}b.hidden=!b.children.length;e.className=cla||'';e.hidden=false;if(nu){void e.offsetWidth;e.classList.add('va');if(AC)nota(AC.currentTime,.09,'sine',880,.09,1320),nota(AC.currentTime+.09,.12,'sine',1320,.07)}}
const serCalla=()=>{$('ser').hidden=true;SER.a=null};
const serK=a=>touch?({g:'El auto acelera solo',b:'Freno, con el pulgar izquierdo',h:'Derrape, arriba del freno',n:'Nitro, con el pulgar derecho'}[a]||''):'<kbd>'+(PAD.on?joyN(a):tecN(a))+'</kbd>';

/* ---------- LO QUE DICE EN CARRERA ----------
   t texto, k tecla, si: cuándo aparece, ok: qué hay que hacer, m: segundos como mucho, b: qué contesta si sale bien */
const serVuelta=()=>!trk.ab&&pl.vuelta>=ev.v-1,serAd=m=>ai.some(a=>!a.fuera&&a.tot-pl.tot>3&&a.tot-pl.tot<m),serLe=n=>touch?'':n;
const SERL=[
 ()=>[{t:'Soy Serena. Vos manejá, que yo te voy cantando lo que viene.',si:()=>mode=='count'&&cd<4,m:2.6},
  {t:'Pisá el acelerador justo cuando diga ¡Ya!',k:serK('g'),si:()=>mode=='count'&&cd<1.9||mode=='race'&&time<1,ok:()=>mode=='race'&&pl.v>11,m:9},
  {t:'Viene una esquina: frená antes y después doblá.',k:serK('b'),si:()=>mode=='race'&&time>3&&intCurva()<95&&pl.v>7,ini:()=>{SER.g=INT.p},ok:()=>intPaso(SER.g),m:12,b:'Eso. Entrás lento y salís rápido.'},
  {t:'¿Ves el cartel amarillo en la esquina? Es un atajo: cortá por Perón y te ahorrás dos cuadras.',k:touch?'Doblá a la izquierda':'← A la izquierda',si:()=>mode=='race'&&pl.vuelta<1&&atajoCerca()<190,ini:()=>{SER.g=ATJ.ok;SER.fa=ATJ.v.i0;SER.fr=0},ok:()=>{if(pl.lejos&&!SER.fr&&atajoFalta()<95){SER.fr=1;serDice('Frená ahora: el atajo termina y se dobla a la izquierda.',serK('b'))}return ATJ.ok>SER.g},no:()=>!pl.lejos&&!ATJ.hit&&pl.idx>SER.fa+30,m:30,b:'¡Eso! Ellos dieron toda la vuelta y vos no.',n:'Te lo pasaste. Tranqui, en la otra vuelta lo agarramos.'},
  {t:'Los atajos van en dorado en el mapa. No todas las carreras tienen, así que fijate siempre.',si:()=>ATJ.ok>0&&!pl.lejos,m:5},
  {t:'Ahí viene el atajo otra vez. ¡Por Perón!',k:touch?'Doblá a la izquierda':'← A la izquierda',si:()=>mode=='race'&&pl.vuelta>=1&&atajoCerca()<170,ini:()=>{SER.g=ATJ.ok;SER.fa=ATJ.v.i0;SER.fr=0},ok:()=>{if(pl.lejos&&!SER.fr&&atajoFalta()<95){SER.fr=1;serDice('Frená ahora: el atajo termina y se dobla a la izquierda.',serK('b'))}return ATJ.ok>SER.g},no:()=>!pl.lejos&&!ATJ.hit&&pl.idx>SER.fa+30,m:30,b:'¡Hermoso! Ahora cuidá la punta.'},
  {t:'¿Trabado? Con esto volvés a la calle.',k:serK('re'),si:()=>time>6&&Math.abs(pl.v)<1.5,m:4},
  {t:'Última vuelta. Con el segundo puesto ya pasás, pero andá a ganarla.',si:serVuelta,m:5}],
 ()=>[{t:'Acá no se dobla: sos vos y la caja de cambios.',si:()=>mode=='count'&&cd<4,m:2.8},
  {t:'Cuando la aguja entre en el verde, pasá el cambio.',k:touch?'Cambio, arriba del freno':PAD.on?joyN('h'):'<kbd>↑</kbd>',si:()=>mode=='race'&&pl.g==1&&pl.rpm>.5,ok:()=>pl.g>1,m:9},
  {t:'¡Ese fue perfecto! Hacé igual los que faltan.',si:()=>pl.ult=='¡Perfecto!',m:2.6,u:1},
  {t:'Un poco antes de tiempo. Aguantala hasta el verde.',si:()=>pl.ult=='Muy temprano',m:2.6,u:1},
  {t:'Te pasaste de vueltas: si la dejás en rojo, fundís.',si:()=>pl.ult=='Tarde',m:2.6,u:1},
  {t:'Hay uno adelante: cambiá de carril.',k:touch?'':PAD.on?'Palanca':'<kbd>←</kbd> <kbd>→</kbd>',si:()=>mode=='race'&&tran.some(t=>t.s-pl.sp>0&&t.s-pl.sp<80&&Math.abs(t.off-pl.off)<2.4),m:3}],
 ()=>[{t:'Esta es de un tirón, hasta las vías. Y ahora tenés nitro.',si:()=>mode=='count'&&cd<4,m:3},
  {t:'Recta larga. ¡Metele nitro!',k:serK('n'),si:()=>mode=='race'&&pl.v>19&&intCurva()>100&&pl.nit>.15,ok:dt=>{pl.nit=Math.max(pl.nit,.3);if(pl.nitOn)SER.ac+=dt;return SER.ac>.6},m:8,b:'¡Así! Siempre en las rectas.'},
  {t:'Pegate atrás del que va adelante: te corta el viento y te chupa.',si:()=>mode=='race'&&pl.v>18&&serAd(45)&&time>8,ok:()=>pl.reb>.5,m:7,b:'Eso es el rebufo. Ahora pasalo.'},
  {t:'Ojo, acá también hay un atajo: seguí las flechas amarillas.',si:()=>mode=='race'&&atajoCerca()<150,m:5},
  {t:'El nitro se carga derrapando, con el rebufo y pasando finito.',si:()=>mode=='race'&&time>10&&pl.nit<.3,m:5},
  {t:'Ya estamos llegando a las vías. Tirale con todo lo que te quede.',si:()=>pl.tot/trk.dist>.76,m:4.5}],
 ()=>[{t:'Acá no gana el que llega primero. Gana el que suma más puntos cruzado.',si:()=>mode=='count'&&cd<4,m:3},
  {t:'Entrá con velocidad, doblá y tocá el freno de mano.',k:serK('h'),si:()=>mode=='race'&&intCurva()<75&&pl.v>11,ok:dt=>{if(Math.abs(pl.sl||0)>4)SER.ac+=dt;return SER.ac>.35},m:12,b:'¡Ahí está! Mirá cómo suma.'},
  {t:'Encadená una curva con la otra sin enderezar: multiplica.',si:()=>pl.pts>0&&(pl.mul||1)>=2,m:4.5},
  {t:'Ojo con el cordón y los autos: si chocás, perdés lo que venías juntando.',si:()=>(pl.gol||0)>0,m:4.5},
  {t:'Ya tenés el bronce. Vamos por la plata.',si:()=>pl.sum>=(ev.meta||[900])[0],m:4}],
 ()=>[{t:'Ese es Kaneda. Si le ganás, te quedás con su auto.',si:()=>mode=='count'&&cd<4,m:3},
  {t:'Tranqui, lo tenés ahí. Se equivoca en las frenadas: esperalo.',si:()=>mode=='race'&&time>11&&pl.tot<ai[0].tot,m:5},
  {t:'¡Lo pasaste! Ahora no mires para atrás.',si:()=>mode=='race'&&time>7&&pl.tot>ai[0].tot+4,m:4},
  {t:'Última vuelta. Guardate el nitro para la recta.',si:serVuelta,m:4.5}]];
function serena(dt){const S=SER;if(S.run<0){if(mode!='menu'&&$('end').hidden&&!$('ser').hidden)serCalla();return}if(mode=='menu'){S.run=-1;return}if(mode=='end'){if(S.a)serCalla();return}if(pausa)return;
 if(S.a){const a=S.a;S.t+=dt;if(a.f){if(S.t>a.f)serCalla();return}let bien=false;try{bien=a.ok&&a.ok(dt)}catch(e){}let mal=false;try{mal=!bien&&a.no&&a.no()}catch(e){}if(mal){S.gap=.9;if(a.n){serDice(a.n,'');a.f=2.4;S.t=0}else serCalla();return}if(bien||S.t>a.m){S.gap=.9;if(bien&&a.b){serDice(a.b,'');a.f=1.7;S.t=0;tono(880,.07)}else serCalla()}return}
 if((S.gap-=dt)>0)return;for(const a of S.L){if(a.y)continue;let v=false;try{v=a.si()}catch(e){}if(!v)continue;a.y=1;if(a.u)S.L.forEach(q=>{if(q.u)q.y=1});S.a=a;S.t=0;S.ac=0;a.ini&&a.ini();serDice(a.t,a.k);break}}

/* ---------- ENTRE CARRERA Y CARRERA ---------- */
// lo que dice en el menú en cada paso: d lo primero (con a dónde llevarte), y c cuando ya pasaste por ahí
const SERM=[{c:'Esta noche salís conmigo. Arrancamos tranqui: una vuelta a la plaza.'},
 {d:'¡Bien ahí! Ya tenés plata. Vení al taller y ponele gomas o frenos: lo vas a notar en la primera esquina.',v:'Ir al taller',i:3,c:'Lo que sigue es una picada en Perón. Recta pura y cambios.'},
 {d:'Se abrieron el motor y la caja. Y te dejé un nitro puesto: es regalo mío.',v:'Ver el motor',i:3,p:'mo',c:'Ahora un sprint hasta las vías. Estrená el nitro.'},
 {d:'Andás bien, pero el auto parece recién salido de la agencia. Ponele unas llantas o un neón: con más estilo te pagan más.',v:'Darle estilo',i:3,p:'ne',c:'En la catedral se corre distinto: hay que derrapar.'},
 {d:'Ya hay gente que pregunta por vos. Elegí un sponsor: te paga un extra si cumplís.',v:'Ver sponsors',i:0,s:1,c:'Falta uno solo: Kaneda, el dueño del centro. ¿Vamos?'}];
const serFin=()=>{save.ser=SERF;save.serV=null;guardar()};
function serEmpieza(){save.ser=0;save.serV=null;save.serX=0;save.cap=0;save.sel=0;save.tab=0;CASA=grande();mira=null;recV=false;prob=null;SPV=false;guardar();ponerAuto(true);menu();foco()}
function serMenu(){if(ELE.on)return;if(mode!='menu'||TIT.on||typeof ESC=='object'&&ESC.on||typeof PAN=='object'&&PAN.a||QUI.on||INT.fin||!$('pri').hidden||!$('tap').hidden||$('menu').hidden){$('ser').hidden=true;return}
 const casa=CASA&&grande();
 if(save.ser==null){if(!empezo()){save.ser=0}else if(!casa&&(grande()||save.tab)){$('ser').hidden=true;return}else{serDice('Soy Serena, tu asistente de a bordo. Si querés te acompaño en las primeras carreras y te muestro el juego de a poco. No perdés nada de lo que tenés.','',[['Dale, vamos',serEmpieza],['Ya conozco todo',()=>{serFin();menu();foco()}]],'men pre');return}}
 if(!guiado()){if(save.serF&&(casa||!grande()&&save.tab==0)){serDice('¡Le ganaste a Kaneda! Se abrió todo: la concesionaria, la calle libre y Muñiz. Yo sigo acá: cada vez que vuelvas te digo qué conviene.','',[['Gracias, Sere',()=>{save.serF=0;guardar();menu();foco()}]],'men');return}serSigue(casa);return}
 const m=SERM[save.ser];if(m.d&&save.serV!==save.ser){if(casa||!grande()&&save.tab==0)serDice(m.d,'',[[m.v,()=>serLleva(m)]],'men');else $('ser').hidden=true;return}
 const dv=serDebe();if(casa||!grande()&&save.tab==0)serDice(dv<0?m.c:'Kaneda sólo corre con los que ganaron todo. Te falta '+CAP[0].ev[dv].n+': vamos por esa.','',null,'men');else if(save.tab==3)serDice({1:'Elegí Gomas o Frenos, mirá la barra verde y comprá la que te guste.',2:'Cada pieza tiene tres versiones. Fijate qué gana antes de pagar.',3:'Acá no hay piezas malas: es cuestión de gusto.'}[save.ser]||'Cuando quieras, salimos.','',null,'men ch');else if(SPV)serDice('Todos pagan algo al firmar. Fijate qué te pide cada uno.','',null,'men ch');else $('ser').hidden=true}
function serLleva(m){save.serV=save.ser;save.tab=m.i;CASA=false;SPV=!!m.s;if(m.i==3){grupo=m.p&&PARTS[m.p].g?1:0;parte=m.p||'go';nivP='';prob=null}guardar();ponerAuto(true);menu();foco()}
// lo próximo que falta correr
// Kaneda no corre hasta que ganaste las otras cuatro: si salteaste alguna perdiendo, primero va esa
const serDebe=()=>save.ser==4?CAP[0].ev.findIndex((e,i)=>i<4&&!save.hecho[e.id]):-1;
function proxima(){if(guiado()){const d=serDebe();return[0,d<0?save.ser:d]}for(let c=0;c<CAP.length;c++){if(!capAb(c))break;const i=CAP[c].ev.findIndex(e=>!save.hecho[e.id]);if(i>=0)return[c,i]}return[save.cap,save.sel]}
function correrYa(){const[c,i]=proxima();save.tab=0;save.cap=c;save.sel=i;const e=CAP[c].ev[i];if(!evAb(e)){CASA=false;SPV=false;menu();foco();return}$('ser').hidden=true;audio();largar(e)}
function serRegalo(k,v){if(tiene(k,v))return;(save.own[save.k]=save.own[save.k]||[]).push(k+v);tuneo()[k]=v;alComprar(k,v);if(cfDe(save.k).m[cfA()])anota()}

/* ---------- DESPUÉS DEL RECORRIDO ----------
   Serena no se va: en el inicio dice qué conviene hacer ahora y te lleva, y la primera vez que entrás a cada parte
   explica para qué sirve. Se apaga en Ajustes (save.serC=0). */
function serConsejo(){const C=CARS[save.k],n=NIVA[save.k],t=tuneo(),L=[];
 if(tapaLista())L.push(['La revista vio tu '+C.n+' y lo quiere en la tapa. Pagan '+plata(TAPA[save.tap][1])+'.','Sacar la foto',()=>tapa()]);
 const[c,i]=proxima(),e=CAP[c].ev[i];
 if(e.t=='duelo'&&!save.hecho[e.id]&&estilo(t)<jefeEst(c)-.001)L.push([CAP[c].j+' no corre con cualquiera: te pide estilo '+coma(jefeEst(c))+' y tenés '+coma(estilo(t))+'. Con llantas, alerón o vinilo llegás.','Darle estilo',()=>{parte='ll';serAbre(3,1)}]);
 const zm=[4,3,2,1,0].find(z=>capAb(z));if(zm>n){const q=NIVELES[zm].a.map(a=>a[0]).filter(k=>!save.cars.includes(k)&&!premioDe(k)&&PRECIO[k]<=save.cash)[0],ya=save.cars.find(k=>NIVA[k]>n);if(ya!=null)L.push(['Estás corriendo con un auto de nivel '+(n+1)+' y en el garaje tenés el '+CARS[ya].n+', que es de nivel '+(NIVA[ya]+1)+'.','Ver el garaje',()=>{irAutos(0);GARK=ya;menu()}]);else if(q!=null)L.push(['Ya te alcanza para un auto de nivel '+(zm+1)+'. El '+CARS[q].n+', por ejemplo.','Ir a la concesionaria',()=>irAutos(1)])}
 const m=REND.map(k=>[k,niv5(t[k]||0)]).sort((a,b)=>a[1]-b[1]).map(([k,v])=>{const o=opcNivel(k,v+1)[0];return o&&nivAb(v+1)&&!traba(k,o)&&(tiene(k,o)||precioP(k,o)<=save.cash)?[k,v+1]:null}).find(Boolean);
 if(m)L.push(['Tenés plata para mejorar el '+C.n+'. Lo que está más flojo: '+PARTS[m[0]].n.toLowerCase()+'. Te alcanza para el nivel '+m[1]+'.','Ir al taller',()=>{parte=m[0];serAbre(3,0)}]);
 if(capAb(c)&&!save.spo[c]&&serSpon())L.push(['En esta zona todavía no elegiste sponsor. Te pagan extra por lo que ibas a hacer igual.','Ver sponsors',()=>{save.cap=c;SPV=true;serAbre(0)}]);
 L.push([save.hecho[e.id]?'Ya ganaste todo lo que hay. Te quedan las medallas de la calle y los récords.':'Lo que sigue: '+e.n+', '+TIPO[e.t].toLowerCase()+(e.w?' con '+CLIMA[e.w].toLowerCase():'')+'.','',null]);return L[0]}
function serAbre(tab,g){save.tab=tab;CASA=false;if(g!=null)grupo=g;nivP='';prob=null;guardar();ponerAuto(true);menu();foco()}
const SERT={gar:'Este es tu garaje. Cada auto queda como lo dejaste: piezas, colores y ajustes son sólo de él.',con:'Acá se compran. Las barras verdes y rojas lo comparan con el que estás usando.',tal:'Elegí una pieza y mirá la escalera: del 1 al 5, cada escalón es mejor. Los cerrados se abren ganando zonas.',est:'Nada de esto cambia cómo anda. Suma estilo, y el estilo es plata.',ava:'Esto es para los que quieren afinar fino. Si no lo tocás, lo resuelve el juego.',lib:'Acá no hay historia: salís a pasear, buscás desafíos o corrés la pista que quieras.',lin:'Creá una sala y pasale el código a tu amigo. O pegá el que te pasó él.',buz:'Leemos todo. Y si conocés un lugar de San Miguel que tenga que estar, mandá la foto.'};
function serSigue(casa){if(save.serC===0){$('ser').hidden=true;return}const V=save.vis=save.vis||{};if(casa||!grande()&&save.tab==0&&!SPV){const q=serConsejo();serDice(q[0],'',q[1]?[[q[1],q[2]]]:null,'men');return}
 const k=save.tab==2?AUM?'con':'gar':save.tab==3?['tal','est','ava'][grupo]:save.tab==1?'lib':save.tab==6?'lin':save.tab==7?'buz':'';if(!k){$('ser').hidden=true;return}if(SER.sec==k&&V[k])return;if(V[k]){$('ser').hidden=true;SER.sec=k;return}V[k]=1;SER.sec=k;guardar();serDice(SERT[k],'',null,'men ch')}
// consejos sueltos en carrera, la primera vez que aparece cada cosa
const SERV=[['eli',()=>ev.t=='eliminacion','Eliminación: en cada tramo se va el último. No hace falta ir primero, hace falta no ir último.'],['llu',()=>ev.w==1||clima==1,'Con lluvia frená bastante antes. Las gomas para lluvia se notan un montón.'],['neb',()=>clima==2,'No se ve nada. Mirá el mapa: te dice la curva antes que los ojos.'],['tra',()=>ev.tr&&tran.length>0,'Hay tránsito. Pasarlos finito carga nitro; chocarlos, no.'],['lib',()=>mode=='free'&&ev.t=='libre'&&!ev.taller,'Las luces de colores son desafíos. Pasá por arriba de una y arranca sola.']];
function serSuelto(){if(save.serC===0||guiado())return;const V=save.vis=save.vis||{},q=SERV.find(q=>!V['v'+q[0]]&&q[1]());if(!q)return;V['v'+q[0]]=1;guardar();SER.run=90;SER.gap=0;SER.L=[{t:q[2],si:()=>true,m:6}]}

/* ---------- ENGANCHES ---------- */
{const l0=largar;largar=function(e,...r){$('ser').hidden=true;const x=l0(e,...r);SER.run=-1;SER.a=null;ATJ.hit=null;ATJ.ok=0;if(guiado()&&e===CAP[0].ev[save.ser]){/* la primera es para ganarla: los rivales van más tranquilos, y más todavía si ya perdiste */if(save.ser==0)ai.forEach(a=>{const k=.945-.03*(save.serX||0);a.sk*=k;a.max*=k});if(save.ser==2&&!pl.car.C.ni){pl.car.C.ni=1;pl.nit=1;conNitro()}SER.run=save.ser;SER.L=SERL[save.ser]();SER.gap=0;pl.ult=''}else if(!window.__sinsere)serSuelto();return x}}
{const r0=resultado;resultado=function(){r0();const n=SER.run;if(n>=50){SER.run=-1;serCalla();return}if(n<0||$('end').hidden)return;SER.run=-1;const ok=pl.ok&&!pl.roto,paso=ok||(save.serX=(save.serX||0)+1)>1;
 if(paso){save.serX=0;save.ser=n+1;save.cap=0;save.serV=null;if(save.ser==2)serRegalo('ni',PARTS.ni.ti.findIndex((t,i)=>i&&t==1));if(save.ser>=SERF){if(ok)save.serF=1;else{save.ser=n;save.serV=n}}if(guiado())save.sel=proxima()[1]}guardar();$('ga').textContent='Seguir';
 serDice(ok?['¡Muy bien! Eso fue una vuelta prolija.','¡Qué manera de pasar cambios!','¡Llegamos! Ese nitro te queda pintado.','Te vi cruzado toda la cuadra. Hermoso.','¡Le ganaste a Kaneda! El centro es tuyo.'][n]:n==4?'Por poco. Ponele alguna pieza más y vamos por la revancha.':n==0&&!ATJ.ok?'Te faltó el atajo de Perón. Seguí las flechas amarillas y los pasás a todos.':paso?'No importa, seguimos. Después volvés por la revancha.':'Por poco. Dale otra vez, que ya sabés cómo es.','',null,'fin')}}
{const m0=menu;let ult='';menu=function(){if(save.ser==null&&!empezo())save.ser=0;if(guiado()){if(!serTab(save.tab))save.tab=0;if(save.tab==0){save.cap=0;save.sel=Math.min(save.sel,save.ser)}if(save.tab==3){if(grupo==2||grupo==1&&save.ser<3)grupo=0;if(parte!='co'&&!serPieza(parte)){parte=grupo?parte:'go';nivP=''}}}if(save.tab!=0||!serSpon())SPV=false;
 m0();document.body.classList.toggle('guia',guiado());[...$('tabs').children].forEach((b,i)=>b.hidden=!serTab(i));
 if(guiado()){if(save.tab==0)[...$('ev').children].forEach((b,i)=>{if(i>save.ser){b.disabled=true;b.classList.add('no');const s=b.querySelector('small');if(s)s.textContent='Después'}});if(save.tab==3){[...$('gr').children].forEach((b,i)=>b.hidden=i==2||i==1&&save.ser<3);[...$('pa').children].forEach(b=>b.hidden=b.dataset.k!='co'&&!serPieza(b.dataset.k))}}
 inicio();serMenu();const c=(CASA&&grande()?'c':'')+save.tab+(SPV?'s':'');if(c!=ult){ult=c;for(const q of['izq','der','inicio']){const e=$(q);e.classList.remove('ent');void e.offsetWidth;e.classList.add('ent')}}}}

/* ---------- LA PANTALLA PRINCIPAL ----------
   Una lista corta sobre la ciudad: lo primero es siempre lo que toca correr. */
{const d=document.createElement('div');d.id='inicio';$('menu').append(d)}
const INI={i:0,L:[]};
function inicioLista(){const[c,i]=proxima(),e=CAP[c].ev[i],fin=!guiado()&&save.hecho[e.id],L=[{t:'Correr',s:e.n+' · '+TIPO[e.t],f:correrYa,g:1}];
 if(!guiado())L.push({t:c<3?'Historia':'Zonas',s:(c<3?'Capítulo ':'Zona ')+(c+1)+': '+CAP[c].n+' · '+hechos(c)+' de 5',i:0});
 if(serTab(3))L.push({t:'Taller',s:'Mejorá tu '+CARS[save.k].n,i:3});
 if(!guiado())L.push({t:'Garaje',s:save.cars.length==1?'Tu '+CARS[save.k].n:'Tus '+save.cars.length+' autos',f:()=>irAutos(0)},{t:'Concesionaria',s:'Balbín Automotores',f:()=>irAutos(1)},{t:'La calle',s:'Manejo libre, desafíos y pistas',i:1});
 if(!guiado()&&!touch)L.push({t:'Con un amigo',s:'Una carrera de a dos por internet',f:()=>linAbre()});L.push({t:'Opiná',s:'Comentarios y lugares para sumar',f:()=>buzAbre(0)});L.push({t:'Ajustes',s:'Sonido, gráficos y controles',i:4});if(!guiado())L.push({t:'Guía',s:'Todo lo que hay que saber',i:5});return L}
function inicio(){const d=$('inicio'),on=CASA&&grande()&&mode=='menu';d.hidden=!on;if(!on)return;INI.L=inicioLista();INI.i=clamp(INI.i,0,INI.L.length-1);d.innerHTML='';INI.L.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.className=(q.g?'gr ':'')+(i==INI.i?'si':'');b.style.setProperty('--n',i);b.innerHTML='<b></b><span></span>';b.firstChild.textContent=q.t;b.lastChild.textContent=q.s;b.onmouseenter=()=>{if(INI.i!=i){INI.i=i;marcaInicio();suena('tac',.2,1,0,0)}};b.onclick=()=>{INI.i=i;inicioEntra()};d.append(b)});MC.e!==undefined&&0}
function marcaInicio(){[...$('inicio').children].forEach((b,i)=>b.classList.toggle('si',i==INI.i))}
girarCasa=function(d){INI.i=(INI.i+d+INI.L.length)%INI.L.length;marcaInicio();suena('tac',.35,1,0,0)};
function inicioEntra(){const q=INI.L[INI.i];if(!q)return;if(q.f){suena('elige',.4,.8,0,.25);q.f();return}save.tab=q.i;if(q.i==0){const[c,i]=proxima();save.cap=c;save.sel=i}const m=guiado()&&SERM[save.ser];if(m&&m.d&&save.serV!==save.ser&&m.i==q.i){suena('elige',.4,.9,0,.25);serLleva(m);return}entrar()}

/* ---------- SPONSORS, EN SU PROPIA PANTALLA ---------- */
function spFila(z){const el=$('sp');el.innerHTML='';const c=save.spo[z];el.hidden=!capAb(z)||!serSpon();if(el.hidden)return;const b=document.createElement('button');b.type='button';b.className='spf';doble(b,c?SPO[c.i].n:'Sponsor',c?(c.ok?'Contrato cumplido':SPO[c.i].m?c.n+' de '+SPO[c.i].m:'En curso'):'Elegí uno y cobrás extra');b.onclick=()=>{SPV=true;menu();foco()};el.append(b)}
{const s0=spPanel;spPanel=function(z){if(!SPV){spFila(z);return}s0(z);const b=document.createElement('button');b.type='button';b.className='spf';b.textContent='Volver a las carreras';b.onclick=()=>{SPV=false;menu();foco()};$('sp').append(b)};const f0=spFirmar;spFirmar=function(z,i){f0(z,i);SPV=false}}
{const a0=masAjustes;masAjustes=function(el,S){a0(el,S);if(el.id!='aj'||S!=4)return;const d=document.createElement('div');d.className='aj';d.innerHTML='<span>Serena</span><div class="opts"></div>';for(const[n,f]of guiado()?[['Saltear el recorrido',()=>{serFin();menu()}]]:[['Hacer el recorrido',serEmpieza],[save.serC===0?'Que vuelva a aconsejar':'Que no aconseje',()=>{save.serC=save.serC===0?1:0;guardar();menu()}]]){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=f;d.lastChild.append(b)}el.append(d);
 const r=document.createElement('div');r.className='aj';r.innerHTML='<span>Rivales</span><div class="opts"></div>';DIF.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.textContent=q.n;b.title=q.p==1?'Premio normal':q.p<1?'Pagan menos':'Pagan más';b.setAttribute('aria-pressed',save.dif==i);b.onclick=()=>{save.dif=i;guardar();menu();foco()};r.lastChild.append(b)});el.append(r)}}
// la portada, el nombre y la intro tapan el menú: el cartel del menú se va con ellos y vuelve cuando el menú vuelve
for(const k of['abrirPortada','quienAbrir','introIni']){const f0=window[k];window[k]=function(...r){const x=f0(...r);if(typeof SER=='object'&&$('menu').hidden&&SER.run<0)serCalla();return x}}

