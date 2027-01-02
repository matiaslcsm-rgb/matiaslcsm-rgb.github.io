/* SMU (San Miguel Underground) · efectos de pantalla: copia el cuadro dibujado, saca el resplandor de las luces
   y lo compone con barrido de velocidad, color de noche y viñeta. Se apaga solo si el equipo no da. */
const FX={on:true,tx:null,a:null,b:null,c:null,e:null,w:0,h:0,mov:0,nit:0};
const fxCam=new T.OrthographicCamera(-1,1,1,-1,0,1),fxSc=new T.Scene,fxQ=new T.Mesh(new T.PlaneGeometry(2,2));fxQ.frustumCulled=false;fxSc.add(fxQ);
const fxMat=(fs,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,fog:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+fs});
const fxLuz=fxMat('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);c+=texture2D(t,v+o*d).rgb;}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.62,1.05,l),1.);}',{t:{value:null},d:{value:new T.Vector2}}),
 fxDes=fxMat('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.2;c+=(texture2D(t,v+d*1.4).rgb+texture2D(t,v-d*1.4).rgb)*.21;c+=(texture2D(t,v+d*3.3).rgb+texture2D(t,v-d*3.3).rgb)*.13;c+=(texture2D(t,v+d*5.6).rgb+texture2D(t,v-d*5.6).rgb)*.06;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2}}),
 fxFin=fxMat(`uniform sampler2D t,l,l2;uniform float mo,ni,as,ti;void main(){vec2 c=v-vec2(.5,.46);float r=length(c*vec2(as,1.));float k=mo*smoothstep(.2,.85,r);vec3 s=vec3(0.);
 if(k>.002){for(int i=0;i<8;i++){s+=texture2D(t,v-c*k*(float(i)/8.)).rgb;}s/=8.;}else s=texture2D(t,v).rgb;
 s*=mix(vec3(1.),vec3(.93,1.02,1.16),ni*smoothstep(.15,.8,r));
 if(ni>.02){vec2 q=c*ni*.01*smoothstep(.12,.8,r);s.r+=texture2D(t,v-q).r-texture2D(t,v).r;s.b+=texture2D(t,v+q).b-texture2D(t,v).b;}
 vec3 b=texture2D(l,v).rgb,B=texture2D(l2,v).rgb;s+=b*(.40+ni*.15)+B*.62;
 float y=dot(s,vec3(.3,.59,.11));s=mix(vec3(y),s,1.14);
 /* sombras azules, medios neutros y luces cálidas: la noche de ciudad con asfalto mojado */
 s*=mix(vec3(.82,.95,1.13),vec3(1.09,1.,.88),smoothstep(.05,.52,y));
 s=min(s,vec3(1.));s=mix(s,s*s*(3.-2.*s),.5);s=max(s*1.07-.004,0.);
 s*=1.-.46*smoothstep(.42,1.15,r);
 s+=(fract(sin(dot(v*vec2(913.,717.)+ti,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
 gl_FragColor=vec4(s,1.);}`,{t:{value:null},l:{value:null},l2:{value:null},mo:{value:0},ni:{value:0},as:{value:1},ti:{value:0}});
const fxPasa=(m,rt)=>{fxQ.material=m;ren.setRenderTarget(rt);ren.render(fxSc,fxCam)};
function fxTam(){const v=ren.getDrawingBufferSize(new T.Vector2),w=v.x|0,h=v.y|0;if(FX.w==w&&FX.h==h)return;FX.w=w;FX.h=h;FX.tx&&FX.tx.dispose();FX.a&&FX.a.dispose();FX.b&&FX.b.dispose();FX.c&&FX.c.dispose();FX.e&&FX.e.dispose();const t=FX.tx=new T.DataTexture(null,w,h,T.RGBFormat);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;const o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false},q=Math.max(1,Math.round(h/220));FX.a=new T.WebGLRenderTarget(w/q|0,h/q|0,o);FX.b=new T.WebGLRenderTarget(w/q|0,h/q|0,o);FX.c=new T.WebGLRenderTarget(w/q/3|0,h/q/3|0,o);FX.e=new T.WebGLRenderTarget(w/q/3|0,h/q/3|0,o)}
const fxCero=new T.Vector2;function componer(mov,nit,dt){if(!FX.on)return;fxTam();FX.mov=lerp(FX.mov,mov,1-Math.exp(-dt*6));FX.nit=lerp(FX.nit,nit,1-Math.exp(-dt*7));ren.copyFramebufferToTexture(fxCero,FX.tx);const a=FX.a,b=FX.b;
 fxLuz.uniforms.t.value=FX.tx;fxLuz.uniforms.d.value.set(1/a.width/4,1/a.height/4);fxPasa(fxLuz,a);
 for(let i=1;i<3;i++){fxDes.uniforms.t.value=a.texture;fxDes.uniforms.d.value.set(i/a.width,0);fxPasa(fxDes,b);fxDes.uniforms.t.value=b.texture;fxDes.uniforms.d.value.set(0,i/a.height);fxPasa(fxDes,a)}
 const c=FX.c,e=FX.e;for(let i=0;i<2;i++){fxDes.uniforms.t.value=i?c.texture:a.texture;fxDes.uniforms.d.value.set((i+1)*.9/c.width,0);fxPasa(fxDes,e);fxDes.uniforms.t.value=e.texture;fxDes.uniforms.d.value.set(0,(i+1)*.9/c.height);fxPasa(fxDes,c)}
 const u=fxFin.uniforms;u.l2.value=c.texture;u.t.value=FX.tx;u.l.value=a.texture;u.mo.value=FX.mov+(FX.go||0)*.12;u.ni.value=FX.nit+(FX.go||0)*.8;u.as.value=FX.w/FX.h;u.ti.value=(u.ti.value+.37)%7;fxPasa(fxFin,null)}

/* luces de los autos en el piso húmedo: dos estelas rojas atrás de cada uno y el reflejo de los faros de los que vienen */
const LPN=48,LPG=new T.BufferGeometry;for(const[n,k]of[['position',3],['color',3],['size',1],['hy',1]])LPG.setAttribute(n,new T.BufferAttribute(new Float32Array(LPN*k),k));
const LPM=estela(GL,3.1,.1,1.);LPM.uniforms.tin={value:new T.Color(1,1,1)};ESTL.push(LPM);const LPP=new T.Points(LPG,LPM);LPP.frustumCulled=false;LPP.renderOrder=3.6;sc.add(LPP);
// la altura de la cámara se toma en cada dibujo, así sirve también en la portada, el menú, la bajada y el editor
let LPOK=0;sc.onBeforeRender=(r,s,c)=>{if(c===cam){ESR.alt.value=Math.max(.35,c.position.y-suelo(c.position.x,c.position.z,typeof pl!='undefined'&&pl.tun&&mode!='menu'));LPP.visible=LPOK>0;LPOK=0}};
function lucesPiso(){if(!LPM.visible)return;LPOK=1;let n=0;const P=LPG.attributes,cx=cam.position.x,cz=cam.position.z,pon=(x,z,y,h,r,g,b,s)=>{if(n>=LPN)return;P.position.setXYZ(n,x,y,z);P.hy.setX(n,h);P.color.setXYZ(n,r,g,b);P.size.setX(n,s);n++};
 const auto=(x,z,h,y,l,w,fr)=>{if((x-cx)**2+(z-cz)**2>26000)return;const s=Math.sin(h),k=Math.cos(h),atras=(cx-x)*s+(cz-z)*k<0;for(const e of[-1,1]){const d=atras?-l:l;pon(x+s*d+k*w*e,z+k*d-s*w*e,.72,y,...(atras?[fr?1:.62,fr?.12:.05,.03]:[.9,.86,.72]),atras?(fr?3.4:2.5):3.6)}};
 for(const c of[pl,...ai]){if(c.fuera||!c.car.g.visible||c.aire)continue;auto(c.x,c.z,c.h,c.y,1.9,.58,(c.frf||0)>.1||c===pl&&inp.b)}
 for(const t of tran)if(t.m&&t.m.g.visible)auto(t.m.g.position.x,t.m.g.position.z,t.m.g.rotation.y,t.m.g.position.y,(t.m.l||4)/2,.62,0);
 LPG.setDrawRange(0,n);for(const k in P)P[k].needsUpdate=true}

/* ---------- LOS AUTOS EN EL PISO ----------
   Se dibujan aparte, dados vuelta por el plano donde apoyan, en una imagen de media pantalla que después lee el asfalto.
   Son los mismos autos: por un instante se les da vuelta la matriz y se miran sólo ellos (capa 1). */
const ESU={rt:null,w:0,h:0,ya:new WeakSet,M:new T.Matrix4,I:new T.Matrix4,S:new T.Matrix4,cc:new T.Color};
function capaAuto(g){if(ESU.ya.has(g))return;ESU.ya.add(g);const b=new T.Box3,v=new T.Vector3;g.traverse(o=>{if(!o.isMesh&&!o.isSprite)return;if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);b.getSize(v);/* sombra, haz y luz del piso no se espejan */const m=Array.isArray(o.material)?o.material[0]:o.material;if(m.transparent&&m.type=='MeshBasicMaterial'&&b.max.y-g.position.y<.45)return}o.layers.enable(1)})}
function espejarAutos(L){const on=FX.on&&REFL&&!touch&&save.cal!=2&&AGUA.value>0&&L.length>0;ESA.k.value=0;if(!on)return;const v=ren.getDrawingBufferSize(new T.Vector2),w=v.x>>1,h=v.y>>1;if(!ESU.rt||ESU.w!=w||ESU.h!=h){ESU.rt&&ESU.rt.dispose();ESU.w=w;ESU.h=h;ESU.rt=new T.WebGLRenderTarget(w,h,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false});ESA.t.value=ESU.rt.texture;sc.children.forEach(o=>o.isLight&&o.layers.enable(1))}
 const C=L.filter(([g])=>(g.position.x-cam.position.x)**2+(g.position.z-cam.position.z)**2<3000);if(!C.length)return;sc.updateMatrixWorld();cam.updateMatrixWorld();
 for(const[g,al]of C){capaAuto(g);ESU.S.makeScale(1,-1,1);ESU.S.elements[13]=-2*(al||0);ESU.M.copy(g.matrixWorld);ESU.I.copy(g.matrixWorld).invert();const K=ESU.M.multiply(ESU.S).multiply(ESU.I);g.traverseVisible(o=>{if(o.isMesh||o.isSprite)o.matrixWorld.premultiply(K)})}
 const bg=sc.background,au=sc.autoUpdate,ob=sc.onBeforeRender,al=ren.getClearAlpha();ren.getClearColor(ESU.cc);const cc=ESU.cc.getHex();sc.background=null;sc.autoUpdate=false;sc.onBeforeRender=()=>{};cam.layers.set(1);ren.setRenderTarget(ESU.rt);ren.setClearColor(0,0);ren.clear();ren.render(sc,cam);ren.setRenderTarget(null);ren.setClearColor(cc,al);cam.layers.set(0);sc.background=bg;sc.autoUpdate=au;sc.onBeforeRender=ob;
 for(const[g]of C)g.updateMatrixWorld(true);ESA.k.value=.82}
// los seis faroles más cercanos a la cámara, para el brillo que corre por la chapa
function faroles(){const V=FARO.value,x=mode=='menu'?cam.position.x:pl.x,z=mode=='menu'?cam.position.z:pl.z,L=[];if(!touch&&save.cal!=2)for(const Z of ZONA.values()){if(!Z.on||!Z.lum||Math.abs(Z.x-x)>ZT/2+42||Math.abs(Z.z-z)>ZT/2+42)continue;for(const q of Z.lum){const d=Math.hypot(q[0]-x,q[2]-z);if(d<42)L.push([d,q])}}L.sort((a,b)=>a[0]-b[0]);for(let i=0;i<6;i++){const q=L[i];q?V[i].set(q[1][0],q[1][1],q[1][2],1-smo(24,42,q[0])):V[i].w=0}}
const pisoMenu=L=>{faroles();espejarAutos(L.filter(c=>c&&c.g).map(c=>[c.g,0]))};
sc.onAfterRender=()=>{ESA.k.value=0};// la imagen sirve para un solo dibujo
