/* SMU · la gente: un cuerpo por tipo (hombre, mujer, chico con gorra) y la animación en la placa de video.
   Cada persona lleva qué hace, en qué momento del paso está, a qué velocidad va y una semilla que decide piel, pelo y ropa.
   Qué hace: 0 parado, 1 camina, 2 brazos arriba, 3 puño arriba, 4 aplaude, 5 filma con el celular. */
const CUER={t:{value:0},g:{}};
const MATG=luz=>{const m=new T.MeshLambertMaterial({color:0xffffff});m.onBeforeCompile=s=>{s.uniforms.tG=CUER.t;
 s.vertexShader=`uniform float tG;attribute float zona;attribute vec4 hueso;attribute vec4 aP;
vec2 gi(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
vec3 pg(float h,vec3 a,vec3 b,vec3 c,vec3 d){return h<.3?a:h<.55?b:h<.8?c:d;}
void postura(inout vec3 p,inout vec3 n){float L=sign(position.x),m=aP.x,f=aP.y,v=aP.z,fl=L>0.?0.:3.14159,pi_=0.,ro=0.,ho=.04*sin(tG*.9+f),co=-.16,ab=0.,ad=0.;
 if(m>.5&&m<1.5){float h=tG*5.4*v+f+fl;pi_=.50*sin(h);ro=max(0.,-cos(h))*.95+.06;ho=-.40*sin(h);co=-.40+.16*sin(h);}
 else if(m>1.5&&m<2.5){ho=-2.72+.20*sin(tG*(7.+f*.3)+f+fl*.3);co=-.30+.25*sin(tG*6.+f);ab=.16;}
 else if(m>2.5&&m<3.5){if(L>0.){ho=-2.55+.42*sin(tG*7.+f);co=-.55;}else{ho=-.12;co=-.5;}}
 else if(m>3.5&&m<4.5){ho=-1.02;co=-.80;ad=-.34-.15*sin(tG*13.+f);}
 else if(m>4.5){if(L>0.||f>8.){ho=-1.18+.02*sin(tG*2.+f);co=-.62;ad=-.22;}}
 if(hueso.w>0.){float a=co*hueso.w;p.yz=gi(p.yz-vec2(1.135,-.012),a)+vec2(1.135,-.012);n.yz=gi(n.yz,a);}
 if(hueso.z>0.){float a=ho*hueso.z;p.yz=gi(p.yz-vec2(1.395,-.005),a)+vec2(1.395,-.005);n.yz=gi(n.yz,a);float x0=L*.19;if(ad!=0.){a=ad*L*hueso.z;p.xz=gi(p.xz-vec2(x0,0.),-a)+vec2(x0,0.);n.xz=gi(n.xz,-a);}if(ab!=0.){a=ab*L*hueso.z;p.xy=gi(p.xy-vec2(x0,1.395),-a*(p.y>1.395?1.:-1.))+vec2(x0,1.395);}}
 if(hueso.y>0.){float a=ro*hueso.y;p.yz=gi(p.yz-vec2(.50,.0),a)+vec2(.50,.0);n.yz=gi(n.yz,a);}
 if(hueso.x>0.){float a=pi_*hueso.x;p.yz=gi(p.yz-vec2(.90,.0),a)+vec2(.90,.0);n.yz=gi(n.yz,a);}
 if(m>.5&&m<1.5)p.y+=.022*abs(cos(tG*5.4*v+f))-.02;else if(m>1.5&&m<4.5){float r=fract(aP.w*7.3);p.y+=max(0.,sin(tG*(6.+r*4.)+f))*(.03+.13*r)*step(.3,r);p.x+=.03*sin(tG*(3.+r*2.)+f)*p.y;}}
`+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 pG=position;postura(pG,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=pG;').replace('#include <color_vertex>',`#include <color_vertex>
{float s=aP.w,a=fract(s*13.7),b=fract(s*29.3),c=fract(s*41.9);vec3 pie=pg(a,vec3(.74,.52,.39),vec3(.62,.42,.30),vec3(.82,.62,.49),vec3(.46,.30,.20)),pan=pg(b,vec3(.14,.19,.31),vec3(.12,.12,.13),vec3(.30,.37,.50),vec3(.44,.37,.27)),pel=pg(c,vec3(.05,.035,.03),vec3(.13,.075,.04),vec3(.30,.19,.09),vec3(.40,.38,.36)),rem=vColor;
 float z=floor(zona+.5);vColor=z<.5?rem:z<1.5?pie:z<2.5?pan:z<3.5?pel:z<4.5?(c<.5?vec3(.62,.62,.60):vec3(.07,.06,.06)):z<5.5?(b<.62?pie:rem*.92):(a>.82?pie:pan);vColor*=.82+.18*smoothstep(0.,1.2,position.y);}`);
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*'+luz.toFixed(2)+';')};m.customProgramCacheKey=()=>'gente'+luz;return m};
function cuerpoGeo(n){let g=CUER.g[n];if(g)return g;const bin=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)},[p,q,z,t]=CUERPOS[n],P=bin(p,Int16Array),N_=bin(q,Int8Array),Z=bin(z,Uint8Array),m=P.length/3,V=new Float32Array(P.length),A=new Float32Array(m),H=new Float32Array(m*4),F=new Float32Array(P.length);for(let i=0;i<P.length;i++){V[i]=P[i]/16000;F[i]=N_[i]/127}for(let i=0;i<m;i++){A[i]=Z[i*5];for(let j=0;j<4;j++)H[i*4+j]=Z[i*5+1+j]/255}
 g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(V,3));g.setAttribute('normal',new T.BufferAttribute(F,3));g.setAttribute('zona',new T.BufferAttribute(A,1));g.setAttribute('hueso',new T.BufferAttribute(H,4));g.setIndex(new T.BufferAttribute(bin(t,Uint16Array),1));return CUER.g[n]=g}
/* tanda de n personas del mismo tipo */
function tandaGente(n,cant,mat){const b=cuerpoGeo(n),g=new T.BufferGeometry;for(const k in b.attributes)g.setAttribute(k,b.attributes[k]);g.setIndex(b.index);g.setAttribute('aP',new T.InstancedBufferAttribute(new Float32Array(cant*4),4));const i=new T.InstancedMesh(g,mat,cant);i.frustumCulled=false;for(let k=0;k<cant;k++)i.setColorAt(k,new T.Color(1,1,1));i.count=0;return i}
const MGEN=MATG(.10),MPUB=MATG(.42);
