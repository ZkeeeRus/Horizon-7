const assert=require('node:assert/strict');
const keys=(dx,dy)=>{h.press('left',dx<0);h.press('right',dx>0);h.press('up',dy<0);h.press('down',dy>0)};
const points=[
 [[680,465],[552,394],[484,338],[397,294],[342,271]],
 [[966,468],[1070,398],[1133,329],[1239,281],[1370,250]],
 [[647,500],[544,506],[440,550],[330,601],[233,609]],
 [[966,487],[1094,503],[1202,551],[1320,606],[1435,611]],
 [[838,554],[842,588],[852,615]]
];
const center=[820,528];let count=0;
function walk(coord){
 const goal=h.hubPoint(...coord);assert(h.hubFloor(goal.x,goal.y),'bad manual target '+coord);
 for(let i=0;i<450;i++){const p=h.state().H5,dx=goal.x-p.x,dy=goal.y-p.y;if(Math.hypot(dx,dy)<12){keys(0,0);return;}
 keys(Math.abs(dx)>4?Math.sign(dx):0,Math.abs(dy)>4?Math.sign(dy):0);
 tick();assert.equal(p.path.length,0,'manual movement invoked pathfinding');assert(h.hubFloor(p.x,p.y),'left walkable floor');}
 const p=h.state().H5;throw Error('manual stuck at '+JSON.stringify({goal,p}));
}
for(const route of points){h.go('map');for(const p of route)walk(p);for(const p of [...route].reverse().slice(1))walk(p);walk(center);count+=2;}
for(const [x,y,row,flip] of [[0,1,0,false],[1,1,1,false],[1,0,2,false],[1,-1,3,false],[0,-1,4,false],[-1,-1,3,true],[-1,0,2,true],[-1,1,1,true]]){const q=h.hubDirection(x,y,true);assert.equal(q.key,'hero_walk80');assert.equal(q.row,row);assert.equal(q.flip,flip);assert(q.col>=1&&q.col<=3);}
console.log('MANUAL BRIDGES PASS',count,'eight atlas directions');
for(let stage=0;stage<3;stage++){
 h.go('race2');h.raceInit(stage);const r=h.state().R;r.count=0;r.z=stage*777+750;r.speed=125;r.nitro=60;r.steer=.12;r.lane=.15;
 r.ais.forEach((a,i)=>{a.z=r.z+(i+1)*70;a.lane=[-.64,0,.64][i]});
 h.render();fs.writeFileSync('previews/race80-'+stage+'.png',dom.gameCanvas.toBuffer('image/png'));
}
