from playwright.sync_api import sync_playwright
from pathlib import Path
p=Path(__file__).resolve().parent.parent/'test.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1280,'height':720});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_content(p.read_text(),wait_until='load');page.wait_for_function('window.h7Test && Object.values(h7Test.art53Assets()).every(Boolean)',timeout=20000);page.wait_for_timeout(300);print('assets',page.evaluate('Object.keys(h7Test.art53Assets()).length'))
 for scene in ['prologue','map','subway3d','cave2','box2','soccer2','race2','boss2']:
  page.evaluate('(s)=>h7Test.go(s)',scene);page.wait_for_timeout(250);page.screenshot(path='/tmp/art53_'+scene+'.png');print(scene,errs[-3:])
 page.evaluate("h7Test.go('cave2');h7Test.caveRoom(3)");page.wait_for_timeout(300);page.screenshot(path='/tmp/art53_golem.png')
 page.evaluate("h7Test.go('box2');h7Test.boxRound(2)");page.wait_for_timeout(3500);page.screenshot(path='/tmp/art53_champion.png')
 page.evaluate("h7Test.go('map');h7Test.garage()");page.wait_for_timeout(250);page.screenshot(path='/tmp/art53_garage.png')
 page.evaluate("h7Test.go('boss2');h7Test.cinema([['Хранитель ночи','Я боялся, что чудесный сон закончится.']])");page.wait_for_timeout(350);page.screenshot(path='/tmp/art53_keeperdialog.png')
 print('errors',errs[:10]); b.close()
