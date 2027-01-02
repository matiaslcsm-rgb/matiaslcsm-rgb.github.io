/* SMU (San Miguel Underground) — progresión (sponsors y tapas de revista) y sensación de manejo
   (tiempo, golpes de cámara, sonidos de contacto con el aire, joystick). */

/* ---------- SPONSORS ---------- */
// un contrato por zona: adelanto en mano y premio al cumplir. Marcas inventadas.
const SPO=[{n:'Gomería La Esquina',d:'Ganá 2 carreras de la zona',a:1500,p:2500,m:2},{n:'Radio Trasnoche',d:'Llegá al estilo que piden',a:600,p:4000,es:1},{n:'Lubricentro El Turbo',d:'Ganá 2 con rivales picantes',a:0,p:6500,m:2,pic:1},
 // los que siguen se fijan en la reputación (r), quieren el auto sano y, además de plata, dan algo
 {n:'Pinturería El Arco Iris',d:'Llegá 1º o 2º en 2 carreras con el auto sano',a:700,p:2200,m:2,sa:1,r:4,c:{g:1,d:.4}},{n:'Repuestos La Trasnochada',d:'Ganá 2 carreras con el auto sano',a:900,p:2600,m:2,sa:2,r:8,c:{g:0,d:.35}},{n:'Chapería Don Tito',d:'Ganá 3 carreras con el auto sano',a:1200,p:3000,m:3,sa:2,r:12,ex:17}];
/* Descuentos: uno por compra, sobre una pieza de estética (g 1) o de rendimiento (g 0). Se usa solo, el mejor que haya. */
const cupDe=k=>(save.cup||[]).filter(c=>c.g==(PARTS[k].g?1:0)).sort((a,b)=>b.d-a.d)[0],/* las piezas de un nivel que ya quedó atrás bajan de precio: armar el segundo auto no cuesta lo mismo que el primero */precioB=(k,v)=>{const p=PARTS[k].p[v],n=PARTS[k].ti[v];return n&&n<5&&capAb(n)?Math.round(p*.6/50)*50:p},precioP=(k,v)=>{const p=precioB(k,v),c=p&&cupDe(k);return c?Math.max(50,Math.round(p*(1-c.d)/50)*50):p},cupUsar=k=>{const c=cupDe(k);if(c)save.cup.splice(save.cup.indexOf(c),1)},cupTexto=c=>Math.round(c.d*100)+' % en una pieza de '+(c.g?'estética':'rendimiento');
function regalo(o,de){if(o.c){(save.cup=save.cup||[]).push({...o.c,n:de});return cupTexto(o.c)}if(o.ex&&!tiene('vi',o.ex)){(save.own[save.k]=save.own[save.k]||[]).push('vi'+o.ex);return'el vinilo exclusivo "'+PARTS.vi.o[o.ex]+'"'}return''}
const regDe=o=>o.c?cupTexto(o.c):o.ex?'vinilo exclusivo "'+PARTS.vi.o[o.ex]+'"':'';let SPREG='';
const spEst=z=>[1.5,2.5,4,5.5,7][z],spMult=z=>1+z*.7,spPlata=(v,z)=>Math.round(v*spMult(z)/100)*100;
const spTexto=(s,z)=>s.es?'Llegá a estilo '+coma(spEst(z)):s.d,coma=v=>v.toFixed(1).replace('.',',');
const spHechos=z=>{const c=save.spo[z];return c?[...(c.h||[]),...(c.ok?[c.i]:[])]:[]},spLibre=(s,i,z)=>!spHechos(z).includes(i)&&nivelDe(save.xp).n>=(s.r||1);
function spFirmar(z,i){save.spo[z]={i,n:0,ok:0,h:spHechos(z)};save.cash+=spPlata(SPO[i].a,z);audio();caja_()}
// devuelve lo que se cobra si el contrato se cumple ahora
function spRevisar(z,gano){const c=save.spo[z];if(!c||c.ok)return 0;const s=SPO[c.i];SPREG='';if(s.sa?autoSano(save.k)&&(s.sa==1?pl.ok:gano):gano&&s.m&&(!s.pic||difC==2))c.n++;if(s.es?estilo(tuneo())>=spEst(z)-.001:c.n>=s.m){c.ok=1;const p=spPlata(s.p,z);save.cash+=p;SPREG=regalo(s,s.n);return p}return 0}
function spPanel(z){const el=$('sp');el.innerHTML='';el.hidden=!capAb(z);if(el.hidden)return;const c=save.spo[z],t=document.createElement('p');el.append(t);
  const nv=nivelDe(save.xp).n,otro=c&&c.ok&&spOtro==z&&SPO.some((s,i)=>spLibre(s,i,z));
  if(!c||otro){t.textContent=c?'Elegí el próximo sponsor.':'Elegí un sponsor para esta zona. Con más reputación aparecen mejores, que dan descuentos y vinilos exclusivos.';const o=document.createElement('div');o.className='opts g3';SPO.forEach((s,i)=>{if(spHechos(z).includes(i))return;const b=document.createElement('button');b.type='button';if(nv<(s.r||1)){doble(b,s.n,'Pide reputación '+s.r+' · da '+regDe(s));b.classList.add('no');b.disabled=true;o.append(b);return}doble(b,s.n,spTexto(s,z)+' · '+(s.a?plata(spPlata(s.a,z))+' ya, ':'')+plata(spPlata(s.p,z))+(regDe(s)?' y '+regDe(s):'')+' al cumplir');b.onclick=()=>{spOtro=-1;spFirmar(z,i);menu()};o.append(b)});el.append(o)}
  else{const s=SPO[c.i];t.textContent=s.n+': '+(c.ok?'contrato cumplido':spTexto(s,z).toLowerCase().replace(/^./,q=>q.toUpperCase())+(s.m?' ('+c.n+' de '+s.m+')':' (tenés '+coma(estilo(tuneo()))+')')+' · '+plata(spPlata(s.p,z))+(regDe(s)?' y '+regDe(s):''));if(c.ok&&SPO.some((s,i)=>spLibre(s,i,z))){const b=document.createElement('button');b.type='button';b.className='ot';b.textContent='Firmar con otro sponsor';b.onclick=()=>{spOtro=z;menu()};el.append(b)}}
  if(save.cup&&save.cup.length){const p=document.createElement('p');p.textContent='Descuentos para usar: '+save.cup.map(cupTexto).join(', ')+'.';el.append(p)}}
let spOtro=-1;

/* ---------- TAPA DE REVISTA ---------- */
/* La revista le pone puntaje al auto, de 0 a 10: pesa el estilo, suma la reputación y resta estar chocado. Cada tapa se cobra una
   sola vez, deja la foto para guardar y trae un regalo. */
const TAPA=[[1.6,900],[3,1800],[4.5,3000],[6.2,4800],[8,8000]],TAPR=[{c:{g:1,d:.25}},{c:{g:0,d:.2}},{ex:18},{c:{g:0,d:.4}},{ex:19}],puntaje=(tu=tuneo())=>clamp(estilo(tu)*.7+nivelDe(save.xp).n*.14-(danoHay(save.k)?.3+danoPct(save.k)*.05:0),0,10),tapaLista=()=>save.tap<TAPA.length&&puntaje()>=TAPA[save.tap][0]-.001;
const TITU=['El barrio tiene auto nuevo','Nadie duerme en Muñiz','Vino a quedarse','La noche tiene dueño','El auto del año'];
function tapa(){const n=save.tap,W2=ren.domElement.width,H2=ren.domElement.height;prob=null;const an=.5,d=7.6;if(cam.view)cam.clearViewOffset();const o=cam.position.clone(),q=cam.quaternion.clone(),f0=cam.fov;cam.position.set(Math.sin(an)*d*.9,1.05,Math.cos(an)*d*.9);cam.fov=Math.min(58,46*Math.max(1,.75*H2/W2*1.6));cam.lookAt(0,.95,0);cam.updateProjectionMatrix();ren.render(TAL,cam);
  const c=cv(900,1200,g=>{const w=Math.min(W2,H2*.75);g.drawImage(ren.domElement,(W2-w)/2,0,w,Math.min(H2,w/.75),0,0,900,1200);let l=g.createLinearGradient(0,0,0,420);l.addColorStop(0,'#000c');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(0,0,900,420);l=g.createLinearGradient(0,760,0,1200);l.addColorStop(0,'#0000');l.addColorStop(1,'#000d');g.fillStyle=l;g.fillRect(0,760,900,440);
    g.textAlign='center';g.fillStyle='#c8f135';let k=210;do g.font='italic 800 '+k--+'px '+TIP;while(g.measureText('TRASNOCHE').width>830);g.fillText('TRASNOCHE',450,205);g.fillStyle='#fff';g.font='600 27px '+TIP;g.fillText('AUTOS DE CALLE · SAN MIGUEL · NÚMERO '+(n+1),450,250);g.textAlign='left';g.font='italic 800 76px '+TIP;const pal=TITU[n].split(' ');let li='',y=960;for(const p of pal){if(g.measureText(li+p).width>780){g.fillText(li,56,y);y+=74;li=''}li+=p+' '}g.fillText(li,56,y);g.fillStyle='#ffb52e';g.font='700 38px '+TIP;g.fillText(CARS[save.k].n+' · puntaje '+coma(puntaje()),56,y+58);g.fillStyle='#fff';g.font='600 27px '+TIP;g.fillText('Adentro: '+['cómo bajar un auto sin romperlo','las diez llantas de la avenida','la noche de Balbín en fotos','turbo doble: qué se siente','todas las esquinas, una por una'][n],56,y+100);g.fillStyle='#fff';g.fillRect(712,1068,136,84);g.fillStyle='#000';for(let i=0,x=722;x<836;i++){const w=1+hash(i,n)*4;g.fillRect(x,1076,w,56);x+=w+2+hash(n,i)*3}g.font='600 16px '+TIP;g.fillText('0 2005 00'+(n+1)+' 7',732,1148)});
  cam.position.copy(o);cam.quaternion.copy(q);cam.fov=f0;cam.updateProjectionMatrix();const el=$('tap');el.hidden=false;const im=$('tapi');im.src=c.toDataURL('image/jpeg',.9);im.alt='Tapa de la revista con tu '+CARS[save.k].n;$('taps').href=im.src;$('tapc').textContent='Cobrar '+plata(TAPA[n][1])+' y '+regDe(TAPR[n]);$('tapc').onclick=()=>{save.cash+=TAPA[n][1];regalo(TAPR[n],'Trasnoche');save.tap++;el.hidden=true;audio();caja_();menu()};$('tapc').focus({preventScroll:true})}

/* ---------- TIEMPO Y CÁMARA ---------- */
// ritmo del reloj: se frena un instante en un choque fuerte y al cruzar la meta
const RIT={v:1,t:0,piso:1,fov:0,fovV:0,lad:0};
const lento_=(piso,t)=>{if(piso<=RIT.piso||RIT.t<=0){RIT.piso=piso;RIT.t=t}},patada=v=>{RIT.fovV+=v*3.4};
function ritmo(raw){RIT.t-=raw;const o=RIT.t>0?RIT.piso:1;RIT.v=o<RIT.v?o:lerp(RIT.v,1,1-Math.exp(-raw*7));if(RIT.t<=0)RIT.piso=1;RIT.fovV+=(-RIT.fov*120-RIT.fovV*13)*Math.min(raw,.03);RIT.fov=clamp(RIT.fov+RIT.fovV*Math.min(raw,.03),-7,11);return RIT.v}

/* ---------- SONIDOS ---------- */
// ráfaga de ruido con filtro que barre: escape de válvula, arranque del nitro, auto que pasa
function rafaga(vol,dur,f0,f1,pan,at=.02,q=.8){if(!AC||!au.nb)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=au.nb;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b);b.connect(g);if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);p.connect(au.m)}else g.connect(au.m);s.start(t,Math.random());s.stop(t+dur+.05)}
const SEN={ni:0,gas:0,car:0,pu:0,pos:0,posT:0,fin:0,cer:0,cerT:0};

/* ---------- CONTACTO: lo que se siente cuadro a cuadro ---------- */
function sentir(dt){SEN.pu=Math.max(0,SEN.pu-dt);const tu=pl.car.tu||{},corre=mode=='race'||mode=='free';
  // nitro: patada al abrirlo
  if(pl.nitOn&&!SEN.ni&&corre){patada(38);suena('nitro',.75,1,0,.5);temblar(.5,.7,160);shake=Math.min(1,shake+.12)}if(!pl.nitOn&&SEN.ni){patada(-22);rafaga(.18,.3,2600,600,0)}SEN.ni=pl.nitOn?1:0;
  // turbo: suelta presión al levantar el pie
  const gas=inp.g&&!inp.b?1:0;if(SEN.gas&&!gas&&motorDe(CARS[pl.car.k??save.k],tu.mo).tu>1&&SEN.car>.6&&corre)suena(niv5(tu.mo)>4?'alete':'valv',.3+.06*niv5(tu.mo),rz(.9,1.1),0,.4);SEN.gas=gas;SEN.car=gas?Math.min(1,SEN.car+dt*1.4):Math.max(0,SEN.car-dt*2);
  // en la largada, el nitro purga: nubes frías a los costados del capó
  if(mode=='count'&&inp.n){SEN.pu=.08;const s=Math.sin(pl.h),c=Math.cos(pl.h),n=1+Math.round(niv5(tu.ni)*.6);for(let i=0;i<n;i++)if(Math.random()<dt*40)for(const m of[-1,1])emitir(pl.x+s*1.1+c*.4*m,pl.y+1,pl.z+c*1.1-s*.4*m,c*m*rr(1.5,3.5)-s,rr(3,5.5),-s*m*rr(1.5,3.5)-c,rr(.35,.7),2)}
  // goma y adoquín en las manos
  if(corre&&!pl.aire){const de=Math.abs(pl.sl||0)>3.2?.22:0,ad=(pl.agr??1)<.95&&Math.abs(pl.v)>6?.3:0;if(de||ad)temblar(ad,de,70)}
  // puestos: avisar a quién pasaste y quién te pasó
  if(mode=='race'&&ev.t!='derrape'&&ev.t!='picada'&&ai.length&&(SEN.posT-=dt)<0){SEN.posT=.25;const p=puesto(),a=SEN.pos;if(time<4)SEN.pos=p;else if(p!=a){SEN.pos=p;const q=[...ai].filter(x=>!x.fuera).sort((x,y)=>Math.abs(x.tot-pl.tot)-Math.abs(y.tot-pl.tot))[0];if(q&&avisoT<=.4){avisar(p<a?(p==1?'¡Vas primero!':'Pasaste a '+q.name+' · '+p+'º'):'Te pasó '+q.name+' · '+p+'º',1.2);if(p<a){tono(660,.08);setTimeout(()=>tono(p==1?1320:990,.12),80);patada(12)}else tono(260,.14)}}}
  if((SEN.cerT-=dt)<0)SEN.cer=0}
// pasar finito: encadenado paga más nitro, y se oye el aire del otro auto del lado que pasó
function finito(lado){if(DA.on)DA.n++;SEN.cer=Math.min(5,SEN.cer+1);SEN.cerT=4.5;patada(16);rafaga(.5,.42,900,260,lado,.09,.7);temblar(.3,.2,120);return SEN.cer}
function impacto(h){if(h>5){temblar(Math.min(1,h*.06),Math.min(1,h*.04),90+h*12);if(h>9)patada(-h*1.6)}if(h>13&&mode=='race')lento_(.12,.06+Math.min(.08,h*.003))}
function llegada(){SEN.fin=1;lento_(.28,1.15);patada(-26);rafaga(.35,1.1,300,2400,0,.4)}

/* ---------- JOYSTICK ---------- */
const PAD={on:false,b:[],t:0,g:null,i:-1};
function temblar(lo,hi,ms){const a=PAD.g&&PAD.g.vibrationActuator;lo*=save.jv??1;hi*=save.jv??1;if(!PAD.on||!a||!a.playEffect||reloj<PAD.t&&lo<.5)return;PAD.t=reloj+ms/1300;try{const p=a.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(lo,0,1),weakMagnitude:clamp(hi,0,1)});p&&p.catch&&p.catch(()=>{})}catch(e){}}
function mando(){let L;try{L=navigator.getGamepads?navigator.getGamepads():[]}catch(e){return}let g=null;for(const q of L)if(q&&q.connected&&q.mapping=='standard'){g=q;break}if(!g)for(const q of L)if(q&&q.connected&&q.buttons.length>3&&q.axes.length>1&&(PAD.on||OYE.t||q.buttons.some(b=>b.pressed))){g=q;break}if(!!g!=!!PAD.g){PAD.g=g;if(save.ajT==2)for(const id of['aj','pa2'])if($(id).offsetParent)ajustes(id)}PAD.g=g;if(!g){if(PAD.on){PAD.on=false;soltarTodo()}return}
  const v=i=>g.buttons[i]?g.buttons[i].value:0,ap=i=>{const n=v(i)>.5,a=PAD.b[i];PAD.b[i]=n;return n&&!a},x=joyDir(g),uso=g.mapping=='standard'&&(x||v(6)>.05||v(7)>.05)||g.buttons.some(b=>b.pressed);if((uso||OYE.t=='j')&&!PAD.on){PAD.on=true;if(touch){touch=false;document.body.classList.remove('touch')}}if(!PAD.on)return;
  const N=g.buttons.map((_,i)=>ap(i)),[A,B,X,Y,LB,RB]=N,ST=N[9],iz=N[14],de=N[15],ar=N[12],ab=N[13],pb=a=>joyDe(a).reduce((s,b)=>{if(typeof b!='string')return s||!!N[b];const n=joyVal(g,b)>.5,q=PAD.b['x'+b];PAD.b['x'+b]=n;return s||n&&!q},false);
  if(OYE.t=='j'){oirJoy(g);return}if(document.querySelector('.jyd'))joyVivo(g);
  if(!$('tap').hidden){if(A)$('tapc').click();return}
  if(mode=='menu'){audioPad(A||LB||RB);if(QUI.on){if(iz||de)$('quid').children[clamp(save.dif+(de?1:-1),0,2)].click();if(A||ST)quienListo();return}if(ELE.on){const b=[...$('elb').children],i=b.findIndex(q=>q.getAttribute('aria-pressed')=='true');if(iz||de||ar||ab)b[(i+(de||ab?1:b.length-1))%b.length].click();if(A||ST)$('elo').click();return}if(typeof ESC=='object'&&ESC.on){if(A||ST)escSigue();return}if(typeof TIT!='undefined'&&TIT.on){if(A||B||ST)cerrarPortada();return}if(X&&$('pri').hidden&&save.tab==3&&grupo==2&&!(CASA&&grande()))confTecla((cfA()+1)%5);if(CASA&&grande()&&$('pri').hidden){if(iz||de||ar||ab||LB||RB)girarCasa(de||ab||RB?1:-1);else if(A){const q=$('ser');if(!q.hidden&&q.classList.contains('pre'))q.querySelector('button').click();else inicioEntra()}else if(B)abrirPortada();else if(ST&&!$('go').disabled)$('go').click();return}if(B&&$('pri').hidden&&grande()){salirCasa();return}if(LB||RB)seccion(RB?1:-1);if(iz||de||ar||ab)mover(de?1:iz?-1:0,ab?1:ar?-1:0);if(A){const b=document.activeElement;if(b&&b!==document.body&&visibles().includes(b)){NAVE.sel=clave(b);b.click()}else foco()}if(ST&&!$('go').disabled&&!$('go').hidden)$('go').click();if(B&&!$('pri').hidden)$('pri2').click();return}
  if(REP.on){if(B||ST)repCerrar();if(Y)repTecla('KeyC');if(X)repTecla('KeyV');return}if(JEF.on){if(A||B||ST)jefeFin();return}
  if(!$('end').hidden){if(A)$('ga').click();else if(B)$('ag').click();else if(Y&&!$('are').hidden)repVer();return}
  if(pausa?ST||pb('pa'):pb('pa')){pausar(!pausa);return}if(ev.taller&&mode=='free'&&!pausa){if(LB)perfilPrueba((cfA()+1)%5);if(N[8]){volverTaller();return}}if(pausa){if(ar||ab)mover(0,ab?1:-1);if(iz||de)mover(de?1:-1,0);if(A){const b=document.activeElement;b&&visibles().includes(b)?b.click():pausar(false)}if(B)pausar(false);return}
  const lee=a=>{const q=joyLee(g,a);return q>.06?q:0};inp.s=x||(v(15)?1:v(14)?-1:0);inp.g=lee('g');inp.b=lee('b');inp.h=lee('h')>.5?1:0;const n=lee('n')>.5?1:0;if((n&&!inp.n)||(inp.g&&!PAD.ga))largadaJusta();PAD.ga=inp.g>0;inp.n=n;const pc=pb('ca'),pr=pb('re'),ph=pb('h'),pe=pb('en');if(pb('mu')&&RADIO.el&&!RADIO.falla)radioSigue();if(ev.t=='picada'){if(pc||pr||ph)cambio()}else{if(pc)camSig();if(pr)reubicar()}if(pe&&mode=='free'&&cerc)$('ir').click()}
const audioPad=p=>{if(p)audio()};
