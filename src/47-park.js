// 柚灯立体生态动物园（南北双园 ~2,000㎡ · 6 大地域微生态 · 2.2m 高架长颈鹿栈台 · 16 种全可交互动物）
const PARK_X = 52, PARK_Z = 20.5;
const NORTH_PARK_X = 52, NORTH_PARK_Z = -20;

// 2.2m 高架观景木栈台与缓坡木梯高度函数（被 46-relief.js footY 调用）
function parkDeckY(x, z) {
  // 平台主体：x∈[32.6, 38.6], z∈[24.0, 29.6]
  if (x >= 32.5 && x <= 38.7 && z >= 23.9 && z <= 29.7) return 2.2;
  // 东侧缓坡木梯：x∈[38.6, 45.2], z∈[25.4, 28.6]
  if (x > 38.6 && x <= 45.3 && z >= 25.3 && z <= 28.7)
    return 2.2 * clamp((45.2 - x) / (45.2 - 38.6), 0, 1);
  return 0;
}

const faunaMeta = [
  // 南园 · 草原萌宠与南半球水泽
  ["caicaibei", "踩踩背", "亚洲象", "南园西草原", "爱扇大耳朵、帮街坊轻踩松肩，雨天躲在木棚下甩水珠。"],
  ["gaogao", "高高", "长颈鹿", "南园高架观景台", "走上 2.2 米木栈台正好与它平视，低头吃嫩叶时会轻蹭手心。"],
  ["zhupi", "猪皮", "小猪", "南园中央 / 傍晚去 16 号", "和橘猫柚皮齐名的自由小猪，喂完零食会颠颠地跟你散步，雨天戴小荷叶帽。"],
  ["maoqiu", "毛球", "安第斯羊驼", "南园阳光草坪", "圆滚滚奶油卷毛，梳毛开心时会连蹦三下、调皮吐出一串亮晶晶泡泡。"],
  ["rabbits", "三只垂耳兔", "垂耳兔", "南园兔兔草丘", "住在小木洞草丘边，听见胡萝卜脆响会三只一起蹦跳围拢过来。"],
  ["youdun", "柚墩墩与小橘", "南美水豚一家", "南园温泉石池", "大水豚顶大柚子、小水豚顶小橘子，泡在冒热气的石池里稳如泰山。"],
  ["qiaoqiao", "敲敲", "海獭", "南园荷塘栈桥", "最爱在木桩旁仰泳拍肚皮，递给它一枚贝壳就会叮叮当当敲起来。"],
  ["ducks", "荷塘小鸭", "水鸭", "南园荷花塘", "一黄一绿两只圆滚滚小鸭，顺着栈桥在睡莲间慢悠悠画圈。"],
  ["flamingos", "粉红火烈鸟", "热带火烈鸟", "南园东浅滩", "三只优雅单脚站立的粉红火烈鸟，投喂小虾后会同步展翅轻舞。"],
  ["pingping", "平平", "澳洲鸭嘴兽", "南园鹅卵石溪湾", "来自南半球的珍稀萌宠，宽扁鸭嘴加扁尾巴，轻点水面就翻身仰泳。"],
  ["penguins", "摇摇与晃晃", "冰岩企鹅", "南园东南冰岩池", "金眉跳岩企鹅与毛绒幼崽，抛一条小银鱼就会拍翅冲过来并滑下冰岩。"],
  // 北园 · 竹林山地与地域奇珍
  ["tuantuan", "团团", "中国大熊猫", "北园青竹林", "四川竹林里的黑白滚滚，递一根鲜竹笋就会抱在怀里幸福打滚。"],
  ["hongdou", "红豆", "小熊猫", "北园高木栖架", "蓬松条纹大尾巴，举起甜苹果就会沿着斜木桥溜下来双爪站立讨食。"],
  ["tiaotiao", "条条", "马达加斯加环尾狐猴", "北园猴面包树石台", "高翘黑白环纹长尾，最经典的名场面是张开双臂盘腿面朝太阳打坐！"],
  ["taitai", "苔苔与小鹿", "东亚梅花鹿", "北园秋枫坡", "一大一小两只背带奶油斑点的梅花鹿，喂食后会像奈良鹿一样鞠躬点头。"],
  ["kiwi", "毛猕猴", "新西兰奇异鸟", "北园蕨类苔藓林", "罕见圆绒毛无翅长嘴萌鸟，撒一小撮苔藓虫干就会嗒嗒啄食吹起清脆哨音。"],
  ["gugu", "咕咕", "树屋猫头鹰", "北园树洞灯塔", "白天眯眼打盹，天黑树屋亮灯后睁大金黄圆眼，爱分享城里今晚的小道消息。"],
  // 井巷老朋友
  ["youpi", "柚皮", "橘猫", "井巷 16 号门前", "最爱眯眼打呼噜，傍晚常常等猪皮过来面对面贴贴。"],
];

let parkState = null;

// ======================== 动物程序化建模（绘本低多边形画风） ========================

function buildElephant(parent) {
  portrait = true;
  const o = group(parent);
  const slate = 0x7e99ab, belly = 0xa9bfcc, earIn = 0xe8b7a5, tusk = 0xfff5dc;
  const body = group(o, 0, 1.12, 0);
  ball(body, slate, 0, 0.08, -0.05, 1.48, 1.32, 1.88);
  ball(body, belly, 0, -0.18, 0.02, 1.16, 0.88, 1.46);
  box(body, red, 0, 0.68, -0.04, 1.18, 0.12, 1.05, 0.05, "felt");
  box(body, yolk, 0, 0.72, -0.04, 1.22, 0.07, 0.34, 0.03, "felt");
  box(body, teal, 0, 0.71, -0.34, 1.21, 0.06, 0.14, 0.02, "felt");
  box(body, teal, 0, 0.71, 0.26, 1.21, 0.06, 0.14, 0.02, "felt");
  const bird = group(body, 0.18, 0.84, -0.1);
  ball(bird, yolk, 0, 0.08, 0, 0.22, 0.19, 0.27);
  ball(bird, red, 0, 0.1, 0.14, 0.07, 0.05, 0.09);
  for (const s of [-1, 1]) ball(bird, ink, s * 0.06, 0.12, 0.09, 0.03);
  const head = group(body, 0, 0.36, 0.92);
  ball(head, slate, 0, 0.06, 0.04, 1.06, 0.98, 0.98);
  for (const s of [-1, 1]) {
    ball(head, ink, s * 0.29, 0.15, 0.44, 0.085, 0.1, 0.06);
    ball(head, milk, s * 0.31, 0.18, 0.47, 0.03);
    ball(head, earIn, s * 0.34, 0.02, 0.42, 0.12, 0.07, 0.04);
    const iv = group(head, s * 0.24, -0.18, 0.44);
    iv.rotation.x = 0.52;
    iv.rotation.z = -s * 0.18;
    cyl(iv, tusk, 0, -0.14, 0, 0.11, 0.32, 0.35);
  }
  const ears = [-1, 1].map((s) => {
    const e = group(head, s * 0.46, 0.08, -0.05);
    ball(e, slate, s * 0.36, -0.02, -0.04, 0.72, 0.92, 0.18);
    ball(e, earIn, s * 0.34, -0.04, 0.03, 0.5, 0.68, 0.1);
    return [e, s];
  });
  const trunk = [];
  let tp = group(head, 0, -0.1, 0.48);
  for (let i = 0; i < 4; i++) {
    const seg = group(tp, 0, i ? -0.24 : 0, i ? 0.04 : 0);
    const r = 0.28 - i * 0.045;
    ball(seg, slate, 0, -0.12, 0.03, r, 0.31, r);
    trunk.push(seg);
    tp = seg;
  }
  const tail = group(body, 0, 0.02, -0.92);
  rod(tail, slate, [0, 0, 0], [0, -0.45, -0.18], 0.07);
  ball(tail, ink, 0, -0.48, -0.2, 0.14, 0.16, 0.14);
  const legs = [[-0.42, 0.5, 1], [0.42, 0.5, -1], [-0.42, -0.52, -1], [0.42, -0.52, 1]].map(([lx, lz, ph]) => {
    const lg = group(o, lx, 0.62, lz);
    cyl(lg, slate, 0, -0.26, 0, 0.36, 0.64, 0.9);
    for (let k = -1; k <= 1; k++) ball(lg, tusk, k * 0.09, -0.55, 0.15, 0.075);
    return [lg, ph, lz > 0];
  });
  const drops = [];
  for (let i = 0; i < 8; i++) {
    const sp = ball(o, i % 2 ? 0x9ce2f0 : cream, 0, 1.5, 1.5, 1);
    sp.visible = false;
    drops.push(sp);
  }
  portrait = false;
  shade(o, 0, 0, 2.6, 3.1, 0.03);
  o.happyUntil = 0;
  o.massageUntil = 0;
  o.sprayStart = -99;
  o.tick = (t, moving, rain, night) => {
    const massaging = t < o.massageUntil;
    const happy = t < o.happyUntil || massaging;
    const sleep = night && !happy && !moving;
    body.position.y = sleep ? 0.84 + 0.025 * sin(t * 1.4) : 1.12 + (massaging ? 0.07 * abs(sin(t * 7)) : 0.025 * sin(t * 2.1));
    head.rotation.x = sleep ? 0.25 : happy ? -0.16 + 0.1 * sin(t * 6) : 0.04 * sin(t * 1.6);
    head.rotation.y = sleep ? 0 : 0.18 * sin(t * 0.9);
    bird.position.y = 0.84 + (happy ? 0.1 * abs(sin(t * 8)) : 0.02 * sin(t * 3));
    for (const [e, s] of ears) {
      const flap = happy ? 0.42 * sin(t * 7.5) : sleep ? 0.04 * sin(t * 1.2) : 0.16 * sin(t * 2.1);
      e.rotation.y = s * (-0.28 + flap);
    }
    for (let i = 0; i < trunk.length; i++) {
      trunk[i].rotation.x = happy ? -0.34 - 0.18 * sin(t * 7 + i * 0.5)
        : rain ? -0.15 + 0.16 * sin(t * 4.5 + i * 0.4)
        : sleep ? 0.22 + 0.05 * sin(t * 1.4 + i)
        : 0.08 + 0.11 * sin(t * 1.8 + i * 0.6);
    }
    tail.rotation.z = 0.24 * sin(t * (happy ? 6 : 2.5));
    for (const [lg, ph, frontLeg] of legs) {
      if (sleep) { lg.rotation.x = frontLeg ? -0.55 : 0.55; lg.position.y = 0.42; }
      else if (massaging && frontLeg) {
        const lift = max(0, sin(t * 7.5 + (ph > 0 ? 0 : P)));
        lg.rotation.x = -0.68 * lift;
        lg.position.y = 0.62 + 0.22 * lift;
      } else {
        lg.rotation.x = moving ? 0.34 * sin(t * 4.2 + ph) : 0;
        lg.position.y = 0.62;
      }
    }
    const age = t - o.sprayStart, spraying = age >= 0 && age < 2.2;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      if (!spraying) { d.visible = false; continue; }
      const p = (age * 1.15 + i * 0.12) % 1;
      d.visible = true;
      d.position.set((i - 3.5) * 0.18 * p, 1.55 + p * 0.95 - p * p * 1.15, 1.45 + p * 0.95);
      d.scale.setScalar(0.11 * max(0.25, 1.1 - p * 0.8));
    }
  };
  return o;
}

function buildGiraffe(parent) {
  portrait = true;
  const o = group(parent);
  const gold = 0xf2c66d, spot = 0x9e582c;
  const body = group(o, 0, 1.75, 0);
  ball(body, gold, 0, 0, 0, 0.82, 0.72, 1.38);
  for (const [sx, sy, sz] of [[-0.36, 0.12, -0.25], [0.36, 0.08, 0.15], [-0.34, -0.05, 0.3], [0.32, 0.18, -0.35], [0, 0.34, 0.1]])
    ball(body, spot, sx, sy, sz, 0.18, 0.14, 0.22);
  // 修长脖颈与头部（总高 ~4.1m，与 2.2m 观景台玩家齐平）
  const neck = group(body, 0, 0.25, 0.56);
  cyl(neck, gold, 0, 0.96, 0.18, 0.27, 1.98, 0.78);
  for (let i = 0; i < 4; i++) ball(neck, spot, (i % 2 ? 1 : -1) * 0.12, 0.35 + i * 0.42, 0.2 + i * 0.02, 0.12, 0.14, 0.12);
  const head = group(neck, 0, 1.96, 0.28);
  ball(head, gold, 0, 0.04, 0.16, 0.38, 0.34, 0.62);
  ball(head, spot, 0, 0.02, 0.46, 0.16, 0.13, 0.12);
  for (const s of [-1, 1]) {
    ball(head, ink, s * 0.17, 0.11, 0.24, 0.055);
    rod(head, spot, [s * 0.09, 0.18, 0.02], [s * 0.11, 0.42, 0], 0.036);
    ball(head, spot, s * 0.11, 0.44, 0, 0.08);
    ball(head, gold, s * 0.24, 0.12, -0.04, 0.18, 0.09, 0.09);
  }
  for (const [lx, lz] of [[-0.25, 0.45], [0.25, 0.45], [-0.25, -0.45], [0.25, -0.45]]) {
    cyl(o, gold, lx, 0.88, lz, 0.14, 1.76, 0.85);
    cyl(o, spot, lx, 0.08, lz, 0.15, 0.16);
  }
  portrait = false;
  shade(o, 0, 0, 1.4, 2.0, 0.02);
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    neck.rotation.x = happy ? 0.42 + 0.08 * sin(t * 5) : 0.06 + 0.07 * sin(t * 1.1);
    head.rotation.y = happy ? 0.22 * sin(t * 4) : 0.28 * sin(t * 0.7);
    head.rotation.x = happy ? -0.25 : 0.06 * sin(t * 1.5);
  };
  return o;
}

function buildPig(parent) {
  portrait = true;
  const o = group(parent);
  const pink = 0xf5b3ad, snoutCol = 0xe88682, hoof = 0x76504a;
  const body = group(o, 0, 0.34, 0);
  ball(body, pink, 0, 0.04, 0, 0.56, 0.5, 0.78);
  ring(body, teal, 0, 0.06, 0.28, 0.23, 0.055, false);
  box(body, teal, 0, -0.07, 0.34, 0.16, 0.16, 0.08, 0.03, "felt");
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
  const leafHat = group(head, 0, 0.25, 0.02);
  cyl(leafHat, 0x5ca163, 0, 0.02, 0, 0.44, 0.04, 0.75, "canopy", 12);
  rod(leafHat, 0x457d4b, [0, 0.02, 0], [0.05, 0.12, -0.04], 0.022);
  leafHat.visible = false;
  const tail = group(body, 0, 0.08, -0.39);
  ring(tail, snoutCol, 0, 0.02, -0.04, 0.075, 0.026, false);
  const legs = [[-0.16, 0.2, 1], [0.16, 0.2, -1], [-0.16, -0.2, -1], [0.16, -0.2, 1]].map(([lx, lz, ph]) => {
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
    body.position.y = sleep ? 0.24 + 0.014 * sin(t * 2)
      : 0.34 + (happy ? 0.12 * abs(sin(t * 11)) : moving ? 0.035 * abs(sin(t * 12)) : 0.015 * sin(t * 3.2));
    head.rotation.x = sleep ? 0.28 : happy ? -0.18 + 0.15 * sin(t * 10) : moving ? 0.08 : 0.14 * sin(t * 2.2);
    head.rotation.z = happy ? 0.16 * sin(t * 9) : 0.05 * sin(t * 2);
    tail.rotation.z = sin(t * (happy ? 15 : 6)) * 0.55;
    for (const [lg, ph] of legs) lg.rotation.x = sleep ? -0.6 : moving || happy ? 0.55 * sin(t * 13 + ph) : 0;
  };
  return o;
}

function buildAlpaca(parent) {
  portrait = true;
  const o = group(parent);
  const wool = 0xfff5e2, face = 0xf2d9c2;
  const body = group(o, 0, 0.78, 0);
  ball(body, wool, 0, 0.02, 0, 0.66, 0.58, 0.96);
  ball(body, wool, 0, 0.22, -0.2, 0.52, 0.35, 0.65);
  const neck = group(body, 0, 0.24, 0.36);
  cyl(neck, wool, 0, 0.32, 0, 0.26, 0.68);
  const head = group(neck, 0, 0.64, 0.06);
  ball(head, wool, 0, 0.08, -0.02, 0.36, 0.34, 0.36);
  ball(head, face, 0, -0.02, 0.16, 0.22, 0.2, 0.24);
  for (const s of [-1, 1]) {
    ball(head, ink, s * 0.11, 0.04, 0.22, 0.038);
    ball(head, wool, s * 0.11, 0.25, -0.02, 0.08, 0.2, 0.08);
  }
  const bubbles = [0, 1, 2, 3].map(() => {
    const b = ball(o, 0xb8eef7, 0, 1.3, 0.6, 1);
    b.visible = false;
    return b;
  });
  for (const [lx, lz] of [[-0.18, 0.28], [0.18, 0.28], [-0.18, -0.28], [0.18, -0.28]])
    cyl(o, wool, lx, 0.38, lz, 0.13, 0.76);
  portrait = false;
  shade(o, 0, 0, 1.0, 1.3, 0.02);
  o.happyUntil = 0;
  o.bubbleStart = -99;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    o.position.y = 0.09 + (happy ? 0.22 * abs(sin(t * 9)) : 0);
    neck.rotation.z = happy ? 0.12 * sin(t * 7) : 0.04 * sin(t * 1.7);
    head.rotation.y = 0.24 * sin(t * 1.1);
    const age = t - o.bubbleStart;
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      if (age < 0 || age > 2.0) { b.visible = false; continue; }
      const p = (age * 1.1 + i * 0.18) % 1;
      b.visible = true;
      b.position.set((i - 1.5) * 0.12 * p, 1.45 + p * 0.5, 0.65 + p * 0.85);
      b.scale.setScalar(0.08 + 0.05 * sin(p * P));
    }
  };
  return o;
}

function buildRabbit(parent, col = 0xfff8ef) {
  portrait = true;
  const o = group(parent);
  ball(o, col, 0, 0.18, 0, 0.28, 0.26, 0.36);
  ball(o, col, 0, 0.32, 0.16, 0.24, 0.23, 0.24);
  ball(o, milk, 0, 0.18, -0.2, 0.11);
  ball(o, rose, 0, 0.31, 0.28, 0.04);
  for (const s of [-1, 1]) {
    ball(o, ink, s * 0.08, 0.35, 0.24, 0.028);
    const ear = group(o, s * 0.09, 0.42, 0.12);
    ear.rotation.z = s * 0.45;
    ball(ear, col, 0, -0.06, 0, 0.07, 0.22, 0.06);
  }
  portrait = false;
  return o;
}

function buildCapybara(parent, scale = 1, fruitCol = yolk) {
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
  const yuzu = group(head, 0, 0.23, 0.04);
  ball(yuzu, fruitCol, 0, 0.06, 0, 0.19, 0.17, 0.19);
  ball(yuzu, leaf, 0.06, 0.16, 0, 0.09, 0.04, 0.06);
  o.scale.setScalar(scale);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    head.rotation.x = happy ? -0.14 + 0.12 * sin(t * 7) : 0.05 * sin(t * 1.4);
    yuzu.rotation.y = t * (happy ? 2.5 : 0.4);
  };
  return o;
}

function buildOtter(parent) {
  portrait = true;
  const o = group(parent);
  const fur = 0x7c573c, cheek = 0xe8cfb0;
  const body = group(o, 0, 0.18, 0);
  ball(body, fur, 0, 0, 0, 0.32, 0.24, 0.72);
  ball(body, cheek, 0, -0.04, 0.12, 0.24, 0.16, 0.4);
  ball(body, fur, 0, 0.06, 0.36, 0.28, 0.24, 0.26);
  ball(body, cheek, 0, 0.02, 0.46, 0.16, 0.12, 0.1);
  ball(body, ink, 0, 0.06, 0.51, 0.05);
  for (const s of [-1, 1]) ball(body, ink, s * 0.09, 0.11, 0.46, 0.028);
  const paws = [-1, 1].map((s) => ball(body, fur, s * 0.14, 0.04, 0.22, 0.08, 0.07, 0.12));
  const shell = ball(body, 0xffe4c4, 0, 0.14, 0.2, 0.12, 0.06, 0.11);
  rod(body, fur, [0, 0, -0.34], [0, -0.02, -0.68], 0.09);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.z = happy ? P : 0.06 * sin(t * 2.4);
    body.position.y = happy ? 0.24 + 0.03 * sin(t * 7) : 0.18 + 0.02 * sin(t * 2);
    shell.visible = happy;
    for (let i = 0; i < 2; i++) paws[i].position.y = happy ? 0.14 + 0.04 * abs(sin(t * 14 + i * P)) : -0.04;
  };
  return o;
}

function buildFlamingo(parent) {
  portrait = true;
  const o = group(parent);
  const pink = 0xf47b96, beak = 0x2a2e38;
  const body = group(o, 0, 0.85, 0);
  ball(body, pink, 0, 0, 0, 0.32, 0.28, 0.48);
  const wings = [-1, 1].map((s) => {
    const w = group(body, s * 0.15, 0.04, -0.02);
    ball(w, 0xf799ae, s * 0.04, 0, 0, 0.07, 0.22, 0.42);
    return [w, s];
  });
  rod(body, pink, [0, 0.08, 0.2], [0, 0.56, 0.28], 0.075);
  ball(body, pink, 0, 0.62, 0.32, 0.17, 0.16, 0.2);
  box(body, beak, 0, 0.57, 0.44, 0.06, 0.12, 0.12, 0.02);
  cyl(o, 0xe86c82, 0, 0.42, 0, 0.04, 0.84);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t, seedOffset) => {
    const happy = t < o.happyUntil;
    body.rotation.y = happy ? 0.3 * sin(t * 5 + seedOffset) : 0.15 * sin(t * 0.9 + seedOffset);
    for (const [w, s] of wings) w.rotation.z = s * (happy ? 0.95 + 0.35 * sin(t * 10 + seedOffset) : 0.06);
  };
  return o;
}

function buildPlatypus(parent) {
  portrait = true;
  const o = group(parent);
  const fur = 0x5a4337, bill = 0x3f4752;
  const body = group(o, 0, 0.14, 0);
  ball(body, fur, 0, 0, 0, 0.38, 0.22, 0.68);
  // 标志性宽扁鸭嘴与扁平大尾巴
  box(body, bill, 0, -0.02, 0.44, 0.24, 0.07, 0.28, 0.03);
  box(body, fur, 0, -0.02, -0.5, 0.26, 0.06, 0.36, 0.03);
  for (const s of [-1, 1]) {
    ball(body, ink, s * 0.11, 0.08, 0.26, 0.03);
    box(body, bill, s * 0.22, -0.06, 0.12, 0.14, 0.03, 0.16, 0.01);
  }
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.z = happy ? P * 0.95 : 0.05 * sin(t * 3);
    body.position.y = 0.15 + (happy ? 0.05 * sin(t * 9) : 0.018 * sin(t * 2.5));
  };
  return o;
}

function buildPenguin(parent, baby = false) {
  portrait = true;
  const o = group(parent);
  const dark = baby ? 0x6b7c8a : 0x25323d, belly = 0xfffaf0;
  const body = group(o, 0, 0.36, 0);
  ball(body, dark, 0, 0, 0, 0.36, 0.56, 0.34);
  ball(body, belly, 0, -0.02, 0.09, 0.27, 0.44, 0.22);
  ball(body, dark, 0, 0.34, 0.02, 0.28, 0.26, 0.27);
  box(body, yolk, 0, 0.32, 0.19, 0.09, 0.06, 0.14, 0.02);
  for (const s of [-1, 1]) {
    ball(body, ink, s * 0.09, 0.37, 0.13, 0.03);
    if (!baby) box(body, yolk, s * 0.11, 0.43, 0.1, 0.1, 0.03, 0.04, 0.01);
    const fl = group(body, s * 0.2, 0.06, 0);
    fl.rotation.z = s * 0.25;
    box(fl, dark, 0, -0.1, 0, 0.06, 0.28, 0.12, 0.02);
  }
  for (const s of [-1, 1]) box(o, yolk, s * 0.09, 0.04, 0.06, 0.11, 0.04, 0.16, 0.01);
  if (baby) o.scale.setScalar(0.76);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t, seedOffset) => {
    const happy = t < o.happyUntil;
    body.rotation.z = sin(t * (happy ? 11 : 3.2) + seedOffset) * (happy ? 0.24 : 0.1);
    body.position.y = 0.36 + (happy ? 0.12 * abs(sin(t * 9 + seedOffset)) : 0);
  };
  return o;
}

function buildPanda(parent) {
  portrait = true;
  const o = group(parent);
  const w = 0xfffaf2, b = 0x24292e;
  const body = group(o, 0, 0.56, 0);
  ball(body, w, 0, 0, 0, 0.86, 0.88, 0.82);
  box(body, b, 0, 0.24, 0, 0.9, 0.22, 0.78, 0.09);
  const head = group(body, 0, 0.58, 0.14);
  ball(head, w, 0, 0, 0, 0.66, 0.6, 0.6);
  for (const s of [-1, 1]) {
    ball(head, b, s * 0.26, 0.28, -0.02, 0.2, 0.2, 0.14);
    ball(head, b, s * 0.16, 0.04, 0.26, 0.16, 0.13, 0.08);
    ball(head, milk, s * 0.16, 0.06, 0.3, 0.036);
    ball(body, b, s * 0.36, -0.34, 0.28, 0.26, 0.22, 0.34);
    ball(body, b, s * 0.38, 0.12, 0.26, 0.22, 0.24, 0.34);
  }
  ball(head, b, 0, -0.06, 0.32, 0.09, 0.06, 0.06);
  // 怀里抱一根翠竹
  const bamboo = cyl(body, 0x67a855, 0.12, 0.05, 0.44, 0.075, 0.75);
  bamboo.rotation.z = 0.35;
  portrait = false;
  shade(o, 0, 0, 1.35, 1.35, 0.02);
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.z = happy ? sin(t * 7) * 0.42 : sin(t * 1.4) * 0.06;
    head.rotation.x = happy ? -0.1 + 0.12 * sin(t * 9) : 0.06 * sin(t * 2.5);
    bamboo.rotation.z = 0.35 + 0.12 * sin(t * (happy ? 10 : 3));
  };
  return o;
}

function buildRedPanda(parent) {
  portrait = true;
  const o = group(parent);
  const rustFur = 0xc65a33, dark = 0x3b261d, creamCol = 0xfff3de;
  const body = group(o, 0, 0.28, 0);
  ball(body, rustFur, 0, 0, 0, 0.34, 0.3, 0.56);
  ball(body, rustFur, 0, 0.14, 0.3, 0.32, 0.28, 0.3);
  ball(body, creamCol, 0, 0.09, 0.42, 0.18, 0.13, 0.12);
  ball(body, dark, 0, 0.11, 0.48, 0.05);
  for (const s of [-1, 1]) {
    ball(body, ink, s * 0.09, 0.18, 0.42, 0.032);
    ball(body, creamCol, s * 0.13, 0.28, 0.26, 0.11, 0.12, 0.06);
    cyl(body, dark, s * 0.11, -0.18, 0.16, 0.08, 0.2);
    cyl(body, dark, s * 0.11, -0.18, -0.16, 0.08, 0.2);
  }
  const tail = group(body, 0, 0.02, -0.28);
  for (let i = 0; i < 6; i++)
    ball(tail, i % 2 ? rustFur : creamCol, 0, 0.02 * i, -0.09 * i, 0.16 - i * 0.01);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.x = happy ? -0.68 : 0.04 * sin(t * 2.2);
    body.position.y = happy ? 0.44 + 0.05 * sin(t * 10) : 0.28;
    tail.rotation.y = sin(t * (happy ? 9 : 3)) * 0.35;
  };
  return o;
}

function buildLemur(parent) {
  portrait = true;
  const o = group(parent);
  const grey = 0x9aa0a6, w = 0xfffaf2, b = 0x25292e;
  const body = group(o, 0, 0.34, 0);
  ball(body, grey, 0, 0.04, 0, 0.3, 0.42, 0.28);
  ball(body, w, 0, 0.02, 0.08, 0.22, 0.32, 0.18);
  const head = group(body, 0, 0.32, 0.04);
  ball(head, w, 0, 0, 0, 0.24, 0.22, 0.26);
  ball(head, b, 0, -0.02, 0.14, 0.08, 0.06, 0.09);
  for (const s of [-1, 1]) {
    ball(head, b, s * 0.08, 0.04, 0.1, 0.08, 0.07, 0.04);
    ball(head, yolk, s * 0.08, 0.04, 0.125, 0.036);
    ball(head, w, s * 0.11, 0.11, -0.02, 0.09, 0.09, 0.05);
  }
  const arms = [-1, 1].map((s) => {
    const a = group(body, s * 0.16, 0.14, 0.04);
    cyl(a, grey, s * 0.06, -0.1, 0, 0.06, 0.24);
    return [a, s];
  });
  // 标志性高翘黑白条纹长尾巴
  const tail = group(body, 0, -0.08, -0.14);
  for (let i = 0; i < 9; i++) {
    const p = i / 8;
    ball(tail, i % 2 ? b : w, 0, p * 0.72, -0.18 * sin(p * P * 0.85) - p * 0.1, 0.085);
  }
  portrait = false;
  shade(o, 0, 0, 0.65, 0.65, 0.02);
  o.sunUntil = 0;
  o.tick = (t) => {
    const sunning = t < o.sunUntil;
    for (const [a, s] of arms) a.rotation.z = s * (sunning ? 1.25 : 0.22 + 0.08 * sin(t * 2));
    body.position.y = sunning ? 0.28 : 0.34 + 0.02 * sin(t * 2.5);
    tail.rotation.z = sin(t * (sunning ? 2 : 4)) * 0.22;
    head.rotation.x = sunning ? -0.25 : 0.05 * sin(t * 1.6);
  };
  return o;
}

function buildDeer(parent, scale = 1) {
  portrait = true;
  const o = group(parent);
  const coat = 0xc98a55, creamCol = 0xfff2d2;
  const body = group(o, 0, 0.8, 0);
  ball(body, coat, 0, 0, 0, 0.48, 0.46, 0.96);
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
    if (scale > 0.85) {
      rod(head, bark, [s * 0.07, 0.12, -0.02], [s * 0.15, 0.34, -0.06], 0.028);
      rod(head, bark, [s * 0.11, 0.23, -0.04], [s * 0.18, 0.28, 0.04], 0.022);
    }
  }
  const legs = [[-0.15, 0.3, 1], [0.15, 0.3, -1], [-0.15, -0.3, -1], [0.15, -0.3, 1]].map(([lx, lz, ph]) => {
    const lg = group(o, lx, 0.65, lz);
    cyl(lg, coat, 0, -0.32, 0, 0.085, 0.65, 0.78);
    return [lg, ph];
  });
  o.scale.setScalar(scale);
  portrait = false;
  shade(o, 0, 0, 0.9, 1.3, 0.02);
  o.happyUntil = 0;
  o.tick = (t, moving) => {
    const happy = t < o.happyUntil;
    neck.rotation.x = happy ? 0.55 + 0.18 * sin(t * 7) : 0;
    body.position.y = 0.8 + (happy ? 0.04 * abs(sin(t * 7)) : 0.02 * sin(t * 2.4));
    head.rotation.y = happy ? 0 : 0.28 * sin(t * 1.1);
    for (const [lg, ph] of legs) lg.rotation.x = moving ? 0.42 * sin(t * 6.5 + ph) : 0;
  };
  return o;
}

function buildKiwi(parent) {
  portrait = true;
  const o = group(parent);
  const brown = 0x876348, beak = 0xe8c796;
  const body = group(o, 0, 0.24, 0);
  // 像一颗圆滚滚棕色猕猴桃 + 超长细嘴
  ball(body, brown, 0, 0.04, -0.04, 0.36, 0.34, 0.44);
  ball(body, brown, 0, 0.15, 0.18, 0.22, 0.21, 0.22);
  rod(body, beak, [0, 0.13, 0.27], [0, 0.02, 0.56], 0.028);
  for (const s of [-1, 1]) {
    ball(body, ink, s * 0.08, 0.19, 0.25, 0.028);
    cyl(o, beak, s * 0.08, 0.1, 0, 0.04, 0.18);
  }
  portrait = false;
  shade(o, 0, 0, 0.52, 0.62, 0.02);
  o.happyUntil = 0;
  o.tick = (t, moving) => {
    const happy = t < o.happyUntil;
    body.rotation.x = happy ? 0.38 * abs(sin(t * 14)) : moving ? 0.1 * sin(t * 8) : 0.05 * sin(t * 2);
    body.position.y = 0.24 + (happy ? 0.06 * abs(sin(t * 10)) : 0);
  };
  return o;
}

function buildOwl(parent) {
  portrait = true;
  const o = group(parent);
  const feather = 0x7a5f4c, chest = 0xf2e1c4;
  ball(o, feather, 0, 0.28, 0, 0.34, 0.44, 0.32);
  ball(o, chest, 0, 0.24, 0.1, 0.24, 0.3, 0.16);
  const head = group(o, 0, 0.52, 0.02);
  ball(head, feather, 0, 0, 0, 0.32, 0.28, 0.28);
  box(head, yolk, 0, -0.04, 0.16, 0.06, 0.08, 0.08, 0.01);
  const eyes = [-1, 1].map((s) => {
    ball(head, yolk, s * 0.09, 0.03, 0.13, 0.09, 0.09, 0.04);
    const pup = ball(head, ink, s * 0.09, 0.03, 0.15, 0.045, 0.045, 0.03);
    box(head, feather, s * 0.13, 0.14, 0, 0.07, 0.11, 0.05, 0.02);
    return pup;
  });
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t, night) => {
    const awake = night || t < o.happyUntil;
    head.rotation.y = awake ? 0.55 * sin(t * 1.4) : 0.05 * sin(t * 0.8);
    for (const e of eyes) e.scale.y = awake ? 1 : 0.18;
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

// ======================== 生物手账与导航定位 ========================

function logFauna(id) {
  if (!state.fauna) state.fauna = {};
  const first = !state.fauna[id];
  state.fauna[id] = (state.fauna[id] || 0) + 1;
  const total = faunaMeta.filter(([k]) => state.fauna[k] > 0).length;
  if (total >= 8 && !state.item["萌宠知音徽章"]) mark("萌宠知音徽章");
  if (total >= faunaMeta.length && !state.item["全生态探险家"]) mark("全生态探险家");
  save();
  return first;
}

function faunaPosition(id) {
  if (!parkState) return [PARK_X, PARK_Z];
  const m = {
    caicaibei: [parkState.elephant.position.x, parkState.elephant.position.z],
    gaogao: [39.5, 27.0],
    zhupi: [parkState.pig.position.x, parkState.pig.position.z],
    maoqiu: [parkState.alpaca.position.x, parkState.alpaca.position.z],
    rabbits: [54.6, 27.8],
    youdun: [61.5, 15.2],
    qiaoqiao: [62.5, 22.0],
    ducks: [66.0, 22.2],
    flamingos: [68.8, 16.2],
    pingping: [61.0, 28.4],
    penguins: [67.8, 32.4],
    tuantuan: [37.5, -16.5],
    hongdou: [44.2, -21.2],
    tiaotiao: [52.5, -19.2],
    taitai: [parkState.deer.position.x, parkState.deer.position.z],
    kiwi: [parkState.kiwi.position.x, parkState.kiwi.position.z],
    gugu: [65.2, -24.2],
    youpi: [-147, -19.89],
  };
  return m[id] || [PARK_X, PARK_Z];
}

function faunaBook() {
  const f = state.fauna || {};
  const found = faunaMeta.filter(([id]) => f[id] > 0).length;
  const rows = faunaMeta.map(([id, name, kind, where, noteText]) => {
    const count = f[id] || 0;
    return [
      `${count ? "★" : "☆"} ${name}（${kind}）· ${where}`,
      () => {
        const [tx, tz] = faunaPosition(id);
        panel(
          `${name} · ${kind}`,
          `<p><strong>生态区域：</strong>${where}</p><p>${noteText}</p><p>${count ? `已经一起互动过 ${count} 次。` : "靠近打个招呼就能点亮这一页手账！"}</p>`,
          [
            ["带路去找它", () => { exit(); pin(name, tx, tz, true); }],
            ["返回生物手账", faunaBook],
          ],
        );
      },
    ];
  });
  const aqCount = (state.aquarium || []).length;
  const aqTotal = typeof AQUA_META !== "undefined" ? AQUA_META.length : 10;
  panel(
    `柚灯生物手账 · 陆地 ${found}/${faunaMeta.length} · 水族 ${aqCount}/${aqTotal}`,
    "涵盖南北双园 6 大地域微生态、井巷萌宠与白沙水族馆。集齐 8 种获「萌宠知音徽章」，集齐全部获「全生态探险家」！",
    [
      ...(typeof aquaBook === "function" ? [[`🐟 切换查看白沙水族图鉴（馆藏 ${aqCount} / ${aqTotal}）`, aquaBook]] : []),
      ...rows,
    ],
  );
}

// ======================== 南北双园与 6 大微生态搭建 ========================

function animalPark() {
  // ---------------- 1. 南园（x: 31..73, z: 6.8..34.5，~1,160㎡） ----------------
  const ps = cell(PARK_X, PARK_Z);
  grass(PARK_X, PARK_Z, 42, 27.6, 0);
  // 南园碎石主十字步行道与草垫广场
  flat(ps, 0xe8d5b3, 52, 0.082, 20.6, 4.4, 0.03, 27.2, "paving");
  flat(ps, 0xe8d5b3, 52, 0.082, 31.8, 38, 0.03, 3.0, "paving");
  flat(ps, 0xe8d5b3, 41.8, 0.082, 16.6, 5.4, 0.03, 3.8, "paving");
  // 南园低矮原木围栏（南北各留 6m 宽主通道）
  for (const [fx, fz, fl, dir] of [
    [31, 34.4, 18, 0],
    [55, 34.4, 18, 0],
    [31, 6.8, 18, 0],
    [55, 6.8, 18, 0],
    [31, 34.4, 27.6, P / 2],
    [73, 34.4, 27.6, P / 2],
  ]) fence(ps, fx, fz, fl, dir);
  // 边缘环绕绿树与夜间暖黄矮木灯
  for (const [tx, tz, th] of [
    [32.6, 8.4, 5.6], [71.4, 8.4, 5.4], [32.6, 32.8, 5.1], [71.4, 32.8, 4.8],
    [45.8, 8.2, 4.7], [58.2, 8.2, 4.9],
  ]) grove(tx, tz, th);
  for (const [lx, lz] of [[47.8, 31.4], [56.2, 31.4], [47.8, 19.0], [56.2, 19.0], [47.8, 10.2], [56.2, 10.2]]) {
    cyl(ps, bark, lx, 0.6, lz, 0.11, 1.2);
    lamp(ps, lx, 1.28, lz, 0.24);
  }
  for (const [bx, bz] of [[33.4, 18.8], [45.6, 12.2], [57.2, 17.5], [70.8, 11.4], [46.5, 29.8], [58.0, 24.4]]) {
    mesh(ps, tuft, pick([leaf, 0x92b546, 0x77a254]), bx, 0.2, bz, 1.1, 0.54, 0.78, "canopy");
    ball(ps, pick([cream, rose, yolk]), bx + 0.14, 0.44, bz + 0.06, 0.15);
  }
  // 南园正门牌坊
  for (const s of [-1, 1]) {
    cyl(ps, wood, 52 + s * 2.8, 1.95, 34.4, 0.25, 3.9);
    planter(ps, 52 + s * 3.8, 0, 34.2, 0.56, rust);
    lamp(ps, 52 + s * 2.3, 3.32, 34.6, 0.35);
  }
  box(ps, oak, 52, 3.82, 34.4, 6.4, 0.38, 0.52, 0.06, "wood");
  sign(ps, "柚灯立体动物园 · 踩踩背与猪皮", 52, 3.82, 34.72, 5.1, 0.64, "#245f59", "#fff7d9");

  // 入口萌宠零食车 & 生物手账木牌
  lodge(45.2, 31.6, "萌宠零食车", [["胡萝卜条", 2], ["甜苹果", 3], ["鲜竹笋", 3], ["小银鱼", 3], ["苔藓虫干", 2]], yolk, 0, 24);
  cyl(ps, wood, 57.6, 0.72, 32.5, 0.12, 1.44);
  sign(ps, "生物手账 18", 57.6, 1.24, 32.62, 1.62, 0.54, "#8e4d2e", "#fff7df");
  action(57.6, 32.8, "查看柚灯生物手账", faunaBook, 2.3);

  // 北侧开放木质观景避雨长廊
  const pav = group(ps, 52, 0, 9.2);
  for (const sx of [-4.2, 0, 4.2])
    for (const sz of [-1.2, 1.2]) cyl(pav, wood, sx, 1.45, sz, 0.15, 2.9);
  box(pav, oak, 0, 2.96, 0, 9.4, 0.24, 3.2, 0.05, "wood");
  lamp(pav, -2.1, 2.65, 0.9, 0.3);
  lamp(pav, 2.1, 2.65, 0.9, 0.3);
  bench(ps, 49.8, 9.4);
  bench(ps, 54.2, 9.4);
  action(52, 10.6, "长廊歇脚看动物", () => { pose("sit", 5); tell("坐在长廊下看大象踩踩背和小猪猪皮，微风很轻。"); }, 2.1);

  // 【生态 1】西园：大象踩踩背木棚 + 草垫 + 2.2m 高架长颈鹿观景栈台
  const shed = group(ps, 35.2, 0, 10.6);
  for (const sx of [-2.4, 2.4])
    for (const sz of [-1.8, 1.8]) cyl(shed, bark, sx, 1.75, sz, 0.18, 3.5);
  box(shed, oak, 0, 3.54, 0, 5.6, 0.28, 4.2, 0.06, "wood");
  lamp(shed, 0, 3.22, 1.4, 0.35);
  box(ps, 0xe8c987, 41.8, 0.11, 16.6, 2.8, 0.06, 1.9, 0.03, "felt");
  box(ps, red, 41.8, 0.145, 16.6, 2.4, 0.025, 0.25, 0.01);
  // 热带合欢树（长颈鹿树旁）
  grove(33.2, 20.4, 6.2);
  // 2.2m 高架木质观景栈台（x: 32.8..38.6, z: 24.2..29.6）+ 东侧缓坡木梯（x: 38.6..45.2, z: 25.6..28.4）
  for (const px of [33.2, 38.2])
    for (const pz of [24.6, 29.2]) cyl(ps, bark, px, 1.1, pz, 0.24, 2.2);
  box(ps, oak, 35.7, 2.12, 26.9, 6.0, 0.18, 5.6, 0.05, "wood");
  // 平台三边通透木栏杆（北/西/南防坠落，保持向下俯瞰视野通透）
  for (const rz of [24.15, 29.65]) {
    box(ps, wood, 35.7, 3.06, rz, 6.0, 0.1, 0.12, 0.02, "wood");
    box(ps, linen, 35.7, 2.62, rz, 6.0, 0.07, 0.08, 0.02, "wood");
    for (let rx = 32.8; rx <= 38.65; rx += 0.96) cyl(ps, wood, rx, 2.64, rz, 0.08, 0.88);
  }
  box(ps, wood, 32.75, 3.06, 26.9, 0.12, 0.1, 5.6, 0.02, "wood");
  box(ps, linen, 32.75, 2.62, 26.9, 0.08, 0.07, 5.6, 0.02, "wood");
  for (let rz = 24.4; rz <= 29.5; rz += 0.95) cyl(ps, wood, 32.75, 2.64, rz, 0.08, 0.88);
  block(35.7, 24.0, 6.0, 0.25);
  block(35.7, 29.8, 6.0, 0.25);
  block(32.6, 26.9, 0.25, 5.6);
  sign(ps, "长颈鹿高台", 35.7, 2.95, 24.02, 1.85, 0.44, "#9c5626", "#fff8dc");
  lamp(ps, 33.4, 3.05, 24.4, 0.26);
  lamp(ps, 38.0, 3.05, 24.4, 0.26);
  // 缓坡木梯踏步与双侧扶手
  for (let i = 0; i < 14; i++) {
    const t0 = i / 13;
    const rx = mix(45.1, 38.7, t0), ry = mix(0.08, 2.12, t0);
    box(ps, i % 2 ? oak : linen, rx, ry, 27.0, 0.56, 0.14, 2.8, 0.03, "wood");
    if (i % 3 === 0) {
      cyl(ps, bark, rx, ry / 2, 25.65, 0.12, max(0.2, ry));
      cyl(ps, bark, rx, ry / 2, 28.35, 0.12, max(0.2, ry));
    }
  }
  rod(ps, wood, [45.2, 0.85, 25.55], [38.6, 3.0, 25.55], 0.07);
  rod(ps, wood, [45.2, 0.85, 28.45], [38.6, 3.0, 28.45], 0.07);
  block(41.9, 25.35, 6.6, 0.25);
  block(41.9, 28.65, 6.6, 0.25);

  // 【生态 2】中园：猪皮小木屋 + 泥沙坑 + 兔兔草丘
  const sty = group(ps, 48.2, 0, 13.5);
  box(sty, cream, 0, 0.56, 0, 1.8, 1.1, 1.5, 0.06, "wood");
  gable(sty, 0, 1.12, 0, 2.0, 1.7, 0.65, cream, red);
  box(sty, ink, 0, 0.42, 0.74, 0.72, 0.78, 0.08, 0.03);
  block(48.2, 13.5, 1.85, 1.55);
  flat(ps, 0xd9b382, 51.0, 0.086, 14.5, 2.7, 0.04, 2.1);
  // 兔兔小草丘与圆木洞
  ball(ps, 0x89ba61, 55.6, 0.08, 27.6, 3.2, 1.1, 2.6, "grass");
  cyl(ps, bark, 54.4, 0.35, 28.3, 0.48, 0.52);
  block(55.6, 27.6, 2.2, 1.8);

  // 【生态 3】东园：水豚温泉池 + 荷花池与亲水木栈桥 + 澳洲溪湾 + 南极冰岩企鹅池
  // 1) 水豚温泉池
  box(ps, 0xbdb3a1, 61.5, 0.18, 12.6, 5.2, 0.36, 3.8, 0.14);
  box(ps, 0x62c5be, 61.5, 0.26, 12.6, 4.5, 0.22, 3.1, 0.06, "water");
  block(61.5, 12.6, 5.0, 3.6);
  const steam = [0, 1, 2].map((i) => {
    const b = ball(outside, 0xffffff, 61.5 + (i - 1) * 0.75, 0.65 + i * 0.2, 12.6, 1);
    b.scale.setScalar(0.13);
    return b;
  });
  // 2) 荷花鸭塘 & 水獭木桩 & 亲水木栈桥
  box(ps, 0xa8b48e, 65.8, 0.1, 19.2, 8.6, 0.2, 5.2, 0.12);
  box(ps, 0x5bb2c7, 65.8, 0.16, 19.2, 7.8, 0.12, 4.4, 0.05, "water");
  block(65.8, 18.6, 7.8, 3.2);
  for (const [lx, lz] of [[63.8, 18.1], [66.6, 19.8], [67.8, 18.4], [64.9, 20.1]]) {
    cyl(ps, 0x5a9e5b, lx, 0.23, lz, 0.56, 0.03, 1, "canopy", 10);
    ball(ps, rose, lx + 0.08, 0.28, lz, 0.15, 0.11, 0.15);
  }
  // 栈桥走道（z=21.2 跨越池南缘，可走上去看水獭与小鸭）
  box(ps, oak, 65.8, 0.24, 21.3, 8.2, 0.08, 1.35, 0.03, "wood");
  cyl(ps, bark, 62.5, 0.22, 19.6, 0.68, 0.34);
  // 3) 澳洲鸭嘴兽红土鹅卵石溪湾（61.0, 26.2）
  box(ps, 0xb87654, 61.0, 0.12, 26.2, 4.6, 0.24, 3.2, 0.14);
  box(ps, 0x4ca4b8, 61.0, 0.18, 26.2, 3.9, 0.14, 2.5, 0.05, "water");
  block(61.0, 26.2, 4.2, 2.8);
  for (const [rx, rz] of [[59.2, 25.1], [62.8, 27.2], [60.0, 27.4]]) ball(ps, 0x9b9085, rx, 0.26, rz, 0.42, 0.24, 0.36);
  // 4) 南极/智利冰岩企鹅池（68.2, 29.0）
  box(ps, 0xcbe8f2, 68.2, 0.14, 29.0, 6.6, 0.28, 5.4, 0.15);
  box(ps, 0x62bfd9, 68.2, 0.22, 29.0, 5.8, 0.16, 4.6, 0.05, "water");
  // 冰蓝岩石台与小冰滑梯
  box(ps, 0xe8f7fc, 69.8, 0.72, 27.6, 2.4, 1.15, 2.0, 0.18);
  const slide = box(ps, 0xd8f1fa, 68.1, 0.62, 28.0, 1.8, 0.18, 0.9, 0.05);
  slide.rotation.z = 0.42;
  block(68.2, 29.0, 6.2, 5.0);

  // ---------------- 2. 北园（x: 31..73, z: -29.5..-10.5，~800㎡） ----------------
  const pn = cell(NORTH_PARK_X, NORTH_PARK_Z);
  grass(NORTH_PARK_X, NORTH_PARK_Z, 42, 19, 0);
  flat(pn, 0xe2d4ba, 52, 0.082, -19.8, 4.0, 0.03, 18.2, "paving");
  flat(pn, 0xe2d4ba, 52, 0.082, -13.6, 36, 0.03, 2.8, "paving");
  // 北园原木围栏（南门 6m 宽正对南园北门）
  for (const [fx, fz, fl, dir] of [
    [31, -10.6, 18, 0],
    [55, -10.6, 18, 0],
    [31, -29.4, 42, 0],
    [31, -10.6, 18.8, P / 2],
    [73, -10.6, 18.8, P / 2],
  ]) fence(pn, fx, fz, fl, dir);
  // 北园南门牌坊
  for (const s of [-1, 1]) {
    cyl(pn, wood, 52 + s * 2.8, 1.85, -10.6, 0.24, 3.7);
    lamp(pn, 52 + s * 2.2, 3.18, -10.4, 0.32);
  }
  box(pn, oak, 52, 3.65, -10.6, 6.2, 0.34, 0.48, 0.06, "wood");
  sign(pn, "柚灯动物园 · 北园竹林与奇珍", 52, 3.65, -10.32, 4.8, 0.6, "#2c5f4e", "#fff7d9");

  // 【生态 4】西北青竹林（大熊猫团团 + 小熊猫红豆木栖架）
  for (const [bx, bz, bh] of [
    [32.6, -27.5, 5.2], [34.2, -28.0, 4.8], [36.0, -27.2, 5.5], [38.8, -27.8, 5.0],
    [41.2, -27.5, 4.6], [32.8, -24.0, 4.9], [33.0, -20.5, 5.3], [32.8, -16.8, 4.7],
    [40.6, -24.2, 4.4], [46.5, -27.4, 5.1], [35.5, -24.8, 4.5], [38.2, -25.0, 5.2],
  ]) {
    cyl(pn, 0x5c9c4c, bx, bh / 2, bz, 0.14, bh);
    ball(pn, 0x6cb057, bx, bh - 0.3, bz, 1.15, 0.72, 1.15, "canopy");
  }
  box(pn, 0xc9c2b2, 37.5, 0.14, -19.2, 3.4, 0.26, 2.8, 0.12);
  // 小熊猫高木栖架 + 斜木桥
  for (const sx of [-1.2, 1.2]) cyl(pn, bark, 44.2 + sx, 0.72, -23.4, 0.16, 1.44);
  box(pn, oak, 44.2, 1.46, -23.4, 3.0, 0.16, 1.4, 0.04, "wood");
  const bridge = box(pn, oak, 46.2, 0.74, -22.2, 2.4, 0.12, 0.7, 0.03, "wood");
  bridge.rotation.z = -0.52;
  block(44.2, -23.4, 2.8, 1.4);

  // 【生态 5】中北马达加斯加阳光石台 + 迷你猴面包树（环尾狐猴条条）
  box(pn, 0xe8c488, 52.5, 0.08, -21.8, 5.6, 0.16, 4.4, 0.08);
  box(pn, 0xd8b177, 52.5, 0.24, -22.2, 2.6, 0.18, 2.0, 0.07);
  // 粗壮瓶状迷你猴面包树
  cyl(pn, 0x8f6b53, 52.5, 1.75, -25.2, 1.25, 3.5, 0.62);
  ball(pn, 0x73a655, 52.5, 3.7, -25.2, 4.6, 1.25, 3.8, "canopy");
  block(52.5, -25.2, 1.4, 1.4);

  // 【生态 6】东北枫林鹿坡 + 新西兰蕨类苔藓林 + 树屋猫头鹰
  for (const [fx, fz] of [[59.2, -25.5], [63.5, -20.8]]) {
    cyl(pn, bark, fx, 1.9, fz, 0.26, 3.8);
    ball(pn, 0xd96643, fx, 4.1, fz, 3.2, 2.2, 3.0, "canopy");
    block(fx, fz, 0.4, 0.4);
  }
  // 新西兰奇异鸟蕨类苔藓倒木
  const log = cyl(pn, 0x6d513b, 68.4, 0.28, -21.2, 0.56, 3.4);
  log.rotation.z = P / 2;
  for (const [fx, fz] of [[66.4, -22.4], [69.6, -22.2], [70.4, -19.2], [66.6, -18.2]])
    mesh(pn, tuft, 0x45854d, fx, 0.26, fz, 1.35, 0.72, 1.05, "canopy");
  // 树屋猫头鹰圆木亭
  cyl(pn, bark, 65.2, 1.2, -26.4, 0.32, 2.4);
  box(pn, wood, 65.2, 2.45, -26.4, 1.65, 0.2, 1.55, 0.04, "wood");
  gable(pn, 65.2, 3.28, -26.4, 1.9, 1.8, 0.65, cream, teal);
  lamp(pn, 65.2, 2.95, -25.55, 0.28);
  block(65.2, -26.4, 1.4, 1.4);

  // ---------------- 3. 创建全部 17 位园内动物实例（外加井巷柚皮 = 18 位） ----------------
  const elephant = buildElephant(outside);
  at(elephant, 38.2, 0.09, 14.8);
  elephant.rotation.y = 0.7;

  const giraffe = buildGiraffe(outside);
  at(giraffe, 35.6, 0.09, 21.8);
  giraffe.rotation.y = 0.05;

  const pig = buildPig(outside);
  at(pig, 51.2, 0.09, 18.5);

  const alpaca = buildAlpaca(outside);
  at(alpaca, 50.2, 0.09, 23.8);

  const rabbits = [
    [buildRabbit(outside, 0xfff8ef), 54.4, 26.8, 0],
    [buildRabbit(outside, 0xe8c7a0), 56.5, 26.6, 2.1],
    [buildRabbit(outside, 0xcfc7be), 55.6, 29.2, 4.2],
  ];
  rabbits.forEach(([r, rx, rz]) => at(r, rx, 0.09, rz));

  const capy = buildCapybara(outside, 1.0, yolk);
  at(capy, 60.8, 0.14, 12.6);
  capy.rotation.y = -0.35;
  const capyBaby = buildCapybara(outside, 0.62, 0xf28d35);
  at(capyBaby, 62.3, 0.18, 12.8);
  capyBaby.rotation.y = -0.65;

  const otter = buildOtter(outside);
  at(otter, 62.5, 0.34, 19.6);
  otter.rotation.y = 0.25;

  const ducks = [buildDuck(outside, false), buildDuck(outside, true)];

  const flamingos = [
    [buildFlamingo(outside), 68.6, 15.2, 0],
    [buildFlamingo(outside), 69.8, 16.0, 1.7],
    [buildFlamingo(outside), 68.9, 16.9, 3.4],
  ];
  flamingos.forEach(([f, fx, fz]) => at(f, fx, 0.14, fz));

  const platypus = buildPlatypus(outside);
  at(platypus, 61.0, 0.2, 26.2);

  const penguins = [
    [buildPenguin(outside, false), 69.5, 1.32, 27.6, 0],
    [buildPenguin(outside, true), 66.8, 0.22, 29.5, 1.6],
  ];
  penguins.forEach(([pg, px, py, pz]) => at(pg, px, py, pz));

  const panda = buildPanda(outside);
  at(panda, 37.5, 0.26, -19.2);
  panda.rotation.y = 0.25;

  const redPanda = buildRedPanda(outside);
  at(redPanda, 44.2, 1.54, -23.4);
  redPanda.rotation.y = 0.1;

  const lemur = buildLemur(outside);
  at(lemur, 52.5, 0.34, -22.2);
  lemur.rotation.y = 0;

  const deer = buildDeer(outside, 1.0);
  at(deer, 61.2, 0.09, -16.8);
  const fawn = buildDeer(outside, 0.66);
  at(fawn, 62.4, 0.09, -17.6);

  const kiwi = buildKiwi(outside);
  at(kiwi, 68.0, 0.09, -19.2);

  const owl = buildOwl(outside);
  at(owl, 65.2, 2.55, -26.4);

  // ---------------- 4. 定点深度交互注册 ----------------
  action(35.6, 24.4, "喂长颈鹿 · 高高", () => {
    giraffe.happyUntil = elapsed + 4;
    const onDeck = footY(state.x, state.z) > 1.5;
    pose("wave", 2);
    fx("card");
    const first = logFauna("gaogao");
    tell(onDeck
      ? (first ? "站在观景高台与长颈鹿「高高」平视！它低头轻蹭了你的手心。" : "高高从高台边伸过长脖子，温柔地吃掉了嫩树叶！")
      : "高高俯下长脖子嗅了嗅你——走上旁边 2.2 米木栈台能和它面对面平视哦！");
  }, 4.4);

  action(55.4, 28.0, "喂三只垂耳兔", () => {
    parkState.rabbitHappy = elapsed + 3.6;
    pose("wave", 1.8);
    fx("bell");
    const first = logFauna("rabbits");
    tell(first ? "结识了草丘上的三只垂耳兔！它们齐刷刷竖起耳朵蹦过来。" : "三只小兔子啃着胡萝卜，小尾巴一抖一抖的。");
  }, 3.0);

  action(61.5, 15.2, "摸摸水豚一家", () => {
    capy.happyUntil = capyBaby.happyUntil = elapsed + 3.4;
    pose("wave", 1.8);
    fx("card");
    const first = logFauna("youdun");
    tell(first ? "结识水豚一家「柚墩墩与小橘」！大顶柚子、小顶橘子稳如泰山。" : "一大一小两只水豚眯眼点头，头顶的柚子和橘子纹丝不动。");
  }, 2.6);

  action(62.5, 21.8, "递贝壳给水獭敲敲", () => {
    otter.happyUntil = elapsed + 4.2;
    pose("wave", 1.8);
    fx("bell");
    const first = logFauna("qiaoqiao");
    tell(first ? "结识海獭「敲敲」！它翻身仰躺，把贝壳放在肚皮上叮当敲响！" : "敲敲仰泳拍着肚皮，敲出一串清脆的小节拍。");
  }, 2.7);

  action(66.2, 21.8, "喂荷塘小鸭", () => {
    pose("wave", 1.8);
    fx("bell");
    const first = logFauna("ducks");
    tell(first ? "结识了荷塘小鸭！两只鸭子游到木栈桥下画了个圈。" : "嘎嘎两声，小鸭在睡莲边溅起一串水花。");
  }, 2.6);

  action(68.8, 16.2, "喂火烈鸟看起舞", () => {
    flamingos.forEach(([f]) => (f.happyUntil = elapsed + 4));
    pose("wave", 2);
    fx("card");
    const first = logFauna("flamingos");
    tell(first ? "结识粉红火烈鸟！三只火烈鸟同步展开粉色双翼翩翩起舞。" : "三只火烈鸟齐刷刷抖开粉色羽毛，像一朵盛开的云。");
  }, 3.1);

  action(61.0, 28.4, "轻点水面找鸭嘴兽平平", () => {
    platypus.happyUntil = elapsed + 4;
    pose("wave", 1.8);
    fx("bell");
    const first = logFauna("pingping");
    tell(first ? "结识澳洲珍稀动物鸭嘴兽「平平」！它翻身仰泳拍扁尾巴溅起水花。" : "平平晃着宽扁的鸭嘴，在水面悠闲地转了个圈。");
  }, 2.6);

  action(67.8, 32.4, "抛小银鱼给冰岩企鹅", () => {
    penguins.forEach(([pg]) => (pg.happyUntil = elapsed + 4.2));
    parkState.penguinSlide = elapsed;
    pose("wave", 2);
    fx("card");
    const first = logFauna("penguins");
    tell(first ? "结识企鹅「摇摇与晃晃」！摇摇拍着翅膀从冰岩滑梯哧溜滑进了水里！" : "两只企鹅摇摇摆摆接住小银鱼，开心得连拍小翅膀。");
  }, 3.0);

  action(37.5, -16.8, "递鲜竹笋给大熊猫团团", () => {
    panda.happyUntil = elapsed + 4.2;
    pose("wave", 2);
    fx("card");
    const first = logFauna("tuantuan");
    tell(first ? "结识中国大熊猫「团团」！它抱着鲜竹笋左右摇晃幸福打滚！" : "团团咔嚓咔嚓啃着竹笋，圆耳朵跟着一抖一抖。");
  }, 3.2);

  action(44.2, -21.2, "举苹果吸引小熊猫红豆", () => {
    redPanda.happyUntil = elapsed + 4;
    pose("wave", 2);
    fx("bell");
    const first = logFauna("hongdou");
    tell(first ? "结识小熊猫「红豆」！它在栖架上直立起身，举起双爪卖萌讨苹果！" : "红豆甩着蓬松的条纹大尾巴，好奇地凑近闻了闻苹果香。");
  }, 3.2);

  action(52.5, -19.2, "陪环尾狐猴条条晒太阳", () => {
    lemur.sunUntil = elapsed + 5.5;
    pose("sit", 3.5);
    tickClock(0.25);
    fx("card");
    const first = logFauna("tiaotiao");
    tell(first ? "结识马达加斯加环尾狐猴「条条」！它立刻盘腿张开双臂面朝太阳打坐晒肚皮！" : "条条张开双臂晒着太阳，黑白环纹长尾巴悠哉地摇来摇去。");
  }, 3.0);

  action(65.2, -24.2, "听树屋猫头鹰咕咕讲趣事", () => {
    owl.happyUntil = elapsed + 4.5;
    fx("bell");
    const first = logFauna("gugu");
    const f = state.fauna || {}, spCount = (state.sprites || []).length;
    const tip = state.wish && state.wishDay === state.day
      ? `咕咕轻声说：我看见你刚才对流星许了「${state.wish}」，明早别忘了看回音！`
      : f.caicaibei && !f.zhupi
        ? "咕咕眨眨眼：听说你刚找踩踩背松过肩？南园草坪上小猪猪皮也在等你一起散步呢！"
        : spCount > 0 && spCount < 12
          ? `咕咕压低声音：你已经偶遇 ${spCount} 只小柚子精灵啦，全城一共藏着 12 只哦！`
          : state.time >= 16.5 && state.time < 20.5
            ? "咕咕悄悄说：傍晚小猪猪皮正在 16 号陪柚皮贴贴，白沙渡口还有街头吉他手弹唱！"
            : state.day % 7 === 0
              ? "咕咕兴奋扑棱翅膀：今天是周日！上午踩踩背会走出大门沿电车大道巡游！"
              : "咕咕压低声音：晴朗夜晚站上 2.2 米长颈鹿高台，能看到流星划过白沙河哦！";
    tell((first ? "结识猫头鹰「咕咕」！" : "") + tip);
  }, 3.0);

  parkState = {
    elephant, giraffe, pig, alpaca, rabbits, capy, capyBaby, otter, ducks,
    flamingos, platypus, penguins, panda, redPanda, lemur, deer, fawn, kiwi, owl, steam,
    rabbitHappy: 0, penguinSlide: -99,
  };
}

// ======================== 动态动物交互面板（大象/猪皮/羊驼/梅花鹿/奇异鸟） ========================

function interactElephant() {
  const el = parkState.elephant;
  const foods = ["甜苹果", "胡萝卜条", "柚子", "豆乳面包"].filter((k) => (state.item[k] || 0) > 0);
  const feedName = foods[0];
  panel(
    "亚洲象 · 踩踩背",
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
          tell(first ? "踩踩背轻手轻脚地帮你松了松肩，还送了你一枚「踩踩背纪念章」！" : "踩踩背轻手轻脚地帮你松了松肩，浑身轻松多了！");
          exit();
        },
      ],
      [
        feedName ? `喂它吃 ${feedName}（余 ${state.item[feedName]}）` : "摸摸长鼻子（门口零食车可买苹果/胡萝卜）",
        () => {
          if (feedName) state.item[feedName]--;
          el.happyUntil = elapsed + 4;
          el.sprayStart = elapsed;
          pose("wave", 2);
          fx("bell");
          logFauna("caicaibei");
          tell(feedName ? `踩踩背卷起长鼻子接过${feedName}，开心地喷出一串晶莹小水花！` : "踩踩背用长鼻子轻轻碰了碰你的手心。");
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
    "自由小猪 · 猪皮",
    eveningVisit
      ? "傍晚猪皮又溜达到 16 号门前，正和橘猫「柚皮」面对面贴贴！"
      : "粉扑扑的小猪猪皮系着青绿领巾，摇着螺旋小尾巴仰头看你。",
    [
      [
        "摸摸猪皮并喊它当散步搭子",
        () => {
          pig.happyUntil = elapsed + 3.2;
          pig.followUntil = elapsed + 180;
          pose("wave", 1.8);
          fx("cat");
          const first = logFauna("zhupi");
          tell(first ? "结识自由小猪「猪皮」！它会当你的散步搭子一路跟着你！" : "猪皮哼唧两声原地转圈，开心地当起你的散步搭子！");
          exit();
        },
      ],
      ...(elapsed < pig.followUntil ? [["让猪皮先自己去玩一会儿", () => { pig.followUntil = 0; tell("猪皮摇摇尾巴，慢悠悠回草坪玩去了。"); exit(); }]] : []),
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

function interactAlpaca() {
  const al = parkState.alpaca;
  al.happyUntil = elapsed + 3.5;
  al.bubbleStart = elapsed;
  pose("wave", 1.8);
  fx("bell");
  const first = logFauna("maoqiu");
  tell(first ? "结识安第斯羊驼「毛球」！它开心连蹦，还调皮吐出一串亮晶晶小泡泡！" : "毛球蓬松的卷毛软乎乎的，冲你吐出几个彩虹小泡泡。");
}

function interactDeer() {
  parkState.deer.happyUntil = parkState.fawn.happyUntil = elapsed + 3.5;
  pose("wave", 1.8);
  fx("card");
  const first = logFauna("taitai");
  tell(first ? "结识梅花鹿家族「苔苔与小鹿」！它们朝你礼貌地鞠躬点头。" : "大鹿和小鹿一起点了点头，送来一片秋枫的清香。");
}

function interactKiwi() {
  parkState.kiwi.happyUntil = elapsed + 3.6;
  pose("wave", 1.8);
  fx("bell");
  const first = logFauna("kiwi");
  tell(first ? "结识新西兰奇异鸟「毛猕猴」！圆滚滚的它晃着长嘴嗒嗒啄食还吹了声口哨！" : "毛猕猴摇着猕猴桃似的圆身子，用长嘴欢快地啄着苔藓虫干。");
}

function parkOptions() {
  if (!parkState || state.inRoom || state.layer || aboard) return [];
  const list = [];
  const { elephant, pig, alpaca, deer, kiwi } = parkState;
  if (distance(elephant.position) < 4.8)
    list.push({ x: elephant.position.x, z: elephant.position.z, name: "跟大象踩踩背玩", fn: interactElephant });
  if (distance(pig.position) < 2.3)
    list.push({ x: pig.position.x, z: pig.position.z, name: "摸摸小猪猪皮", fn: interactPig });
  if (distance(alpaca.position) < 2.5)
    list.push({ x: alpaca.position.x, z: alpaca.position.z, name: "给羊驼毛球梳毛", fn: interactAlpaca });
  if (distance(deer.position) < 2.6)
    list.push({ x: deer.position.x, z: deer.position.z, name: "喂梅花鹿一家", fn: interactDeer });
  if (distance(kiwi.position) < 2.4)
    list.push({ x: kiwi.position.x, z: kiwi.position.z, name: "喂奇异鸟毛猕猴", fn: interactKiwi });
  return list;
}

// ======================== 每帧动画与自由巡游逻辑 ========================

function moveAnimal(obj, tx, tz, speed, dt) {
  const dx = tx - obj.position.x, dz = tz - obj.position.z;
  const dist = hypot(dx, dz);
  if (dist > 18) { obj.position.x = tx; obj.position.z = tz; return false; }
  if (dist < 0.12) return false;
  const stepDist = min(dist, speed * dt);
  obj.position.x += (dx / dist) * stepDist;
  obj.position.z += (dz / dist) * stepDist;
  const targetRot = atan2(dx, dz), diff = targetRot - obj.rotation.y;
  obj.rotation.y += atan2(sin(diff), cos(diff)) * min(1, dt * 8);
  return true;
}

function tickPark(dt) {
  if (!parkState) return;
  const t = elapsed, rain = state.weather === 1, night = state.time >= 21 || state.time < 6;
  const {
    elephant, giraffe, pig, alpaca, rabbits, capy, capyBaby, otter, ducks,
    flamingos, platypus, penguins, panda, redPanda, lemur, deer, fawn, kiwi, owl, steam,
  } = parkState;

  // 1. 大象踩踩背（每第 7 天上午 9:00-11:30 开启周日主街慢巡游！）
  const parade = state.day % 7 === 0 && state.time >= 9 && state.time < 11.5 && !rain;
  let ex = 38.2 + sin(t * 0.24) * 1.9, ez = 14.8 + cos(t * 0.19) * 1.5;
  if (t < elephant.massageUntil) { ex = 39.0; ez = 16.4; }
  else if (parade) {
    const pAng = t * 0.14;
    ex = 52 + sin(pAng) * 26;
    ez = 4.2;
  }
  else if (rain) { ex = 35.2; ez = 11.0; }
  else if (night && t >= elephant.happyUntil) { ex = 35.6; ez = 11.4; }
  const elMove = moveAnimal(elephant, ex, ez, 1.35, dt);
  if (t < elephant.massageUntil) {
    const faceMat = atan2(41.8 - elephant.position.x, 16.6 - elephant.position.z);
    elephant.rotation.y += atan2(sin(faceMat - elephant.rotation.y), cos(faceMat - elephant.rotation.y)) * min(1, dt * 6);
  }
  elephant.tick(t, elMove, rain, night);

  // 2. 长颈鹿高高
  giraffe.tick(t);

  // 3. 小猪猪皮
  let pigMove = false, pigSleep = false;
  const following = t < pig.followUntil && !state.inRoom && !state.layer && !aboard;
  if (following) {
    const dx = state.x - pig.position.x, dz = state.z - pig.position.z, dist = hypot(dx, dz);
    if (dist > 28) pig.followUntil = 0;
    else if (dist > 1.75) pigMove = moveAnimal(pig, state.x - (dx / dist) * 1.4, state.z - (dz / dist) * 1.4, dist > 4 ? 3.8 : 2.35, dt);
    else {
      const lookHero = atan2(dx, dz);
      pig.rotation.y += atan2(sin(lookHero - pig.rotation.y), cos(lookHero - pig.rotation.y)) * min(1, dt * 6);
    }
  } else if (state.time >= 16.5 && state.time < 20.5) {
    pigMove = moveAnimal(pig, -145.9 + sin(t * 0.6) * 0.35, -19.25 + cos(t * 0.5) * 0.25, 1.8, dt);
    if (!pigMove) pig.rotation.y = -1.2;
  } else if (night) {
    pigMove = moveAnimal(pig, 49.8, 14.6, 1.5, dt);
    pigSleep = !pigMove;
  } else {
    pigMove = moveAnimal(pig, 51.2 + sin(t * 0.45) * 2.8, 18.6 + cos(t * 0.36) * 2.2, 1.6, dt);
  }
  pig.tick(t, pigMove, rain, pigSleep);

  // 4. 羊驼毛球 + 三只垂耳兔
  moveAnimal(alpaca, 50.2 + sin(t * 0.22) * 1.8, 23.8 + cos(t * 0.18) * 1.5, 0.9, dt);
  alpaca.tick(t);
  const rabHappy = t < parkState.rabbitHappy;
  for (let i = 0; i < rabbits.length; i++) {
    const [r, rx, rz, ph] = rabbits[i];
    const hop = abs(sin(t * (rabHappy ? 9 : 3.2) + ph));
    at(r, rx + sin(t * 0.5 + ph) * 0.45, 0.09 + hop * (rabHappy ? 0.28 : 0.08), rz + cos(t * 0.45 + ph) * 0.4);
    r.rotation.y = atan2(cos(t * 0.5 + ph), -sin(t * 0.45 + ph));
  }

  // 5. 水豚一家 + 蒸汽 + 水獭 + 荷塘鸭 + 火烈鸟 + 鸭嘴兽 + 企鹅
  capy.tick(t);
  capyBaby.tick(t + 0.7);
  for (let i = 0; i < steam.length; i++) {
    const phase = (t * 0.42 + i * 0.33) % 1;
    steam[i].position.y = 0.52 + phase * 0.85;
    steam[i].scale.setScalar(0.11 + 0.08 * sin(phase * P));
  }
  otter.tick(t);
  for (let i = 0; i < ducks.length; i++) {
    const ang = t * (0.45 + i * 0.14) + i * P;
    const dx = 66.2 + cos(ang) * (2.2 - i * 0.65), dz = 19.0 + sin(ang) * (1.2 - i * 0.25);
    at(ducks[i], dx, 0.21 + 0.015 * sin(t * 4 + i), dz);
    ducks[i].rotation.y = atan2(-sin(ang) * 2.2, cos(ang) * 1.2);
  }
  flamingos.forEach(([f, , , ph]) => f.tick(t, ph));
  const plAng = t * 0.55;
  at(platypus, 61.0 + cos(plAng) * 1.05, 0.2, 26.2 + sin(plAng) * 0.65);
  platypus.rotation.y = atan2(-sin(plAng) * 1.05, cos(plAng) * 0.65);
  const slideAge = t - parkState.penguinSlide;
  if (slideAge >= 0 && slideAge < 2.2) {
    const sp = min(1, slideAge / 1.1);
    at(penguins[0][0], mix(69.4, 67.2, sp), mix(1.32, 0.26, sp), mix(27.6, 28.4, sp));
    penguins[0][0].rotation.y = -1.3;
  } else {
    at(penguins[0][0], 69.5, 1.32, 27.6);
    penguins[0][0].rotation.y = -0.8;
  }
  penguins.forEach(([pg, , , , ph]) => pg.tick(t, ph));

  // 6. 北园：大熊猫、小熊猫、环尾狐猴、梅花鹿一家、奇异鸟、猫头鹰
  panda.tick(t);
  redPanda.tick(t);
  lemur.tick(t);
  const dMove = moveAnimal(deer, 61.2 + sin(t * 0.26) * 2.4, -16.8 + cos(t * 0.2) * 1.8, 1.1, dt);
  deer.tick(t, dMove);
  const fMove = moveAnimal(fawn, deer.position.x + 1.2, deer.position.z - 0.8, 1.05, dt);
  fawn.tick(t, fMove);
  const kMove = moveAnimal(kiwi, 68.0 + sin(t * 0.42) * 1.8, -19.2 + cos(t * 0.35) * 1.3, 1.2, dt);
  kiwi.tick(t, kMove);
  owl.tick(t, night);
}
