// EXPRЕSS — five authored sections and a temporary rear-facing animated character.
const runnerSections4=['Станция','В погоню!','Тёмный тоннель','Горный мост','Догони экспресс'];
let runnerSlide4=0,runnerAnnounce4=1.55,runnerSector4=0,runnerEnd4=0;
const oldRunnerInit4=initSubway3D;
initSubway3D=function(){oldRunnerInit4();const s=subwayState;s.items=[];s.totalZ=570;s.baseSpeed=5.8;runnerSlide4=0;runnerAnnounce4=1.55;runnerSector4=0;runnerEnd4=0;
// Each row: [distance, train lanes, low-barrier lanes, overhead lanes, reward lane, optional boost].
const phases=[
 [[12,[],[],[],0,0],[22,[-1],[],[],1,0],[34,[1],[0],[],-1,0],[46,[0],[],[],1,0],[58,[-1],[1],[],0,0],[69,[1,0],[],[],-1,0],[81,[],[0],[],0,0],[94,[-1,1],[],[],0,0],[105,[0],[],[],1,1]],
 [[11,[0],[],[],-1,1],[24,[1],[0],[],-1,0],[36,[-1],[],[],1,0],[49,[1,0],[],[],-1,0],[63,[-1],[1],[],0,1],[77,[0],[1],[],-1,0],[91,[-1,0],[],[],1,0],[104,[1],[],[],0,1]],
 [[12,[],[],[0],0,0],[26,[-1,1],[],[0],0,0],[41,[0],[],[1],-1,0],[54,[-1],[0],[],1,0],[67,[1],[],[-1],0,0],[82,[0,1],[],[-1],-1,0],[96,[-1],[],[1],0,1],[106,[1],[],[],0,0]],
 [[12,[0],[1],[],-1,0],[26,[-1],[0],[],1,1],[39,[1],[],[0],-1,0],[52,[-1,1],[],[],0,0],[66,[0],[],[-1],1,0],[80,[1],[0],[],-1,0],[94,[-1,0],[],[],1,1],[106,[],[1],[0],-1,0]],
 [[10,[0,1],[],[],-1,0],[25,[-1],[0],[],1,1],[38,[1],[],[0],-1,0],[51,[-1,1],[0],[],0,0],[65,[0],[],[1],-1,0],[79,[-1,0],[],[],1,1],[91,[1],[0],[],-1,0],[103,[-1,1],[],[],0,1]]
];phases.forEach((rows,sector)=>rows.forEach(([z,tr,lo,hi,coin,g])=>{z+=sector*114;for(const lane of tr)s.items.push({kind:'train',lane,z,y:0,lenZ:sector>=1&&tr.length===1?6.8:3.1,hit:false});for(const lane of lo)s.items.push({kind:'low',lane,z,y:0,lenZ:.45,hit:false});for(const lane of hi)s.items.push({kind:'high',lane,z,y:0,lenZ:.35,hit:false});if(g)s.items.push({kind:'gate',lane:coin,z:z+3,y:0,taken:false});for(const lane of tr){for(let i=0;i<(sector>=1&&tr.length===1?3:1);i++)s.items.push({kind:"coin",lane,z:z+1.5+1.8*i,y:188,taken:false});}for(let i=0;i<=0;i++)s.items.push({kind:'coin',lane:coin,z:z+i*.66,y:lo.includes(coin)?Math.max(26,112-Math.abs(i)*34):28,taken:false});}));};
function slideRunner4(){if(scene!=='subway3d'||subwayState.finished||cinema||busy()||!subwayState.grounded)return;runnerSlide4=.82;playTone(280,.23,.04,'triangle',115);}
window.addEventListener('keydown',e=>{if(scene==='subway3d'&&!e.repeat&&['ArrowDown','KeyS','ShiftLeft','ShiftRight'].includes(e.code)){e.preventDefault();slideRunner4();}},true);
const runnerSync4=syncControlVisibility;syncControlVisibility=function(){runnerSync4();if(scene==='subway3d'){desktopHint.textContent='← → — путь · ↑ / Space — прыжок · ↓ — подкат';btnPunch.style.display='flex';btnPunch.textContent='ПОДКАТ';btnJump.textContent='ПРЫЖОК';}else btnPunch.textContent='УДАР';if(scene==='box2'){desktopHint.textContent='WASD — шаг · Space / J — удар · K — сильный · Shift — блок · Q — супер';$('b2').textContent='БЛОК';}};
btnPunch.addEventListener('pointerdown',e=>{if(scene==='subway3d')slideRunner4();});
function highBarrier4(it,relZ){const p=projSubway3D(it.lane,0,relZ),w=190*p.sc,h=205*p.sc;ctx.save();ctx.translate(p.x,p.y);ctx.fillStyle='#594b3d';ctx.fillRect(-w*.5,-h,w*.075,h);ctx.fillRect(w*.425,-h,w*.075,h);ctx.fillStyle='#a76c36';ctx.fillRect(-w*.54,-h,w*1.08,h*.36);for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#e4b45c':'#5e4433';ctx.fillRect(-w*.5+i*w/5,-h+h*.03,w/5,h*.28);}if(p.sc>.28)txt('↓',0,-h+h*.17,Math.max(9,43*p.sc),'#fff4c4','center',true);ctx.restore();}
// Rear-facing illustrated sprite animation.
// Draw the supplied rear-facing art, with a consistent foot/board anchor.
function runnerPose51(){
 const s=subwayState,board=s.scrollZ>=114,sliding=runnerSlide4>0;
 if(board){if(sliding)return ['board3',.73];if(!s.grounded)return ['board3',1];const delta=s.lane-s.laneX;return [delta<-.12?'board1':delta>.12?'board2':'board0',1];}
 if(sliding){const t=.82-runnerSlide4;return [t<.14?'slide0':t<.64?'slide1':'slide2',1];}
 if(!s.grounded){return [s.vy>510?'jump0':s.vy>130?'jump1':s.vy> -140?'jump2':'jump3',1];}
 if(s.finished||coach||cinema)return ['idle',1];
 return ['run'+(Math.floor(worldTime*12)%6),1];
}
function runnerHero4(){const [key,sy]=runnerPose51(),im=rearSprites[key];if(!im||!im.complete||!im.naturalWidth)return;const scale=.88;ctx.save();ctx.scale(scale,scale*sy);ctx.drawImage(im,-128,-224,256,256);ctx.restore();}

function finishRunner4(){runnerEnd4=2.8;playFanfare();}
const runnerRender4=renderSubway3DScene;renderSubway3DScene=function(){runnerRender4();const s=subwayState,sect=Math.min(4,Math.floor(s.scrollZ/114));if(sect===2){let g=ctx.createRadialGradient(640,350,185,640,350,680);g.addColorStop(0,'rgba(20,29,52,0)');g.addColorStop(.55,'rgba(15,24,46,.18)');g.addColorStop(1,'rgba(8,14,30,.82)');ctx.fillStyle=g;ctx.fillRect(0,0,1280,720);}panel(25,84,310,78,'#24465d','#f2d5a5',9);txt(runnerSections4[sect],43,105,24,'#fff2d1','left',true);txt(heart(s.hp,s.maxHp),43,142,30,'#ffb56f','left',true);panel(895,84,360,78,'#24465d','#f2d5a5',9);txt('ДО ЭКСПРЕССА',1075,103,19,'#fff2d1','center',true);bar(912,126,326,20,s.scrollZ/s.totalZ,'#7ae4dc');if(sect>0&&runnerAnnounce4>0&&!coach&&!cinema){ctx.save();ctx.globalAlpha=Math.min(1,runnerAnnounce4*2);panel(443,81,394,80,'#24465d','#ffdc90',12);txt('УЧАСТОК '+(sect+1)+'/5',640,101,17,'#ffdc90','center',true);txt(runnerSections4[sect],640,135,29,'#fff1c8','center',true);ctx.restore();}if(runnerEnd4>0){const t=1-runnerEnd4/2.8;ctx.save();ctx.globalAlpha=Math.min(1,t*4);const x=640,y=295+Math.sin(t*Math.PI)*-65+t*125;ring(x,y,55+Math.sin(worldTime*4)*6,'#ffe19a',5);fitSprite('orb',x,y+65,125);txt('ЭКСПРЕСС ДОГНАН!',640,189,42,'#fff0b0','center',true);ctx.restore();}};
const runnerUpdate4=update;update=function(dt){if(scene==='subway3d'&&!cinema&&!busy()&&!coach){runnerSlide4=Math.max(0,runnerSlide4-dt);runnerAnnounce4=Math.max(0,runnerAnnounce4-dt);}runnerUpdate4(dt);if(scene==='subway3d'&&runnerEnd4>0&&!busy()&&!cinema){runnerEnd4-=dt;if(runnerEnd4<=0)success(0,'surfer',30,'Ты догнал экспресс и вернул Турбо-ядро!',subwayState.hp>=subwayState.maxHp?3:2);}if(scene==='subway3d'&&!nextSceneTarget&&!busy()&&!cinema&&!coach){let sec=Math.min(4,Math.floor(subwayState.scrollZ/114));if(sec!==runnerSector4){runnerSector4=sec;runnerAnnounce4=1.55;runnerSlide4=0;playFanfare();if(sec===2&&!story.slideSeen){story.slideSeen=true;storeStory();}}}};
