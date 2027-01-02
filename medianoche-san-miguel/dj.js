/* ---------- EL DJ ----------
   Elige qué suena según lo que pasa. Momentos: me menú, ta taller, garaje y concesionaria, li calle libre, ca carrera,
   de derrape, pi picada, du duelo contra un jefe, fi ganaste. Cada tema dice en cuáles va (en) y en qué segundo explota (d):
   en la largada se acomoda para que explote justo con el ¡Ya!. Menú, taller y calle siguen donde habían quedado.
   Con una emisora elegida suenan sólo sus temas; con "Al azar", cualquiera en cualquier momento. */
const DJ={m:'',pide:'',t:0,pos:{},sal:0,fd:null,ba:null,n:0,ult:[]},DJG=['','ca pi','me li','du pi','ta li de'],DJM={me:1,ta:1,li:1,fi:1,ca:2,de:2,pi:3,du:3},djVa=(p,m)=>p.b?!p.m||p.m==DJM[m]:(' '+(p.en||DJG[p.g]||'')+' ').includes(' '+m+' ');
function djMomento(){if(mode=='menu')return save.tab>1&&save.tab<4&&!(CASA&&grande())||ELE.on?'ta':'me';if(mode=='edit')return'ta';if(mode=='end'&&!$('end').hidden)return pl.ok&&!ev.online&&!(RADIO.act&&RADIO.act.b)?'fi':DJ.m;if(mode=='free')return'li';if(mode=='race'||mode=='count')return ev.t=='duelo'?'du':ev.t=='picada'?'pi':ev.t=='derrape'?'de':'ca';return DJ.m}
radioLista=function(){const g=save.gen||0,mio=PROPIA.L,T=g==PROPIA.g&&mio.length?mio:PISTAS.filter(p=>p.g&&(!g||g==PROPIA.g||p.g==g)),m=DJ.m||'me';let L=save.mom===0?T.slice():T.filter(p=>djVa(p,m));if(!L.length)L=T.slice();for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}
 // lo que sonó hace poco va al fondo; la primera vez arranca con uno fuerte
 L.sort((a,b)=>DJ.ult.indexOf(a)-DJ.ult.indexOf(b));if(!RADIO.act||ev.intro||m=='fi'){const i=L.findIndex(p=>p.h);i>0&&L.unshift(L.splice(i,1)[0])}return L};
{const p0=radioPone;radioPone=function(p,seg=0){const e=RADIO.el,n=++DJ.n,ya=()=>{if(n!=DJ.n)return;p0(p);const q=RADIO.el;if(!q)return;if(!DJ.fd&&!RADIO.local&&RADIO.ga){DJ.fd=AC.createGain();DJ.ba=AC.createBiquadFilter();DJ.ba.type='lowshelf';DJ.ba.frequency.value=130;RADIO.ga.disconnect();RADIO.ga.connect(DJ.ba);DJ.ba.connect(DJ.fd);DJ.fd.connect(au.mu)}if(seg>1)q.addEventListener('loadedmetadata',()=>{if(n==DJ.n&&seg<q.duration-8)q.currentTime=seg},{once:true});if(DJ.fd){const t=AC.currentTime;DJ.fd.gain.cancelScheduledValues(t);DJ.fd.gain.setValueAtTime(.0001,t);DJ.fd.gain.linearRampToValueAtTime(1,t+(DJ.m=='fi'||mode=='count'?.12:.7))}};
 DJ.ult=DJ.ult.filter(q=>q!=p);DJ.ult.push(p);if(DJ.ult.length>14)DJ.ult.shift();DJ.cam=p;if(DJ.fd&&e&&!e.paused&&!e.ended){const t=AC.currentTime,c=mode=='count'?.16:.38;DJ.fd.gain.cancelScheduledValues(t);DJ.fd.gain.setValueAtTime(DJ.fd.gain.value,t);DJ.fd.gain.linearRampToValueAtTime(.0001,t+c);RADIO.act=p;temaBoton();setTimeout(ya,c*1000+20)}else ya()}}
// pasa a otro momento: guarda por dónde iba y, si vuelve al menú, al taller o a la calle, sigue de ahí
function djPasa(m){const e=RADIO.el,a=RADIO.act;if(m=='fi'&&!PISTAS.some(p=>p.g&&(!save.gen||p.g==save.gen)&&djVa(p,m))){DJ.m=m;return}if(e&&a&&DJ.m&&/^(me|ta|li)$/.test(DJ.m))DJ.pos[DJ.m]=[a,e.currentTime];DJ.m=m;RADIO.cola=[];if(save.mom===0||!AC)return;if(a&&a.b&&djVa(a,m)&&!/^(ca|de|pi|du)$/.test(m))return;const q=DJ.pos[m];if(q&&(!save.gen||q[0].g==save.gen)){radioPone(q[0],q[1]);return}if(a&&djVa(a,m)&&/^(me|ta|li)$/.test(m)&&(!save.gen||a.g==save.gen))return;radioSigue()}
radioMomento=function(){};
radioModo=function(taller){if(!AC)return;RADIO.taller=taller;if(!RADIO.act){DJ.m=djMomento()||'me';radioSigue()}};
{const l0=largar;largar=function(...r){const x=l0(...r);if(mode=='count'&&AC&&!RADIO.falla){DJ.m=djMomento();DJ.sal=3;if(save.mom!==0)(RADIO.cola=[],radioSigue())}return x}}
{const s0=sonar;sonar=function(){s0();if(!AC||RADIO.falla||!RADIO.el)return;const n=performance.now(),m=ESC.on||TIT.on?DJ.m||'me':djMomento();
 if(m&&m!=DJ.m){if(DJ.pide!=m){DJ.pide=m;DJ.t=n}if(n-DJ.t>(mode=='menu'?1600:mode=='end'?250:0)){DJ.pide='';djPasa(m)}}else DJ.pide='';
 const e=RADIO.el,p=RADIO.act,t=AC.currentTime;
 // la largada: el tema entra tapado y se abre con el ¡Ya!
 if(mode=='count'&&!pausa&&p&&p.d&&save.mom!==0&&DJ.sal>0&&e.readyState>0&&e.duration&&cd<4.4){const q=Math.max(0,p.d-cd*.9);if(Math.abs(e.currentTime-q)>.35){DJ.sal--;e.currentTime=q}else DJ.sal=Math.min(DJ.sal,1)}
 if(!RADIO.lp||RADIO.local)return;if(mode=='count'&&!pausa)RADIO.lp.frequency.setTargetAtTime(cd>.25?900+900*clamp(4-cd,0,4):19000,t,cd>.25?.1:.03);else if(ESC.on){RADIO.lp.frequency.setTargetAtTime(1100,t,.2);RADIO.ga.gain.setTargetAtTime(.3,t,.2)}else if(mode=='end'&&DJ.m=='fi')RADIO.lp.frequency.setTargetAtTime(19000,t,.05);
 if(mode=='race'&&!pausa){const u=trk&&!ev.edp&&ev.v>1&&!ev.ab&&pl.sp!=null&&pl.tot>trk.len*(ev.v-1);RADIO.ga.gain.setTargetAtTime(u?.72:.6,t,.4)}
 if(DJ.ba)DJ.ba.gain.setTargetAtTime(mode=='race'||mode=='free'?pl.nitOn?5:0:0,t,.12)}}
