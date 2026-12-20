const gate = group(outside),
  link = group(outside),
  passage = group(outside);
function paving() {
  let p = group(outside);
  landform(p);
  shore();
  skyStreet();
  for (let [a, b, c, d] of A.roads) {
    let dx = c - a,
      dz = b - d,
      l = hypot(dx, dz),
      o = group(p, a, 0, -b, -atan2(dz, dx));
    o.userData.street = true;
    if (dx && (b === 82 || b === -140)) o.userData.avenue = -b;
    for (let [w, y, col] of [
      [12.8, 0.016, 0xdbc39e],
      [8.7, 0.026, 0xf5dec3],
      [8.2, 0.034, 0x958d87],
    ]) {
      flat(o, col, l / 2, y + (dx ? 0.003 : 0), 0, l, 0.015, w, w===8.2?"road":"paving");
    }
    for (let j = 3; j < l; j += 6) {
      let x = a + (dx * j) / l,
        z = -b + (dz * j) / l;
      if (
        abs(z - 83) < 16 ||
        (abs(abs(x) - 82) < 6 && dx) ||
        (!dx && min(abs(z), abs(z + 82), abs(z - 42), abs(z - 140)) < 6)
      )
        continue;
      if (b !== 0) flat(o, cream, j, 0.048, 0, 2, 0.01, 0.119);
      if (o.userData.avenue) z += sinuous(x, -b);
      if (j % 24 === 3)
        lightPost(cell(x, z), x + (dx ? 0 : 5.76), z + (dx ? 5.82 : 0));
    }
  }
  for (let x of [-82, 82, 0])
    for (let z of [-82, 0, 42, 140]) {
      if (!x && z > 42) continue;
      for (let j = -3; j <= 3; j++)
        for (let s of [-1, 1])
          flat(p, milk, x + s * 6, 0.055, z + j, 2, 0.012, 0.49);
    }
  for (let x of [-82, 82]) {
    for (let i = 0; i < 30; i++) {
      let y = 0.49 * sin(((i + 0.5) * P) / 30);
      flat(p, 0x998b86, x, y - 0.064, 68.5 + i, 12, 0.237, 1.01).rotation.x =
        -0.051 * cos((i * P) / 30);
      for (let j of [-1, 1]) {
        let u = x + j * 5.9;
        flat(p, cream, u, y + 0.34, 68.5 + i, 0.21, 0.7, 1.01);
        flat(p, teal, u, y + 0.81, 68.5 + i, 0.32, 0.21, 1.06);
      }
    }
  }
  for (let z of [-0.71, 0.71]) flat(p, ink, 0, 0.061, z, 384, 0.03, 0.084);
  for (let x = -190; x < 192; x += 20) {
    cyl(p, teal, x, 2.81, -3.19, 0.142, 5.6);
    flat(p, teal, x, 5.58, -1.45, 0.13, 0.16, 3.8);
  }
  flat(p, bark, 0, 5.53, 0, 384, 0.033, 0.048);
  drape(p);
  for (let x = -186; x < 190; x += 19)
    for (let z of [66, 100])
      if (abs(abs(x) - 82) > 8 && abs(x) > 73) grove(x, z, 4 + rand() * 3);
  // 城市东西边缘 8 座拱形砖石隧道口（车辆自然驶入/驶出隧道，杜绝穿模进山）
  for (const [tz, label] of [[-82, "北山隧道"], [0, "城际电车隧道"], [42, "港湾隧道"], [140, "南湾隧道"]]) {
    for (const s of [-1, 1]) {
      const tx = s * 192.4;
      const th = terrain(tx, tz);
      const tg = group(p, tx, th, tz, s > 0 ? -P / 2 : P / 2);
      // 砖石外拱框与宽大护坡翼墙
      box(tg, 0x9b8876, -5.6, 2.9, 0, 2.4, 5.8, 3.6, 0.12, "brick");
      box(tg, 0x9b8876, 5.6, 2.9, 0, 2.4, 5.8, 3.6, 0.12, "brick");
      box(tg, 0xa89582, 0, 5.6, 0, 13.8, 1.8, 3.8, 0.15, "brick");
      // 隧道顶部自然覆土绿坡与灌木
      box(tg, 0x7aa35b, 0, 6.7, -1.6, 15.2, 1.4, 6.8, 0.55, "grass");
      // 漆黑纵深隧道洞口与内部遮罩（车驶入此处即自然隐没）
      box(tg, 0x161b21, 0, 2.35, -3.2, 9.2, 4.7, 6.4, 0.05);
      // 拱门两侧暖黄隧道警示灯与中文隧道牌匾
      lamp(tg, -4.1, 4.3, 1.95, 0.28);
      lamp(tg, 4.1, 4.3, 1.95, 0.28);
      sign(tg, label, 0, 5.5, 2.02, 4.6, 0.72, "#2a4c4b", "#ffe9a8");
    }
  }
  kiln(p);
}
function districts() {
  let ids = {
    1: "cargo",
    7: "shop",
    16: "lane",
    17: "guest",
    32: "north",
    37: "print",
    43: "court",
    50: "library",
    52: "commons",
    61: "cafe",
    62: "supper",
    70: "studio",
    71: "office",
    82: "west",
    88: "villa",
    89: "music",
    95: "strand",
    101: "east",
    104: "clinic",
  };
  let names = {
    0: "冷链仓",
    2: "维修库",
    3: "河运转仓",
    5: "夜班食堂",
    6: "云吞铺",
    9: "小雪理发",
    11: "糖水",
    13: "修伞",
    14: "旧影片",
    15: "南风咖啡",
    16: "柚灯里 16",
    17: "27 号",
    89: "听潮厅",
    19: "素面",
    21: "修车",
    22: "针织作坊",
    23: "豆花",
    29: "昼夜洗衣",
    36: "老织机",
    38: "织物展",
    39: "赤土陶坊",
    40: "独立书屋",
    41: "锯木间",
    42: "打版",
    44: "社区超市",
    48: "北苑托育",
    49: "松庭小学",
    54: "云台双塔",
    55: "云台东座",
    57: "创业工场",
    58: "云享餐厅",
    59: "Chai 茶",
    60: "香料行",
    63: "Roti",
    64: "小食堂",
    65: "南洋百货",
    66: "Re:Use",
    67: "米粉",
    68: "修表",
    69: "Bakery",
    72: "潮门大酒店",
    73: "科技馆",
    74: "港湾午餐",
    75: "设计事务所",
    77: "造船坊",
    79: "修理",
    81: "电机社",
    83: "帆布行",
    85: "磨坊",
    92: "文具",
    93: "早餐",
    94: "杂志",
    96: "托管",
    97: "汤屋",
    98: "药局",
    99: "蔬果",
    100: "咖啡",
    105: "河湾阅览室",
  };
  A.blocks.forEach(({ id, k, x, y, w, d, n, a }, i) => {
    if (
      [36, 39, 41, 42, 57, 77, 79, 83, 85, 97, 99, 28, 25, 33, 11].includes(i)
    )
      a += (i % 2 ? -1 : 1) * (i > 35 ? 4.3 : 7.7);
    if (i >= 59 && i < 66) y += 1.46 * sin(i * 1.2);
    if ([21, 24, 26, 30, 34, 13, 10].includes(i)) y += 0.98;
    let key = retail.get(i)?.id || ids[i],
      inv =
        (i >= 5 && i <= 12) ||
        (i >= 59 && i <= 65) ||
        ["clinic", "yards", "strand"].includes(id) ||
        i === 74 ||
        i === 75;
    building(
      id,
      k,
      x,
      -y,
      w,
      d,
      k === "site" ? 6 : n,
      i,
      retail.get(i)?.name ||
        names[i] ||
        doors.find((s) => s.id === key)?.name ||
        "",
      (inv ? P : 0) + (a * P) / 180,
      key,
    );
  });
  for (let b of stock) {
    if (
      retail.has(b.num) ||
      !b.title ||
      (b.key && doors.some((s) => s.id === b.key)) ||
      ["guest", "floral", "music"].includes(b.key)
    )
      continue;
    let products = /书|影片|阅览|杂志/.test(b.title)
      ? [
          ["黑胶唱片", 24],
          ["旧画报", 7],
        ]
      : /咖啡|Koffie|Kopi/.test(b.title)
        ? [["南风咖啡", 12]]
        : /花舍|超市|蔬果|百货/.test(b.title)
          ? [
              ["桂花", 5],
              ["花种", 2],
              ["柚子", 3],
            ]
          : /食|汤|茶|早餐|面|午餐|Pain|Chai|Pan|Roti|Bakery|麦穗|便当|豆花|米粉/.test(
                b.title,
              )
            ? [
                ["汤面", 8],
                ["豆乳面包", 5],
              ]
            : null;
    let p = A.places.find((p) => p.id === b.id);
    action(b.dx, b.dz, b.title, () =>
      products
        ? market(b.title, 6, 22, ...products)
        : panel(
            b.title,
            p.use + "<p>" + stories[A.places.indexOf(p)] + "</p>",
            [["查看街区", () => survey(A.places.indexOf(p))]],
          ),
    );
  }
  // public and private land
  for (let x of [-62.5, -37.5, -12.5, 12.5, 37.5, 62.5]) {
    let p = cell(x, 108);
    grass(x, 107, 22, 10, 4);
    box(p, cream, x, 0.099, 106, 10.6, 0.2, 5.6, 0.1);
    box(p, 0x55bcb9, x, 0.198, 106, 10, 0.13, 5, 0.05, "water");
    patio(p, x + 7.53, 107);
    grove(x - 8, 106, 5.7);
    block(x, 106, 10, 5);
    for (let s of [-1, 1]) block(x + s * 11, 116, 1.08, 25.9);
    for (let s of [-1, 1])
      box(p, leaf, x + s * 11, 0.63, 116, 1.1, 1.26, 26, 0.36, "grass");
  }
  for (let [x, z, w, d] of [
    [-52, -117, 35, 8],
    [-35, -147, 27, 8],
    [24, -123, 25, 20],
    [134, -185, 30, 7],
    [135, -130, 13, 12],
    [98, -169, 10, 32],
    [111, -45, 28, 9],
    [-146, -51, 9, 14],
    [-102, 37, 14, 6],
    [-45, 48, 41, 6],
    [111, 103, 30, 6],
    [-149, 103, 39, 6],
    [164, 102, 29, 6],
    [109, 64, 29, 5],
    [-158, -149, 58, 7],
    [17, -53, 13, 31],
  ]) {
    grass(x, z, w, d, Math.ceil((w * d) / 12));
    for (let i = -w / 2 + 2; i < w / 2; i += 7)
      grove(x + i, z + jitter(d * 0.28), 4 + rand() * 3.7);
    bench(cell(x, z), x, z + d * 0.5 + 0.18);
  }
  for (let x of [98, 106, 114, 123, 131, 139, 148, 156, 164, 174, 182]) {
    lodge(
      x,
      -33,
      pick(["晚市 · 柑橘", "Makan", "茶点", "Mesa", "麺屋"]),
      [
        ["柚子", 3],
        ["汤面", 8],
      ],
      pick([teal, red, oak]),
      7,
      24,
    );
    let p = cell(x, -33);
    for (let i = -2; i <= 2; i++)
      lamp(p, x + i * 1.8, 3.66 + 0.11 * i * i, -33, 0.42);
    rod(p, bark, [x - 4.5, 4.42, -33], [x + 4.5, 4.42, -33], 0.055);
  }
  for (let x of [40, 48, 56, 64])
    lodge(
      x,
      -7.4,
      "花市",
      [
        ["桂花", 5],
        ["花种", 2],
      ],
      green,
    );
  for (let x of [-171, -122, -104]) van(cell(x, 33), x, 33);
  for (let x of [-180, -168, -147, -135, -114, -101]) {
    let p = cell(x, 45);
    for (let j = 0; j < (x % 2 ? 2 : 1); j++) {
      let c = pick([red, teal, oak, blue]);
      box(p, c, x, 1.37 + j * 2.63, 45, 8.81, 2.61, 3.02);
      for (let u = -4; u <= 4; u += 0.48)
        flat(
          p,
          color(c, 0.74),
          x + u,
          1.37 + j * 2.63,
          46.57,
          0.17,
          2.37,
          0.16,
        );
    }
    block(x, 45, 8.8, 3);
  }
  for (let [x, z] of [
    [-188, -133],
    [-151, -105],
    [-189, 157],
    [-91, 157],
  ]) {
    let p = cell(x, z);
    cyl(p, rust, x, 9, z, 3.53, 18, 0.58, "brick");
    for (let j of [0, 1, 2]) cyl(p, cream, x, 17 - j * 1.1, z, 2.38, 0.41);
  }
  for (let x = -187; x < -92; x += 2)
    flat(cell(x, -155), wood, x, 0.076, -155, 0.41, 0.086, 3);
  for (let z of [-156, -154])
    flat(cell(-140, z), ink, -140, 0.137, z, 98, 0.14, 0.122);
  for (let j = 0; j < 5; j++) {
    let x = -177 + j * 6,
      p = cell(x, -121);
    cyl(p, j % 2 ? teal : rust, x, 1, -121, 1.3, 2, 0.51);
    ring(p, oak, x, 2.6, -121, 1.24, 0.22);
  }
  let a = cell(131, 23);
  box(a, sea, 131, 22, 21, 18, 3.46, 5, 0.55, "glass");
  for (let y of [20.3, 23.7]) box(a, cream, 131, y, 21, 18, 0.39, 5.51);
  for (let x of [100, 130, 162, 180]) {
    grass(x, 36, 12, 3);
    grove(x, 36, 4.1);
  }
  for (let x of [13, 37, 66, -63, -35]) {
    let z = x > 0 ? -113 : -111;
    vending(x, z, sea);
  }
  for (let [x, z] of [
    [23, -125],
    [-55, -118],
    [45, 15],
  ]) {
    let p = cell(x, z);
    for (let t of [-1, 1])
      for (let u of [-1, 1])
        rod(p, red, [x + t * 1.8, 0.06, z + u], [x + t * 1.8, 3, z], 0.16);
    box(p, yolk, x, 3, z, 4, 0.2, 0.2);
    for (let t of [-1, 1]) {
      for (let u of [-1, 1])
        rod(
          p,
          bark,
          [x + t + 0.34 * u, 3, z],
          [x + t + 0.34 * u, 0.67, z],
          0.044,
        );
      box(p, teal, x + t, 0.65, z, 0.91, 0.12, 0.51);
    }
  }
  for (let [x, z] of [
    [-145, -55],
    [-151, -51],
    [-163, -22],
    [-126, -22],
    [-149, -90],
    [156, -40],
    [50, 30],
  ])
    tree(cell(x, z), x, z, 4.89);
  postBox(-141.4, -22.37);
  postBox(40, -29);
  postBox(45, 146);
  lodge(-146, 37, "船工灶", [["船坞套餐", 13]], red);
  box(gate, wood, -139, 1.5, -39, 5, 3, 0.36);
  sign(gate, "住户通道 · 待议", -139, 2, -38.77, 3, 0.62);
  box(passage, sea, -139, 3, -39, 5, 0.23, 4);
  for (let s of [-1, 1])
    cyl(passage, wood, -139 + s * 2.32, 1.52, -39, 0.23, 3);
  flat(link, wood, -10, -0.08, 83, 4, 0.29, 31, "wood");
  for (let s of [-1, 1]) {
    flat(link, teal, -10 + s * 1.94, 0.96, 83, 0.16, 0.16, 30);
    for (let z = 68; z < 99; z += 2)
      cyl(link, cream, -10 + s * 1.94, 0.49, z, 0.13, 0.99);
  }
  for (let [x, z] of [
    [-55, 71],
    [-41, 72],
    [61, 71],
    [151, 95],
    [-141, 94],
  ]) {
    let p = cell(x, z);
    ball(p, red, x, -0.16, z, 4.81, 1.18, 1.87);
    ball(p, linen, x, 0.27, z, 4.08, 0.52, 1.46);
    cyl(p, wood, x, 1.64, z, 0.103, 3.2);
    box(p, milk, x + 0.65, 2.5, z, 1.25, 1.13, 0.087);
  }
  finishing();
  streetNetwork();
  corner5();commons5();
  for (let t of tiles.values()) {
    drape(t.p);
    kiln(t.p);
  }
  gate.position.y = passage.position.y = terrain(-139, -39);
}
