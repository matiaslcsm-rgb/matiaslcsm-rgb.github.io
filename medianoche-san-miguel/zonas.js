/* SMU · el carácter de cada zona. Cada calle es de un ambiente: c centro, r ruta 8 (Illia y alrededores), v costado de las vías, b barrio.
   Se marca en ciudad.js (w.amb). De ahí salen la mezcla del tránsito, cuánta gente hay, cuántos locales siguen abiertos y lo que se escucha de fondo. */
// de cada diez vehículos, cuántos de cada tipo
const PESO={c:{bondi:2.6,taxi:2.4,auto:3.6,chata:.5,furgon:.9,camion:0},r:{bondi:1.3,taxi:.4,auto:2.3,chata:1.8,furgon:1.2,camion:3},v:{bondi:.9,taxi:.9,auto:5,chata:1.5,furgon:1.3,camion:.4},b:{bondi:.5,taxi:.4,auto:6.2,chata:2.1,furgon:.8,camion:0}};
function tipoEn(a){const P=PESO[a]||PESO.b;let r=Math.random()*Object.values(P).reduce((s,v)=>s+v,0);for(const k in P)if((r-=P[k])<0)return k;return'auto'}
// en manejo libre los vehículos ya están hechos: cada uno sale donde le corresponde
const vaPor=(t,w)=>Math.random()<Math.min(1,(PESO[w.amb]||PESO.b)[t.m.tipo]/2.2)&&!(t.m.tipo=='camion'&&!w.av);
const ambEn=(x,z)=>{const s=cerca(x,z,soloVias).s;return s&&s.w&&s.w.amb||'b'};
// cuánta gente camina (0 a 1)
const GENTE={c:[.66,.44],r:[.16,.03],v:[.2,.06],b:[.2,.035]};
const gentePor=w=>GENTE[w.amb][w.av?0:1];

/* ---------- CAMIONES ----------
   Cabina frontal y tres cajas: térmica, volcadora con arena y baranda con lona. Sin marcas. */
TT.camion={l:9.6,w:2.5};const CAMC=[[.62,.63,.62],[.34,.05,.04],[.07,.14,.3],[.5,.36,.06]],CAMG={};
function camion(ci){const t=ci%3,cc=CAMC[ci%4],key=t+'_'+ci%4;if(CAMG[key])return CAMG[key];const B=new Geo,X=new Geo,N1=new Geo,w=2.44,h=w/2,neg=[.025,.027,.03],vid=[.05,.065,.075];
 const dos=(G,a,b,c,d,k,k2)=>{G.quad(a,b,c,d,null,k,k2);G.quad(b,a,d,c,null,k,k2)},P=[[4.76,.5],[4.8,1.42],[4.56,2.5],[4.3,2.76],[2.95,2.84],[2.75,2.7],[2.72,.5]];
 // cabina
 for(let i=1;i<P.length;i++){const[a,b]=[P[i-1],P[i]];dos(B,[-h,a[1],a[0]],[h,a[1],a[0]],[h,b[1],b[0]],[-h,b[1],b[0]],cc)}for(const s of[-1,1]){const C=[3.7,1.5];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];dos(B,[h*s,C[1],C[0]],[h*s,a[1],a[0]],[h*s,b[1],b[0]],[h*s,C[1],C[0]],cc.map(v=>v*.9))}
  dos(X,[h*s*1.006,1.55,4.42],[h*s*1.006,1.55,3.1],[h*s*1.006,2.42,3.1],[h*s*1.006,2.42,4.28],vid);X.box(s*(h+.17),4.66,1.62,.14,.78,.1,0,neg);X.box(s*(h+.06),4.6,2.3,.26,.05,.05,0,neg)}
 dos(X,[-h*.93,1.5,4.815],[h*.93,1.5,4.815],[h*.93,2.46,4.6],[-h*.93,2.46,4.6],vid,[.1,.125,.14]);dos(X,[-h*.72,.86,4.815],[h*.72,.86,4.815],[h*.72,1.3,4.83],[-h*.72,1.3,4.83],[.06,.062,.065]);for(let i=0;i<4;i++)dos(X,[-h*.7,.92+i*.1,4.84],[h*.7,.92+i*.1,4.84],[h*.7,.95+i*.1,4.84],[-h*.7,.95+i*.1,4.84],[.3,.31,.32]);X.box(0,4.74,.38,w,.34,.22,0,[.09,.095,.1]);X.box(0,0,.72,.9,.22,9,0,neg);
 // caja
 const z0=-4.72,z1=2.5,Y=1.12;if(t==0){const c=[.6,.61,.6];B.box(0,(z0+z1)/2,Y,2.46,2.5,z1-z0,0,c,[.45,.45,.44]);const g=[[.55,.08,.06],[.08,.2,.42],[.1,.34,.18],[.5,.3,.05]][ci%4];for(const s of[-1,1]){dos(B,[s*1.236,1.5,z0+.1],[s*1.236,1.5,z1-.1],[s*1.236,1.95,z1-.1],[s*1.236,1.95,z0+.1],g);for(let i=1;i<7;i++)X.box(s*1.24,z0+i*(z1-z0)/7,Y,.03,2.5,.04,0,[.4,.4,.4])}B.box(0,z1+.28,2.7,1.5,.85,.5,0,[.5,.51,.5]);X.box(0,z0-.01,Y+.1,.05,2.3,.05,0,[.2,.2,.2]);for(const s of[-.5,.5])X.box(s,z0-.03,Y+.1,.05,2.3,.05,0,[.3,.3,.3])}
 else if(t==1){const c=CAMC[(ci+1)%4].map(v=>v*.8),a=1.02,b=1.24;for(const s of[-1,1]){dos(B,[s*a,Y,z0+.3],[s*a,Y,z1-.2],[s*b,2.35,z1],[s*b,2.35,z0],c,c.map(v=>v*1.15));for(let i=0;i<6;i++)X.box(s*1.2,z0+.7+i*1.2,Y+.05,.1,1.2,.12,0,c.map(v=>v*.7))}for(const[z,q]of[[z0,z0+.3],[z1,z1-.2]])dos(B,[-a,Y,q],[a,Y,q],[b,2.35,z],[-b,2.35,z],c);
  for(let i=0;i<9;i++)for(let j=0;j<4;j++){const V=(i,j)=>{const u=i/9,v=j/4;return[lerp(-1.18,1.18,v),2.2+.5*Math.sin(Math.PI*v)*Math.sin(Math.PI*clamp(u*.94+.03,0,1))+.06*hash(i,j+ci),lerp(z0+.08,z1-.08,u)]},k=.8+.3*hash(i*3+j,7);B.flat(V(i,j),V(i,j+1),V(i+1,j+1),V(i+1,j),null,[.46*k,.38*k,.24*k])}}
 else{const c=[.3,.19,.1],lo=[[.09,.2,.14],[.1,.16,.3],[.34,.26,.08]][ci%3];for(const s of[-1,1])for(let i=0;i<4;i++)X.box(s*1.2,(z0+z1)/2,Y+.04+i*.3,.06,.22,z1-z0,0,i%2?c:c.map(v=>v*.8));for(const z of[z0,z1])for(let i=0;i<4;i++)X.box(0,z,Y+.04+i*.3,2.4,.22,.06,0,c);X.box(0,(z0+z1)/2,Y-.08,2.4,.1,z1-z0,0,c);const A=[[-1.24,2.15],[-1.18,2.75],[-.75,3.12],[0,3.25],[.75,3.12],[1.18,2.75],[1.24,2.15]];for(let i=1;i<A.length;i++)for(let k=0;k<5;k++){const za=lerp(z0-.04,z1+.04,k/5),zb=lerp(z0-.04,z1+.04,(k+1)/5),e=k%2?.04:0;dos(B,[A[i-1][0],A[i-1][1]-e,za],[A[i][0],A[i][1]-e,za],[A[i][0],A[i][1]-.04+e,zb],[A[i-1][0],A[i-1][1]-.04+e,zb],lo.map(v=>v*(k%2?1:1.15)))}for(const z of[z0-.04,z1+.04])for(let i=1;i<A.length;i++)dos(B,[0,2.15,z],[A[i-1][0],A[i-1][1],z],[A[i][0],A[i][1],z],[0,2.15,z],lo)}
 // guardabarros, paragolpes trasero y ruedas: una adelante y dos juntas atrás
 X.box(0,z0+.02,.55,2.3,.14,.1,0,[.5,.5,.48]);const K=14;for(const z of[3.75,-2.1,-3.3])for(const s of[-1,1]){const x=s*(h+(z>0?.03:-.02)),V=(i,r,q)=>[q,.5+Math.cos(i/K*TAU)*r,z+Math.sin(i/K*TAU)*r];for(let i=0;i<K;i++){dos(X,[x,.5,z],V(i,.5,x),V(i+1,.5,x),[x,.5,z],[.022,.022,.025]);dos(X,V(i,.5,x),V(i+1,.5,x),V(i+1,.5,x-s*.5),V(i,.5,x-s*.5),[.03,.03,.032]);const q=x+s*.015;dos(X,[q,.5,z],V(i,.27,q),V(i+1,.27,q),[q,.5,z],i%2?[.42,.43,.44]:[.3,.31,.32])}if(z<0)X.box(s*(h-.25),z,1.02,.5,.05,1.15,0,neg)}
 // luces y bandas reflectivas
 for(const s of[-1,1]){N1.quad([s*.92+.2,.7,4.87],[s*.92-.2,.7,4.87],[s*.92-.2,.86,4.87],[s*.92+.2,.86,4.87],null,[1,.97,.85]);N1.quad([s*.98-.16,.78,z0-.06],[s*.98+.16,.78,z0-.06],[s*.98+.16,1,z0-.06],[s*.98-.16,1,z0-.06],null,[1,.08,.05]);dos(N1,[s*1.0-.07,2.86,4.2],[s*1.0+.07,2.86,4.2],[s*1.0+.07,2.94,4.2],[s*1.0-.07,2.94,4.2],[1,.6,.1]);for(let i=0;i<8;i++){const a=z0+.15+i*.88,x=s*1.262;dos(N1,[x,1.16,a],[x,1.16,a+.44],[x,1.25,a+.44],[x,1.25,a],i%2?[.75,.74,.7]:[.7,.07,.05])}}
 for(let i=0;i<6;i++){const a=-1.2+i*.4;dos(N1,[a,1.16,z0-.07],[a+.4,1.16,z0-.07],[a+.4,1.25,z0-.07],[a,1.25,z0-.07],i%2?[.75,.74,.7]:[.7,.07,.05])}dos(N1,[-.22,.58,z0-.08],[.22,.58,z0-.08],[.22,.7,z0-.08],[-.22,.7,z0-.08],[.75,.75,.7]);
 return CAMG[key]=[B,X,N1].map((G,i)=>{const g=G.mesh(MAT.liso).geometry;g.deleteAttribute('hy');if(!i)g.computeVertexNormals();g.userData.fija=1;return g})}

/* ---------- LO QUE SE ESCUCHA ----------
   Murmullo de gente en el centro, grillos y perros en los barrios, camiones que pasan lejos en la ruta y el tren a lo lejos cerca de las vías. */
function sonidosZona(b,lazo,filtra){
 b.murmullo=lazo(5,(d,s,n)=>{const t=new Float32Array(n);for(let v=0;v<7;v++){filtra(t,s,[[rz(180,320),3,1],[rz(480,900),3.5,.8],[rz(1200,2100),4,.28]]);let a=0,o=0,k=0;for(let i=0;i<n;i++){if(--k<0){k=s*rz(.07,.24)|0;o=Math.random()<.34?0:rz(.35,1)}a+=(o-a)*.0016;d[i]+=t[i]*a}}});
 b.grillos=lazo(4,(d,s,n)=>{for(const[f,p,g,h]of[[4250,.58,.5,0],[4630,.71,.34,.2],[3980,.93,.24,.45]])for(let i=0;i<n;i++){const t=i/s+h,u=t%p,e=u<.3?Math.max(0,Math.sin(TAU*u*26))*Math.sin(Math.PI*u/.3):0;d[i]+=Math.sin(TAU*f*t)*e*g}});
 const ladrido=(d,s,at,f,g)=>{const n=s*.17|0,i0=at*s|0,x=new Float32Array(n);let p=0;for(let i=0;i<n;i++){const u=i/n;p+=f*(1.25-.75*u+.3*Math.sin(Math.PI*u))/s;x[i]=((p%1)*2-1+(Math.random()-.5)*.7)*Math.sin(Math.PI*Math.min(1,u*1.05))**.7}const y=new Float32Array(n);reson(x,s,f*2.6,2.2,1,y);reson(x,s,f*5,2.6,.6,y);for(let i=0;i<n&&i0+i<d.length;i++)d[i0+i]+=y[i]*g};
 b.perro=[[310,3],[430,2],[240,2],[520,4]].map(([f,k])=>hornea(k*.34+.3,(d,s)=>{let t=.01;for(let i=0;i<k;i++){ladrido(d,s,t,f*rz(.94,1.06),rz(.7,1));t+=rz(.24,.42)}}));
 b.camion=[0,1].map(()=>hornea(4.2,(d,s,n)=>{const x=new Float32Array(n);filtra(x,s,[[70,1.5,1],[140,2,.8],[320,1.2,.4],[900,.8,.12]]);for(let i=0;i<n;i++){const u=i/n;d[i]=x[i]*Math.sin(Math.PI*u)**2*(.75+.25*Math.sin(TAU*i/s*27))}}));
 b.frenoaire=[hornea(.9,(d,s)=>{polvo(d,s,.01,.8,1,1400,7000,2.4)})];
 b.trenlejos=[hornea(3.4,(d,s,n)=>{for(const[f,g]of[[311,1],[370,.8],[466,.55]])for(let i=0;i<n;i++){const t=i/s,e=t<1.9?Math.min(1,t*6)*Math.min(1,(1.9-t)*5):t>2.15?Math.min(1,(t-2.15)*6)*Math.min(1,(3.35-t)*4):0;d[i]+=(Math.sin(TAU*f*t)+.4*Math.sin(TAU*f*2*t))*g*e}})]}
// un sonido suelto de la calle: va por el volumen de ciudad y suena lejos
function suelto(k,vol,lp,pan,to=1){const L=SON.b[k];if(!L)return;const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=L[Math.random()*L.length|0];s.playbackRate.value=to;f.type='lowpass';f.frequency.value=lp;g.gain.value=vol;s.connect(f);f.connect(g);let o=g;if(AC.createStereoPanner){o=AC.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(au.vC);const e=AC.createGain();e.gain.value=.5;o.connect(e);e.connect(au.eE);s.start()}
const AMBI={a:'b',t:0,p:4,k:{c:0,r:0,v:0,b:0}};
function sonarZona(t,on){const Q=AMBI,L=au.L;if((Q.t-=.016)<0){Q.t=.5;Q.a=pl.tun?'-':ambEn(pl.x,pl.z)}for(const k in Q.k)Q.k[k]=lerp(Q.k[k],Q.a==k?1:0,.02);
 const v=Math.abs(pl.v||0),q=on?1-.55*clamp(v/45,0,1):0,ll=clima==1?.25:1,K=Q.k;L.ci.g.setTargetAtTime(on?.05+.11*K.c+.1*K.r+.03*K.v:0,t,.4);L.mu.g.setTargetAtTime(.17*K.c*q*ll,t,.4);L.gr.g.setTargetAtTime((.05*K.b+.035*K.v+.02*K.r)*q*(clima==1?0:1),t,.5);
 if(!on||(Q.p-=.016)>0)return;Q.p=rz(5,13);const p=rz(-.85,.85),a=Q.a;if(a=='b'||a=='v'&&Math.random()<.5)suelto('perro',rz(.1,.24),rz(1100,3200),p,rz(.92,1.08));else if(a=='r')Math.random()<.75?suelto('camion',rz(.16,.3),900,p,rz(.85,1.1)):suelto('frenoaire',.1,3500,p);else if(a=='v'&&!(typeof TREN!='undefined'&&TREN.on)){suelto('trenlejos',.07,1100,p,rz(.97,1.02));Q.p+=14}}
