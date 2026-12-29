// Hornea la ciudad del juego a partir de los datos de "Lluvia" (OpenStreetMap + Overture + alturas de Open Buildings).
// Uso: node hornear.js <carpeta de lluvia> <salida mapa.js>
'use strict';
const vm=require('vm'),fs=require('fs'),[,,LL,OUT]=process.argv;
const c={};c.window=c;c.self=c;vm.createContext(c);vm.runInContext(fs.readFileSync(LL+'/data/map-sanmiguel.js','utf8'),c);
const m=c.Lluvia.data.maps.sanmiguel,OX=6110,OY=4704,BX=[-2950,-1800,1800,1700];
const P2=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i]/2-OX,a[i+1]/2-OY]);return o};
const inb=(p,k=0)=>p[0]>BX[0]-k&&p[0]<BX[2]+k&&p[1]>BX[1]-k&&p[1]<BX[3]+k;
// ---- calles → grafo
const HW={primary:7.6,secondary:7,tertiary:5.4,residential:4.6,living_street:4.2,unclassified:4.6,primary_link:4.6,secondary_link:4.6,tertiary_link:4.6,paseo:3.3};
const nodes=new Map(),adj=[],pos=[];const nid=p=>{const k=Math.round(p[0]*2)+','+Math.round(p[1]*2);if(!nodes.has(k)){nodes.set(k,pos.length);pos.push(p);adj.push([])}return nodes.get(k)};
let E=[];const add=(a,b,n,t)=>{if(a==b||E.some(e=>0))return;E.push({a,b,n,t})};
// paseos que se pueden correr: el corredor aeróbico y las diagonales de la plaza
const PLZ='Plaza Sarmiento',PASEO=m.roads.filter(r=>/cycleway/.test(r[0])&&/^Corredor Aeróbico Municipal$/.test(r[1])).map(r=>['paseo','Corredor Aeróbico',r[2]]),aCru=[];
for(const p of[[[-83,-12],[-52,-4],[-24,-5]],[[-24,-5],[-20,1],[-15,6],[-7.5,9]],[[-7.5,9],[-1,6],[4,1],[7,-7]],[[7,-7],[3,-14],[-2,-19],[-9.5,-22.5]],[[-9.5,-22.5],[-17,-18],[-22,-12],[-24,-5]],[[7,-7],[34,-7],[60,-6]],[[-9.5,-22.5],[-13,-55],[-19,-78]],[[-7.5,9],[-4,36],[-9.5,66]]]){const q=[];p.forEach(v=>q.push((v[0]+OX)*2,(v[1]+OY)*2));PASEO.push(['paseo',PLZ,q])}
for(const q of[[-83,-12],[60,-6],[-19,-78],[-9.5,66]])aCru.push(q);
for(const[t,n,a]of[...m.roads,...PASEO]){if(!HW[t]||(t=='living_street'&&(!n||/interna/i.test(n)))||/interna/i.test(n))continue;const p=P2(a);for(let i=0;i<p.length-1;i++)if(inb(p[i])&&inb(p[i+1]))add(nid(p[i]),nid(p[i+1]),n,t)}
// cada boca de la plaza se une al cruce de calles más cercano; las puntas del corredor, a la calle que tengan al lado
const unir=(q,R)=>{const a=nid(q);let b=-1,d=R;const g=pos.map(()=>0);E.forEach(e=>{if(e.t!='paseo'){g[e.a]++;g[e.b]++}});pos.forEach((p,i)=>{if(i==a||!g[i])return;const e=Math.hypot(p[0]-q[0],p[1]-q[1])-(g[i]>2?14:0);if(e<d){d=e;b=i}});if(b>=0)add(a,b,E.find(e=>e.a==a||e.b==a).n,'paseo');else console.log('sin unir',q)};
aCru.forEach(q=>unir(q,60));{const g={};E.forEach(e=>{if(e.n=='Corredor Aeróbico'){g[e.a]=(g[e.a]||0)+1;g[e.b]=(g[e.b]||0)+1}});const cal=new Set;E.forEach(e=>{if(e.t!='paseo'){cal.add(e.a);cal.add(e.b)}});for(const i in g)if(g[i]==1&&!cal.has(+i))unir(pos[i],70)}
const seen=new Set();E=E.filter(e=>{const k=Math.min(e.a,e.b)+'_'+Math.max(e.a,e.b);if(seen.has(k))return 0;seen.add(k);return 1});
// contraer tramos cortísimos
const par=pos.map((_,i)=>i),fnd=i=>par[i]==i?i:(par[i]=fnd(par[i]));const deg0=pos.map(()=>0);E.forEach(e=>{deg0[e.a]++;deg0[e.b]++});
for(const e of E){const p=pos[e.a],q=pos[e.b];if(Math.hypot(p[0]-q[0],p[1]-q[1])<9&&deg0[e.a]>2&&deg0[e.b]>2){const a=fnd(e.a),b=fnd(e.b);if(a!=b){par[b]=a;pos[a]=[(pos[a][0]+pos[b][0])/2,(pos[a][1]+pos[b][1])/2]}}}
E.forEach(e=>{e.a=fnd(e.a);e.b=fnd(e.b)});seen.clear();E=E.filter(e=>{const k=Math.min(e.a,e.b)+'_'+Math.max(e.a,e.b);if(e.a==e.b||seen.has(k))return 0;seen.add(k);return 1});
// podar puntas sueltas cortas y quedarse con la parte conectada más grande
const build=()=>{const A=pos.map(()=>[]);E.forEach((e,i)=>{A[e.a].push(i);A[e.b].push(i)});return A};
{let A=build(),best=[],vis=new Set();for(const e of E){if(vis.has(e.a))continue;const st=[e.a],comp=[];vis.add(e.a);while(st.length){const u=st.pop();comp.push(u);for(const i of A[u]){const v=E[i].a==u?E[i].b:E[i].a;if(!vis.has(v)){vis.add(v);st.push(v)}}}if(comp.length>best.length)best=comp}const S=new Set(best);E=E.filter(e=>S.has(e.a))}
// unir tramos entre cruces
const chains=()=>{const A=build(),used=new Set(),out=[];const key=u=>A[u].length!=2||E[A[u][0]].n!=E[A[u][1]].n||E[A[u][0]].t!=E[A[u][1]].t;
 const walk=(u,i)=>{const pts=[u],e0=E[i];let cur=u,ei=i;for(;;){used.add(ei);const e=E[ei],v=e.a==cur?e.b:e.a;pts.push(v);if(key(v)||v==u)break;const nx=A[v].find(j=>j!=ei);if(nx===undefined||used.has(nx))break;cur=v;ei=nx}out.push({n:e0.n,t:e0.t,p:pts})};
 pos.forEach((_,u)=>{if(A[u].length&&key(u))A[u].forEach(i=>used.has(i)||walk(u,i))});E.forEach((e,i)=>used.has(i)||walk(e.a,i));return out};
let C=chains();const len=c=>{let s=0;for(let i=1;i<c.p.length;i++)s+=Math.hypot(pos[c.p[i]][0]-pos[c.p[i-1]][0],pos[c.p[i]][1]-pos[c.p[i-1]][1]);return s};
for(let k=0;k<3;k++){const d={};C.forEach(c=>{d[c.p[0]]=(d[c.p[0]]||0)+1;d[c.p.at(-1)]=(d[c.p.at(-1)]||0)+1});C=C.filter(c=>!((d[c.p[0]]==1||d[c.p.at(-1)]==1)&&len(c)<28&&c.p[0]!=c.p.at(-1)));}
// ---- distancia edificio-calle
const G=40,sg=new Map();const segs=[];C.forEach((c,ci)=>{for(let i=1;i<c.p.length;i++){const p=pos[c.p[i-1]],q=pos[c.p[i]],s={p,q,hw:HW[c.t],ci};segs.push(s);const x0=Math.min(p[0],q[0])-22,x1=Math.max(p[0],q[0])+22,y0=Math.min(p[1],q[1])-22,y1=Math.max(p[1],q[1])+22;for(let x=Math.floor(x0/G);x<=Math.floor(x1/G);x++)for(let y=Math.floor(y0/G);y<=Math.floor(y1/G);y++){const k=x+','+y;(sg.get(k)||sg.set(k,[]).get(k)).push(s)}}});
const near=(x,y)=>{let b=null,bd=1e9;for(const s of sg.get(Math.floor(x/G)+','+Math.floor(y/G))||[]){const dx=s.q[0]-s.p[0],dy=s.q[1]-s.p[1],l=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((x-s.p[0])*dx+(y-s.p[1])*dy)/l)),cx=s.p[0]+dx*u,cy=s.p[1]+dy*u,d=Math.hypot(x-cx,y-cy)-s.hw;if(d<bd){bd=d;b={s,cx,cy,d}}}return b};
const LM=new Set([85291,85290,84754]),clr={};
const K=m.places;const SIG=[[/pharm/,'farmacia'],[/bank|financial/,'banco'],[/pizz/,'pizzeria'],[/^bar$|brew|dance|lounge|music_venue|alcohol/,'bar'],[/coffee|cafe/,'cafe'],[/fast_food/,'hamburguesas'],[/restaurant|eatery|food_serv|food_and_drink/,'parrilla'],[/convenience/,'kiosco'],[/super|warehouse_club/,'supermercado'],[/food_and_bev/,'almacen'],[/fashion/,'ropa'],[/beauty|personal_care|wellness/,'peluqueria'],[/hardware|home_serv|building/,'ferreteria'],[/automotive|vehicle_serv/,'taller'],[/vehicle_parts/,'repuestos'],[/dealer/,'automotores'],[/gym|fitness|sport_or_fit/,'gym'],[/electronics|technical/,'celulares'],[/book|office_supply|printing/,'libreria'],[/real_estate/,'inmobiliaria'],[/animal|pet/,'veterinaria'],[/dental|clinic|health|hospital|diagnos|outpat|medic|surg/,'clinica'],[/school|college|learning|education|tutor/,'instituto'],[/hotel/,'hotel'],[/toys|arts_craft/,'jugueteria'],[/flower|gift/,'florería'],[/gas_station/,'estacion de servicio'],[/theatre|movie/,'teatro'],[/shopping_mall/,'galeria'],[/worship|religious/,'iglesia'],[/shopping|store|service|law|office|legal/,'local']];
const sigs=SIG.map(s=>s[1]);
const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s/2};
const B=[];let drop=0,push=0,cr={};
m.buildings.forEach((b,i)=>{if(LM.has(i))return;let p=P2(b[0]);const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length;if(!inb([cx,cy],60))return;
 const n0=near(cx,cy);if(n0&&n0.d<1.5){drop++;return}
 let mn=1e9;p=p.map(q=>{const n=near(q[0],q[1]);if(!n)return q;if(n.d<mn)mn=n.d;const need=2.6;if(n.d<need){push++;const D=Math.hypot(q[0]-n.cx,q[1]-n.cy)||1,k=(n.s.hw+need)/D;return[n.cx+(q[0]-n.cx)*k,n.cy+(q[1]-n.cy)*k]}return q});
 if(mn<8&&n0){const t=C[n0.s.ci].t;(cr[t]=cr[t]||[]).push(mn)}
 if(area(p)<0)p.reverse();if(Math.abs(area(p))<14)return;
 let s=-1;if(b[7]>=0){const k=K[b[7]][1];s=SIG.findIndex(z=>z[0].test(k));if(/pizz/i.test(K[b[7]][0]))s=2;if(/kiosco/i.test(K[b[7]][0]))s=7;if(/helad/i.test(K[b[7]][0]))s=SIG.length}
 B.push({p,k:b[1],f:b[2],r:b[3],s})});
for(const t in cr){const a=cr[t].sort((x,y)=>x-y);console.log(t,a.length,'p10',a[a.length*.1|0].toFixed(1),'p25',a[a.length*.25|0].toFixed(1),'p50',a[a.length*.5|0].toFixed(1))}
sigs.push('heladeria');
const r2=v=>Math.round(v*2);const enc=p=>{const o=[];let x=0,y=0;p.forEach(q=>{const a=r2(q[0]),b=r2(q[1]);o.push(a-x,b-y);x=a;y=b});return o};
// nodos usados
const nm=new Map(),NP=[];const ni=i=>{if(!nm.has(i)){nm.set(i,NP.length/2);NP.push(r2(pos[i][0]),r2(pos[i][1]))}return nm.get(i)};
const names=[...new Set(C.map(c=>c.n))],types=Object.keys(HW);
const ways=C.map(c=>[names.indexOf(c.n),types.indexOf(c.t),ni(c.p[0]),ni(c.p.at(-1)),enc(c.p.slice(1,-1).map(i=>pos[i]))]);
const parks=m.parks.concat(m.landuse.filter(l=>l[0]=='cemetery').map(l=>['cemetery',l[1],l[2]])).map(p=>[p[0],p[1],P2(p[2])]).filter(p=>p[2].some(q=>inb(q))&&Math.abs(area(p[2]))>150).map(p=>[p[0],p[1],enc(p[2])]);
const rail=m.rail.map(r=>[r[1],P2(r[2])]).filter(r=>r[1].some(q=>inb(q,80))&&/San Mart|Urquiza/.test(r[0])).map(r=>[r[0],enc(r[1])]);
const out={box:BX,names,types:types.map(t=>t=='paseo'?'living_street':t),hw:types.map(t=>HW[t]),nodes:NP,ways,parks,rail,sigs,b:B.map(b=>[b.k,b.f,b.r,b.s,...enc(b.p)])};
fs.writeFileSync(OUT,'// Centro de San Miguel, Buenos Aires. Unidades: medio metro; (0,0) es el centro de la plaza; x al este, y al sur.\n// © colaboradores de OpenStreetMap (ODbL); Overture Maps Foundation (ODbL); contornos de Google Open Buildings (CC BY 4.0)\n// y Microsoft ML Building Footprints (ODbL); alturas de Google Open Buildings 2.5D Temporal 2023 (CC BY 4.0).\n// Lo genera herramientas/hornear.js.\nwindow.MAPA='+JSON.stringify(out)+';\n');
const d={};ways.forEach(w=>{d[w[2]]=(d[w[2]]||0)+1;d[w[3]]=(d[w[3]]||0)+1});
console.log({ways:ways.length,nodes:NP.length/2,bld:B.length,drop,push,parks:parks.length,rail:rail.length,kb:fs.statSync(OUT).size/1024|0,deg:Object.values(d).reduce((o,v)=>(o[v]=(o[v]||0)+1,o),{}),sign:B.filter(b=>b.s>=0).length});
const ld={};C.forEach(c=>{if(c.t=='living_street')ld[c.n]=1});console.log('living:',Object.keys(ld).join(', '));console.log(names.join(', '))
