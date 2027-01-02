/* SMU (San Miguel Underground) — los cuatro lugares que todos conocen, modelados mirando fotos:
   la Feria Persa (el castillo de colores de Balbín), el Hospital Larcade, el shopping Terrazas de Mayo y la estación Lemos. */
const SITIOS=[];
const CONC={x:-932.6,z:907.4,h:1.15};// dónde se muestra el auto en la concesionaria
{
const LET=[['FERIA PERSA','#ffd23c','#123a8c',1],['HOSPITAL MUNICIPAL  ✚  DR. RAÚL F. LARCADE','#ffffff','#1d4796'],['GUARDIA','#ffffff','#b3231c'],['TERRAZAS DE MAYO','#fff3dc','#5a2a1c'],['GENERAL LEMOS','#ffffff','#1b57a8'],['TERRAZAS DE MAYO','#ffffff','#6d7174'],['LÍNEA URQUIZA','#1b1b1b','#f2a81d'],['ESTACIONAMIENTO','#ffffff','#1c3f86']];
const FILA=128,LTX=tex(cv(2048,1024,g=>LET.forEach(([t,c,f,cur],i)=>{const y=i*FILA;g.fillStyle=f;g.fillRect(0,y,2048,FILA);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=(cur?'italic 700 104px Georgia,serif':'700 100px '+TIP);const w=g.measureText(t).width,k=Math.min(1960/w,cur?1.9:2.6);g.save();g.translate(1024,y+FILA/2+5);g.scale(k,1);g.fillText(t,0,0);g.restore()})));
const ML=mb({map:LTX,...DS}),EL=espejo(ML),ley=i=>[.003,1-(i+1)/8+.004,.997,1-i/8-.004];
// revoque: manchas suaves y chorreaduras, para que las paredes no queden de un solo color
const REV=tex(cv(256,256,g=>{g.fillStyle='#d6d6d6';g.fillRect(0,0,256,256);let q=91;const az=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const x=az()*256,y=az()*256,r=18+az()*46,l=g.createRadialGradient(x,y,0,x,y,r),w=az()<.5;l.addColorStop(0,w?'#ffffff44':'#5a5a5a26');l.addColorStop(1,w?'#ffffff00':'#5a5a5a00');g.fillStyle=l;g.fillRect(0,0,256,256)}for(let i=0;i<34;i++){const x=az()*256,h=30+az()*130,l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#4448');l.addColorStop(1,'#4440');g.globalAlpha=.06+az()*.12;g.fillStyle=l;g.fillRect(x,0,1+az()*5,h)}g.globalAlpha=1;const l=g.createLinearGradient(0,206,0,256);l.addColorStop(0,'#3330');l.addColorStop(1,'#3337');g.fillStyle=l;g.fillRect(0,206,256,50);for(let i=0;i<2600;i++){g.fillStyle=az()<.5?'#fff1':'#0001';g.fillRect(az()*256,az()*256,2,2)}}));
const MR=mb({map:REV,...DS}),ER=espejo(MR);
const m3=(c,k)=>c.map(v=>v*k),mz=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const nuevo=(x,z,r)=>{const s={x,z,r,R:new Geo,L:new Geo,T:new Geo,P:new Geo,A:new Geo,C:new Geo,U:new Geo,gl:[]};SITIOS.push(s);return s};
// marco de una fachada: u corre de izquierda a derecha mirándola desde afuera, v sale hacia la calle
const marco=(a,b,ox,oz)=>{const l=Math.hypot(b.x-a.x,b.z-a.z);let dx=(b.x-a.x)/l,dz=(b.z-a.z)/l,nx=-dz,nz=dx;if((ox-a.x)*nx+(oz-a.z)*nz<0){nx=-nx;nz=-nz}let o=a;if(dx*nz-dz*nx<0){o=b;dx=-dx;dz=-dz}
  const f=(u,v,y)=>[o.x+dx*u+nx*v,y,o.z+dz*u+nz*v];f.l=l;f.an=Math.atan2(-dz,dx);f.n=[nx,nz];return f};
const pared=(G,f,u0,u1,v,y0,y1,lo,hi,uv)=>{const n=uv?1:Math.max(1,Math.ceil((u1-u0)/12));for(let i=0;i<n;i++){const a=lerp(u0,u1,i/n),b=lerp(u0,u1,(i+1)/n);G.quad(f(a,v,y0),f(b,v,y0),f(b,v,y1),f(a,v,y1),uv,lo,hi)}};
const losa=(G,f,u0,u1,v0,v1,y,e,c)=>{const n=Math.max(1,Math.ceil((u1-u0)/12));for(let i=0;i<n;i++){const a=lerp(u0,u1,i/n),b=lerp(u0,u1,(i+1)/n),A=[a,v0],B=[b,v0],C=[b,v1],D=[a,v1],q=(p,Y)=>f(p[0],p[1],Y);G.flat(q(A,y+e),q(B,y+e),q(C,y+e),q(D,y+e),null,m3(c,.6));G.flat(q(A,y),q(B,y),q(C,y),q(D,y),null,m3(c,1.15));G.quad(q(D,y),q(C,y),q(C,y+e),q(D,y+e),null,c);G.quad(q(B,y),q(A,y),q(A,y+e),q(B,y+e),null,m3(c,.7));if(!i)G.quad(q(A,y),q(D,y),q(D,y+e),q(A,y+e),null,m3(c,.8));if(i==n-1)G.quad(q(C,y),q(B,y),q(B,y+e),q(C,y+e),null,m3(c,.8))}};
const caja=(G,f,u,v,y,w,h,d,c)=>{const p=f(u,v,0);G.box(p[0],p[2],y,w,h,d,f.an,c)};
// cuerpos de revolución: perfil [radio, altura, color]
const torno=(G,x,z,P,K=12)=>{for(let k=0;k<P.length-1;k++){const[r0,y0,c0]=P[k],[r1,y1,c1]=P[k+1];for(let i=0;i<K;i++){const a=i/K*TAU,b=(i+1)/K*TAU,s=.72+.36*Math.cos((a+b)/2+2.2),A=[x+Math.cos(b)*r0,y0,z+Math.sin(b)*r0],B=[x+Math.cos(a)*r0,y0,z+Math.sin(a)*r0],C=[x+Math.cos(a)*r1,y1,z+Math.sin(a)*r1],D=[x+Math.cos(b)*r1,y1,z+Math.sin(b)*r1];G.quad(A,B,C,D,null,m3(c0,s),m3(c1||c0,s))}}};
const techo=(G,p,y,c)=>{const t=T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(q.x,q.z)),[]),o=G.p.length/3;p.forEach(q=>{G.p.push(q.x,y,q.z);G.u.push(0,0);G.c.push(...c)});t.forEach(k=>{const[a,b,d]=k.map(i=>p[i]),s=(b.x-a.x)*(d.z-a.z)-(b.z-a.z)*(d.x-a.x);G.i.push(...(s<0?[k[0],k[1],k[2]]:[k[0],k[2],k[1]]).map(i=>i+o))})};
// saca el edificio común y devuelve su planta
const saco=(x,z,k)=>{const b=BLD.reduce((m,q)=>Math.hypot(q.x-x,q.z-z)<Math.hypot(m.x-x,m.z-z)?q:m);if(!k)for(const c of ZONA.values()){const i=c.b.indexOf(b);if(i>=0)c.b.splice(i,1)}return b};
const luzPiso=(s,x,z,r,c)=>s.A.flat([x-r,.12,z-r],[x-r,.12,z+r],[x+r,.12,z+r],[x+r,.12,z-r],null,c);

/* ---- FERIA PERSA: el castillo ---- */
{const b=saco(-664,742),s=nuevo(-672,722,70),L=s.L,TU=[.14,.6,.55],CO=[.88,.36,.33],LI=[.52,.41,.74],AM=[.9,.7,.26],VE=[.15,.48,.28],AZ1=[.15,.34,.68],RO=[.88,.5,.64],NA=[.88,.45,.2],BL1=[.92,.9,.86],RJ1=[.7,.14,.12],PAL=[TU,CO,LI,AM,VE,AZ1,RO,NA];
 const almena=(f,u0,u1,y,c,v=0)=>{const n=Math.max(1,Math.round((u1-u0)/1.7));for(let i=0;i<n;i++)caja(L,f,lerp(u0,u1,(i+.5)/n),v,y,.85,.85,.45,c)};
 const lienzo=(f,u0,u1,c,h,al)=>{pared(s.R,f,u0,u1,0,0,h,m3(c,.95),m3(c,.42));pared(L,f,u0,u1,.12,h-.45,h,m3(al,.6),m3(al,.5));almena(f,u0,u1,h,m3(al,.58))};
 const torre=(x,z,r,h,c,al,cap,cc)=>{torno(s.R,x,z,[[r*1.06,0,m3(c,1)],[r,1.2,m3(c,.92)],[r,h*.55,m3(c,.66)],[r,h,m3(c,.42)]]);torno(L,x,z,[[r,h,m3(al,.35)],[r*1.2,h+.5,m3(al,.62)],[r*1.2,h+1.1,m3(al,.55)],[r*1.02,h+1.1,m3(al,.3)]]);for(let i=0;i<8;i++){const a=i/8*TAU;L.box(x+Math.cos(a)*r*1.12,z+Math.sin(a)*r*1.12,h+1.1,.75*r/2.2,.75,.4,-a+Math.PI/2,m3(al,.6))}
  const y=h+1.1,q=r*.98,k1=m3(cc,.75),k2=m3(cc,.5);if(cap==1)torno(L,x,z,[[q*.8,y,k1],[q*1.02,y+q*.45,k1],[q*1.0,y+q*.85,k1],[q*.72,y+q*1.35,k2],[q*.3,y+q*1.75,k2],[.08,y+q*2.35,k2],[.05,y+q*2.9,[.7,.55,.2]]]);else if(cap==2)torno(L,x,z,[[q*1.12,y,k1],[q*.55,y+q*1.3,k2],[.05,y+q*3.1,k2]]);
  s.gl.push({x:x,y:h+1.1+q*(cap==1?2.9:cap?3.1:.4),z:z,c:'#ffd98a',s:2.6})};
 // un lienzo con la boca del pasaje recortada: arriba queda el dintel con las almenas
 const hueco=(f,u,e,c,h,al,g0,g1)=>{if(e<=g0||u>=g1){lienzo(f,u,e,c,h,al);return}if(u<g0)lienzo(f,u,g0,c,h,al);if(e>g1)lienzo(f,g1,e,c,h,al);const a=Math.max(u,g0),b=Math.min(e,g1);pared(s.R,f,a,b,0,4.7,h,m3(c,.8),m3(c,.42));pared(L,f,a,b,.12,4.55,4.85,[1.2,.9,.4]);almena(f,a,b,h,m3(al,.58))};
 // frente sobre Balbín
 const F=marco({x:-725.5,z:732},{x:-681,z:680.5},-725,680);let u=0;
 for(const[w,c,h,al]of[[7,TU,6.2,AM],[8,LI,5.6,BL1],[9,CO,7,BL1],[7,AM,5.8,TU],[8,TU,6.8,BL1],[7,RJ1,5.6,BL1],[8,RO,7.2,BL1],[7,AZ1,6.2,TU],[7.1,LI,5.6,BL1]]){const e=Math.min(F.l,u+w);hueco(F,u,e,c,h,al,26.4,38.4);u+=w}
 for(const[u,v,r,h,c,al,cap,cc]of[[.5,-.5,2.7,8.2,VE,AM,2,RJ1],[7.5,.4,1.7,9.6,AM,TU,1,CO],[15,.2,2.1,7.6,TU,BL1,1,LI],[24,.5,2.5,9.2,CO,BL1,2,TU],[40.9,.5,2.4,8.4,TU,BL1,1,AZ1],[46,.3,1.6,10.2,AZ1,BL1,1,AM],[54,.6,2.7,8.8,RO,BL1,1,RJ1],[61,.2,1.7,10.8,TU,AM,2,NA],[68,-.4,2.8,8.4,LI,BL1,1,TU]]){const p=F(u,v,0);torre(p[0],p[2],r,h,c,al,cap,cc)}
 // los otros lados
 const uDe=(f,x,z)=>{const a=f(0,0,0),q=f(1,0,0);return(x-a[0])*(q[0]-a[0])+(z-a[2])*(q[2]-a[2])};const p=b.p;for(let i=0,j=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length],l=Math.hypot(q.x-a.x,q.z-a.z);if(l<3||Math.abs(l-F.l)<1&&Math.min(a.x,q.x)<-720)continue;const mx=(a.x+q.x)/2,mz=(a.z+q.z)/2,nx=(q.z-a.z)/l,nz=-(q.x-a.x)/l,k=dentro(p,mx+nx,mz+nz)?-1:1,f=marco(a,q,mx+nx*k*9,mz+nz*k*9),n=Math.max(1,Math.round(l/9));
  for(let m=0;m<n;m++,j++){const sal=f(0,0,0),usa=Math.abs(l-87)<4,u0=usa?uDe(f,-657.3,702.3):-99;hueco(f,l*m/n,l*(m+1)/n,PAL[(j*3+i)%8],5.4+(j%3)*.7,j%2?BL1:AM,u0-6.3,u0+6.3);if(l>30&&m&&m%2==0&&Math.abs(l*m/n-u0)>8.5){const t=f(l*m/n,.2,0);torre(t[0],t[2],1.6+.3*(j%3),7.4+(j%4),PAL[(j*5+2)%8],BL1,1+j%2,PAL[(j*3+5)%8])}}}
 techo(L,p,5,[.05,.05,.055]);
 // puertas en arco, con luz adentro
 for(const[u,w]of[[57.6,3]]){const pt=[];for(let i=0;i<=8;i++){const a=Math.PI*(1-i/8);pt.push([u+Math.cos(a)*w/2,2.2+Math.sin(a)*w*.42])}for(let i=0;i<8;i++)L.quad(F(pt[i][0],.16,0),F(pt[i+1][0],.16,0),F(pt[i+1][0],.16,pt[i+1][1]),F(pt[i][0],.16,pt[i][1]),null,[.95,.7,.36],[.5,.32,.15]);const g=F(u,1.4,0);s.gl.push({x:g[0],y:2.6,z:g[2],c:'#ffcf7a',s:9});luzPiso(s,g[0],g[2],7,[.5,.36,.16])}
 for(let u=4;u<F.l;u+=7.5){if(u>25&&u<40)continue;const g=F(u,2.6,0);luzPiso(s,g[0],g[2],5,[.3,.27,.2]);s.gl.push({x:g[0],y:.4,z:g[2],c:'#ffe9bd',s:3.5})}
 ABIERTO.push({x:-742,z:750,r:26},{x:-650,z:705,r:30},{x:-700,z:760,r:60});
 // el cartel en alto y el toldo del bar de la esquina
 for(const u of[40.6,48.4])caja(L,F,u,3.3,0,.22,10.6,.22,[.2,.2,.2]);pared(s.T,F,40,49,3.6,8.6,12.6,[1.25,1.25,1.25],0,ley(0));pared(L,F,40,49,3.45,8.6,12.6,[.05,.08,.2]);pared(L,F,39.85,49.15,3.52,8.45,12.75,[.9,.65,.2]);
 losa(L,F,2.6,13,.4,3.6,2.9,.22,[.72,.66,.52]);for(const u of[2.9,7.8,12.7])caja(L,F,u,3.4,0,.12,2.9,.12,[.3,.28,.25]);pared(L,F,3,12.6,.2,.9,2.7,[.85,.62,.34],[.6,.45,.25]);for(let u=3;u<13;u+=1.6){caja(L,F,u,3.3,0,.7,.45,.5,[.45,.2,.12]);caja(L,F,u,3.3,.45,.6,.6,.45,[.08,.2,.07])}
 // baranda roja, con el pasto en el medio
 for(const[A0,A1]of[[-1,25.4],[39.4,F.l+1]]){const V=5.2,f=Object.assign((u,v,y)=>F(u+A0+1,v,y),{l:A1-A0-2,an:F.an,n:F.n});pared(L,f,-1,f.l+1,V,0,.55,m3(RJ1,.8),m3(RJ1,.65));losa(L,f,-1,f.l+1,V-.25,V,.5,.08,m3(RJ1,.9));for(let u=-1;u<f.l+1;u+=1.1)caja(L,f,u,V-.12,.58,.07,.62,.07,m3(RJ1,.8));losa(L,f,-1,f.l+1,V-.17,V-.08,1.16,.07,m3(RJ1,.95));for(let i=0;i<6;i++){const a=f(lerp(-1,f.l+1,i/6),.3,.03),c=f(lerp(-1,f.l+1,(i+1)/6),.3,.03),d=f(lerp(-1,f.l+1,(i+1)/6),V-.3,.03),e=f(lerp(-1,f.l+1,i/6),V-.3,.03);L.flat(a,c,d,e,null,[.09,.15,.05])}}
}

/* ---- adentro de la feria: pasillo ancho con puestos de los dos lados ---- */
{const s=nuevo(-684,722,45),L=s.L,w=W.find(w=>w.name=='Feria Persa'),B=BLD.reduce((m,q)=>Math.hypot(q.x+664,q.z-742)<Math.hypot(m.x+664,m.z-742)?q:m),en=(x,z)=>dentro(B.p,x,z),TO=[[.75,.1,.1],[.1,.3,.7],[.12,.5,.25],[.85,.55,.1],[.6,.15,.5],[.1,.5,.55]],MER=[[.8,.2,.2],[.2,.4,.8],[.9,.8,.3],[.3,.7,.4],[.85,.85,.82],[.15,.15,.18],[.8,.4,.6],[.5,.3,.7],[.9,.5,.2]];
 const at=(p,v,y)=>[p.x-p.dz*v,y,p.z+p.dx*v],pas=1.5,n=Math.round(w.len/pas);
 // piso de cerámica gastada, guarda y cielo raso de chapa con cabriadas
 for(let k=0;k<n;k++){const a=sobre(w,k*pas),b=sobre(w,Math.min(w.len,(k+1)*pas+.06)),m=sobre(w,(k+.5)*pas),ad=en(m.x,m.z);for(let j=0;j<4;j++){const v0=-6+j*3,v1=v0+3,c=ad?((k+j)%2?[.6,.55,.47]:[.5,.45,.39]):[.36,.35,.32];L.flat(at(a,v0,.03),at(a,v1,.03),at(b,v1,.03),at(b,v0,.03),null,c)}}
 const P=[];for(let u=0;u<=w.len;u+=.5){const p=sobre(w,u);if(en(p.x,p.z))P.push(u)}const U0=P[0],U1=P[P.length-1];
 const libreV=(x,z)=>en(x,z)&&cerca(x,z,q=>q.w===w).d>1.1;
 for(const sd of[-1,1])for(let u=U0+2.2,i=0;u<U1-1.4;u+=3.35,i++){const p=sobre(w,u),h=hash(i*7+sd,41),c=TO[(i*5+(sd>0?2:0))%6],an=Math.atan2(-p.dz,p.dx)*1,F2=(a,v,y)=>{const q=at(p,(6.25+v)*sd,y);return[q[0]+p.dx*a,y,q[2]+p.dz*a]};
  {const a=sobre(w,Math.max(0,u-3)),b=sobre(w,Math.min(w.len,u+3)),g=a.dx*b.dz-a.dz*b.dx;if(Math.abs(g)>.12&&Math.sign(g)==sd)continue}
  if(![[-1.4,.1],[1.4,.1],[-1.4,2.6],[1.4,2.6]].every(([a,v])=>{const q=F2(a,v,0);return libreV(q[0],q[2])}))continue;
  const Q=(a0,v0,y0,a1,v1,y1,col,c2)=>L.quad(F2(a0,v0,y0),F2(a1,v0,y0),F2(a1,v1,y1),F2(a0,v1,y1),null,col,c2||col),caj=(a,v,y,W_,H,D_,col)=>{const q=F2(a,v,0);L.box(q[0],q[2],y,W_,H,D_,-Math.atan2(p.dz,p.dx),col)};
  // fondo y costados de lona, mostrador, toldo rayado
  Q(-1.6,2.7,0,1.6,2.7,3.1,m3(c,.55),m3(c,.8));for(const e of[-1.6,1.6]){L.quad(F2(e,.5,0),F2(e,2.7,0),F2(e,2.7,2.7),F2(e,.5,2.7),null,m3(c,.45),m3(c,.6));caj(e,.1,0,.07,2.75,.07,[.5,.5,.5])}
  caj(0,.45,0,3,.85,.55,m3(c,.7));caj(0,.45,.85,3.1,.05,.68,[.7,.62,.5]);for(let k=0;k<8;k++){const a=-1.65+k*.41,cl=k%2?[.95,.93,.88]:c;Q(a,-.35,2.5,a+.41,1.5,3.1,m3(cl,1.05),m3(cl,.8));Q(a,-.35,2.22,a+.41,-.35,2.5,cl)}
  // mercadería: ropa colgada, zapatillas en estantes, verdura en cajones o juguetes
  const T0=h*4|0;if(T0==0)for(let k=0;k<11;k++){const a=-1.4+k*.28,cl=MER[hash(i*31+k,sd+9)*9|0];Q(a-.12,2.3,.95,a+.12,2.3,1.95,m3(cl,.9),m3(cl,1.1));if(k%2)Q(a-.12,2.5,1.95,a+.12,2.5,2.75,m3(MER[(k*3+i)%9],.9))}
  else if(T0==1)for(let y=0;y<4;y++){caj(0,2.45,.95+y*.48,2.9,.04,.4,[.6,.6,.58]);for(let k=0;k<9;k++)caj(-1.3+k*.32,2.42,1+y*.48,.2,.16,.28,MER[hash(i*17+k+y*9,sd+3)*9|0])}
  else if(T0==2)for(let k=0;k<6;k++)for(let y=0;y<2;y++){const cl=MER[(k+y*2+i)%5];caj(-1.25+k*.5,.55+y*.8,.92+y*.25,.44,.16,.6,[.5,.36,.2]);caj(-1.25+k*.5,.55+y*.8,1.06+y*.25,.38,.12,.52,cl)}
  else for(let k=0;k<14;k++){const cl=MER[hash(i*13+k,sd+5)*9|0];caj(-1.35+hash(k,i)*2.7,2+hash(k,i+7)*.5,.9+(k%4)*.45,.3+.2*hash(k,3),.34,.25,cl)}
  Q(-1.2,1.55,2.55,1.2,1.55,2.95,[1.1,1.05,.95],m3(MER[(i*4+sd+9)%9],1.2));
  const l=F2(0,1.1,0);s.gl.push({x:l[0],y:2.75,z:l[2],c:i%3?'#ffe6b8':'#eaf6ff',s:3.4});if(i%2==0)luzPiso(s,l[0],l[2],5.5,[.42,.36,.26])}
 for(let u=U0+1;u<U1-1;u+=2.6){const a=sobre(w,u),b=sobre(w,u+2.62);for(let j=0;j<4;j++)L.flat(at(a,-6+j*3,4.96),at(a,-3+j*3,4.96),at(b,-3+j*3,4.96),at(b,-6+j*3,4.96),null,j%2?[.2,.2,.21]:[.25,.25,.255]);const q=at(a,0,0);L.box(q[0],q[2],4.72,.12,.2,12.4,Math.atan2(-a.dz,a.dx)*1,[.34,.13,.11])}
 // guirnaldas de lamparitas y banderines cruzando el pasillo
 for(let u=U0+2,i=0;u<U1;u+=4.2,i++){const p=sobre(w,u);for(let k=0;k<=8;k++){const v=-6+k*1.5,y=4.25-.55*Math.sin(k/8*Math.PI),q=at(p,v,y);if(k<8){const q2=at(p,v+1.5,4.25-.55*Math.sin((k+1)/8*Math.PI));L.quad(q,q2,[q2[0],q2[1]+.03,q2[2]],[q[0],q[1]+.03,q[2]],null,[.2,.2,.2]);if(i%2){const m=[(q[0]+q2[0])/2,(q[1]+q2[1])/2-.42,(q[2]+q2[2])/2];L.quad(q,q2,m,m,null,TO[(k+i)%6].map(v=>v*1.3))}}if(!(i%2)&&k%2==0)s.gl.push({x:q[0],y:q[1]-.12,z:q[2],c:['#ffdf9a','#ff9a7a','#9affc0','#9ad0ff'][k/2%4],s:1.6})}}
 for(let u=U0;u<U1;u+=5){const p=sobre(w,u);luzPiso(s,p.x,p.z,8,[.5,.44,.34])}
 // la salida a Roque Sáenz Peña y la entrada: conos y cartel
 for(const u of[U0-3,U1+3]){const p=sobre(w,u);for(const v of[-5.7,5.7]){const q=at(p,v,0);torno(L,q[0],q[2],[[.26,.03,[.8,.3,.05]],[.17,.3,[.9,.9,.85]],[.05,.72,[.9,.35,.05]]],8)}}}

/* ---- HOSPITAL LARCADE: el frente sobre Perón ---- */
{const bh=saco(-848,-775),s=nuevo(-830,-786,60),L=s.L,wh=W.find(w=>w.name=='Hospital Larcade');
 for(const b of BLD)if(b!==bh&&b.p.some((v,i)=>{const n=b.p[(i+1)%b.p.length];return[0,.5].some(t=>cerca(lerp(v.x,n.x,t),lerp(v.z,n.z,t),z=>z.w===wh).d<2.2)}))saco(b.x,b.z);
 // el cuerpo: paredes con las dos bocas del pasaje recortadas, y la losa
 {const p=bh.p,q0=wh.p[1],q1=(()=>{for(let u=wh.len;u>0;u-=.5){const q=sobre(wh,u);if(dentro(p,q.x,q.z))return q}})();for(let i=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length],l=Math.hypot(q.x-a.x,q.z-a.z);if(l<.5)continue;const mx=(a.x+q.x)/2,mz=(a.z+q.z)/2,nx=(q.z-a.z)/l,nz=-(q.x-a.x)/l,k=dentro(p,mx+nx*.4,mz+nz*.4)?-1:1,f=marco(a,q,mx+nx*k*9,mz+nz*k*9),U=v=>{const o=f(0,0,0),e=f(1,0,0),d=(v.x-o[0])*(e[0]-o[0])+(v.z-o[2])*(e[2]-o[2]),h=Math.abs((v.x-o[0])*(e[2]-o[2])-(v.z-o[2])*(e[0]-o[0]));return h<4?d:-99},g=Math.max(U(q0),U(q1)),pr=(u0,u1,y0)=>u1-u0>.05&&pared(s.R,f,u0,u1,0,y0,9.4,[.55,.54,.5],[.3,.3,.29]);if(g>-9&&g<l+9){pr(0,Math.max(0,g-7),0);pr(Math.min(l,g+7),l,0);pr(clamp(g-7,0,l),clamp(g+7,0,l),4.4)}else pr(0,l,[a,q].some(v=>cerca(v.x,v.z,z=>z.w===wh).d<2.2)?4.3:0);if(l>7&&(g<-9||g>l+9))for(let u=2;u<l-2;u+=3.4)for(const y of[1.3,5.8])pared(L,f,u,u+1.6,.06,y,y+1.5,hash(u*3|0,i+y|0)<.5?[.75,.82,.82]:[.07,.09,.11])}techo(L,p,9.4,[.09,.09,.095])}
 const F=marco({x:-855,z:-809.5},{x:-803.5,z:-762},-800,-800),V=.55,PL=[.6,.62,.64],AZ1=[.08,.17,.38],HH=9.8;
 // los paneles blancos de arriba, con las juntas
 for(let u=0;u<56;u+=4)for(let y=4.7;y<HH-.1;y+=1.27){const k=.62+.09*hash(u,y*9|0)+(y<6?.16:0);pared(L,F,u+.04,Math.min(56,u+4)-.04,V,y+.04,y+1.23,m3(PL,k*1.35),m3(PL,k*1.2))}pared(L,F,0,56,V-.05,4.6,HH,[.2,.21,.22]);losa(L,F,0,56,-1,V,HH,.25,[.45,.46,.47]);
 pared(L,F,0,51.6,V-.02,0,4.7,[.62,.6,.56],[.4,.39,.37]);pared(L,F,0,47,V,0,.9,m3(AZ1,.9));for(const u of[51.5,64.5])caja(L,F,u,V+.1,0,.5,3.4,.5,[.85,.2,.15]);
 // la franja azul con el nombre
 pared(L,F,9,F.l,V+.42,3.5,4.75,AZ1,m3(AZ1,.85));losa(L,F,9,F.l,V,V+.42,3.42,.08,[.8,.82,.85]);pared(s.T,F,13,50,V+.45,3.58,4.68,[1.3,1.3,1.3],0,ley(1));
 // cruz arriba a la izquierda
 for(const[a,b,c,d]of[[4.6,5.6,6,9],[3.6,6.6,7,8]])pared(L,F,a,b,V+.08,c,d,[.15,.55,1.1]);s.gl.push({x:F(5,1,0)[0],y:7.5,z:F(5,1,0)[2],c:'#5fb4ff',s:9});
 // ventanas y puertas de planta baja
 for(let u=11;u<46;u+=5){pared(L,F,u,u+3.4,V+.03,1.3,3,hash(u,3)<.65?[.62,.72,.76]:[.1,.13,.15],hash(u,3)<.65?[.42,.5,.56]:[.07,.09,.1]);pared(L,F,u+1.65,u+1.75,V+.05,1.3,3,AZ1)}
 // la guardia: retirada, con alero y luz fría
 pared(L,F,56,F.l,V-.05,4.75,HH-1.6,m3([.56,.53,.47],.9),m3([.56,.53,.47],.6));for(let u=57;u<F.l-2;u+=3.4)pared(L,F,u,u+2.3,V,5.6,7.2,hash(u,1)<.6?[.8,.86,.85]:[.06,.08,.1]);losa(L,F,56,F.l,-1,V,HH-1.6,.2,[.4,.39,.36]);
 pared(L,F,47,51.6,V+.03,0,3.4,[.66,.71,.74],[.5,.55,.58]);pared(L,F,64.4,F.l,V+.03,0,3.4,[.66,.71,.74],[.5,.55,.58]);for(const u of[49.4,67.4]){pared(L,F,u-1.5,u+1.5,V+.06,0,2.5,[.16,.3,.42],[.2,.36,.5]);pared(L,F,u-.05,u+.05,V+.08,0,2.5,[.7,.75,.8])}
 losa(L,F,47,F.l,V,2.3,3.1,.32,[.75,.78,.8]);for(const u of[47.4,51.4,64.6,F.l-.4])caja(L,F,u,2,0,.28,3.1,.28,[.6,.61,.62]);pared(s.T,F,54,63,2.36,3.02,4.2,[1.35,1.35,1.35],0,ley(2));
 for(let u=49;u<F.l;u+=6){const g=F(u,1.8,0);s.gl.push({x:g[0],y:3,z:g[2],c:'#dff1ff',s:6});luzPiso(s,g[0],g[2],6,[.34,.4,.44])}for(let u=6;u<46;u+=8){const g=F(u,1.6,0);luzPiso(s,g[0],g[2],5,[.22,.24,.26])}
 s.amb=[F(31,3.7,0),F(38.5,3.7,0)].map(p=>({x:p[0],z:p[2],h:F.an+Math.PI/2}));for(const o of s.amb)RESERVA.push({x:o.x,z:o.z,h:o.h,m:{l:5,w:2},v:0})}

/* ---- TERRAZAS DE MAYO ---- */
{ABIERTO.push({x:1000,z:-1125,r:34},{x:1045,z:-1080,r:34},{x:1080,z:-1050,r:30},{x:925,z:-1285,r:62});const b=saco(1001,-1313),s=nuevo(985,-1290,125),L=s.L,TC=[.68,.35,.24],CE=[.3,.5,.6],GR1=[.4,.4,.39],HH=11,p=b.p;techo(L,p,HH-.4,[.07,.07,.075]);
 for(let i=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length],l=Math.hypot(q.x-a.x,q.z-a.z);if(l<1)continue;const mx=(a.x+q.x)/2,mz=(a.z+q.z)/2,nx=(q.z-a.z)/l,nz=-(q.x-a.x)/l,k=dentro(p,mx+nx,mz+nz)?-1:1,f=marco(a,q,mx+nx*k*9,mz+nz*k*9),frente=mz>-1260&&l>30,costado=l>60&&mx<960&&mz>-1300,uE=(()=>{const a=f(0,0,0),q=f(1,0,0);return(958.6-a[0])*(q[0]-a[0])+(-1278.8-a[2])*(q[2]-a[2])})(),
   corta=(G,u0,u1,...z)=>{const g0=uE-8.4,g1=uE+8.4;if(u1<=g0||u0>=g1){pared(G,f,u0,u1,...z);return}if(u0<g0)pared(G,f,u0,g0,...z);if(u1>g1)pared(G,f,g1,u1,...z)};
  if(!frente&&!costado){pared(s.R,f,0,l,0,0,4,m3(GR1,.8),m3(GR1,.62));pared(s.R,f,0,l,0,4,HH,m3(TC,.62),m3(TC,.42));for(let u=4;u<l-3;u+=9)pared(L,f,u,u+.12,.04,4,HH,m3(TC,.25));continue}
  if(costado){corta(s.R,0,l,0,0,3.6,m3(GR1,1.1),m3(GR1,.8));for(const e of[-8.4,8.4])caja(L,f,uE+e,.1,0,.6,3.6,.6,[.85,.65,.1]);pared(L,f,uE-8.7,uE+8.7,.3,3.45,4.05,[.9,.7,.12],[.8,.6,.1]);for(let u=0,j=0;u<l;u+=3,j++)pared(s.R,f,u+.03,Math.min(l,u+3)-.03,.05,3.6,HH,m3(TC,1.05+.12*hash(j,4)),m3(TC,.62));pared(L,f,0,l,.02,3.6,HH,m3(TC,.3));
   // las rajas de luz de la pared
   for(let j=0;j<11;j++){const u=22+j*4+hash(j,7),t=(hash(j,8)-.5)*1.2;L.quad(f(u,.1,4.3),f(u+.13,.1,4.3),f(u+t+.13,.1,10.2),f(u+t,.1,10.2),null,[1.35,1.05,.6],[1.1,.8,.45])}
   pared(s.T,f,3,19,.35,7.2,9.4,[1.3,1.3,1.3],0,ley(3));pared(s.T,f,uE-5,uE+5,.35,4.2,5.4,[1.1,1.1,1.1],0,ley(7));for(let u=5;u<l;u+=9){const g=f(u,3,0);luzPiso(s,g[0],g[2],7,[.34,.26,.16])}
   // el estacionamiento
   for(let r=0;r<4;r++)for(let k=0;k<25;k++){const u=-6+k*2.9,v=[3.6,12,20.5,29][r],g=f(u,v,0);if(g[0]>955||cerca(g[0],g[2],soloVias).d<4.4||enEdif(g[0],g[2]))continue;const g1=f(u-1.45,v-2.4,.05),g2=f(u-1.35,v-2.4,.05),g3=f(u-1.35,v+2.4,.05),g4=f(u-1.45,v+2.4,.05);L.flat(g1,g2,g3,g4,null,[.5,.5,.46]);if(hash(k,r+11)<.74)autoBajo(s.C,g[0],g[2],0,Math.atan2(f.n[0],f.n[1])+(hash(k,r)<.5?Math.PI:0),hash(k,r+3)*4|0,AUTOCOL[hash(k,r+5)*AUTOCOL.length|0],1.7,0,1)}
   for(const[u,v]of[[30,4],[50,4],[66,3],[34,17],[52,17],[24,30],[62,28]]){const g=f(u,v,0);if(cerca(g[0],g[2],soloVias).d<2.3)continue;L.box(g[0],g[2],0,.18,9,.18,0,[.3,.31,.32]);L.box(g[0],g[2],9,1.6,.18,.5,f.an,[.9,.9,.85]);s.gl.push({x:g[0],y:8.9,z:g[2],c:'#fff2d4',s:12});luzPiso(s,g[0],g[2],13,[.4,.38,.32])}continue}
  // la entrada: vidrio de dos pisos y el alero grande
  const E0=9,E1=31;pared(L,f,0,E0,0,0,3.6,[1.05,.85,.55],[.8,.62,.4]);pared(L,f,E1,l,0,0,3.6,[1.1,.92,.62],[.85,.66,.42]);
  for(let u=0,j=0;u<l;u+=1.6,j++){if(u>E0-1.6&&u<E1)continue;pared(s.R,f,u+.03,Math.min(l,u+1.6)-.03,.05,4.3,HH,m3(j%5==2?CE:TC,1.15),m3(j%5==2?CE:TC,.68))}pared(L,f,0,l,.0,3.6,HH,[.14,.12,.11]);losa(L,f,0,E0,0,1.6,3.7,.4,GR1);losa(L,f,E1,l,0,1.6,3.7,.4,GR1);
  for(let u=1;u<l;u+=3.1)if(u<E0||u>E1)pared(L,f,u-.08,u+.08,.06,0,3.6,[.08,.08,.08]);
  for(let y=0;y<3;y++)for(let u=E0;u<E1-.1;u+=2.2){if(!y&&u>E0+3.5&&u<E1-5.5)continue;const k=.55+.5*hash(u*3|0,y);pared(L,f,u+.07,u+2.13,.1,y*3.3+.08,y*3.3+3.2,m3([.75,1,1.05],k),m3([.5,.75,.85],k*.8))}pared(L,f,E0,E1,.06,3.7,10,[.05,.06,.07]);pared(L,f,E0,E0+4.3,.06,0,3.7,[.05,.06,.07]);pared(L,f,E1-4.3,E1,.06,0,3.7,[.05,.06,.07]);losa(L,f,E0,E1,.1,1.8,3.8,.35,GR1);for(let u=E0;u<=E1;u+=1.6)caja(L,f,u,1.75,4.15,.05,.95,.05,[.5,.5,.5]);losa(L,f,E0,E1,1.7,1.8,5.1,.07,[.6,.6,.6]);
  losa(L,f,E0-4,E1+3,-2,6,11.4,.7,[.47,.47,.46]);for(let u=E0-2;u<E1+3;u+=1.5)losa(L,f,u,u+.18,.4,5.7,11.2,.2,[.66,.65,.6]);
  for(const u of[E0-1.5,E1+1]){const w=.28,A=f(u-w,1.4,0),B=f(u+w,1.4,0),C=f(u+w+.4,4,11.4),D=f(u-w+.4,4,11.4);L.quad(A,B,C,D,null,[.6,.6,.58],[.75,.75,.72])}
  pared(s.T,f,E0+2,E1-2,.7,8.4,10.6,[1.35,1.35,1.35],0,ley(3));for(let u=E0+2;u<E1;u+=5){const g=f(u,3.5,0);luzPiso(s,g[0],g[2],8,[.45,.42,.32]);s.gl.push({x:g[0],y:10.9,z:g[2],c:'#fff1cf',s:3.2})}for(const u of[4,35,40])if(u<l){const g=f(u,2,0);luzPiso(s,g[0],g[2],7,[.45,.34,.18])}}
 for(const[x,z]of[[960,-1335],[990,-1370],[1020,-1340],[1045,-1325],[1000,-1300]])L.box(x,z,HH-.4,7,1.8,4,.75,[.24,.25,.25]);
 // el tótem alto y la escultura de triángulos de colores, en el jardín de la rotonda
 const X=968,Z=-1239+10.5,an=.35;L.box(X,Z,0,3,.6,3,an,[.35,.35,.34]);L.box(X,Z,.6,1.9,21,1.9,an,[.36,.37,.38]);const c=Math.cos(an),sn=Math.sin(an);for(let k=0;k<4;k++){const a=an+k*Math.PI/2,n=[Math.sin(a),Math.cos(a)],r=[Math.cos(a),-Math.sin(a)],q=(u,y)=>[X+n[0]*1.0+r[0]*u,y,Z+n[1]*1.0+r[1]*u],t=ley(5),G=s.T,o=G.p.length/3;for(const e of[q(-.75,3),q(.75,3),q(.75,19.5),q(-.75,19.5)])G.p.push(...e);G.u.push(t[0],t[3],t[0],t[1],t[2],t[1],t[2],t[3]);for(let i=0;i<4;i++)G.c.push(1.2,1.2,1.2);G.i.push(o,o+1,o+2,o,o+2,o+3)}
 s.gl.push({x:X,y:22.2,z:Z,c:'#ff5a4a',s:6});OBST.push({x:X,z:Z,r:1.7});
 const SX=984,SZ=-1227;L.box(SX,SZ,0,8,.5,2.4,0,[.3,.3,.29]);const TRI=[[-3.8,-.4,.5,5.2,[.75,.1,.45]],[-.9,2.2,.5,3.7,[1,.72,.1]],[1.6,3.9,.5,5.8,[.25,.6,.2]],[-2.4,1.1,.5,2.9,[.95,.4,.1]]];TRI.forEach(([a,b,y,h,c],i)=>{const m=lerp(a,b,i%2?.8:.25),z=SZ-.7+i*.4;for(const e of[0,.3]){const A=[SX+a,y,z+e],B=[SX+b,y,z+e],C=[SX+m,h,z+e];L.quad(A,B,C,C,null,m3(c,1.15),m3(c,.8))}L.quad([SX+b,y,z],[SX+b,y,z+.3],[SX+m,h,z+.3],[SX+m,h,z],null,m3(c,.5));L.quad([SX+a,y,z],[SX+a,y,z+.3],[SX+m,h,z+.3],[SX+m,h,z],null,m3(c,.6))});luzPiso(s,SX,SZ,9,[.4,.36,.3]);for(const x of[-2.5,0,2.5])OBST.push({x:SX+x,z:SZ,r:1.5})}

/* Un pasaje techado: piso, cielo raso con luces y, a cada lado, un módulo cada tantos metros. en(x,z) dice si está adentro */
const techado=(s,w,en,o)=>{const L=s.L,at=(p,v,y)=>[p.x-p.dz*v,y,p.z+p.dx*v],P=[];for(let u=0;u<=w.len;u+=.5){const p=sobre(w,u);if(en(p.x,p.z))P.push(u)}const U0=P[0],U1=P[P.length-1],B=w.hw+1.75,pas=1.5;
 for(let u=U0-(o.an||0),k=0;u<U1+(o.an||0);u+=pas,k++){const a=sobre(w,clamp(u,0,w.len)),b=sobre(w,clamp(u+pas+.05,0,w.len));for(let j=0;j<4;j++){const v0=-B+j*B/2,v1=v0+B/2;L.flat(at(a,v0,.035),at(a,v1,.035),at(b,v1,.035),at(b,v0,.035),null,o.piso(k,j));if(u>=U0&&u<U1)L.flat(at(a,v0,o.H),at(a,v1,o.H),at(b,v1,o.H),at(b,v0,o.H),null,o.techo)}}
 for(let u=U0+2;u<U1-1;u+=o.luz||5){const a=sobre(w,u-1.1),b=sobre(w,u+1.1);for(const v of[-B*.45,B*.45])L.flat(at(a,v-.18,o.H-.04),at(a,v+.18,o.H-.04),at(b,v+.18,o.H-.04),at(b,v-.18,o.H-.04),null,[1.35,1.35,1.3]);const p=sobre(w,u);luzPiso(s,p.x,p.z,7.5,o.br||[.4,.4,.38]);s.gl.push({x:p.x,y:o.H-.2,z:p.z,c:'#f4f8ff',s:3})}
 for(const sd of[-1,1])for(let u=U0+.3,i=0;u<U1-o.mod*.7;u+=o.mod,i++){const p=sobre(w,u),q=sobre(w,Math.min(U1,u+o.mod)),A=at(p,B*sd,0),C=at(q,B*sd,0),l=Math.hypot(C[0]-A[0],C[2]-A[2]);if(l<1)continue;const dx=(C[0]-A[0])/l,dz=(C[2]-A[2])/l,nx=dz*-sd*-1,nz=dx*sd*-1;/* hacia el pasillo */const m=sobre(w,Math.min(U1,u+o.mod/2)),sg=((m.x-A[0])*nx+(m.z-A[2])*nz)>0?1:-1,F=(a,v,y)=>[A[0]+dx*a+nx*sg*v,y,A[2]+dz*a+nz*sg*v];F.an=Math.atan2(-dz,dx);F.rev=(dx*nz*sg-dz*nx*sg)<0;o.lado(F,l,i,sd)}return{U0,U1,at}};
/* ---- adentro del shopping: vidrieras, columnas y plantas ---- */
{const s=nuevo(972,-1292,75),L=s.L,w=W.find(w=>w.name=='Terrazas de Mayo'),B=BLD.reduce((m,q)=>Math.hypot(q.x-1001,q.z+1313)<Math.hypot(m.x-1001,m.z+1313)?q:m),en=(x,z)=>dentro(B.p,x,z),LOC=[['MODA ESTE',[.75,.2,.35]],['ZAPA CLUB',[.1,.35,.75]],['CASA NORTE',[.75,.5,.12]],['LIBRERÍA PATIO',[.15,.5,.3]],['ÓPTICA LUZ',[.2,.55,.65]],['JUGUETÓN',[.85,.35,.1]],['PERFUMES SUR',[.5,.25,.6]],['CAFÉ TERRAZA',[.45,.28,.15]]],
 TX=tex(cv(1024,1024,g=>LOC.forEach(([t,c],i)=>{const y=i*128;g.fillStyle='#'+c.map(v=>Math.round(v*255*.55).toString(16).padStart(2,'0')).join('');g.fillRect(0,y,1024,128);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='600 84px '+TIP;g.fillText(t,512,y+68)}))),CAR=new Geo,MER=[[.8,.2,.25],[.2,.35,.7],[.9,.85,.75],[.15,.15,.17],[.85,.6,.2],[.3,.6,.4],[.7,.5,.7]];
 const R1=techado(s,w,en,{H:4.6,an:1,mod:6.6,luz:5.2,br:[.2,.2,.185],techo:[.42,.42,.41],piso:(k,j)=>(k+j)%2?[.47,.46,.44]:[.39,.38,.355],lado:(F,l,i,sd)=>{const n=(i*3+(sd>0?4:0))%8,c=LOC[n][1],Q=(a0,a1,v0,v1,y0,y1,k,k2)=>L.quad(F(a0,v0,y0),F(a1,v1,y0),F(a1,v1,y1),F(a0,v0,y1),null,k,k2||k),cj=(a,v,y,W_,H_,D_,k)=>{const q=F(a,v,0);L.box(q[0],q[2],y,W_,H_,D_,F.an,k)};
   // fondo del local, vidriera con maniquíes o estantes, dintel con el nombre
   Q(0,l,-3,-3,0,3.6,m3(mz(c,[1,1,1],.55),.75),m3(mz(c,[1,1,1],.7),1.05));for(const e of[.02,l-.02])L.quad(F(e,0,0),F(e,-3,0),F(e,-3,3.6),F(e,0,3.6),null,m3(c,.5),m3(c,.7));L.flat(F(0,0,.05),F(l,0,.05),F(l,-3,.05),F(0,-3,.05),null,[.6,.52,.42]);L.flat(F(0,0,3.6),F(l,0,3.6),F(l,-3,3.6),F(0,-3,3.6),null,[1.05,1.03,.98]);Q(0,l,0,0,3.35,4.6,m3(c,.35),m3(c,.5));
   {const t=[.004,1-(n+1)/8+.004,.996,1-n/8-.004],a=l*.12,b=l*.88,U=F.rev?[t[2],t[1],t[0],t[3]]:t;CAR.quad(F(a,.06,3.5),F(b,.06,3.5),F(b,.06,4.35),F(a,.06,4.35),U,[1.5,1.5,1.5])}
   cj(0,.05,0,.5,4.6,.5,[.8,.79,.76]);for(let k=1;k<4;k++)cj(l*k/4,0,0,.05,3.35,.06,[.2,.2,.21]);cj(l/2,0,0,l,.35,.12,m3(c,.45));
   if(n%2)for(let k=0;k<5;k++){const a=l*(k+.6)/5.2,k1=MER[(k+i*2)%7];cj(a,-.7,.35,.34,.75,.22,MER[(k*3+i)%7]);cj(a,-.7,1.1,.46,.62,.26,k1);cj(a,-.7,1.76,.18,.24,.2,[.82,.72,.62])}
   else for(let y=0;y<3;y++){cj(l/2,-2.6,.7+y*.8,l*.9,.05,.5,[.75,.72,.66]);for(let k=0;k<9;k++)cj(l*(k+.7)/9.4,-2.55,.75+y*.8,.32,.28+.3*hash(k,i+y),.3,MER[hash(k*7+y,i)*7|0])}
   if(i%2){const q=F(0,.75,0);L.box(q[0],q[2],0,.55,.6,.55,F.an,[.86,.85,.82]);for(let k=0;k<5;k++)L.box(q[0]+Math.sin(k*2)*.16,q[2]+Math.cos(k*2)*.16,.6,.34,.9-.1*k,.34,k,[.07+.02*k,.26+.03*k,.09])}}});
 const mc=CAR.mesh(mb({map:TX,...DS}));mc.frustumCulled=false;s.extra=mc;
 // la calle interna hasta la rampa: asfalto, flechas y conos
 const at=R1.at;for(let u=R1.U1;u<w.len-3;u+=2){const a=sobre(w,u),b=sobre(w,u+2.05),x=(a.x+b.x)/2;if(x<938&&x>902)continue;L.flat(at(a,-6.3,.03),at(a,6.3,.03),at(b,6.3,.03),at(b,-6.3,.03),null,[.29,.29,.3]);if(((u/2)|0)%4==0&&x>938)for(const m of[-1,1]){const h=(f,v)=>[a.x+a.dx*f-a.dz*v,.06,a.z+a.dz*f+a.dx*v];L.flat(h(1.7,0),h(.2,1.5*m),h(-.5,1.5*m),h(1,0),null,[1.1,.85,.15])}}
 // rampa y losa del primer piso del estacionamiento
 const Rr=RAMPAS[0],X=(t,v,y)=>[Rr.x+Rr.dx*t-Rr.dz*v,y,Rr.z+Rr.dz*t+Rr.dx*v],Hh=t=>Rr.h*smo(0,1,t/Rr.l)+(t>Rr.m-Rr.b?Rr.lab*((t-Rr.m+Rr.b)/Rr.b)**1.6:0),HO=[.5,.49,.47],an=Math.atan2(-Rr.dz,Rr.dx);
 for(let t=0;t<Rr.m;t+=1){const a=Hh(t),b=Hh(t+1),c=t>=Rr.l&&t<Rr.m-Rr.b?[.36,.36,.36]:(t|0)%2?[.42,.41,.4]:[.38,.37,.36];L.quad(X(t,-6.6,a+.03),X(t+1,-6.6,b+.03),X(t+1,6.6,b+.03),X(t,6.6,a+.03),null,c);if(t>4){L.quad(X(t,-6.6,a-.45),X(t+1,-6.6,b-.45),X(t+1,6.6,b-.45),X(t,6.6,a-.45),null,m3(HO,.55))}for(const m of[-1,1]){L.quad(X(t,m*6.6,Math.max(0,a-.45)),X(t+1,m*6.6,Math.max(0,b-.45)),X(t+1,m*6.6,b+.95),X(t,m*6.6,a+.95),null,HO,m3(HO,1.25));L.quad(X(t,m*6.55,a+.7),X(t+1,m*6.55,b+.7),X(t+1,m*6.55,b+.95),X(t,m*6.55,a+.95),null,(t|0)%2?[.9,.7,.1]:[.1,.1,.1])}}
 for(const t of[12,19,26,32])for(const v of[-6,0,6]){const q=X(t,v,0);if(cerca(q[0],q[2],z=>!!z.w&&z.w.name!='Terrazas de Mayo').d<1)continue;L.box(q[0],q[2],0,.6,Hh(t)-.4,.6,an,HO)}L.quad(X(Rr.m,-6.6,0+Rr.h-.4),X(Rr.m,6.6,Rr.h-.4),X(Rr.m,6.6,Rr.h+Rr.lab+.03),X(Rr.m,-6.6,Rr.h+Rr.lab+.03),null,[1.1,.8,.12]);
 for(let k=0;k<12;k++)L.quad(X(Rr.m+.02,-6.6+k*1.1,Rr.h-.4),X(Rr.m+.02,-6.05+k*1.1,Rr.h-.4),X(Rr.m+.02,-5.5+k*1.1,Rr.h+Rr.lab),X(Rr.m+.02,-6.05+k*1.1,Rr.h+Rr.lab),null,[.07,.07,.07]);
 for(const t of[17,27])for(const v of[-6.3,6.3]){const q=X(t,v,0);L.box(q[0],q[2],Rr.h,.14,4.4,.14,0,[.4,.41,.42]);L.box(q[0],q[2],Rr.h+4.3,.5,.12,1.2,an,[1.2,1.2,1.1]);s.gl.push({x:q[0],y:Rr.h+4.2,z:q[2],c:'#fff2d4',s:9})}
 for(let t=18;t<29;t+=2.8)for(const v of[-4.6,4.6]){const a=X(t,v-1.9,Rr.h+.06),b=X(t+.1,v-1.9,Rr.h+.06),c=X(t+.1,v+1.9,Rr.h+.06),d=X(t,v+1.9,Rr.h+.06);L.quad(a,b,c,d,null,[.75,.74,.7])}
 for(const t of[4,15,26])for(const v of[0]){const q=X(t,v,0);luzPiso(s,q[0],q[2],1,[0,0,0])}
 // zona de caída, con pallets y gomas apiladas a los costados
 for(const x of[892,884,876])for(const z of[-1267.5]){for(let k=0;k<4;k++)torno(L,x+(k%2)*.8,z-(k>1?.9:0),[[.42,0,[.05,.05,.055]],[.46,.14,[.07,.07,.075]],[.42,.28,[.05,.05,.055]],[.46,.42,[.07,.07,.075]],[.42,.56,[.05,.05,.055]],[.46,.7,[.6,.08,.06]],[.42,.84,[.05,.05,.055]]],9)}
 for(const x of[900,884,866])luzPiso(s,x,-1259,9,[.42,.38,.28]);
 // la pista de derrape: asfalto, borde pintado y marcas viejas
 for(const q of W.filter(q=>q.name=='Playa del shopping')){for(let u=0;u<q.len;u+=2){const a=sobre(q,u),b=sobre(q,Math.min(q.len,u+2.06)),h=q.hw+1.6,at2=(p,v,y)=>[p.x-p.dz*v,y,p.z+p.dx*v];L.flat(at2(a,-h,.03),at2(a,h,.03),at2(b,h,.03),at2(b,-h,.03),null,[.27,.27,.28]);if(q.hw>4.3)for(const m of[-1,1])if(cerca(a.x-a.dz*m*h,a.z+a.dx*m*h,z=>!!z.w&&z.w.name==q.name&&z.w!==q).d>.4)L.flat(at2(a,m*h,.055),at2(a,m*(h-.35),.055),at2(b,m*(h-.35),.055),at2(b,m*h,.055),null,(u/2|0)%2?[.85,.84,.8]:[.7,.08,.06])}}
 for(const[x,z]of[[890,-1286],[912,-1295],[934,-1286],[912,-1277]])luzPiso(s,x,z,12,[.42,.4,.34]);
 for(const[x,z,n]of[[899,-1286,5],[908,-1286,4],[917,-1286,6],[926,-1286,5]])for(let k=0;k<n;k++)torno(L,x+Math.sin(k*2.4)*.95,z+Math.cos(k*2.4)*.95,[[.42,0,[.05,.05,.055]],[.46,.2,[.07,.07,.075]],[.42,.4,[.05,.05,.055]],[.46,.6,[.7,.7,.68]],[.42,.8,[.05,.05,.055]]],9)}

/* ---- adentro del hospital: el pasillo de la guardia ---- */
{const s=nuevo(-826,-780,45),L=s.L,w=W.find(w=>w.name=='Hospital Larcade'),B=BLD.reduce((m,q)=>Math.hypot(q.x+848,q.z+775)<Math.hypot(m.x+848,m.z+775)?q:m),en=(x,z)=>dentro(B.p,x,z),CE=[.34,.52,.53],BL=[.58,.61,.61],AZ=[.12,.32,.62];
 techado(s,w,en,{H:4.2,an:7,mod:5,luz:4.4,br:[.17,.2,.2],techo:[.42,.45,.45],piso:(k,j)=>(k%6==0||j==1&&k%2)?[.28,.4,.42]:[.42,.46,.46],lado:(F,l,i,sd)=>{const Q=(a0,a1,v,y0,y1,k,k2)=>L.quad(F(a0,v,y0),F(a1,v,y0),F(a1,v,y1),F(a0,v,y1),null,k,k2||k),cj=(a,v,y,W_,H_,D_,k)=>{const q=F(a,v,0);L.box(q[0],q[2],y,W_,H_,D_,F.an,k)};
   Q(0,l,0,0,1.3,m3(CE,.85),CE);Q(0,l,0,1.3,4.2,m3(BL,.95),m3(BL,.8));Q(0,l,.03,1.26,1.4,AZ);cj(l/2,.12,.95,l,.12,.08,[.75,.6,.4]);
   const t=(i*3+(sd>0?1:0))%4;if(t==0){Q(l*.25,l*.7,.05,0,2.5,[.7,.78,.8],[.8,.88,.9]);Q(l*.47,l*.48,.07,0,2.5,[.2,.25,.3]);for(const a of[.3,.52])Q(l*a,l*(a+.13),.08,1.4,2.1,[1.1,1.15,1.1]);Q(l*.3,l*.65,.1,2.65,3.05,[1.2,.25,.2])}
   else if(t==1){for(let k=0;k<4;k++){const a=l*.18+k*.8;cj(a,.65,.42,.6,.07,.55,AZ);cj(a,.4,.5,.6,.55,.07,AZ);cj(a,.65,0,.06,.42,.4,[.4,.42,.44])}Q(l*.2,l*.7,.05,2,2.9,[.95,.95,.9],[.85,.9,.95]);Q(l*.24,l*.42,.07,2.15,2.75,[.2,.5,.75])}
   else if(t==2){cj(l*.5,.85,.62,2,.12,.85,[.92,.93,.93]);cj(l*.5,.85,.74,1.9,.1,.8,[.5,.75,.8]);cj(l*.5-.8,.85,.84,.35,.1,.6,BL);for(const e of[-.9,.9])cj(l*.5+e,.85,0,.06,.62,.7,[.55,.57,.6]);cj(l*.5+1.35,.5,0,.05,1.9,.05,[.7,.72,.75]);cj(l*.5+1.35,.5,1.65,.2,.32,.08,[.85,.9,.75])}
   else{cj(l*.5,.55,0,2.6,1.05,.7,m3(BL,.9));cj(l*.5,.6,1.05,2.7,.06,.85,AZ);cj(l*.35,.5,1.11,.5,.4,.06,[.08,.1,.12]);Q(l*.2,l*.8,.05,1.6,2.9,[.95,1.1,1.1],[.75,.9,.9])}
   cj(0,.1,0,.22,4.2,.22,m3(BL,.75))}})}

/* ---- ESTACIÓN GENERAL LEMOS ---- */
{saco(1004,-1121);const s=nuevo(1045,-1085,95),L=s.L,A={x:1013,z:-1113.5},B={x:1142,z:-1003.5};const f=marco(A,B,1000,-1090),D=f(10,0,0)[0]>f(0,0,0)[0]?1:-1;// v>0: lado de Illia
 const O=D>0?0:f.l,U=d=>O+D*d,F=(d,v,y)=>f(U(d),v,y);F.l=f.l;F.an=f.an;F.n=f.n;const AZ1=[.1,.27,.58],GRI=[.36,.36,.35],AMA=[.95,.72,.1],LAR=88;
 const v2=-4.2;// eje de la otra vía
 for(const[v0,v1,e]of[[1.75,5.4,1],[v2-5.6,v2-1.75,-1]]){const bo=e>0?v0:v1,ex=e>0?v1:v0;
  for(let d=0;d<LAR;d+=11){L.flat(F(d,v0,1),F(d+11,v0,1),F(d+11,v1,1),F(d,v1,1),null,[.3,.29,.27]);const y=[bo,bo+e*.42];L.flat(F(d,y[0],1.02),F(d+11,y[0],1.02),F(d+11,y[1],1.02),F(d,y[1],1.02),null,AMA);L.quad(F(d,bo,0),F(d+11,bo,0),F(d+11,bo,1),F(d,bo,1),null,[.16,.16,.15],AMA);L.quad(F(d,ex,0),F(d+11,ex,0),F(d+11,ex,1),F(d,ex,1),null,GRI);
   // reja celeste del lado de afuera
   L.quad(F(d,ex,1),F(d+11,ex,1),F(d+11,ex,1.35),F(d,ex,1.35),null,m3(AZ1,1));for(let q=0;q<11;q+=.55)caja(L,F,d+q,ex-e*.06,1.35,.05,1,.05,m3(AZ1,.9))}
  L.quad(F(LAR,v0,0),F(LAR,v1,0),F(LAR,v1,1),F(LAR,v0,1),null,GRI);
  // techo azul de chapa con columnas
  for(let d=4;d<66;d+=7){const c=(v0+v1)/2+e*.9;for(const q of[0])caja(L,F,d,c,1,.2,3.3,.2,m3(AZ1,.9));const a=F(d-3.5,bo-e*.1,4.75),b=F(d+3.5,bo-e*.1,4.75),g=F(d+3.5,ex+e*.3,4.25),h=F(d-3.5,ex+e*.3,4.25),up=q=>[q[0],q[1]+.16,q[2]];L.flat(a,b,g,h,null,[.3,.4,.55]);L.flat(up(a),up(b),up(g),up(h),null,m3(AZ1,.6));L.quad(a,b,up(b),up(a),null,m3(AZ1,1.5));L.quad(h,g,up(g),up(h),null,m3(AZ1,1.2));const l=F(d,c-e*1.3,0);s.gl.push({x:l[0],y:4.35,z:l[2],c:'#eaf5ff',s:6});L.box(l[0],l[2],4.35,1.4,.08,.2,f.an,[1.3,1.35,1.4])}
  for(const d of[18,46]){const t=ley(4),q=(a,y)=>F(a,ex-e*.12,y),q2=(a,y)=>F(a,ex-e*.2,y),fl=(D>0)==(e>0);for(const[Q,v]of[[q,fl],[q2,!fl]]){const a=v?d:d+6,b=v?d+6:d;s.T.quad(Q(a,2.5),Q(b,2.5),Q(b,3.35),Q(a,3.35),t,[1.2,1.2,1.2])}}for(const d of[11,25,39,53])caja(L,F,d,(v0+v1)/2+e*.4,1.42,2,.1,.5,[.4,.42,.44])}
 // la cabecera: hall con alero, boletería iluminada y molinetes
 const H0=-19,H1=-4,Va=8.5,Vb=-12,esq=[[H0,Vb],[H1,Vb],[H1,Va],[H0,Va]].map(([d,v])=>{const q=F(d,v,0);return{x:q[0],z:q[2]}});
 for(let i=0;i<4;i++){const a=esq[i],b=esq[(i+1)%4],cx=(esq[0].x+esq[2].x)/2,cz=(esq[0].z+esq[2].z)/2,mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,w=marco(a,b,mx*2-cx,mz*2-cz),W2=w.l;
  if(i==1){for(let u=0;u<W2;u+=5)pared(L,w,u+.2,u+2.4,0,0,2.8,[.5,.51,.49],[.4,.41,.4])}else{pared(L,w,0,W2,0,0,.7,[.5,.5,.48],[.4,.4,.38]);for(let u=.3;u<W2-.5;u+=2.4)pared(L,w,u,Math.min(W2-.1,u+2.2),.02,.7,3.3,m3([.62,.63,.57],.7+.5*hash(u*5|0,i)),m3([.42,.44,.42],.8));for(let u=.3;u<W2-.5;u+=2.4){const h1=hash(u*7|0,i+3);if(h1<.55){const o=u+.3+h1*1.6;pared(L,w,o,o+.42,.03,.7,1.95,[.1,.1,.12]);pared(L,w,o+.1,o+.32,.03,1.97,2.25,[.2,.15,.12])}else if(h1>.8)pared(L,w,u+.4,u+1.7,.03,1.3,2.5,[.1,.35,.4],[.12,.45,.5]);pared(L,w,u,Math.min(W2-.1,u+2.2),.035,2.6,2.68,[.2,.21,.22])};pared(L,w,0,W2,-.05,0,3.6,[.2,.21,.22])}
  pared(L,w,-1.6,W2+1.6,1.65,3.5,4.9,AZ1,m3(AZ1,.8));const n=Math.min(W2,16);pared(s.T,w,W2/2-n/2,W2/2+n/2,1.7,3.65,4.75,[1.3,1.3,1.3],0,ley(4));for(let u=2;u<W2;u+=5){const g=w(u,1.2,0);s.gl.push({x:g[0],y:3.3,z:g[2],c:'#fff4dc',s:6});luzPiso(s,g[0],g[2],6,[.38,.36,.3])}
  L.flat(w(-1.6,1.65,3.5),w(W2+1.6,1.65,3.5),w(W2,-1,3.5),w(0,-1,3.5),null,[.7,.7,.66])}
 techo(L,esq.map(q=>{const cx=(esq[0].x+esq[2].x)/2,cz=(esq[0].z+esq[2].z)/2;return{x:cx+(q.x-cx)*1.13,z:cz+(q.z-cz)*1.16}}),4.9,[.12,.13,.14]);
 // paragolpes de vía
 for(const v of[0,v2]){caja(L,F,-1.2,v,.3,.5,1,2.4,[.65,.1,.08]);caja(L,F,-1.5,v,.75,.12,.35,2.5,[.85,.85,.8])}
 // el tren amarillo, con los galones rojos y blancos en la trompa
 const tren=(v,d0,n)=>{for(let k=0;k<n;k++){const a=d0+k*17.4,b=a+16.8,w=1.38,CR1=[.85,.72,.45],NR1=[1.05,.52,.05];for(const m of[-1,1]){const q=(y0,y1,c,h,o=0)=>L.quad(F(a,v+m*(w+o),y0),F(b,v+m*(w+o),y0),F(b,v+m*(w+o),y1),F(a,v+m*(w+o),y1),null,c,h||c);q(.45,1.0,[.06,.06,.06]);q(1.0,2.0,m3(NR1,.8),m3(NR1,.75));q(2.0,3.05,m3(NR1,.75));q(3.05,3.75,m3(CR1,.6),m3(CR1,.4));q(1.35,1.5,[.75,.75,.7],0,.012);
    for(let i=0;i<9;i++){const u=a+.8+i*1.75,pu=i%4==2;L.quad(F(u,v+m*(w+.02),pu?1.05:2),F(u+1.3,v+m*(w+.02),pu?1.05:2),F(u+1.3,v+m*(w+.02),2.95),F(u,v+m*(w+.02),2.95),null,pu?[.55,.53,.48]:[.95,.85,.6],pu?[.85,.78,.58]:[.75,.68,.5])}}
   L.flat(F(a,v-w,3.75),F(b,v-w,3.75),F(b,v+w,3.75),F(a,v+w,3.75),null,[.16,.16,.17]);
   for(const[d,e]of[[a,-1],[b,1]]){L.quad(F(d,v-w,.45),F(d,v+w,.45),F(d,v+w,3.75),F(d,v-w,3.75),null,[.6,.52,.36],[.45,.38,.26]);const g=d+e*.03;for(const m of[-1,1])L.quad(F(g,v+m*.55,2.3),F(g,v+m*1.2,2.3),F(g,v+m*1.2,3.1),F(g,v+m*.55,3.1),null,[.08,.1,.12]);L.quad(F(g,v-.4,.7),F(g,v+.4,.7),F(g,v+.4,3.2),F(g,v-.4,3.2),null,[.07,.08,.12]);
    if(k==0&&e<0||k==n-1&&e>0){for(let i=0;i<5;i++)for(const m of[-1,1]){const y=.62+i*.3;L.quad(F(g+e*.02,v,y),F(g+e*.02,v+m*w*.96,y-.0-.42+.3),F(g+e*.02,v+m*w*.96,y+.03+.15-.15),F(g+e*.02,v,y+.15),null,i%2?[.9,.88,.82]:[.8,.07,.05])}for(const m of[-1,1]){const l=F(g+e*.15,v+m*1,0);s.gl.push({x:l[0],y:1.25,z:l[2],c:e<0?'#fff6d8':'#ff2a1a',s:4})}}}}};
 tren(0,2,3);tren(v2,24,3);
 // la vereda de la cabecera
 for(let v=-15;v<11;v+=3)for(let d=-24;d<-1;d+=3){const c=.24+.05*hash(d,v);L.flat(F(d+.04,v+.04,.04),F(d+2.96,v+.04,.04),F(d+2.96,v+2.96,.04),F(d+.04,v+2.96,.04),null,[c*1.08,c*1.04,c])}
}

/* ---- LA CONCESIONARIA de Gaspar Campos y Balbín, mirando fotos de la esquina: galpón de estructura gris con banda de
   ventanas arriba, techo blanco a cuatro aguas, marquesina roja, techito curvo al frente, pantalla, banderas y el tanque
   sobre la torre. El nombre es inventado. ---- */
const LU2=[['BALBÍN AUTOMOTORES','#ffffff','#7d1420'],['USADOS · TOMAMOS TU AUTO','#ffffff','#c5121f'],['BA','#ffffff','#7d1420'],['BALBÍN','#c5121f','#f1f1ee']],
 LT2=tex(cv(1024,512,g=>LU2.forEach(([t,c,f],i)=>{const y=i*128;g.fillStyle=f;g.fillRect(0,y,1024,128);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='700 '+(i==1?66:88)+'px '+TIP;g.save();g.translate(512,y+68);g.scale(Math.min(930/g.measureText(t).width,i==2?3:1.3),1);g.fillText(t,0,0);g.restore()}))),MU=mb({map:LT2,...DS}),l2=i=>[.004,1-(i+1)/4+.008,.996,1-i/4-.008];
{saco(-957,901);const s=nuevo(-952,902,45),L=s.L,GR=[.42,.45,.47],GR2=[.26,.28,.3],RJ=[.5,.07,.1],BL=[.95,.95,.93];
 ABIERTO.push({x:-958,z:900,r:32});SINARB.push({x:-936,z:904,r:13},{x:-950,z:913,r:13},{x:-966,z:914,r:9},{x:-921,z:912,r:9});
 // playón de hormigón
 const PL=[[-926.5,911],[-931,905.6],[-942,896.4],[-956,884],[-972,884],[-984,900],[-984,914.6],[-929,913.4]].map(([x,z])=>({x,z}));techo(L,PL,.14,[.4,.39,.37]);for(let i=0;i<PL.length;i++){const a=PL[i],b=PL[(i+1)%PL.length];L.quad([a.x,0,a.z],[b.x,0,b.z],[b.x,.14,b.z],[a.x,.14,a.z],null,[.62,.5,.12])}
 for(let i=0;i<9;i++)L.flat([-980+i*5.4,.15,909.2],[-979.9+i*5.4,.15,909.2],[-979.9+i*5.4,.15,914],[-980+i*5.4,.15,914],null,[.6,.6,.57]);
 const x0=-974,x1=-945,z0=890.5,z1=906.5,H=6.4,E=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(([x,z])=>({x,z})),cx=(x0+x1)/2,cz=(z0+z1)/2;
 L.flat([x0,.2,z0],[x1,.2,z0],[x1,.2,z1],[x0,.2,z1],null,[.86,.85,.8]);
 for(let i=0;i<4;i++){const a=E[i],b=E[(i+1)%4],mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,f=marco(a,b,mx*2-cx,mz*2-cz),W=f.l,vid=i==1||i==2;
  if(vid){// vidriera: parantes finos, adentro se ve todo prendido
   for(let u=0;u<=W+.01;u+=W/Math.round(W/3.2)){caja(L,f,u,0,0,.09,4.3,.12,GR2);}caja(L,f,W/2,0,4.25,W,.12,.16,GR2);caja(L,f,W/2,0,2.7,W,.05,.08,GR2);caja(L,f,W/2,0,.1,W,.16,.2,GR2)}
  else{pared(s.R,f,0,W,0,0,4.3,[.6,.6,.58],[.5,.5,.48]);pared(L,f,0,W,-.12,.2,4.3,[1.02,1,.94],[.9,.88,.82])}
  // banda de arriba: ventanas corridas entre vigas grises
  pared(L,f,0,W,.02,4.3,4.75,GR,GR);pared(L,f,0,W,.02,5.7,H,m3(GR,1.1),GR);for(let u=0;u<W-.1;u+=W/Math.round(W/1.6)){pared(L,f,u+.05,u+W/Math.round(W/1.6)-.05,.01,4.75,5.7,[.5,.62,.68],[.72,.78,.76])}pared(L,f,0,W,-.03,4.7,5.75,GR2);
  for(const u of[0,W])caja(L,f,u,0,0,.42,H,.42,GR);caja(L,f,W/2,.25,H-.15,W+1.1,.3,.7,m3(GR,1.25));
  if(i==1){pared(s.U,f,2,9.4,.22,2.75,4.2,[1.5,1.5,1.5],0,l2(1));}
  if(i==2){pared(s.U,f,W-13,W-1,.24,4.36,5.66,[1.25,1.25,1.25],0,l2(0));pared(s.U,f,2,9,.2,2.85,4.15,[1.45,1.45,1.45],0,l2(1))}}
 // techo blanco a cuatro aguas
 {const e=.55,y0=H+.02,y1=H+2.5,A=[x0-e,y0,z0-e],B=[x1+e,y0,z0-e],C=[x1+e,y0,z1+e],D=[x0-e,y0,z1+e],P=[x0+9,y1,cz],Q=[x1-9,y1,cz];L.quad(D,C,Q,P,null,[.62,.63,.63],[.8,.8,.8]);L.quad(B,A,P,Q,null,[.4,.41,.42],[.5,.5,.5]);L.quad(C,B,Q,Q,null,[.66,.67,.67],[.84,.84,.84]);L.quad(A,D,P,P,null,[.4,.4,.42],[.5,.5,.5])}
 L.flat([x0,4.28,z0],[x1,4.28,z0],[x1,4.28,z1],[x0,4.28,z1],null,[.8,.8,.76]);for(let x=x0+3;x<x1;x+=4.6)for(const z of[z0+4,z1-3.6]){L.flat([x-1,4.24,z-.18],[x+1,4.24,z-.18],[x+1,4.24,z+.18],[x-1,4.24,z+.18],null,[1.6,1.6,1.55]);s.gl.push({x,y:4.15,z,c:'#fff8ea',s:3})}
 // escritorios y autos en exposición
 for(const[x,z]of[[-969,894],[-963,894],[-957,894]]){L.box(x,z,.2,1.6,.74,.8,0,[.7,.68,.64]);L.box(x,z-.1,.94,.5,.34,.05,0,[.05,.06,.07])}
 autoBajo(s.C,-949.6,902.6,.2,.5,1,[.62,.06,.05],1.72,0,0);autoBajo(s.C,-955.6,902.4,.2,.5,0,[.75,.76,.77],1.7,0,0);autoBajo(s.C,-962,902.4,.2,.5,2,[.06,.16,.4],1.72,0,0);autoBajo(s.C,-950,896.4,.2,1.2,3,[.1,.1,.11],1.74,0,0);
 // marquesina del frente: columnas dobles, cartel rojo y techito curvo de policarbonato
 {const a={x:-937.4,z:900.2},b={x:-937.4,z:910.6},f=marco(a,b,-920,905),W=f.l;for(const u of[.4,W-.4])for(const v of[-.3,-6.8])for(const d of[-.22,.22])torno(L,f(u+d,v,0)[0],f(u+d,v,0)[2],[[.1,0,GR],[.1,4,GR]],8);
  caja(L,f,W/2,0,3.72,W+.6,1.05,.3,RJ);pared(s.U,f,.5,W-.5,.18,3.82,4.68,[1.35,1.35,1.35],0,l2(0));for(const u of[0,W])caja(L,f,u,-3.6,3.95,.16,.3,7.2,GR2);
  {const p=f(-.1,.24,4.25);torno(L,p[0],p[2],[[.02,3.6,RJ],[.02,3.62,RJ]],6)}
  const n=7;for(let i=0;i<n;i++){const v0=1.6-i*9/n,v1=1.6-(i+1)*9/n,y=v=>4.95+.95*Math.sin(clamp((1.6-v)/9,0,0)*Math.PI*.62);L.flat(f(-.8,v0,y(v0)),f(W+.8,v0,y(v0)),f(W+.8,v1,y(v1)),f(-.8,v1,y(v1)),null,[.74,.75,.7]);for(let u=-.8;u<=W+.81;u+=(W+1.6)/6){const q=(d,v,e)=>f(u+d,v,y(v)+e);L.quad(q(-.05,v0,-.12),q(-.05,v1,-.12),q(-.05,v1,.03),q(-.05,v0,.03),null,GR2);}}
  for(const u of[2.4,5.2,8])for(const v of[-1.6,-5]){const p=f(u,v,0);L.box(p[0],p[2],4.5,.7,.08,.7,0,[1.6,1.6,1.5]);s.gl.push({x:p[0],y:4.4,z:p[2],c:'#fff6e2',s:4})}
  luzPiso(s,-934,906,10,[.62,.6,.54]);luzPiso(s,-941,905,8,[.5,.48,.43])}
 for(const x of[-970,-960,-950])luzPiso(s,x,910.6,7,[.45,.43,.38]);
 // banderas tipo vela
 for(const[x,z,c,t]of[[-936.6,913.2,[.93,.93,.9],1],[-944.6,913.8,[.08,.2,.55],0],[-953.2,914,[.8,.08,.1],0],[-962,914.2,[.93,.93,.9],1],[-971,914.2,[.08,.2,.55],0]]){torno(L,x,z,[[.035,0,[.7,.7,.7]],[.02,4.4,[.7,.7,.7]]],5);const N=8;for(let i=0;i<N;i++){const y=1.1+i*3.25/N,y2=1.1+(i+1)*3.25/N,w=q=>.86*Math.min(1,.35+q*2.4)*Math.sqrt(Math.max(0,1-Math.max(0,q-.55)/.45*.94)),a=w(i/N),b=w((i+1)/N);for(const e of[-.006,.006])L.quad([x+.03,y,z+e],[x+.03+a,y,z+e+.1*Math.sin(i*.8)],[x+.03+b,y2,z+e+.1*Math.sin(i*.8+.8)],[x+.03,y2,z+e],null,m3(c,.75+.05*i))}OBST.push({x,z,r:.25})}
 // el tanque sobre la torre reticulada
 {const x=-951,z=896;for(const[a,b]of[[-.55,-.55],[.55,-.55],[.55,.55],[-.55,.55]])L.box(x+a,z+b,H+1,.09,4,.09,0,GR2);for(let y=H+1.6;y<H+5;y+=.85){L.box(x,z-.55,y,1.1,.05,.05,0,GR2);L.box(x,z+.55,y,1.1,.05,.05,0,GR2);L.box(x-.55,z,y,.05,.05,1.1,0,GR2);L.box(x+.55,z,y,.05,.05,1.1,0,GR2)}torno(L,x,z,[[1.05,H+5,GR],[1.05,H+5.35,GR],[1,H+5.35,BL],[1,H+7.4,BL],[1.05,H+7.4,GR],[.2,H+7.9,GR]],16);
  for(let k=0;k<10;k++){const a=k/10*3-.45,b=(k+1)/10*3-.45,R=1.03,t=l2(3),u0=lerp(t[0],t[2],1-k/10),u1=lerp(t[0],t[2],1-(k+1)/10),q=(w,y)=>[x+Math.cos(w)*R,y,z+Math.sin(w)*R];s.U.quad(q(b,H+5.8),q(a,H+5.8),q(a,H+7),q(b,H+7),[u1,t[1],u0,t[3]],[1.2,1.2,1.2])}torno(L,x,z,[[.03,H+7.9,GR],[.015,H+11,GR]],5);s.gl.push({x,y:H+11,z,c:'#ff3a2a',s:3})}
 // autos en venta sobre la vereda, en ángulo
 for(let i=0;i<8;i++)autoBajo(s.C,-977+i*5.4,911.4,.14,.42+(hash(i,77)-.5)*.1,[1,0,2,0,3,1,2,0][i],[[.7,.71,.72],[.62,.05,.05],[.12,.13,.14],[.8,.8,.78],[.3,.32,.34],[.62,.05,.05],[.07,.17,.38],[.75,.76,.77]][i],1.7,0,0);
}

const MS={U:MU,R:MR,L:MAT.liso,T:ML,A:MAT.luz,C:MAT.aul},MSE={R:ER,L:ESP.liso,T:EL};
SITIOS.forEach(s=>{s.g=new T.Group;s.e=new T.Group;for(const k in MS){if(!s[k].i.length)continue;const m=s[k].mesh(MS[k]);if(k=='A')m.renderOrder=4;s.g.add(m);if(MSE[k]){const e=new T.Mesh(m.geometry,MSE[k]);e.renderOrder=-8;s.e.add(e)}}
  if(s.extra)s.g.add(s.extra);
  if(s.gl.length){const a=puntos(s.gl,GL);a.renderOrder=6;s.g.add(a)}
  if(s.amb)for(const o of s.amb){const G=new Geo,at=(u,v)=>[o.x+Math.sin(o.h)*u+Math.cos(o.h)*v,o.z+Math.cos(o.h)*u-Math.sin(o.h)*v],bx=(u,v,y,w,h,d,c)=>{const p=at(u,v);G.box(p[0],p[1],y,w,h,d,o.h,c)};
    // ambulancia: caja blanca con franja verde y azul, cabina más baja y balizas
    bx(-.7,0,.45,1.95,2.05,3.7,[.72,.73,.72]);bx(1.75,0,.45,1.9,.85,1.3,[.72,.73,.72]);bx(1.35,0,1.3,1.8,.75,.7,[.08,.1,.12]);bx(-.7,0,1.05,1.98,.32,3.72,[.1,.5,.25]);bx(-.7,0,1.42,1.98,.14,3.72,[.08,.25,.6]);for(const u of[-1.7,1.5])for(const v of[-.85,.85])bx(u,v,0,.24,.62,.62,[.03,.03,.03]);bx(1.1,0,2.5,1.3,.14,.25,[1.2,.15,.1]);bx(2.42,-.65,.75,.35,.2,.05,[1.2,1.15,1]);bx(2.42,.65,.75,.35,.2,.05,[1.2,1.15,1]);s.g.add(G.mesh(MAT.liso));
    const b=at(1.1,0),q=puntos([{x:b[0],y:2.75,z:b[1],c:'#ff3524',s:9}],GL);q.renderOrder=6;s.g.add(q);(s.bal=s.bal||[]).push(q)}
  s.g.traverse(o=>{o.matrixAutoUpdate=false});s.e.traverse(o=>{o.matrixAutoUpdate=false});mundo.add(s.g);refl.add(s.e)});
}
// sólo se dibujan cuando se llega a verlos
function sitios(x,z){for(const s of SITIOS){const d=Math.hypot(s.x-x,s.z-z)-s.r;s.g.visible=d<VER;s.e.visible=REFL&&AGUA.value>0&&d<120;if(s.bal&&s.g.visible){const t=performance.now()/260|0;s.bal.forEach((b,i)=>b.visible=(t+i)%2==0)}}}
