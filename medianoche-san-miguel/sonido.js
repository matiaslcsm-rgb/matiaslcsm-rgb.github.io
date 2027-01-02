/* ---------- SONIDO ----------
   La base de los motores, el arranque, las gomas y parte de los golpes salen de muestras.js (uso libre). Cada auto le pone su
   caño, su brillo y sus ruidos a la base de cuatro, seis u ocho cilindros. Si falta el banco, el motor se calcula explosión por
   explosión. Se arman vueltas cerradas a varias revoluciones,
   con carga y sin carga, y en carrera se mezclan las dos más cercanas. Los golpes salen de modos de chapa, vidrio y plástico. */
const SR=44100,buf=(n,sr)=>new AudioBuffer({length:n,sampleRate:sr,numberOfChannels:1});let AC=null,au={};
const SON={listo:false,mot:new Map,b:{},riv:[]};
const MOTORES={ // cilindros, reparto de fuerza entre cilindros, largo del caño (ms), cuerpo, aspereza, corte de agudos, vueltas máximas
 chico:{c:4,v:[1,.9,.96,.86],l:5.1,cu:[[118,4,1],[236,5,.8],[410,5,.62],[820,4,.4],[1650,3,.22]],as:.34,ag:3600,mx:6900},
 tuner:{c:4,v:[1,.94,.98,.9],l:6.4,cu:[[92,4,1],[184,5,.95],[330,6,.8],[660,4,.55],[1320,3,.36],[2500,2,.2]],as:.5,ag:5400,mx:8200},
 seis:{c:6,v:[1,.93,.97,.9,.99,.92],l:7.2,cu:[[78,4,1],[160,5,1],[300,5,.8],[590,4,.6],[1180,3,.4],[2300,2,.2]],as:.42,ag:4800,mx:7400},
 pesado:{c:4,v:[1,.82,.95,.78],l:8.6,cu:[[62,4,1.2],[124,5,1],[248,4,.7],[500,3,.45],[1000,2,.25]],as:.62,ag:2600,mx:5200}};
MOTORES.bondi={c:6,v:[1,.93,.98,.9,.99,.94],l:12,cu:[[52,4,1.3],[104,5,1],[210,4,.7],[430,3,.4],[900,2,.25]],as:.6,ag:2100,mx:3000,ral:620,di:1.1};
const RPMS=[850,1500,2300,3200,4200,5300,6500,7800];
// un filtro resonante que da dos vueltas al bucle: la segunda ya viene estable y cierra sin salto
function reson(x,sr,f,q,g,y){const w=TAU*Math.min(f,sr*.45)/sr,a=Math.sin(w)/(2*q),b0=a,a0=1+a,a1=-2*Math.cos(w),a2=1-a,n=x.length;let x1=0,x2=0,y1=0,y2=0;for(let k=0;k<2;k++)for(let i=0;i<n;i++){const v=(b0*x[i]-b0*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[i];y2=y1;y1=v;if(k)y[i]+=v*g}}
function reson1(x,sr,f,q,g,y){const w=TAU*Math.min(f,sr*.45)/sr,a=Math.sin(w)/(2*q),a0=1+a,a1=-2*Math.cos(w),a2=1-a;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=(a*x[i]-a*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[i];y2=y1;y1=v;y[i]+=v*g*3}}
/* El banco: 8 bits logarítmicos en base64. mue(n) devuelve las muestras de ese nombre ya abiertas */
const MUE={};function mue(n){if(MUE[n])return MUE[n];if(typeof MUE_I=='undefined')return[];if(!MUE.b){const s=atob(MUE_D),b=MUE.b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);MUE.t=Float32Array.from({length:256},(_,i)=>{const q=(i-128)/127;return Math.sign(q)*(Math.pow(256,Math.abs(q))-1)/255})}
 return MUE[n]=MUE_I.filter(q=>q.n==n).map(q=>{const d=new Float32Array(q.l);for(let i=0;i<q.l;i++)d[i]=MUE.t[MUE.b[q.i+i]];return{...q,d}})}
const mueBuf=q=>{const B=buf(q.d.length,22050);B.getChannelData(0).set(q.d);return B};
/* Una vuelta cerrada hecha con el banco. Tres cilindros usan la base de seis a la mitad de vueltas y cinco la de cuatro un poco más
   arriba: así la cantidad de explosiones por segundo es la que corresponde. */
function vueltaM(M,rpm,carga,sr){const n_=M.c>6?'v8':M.c==6||M.c==3?'i6':'i4',L=mue(n_).filter(q=>q.c==(carga?1:0));if(!L.length)return null;const cb=n_=='v8'?8:n_=='i6'?6:4,re=rpm*M.c/cb;/* el timbre se corre según el auto: se parte de una vuelta grabada más abajo o más arriba y se la lleva al tono justo */const rf=re/clamp(Math.pow(M.cu[0][0]/105,1.5)*(.8+.4*((M.cu[6]?M.cu[6][0]:400)*.0137%1)),.62,1.6);let b=L[0];for(const q of L)if(Math.abs(Math.log(q.r/rf))<Math.abs(Math.log(b.r/rf)))b=q;
 const S=b.d,sl=S.length,n=Math.round(sl*b.r/re*sr/22050),x=new Float32Array(n),y=new Float32Array(n),K=Math.round(b.v*cb),P=n/K;let q=rpm*7+carga*13|1;const az=()=>(q=q*16807%2147483647)/2147483647*2-1;
 // paso a las vueltas justas, con interpolación de cuatro puntos sobre el bucle
 for(let i=0;i<n;i++){const f=i*sl/n,k=f|0,t=f-k,a=S[(k-1+sl)%sl],c=S[k%sl],d=S[(k+1)%sl],e=S[(k+2)%sl];x[i]=c+.5*t*(d-a+t*(2*a-5*c+4*d-e+t*(3*(c-d)+e-a)))}
 // reparto desparejo entre cilindros y ralentí de leva brava: cada explosión con su fuerza
 {const le=(M.le||0)*clamp((3000-rpm)/2000,0,1),G=Array.from({length:K},(_,k)=>1+(M.v[k%M.c]-.93)*(carga?.9:.6)+az()*(.03+le*.42));for(let i=0;i<n;i++){const u=i/P,k=u|0,t=u-k,g=.5-.5*Math.cos(Math.PI*t);x[i]*=G[k%K]*(1-g)+G[(k+1)%K]*g}}
 const vt=M.vt&&rpm>=M.vt?1:0;let m=0,r0=0;for(let i=0;i<n;i++)r0+=x[i]*x[i];r0=Math.sqrt(r0/n);
 // el caño propio de cada auto, por encima de la base
 const D=Math.max(8,Math.round(M.l/1000*sr*2)),z=new Float32Array(n);let lp=0;for(let k=0;k<2;k++)for(let i=0;i<n;i++){const r=z[(i-D+n*2)%n];lp+=(r-lp)*.42;z[i]=x[i]-lp*(carga?.3:.36)}
 for(const[f,Q,g]of M.cu)reson(z,sr,f,Q*.7,g*(f>300?1.5:.8),y);let r1=0;for(let i=0;i<n;i++)r1+=y[i]*y[i];r1=Math.sqrt(r1/n)||1;for(let i=0;i<n;i++)y[i]=x[i]*.5+y[i]*r0/r1*1.05;
 if(M.di){const g=new Float32Array(n),w=new Float32Array(n),L=Math.min(P*.3,sr*.004)|0,gd=(carga?.8:1.15)*clamp(1.5-rpm/4200,.45,1.2);for(let k=0;k<K;k++){const i0=k*P+P*.04|0,a=gd*(.75+.35*Math.abs(az()));for(let i=0;i<L;i++)g[(i0+i)%n]+=az()*a*(1-i/L)}reson(g,sr,980,3,1.5,w);reson(g,sr,1750,3.4,1.2,w);reson(g,sr,2900,3,.7,w);let e=0;for(let i=0;i<n;i++)e+=w[i]*w[i];e=Math.sqrt(e/n)||1;for(let i=0;i<n;i++)y[i]+=w[i]/e*r0*.5*M.di}
 if(carga){const r=new Float32Array(n),w=new Float32Array(n);for(let i=0;i<n;i++)r[i]=az()*(.5+.5*Math.sin(i/P*TAU));reson(r,sr,(420+rpm*.05)*(M.fa||1),1.6,.5,w);reson(r,sr,1500+rpm*.12,2.2,.2,w);let e=0;for(let i=0;i<n;i++)e+=w[i]*w[i];e=Math.sqrt(e/n)||1;for(let i=0;i<n;i++)y[i]+=w[i]/e*r0*.16*(M.ad||1)*(vt?1.7:1)}
 const c=(carga?M.ag*1.5*(vt?1.4:1)*(.55+rpm/9000):M.ag*.62),al=1-Math.exp(-TAU*c/sr);let s=0;for(let k=0;k<2;k++)for(let i=0;i<n;i++){s+=(y[i]-s)*al;if(k)x[i]=s}
 for(let i=0;i<n;i++)m=Math.max(m,Math.abs(x[i]));
 if(M.tq){const g=new Float32Array(n),t=new Float32Array(n),L=sr*.0016|0,K2=K*2,a0=M.tq*(carga?.35:.8)*clamp(1.35-rpm/4600,.12,1);for(let k=0;k<K2;k++){const i0=(k+.3)*n/K2|0,a=a0*(.6+.4*Math.abs(az()))*(k%2?.7:1);for(let i=0;i<L;i++)g[(i0+i)%n]+=az()*a*(1-i/L)}reson(g,sr,2300,5,1,t);reson(g,sr,3900,5,.7,t);let w=0;for(let i=0;i<n;i++)w=Math.max(w,Math.abs(t[i]));if(w)for(let i=0;i<n;i++)x[i]+=t[i]/w*m*.4*a0}
 let e=0;for(let i=0;i<n;i++){x[i]=Math.tanh(x[i]/m*(carga?1.7:1.15));e+=x[i]*x[i]}e=.3/Math.sqrt(e/n);const B=buf(n,sr),d=B.getChannelData(0);for(let i=0;i<n;i++)d[i]=x[i]*e;return B}
function vuelta(M,rpm,carga,sr){const mu=window.__sinmue?null:vueltaM(M,rpm,carga,sr);if(mu)return mu;const ciclo=120/rpm,N=Math.max(2,Math.round(.9/ciclo)),n=Math.round(ciclo*N*sr),x=new Float32Array(n),y=new Float32Array(n);let q=rpm*7+carga*13|1;const az=()=>(q=q*16807%2147483647)/2147483647*2-1;
 const le=(M.le||0)*clamp((3000-rpm)/2000,0,1),P=n/N/M.c,vt=M.vt&&rpm>=M.vt?1:0,an=P*(carga?.34:.2)*(M.pu||1)*(vt?.8:1),fu=carga?1:.34;for(let k=0;k<N*M.c;k++){const i0=k*P+az()*P*(.012+le*.09)+(k%2?P*(M.ds||0):0),f=M.v[k%M.c]*fu*(1+az()*((carga?.07:.28)+le*.45));const L=P*.95|0;for(let i=0;i<L;i++){const t=i/an,e=t<.12?t/.12:Math.exp(-(t-.12)*2.4),ru=az()*M.as*e*(carga?.55:.35);x[(i0+i+n|0)%n]+=f*(e*1.25-.42*Math.exp(-(((i-an*1.7)/(an*.8))**2)))+ru*f}}
 // ida y vuelta por el caño
 const D=Math.max(8,Math.round(M.l/1000*sr*2)),z=new Float32Array(n);let lp=0;for(let k=0;k<3;k++)for(let i=0;i<n;i++){const r=z[(i-D+n*2)%n];lp+=(r-lp)*.42;z[i]=x[i]-lp*(carga?.58:.66)}
 for(const[f,Q,g]of M.cu)reson(z,sr,f,Q*.55,g,y);for(let i=0;i<n;i++)y[i]+=z[i]*.18;
 // gasolero: el golpe seco de cada inyección, más claro cuanto más despacio gira
 if(M.di){const g=new Float32Array(n),L=Math.min(P*.3,sr*.004)|0,gd=M.di*(carga?.8:1.15)*clamp(1.5-rpm/4200,.45,1.2);for(let k=0;k<N*M.c;k++){const i0=k*P+P*.04|0,a=gd*(.75+.35*Math.abs(az()));for(let i=0;i<L;i++)g[(i0+i)%n]+=az()*a*(1-i/L)}reson(g,sr,980,3,1.5,y);reson(g,sr,1750,3.4,1.2,y);reson(g,sr,2900,3,.7,y)}
 // admisión: aire que entra, sólo con el pie a fondo
 if(carga){const r=new Float32Array(n);for(let i=0;i<n;i++)r[i]=az()*(.5+.5*Math.sin(i/P*TAU))*.5*(M.ad||1)*(vt?1.7:1);reson(r,sr,(420+rpm*.05)*(M.fa||1),1.6,.5,y);reson(r,sr,1500+rpm*.12,2.2,.2,y)}
 const c=carga?M.ag*(vt?1.4:1)*(.45+rpm/9000):M.ag*.34,al=1-Math.exp(-TAU*c/sr);let s=0,s2=0,m=0;for(let k=0;k<2;k++)for(let i=0;i<n;i++){s+=(y[i]-s)*al;s2+=(s-s2)*al;if(k){y[i]=0;x[i]=s2}else x[i]=0}
 for(let i=0;i<n;i++){m=Math.max(m,Math.abs(x[i]))}// botadores: un golpecito por válvula, más claro en baja y sin el pie. Va después del filtro porque no sale por el caño
 if(M.tq){const g=new Float32Array(n),t=new Float32Array(n),L=sr*.0016|0,K=N*M.c*2,a0=M.tq*(carga?.5:1)*clamp(1.35-rpm/4600,.16,1);for(let k=0;k<K;k++){const i0=(k+.3)*n/K|0,a=a0*(.6+.4*Math.abs(az()))*(k%2?.7:1);for(let i=0;i<L;i++)g[(i0+i)%n]+=az()*a*(1-i/L)}reson(g,sr,2300,5,1,t);reson(g,sr,3900,5,.7,t);let w=0;for(let i=0;i<n;i++)w=Math.max(w,Math.abs(t[i]));if(w)for(let i=0;i<n;i++)x[i]+=t[i]/w*m*.5*a0}
 let e=0;for(let i=0;i<n;i++){x[i]=Math.tanh(x[i]/m*(carga?2.1:1.25));e+=x[i]*x[i]}e=.3/Math.sqrt(e/n);const B=buf(n,sr),d=B.getChannelData(0);for(let i=0;i<n;i++)d[i]=x[i]*e;return B}
/* Cada auto tiene su propio juego de vueltas. Se fabrican de a una por cuadro para que no trabe: motor(t) las hace todas ya,
   pedirMotor(t) las deja en la cola. Se guardan los últimos catorce motores. */
const SONK=new Map;
function nuevoMotor(t){const M=MOTORES[t]||SONK.get(t),R=[...RPMS.filter(r=>r<=M.mx*1.02&&r>=(M.ral||850)*.95)];if(R[0]>(M.ral||850)*1.15)R.unshift(M.ral);return{M,R,on:[],off:[],i:0,n:R.length*2,ok:false}}
function pasoMotor(m){const k=m.i>>1,c=m.i%2;(c?m.off:m.on)[k]=vuelta(m.M,m.R[k],c?0:1,22050);if(++m.i>=m.n)m.ok=true}
function motor(t){let m=SON.mot.get(t);if(!m){m=nuevoMotor(t);SON.mot.set(t,m)}while(!m.ok)pasoMotor(m);return m}
function pedirMotor(t){let m=SON.mot.get(t);if(!m){m=nuevoMotor(t);SON.mot.set(t,m);if(SON.mot.size>14)for(const[k,x]of SON.mot){if(k==t||!x.ok||au.vz&&au.vz.t==k||SON.riv.some(r=>r.v&&r.v.t==k)||MOTORES[k])continue;SON.mot.delete(k);if(SON.mot.size<=14)break}}else if(m.ok){SON.mot.delete(t);SON.mot.set(t,m)}return m.ok}
function colaMotor(){if((mode=='race'||mode=='free')&&(SON.fr=(SON.fr||0)+1)%4)return;for(const m of SON.mot.values())if(!m.ok){pasoMotor(m);return}}
function tipoMotor(k,tu){const C=CARS[k],t=claveM(C,tu);if(!SONK.has(t))SONK.set(t,sonidoDe(C,tu));return t}
// voz de motor: dieciséis vueltas girando, siempre suenan dos o tres
function voz(t,n,dest){const m=motor(t),g=AC.createGain();g.gain.value=0;g.connect(dest);const L=[];m.R.forEach((r,i)=>{for(const[B,c]of[[m.on[i],1],[m.off[i],0]]){const s=AC.createBufferSource(),v=AC.createGain();s.buffer=B;s.loop=true;v.gain.value=0;s.connect(v);v.connect(g);s.start(0,Math.random()*B.duration);L.push({s,v,r,c,i})}});return{t,m,g,L,fin(){L.forEach(l=>{try{l.s.stop()}catch(e){}});g.disconnect()}}}
function girar(V,rev,carga,t,dop=1){const M=V.m.M,rpm=lerp(M.ral||850,M.mx,clamp(rev,0,1.06)),R=V.m.R;let i=0;while(i<R.length-2&&R[i+1]<rpm)i++;const u=clamp((rpm-R[i])/(R[i+1]-R[i]),0,1);for(const l of V.L){const p=l.i==i?Math.cos(u*Math.PI/2):l.i==i+1?Math.sin(u*Math.PI/2):0,c=l.c?Math.sqrt(carga):Math.sqrt(1-carga)*.72;l.v.gain.setTargetAtTime(p*c,t,.025);if(p>0)l.s.playbackRate.setTargetAtTime(rpm/l.r*dop,t,.02)}return rpm}

/* ---------- GOLPES Y RUIDOS PREPARADOS ---------- */
function hornea(dur,f){const sr=SR,n=dur*sr|0,B=buf(n,sr),d=B.getChannelData(0);f(d,sr,n);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]*=.92/(m||1);const c=Math.min(200,n/8|0);for(let i=0;i<c;i++)d[n-1-i]*=i/c;return B}
const modos=(d,sr,L,at=0)=>{for(const[f,g,de,fa=0]of L){const w=TAU*f/sr,i0=at*sr|0,k=Math.exp(-1/(de*sr));let e=g,c=Math.cos(fa),s=Math.sin(fa),cw=Math.cos(w),sw=Math.sin(w);for(let i=i0;i<d.length&&e>1e-4;i++){d[i]+=s*e;const q=c*cw-s*sw;s=s*cw+c*sw;c=q;e*=k}}},
 polvo=(d,sr,at,dur,g,f0,f1,pot=2)=>{let a=0,b=0;const i0=at*sr|0,n=dur*sr|0;for(let i=0;i<n&&i0+i<d.length;i++){const t=i/n,x=Math.random()*2-1,h=1-Math.exp(-TAU*f1/sr),l=1-Math.exp(-TAU*f0/sr);a+=(x-a)*h;b+=(a-b)*l;d[i0+i]+=(a-b)*g*(1-t)**pot}},rz=(a,b)=>a+Math.random()*(b-a);
function chapa(d,sr,at,g,ba,n,de){const L=[];for(let i=0;i<n;i++)L.push([ba*(1+i*rz(.5,.95))*rz(.94,1.07),g/(1+i*.22)*rz(.5,1),de*rz(.4,1.2)/(1+i*.12),rz(0,6)]);modos(d,sr,L,at)}
function vidrios(d,sr,at,n,g){for(let k=0;k<n;k++){const t=at+Math.random()**1.6*.75;modos(d,sr,[[rz(2600,7800),g*rz(.2,1)*(1-t*.6),rz(.012,.06)],[rz(4200,10500),g*rz(.1,.6),rz(.008,.03)]],t)}}
function crujido(d,sr,at,dur,n,g){for(let k=0;k<n;k++){const t=at+Math.random()**1.5*dur;polvo(d,sr,t,rz(.006,.03),g*rz(.3,1)*(1-(t-at)/dur*.7),rz(300,900),rz(1800,5200),1.4)}}
function preparar_sonidos(){const b=SON.b,V=(k,f)=>Array.from({length:k},f);
/* Golpes: un cuerpo grave que cae, chapa que se arruga (ruido por resonadores, nunca campanitas) y restos.
    n0..n4 según la velocidad del choque: roce, toque, golpe, choque fuerte y palo. */
 const bum=(d,s,f0,f1,dur,g,at=0)=>{let p=0;const i0=at*s|0,n=dur*4*s|0;for(let i=0;i<n&&i0+i<d.length;i++){const t=i/s,f=f1+(f0-f1)*Math.exp(-t/(dur*.28));p+=f/s;d[i0+i]+=Math.tanh(Math.sin(TAU*p)*1.7)*g*Math.exp(-t/dur)*Math.min(1,t*900)}},
  arruga=(d,s,at,dur,g,F,ag,den)=>{/* granos de ruido cada vez más espaciados, que hacen sonar la chapa */const n=Math.min(d.length,(dur*1.6+.12)*s|0),x=new Float32Array(n),y=new Float32Array(n);for(let k=0;k<den;k++){const t=dur*(k/den)**1.7*rz(.85,1.15),l=rz(.004,.022)*s|0,a=(1-t/dur*.75)*rz(.35,1),i0=t*s|0;for(let i=0;i<l&&i0+i<n;i++)x[i0+i]+=(Math.random()*2-1)*a*(1-i/l)}
   for(const[f,q,w]of F)reson1(x,s,f*rz(.93,1.08),q,w,y);let lp=0;const al=1-Math.exp(-TAU*ag/s),i0=at*s|0;for(let i=0;i<n&&i0+i<d.length;i++){lp+=(y[i]+x[i]*.35-lp)*al;d[i0+i]+=lp*g}},
  CH_=[[150,3.2,1],[265,4,.95],[410,4.5,.8],[640,4,.55],[980,3,.32]],CH2=[[95,3,1.1],[170,3.6,1],[290,4.2,.95],[455,4.4,.8],[720,3.6,.5],[1150,2.6,.28]],
  crac=(d,s,at,g)=>{/* vidrio: estallido seco y lluvia de granitos, sin notas */polvo(d,s,at,.035,g,1400,6500,1.2);for(let k=0;k<34;k++)polvo(d,s,at+.02+Math.random()**1.4*.4,rz(.003,.011),g*rz(.12,.5),2200,7000,1.5)};
 b.n0=V(4,()=>hornea(.26,(d,s)=>{bum(d,s,105,62,.035,.8);arruga(d,s,0,.05,1.7,CH_,1100,5)}));
 b.n1=V(4,()=>hornea(.42,(d,s)=>{bum(d,s,115,55,.05,1.2);arruga(d,s,0,.1,2.6,CH_,1700,11)}));
 b.n2=V(5,()=>hornea(.75,(d,s)=>{bum(d,s,125,46,.075,1.7);polvo(d,s,0,.03,.9,120,2600,1.4);arruga(d,s,.002,.2,3.8,CH2,2300,26);arruga(d,s,rz(.09,.15),.12,.6,CH_,1500,8)}));
 b.n3=V(5,()=>hornea(1.25,(d,s)=>{bum(d,s,130,38,.115,2.3);bum(d,s,82,34,.09,1,rz(.03,.06));polvo(d,s,0,.05,1.3,90,3200,1.4);arruga(d,s,.002,.36,4.6,CH2,2900,54);arruga(d,s,rz(.14,.22),.22,1,CH_,1700,16);crac(d,s,.03,.2)}));
 b.n4=V(5,()=>hornea(1.9,(d,s)=>{bum(d,s,140,30,.17,3);bum(d,s,70,28,.15,1.5,rz(.05,.09));polvo(d,s,0,.09,1.9,70,3600,1.5);arruga(d,s,.002,.55,6,CH2,3400,95);arruga(d,s,rz(.2,.3),.35,1.5,CH2,1900,28);arruga(d,s,rz(.55,.8),.3,.6,CH_,1300,9);crac(d,s,.025,.34)}));
 b.leve=b.n0;b.medio=b.n1;
 b.arbol=V(3,()=>hornea(.9,(d,s)=>{bum(d,s,95,40,.1,2);arruga(d,s,0,.16,1.6,[[120,3,1],[210,3.5,1],[340,4,.7]],1300,20);for(let k=0;k<5;k++)polvo(d,s,rz(.01,.12),rz(.01,.03),.8,300,1900,1.2);polvo(d,s,.1,.6,.3,700,3800,1.3)}));
 b.plas=V(4,()=>hornea(.24,(d,s)=>{bum(d,s,190,120,.02,.6);arruga(d,s,0,.07,1.1,[[240,3,1],[430,3,.8],[760,2.5,.5]],2200,8)}));
 b.vid=V(3,()=>hornea(.6,(d,s)=>crac(d,s,0,.9)));
 /* la palanca sale de una marcha (clac), entra en la otra (cloc) y la transmisión engancha con un golpe sordo */b.cambio=V(4,()=>hornea(.36,(d,s)=>{const t=rz(.07,.085);polvo(d,s,0,.014,.8,1400,7000);modos(d,s,[[rz(880,1020),.42,.014],[rz(2100,2500),.28,.008],[rz(210,250),.35,.02]]);polvo(d,s,t,.018,1,900,5200);modos(d,s,[[rz(520,620),.6,.02],[rz(1500,1750),.34,.011],[rz(150,175),.8,.035]],t);modos(d,s,[[rz(58,68),1.5,.06],[rz(112,128),.9,.045]],t+.028);polvo(d,s,t+.03,.12,.22,120,900)}));b.chilla2=V(3,()=>hornea(.26,(d,s)=>{const f=rz(820,980);let p=0,q=0;for(let i=0;i<d.length;i++){const t=i/s,e=Math.min(1,t*60)*Math.exp(-t*15);p+=TAU*(f-900*t+rz(-60,60))/s;q+=TAU*(f*1.49-1300*t)/s;d[i]+=(Math.sin(p)+.5*Math.sin(q)+.35*(Math.random()*2-1))*e}modos(d,s,[[rz(70,85),.9,.05]])}));
 b.explo=V(4,()=>hornea(.34,(d,s)=>{modos(d,s,[[rz(70,95),1.3,.04],[rz(180,240),.8,.03]]);polvo(d,s,0,.09,1.4,140,3400,2.2);polvo(d,s,rz(.05,.09),.08,.7,160,2600,2)}));
 b.valv=[hornea(.5,(d,s,n)=>{let a=0;for(let i=0;i<n;i++){const t=i/s,e=Math.exp(-t*8)*(1-Math.exp(-t*220)),h=(Math.random()*2-1);a+=(h-a)*.62;d[i]=(h-a)*e*(1+.55*Math.sin(TAU*(34-t*30)*t))}})];
 b.alete=[hornea(.42,(d,s,n)=>{let a=0;for(let i=0;i<n;i++){const t=i/s,f=26-t*22,p=(t*f)%1,h=Math.random()*2-1;a+=(h-a)*.5;d[i]=(h-a*.6)*Math.exp(-p*7)*Math.exp(-t*4.5)}})];
 b.nitro=[hornea(.9,(d,s,n)=>{let a=0,c=0;for(let i=0;i<n;i++){const t=i/s,h=Math.random()*2-1;a+=(h-a)*(.08+.5*Math.min(1,t*5));c+=(h-c)*.02;d[i]=(h-a)*.5*Math.min(1,t*14)*Math.exp(-t*2.6)+c*2.4*Math.exp(-t*7)}modos(d,s,[[52,1.1,.13]])})];
 b.goma=[hornea(.35,(d,s)=>{for(let k=0;k<5;k++)modos(d,s,[[rz(640,980),.6,.05],[rz(1300,1900),.3,.03]],k*.018);polvo(d,s,0,.12,.5,500,3000)})];
 b.piedra=V(3,()=>hornea(.14,(d,s)=>{modos(d,s,[[rz(900,2400),.7,.012],[rz(300,500),.5,.02]])}));
 b.tac=[hornea(.05,(d,s)=>{modos(d,s,[[1850,.8,.006],[3700,.4,.004],[420,.5,.01]])})];b.elige=[hornea(.16,(d,s)=>{modos(d,s,[[210,1,.03],[840,.5,.03],[1680,.35,.05]]);polvo(d,s,0,.05,.4,1500,7000)})];
 b.pistola=[hornea(.75,(d,s)=>{for(let k=0;k<17;k++){const t=.02+k*.034;chapa(d,s,t,.5*(k<14?1:.5),900+k*9,5,.012);polvo(d,s,t,.012,.6,700,5000)}for(let i=0;i<d.length;i++){const t=i/s;d[i]+=.22*Math.sin(TAU*(310*t+150*t*t))*(t<.62?1:Math.exp(-(t-.62)*30))*(.6+.4*Math.sin(TAU*29*t))}})];
 b.bocina=V(3,()=>{const f=[392,440,349][Math.random()*3|0];return hornea(.75,(d,s,n)=>{for(let i=0;i<n;i++){const t=i/s,e=Math.min(1,t*60)*Math.min(1,(.75-t)*22),q=k=>Math.tanh(Math.sin(TAU*f*k*t)*2.6);d[i]=(q(1)+q(1.26)*.9)*e}})});
 // burro de arranque: el motor eléctrico se frena en cada compresión. Viejo y lento, moderno y corto, gasolero y pesado
 const burro=(dur,f,w,ro)=>hornea(dur,(d,s,n)=>{let p=0,c=0,a=0;for(let i=0;i<n;i++){const t=i/s,q=Math.min(1,t*9),h=w*(.75+.25*Math.min(1,t*2));c+=h/s;const u=.5+.5*Math.sin(TAU*c);p+=f*q*(1-.2*u)/s;const r=Math.random()*2-1;a+=(r-a)*.25;const e=Math.min(1,t*40)*Math.min(1,(dur-t)*14);d[i]=e*((Math.sin(TAU*p)*.5+Math.sin(TAU*p*2+.4)*.35+Math.sin(TAU*p*3.02)*.22)*(.55+.45*(1-u))+a*ro*(.3+.7*u*u))}modos(d,s,[[310,.8,.02],[120,.7,.04]])});
 b.arV=[burro(1.25,175,6.5,1.1)];b.arN=[burro(.62,260,11,.7)];b.arD=[burro(.95,135,8,1.5)];
 // bucles: goma que chilla, goma que raspa, chapa contra pared, viento, rodadura, lluvia, ciudad
 const lazo=(dur,f)=>{const sr=SR,n=dur*sr|0,x=n*.25|0,B=buf(n,sr),d=B.getChannelData(0),t=new Float32Array(n+x);f(t,sr,n+x);let m=0;for(let i=0;i<n;i++){d[i]=i<x?t[i]*Math.sqrt(i/x)+t[n+i]*Math.sqrt(1-i/x):t[i];m=Math.max(m,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]*=.9/m;return B};
 b.chilla=lazo(1.7,(d,s,n)=>{let p=0,v=0,a=1,r=0;for(let i=0;i<n;i++){if(i%64==0){r+=(Math.random()*2-1-r*.12)*.35;a+=(rz(.55,1.1)-a)*.05}v+=(r-v)*.01;const f=770*(1+v*.055);p+=f/s;const h=Math.random()*2-1;d[i]=a*(Math.sin(TAU*p)*.6+Math.sin(TAU*p*2.01+.6)*.42+Math.sin(TAU*p*3.02)*.26+Math.sin(TAU*p*4.7)*.1)*(.8+h*.22)}});
 const filtra=(d,s,L)=>{const x=Float32Array.from(d,()=>Math.random()*2-1);d.fill(0);for(const[f,q,g]of L)reson(x,s,f,q,g,d)};
 b.raspa=lazo(1.5,(d,s)=>filtra(d,s,[[520,1.1,1],[1150,1.5,.8],[2300,1.2,.35]]));
 b.pared=lazo(1.6,(d,s,n)=>{filtra(d,s,[[310,5,.8],[740,8,.9],[1480,10,.8],[2650,9,.55],[4200,7,.35]]);let a=1;for(let i=0;i<n;i++){if(i%180==0)a+=(rz(.25,1.3)-a)*.4;d[i]=Math.tanh(d[i]*a*1.8)}});
 b.viento=lazo(3,(d,s,n)=>{filtra(d,s,[[240,.6,1],[620,.7,.5],[1500,.8,.16]]);let a=1;for(let i=0;i<n;i++){if(i%900==0)a+=(rz(.7,1.2)-a)*.12;d[i]*=a}});
 b.rueda=lazo(1.8,(d,s)=>filtra(d,s,[[85,1,1],[190,1.4,.7],[480,1.2,.28],[1300,1,.1]]));
 b.aire=lazo(1.6,(d,s)=>filtra(d,s,[[95,1.4,.9],[1900,.7,.8],[5200,.8,.7]]));
 b.agua=lazo(2.6,(d,s,n)=>{filtra(d,s,[[1800,.5,.5],[5200,.5,1]]);for(let k=0;k<240;k++)modos(d,s,[[rz(1500,5200),rz(.05,.35),rz(.004,.012)]],rz(0,n/s-.05))});
 b.ciudad=lazo(5,(d,s,n)=>{filtra(d,s,[[60,.8,1],[130,1,.8],[340,.9,.2]]);for(let i=0;i<n;i++)d[i]*=.8+.2*Math.sin(TAU*i/n*3)});sonidosZona(b,lazo,filtra);
 // las grabaciones reemplazan o refuerzan a lo fabricado
 if(!window.__sinmue)for(const k of['arV','arN','arD','goma','chilla2'])if(mue(k).length)b[k]=mue(k).map(mueBuf);if(!window.__sinmue&&mue('chilla').length)b.chilla=mueBuf(mue('chilla')[0]);
 const pega=(k,m,g,to)=>{const M_=mue(m);if(window.__sinmue||!M_.length)return;b[k].forEach((B,i)=>{const d=B.getChannelData(0),S=M_[i%M_.length].d,v=to*(.92+.05*(i%4))*22050/SR;let p=0;for(let j=0;j<d.length;j++){const f=j*v,a=f|0;if(a>=S.length-1)break;d[j]=d[j]*.82+(S[a]+(S[a+1]-S[a])*(f-a))*g}for(let j=0;j<d.length;j++)p=Math.max(p,Math.abs(d[j]));if(p>.95)for(let j=0;j<d.length;j++)d[j]*=.95/p})};
 pega('n1','k_l',.25,1);pega('n2','k_m',.42,.86);pega('n3','k_m',.5,.68);pega('n4','k_h',.6,.6)}
// eco de calle angosta: rebotes cortos en los frentes y cola suave. En el bajonivel, una cueva.
function eco(dur,co,n){const sr=AC.sampleRate,L=dur*sr|0,B=AC.createBuffer(2,L,sr);for(let c=0;c<2;c++){const d=B.getChannelData(c);let a=0;for(let i=0;i<L;i++){const t=i/L;a+=((Math.random()*2-1)-a)*lerp(.55,.12,t);d[i]=a*(1-t)**co*.35}for(let k=0;k<n;k++){const i=(.018+k*.019+Math.random()*.012)*sr|0;for(let j=0;j<70&&i+j<L;j++)d[i+j]+=(Math.random()*2-1)*.9/(1+k*.7)*(1-j/70)}}const v=AC.createConvolver();v.buffer=B;return v}

function audio(){if(AC){if(AC.state=='suspended')AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const G=v=>{const g=AC.createGain();g.gain.value=v;return g},m=au.m=G(.54*save.son),lim=AC.createDynamicsCompressor();lim.threshold.value=-9;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.16;m.connect(lim);lim.connect(AC.destination);
 au.mu=G(save.mus*save.son);au.pat=G(1);au.mu.connect(au.pat);au.pat.connect(AC.destination);
 /* un volumen por familia: gomas y choques (dir), motores, ciudad y menú; las e… son lo que va al eco */au.dir=G(1);au.dir.connect(m);au.vM=G(1);au.vM.connect(m);au.vC=G(1);au.vC.connect(m);au.vN=G(1);au.vN.connect(m);au.ec=G(.22);au.eM=G(1);au.eM.connect(au.ec);au.eE=G(1);au.eE.connect(au.ec);au.eN=G(1);au.eN.connect(au.ec);au.e1=eco(.95,2.6,6);au.e2=eco(2.2,1.7,11);au.e2g=G(0);au.ec.connect(au.e1);au.e1.connect(m);au.ec.connect(au.e2g);au.e2g.connect(au.e2);au.e2.connect(m);
 // escape del jugador: saturación, cuerpo y presencia
 au.mot=G(0);const ws=AC.createWaveShaper(),cu=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cu[i]=Math.tanh(x*1.9)*.82}ws.curve=cu;au.lp=AC.createBiquadFilter();au.lp.type='lowpass';au.lp.frequency.value=9000;au.lp.Q.value=.4;const ba=AC.createBiquadFilter();ba.type='lowshelf';ba.frequency.value=140;ba.gain.value=5;au.mot.connect(ws);ws.connect(ba);ba.connect(au.lp);au.lp.connect(au.vM);const em=G(.5);au.lp.connect(em);em.connect(au.eM);
 au.nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);{const d=au.nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(!SON.b.leve)preparar_sonidos();const L=(k,rate=1,sal=au.dir)=>{const s=AC.createBufferSource(),g=G(0),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=16000;s.buffer=SON.b[k];s.loop=true;s.playbackRate.value=rate;s.connect(f);f.connect(g);g.connect(sal);s.start(0,Math.random());return{g:g.gain,r:s.playbackRate,f:f.frequency,n:g}};
 au.L={ch:L('chilla'),ch2:L('chilla',.81),ra:L('raspa'),pa:L('pared'),vi:L('viento'),ru:L('rueda'),ni:L('aire'),ag:L('agua'),ci:L('ciudad',1,au.vC),mu:L('murmullo',1,au.vC),gr:L('grillos',1,au.vC),pu:L('aire',1.5)};au.L.pa.n.connect(au.eE);au.L.ch.n.connect(au.eE);
 au.tuo=AC.createOscillator();au.tuo.type='triangle';au.tu=G(0);au.tuo.connect(au.tu);au.tu.connect(au.vM);au.tuo.start();au.next=AC.currentTime+.1;au.step=0;SON.listo=true;volAplica()}
// dispara un sonido preparado: volumen, tono, costado, eco
function suena(k,vol=1,tono_=1,pan=0,ecoN=.35){if(!AC||!SON.listo)return;const L=SON.b[k];if(!L)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L[Math.random()*L.length|0];s.playbackRate.value=tono_*rz(.95,1.06);g.gain.value=vol;s.connect(g);let o=g;if(pan&&AC.createStereoPanner){o=AC.createStereoPanner();o.pan.value=clamp(pan,-1,1);g.connect(o)}const me=k=='elige'||k=='tac';o.connect(me?au.vN:k=='cambio'?au.vM:au.dir);if(ecoN){const e=AC.createGain();e.gain.value=ecoN;o.connect(e);e.connect(me?au.eN:au.eE)}s.start()}
const lado=(x,z)=>{const dx=x-pl.x,dz=z-pl.z,d=Math.hypot(dx,dz)||1;return clamp(-(dx*Math.cos(pl.h)-dz*Math.sin(pl.h))/d,-1,1)*Math.min(1,d/4)};
function nota(t,dur,type,fr,vol,to,dst){if(!AC)return;const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);g.connect(dst||au.vN);if(type=='n'){const s=AC.createBufferSource(),b=AC.createBiquadFilter();s.buffer=au.nb;b.type='highpass';b.frequency.value=fr;s.connect(b);b.connect(g);s.start(t,Math.random()*.5);s.stop(t+dur)}else{const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);o.connect(g);o.start(t);o.stop(t+dur)}}
// avisos del juego: dos armónicos y un golpecito, en vez del pitido
const tono=(f,d)=>{if(!AC)return;const t=AC.currentTime;nota(t,d+.06,'triangle',f,.16);nota(t,d*.6+.03,'sine',f*2,.07);nota(t,.02,'n',3000,.05)};
// cambio de marcha: golpe de caja y contraexplosión
const cajaT=()=>au.vz&&au.vz.m.M.cj||1,soplo=(k=0,v=1)=>{suena('cambio',.85*v,cajaT(),0,.3);if(pl.rev>.7)suena('explo',.22+.13*k,rz(.9,1.15),0,.6)};
let golT=-9;const golpe=(h,q,pan=0)=>{impacto(h);if(h>6&&(mode=='race'||mode=='free'&&DA.on)&&reloj-golT>.6){golT=reloj;pl.gol=(pl.gol||0)+1}if(!AC)return;// el escalón lo da la velocidad del golpe; adentro de cada escalón también cambian el volumen y el tono
 const N=h<4?0:h<8?1:h<14?2:h<22?3:4,u=clamp((h-[1.5,4,8,14,22][N])/[2.5,4,6,8,16][N],0,1),vol=[.28,.45,.68,.88,1][N]+[.17,.2,.18,.12,.1][N]*u,to=[1.12,1.08,1.04,1,.95][N]-.1*u;if(q=='arbol'&&N>0)suena('arbol',vol,to,pan,.4);suena('n'+N,q=='arbol'?vol*.55:vol,q=='auto'?to*.94:to,pan,[.12,.2,.35,.5,.65][N])
 // el golpe tapa la música un instante
 if(h>8){const t=AC.currentTime,g=au.pat.gain;g.cancelScheduledValues(t);g.setTargetAtTime(clamp(1-h*.03,.25,.8),t,.01);g.setTargetAtTime(1,t+.16,.35)}};
function vozJugador(){const t=tipoMotor(pl.car.k??save.k,pl.car.tu||{});if(au.vz&&(au.vz.t==t||!pedirMotor(t)))return au.vz;if(au.vz)au.vz.fin();return au.vz=voz(t,0,au.mot)}
function sonar(){if(!AC||!SON.listo)return;colaMotor();const t=AC.currentTime,fin=mode=='end'&&!$('end').hidden,on=(mode=='race'||mode=='free'||mode=='count'||mode=='end'&&!fin)&&!pausa,v=Math.abs(pl.v||0),L=au.L,V=vozJugador(),drag=ev.t=='picada',S=(g,x,k=.05)=>g.setTargetAtTime(on?x:0,t,k),gas=mode=='end'?0:mode=='count'?(inp.g||0):(touch&&!inp.b&&!drag?1:inp.g||0),tu=pl.car.tu||{};
 // vueltas: en la largada el motor sube y baja con el pie
 if(mode=='count'&&!drag)SON.rv=lerp(SON.rv||.06,gas?.93+.05*Math.sin(t*34):.06,gas?.14:.06);const rev=mode=='count'?(drag?pl.rpm:SON.rv):pl.rev;let car=clamp(gas*(pl.corteM>0||pl.corte>0?.05:1)+(pl.nitOn?.3:0),0,1);SON.ca=lerp(SON.ca||0,car,.35);
 // corte: al tope de vueltas el encendido salta
 const tope=rev>.985&&gas&&(drag||pl.mar==6||mode=='count')&&Math.sin(t*TAU*13)>0?.25:1;girar(V,rev,SON.ca,t);V.g.gain.setTargetAtTime(OIR?0:1,t,.05);if(!OIR)S(au.mot.gain,(.5+.34*SON.ca+.12*rev)*tope*(tu.es?1+.06*niv5(tu.es):1),.022);au.lp.frequency.setTargetAtTime((modoCam==2?2600:9500)+rev*2500,t,.08);
 // levantar el pie arriba de vueltas: petardea
 if(on&&SON.ga&&!gas&&rev>.62)SON.pe=.5+.2*Math.min(3,niv5(tu.es));SON.ga=gas;if((SON.pe=(SON.pe||0)-.016)>0&&Math.random()<.1&&on){suena('explo',rz(.08,.26),rz(.9,1.4),0,.5);if(Math.random()<.5)pl.fuego=.07}
 // gomas
 const sl=pl.aire?0:Math.abs(pl.sl||0),pat=pl.pat&&v<12?1:0,fk=pl.frf||0,fr=fk,seco=clima==1?.35:1,q=clamp((sl-2.6)/7,0,1)*clamp(v/10,0,1);S(L.ch.g,(q*.34+pat*.2+fk*fk*.3)*seco,.06);S(L.ch2.g,(clamp((sl-6)/8,0,1)*.26+pat*.16+Math.max(0,fk-.6)*.4)*seco,.07);L.ch.r.setTargetAtTime(.84+q*.14+v*.0022,t,.1);L.ch2.r.setTargetAtTime(.7+q*.1+v*.002,t,.1);S(L.ra.g,clamp(q*.3+fr*.3+pat*.2,0,.42),.05);L.ra.r.setTargetAtTime(.75+v*.008,t,.1);
 S(L.vi.g,clamp((v-12)/62,0,1)**1.5*.62,.12);L.vi.r.setTargetAtTime(.7+v*.011,t,.2);const as=(pl.agr??1)<.95;S(L.ru.g,pl.aire?0:clamp(v/40,0,1)*(as?.62:.26),.07);L.ru.r.setTargetAtTime(.55+v*.016,t,.12);S(L.ni.g,pl.nitOn?.42:0,.05);L.ni.r.setTargetAtTime(.9+rev*.35,t,.1);S(L.pu.g,SEN.pu>0?.3:0,.03);
 // roce contra una pared o contra otro auto
 pl.roT=Math.max(0,(pl.roT||0)-.016);S(L.pa.g,pl.roT>0?clamp(v/26,.1,1)*.5:0,.03);L.pa.r.setTargetAtTime(.62+v*.012,t,.06);
 L.ag.g.setTargetAtTime(clima==1&&mode!='menu'&&!pausa?.2:0,t,.3);sonarZona(t,on);au.e2g.gain.setTargetAtTime(pl.tun?1.6:0,t,.1);au.ec.gain.setTargetAtTime(pl.tun?.5:.24,t,.1);
 // turbo
 const mo=V.m.M.o||{},ck=mo.a=='k';/* el turbo silba según la presión y el compresor gime con las vueltas */if(!OIR)S(au.tu.gain,ck?.03*rev*(.4+.6*SON.ca):mo.tu?Math.max(0,SEN.car*rev-.35)*[0,.022,.042,.062][mo.tu]*(V.m.M.sil||1):0,.07);if(!OIR)au.tuo.frequency.setTargetAtTime(ck?900+rev*3600:[0,3200,2700,2100][mo.tu||0]*(V.m.M.tf||1)+rev*4800*(V.m.M.tf||1)*SEN.car,t,ck?.03:.1);
 rivalesSuenan(t,on);
 if(RADIO.lp){const z=pausa||fin;RADIO.lp.frequency.setTargetAtTime(z?650:19000,t,.12);RADIO.ga.gain.setTargetAtTime(mode=='menu'?.5:z?.42:.6,t,.15)}}
// los dos autos más cercanos también rugen, cada uno de su lado y con el tono corrido al pasar
function rivalesSuenan(t,on){const L=on?[...ai.filter(a=>!a.fuera),...tran.filter(o=>o.x<9e4)].map(a=>[Math.hypot(a.x-pl.x,a.z-pl.z),a]).filter(q=>q[0]<62).sort((a,b)=>a[0]-b[0]):[];while(SON.riv.length<2){const p=AC.createStereoPanner?AC.createStereoPanner():AC.createGain(),g=AC.createGain();g.gain.value=0;p.connect(g);g.connect(au.vM);const e=AC.createGain();e.gain.value=.5;g.connect(e);e.connect(au.eM);SON.riv.push({p,g,v:null})}
 SON.riv.forEach((R,i)=>{const q=L[i];if(!q){R.g.gain.setTargetAtTime(0,t,.12);return}const a=q[1],riv=a.car&&a.car.C?a.car:null,ti=riv?tipoMotor(CARS.findIndex(c=>c.n==a.car.C.n),a.car.tu):a.m.tipo=='bondi'||a.m.tipo=='camion'?'bondi':a.m.tipo=='chata'||a.m.tipo=='furgon'?'pesado':'chico';if((!R.v||R.v.t!=ti)&&pedirMotor(ti)){if(R.v)R.v.fin();R.v=voz(ti,0,R.p);R.v.g.gain.value=1}if(!R.v||R.v.t!=ti){R.g.gain.setTargetAtTime(0,t,.08);return}const ux=(a.x-pl.x)/(q[0]||1),uz=(a.z-pl.z)/(q[0]||1),vx=riv?a.vx||0:Math.sin(a.h)*a.v,vz=riv?a.vz||0:Math.cos(a.h)*a.v,vr=(vx-pl.vx)*ux+(vz-pl.vz)*uz,av=Math.abs(a.v||0),rv=riv?.3+.62*((av/11)%1)*clamp(av/12,0,1):.12+.3*((av/7)%1);R.r=lerp(R.r??rv,rv,.12);girar(R.v,R.r,a.ax>-1?.85:.15,t,clamp(330/(330+vr*1.7),.72,1.4));if(R.p.pan)R.p.pan.setTargetAtTime(lado(a.x,a.z)*.8,t,.06);R.g.gain.setTargetAtTime((riv?.5:.26)*Math.pow(1-q[0]/64,2.1),t,.06)})}

/* ---------- ESCUCHAR EN EL TALLER ----------
   Arranca, regula, dos aceleradas y una tirada hasta el corte, con el motor y el escape que se están mirando. */
let OIR=null;
function oirMotor(k,tu){audio();if(!AC||!SON.listo)return;oirFin();const t=tipoMotor(k,tu),V=voz(t,0,au.mot),K=SONK.get(t),o=K.o,da={arV:1.15,arN:.52,arD:.85}[K.ar]||0,t0=AC.currentTime+da,P=[[0,.02],[.7,.02],[.95,.5],[1.35,.06],[1.6,.66],[2.05,.08],[2.4,.1],[4,1],[4.35,1],[5,.12],[5.6,.03]];if(da)suena(K.ar,.5,rz(.97,1.03)/rz(.95,1.06),0,.2);OIR={V,id:setInterval(()=>{const x=AC.currentTime-t0;if(x<0&&mode=='menu')return;if(x>5.6||mode!='menu'){oirFin();return}let i=0;while(i<P.length-2&&P[i+1][0]<x)i++;const u=clamp((x-P[i][0])/(P[i+1][0]-P[i][0]),0,1),r=lerp(P[i][1],P[i+1][1],u),sube=P[i+1][1]>P[i][1]||r>.97;OIR.c=lerp(OIR.c||0,sube?1:0,.3);const co=r>.985&&Math.sin(x*80)>0?.3:1,n=AC.currentTime;girar(V,r,OIR.c,n);V.g.gain.setTargetAtTime(1,n,.03);au.mot.gain.setTargetAtTime((.42+.3*OIR.c)*co*Math.min(1,(5.6-x)*3),n,.02);if(o.tu||o.a=='k'){au.tu.gain.setTargetAtTime(Math.max(0,OIR.c*r-.3)*[.03,.022,.042,.062][o.tu]*(K.sil||1),n,.06);au.tuo.frequency.setTargetAtTime(o.a=='k'?900+r*3600:2600+r*4800,n,.05)}if(sube)OIR.s=1;else if(OIR.s){OIR.s=0;if(o.tu>1&&r>.5)suena('valv',.4,1,0,.3);if(r>.5)suena('explo',.18,1.1,0,.5)}$('oir').classList.add('ya')},25)}}
function oirFin(){if(!OIR)return;clearInterval(OIR.id);OIR.V.fin();OIR=null;if(AC){const n=AC.currentTime;au.mot.gain.setTargetAtTime(0,n,.05);au.tu.gain.setTargetAtTime(0,n,.05)}$('oir').classList.remove('ya')}
