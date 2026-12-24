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
// The grip is a child of the player root. It follows the palm in player
// space until release, so a thrown treat can keep flying after the arm drops.
function interactionProps(root) {
  const grip = group(root),
    tokens = {},
    palm = new V(),
    release = new V();
  function token(name) {
    const g = (tokens[name] = group(grip));
    g.scale.setScalar(0);
    return g;
  }
  for (const fruit of ["apple", "yuzu"]) {
    const f = token(fruit);
    sculpt(f, fruit === "apple" ? 0xe64232 : yolk, 0, 0.025, 0, 0.173, 0.165, 0.167);
    cyl(f, bark, 0, 0.123, 0, 0.016, 0.067).rotation.z = -0.23;
    sculpt(f, leaf, 0.043, 0.135, 0, 0.058, 0.102, 0.031, "petal").rotation.z = -1.04;
  }
  const carrot = token("carrot");
  taper(carrot, 0xfa7828, [
    [0, 0.035, -0.064, 0.057],
    [0, 0.023, 0.041, 0.048],
    [0, 0.008, 0.213, 0.002],
  ]);
  const bamboo = token("bamboo");
  cyl(bamboo, 0x79a847, 0, 0.076, 0, 0.069, 0.413, 0.84).rotation.x = 0.55;
  for (let i = -1; i <= 1; i++) {
    cyl(bamboo, 0xc0cc6c, 0, 0.076 + i * 0.103, i * 0.063, 0.076, 0.023).rotation.x = 0.55;
    sculpt(carrot, leaf, i * 0.025, 0.058, -0.119, 0.048, 0.169, 0.033, "ear").rotation.x = -1.14;
  }
  for (const name of ["leaf", "grass", "bamboo"]) {
    const plant = tokens[name] || token(name);
    for (let i = -1; i <= 1; i++) {
      const stalk = group(plant, 0, name === "bamboo" ? 0.197 : 0, name === "bamboo" ? 0.065 : 0);
      stalk.rotation.z = i * 0.53;
      sculpt(
        stalk,
        i === 0 ? 0x499648 : 0x8fc94a,
        0,
        0.123,
        0.04,
        name === "grass" ? 0.054 : 0.106,
        0.303,
        0.035,
        "ear",
      ).rotation.x = 0.38;
    }
  }
  const bread = token("bread");
  sculpt(bread, 0xe7a355, 0, 0.044, 0, 0.172, 0.139, 0.216, "pad");
  for (let i = -1; i <= 1; i++) ball(bread, cream, 0, 0.106 - i * i * 0.012, i * 0.049, 0.103, 0.018, 0.026);
  const fish = token("fish");
  sculpt(fish, 0x75b7cb, 0, 0.04, 0, 0.226, 0.11, 0.074, "petal").rotation.z = -P / 2;
  for (const s of [-1, 1]) {
    sculpt(fish, sea, -0.115, 0.04 + s * 0.032, 0, 0.069, 0.115, 0.041, "ear").rotation.z = s * 1.023;
    ball(fish, ink, 0.061, 0.054, s * 0.029, 0.022);
  }
  const comb = token("brush");
  sculpt(comb, oak, 0, 0, 0.051, 0.215, 0.077, 0.167, "pad");
  sculpt(comb, bark, 0, 0.046, -0.024, 0.089, 0.071, 0.244, "pad").rotation.x = 0.25;
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) cyl(comb, linen, 0.059 * i, -0.054, 0.051 + j * 0.041, 0.04, 0.077);
  const shell = token("shell");
  for (let i = -2; i <= 2; i++)
    sculpt(shell, i % 2 ? peach : linen, i * 0.031, 0.043, 0, 0.069, 0.144, 0.07, "petal").rotation.z = -i * 0.32;
  const shrimp = token("shrimp");
  taper(shrimp, 0xff7252, [
    [0.064, 0.018, 0, 0.025],
    [-0.039, 0.004, 0, 0.037],
    [-0.061, 0.098, 0, 0.044],
    [0.015, 0.14, 0, 0.021],
    [0.063, 0.121, 0, 0.002],
  ]);
  const grain = token("grain");
  for (let i = 0; i < 9; i++)
    ball(grain, i % 2 ? yolk : cream, 0.069 * sin(i * 4), 0.049 + 0.034 * sin(i * 2), 0.063 * cos(i * 4), 0.044);
  let previous = null,
    flight = null;
  return (action, hand, weight, age) => {
    const prop = tokens[action?.prop];
    if (previous !== prop) {
      if (previous) previous.scale.setScalar(0);
      previous = prop;
    }
    if (!prop) return;
    const canopy = action.name === "feed_high" && action.burst?.animal?.kind === "redPanda";
    const toss = action.name === "toss" || canopy;
    const u = toss ? clamp((age - (canopy ? 1.04 : 0.81)) / 0.86, 0, 1) : 0;
    prop.scale.setScalar(weight > 0.12 && u < 1 ? 1 : 0);
    palm.set(0, -0.243, 0.02);
    for (let joint = hand; joint !== root; joint = joint.parent) {
      joint.updateMatrix();
      palm.applyMatrix4(joint.matrix);
    }
    if (!u || flight !== action) {
      release.copy(palm);
      flight = action;
    }
    grip.position.copy(palm);
    grip.rotation.set(action.prop === "bamboo" ? 0.37 : 0, action.prop === "fish" && !toss ? -0.76 : 0, 0);
    if (toss) {
      const yaw = root.rotation.y;
      const dx = (action.targetX ?? root.position.x + sin(yaw) * 2) - root.position.x;
      const dz = (action.targetZ ?? root.position.z + cos(yaw) * 2) - root.position.z;
      grip.position.set(
        mix(release.x, dx * cos(yaw) - dz * sin(yaw), u),
        mix(release.y, (action.targetY ?? root.position.y) - root.position.y, u) +
          4 * u * (1 - u) * (1.1 + 0.091 * hypot(dx, dz)),
        mix(release.z, dx * sin(yaw) + dz * cos(yaw), u),
      );
      grip.rotation.z = u * TAU;
    }
  };
}
function physicalPose(action, t, weight, body, head, arms, legs, eyes, mouth) {
  const mode = action.name,
    pet = mode === "pet_low",
    low = pet || mode === "feed_low",
    high = mode === "feed_high",
    comb = mode === "brush",
    toss = mode === "toss",
    massage = mode === "massage";
  const stroke = sin(t * 5.84),
    roll = sin(t * 4.9);
  const reach = clamp((t - 0.47) * 3.2, 0, 1),
    recover = clamp((t - 0.87) * 1.8, 0, 1);
  const species = action.burst?.animal?.kind;
  const tiny = species === "kiwi" || species === "rabbit" || species === "platypus";
  const bend = low
    ? tiny
      ? 0.607
      : 0.443
    : massage
      ? -0.095
      : high
        ? -0.055
        : toss
          ? 0.176 * reach
          : comb
            ? 0.369
            : 0.254;
  const squat = low ? (tiny ? 1.156 : 1) : massage ? 1.872 : comb ? 0.39 : high ? 0.025 : 0.16;
  body.position.y -= weight * squat * 0.193;
  body.rotation.x = mix(body.rotation.x, bend + (pet ? 0.043 * stroke : massage ? 0.052 * roll : 0), weight);
  body.rotation.z += weight * (massage ? 0.109 * roll : comb ? 0.074 * stroke : toss ? 0.139 * (1 - reach) : 0.047);
  head.rotation.x = mix(head.rotation.x, high ? -0.426 : massage ? -0.318 : low ? 0.115 : toss ? -0.181 : 0.048, weight);
  head.rotation.y *= 1 - weight;
  head.rotation.z += weight * (massage ? 0.127 * roll : pet ? 0.193 : comb ? 0.126 : 0.074);
  mouth.scale.y += 0.417 * weight;
  for (const e of eyes) e.scale.y *= 1 - weight * (massage ? 0.89 : 0.19);
  for (const [u, l, s, ankle] of legs) {
    const thigh = massage ? -1.52 : -bend - squat * (1.133 + s * 0.055);
    const knee = massage ? 0.176 : 1.994 * squat;
    u.rotation.x = mix(u.rotation.x, thigh, weight);
    l.rotation.x = mix(l.rotation.x, knee, weight);
    ankle.rotation.x = massage ? 0 : -(thigh + knee + bend) * weight;
  }
  for (const [arm, hand, s] of arms) {
    const right = s === 1;
    const petLift = tiny ? 1.13 : species === "sheep" ? 1.824 : 1.696;
    const feedLift = species === "kiwi" ? 0.287 : tiny ? 0.363 : species === "pig" ? 0.518 : 0.569;
    let lift = high
      ? 2.19
      : low
        ? pet
          ? petLift + 0.155 * stroke
          : feedLift + 0.035 * roll
        : comb
          ? (species === "alpaca" ? 1.876 : 1.434) + 0.081 * roll
          : species === "capy"
            ? 1.367
            : 1.8 + 0.052 * roll;
    let elbow = pet ? 0.174 : comb ? 0.149 : 0.115,
      across = comb ? 0.417 + 0.457 * stroke : high ? 0.174 : 0.481;
    if (toss) {
      lift = -0.574 + reach * 2.864 - recover * 1.63;
      elbow = 0.54 - 0.49 * reach + 0.16 * recover;
      across = 0.026 + 0.163 * reach;
    }
    if (!right) {
      lift = high ? 1.154 : low ? 0.348 : comb ? 0.657 : toss ? 1.19 - 0.756 * reach : 1.252;
      elbow = low ? 0.233 : 0.457;
      across = low ? 0.059 : 0.264;
    }
    if (massage) {
      lift = 0.628 + s * 0.167 * roll;
      elbow = 0.614;
      across = 0.182;
      arm.position.y += weight * (0.033 + 0.028 * cos(t * 4.9 + s));
    }
    arm.rotation.x = mix(arm.rotation.x, -bend - lift, weight);
    arm.rotation.z = mix(arm.rotation.z, -s * across, weight);
    hand.rotation.x = mix(hand.rotation.x, -elbow, weight);
  }
}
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
  // 动森软陶手办脸型（圆润嘟嘟脸颊 cheek 曲面 + 分层柔顺发丝刘海 + 立体耳朵）
  sculpt(head, skin, 0, -0.008, 0, 0.664, 0.632, 0.616, "cheek", 16);
  sculpt(head, hair, 0, 0.088, -0.078, 0.728, 0.648, 0.632, "cheek", 16);
  sculpt(head, hair, 0, 0.214, 0.036, 0.706, 0.376, 0.628, "pad", 14);
  // 分层柔顺斜刘海（petal 弧片发簇，自然贴合额头不显圆球疙瘩）
  for (let j = -2; j <= 2; j++) {
    let t = j / 2;
    const lock = sculpt(
      head,
      hair,
      0.132 * j,
      0.208 - 0.064 * t * t,
      0.242 - 0.095 * t * t,
      0.192,
      0.225 + 0.036 * sin(j * 4 + id),
      0.145,
      "petal",
      12,
    );
    lock.rotation.set(-0.22, t * 0.24, t * 0.48 + 0.24);
  }
  // 蓬松头顶呆毛/发丝弧度（让侧面与背面轮廓更鲜活）
  sculpt(head, hair, 0.03, 0.345, -0.02, 0.14, 0.11, 0.22, "petal", 10).rotation.set(0.32, 0, -0.25);
  if (hat === "bob" || hat === "apron")
    sculpt(head, hair, 0, -0.056, -0.134, 0.742, 0.618, 0.532, "pear", 14);
  if (hat === "bun" || hat === "apron") {
    ring(head, coat, 0.102, 0.335, -0.185, 0.125, 0.032, true);
    sculpt(head, hair, 0.106, 0.402, -0.211, 0.312, 0.285, 0.308, "cheek", 14);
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
    sculpt(head, skin, 0.312 * s, -0.026, -0.006, 0.106, 0.152, 0.098, "ear", 10);
    sculpt(head, hair, 0.306 * s, 0.072, 0.066, 0.096, 0.242, 0.146, "petal", 10).rotation.z = s * 0.18;
    // 动森双高光灵动大眼（柔润黑棕瞳孔 + 左上主高光 + 右下微星光）
    let eye = group(head, 0.118 * s, -0.018, 0.288);
    eye.rotation.y = s * 0.285;
    sculpt(eye, 0x2b181d, 0, 0, 0, 0.072, 0.102, 0.046, "cheek", 12, "glaze");
    ball(eye, 0xfff8dc, 0.012, 0.024, 0.021, 0.024);
    ball(eye, 0xffffff, -0.011, -0.022, 0.02, 0.012);
    eyes.push(eye);
    // 粉嫩椭圆腮红与柔和弯眉
    sculpt(head, 0xee846c, s * 0.184, -0.082, 0.244, 0.112, 0.056, 0.024, "pad", 10).rotation.y = s * 0.52;
    sculpt(head, hair, s * 0.124, 0.076, 0.278, 0.086, 0.022, 0.022, "pad", 8).rotation.z = s * 0.14;
    if (hat === "specs")
      ring(head, bark, s * 0.121, -0.019, 0.308, 0.091, 0.0115);
  }
  if (hat === "specs") box(head, bark, 0, -0.009, 0.314, 0.062, 0.018, 0.016, 0);
  sculpt(head, 0xf2966a, 0, -0.066, 0.308, 0.046, 0.038, 0.042, "cheek", 10);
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
    const ankle=group(l,0,-.168,0);
    sculpt(ankle, player ? maroon : npcShoe, 0, -0.042, 0.062, 0.218, 0.146, 0.344, "pad", 12);
    sculpt(ankle, linen, 0, -0.094, 0.062, 0.226, 0.062, 0.352, "pad", 12);
    sculpt(ankle, cream, 0, -0.055, 0.172, 0.152, 0.086, 0.102, "cheek", 10);
    ball(ankle, cream, 0, 0.012, 0.118, 0.115, 0.024, 0.062);
    legs.push([u, l, s, ankle]);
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
  const hold = player ? interactionProps(o) : null;
  let phase = id * 11,
    amp = 0;
  if (customLook?.scaleH) o.scale.set(1, customLook.scaleH, 1);
  let foot = shade(o, 0, 0, 1.16, 0.832, 0.023);
  o.act = (time, step, dt, mode = "idle", action = null) => {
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
    for (let [u, l, s, ankle] of legs) {
      ankle.rotation.x=0;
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
    if (hold) {
      for(const [arm] of arms) arm.position.y=.371;
      const age=action?time-action.start:0;
      const weight=action?T.MathUtils.smoothstep(min(age,action.end-time),0,.33):0;
      if(action?.physical) physicalPose(action,age,weight,body,head,arms,legs,eyes,mouth);
      hold(action,arms[1][1],weight,age);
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
// Animal axes: +Z faces the player. Only groups are animated, so the clay
// surfaces below can share one rigid skin, even for whiskers and eyelids.
const furInk = 0x392831,
  peach = 0xf09b89;
function faunaRig(parent, kind, coat, y, w, h, d, hy, hz, fw, fh, fd, upright = false, detail = 20) {
  const o = group(parent),
    body = group(o, 0, y),
    neck = group(body, 0, 0, hz * 0.61);
  const head = group(neck, 0, hy - y, hz * 0.39),
    face = group(head);
  face.scale.set(fw, fh, fd);
  const torso = sculpt(body, coat, 0, 0, 0, w, h, d, upright ? "pear" : "trunk", detail);
  const tail = group(body, 0, 0, -d * 0.43);
  const a = {
    o,
    kind,
    coat,
    body,
    neck,
    head,
    face,
    tail,
    torso,
    y,
    w,
    h,
    d,
    hy,
    hz,
    fw,
    fh,
    fd,
    eyes: [],
    ears: [],
    legs: [],
    wings: [],
    height: hy + fh * 0.72,
    rate: 6,
  };
  o.happyUntil = o.petUntil = o.eatUntil = o.brushUntil = o.massageUntil = 0;
  o.sprayStart = o.bubbleStart = -99;
  o.animal = a;
  return a;
}
function animalFace(a, col = a.coat, eye = 0.133, spread = 0.218, patch = null) {
  const f = a.face;
  sculpt(f, col, 0, 0, 0, 1, 1, 1, "cheek", 22);
  for (const s of [-1, 1]) {
    const socket = group(f, s * spread, 0.055, Math.sqrt(0.485 ** 2 - spread ** 2), s * 0.43);
    if (patch != null) sculpt(socket, patch, 0, 0, -0.02, 0.305, 0.405, 0.123, "petal").rotation.z = -s * 0.55;
    const eyes = group(socket, 0, 0, patch == null ? 0 : 0.046),
      lid = group(socket, 0, 0, patch == null ? 0.025 : 0.068);
    sculpt(eyes, furInk, 0, 0, 0, eye, eye * 1.25, 0.092, "petal", 12);
    ball(eyes, milk, -eye * 0.14, eye * 0.25, 0.042, eye * 0.32);
    taper(
      lid,
      furInk,
      [
        [-eye * 0.65, -0.025, 0, 0.011],
        [0, 0.04, 0.009, 0.022],
        [eye * 0.65, -0.025, 0, 0.011],
      ],
      7,
    );
    a.eyes.push({ eyes, lid });
  }
}
function animalEars(a, col = a.coat, inner = peach, w = 0.335, h = 0.48, angle = 0.32, x = 0.32, y = 0.32, shape = "ear") {
  for (const s of [-1, 1]) {
    const e = group(a.face, s * x, y, -0.055, s * 0.17);
    e.rotation.z = -s * angle;
    sculpt(e, col, 0, h * 0.31, 0, w, h, w * 0.53, shape);
    sculpt(e, inner, 0, h * 0.29, w * 0.141, w * 0.64, h * 0.7, w * 0.31, shape, 12);
    a.ears.push({ e, s, angle });
  }
}
function muzzle(a, col = cream, nose = furInk, width = 0.54, length = 0.31) {
  const jaw = group(a.face, 0, -0.143, 0.402);
  a.jaw = jaw;
  sculpt(jaw, col, 0, 0, 0, width, 0.37, length);
  sculpt(jaw, nose, 0, 0.07, length * 0.49, width * 0.31, 0.114, 0.094, "ear", 12).rotation.z = P;
  for (const s of [-1, 1])
    taper(
      jaw,
      furInk,
      [
        [0, 0.041, length * 0.5, 0.011],
        [s * 0.042, -0.006, length * 0.5, 0.012],
        [s * 0.108, 0.007, length * 0.455, 0.005],
      ],
      6,
    );
  return jaw;
}
function paws(a, r, foot, hoof = false, legCol = a.coat, spread = 0.275, stride = 0.29) {
  for (const s of [-1, 1])
    for (const end of [-1, 1]) {
      const hip = a.y - a.h * 0.07,
        l = group(a.o, s * a.w * spread, hip, end * a.d * stride);
      const pad = min(hip * 0.35, r * 1.13),
        t = hip - pad * 0.55;
      taper(
        l,
        legCol,
        [
          [0, 0.04, 0, r * 1.28],
          [0, -t * 0.29, -end * r * 0.21, r * 1.09],
          [0, -t * 0.65, end * r * 0.18, r * 0.73],
          [0, -t, 0, r * 0.79],
        ],
        12,
      );
      sculpt(l, foot, 0, -hip + pad * 0.5, r * 0.24, r * 1.94, pad, r * (hoof ? 2 : 2.45), "pad", 12);
      if (!hoof)
        for (let i = -1; i <= 1; i++)
          sculpt(l, foot, i * r * 0.49, -hip + pad * 0.37, r * 1.04, r * 0.66, pad * 0.64, r * 0.86, "pad", 8);
      a.legs.push({ l, ph: s * end, hip, end });
    }
}
function finishFauna(a, scale = 1, variant = "", shadowSize = 1) {
  const { o, body, neck, head, tail, y, h, kind } = a;
  o.scale.setScalar(scale);
  skinAnimal(o, [kind, a.coat, variant].join("/"), a.height);
  if (shadowSize) shade(o, 0, 0, a.w * 1.95 * shadowSize, a.d * 1.86 * shadowSize, 0.018);
  // Offset only the display while approaching a hand. AI and authored paths
  // keep their original coordinates and resume without accumulating drift.
  const stage = (a.stage = group(o));
  for (const child of o.children.slice()) if (child !== stage) stage.add(child);
  let joy = 0,
    eat = 0,
    pet = 0,
    groom = 0,
    rest = 0,
    phase = 0,
    prev = 0;
  const offset = (o.id % 43) * 0.263;
  o.tick = (t, walk = 0, rain = false, sleep = false) => {
    const dt = clamp(elapsed - prev, 0.001, 0.08),
      ease = 1 - Math.exp(-dt * 7);
    prev = elapsed;
    if (a.visit) walk = visitHand(a, walk, dt);
    const active = elapsed < o.happyUntil || elapsed < o.eatUntil || elapsed < o.petUntil || elapsed < o.brushUntil;
    joy = mix(joy, +active, ease);
    eat = mix(eat, +(elapsed < o.eatUntil && elapsed >= (o.biteAt || 0)), ease);
    pet = mix(pet, +(elapsed < o.petUntil), ease);
    groom = mix(groom, +(elapsed < o.brushUntil), ease);
    rest = mix(rest, +(sleep && !active && walk < 0.05), ease);
    const beat = t + offset,
      breath = sin(beat * 2.55),
      nibble = sin(beat * 13);
    const rub = a.visit ? sin((elapsed - a.visit.action.start) * 5.84) : sin(beat * 5);
    phase += dt * a.rate;
    body.position.y =
      y + h * (0.018 * breath + 0.038 * walk * abs(sin(phase)) + 0.069 * pet - 0.14 * rest + 0.041 * groom * rub);
    body.scale.y = 1 + 0.018 * breath + 0.09 * pet + 0.025 * groom;
    body.rotation.z = 0.038 * walk * cos(phase) + 0.08 * groom * rub;
    neck.rotation.x = (a.bow ?? 0.18) * eat + 0.06 * eat * nibble - 0.09 * pet + 0.095 * rest;
    head.rotation.x =
      0.045 * sin(beat * 1.7) +
      eat * ((a.nod ?? 0.24) + 0.085 * nibble) -
      pet * (0.18 + 0.09 * rub) -
      0.14 * groom +
      0.18 * rest;
    head.rotation.z = 0.042 * sin(beat * 1.43) + (0.18 * pet + 0.14 * groom) * rub;
    head.rotation.y = (0.15 * sin(beat * 0.96) + 0.06 * sin(beat * 1.7)) * (1 - joy) + 0.105 * pet * rub;
    head.position.z = a.hz * 0.39 + a.fd * (pet * 0.09 + eat * 0.04);
    if (a.jaw) a.jaw.position.y = -0.143 + 0.034 * eat * nibble;
    const blink = clamp((abs((beat % 3.83) - 1.9) - 0.025) * 19, 0.055, 1);
    for (const { eyes, lid } of a.eyes) {
      const smile = joy > 0.44 || rest > 0.6;
      if (smile) eyes.scale.setScalar(0.001);
      else eyes.scale.set(1, blink, 1);
      lid.scale.setScalar(smile ? 1 : 0.001);
      lid.rotation.z = rest > 0.6 ? P : 0;
    }
    for (const { e, s, angle } of a.ears) {
      const twitch = max(0, sin(beat * 1.78 + s)) ** 18;
      e.rotation.z = -s * (angle + 0.18 * twitch + 0.2 * groom + 0.12 * pet * rub);
      e.rotation.x = 0.09 * breath + 0.22 * twitch + 0.19 * joy * sin(beat * 7 + s);
    }
    for (const { l, ph, hip, end } of a.legs) {
      const step = sin(phase) * ph;
      l.rotation.x = walk * 0.43 * step - 0.38 * rest * end;
      l.position.y = hip + min(0.075, hip * 0.21) * walk * max(0, cos(phase) * ph);
    }
    tail.rotation.y = 0.24 * sin(beat * 2.3) + 0.34 * joy * sin(beat * 5.6);
    tail.rotation.z = 0.14 * sin(beat * 2.7) + 0.22 * pet * rub;
    for (const { wing, s } of a.wings) wing.rotation.z = s * (0.06 + 0.04 * breath + joy * (0.92 + 0.43 * sin(t * 8)));
    a.animate?.(beat, joy, eat, pet, groom, rain, dt);
  };
  return o;
}
function cat(p) {
  const ginger = 0xef9945,
    marmalade = 0xb85928;
  const a = faunaRig(p, "youpi", ginger, 0.298, 0.414, 0.39, 0.727, 0.55, 0.286, 0.546, 0.457, 0.461, false, 36);
  animalFace(a, ginger, 0.155);
  animalEars(a, ginger, peach, 0.385, 0.47, 0.21);
  const jaw = muzzle(a, milk, 0xb84c4a, 0.59, 0.26);
  a.torso.paint = (x, y, z) =>
    y < -0.085 || z > 0.24 ? milk : y > 0.02 && cos(z * 34 + abs(x) * 5) > 0.5 ? marmalade : null;
  sculpt(a.body, milk, 0, 0.036, 0.265, 0.325, 0.445, 0.237, "pear").rotation.x = 0.24;
  for (const s of [-1, 1]) {
    sculpt(jaw, milk, s * 0.11, -0.006, 0.046, 0.289, 0.205, 0.139);
    for (let i = 0; i < 3; i++)
      taper(
        a.face,
        bark,
        [
          [s * 0.21, -0.145 - i * 0.047, 0.46, 0.008],
          [s * 0.41, -0.132 - i * 0.061, 0.48, 0.007],
          [s * 0.69, -0.09 - i * 0.109, 0.43, 0.001],
        ],
        5,
      );
    for (let i = 0; i < 2; i++)
      taper(a.face, marmalade, [
        [s * 0.455, -0.08 - i * 0.088, 0.159, 0.025],
        [s * 0.415, -0.09 - i * 0.08, 0.275, 0.024],
        [s * 0.352, -0.12 - i * 0.08, 0.343, 0.003],
      ]);
  }
  for (let i = -1; i <= 1; i++)
    taper(a.face, marmalade, [
      [i * 0.134, 0.482, 0.02, 0.034],
      [i * 0.114, 0.405, 0.269, 0.04],
      [i * 0.09, 0.235 + abs(i) * 0.066, 0.423 - 0.044 * abs(i), 0.001],
    ]);
  paws(a, 0.077, milk);
  const plume = taper(
    a.tail,
    ginger,
    [
      [0, 0, 0, 0.075],
      [0.035, 0.127, -0.189, 0.07],
      [0.085, 0.393, -0.265, 0.062],
      [0.15, 0.565, -0.194, 0.058],
      [0.178, 0.572, -0.108, 0.048],
      [0.186, 0.54, -0.086, 0],
    ],
    12,
    40,
  );
  plume.paint = (x, y, z, i) => (i >= 12 * 30 ? milk : sin((i / 12) * 0.74) > 0.38 ? marmalade : null);
  a.animate = (t, joy, eat, pet) => {
    a.tail.rotation.z += 0.35 * sin(t * 2.65) + 0.29 * pet;
    a.body.position.y += 0.005 * pet * sin(t * 33);
    a.body.rotation.x = -0.08 * pet + 0.028 * eat;
  };
  a.rate = 9;
  return finishFauna(a);
}
