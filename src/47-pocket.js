// One quiet appointment in each district. x,z is the point in front of the furniture.
const pockets = [
  [
    -158,
    30.9,
    "过磅台",
    "交班前要一起念出箱号，雨里写的粉笔字又淡了。",
    "scales",
    5,
    12,
  ],
  [
    -149,
    -46.7,
    "补伞台",
    "花床的水漏进了伞桶，先把晒架挪一步吧。",
    "mend",
    8,
    18,
  ],
  [
    -117,
    -125,
    "晒版架",
    "布样要背着风晒，老织机那间厂房正好挡风。",
    "art",
    12,
    19,
  ],
  [-43, -111, "放学角", "留下半边长凳给来接孩子的家长。", "chalk", 15, 18],
  [35, -115, "换书亭", "书里夹的旧车票，能换来一个故事。", "book", 10, 19],
  [
    138,
    -128,
    "午间唱片摊",
    "下楼只够听一首歌，回来还得去开会。",
    "music",
    12,
    14,
  ],
  [
    133,
    -41,
    "香料铺",
    "暮色落下来时，门前这半张木桌飘满八角、陈皮与隔壁摊的热茶香。",
    "spice",
    16,
    23,
  ],
  [143, 36, "夜班热茶", "门禁过了十点才放清洁推车进来。", "tea", 19, 24],
  [-130, 109, "修鞋凳", "码头的人把两双鞋交替穿，一双总在修。", "mend", 6, 13],
  [5, 108, "听雨台", "花园很安静，来调琴的师傅得坐两趟车。", "music", 14, 18],
  [
    127,
    105,
    "公用晾架",
    "晴天里整排白衬衫迎风轻晃，阳光把皂角香晒进了整条河岸。",
    "dry",
    8,
    16,
  ],
  [-149, 147, "晒网场", "一条条捻紧，下一场风来之前得补完。", "nets", 6, 15],
  [24, 148, "清晨菜摊", "先把带露水的菜留给早班下工的人。", "spice", 5, 11],
  [147, 148, "义诊候诊角", "坐一会儿，去诊所前先量量身高。", "chalk", 9, 16],
  [
    -25,
    -8.8,
    "弄口报栏",
    "早饭摊的蒸汽遮住了转角镜，擦一擦再骑车。",
    "mirror",
    5,
    10,
  ],
  [
    10,
    18.6,
    "车库交换日",
    "把多余的草皮换成小石子，再把旧烤炉给邻居。",
    "grill",
    14,
    19,
  ],
  [-9, 14, "巷口借伞", "回收的瓶子洗净，雨天拿来插一枝薄荷。", "pots", 7, 12],
  [
    14,
    -6.2,
    "街角饮水",
    "接孩子前先灌满水瓶。长椅下睡着一只猫。",
    "water",
    15,
    19,
  ],
  [-53, -7.7, "街边花园", "门口的两户人家轮流给这排花浇水。", "garden", 9, 15],
  [
    -30,
    64.9,
    "码头绳结",
    "岸墙检修暂停靠船，骑车的人改从街后经过。",
    "nets",
    7,
    17,
  ],
  [-34, -49, "雨棚棋局", "阵雨再大，楼下的棋也不会停。", "chess", 13, 20],
  [
    54,
    -45,
    "橙树小广场",
    "中午把椅子放回树影里，晚上再摆出来吃饭。",
    "orange",
    17,
    22,
  ],
  [
    -56,
    23,
    "共用工具箱",
    "孩子把旧雨靴当育苗杯，等明天来认领。",
    "grow",
    7,
    12,
  ],
];
const streetColors = [
  blue,
  teal,
  rust,
  mint,
  green,
  blue,
  red,
  teal,
  sea,
  cream,
  oak,
  blue,
  green,
  mint,
  red,
  teal,
  sea,
  green,
  rust,
  blue,
  yolk,
  rose,
  leaf,
];
function eventOpen(j) {
  let a = pockets[j];
  return state.time >= a[5] && state.time < a[6];
}
function streetNote(j) {
  let [x, z, name, text, kind, start, end] = pockets[j],
    active = eventOpen(j),
    done = state.visitedStalls[j] === state.day;
  panel(
    name,
    `<div class="meta-pills"><span class="pill warm">${start}:00 – ${end}:00</span><span class="pill mint">${state.rain ? "雨中街角" : active ? "此刻正热闹" : "暂歇片刻"}</span></div>` +
      '<div class="lead">' +
      (active ? text : "小木牌翻到了背面，街坊们约好了下次再聚。") +
      "</div>",
    [
      [
        active ? (done ? "再聊几句" : "一起搭把手") : "在手账上记下时间",
        () => {
          if (active && !done) {
            state.visitedStalls[j] = state.day;
            mark("街坊印记");
            pose("work", 3);
            tickClock(0.25);
            tell("留下一个街坊印记 · " + text, 6);
          } else tell(active ? text : "下次 " + start + " 点路过这里。", 5);
        },
      ],
      ...(j === 2 || j === 4 || j === 1
        ? [["街坊的来信", () => neighbourPlot(j === 2 ? 1 : j === 4 ? 0 : 2)]]
        : []),
    ],
  );
}
function nook(j) {
  let [x, z, name, text, k] = pockets[j],
    c = streetColors[j],
    p = group(cell(x, z), x, 0.065, z - 1.44);
  action(x, z, name, () => streetNote(j), 1.52);
  block(x, z - 1.44, 2.31, 0.85);
  shade(p, 0, 0, 4.08, 2.35, 0.016);
  let deck = ["garden", "grow", "orange", "water", "chess", "grill"].includes(
    k,
  );
  flat(
    p,
    deck ? 0xc79767 : 0xb39983,
    0,
    -0.013,
    0,
    3.84,
    0.042,
    1.84,
    "paving",
  );
  if (!deck && !["dry", "nets", "art", "mirror", "chalk"].includes(k)) {
    for (let t of [-1, 1]) cyl(p, wood, t * 1.31, 1.31, -0.24, 0.088, 2.62);
    canopy(p, 0, 2.76, -0.53, 3.14, c);
    box(p, c, 0, 0.44, 0, 2.45, 0.85, 0.87, 0.064, "wood");
    box(p, cream, 0, 0.9, 0, 2.61, 0.115, 1, 0.054);
  }
  if (k === "art" || k === "dry" || k === "nets") {
    for (let t of [-1, 1]) cyl(p, oak, t * 1.54, 1.2, 0, 0.127, 2.45);
    if (k === "nets") {
      for (let i = -7; i <= 7; i++)
        for (let t of [-1, 1])
          rod(
            p,
            linen,
            [i * 0.17, 2.3, 0],
            [i * 0.17 + t * 0.45, 0.6, 0],
            0.02,
          );
      rod(p, bark, [-1.55, 2.31, 0], [1.55, 2.31, 0], 0.067);
      for (let i = 0; i < 4; i++)
        ring(p, oak, 0.86, 0.12 + i * 0.09, 0.34, 0.4, 0.054, true);
    } else drying(p, 0, 2.2, 0, j);
    basket(p, -0.82, 0.07, 0.22, sea, 1);
  } else if (k === "mirror" || k === "chalk") {
    for (let t of [-1, 1]) cyl(p, wood, t * 1.1, 1, 0, 0.096, 2);
    box(p, bark, 0, 1.44, 0, 2.51, 1.38, 0.18);
    flat(p, teal, 0, 1.44, 0.11, 2.39, 1.27, 0.064);
    for (let i = 0; i < 6; i++)
      flat(
        p,
        [milk, yolk, rose][i % 3],
        i * 0.35 - 0.86,
        1.46 + jitter(0.19),
        0.16,
        0.31,
        0.52,
        0.031,
      ).rotation.z = jitter(0.19);
    if (k === "mirror") {
      cyl(p, red, 0.97, 1.36, 0, 0.126, 2.76);
      ball(p, sea, 0.97, 2.55, 0, 0.82, 0.82, 0.22);
      ring(p, red, 0.97, 2.55, 0.09, 0.41, 0.056);
    }
  } else if (k === "garden" || k === "grow" || k === "pots") {
    for (let i = -2; i <= 2; i++)
      planter(
        p,
        0.58 * i,
        deck ? 0.1 : 0.97,
        0,
        0.46 + rand() * 0.35,
        i % 2 ? oak : c,
      );
    if (k === "grow") {
      for (let t of [-1, 1]) rod(p, oak, [t, 0, 0], [t, 2.1, 0], 0.072);
      for (let i = 0; i < 4; i++)
        flat(p, wood, 0, 0.99 + i * 0.26, 0, 2.48, 0.12, 0.09);
      for (let i = -2; i <= 2; i++) {
        flat(p, teal, i * 0.38, 1.42, 0.11, 0.067, 0.94, 0.08);
        flat(p, cream, i * 0.38, 1, 0.14, 0.3, 0.24, 0.07);
      }
    }
  } else if (k === "water") {
    cyl(p, green, 0, 0.72, 0, 0.48, 1.44);
    cyl(p, teal, 0, 0.78, 0.39, 0.59, 0.35, 1.4);
    cyl(p, sea, 0, 0.951, 0.39, 0.75, 0.02);
    rod(p, cream, [0, 1.31, 0], [0, 1.31, 0.38], 0.09);
    for (let s of [-1, 1]) planter(p, s * 1.33, 0, 0, 0.79);
  } else if (k === "chess" || k === "orange") {
    cyl(p, wood, 0, 0.35, 0, 0.37, 0.72);
    flat(p, linen, 0, 0.76, 0, 1.34, 0.09, 1.12);
    if (k === "chess")
      for (let i = 0; i < 8; i++)
        for (let l = 0; l < 8; l++) {
          if ((i + l) % 2)
            flat(
              p,
              bark,
              i * 0.13 - 0.45,
              0.81,
              l * 0.13 - 0.45,
              0.13,
              0.02,
              0.13,
            );
          if (l === 0 || l === 7)
            cyl(
              p,
              l ? red : milk,
              i * 0.13 - 0.45,
              0.87,
              l * 0.13 - 0.45,
              0.09,
              0.12,
            );
        }
    else {
      basket(p, 0, 0.83, 0, yolk);
      cyl(p, wood, 1.53, 1.4, 0, 0.21, 2.8);
      mesh(p, tuft, green, 1.53, 2.93, 0, 3.25, 2.4, 3.15, "canopy");
      for (let i = 0; i < 17; i++)
        ball(
          p,
          yolk,
          1.53 + 1.44 * sin(i * 2.4),
          2.56 + jitter(0.52),
          1.44 * cos(i * 2.4),
          0.27,
        );
    }
    for (let t of [-1, 1]) cyl(p, c, t, 0.26, 0, 0.64, 0.52);
  } else if (k === "grill") {
    for (let t of [-1, 1]) rod(p, ink, [t * 0.36, 0, 0], [0, 0.95, 0], 0.074);
    ball(p, red, 0, 0.97, 0, 1.32, 0.98, 1.24);
    cyl(p, ink, 0, 0.99, 0, 1.34, 0.085);
    box(p, bark, 0, 1.47, 0, 0.34, 0.11, 0.12);
    for (let j = 0; j < 8; j++)
      mesh(
        p,
        seedGeo,
        0xc0a37e,
        jitter(1.74),
        0.05,
        0.62 + jitter(0.21),
        0.47,
        0.23,
        0.38,
      );
    planter(p, -1.21, 0, 0, 0.67);
  } else if (k === "music") {
    box(p, wood, 0, 1.21, 0, 1.14, 0.46, 0.73);
    for (let i of [-1, 1]) ring(p, ink, i * 0.29, 1.2, 0.37, 0.16, 0.052);
    basket(p, -0.91, 0.98, 0, c, 1);
  } else if (k === "mend") {
    ring(p, ink, -0.54, 1.39, 0, 0.45, 0.066);
    for (let i = 0; i < 10; i++)
      rod(
        p,
        cream,
        [-0.54, 1.39, 0],
        [-0.54 + 0.44 * cos(i * 0.65), 1.39 + 0.44 * sin(i * 0.65), 0],
        0.017,
      );
    basket(p, 0.65, 0.97, 0, c, 1);
  } else {
    for (let s of [-1, 1])
      basket(p, s * 0.61, 0.98, 0, s < 0 ? yolk : red, k !== "spice");
    if (k === "tea")
      for (let i = -1; i <= 1; i++)
        cyl(p, cream, i * 0.31, 1.49, 0.18, 0.2, 0.32);
  }
}
function streetNetwork() {
  pockets.forEach((_, j) => nook(j));
  for (let [x, z, u, v, k] of [
    [-185, -39, -95, -40, 2.7],
    [-181, -120, -106, -120, 1.9],
    [97, -45, 179, -40, 3.1],
    [11, -115, 72, -112, 2.8],
    [-70, 133, 71, 133, 2.1],
    [97, -132, 187, -128, 4.7],
    [-14, -14, -7, -20, 1.7],
    [-72, 49, -24, 49, 1.35],
    [32, -27, 70, -27, 1.26],
    [-70, 25, -38, 25, 1.4],
  ]) {
    let n = Math.ceil(hypot(x - u, z - v) / 2);
    for (let j = 0; j < n; j++) {
      let t = j / n,
        a = mix(x, u, t),
        b = mix(z, v, t) + k * sin(t * 6.28);
      let p = cell(a, b);
      mesh(p, seedGeo, 0xc6b299, a, 0.03, b, 5, 0.065, 3.36, "paving");
      if (j % 3 === 0)
        for (let s of [-1, 1]) {
          if (j % 6 === 0 && s < 0) continue;
          for (let i = 0; i < 6; i++)
            mesh(
              p,
              seedGeo,
              i % 2 ? 0xa8b557 : leaf,
              a + jitter(1.18),
              0.16,
              b + s * 2 + jitter(0.48),
              0.97,
              0.57,
              0.76,
              "canopy",
            );
        }
    }
  }
  // Awnings at the back lane, strings over the bazaar.
  for (let [x, z, w] of [
    [-139, -21, 4.42],
    [-163, -21, 4.7],
    [112, -40, 13],
    [155, -39, 12],
  ]) {
    let p = cell(x, z);
    for (let s of [-1, 1]) cyl(p, wood, x, 1.95, z + (s * w) / 2, 0.094, 3.9);
    for (let j = 0; j < 10; j++) {
      let at = (t) => [
        x,
        3.87 - 0.68 * sin((P * t) / 10),
        z + w * (t / 10 - 0.5),
      ];
      rod(p, ink, at(j), at(j + 1), 0.043);
      if (j % 2) {
        let [a, b, d] = at(j);
        ball(p, j % 3 ? rose : yolk, a, b - 0.23, d, 0.32, 0.49, 0.32);
      }
    }
  }
  for (let i = 0; i < 17; i++) {
    let x = -10.39 + rand() * 0.51,
      z = 8 + rand() * 16;
    if (abs(z - 16.7) > 1.2)
      planter(cell(x, z), x, 0.04, z, 0.29 + rand() * 0.26, i % 2 ? wood : sea);
  }
  for (let t of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      let x = -64 + t * 1.33,
        z = 25 + j * 1.27,
        p = cell(x, z);
      flat(p, wood, x, 0.255, z, 0.128, 0.42, 1.3, "wood");
      if (t === 1) flat(p, bark, x - 1.33, 0.17, z, 2.61, 0.18, 1.21);
      cyl(p, oak, x, 0.94, z, 0.065, 1.82);
      rod(p, green, [x, 0.4, z], [x + 0.18 * t, 1.72, z + 0.09], 0.04);
      for (let k = 0; k < 6; k++) {
        let v = k * 0.2;
        mesh(
          p,
          blade,
          k % 2 ? leaf : green,
          x + jitter(0.16),
          0.56 + v,
          z,
          0.43,
          0.17,
          0.42,
          "canopy",
        );
        ball(p, k % 2 ? red : yolk, x + 0.15, 0.57 + v, z + 0.14, 0.162);
      }
    }
  }
  for (let i = 0; i < 10; i++) {
    let x = -76 + i * 1.52,
      z = 64.85,
      p = cell(x, z);
    if (i % 2 === 0) cycle(group(p, x, 0.09, z, 0.62));
    cyl(p, teal, x, 0.64, 66.29, 0.134, 1.24);
    if (i < 9) rod(p, wood, [x, 1.11, 66.29], [x + 1.53, 1.11, 66.29], 0.13);
  }
  for (let i = 0; i < 28; i++)
    flat(cell(-8, 17), ink, -8.56, 0.071, 7 + i * 0.69, 0.26, 0.035, 0.46);
}
