const assert=require('node:assert/strict');
const key=(dx,dy)=>{h.press('left',dx<0);h.press('right',dx>0);h.press('up',dy<0);h.press('down',dy>0)};
const shot=n=>{h.render();fs.writeFileSync('previews/'+n+'.png',dom.gameCanvas.toBuffer('image/png'));};
// Verify stable world-indexed posts, sorted and clipped train slices, smooth environment weights.
h.go('subway3d');const r=h.state().subwayState;r.coins=0;
for(const z of [0,20,110,113.999,114,118,220,228,235,342,450,560]){
 r.scrollZ=z;const list=h.runnerDraw90();assert(list.every((o,i)=>i===0||list[i-1].sort>=o.sort));assert(list.every(o=>o.kind==='hero'||o.d>=.64-1e-8&&o.d<=25));assert(list.filter(o=>o.kind==='train').every(o=>o.far>o.d&&o.far<=25));
}
for(let i=1;i<5;i++){r.scrollZ=114*i-.001;const a=h.runnerBlend90();r.scrollZ=114*i+.001;const b=h.runnerBlend90();assert.equal(a.a,b.a);assert.equal(a.b,b.b);assert(Math.abs(a.t-b.t)<.001);}
for(const [i,z] of [15,145,250,365,485].entries()){r.scrollZ=z;r.laneX=0;r.jumpY=0;shot('runner90-'+i)}
// Real manual navigation into the enlarged district; no click pathfinding or teleport.
h.go('map');function moveTo(x,y){for(let i=0;i<600;i++){const p=h.state().H5,dx=x-p.x,dy=y-p.y;if(Math.hypot(dx,dy)<10){key(0,0);return;}key(Math.abs(dx)>4?Math.sign(dx):0,Math.abs(dy)>4?Math.sign(dy):0);tick();assert.equal(p.path.length,0);assert(h.hubFloor(p.x,p.y));}throw Error('garden blocked '+x+','+y+' '+JSON.stringify(h.state().H5));}
for(const a of [[966,487],[1094,503],[1202,551],[1320,606],[1435,611],[1538,619]]){const p=h.hubPoint(...a);moveTo(p.x,p.y);}
for(const [x,y] of [[1207,479],[1300,482],[1400,487],[1485,500]])moveTo(x,y);
assert(h.hubCamera90().x>400);shot('garden90-before');
for(const n of h.hubGarden90().filter(n=>n.id>=81)){moveTo(n.x,n.y);h.act();tick(20);}
assert.equal(h.state().story.garden90.lit.length,3);assert(h.state().story.garden90.reward);const cash=h.state().saveState.coins;h.act();assert.equal(h.state().saveState.coins,cash);shot('garden90-after');
h.go('cave2');tick(60);const C=h.state().C;const c=h.state().C.objects.find(o=>o.type==='cart90');assert.equal(c.hp,3);const click=o=>h.caveClick({x:640+(o.u-o.v)*62,y:140+(o.u+o.v)*29-26});for(let i=0;i<3;i++){click(c);tick(400);}assert(c.done);assert(h.mineGait90()>0);shot('mine90-station');
h.caveRoom(2);tick(60);const prisms=h.state().C.objects.filter(o=>o.type==='prism90');for(let i=0;i<3;i++)for(let k=0;k<3&&prisms[i].hp!==i;k++){click(prisms[i]);tick(400);}
let cache=h.state().C.objects.find(o=>o.type==='cache90');click(cache);tick(400);assert(cache.done);shot('mine90-runes');
h.go('box2');tick(250);shot('box90');h.go('soccer2');tick(90);shot('football90');
// New room checkpoints must be valid even before the 0.9 object append module initializes.
h=load();await Promise.all(images.map(i=>i.decode()));assert(h.state().story.stops[1]?.objects?.length===9);assert(h.state().story.garden90.reward);console.log('REWORK90 PASS — depth clipping, transition continuity, manual camera garden, persistent reward, cart and prism puzzles, actual gait');
