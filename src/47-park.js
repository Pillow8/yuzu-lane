// 柚灯生态动物口袋公园：大象「踩踩背」、小猪「猪皮」、水豚「柚墩墩」、梅花鹿「苔苔」与荷塘小鸭
const PARK_X = 49, PARK_Z = 16;
const faunaMeta = [
  ["caicaibei", "踩踩背", "大象", "动物园西草坪", "爱扇大耳朵、帮街坊轻踩松肩，雨天躲在木棚下甩水珠。"],
  ["zhupi", "猪皮", "小猪", "动物园 / 傍晚去 16 号", "和橘猫柚皮齐名的自由小猪，喂完豆乳面包会颠颠地跟你散步，雨天顶着小荷叶。"],
  ["youpi", "柚皮", "橘猫", "井巷 16 号门前", "最爱眯眼打呼噜，傍晚常常等猪皮过来贴贴。"],
  ["youdun", "柚墩墩", "水豚", "动物园温泉池", "头顶一颗鲜黄小柚子，不管晴雨都稳如泰山。"],
  ["taitai", "苔苔", "梅花鹿", "动物园东草坡", "背上缀着奶油小斑点，听见脚步声会好奇歪头看你。"],
  ["ducks", "荷塘小鸭", "水鸭", "动物园荷花塘", "一黄一绿两只小鸭，总在睡莲叶间慢悠悠画圈。"],
];

let parkState = null;

function buildElephant(parent) {
  portrait = true;
  const o = group(parent);
  const slate = 0x7e99ab, belly = 0xa9bfcc, earIn = 0xe8b7a5, tusk = 0xfff5dc;
  const body = group(o, 0, 1.12, 0);
  // 圆润身躯与肚皮
  ball(body, slate, 0, 0.08, -0.05, 1.48, 1.32, 1.88);
  ball(body, belly, 0, -0.18, 0.02, 1.16, 0.88, 1.46);
  // 织布背毯（柚灯里红黄条纹）
  box(body, red, 0, 0.68, -0.04, 1.18, 0.12, 1.05, 0.05, "felt");
  box(body, yolk, 0, 0.72, -0.04, 1.22, 0.07, 0.34, 0.03, "felt");
  box(body, teal, 0, 0.71, -0.34, 1.21, 0.06, 0.14, 0.02, "felt");
  box(body, teal, 0, 0.71, 0.26, 1.21, 0.06, 0.14, 0.02, "felt");
  // 背上小黄鸟
  const bird = group(body, 0.18, 0.84, -0.1);
  ball(bird, yolk, 0, 0.08, 0, 0.22, 0.19, 0.27);
  ball(bird, red, 0, 0.1, 0.14, 0.07, 0.05, 0.09);
  for (const s of [-1, 1]) ball(bird, ink, s * 0.06, 0.12, 0.09, 0.03);
  // 头部
  const head = group(body, 0, 0.36, 0.92);
  ball(head, slate, 0, 0.06, 0.04, 1.06, 0.98, 0.98);
  for (const s of [-1, 1]) {
    ball(head, ink, s * 0.29, 0.15, 0.44, 0.085, 0.1, 0.06);
    ball(head, milk, s * 0.31, 0.18, 0.47, 0.03);
    ball(head, earIn, s * 0.34, 0.02, 0.42, 0.12, 0.07, 0.04);
    // 可爱钝小象牙
    const iv = group(head, s * 0.24, -0.18, 0.44);
    iv.rotation.x = 0.52;
    iv.rotation.z = -s * 0.18;
    cyl(iv, tusk, 0, -0.14, 0, 0.11, 0.32, 0.35);
  }
  // 两只大耳朵
  const ears = [-1, 1].map((s) => {
    const e = group(head, s * 0.46, 0.08, -0.05);
    ball(e, slate, s * 0.36, -0.02, -0.04, 0.72, 0.92, 0.18);
    ball(e, earIn, s * 0.34, -0.04, 0.03, 0.5, 0.68, 0.1);
    return [e, s];
  });
  // 多节长鼻子（支持卷曲和喷水花）
  const trunk = [];
  let tp = group(head, 0, -0.1, 0.48);
  for (let i = 0; i < 4; i++) {
    const seg = group(tp, 0, i ? -0.24 : 0, i ? 0.04 : 0);
    const r = 0.28 - i * 0.045;
    ball(seg, slate, 0, -0.12, 0.03, r, 0.31, r);
    trunk.push(seg);
    tp = seg;
  }
  // 小尾巴
  const tail = group(body, 0, 0.02, -0.92);
  rod(tail, slate, [0, 0, 0], [0, -0.45, -0.18], 0.07);
  ball(tail, ink, 0, -0.48, -0.2, 0.14, 0.16, 0.14);
  // 四条柱形小腿
  const legs = [
    [-0.42, 0.5, 1],
    [0.42, 0.5, -1],
    [-0.42, -0.52, -1],
    [0.42, -0.52, 1],
  ].map(([lx, lz, phase]) => {
    const lg = group(o, lx, 0.62, lz);
    cyl(lg, slate, 0, -0.26, 0, 0.36, 0.64, 0.9);
    for (let k = -1; k <= 1; k++) ball(lg, tusk, k * 0.09, -0.55, 0.15, 0.075);
    return [lg, phase, lz > 0];
  });
  // 预创建 8 颗水花粒子（零 GC 分配）
  const drops = [];
  for (let i = 0; i < 8; i++) {
    const sp = ball(o, i % 2 ? 0x9ce2f0 : cream, 0, 1.5, 1.5, 0.13);
    sp.visible = false;
    drops.push(sp);
  }
  portrait = false;
  shade(o, 0, 0, 2.6, 3.1, 0.03);

  o.happyUntil = 0;
  o.massageUntil = 0;
  o.sprayStart = -99;
  o.tick = (t, dt, moving, rain, night) => {
    const massaging = t < o.massageUntil;
    const happy = t < o.happyUntil || massaging;
    const sleep = night && !happy && !moving;
    body.position.y = sleep
      ? 0.84 + 0.025 * sin(t * 1.4)
      : 1.12 + (massaging ? 0.07 * abs(sin(t * 7)) : 0.025 * sin(t * 2.1));
    head.rotation.x = sleep ? 0.25 : happy ? -0.16 + 0.1 * sin(t * 6) : 0.04 * sin(t * 1.6);
    head.rotation.y = sleep ? 0 : 0.18 * sin(t * 0.9);
    bird.position.y = 0.84 + (happy ? 0.1 * abs(sin(t * 8)) : 0.02 * sin(t * 3));
    for (const [e, s] of ears) {
      const flap = happy ? 0.42 * sin(t * 7.5) : sleep ? 0.04 * sin(t * 1.2) : 0.16 * sin(t * 2.1);
      e.rotation.y = s * (-0.28 + flap);
    }
    for (let i = 0; i < trunk.length; i++) {
      const curl = happy
        ? -0.34 - 0.18 * sin(t * 7 + i * 0.5)
        : rain
          ? -0.15 + 0.16 * sin(t * 4.5 + i * 0.4)
          : sleep
            ? 0.22 + 0.05 * sin(t * 1.4 + i)
            : 0.08 + 0.11 * sin(t * 1.8 + i * 0.6);
      trunk[i].rotation.x = curl;
    }
    tail.rotation.z = 0.24 * sin(t * (happy ? 6 : 2.5));
    for (const [lg, ph, frontLeg] of legs) {
      if (sleep) {
        lg.rotation.x = frontLeg ? -0.55 : 0.55;
        lg.position.y = 0.42;
      } else if (massaging && frontLeg) {
        const lift = max(0, sin(t * 7.5 + (ph > 0 ? 0 : P)));
        lg.rotation.x = -0.68 * lift;
        lg.position.y = 0.62 + 0.22 * lift;
      } else if (moving) {
        lg.rotation.x = 0.34 * sin(t * 4.2 + ph);
        lg.position.y = 0.62;
      } else {
        lg.rotation.x = 0;
        lg.position.y = 0.62;
      }
    }
    const age = t - o.sprayStart;
    const spraying = age >= 0 && age < 2.2;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      if (!spraying) {
        d.visible = false;
        continue;
      }
      const p = (age * 1.15 + i * 0.12) % 1;
      const spread = (i - 3.5) * 0.19;
      d.visible = true;
      d.position.set(spread * p, 1.55 + p * 0.95 - p * p * 1.15, 1.45 + p * 0.95);
      d.scale.setScalar(0.11 * max(0.25, 1.1 - p * 0.8));
    }
  };
  return o;
}

function buildPig(parent) {
  portrait = true;
  const o = group(parent);
  const pink = 0xf5b3ad, snoutCol = 0xe88682, hoof = 0x76504a;
  const body = group(o, 0, 0.34, 0);
  // 圆鼓鼓粉猪身
  ball(body, pink, 0, 0.04, 0, 0.56, 0.5, 0.78);
  // 青绿小领巾
  ring(body, teal, 0, 0.06, 0.28, 0.23, 0.055, false);
  box(body, teal, 0, -0.07, 0.34, 0.16, 0.16, 0.08, 0.03, "felt");
  // 头部与扁圆猪鼻
  const head = group(body, 0, 0.16, 0.36);
  ball(head, pink, 0, 0.02, 0.04, 0.5, 0.45, 0.46);
  cyl(head, snoutCol, 0, -0.02, 0.27, 0.21, 0.11, 1, "clay", 12).rotation.x = P / 2;
  for (const s of [-1, 1]) {
    ball(head, hoof, s * 0.045, -0.02, 0.325, 0.032, 0.042, 0.02);
    ball(head, ink, s * 0.13, 0.09, 0.23, 0.042, 0.05, 0.03);
    ball(head, snoutCol, s * 0.17, 0.01, 0.21, 0.065, 0.04, 0.02);
    const ear = group(head, s * 0.16, 0.22, 0.02);
    ear.rotation.z = -s * 0.45;
    ear.rotation.x = 0.25;
    box(ear, pink, 0, 0.06, 0, 0.14, 0.16, 0.06, 0.03);
  }
  // 雨天自动出现的小荷叶帽
  const leafHat = group(head, 0, 0.25, 0.02);
  cyl(leafHat, 0x5ca163, 0, 0.02, 0, 0.44, 0.04, 0.75, "canopy", 12);
  rod(leafHat, 0x457d4b, [0, 0.02, 0], [0.05, 0.12, -0.04], 0.022);
  leafHat.visible = false;
  // 螺旋小尾巴
  const tail = group(body, 0, 0.08, -0.39);
  ring(tail, snoutCol, 0, 0.02, -0.04, 0.075, 0.026, false);
  // 四只短腿
  const legs = [
    [-0.16, 0.2, 1],
    [0.16, 0.2, -1],
    [-0.16, -0.2, -1],
    [0.16, -0.2, 1],
  ].map(([lx, lz, ph]) => {
    const lg = group(o, lx, 0.2, lz);
    cyl(lg, pink, 0, -0.07, 0, 0.11, 0.18);
    cyl(lg, hoof, 0, -0.17, 0, 0.1, 0.06);
    return [lg, ph];
  });
  portrait = false;
  shade(o, 0, 0, 0.9, 1.15, 0.02);

  o.happyUntil = 0;
  o.followUntil = 0;
  o.tick = (t, moving, rain, sleep) => {
    const happy = t < o.happyUntil;
    leafHat.visible = !!rain;
    body.position.y = sleep
      ? 0.24 + 0.014 * sin(t * 2)
      : 0.34 + (happy ? 0.12 * abs(sin(t * 11)) : moving ? 0.035 * abs(sin(t * 12)) : 0.015 * sin(t * 3.2));
    head.rotation.x = sleep ? 0.28 : happy ? -0.18 + 0.15 * sin(t * 10) : moving ? 0.08 : 0.14 * sin(t * 2.2);
    head.rotation.z = happy ? 0.16 * sin(t * 9) : 0.05 * sin(t * 2);
    tail.rotation.z = sin(t * (happy ? 15 : 6)) * 0.55;
    for (const [lg, ph] of legs) {
      lg.rotation.x = sleep ? -0.6 : moving || happy ? 0.55 * sin(t * 13 + ph) : 0;
    }
  };
  return o;
}

function buildCapybara(parent) {
  portrait = true;
  const o = group(parent);
  const fur = 0x8e6447, dark = 0x5c3f2c;
  ball(o, fur, 0, 0.25, 0, 0.58, 0.48, 0.92);
  const head = group(o, 0, 0.44, 0.42);
  box(head, fur, 0, 0, 0.08, 0.34, 0.32, 0.48, 0.12);
  ball(head, dark, 0, -0.02, 0.31, 0.14, 0.09, 0.08);
  for (const s of [-1, 1]) {
    box(head, ink, s * 0.16, 0.06, 0.09, 0.02, 0.03, 0.11, 0.01);
    ball(head, dark, s * 0.14, 0.18, -0.08, 0.09, 0.08, 0.06);
  }
  // 头顶稳稳一颗鲜黄小柚子
  const yuzu = group(head, 0, 0.23, 0.04);
  ball(yuzu, yolk, 0, 0.06, 0, 0.19, 0.17, 0.19);
  ball(yuzu, leaf, 0.06, 0.16, 0, 0.09, 0.04, 0.06);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    head.rotation.x = happy ? -0.14 + 0.12 * sin(t * 7) : 0.05 * sin(t * 1.4);
    yuzu.rotation.y = t * (happy ? 2.5 : 0.4);
  };
  return o;
}

function buildDeer(parent) {
  portrait = true;
  const o = group(parent);
  const coat = 0xc98a55, creamCol = 0xfff2d2;
  const body = group(o, 0, 0.8, 0);
  ball(body, coat, 0, 0, 0, 0.48, 0.46, 0.96);
  // 背部奶油梅花点
  for (const [sx, sz] of [[-0.14, -0.15], [0.14, -0.08], [-0.12, 0.12], [0.15, 0.16], [0, -0.26], [0.02, 0.02]])
    ball(body, creamCol, sx, 0.21, sz, 0.08, 0.04, 0.08);
  ball(body, creamCol, 0, 0.08, -0.49, 0.13, 0.14, 0.12);
  const neck = group(body, 0, 0.22, 0.38);
  cyl(neck, coat, 0, 0.22, 0.05, 0.18, 0.46);
  const head = group(neck, 0, 0.44, 0.12);
  ball(head, coat, 0, 0, 0.08, 0.28, 0.26, 0.42);
  ball(head, ink, 0, -0.02, 0.29, 0.06);
  for (const s of [-1, 1]) {
    ball(head, ink, s * 0.12, 0.04, 0.14, 0.036);
    const ear = group(head, s * 0.14, 0.12, -0.04);
    ear.rotation.z = -s * 0.55;
    ball(ear, coat, 0, 0.07, 0, 0.09, 0.18, 0.06);
    // 小鹿角
    rod(head, bark, [s * 0.07, 0.12, -0.02], [s * 0.15, 0.34, -0.06], 0.028);
    rod(head, bark, [s * 0.11, 0.23, -0.04], [s * 0.18, 0.28, 0.04], 0.022);
  }
  const legs = [[-0.15, 0.3, 1], [0.15, 0.3, -1], [-0.15, -0.3, -1], [0.15, -0.3, 1]].map(([lx, lz, ph]) => {
    const lg = group(o, lx, 0.65, lz);
    cyl(lg, coat, 0, -0.32, 0, 0.085, 0.65, 0.78);
    return [lg, ph];
  });
  portrait = false;
  shade(o, 0, 0, 0.9, 1.3, 0.02);
  o.happyUntil = 0;
  o.tick = (t, moving) => {
    const happy = t < o.happyUntil;
    body.position.y = 0.8 + (happy ? 0.12 * abs(sin(t * 9)) : 0.02 * sin(t * 2.4));
    head.rotation.y = happy ? 0.25 * sin(t * 5) : 0.28 * sin(t * 1.1);
    head.rotation.x = happy ? -0.18 : 0.08 * sin(t * 1.8);
    for (const [lg, ph] of legs) lg.rotation.x = moving ? 0.42 * sin(t * 6.5 + ph) : 0;
  };
  return o;
}

function buildDuck(parent, greenHead) {
  portrait = true;
  const o = group(parent);
  ball(o, greenHead ? cream : yolk, 0, 0.12, 0, 0.26, 0.2, 0.38);
  ball(o, greenHead ? teal : yolk, 0, 0.28, 0.16, 0.2, 0.19, 0.2);
  box(o, red, 0, 0.26, 0.28, 0.11, 0.05, 0.13, 0.02);
  for (const s of [-1, 1]) ball(o, ink, s * 0.075, 0.31, 0.22, 0.026);
  portrait = false;
  return o;
}

function logFauna(id) {
  if (!state.fauna) state.fauna = {};
  const first = !state.fauna[id];
  state.fauna[id] = (state.fauna[id] || 0) + 1;
  save();
  return first;
}

function faunaPosition(id) {
  if (!parkState) return [PARK_X, PARK_Z];
  if (id === "caicaibei") return [parkState.elephant.position.x, parkState.elephant.position.z];
  if (id === "zhupi") return [parkState.pig.position.x, parkState.pig.position.z];
  if (id === "youpi") return [-147, -19.89];
  if (id === "youdun") return [57.5, 13.8];
  if (id === "taitai") return [parkState.deer.position.x, parkState.deer.position.z];
  return [62.8, 17];
}

function faunaBook() {
  const f = state.fauna || {};
  const found = faunaMeta.filter(([id]) => f[id] > 0).length;
  const rows = faunaMeta.map(([id, name, kind, where, noteText]) => {
    const count = f[id] || 0;
    return [
      `${count ? "★" : "☆"} ${name}（${kind}）· ${count ? "互动 " + count + " 次" : "尚未结识"}`,
      () => {
        const [tx, tz] = faunaPosition(id);
        panel(
          `${name} · ${kind}`,
          `<p><strong>常在位置：</strong>${where}</p><p>${noteText}</p><p>${count ? `已经一起玩过 ${count} 次。` : "去打个招呼就能点亮这页手账。"}</p>`,
          [
            ["带路去找它", () => { exit(); pin(name, tx, tz, true); }],
            ["返回生物手账", faunaBook],
          ],
        );
      },
    ];
  });
  panel(
    `柚灯生物手账 · ${found} / ${faunaMeta.length}`,
    "在动物口袋公园和街巷里结识动物伙伴，投喂或互动即可点亮图鉴。",
    rows,
  );
}

function animalPark() {
  const p = cell(PARK_X, PARK_Z);
  // 宽阔公园主草坪与碎石散步道（草丛定点放在边角，避免落进水池与路面）
  grass(PARK_X, PARK_Z, 36, 18.5, 0);
  for (const [bx, bz] of [
    [33.5, 19.5], [34.2, 15.8], [44.2, 11.2], [53.6, 11.4],
    [64.5, 11.6], [64.6, 21.8], [35.5, 22.4], [52.6, 21.2],
  ]) {
    mesh(p, tuft, pick([leaf, 0x92b546, 0x77a254]), bx, 0.2, bz, 1.15, 0.56, 0.8, "canopy");
    ball(p, pick([cream, rose, yolk]), bx + 0.16, 0.45, bz + 0.08, 0.16);
    ball(p, pick([cream, rose, yolk]), bx - 0.18, 0.44, bz - 0.08, 0.15);
  }
  flat(p, 0xe8d5b3, PARK_X, 0.082, 23.6, 33, 0.03, 2.6, "paving");
  flat(p, 0xe8d5b3, PARK_X, 0.082, 17.5, 4.2, 0.03, 13, "paving");
  flat(p, 0xe8d5b3, 42.2, 0.082, 18.2, 5.4, 0.03, 3.6, "paving");
  // 低矮原木围栏（(x,z) 为起点，dir 为弧度；南北各留 6m 宽敞入口）
  for (const [fx, fz, fl, dir] of [
    [31.5, 25, 14.5, 0],
    [52, 25, 14.5, 0],
    [31.5, 7, 14.5, 0],
    [52, 7, 14.5, 0],
    [31.5, 25, 18, P / 2],
    [66.5, 25, 18, P / 2],
  ]) fence(p, fx, fz, fl, dir);
  // 公园边缘环绕树荫（放在围栏四角，中央通透）
  for (const [tx, tz, th] of [
    [33.2, 8.6, 5.4],
    [64.8, 8.6, 5.2],
    [33.2, 23.2, 4.8],
    [64.8, 23.2, 5.0],
  ]) grove(tx, tz, th);
  // 南门木拱门牌坊
  for (const s of [-1, 1]) {
    cyl(p, wood, PARK_X + s * 2.5, 1.85, 24.8, 0.24, 3.7);
    planter(p, PARK_X + s * 3.4, 0, 24.6, 0.56, rust);
    lamp(p, PARK_X + s * 2.1, 3.18, 24.95, 0.34);
  }
  box(p, oak, PARK_X, 3.62, 24.8, 5.8, 0.36, 0.5, 0.06, "wood");
  sign(p, "柚灯动物园 · 踩踩背与猪皮", PARK_X, 3.62, 25.1, 4.4, 0.62, "#245f59", "#fff7d9");
  // 入口「萌宠零食摊」与「生物手账」木牌
  lodge(
    43.2,
    23.1,
    "萌宠零食车",
    [
      ["胡萝卜条", 2],
      ["甜苹果", 3],
      ["小鱼干", 2],
    ],
    yolk,
    0,
    24,
  );
  cyl(p, wood, 54.4, 0.72, 23.6, 0.12, 1.44);
  sign(p, "生物手账", 54.4, 1.24, 23.72, 1.38, 0.54, "#8e4d2e", "#fff7df");
  action(54.4, 23.8, "查看生物手账", faunaBook, 2.2);

  // 北侧开放木质观景避雨长廊
  const pav = group(p, 49, 0, 9.4);
  for (const sx of [-4.4, 0, 4.4])
    for (const sz of [-1.2, 1.2]) cyl(pav, wood, sx, 1.45, sz, 0.15, 2.9);
  box(pav, oak, 0, 2.96, 0, 9.8, 0.24, 3.2, 0.05, "wood");
  lamp(pav, -2.2, 2.65, 0.9, 0.3);
  lamp(pav, 2.2, 2.65, 0.9, 0.3);
  bench(p, 46.8, 9.6);
  bench(p, 51.2, 9.6);
  action(49, 10.6, "长廊歇脚看动物", () => {
    pose("sit", 5);
    tell("坐在长廊下看踩踩背和猪皮，微风很轻。");
  }, 2.1);

  // 西园：踩踩背的大木棚 + 草编按摩垫
  const shed = group(p, 35.8, 0, 12.2);
  for (const sx of [-2.4, 2.4])
    for (const sz of [-1.8, 1.8]) cyl(shed, bark, sx, 1.7, sz, 0.18, 3.4);
  box(shed, oak, 0, 3.48, 0, 5.6, 0.28, 4.3, 0.06, "wood");
  lamp(shed, 0, 3.16, 1.4, 0.35);
  box(p, 0xe8c987, 42.1, 0.11, 18.2, 2.8, 0.06, 1.9, 0.03, "felt");
  box(p, red, 42.1, 0.145, 18.2, 2.4, 0.025, 0.25, 0.01);
  // 中园：猪皮小木屋与沙坑
  const sty = group(p, 47.6, 0, 13.3);
  box(sty, cream, 0, 0.56, 0, 1.8, 1.1, 1.5, 0.06, "wood");
  gable(sty, 0, 1.12, 0, 2.0, 1.7, 0.65, cream, red);
  box(sty, ink, 0, 0.42, 0.74, 0.72, 0.78, 0.08, 0.03);
  block(47.6, 13.3, 1.85, 1.55);
  flat(p, 0xe8c796, 50.6, 0.086, 14.5, 2.6, 0.04, 2.1);
  // 东园：水豚温泉池 + 荷花鸭塘
  box(p, 0xbdb3a1, 57.5, 0.18, 13.8, 4.4, 0.36, 3.5, 0.14);
  box(p, 0x62c5be, 57.5, 0.26, 13.8, 3.7, 0.22, 2.8, 0.06, "water");
  block(57.5, 13.8, 4.2, 3.3);
  const steam = [0, 1, 2].map((i) => {
    const b = ball(outside, 0xffffff, 57.5 + (i - 1) * 0.55, 0.65 + i * 0.2, 13.8, 1);
    b.scale.setScalar(0.14);
    return b;
  });
  box(p, 0xa8b48e, 62.8, 0.1, 17, 4.8, 0.2, 4.2, 0.12);
  box(p, 0x5bb2c7, 62.8, 0.16, 17, 4.1, 0.12, 3.5, 0.05, "water");
  block(62.8, 17, 4.5, 3.8);
  for (const [lx, lz] of [[61.8, 16.1], [63.7, 17.8], [62.4, 18.1]]) {
    cyl(p, 0x5a9e5b, lx, 0.23, lz, 0.56, 0.03, 1, "canopy", 10);
    ball(p, rose, lx + 0.08, 0.28, lz, 0.16, 0.12, 0.16);
  }

  // 创建全部动物角色（挂到 outside 便于动态巡游与实时动画）
  const elephant = buildElephant(outside);
  at(elephant, 38.6, 0.09, 16.8);
  elephant.rotation.y = 0.7;

  const pig = buildPig(outside);
  at(pig, 49.4, 0.09, 17.2);

  const capy = buildCapybara(outside);
  at(capy, 57.5, 0.12, 13.8);
  capy.rotation.y = -0.5;

  const deer = buildDeer(outside);
  at(deer, 56.6, 0.09, 20.6);

  const ducks = [buildDuck(outside, false), buildDuck(outside, true)];

  // 固定区域动物交互
  action(57.5, 15.8, "摸摸水豚 · 柚墩墩", () => {
    capy.happyUntil = elapsed + 3.2;
    pose("wave", 1.8);
    fx("card");
    const first = logFauna("youdun");
    tell(first ? "结识水豚「柚墩墩」！它头顶的柚子稳稳当当。" : "柚墩墩眯眼点了点头，头顶的柚子纹丝不动。");
  }, 2.4);

  action(62.8, 19.2, "喂荷塘小鸭", () => {
    pose("wave", 1.8);
    fx("bell");
    const first = logFauna("ducks");
    tell(first ? "结识了荷塘小鸭！两只鸭子欢快地游过来画了个圈。" : "嘎嘎两声，小鸭在睡莲边溅起一串水花。");
  }, 2.5);

  parkState = { elephant, pig, capy, deer, ducks, steam };
}

function interactElephant() {
  const el = parkState.elephant;
  const foods = ["甜苹果", "胡萝卜条", "柚子", "豆乳面包"].filter((k) => (state.item[k] || 0) > 0);
  const feedName = foods[0];
  panel(
    "大象 · 踩踩背",
    "灰蓝色的大象踩踩背正慢悠悠扇着耳朵。旁边铺着一块暖暖的草编按摩垫。",
    [
      [
        "请踩踩背松松肩（15 分钟）",
        () => {
          el.massageUntil = elapsed + 4.5;
          el.sprayStart = elapsed;
          pose("sit", 3.2);
          tickClock(0.25);
          fx("card");
          const first = logFauna("caicaibei");
          if (!state.item["踩踩背纪念章"]) mark("踩踩背纪念章");
          tell(
            first
              ? "踩踩背轻手轻脚地帮你松了松肩，还送了你一枚「踩踩背纪念章」！"
              : "踩踩背轻手轻脚地帮你松了松肩，浑身轻松多了！",
          );
          exit();
        },
      ],
      [
        feedName ? `喂它吃 ${feedName}（余 ${state.item[feedName]}）` : "摸摸长鼻子（可先在门口零食车买胡萝卜）",
        () => {
          if (feedName) state.item[feedName]--;
          el.happyUntil = elapsed + 4;
          el.sprayStart = elapsed;
          pose("wave", 2);
          fx("bell");
          logFauna("caicaibei");
          tell(feedName ? `踩踩背卷起长鼻子接过${feedName}，开心地喷出一串小水花！` : "踩踩背用长鼻子轻轻碰了碰你的手心。");
          exit();
        },
      ],
      ["查看生物手账", faunaBook],
    ],
  );
}

function interactPig() {
  const pig = parkState.pig;
  const foods = ["豆乳面包", "甜苹果", "胡萝卜条", "柚子"].filter((k) => (state.item[k] || 0) > 0);
  const feedName = foods[0];
  const eveningVisit = state.time >= 16.5 && state.time < 20.5 && pig.position.x < -100;
  panel(
    "小猪 · 猪皮",
    eveningVisit
      ? "傍晚猪皮又溜达到 16 号门前，正和橘猫「柚皮」面对面贴贴！"
      : "粉扑扑的小猪猪皮系着青绿领巾，摇着螺旋小尾巴仰头看你。",
    [
      [
        "摸摸猪皮并喊它一起散步",
        () => {
          pig.happyUntil = elapsed + 3.2;
          pig.followUntil = elapsed + 45;
          pose("wave", 1.8);
          fx("cat");
          const first = logFauna("zhupi");
          tell(first ? "结识自由小猪「猪皮」！它哼唧着跟在你身后散步了。" : "猪皮哼唧两声原地转圈，颠颠地跟在你身后！");
          exit();
        },
      ],
      [
        feedName ? `喂它一块 ${feedName}（余 ${state.item[feedName]}）` : "给它挠挠小肚皮",
        () => {
          if (feedName) state.item[feedName]--;
          pig.happyUntil = elapsed + 4;
          pig.followUntil = elapsed + 75;
          pose("wave", 2);
          fx("card");
          logFauna("zhupi");
          tell(feedName ? `猪皮大口吃掉${feedName}，开心得一路小跑跟着你！` : "猪皮舒服地哼哼两声，小卷尾甩成了风车。");
          exit();
        },
      ],
      ["查看生物手账", faunaBook],
    ],
  );
}

function interactDeer() {
  const deer = parkState.deer;
  deer.happyUntil = elapsed + 3.2;
  pose("wave", 1.8);
  fx("card");
  const first = logFauna("taitai");
  tell(first ? "结识梅花鹿「苔苔」！它好奇地凑近嗅了嗅你的手。" : "苔苔轻快地跳了一步，眨着大眼睛看你。");
}

function parkOptions() {
  if (!parkState || state.inRoom || state.layer || aboard) return [];
  const list = [];
  const { elephant, pig, deer } = parkState;
  if (distance(elephant.position) < 3.4)
    list.push({ x: elephant.position.x, z: elephant.position.z, name: "跟大象踩踩背玩", fn: interactElephant });
  if (distance(pig.position) < 2.3)
    list.push({ x: pig.position.x, z: pig.position.z, name: "摸摸小猪猪皮", fn: interactPig });
  if (distance(deer.position) < 2.4)
    list.push({ x: deer.position.x, z: deer.position.z, name: "喂梅花鹿苔苔", fn: interactDeer });
  return list;
}

function moveAnimal(obj, tx, tz, speed, dt) {
  const dx = tx - obj.position.x, dz = tz - obj.position.z;
  const dist = hypot(dx, dz);
  if (dist > 18) {
    obj.position.x = tx;
    obj.position.z = tz;
    return false;
  }
  if (dist < 0.12) return false;
  const stepDist = min(dist, speed * dt);
  obj.position.x += (dx / dist) * stepDist;
  obj.position.z += (dz / dist) * stepDist;
  const targetRot = atan2(dx, dz);
  const diff = targetRot - obj.rotation.y;
  obj.rotation.y += atan2(sin(diff), cos(diff)) * min(1, dt * 8);
  return true;
}

function tickPark(dt) {
  if (!parkState) return;
  const t = elapsed, rain = state.weather === 1, night = state.time >= 21 || state.time < 6;
  const { elephant, pig, capy, deer, ducks, steam } = parkState;

  // 1. 大象踩踩背：按摩时站在草垫西侧面向垫子，雨天回棚下，晴天在西草坪慢步
  let ex = 38.4 + sin(t * 0.24) * 1.9, ez = 16.8 + cos(t * 0.19) * 1.4;
  if (t < elephant.massageUntil) { ex = 39.2; ez = 18.0; }
  else if (rain) { ex = 35.8; ez = 12.6; }
  else if (night && t >= elephant.happyUntil) { ex = 36.2; ez = 13.0; }
  const elMove = moveAnimal(elephant, ex, ez, 1.35, dt);
  if (t < elephant.massageUntil) {
    const faceMat = atan2(42.1 - elephant.position.x, 18.2 - elephant.position.z);
    elephant.rotation.y += atan2(sin(faceMat - elephant.rotation.y), cos(faceMat - elephant.rotation.y)) * min(1, dt * 6);
  }
  elephant.tick(t, dt, elMove, rain, night);

  // 2. 小猪猪皮：喂后跟走 / 傍晚去 16 号陪柚皮贴贴 / 白天公园撒欢 / 夜晚回小屋
  let pigMove = false, pigSleep = false;
  const following = t < pig.followUntil && !state.inRoom && !state.layer && !aboard;
  if (following) {
    const dx = state.x - pig.position.x, dz = state.z - pig.position.z, dist = hypot(dx, dz);
    if (dist > 28) {
      pig.followUntil = 0;
    } else if (dist > 1.75) {
      pigMove = moveAnimal(pig, state.x - (dx / dist) * 1.4, state.z - (dz / dist) * 1.4, dist > 4 ? 3.8 : 2.35, dt);
    } else {
      const lookHero = atan2(dx, dz);
      pig.rotation.y += atan2(sin(lookHero - pig.rotation.y), cos(lookHero - pig.rotation.y)) * min(1, dt * 6);
    }
  } else if (state.time >= 16.5 && state.time < 20.5) {
    // 傍晚在 16 号门前找橘猫「柚皮」贴贴
    pigMove = moveAnimal(pig, -145.9 + sin(t * 0.6) * 0.35, -19.25 + cos(t * 0.5) * 0.25, 1.8, dt);
    if (!pigMove) pig.rotation.y = -1.2;
  } else if (night) {
    pigMove = moveAnimal(pig, 49.4, 14.3, 1.5, dt);
    pigSleep = !pigMove;
  } else {
    const px = 49.4 + sin(t * 0.48) * 3.1, pz = 17.6 + cos(t * 0.37) * 2.2;
    pigMove = moveAnimal(pig, px, pz, 1.6, dt);
  }
  pig.tick(t, pigMove, rain, pigSleep);

  // 3. 水豚与温泉蒸汽（轻盈小水雾珠）
  capy.tick(t);
  for (let i = 0; i < steam.length; i++) {
    const phase = (t * 0.42 + i * 0.33) % 1;
    steam[i].position.y = 0.52 + phase * 0.85;
    steam[i].scale.setScalar(0.12 + 0.09 * sin(phase * P));
  }

  // 4. 梅花鹿踱步
  const deerMove = moveAnimal(deer, 57.0 + sin(t * 0.28) * 2.6, 20.6 + cos(t * 0.22) * 1.3, 1.15, dt);
  deer.tick(t, deerMove);

  // 5. 荷塘小鸭游水画圈
  for (let i = 0; i < ducks.length; i++) {
    const ang = t * (0.45 + i * 0.14) + i * P;
    const rx = 1.25 - i * 0.32, rz = 0.95 - i * 0.2;
    const dx = 62.8 + cos(ang) * rx, dz = 17 + sin(ang) * rz;
    at(ducks[i], dx, 0.21 + 0.015 * sin(t * 4 + i), dz);
    ducks[i].rotation.y = atan2(-sin(ang) * rx, cos(ang) * rz);
  }
}
