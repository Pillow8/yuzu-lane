// Active tenancies. Prices and opening hours live in the same record as the stock.
const tenants = [
  [
    40,
    "pages",
    "半页旧书屋",
    9,
    8,
    9,
    21,
    wood,
    "旧画报",
    7,
    "书页间藏着邻里手刻的藏书印，午后翻一页旧画报，连时光都跟着慢下来。",
  ],
  [
    44,
    "grocer",
    "北苑生鲜超市",
    12,
    10,
    6,
    22,
    green,
    "柚子",
    3,
    "挑出最饱满的鲜柚子摆上木架，磕伤的小果则留给陆岚熬一锅甜香果酱。",
  ],
  [
    15,
    "roast",
    "南风咖啡",
    8,
    8,
    7,
    20,
    teal,
    "南风咖啡",
    12,
    "后窗望着二楼的暖黄灯光，傍晚便只轻轻摇起手磨豆机，怕惊扰了晚风。",
  ],
  [
    115,
    "blooms",
    "花舍",
    9,
    8,
    9,
    18,
    rose,
    "桂花",
    5,
    "洗净的旧玻璃罐插上一枝刚摘的桂花，比精致花瓶还多几分温柔的烟火气。",
  ],
  [
    19,
    "noodle",
    "两分面铺",
    8,
    7.5,
    5,
    15,
    rust,
    "汤面",
    8,
    "早市收摊前总会多温一锅高汤，专门留给清晨下夜班路过的街坊。",
  ],
];
tenants.push([9,'barber','小雪理发',8,7,8,20,rose,'木梳',4,'转椅下有一道磨白的时光圆痕，听着剪刀轻响，换个清爽心情。'],
 [29,'wash','昼夜洗衣',8,7,0,24,teal,'皂片',2,'温热的滚筒替归家的人烘散雨气，门边总留着一只浅蓝色的备用衣篮。'])
const retail = new Map(
  tenants.map(([i, id, name, w, d, open, end, accent, goods, cost, text]) => [
    i,
    { id, name, w, d, open, end, accent, goods, cost, text, type: "shop" },
  ]),
);
const socialProps = [];
function counter(p, x, z, w, c, solid) {
  box(p, c, x, 0.58, z, w, 1.12, 0.92, 0.08, "wood");
  solid(x, z, w, 0.96);
  box(p, linen, x, 1.16, z, w + 0.14, 0.14, 1, 0.055);
  box(p, ink, x - 0.53, 1.42, z, 0.69, 0.44, 0.26, 0.084);
  flat(p, mint, x - 0.53, 1.44, z + 0.137, 0.53, 0.26, 0.025);
  for (let j of [-1, 1])
    cyl(p, cream, x + 0.36 + j * 0.14, 1.37, z, 0.21, 0.34, 0.94);
}
function cafeTable(p, x, z, c, solid) {
  cyl(p, bark, x, 0.49, z, 0.15, 0.91);
  cyl(p, cream, x, 0.94, z, 1.16, 0.095);
  solid(x, z, 1.18, 1.18);
  for (let s of [-1, 1]) {
    let u = x + s * 0.96;
    box(p, c, u, 0.47, z, 0.64, 0.15, 0.64, 0.062);
    for (let t of [-1, 1]) cyl(p, wood, u, 0.26, z + 0.22 * t, 0.09, 0.47);
    box(p, c, u + s * 0.28, 0.73, z, 0.11, 0.67, 0.64);
    cyl(p, c, x + s * 0.25, 1.12, z, 0.24, 0.24);
    solid(u, z, 0.64, 0.65);
  }
}
function tenantRoom(p, s, w, d, solid, shelf) {
  let { id, accent: c } = s;
  let x = id === "grocer" ? 3 : id === "pages" ? -1.5 : 0,
    z = -d + 1.96;
  counter(p, x, z, 3.32, c, solid);
  sign(p, s.name, x, 0.78, z + 0.5, 2.25, 0.48);
  if(id==='barber'||id==='wash'){
 const dry=id==='barber'
 for(let j of [-1,1]){
 let a=group(p,j*3.26,.075,.02,-j*P/2)
 for(let k of [-1,1]){
 let u=k*1.24
 if(dry){
  box(a,wood,u,1.93,-.44,1.55,1.86,.15,.06,'wood')
  box(a,sea,u,1.93,-.32,1.38,1.67,.09,.041,'glass')
  flat(a,oak,u,1.08,-.11,1.76,.12,.71)
  for(let n=0;n<3;n++)cyl(a,[rose,teal,milk][n],u-.54+n*.26,1.28,.07,.19,.29,.78)
  cyl(a,ink,u,.14,1.24,.82,.22);cyl(a,wood,u,.41,1.24,.21,.52)
  box(a,c,u,.62,1.24,.94,.28,.92,.126,'felt')
  box(a,c,u,.99,1.61,.94,.86,.31,.131,'felt')
  for(let t of [-1,1])box(a,bark,u+t*.47,.81,1.23,.14,.27,.86,.057)
  solid(j*2.02,k*1.24,1.22,1.1)
 }else{
 for(let t of [0,1]){
  let y=.68+1.34*t
  box(a,milk,u,y,0,1.7,1.32,1.11,.114)
  box(a,teal,u+.4,y+.48,.57,.59,.17,.06)
  ball(a,ink,u,y-.07,.58,.9,.9,.17,'glass');ring(a,sea,u,y-.07,.62,.45,.074)
  for(let v of [-1,1])ball(a,v>0?rose:blue,u+.12*v,y-.2,.669,.38,.24,.06)
 }
 }
 solid(3.25*j,k*1.24,1.23,1.74)
 }
 if(!dry){
 box(a,oak,0,.57,1.29,2.28,1.08,1.04,.11,'wood')
 solid(j*1.96,0,1.18,2.34)
 for(let i=0;i<4;i++)box(a,i%2?mint:milk,.43,1.19+i*.15,1.32,.92,.15,.76,.07,'felt')
 basket(a,-.51,1.11,1.31,teal)
 }
 }
 }else if (id === "pages") {
 sign(p,'续租商议中',-1.87,1.57,z+.39,1.12,.49)
 sign(p,'夜读改期',-3.42,2.4,-d+.37,1.06,.6)
    for (let i = 0; i < 3; i++) {
      shelf(w - 1, -d + 0.69 + i * 2.5, true);
      shelfRow(p, -w + 1, -0.66 + i * 1.75, solid);
    }
    basket(p, -2, 0.15, 1, c, 1);
    flat(p, 0xb87749, 0.92, 0.103, 1.6, 2.77, 0.024, 2.1, "felt");
    box(p, teal, 1.82, 0.53, 1.62, 1.57, 0.83, 0.89, 0.184);
    box(p, teal, 1.82, 1.07, 1.24, 1.57, 0.9, 0.3, 0.126);
    solid(1.82, 1.63, 1.6, 1.1);
  } else if (id === "grocer") {
    for (let i = 0; i < 4; i++) shelf(-4.93 + 1.88 * i, -d + 0.49, false);
    for (let i of [-4.55, -2.1, 2.07, 4.56]) {
      box(p, wood, i, 0.51, 1, 1.49, 0.81, 4.44, 0.09);
      for (let j = 0; j < 5; j++)
        basket(p, i, 0.91, -0.61 + 0.81 * j, [red, yolk, mint, rose, leaf][j]);
      solid(i, 1, 1.49, 4.44);
    }
    for (let i of [-4, -2])
      (box(p, sea, i, 1.43, -d + 1.8, 1.81, 2.7, 0.86, 0.13, "glass"),
        solid(i, -d + 1.8, 1.81, 0.86));
  } else if (id === "blooms") {
    for (let t of [-1, 1])
      for (let j = 0; j < 3; j++) {
        let u = t * (w - 0.97),
          v = -2.1 + 1.89 * j;
        cyl(p, wood, u, 0.39, v, 1.5, 0.69);
        solid(u, v, 1.6, 1.6);
        for (let k = 0; k < 3; k++)
          planter(
            p,
            u + 0.46 * sin(k * 2.1),
            0.735,
            v + 0.46 * cos(k * 2.1),
            0.69,
            [oak, teal, rose][k],
          );
      }
    for (let i = -2; i <= 2; i++) lamp(p, i * 1.46, 2.89, 0.6, 0.32);
    basket(p, -1.85, 0.08, 2.52, leaf);
  } else if (id === "roast") {
    for (let i of [-1, 1]) cafeTable(p, i * 2.02, 0.33, c, solid);
    cafeTable(p, -1.81, 2.65, orangeTone, solid);
    for (let s of [-1, 1]) {
      box(p, bark, s * 2.86, 1, -3.12, 1.61, 1.83, 0.91, 0.13);
      solid(s * 2.86, -3.12, 1.61, 0.91);
      for (let j of [-1, 1])
        cyl(p, oak, s * 2.86 + j * 0.35, 2.26, -3.12, 0.53, 0.77, 1.15);
    }
    ring(p, cream, 2.78, 2.2, 1.12, 0.71, 0.045, true);
    for (let i of [-1, 1])
      rod(
        p,
        wood,
        [2.78 + i * 0.69, 2.2, 1.12],
        [2.78 + i * 0.69, 3.18, 1.12],
        0.04,
      );
  } else {
    box(p, oak, -2.19, 0.92, 0.29, 0.68, 1.74, 4.36, 0.08, "wood");
    solid(-2.19, 0.29, 0.68, 4.36);
    for (let j = -1; j <= 1; j++) {
      let v = 0.36 + 1.43 * j;
      cyl(p, rust, -1.31, 0.44, v, 0.61, 0.81);
      solid(-1.31, v, 0.59, 0.59);
      cyl(p, milk, -2.19, 2, v, 0.37, 0.29, 1.53);
      cyl(p, 0xd37b29, -2.19, 2.15, v, 0.49, 0.02);
      for (let s of [-1, 1])
        rod(p, wood, [-2.2, 0.01 + 2, v], [-2 + 0.066 * s, 2.62, v], 0.031);
    }
    cafeTable(p, 1.98, 1.86, c, solid);
    for (let i = 0; i < 4; i++)
      flat(
        p,
        i % 2 ? cream : c,
        1.09 + i * 0.54,
        2.73,
        -0.91,
        0.51,
        0.84,
        0.07,
        "felt",
      );
  }
  return [x, z - 0.97];
}
const orangeTone = 0xcb7537;
function staff(o, s, k, x, z) {
  let host = citizen(o, (k + 3) % 10),
    client = citizen(o, (k + 1) % 10);
  at(host, x, 0.09, z);
  at(client, x + 0.74, 0.09, z + 1.96);
  client.rotation.y = P;
  socialProps.push({ k, s, host, client });
}
function serving(k, s) {
  let { item } = state;
  let open = state.time >= (s.open ?? 0) && state.time < (s.end ?? 24);
  let options = [];
  if(open&&['barber','wash'].includes(s.id)){
 const wash=s.id==='wash',bill=wash?3:8
 options.push([(wash?'洗晒外衣 · 半小时':'换领巾 · 一刻钟')+' · '+bill+' C',()=>{
 if(state.wallet[state.id]<bill)return tell('零钱不够了。')
 state.wallet[state.id]-=bill
 tickClock(wash?.5:.25)
 if(wash){state.washDay=state.day;state.hearts[state.id].rest=.1;mark('香皂袋')}
 else state.ribbon=!state.ribbon
 tell(wash?'洗好了，衣袋里还留着一枚香皂袋。':'今天换个样子。');fx('shop')
 }])
 }
  if (s.goods && open) {
    options.push(
      [
        "跟店主聊聊",
        () => {
          state.memories[(k + 3) % 10].visits++;
          pose("talk");
          tell(s.text, 7);
        },
      ],
      [
        "浏览当日货架",
        () =>
          market(
            s.name,
            s.open,
            s.end,
            [s.goods, s.cost],
            ...({
              grocer: [
                ["花种", 2],
                ["豆乳面包", 5],
              ],
              pages: [["黑胶唱片", 24]],
              blooms: [["花种", 2]],
              noodle: [["葱油饼", 4]],
              roast: [["豆乳面包", 5]],
            }[s.id] || [["柚子", 3]]),
          ),
      ],
    );
  }
  if (["pages", "print", "shop"].includes(s.id))
    options.push([
      "问问街坊近况",
      () => neighbourPlot({ pages: 0, print: 1, shop: 2 }[s.id]),
    ]);
  if (["pages", "roast", "noodle"].includes(s.id))
    options.push([
      "坐下来歇一会儿",
      () => {
        sitDown(k);
      },
    ]);
  return options;
}
function keepsakes(p, id, w, d) {
  const scenes = {
    north: 1,
    east: 1,
    studio: 2,
    west: 1,
    villa: 3,
    commons: 4,
    court: 2,
    strand: 4,
    SG: 4,
    CN: 4,
    US: 3,
    JP: 1,
  };
  let style = scenes[id];
  if (!style||occupiers5[homes.findIndex((a,i)=>suites[i]?.id===id)]>=0) return;
  let o = group(p, w - 0.19, 1.98, -0.32, -P / 2);
  for (let i = 0; i < style; i++) {
    let q = group(o, (i - (style - 1) / 2) * 0.71, (i % 2) * 0.12, 0);
    flat(q, wood, 0, 0, 0, 0.66, 0.83, 0.09);
    flat(q, linen, 0, 0, 0.06, 0.58, 0.74, 0.05);
    flat(q, [teal, blue, red, leaf][i], 0, -0.11, 0.097, 0.48, 0.39, 0.018);
    ball(q, yolk, 0.1, 0.16, 0.103, 0.18, 0.18, 0.023);
  }
  if (style === 1) {
    drying(group(p, -w + 0.28, 0, 0, P / 2), 0, 2.78, 0, 2);
  }
}
