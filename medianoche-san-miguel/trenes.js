/* SMU (San Miguel Underground) · correr por las vías: el tren que viene de frente, la bocina y la campana del paso a nivel. */
const VIA_=W.filter(w=>w.via),TREN={on:false,c:[],s:0,v:21,off:2.2,n:4,lc:20.6,boc:0,cam:0,tq:0,a:0,b:0};
// formación del San Martín, inventada en los detalles: locomotora con franja y coches plateados con guarda celeste
{const L=new Geo,C=new Geo,m3=(c,k)=>c.map(v=>v*k),w=1.42,PLA=[.5,.53,.56],CEL=[.1,.42,.62],AMA=[.85,.62,.08],NEG=[.05,.05,.055];
 const caj=(G,x,z,y,a,h,l,c,c2)=>G.box(x,z,y,a,h,l,0,c,c2),lado=(G,z0,z1,y0,y1,o,c,c2)=>{for(const m of[-1,1])G.quad([m*(w+o),y0,z0],[m*(w+o),y0,z1],[m*(w+o),y1,z1],[m*(w+o),y1,z0],null,c,c2||c)};
 // locomotora: la trompa mira a +z
 caj(L,0,0,.55,2.7,.55,19.6,NEG);caj(L,0,-1.6,1.1,2.84,2.75,15.2,m3(PLA,.75),m3(PLA,.95));caj(L,0,7.4,1.1,2.84,2.95,3.2,m3(CEL,.8),m3(CEL,1.05));lado(L,-9.2,9,1.6,2.05,.015,CEL);lado(L,-9.2,5.8,1.2,1.45,.015,AMA);
 for(let i=0;i<9;i++)lado(L,-8.4+i*1.5,-7.4+i*1.5,2.35,3.4,.02,m3(NEG,1.6));
 L.quad([-w,1.1,9.02],[w,1.1,9.02],[w,2.5,9.4],[-w,2.5,9.4],null,m3(AMA,.9),AMA);L.quad([-w,2.5,9.4],[w,2.5,9.4],[w*.92,4,8.4],[-w*.92,4,8.4],null,CEL,m3(CEL,1.2));for(const m of[-1,1])L.quad([m*.15,2.75,9.33],[m*1.2,2.75,9.33],[m*1.1,3.6,8.78],[m*.15,3.6,8.78],null,[.1,.13,.16],[.2,.25,.3]);
 for(let i=0;i<6;i++)for(const m of[-1,1])L.quad([m*(.1+i*.22),1.15,9.1],[m*(.24+i*.22),1.15,9.1],[m*(.44+i*.22),1.75,9.24],[m*(.3+i*.22),1.75,9.24],null,NEG);
 for(const m of[-1,1]){caj(L,m*.95,9.36,1.95,.34,.26,.1,[2,1.9,1.6]);}caj(L,0,8.9,3.75,.5,.3,.35,[2,1.95,1.7]);
 for(const z of[-6.5,6.2])for(const d of[-1.5,0,1.5])for(const m of[-1,1])caj(L,m*.78,z+d,0,.14,.95,.95,[.09,.085,.08]);
 // coche de pasajeros
 caj(C,0,0,.55,2.6,.5,19.8,NEG);caj(C,0,0,1.05,2.8,2.75,20,m3(PLA,.8),PLA);caj(C,0,0,3.8,2.3,.22,19.6,m3(PLA,.5));lado(C,-10,10,1.75,2.02,.02,CEL);for(let i=0;i<11;i++){const z=-9.2+i*1.72;if(i==2||i==8)lado(C,z,z+1.35,1.12,3.35,.025,m3(PLA,.55),m3(PLA,.7));else lado(C,z,z+1.3,2.2,3.25,.025,[1.15,1.05,.8],[.95,.88,.68])}
 for(const z of[-7,7])for(const d of[-1.1,1.1])for(const m of[-1,1])caj(C,m*.78,z+d,0,.14,.85,.85,[.09,.085,.08]);
 const mt=[L,C].map(G=>{const m=G.mesh(MAT.liso);m.geometry.deleteAttribute('hy');return m.geometry});
 TREN.g=new T.Group;for(let k=0;k<TREN.n;k++){const m=new T.Mesh(mt[k?1:0],MAT.liso);m.rotation.order='YXZ';m.frustumCulled=false;TREN.g.add(m);TREN.c.push(m)}
 TREN.luz=puntos([{x:0,y:3.9,z:9.1,c:'#fff4d2',s:9},{x:-.95,y:2.1,z:9.5,c:'#fff0c4',s:5},{x:.95,y:2.1,z:9.5,c:'#fff0c4',s:5}],GL);TREN.luz.geometry.deleteAttribute('hy');TREN.luz.renderOrder=6;TREN.luz.frustumCulled=false;TREN.c[0].add(TREN.luz);TREN.g.visible=false;sc.add(TREN.g)}
// a los costados de la vía: alambrado con postes y faroles bajos
{const G=new Geo,A=new Geo,gl=[];for(const w of VIA_){const al=(u,v)=>{const p=sobre(w,u);return{x:p.x-p.dz*v,z:p.z+p.dx*v,p}},ok=q=>cerca(q.x,q.z,s=>!!s.w&&!s.w.via).d>2.2&&!enEdif(q.x,q.z);for(const s of[-1,1]){let a=null;for(let u=2;u<w.len-2;u+=4.2){const q=al(u,s*(w.hw+2.5));if(!ok(q)){a=null;continue}G.box(q.x,q.z,0,.13,1.5,.13,0,[.5,.49,.46]);if(a)for(const y of[.4,.8,1.2])G.quad([a.x,y,a.z],[q.x,y,q.z],[q.x,y+.03,q.z],[a.x,y+.03,a.z],null,[.34,.35,.35]);a=q}
   for(let u=s>0?14:32;u<w.len-6;u+=36){const q=al(u,s*(w.hw+2.3));if(!ok(q))continue;G.box(q.x,q.z,0,.14,5.6,.14,0,[.3,.31,.32]);const e=al(u,s*(w.hw+1.4));G.box((q.x+e.x)/2,(q.z+e.z)/2,5.5,1.2,.1,.24,Math.atan2(-(e.z-q.z),e.x-q.x),[.6,.6,.58]);gl.push({x:e.x,y:5.4,z:e.z,c:'#ffd9a0',s:9});const r=9,c=al(u,s*w.hw*.6);A.flat([c.x-r,.16,c.z-r],[c.x-r,.16,c.z+r],[c.x+r,.16,c.z+r],[c.x+r,.16,c.z-r],[0,0,1,1],[.4,.3,.17])}}}
 const m=G.mesh(MAT.liso),a=A.mesh(MAT.luz),p=puntos(gl,GL);a.renderOrder=4;p.renderOrder=6;for(const o of[m,a,p])o.frustumCulled=false;const g=new T.Group;g.add(m,a,p);sc.add(g);TREN.deco=g}

// dónde empieza y termina la parte del recorrido que va por la vía
function trenPista(){TREN.on=false;TREN.g.visible=false;if(!trk||!trk.pasos.some(q=>q.w.via)||mode=='menu')return;let a=-1,b=-1;trk.S.forEach((p,i)=>{const c=cerca(p.x,p.z,s=>!!s.w&&trk.ways.has(s.w));if(c.s.w.via){if(a<0)a=i;b=i}});TREN.a=a*trk.ds;TREN.b=b*trk.ds;TREN.on=true;TREN.off=2.15;TREN.s=TREN.a+430;TREN.boc=0;TREN.pas=0}
const bocinaTren=(v=1)=>{if(!AC||!SON.listo)return;const t=AC.currentTime;for(const[d,l]of[[0,.55],[.75,1.5]])for(const f of[311,370,466])for(const k of[.997,1.004]){const o=AC.createOscillator(),g=AC.createGain(),q=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*k;q.type='lowpass';q.frequency.value=1500;g.gain.setValueAtTime(.0001,t+d);g.gain.linearRampToValueAtTime(.055*v,t+d+.07);g.gain.setValueAtTime(.055*v,t+d+l-.12);g.gain.linearRampToValueAtTime(.0001,t+d+l);o.connect(q);q.connect(g);g.connect(au.ec?au.dir:au.m);o.start(t+d);o.stop(t+d+l+.05)}};
const campana=v=>{if(!AC||!SON.listo||v<.02)return;const t=AC.currentTime;for(const[f,a,d]of[[1046,.1,.42],[1572,.05,.25],[2480,.022,.12]]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(a*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(au.dir);o.start(t);o.stop(t+d+.02)}};
function trenes(dt){const Q=TREN;if(!Q.on){Q.g.visible=false;return}const o=trk,yo=pl.idx*o.ds,largo=Q.n*Q.lc;
  if(yo<Q.a-40)Q.s=Q.a+430;else if(mode!='count')Q.s-=Q.v*dt;
  // cuando ya pasó, sale otro por la vía de al lado
  if(Q.s+largo<yo-70){if(Q.b-yo>260){Q.s=Math.min(yo+520,Q.b-6);Q.off=-Q.off;Q.boc=0;Q.pas++}else if(Q.s+largo<yo-240){Q.g.visible=false;return}}
  Q.g.visible=true;const d=Q.s-yo;
  Q.c.forEach((m,k)=>{const s=Q.s+k*Q.lc+Q.lc/2,P=u=>{const f=u/o.ds,i=Math.floor(f),t=f-i,a=o.at(i),b=o.at(i+1);return{x:lerp(a.x,b.x,t)-a.tz*Q.off,z:lerp(a.z,b.z,t)+a.tx*Q.off}};const a=P(s-7),b=P(s+7);m.visible=s-Q.lc/2>=Q.a-4&&s+Q.lc/2<=Q.b+24;const ya=altura(a.x,a.z),yb=altura(b.x,b.z);m.position.set((a.x+b.x)/2,(ya+yb)/2+.03,(a.z+b.z)/2);m.rotation.y=Math.atan2(a.x-b.x,a.z-b.z);m.rotation.x=Math.atan2(yb-ya,14);m.rotation.z=Math.sin(reloj*7+k)*.004});
  if(!Q.boc&&d<230&&d>0){Q.boc=1;bocinaTren(1);avisar('¡Viene el tren!',1.6)}else if(Q.boc==1&&d<85&&d>0){Q.boc=2;bocinaTren(1.35)}
  // tiembla todo cuando pasa al lado
  const cer=d<0&&d>-largo?1:clamp(1-Math.abs(d<0?d+largo:d)/45,0,1);if(cer>0){shake=Math.max(shake,cer*.28);temblar(cer*.4,cer*.5,80);if(cer>.6&&(Q.tq-=dt)<0){Q.tq=.19;suena('n1',.16*cer,.7,Q.off<pl.off?-.6:.6,.3)}}
  // campana y luces del paso a nivel que se tiene cerca, mientras viene el tren
  if((Q.cam-=dt)<0){Q.cam=.36;let e=1e9;for(const p of PASO)e=Math.min(e,Math.hypot(p.x-pl.x,p.z-pl.z));campana(clamp(1-e/110,0,1)*(d>-largo&&d<420?1:.35))}
  // choque: contra el tren no hay nada que hacer, te escupe para el costado
  const golpear=(c,si)=>{const u=c.idx*o.ds;if(u<Q.s-2.1||u>Q.s+largo+2.1||Math.abs((c.off||0)-Q.off)>2.45)return;const f=u<Q.s+3.5,l=Math.sign((c.off||0)-Q.off)||-Math.sign(Q.off),p=o.at(c.idx),nx=-p.tz*l,nz=p.tx*l;if(si){if(f){const h=clamp(Q.v+Math.max(0,c.v),18,46);golpe(h,'auto',0);lento_(.16,.35);chapa_(h);c.vx=-p.tx*15+nx*9;c.vz=-p.tz*15+nz*9;c.w=l*2.4}else{if((c.trT||0)<reloj){c.trT=reloj+.35;golpe(9,'auto',l*-.7)}c.vx=c.vx*.94+nx*3.5;c.vz=c.vz*.94+nz*3.5}c.x+=nx*(2.5-Math.abs((c.off||0)-Q.off));c.z+=nz*(2.5-Math.abs((c.off||0)-Q.off))}else{c.off=Q.off+l*2.5;c.to=c.off;if(f)c.v=Math.min(c.v,6)}};
  if(mode=='race'||mode=='end')golpear(pl,1);
  // los rivales se abren con tiempo, siempre para la otra vía
  for(const a of ai){const u=a.idx*o.ds,e=Q.s-u;if(e<130&&e>-largo-6&&u>Q.a-60)a.to=-Math.sign(Q.off)*2.6;if(e<8&&e>-largo-4)golpear(a,0)}}
const chapa_=h=>{for(let i=0;i<14;i++)emitir(pl.x+rr(-1,1),pl.y+.8,pl.z+rr(-1,1),rr(-9,9),rr(2,9),rr(-9,9),rr(.4,.9),1)};
