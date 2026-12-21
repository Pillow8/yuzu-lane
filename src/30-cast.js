const residents = window.atlas.people;
// hair, coat, trouser, cap/accessory, skin and a small preference per household
const looks = [
  [
    0x412e30,
    0x4d748b,
    0x303b50,
    "cap",
    0xb97153,
    "天亮才睡。喜欢把柚皮晾在窗边，夜班回来正好闻到。",
  ],
  [
    0x542e29,
    0xe17b42,
    0x295872,
    "beret",
    0xf6bd88,
    "爱用印刷边角纸折小船。窗边两只杯子，一只留给晚归的家人。",
  ],
  [
    0x342633,
    0xb04340,
    0x464157,
    "bun",
    0xe49764,
    "孩子爱吃摊上的最后一个橘子。想在市场附近找到能负担的房间。",
  ],
  [
    0x352b29,
    0x355870,
    0x343a54,
    "specs",
    0xf1af80,
    "回家先给阳台的香草浇水。隔着河能看见自己加班的办公室。",
  ],
  [
    0x663925,
    0x3a9184,
    0x71433a,
    "apron",
    0xe69b65,
    "第一壶咖啡总留给赶早班的人。伴侣帮忙缝了围裙上的叶子。",
  ],
  [
    0x382c2b,
    0x9d5463,
    0x3b526d,
    "bob",
    0xf3bf8d,
    "每周挑一天带全家走一条没走过的路，再请学生画下它。",
  ],
  [
    0x613c36,
    0xb79346,
    0x456460,
    "specs",
    0xd18b65,
    "喜欢收旧地图。和家里老人一起记下搬走的店铺。",
  ],
  [
    0x282435,
    0x3b8c9c,
    0x354960,
    "bun",
    0xa75d41,
    "用制服剩下的布做发带。把早班时间记在合租屋门背后。",
  ],
  [
    0x402e2b,
    0xe4a127,
    0x244964,
    "cap",
    0xe79a67,
    "头盔里藏了一张手画的街巷图。每次送件都会看一眼巷口的猫。",
  ],
  [
    0xd4b4a1,
    0x778657,
    0x604050,
    "specs",
    0xe4a87e,
    "替老伴养了一盆薄荷，去河湾复诊前会先到长椅上歇会儿。",
  ],
];
function citizen(p, id, player = false, customLook = null) {
  portrait = true;
  let o = group(p),
    body = group(o),
    head = group(body, 0, 0.818, 0),
    arms = [],
    legs = [],
    eyes = [];
  let [hair, coat, tr, hat, skin] = looks[id % looks.length],
    light = 0xfff2d1,
    customHatCol = null,
    customBagCol = null,
    customStyle = 0,
    hasBag = false,
    npcShoe = bark,
    npcAccessory = "";
  if (customLook) {
    hair = customLook.hair ?? hair;
    coat = customLook.coat ?? coat;
    tr = customLook.tr ?? tr;
    hat = customLook.hat ?? hat;
    skin = customLook.skin ?? skin;
    customHatCol = customLook.hatCol ?? null;
    customBagCol = customLook.bagCol ?? null;
    customStyle = customLook.style ?? 0;
    hasBag = !!customLook.bag;
    npcShoe = customLook.shoe ?? bark;
    npcAccessory = customLook.acc ?? "";
  } else if (player && typeof state !== "undefined" && state?.outfit?.custom) {
    const cf = state.outfit;
    hair = cf.hairCol ?? hair;
    coat = cf.topCol ?? coat;
    tr = cf.pantsCol ?? tr;
    hat = cf.hat ?? "none";
    customHatCol = cf.hatCol ?? 0x296f6e;
    customBagCol = cf.bagCol ?? 0xab542e;
    customStyle = cf.style ?? 4;
    hasBag = !!cf.bag;
  } else if (player) {
    // 玩家极简初始化默认装：清爽纯棉短袖 T 恤 + 牛仔长裤 + 帆布鞋，默认不戴帽、不背双肩包
    hat = "none";
    customStyle = 4;
    hasBag = false;
    coat = typeof state !== "undefined" && state?.coat ? [0xfff3df, teal, rose, blue][state.coat] : 0xfff3df;
    tr = 0x3b546e;
  } else if (!player) {
    // 10 位核心居民各自专属差异化服装版型与职业手作配饰（1人1套高定，绝不批量复制！）
    const uniq = [
      { style: 1, acc: "camera", shoe: 0x3b4958 },                                       // 0 闻青：连帽工装卫衣 + 复古微单相机
      { style: 0, acc: "satchel", bagCol: 0x9c5b34, shoe: maroon },                      // 1 许渔：贝雷帽 + 手作开衫 + 邮差挎包
      { style: 0, acc: "apron", shoe: 0x6f3e32 },                                        // 2 陆岚：丸子头 + 莓红针织 + 摊主围裙
      { style: 0, acc: "tie", shoe: 0x2c3645 },                                          // 3 周岑：眼镜 + 深蓝风衣 + 砖红领带
      { style: 0, acc: "barista", shoe: 0x5c3c2e },                                      // 4 田禾：咖啡师绿围裙 + 奶油蝴蝶结发饰
      { style: 2, acc: "satchel", bagCol: 0xd19a52, shoe: 0x733d45 },                    // 5 安宁：水手翻领毛衣 + 画袋
      { style: 3, acc: "vest", shoe: 0x4f3e31 },                                         // 6 陈路：眼镜 + 学院背带马甲
      { style: 3, acc: "stripe", shoe: 0x2a4552 },                                       // 7 沙曼：利落高丸子头 + 反光条背带工装
      { style: 1, bag: true, bagCol: blue, acc: "stripe", shoe: 0x354659 },              // 8 小林：明黄防风连帽衫 + 蓝快递大背包
      { style: 0, hat: "straw", hatCol: rose, acc: "shawl", shoe: 0x68524a },            // 9 韩梅奶奶：银发 + 花饰宽檐草帽 + 暖米披肩
    ][id % 10];
    if (uniq) {
      if (uniq.hat) hat = uniq.hat;
      if (uniq.hatCol) customHatCol = uniq.hatCol;
      if (uniq.bagCol) customBagCol = uniq.bagCol;
      if (uniq.bag) hasBag = true;
      customStyle = uniq.style || 0;
      npcShoe = uniq.shoe || bark;
      npcAccessory = uniq.acc || "";
    }
  }
  let rounded = (p, c, x, y, z, w, h, d) =>
    box(p, c, x, y, z, w, h, d, min(w, h, d) * 0.36, "felt");
  // sculpted cheeks, fringe and ears
  ball(head, skin, 0, 0, 0, 0.652, 0.622, 0.606);
  ball(head, hair, 0, 0.082, -0.086, 0.711, 0.637, 0.618);
  ball(head, hair, 0, 0.205, 0.038, 0.696, 0.362, 0.617);
  for (let j = -2; j <= 2; j++) {
    let t = j / 2;
    ball(
      head,
      hair,
      0.133 * j,
      0.221 - 0.068 * t * t,
      0.231 - 0.1 * t * t,
      0.197,
      0.154 + 0.044 * sin(j * 4 + id),
      0.164,
    ).rotation.z = t * 0.6 + 0.29;
  }
  if (hat === "bob" || hat === "apron")
    ball(head, hair, 0, -0.058, -0.139, 0.73, 0.61, 0.521);
  if (hat === "bun" || hat === "apron") {
    ball(head, coat, 0.1, 0.327, -0.18, 0.29, 0.207, 0.229);
    ball(head, hair, 0.106, 0.399, -0.211, 0.308, 0.29, 0.31);
  }
  if (["cap", "beret"].includes(hat)) {
    let a = group(head, 0, 0.336, -0.028);
    a.rotation.z = hat === "cap" ? 0 : -0.095;
    let c = customHatCol ?? (hat === "cap" ? coat : 0x296f6e);
    ball(a, c, 0, 0.015, 0, 0.815, 0.345, 0.76, "felt");
    ball(a, color(c, 0.79), 0, -0.048, 0.02, 0.785, 0.148, 0.755, "felt");
    if (hat === "cap") ball(a, c, 0, -0.055, 0.31, 0.625, 0.08, 0.43);
    ball(a, oak, 0, 0.19, 0, 0.087, 0.071, 0.085);
    ball(a, yolk, 0.16, 0.045, 0.328, 0.121, 0.115, 0.06);
    ball(a, 0x88be65, 0.194, 0.104, 0.308, 0.097, 0.048, 0.055).rotation.z =
      0.45;
  } else if (hat === "straw") {
    let a = group(head, 0, 0.305, -0.02);
    cyl(a, 0xf2d18c, 0, -0.015, 0, 1.2, 0.06, 1, "felt");
    cyl(a, 0xf2d18c, 0, 0.14, 0, 0.74, 0.28, 0.88, "felt");
    cyl(a, customHatCol ?? red, 0, 0.04, 0, 0.76, 0.08, 1, "felt");
  } else if (hat === "yuzu") {
    let a = group(head, 0, 0.33, -0.02);
    ball(a, customHatCol ?? yolk, 0, 0.025, 0, 0.825, 0.4, 0.785, "felt");
    cyl(a, bark, 0, 0.245, 0, 0.05, 0.1);
    ball(a, leaf, 0.12, 0.265, 0.04, 0.2, 0.08, 0.12).rotation.z = 0.4;
  } else if (hat === "bunny") {
    let a = group(head, 0, 0.29, 0);
    ring(a, customHatCol ?? rose, 0, -0.02, 0, 0.34, 0.04);
    for (let s of [-1, 1]) {
      let ear = group(a, s * 0.16, 0.2, -0.02);
      ear.rotation.z = -s * 0.18;
      ball(ear, customHatCol ?? milk, 0, 0.12, 0, 0.14, 0.42, 0.1);
      ball(ear, rose, 0, 0.11, 0.03, 0.075, 0.3, 0.05);
    }
  } else if (hat === "crown") {
    let a = group(head, 0, 0.33, 0.02);
    cyl(a, customHatCol ?? 0xf4c44e, 0, 0.04, 0, 0.34, 0.16, 1.15);
    for (let k = 0; k < 5; k++) {
      let ang = (k / 5) * TAU;
      ball(a, k % 2 ? rose : sea, cos(ang) * 0.15, 0.14, sin(ang) * 0.15, 0.06);
    }
  }
  for (let s of [-1, 1]) {
    ball(head, skin, 0.308 * s, -0.026, -0.008, 0.104, 0.153, 0.1);
    ball(head, hair, 0.304 * s, 0.078, 0.068, 0.082, 0.218, 0.142);
    let eye = group(head, 0.116 * s, -0.019, 0.282);
    eye.rotation.y = s * 0.297;
    ball(eye, 0x381f24, 0, 0, 0, 0.064, 0.093, 0.043);
    ball(eye, 0xfff5cd, 0.009, 0.021, 0.019, 0.019);
    eyes.push(eye);
    ball(
      head,
      0xe57e63,
      s * 0.179,
      -0.081,
      0.238,
      0.103,
      0.052,
      0.026,
    ).rotation.y = s * 0.54;
    ball(head, hair, s * 0.123, 0.072, 0.274, 0.084, 0.022, 0.022).rotation.z =
      s * 0.124;
    if (hat === "specs")
      ring(head, bark, s * 0.121, -0.019, 0.303, 0.091, 0.0115);
  }
  if (hat === "specs") box(head, bark, 0, -0.009, 0.31, 0.062, 0.018, 0.016, 0);
  ball(head, 0xf19668, 0, -0.069, 0.303, 0.043, 0.038, 0.039);
  let mouth = mesh(
    head,
    memo("smile", () => new T.TorusGeometry(0.046, 0.008, 5, 12, P * 0.74)),
    0x833931,
    0,
    -0.097,
    0.291,
    1,
    0.77,
    1,
  );
  mouth.rotation.z = P * 1.13;
  const isTee = customStyle === 4;
  ball(body, coat, 0, 0.247, 0, 0.518, 0.54, 0.374, "felt");
  cyl(body, coat, 0, 0.188, 0, 0.5, 0.292, 0.94, "felt").scale.z = 0.361;
  ball(body, color(coat, 0.9), 0, 0.055, 0, 0.505, 0.115, 0.37, "felt");
  for (let s of [-1, 1]) {
    if (!isTee) {
      ball(
        body,
        light,
        s * 0.071,
        0.442,
        0.109,
        0.175,
        0.084,
        0.149,
        "felt",
      ).rotation.z = 0.42 * s;
    }
    ball(head, hair, 0.251 * s, 0.155, 0.163, 0.148, 0.264, 0.16).rotation.z =
      s * 0.39;
    if (id % 3 === 0)
      ball(head, hair, 0.281 * s, 0.005, -0.107, 0.189, 0.34, 0.237);
  }
  if (isTee) {
    // 利落纯棉圆领罗纹边（无厚重外套领）
    ring(body, color(coat, 0.88), 0, 0.478, 0.015, 0.125, 0.026, true);
  } else {
    ball(body, light, 0, 0.463, 0.019, 0.355, 0.099, 0.331);
  }
  cyl(body, skin, 0, 0.521, 0.013, 0.174, 0.152);
  rounded(body, tr, 0, 0.019, 0, 0.408, 0.161, 0.306);
  if (isTee) {
    // 极简纯棉 T 恤：胸前淡色精致小口袋点缀，清爽日常无冗余饰件
    rounded(body, color(coat, 0.92), -0.11, 0.29, 0.184, 0.115, 0.115, 0.026);
  } else if (customStyle === 1) {
    // 暖棉连帽卫衣：袋鼠前兜 + 白色抽绳 + 背后兜帽
    rounded(body, color(coat, 0.85), 0, 0.15, 0.185, 0.3, 0.14, 0.06);
    for (let s of [-1, 1]) cyl(body, milk, s * 0.055, 0.34, 0.185, 0.018, 0.18);
    ball(body, color(coat, 0.9), 0, 0.46, -0.14, 0.34, 0.2, 0.22, "felt");
  } else if (customStyle === 2) {
    // 海军水手领：奶油大翻领 + 红领结
    box(body, milk, 0, 0.44, -0.06, 0.46, 0.12, 0.36, 0.04, "felt");
    box(body, red, 0, 0.35, 0.185, 0.14, 0.12, 0.05, 0.02);
  } else if (customStyle === 3) {
    // 复古撞色背带装
    rounded(body, tr, 0, 0.18, 0.165, 0.34, 0.28, 0.055);
    for (let s of [-1, 1]) {
      rounded(body, tr, s * 0.13, 0.36, 0.145, 0.055, 0.22, 0.065);
      ball(body, yolk, s * 0.13, 0.28, 0.195, 0.032);
    }
  } else if (["apron", "bun"].includes(hat) || npcAccessory === "apron" || npcAccessory === "barista") {
    rounded(body, npcAccessory === "barista" ? 0x265f56 : linen, 0, 0.205, 0.171, 0.331, 0.419, 0.053);
    rounded(body, npcAccessory === "barista" ? oak : wood, 0, 0.128, 0.205, 0.226, 0.138, 0.044);
    for (let s of [-1, 1])
      rounded(body, cream, s * 0.151, 0.391, 0.136, 0.049, 0.205, 0.068);
  } else {
    for (let i = 0; i < 3; i++)
      ball(body, cream, 0, 0.341 - i * 0.11, 0.173, 0.034);
    if (npcAccessory === "tie" || (!customLook && id === 3)) rounded(body, rust, 0, 0.31, 0.191, 0.053, 0.253, 0.03);
  }
  // 差异化职业与生活配饰（全部用缓存标准几何，兼容 streamRig 合批！）
  if (npcAccessory === "camera") {
    rounded(body, ink, 0, 0.26, 0.225, 0.17, 0.11, 0.075);
    cyl(body, cream, 0, 0.26, 0.27, 0.068, 0.04).rotation.x = P / 2;
  } else if (npcAccessory === "satchel") {
    rounded(body, customBagCol || oak, 0.24, 0.12, -0.02, 0.12, 0.22, 0.24);
    box(body, bark, 0.02, 0.3, 0.19, 0.36, 0.045, 0.02, 0).rotation.z = -0.68;
  } else if (npcAccessory === "shawl") {
    box(body, 0xf6e6c9, 0, 0.42, -0.02, 0.56, 0.15, 0.42, 0.05, "felt");
  } else if (npcAccessory === "stripe") {
    flat(body, yolk, 0, 0.21, 0.198, 0.36, 0.042, 0.02);
  }
  if (hasBag || (!player && !customLook && id === 8)) {
    let pack = customBagCol ?? (id === 8 ? blue : 0xab542e);
    rounded(body, pack, 0, 0.255, -0.206, 0.413, 0.432, 0.241);
    rounded(body, oak, 0, 0.164, -0.339, 0.346, 0.182, 0.097);
    rounded(body, 0xfbd284, 0, 0.355, -0.326, 0.354, 0.09, 0.057);
    for (let s of [-1, 1]) {
      rounded(body, pack, s * 0.18, 0.322, 0.149, 0.056, 0.297, 0.075);
      rounded(body, linen, s * 0.18, 0.261, 0.189, 0.058, 0.078, 0.034);
    }
    ball(body, yolk, 0, 0.164, -0.394, 0.074);
  }
  for (let s of [-1, 1]) {
    let a = group(body, s * 0.265, 0.371, 0),
      hand = group(a, 0, -0.218, 0);
    ball(a, coat, 0, -0.073, 0, 0.217, isTee ? 0.26 : 0.345, 0.229, "felt");
    if (isTee) {
      // 短袖 T 恤露出自然手臂与小手，无厚重袖口
      cyl(a, skin, 0, -0.175, 0, 0.132, 0.13);
      cyl(hand, skin, 0, -0.055, 0, 0.125, 0.145);
      ball(hand, skin, -s * 0.052, -0.135, 0.068, 0.072, 0.092, 0.086);
      ball(hand, skin, 0, -0.149, 0.018, 0.156, 0.172, 0.16);
    } else {
      ball(a, coat, 0, -0.184, 0, 0.185, 0.184, 0.21, "felt");
      ball(hand, skin, -s * 0.057, -0.135, 0.074, 0.078, 0.099, 0.092);
      cyl(hand, linen, 0, -0.097, 0, 0.178, 0.044, 1, "felt");
      rounded(hand, color(coat, 0.82), 0, -0.041, 0, 0.16, 0.149, 0.18);
      ball(hand, skin, 0, -0.149, 0.018, 0.164, 0.18, 0.167);
    }
    arms.push([a, hand, s]);
    let u = group(body, s * 0.116, 0, 0),
      l = group(u, 0, -0.219, 0);
    rounded(u, tr, 0, -0.083, 0, 0.202, 0.299, 0.246);
    rounded(l, tr, 0, -0.078, 0, 0.179, 0.231, 0.192);
    rounded(l, cream, 0, -0.168, 0, 0.176, 0.079, 0.198);
    rounded(l, player ? maroon : npcShoe, 0, -0.212, 0.057, 0.209, 0.143, 0.336);
    rounded(l, linen, 0, -0.266, 0.058, 0.222, 0.054, 0.337);
    ball(l, cream, 0, -0.168, 0.134, 0.13, 0.027, 0.074);
    legs.push([u, l, s]);
  }
  // All articulated tokens use cached geometry. Fold unused hand props to zero scale.
  if (!isTee) {
    for(let s of [-1,1]){
      rounded(body,light,s*.084,.45,.166,.15,.094,.074).rotation.z=-s*.5
      rounded(body,oak,s*.092,.156,.182,.076,.047,.046)
    }
  }
  let scarf=group(body,0,.473,.02)
  ball(scarf,id%2?rust:yolk,0,0,0,.555,.138,.467,"felt");rounded(scarf,red,.123,-.114,.195,.133,.28,.067)
  let tool=group(body,0,.27,.39),read=group(tool),carry=group(tool),phone=group(tool),sip=group(tool),sweep=group(tool)
  for(let s of [-1,1]){
    rounded(read,teal,.14*s,0,0,.285,.353,.061).rotation.y=s*-.21
    rounded(read,cream,.14*s,.012,-.039,.249,.33,.04).rotation.y=s*-.21
  }
  rounded(phone,ink,.135,.04,0,.177,.274,.068)
  rounded(carry,oak,0,-.086,.021,.651,.37,.389);rounded(carry,milk,0,-.086,.216,.086,.37,.019)
  cyl(sip,cream,.13,.1,0,.17,.215,1.08);cyl(sip,bark,.13,.205,0,.15,.025)
  rod(sweep,bark,[.19,.25,0],[.42,-.63,.31],.044)
  rounded(sweep,yolk,.42,-.69,.31,.345,.208,.17)
  let phase = id * 11,
    amp = 0;
  if (customLook?.scaleH) o.scale.set(1, customLook.scaleH, 1);
  let foot = shade(o, 0, 0, 1.16, 0.832, 0.023);
  o.act = (time, step, dt, mode = "idle") => {
    let ride = mode === "bike",
      sit = mode === "sit",
      wave = mode === "wave",
      talk = mode === "talk",
      work = mode === "work",
      shop = mode === "shop";
    amp = mix(amp, clamp((step / max(0.001, dt)) * 0.8, 0, 1), min(dt * 13, 1));
    phase += step * (ride ? 2.59 : 5.74);
    body.position.y = ride
      ? 0.938
      : sit
        ? 0.589
        : 0.514 + 0.051 * amp * abs(sin(phase)) + 0.008 * sin(time * 3 + id);
    body.rotation.x = ride
      ? 0.254
      : work
        ? 0.16 + 0.084 * sin(time * 4)
        : amp * 0.088;
    body.rotation.z = 0.045 * cos(phase) * amp;
    body.position.x = 0.022 * amp * sin(phase);
    head.rotation.z = wave
      ? 0.115
      : talk
        ? 0.089 * sin(time * 3)
        : 0.036 * sin(time * 1.1 + id);
    mouth.scale.y = wave ? 1.12 : talk ? 0.72 + 0.3 * sin(time * 16) : 0.72;
    head.rotation.y = 0.226 * sin(time * 1.37 + id) * (1 - amp);
    head.rotation.x = ride
      ? -0.37
      : talk
        ? 0.119 * sin(time * 7)
        : work
          ? 0.166
          : -0.074 + 0.045 * sin(time * 2.1 + id);
    for (let e of eyes)
      e.scale.y =
        (time + id * 0.744) % 4.04 < 0.092
          ? 0.088
          : wave
            ? 0.55
            : talk
              ? 1.14
              : 1;
    for (let [u, l, s] of legs) {
      let a = cos(phase) * s;
      u.rotation.x = sit ? -1.54 : ride ? -1.2 + 0.562 * a : -0.649 * amp * a;
      l.rotation.x = sit
        ? 1.55
        : ride
          ? 1.12 + sin(phase) * s * 0.588
          : 0.85 * amp * max(0, -s * sin(phase));
    }
    for (let [a, h, s] of arms) {
      a.rotation.z =
        s * (wave && s === -1 ? 2.16 + 0.249 * sin(time * 9) : 0.114);
      a.rotation.x = ride
        ? -1.16
        : sit
          ? -0.47
          : work
            ? -0.83 + 0.24 * s * sin(time * 4)
            : shop
              ? -1.07
              : talk
                ? -0.41 + 0.28 * sin(time * 5 + s)
                : 0.61 * amp * s * cos(phase);
      h.rotation.x = ride ? -0.189 : work ? -0.79 : -0.093 - amp * 0.36;
    }
    const use=({read,carry,sweep,phone,sip})[mode]
    for(const tok of [read,carry,sweep,phone,sip])tok.scale.setScalar(tok===use?1:0)
    scarf.scale.setScalar(seasonU.value===3||(player&&state.ribbon)?1:0)
    if(use){
      for(let [a,h,s] of arms){a.rotation.x=mode==='sweep'?-.79+sin(time*4)*.27:-1.28;h.rotation.x=-.39}
      head.rotation.x=.28+.057*sin(time*3)
      tool.position.y=.285+(mode==='sip'?.13+.09*sin(time*3):.018*sin(time*3))
      tool.rotation.z=mode==='sweep'?.42*sin(time*4):0
    }
    foot.visible = mode !== "jump";
  };
  portrait = false;
  o.act(id, 0, 0.016);
  return o;
}
function cycle(p) {
  let o = group(p),
    wheels = [];
  for (let i of [-1, 1]) {
    let a = group(o, 0, 0.343, i * 0.557);
    a.rotation.y = P / 2;
    ring(a, ink, 0, 0, 0, 0.307, 0.043);
    ring(a, cream, 0, 0, 0, 0.273, 0.011);
    for (let j = 0; j < 6; j++) {
      let t = (P * j) / 6;
      rod(
        a,
        0xd3bd92,
        [0.27 * cos(t), 0.27 * sin(t), 0],
        [-0.27 * cos(t), -0.27 * sin(t), 0],
        0.013,
      );
    }
    wheels.push(a);
  }
  for (let [a, b] of [
    [
      [0, 0.343, -0.557],
      [0, 0.871, -0.143],
    ],
    [
      [0, 0.343, -0.557],
      [0, 0.331, 0],
    ],
    [
      [0, 0.331, 0],
      [0, 0.871, -0.143],
    ],
    [
      [0, 0.331, 0],
      [0, 0.746, 0.394],
    ],
    [
      [0, 0.343, 0.557],
      [0, 1.111, 0.373],
    ],
    [
      [0, 0.687, -0.108],
      [0, 0.751, 0.411],
    ],
  ])
    rod(o, red, a, b, 0.067);
  ball(o, bark, 0, 0.872, -0.091, 0.297, 0.139, 0.33);
  rod(o, bark, [-0.34, 1.116, 0.361], [0.34, 1.116, 0.361], 0.064);
  box(o, oak, 0, 0.948, 0.642, 0.483, 0.289, 0.339, 0.06, "wood");
  for (let i = 0; i < 3; i++)
    box(o, linen, 0, 0.882 + i * 0.088, 0.642, 0.495, 0.035, 0.36, 0.016);
  shade(o, 0, 0, 0.798, 1.94, 0.02);
  o.spin = (d) => wheels.forEach((a) => a.rotateZ(-d / 0.35));
  return o;
}
function cat(p) {
  portrait = true;
  let o = group(p);
  ball(o, oak, 0, 0.275, 0, 0.441, 0.409, 0.759);
  ball(o, cream, 0, 0.356, 0.201, 0.36, 0.367, 0.427);
  ball(o, oak, 0, 0.539, 0.295, 0.529, 0.44, 0.411);
  for (let s of [-1, 1]) {
    cyl(o, oak, s * 0.169, 0.759, 0.285, 0.183, 0.198, 0.05, "clay", 5);
    ball(o, ink, s * 0.104, 0.564, 0.48, 0.039, 0.056, 0.032);
    ball(o, cream, s * 0.08, 0.496, 0.476, 0.159, 0.116, 0.074);
    for (let j of [-1, 1])
      ball(o, milk, s * 0.146, 0.136, j * 0.227, 0.145, 0.207, 0.181);
  }
  ball(o, rose, 0, 0.52, 0.529, 0.044);
  let tail = group(o, 0, 0.31, -0.299);
  for (let i = 0; i < 7; i++)
    ball(
      tail,
      i < 5 ? oak : cream,
      0.071 * sin(i * 0.71),
      0.072 * i,
      -i * 0.047,
      0.147,
    );
  o.tick = (t) => (tail.rotation.z = sin(t * 3) * 0.61);
  portrait = false;
  shade(o, 0, 0, 0.976, 1.51, 0.02);
  return o;
}
