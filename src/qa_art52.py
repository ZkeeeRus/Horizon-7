from playwright.sync_api import sync_playwright
from pathlib import Path
p=Path(__file__).resolve().parent.parent/'test.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--allow-file-access-from-files']);page=b.new_page(viewport={'width':1280,'height':720});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_content(p.read_text(),wait_until='load');page.wait_for_function('window.h7Test && Object.values(h7Test.artAssets()).every(Boolean)',timeout=20000);page.wait_for_timeout(600);print('assets',page.evaluate('Object.keys(h7Test.artAssets()).length'),'runner',page.evaluate('Object.values(h7Test.runnerAssets()).every(Boolean)'))
 for scene in ['prologue','map','subway3d','cave2','box2','soccer2','race2','boss2']:
  page.evaluate('(s)=>h7Test.go(s)',scene);page.wait_for_timeout(250);page.screenshot(path=str(Path.cwd()/('art52_'+scene+'.png')));print(scene,errs)
 page.evaluate("h7Test.go('prologue');h7Test.cinema([['Лео','Завтра мой день рождения!'],['Люмен','Я потерял три искры своего фонаря.']])");page.wait_for_timeout(1500);page.screenshot(path=str(Path.cwd()/'art52_dialog.png'));print('errors',errs)
 b.close()
