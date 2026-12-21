const h7Test=h,document={querySelector:q=>get(q.slice(1))};
console.log((()=>{h7Test.go('cave2');const tick=(n)=>{for(let i=0;i<n;i++)h7Test.tick(1/60)},close=()=>{for(let i=0;i<10&&h7Test.state().cinema;i++){tick(120);h7Test.act();}},click=o=>{h7Test.caveClick({x:640+(o.u-o.v)*62,y:140+(o.u+o.v)*29-26});tick(450);close();};const useType=(type)=>{let o=h7Test.state().C.objects.find(o=>o.type===type&&!o.done);click(o);return o.done;};let results=[];for(const k of ['wood','wood','stone','stone'])results.push(useType(k));click(h7Test.state().C.objects.find(o=>o.type==='bench'));const pick=h7Test.state().C.pick;click(h7Test.state().C.objects.find(o=>o.type==='exit'));const room1=h7Test.state().C.room;for(let i=0;i<4;i++){let o=h7Test.state().C.objects.find(o=>o.type==='ore'&&!o.done);if(o)click(o);}const gems=h7Test.state().C.crystal;click(h7Test.state().C.objects.find(o=>o.type==='bridge'));const bridge=h7Test.state().C.bridge;click(h7Test.state().C.objects.find(o=>o.type==='exit'));const room2=h7Test.state().C.room;for(let i=0;i<3;i++){let o=h7Test.state().C.objects.find(o=>o.type==='rune'&&o.id===i);if(o)click(o);}const runes=h7Test.state().C.runes;click(h7Test.state().C.objects.find(o=>o.type==='exit'));return {results,pick,room1,gems,bridge,room2,runes,room3:h7Test.state().C.room}})());
console.log((()=>{let s=h7Test.state();s.C.u=5.2;s.C.v=3.7;for(let i=0;i<2600&&!s.C.ended;i++)h7Test.tick(1/60);return {ended:s.C.ended,hp:s.C.hp}})());
console.log((()=>{h7Test.go('soccer2');const s=h7Test.state().S;s.ball.owner='p';h7Test.act();const noKick=s.kick===0;s.freeze=0;s.p.x=1080;s.p.y=350;s.ai.x=300;s.ai.y=200;s.dir={x:1,y:0};h7Test.tick(1/60);const noDribble=s.score[0]===0;h7Test.act();for(let i=0;i<180&&s.score[0]===0;i++)h7Test.tick(1/60);return {noKick,noDribble,score:s.score}})());
console.log((()=>{h7Test.go('race2');const r=h7Test.state().R;r.ais=[];h7Test.press('up');for(let i=0;i<2200;i++)h7Test.tick(1/60);h7Test.press('up',false);return {lane:r.lane,dist:r.z,nitro:r.nitro}})());
console.log((()=>{h7Test.go('boss2');h7Test.bossPhase(1);h7Test.act();const s=h7Test.state().F;return {shield:s.shield,cd:s.shieldCD}})());
console.log((()=>{h7Test.go('box2');const b=h7Test.state().B;b.ready=0;const e=b.foes[0];b.p.x=e.x-75;b.p.y=e.y;b.dir=1;const hp=e.hp;h7Test.boxHit(false);const noEarly=e.hp===hp;for(let i=0;i<10;i++)h7Test.tick(1/60);return {noEarly,hit:e.hp<hp}})());
console.log((()=>{h7Test.go('boss2');h7Test.bossPhase(2);let f=h7Test.state().F;f.p.x=f.cores[0].x;f.p.y=f.cores[0].y;h7Test.tick(1/60);const picked=f.carried===0&&!f.cores[0].lit;f.p.x=640;f.p.y=390;h7Test.tick(1/60);return {picked,delivered:f.cores[0].lit&&f.carried===null}})());
console.log((()=>{h7Test.go('subway3d');const s=h7Test.state().subwayState;let jumps=0,steps=0;for(;steps<12000&&!s.finished;steps++){if(h7Test.state().cinema){for(let i=0;i<120;i++)h7Test.tick(1/60);h7Test.act();continue;}let lanes=[-1,0,1].map(l=>({l,blocks:s.items.filter(o=>['train','low','high'].includes(o.kind)&&Math.abs(o.lane-l)<.2&&o.z-s.scrollZ>-.9&&o.z-s.scrollZ<5)}));lanes.sort((a,b)=>a.blocks.length-b.blocks.length||Math.abs(a.l-s.lane)-Math.abs(b.l-s.lane));let target=lanes[0];if(target.l!==s.lane)h7Test.runnerMove(Math.sign(target.l-s.lane));if(target.blocks.length){let o=target.blocks[0];let d=o.z-s.scrollZ;if(o.kind==='high'&&d<3&&s.grounded)h7Test.runnerSlide();else if(o.kind!=='high'&&d<3.6&&d>1.3&&s.grounded){h7Test.runnerJump();jumps++;}}h7Test.tick(1/60);}return {steps,jumps,z:s.scrollZ,hp:s.hp,finished:s.finished,checkpoint:s.checkpoint};})());
console.log((()=>{h7Test.go('race2');const out=[];for(let stage=0;stage<3;stage++){h7Test.raceInit(stage);const r=h7Test.state().R;h7Test.press('up');let n=0;for(;n<15000&&!r.finished;n++){const q=r.pickups.filter(p=>!p.taken&&p.z>=r.z-2&&p.z<r.z+300&&p.kind==='boost')[0];let target=q?q.lane:0;let a=r.ais.find(a=>Math.abs(a.z-r.z)<45&&Math.abs(a.lane-target)<.32);if(a&&(!q||q.z-r.z>65))target=a.lane<0?.65:-.65;let diff=target-r.lane;h7Test.press('left',diff<-.035);h7Test.press('right',diff>.035);h7Test.press('a',r.nitro>0&&r.speed>110);h7Test.tick(1/60);}out.push({stage,finished:r.finished,time:r.elapsed,rank:1+r.ais.filter(a=>a.z>r.z).length,passes:r.pass});document.querySelector('#adventureModal').classList.remove('open');h7Test.press('a',false);h7Test.press('left',false);h7Test.press('right',false);h7Test.press('up',false);}return out;})());
const assert=require('node:assert');
function resume(id){
 h.go('map');h.state().saveState.cores.fill(true);
 h.resume(id);
 const buttons=dom.adventureActions.children;
 assert.equal(buttons[0].textContent,'Продолжить');
 buttons[0].onclick();tick(85);
 console.log('resume',id,h.state().scene);
}
h.go('soccer2');h.goal(0);
h=load();await Promise.all(images.slice(196).map(i=>i.decode()));
resume(2);assert.equal(h.state().S.score[0],1);
h.go('race2');h.press('up');tick(1800);h.press('up',false);
const z=h.state().story.stops[3].grid.z;resume(3);assert.equal(h.state().R.z,z);
h.go('subway3d');h.state().subwayState.checkpoint=3;h.save();resume(0);assert.equal(h.state().subwayState.checkpoint,3);
h.go('box2');h.state().B.ready=0;h.state().B.foes.forEach(f=>f.hp=0);tick();resume(2);assert.equal(h.state().B.round,1);
h.go('boss2');h.bossPhase(2);let f=h.state().F;f.hp=1;f.mode='beam';f.sweep=1;f.carried=3;f.cores.slice(0,3).forEach(n=>n.lit=true);f.p.y=390;tick();assert(f.ended&&!f.cores[3].lit);
h.go('boss2');for(let i=0;i<3;i++){Object.assign(h.state().F.p,h.state().F.nodes[i]);tick();}
resume(4);assert.equal(h.state().F.phase,1);
h.go('soccer2');const match=h.state().S;match.time=.01;match.freeze=0;tick(2);assert(match.overtime&&!match.ended);h.goal(0);assert(match.ended);
console.log('PASS');
h.shop();resume(1);assert.equal(h.state().C.room,3);assert(h.state().C.pick);
h.go('box2');const B=h.state().B;B.ready=0;const e=B.foes[0];Object.assign(e,{x:B.p.x+92,y:B.p.y,dir:-1,mode:'wind',t:.12});h.press('b');tick(10);assert.equal(B.super,30);assert.equal(B.hp,100);
let paths=0;for(const a of h.hubNodes())for(const b of h.hubNodes())if(a!==b&&h.hubPath(a,b))paths++;console.log('routes',paths);assert(paths>=56);
for(const [s,z] of [['subway3d',20],['subway3d',159],['subway3d',242],['subway3d',351],['subway3d',485],['soccer2',1],['boss2',1],['cave2',3]]){
 h.go(s);
 if(s==='subway3d')h.state().subwayState.scrollZ=z;
 if(s==='soccer2'){let S=h.state().S;S.freeze=0;S.ball.owner='p';S.p.x=760;tick(3);}
 if(s==='boss2'){h.bossPhase(1);tick(192);}
 if(s==='cave2')h.caveRoom(3);
 h.render();fs.writeFileSync('frame'+s+z+'.png',dom.gameCanvas.toBuffer('image/png'));
}
