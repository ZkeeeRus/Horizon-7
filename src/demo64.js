// Illustrated racing environments: preserve all projection and collision coordinates.
const carLegacy64=pixelCar;
pixelCar=function(x,y,w,col,turn=0){
 const k=col===garageColors4[0]?'car_gold':col===garageColors4[1]?'car_blue':col===garageColors4[2]?'car_red':'car_green';
 if(!ready53(k))return carLegacy64(x,y,w,col,turn);
 const im=art53[k],h=w*im.naturalHeight/im.naturalWidth;
 rc.save();rc.translate(x,y);rc.scale(turn<-.25?-1:1,1);
 rc.fillStyle='rgba(12,21,30,.46)';rc.beginPath();rc.ellipse(0,0,w*.45,w*.095,0,0,Math.PI*2);rc.fill();
 rc.imageSmoothingEnabled=true;rc.drawImage(im,-w/2,-h,w,h);rc.restore();
};
function raceLandscape64(hz){
 const k=['race_coast','race_canyon','race_pass'][R.stage],im=art53[k];
 rc.imageSmoothingEnabled=true;
 if(ready53(k)){const shift=Math.sin(R.z/1800)*12;rc.drawImage(im,-20+shift,-18,rw+40,rh+36);}
 else {const g=rc.createLinearGradient(0,0,0,rh);g.addColorStop(0,'#2b425b');g.addColorStop(1,'#77676d');rc.fillStyle=g;rc.fillRect(0,0,rw,rh);}
 // The road is an aerial stone bridge, not a strip painted over the landscape.
 for(let y=Math.floor(hz)+1;y<rh;y++){const d=35*(rh-hz+10)/(y-hz);if(d>1300)continue;const a=projectRoad(d),seg=Math.floor((R.z+d)/42),alt=seg%2,edge=a.w*1.14;
  rgb(a.x-edge*1.06,y,edge*2.12,1,alt?'#493d37':'#534741');
  rgb(a.x-edge,y,edge*2,1,alt?'#a56b43':'#c6a579');
  rgb(a.x-a.w,y,a.w*2,1,alt?'#414951':'#454e56');
  if(seg%3!==0)for(const lane of [-1/3,1/3])rgb(a.x+a.w*lane-a.w*.009,y,Math.max(1,a.w*.018),1,'#e1d1a5');
  for(const lane of [-.96,.96])rgb(a.x+a.w*lane-a.w*.009,y,Math.max(1,a.w*.018),1,'#f3d9a1');
 }
}
function racePillar64(x,y,s){if(s<2)return;const im=art53.lamp_post;if(ready53('lamp_post')){const h=s*2.4,w=h*im.naturalWidth/im.naturalHeight;rc.drawImage(im,x-w/2,y-h,w,h);}else palm(x,y,s,0);}
function arena64(){
 if(ready53('race_pass'))ctx.drawImage(art53.race_pass,0,0,1280,720);else backdrop('sky',.15);
 const bg=ctx.createLinearGradient(0,226,0,470);bg.addColorStop(0,'#2b394b00');bg.addColorStop(.3,'#344552');bg.addColorStop(1,'#202e3a');ctx.fillStyle=bg;ctx.fillRect(0,220,1280,250);
 for(let row=0;row<3;row++){const y=270+row*40;ctx.fillStyle=row%2?'#725945':'#584a42';ctx.fillRect(0,y,1280,12);ctx.fillStyle='#bd9862';ctx.fillRect(0,y,1280,3);
  for(let i=0;i<34;i++){const x=i*40+(row%2)*18,sy=y-8+(i%3)*3;ctx.fillStyle=['#a78967','#6a92a2','#cfb172','#a57d9c'][(i+row)%4];ctx.beginPath();ctx.ellipse(x,sy-7,7,9,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.roundRect(x-9,sy+1,18,14,5);ctx.fill();}
 }
 for(const x of [70,1210])foot53('lamp_post',x,405,185);
}
function arenaFloor64(){
 ctx.save();ctx.beginPath();ctx.moveTo(60,405);ctx.lineTo(1220,405);ctx.lineTo(1280,684);ctx.lineTo(0,684);ctx.closePath();ctx.clip();
 const g=ctx.createLinearGradient(0,405,0,684);g.addColorStop(0,'#a39682');g.addColorStop(1,'#745c50');ctx.fillStyle=g;ctx.fillRect(0,405,1280,280);
 ctx.strokeStyle='#49392f44';ctx.lineWidth=2;for(let i=-8;i<10;i++){ctx.beginPath();ctx.moveTo(640+i*100,405);ctx.lineTo(640+i*180,684);ctx.stroke();}for(let y of [435,477,530,600,680]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1280,y);ctx.stroke();}ctx.restore();
}
function towerFloor64(){
 ctx.save();ctx.beginPath();ctx.ellipse(640,453,568,250,0,0,Math.PI*2);ctx.clip();
 const im=art52.floorRune;if(artReady52('floorRune')){ctx.globalAlpha=.30;for(let y=200;y<730;y+=65)for(let x=0;x<1280;x+=130)ctx.drawImage(im,x,y,130,65);}
 ctx.globalAlpha=1;
 for(let r of [100,195,280,390,490,540]){ctx.strokeStyle=r===100?'#edc98188':'#d6b77d42';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(640,453,r,r*.44,0,0,Math.PI*2);ctx.stroke();}
 ctx.restore();
}
// The ball may be above its original click region. Accept a tap on the visible ball or catch ring.
const click64=roomClick55;
roomClick55=function(p){const it=prologueState.items.find(o=>!o.active);if(!busy()&&!cinema&&!nextSceneTarget&&it?.id==='ball'&&it.steps===2&&Math.abs(p.x-it.x)<90&&p.y>it.y-240&&p.y<it.y+60){roomAction();return;}click64(p);};
// Help younger players without removing the lesson.
const trigger64=triggerPrologueItem;
triggerPrologueItem=function(idx=-1){const it=prologueState.items.find(o=>!o.active);if(it?.id==='ball'&&it.steps===2&&it.misses>=2&&it.catchTime>=.33&&it.catchTime<1.35)it.catchTime=.9;trigger64(idx);};
const roomTick64=roomTick;
roomTick=function(dt){const it=prologueState.items.find(o=>!o.active),was=it?.steps;roomTick64(dt);if(it?.id==='ball'&&was===2&&it.steps===1)it.misses=(it.misses||0)+1;};
// Final art treatment: warm dawn is revealed only after the actual campaign victory.
function hubDawn64(){if(!saveState.finaleOpened)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(640,125,20,640,150,680);g.addColorStop(0,'rgba(255,200,101,.36)');g.addColorStop(.55,'rgba(255,187,115,.14)');g.addColorStop(1,'rgba(255,187,115,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1280,720);ctx.restore();}
const hubSpeak64=hubInteract5;
hubInteract5=function(n){if(n?.id===6&&saveState.finaleOpened){startCinema([['Люмен','Ты вернул рассвет, Лео! Теперь все острова снова твои.'],['Лео','Можно вернуться к любимым приключениям!']],()=>{});return;}hubSpeak64(n);};
function roomTexture64(){
 if(!artReady52('texWood'))return;
 ctx.save();ctx.globalAlpha=.18;
 for(let y=472;y<720;y+=62)for(let x=0;x<1280;x+=160)ctx.drawImage(art52.texWood,x,y,160,63);
 ctx.restore();
}
function roomDetails64(){
 // A real illustrated model car, books and tiny workshop objects hint at next worlds.
 ctx.save();if(ready53('race_coast')){ctx.drawImage(art53.race_coast,338,120,100,126);}
 if(ready53('car_gold'))foot53('car_gold',198,268,67);
 for(let i=0;i<5;i++){ctx.fillStyle=['#a2644a','#5a8590','#9c874b','#576c59','#895a64'][i];ctx.fillRect(94+i*13,221+i%3*3,11,45-i%3*3);ctx.fillStyle='#ddc4a0';ctx.fillRect(95+i*13,232+i%3*3,9,2);}
 artFoot52('lamp',1121,430,119);ctx.restore();
}
function runnerLandscape64(){
 const s=Math.min(4,Math.floor(subwayState.scrollZ/114));if(s===2){ctx.fillStyle='#152238';ctx.fillRect(0,247,1280,473);return;}
 const k=s===0?'race_pass':'race_canyon';if(ready53(k)){const shift=subwayState.laneX*18;ctx.drawImage(art53[k],-35+shift,0,1350,720);ctx.fillStyle=s===3?'rgba(26,73,102,.14)':'rgba(32,21,35,.12)';ctx.fillRect(0,0,1280,720);}
}
routes[0].name='Небесный берег';routes[1].name='Закатный каньон';routes[2].name='Облачный перевал';
// Untrusted/malformed checkpoint data must not prevent entering a world.
function validStop64(i,d){
 if(!d||typeof d!=='object')return false;
 const ints=(a,min,max)=>Number.isInteger(a)&&a>=min&&a<=max;
 if(i===0)return ints(d.sector,0,4)&&Array.isArray(d.coins)&&d.coins.every(n=>ints(n,0,100000));
 if(i===1)return ints(d.room,0,3)&&Array.isArray(d.objects)&&d.objects.length<=[8,5,9,2][d.room]&&d.objects.length>=[7,5,5,2][d.room]&&d.objects.every(o=>o&&typeof o.done==='boolean'&&Number.isFinite(o.hp))&&['wood','stone','crystal','runes'].every(k=>Number.isFinite(d[k]))&&typeof d.pick==='boolean'&&typeof d.bridge==='boolean';
 if(i===2)return d.football===true?(!d.score||(Array.isArray(d.score)&&d.score.length===2&&d.score.every(n=>ints(n,0,3))&&Number.isFinite(d.time))):ints(d.round,0,2);
 if(i===3)return ints(d.stage,0,2)&&(!d.grid||(d.grid.stage===d.stage&&['z','lane','speed','nitro','elapsed'].every(k=>Number.isFinite(d.grid[k]))&&Array.isArray(d.grid.ais)&&Array.isArray(d.grid.pickups)));
 if(i===4)return d.gift===true||ints(d.phase,0,2);
 return false;
}
if(!story.stops||typeof story.stops!=='object'||Array.isArray(story.stops))story.stops={};
for(const k of Object.keys(story.stops))if(!validStop64(Number(k),story.stops[k]))delete story.stops[k];
storeStory();
function tunnelWalls64(){
 // Repeated arch ribs follow exactly the same depth as the railway.
 const sky=ctx.createRadialGradient(640,248,10,640,248,740);sky.addColorStop(0,'#2d4d65');sky.addColorStop(.4,'#1c2b43');sky.addColorStop(1,'#0c1421');ctx.fillStyle=sky;ctx.fillRect(0,0,1280,720);
 for(let i=11;i>=0;i--){const d=.50+i*1.35-subwayState.scrollZ%1.35;if(d<.55)continue;const l=projSubway3D(-2.1,0,d),r=projSubway3D(2.1,0,d),half=(r.x-l.x)/2,h=half*.88;const y=l.y;
  ctx.lineWidth=Math.max(2,half*.095);ctx.strokeStyle='#29374a';ctx.beginPath();ctx.moveTo(l.x,y);ctx.lineTo(l.x,y-h*.37);ctx.bezierCurveTo(l.x,y-h*1.07,r.x,y-h*1.07,r.x,y-h*.37);ctx.lineTo(r.x,y);ctx.stroke();
  ctx.lineWidth=Math.max(1,half*.026);ctx.strokeStyle='#79664f';ctx.stroke();
  for(const x of [l.x+half*.07,r.x-half*.07]){const g=ctx.createRadialGradient(x,y-h*.36,0,x,y-h*.36,half*.17);g.addColorStop(0,'#ffdb8d9c');g.addColorStop(1,'#ffdb8d00');ctx.fillStyle=g;ctx.fillRect(x-half*.17,y-h*.36-half*.17,half*.34,half*.34);}
 }
}
const land64=runnerLandscape64;
runnerLandscape64=function(){if(Math.floor(subwayState.scrollZ/114)===2)tunnelWalls64();else land64();};
