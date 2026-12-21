from pathlib import Path
import sys, base64, json
p=Path(__file__).parent
s=(p/'base.html').read_text()
s=s.replace('leo_horizon7_story_base_v3','leo_horizon7_story_base_v5').replace('leo_horizon7_story_items_v3','leo_horizon7_story_items_v5').replace("'leo_horizon7_story_v3'","'leo_horizon7_story_v5'")
s=s.replace('const fl = transition <= 1 ? transition : 2 - transition;', 'const raw = transition <= 1 ? transition : 2 - transition; const fl = raw*raw*(3-2*raw);')
s=s.replace('</style>',(p/'ui.css').read_text()+'\n</style>',1)
s=s.replace('objects.sort((a,b)=>b.d-a.d);for(let o of objects){let a=projectRoad(o.d);if(o.kind===\'car\')',"raceObjects4(objects);objects.sort((a,b)=>b.d-a.d);for(let o of objects){let a=projectRoad(o.d);if(drawRaceObject4(o,a))continue;if(o.kind==='car')")
s=s.replace("pixelCar(carX,carY,104,'#ffbd42',moveX())","pixelCar(carX,carY,104,carColor4,R.steer)")
s=s.replace("if(scene==='map'){const x=pt.x+hubCamera();let index=", "if(scene==='map'){const x=pt.x+hubCamera();if(Math.abs(x-SHOPX4)<85&&pt.y>395&&pt.y<620){if(Math.abs(hub.x-SHOPX4)<90)openShop4();else hub.target=SHOPX4;return;}let index=")
s=s.replace("else if(scene==='cave2'){let x=Math.floor((pt.x-ox)/tile),y=Math.floor((pt.y-oy)/tile);if(Math.abs(x-C.x)+Math.abs(y-C.y)===1)caveStep(x-C.x,y-C.y);else if(pt.y<115)caveCraft();}","else if(scene==='cave2'){caveClick4(pt);}")
s=s.replace("else if(scene==='box2'){if(pt.x<260)boxDodge(-1);else if(pt.x>1050)boxDodge(1);else boxPunch();}","else if(scene==='box2'){boxClick4(pt);}")
s=s.replace('ctx.drawImage(images.hover, -86, -180, 172, 186);','runnerHero4();')
s=s.replace('} else if (it.kind === "low") {\n          // Grounded rail_barrier','} else if (it.kind === "high") {\n          highBarrier4(it,relZ);\n        } else if (it.kind === "low") {\n          // Grounded rail_barrier')
s=s.replace('(it.kind === "low" || it.kind === "train") && !it.hit','(it.kind === "low" || it.kind === "train" || it.kind === "high") && !it.hit')
s=s.replace('const clearedByJump = it.kind === "low" ? subwayState.jumpY > 54 : subwayState.jumpY > 142;','const clearedByJump = it.kind === "high" ? (subwayState.jumpY>=205 || (runnerSlide4>0 && subwayState.jumpY<18)) : it.kind === "low" ? subwayState.jumpY >= 94 : subwayState.jumpY >= 148;')
s=s.replace('bindHoldBtn(btnPunch, () => { triggerHeroPunch(); }, null);','bindHoldBtn(btnPunch, () => { if(scene!=="subway3d")triggerHeroPunch(); }, null);')
s=s.replace("success(0,'surfer',30,'Ты прошёл три участка каньона и вернул Турбо-ядро!',subwayState.hp>=subwayState.maxHp?3:2);",'finishRunner4();')
s=s.replace('drawGroundedPortal(640, HY + 12, 68, 94, false);','draw3DSteamCarriage(0, 13.8, 1.55);')
s=s.replace('const iy = oneMinus * oneMinus * it.y + 2 * oneMinus * u * ctrlY + u * u * portalTargetY;', 'const iy = oneMinus * oneMinus * it.y + 2 * oneMinus * u * ctrlY + u * u * portalTargetY - toyLift63(it);').replace('ctx.rotate(-u * 4);','ctx.rotate(-u * 4 + toyTurn63(it));')
# Replace only the drawing layer; road coordinates and game logic remain identical.
a=s.index('rgb(0,0,rw,rh,p[0]); // pixel sky')
b=s.index('// Depth-sorted roadside objects',a)
s=s[:a]+'raceLandscape64(hz);\n    '+s[b:]
s=s.replace("if(R.stage!==2)palm(x,a.y,s,hash(o.z)*3);","if(R.stage!==2)racePillar64(x,a.y,s);")
s=s.replace("ctx.imageSmoothingEnabled=false;ctx.drawImage(roadCanvas", "ctx.imageSmoothingEnabled=true;ctx.drawImage(roadCanvas")
s=s.replace("ctx.fill();ctx.strokeStyle='#c9a766';ctx.lineWidth=5;","ctx.fill();towerFloor64();ctx.strokeStyle='#c9a766';ctx.lineWidth=5;")
a=s.index("function drawSoccer(){backdrop('sky',.45);")
b=s.index("pitch56();",a)
s=s[:a]+"function drawSoccer(){arena64();soccerPitch80();"+s[b:]
s=s.replace("drawBoss=function(){backdrop('map',.34);","drawBoss=function(){towerBackground80();")
s=s.replace('ctx.fillRect(0, 472, VIEW_W, VIEW_H - 472);','ctx.fillRect(0, 472, VIEW_W, VIEW_H - 472);roomTexture64();',1)
s=s.replace('    // Solid 3D Perspective Wooden Desk','    roomDetails64();\n    // Solid 3D Perspective Wooden Desk',1)
art_data={f.stem:'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (p.parent/'assets/processed/art52').glob('*.webp')}
art53_data={f.stem:'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in [* (p.parent/'assets/processed/art53').glob('*.webp'), * (p.parent/'assets/environments').glob('*.webp')]}
journey=(p/'journey.js').read_text(); va=journey.index(" const g=ctx.createLinearGradient(0,244"); vb=journey.index(' for(let i=6;i>0;i--)',va); journey=journey[:va]+" runnerLandscape64();\n"+journey[vb:]
hub=(p/'hub54.js').read_text().replace("ctx.drawImage(art53.hub_art,0,0,1280,720);","ctx.drawImage(art53.hub_art,0,0,1280,720);hubDawn64();").replace("'Дальше: '+n.name","saveState.finaleOpened?'Свободное путешествие':'Дальше: '+n.name").replace("const active=n.id===next;","const active=n.id===next&&!saveState.finaleOpened;")
art_code='const ART52_DATA='+json.dumps(art_data,separators=(',',':'))+';\n'+(p/'art52.js').read_text()+'\nconst ART53_DATA='+json.dumps(art53_data,separators=(',',':'))+';\n'+(p/'art53.js').read_text()+'\n'+hub+'\n'+(p/'qa55.js').read_text()+'\n'+journey+'\n'+(p/'demo61.js').read_text()+'\n'+(p/'demo62.js').read_text()+'\n'+(p/'demo63.js').read_text()+'\n'+(p/'demo64.js').read_text()+'\n'+(p/'rework80.js').read_text()+'\n'+(p/'rework90.js').read_text()
worlds=(p/'worlds.js').read_text(); a=worlds.index("backdrop('sky',.08);ctx.save();ctx.translate"); b=worlds.index("for(let j=0;j<4;j++){ctx.strokeStyle",a); worlds=worlds[:a]+"arena64();ctx.save();ctx.translate(Math.sin(worldTime*90)*B.shake,0);arenaFloor64();"+worlds[b:]; s=s.replace('  renderReady = true;', '\n'.join(worlds if x=='worlds.js' else (p/x).read_text() for x in ['core.js','race.js','worlds.js','runner_sprites.js','runner.js','polish.js'])+'\n'+art_code+'\n  renderReady = true;')
s=s.replace("document.title='Лео и Седьмой Горизонт · Глава первая'", "document.title='Лео и Седьмой Горизонт · 0.9.0'")
# Keep a separate developer entry point, accessible only in that build.
if '--test' in sys.argv:
    s=s.replace('leo_horizon7_story','qa60_horizon7_story')
    s=s.replace('  renderReady = true;', '''  window.h7Test={go:(s)=>{nextSceneTarget=null;transition=0;cinema=null;coach=null;for(const m of [modal,rewardModal,shopModal,achModal,$('inventoryModal')])m.classList.remove('open');enterScene(s);cinema=null;coach=null;},state:()=>({scene,R,C,B,F,story,saveState,hub,subwayState,cinema,prologueState,roomReady,H5,shopVisit4,roomTarget,coach,pressed:[...pressed],S}),roomClick:(pt)=>roomClick55(pt),input:(k)=>inputDown(k),hubClick:(pt)=>hubClick5(pt),raceContact:()=>raceContactDepth5(),raceProject:(d)=>projectRoad(d),press:(k,on=true)=>on?pressed.add(k):pressed.delete(k),tick:(dt)=>update(dt),raceInit:(i)=>initRace(i),act:()=>action(),caveUse:(o)=>caveUse4(o),caveClick:(pt)=>caveClick4(pt),boxHit:(h)=>boxHit4(h),runnerMove:(d)=>shiftSubwayLane(d),runnerJump:()=>jumpSubway3D(),runnerSlide:()=>slideRunner4(),raceObjects:()=>R.pickups,render:()=>render(),runnerPose:()=>runnerPose51(),artAssets:()=>Object.fromEntries(Object.entries(art52).map(([k,v])=>[k,imgReady(v)])),cinema:(lines)=>startCinema(lines,()=>{}),art53Assets:()=>Object.fromEntries(Object.entries(art53).map(([k,v])=>[k,imgReady(v)])),hubNodes:()=>hubNodes5,hubGraph:()=>({nodes:graph5,edges:edges5}),hubPath:(a,b)=>path54(a,b),hubFloor:(x,y)=>floor54(x,y),cavePath:(a,b)=>cavePath55(a,b),hubWalk:(n)=>walkTo5(n),hubDirection:(x,y,w)=>isoDirection54({x,y},w),hubCamera90:()=>({...hubCam90}),hubScreen90:(p)=>hubScreen90(p),hubGarden90:()=>gardenNodes90,runnerDraw90:()=>runnerQueue90(),runnerBlend90:()=>runnerBlend90(),mineGait90:()=>C.gait90||0,hubPoint:(x,y)=>P54(x,y),garage:()=>garage4(),caveRoom:(i)=>makeCaveRoom4(i),boxRound:(i)=>initBox(i),bossPhase:(i)=>initBoss(i),runnerAssets:()=>Object.fromEntries(Object.entries(rearSprites).map(([k,v])=>[k,v.complete&&v.naturalWidth===256]))};\n  const testButton=document.createElement('button');testButton.textContent='ТЕСТ';testButton.className='ui-btn';testButton.style.cssText='position:fixed;right:5px;bottom:5px;z-index:1000';document.body.append(testButton);testButton.onclick=()=>{const n=prompt('1 — пролог, 2 — хаб, 3 — экспресс, 4 — шахта, 5 — бокс, 6 — футбол, 7 — гонки, 8 — финал','7');const sc=['','prologue','map','subway3d','cave2','box2','soccer2','race2','boss2'][Number(n)];if(sc)window.h7Test.go(sc);};\n  renderReady = true;''')
out=Path(sys.argv[1]) if len(sys.argv)>1 else p/'index.html'
out.write_text(s)
