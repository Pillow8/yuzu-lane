const R=process.env.RUN,shots=require('./frames.cjs'),base=!!process.env.BASE
Object.assign(shots,{
 book:[-115,3.54+2.3,-124,-106,5.4,-130,60],
 market:[115,2.15,-31,125,2,-34,56,20.15],
 hub:[140,7,46,128,16,21,61],harbor5:[-28,5.1,98,-13,2.6,116,54],
 cobble:[-146,1.48,-21.3,-154,1.62,-21,65,9.2],
 laundry:[-140,2.73,-46,-150,3,-50,57], maple:[-51,3,34,-65,2.1,25,59],
})
if(process.env.STOOP){
 for(let i=0;i<5;i++){shots['stoop'+i]=shots.lane;shots['sun'+i]=shots.day;shots['stop'+i]=shots.station}
 shots.cross=[-142,3.26,-18.1,-150.5,1.93,-23.2,53,8.3]
 shots.lamp=[-149.61,2.21,-18.85,-143.6,1.66,-23.78,53,8.3]
 shots.row=[-158,2.67,-17.74,-144,1.76,-23.52,51,8.3]
}
for(let [i,t] of [5.3,7.3,9.8,12.3,15.8,17.85,18.47,20.35,2.37].entries())shots['time'+i]=[112,2.3,-31,126,2,-34,56,t]
for(let [i,t] of [0,1,2,3,4].entries())shots['sky'+i]=[112,2.3,-31,126,2,-34,56,14,0,t]
require('./check.cjs')(async({p,open,press,wait,fs,state})=>{
if(process.env.STOOP)for(let k in shots)if(/^(time|sky[0-4])/.test(k))shots[k]=[116.15,3.03,-28.78,130.7,1.79,-33.85,53,...shots[k].slice(7)]
let src=fs.readFileSync((base?'../Cozy-IV/':'')+'logs/scene.js','utf8')+`
const setLensPhoto=typeof setLens==="function"?setLens:next=>{lens=next;dirty=true};
window.eye5=(x,z,l,t,c,m,f,w=0)=>{
 exit();state.upper=false;slice=vista=ride=aboard=auto=false;state.inRoom=false;state.layer=l;state.weather=w;state.rain=w===1||w===2;state.time=t;paused=true;space();locate(x,z);setLensPhoto(c?{eye:c,look:m,fov:f,hero:false}:null);
}
window.room5=i=>{setLensPhoto(null);state.layer=0;state.time=10;state.weather=0;state.rain=false;state.mask=7;enter(true,i)}
window.rnd5=(x,z,y,h)=>{eye5(-145,-21,0,10);let q=plan({x,z}),v=q.at(-1);if(!v)return null;eye5(...v,0,10);Object.assign(state,{yaw:y,tilt:h,zoom:12});return [v,q.length,q.filter(k=>!valid(...k)).length]}
`
let body=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()+'/logs'},bundle:true,write:false}).outputFiles[0].text
await p.route('**/lane.js',r=>r.fulfill({contentType:'text/javascript',body}))
await open();await press('h')
const pick=new RegExp(process.env.SET||'^(lane|book|skywalk|market|villa|bank|mill|west|station|orchard|door|day|cobble|room0|room24|maple|hub)$')
let table={}
async function shot(key,a){
 await wait(730);await p.screenshot({path:R+'/'+key+'.png'})
 let s=await state();table[key]={params:a,calls:s.calls,tri:s.tri,near:s.near};console.log(key,s.calls,s.tri,s.near)
}
for(let [k,a] of Object.entries(shots)){
 if(!pick.test(k))continue
 await p.evaluate(([x,y,z,u,h,w,f=44,t=10,l=0,r=0])=>eye5(u,w,l,t,[x,y,z],[u,h,w],f,r),a);await shot(k,a)
}
for(let i=0;i<Number(process.env.ROOMS||31);i++)if(pick.test('room'+i)){
 await p.evaluate(i=>room5(i),i);await shot('room'+i,i)
}
let pts=require('../data4/samples.json')
for(let [i,v] of pts.entries())if(pick.test('at'+i)){
 let q=await p.evaluate(t=>rnd5(...t),v)
 if(!q)throw Error(i+' no route');await shot('at'+i,[v,q])
}
fs.writeFileSync(R+'/frames.json',JSON.stringify(table,null,1))
},+(process.env.W||1200),Math.round((process.env.W||1200)*.625))
