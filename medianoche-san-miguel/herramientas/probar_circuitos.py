import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':412,'height':800},has_touch=True,is_mobile=True)
    pg.on('console',lambda m:print('C',m.text[:300]));pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    async def r(rt):
      u=rt.request.url
      if 'three' in u: await rt.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif u.startswith('file'): await rt.continue_()
      else: await rt.abort()
    await pg.route('**/*',r)
    await pg.add_init_script('window.__noloop=1')
    await pg.goto('file:///home/claude/g/index.html')
    await pg.evaluate("()=>{__g.step(.016);__g.draw(.016)}");await pg.screenshot(path='s0.png')
    AP="""window.__ap=()=>{const g=__g,t=g.TRACKS[g.save.t],p=g.pl,K=t.S.length,v=p.v||0,q=t.S[(p.idx+Math.round((6+v*.42)/t.ds))%K];let a=Math.atan2(q.x-p.x,q.z-p.z)-p.h;a=Math.atan2(Math.sin(a),Math.cos(a));g.inp.s=Math.max(-1,Math.min(1,-a*2.4));g.inp.b=v>t.S[(p.idx+Math.round(v*.12/t.ds))%K].v*1.02+1?1:0}"""
    await pg.evaluate(AP)
    print(await pg.evaluate("()=>{const o=[];for(const[k,d,w]of[[0,0,0],[0,1,1],[1,1,0],[2,1,2],[3,0,0],[3,0,0],[3,1,1],[3,1,0]]){const g=__g;Object.assign(g.save,{t:k,d,w});if(k==3)g.TRACKS[3].c0=null;g.menu();g.start();let n=0;while(g.mode!='end'&&n<60*200){__ap();g.step(1/60);n++}o.push([k,d,w,g.mode,g.time.toFixed(1),(g.TRACKS[k].len*g.TRACKS[k].laps)|0,g.ai.map(a=>a.tot|0).join('/'),JSON.stringify(g.TRACKS[k].c),g.save.cash])}return o.join('\\n')}"))
    async def shot(js,nm):
      await pg.evaluate("(j)=>{eval(j);__g.step(.016);__g.draw(.016)}",js);await pg.screenshot(path=nm)
    await shot("document.getElementById('ga').click();Object.assign(__g.save,{tab:0,t:3,k:0,p:2,d:0,w:0});__g.menu()",'s0.png')
    await shot("Object.assign(__g.save,{tab:1,k:1,p:1});__g.menu();document.querySelectorAll('#ca button')[1].click()",'sa.png')
    await shot("Object.assign(__g.save,{tab:2,k:2,cash:9000});__g.save.put[2]={al:3,ll:3,ki:2,vi:1,ca:2,su:2};__g.menu();document.querySelectorAll('#pa button')[4].click()",'sb.png')
    for k,w,secs,nm in[(3,1,9,'c'),(1,2,8,'d')]:
      await pg.evaluate("([k,w,s])=>{const g=__g;g.save.t=k;g.save.w=w;g.menu();g.start();for(let i=0;i<60*s;i++){__ap();g.step(1/60);if(i>60*s-30)g.draw(1/60)}g.hud(1);}",[k,w,secs]);await pg.screenshot(path=f's{nm}.png')
    print(await pg.evaluate("()=>JSON.stringify(__g.ren.info.render)"))
    await b.close()
asyncio.run(main())
