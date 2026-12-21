// 0.8.0: rendering at the game canvas's actual resolution, independent from physics.
function raceShape80(g,points,fill,stroke=null,width=1){
 g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill();
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}
}
function raceGrad80(g,y1,y2,stops){const a=g.createLinearGradient(0,y1,0,y2);stops.forEach(([t,c])=>a.addColorStop(t,c));return a;}
function car80(g,x,y,w,color,turn=0,boost=false,brake=false,kind='race'){
 // A symmetric, head-on rear view: vehicle, shadow, wheel contact and exhaust share the same anchor.
 if(w<2)return;
 if(ready53('car_rear80')){
  const index=color===garageColors4[0]?0:color===garageColors4[1]?1:color===garageColors4[2]?2:color===garageColors4[3]?3:color==='#ac89e0'?1:2;
  const scale=w/600,im=art53.car_rear80;
  g.save();g.translate(x,y);g.fillStyle='rgba(12,18,28,.42)';g.beginPath();g.ellipse(0,0,w*.49,w*.085,0,0,Math.PI*2);g.fill();
  // Subtle steering skew, never flip the whole car or its perspective.
  g.transform(1,0,-cap(turn,-1,1)*.055,1,0,0);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  if(color==='#ac89e0'&&'filter' in g)g.filter='hue-rotate(47deg)';
  g.drawImage(im,(index%2)*640,Math.floor(index/2)*460,640,460,-320*scale,-426*scale,640*scale,460*scale);
  if(boost){g.filter='none';const a=g.createRadialGradient(0,-w*.09,0,0,w*.05,w*.23);a.addColorStop(0,'#d7ffff');a.addColorStop(.22,'#5effffb0');a.addColorStop(1,'#16d7fd00');g.fillStyle=a;g.fillRect(-w*.25,-w*.23,w*.5,w*.58);}
  g.restore();return;
 }
 g.save();g.translate(x,y);g.scale(w/120,w/120);
 const t=cap(turn,-1,1);g.transform(1,0,-t*.11,1,0,0);
 const dark='#18232d',gold='#b78535',light='#ffe8a5';
 const body=raceGrad80(g,-67,-4,[[0,'#fff6dd'],[.14,color],[.51,color],[1,'#4a3543']]);
 const tire=raceGrad80(g,-34,0,[[0,'#46515c'],[.35,'#20262c'],[1,'#10151e']]);
 g.fillStyle='rgba(10,16,27,.40)';g.beginPath();g.ellipse(0,-1,59,9,0,0,Math.PI*2);g.fill();
 for(const side of [-1,1]){
  const bx=side*40;g.fillStyle=tire;g.beginPath();g.roundRect(bx-13,-31,26,32,7);g.fill();
  g.strokeStyle='#626d79';g.lineWidth=1.2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(bx-9,-26+i*6);g.lineTo(bx+9,-23+i*6);g.stroke();}
 }
 // Glossy rear quarters and engine deck, with a separate cabin.
 raceShape80(g,[[-55,-21],[-51,-39],[-39,-56],[-21,-63],[21,-63],[39,-56],[51,-39],[55,-21],[48,-8],[31,-4],[-31,-4],[-48,-8]],body,dark,1.6);
 raceShape80(g,[[-32,-49],[-24,-69],[-12,-79],[12,-79],[24,-69],[32,-49]],raceGrad80(g,-79,-49,[[0,'#596d80'],[.25,'#293949'],[1,'#12212d']]),'#d9bd78',1.8);
 raceShape80(g,[[-20,-68],[-13,-74],[10,-74],[20,-68],[25,-55],[-25,-55]],raceGrad80(g,-74,-54,[[0,'#acd3e1'],[.48,'#3a6477'],[1,'#182d47']]));
 raceShape80(g,[[-28,-51],[28,-51],[44,-40],[35,-34],[-35,-34],[-44,-40]],raceGrad80(g,-51,-34,[[0,color],[1,'#253a49']]),'#d9b56b',.8);
 for(const side of [-1,1]){
  raceShape80(g,[[side*33,-50],[side*46,-43],[side*51,-31],[side*38,-32],[side*27,-40]],color,'#291e2a',1);
  raceShape80(g,[[side*34,-48],[side*42,-44],[side*45,-40],[side*30,-41]],'rgba(255,255,255,.47)');
 }
 // Low wing: proper silhouette, actual wing supports, never a sideways sprite.
 for(const side of [-1,1])raceShape80(g,[[side*32,-42],[side*26,-54],[side*33,-57],[side*40,-44]],gold,'#624625',1);
 raceShape80(g,[[-53,-56],[-44,-61],[44,-61],[53,-56],[47,-50],[-47,-50]],raceGrad80(g,-61,-50,[[0,light],[.34,gold],[1,'#73512b']]),dark,1);
 raceShape80(g,[[-49,-54],[-39,-57],[39,-57],[49,-54],[43,-52],[-43,-52]],color);
 // Continuous rear fascia with illuminated lamps and bumper.
 raceShape80(g,[[-53,-30],[-34,-34],[34,-34],[53,-30],[49,-13],[34,-9],[-34,-9],[-49,-13]],raceGrad80(g,-34,-9,[[0,'#354655'],[.5,'#17222d'],[1,'#394650']]),'#9a7138',1.5);
 for(const side of [-1,1]){
  g.save();g.translate(side*34,-25);g.scale(side,1);
  g.fillStyle=brake?'#ff714e':'#be352d';g.beginPath();g.roundRect(-13,-5,26,10,4);g.fill();
  g.fillStyle=brake?'#fff4a2':'#ffb66d';g.beginPath();g.roundRect(-10,-3,19,4,2);g.fill();
  g.restore();
 }
 raceShape80(g,[[-25,-9],[-17,-3],[17,-3],[25,-9],[15,-15],[-15,-15]],raceGrad80(g,-15,-3,[[0,'#b5a16b'],[1,'#594b3c']]),'#161d28',1);
 g.fillStyle='#0e222e';g.beginPath();g.roundRect(-12,-12,24,7,3);g.fill();
 g.strokeStyle='#70f1ed';g.lineWidth=1.6;g.beginPath();g.moveTo(-9,-9);g.lineTo(9,-9);g.stroke();
 if(boost){for(const side of [-1,1]){const n=g.createRadialGradient(side*13,-3,1,side*13,3,22);n.addColorStop(0,'#fff');n.addColorStop(.24,'#6afffd');n.addColorStop(1,'rgba(20,185,235,0)');g.fillStyle=n;g.fillRect(side*13-22,-17,44,45);
 raceShape80(g,[[side*13-5,-4],[side*13+5,-4],[side*13,21+Math.sin(worldTime*29)*4]],'#9afaff');}}
 g.restore();
}
projectRoad=function(d){
 const hz=102+hillAt(R.z)*110,k=35/Math.max(35,d),w=k*215,contact=raceContactDepth5(),a=Math.max(-10,d-contact);
 const bend=cap((curveAt(R.z)*a*a*.00028+(curveAt(R.z+d)-curveAt(R.z))*a*.028)/(1+(Math.abs(a)/410)**1.65),-115,115);
 return {x:240+bend-R.lane*w,y:hz+k*(280-hz),w,k};
};
function raceP80(d){const a=projectRoad(d);return {x:a.x,y:a.y,w:a.w,d};}
function raceBand80(g,a,b,lo,hi,fill,dy=0){raceShape80(g,[[a.x+a.w*lo,a.y+dy*a.w],[a.x+a.w*hi,a.y+dy*a.w],[b.x+b.w*hi,b.y+dy*b.w],[b.x+b.w*lo,b.y+dy*b.w]],fill);}
function raceBackground80(g,hz){
 const key=['race_sky_coast80','race_canyon','race_sky_pass80'][R.stage],fallback='race_canyon';
 const im=art53[ready53(key)?key:fallback], shift=cap(curveAt(R.z)*9,-9,9);
 const colors=[['#96d4ee','#e2f8ed','#8299ac'],['#5b638b','#f1b38a','#3e4d6a'],['#83aecb','#e8d7ea','#69849c']][R.stage];
 g.fillStyle=raceGrad80(g,0,270,[[0,colors[0]],[.42,colors[1]],[1,colors[2]]]);g.fillRect(0,0,480,270);
 if(im&&imgReady(im)){const iw=im.naturalWidth,ih=im.naturalHeight;
  if(iw/ih>2.5){g.drawImage(im,-14+shift,0,508,212);const blend=g.createLinearGradient(0,181,0,212);blend.addColorStop(0,'rgba(130,165,190,0)');blend.addColorStop(1,colors[2]);g.fillStyle=blend;g.fillRect(0,181,480,89);}
  else{const k=Math.max(500/iw,285/ih);g.drawImage(im,240-iw*k/2+shift,135-ih*k/2,iw*k,ih*k);}}
 // Atmosphere integrates painted background and real-time mesh at the vanishing point.
 const haze=g.createLinearGradient(0,hz-20,0,hz+48);haze.addColorStop(0,'rgba(180,200,215,0)');haze.addColorStop(.6,'rgba(180,200,215,.23)');haze.addColorStop(1,'rgba(180,200,215,0)');g.fillStyle=haze;g.fillRect(0,hz-20,480,68);
}
function drawTrack80(g){
 const near=32,far=1450,depths=[far],hz=102+hillAt(R.z)*110;
 for(let d=far;d>near;){d=Math.max(near,d-Math.max(1.25,d*.05));depths.push(d);}
 const pp=depths.map(raceP80);
 // One continuous closed mesh per material eliminates inter-segment anti-alias seams.
 function ribbon(lo,hi,fill,dy=0){
  raceShape80(g,pp.map(a=>[a.x+a.w*lo,a.y+dy*a.w]).concat([...pp].reverse().map(a=>[a.x+a.w*hi,a.y+dy*a.w])),fill);
 }
 const fade=(c)=>raceGrad80(g,hz,hz+24,[[0,c+'00'],[.4,c+'a0'],[1,c]]);
 ribbon(-1.22,1.22,fade('#49392f'),.085);
 ribbon(-1.22,1.22,fade('#a78b66'));
 ribbon(-1.08,1.08,fade('#343c43'));
 ribbon(-.96,.96,raceGrad80(g,hz,270,[[0,'#596a7600'],[.15,'#647079'],[.5,'#45535b'],[1,'#35424a']]));
 // Side curb masonry blocks and true world-scale painted lane markers.
 const seg=28,start=Math.floor((R.z+near)/seg)*seg;
 for(let z=start;z<R.z+far;z+=seg){
  const d1=Math.max(near,z-R.z),d2=Math.min(far,z+seg-R.z);if(d2<=d1)continue;
  const a=raceP80(d2),b=raceP80(d1);g.globalAlpha=Math.min(1,(b.y-hz)/20);
  for(const side of [-1,1])raceBand80(g,a,b,side===1?.96:-1.09,side===1?1.09:-.96,Math.floor(z/seg)%2?'#d6c099':'#af8c5d');
  if(Math.floor(z/seg)%3!==2)for(const l of [-1/3,1/3])raceBand80(g,a,b,l-.007,l+.007,'#e6e4d4');
 }
 g.globalAlpha=1;
 for(const side of [-1,1]){
  ribbon(side-.006,side+.006,fade('#f3e1b5'));
  const l=side*1.18;
  ribbon(l-.022,l+.022,fade('#543925'),-.145);
  ribbon(l-.012,l+.012,fade('#d6aa70'),-.15);
 }
}
function racePost80(g,a,side,z){
 const x=a.x+side*a.w*1.18,y=a.y,w=Math.max(.7,a.w*.034),h=a.w*.15;
 g.fillStyle='#493528';g.fillRect(x-w*.7,y-h,w*1.4,h);
 g.fillStyle='#c9a06b';g.fillRect(x-w*.35,y-h,w*.5,h);
 if(Math.floor(z/54)%3===0){g.fillStyle='#f4d18b';g.beginPath();g.arc(x,y-h,w*.9,0,Math.PI*2);g.fill();}
}
function racePickup80(g,a,p){
 const x=a.x+p.lane*a.w,s=Math.max(1.7,a.w*.080),y=a.y-s*.72;
 g.save();g.translate(x,y);g.fillStyle='rgba(1,18,24,.31)';g.beginPath();g.ellipse(0,s*.67,s*.9,s*.26,0,0,Math.PI*2);g.fill();
 if(p.kind==='boost'){
  const glow=g.createRadialGradient(0,0,0,0,0,s*1.8);glow.addColorStop(0,'#b7ffffb0');glow.addColorStop(1,'#51fbfd00');g.fillStyle=glow;g.fillRect(-s*2,-s*2,s*4,s*4);
  raceShape80(g,[[0,-s*1.25],[s*.72,-s*.37],[s*.54,s*.65],[-s*.54,s*.65],[-s*.72,-s*.37]],'#137c91','#97f4ed',Math.max(.5,s*.08));
  raceShape80(g,[[s*.12,-s],[s*-.30,-s*.04],[s*.09,-s*.04],[s*-.10,s*.68],[s*.48,-s*.24],[0,-s*.24]],'#fff5cd');
 }else{
  g.fillStyle=raceGrad80(g,-s,s,[[0,'#fff7b5'],[.48,'#f0bd52'],[1,'#a5641c']]);g.beginPath();g.ellipse(0,0,s*.51,s*.84,0,0,Math.PI*2);g.fill();g.strokeStyle='#ffe7a1';g.lineWidth=Math.max(.5,s*.08);g.stroke();
  g.strokeStyle='#a56724';g.beginPath();g.ellipse(0,0,s*.30,s*.57,0,0,Math.PI*2);g.stroke();
 }g.restore();
}
function raceArch80(g,a,finish,k){
 const x=a.x,y=a.y,w=a.w*2.34,h=a.w*.62,t=a.w*.071;
 for(const n of [-1,1]){g.fillStyle='#483c35';g.fillRect(x+n*(w/2-t)-t/2,y-h,t,h);g.fillStyle='#d2ad75';g.fillRect(x+n*(w/2-t)-t/2,y-h,t*.35,h);}
 g.fillStyle=finish?'#262c39':'#1f6978';g.fillRect(x-w/2,y-h,w,h*.34);g.strokeStyle='#e5be79';g.lineWidth=Math.max(.8,a.w*.016);g.strokeRect(x-w/2,y-h,w,h*.34);
 if(finish)for(let j=0;j<12;j++)for(let n=0;n<2;n++){if((j+n)%2===0){g.fillStyle='#f9e9c7';g.fillRect(x-w/2+j*w/12,y-h+n*h*.17,w/12,h*.17);}}
 if(a.w>24){g.fillStyle='#fff4d4';g.font='bold '+Math.max(4,a.w*.09)+'px Georgia';g.textAlign='center';g.fillText(finish?'ФИНИШ':'ЭТАП '+k,x,y-h+h*.25);}
}
drawRace=function(){
 const g=ctx,hz=102+hillAt(R.z)*110,contact=raceContactDepth5();g.save();g.scale(1280/480,720/270);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';raceBackground80(g,hz);drawTrack80(g);
 const objects=[];for(let z=Math.floor(R.z/54)*54;z<R.z+1300;z+=54){let d=z-R.z+contact;if(d>=34)objects.push({d,z,kind:'post'});}
 for(const a of R.ais){const d=a.z-R.z+contact;if(d>34&&d<1300)objects.push({d,a,kind:'car'});}
 raceObjects4(objects);objects.sort((a,b)=>b.d-a.d);
 for(const o of objects){const a=raceP80(o.d);g.globalAlpha=cap((a.y-hz)/23,0,1);
  if(o.kind==='post'){racePost80(g,a,-1,o.z);racePost80(g,a,1,o.z);}
  else if(o.kind==='pickup')racePickup80(g,a,o.p);
  else if(o.kind==='arch')raceArch80(g,a,o.finish,o.k);
  else if(o.kind==='car')car80(g,a.x+o.a.lane*a.w,a.y,a.w*.47,o.a.col,cap(curveAt(o.a.z)*.24,-1,1));
 }
 g.globalAlpha=1;
 if(R.boost){g.strokeStyle='#64e3ee90';g.lineWidth=1;for(let i=0;i<12;i++){const side=i%2?-1:1,x=240+side*(78+hash(i+Math.floor(worldTime*16))*150),y=164+hash(i*33)*80;g.beginPath();g.moveTo(x,y);g.lineTo(x+side*9,y+17);g.stroke();}}
 // The player stays at the exact contact plane, now with a rear-oriented rendering.
 if(R.hit<=0||Math.floor(worldTime*14)%2===0)car80(g,240,247,100,carColor4,R.steer,R.boost,pressed.has('down'));
 g.restore();
 panel(26,82,292,90,'rgba(20,31,45,.94)','#c7a878',10);txt(routes[R.stage].name,44,107,23,'#ffdf9d','left',true);txt('Трасса '+(R.stage+1)+'/3 · '+raceRank()+' место',44,143,21,'#f4efe6','left');bar(27,180,290,12,R.z/routes[R.stage].length,'#54cfc9');
 panel(953,540,295,113,'rgba(20,31,45,.94)','#c7a878',10);txt(Math.round(R.speed*1.45)+' км/ч',1228,576,34,'#ffdf9d','right',true);txt('НИТРО',970,624,16,'#85e7df','left');bar(1040,616,187,16,R.nitro/100,'#67e5df');
 if(R.noticeT>0){ctx.save();ctx.globalAlpha=Math.min(1,R.noticeT*2);panel(430,150,420,43,'#1d5864','#b6e3d5',8);txt(R.notice,640,172,24,'#fff5d4','center',true);ctx.restore();}
 if(R.count>0){panel(510,240,260,132,'rgba(15,25,39,.90)','#e0bb7d',14);txt(R.count>.5?Math.ceil(R.count-.5):'ВПЕРЁД!',640,306,62,'#ffdf9d','center',true);}
 else if(Math.abs(R.lane)>1&&R.speed>12)txt('Вернись на трассу',640,450,26,'#ffdf9d','center',true);
 else if(R.nitro<=0&&R.z<1100)txt('Собери голубой заряд',640,450,24,'#e3fff1','center',true);
};

const heroBefore80=drawHeroPose;
drawHeroPose=function(key,x,y,h,dir=1,sx=1,sy=1,tilt=0,shadow=false,shadowScale=1){
 if(!ready53('hero_walk80')||!(key==='idle'||/^r[0-9]+$/.test(key)))return heroBefore80(key,x,y,h,dir,sx,sy,tilt,shadow,shadowScale);
 const walking=key!=='idle',heading=scene==='prologue'?{x:dir,y:walking?0:1}:scene==='soccer2'?S.dir:{x:moveX()||dir,y:moveY()||0};
 // Retain idle front pose and all eight travel orientations; never use the obsolete idle/running art.
 const a=isoDirection54(walking?heading:scene==='soccer2'?heading:{x:0,y:1},walking),sc=h*.91/248;
 if(shadow)drawContactShadow(x,y,19*h/90,6*h/90,.5*shadowScale);
 costume53(()=>{ctx.translate(x,y);ctx.rotate(tilt);ctx.scale((a.flip?-1:1)*sx,sy);ctx.drawImage(art53.hero_walk80,a.col*180,a.row*270,180,270,-90*sc,-261*sc,180*sc,270*sc);});
};

// Dedicated architecture for the arena and final sanctuary. No reused hub plates or generic crowd blobs.
arena64=function(){
 const bg=art53.coliseum80;
 if(ready53('coliseum80')){ctx.drawImage(bg,0,0,1280,420);ctx.fillStyle='#a0835c';ctx.fillRect(0,420,1280,300);}
 else {ctx.fillStyle='#594b45';ctx.fillRect(0,0,1280,720);}
 const g=ctx.createLinearGradient(0,390,0,720);g.addColorStop(0,'#ae8e68');g.addColorStop(1,'#5c493b');ctx.fillStyle=g;ctx.fillRect(0,415,1280,305);
};
arenaFloor64=function(){
 ctx.save();ctx.beginPath();ctx.moveTo(60,405);ctx.lineTo(1220,405);ctx.lineTo(1280,684);ctx.lineTo(0,684);ctx.closePath();ctx.clip();
 const floor=ctx.createLinearGradient(0,405,0,684);floor.addColorStop(0,'#c3a67f');floor.addColorStop(.5,'#a38462');floor.addColorStop(1,'#81664f');ctx.fillStyle=floor;ctx.fillRect(0,405,1280,280);
 // Subtle stone-slab geometry, with accurately receding perspective, no oversized repeating diamond sprites.
 ctx.strokeStyle='#5a49353b';ctx.lineWidth=1.5;
 for(let i=-9;i<10;i++){ctx.beginPath();ctx.moveTo(640+i*60,405);ctx.lineTo(640+i*132,684);ctx.stroke();}
 for(let y of [435,475,528,594,682]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1280,y);ctx.stroke();}
 const glow=ctx.createRadialGradient(640,450,10,640,450,620);glow.addColorStop(0,'rgba(255,233,175,.20)');glow.addColorStop(1,'rgba(70,44,30,.20)');ctx.fillStyle=glow;ctx.fillRect(0,405,1280,280);ctx.restore();
};
function towerBackground80(){
 if(ready53('dawn80')){ctx.fillStyle='#5c598a';ctx.fillRect(0,0,1280,720);ctx.drawImage(art53.dawn80,0,0,1280,480);const g=ctx.createLinearGradient(0,421,0,720);g.addColorStop(0,'#5c598a00');g.addColorStop(.34,'#5c598a');g.addColorStop(1,'#232d49');ctx.fillStyle=g;ctx.fillRect(0,421,1280,299);}else backdrop('map',.34);
}
towerFloor64=function(){
 ctx.save();ctx.beginPath();ctx.ellipse(640,453,568,250,0,0,Math.PI*2);ctx.clip();
 const g=ctx.createRadialGradient(640,420,20,640,453,580);g.addColorStop(0,'#77828c');g.addColorStop(.56,'#455966');g.addColorStop(1,'#233642');ctx.fillStyle=g;ctx.fillRect(0,200,1280,520);
 for(let j=0;j<12;j++){const a=j*Math.PI/6;ctx.strokeStyle='#d8bd7855';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(640,453);ctx.lineTo(640+Math.cos(a)*555,453+Math.sin(a)*242);ctx.stroke();}
 for(let r of [100,195,280,390,490,540]){ctx.strokeStyle=r===100?'#fde5a7':'#c3a66c99';ctx.lineWidth=r===100?3:1.5;ctx.beginPath();ctx.ellipse(640,453,r,r*.44,0,0,Math.PI*2);ctx.stroke();}
 ctx.fillStyle='#e6dbb388';for(let i=0;i<24;i++){const a=i*Math.PI/12,x=640+Math.cos(a)*497,y=453+Math.sin(a)*218;ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();}
 ctx.restore();
};
function soccerPitch80(){
 // The full-height stadium is behind a recessed field; play geometry stays exact.
 panel(104,115,1072,555,'#182c24','#b5a16d',21);
 const g=ctx.createLinearGradient(0,field.t,0,field.b);g.addColorStop(0,'#4c8056');g.addColorStop(1,'#244c3d');ctx.fillStyle=g;ctx.fillRect(field.l,field.t,field.r-field.l,field.b-field.t);
 for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#172e2120':'#ccf49a12';ctx.fillRect(field.l+i*92,field.t,92,field.b-field.t);}
 // Deterministic micro-detail that does not shimmer during movement.
 ctx.save();ctx.globalAlpha=.08;for(let i=0;i<300;i++){const x=field.l+hash(i*11)*(field.r-field.l),y=field.t+hash(i*7+1)*(field.b-field.t);ctx.fillStyle=i%2?'#e1f7b4':'#10291d';ctx.fillRect(x,y,1.4,2.8);}ctx.restore();
 ctx.strokeStyle='#f0ead1';ctx.lineWidth=3;ctx.strokeRect(field.l,field.t,field.r-field.l,field.b-field.t);ctx.beginPath();ctx.moveTo(640,field.t);ctx.lineTo(640,field.b);ctx.stroke();ring(640,392,82,'#e0dbb0',3);for(const x of [field.l,field.r-135])ctx.strokeRect(x,260,135,270);
 for(const side of [-1,1]){const x=side>0?field.r:field.l-50;ctx.fillStyle='#eddfb52b';ctx.fillRect(x,field.goalTop,50,175);ctx.strokeStyle='#d9d6ac';ctx.strokeRect(x,field.goalTop,50,175);for(let yy=field.goalTop+15;yy<field.goalBot;yy+=15){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+50,yy);ctx.stroke();}}
}
