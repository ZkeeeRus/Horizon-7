from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--allow-file-access-from-files']);page=b.new_page(viewport={'width':1280,'height':720});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_content((root/'test.html').read_text(),wait_until='load');page.wait_for_function('window.h7Test && Object.values(h7Test.art53Assets()).every(Boolean)',timeout=20000)
 # Visit the actual shop, advance both lines, then navigate to the mine.
 out=page.evaluate('''()=>{h7Test.go('map');h7Test.state().saveState.cores[0]=true;h7Test.hubClick({x:220,y:518});for(let i=0;i<600&&!h7Test.state().cinema;i++)h7Test.tick(1/60);for(let i=0;i<8&&h7Test.state().cinema;i++){for(let j=0;j<120;j++)h7Test.tick(1/60);h7Test.act();}return {shop:h7Test.state().shopVisit4,shoes:h7Test.state().saveState.items.sneakers};}''');print('shop visit',out)
 out=page.evaluate('''()=>{h7Test.go('map');h7Test.hubClick({x:421,y:211});let i=0;for(;i<1200&&!h7Test.state().cinema;i++)h7Test.tick(1/60);const s=h7Test.state();return {ticks:i,dist:Math.hypot(s.H5.x-421,s.H5.y-216),dialog:s.cinema?.lines?.[0]};}''');print('mine after shop',out)
 # Boxing actual hit -> active animation and foe damage; preserve attack rules.
 out=page.evaluate('''()=>{h7Test.go('box2');let s=h7Test.state();s.B.ready=0;let e=s.B.foes[0];s.B.p.x=e.x-75;s.B.p.y=e.y;s.B.dir=1;let old=e.hp;h7Test.boxHit(false);for(let i=0;i<10;i++)h7Test.tick(1/60);return {before:old,after:e.hp,punch:s.B.punch};}''');print('boxing',out)
 out=page.evaluate('''()=>{h7Test.go('cave2');h7Test.caveRoom(1);let s=h7Test.state();s.C.pick=true;let o=s.C.objects.find(o=>o.type==='ore');s.C.u=o.u-1;s.C.v=o.v;h7Test.caveUse(o);h7Test.render();return {remaining:o.hp,attack:s.C.attack};}''');print('mining',out)
 page.evaluate("h7Test.go('map');h7Test.garage()");page.wait_for_timeout(200);print('garage buttons',page.locator('#adventureActions button').count());page.screenshot(path='/tmp/art53_garage.png')
 print('test page errors',errs)
 mobile=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,device_scale_factor=1);mobile.set_content((root/'test.html').read_text(),wait_until='load');mobile.wait_for_function('window.h7Test && Object.values(h7Test.art53Assets()).every(Boolean)');mobile.evaluate("h7Test.go('map')");mobile.wait_for_timeout(300);mobile.screenshot(path='/tmp/art53_mobile.png');print('mobile scene',mobile.evaluate('h7Test.state().scene'))
 normal=b.new_page();normalerrs=[];normal.on('pageerror',lambda e:normalerrs.append(str(e)))
 try:
  normal.goto((root/'index.html').as_uri(),wait_until='load',timeout=12000);normal.wait_for_timeout(800);print('file open',normal.title(),'test absent',normal.evaluate('typeof window.h7Test === "undefined"'),'errors',normalerrs)
 except Exception as e: print('file open unavailable',str(e)[:250]);normal.set_content((root/'index.html').read_text(),wait_until='load');normal.wait_for_timeout(400);print('normal test absent',normal.evaluate('typeof window.h7Test === "undefined"'),'errors',normalerrs)
 b.close()
