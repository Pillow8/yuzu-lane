// Daily props remain outside the permanent kiln so the same square can change use.
const changing5=[],stools5=[],cars5=[],flocks5=[]
function routine5(x,z,test,build){
 let o=group(outside,x,groundY(x,z)+.073,z)
 build(o);kiln(o);changing5.push({x,z,test,o})
}
function basket5(p,x,y,z,i){
 const a=group(p,x,y,z)
 flat(a,bark,0,.072,0,.86,.14,.57,'wood')
 for(let s of [-1,1])for(let h of [.12,.26]){
 flat(a,oak,0,h,.28*s,.87,.108,.038,'wood')
 flat(a,wood,.425*s,h,0,.053,.115,.55,'wood')
 }
 for(let l=0;l<8;l++)if(i===0){
 let b=group(a,(l-3.5)*.095,.32,0,.06)
 flat(b,[teal,red,blue,cream][l%4],0,0,0,.087,.36+.08*sin(l),.34)
 flat(b,linen,0,.085,.176,.057,.038,.01)
 }else mesh(a,seedGeo,[yolk,0xbb4129,leaf][i%3],(l%4-1.5)*.195,.291,.21*(Math.floor(l/4)-.5),.233,.262,.23)
}
function lantern5(p,x,y,z,c){
 const a=group(p,x,y,z)
 cyl(a,ink,0,.296,0,.037,.5)
 cyl(a,c,0,-.16,0,.412,.492,1,'felt',12)
 for(let s of [-1,1])cyl(a,bark,0,-.16+s*.261,0,.32,.069)
 lamp(a,0,-.18,.116,.267)
 rod(a,yolk,[0,-.39,0],[0,-.69,0],.047)
}
function corner5(){
 const saved=seed;seed=82123
 // Shared reading stoop, a newspaper on one end.
 for(let [x,z] of [[-113,-127.6],[-153,-39.9],[17,105],[110,-37],[141,32],[-39,-141],[67,18],[-124,142]]){
 let p=cell(x,z);bench(p,x,z);stools5.push([x,z])
 action(x,z+.93,"坐下看街景",()=>{standPoint={x:state.x,z:state.z,outdoor:true};auto=false;seat=true;state.x=x-.29;state.z=z+.12;state.facing=0;tell("E 起身 · Y 看街坊近况")},1.31)
 flat(p,cream,x+.67,.604,z,.51,.027,.36).rotation.y=.16
 for(let i=0;i<4;i++)flat(p,ink,x+.69,.62,z+.054*i-.096,.34,.01,.015)
 }
 routine5(-111,-129.92,(t,w)=>t>=9&&t<21&&w!==1,p=>{
 for(let j=-1;j<=1;j++)basket5(p,j,.08,.08,0)
 sign(p,"一本换一本",0,.74,.06,1.44,.4,"#913d31")
 rod(p,wood,[0,.05,0],[0,.94,0],.07)
 })
 for(let i=0;i<4;i++)routine5(113,-33.8,(t,w)=>w!==1&&t>7&&t<22&&(state.season||0)===i,q=>{
 const c=[teal,rose,rust,blue][i]
 flat(q,oak,0,.46,0,1.97,.88,.87,'wood')
 for(let k=-1;k<=1;k++)if(i===1)planter(q,k*.59,.91,0,.54)
 else if(i===3){cyl(q,cream,k*.54,1.03,0,.34,.27);cyl(q,c,k*.54,1.17,0,.36,.06)}
 else mesh(q,tuft,i?orangeTone:leaf,k*.54,1.08,0,.57,.41,.54)
 sign(q,['冰西瓜','春苗','南瓜','热豆浆'][i],0,.59,.454,1.27,.455)
 })
 // Raised glass shelter at the back of the bus stop.
 for(let [x,z] of [[123,37],[23,37]]){
 let p=cell(x,z)
 for(let k of [-1,1])flat(p,ink,x+k*1.88,1.38,z-1.21,.112,2.8,.117,'steel')
 box(p,teal,x,2.86,z-.78,4.45,.23,1.56,.098)
 flat(p,linen,x,2.71,z-.08,4.43,.075,.068)
 flat(p,blue,x,1.32,z-1.19,3.79,.11,.1)
 sign(p,"B2   河湾环行",x,2.03,z-1.17,2.33,.55)
 }
 // Tall enamel clock at the west end of the drying walk.
 let t=group(cell(-15,-151),-15,0,-151)
 for(let s of [-1,1])flat(t,teal,.65*s,3.5,0,.19,7,.3)
 box(t,cream,0,6.64,0,2.12,2.52,.74,.19)
 for(let k=0;k<12;k++)flat(t,rust,.68*sin(k*P/6),6.6+.68*cos(k*P/6),.397,.066,.137,.056).rotation.z=-k*P/6
 rod(t,ink,[0,6.6,.42],[-.31,6.93,.42],.089);rod(t,ink,[0,6.6,.42],[.54,6.69,.42],.072)
 cyl(t,teal,0,8.21,0,3.32,.91,.16,"steel",4).rotation.y=.786
 for(let j=-1;j<2;j++)lantern5(t,j*.47,5.36,.15,j?red:yolk)
 // The market is strung between mobile carts. Narrow walking corridor to the south.
 for(let x=102;x<165;x+=9){
 let p=cell(x,-33)
 for(let k=0;k<7;k++){
 rod(p,ink,[x+(k-3)*1.15,4.05+(k-3)**2*.058,-32.84],[x+(k-2)*1.15,4.05+(k-2)**2*.058,-32.84],.044)
 let u=k-3
 lantern5(p,x+u*1.15,3.54+u*u*.058,-32.84,[rust,yolk,teal][k%3])
 }
 routine5(x,-31.93,(t,w)=>t>16&&t<23.5&&w!==1,q=>{
 for(let k=-1;k<=1;k++)basket5(q,k,.08,0,1+(x+k)%3)
 for(let i of [-1,1]){cyl(q,ink,i*1.28,1.25,-.27,.071,2.5);lamp(q,i*1.28,2.14,-.1,.33)}
 canopy(q,0,2.61,-.42,3.06,x%2?teal:red)
 })
 }
 // Reading rail, personal storage, seasonal displays.
 for(let [j,[x,z,, ,type,start,end]] of pockets.entries()){
 routine5(x,z-1.14,(t,w)=>t>=start&&t<end&&w!==1,q=>{
 let a=group(q,j%2?-1.28:1.28,0,0,.17)
 if([4,1,5,14,18].includes(j))basket5(a,0,.02,0,0)
 else if([3,10,17,20,13,21,8].includes(j)){
 cyl(a,wood,0,.34,0,.23,.66)
 cyl(a,cream,0,.664,0,.77,.085)
 cyl(a,teal,0,.812,0,.216,.22,1.12,'glaze')
 ring(a,teal,.12,.81,0,.074,.021)
 }else if([12,6,16,22,15].includes(j))basket5(a,0,0,0,j%3+1)
 else{flat(a,streetColors[j],0,.26,0,.61,.49,.48);flat(a,milk,0,.26,.25,.19,.48,.015)}
 })
 routine5(x,z-1,(t,w)=>w===1||w===2,q=>{
 let u=j%2?-1.34:1.34;cyl(q,bark,u,1.04,0,.048,2.08)
 cyl(q,j%2?teal:rose,u,2.09,0,1.77,.39,.074,'felt',12)
 })
 }
 for(let i=0;i<7;i++){
 let p=group(outside),c=[0x497a70,0xf1af52,0x8eb2bb,0x913e2a,cream][i%5]
 box(p,c,0,.61,0,3.32,.88,1.62,.32)
 box(p,ink,-.18,1.14,0,2.27,.88,1.52,.27,'glass')
 box(p,c,-.18,1.62,0,2.27,.18,1.52,.078)
 if(i%3===0){box(p,cream,-.65,1.46,0,2.09,1.74,1.67,.15);flat(p,teal,-.62,1.25,.84,2.09,.21,.03)}
 for(let s of [-1,1]){
 flat(p,c,.03,1.29,.742*s,.12,.58,.096)
 box(p,milk,1.62,.76,.48*s,.122,.181,.32,.06)
 box(p,red,-1.62,.76,.48*s,.122,.181,.32,.06)
 for(let k of [-1,1]){
 let m=group(p,k*1.12,.36,s*.77);m.rotation.x=1.571
 cyl(m,ink,0,0,0,.668,.23)
 cyl(m,cream,0,s*.127,0,.369,.052)
 }}
 kiln(p);shade(p,0,0,4.11,2.33,.052);cars5.push(p)
 }
 for(let i=0;i<13;i++){
 let q=group(outside)
 for(let j of [-1,1])mesh(q,blade,j===1?yolk:cream,j*.072,0,0,.189,.084,.156).rotation.z=j*.41
 flocks5.push(q)
 }
 seed=saved
}
function stage5(){
 let t=state.time,w=state.weather,loc=aboard||state
 for(let a of changing5)a.o.visible=!state.inRoom&&!state.layer&&hypot(a.x-loc.x,a.z-loc.z)<62&&a.test(t,w)
 for(let [i,p] of cars5.entries()){
 let s=i%2?1:-1,u=(elapsed*(i===6?4.3:5.3)+i*56)%406-203
 // Quay and northern road are separated from tram and bus service.
 let x=s*u,z=(i<4?-82:140)+s*2.04+sinuous(x,i<4?-82:140)
 p.visible=!state.inRoom&&!state.inPark&&!state.inAqua&&!state.layer&&abs(x)<194.2&&(i%3===0||(t>6&&t<22))&&hypot(x-loc.x,z-loc.z)<94&&hypot(x-state.x,z-state.z)>2.23
 if(p.visible){at(p,x,terrain(x,z)+.046,z);p.rotation.y=s===1?0:P}
 }
 for(let [i,q] of flocks5.entries()){
 let [x,z]=pockets[(i*7)%23],u=elapsed*1.55+i
 q.visible=w!==1&&t>6&&t<18&&state.season!==3&&hypot(loc.x-x,loc.z-z)<34
 if(q.visible){at(q,x+sin(u)*2,terrain(x,z)+1.18+.26*sin(u*2),z+cos(u*.73));q.rotation.y=u;q.rotation.x=sin(u*12)}
 }
}
