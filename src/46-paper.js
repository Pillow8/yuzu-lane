// Stable address-derived marks, independent of visit / tile load order.
function stamp5(a,b=0){let n=sin(a*78.233+b*13.761)*43758.5453;return n-Math.floor(n)}
const hours5={value:9.5}
function bough5(p, x, z, h, palm = false) {
  const r = stamp5(x, z),
    kind = palm ? 5 : Math.floor(r * 5),
    tree = group(p, x, 0.04, z, r * TAU);
  // 动森绘本五色树种：翠柚树 / 榕荫绿树 / 金秋杏树 / 橄榄阔叶 / 樱粉花树 / 椰林棕榈
  const baseCol = [0x3d824b, 0x2c6f59, 0x869e3d, 0x4f783d, 0x678f52, 0x2f8769][kind];
  const midCol = [0x58a156, 0x438a68, 0xb1be48, 0x709948, 0x88b366, 0x4aa374][kind];
  const topCol = [0x92c451, 0x72b563, 0xe8c954, 0xa8be55, 0xf2b5ba, 0x7bc268][kind];
  const span = [1.02, 1.24, 0.82, 1.0, 0.98, 1.0][kind];
  tree.scale.setScalar(h / 5);

  // 柔和苔藓土丘底座（告别生硬蜘蛛腿树根！）
  sculpt(tree, 0x8c7054, 0, 0.05, 0, 1.26, 0.22, 1.24, "pad", 12);
  sculpt(tree, 0x628e48, 0, 0.09, 0, 0.98, 0.16, 0.96, "pad", 12);

  if (palm) {
    // 优雅弯曲椰树主干 + 9 片弧形舒展棕榈叶 + 3 颗圆润椰子
    taper(
      tree,
      0x8c684b,
      [
        [0, 0.02, 0, 0.3],
        [0.08, 1.15, 0.04, 0.21],
        [-0.06, 2.55, 0.14, 0.17],
        [0.05, 4.15, 0.08, 0.13],
      ],
      10,
      14,
      "wood",
    );
    for (let k = 0; k < 3; k++) {
      const ca = k * (TAU / 3) + 0.4;
      sculpt(tree, 0x6e472d, 0.05 + cos(ca) * 0.22, 3.92, 0.08 + sin(ca) * 0.22, 0.28, 0.3, 0.26, "cheek", 10);
    }
    for (let j = 0; j < 9; j++) {
      const a = group(tree, 0.05, 4.12, 0.08, (j * TAU) / 9 + r);
      const droop = 0.18 + 0.16 * (j % 2);
      for (let l = 0; l < 4; l++) {
        const t = l * 0.48;
        const frond = mesh(
          a,
          blade,
          l < 2 ? midCol : topCol,
          t + 0.26,
          0.42 * t - 0.34 * t * t + droop * 0.3,
          0,
          0.86,
          0.14,
          0.66 - l * 0.09,
          "canopy",
        );
        frond.rotation.z = 0.35 - 0.62 * t;
      }
    }
    return;
  }

  // 一体化根部舒展弧形树干（taper 连续变径曲线，告别硬折棍子！）
  const leanX = (r - 0.5) * 0.36;
  const trunkR = kind === 1 ? 0.38 : 0.3;
  taper(
    tree,
    0x7c5840,
    [
      [0, 0.02, 0, trunkR * 1.38],
      [leanX * 0.35, 0.68, 0.03, trunkR * 0.88],
      [leanX * 0.78, 1.75, 0.06, trunkR * 0.72],
      [leanX * 0.42, 2.88, -0.02, trunkR * 0.54],
    ],
    10,
    12,
    "wood",
  );

  // 3 根自然向上托举树冠的圆润分枝
  for (let b = 0; b < 3; b++) {
    const ba = (b * TAU) / 3 + r * 3;
    const bx = leanX * 0.55 + cos(ba) * 0.78 * span;
    const bz = sin(ba) * 0.78 * span;
    rod(tree, 0x78533c, [leanX * 0.6, 1.95, 0.03], [bx, 2.95 + (b % 2) * 0.22, bz], 0.2, 0.55, "wood");
    if (kind === 1) {
      // 榕树温柔垂须
      rod(tree, bark, [bx * 0.92, 2.65, bz * 0.92], [bx * 0.88, 0.35 + (b % 2) * 0.4, bz * 0.88], 0.042, 0.5, "wood");
    }
  }

  // 动森招牌三层膨润云朵树冠（底层托底深绿 + 中层 5 瓣饱满云团 + 顶层阳光云帽，零尖刺！）
  const cx = leanX * 0.42;
  const hMul = kind === 2 ? 1.18 : 0.86;
  // 1) 中心饱满主云团
  mesh(tree, tuft, midCol, cx, 3.38, 0, 2.45 * span, 2.15 * hMul, 2.45 * span, "canopy");
  // 2) 中下圈 5 团交错膨润云朵（底部略深营造体积感）
  for (let j = 0; j < 5; j++) {
    const ang = (j * TAU) / 5 + r * 2.1;
    const rad = (1.12 + 0.14 * sin(j * 3 + r * 7)) * span;
    const py = 2.92 + 0.24 * cos(j * 2.3);
    const sz = (1.58 + 0.16 * sin(j * 4)) * span;
    mesh(
      tree,
      tuft,
      j % 2 ? baseCol : midCol,
      cx + cos(ang) * rad,
      py,
      sin(ang) * rad,
      sz,
      sz * 0.76 * hMul,
      sz,
      "canopy",
    );
  }
  // 3) 上层 3 团向阳柔亮云朵 + 顶帽
  for (let j = 0; j < 3; j++) {
    const ang = (j * TAU) / 3 + r * 4.5 + 0.5;
    const rad = 0.68 * span;
    mesh(
      tree,
      tuft,
      topCol,
      cx + cos(ang) * rad,
      3.88 + 0.14 * j,
      sin(ang) * rad,
      1.48 * span,
      1.18 * hMul,
      1.48 * span,
      "canopy",
    );
  }
  mesh(tree, tuft, topCol, cx, 4.38 * (kind === 2 ? 1.08 : 1), 0, 1.52 * span, 1.08 * hMul, 1.52 * span, "canopy");

  // 4) 柚子树挂饱满圆润小柚子 / 花树点缀柔粉小花朵
  if (kind === 0) {
    for (let j = 0; j < 4; j++) {
      const ang = j * 1.58 + r * 5;
      sculpt(
        tree,
        yolk,
        cx + cos(ang) * 1.58 * span,
        3.05 + (j % 2) * 0.48,
        sin(ang) * 1.58 * span,
        0.29,
        0.27,
        0.29,
        "cheek",
        10,
      );
    }
  } else if (kind === 4) {
    for (let j = 0; j < 5; j++) {
      const ang = j * 1.26 + r * 3;
      ball(tree, 0xffe4ea, cx + cos(ang) * 1.5 * span, 3.25 + (j % 2) * 0.55, sin(ang) * 1.5 * span, 0.34, 0.24, 0.34);
    }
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
