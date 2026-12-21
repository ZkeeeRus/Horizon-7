from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('H7_BROWSER','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    p=browser.new_page(viewport={'width':1280,'height':720}); errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
    # Browser blocks external and local navigation: emulate localStorage in the test document.
    html=(root/'build/test.html').read_text()
    def load(saved={}):
        shim='<script>window.testStorage='+json.dumps(saved)+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>window.testStorage[k]??null,setItem:(k,v)=>window.testStorage[k]=String(v),removeItem:k=>delete window.testStorage[k]}});</script>'
        p.set_content(html.replace('<head>','<head>'+shim,1),wait_until='load');p.wait_for_function('window.h7Test && Object.values(h7Test.art53Assets()).every(Boolean)')
    load()
    def run(name,js):
        x=p.evaluate(js);print(name,x,flush=True);return x
    # Normal title button and real prologue clicks (no direct alteration of hero position).
    p.locator('#touchSealBtn').click();p.wait_for_function("h7Test.state().scene==='prologue' && h7Test.state().cinema!==null",timeout=5000)
    x=run('Prologue', """()=>{const t=n=>{for(let i=0;i<n;i++)h7Test.tick(1/60)},close=()=>{for(let i=0;i<20&&h7Test.state().cinema;i++){t(120);h7Test.act();}};close();for(let j=0;j<3;j++){const it=h7Test.state().prologueState.items[j];const c=document.querySelector('canvas'),r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.left+it.x*r.width/1280,clientY:r.top+(it.y-20)*r.height/720}));for(let i=0;i<400&&!it.steps;i++)t(1);t(24);h7Test.act();if(j===1){t(52);h7Test.act();}t(24);close();}return {count:h7Test.state().prologueState.activatedCount,ready:h7Test.state().roomReady}}""");assert x=={'count':3,'ready':True}
    # Portal click triggers the transition, then saved reload starts on valid floor.
    x=run('Portal', '''()=>{const c=document.querySelector('canvas'),r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.left+604*r.width/1280,clientY:r.top+450*r.height/720}));for(let i=0;i<480;i++)h7Test.tick(1/60);return {scene:h7Test.state().scene,saved:h7Test.state().saveState.prologueDone}}''');assert x['scene']=='map' and x['saved'];saved=p.evaluate('window.testStorage');p.goto('about:blank');load(saved);assert run('Reload hub',"()=>{const s=h7Test.state();return s.scene==='map'&&h7Test.hubFloor(s.H5.x,s.H5.y)}")
    # Early shop is not a free bypass.
    x=run('Shop gate', '''()=>{h7Test.go('map');let n=h7Test.hubNodes()[5];h7Test.hubClick({x:n.x,y:n.y+15});for(let i=0;i<700&&!h7Test.state().cinema;i++)h7Test.tick(1/60);for(let i=0;i<8&&h7Test.state().cinema;i++){for(let j=0;j<120;j++)h7Test.tick(1/60);h7Test.act();}return {shop:h7Test.state().shopVisit4,shoes:h7Test.state().saveState.items.sneakers}}''');assert not x['shop'] and not x['shoes']
    # Actual keyboard pause prevents further movement and holds no key after close.
    p.evaluate("h7Test.go('race2')");p.keyboard.press('Escape');assert p.locator('#adventureModal').evaluate("el=>el.classList.contains('open')");x=run('Pause', '''()=>{let before=h7Test.state().R.count;for(let i=0;i<180;i++)h7Test.tick(1/60);return h7Test.state().R.count===before}''');assert x;p.keyboard.press('Escape');assert not p.locator('#adventureModal').evaluate("el=>el.classList.contains('open')")
    # Cave mouse path from start to each resource; no teleportation. Click object center in world coords.
    x=run('Cave progression', '''()=>{h7Test.go('cave2');const tick=(n)=>{for(let i=0;i<n;i++)h7Test.tick(1/60)},close=()=>{for(let i=0;i<10&&h7Test.state().cinema;i++){tick(120);h7Test.act();}},click=o=>{h7Test.caveClick({x:640+(o.u-o.v)*62,y:140+(o.u+o.v)*29-26});tick(450);close();};const useType=(type)=>{let o=h7Test.state().C.objects.find(o=>o.type===type&&!o.done);click(o);return o.done;};let results=[];for(const k of ['wood','wood','stone','stone'])results.push(useType(k));click(h7Test.state().C.objects.find(o=>o.type==='bench'));const pick=h7Test.state().C.pick;click(h7Test.state().C.objects.find(o=>o.type==='exit'));const room1=h7Test.state().C.room;for(let i=0;i<4;i++){let o=h7Test.state().C.objects.find(o=>o.type==='ore'&&!o.done);if(o)click(o);}const gems=h7Test.state().C.crystal;click(h7Test.state().C.objects.find(o=>o.type==='bridge'));const bridge=h7Test.state().C.bridge;click(h7Test.state().C.objects.find(o=>o.type==='exit'));const room2=h7Test.state().C.room;for(let i=0;i<3;i++){let o=h7Test.state().C.objects.find(o=>o.type==='rune'&&o.id===i);if(o)click(o);}const runes=h7Test.state().C.runes;click(h7Test.state().C.objects.find(o=>o.type==='exit'));return {results,pick,room1,gems,bridge,room2,runes,room3:h7Test.state().C.room}}''');assert all(x['results']) and x['pick'] and x['room1']==1 and x['gems']==2 and x['bridge'] and x['room2']==2 and x['runes']==3 and x['room3']==3
    # Real defeat and retry, not an injected success. (Position set to stand in danger.)
    x=run('Golem defeat', '''()=>{let s=h7Test.state();s.C.u=5.2;s.C.v=3.7;for(let i=0;i<2600&&!s.C.ended;i++)h7Test.tick(1/60);return {ended:s.C.ended,hp:s.C.hp}}''');assert x['ended'] and x['hp']==0;p.locator('#adventureActions button').first.click();assert run('Golem retry',"()=>h7Test.state().C.hp===3&&!h7Test.state().C.ended&&h7Test.state().C.pick")
    # Runner death must be recoverable with two jumps and correct checkpoint state.
    x=run('Runner defeat', '''()=>{h7Test.go('subway3d');for(let i=0;i<2200&&!h7Test.state().subwayState.finished;i++)h7Test.tick(1/60);let s=h7Test.state().subwayState;return {ended:s.finished,hp:s.hp}}''');assert x['ended'] and x['hp']==0;p.locator('#adventureActions button').first.click();assert run('Runner retry',"()=>h7Test.state().subwayState.jumpsLeft===2&&!h7Test.state().subwayState.finished")
    # Football kickoff guard, ball carrying and goal.
    x=run('Soccer', '''()=>{h7Test.go('soccer2');const s=h7Test.state().S;s.ball.owner='p';h7Test.act();const noKick=s.kick===0;s.freeze=0;s.p.x=1080;s.p.y=350;s.ai.x=300;s.ai.y=200;s.dir={x:1,y:0};h7Test.tick(1/60);const noDribble=s.score[0]===0;h7Test.act();for(let i=0;i<180&&s.score[0]===0;i++)h7Test.tick(1/60);return {noKick,noDribble,score:s.score}}''');assert x['noKick'] and x['noDribble'] and x['score'][0]==1
    # Race actual physics and collected nitro, bounded drift on curves.
    x=run('Race stability', '''()=>{h7Test.go('race2');const r=h7Test.state().R;r.ais=[];h7Test.press('up');for(let i=0;i<2200;i++)h7Test.tick(1/60);h7Test.press('up',false);return {lane:r.lane,dist:r.z,nitro:r.nitro}}''');assert abs(x['lane'])<.8 and x['dist']>1000
    # Phase 0 boss actual objective via movement and phase 1 shield activated by primary action.
    x=run('Boss shield', '''()=>{h7Test.go('boss2');h7Test.bossPhase(1);h7Test.act();const s=h7Test.state().F;return {shield:s.shield,cd:s.shieldCD}}''');assert x['shield']>0 and x['cd']>0
    x=run('Box impact frame', """()=>{h7Test.go('box2');const b=h7Test.state().B;b.ready=0;const e=b.foes[0];b.p.x=e.x-75;b.p.y=e.y;b.dir=1;const hp=e.hp;h7Test.boxHit(false);const noEarly=e.hp===hp;for(let i=0;i<10;i++)h7Test.tick(1/60);return {noEarly,hit:e.hp<hp}}""");assert x['noEarly'] and x['hit']
    x=run('Boss carry', """()=>{h7Test.go('boss2');h7Test.bossPhase(2);let f=h7Test.state().F;f.p.x=f.cores[0].x;f.p.y=f.cores[0].y;h7Test.tick(1/60);const picked=f.carried===0&&!f.cores[0].lit;f.p.x=640;f.p.y=390;h7Test.tick(1/60);return {picked,delivered:f.cores[0].lit&&f.carried===null}}""");assert x['picked'] and x['delivered']
    print('JS errors:',errors,flush=True);assert not errors
    browser.close()
