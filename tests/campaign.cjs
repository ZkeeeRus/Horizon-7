const assert=require('node:assert/strict');
const state=()=>h.state(),frame=()=>tick(),click=id=>get(id).click(),open=id=>get(id).classList.contains('open');
let frames=0;const t=(n=1)=>{tick(n);frames+=n};
const close=()=>{for(let i=0;i<20&&state().cinema;i++){t(120);h.act();}assert(!state().cinema,'dialog did not end');};
const advance=()=>{for(let i=0;i<4;i++){t(75);close();}};
const keys=(dx,dy)=>{h.press('left',dx<0);h.press('right',dx>0);h.press('up',dy<0);h.press('down',dy>0)};
const move=(p,x,y,tolerance=6)=>keys(Math.abs(x-p.x)>tolerance?Math.sign(x-p.x):0,Math.abs(y-p.y)>tolerance?Math.sign(y-p.y):0);
const snap=(name)=>{h.render();fs.writeFileSync('previews/'+name+'.png',dom.gameCanvas.toBuffer('image/png'))};
const button=()=>get('adventureActions').children[0].click();
const reward=()=>{assert(open('rewardModal'),'missing world reward');click('rewardContinueBtn');advance();assert.equal(state().scene,'map');};
const portal=i=>{assert.equal(state().scene,'map');close();const n=h.hubNodes()[i];h.hubClick({x:n.x,y:n.y+15});for(let j=0;j<800&&!state().cinema&&state().scene==='map'&&!open('adventureModal')&&!open('shopModal');j++)t();advance();};
const check=(name)=>console.log(name,frames/60,state().scene,state().saveState.cores);
assert.equal(state().scene,'seal');
click('touchSealBtn');advance();assert.equal(state().scene,'prologue');close();
for(let j=0;j<3;j++){const o=state().prologueState.items[j];h.roomClick({x:o.x,y:o.y-20});for(let k=0;k<400&&!o.steps;k++)t();assert(o.steps===1,'first toy interaction');t(24);h.act();if(j===1){assert.equal(o.steps,2);t(52);h.act();}assert(o.active,'toy '+j);t(24);close();}
assert(state().roomReady);snap('prologue_open');h.roomClick({x:604,y:450});advance();assert.equal(state().scene,'map');check('prologue');
portal(0);assert.equal(state().scene,'subway3d');close();
if(state().coach){h.runnerMove(1);t(20);h.runnerJump();t(20);h.runnerMove(-1);t(40);}
const run=state().subwayState;
for(let n=0;n<15000&&!open('rewardModal');n++){if(state().cinema){close();continue;}if(open('adventureModal'))throw Error(get('adventureTitle').textContent);let lanes=[-1,0,1].map(l=>({l,blocks:run.items.filter(o=>['train','low','high'].includes(o.kind)&&Math.abs(o.lane-l)<.2&&o.z-run.scrollZ>-.9&&o.z-run.scrollZ<5)}));lanes.sort((a,b)=>a.blocks.length-b.blocks.length||Math.abs(a.l-run.lane)-Math.abs(b.l-run.lane));let target=lanes[0];if(target.l!==run.lane)h.runnerMove(Math.sign(target.l-run.lane));if(target.blocks.length){let o=target.blocks[0],d=o.z-run.scrollZ;if(o.kind==='high'&&d<3&&run.grounded)h.runnerSlide();else if(o.kind!=='high'&&d<3.6&&d>1.3&&run.grounded)h.runnerJump();}t();}
reward();check('Express');
portal(5);assert(open('shopModal'));click('closeShopBtn');assert(state().saveState.items.sneakers);
portal(1);assert.equal(state().scene,'cave2');close();keys(1,0);t(15);keys(0,0);
const mineClick=o=>h.caveClick({x:640+(o.u-o.v)*62,y:140+(o.u+o.v)*29-26});
const mine=(type,filter=()=>true)=>{let o=state().C.objects.find(o=>o.type===type&&!o.done&&filter(o));assert(o,type);mineClick(o);t(420);close();return o};
for(let k of ['wood','wood','stone','stone','bench','exit'])mine(k);assert.equal(state().C.room,1);
for(let i=0;i<4;i++)mine('ore');mine('bridge');mine('exit');assert.equal(state().C.room,2);
for(let i=0;i<3;i++)mine('rune',o=>o.id===i);mine('exit');assert.equal(state().C.room,3);
let C=state().C,b=C.objects.find(o=>o.type==='boss');
for(let i=0;i<5500&&!b.done;i++){if(open('adventureModal'))throw Error('golem died');const d=Math.hypot(C.u-b.u,C.v-b.v);let u=b.u-2.85,v=b.v; if(C.bossMode==='open'&&C.bossClock>1.1){u=b.u-1.05;v=b.v;}const du=u-C.u,dv=v-C.v;keys(Math.abs(du-dv)>.08?Math.sign(du-dv):0,Math.abs(du+dv)>.08?Math.sign(du+dv):0);if(d<1.32&&C.bossMode==='open'&&C.attack<=.04)h.act();t();}
keys(0,0);assert(b.done,'golem');mine('exit');reward();check('Mine');
portal(2);assert.equal(state().scene,'box2');close();
for(let j=0;j<3;j++){let B=state().B;for(let i=0;i<10000&&!B.ended;i++){const e=B.foes.filter(o=>o.hp>0).sort((a,b)=>Math.hypot(a.x-B.p.x,a.y-B.p.y)-Math.hypot(b.x-B.p.x,b.y-B.p.y))[0];if(!e)break;const threat=B.foes.some(o=>o.hp>0&&o.mode==='wind'&&o.t<.30&&Math.abs(o.x-B.p.x)<145&&Math.abs(o.y-B.p.y)<75);h.press('b',threat);move(B.p,e.x-Math.sign(e.x-B.p.x||1)*90,e.y,9);if(!threat&&B.punch<=0&&Math.abs(e.x-B.p.x)<140&&Math.abs(e.y-B.p.y)<58){h.boxHit(true);}t();}keys(0,0);h.press('b',false);assert(B.ended&&B.hp>0,'boxing '+j+' '+B.hp);if(j<2){assert(open('adventureModal'));button();}else advance();}
assert.equal(state().scene,'soccer2');check('Box');
let S=state().S;for(let i=0;i<18000&&!S.ended;i++){if(S.ball.owner==='p'){move(S.p,950,S.keeper.y>390?310:480,8);if(S.p.x>870&&S.kick<=0)h.act();}else move(S.p,S.ball.x,S.ball.y,7);t();}
keys(0,0);console.log('football score',S.score);reward();check('Football');
portal(3);assert(open('adventureModal'));button();advance();assert.equal(state().scene,'race2');
for(let stage=0;stage<3;stage++){let r=state().R;h.press('up');for(let n=0;n<15000&&!r.finished;n++){const q=r.pickups.filter(p=>!p.taken&&p.z>=r.z-2&&p.z<r.z+300&&p.kind==='boost')[0];let target=q?q.lane:0;let a=r.ais.find(a=>Math.abs(a.z-r.z)<45&&Math.abs(a.lane-target)<.32);if(a&&(!q||q.z-r.z>65))target=a.lane<0?.65:-.65;let diff=target-r.lane;h.press('left',diff<-.035);h.press('right',diff>.035);h.press('a',r.nitro>0&&r.speed>110);t();}assert(r.finished);console.log('race',stage,get('adventureTitle').textContent);assert(get('adventureTitle').textContent.includes('1 место')||get('adventureTitle').textContent.includes('2 место'));keys(0,0);h.press('a',false);button();}
reward();check('Race');
portal(4);assert.equal(state().scene,'boss2');close();if(state().coach){h.act();t(15);}
for(let phase=0;phase<3;phase++){let F=state().F;for(let i=0;i<9500&&!F.ended;i++){if(phase===0){const n=F.nodes[F.active];if(n)move(F.p,n.x,n.y,5);if(F.t<.7&&Math.abs(F.p.x-F.beamX)<150&&F.shieldCD<=0)h.act();}if(phase===1){keys(0,0);if(F.shots.some(q=>!q.reflect&&Math.hypot(q.x-F.p.x,q.y-F.p.y)<150)&&F.shieldCD<=0)h.act();}if(phase===2){const n=F.carried!=null?{x:640,y:390}:F.cores.find(x=>!x.lit);if(n)move(F.p,n.x,n.y,6);if(Math.abs(F.p.y-(315+115*F.sweep))<100&&F.t<.75&&F.shieldCD<=0)h.act();}t();}
keys(0,0);assert(F.ended&&F.hp>0,'boss '+phase+' '+F.hp);advance();}
assert(state().saveState.finaleOpened&&state().F.mode==='gift');snap('birthday');h.act();advance();assert.equal(state().scene,'map');check('GIFT & EPILOGUE');console.log('CAMPAIGN PASS');
h=load();await Promise.all(images.map(i=>i.decode()));assert(state().saveState.finaleOpened);assert(state().saveState.cores.every(Boolean));assert.equal(state().scene,'map');snap('dawn_reload');console.log('SAVE RELOAD PASS');
