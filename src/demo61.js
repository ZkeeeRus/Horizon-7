// Original, quiet procedural soundtrack. No network or audio downloads.
const themes61={seal:[60,64,67,71],prologue:[60,64,67,69],map:[62,65,69,72],subway3d:[57,60,64,67],cave2:[55,58,62,65],box2:[57,60,64,69],soccer2:[60,65,67,72],race2:[55,59,62,67],boss2:[57,62,65,69]};
let musicClock61=0,musicStep61=0,musicScene61='';
tickMusic=function(dt){if(!soundEnabled||!audioCtx||audioCtx.state!=='running'||document.hidden)return;if(musicScene61!==scene){musicScene61=scene;musicClock61=0;musicStep61=0;}musicClock61-=dt;if(musicClock61>0)return;const chord=themes61[scene]||themes61.map;const fast=['subway3d','race2','box2','soccer2'].includes(scene);musicClock61=fast?.38:.72;const n=musicStep61++;playTone(mtof(chord[[0,2,1,3,2,1,3,2][n%8]]+(n%8===7?12:0)),fast?.42:.85,.012,'sine');if(n%4===0)playTone(mtof(chord[0]-12),1.6,.009,'triangle');};
// Losing focus must never leave the hero moving or an active challenge running.
window.addEventListener('blur',()=>{clearInput();if(['subway3d','cave2','box2','soccer2','race2','boss2'].includes(scene))pause55();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInput();if(['subway3d','cave2','box2','soccer2','race2','boss2'].includes(scene))pause55();}});
