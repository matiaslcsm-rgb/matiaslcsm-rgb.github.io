import asyncio,sys,json,base64
sys.path.insert(0,'/home/claude/v2')
from prueba import *
async def main():
  async with P() as s:
    pg=s.pg
    ks=await pg.evaluate("()=>[...new Set(FLOTA.flat())]")
    for k in ks:
      r=await pg.evaluate("""(k)=>{
 const a=makeCar(k,'#ffffff','#000000',{},2);sc.remove(a.g);a.g.updateMatrixWorld(true);const S=new T.Scene,L=[];const wh=new Set;a.wh.forEach(w=>w.traverse(o=>wh.add(o)));
 a.g.traverse(o=>{if(!o.isMesh||o.material.blending==T.AdditiveBlending)return;const m=o.material;if(m.transparent&&m.opacity<.3)return;const pin=m===a.paint,vid=m.transparent,g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone());let nn=g.attributes.normal;if(!nn){g.computeVertexNormals();nn=g.attributes.normal}if(nn.normalized)g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(nn.array,v=>v/32767),3));
  const em=m.emissiveMap,mp=m.map||null,c=pin?new T.Color(.8,.8,.8):vid?new T.Color(.03,.036,.045):m.color?m.color.clone():new T.Color(.1,.1,.1);
  const gl=pin?.55:vid?1:m.isMeshPhongMaterial?.4:.05;
  const q=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{mp:{value:mp},hm:{value:mp&&g.attributes.uv&&!o.userData.liso?1:0},c:{value:c},pin:{value:pin?1:0},gl:{value:gl},mo:{value:0}},vertexShader:'varying vec2 u;varying vec3 n,w;void main(){u=uv;n=mat3(modelMatrix)*normal;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:'uniform sampler2D mp;uniform float hm,pin,gl,mo;uniform vec3 c;varying vec2 u;varying vec3 n,w;void main(){vec3 N=normalize(n);if(dot(N,cameraPosition-w)<0.)N=-N;vec3 k=c;if(hm>.5)k*=texture2D(mp,u).rgb;float s=.42+.5*max(0.,N.y)+.2*abs(N.x)-.16*max(0.,-N.y)+.06*abs(N.z);s*=mix(.45,1.,smoothstep(.05,.6,w.y));if(mo<.5)gl_FragColor=vec4(sqrt(k*s),1.);else if(mo<1.5)gl_FragColor=vec4(pin,gl,0.,1.);else{float d=gl_FragCoord.z*255.;gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);}}'});
  const me=new T.Mesh(g,q);me.matrixAutoUpdate=false;me.matrix.copy(o.matrixWorld);me.renderOrder=vid?1:0;S.add(me);L.push(q)});
 const ca=new T.OrthographicCamera,cc=ren.getClearColor(new T.Color).clone(),out={};ren.setClearColor(0,0);const E=170,V={lado:[6.4,2.4,[10,1.2,0],[0,1,0]],top:[6.4,2.8,[0,10,0],[1,0,0]],fre:[2.8,2.4,[0,1.2,10],[0,1,0]],cola:[2.8,2.4,[0,1.2,-10],[0,1,0]]};
 for(const v in V){const[w,h,p,u]=V[v],W=Math.round(w*E),H=Math.round(h*E);ca.left=-w/2;ca.right=w/2;ca.top=h/2;ca.bottom=-h/2;ca.near=5;ca.far=15;ca.up.set(...u);ca.position.set(...p);ca.lookAt(0,v=='top'?0:1.2,0);ca.updateProjectionMatrix();ca.updateMatrixWorld();const rt=new T.WebGLRenderTarget(W,H,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  for(let m=0;m<3;m++){L.forEach(q=>q.uniforms.mo.value=m);ren.setRenderTarget(rt);ren.clear();ren.render(S,ca);const px=new Uint8Array(W*H*4);ren.readRenderTargetPixels(rt,0,0,W,H,px);let s='';for(let i=0;i<px.length;i+=32768)s+=String.fromCharCode.apply(null,px.subarray(i,i+32768));out[v+m]=[W,H,btoa(s)]}rt.dispose()}
 ren.setRenderTarget(null);ren.setClearColor(cc);out.n=CARS[k].n;return out}""",k)
      json.dump(r,open(f'/tmp/tx/v_{k}.json','w'));print(k,r['n'],end=' | ',flush=True)
    print(s.err[:3])
asyncio.run(main())
