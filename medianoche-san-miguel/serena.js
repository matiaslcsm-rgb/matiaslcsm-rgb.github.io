/* SMU (San Miguel Underground) · Serena: te lleva de la mano en las cinco primeras carreras.
   Cada carrera enseña una cosa y abre una parte del juego. save.ser dice por cuál vas (5 = recorrido terminado);
   sin definir es una partida de antes, y ahí pregunta. Se puede saltear cuando quieras desde Ajustes. */
const SERF=5,guiado=()=>save.ser!=null&&save.ser<SERF,
 // qué secciones del menú y qué piezas están a la vista
 serTab=i=>!guiado()||i==0||i==4||i==3&&save.ser>0,
 serPieza=k=>!guiado()||(PARTS[k].g?save.ser>2:['go','fr','su'].includes(k)||save.ser>1),
 serSpon=()=>!guiado()||save.ser>3;
const SER={run:-1,L:[],a:null,t:0,gap:0,ac:0,fa:0,pin:null,gol:0};

/* ---------- SU RETRATO (dibujo propio) ---------- */
const SERI='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="sg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12384a"/><stop offset="1" stop-color="#070d12"/></linearGradient><linearGradient id="sg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2a887"/><stop offset=".62" stop-color="#c98764"/><stop offset="1" stop-color="#8d5a48"/></linearGradient></defs><rect width="120" height="120" fill="url(#sg1)"/><circle cx="96" cy="26" r="30" fill="#37d6ff" opacity=".16"/>'
 +'<path d="M25 66C18 34 34 11 61 11c28 0 42 21 37 52-2 15 3 30 11 42l-20 9H30L13 104c9-9 14-22 12-38z" fill="#17110f"/>'
 +'<path d="M10 120c3-17 17-24 34-28l16 9 17-9c18 4 30 12 33 28z" fill="#10181d"/><path d="M44 92l16 9 17-9 4 3-9 25H49l-9-25z" fill="#e8eef0"/><path d="M44 91l-9 4 11 25h7zM77 91l9 4-11 25h-7z" fill="#24323a"/><path d="M35 95l-3 1 12 24h3zM86 95l3 1-12 24h-3z" fill="#37d6ff"/>'
 +'<path d="M49 76h23v17c-5 9-18 9-23 0z" fill="#b57556"/><path d="M36 50c0-20 10-29 25-29s25 9 25 29c0 21-11 36-25 36S36 71 36 50z" fill="url(#sg2)"/>'
 +'<path d="M49 76c7 7 17 7 23 0-5 8-17 8-23 0z" fill="#8a5441" opacity=".7"/>'
 +'<path d="M40.500 46.500c4-3.600 9-3.800 13.500-1.600" fill="none" stroke="#1c120f" stroke-width="2.700" stroke-linecap="round"/><path d="M68 44.900c4.500-2.200 9.500-2 13.500 1.600" fill="none" stroke="#1c120f" stroke-width="2.700" stroke-linecap="round"/>'
 +'<path d="M42 54c3-4 9-4 12 .6-3.500 2.800-9 2.800-12-.6z" fill="#f6f2ee"/><path d="M68 54.600c3-4.600 9-4.600 12-.6-3 3.400-8.500 3.400-12 .6z" fill="#f6f2ee"/><circle cx="48.400" cy="54" r="2.900" fill="#3a2216"/><circle cx="73.800" cy="54" r="2.900" fill="#3a2216"/><circle cx="49.300" cy="53" r=".9" fill="#fff"/><circle cx="74.700" cy="53" r=".9" fill="#fff"/>'
 +'<path d="M41 53.800c3.400-5 10-5 13.600.8" fill="none" stroke="#120b09" stroke-width="2.200" stroke-linecap="round"/><path d="M67.400 54.600c3.600-5.800 10.200-5.800 13.600-.8" fill="none" stroke="#120b09" stroke-width="2.200" stroke-linecap="round"/>'
 +'<path d="M62 54c1.500 5 3 8 3 10.500 0 2-4.500 2.400-6.200 1" fill="none" stroke="#96604a" stroke-width="1.800" stroke-linecap="round"/><path d="M51.500 72.500c3.500-2.600 7-2.700 9.800-1.300 3-1.400 6.300-1.200 9.300 1.100-3.500 4.800-14.500 5.200-19.100.2z" fill="#b5424a"/><path d="M52.500 72.600c5.500 1.200 12 1.200 17.300-.3" fill="none" stroke="#6b1f2a" stroke-width="1.100"/>'
 +'<path d="M36 55C31 31 44 17 62 17c19 0 29 14 25 40-3-13-9-22-19-28-8 9-22 11-32 26z" fill="#1d1513"/><path d="M68 29c9 6 15 14 18 26 2 14 3 27 11 37-10-5-15-17-16-31-1-12-5-22-13-32z" fill="#37d6ff"/><path d="M36 52c-5 18-1 32-13 46 13-4 18-18 17-34z" fill="#1d1513"/>'
 +'<circle cx="35.500" cy="70" r="5.600" fill="none" stroke="#ffcf4a" stroke-width="2"/></svg>';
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
  {t:'Mirá el mapa de arriba: te marca por dónde va la vuelta.',si:()=>time>16&&intCurva()>70,m:4.5},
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
  {t:'El nitro se carga derrapando, con el rebufo y pasando finito.',si:()=>mode=='race'&&time>10&&pl.nit<.3,m:5},
  {t:'Ya estamos llegando a las vías. Tirale con todo lo que te quede.',si:()=>pl.tot/trk.dist>.76,m:4.5}],
 ()=>[{t:'Acá no gana el más rápido. Gana el que más se cruza.',si:()=>mode=='count'&&cd<4,m:3},
  {t:'Entrá con velocidad, doblá y tocá el freno de mano.',k:serK('h'),si:()=>mode=='race'&&intCurva()<75&&pl.v>11,ok:dt=>{if(Math.abs(pl.sl||0)>4)SER.ac+=dt;return SER.ac>.35},m:12,b:'¡Ahí está! Mirá cómo suma.'},
  {t:'Encadená una curva con la otra sin enderezar: multiplica.',si:()=>pl.pts>0&&(pl.mul||1)>=2,m:4.5},
  {t:'Ojo con el cordón y los autos: si chocás, perdés lo que venías juntando.',si:()=>(pl.gol||0)>0,m:4.5},
  {t:'Ya tenés el bronce. Vamos por la plata.',si:()=>pl.sum>=(ev.meta||[900])[0],m:4}],
 ()=>[{t:'Ese es Rulo. Si le ganás, te quedás con su auto.',si:()=>mode=='count'&&cd<4,m:3},
  {t:'Tranqui, lo tenés ahí. Se equivoca en las frenadas: esperalo.',si:()=>mode=='race'&&time>11&&pl.tot<ai[0].tot,m:5},
  {t:'¡Lo pasaste! Ahora no mires para atrás.',si:()=>mode=='race'&&time>7&&pl.tot>ai[0].tot+4,m:4},
  {t:'Última vuelta. Guardate el nitro para la recta.',si:serVuelta,m:4.5}]];
function serena(dt){const S=SER;if(S.run<0){if(mode!='menu'&&$('end').hidden&&!$('ser').hidden)serCalla();return}if(mode=='menu'){S.run=-1;return}if(mode=='end'){if(S.a)serCalla();return}if(pausa)return;
 if(S.a){const a=S.a;S.t+=dt;if(a.f){if(S.t>a.f)serCalla();return}let bien=false;try{bien=a.ok&&a.ok(dt)}catch(e){}if(bien||S.t>a.m){S.gap=.9;if(bien&&a.b){serDice(a.b,'');a.f=1.7;S.t=0;tono(880,.07)}else serCalla()}return}
 if((S.gap-=dt)>0)return;for(const a of S.L){if(a.y)continue;let v=false;try{v=a.si()}catch(e){}if(!v)continue;a.y=1;if(a.u)S.L.forEach(q=>{if(q.u)q.y=1});S.a=a;S.t=0;S.ac=0;a.ini&&a.ini();serDice(a.t,a.k);break}}

/* ---------- ENTRE CARRERA Y CARRERA ---------- */
// lo que dice en el menú en cada paso: d lo primero (con a dónde llevarte), y c cuando ya pasaste por ahí
const SERM=[{c:'Esta noche salís conmigo. Arrancamos tranqui: una vuelta a la plaza.'},
 {d:'¡Bien ahí! Ya tenés plata. Vení al taller y ponele gomas o frenos: lo vas a notar en la primera esquina.',v:'Ir al taller',i:3,c:'Lo que sigue es una picada en Perón. Recta pura y cambios.'},
 {d:'Se abrieron el motor y la caja. Y te dejé un nitro puesto: es regalo mío.',v:'Ver el motor',i:3,p:'mo',c:'Ahora un sprint hasta las vías. Estrená el nitro.'},
 {d:'Andás bien, pero el auto parece recién salido de la agencia. Ponele unas llantas o un neón: con más estilo te pagan más.',v:'Darle estilo',i:3,p:'ne',c:'En la catedral se corre distinto: hay que derrapar.'},
 {d:'Ya hay gente que pregunta por vos. Elegí un sponsor: te paga un extra si cumplís.',v:'Ver sponsors',i:0,s:1,c:'Falta uno solo: Rulo, el dueño del centro. ¿Vamos?'}];
const serFin=()=>{save.ser=SERF;save.serV=null;guardar()};
function serEmpieza(){save.ser=0;save.serV=null;save.serX=0;save.cap=0;save.sel=0;save.tab=0;CASA=grande();mira=null;recV=false;prob=null;SPV=false;guardar();ponerAuto(true);menu();foco()}
function serMenu(){if(mode!='menu'||TIT.on||ELE.on||QUI.on||INT.fin||!$('pri').hidden||!$('tap').hidden||$('menu').hidden){$('ser').hidden=true;return}
 const casa=CASA&&grande();
 if(save.ser==null){if(!empezo()){save.ser=0}else if(!casa&&(grande()||save.tab)){$('ser').hidden=true;return}else{serDice('Soy Serena. Si querés te acompaño en las primeras carreras y te muestro el juego de a poco. No perdés nada de lo que tenés.','',[['Dale, vamos',serEmpieza],['Ya conozco todo',()=>{serFin();menu();foco()}]],'men pre');return}}
 if(!guiado()){if(save.serF&&(casa||!grande()&&save.tab==0)){serDice('¡Le ganaste a Rulo! Se abrió todo: la concesionaria, la calle libre y Muñiz. Yo ando por acá.','',[['Gracias, Sere',()=>{save.serF=0;guardar();menu();foco()}]],'men');return}$('ser').hidden=true;return}
 const m=SERM[save.ser];if(m.d&&save.serV!==save.ser){if(casa||!grande()&&save.tab==0)serDice(m.d,'',[[m.v,()=>serLleva(m)]],'men');else $('ser').hidden=true;return}
 const dv=serDebe();if(casa||!grande()&&save.tab==0)serDice(dv<0?m.c:'Rulo sólo corre con los que ganaron todo. Te falta '+CAP[0].ev[dv].n+': vamos por esa.','',null,'men');else if(save.tab==3)serDice({1:'Elegí Gomas o Frenos, mirá la barra verde y comprá la que te guste.',2:'Cada pieza tiene tres versiones. Fijate qué gana antes de pagar.',3:'Acá no hay piezas malas: es cuestión de gusto.'}[save.ser]||'Cuando quieras, salimos.','',null,'men ch');else if(SPV)serDice('Todos pagan algo al firmar. Fijate qué te pide cada uno.','',null,'men ch');else $('ser').hidden=true}
function serLleva(m){save.serV=save.ser;save.tab=m.i;CASA=false;SPV=!!m.s;if(m.i==3){grupo=m.p&&PARTS[m.p].g?1:0;parte=m.p||'go';nivP='';prob=null}guardar();ponerAuto(true);menu();foco()}
// lo próximo que falta correr
// Rulo no corre hasta que ganaste las otras cuatro: si salteaste alguna perdiendo, primero va esa
const serDebe=()=>save.ser==4?CAP[0].ev.findIndex((e,i)=>i<4&&!save.hecho[e.id]):-1;
function proxima(){if(guiado()){const d=serDebe();return[0,d<0?save.ser:d]}for(let c=0;c<CAP.length;c++){if(!capAb(c))break;const i=CAP[c].ev.findIndex(e=>!save.hecho[e.id]);if(i>=0)return[c,i]}return[save.cap,save.sel]}
function correrYa(){const[c,i]=proxima();save.tab=0;save.cap=c;save.sel=i;const e=CAP[c].ev[i];if(!evAb(e)){CASA=false;SPV=false;menu();foco();return}$('ser').hidden=true;audio();largar(e)}
function serRegalo(k,v){if(tiene(k,v))return;(save.own[save.k]=save.own[save.k]||[]).push(k+v);tuneo()[k]=v;alComprar(k,v);if(cfDe(save.k).m[cfA()])anota()}

/* ---------- ENGANCHES ---------- */
{const l0=largar;largar=function(e,...r){$('ser').hidden=true;const x=l0(e,...r);SER.run=-1;SER.a=null;if(guiado()&&e===CAP[0].ev[save.ser]){if(save.ser==2&&!pl.car.C.ni){pl.car.C.ni=1;pl.nit=1;conNitro()}SER.run=save.ser;SER.L=SERL[save.ser]();SER.gap=0;pl.ult=''}return x}}
{const r0=resultado;resultado=function(){r0();const n=SER.run;if(n<0||$('end').hidden)return;SER.run=-1;const ok=pl.ok&&!pl.roto,paso=ok||(save.serX=(save.serX||0)+1)>1;
 if(paso){save.serX=0;save.ser=n+1;save.cap=0;save.serV=null;if(save.ser==2)serRegalo('ni',PARTS.ni.ti.findIndex((t,i)=>i&&t==1));if(save.ser>=SERF){if(ok)save.serF=1;else{save.ser=n;save.serV=n}}if(guiado())save.sel=proxima()[1]}guardar();$('ga').textContent='Seguir';
 serDice(ok?['¡Muy bien! Eso fue una vuelta prolija.','¡Qué manera de pasar cambios!','¡Llegamos! Ese nitro te queda pintado.','Te vi cruzado toda la cuadra. Hermoso.','¡Le ganaste a Rulo! El centro es tuyo.'][n]:n==4?'Por poco. Ponele alguna pieza más y vamos por la revancha.':paso?'No importa, seguimos. Después volvés por la revancha.':'Por poco. Dale otra vez, que ya sabés cómo es.','',null,'fin')}}
{const m0=menu;let ult='';menu=function(){if(save.ser==null&&!empezo())save.ser=0;if(guiado()){if(!serTab(save.tab))save.tab=0;if(save.tab==0){save.cap=0;save.sel=Math.min(save.sel,save.ser)}if(save.tab==3){if(grupo==2||grupo==1&&save.ser<3)grupo=0;if(!serPieza(parte)){parte=grupo?parte:'go';nivP=''}}}if(save.tab!=0||!serSpon())SPV=false;
 m0();document.body.classList.toggle('guia',guiado());[...$('tabs').children].forEach((b,i)=>b.hidden=!serTab(i));
 if(guiado()){if(save.tab==0)[...$('ev').children].forEach((b,i)=>{if(i>save.ser){b.disabled=true;b.classList.add('no');const s=b.querySelector('small');if(s)s.textContent='Después'}});if(save.tab==3){[...$('gr').children].forEach((b,i)=>b.hidden=i==1||i==2&&save.ser<3);const K=Object.keys(PARTS).filter(k=>PARTS[k].g==grupo);[...$('pa').children].forEach((b,i)=>b.hidden=!serPieza(K[i]))}}
 inicio();serMenu();const c=(CASA&&grande()?'c':'')+save.tab+(SPV?'s':'');if(c!=ult){ult=c;for(const q of['izq','der','inicio']){const e=$(q);e.classList.remove('ent');void e.offsetWidth;e.classList.add('ent')}}}}

/* ---------- LA PANTALLA PRINCIPAL ----------
   Una lista corta sobre la ciudad: lo primero es siempre lo que toca correr. */
{const d=document.createElement('div');d.id='inicio';$('menu').append(d)}
const INI={i:0,L:[]};
function inicioLista(){const[c,i]=proxima(),e=CAP[c].ev[i],fin=!guiado()&&save.hecho[e.id],L=[{t:'Correr',s:e.n+' · '+TIPO[e.t],f:correrYa,g:1}];
 if(!guiado())L.push({t:'Zonas',s:'Zona '+(c+1)+': '+CAP[c].n+' · '+hechos(c)+' de 5',i:0});
 if(serTab(3))L.push({t:'Taller',s:CARS[save.k].n+' · estilo '+coma(estilo(tuneo())),i:3});
 if(!guiado())L.push({t:'Autos',s:'Balbín Automotores · tenés '+save.cars.length+' de '+CARS.length,i:2},{t:'La calle',s:'Manejo libre, desafíos y pistas',i:1});
 L.push({t:'Ajustes',s:'Sonido, gráficos y controles',i:4});if(!guiado())L.push({t:'Guía',s:'Todo lo que hay que saber',i:5});return L}
function inicio(){const d=$('inicio'),on=CASA&&grande()&&mode=='menu';d.hidden=!on;if(!on)return;INI.L=inicioLista();INI.i=clamp(INI.i,0,INI.L.length-1);d.innerHTML='';INI.L.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.className=(q.g?'gr ':'')+(i==INI.i?'si':'');b.style.setProperty('--n',i);b.innerHTML='<b></b><span></span>';b.firstChild.textContent=q.t;b.lastChild.textContent=q.s;b.onmouseenter=()=>{if(INI.i!=i){INI.i=i;marcaInicio();suena('tac',.2,1,0,0)}};b.onclick=()=>{INI.i=i;inicioEntra()};d.append(b)});MC.e!==undefined&&0}
function marcaInicio(){[...$('inicio').children].forEach((b,i)=>b.classList.toggle('si',i==INI.i))}
girarCasa=function(d){INI.i=(INI.i+d+INI.L.length)%INI.L.length;marcaInicio();suena('tac',.35,1,0,0)};
function inicioEntra(){const q=INI.L[INI.i];if(!q)return;if(q.f){suena('elige',.4,.8,0,.25);q.f();return}save.tab=q.i;if(q.i==0){const[c,i]=proxima();save.cap=c;save.sel=i}const m=guiado()&&SERM[save.ser];if(m&&m.d&&save.serV!==save.ser&&m.i==q.i){suena('elige',.4,.9,0,.25);serLleva(m);return}entrar()}

/* ---------- SPONSORS, EN SU PROPIA PANTALLA ---------- */
function spFila(z){const el=$('sp');el.innerHTML='';const c=save.spo[z];el.hidden=!capAb(z)||!serSpon();if(el.hidden)return;const b=document.createElement('button');b.type='button';b.className='spf';doble(b,c?SPO[c.i].n:'Sponsor',c?(c.ok?'Contrato cumplido':SPO[c.i].m?c.n+' de '+SPO[c.i].m:'En curso'):'Elegí uno y cobrás extra');b.onclick=()=>{SPV=true;menu();foco()};el.append(b)}
{const s0=spPanel;spPanel=function(z){if(!SPV){spFila(z);return}s0(z);const b=document.createElement('button');b.type='button';b.className='spf';b.textContent='Volver a las carreras';b.onclick=()=>{SPV=false;menu();foco()};$('sp').append(b)};const f0=spFirmar;spFirmar=function(z,i){f0(z,i);SPV=false}}
{const a0=masAjustes;masAjustes=function(el,S){a0(el,S);if(el.id!='aj'||S!=4)return;const d=document.createElement('div');d.className='aj';d.innerHTML='<span>Serena</span><div class="opts"></div>';for(const[n,f]of guiado()?[['Saltear el recorrido',()=>{serFin();menu()}]]:[['Hacer el recorrido',serEmpieza]]){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=f;d.lastChild.append(b)}el.append(d);
 const r=document.createElement('div');r.className='aj';r.innerHTML='<span>Rivales</span><div class="opts"></div>';DIF.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.textContent=q.n;b.title=q.p==1?'Premio normal':q.p<1?'Pagan menos':'Pagan más';b.setAttribute('aria-pressed',save.dif==i);b.onclick=()=>{save.dif=i;guardar();menu();foco()};r.lastChild.append(b)});el.append(r)}}
// la portada, el nombre y la intro tapan el menú: el cartel del menú se va con ellos y vuelve cuando el menú vuelve
for(const k of['abrirPortada','quienAbrir','introIni']){const f0=window[k];window[k]=function(...r){const x=f0(...r);if(typeof SER=='object'&&$('menu').hidden&&SER.run<0)serCalla();return x}}
arrancarJuego();
