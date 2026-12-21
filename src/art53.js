// 0.5.3: second art pass. Rendering and navigation aligned with the new illustrated hub.
const art53={};
for(const [k,src] of Object.entries(ART53_DATA)){const im=new Image();im.src=src;art53[k]=im;}
function ready53(k){return imgReady(art53[k]);}
function foot53(k,x,y,h,flip=false,offset=0){if(!ready53(k))return false;const im=art53[k],w=h*im.naturalWidth/im.naturalHeight;ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.drawImage(im,-w/2+offset,-h,w,h);ctx.restore();return true;}
const poseBase53=drawHeroPose;
function costume53(fn){ctx.save();const c=costumeList.find(c=>c[0]===saveState.outfit);if(c&&c[3])ctx.filter=`hue-rotate(${c[3]}deg)`;fn();ctx.restore();}
let hubHeading53={x:0,y:1},caveHeading53={x:0,y:1},lastMine53=null;
function heading53(dx,dy,old){return Math.hypot(dx,dy)>.003?{x:dx,y:dy}:old;}
function isoHero53(x,y,h,heading,walk,kind='hub'){
 const dx=heading.x,dy=heading.y;let k=null;
 if(dy<-Math.abs(dx)*.8)k=Math.abs(dx)<Math.abs(dy)*.45?(walk&&Math.floor(worldTime*9)%2?'iso_n1':'iso_n0'):dx>0?'iso_ne':'iso_nw';
 else if(Math.abs(dx)>Math.abs(dy)*.8)k=dx>0?(walk&&Math.floor(worldTime*9)%2?'iso_se':'iso_e'):(walk&&Math.floor(worldTime*9)%2?'iso_sw':'iso_w');
 // The generated atlas has no reliable south-facing cycle. Retain the original art there.
 if(!k&&kind==='mine'&&!walk)k='mine_lamp';
 const bob=walk?Math.sin(worldTime*15)*1.8:0;
 if(k&&ready53(k)){drawContactShadow(x,y,20*h/93,7*h/93,.5);costume53(()=>foot53(k,x,y+bob,h));return;}
 poseBase53(walk?'r'+Math.floor(worldTime*12)%6:'idle',x,y,h,dx<0?-1:1,1,1,0,true);
}
const updateHub53=updateHub;updateHub=function(dt){const x=H5.x,y=H5.y;updateHub53(dt);hubHeading53=heading53(H5.x-x,H5.y-y,hubHeading53);};
const updateCave53=updateCave;updateCave=function(dt){const p=caveIso4(C.u,C.v);updateCave53(dt);const q=caveIso4(C.u,C.v);caveHeading53=heading53(q.x-p.x,q.y-p.y,caveHeading53);};
const makeRoom53=makeCaveRoom4;makeCaveRoom4=function(n){makeRoom53(n);lastMine53=null;caveHeading53={x:0,y:1};};
const caveUse53=caveUse4;caveUse4=function(o){if(!o||C.ended||C.attack>.04)return;const before=C.crystal;caveUse53(o);lastMine53={type:o.type,gem:C.crystal>before,at:worldTime,dir:Math.sign(caveIso4(o.u,o.v).x-caveIso4(C.u,C.v).x)||C.dir};};
function caveHero53(x,y){if(lastMine53?.gem&&worldTime-lastMine53.at<.55&&ready53('mine_gem')){drawContactShadow(x,y,22,7,.5);costume53(()=>foot53('mine_gem',x,y,119));return;}if(C.attack>0&&lastMine53&&['ore','stone','wood','boss'].includes(lastMine53.type)){if(C.pick&&ready53('mine_pick_isolated')){drawContactShadow(x,y,22,7,.5);costume53(()=>foot53('mine_pick_isolated',x,y,106,lastMine53.dir<0,14));return;}poseBase53('bJab',x,y,106,C.dir,1,1,0,true);return;}isoHero53(x,y,106,caveHeading53,C.walk,'mine');}
function golem53(o,x,y){const k=o.done?'golem_idle':C.bossMode==='open'?'golem_stun':C.bossMode==='wave'?'golem_slam':C.bossClock<.6?'golem_punch':'golem_magic';return foot53(k,x,y+14,k==='golem_stun'?152:175);}
// All foot anchors follow the positions used by the existing physics.
let boxSuperUntil53=0;
const initBox53=initBox;initBox=function(r=0){initBox53(r);boxSuperUntil53=0;};
function boxHero53(){let k='box_guard',h=190,offset=0;
 if(B.ended&&B.hp>0&&B.foes.every(e=>e.hp<=0))k='box_win';
 else if(B.hit>.45&&!B.block){k='box_hit';offset=-8;}
 else if(worldTime<boxSuperUntil53){k='box_super';offset=20;}
 else if(B.block){k=moveY()>0?'box_duck':'box_block';if(k==='box_duck')h=145;}
 else if(B.punch>0){const t=B.punch/(B.heavy?.58:.29);if(t>.75){k=B.heavy?'box_hook':'box_step';}else if(t>.18){k=B.heavy?'box_upper':B.combo%2?'box_cross':'box_jab';offset=20;}else k='box_guard';}
 else if(moveX()||moveY())k=Math.floor(worldTime*10)%2?'box_run':'box_step';
 if(k==='box_win'||k==='box_upper')h=198;
 if(k==='box_run')h=175;
 drawContactShadow(B.p.x,B.p.y,55,14,.5);costume53(()=>{if(!foot53(k,B.p.x,B.p.y,h,B.dir<0,offset))poseBase53('bGuard',B.p.x,B.p.y,h,B.dir);});
}
const robotBase53=drawBoxRobot4;drawBoxRobot4=function(e){const k=['robot_blue','robot_gold','robot_king'][e.type];if(!ready53(k)){robotBase53(e);return;}let h=[164,235,206][e.type];if(e.mode==="wind")windup56(e);drawContactShadow(e.x,e.y,h*.32,15,.55);ctx.save();ctx.translate(e.x,e.y);if(e.hp<=0){ctx.globalAlpha=.38;ctx.rotate(Math.PI/2);ctx.translate(-48,-35);}else if(e.hit>0){ctx.filter='brightness(1.35)';}if(e.mode==='wind'){ring(0,-h*.5,h*.42,'#ffb96a',5);ctx.scale(1.04,.96);}if(e.mode==='strike'){ctx.translate(e.dir*20,0);ctx.rotate(e.dir*.10);}foot53(k,0,0,h,e.dir<0);ctx.restore();if(e.hp>0){bar(e.x-52,e.y-h-15,104,12,e.hp/e.max,'#ff9a65');if(e.mode==='wind')txt('!',e.x,e.y-h-32,29,'#ffd976','center',true);}};
// Illustrated portraits for the new NPCs, retaining the already approved Leo and Lumen portraits.
const portraitBase53=drawPortrait52;drawPortrait52=function(who,line,y){if(portraitBase53(who,line,y))return true;const k=who==='Хранитель ночи'?'keeper_portrait':/Мастер|Механик|Шахтёр/.test(who)?'merchant_portrait':null;if(!k||!ready53(k))return false;const im=art53[k];return foot53(k,96,y+165,Math.min(205,186*im.naturalHeight/im.naturalWidth));};
function keeper53(x,y){const k=F.mode==='gift'?'keeper_peace':F.phase===1?'keeper_orb':F.mode==='beam'||F.mode==='wave'?'keeper_magic':'keeper_idle';return foot53(k,x,y, k==='keeper_magic'?165:180);}
// The portal artwork is already part of the background: do not paint another portal on top.
const positions53=[[210,310],[421,216],[652,190],[1147,317],[731,445],[220,523],[810,408],[330,551]];
positions53.forEach((v,i)=>Object.assign(hubNodes5[i],{x:v[0],y:v[1]}));
const points53=[[640,466],[470,411],[400,358],[300,338],[520,349],[527,293],[474,252],[801,457],[899,402],[977,358],[1065,342],[817,336],[865,270],[743,247],[649,228],[362,505],[453,468]];
junctions5.splice(0,junctions5.length,...points53.map((v,i)=>({id:9+i,x:v[0],y:v[1]})));
graph5.splice(0,graph5.length,...hubNodes5,...junctions5);
edges5.splice(0,edges5.length,[9,10],[10,11],[11,12],[12,0],[11,13],[13,14],[14,15],[15,1],[9,16],[16,17],[17,18],[18,19],[19,3],[17,20],[20,21],[21,22],[22,23],[23,2],[9,4],[16,6],[10,25],[25,24],[24,5],[24,7]);
// Football is the second half of the same sports chapter. Its pictured portal is an alternative entrance, not another required core.
const football53={id:26,x:965,y:225,name:'Футбол'};graph5.push(football53);edges5.push([21,26]);
const walkToBase53=walkTo5;walkTo5=function(n){walkToBase53(n);if(n.id===26)H5.dest=n;};
const hubInteractBase53=hubInteract5;hubInteract5=function(n){if(n?.id===26){if(saveState.cores[2])startSceneTransition('soccer2');else hubInteractBase53(hubNodes5[2]);return;}hubInteractBase53(n);};
const clickBase53=hubClick5;hubClick5=function(pt){if(Math.abs(pt.x-football53.x)<65&&pt.y>115&&pt.y<260){walkTo5(football53);return;}clickBase53(pt);};
const nearBase53=hubNear5;hubNear5=function(){if(Math.hypot(H5.x-football53.x,H5.y-football53.y)<52)return football53;return nearBase53();};
const walkableBase53=walkable5;walkable5=function(x,y){return walkableBase53(x,y)||Math.hypot(x-football53.x,y-football53.y)<36;};
const enterBase53=enterScene;enterScene=function(target){enterBase53(target);if(target==='map'){H5={x:640,y:466,path:[],dest:null,walk:false,dir:1};hubHeading53={x:0,y:1};}};
const mapBase53=renderMapScene;renderMapScene=function(){if(!ready53('hub_art')){mapBase53();return;}ctx.drawImage(art53.hub_art,0,0,1280,720);const next=hubNext5(),near=hubNear5();
 // Small grounded marker at the central crystal, used to reach the distant final tower.
 const final=hubNodes5[4];ring(final.x,final.y,22,unlocked(4)?'#e5ffbd':'rgba(224,226,217,.6)',3);
 for(const n of [...hubNodes5,football53]){if([6,7].includes(n.id))continue;const locked=n.id===26?!unlocked(2):n.id<5&&!unlocked(n.id);const active=n.id===next;const label=n.id===26?'Футбол':n.name;const yy=n.id===5?n.y+26:n.y+18;const w=Math.max(86,label.length*11+36);if(active){ring(n.x,n.y,25+Math.sin(worldTime*4)*4,'#fff0a0',4);txt('▼',n.x,n.y-45+Math.sin(worldTime*4)*5,29,'#fff2a1','center',true);}ctx.save();ctx.globalAlpha=locked?.82:1;panel(n.x-w/2,yy-12,w,26,locked?'#394955':'#fff0cd',locked?'#86959b':'#aa7b42',8);txt(label+(locked?' 🔒':n.id<4&&saveState.cores[n.id]?' ✓':''),n.x,yy,17,locked?'#f4ecdf':'#374657','center',true);ctx.restore();}
 const actors=[{x:252,y:506,k:near?.id===5?(shopVisit4?'merchant_wave':'merchant_gift'):Math.hypot(H5.x-252,H5.y-506)<150?'merchant_point':'merchant_idle',h:94},{x:810,y:395,k:'lumen',h:55},{x:330,y:551,k:'secret',h:40},{x:H5.x,y:H5.y,k:'hero',h:88}].sort((a,b)=>a.y-b.y);
 for(const a of actors){if(a.k==='hero'){isoHero53(a.x,a.y,a.h,hubHeading53,H5.walk);continue;}if(a.k==='lumen'){fitSprite('drone',a.x,a.y+Math.sin(worldTime*3)*4,a.h);continue;}if(a.k==='secret'){fitSprite(saveState.medals.secret?'chestOpen':'chestClosed',a.x,a.y,a.h);continue;}foot53(a.k,a.x,a.y,a.h);}
 if(!cinema){const n=hubNodes5.find(n=>n.id===next);panel(470,71,340,40,'#fff0cd','#b5834c',10);txt('Дальше: '+n.name,640,91,22,'#374657','center',true);if(near){const s=near.id===5?'Лавка':near.id===6?'Поговорить':near.id===7?'Открыть':'Войти';panel(520,645,240,40,'#fff0cd','#b5834c',10);txt('E · '+s,640,665,22,'#374657','center',true);}}
};
// New garage illustrations are three-quarter views; preserve the rear-view pixel cars on the track.
const garageBase53=garage4;garage4=function(){garageBase53();const names=['car_gold','car_blue','car_red','car_green'];[...modalActions.querySelectorAll('button.primary-cta')].forEach((btn,i)=>{if(!names[i]||!ready53(names[i]))return;const old=btn.querySelector('canvas');if(!old)return;const im=document.createElement('img');im.src=ART53_DATA[names[i]];im.alt='';im.style.cssText='width:100%;height:100px;object-fit:contain;display:block';old.replaceWith(im);});};
// Scenic assets keep the correct perspective; never replace the physically projected train roof with a flat side sprite.
const backdropBase53=runnerBackdrop52;runnerBackdrop52=function(HY){const s=Math.min(4,Math.floor(subwayState.scrollZ/114));if(s===0&&ready53('station_arch')){foot53('station_arch',640-subwayState.laneX*14,HY+18,158);return;}if(s===2&&ready53('tunnel_front')){foot53('tunnel_front',640,HY+22,184);return;}backdropBase53(HY);};
const sceneryBase53=runnerScenery52;runnerScenery52=function(){const s=subwayState;if(Math.min(4,Math.floor(s.scrollZ/114))===2)return;const keys=['rock_big','flower_pink','rock_mid','plant_red','lamp_post','flower_blue','crate_teal'];const step=2.7,n=Math.floor(s.scrollZ/step),phase=s.scrollZ%step;for(let i=5;i>=0;i--){const z=1.5+i*step-phase;if(z<.42||z>14)continue;for(const side of [-1,1]){const k=keys[((n+i+(side>0?4:0))%keys.length+keys.length)%keys.length],p=projSubway3D(side*(2.15+.18*((n+i)%3)),-13,z),h=(k==='lamp_post'?200:k==='rock_big'?185:k==='rock_mid'?128:100)*p.sc;if(p.x<-200||p.x>1480)continue;ctx.save();const w=108*p.sc;ctx.fillStyle='#312737';ctx.fillRect(p.x-w*.68,p.y,w*1.36,800*p.sc);ctx.fillStyle='#624335';ctx.fillRect(p.x-w*.52,p.y,w*.26,800*p.sc);ctx.fillStyle='#98694c';ctx.fillRect(p.x-w,p.y,w*2,w*.19);ctx.fillStyle='#cca164';ctx.fillRect(p.x-w,p.y,w*2,w*.045);ctx.restore();drawContactShadow(p.x,p.y,h*.26,h*.055,.43);foot53(k,p.x,p.y,h,side<0);}}};
const originalCoin53=drawCoin;drawCoin=function(x,y,r=13,groundShadowY=null){if(scene!=='subway3d'||!ready53('coin_face')){originalCoin53(x,y,r,groundShadowY);return;}if(groundShadowY!==null)drawContactShadow(x,groundShadowY,r*.9,r*.28,.36);const a=Math.abs(Math.cos(worldTime*4+x*.03));ctx.save();ctx.translate(x,y+Math.sin(worldTime*4+x*.03)*3.5);const im=art53[a<.28?'coin_edge':'coin_face'];const w=r*2*(.35+.65*a);ctx.drawImage(im,-w/2,-r,w,r*2);ctx.restore();};

// An illustration replaces some of the explanation's space, without introducing another popup.
function illustration53(line,y){if(scene!=='cave2')return false;let k=/мост|рычаг/i.test(line)?'mine_lever':/вагонет/i.test(line)?'mine_cart':/сундук|тайник/i.test(line)?'mine_chest':/руда|кирк|добуд/i.test(line)?'mine_pick':/кристалл/i.test(line)?'mine_gem':null;if(!k||!ready53(k))return false;const im=art53[k];const h=Math.min(120,174*im.naturalHeight/im.naturalWidth);return foot53(k,1118,y+119,h);}
