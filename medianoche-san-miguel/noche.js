/* SMU — lo que le da vida a la noche: la forma de manejar de cada corredor, la presentación de los jefes, el fantasma de tu
   mejor carrera, la repetición, el desafío del día y las tuercas escondidas. Se carga antes que carrera.js y sólo define cosas. */

/* ---------- PERSONALIDAD ----------
   e: estilo. cu: curvas, re: recta, er: cuánto se equivoca, bl: cuánto te cierra de casualidad, ri: arranca fuerte y afloja (o al revés, en negativo).
   ci cierra: te sigue de lado a lado cuando venís pegado, con demora (ese rato es el amague).  ar arriesga: frena tarde, dobla más rápido y se pasa.
   es especula: no se escapa y guarda el nitro para el último cuarto.  pr prolijo: casi no se equivoca, ni te espera ni te alcanza de regalo.
   fo fondo: recta larga, curva floja. Los jefes (j:1) hacen lo mismo con menos margen. */
const ESTI={ci:['Cierra','Te tapa el lado por donde venís. Amagá para un lado, esperá que se mueva y pasalo por el otro.'],ar:['Arriesga','Frena tarde y dobla más rápido, pero cada tanto se pasa de largo. Apuralo y aprovechá el error.'],es:['Especula','Te sigue de cerca y se guarda el nitro para el último cuarto de carrera. Sacale ventaja antes.'],pr:['Prolijo','Casi no se equivoca y no te espera. Se le gana con ritmo: buenas frenadas y nada de golpes.'],fo:['Vuela','Gana en la recta y dobla mal. Pasalo en las esquinas.']};
const PER0={cu:1,re:1,er:1,bl:1,ri:0},PBA={ci:{bl:0,er:.8,cu:.995},ar:{cu:1.045,re:.99,er:2.4,bl:.6},es:{re:.995,er:.7,bl:.5},pr:{cu:1.012,er:.1,bl:0},fo:{cu:.965,re:1.045}},pj=(e,o)=>({...PER0,...PBA[e],e,...o});
const PERS={
Kaneda:pj('ci',{j:1,q:'te cierra el paso apenas te siente cerca',a:'Lindo auto. Cuando seas grande, capaz te presto el mío.',g:'Ni me despeiné. Volvé cuando sepas doblar.',p:'Bueno, la próxima traigo el otro auto. Ah, no. Te lo llevaste.'}),
Ryoga:pj('fo',{j:1,q:'en la recta no lo ves más, pero dobla mal',a:'En la recta no me agarra nadie. En las esquinas… bueno, a veces me pierdo.',g:'¿Viste? Esta vez encontré la meta.',p:'Doblé para cualquier lado. Otra vez.'}),
Spike:pj('ar',{j:1,er:1.9,q:'dobla como nadie y se equivoca seguido',a:'De este lado de las vías se maneja distinto. Ojo con los lomos.',g:'Te avisé lo de los lomos.',p:'Me apuré. Y encima tengo hambre.'}),
Takumi:pj('pr',{j:1,er:.06,q:'no se equivoca nunca: hay que ganarle manejando',a:'Estas calles las hago todas las madrugadas, repartiendo. No me equivoco nunca.',g:'Lo de siempre.',p:'Una vez me equivoqué. Fue hoy.'}),
Alucard:pj('es',{j:1,er:.4,bl:1.2,q:'guarda el nitro para el final',a:'Nadie me vio llegar. A vos te vi desde la primera carrera.',g:'La noche sigue siendo mía.',p:'Ahora la noche es tuya. Cuidala.'}),
// los tres de cada zona
Krilin:pj('ci',{ri:.015}),Yusuke:pj('ar'),Light:pj('es'),
Tetsuo:pj('ar'),Rei:pj('pr'),Ryo:pj('ci'),
Benji:pj('ci'),Faye:pj('es'),Vash:pj('ar',{er:2.9,cu:1.055}),
Amuro:pj('pr'),Naruto:pj('ar'),Zoro:pj('ci'),
Motoko:pj('ar',{er:2}),Kenshin:pj('pr'),Hiei:pj('es'),
// los clásicos
Roshi:pj('fo',{re:1.05}),Bulma:pj('pr'),Seiya:pj('ar')};
/* lo que hace cada estilo, encima del manejo de rival(). gap: metros que te lleva. Devuelve por cuánto multiplicar la velocidad */
function estiloVel(a,G,gap,av,pv,dt){let k=1;if(G.e=='es'){a.nt??=G.j?8:6.5;a.niF=0;if(av<.73){if(gap>-7&&gap<70)k=.965}else if(pv>40&&a.nt>0&&a.v>22&&!(a.sus>0)){a.niF=1;a.nt-=dt;k=1.075;estAviso(a,'n',a.name+' larga el nitro que se guardó')}}return k}
function estiloLado(a,G,gap,h,dt){if(G.e!='ci'||pl.lejos||a.done||mode!='race'||time<4)return;a.cT=(a.cT||0)-dt;if(gap<5||gap>(G.j?30:24)||pl.v<a.v-4){a.cie=0;return}if(a.cie)a.to=a.cie.o;if(a.cT>0)return;const D=dif(),x=clamp(pl.off,-h,h);a.cT=(G.j?.36:.55)*(D.bl>1?.8:D.bl?1:1.7);a.cie={o:D.bl?x:x*.6};if(Math.abs(x-a.off)>1.1&&gap<16)estAviso(a,'c',a.name+' te cierra: amagá y pasalo por el otro lado')}
const estPaso=a=>{if(perDe(a).e=='ar'&&Math.hypot(a.x-pl.x,a.z-pl.z)<80)estAviso(a,'p',a.name+' se pasó de largo')};
function estAviso(a,k,s){if(mode!='race'||a['av'+k]||avisoT>0||a===(typeof DUE!='undefined'&&DUE.a))return;a['av'+k]=1;avisar(s,2.1)}
/* quiénes corren: los de la zona, siempre los mismos y en el mismo auto. Cambia quién sale adelante */
const ZCOR=z=>[5,6,7].map(i=>i+z*3).concat(z==2?[20]:[]);
const climaDe=e=>e.cl??save.rw;// una pista propia puede traer su clima
function zonaCorre(e,zAu){if(e.mia)return e.cz!=null&&capAb(e.cz)?e.cz:zAu;if(!e.rapida)return e.c||0;if(e.z!=null)return clamp(e.z,0,4);const m=/^r(\d)\./.exec(e.id||'');return m?+m[1]:zAu}
// mano a mano con cada uno: [le ganaste, te ganó]
// nombres de antes: el mano a mano que ya tenías pasa al corredor nuevo
const NOMV={'Rulo': 'Kaneda', 'Nafta': 'Ryoga', 'Chispa': 'Spike', 'Bujía': 'Takumi', 'La Sombra': 'Alucard', 'Cebolla': 'Krilin', 'Tuerca': 'Yusuke', 'Pestillo': 'Light', 'Manija': 'Tetsuo', 'Termo': 'Rei', 'Candado': 'Ryo', 'Barrera': 'Benji', 'Boleto': 'Faye', 'Ruleta': 'Vash', 'Paraguas': 'Amuro', 'Banquina': 'Naruto', 'Peaje': 'Zoro', 'Zurda': 'Motoko', 'Reloj': 'Kenshin', 'Madruga': 'Hiei', 'Tito': 'Roshi', 'Mirta': 'Bulma', 'Cacho': 'Seiya'};function nombresNuevos(){const R=save.riv;if(!R)return;for(const k in NOMV)if(R[k]){R[NOMV[k]]=R[NOMV[k]]||R[k];delete R[k]}}
const manoA=n=>(save.riv||{})[n]||[0,0],manoTx=n=>{const[g,p]=manoA(n);return!(g+p)?'Primera vez':!g?(p>1?'Te ganó las '+p:'Te ganó la única'):!p&&g>1?'Le ganaste las '+g:'Le ganaste '+g+' de '+(g+p)};
function manoAnota(Q){const i=Q.findIndex(q=>q.me),R=save.riv=save.riv||{};Q.forEach((q,j)=>{if(q.me||!PERS[q.n])return;const m=R[q.n]=[...manoA(q.n)];m[j>i?0:1]++});guardar()}
function cartelRivales(){const o=document.createElement('div');o.className='rvs';ai.forEach(a=>{const P=PERS[a.name],p=document.createElement('p'),f=(t,x,c)=>{const e=document.createElement(t);e.textContent=x;if(c)e.className=c;p.append(e)};f('b',a.name);f('small',a.car.C.n);f('em',P&&ev.t!='picada'?ESTI[P.e][0]:'',P?P.e:'');f('small',manoTx(a.name));o.append(p)});return o}
const guiaCorre=()=>'<p>En cada zona corren siempre los mismos, cada uno con su auto y su forma de manejar. El jefe hace lo mismo que los de su estilo, pero te deja menos margen.</p><dl>'+Object.values(ESTI).map(([n,t])=>'<dt>'+n+'</dt><dd>'+t+'</dd>').join('')+'</dl><dl>'+CAP.map((c,z)=>'<dt>'+c.n+'</dt><dd>'+(capAb(z)?[...ZCOR(z),z].map(i=>{const d=CORR[i];return'<b>'+d[0]+'</b>'+(i==z?' (jefe)':'')+', '+CARS[d[1]].n+'. '+ESTI[PERS[d[0]].e][0]+'. '+manoTx(d[0])+'.'}).join('<br>'):'Abrí la zona para conocerlos.')+'</dd>').join('')+'<dt>Copa de Clásicos</dt><dd>'+(capAb(1)?[20,21,22].map(i=>{const d=CORR[i];return'<b>'+d[0]+'</b>, '+CARS[d[1]].n+'. '+ESTI[PERS[d[0]].e][0]+'. '+manoTx(d[0])+'.'}).join('<br>'):'Abrí la zona 2 para conocerlos.')+'</dd></dl>';
const perDe=a=>PERS[a.name]||PER0;

/* ---------- PRESENTACIÓN DEL JEFE ---------- */
const JEF={on:false,t:0,D:5.4};
function jefeIni(e){JEF.on=false;$('jef').hidden=true;document.body.classList.remove('jefe');if(e.t!='duelo'||!ai[0]||e.rapida||window.__sinjefe)return;const a=ai[0],P=perDe(a);JEF.on=true;JEF.t=0;cd=6.2+JEF.D;$('pre').hidden=true;document.body.classList.add('jefe');$('jef').hidden=false;
 $('jez').textContent='Zona '+(e.c+1)+' · '+CAP[e.c].n;$('jen').textContent=a.name;$('jea').textContent=CARS[CORR[e.c][1]].n+' · '+P.q;$('jef1').textContent='“'+P.a+'”';$('jes').textContent=touch?'Tocá para seguir':PAD.on?'A para seguir':'Enter para seguir'}
function jefePaso(dt){if(!JEF.on)return;JEF.t+=dt;if(cd<=6.2)jefeFin()}
function jefeFin(){if(!JEF.on)return;if(INT.fin){if(JEF.t>.6)introSalir();return}JEF.on=false;cd=Math.min(cd,6.2);$('jef').hidden=true;document.body.classList.remove('jefe');$('pre').hidden=false;camIni=true}
function jefeCam(dt){if(INT.fin)JEF.t+=dt||.016;const a=INT.fin?pl:ai[0],k=clamp(JEF.t/JEF.D,0,1),q=k<.5?0:1,u=q?(k-.5)*2:k*2,an=a.h+(q?-.62+u*.3:.5+u*.35),d=q?3.7-u*.35:6-u*1.1,y=q?.62:1.5-u*.55,x=a.x+Math.sin(an)*d,z=a.z+Math.cos(an)*d;if(cam.view&&cam.view.enabled)cam.clearViewOffset();cam.position.set(x,Math.max(a.y,suelo(x,z,a.tun)-.2)+y,z);cam.lookAt(a.x,a.y+(q?.62:.75),a.z);cam.fov=q?34:42;cam.updateProjectionMatrix();camIni=true}

/* ---------- FANTASMA ----------
   Guarda por dónde pasaste en tu récord de cada pista (diez puntos por segundo) y lo muestra como un auto de luz. */
const FAN={L:null,R:[],t:0,c:null,j:0,d:null},claveP=e=>e.id+(e.rapida?save.rd+''+climaDe(e):''),FANM=new T.MeshBasicMaterial({color:0x37d6ff,transparent:true,opacity:.13,depthWrite:false,blending:T.AdditiveBlending});
const fanUsa=e=>trk&&e.t!='picada'&&e.t!='derrape'&&!e.azar&&!e.dia&&!e.dos&&!e.edp&&!e.online;
function fanIni(e){fanFin();FAN.R=[];FAN.t=0;FAN.j=0;FAN.L=null;if(!fanUsa(e)||save.fan===0)return;try{const s=localStorage.getItem('smuf.'+claveP(e));if(!s)return;const o=JSON.parse(s),V=o.d.split(' ').map(v=>parseInt(v,36)),P=[];let q=[0,0,0,0,0];for(let i=0;i+4<V.length;i+=5){q=q.map((v,k)=>v+V[i+k]);P.push([q[0]/20,q[1]/20,q[2]/20,q[3]/100,q[4]/5])}if(P.length<20||!CARS[o.k])return;FAN.L=P;
  FAN.c=makeCar(o.k,'#888888',NEON[save.n],{},true);FANM.color.set(NEON[save.n]);FAN.c.g.traverse(m=>{if(m.isMesh)m.material=FANM;else if(m.isSprite||m.isPoints)m.visible=false});for(const k of['bm','br'])if(FAN.c[k])FAN.c[k].visible=false;FAN.c.hal&&FAN.c.hal.forEach(h=>h.visible=false);FAN.c.fl&&FAN.c.fl.forEach(h=>h.visible=false);FAN.c.g.visible=false}catch(e){fanFin()}}
function fanFin(){if(FAN.c)quitar(FAN.c);FAN.c=null;FAN.L=null;$('fdi').textContent=''}
function fanPaso(dt){if(!fanUsa(ev))return;FAN.t-=dt;if(FAN.t<=0){FAN.t+=.1;if(FAN.R.length<4500)FAN.R.push([pl.x,pl.y,pl.z,pl.h,pl.tot])}const P=FAN.L,c=FAN.c;if(!P||!c)return;const f=time/.1,i=Math.floor(f),u=f-i,a=P[i],b=P[i+1];if(!a||!b)c.g.visible=false;else{const d=Math.hypot(a[0]-pl.x,a[2]-pl.z);c.g.visible=d>2.6;c.g.position.set(lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u));c.g.rotation.y=a[3]+angd(b[3]-a[3])*u;const v=Math.hypot(b[0]-a[0],b[2]-a[2])*10;c.wh.forEach(w=>w.userData.spin.rotation.x+=v*dt/.33)}
  // cuánto le llevás: el momento en que el fantasma pasó por donde estás
  while(FAN.j<P.length-2&&P[FAN.j+1][4]<pl.tot)FAN.j++;FAN.w=(FAN.w||0)-dt;if(FAN.w<0&&time>2){FAN.w=.2;const p=P[FAN.j],q=P[FAN.j+1],k=clamp((pl.tot-p[4])/((q[4]-p[4])||1),0,1),g=time-(FAN.j+k)*.1,e=$('fdi');e.textContent='Tu récord '+(g<0?'−':'+')+Math.abs(g).toFixed(2).replace('.',',');e.className=g<0?'va':'pi'}}
function fanGuardar(){if(!fanUsa(ev)||FAN.R.length<20)return;let q=[0,0,0,0,0];const D=[];let ha=FAN.R[0][3];for(const p of FAN.R){ha+=angd(p[3]-ha);const n=[p[0]*20,p[1]*20,p[2]*20,ha*100,p[4]*5].map(Math.round);D.push(...n.map((v,k)=>(v-q[k]).toString(36)));q=n}const s=JSON.stringify({k:save.k,t:pl.done,d:D.join(' ')}),k='smuf.'+claveP(ev);for(let i=0;i<8;i++)try{localStorage.setItem(k,s);return}catch(e){const o=Object.keys(localStorage).filter(q=>q.startsWith('smuf.')&&q!=k);if(!o.length)return;localStorage.removeItem(o[Math.random()*o.length|0])}}
const fanBorrar=()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('smuf.')).forEach(k=>localStorage.removeItem(k))}catch(e){}};

/* ---------- REPETICIÓN ----------
   Graba a los autos veinte veces por segundo y los vuelve a pasar con cámaras paradas al costado de la calle. */
const REP={on:false,F:[],t:0,w:0,m:0,P:null,v:1};
const repIni=()=>{REP.F=[];REP.w=0;REP.on=false;document.body.classList.remove('rep')};
function repGraba(dt){if(ev.t=='libre'||mode!='race'&&mode!='end'||ev.dos)return;REP.w-=dt;if(REP.w>0||REP.F.length>9000)return;REP.w+=.05;REP.F.push([pl.idx,pl.nitOn?1:0,...[pl,...ai].map(a=>{const g=a.car.g,b=a.car.b;return[g.position.x,g.position.y,g.position.z,a.h,g.rotation.x,g.rotation.z,b.rotation.x,b.rotation.z,a.st||0,g.visible?1:0]})])}
const repHay=()=>REP.F.length>60;
function repVer(){if(!repHay())return;REP.on=true;REP.t=0;REP.P=null;REP.m=0;REP.o={x:pl.x,z:pl.z,y:pl.y,h:pl.h,v:pl.v,idx:pl.idx};$('end').hidden=true;$('repe').hidden=false;document.body.classList.add('rep');camIni=true;if(document.activeElement)document.activeElement.blur()}
function repCerrar(){if(!REP.on)return;REP.on=false;Object.assign(pl,REP.o);pl.nitOn=false;$('repe').hidden=true;$('end').hidden=false;document.body.classList.remove('rep');$('ga').focus({preventScroll:true})}
function repPaso(dt){const F=REP.F,D=(F.length-1)*.05;REP.t+=dt*REP.v;if(REP.t>=D){REP.t=0;REP.P=null}const f=clamp(REP.t/.05,0,F.length-1.01),i=Math.floor(f),u=f-i,A=F[i],B=F[i+1];$('rei').style.transform='scaleX('+REP.t/D+')';[pl,...ai].forEach((a,n)=>{const p=A[n+2],q=B[n+2];if(!p||!q)return;const g=a.car.g,b=a.car.b,L=k=>lerp(p[k],q[k],u),v=Math.hypot(q[0]-p[0],q[2]-p[2])/.05;g.visible=!!p[9];g.position.set(L(0),L(1),L(2));g.rotation.set(L(4),p[3]+angd(q[3]-p[3])*u,L(5));b.rotation.x=L(6);b.rotation.z=L(7);a.x=g.position.x;a.y=g.position.y;a.z=g.position.z;a.h=g.rotation.y;a.v=v;a.rev=.35+.6*((v%13)/13);a.car.wh.forEach((w,k)=>{if(k<2)w.rotation.y=-L(8)*.4;w.userData.spin.rotation.x+=v*dt*REP.v/.33});if(a==pl){pl.idx=A[0];pl.nitOn=!!A[1]}a.car.fl.forEach(f=>f.visible=a==pl&&!!A[1])});gente(dt);particulas(dt)}
// ¿se ve el auto desde ahí, o hay un edificio en el medio?
const repVe=(x,z,X,Z)=>{const n=Math.ceil(Math.hypot(X-x,Z-z)/2.5);for(let i=0;i<n;i++)if(enEdif(lerp(x,X,i/n),lerp(z,Z,i/n)))return false;return true};
function repCam(dt){const o=trk,x=pl.x,z=pl.z;if(cam.view&&cam.view.enabled)cam.clearViewOffset();REP.s=(REP.s||0)-dt;if(REP.s<0||!REP.P){REP.s=.15;if(REP.P&&!repVe(REP.P.x,REP.P.z,x,z))REP.P=null}
 const seguir=()=>{const s=Math.sin(pl.h+.5),c=Math.cos(pl.h+.5);cam.position.set(x-s*4.6,Math.max(pl.y,suelo(x-s*4.6,z-c*4.6,pl.tun))+.9,z-c*4.6);cam.lookAt(x,pl.y+.7,z);cam.fov=52;cam.updateProjectionMatrix();camIni=true};if(REP.m==1){seguir();return}
 let P=REP.P,d=P?Math.hypot(P.x-x,P.z-z):0;if(!P||d>62||P.a&&d>P.a+.01&&d>30){const v=Math.max(8,pl.v),k=pl.idx+Math.round((14+v*1.05)/o.ds);let m=-9;P=null;/* prueba varios lugares y se queda con el que tiene menos autos y árboles delante */for(let i=0;i<10;i++){const q=o.at(o.ab?Math.min(o.K-2,k+i*2):k+i*2),s=i%2?1:-1,w=q.hw+(i%3)*.7-.5,x0=q.x-q.tz*w*s,z0=q.z+q.tx*w*s;if(!repVe(x0,z0,x,z))continue;let n=0,cer=99;const Z=ZONA.get(zk(x0,z0));if(Z){for(const e of Z.est||[])cer=Math.min(cer,Math.hypot(e.x-x0,e.z-z0));for(const e of Z.arb||[])cer=Math.min(cer,Math.hypot(e.x-x0,e.z-z0)-.4)}n=Math.min(cer,7)+hash(k+i,3)*2.5-i*.12;if(n>m){m=n;const al=q.tun?.6:cer>6?[1.2,1.8,3.2][hash(k+i,9)*3|0]:cer>2.6?2.3:3.6;P={x:x0,z:z0,y:suelo(x0,z0,q.tun)+al,a:0}}}REP.P=P;if(!P){seguir();return}d=Math.hypot(P.x-x,P.z-z);REP.f=0}P.a=d;
 cam.position.set(P.x,P.y,P.z);cam.lookAt(x,pl.y+.55,z);const f=clamp(2*Math.atan(4.4/Math.max(3,d))*57.3,13,62);REP.f=REP.f?lerp(REP.f,f,1-Math.exp(-dt*5)):f;cam.fov=REP.f;cam.updateProjectionMatrix();camIni=true}
function repFoto(){dibujar(0);ren.domElement.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='smu-repeticion.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})}
function repTecla(c){if(c=='Escape'||c=='Backspace')repCerrar();else if(c=='KeyC'){REP.m=(REP.m+1)%2;REP.P=null}else if(c=='KeyF')repFoto();else if(c=='Space'||c=='KeyP')REP.v=REP.v?0:1;else if(c=='KeyV')REP.v=REP.v==1?.3:1}

/* ---------- DESAFÍO DEL DÍA ----------
   Una pista, un auto prestado y un clima, iguales para todos y distintos cada día. Paga una vez por día; la racha suma. */
const hoy=(d=new Date)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let DIA=null;
function desafio(){const f=hoy();if(DIA&&DIA.f==f)return DIA;let h=0;for(const c of f)h=(h*31+c.charCodeAt(0))>>>0;const g=n=>{h=(h*1103515245+12345)>>>0;return(h>>>8)%n},L=CAP.flatMap(c=>c.ev).filter(e=>e.t!='duelo'&&e.t!='eliminacion'),e=L[g(L.length)],k=g(CARS.length),n=Math.min(5,NIVA[k]+1),V={circuito:{},sprint:{mo:2,cj:2,ni:2},picada:{mo:1,cj:1,ni:1,fr:1,su:2},derrape:{mo:1,cj:1,ni:2,go:2,fr:1,su:1}}[e.t],w=e.t=='picada'?0:[0,0,0,1,1,2][g(6)],t={...(CARS[k].R?CARS[k].R.t:{})};for(const q of['mo','cj','ni','go','fr','su'])t[q]=n+5*(w==1&&q=='go'?1:V[q]||0);
 const q={...e,trazoI:null,trazoV:null,id:'dia',n:'Desafío del día',l:e.n,dia:f,rapida:1,w,c:NIVA[k],prest:{k,t},$:0,auto:null};DIA=DIA||{};for(const z in DIA)delete DIA[z];Object.assign(DIA,q,{f});return DIA}
const diaHecho=()=>save.dia&&save.dia.f==hoy(),diaRacha=()=>{const d=save.dia;if(!d)return 0;const a=new Date;a.setDate(a.getDate()-1);return d.f==hoy()||d.f==hoy(a)?d.ra:0},diaPremio=()=>1500+500*Math.min(7,diaRacha());
function diaCobrar(){if(!ev.dia||ev.intro||!pl.ok||diaHecho())return'';const p=diaPremio(),r=diaRacha()+1;save.dia={f:hoy(),ra:r};save.cash+=p;return'Desafío del día: '+plata(p)+(r>1?' · racha de '+r+' días':'')+'. Mañana hay otro.'}

/* ---------- TUERCAS ESCONDIDAS ----------
   Veinte tuercas doradas por San Miguel, en manejo libre. Cada una paga; a las 10 y a las 20 hay premio. */
const TUE={L:null,g:null,M:[]},TUEN=20,tueTot=()=>Object.keys(save.tue||{}).length;
function tueIni(){tueFin();if(ev.id!='libre'||ev.taller)return;save.tue=save.tue||{};
 if(!TUE.L){const L=[],pon=(e,u,v,n)=>{const o=preparar(e,0);if(!o)return;const p=o.at(Math.min(o.K-3,Math.round(o.K*u))),w=(p.hw-.9)*v;L.push({x:p.x-p.tz*w,z:p.z+p.tx*w,y:suelo(p.x,p.z,p.tun),tun:p.tun,n})};LUG.forEach((e,i)=>pon(e,[.42,.3,.61,.72,.12,.55,.35,.5,.27,.6,.83,.5,.45,.2,.3][i],i%2?1:-1,e.n));[[0,0,.71],[1,2,.9],[2,0,.33],[3,1,.58],[4,2,.44]].forEach(([c,i,u],k)=>{const e=CAP[c].ev[i];pon(e,u,k%2?-1:1,'zona '+(c+1)+', '+CAP[c].n.toLowerCase())});TUE.L=L.slice(0,TUEN);SEG.forEach(s=>{s.on=true})}
 if(!TUE.geo){const s=new T.Shape;for(let i=0;i<6;i++){const a=i/6*TAU;s[i?'lineTo':'moveTo'](Math.cos(a)*.62,Math.sin(a)*.62)}const h=new T.Path;h.absarc(0,0,.3,0,TAU,true);s.holes.push(h);TUE.geo=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:10});TUE.geo.center();TUE.geo.userData.fija=1;TUE.mat=new T.MeshPhongMaterial({color:0xffb52e,emissive:0x7a4a08,specular:0xfff0b0,shininess:60})}
 TUE.g=new T.Group;TUE.M=TUE.L.map((t,i)=>{if(save.tue[i])return null;const m=new T.Mesh(TUE.geo,TUE.mat);m.position.set(t.x,t.y+1.15,t.z);TUE.g.add(m);return m});const P=[];TUE.L.forEach((t,i)=>{if(!save.tue[i])P.push({x:t.x,y:t.y+1.15,z:t.z,c:'#c98a20',s:5})});if(P.length){TUE.p=puntos(P,GL);TUE.p.renderOrder=6;TUE.g.add(TUE.p)}sc.add(TUE.g)}
function tueFin(){if(TUE.g){sc.remove(TUE.g);if(TUE.p)TUE.p.geometry.dispose()}TUE.g=TUE.p=null;TUE.M=[]}
function tuePaso(dt){if(!TUE.g)return;for(let i=0;i<TUE.M.length;i++){const m=TUE.M[i];if(!m)continue;m.rotation.y+=dt*2.4;const t=TUE.L[i];if((t.x-pl.x)**2+(t.z-pl.z)**2<8.5&&Math.abs(t.y-pl.y)<2.5){save.tue[i]=1;const n=tueTot();let p=250,s='¡Tuerca '+n+' de '+TUEN+'! +$250';if(n==10){p+=3000;s='¡10 tuercas! +'+plata(p)}if(n==TUEN){p+=10000;save.oro=1;s='¡Las 20 tuercas! +'+plata(p)+' y la pintura dorada'}save.cash+=p;guardar();avisar(s,2.6);caja_();tueIni();return}}}
const tueFaltan=()=>TUE.L?TUE.L.filter((_,i)=>!(save.tue||{})[i]).map(t=>t.n):[];
