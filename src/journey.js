// Progress lives in the existing story slot. Never serialize active timers or input.
story.stops ||= {};
function checkpoint56(id,data){
 if(data)story.stops[id]=data;else delete story.stops[id];
 storeStory();
}
function saveRun56(){
 const s=subwayState;
 checkpoint56(0,{sector:s.checkpoint,coins:s.items.flatMap((it,i)=>it.taken&&it.kind==='coin'?[i]:[])});
}
function saveRace56(full){
 const prev=story.stops[3],data=prev?.stage===R.stage?prev:{stage:R.stage};
 if(full)data.grid=JSON.parse(JSON.stringify(R));
 data.coins=R.pickups.flatMap((p,i)=>p.taken&&p.kind==='coin'?[i]:[]);
 checkpoint56(3,data);
}
function retryRace56(){
 const data=story.stops[3];
 initRace(R.stage);
 if(data?.stage===R.stage){
  delete data.grid;
  for(const i of data.coins||[])if(R.pickups[i])R.pickups[i].taken=true;
  checkpoint56(3,data);
 }
}
const use56=caveUse4;
caveUse4=function(o){
 use56(o);
 if(!C.ended&&o&&scene==='cave2'){
 const {room,wood,stone,crystal,pick,runes,bridge,objects}=C;
 checkpoint56(1,{room,wood,stone,crystal,pick,runes,bridge,objects:objects.map(({hp,done})=>({hp,done}))});
 }
};
const goal56=soccerGoal;
soccerGoal=function(who){
 goal56(who);
 if(!S.ended)checkpoint56(2,{football:true,score:[...S.score],time:S.time});
};
const lose56=lose;
lose=function(...args){
 if(scene==='soccer2')checkpoint56(2,{football:true});
 if(scene==='race2'&&story.stops[3]){delete story.stops[3].grid;storeStory();}
 lose56(...args);
};
const world56=['subway3d','cave2','box2','race2','boss2'];
function stopName56(id,d){
 switch(id){
 case 0:return runnerSections4[d.sector];
 case 1:return caveRooms4[d.room].name;
 case 2:return d.football?'Футбол · '+(d.score||[0,0]).join(' : '):'Бой '+(1+d.round)+' из 3';
 case 3:return d.won?'Кубок гонщика':'Трасса '+(1+d.stage)+' из 3'+(d.grid?' · отметка '+d.grid.cp+'/2':'');
 case 4:return d.gift?'Подарок Лео':bossPhaseNames[d.phase];
 }
}
function pauseText56(){
 const id=scene==='soccer2'?2:world56.indexOf(scene),d=story.stops[id];
 return d?'При возвращении через портал можно продолжить с отметки «'+stopName56(id,d)+'».':'Если выйти сейчас, этот этап начнётся сначала.';
}
let resume56=null;
const interact56=hubInteract5;
hubInteract5=function(n){
 const id=n?.id===26?2:n?.id,d=story.stops[id];
 if(!d||!unlocked(id)||id===1&&!shopVisit4)return interact56(n);
 dialog('Продолжить приключение?',stopName56(id,d),[
 ['Продолжить',()=>{resume56=d;startSceneTransition(d.football?'soccer2':world56[id])}],
 ['С начала мира',()=>{checkpoint56(id,null);interact56(hubNodes5[id]);}],
 ['Назад',()=>{}]]);
};
const enter56=enterScene;
enterScene=function(target){
 const d=resume56;resume56=null;
 enter56(target);
 if(target==='soccer2'&&!d)checkpoint56(2,{football:true});
 if(!d)return;
 coach=null;
 if(target==='subway3d'){
  const s=subwayState;
  runnerSector4=s.checkpoint=d.sector;s.scrollZ=d.sector*114;s.invulnTimer=1.4;
  for(const i of d.coins)if(s.items[i])s.items[i].taken=true;
 }else if(target==='cave2'){
  makeCaveRoom4(d.room);
  for(const key of ['wood','stone','crystal','pick','runes','bridge'])C[key]=d[key];
  C.objects.forEach((o,i)=>Object.assign(o,d.objects[i]));
 }else if(target==='box2')initBox(d.round);
 else if(target==='soccer2'){initSoccer(d.score);S.time=d.time??90;}
 else if(target==='race2'){
  initRace(d.stage);
  if(d.won){R.finished=true;success(3,'racer',40,'Три трассы пройдены!',d.won===1?3:2);return;}
  if(d.grid)Object.assign(R,JSON.parse(JSON.stringify(d.grid)),{count:3.5,hit:1.2,steer:0,boost:false});
  for(const i of d.coins||[])if(R.pickups[i])R.pickups[i].taken=true;
 }else if(target==='boss2'){initBoss(d.phase??2);if(d.gift)F.mode='gift';}
 syncControlVisibility();
};
const sync56=syncControlVisibility;
syncControlVisibility=function(){
 sync56();
 if(scene==='boss2'){desktopHint.textContent='Стрелки — движение · Shift — щит';$('a2').textContent='ЩИТ';$('b2').style.display='none';}
};
const bossAct56=bossAttack;
bossAttack=function(){
 if(F.mode==='gift')return bossAct56();
 if(!F.ended&&F.shieldCD<=0){F.shield=1.35;F.shieldCD=2.2;noise();}
};
function mineCount56(){
 return [C.pick?'Кирка готова':'Дерево '+C.wood+'/2     Камень '+C.stone+'/2',C.bridge?'Мост открыт':'Кристаллы '+C.crystal+'/2','Руны '+C.runes+'/3',caveReady4()?'Голем свободен':'Сердце горы'][C.room];
}
function mineHint56(){
 if(caveReady4())return 'Шагни в сияющую арку внизу';
 if(C.room===3)return C.bossMode==='open'?'Сейчас! Бей голема киркой':'Выйди из красного круга!';
 if(C.flashT>.75)return C.flash;
 if(C.room===0)return C.wood>=2&&C.stone>=2?'Сделай кирку на верстаке':C.wood<2?'Собери брёвна':'Разбей камни';
 if(C.room===1)return C.crystal>=2?'Вставь кристаллы в механизм моста':'Ударь по каждой синей жиле дважды';
 return ['Зажги круг','Теперь треугольник','Остался ромб'][C.runes];
}
function mineTrail56(){
 ctx.save();
 let a=caveIso4(C.u,C.v);
 ctx.beginPath();ctx.moveTo(a.x,a.y);
 for(const q of mineRoute55){a=caveIso4(q.u,q.v);ctx.lineTo(a.x,a.y);}
 ctx.lineCap='round';ctx.lineWidth=5;ctx.strokeStyle='#fff1a5';ctx.setLineDash([1,16]);ctx.lineDashOffset=-worldTime*32;ctx.stroke();ctx.setLineDash([]);
 if(mineRoute55.length)ring(a.x,a.y,10,'#ffda83',3);
 if(C.room===3&&!caveReady4()){
 const b=C.objects[0],p=caveIso4(b.u,b.v),open=C.bossMode==='open';
 const r=2.35*Math.SQRT2;
 ctx.translate(p.x,p.y);ctx.scale(1,29/62);
 ctx.lineWidth=5;ctx.strokeStyle=open?'#76ffe1':'#ff8965';
 ctx.beginPath();ctx.arc(0,0,r*62,0,Math.PI*2);ctx.stroke();
 if(C.bossMode==='warn'){ctx.fillStyle='#ff704455';ctx.beginPath();ctx.arc(0,0,r*62*cap(1-C.bossClock/1.45,0,1),0,Math.PI*2);ctx.fill();}
 }
 ctx.restore();
}
function aim56(){return moveY()<0?field.goalTop+19:moveY()>0?field.goalBot-19:S.keeper.y>390?field.goalTop+19:field.goalBot-19;}
function pitch56(){
 ctx.save();
 const b=S.ball;
 for(const side of [-1,1]){
 const x=side===1?field.r:field.l,col=side===1?'#ffce60':'#7afae7';
 ctx.strokeStyle=col;ctx.lineWidth=5;ctx.shadowBlur=10;ctx.shadowColor=col;
 ctx.beginPath();ctx.moveTo(x,305);ctx.lineTo(x+side*50,305);ctx.lineTo(x+side*50,480);ctx.lineTo(x,480);ctx.stroke();
 ctx.shadowBlur=0;
 for(let i=1;i<=3;i++){ctx.fillStyle=col+'80';ctx.fillRect(x+side*i*12,305,2,175);}
 for(const y of [305,480])orb(x,y,6,col);
 }
 if(b.owner==='p'||dist(b,S.p)<50&&S.kick<=0){
 const y=aim56();ctx.lineWidth=3;ctx.strokeStyle='#fff6b6be';ctx.setLineDash([6,13]);ctx.lineDashOffset=-worldTime*45;
 ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(field.r,y);ctx.stroke();ctx.setLineDash([]);
 ring(field.r,y,13+2*Math.sin(worldTime*7),'#ffde71',4);
 }else if(Math.hypot(b.vx,b.vy)>160){
 for(let i=1;i<7;i++){ctx.globalAlpha=.5-i*.07;orb(b.x-b.vx*i*.014,b.y-b.vy*i*.014,11-i,'#ffedac');}
 }
 ctx.restore();
}
function bossHint56(){
 if(F.phase===1&&F.shots.some(q=>!q.reflect&&dist(q,F.p)<176)&&F.shieldCD<=0)return 'Щит сейчас!';
 if(F.phase===2&&F.carried==null)return 'Подбери золотое ядро';
 return bossInstructions[F.phase];
}
function sky56(){
 ctx.save();
 for(let j=0;j<64;j++){
 const a=j*2.39996+worldTime*.024,r=100+(j*193)%441;
 ctx.globalAlpha=.45+.3*Math.sin(worldTime*2+j);
 orb(640+r*Math.cos(a),450+r*.407*Math.sin(a),1+j%3,['#fff0b0','#87e3ff','#ddbafa'][j%3]);
 }
 ctx.globalAlpha=1;
 if(F.phase===1){
 for(const q of F.shots){
 const urgent=!q.reflect&&dist(q,F.p)<176;
 if(urgent)ring(F.p.x,F.p.y,48+Math.sin(worldTime*10)*6,'#ffdb77',4);
 for(let j=1;j<9;j++){ctx.globalAlpha=1-j/9;orb(q.x-q.vx*.017*j,q.y-q.vy*.017*j,12-j,q.reflect?'#83fff2':'#d9a2ff');}
 }
 }else{
 const dest=F.phase===0?F.nodes[F.active]:F.carried!=null?{x:640,y:390}:F.cores.filter(n=>!n.lit).sort((a,b)=>dist(a,F.p)-dist(b,F.p))[0];
 if(dest)for(let i=0;i<10;i++){let t=(i+worldTime*2)%10/10;orb(F.p.x+(dest.x-F.p.x)*t,F.p.y+(dest.y-F.p.y)*t,3,'#ffe395');}
 if(F.mode==='warn'){
 const v=F.phase===0,f=cap(1-F.t/(v?1.35:1.55),0,1);
 ctx.fillStyle='#ff7f5066';
 if(v)ctx.fillRect(F.beamX-78*f,260,156*f,350);
 else ctx.fillRect(150,315+F.sweep*115-50*f,980,100*f);
 }
 }
 ctx.restore();
}
const bossFrame56=drawBoss;
drawBoss=function(){bossFrame56();if(F.mode==='gift'){$('a2').textContent='ДОМОЙ';desktopHint.textContent='E — вернуться в Архипелаг';}};
// Distant valley and moving trackside silhouettes, in the same projection as the rails.
function valley56(){
 const z=subwayState.scrollZ,s=Math.min(4,Math.floor(z/114)),tunnel=s===2;
 ctx.save();
 const g=ctx.createLinearGradient(0,244,0,720);
 const palette=[['#bd9163','#473139'],['#de985f','#532f38'],['#354259','#080e1b'],['#90bbc8','#203651'],['#cf8291','#382543']][s];
 g.addColorStop(0,palette[0]);g.addColorStop(1,palette[1]);ctx.fillStyle=g;ctx.fillRect(0,247,1280,473);
 if(!tunnel){
 for(let j=0;j<4;j++){
  ctx.fillStyle=['#57394b56','#4d354aac','#2e2e3fc0','#211f31cf'][j];
  ctx.beginPath();ctx.moveTo(0,720);
  for(let x=0;x<=1300;x+=20){
   const q=x+z*(j+1)*2.6;
   const y=221+80*j+Math.sin(q*.018)*24+Math.sin(q*.046)*13+110*Math.exp(-(((x-640)/263)**2));
   ctx.lineTo(x,y);
  }
  ctx.lineTo(1300,720);ctx.fill();
 }
 }
 for(let i=6;i>0;i--){
  const depth=i*2.4-z%2.4;
  if(depth<.68)continue;
  for(let dir of [-1,1]){
   const p=projSubway3D(dir*(s===3?1.94:2.22),0,depth),k=p.sc;
   ctx.save();ctx.translate(p.x,p.y);ctx.scale(k*dir,k);
   if(s===0||s===4){
    ctx.fillStyle='#272235';ctx.fillRect(-18,-203,430,296);
    ctx.fillStyle='#211d29';ctx.fillRect(-16,75,384,880);
    ctx.fillStyle='#503643';for(let j=0;j<4;j++)ctx.fillRect(100*j,83,16,850);
    ctx.fillStyle='#624637';ctx.fillRect(-210,0,650,26);
    ctx.fillStyle='#d59b60';ctx.fillRect(-210,0,650,6);
    ctx.fillStyle='#382533';ctx.fillRect(-212,26,650,18);
    ctx.fillRect(-198,44,22,860);
    ctx.fillStyle='#8d5140';ctx.fillRect(-14,-186,424,39);
    for(let j=0;j<6;j++){ctx.fillStyle=j%3?'#ffca72':'#b67849';ctx.fillRect(14+j*68,-124,39,69);}
    ctx.fillStyle='#d39b5a';ctx.fillRect(-34,-213,460,14);
   }else if(tunnel||s===3){
    ctx.strokeStyle=tunnel?'#162131':'#995337';ctx.lineWidth=41;ctx.beginPath();ctx.moveTo(0,180);ctx.lineTo(0,-333);ctx.lineTo(-115,-452);ctx.stroke();
    ctx.strokeStyle='#c89157';ctx.lineWidth=7;ctx.stroke();
    ctx.fillStyle='#ffcf78';ctx.fillRect(-26,-264,43,65);
   }else{ctx.fillStyle='#4e3440';ctx.fillRect(-33,60,384,800);artFoot52('rock',135,102,310);}
   ctx.restore();
  }
 }
 ctx.restore();
}
function windup56(e){
 const t=cap(1-e.t/[.65,.92,.52][e.type],0,1);
 ctx.save();ctx.translate(e.x,e.y);ctx.scale(e.dir,1);
 ctx.fillStyle='#ef68465c';ctx.beginPath();ctx.roundRect(0,-36,147,77,20);ctx.fill();
 ctx.strokeStyle='#ffbb6a';ctx.lineWidth=4;ctx.stroke();
 ctx.fillStyle='#ffbf5e';ctx.fillRect(2,29,142*t,9);
 ctx.restore();
}
// Only show a route when a destination is chosen. Mark portals with unfinished journeys.
const map56=renderMapScene;
renderMapScene=function(){
 map56();if(cinema||!ready53('hub_art'))return;
 ctx.save();
 for(const n of hubNodes5){
  if(!story.stops[n.id])continue;
  ctx.save();ctx.translate(n.x+38,n.y-43);
  ctx.fillStyle='#392c28';ctx.fillRect(-2,-13,4,27);
  ctx.fillStyle='#ffdc80';ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(21,-7);ctx.lineTo(0,1);ctx.fill();ctx.restore();
 }
 if(H5.path?.length){
  let a=H5;
  for(const b of H5.path){
   const d=Math.hypot(b.x-a.x,b.y-a.y);
   for(let v=9;v<d;v+=17){
    const x=a.x+(b.x-a.x)*v/d,y=a.y+(b.y-a.y)*v/d;
    if(Math.hypot(x-H5.x,y-H5.y)>24)orb(x,y,3,'#ffea9b');
   }
   a=b;
  }
 }
 ctx.restore();
};
