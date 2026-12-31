/* SMU — sonido, teclas y joystick a gusto.
   En la partida se guarda sólo lo que cambió: save.vo (volúmenes), save.tec (teclas) y save.jk (joystick). */
const GAMA={neo:'#37d6ff',oro:'#ffcf4a',bien:'#4fe07a',mal:'#ff5a3c'};// los únicos colores del menú y los indicadores, iguales a los de index.html
const ACC=[['g','Acelerar'],['b','Frenar y marcha atrás'],['l','Doblar a la izquierda'],['r','Doblar a la derecha'],['h','Derrapar o pasar el cambio'],['n','Nitro'],['ca','Cambiar la cámara'],['re','Volver a la calle'],['en','Entrar a una carrera'],['mu','Pasar de tema'],['pa','Pausa']];
const TEC0={g:['ArrowUp','KeyW'],b:['ArrowDown','KeyS'],l:['ArrowLeft','KeyA'],r:['ArrowRight','KeyD'],h:['Space'],n:['ShiftLeft','ShiftRight'],ca:['KeyC'],re:['KeyR'],en:['Enter'],mu:['KeyM'],pa:['KeyP']};
// un botón es su número; un eje es 'a:eje:reposo:tope', así entran los pedales de un volante
const JOY0={g:[7],b:[6],h:[1,5],n:[0,2],ca:[3],re:[12],en:[13],mu:[],pa:[9]};
const MANEJO={g:1,b:1,l:1,r:1,h:1,n:1},KEY={},OTR={};
const tecDe=a=>save.tec&&save.tec[a]||TEC0[a],joyDe=a=>save.jk&&save.jk[a]||JOY0[a]||[],ejeDir=()=>save.jk&&save.jk.st||[0,1];
function armarTeclas(){for(const k in KEY)delete KEY[k];for(const k in OTR)delete OTR[k];for(const[a]of ACC)for(const c of tecDe(a))if(c)(MANEJO[a]?KEY:OTR)[c]=a}
const TNOM={ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Space:'Espacio',ShiftLeft:'Shift izq.',ShiftRight:'Shift der.',ControlLeft:'Ctrl izq.',ControlRight:'Ctrl der.',AltLeft:'Alt izq.',AltRight:'Alt der.',Enter:'Enter',Backspace:'Borrar',Tab:'Tab',CapsLock:'Bloq Mayús',Semicolon:'Ñ',Quote:'{',BracketLeft:'´',BracketRight:'+',Comma:',',Period:'.',Slash:'-',Minus:"'",Equal:'¿',Backslash:'}',Backquote:'|',IntlBackslash:'<',NumpadEnter:'Enter num.',NumpadAdd:'+ num.',NumpadSubtract:'− num.',NumpadMultiply:'× num.',NumpadDivide:'÷ num.',NumpadDecimal:'. num.',Delete:'Supr',Insert:'Insert',Home:'Inicio',End:'Fin',PageUp:'Re Pág',PageDown:'Av Pág'};
const tecNom=c=>TNOM[c]||c.replace(/^Key|^Digit/,'').replace(/^Numpad(\d)/,'$1 num.'),tecN=a=>{const L=tecDe(a).filter(Boolean).map(tecNom),q=[...new Set(L.map(n=>n.replace(/^(Shift|Ctrl|Alt) .*/,'$1')))];return q.join(' o ')||'sin tecla'},tecK=a=>tecDe(a).filter(Boolean).map(c=>'<kbd>'+tecNom(c).replace('<','&lt;')+'</kbd>').join('')||'<kbd>—</kbd>';
const BX=['A','B','X','Y','LB','RB','LT','RT','Select','Start','Palanca izq.','Palanca der.','Cruz ↑','Cruz ↓','Cruz ←','Cruz →','Guía'],BP=['Cruz','Círculo','Cuadrado','Triángulo','L1','R1','L2','R2','Share','Options','L3','R3','Cruz ↑','Cruz ↓','Cruz ←','Cruz →','PS'];
const esPS=()=>!!(PAD.g&&/054c|playstation|dualshock|dualsense/i.test(PAD.g.id)),joyNom=b=>typeof b=='string'?'Eje '+(+b.split(':')[1]+1):PAD.g&&PAD.g.mapping!='standard'?'Botón '+(b+1):(esPS()?BP:BX)[b]||'Botón '+(b+1),joyN=a=>joyDe(a).map(joyNom).join(' o ')||'sin botón';
const joyVal=(g,b)=>{if(typeof b=='string'){const[,i,r,t]=b.split(':').map(Number);return clamp(((g.axes[i]||0)-r)/(t-r),0,1)}return g.buttons[b]?g.buttons[b].value:0},joyLee=(g,a)=>Math.max(0,...joyDe(a).map(b=>joyVal(g,b)));

/* ---------- ESPERAR UNA TECLA O UN BOTÓN ---------- */
const OYE={t:null,a:null,i:0,id:'aj',ax:null,bt:null,fin:0};
function oir(t,a,i,id){OYE.t=t;OYE.a=a;OYE.i=i;OYE.id=id;OYE.ax=null;OYE.fin=performance.now()+9000;ajustes(id)}
function oirFin(){const id=OYE.id;if(!OYE.t)return;OYE.t=null;ajustes(id)}
// si la tecla ya era de otra acción, se la saca: nunca hay una tecla para dos cosas
function asignar(cual,de,base,a,i,v){const S=save[cual]=save[cual]||{};for(const[b]of ACC)if(b!=a&&base[b]&&de(b).includes(v))S[b]=de(b).filter(q=>q!=v);const L=de(a).filter((q,j)=>j==i||q!=v);L[i]=v;S[a]=L.filter(q=>q!=null&&q!=='');armarTeclas();guardar()}
addEventListener('keydown',e=>{if(!OYE.t)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(e.code!='Escape'&&OYE.t=='t'&&e.code&&!/^(F\d+|Meta|OS|ContextMenu|PrintScreen)/.test(e.code)){asignar('tec',tecDe,TEC0,OYE.a,OYE.i,e.code);if(AC)suena('elige',.4,1.1,0,0)}else if(e.code!='Escape'&&OYE.t=='t')return;oirFin()},true);
addEventListener('pointerdown',()=>{if(OYE.t)setTimeout(oirFin,0)},true);
function oirJoy(g){if(performance.now()>OYE.fin){oirFin();return}if(!OYE.ax){OYE.ax=[...g.axes];OYE.bt=g.buttons.map(b=>b.value);return}
 if(OYE.a!='st')for(let i=0;i<g.buttons.length;i++){const v=g.buttons[i].value;if(v<.25)OYE.bt[i]=0;else if(v>.6&&OYE.bt[i]<.3){asignar('jk',joyDe,JOY0,OYE.a,OYE.i,i);if(AC)suena('elige',.4,1.1,0,0);oirFin();return}}
 for(let i=0;i<g.axes.length;i++){const d=g.axes[i]-OYE.ax[i];if(Math.abs(d)<.65)continue;if(OYE.a=='st'){(save.jk=save.jk||{}).st=[i,Math.sign(d)];guardar()}else{const r=Math.round(OYE.ax[i]*10)/10;asignar('jk',joyDe,JOY0,OYE.a,OYE.i,'a:'+i+':'+(Math.abs(r)>.8?Math.sign(r):0)+':'+Math.sign(d))}if(AC)suena('elige',.4,1.1,0,0);oirFin();return}}
// mientras se mira el panel, se prende lo que estás apretando
function joyVivo(g){for(const b of document.querySelectorAll('.jyb')){const v=joyVal(g,b.dataset.b.startsWith('a')?b.dataset.b:+b.dataset.b)>.35;if(b.classList.contains('va')!=v)b.classList.toggle('va',v)}const m=document.querySelector('.jyd i');if(m)m.style.left=50+50*clamp(joyDir(g),-1,1)+'%'}
const joyDir=g=>{const[i,s]=ejeDir(),x=(g.axes[i]||0)*s,z=save.jz??.12;return Math.abs(x)<z?0:Math.sign(x)*((Math.abs(x)-z)/(1-z))**(save.jc??1.35)};
for(const e of['gamepadconnected','gamepaddisconnected'])addEventListener(e,()=>{if(typeof save!='undefined'&&save.ajT==2&&typeof ajustes=='function')for(const id of['aj','pa2'])if($(id).offsetParent)ajustes(id)});

/* ---------- VOLÚMENES ---------- */
const VOL=[['son','General'],['mus','Música'],['mo','Motores'],['ef','Choques y gomas'],['ci','Ciudad y público'],['me','Menú y avisos']],volDe=k=>k=='son'||k=='mus'?save[k]:save.vo&&save.vo[k]!=null?save.vo[k]:1;
function volAplica(){if(!au.m)return;au.m.gain.value=.54*save.son;for(const[k,L]of[['mo',[au.vM,au.eM]],['ef',[au.dir,au.eE]],['ci',[au.vC]],['me',[au.vN,au.eN]]])for(const g of L)g.gain.value=volDe(k);radioVolumen()}
function volPone(k,v){v=clamp(Math.round(v*10)/10,0,1);if(k=='son'||k=='mus')save[k]=v;else(save.vo=save.vo||{})[k]=v;guardar();audio();volAplica();return v}
// una muestra de lo que se está tocando
const volMuestra=k=>{if(k=='ef'||k=='son')suena('n1',.4,1.1,0,.2);else if(k=='me')suena('elige',.5,1,0,.2);else if(k=='ci'&&AC){campana(.5)}else if(k=='mo')tuMotor()};
function tuMotor(){if(!AC||!au.vM)return;const t=AC.currentTime;for(const[f,a]of[[62,.3],[124,.16],[187,.07]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*2.3,t+.32);o.frequency.linearRampToValueAtTime(f*1.1,t+.62);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(a,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+.65);const l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=900;o.connect(l);l.connect(g);g.connect(au.vM);o.start(t);o.stop(t+.7)}}

/* ---------- PANTALLA DE AJUSTES (menú y pausa) ---------- */
const AJT=['Sonido','Teclas','Joystick','Gráficos','Juego'];
function ajustes(id){const el=$(id),S=save.ajT||0,sc0=el.scrollTop;el.innerHTML='';
 const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t=='button')e.type='button';return e},caja=(t,o)=>{const d=mk('div','aj');d.append(mk('span','',t),o);el.append(d);return d},otra=()=>ajustes(id);
 const fila=(t,op,k,f,def)=>{const o=mk('div','opts');op.forEach(([n,v])=>{const b=mk('button','',n);b.setAttribute('aria-pressed',(save[k]??def)==v);b.onclick=()=>{save[k]=v;guardar();f&&f();otra()};o.append(b)});caja(t,o)};
 const tabs=mk('div','opts ajt');AJT.forEach((n,i)=>{const b=mk('button','',n);b.setAttribute('aria-pressed',S==i);b.onclick=()=>{OYE.t=null;save.ajT=i;guardar();otra()};tabs.append(b)});el.append(tabs);
 const fabrica=(t,f)=>{const b=mk('button','ot',t);b.onclick=()=>{f();armarTeclas();guardar();otra()};el.append(b)};
 if(S==0){for(const[k,n]of VOL){const o=mk('div','vol'),v=volDe(k),a=mk('button','','−'),b=mk('button','','+'),s=mk('div','seg'),r=mk('b','',v?Math.round(v*100)+'%':'No'),pone=q=>{const w=volPone(k,q);[...s.children].forEach((e,i)=>e.classList.toggle('si',i<Math.round(w*10)));r.textContent=w?Math.round(w*100)+'%':'No';volMuestra(k)};a.setAttribute('aria-label','Bajar '+n);b.setAttribute('aria-label','Subir '+n);for(let i=0;i<10;i++){const e=mk('i',i<Math.round(v*10)?'si':'');s.append(e)}s.onpointerdown=e=>{const q=s.getBoundingClientRect();pone(Math.ceil((e.clientX-q.left)/q.width*10)/10)};a.onclick=()=>pone(volDe(k)-.1);b.onclick=()=>pone(volDe(k)+.1);o.append(a,s,b,r);caja(n,o)}
  fila('Emisora',GEN.map((n,i)=>[n,i]),'gen',()=>{RADIO.cola=[];if(!RADIO.taller&&RADIO.el)radioSigue()});if(RADIO.el&&!RADIO.falla){const b=mk('button','ot','Pasar de tema');b.onclick=()=>radioSigue();el.append(b)}
  fabrica('Volver al volumen de fábrica',()=>{save.son=1;save.mus=1;save.vo={};volAplica()})}
 if(S==1){el.append(mk('p','ajp',OYE.t=='t'?'Apretá la tecla nueva. Esc cancela.':'Tocá una y apretá la tecla que quieras. Las flechas, Enter y Esc siempre mueven el menú.'));for(const[a,n]of ACC){const L=tecDe(a),o=mk('div','opts');for(let i=0;i<2;i++){const oy=OYE.t=='t'&&OYE.a==a&&OYE.i==i,b=mk('button','tcb'+(oy?' oye':'')+(!L.length&&!i?' falta':''),oy?'Apretá…':L[i]?tecNom(L[i]):!L.length&&!i?'Sin tecla':'—');b.setAttribute('aria-label',n+': '+b.textContent);b.onclick=()=>oir('t',a,i,id);o.append(b)}caja(n,o)}fabrica('Volver a las teclas de fábrica',()=>{save.tec={}})}
 if(S==2){const g=PAD.g;el.append(mk('p','ajp',OYE.t=='j'?(OYE.a=='st'?'Mové la palanca o el volante hacia la derecha.':'Apretá el botón o el pedal nuevo. Esc cancela.'):g?'Conectado: '+(g.id.replace(/\s*\(.*/,'').trim()||'joystick')+'. Lo que apretás se prende acá abajo.':'No hay ningún joystick. Conectalo y apretá un botón para que lo detecte.'));
  {const o=mk('div','opts'),oy=OYE.t=='j'&&OYE.a=='st',b=mk('button','tcb'+(oy?' oye':''),oy?'Movelo a la derecha…':'Eje '+(ejeDir()[0]+1)),d=mk('div','jyd');d.append(mk('i'));b.disabled=!g;b.onclick=()=>oir('j','st',0,id);o.append(b,d);caja('Doblar',o)}
  for(const[a,n]of ACC){if(!JOY0[a])continue;const L=joyDe(a),o=mk('div','opts');for(let i=0;i<2;i++){const oy=OYE.t=='j'&&OYE.a==a&&OYE.i==i,b=mk('button','tcb'+(L[i]!=null?' jyb':'')+(oy?' oye':'')+(!L.length&&!i&&JOY0[a].length?' falta':''),oy?'Apretá…':L[i]!=null?joyNom(L[i]):!L.length&&!i?'Sin botón':'—');if(L[i]!=null)b.dataset.b=L[i];b.disabled=!g;b.onclick=()=>oir('j',a,i,id);o.append(b)}caja(n,o)}
  fila('Zona muerta',[['Chica',.05],['Normal',.12],['Grande',.22]],'jz',0,.12);fila('Respuesta',[['Directa',1],['Normal',1.35],['Suave',1.8]],'jc',0,1.35);fila('Vibración',[['No',0],['Suave',.5],['Fuerte',1]],'jv',()=>temblar(.8,.6,250),1);fabrica('Volver al joystick de fábrica',()=>{save.jk={};delete save.jz;delete save.jc;delete save.jv})}
 if(S==3)fila('Gráficos',[['Auto',0],['Liviano',2],['Alto',1],['Ultra',3]],'cal',calidad);
 if(S==4){fila('Dirección',[['Suave',.8],['Normal',1],['Rápida',1.25]],'sen');fila('Daño',[['Sí',1],['No',0]],'dno',()=>{if(mode=='menu')ponerAuto(true)})}
 if(typeof masAjustes=='function')masAjustes(el,S);const b=$('bor');if(id=='aj'&&b)b.hidden=S!=4;el.scrollTop=sc0}
