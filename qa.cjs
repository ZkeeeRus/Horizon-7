const {createCanvas,Image}=require('@napi-rs/canvas'),fs=require('fs'),vm=require('vm');
const images=[],dom={};
class Img extends Image{constructor(){super();images.push(this)}}
function element(id){
 const el=createCanvas(1280,720),cl=new Set();
 Object.assign(el,{id,style:{setProperty(){}},dataset:{},children:[],classList:{add:x=>cl.add(x),remove:x=>cl.delete(x),contains:x=>cl.has(x),toggle:(x,v)=>v?cl.add(x):cl.delete(x)},listeners:{},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},click(){for(const f of this.listeners.click||[])f({target:this});this.onclick?.()},setAttribute(){},setPointerCapture(){},append(...c){el.children.push(...c)},appendChild(c){el.children.push(c)},after(){},prepend(){},replaceChildren(...c){el.children=c},querySelector:get,querySelectorAll:()=>[],blur(){},focus(){},getBoundingClientRect:()=>({width:1280,height:720,left:0,top:0}),closest(){},remove(){}})
 Object.defineProperty(el,'innerHTML',{set(v){el.children=[]},get(){return ''}})
 return el;
}
function get(id){return dom[id]??=element(id)}
const save={};
function load(){
 const w={console,Image:Img,localStorage:{getItem:k=>save[k]||null,setItem:(k,v)=>save[k]=v},document:{body:get('body'),documentElement:get('root'),addEventListener(){},getElementById:get,createElement:element,querySelector:get,querySelectorAll:()=>[]},performance,requestAnimationFrame(){},setTimeout(){},clearTimeout(){},addEventListener(){},matchMedia:()=>({matches:false}),navigator:{userAgent:'test'},innerWidth:1280,innerHeight:720};
 w.window=w;
 const s=fs.readFileSync(fs.existsSync('build/test.html')?'build/test.html':'test.html','utf8').split('<script>')[1].split('</script>')[0];
 vm.runInNewContext(s.replace('window.h7Test={','window.h7Test={shop:()=>{shopVisit4=true},resume:i=>hubInteract5(hubNodes5[i]),goal:soccerGoal,win:success,save:saveRun56,cp:checkpoint56,'),w);
 return w.h7Test
}
async function main(){
 let h=load();
 await Promise.all(images.map(i=>i.decode()));
 console.log(images.length,Object.keys(dom).slice(0,4));
 const tick=(n=1)=>{for(let i=0;i<n;i++)h.tick(1/60)};
 if(process.argv.includes('--rework90')){await eval('(async()=>{'+fs.readFileSync('tests/rework90.cjs','utf8')+'})()');return;}
 if(process.argv.includes('--rework')){await eval('(async()=>{'+fs.readFileSync('tests/rework80.cjs','utf8')+'})()');return;}
 if(process.argv.includes('--input')){await eval('(async()=>{'+fs.readFileSync('tests/input.cjs','utf8')+'})()');return;}
 if(process.argv.includes('--campaign')){await eval('(async()=>{'+fs.readFileSync('tests/campaign.cjs','utf8')+'})()');return;}
 for(let scene of ['seal','map','cave2','soccer2','boss2','race2','box2','subway3d']){
 h.go(scene);tick(12);h.render();fs.writeFileSync(scene+'.png',dom.gameCanvas.toBuffer('image/png'));
 }
 await eval('(async()=>{'+fs.readFileSync('tests/checks.js','utf8')+'})()')
}
main().catch(e=>{console.error(e.stack.split('\n').map(x=>x.slice(0,180)).join('\n'));process.exitCode=1})
