// Short pedestrian tracks use a validated segment instead of oscillating through walls.
const errands5=[
 [-153,-21,10,0,6,21,'carry'],[-112,-128,8,0,8,21,'read'],[114,-30,12,0,6,23,'sip'],
 [120,-29,11,0,17,24,'carry'],[131,35,12,0,7,21,'phone'],[-132,-91,12,0,6,20,'carry'],
 [-10,-144,18,0,6,20,'wave'],[-124,111,6,0,4,24,'sweep'],[19,66,5,0,6,22,'phone'],
 [23,37,5,0,6,22,'phone'],[1,44,-9,0,5,24,'read',2],[10,44,7,0,6,23,'phone',2],
 [-144,-38,0,8,6,20,'sweep'],[3,105,8,0,6,22,'sip'],[123,37,6,0,6,23,'phone'],
 ...[[123,36],[23,36],[19,4],[123,4],[-52,4],[3,44,2]].flatMap(([x,z,l])=>[7,17].flatMap(h=>[-1,1].map(s=>[x+1.9*s,z,1.37*s,0,h,h+2.45,s<0?"phone":"read",l]))),
 ...pockets.map(([x,z,n,txt,type,h,end],i)=>[x-2,z+.82,4,0,h,end,['shop','wave','read','sweep','sip','phone','carry'][i%7]])
]
let pass5=0,beat5=0
function passers5(dt,j){
 pass5=0
 if(state.inRoom||vista)return j
 let eye=aboard||state
 for(let [i,[x,z,a,b,start,end,mode,layer=0]] of errands5.entries()){
 if(layer!==state.layer||state.time<start||state.time>=end||hypot(eye.x-x,eye.z-z)>28||j>=walkers.length)continue
 let phase=(elapsed*(.83+.38*stamp5(i))+i*2.86)%28
 let u=clamp(phase/9,0,1)-clamp((phase-14)/9,0,1),walk=phase<9||phase>14&&phase<23
 let X=x+a*u,Z=z+b*u+(state.weather===1&&!layer?-.48:0)
 if(!layer&&!valid(X,Z,.23,true)||hypot(state.x-X,state.z-Z)<.69)continue
 let o=walkers[j++];at(o,X,.08+(layer?levels[layer]:groundY(X,Z)),Z)
 o.rotation.y=atan2(a,b)+(phase<11.5?0:P);o.visible=true
 o.act(elapsed+i,walk?dt*hypot(a,b)/9:0,dt,walk?'idle':mode)
 pass5++
 }
 return j
}
function textureSound5(){
 if(!ac||elapsed<beat5)return
 beat5=elapsed+4.6+1.76*sin(elapsed*.4)
 let x=(aboard||state).x,z=(aboard||state).z,t=state.time
 if(state.inRoom){
 if([17,18,26,28].includes(state.roomId)&&t>6&&t<20){note(1191,.23,.023,0);note(1685,.16,.012,0,'sine',.13)}
 return
 }
 if(state.layer)return
 for(let [u,v,f,k] of [[125,-31,336,.03],[-130,-88,131,.034],[23,69,190,.022],[-49,24,2210,.015]]){
 let gain=max(0,1-hypot(x-u,z-v)/34)*k
 if(gain&&t>5&&t<22){note(f,.21,gain,0,'sine',0,f*1.21);note(f*1.33,.27,gain*.72,0,'triangle',.27,f*.9)}
 }
}
// One small group disembarks, then another boards. Route simulation handles travel.
function rush5(dt,j){
 if(state.inRoom||vista||aboard)return j
 let t=state.time,peak=t>=7&&t<9.5||t>=17&&t<19.5
 for(let l of ways){
 if(!l.open||l.layer!==state.layer||!l.wait||l.code==='F1'||hypot(l.x-state.x,l.z-state.z)>23)continue
 let a=port(l,l.index);if(!a[2])continue
 for(let n=0;n<(peak?4:2)&&j<walkers.length;n++){
 let inwards=n%2,phase=(6-l.wait-.66*Math.floor(n/2)-2.21*inwards)/1.86
 if(phase<0||phase>1)continue
 let u=inwards?1-phase:phase,dir=Math.sign(a[3]-a[1])
 let x=l.x+(n<2?1:-1)*u*1.53,z=l.z+dir*(1.31+u*1.83)
 if(hypot(x-state.x,z-state.z)<.63)continue
 let p=walkers[j++]
 at(p,x,levels[l.layer]+(l.layer?.08:terrain(x,z)+.081+.65*(1-u)**5),z)
 p.rotation.y=atan2(n<2?1.53:-1.53,dir*1.83)+P*inwards
 p.visible=true;p.act(elapsed+n,1.28*dt,dt,'idle')
 }
 }
 return j
}
