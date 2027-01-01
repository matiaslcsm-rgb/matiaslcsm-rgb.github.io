/* SMU — celular: pantalla acostada, doblar inclinando y un pulgar para cada lado.
   save.ac: 0 con flechas, lo demás inclinando · save.acs: cuánto hay que inclinar · save.pc: 0 no pedir pantalla completa */
const CLU={on:false,vivo:false,s:0,v:0,a:0,c:0,junta:null,pedido:false,t0:0,seguir:false},ACS=[40,28,19];
let celAngF=null;const celAng=()=>{if(celAngF!=null)return celAngF;const o=screen.orientation;return((o&&typeof o.angle=='number'?o.angle:+window.orientation||0)+360)%360};
const inclina=()=>touch&&save.ac!==0;
/* Sale de la orientación del aparato, no de la aceleración: así no salta con un golpe y da igual en Android que en iPhone.
   u es el «arriba» del mundo visto desde el celular; su parte sobre el borde de la pantalla dice cuánto está volcado. */
function celOrienta(b,g){const R=Math.PI/180,B=b*R,G=g*R,t=celAng()*R;const x=-Math.cos(B)*Math.sin(G),y=Math.sin(B);celVuelco(x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t))}
// h: cuánto apunta hacia arriba la pantalla. Con el piso de .7 dobla parecido con el celular parado o recostado
function celVuelco(l,h){if(!CLU.vivo){CLU.vivo=true;celClase()}CLU.a=Math.atan2(-l,Math.max(.7,h))*180/Math.PI;if(CLU.junta)CLU.junta.push(CLU.a);celDobla()}
function celDobla(){if(!inclina())return;const q=CLU.a-CLU.c,m=Math.abs(q),F=ACS[save.acs??1],v=m<1.5?0:Math.sign(q)*Math.min(1,((m-1.5)/(F-1.5))**1.15);CLU.v=v;const p=document.querySelector('#acp i');if(p)p.style.left=50+50*v+'%'}
// se suaviza cuadro a cuadro: si el celular está quieto, el navegador deja de mandar datos
function celVolante(dt){if(!inclina()||!CLU.vivo)return;CLU.s+=(CLU.v-CLU.s)*(1-Math.exp(-dt*20));if(Math.abs(CLU.s-CLU.v)<.004)CLU.s=CLU.v;if(!pausa&&(mode=='race'||mode=='free'||mode=='count'))inp.s=CLU.s}
// cada uno agarra el celular a su manera: el centro es como lo tenés en la largada, sin irse de los 14 grados
const celCentrar=()=>{CLU.c=clamp(CLU.a,-14,14);celDobla()};
addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;CLU.ori=true;celOrienta(e.beta,e.gamma)});
addEventListener('devicemotion',e=>{if(CLU.ori)return;const g=e.accelerationIncludingGravity;if(!g||g.x==null||g.y==null)return;const n=Math.hypot(g.x,g.y,g.z||0),t=celAng()*Math.PI/180,si=/iP(hone|ad|od)/.test(navigator.userAgent)?-1:1;if(n>3)celVuelco(si*(g.x*Math.cos(t)-g.y*Math.sin(t))/n,si*(g.x*Math.sin(t)+g.y*Math.cos(t))/n)});
{const l0=largar;largar=function(e){const r=l0(e);if(touch){CLU.junta=[];CLU.s=0;celClase();clearTimeout(CLU.tj);CLU.tj=setTimeout(celJunta,2600)}return r}}
function celJunta(){const L=CLU.junta;CLU.junta=null;if(L&&L.length>4){L.sort((a,b)=>a-b);CLU.c=clamp(L[L.length>>1],-14,14);celDobla()}}

/* ---------- PERMISO, PANTALLA COMPLETA Y GIRO: los navegadores sólo los dan con un toque ---------- */
function celPedir(){if(!touch)return;
  const D=window.DeviceOrientationEvent;if(D&&D.requestPermission&&!CLU.pedido&&save.ac!==0){CLU.pedido=true;D.requestPermission().then(r=>{CLU.neg=r!='granted';celClase()}).catch(()=>{CLU.pedido=false})}
  const E=document.documentElement;if(save.pc!==0&&!document.fullscreenElement&&E.requestFullscreen&&Math.min(screen.width,screen.height)<600){const q=E.requestFullscreen({navigationUI:'hide'});q&&q.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}}
addEventListener('click',e=>{if(!touch||window.__noloop)return;if(mode=='menu'||!$('pau').hidden||e.target.closest('#gira'))celPedir()},true);
function celClase(){const b=document.body.classList,w=innerWidth,h=innerHeight,c=touch&&w>h&&h<=560;b.toggle('cel',c);b.toggle('acel',touch&&inclina()&&CLU.vivo);
  const par=touch&&w<h&&Math.min(w,h)<600&&!CLU.seguir&&!window.__sinperfil;if(par&&$('gira').hidden&&!pausa)pausar(true);$('gira').hidden=!par;
  if(CLU.on!=c){CLU.on=c;$('pbt').textContent=c?'II':'Pausa';$('pbt').setAttribute('aria-label','Pausa');$('cam').textContent='Cámara'}}
addEventListener('resize',()=>setTimeout(()=>{tam();celClase()},60));addEventListener('orientationchange',()=>setTimeout(()=>{tam();celClase()},250));
addEventListener('touchstart',()=>setTimeout(celClase,0),{passive:true});
$('girb').onclick=()=>{CLU.seguir=true;celClase()};
// el tanque de nitro va alrededor del botón
function celNitro(){if(!CLU.on||$('hud').hidden)return;const e=$('bn'),n=Math.round(pl.nit*50)/50;if(CLU.n!==n){CLU.n=n;e.style.setProperty('--n',n*360+'deg');e.classList.toggle('va',n>.12)}const r=Math.round(clamp(pl.rev||0,0,1)*25)/25;const sn=document.body.classList.contains('sinni');if(CLU.sn!==sn){CLU.sn=sn;e.textContent=sn?'Sin nitro':'Nitro'}if(CLU.r!==r){CLU.r=r;$('dash').style.setProperty('--r',r)}}
{const h0=hud;hud=function(dt){h0(dt);celVolante(dt||.016);celNitro()}}

/* ---------- AJUSTES ---------- */
function celAjustes(el,mk,caja,fila,otra){const o=mk('div','opts');[['Inclinando',1],['Con flechas',0]].forEach(([n,v])=>{const b=mk('button','',n);b.setAttribute('aria-pressed',(save.ac??1)==v);b.onclick=()=>{save.ac=v;if(v){CLU.pedido=false;celPedir()}else inp.s=0;guardar();celClase();otra()};o.append(b)});caja('Doblar',o);
  if(save.ac!==0){fila('Cuánto inclinar',[['Mucho',0],['Normal',1],['Poco',2]],'acs',0,1);const q=mk('div','opts'),b=mk('button','','Este es el centro'),d=mk('div','jyd');d.id='acp';d.append(mk('i'));b.onclick=()=>{celCentrar();b.textContent='Listo'};q.append(b,d);caja('Centro',q);
    el.append(mk('p','ajp',CLU.vivo?'Inclinalo como un volante: la barra muestra cuánto dobla. En cada largada el centro se acomoda solo.':CLU.neg?'El celular no dio permiso para usar el sensor. Cerrá la pestaña, volvé a entrar y aceptá. Mientras tanto, doblás con las flechas.':'Todavía no llega nada del sensor. Mientras tanto, doblás con las flechas.'))}
  fila('Pantalla completa',[['Sí',1],['No',0]],'pc',()=>{if(save.pc===0)document.fullscreenElement&&document.exitFullscreen();else celPedir()},1)}
celClase();
