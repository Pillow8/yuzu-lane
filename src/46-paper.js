// Stable address-derived marks, independent of visit / tile load order.
function stamp5(a,b=0){let n=sin(a*78.233+b*13.761)*43758.5453;return n-Math.floor(n)}
const hours5={value:9.5}
function bough5(p,x,z,h,palm=false){
 const r=stamp5(x,z),kind=palm?5:Math.floor(r*5),tree=group(p,x,.06,z,r*6)
 const rich=[0x509052,0x377866,0x98ad49,0x698340,0x7c9c5c,0x328b70][kind]
 const light=[0x9eb945,0x72a357,0xe9c74d,0xc89949,0xe29e89,0x76ba6a][kind]
 const span=[1,1.28,.76,1,.95,1][kind]
 tree.scale.setScalar(h/5)
 // Soil collar, splayed roots, a crooked leader
 cyl(tree,0xb98d62,0,.008,0,1.37,.045,1.05,'wood',10)
 for(let j=0;j<6;j++){
 let a=group(tree,0,0,0,j*2.37);rod(a,bark,[0,.39,0],[.61,.025,0],.184,.27,'wood')
 mesh(a,blade,j%2?light:leaf,.57,.13,.19,.4,.06,.16,'canopy').rotation.z=.48
 }
 rod(tree,0x705245,[0,0,0],[.16,1.26,.04],kind===1?.54:.39,.79,'wood')
 rod(tree,0x896346,[.16,1.23,.04],[-.07,palm?4.24:3.29,.18],.32,.61,'wood')
 for(let j=0;j<(palm?11:9);j++){
 let a=group(tree,0,0,0,j*2.398),s=stamp5(x+j,z+.3)
 if(palm){
 let q=group(a,0,4.12,.08);q.rotation.z=.12+(.44*s)-.34*(j%3)
 for(let l=0;l<4;l++){
 let t=l*.52;mesh(q,blade,l<2?rich:light,t+.19,.54*t-.33*t*t,0,.88,.13,.68-l*.087,'canopy').rotation.z=.39-.67*t
 }continue
 }
 let u=1.21*span*(1-j*.063)*(.74+.44*s),v=2.42+j*.183+s*.41+ (kind===2?.23:0)
 rod(a,wood,[.03,1.26+j*.104,0],[u*.54,v-.64,0],.18,.65,'wood',)
 rod(a,bark,[u*.54,v-.64,0],[u,v,0],.13,.46,'wood')
 if(kind===1&&j<5)rod(a,bark,[u,v,0],[u*.89,.25+s,0],.043,.4)
 let size=(1.49-.035*j)*span
 mesh(a,tuft,color(rich,.76+j*.047),u,v,0,size,size*(kind===2?1.23:.75),size,'canopy')
 for(let m=0;m<4;m++){
 let an=m*2.4,y=v+size*(.17+.18*sin(m*4+j)),xx=u+size*.31*cos(an),zz=size*.32*sin(an)
 mesh(a,seedGeo,color(m%4===1?light:rich,.86+s*.42),xx,y,zz,size*.6,size*.38,size*.54,'canopy')
 for(let k of [1])mesh(a,blade,color(light,.96+.25*s),xx+.15*k,y+size*.16,zz,.49,.079,.252,'canopy').rotation.set(.19,an,.27*k)
 }
 if(kind===0)for(let k of [-1,1])mesh(a,seedGeo,yolk,u+size*.44,v-.18,k*.17,.245,.24,.25)
 }
}
function facade5(b){
 let {o,w,h,n,d,num,id,glass,plant}=b
 if(b.k==='deck'||b.k==='site')return
 let f=d/2,r=stamp5(num),c=[0x23605e,0x7c3c37,0x385879,0xb6653c,0x5b7259][Math.floor(r*5)]
 let t=group(o,0,0,f)
 // Water line, rusticated base and vertical shadow breaks
 for(let s of [-1,1]){
 let x=s*(w/2-.24)
 flat(t,c,x,h*.5,.12,.24,h,.21)
 flat(t,cream,x-s*.16,h*.5,.14,.075,h,.13)
 if(!glass&&n>1)for(let j=0;j<n;j++)flat(t,linen,x,j*3.23+.78,.195,.35,.23,.24)
 flat(o,plant?ink:color(c,.82),s*w*.5,.29,0,.164,.55,d)
 }
 flat(o,c,0,.28,-f,w,.42,.18)
 if(!glass&&!plant){
 let side=r>.5?1:-1
 flat(t,c,0,h-.31,.18,w+.29,.133,.56)
 if(!['US','DE','NL','UK','JP','villa'].includes(id)){
 let q=group(o,side*w*.24,h+.29,-d*.21)
 if(num%3){
 for(let s of [-1,1])for(let k of [-1,1])flat(q,bark,s*1.45,.8,k*.98,.117,1.6,.12)
 for(let k=-3;k<=3;k++)flat(q,k%2?wood:c,k*.5,1.66,0,.27,.125,2.48)
 for(let j=-1;j<=1;j++)mesh(q,tuft,leaf,j,.41,0,1.25,.89,1.49,'canopy')
 }else{
 for(let k=-1;k<=1;k++)flat(q,c,k*.94,.44,0,.88,.92,1.42)
 flat(q,cream,0,1,0,3.24,.165,1.83).rotation.x=.17
 }
 }
 }else if(glass){
 for(let j=1;j<n;j+=3)flat(t,c,0,j*3.23+.13,.35,w+.17,.17,1.05)
 for(let s of [-1,1])flat(o,0x416267,s*w*.41,h+.74,0,.7,1.76,d*.91)
 }else{
 for(let x=-w*.42;x<w*.45;x+=4.7){flat(t,c,x,2.34,.16,.26,4.71,.33);flat(t,linen,x,.45,.32,.34,.85,.26)}
 }
}
function pinwheel5(p,x,y,z,c){
 let o=group(p,x,y,z)
 for(let i=0;i<5;i++){
 let a=group(o);a.rotation.z=i*TAU/5
 mesh(a,seedGeo,c,.055,0,0,.113,.078,.069)
 }
 mesh(o,seedGeo,yolk,0,0,.046,.073,.073,.05)
}
function frontage5(b){
 let {trim,w,d,num,id,title,glass,plant}=b
 if(b.k==='deck')return
 let p=group(trim,0,.07,d/2),s=stamp5(num)>.5?1:-1,x=s*min(w*.396,3.78)
 if(num===16)x=-3.86
 const c=[0x215953,0xb34d3c,0x385676,0xe29b4c][num%4]
 let q=group(p,x,0,.51)
 if(num%3!==0||num===16){
 flat(q,wood,0,.18,0,1.18,.33,.53,'wood')
 for(let j of [-1,1])flat(q,cream,0,.19,j*.276,1.23,.08,.054)
 for(let j=0;j<7;j++){
 let v=stamp5(j,num)
 mesh(q,blade,j%2?leaf:green,(j-3)*.17,.54,.055,.67,.24,.25,'canopy').rotation.z=1.1+j*.19
 pinwheel5(q,(j-3)*.16,.56+v*.24,.185,j%2?cream:rose)
 }
 }else{
 for(let j=0;j<(plant?3:2);j++){
 let m=group(q,j*.07,.26+j*.47,0,j*.15)
 flat(m,j%2?oak:0xbc8559,0,0,0,.79,.46,.67,'wood')
 flat(m,linen,-.12,0,.34,.09,.47,.025);flat(m,milk,.16,.08,.35,.29,.16,.024)
 }}
 if(title||num%4===0){
 let k=group(p,-x,2.62,.18,1.571)
 flat(k,ink,-.52,.41,0,1.21,.071,.071)
 for(let i of [-1,1])rod(k,bark,[-.66+.25*i,.39,0],[-.66+.25*i,.21,0],.03)
 box(k,c,-.67,-.12,0,.83,.78,.157,.095)
 for(let j of [-1,1]){
 cyl(k,yolk,-.67,.07,j*.11,.19,.081)
 ball(k,0xffbd48,-.67,-.131,j*.102,.403,.411,.085)
 mesh(k,blade,mint,-.54,.084,j*.14,.23,.078,.06).rotation.z=.46
 }}
 if(!glass){
 let m=group(p,w*.42,0,.3)
 for(let j=0;j<9;j++){
 let k=j*.313
 mesh(m,blade,j%3?green:leaf,.115*cos(j*3),.26+k,.016,.44,.219,.168,'canopy').rotation.z=.78*sin(j*4)
 }
 rod(m,green,[0,.04,0],[0,2.85,0],.039)
 }
 if(num===16||num===40||id==='bazaar'){
 let a=group(p,-1.01,1.41,.375)
 flat(a,bark,0,0,0,.52,.69,.11,'wood')
 for(let k of [-1,1]){
 let t=group(a,.063*k,.112*k,.069+k*.004);t.rotation.z=k*.112
 flat(t,k===1?milk:linen,0,0,0,.32,.39,.016)
 for(let j=0;j<4;j++)flat(t,j?ink:red,0,.096-.049*j,.017,.21-j*.021,.015,.01)
 }
 }
}

// Back-of-house edges are part of the streamed detail pass, like the front signs.
function backs5(b){
 let {trim,w,d,num,id,glass,plant}=b
 if(b.k==='deck'||b.k==='site')return
 let s=stamp5(num,25)>.5?1:-1
 let a=group(trim,s*w*.24,.085,-d*.5-.075,P)
 let c=mood5[num%13]
 flat(a,c,-1.37,1.48,0,.104,2.96,.135)
 if(plant||glass||num%4===1){
 flat(a,glass?ink:wood,0,.28,.26,2.19,.54,.61,'wood')
 for(let j of [-1,1]){
 flat(a,glass?teal:oak,j*.49,.39,.58,.88,.22,.046)
 flat(a,cream,j*.49,.39,.607,.33,.11,.016)
 }
 for(let j=0;j<4;j++)mesh(a,tuft,leaf,(j-1.5)*.53,.76,.23,.71,.56+.21*sin(j),.62,'canopy')
 }else if(['villa','UK','US','DE','NL'].includes(id)||num%4===2){
 for(let j of [-1,1])cyl(a,wood,j*.97,1.39,.18,.087,2.76)
 for(let j=0;j<5;j++){
 flat(a,oak,0,.57+j*.46,.15,2,.067,.065)
 for(let k=0;k<4;k++){
 mesh(a,blade,k%2?green:leaf,.56*k-.85,.57+j*.46+.17*sin(k+j),.23,.53,.29,.204,'canopy').rotation.z=cos(j+k)
 if((k+j)%3===0)pinwheel5(a,.56*k-.85,.55+j*.46,.32,rose)
 }}
 }else if(num%4===3){
 drying(a,0,2.54,.24,2.61)
 for(let j of [-1,1])rod(a,wood,[j*1.42,.1,.26],[j*1.42,2.68,.26],.069)
 }else{
 box(a,teal,0,1.56,.064,1.59,1.04,.166,.067)
 for(let k=-1;k<=1;k++){
 let page=group(a,k*.447,1.55,.157)
 page.rotation.z=sin(k+num)*.12
 flat(page,k?cream:yolk,0,0,0,.377,.654,.041)
 for(let j=0;j<5;j++)flat(page,j?bark:red,0,.216-j*.091,.025,.232,j?.022:.061,.013)
 }
 }
}
function commons5(){
 // A yard for cable drums and pallets, a hopscotch court, and the planted rim of the settlement.
 for(let [x,z] of [[-187,26],[-182,155],[-168,151],[-179,48],[-127,-98],[-186,35]]){
 let p=group(cell(x,z),x,.088,z,.17)
 for(let n=0;n<4;n++){
 for(let j=-2;j<=2;j++)flat(p,n%2?oak:wood,j*.254,.146+n*.153,.86,.22,.08,1.35,'wood')
 for(let j of [-1,1])flat(p,bark,0,.071+n*.153,.86+j*.43,1.26,.077,.114)
 }
 for(let k of [0,1]){
 let q=group(p,1.37+k*.54,0,.53-1.24*k)
 for(let y of [.093,1.13])cyl(q,oak,0,y,0,1.22,.13)
 cyl(q,ink,0,.61,0,.926,1)
 for(let j=0;j<9;j++)ring(q,k?0x575552:rust,0,.22+.099*j,0,.46,.047,true)
 }
 block(x+1,z,3.93,2.54)
 }
 for(let [x,z] of [[-64,-145],[51,-118],[-144,145],[16,57],[6,-60],[115,119]]){
 let p=group(cell(x,z),x,.079,z,.15)
 for(let i=0;i<7;i++)for(let j of (i===2||i===5?[-.39,.39]:[0])){
 let a=group(p,j,0,.79*i)
 for(let t of [-1,1]){
 flat(a,cream,t*.36,0,0,.047,.014,.76)
 flat(a,cream,0,0,t*.36,.76,.014,.042)
 }
 ring(a,i%2?teal:rose,0,.012,0,.153,.024,true)
 }
 for(let i of [-1,1])planter(p,i*1.27,0,.3,.85)
 }
 for(let [x,z] of [[-60,-149],[17,62],[-29,57],[172,-181],[116,-135],[166,12],[49,115],[-174,-151],[146,-81]]){
 if(abs(z+82)<5)continue
 let a=group(cell(x,z),x,.08,z,.19)
 for(let j=-1;j<=1;j++){
 let q=group(a,2.2*j,0,.36*sin(j),j*.3)
 box(q,wood,0,.21,0,2.14,.38,1.39,.145,'wood')
 flat(q,bark,0,.43,0,2.03,.077,1.21)
 for(let l=-2;l<=2;l++){
 mesh(q,tuft,l%2?green:leaf,l*.391,.55,.19,.63,.54,.69,'canopy')
 pinwheel5(q,l*.37,.82,.34,j?yolk:rose)
 }
 }
 bough5(a,0,-.21,5.8)
 block(x,z,5.94,1.67)
 }
 for(let i=0;i<17;i++){
 let x=163+1.65*i,z=-184+2.21*sin(i*.57)
 if(i%4===1)bough5(cell(x,z),x,z,5+sin(i))
 else mesh(cell(x,z),tuft,leaf,x,.37,z,2.84,1.34,2.26,'canopy')
 }
}
