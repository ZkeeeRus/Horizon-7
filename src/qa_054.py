from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':720})
    errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content((root/'test.html').read_text(),wait_until='load')
    page.wait_for_function('window.h7Test && Object.values(h7Test.art53Assets()).every(Boolean)',timeout=20000)
    results=page.evaluate('''()=>{
      h7Test.go('map'); const h=h7Test.state().H5,nodes=h7Test.hubNodes(),paths=[];
      for(const a of nodes)for(const b of nodes)if(a.id!==b.id){const p=h7Test.hubPath(a,b);paths.push({a:a.id,b:b.id,ok:!!p});}
      const points=[[695,465],[695,404],[735,380],[820,379],[922,380],[949,413],[966,468],[820,514]].map(p=>h7Test.hubPoint(...p));
      let travelled=[];for(let i=0;i<points.length;i++){const p=points[i];const ok=h7Test.hubWalk({...p,id:90});for(let j=0;j<600&&h7Test.state().H5.path.length;j++)h7Test.tick(1/60);const s=h7Test.state().H5;travelled.push({ok,dist:Math.hypot(s.x-p.x,s.y-p.y),floor:h7Test.hubFloor(s.x,s.y)});}
      return {paths:paths.length,fail:paths.filter(p=>!p.ok),travelled};
    }''')
    print('All pairs and circuit:',results)
    assert not results['fail'] and all(x['floor'] and x['dist']<12 for x in results['travelled'])
    page.evaluate("h7Test.go('map')")
    page.wait_for_timeout(100);page.screenshot(path='/tmp/hub54_final.jpg')
    # Normal keyboard inputs and collision with central pedestal.
    k=page.evaluate('''()=>{let h=h7Test.state().H5;const before={x:h.x,y:h.y};h7Test.press('up');for(let i=0;i<150;i++)h7Test.tick(1/60);h7Test.press('up',false);const at={x:h.x,y:h.y};h7Test.press('left');for(let i=0;i<26;i++)h7Test.tick(1/60);h7Test.press('left',false);const side={x:h.x,y:h.y};return {before,at,side,onFloor:h7Test.hubFloor(h.x,h.y)};}''')
    print('Keyboard and pedestal:',k);assert k['onFloor'] and k['at']['y']<k['before']['y'] and k['side']['x']<k['at']['x']
    # Walk behind the fountain and capture actual rendering.
    page.evaluate('''()=>{h7Test.go('map');let p=h7Test.hubPoint(820,379);h7Test.hubWalk({...p,id:90});for(let i=0;i<600&&h7Test.state().H5.path.length;i++)h7Test.tick(1/60);h7Test.render();}''')
    page.screenshot(path='/tmp/hub54_depth.jpg')
    shop=page.evaluate('''()=>{h7Test.go('map');h7Test.state().saveState.cores[0]=true;let n=h7Test.hubNodes()[5];h7Test.hubClick({x:n.x,y:n.y+15});for(let i=0;i<600&&!h7Test.state().cinema;i++)h7Test.tick(1/60);for(let i=0;i<8&&h7Test.state().cinema;i++){for(let j=0;j<90;j++)h7Test.tick(1/60);h7Test.act();}return {shop:h7Test.state().shopVisit4,shoes:h7Test.state().saveState.items.sneakers};}''')
    print('Shop:',shop);assert shop['shop'] and shop['shoes']
    mine=page.evaluate('''()=>{h7Test.go('cave2');let s=h7Test.state();let o=s.C.objects.find(o=>o.type==='wood');s.C.u=o.u-1;s.C.v=o.v;h7Test.caveUse(o);h7Test.render();return {attack:s.C.attack,wood:s.C.wood,dirs:[[1,0],[-1,0],[1,-1],[-1,-1]].map(([x,y])=>h7Test.hubDirection(x,y,true))};}''')
    print('Mine:',mine);assert mine['wood']>=1 and mine['dirs'][0]['key']==mine['dirs'][1]['key'] and not mine['dirs'][0]['flip'] and mine['dirs'][1]['flip']
    for scene in ['prologue','map','subway3d','cave2','box2','soccer2','race2','boss2']:
        page.evaluate('(s)=>{h7Test.go(s);h7Test.render()}',scene)
    print('Errors:',errors);assert not errors
    normal=browser.new_page();normalerrors=[];normal.on('pageerror',lambda e:normalerrors.append(str(e)));normal.set_content((root/'index.html').read_text(),wait_until='load');normal.wait_for_timeout(500)
    assert normal.evaluate('typeof window.h7Test === "undefined"') and not normalerrors
    print('Normal build: no test API; no JS errors')
    mobile=browser.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,device_scale_factor=1);mobile.set_content((root/'test.html').read_text(),wait_until='load');mobile.wait_for_function('window.h7Test && Object.values(h7Test.art53Assets()).every(Boolean)');mobile.evaluate("h7Test.go('map')");mobile.wait_for_timeout(200);mobile.screenshot(path='/tmp/hub54_mobile.jpg');print('Mobile scene:',mobile.evaluate('h7Test.state().scene'))
    browser.close()
# Check the background itself was not changed by the cutout process.
a=Image.open(root/'source/assets/hub_layers/hub_original.png').convert('RGB');b=Image.open(root/'source/assets/art53/hub_art.webp').convert('RGB');assert ImageChops.difference(a,b).getbbox() is None
print('Original background pixels preserved exactly')
