// 0.5.4: original dusk illustration, independent walkable ground, exact foreground mask.
// Coordinates here are in the 1648 x 928 reference view; convert to game space.
const sx54=1280/1648,sy54=720/928;
const P54=(x,y)=>({x:x*sx54,y:y*sy54});
const G54=(x,y)=>({x:x/sx54,y:y/sy54});
const poly54=[
 // Central plaza, including the rear of the fountain and the open side passages.
 [[490,383],[535,353],[571,359],[619,390],[665,392],[712,374],[756,372],[894,372],[929,391],[974,387],[1020,359],[1060,362],[1118,391],[1128,432],[1112,472],[1060,500],[1003,490],[958,492],[925,516],[896,539],[745,539],[710,520],[645,502],[598,485],[542,472],[505,445]],
 // Northwest station bridge and forecourt, behind the platform edge.
 [[500,387],[520,351],[477,315],[426,291],[371,270],[322,267],[260,261],[195,253],[130,248],[91,247],[88,264],[141,280],[206,288],[273,287],[332,291],[391,304],[445,324],[484,348],[520,388],[554,413]],
 [[48,253],[94,241],[180,242],[215,254],[262,253],[308,251],[350,255],[405,245],[455,240],[502,239],[502,258],[448,276],[404,284],[338,283],[280,280],[218,279],[154,273],[99,267]],
 // Northeast mine approach; both the bridge and the broad station apron are walkable.
 [[1020,404],[1063,352],[1107,320],[1156,290],[1209,266],[1272,248],[1320,232],[1350,216],[1397,216],[1463,228],[1520,226],[1576,229],[1597,240],[1557,258],[1501,263],[1442,260],[1395,260],[1336,266],[1283,277],[1233,291],[1185,308],[1143,332],[1099,365],[1072,406]],
 // Southwest garage bridge and apron.
 [[647,481],[608,470],[560,482],[512,484],[470,502],[433,525],[397,552],[356,567],[318,570],[280,576],[232,579],[178,573],[124,577],[78,587],[48,602],[79,621],[132,638],[184,649],[237,649],[283,642],[326,631],[360,613],[389,590],[431,564],[474,539],[515,518],[562,522],[598,529],[650,515]],
 // Southeast coliseum bridge and apron.
 [[1032,492],[1093,482],[1145,490],[1191,508],[1233,531],[1282,557],[1336,574],[1390,581],[1451,581],[1510,580],[1577,593],[1614,612],[1593,632],[1540,644],[1474,650],[1417,649],[1355,640],[1305,622],[1261,595],[1217,565],[1171,539],[1129,518],[1094,516],[1054,526]],
 // South staircase and shop landing. The shop is entered at the landing, rather than through the tent wall.
 [[754,516],[891,516],[898,553],[916,601],[908,625],[872,635],[817,635],[789,623],[785,602],[800,570],[795,547]],
];
function inside54(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
// Narrow overlapping landing joins, authored in the same coordinates as the bridge art.
const joins80=[
 [[502,390],[546,412],18],[[1038,415],[1091,357],17],
 [[618,496],[544,504],18],[[635,507],[710,515],19],[[710,515],[791,526],17],[[1034,503],[1110,504],18],[[966,512],[1038,507],18],[[896,525],[966,512],17],
 [[819,520],[839,555],19]
];
function joinFloor80(x,y){return joins80.some(([a,b,r])=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<r;});}
function floor54(x,y){if(x>=1185&&x<=1900&&((x<=1455&&Math.abs(y-(476+(x-1185)*.05))<=25)||((x-1665)/232)**2+((y-500)/68)**2<=1))return true;const q=G54(x,y);if(!poly54.some(p=>inside54(q.x,q.y,p))&&!joinFloor80(q.x,q.y))return false;
 // Only the pedestal footprint is solid, not the height of the sprite, nor its glow.
 if(((q.x-820)/108)**2+((q.y-420)/29)**2<1)return false;
 return true;
}
walkable5=floor54;
const places54=[[342,271],[1370,250],[1435,611],[233,609],[820,481],[852,615],[950,487],[115,614]];
places54.forEach(([x,y],i)=>Object.assign(hubNodes5[i],P54(x,y)));
// No extra football island in this illustration: replay football at the coliseum after its chapter.
const football54={...P54(1538,619),id:26,name:'Футбол'};
const points54=[[820,510],[680,465],[699,406],[720,382],[820,379],[922,382],[949,413],[966,468],[552,394],[484,338],[397,294],[1070,398],[1133,329],[1239,281],[544,506],[440,550],[330,601],[1094,503],[1202,551],[1320,606],[838,554],[842,588]];
junctions5.splice(0,junctions5.length,...points54.map((v,i)=>({id:40+i,...P54(...v)})));
graph5.splice(0,graph5.length,...hubNodes5,...junctions5,football54);
edges5.splice(0,edges5.length);
const grid54=8,cols54=Math.floor(1920/grid54)+1,rows54=Math.floor(720/grid54)+1;
const cells54=new Uint8Array(cols54*rows54);
for(let y=0;y<rows54;y++)for(let x=0;x<cols54;x++)cells54[y*cols54+x]=floor54(x*grid54,y*grid54)?1:0;
function line54(a,b){const d=Math.hypot(a.x-b.x,a.y-b.y),n=Math.max(1,Math.ceil(d/3));for(let i=0;i<=n;i++)if(!floor54(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true;}
function snap54(p,max=100){if(floor54(p.x,p.y))return {x:p.x,y:p.y};let out=null,best=max;const ix=Math.round(p.x/grid54),iy=Math.round(p.y/grid54),r=Math.ceil(max/grid54);for(let y=Math.max(0,iy-r);y<Math.min(rows54,iy+r+1);y++)for(let x=Math.max(0,ix-r);x<Math.min(cols54,ix+r+1);x++){if(!cells54[y*cols54+x])continue;let d=Math.hypot(x*grid54-p.x,y*grid54-p.y);if(d<best){best=d;out={x:x*grid54,y:y*grid54};}}return out;}
function nearestCell54(p){let best=-1,dist=Infinity;const ix=Math.round(p.x/grid54),iy=Math.round(p.y/grid54);for(let y=Math.max(0,iy-4);y<Math.min(rows54,iy+5);y++)for(let x=Math.max(0,ix-4);x<Math.min(cols54,ix+5);x++){const i=y*cols54+x;if(!cells54[i])continue;let q={x:x*grid54,y:y*grid54},d=Math.hypot(q.x-p.x,q.y-p.y);if(d<dist&&line54(p,q)){dist=d;best=i;}}return best;}
function cellPoint54(i){return {x:(i%cols54)*grid54,y:Math.floor(i/cols54)*grid54};}
function path54(from,target){const a=snap54(from),b=snap54(target);if(!a||!b)return null;if(line54(a,b))return [b];const s=nearestCell54(a),goal=nearestCell54(b);if(s<0||goal<0)return null;
 const n=cells54.length,g=new Float64Array(n),parent=new Int32Array(n),closed=new Uint8Array(n);g.fill(Infinity);parent.fill(-1);g[s]=0;
 const heap=[],h=(i)=>{const p=cellPoint54(i);return Math.hypot(p.x-b.x,p.y-b.y);};
 function push(v){heap.push(v);let i=heap.length-1;while(i>0){let p=(i-1)>>1;if(heap[p][0]<=v[0])break;heap[i]=heap[p];i=p;}heap[i]=v;}
 function pop(){const a=heap[0],v=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1][0]<heap[j][0])j++;if(heap[j][0]>=v[0])break;heap[i]=heap[j];i=j;}heap[i]=v;}return a;}
 push([h(s),s]);while(heap.length){let [,i]=pop();if(closed[i])continue;if(i===goal)break;closed[i]=1;let x=i%cols54,y=Math.floor(i/cols54);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;let xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=cols54||yy>=rows54)continue;let j=yy*cols54+xx;if(!cells54[j]||closed[j]||!line54(cellPoint54(i),cellPoint54(j)))continue;let cost=g[i]+Math.hypot(dx,dy)*grid54;if(cost<g[j]){g[j]=cost;parent[j]=i;push([cost+h(j),j]);}}}
 if(s!==goal&&parent[goal]<0)return null;let raw=[b];for(let i=goal;i!==-1;i=parent[i]){raw.push(cellPoint54(i));if(i===s)break;}raw.push(a);raw.reverse();let result=[],i=0;while(i<raw.length-1){let j=raw.length-1;while(j>i+1&&!line54(raw[i],raw[j]))j--;result.push(raw[j]);i=j;}return result;
}
function nearNodes54(){return [...hubNodes5,...(saveState.cores[2]?[football54]:[])];}
hubNear5=function(){return nearNodes54().map(n=>({n,d:Math.hypot(n.x-H5.x,(n.y-H5.y)*1.25)})).filter(o=>o.d<36).sort((a,b)=>a.d-b.d)[0]?.n;};
walkTo5=function(dest){const path=path54(H5,dest);if(!path)return false;H5.path=path;H5.dest=dest.id===26||dest.id<8||dest.id>=80?dest:null;H5.target=null;return true;};
const hitRegions54=[ [0,35,22,510,290],[1,1095,16,1610,269],[2,1280,326,1640,643],[3,15,377,390,649],[4,732,258,916,454],[5,639,625,1098,857] ];
hubClick5=function(pt){const q=G54(pt.x,pt.y);let target=null;
 // Floor clicks mean movement. Building clicks or a small label deliberately select an interaction.
 const label=nearNodes54().filter(n=>Math.abs(n.x-pt.x)<47&&Math.abs(n.y+15-pt.y)<12).sort((a,b)=>Math.hypot(a.x-pt.x,a.y-pt.y)-Math.hypot(b.x-pt.x,b.y-pt.y))[0];
 if(label)target=label;else if(!floor54(pt.x,pt.y)){const r=hitRegions54.find(r=>q.x>=r[1]&&q.x<=r[3]&&q.y>=r[2]&&q.y<=r[4]);if(r)target=hubNodes5[r[0]];}
 if(target){if(Math.hypot(target.x-H5.x,target.y-H5.y)<32){H5.path=[];H5.dest=null;hubInteract5(target);}else walkTo5(target);return;}
 const point=snap54(pt,46);if(point){const path=path54(H5,point);if(path){H5.path=path;H5.dest=null;}}
};
// Manual navigation: no target or waypoint queue. Slide along the actual floor edge
// using short angular sweeps; diagonal input and cardinal input share one speed.
function manualHubStep80(dx,dy,distance){
 const angle=Math.atan2(dy,dx);let best=null;
 for(const delta of [0,12,-12,24,-24,36,-36,48,-48,60,-60,72,-72,83,-83]){
  const a=angle+delta*Math.PI/180,vx=Math.cos(a),vy=Math.sin(a),x=H5.x+vx*distance,y=H5.y+vy*distance;
  if(!line54(H5,{x,y}))continue;
  // Favor the requested direction, but gently steer away from a dead-end edge.
  let clear=0;for(let i=1;i<=4;i++){if(!floor54(x+vx*distance*i,y+vy*distance*i))break;clear++;}
  const score=Math.cos(delta*Math.PI/180)*1.2+clear*.065;
  if(!best||score>best.score)best={x,y,score};
 }
 if(best){H5.x=best.x;H5.y=best.y;return true;}
 return false;
}
updateHub=function(dt){let x=H5.x,y=H5.y;let dx=moveX(),dy=moveY();const speed=205;
 if(dx||dy){H5.path=[];H5.dest=null;const amount=speed*dt,steps=Math.max(1,Math.ceil(amount/2.6));for(let i=0;i<steps;i++)manualHubStep80(dx,dy,amount/steps);}
 else if(H5.path?.length){let remain=speed*dt;while(remain>0&&H5.path.length){const p=H5.path[0],vx=p.x-H5.x,vy=p.y-H5.y,d=Math.hypot(vx,vy);if(d<=remain){H5.x=p.x;H5.y=p.y;H5.path.shift();remain-=d;}else{H5.x+=vx/d*remain;H5.y+=vy/d*remain;remain=0;}}if(!H5.path.length&&H5.dest){let dest=H5.dest;H5.dest=null;hubInteract5(dest);}}
 const ax=H5.x-x,ay=H5.y-y;H5.walk=Math.hypot(ax,ay)>.02;hubHeading53=heading53(ax,ay,hubHeading53);if(Math.abs(ax)>.01)H5.dir=Math.sign(ax);
};
const oldEnter54=enterScene;enterScene=function(target){oldEnter54(target);if(target==='map'){const p=P54(820,528);H5={...p,path:[],dest:null,walk:false,dir:1};hubHeading53={x:0,y:1};}};
// Use precisely the same original pixels for the foreground. All other art is unchanged.
function monument54(){if(!ready53('hub_crystal_occlusion'))return;ctx.drawImage(art53.hub_crystal_occlusion,650/1672*1280,240/941*720,350/1672*1280,260/941*720);}
function hero54(x,y,h){isoHero53(x,y,h,hubHeading53,H5.walk);}
renderMapScene=function(){if(!ready53('hub_art'))return mapBase53();ctx.drawImage(art53.hub_art,0,0,1280,720);
 const near=hubNear5(),next=hubNext5(),actors=[{...H5,k:'hero',h:67+Math.min(1,Math.max(0,(H5.y-190)/350))*17},{...P54(820,437),k:'monument'},{...P54(950,487),k:'lumen',h:42},{...P54(115,614),k:'secret',h:31},{...P54(858,612),k:'merchant_idle',h:65}].sort((a,b)=>a.y-b.y);
 for(const a of actors){if(a.k==='monument'){monument54();continue;}if(a.k==='hero'){hero54(a.x,a.y,a.h);continue;}if(a.k==='lumen'){fitSprite('drone',a.x,a.y+Math.sin(worldTime*3)*3,a.h);continue;}if(a.k==='secret'){fitSprite(saveState.medals.secret?'chestOpen':'chestClosed',a.x,a.y,a.h);continue;}foot53(near?.id===5?'merchant_wave':a.k,a.x,a.y,a.h);}
 if(cinema)return;const pos=G54(H5.x,H5.y);if(pos.y<437&&pos.y>372&&Math.abs(pos.x-820)<78){ctx.save();ctx.globalAlpha=.9;const yy=Math.min(192,H5.y-77);ctx.fillStyle='rgba(29,38,53,.86)';ctx.beginPath();ctx.arc(H5.x,yy,10,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e7c77f';ctx.lineWidth=1.5;ctx.stroke();txt('▼',H5.x,yy+1,13,'#fff0aa','center',true);ctx.restore();}for(const n of nearNodes54()){if([6,7].includes(n.id))continue;const locked=n.id===26?!saveState.cores[2]:n.id<5&&!unlocked(n.id);const active=n.id===next;const label=n.name+(locked?' 🔒':n.id<4&&saveState.cores[n.id]?' ✓':'');if(active){ring(n.x,n.y,19+Math.sin(worldTime*4)*3,'#ffec9e',3);txt('▼',n.x,n.y-30+Math.sin(worldTime*4)*4,22,'#fff2a1','center',true);}ctx.save();ctx.globalAlpha=locked?.8:1;const w=Math.max(68,label.length*9+17),yy=n.y+16;panel(n.x-w/2,yy-10,w,21,locked?'#394955':'#ede0c5',locked?'#879097':'#a78954',6);txt(label,n.x,yy,14,locked?'#f4ecdf':'#374657','center',true);ctx.restore();}
 const n=hubNodes5.find(n=>n.id===next);if(n){panel(490,71,300,34,'#eee0c5','#a78954',9);txt('Дальше: '+n.name,640,88,20,'#374657','center',true);}if(near){const s=near.id===5?'Лавка':near.id===6?'Поговорить':near.id===7?'Открыть':'Войти';panel(520,645,240,40,'#eee0c5','#a78954',9);txt('E · '+s,640,665,22,'#374657','center',true);}
};
// Correct orientation: the atlas contains rear/side views, not a full eight-direction walk cycle.
// Never alternate between frames of different headings; mirror a single reference direction instead.
function isoDirection54(heading,walk){
 const angle=Math.atan2(heading.y,Math.abs(heading.x));const row=angle>Math.PI*3/8?0:angle>Math.PI/8?1:angle>-Math.PI/8?2:angle>-Math.PI*3/8?3:4;
 const sequence=[1,0,2,0],col=walk?sequence[Math.floor(worldTime*9)%4]:0;
 return {key:'hero_walk80',row,col,flip:heading.x<-.001};
}
isoHero53=function(x,y,h,heading,walk,kind='hub'){
 const a=isoDirection54(heading,walk);
 if(!ready53(a.key)){poseBase53('idle',x,y,h,a.flip?-1:1);return;}
 const im=art53[a.key],scale=h/248;
 drawContactShadow(x,y,20*h/93,6*h/93,.46);
 costume53(()=>{ctx.translate(x,y);if(a.flip)ctx.scale(-1,1);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(im,a.col*180,a.row*270,180,270,-90*scale,-261*scale,180*scale,270*scale);});
};
// Capture the interaction direction even when the keyboard movement is stopped.
const oldCaveUse54=caveUse4;caveUse4=function(o){if(!o||C.ended||C.attack>.04)return;const p=caveIso4(C.u,C.v),q=caveIso4(o.u,o.v);caveHeading53=heading53(q.x-p.x,q.y-p.y,caveHeading53);oldCaveUse54(o);};
caveHero53=function(x,y){if(lastMine53?.gem&&worldTime-lastMine53.at<.55&&ready53('mine_gem')){drawContactShadow(x,y,22,7,.5);costume53(()=>foot53('mine_gem',x,y,119));return;}
 if(C.attack>0&&lastMine53&&['ore','stone','wood','boss'].includes(lastMine53.type)){if(C.pick&&ready53('mine_pick_isolated')){drawContactShadow(x,y,22,7,.5);costume53(()=>foot53('mine_pick_isolated',x,y,106,lastMine53.dir<0));return;}
 // Collecting initial wood/stone or tapping an ore without a pick must never show boxing gloves.
 isoHero53(x,y+Math.sin(C.attack/.30*Math.PI)*2,106,caveHeading53,false,'mine');return;}
 isoHero53(x,y,106,caveHeading53,C.walk,'mine');};
