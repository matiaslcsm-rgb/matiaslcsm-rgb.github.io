/* SMU (San Miguel Underground) · efectos de pantalla: copia el cuadro dibujado, saca el resplandor de las luces
   y lo compone con barrido de velocidad, color de noche y viñeta. Se apaga solo si el equipo no da. */
const FX={on:true,tx:null,a:null,b:null,w:0,h:0,mov:0,nit:0};
const fxCam=new T.OrthographicCamera(-1,1,1,-1,0,1),fxSc=new T.Scene,fxQ=new T.Mesh(new T.PlaneGeometry(2,2));fxQ.frustumCulled=false;fxSc.add(fxQ);
const fxMat=(fs,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,fog:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+fs});
const fxLuz=fxMat('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);c+=texture2D(t,v+o*d).rgb;}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.62,1.05,l),1.);}',{t:{value:null},d:{value:new T.Vector2}}),
 fxDes=fxMat('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.2;c+=(texture2D(t,v+d*1.4).rgb+texture2D(t,v-d*1.4).rgb)*.21;c+=(texture2D(t,v+d*3.3).rgb+texture2D(t,v-d*3.3).rgb)*.13;c+=(texture2D(t,v+d*5.6).rgb+texture2D(t,v-d*5.6).rgb)*.06;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2}}),
 fxFin=fxMat(`uniform sampler2D t,l;uniform float mo,ni,as,ti;void main(){vec2 c=v-vec2(.5,.46);float r=length(c*vec2(as,1.));float k=mo*smoothstep(.2,.85,r);vec3 s=vec3(0.);
 if(k>.002){for(int i=0;i<8;i++){s+=texture2D(t,v-c*k*(float(i)/8.)).rgb;}s/=8.;}else s=texture2D(t,v).rgb;
 s*=mix(vec3(1.),vec3(.93,1.02,1.16),ni*smoothstep(.15,.8,r));
 if(ni>.02){vec2 q=c*ni*.01*smoothstep(.12,.8,r);s.r+=texture2D(t,v-q).r-texture2D(t,v).r;s.b+=texture2D(t,v+q).b-texture2D(t,v).b;}
 s+=texture2D(l,v).rgb*(.42+ni*.15);
 float y=dot(s,vec3(.3,.59,.11));s=mix(vec3(y),s,1.14);
 s*=mix(vec3(.86,1.02,1.06),vec3(1.07,1.01,.9),smoothstep(.08,.6,y));
 s=mix(s,s*s*(3.-2.*s),.34);s*=1.03;
 s*=1.-.42*smoothstep(.45,1.15,r);
 s+=(fract(sin(dot(v*vec2(913.,717.)+ti,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
 gl_FragColor=vec4(s,1.);}`,{t:{value:null},l:{value:null},mo:{value:0},ni:{value:0},as:{value:1},ti:{value:0}});
const fxPasa=(m,rt)=>{fxQ.material=m;ren.setRenderTarget(rt);ren.render(fxSc,fxCam)};
function fxTam(){const v=ren.getDrawingBufferSize(new T.Vector2),w=v.x|0,h=v.y|0;if(FX.w==w&&FX.h==h)return;FX.w=w;FX.h=h;FX.tx&&FX.tx.dispose();FX.a&&FX.a.dispose();FX.b&&FX.b.dispose();const t=FX.tx=new T.DataTexture(null,w,h,T.RGBFormat);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;const o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false},q=Math.max(1,Math.round(h/220));FX.a=new T.WebGLRenderTarget(w/q|0,h/q|0,o);FX.b=new T.WebGLRenderTarget(w/q|0,h/q|0,o)}
const fxCero=new T.Vector2;function componer(mov,nit,dt){if(!FX.on)return;fxTam();FX.mov=lerp(FX.mov,mov,1-Math.exp(-dt*6));FX.nit=lerp(FX.nit,nit,1-Math.exp(-dt*7));ren.copyFramebufferToTexture(fxCero,FX.tx);const a=FX.a,b=FX.b;
 fxLuz.uniforms.t.value=FX.tx;fxLuz.uniforms.d.value.set(1/a.width/4,1/a.height/4);fxPasa(fxLuz,a);
 for(let i=1;i<3;i++){fxDes.uniforms.t.value=a.texture;fxDes.uniforms.d.value.set(i/a.width,0);fxPasa(fxDes,b);fxDes.uniforms.t.value=b.texture;fxDes.uniforms.d.value.set(0,i/a.height);fxPasa(fxDes,a)}
 const u=fxFin.uniforms;u.t.value=FX.tx;u.l.value=a.texture;u.mo.value=FX.mov+(FX.go||0)*.12;u.ni.value=FX.nit+(FX.go||0)*.8;u.as.value=FX.w/FX.h;u.ti.value=(u.ti.value+.37)%7;fxPasa(fxFin,null)}
