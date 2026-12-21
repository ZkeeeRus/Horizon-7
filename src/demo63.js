// Distinct toy motion and a timed catch; shared input for keyboard and touch.
const init63=initPrologue;
initPrologue=function(){init63();prologueState.items.forEach(o=>{o.motion=0;o.catchTime=0;});};
const trigger63=triggerPrologueItem;
triggerPrologueItem=function(idx=-1){const s=prologueState,o=s.items.find(x=>!x.active);if(!o||cinema||roomReady)return;if(Math.abs(s.heroX-o.x)>78){roomTarget=o.x;return;}if(o.motion>0)return;
 if(o.id==='ball'&&o.steps===2){if(o.catchTime<.55||o.catchTime>1.15){showToast('Поймай мяч, когда он опустится в светящееся кольцо');return;}}
 const before=o.steps;trigger63(idx);if(o.steps!==before){o.motion=.32;if(o.id==='ball'&&o.steps===2)o.catchTime=.01;}};
const tick63=roomTick;
roomTick=function(dt){for(const o of prologueState.items){o.motion=Math.max(0,o.motion-dt);if(o.id==='ball'&&o.steps===2&&!o.active){o.catchTime+=dt;if(o.catchTime>1.35){o.steps=1;o.catchTime=0;showToast('Попробуй подбросить ещё раз');}}}tick63(dt);const o=prologueState.items.find(x=>!x.active);if(o?.id==='ball'&&o.steps===2){stageBanner.textContent=o.catchTime>=.55&&o.catchTime<=1.15?'ЛОВИ! · Нажми действие':'Следи за мячом';}};
function toyLift63(o){if(o.active)return 0;if(o.id==='board')return o.steps?24+Math.sin(worldTime*5)*4:0;if(o.id==='ball'){if(o.steps===2)return 36+Math.max(0,Math.sin(Math.PI*Math.min(1,o.catchTime/1.2)))*120;return o.steps?36:0;}return o.steps?12:0;}
function toyTurn63(o){return o.id==='ore'&&o.steps?Math.sin(worldTime*3)*.35:0;}
const draw63=renderPrologueScene;
renderPrologueScene=function(){draw63();const o=prologueState.items.find(x=>!x.active);if(!cinema&&o?.id==='ball'&&o.steps===2){const good=o.catchTime>=.55&&o.catchTime<=1.15;ring(o.x,o.y-70,40,good?'#aaffb0':'#ffe6a6',good?4:2);panel(o.x-95,o.y-248,190,38,'#24455c','#ffdc90',9);txt(good?'ЛОВИ · E / ТАП':'Мяч летит…',o.x,o.y-229,19,good?'#aaffb0':'#fff4d9','center',true);}};
// Restored cores visibly illuminate the existing illustrated hub.
const map63=renderMapScene;
renderMapScene=function(){map63();if(!ready53('hub_art')||cinema)return;const count=saveState.cores.filter(Boolean).length;ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<4;i++){if(!saveState.cores[i])continue;const n=hubNodes5[i],g=ctx.createRadialGradient(n.x,n.y-30,4,n.x,n.y-30,85);g.addColorStop(0,'rgba(255,218,122,.24)');g.addColorStop(1,'rgba(255,218,122,0)');ctx.fillStyle=g;ctx.fillRect(n.x-85,n.y-115,170,170);}ctx.restore();panel(24,78,180,42,'#394955','#a78954',9);txt('Свет: '+count+'/4',114,99,19,'#fff0aa','center',true);};
