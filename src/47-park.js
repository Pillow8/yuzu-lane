// 柚灯城市湿地绿洲大公园（240m × 240m = 57,600㎡ 专属无马路生态保护区 · 东南西北四座实体木闸门 · 6 大主题生态地形 · 全员平滑巡游防抖动）
const PARK_X = 52, PARK_Z = 20.5;
const NORTH_PARK_X = 52, NORTH_PARK_Z = -20;
const OASIS_HALF = 120;

// 城郊 57,600㎡ 生态湿地绿洲半岛 · 4 条城市观光接驳专线（园区游客站坐标 ↔ 城内接驳站坐标）
const OASIS_GATES = [
  { id: "south", name: "绿洲南游客总站", ox: 0, oz: 112, orot: 0, cx: 52, cz: 35.4, exitX: 52, exitZ: 36.8, cityLabel: "中央街心公园 · 绿洲巴士总站", line: "湿地跨海观光巴士", shortLabel: "绿洲总站" },
  { id: "north", name: "绿洲北山林站", ox: 0, oz: -112, orot: P, cx: 52, cz: -9.8, exitX: 52, exitZ: -8.6, cityLabel: "北苑街心绿地 · 北环接驳站", line: "北山林道观光专线", shortLabel: "绿洲北站" },
  { id: "west", name: "绿洲西牧场站", ox: -112, oz: 0, orot: P / 2, cx: -140, cz: -45, exitX: -140, exitZ: -43.4, cityLabel: "井巷 16 号北园 · 微巴招呼站", line: "井巷社区生态微巴", shortLabel: "绿洲西站" },
  { id: "east", name: "绿洲东竹林站", ox: 112, oz: 0, orot: -P / 2, cx: 112, cz: -45, exitX: 112, exitZ: -43.4, cityLabel: "万语街北口 · 东海快线站", line: "东海湿地观光快线", shortLabel: "绿洲东站" },
];

// 城内南门入口广场保留 2.2m 观星高台（兼容晴夜观星许愿）
function parkDeckY(x, z) {
  if (x >= 32.5 && x <= 38.7 && z >= 23.9 && z <= 29.7) return 2.2;
  if (x > 38.6 && x <= 45.3 && z >= 25.3 && z <= 28.7)
    return 2.2 * clamp((45.2 - x) / (45.2 - 38.6), 0, 1);
  return 0;
}

// ======================== 绿洲专属 3D 起伏地形与天空栈道高度函数 ========================
function oasisLakeFactor(x, z) {
  return hypot(x / 35, z / 27);
}
function onOasisBridge(x, z) {
  // 中央十字 6.4m 宽亲水木栈桥 + 湖心 9.5m 观鸟岛
  if (hypot(x, z) < 9.6) return true;
  if (abs(x) < 3.4 && abs(z) < 33) return true;
  if (abs(z) < 3.4 && abs(x) < 40) return true;
  return false;
}
function oasisSkywalkY(x, z) {
  // 西南热带草原 3.2m 长颈鹿天空观景栈台（主台 x∈[-74,-62], z∈[66,76] + 东侧宽缓木梯 x∈[-62,-48], z∈[68.5,73.5]）
  if (x >= -74.2 && x <= -61.8 && z >= 65.8 && z <= 76.2) return 3.2;
  if (x > -61.8 && x <= -47.8 && z >= 68.3 && z <= 73.7)
    return 3.2 * clamp((-48 - x) / (-48 - -62), 0, 1);
  return 0;
}
function oasisTerrain(x, z) {
  const lf = oasisLakeFactor(x, z);
  const isl = max(0, 1 - hypot(x, z) / 10.5);
  // 中央白鹭湿地大湖盆地
  const basin = lf < 1.18 ? -1.15 * grade(1.18 - lf, 0, 0.42) * (1 - isl) : 0;
  const islandLift = isl * 0.42;
  // 四象限自然丘陵（远离主干道与湖岸处柔和隆起）
  const clearAxis = grade(min(abs(x), abs(z)), 5.5, 16);
  const clearLake = grade(lf, 1.05, 1.45);
  const nwHill = x < 0 && z < 0 ? 1.55 * grade(-x, 18, 86) * grade(-z, 18, 86) * (0.7 + 0.3 * sin(x * 0.06) * cos(z * 0.06)) : 0;
  const neValley = x > 0 && z < 0 ? 2.25 * grade(x, 18, 96) * grade(-z, 18, 96) * (0.75 + 0.25 * sin(x * 0.05 + z * 0.05)) : 0;
  const swSavanna = x < 0 && z > 0 ? 1.15 * grade(-x, 22, 92) * grade(z, 22, 92) : 0;
  const seCoast = x > 0 && z > 0 ? 0.85 * grade(x, 42, 98) * grade(z, 42, 98) : 0;
  const rim = grade(max(abs(x), abs(z)), 108, 124) * 1.4;
  return basin + islandLift + clearAxis * clearLake * (nwHill + neValley + swSavanna + seCoast) + rim;
}
function oasisFootY(x, z) {
  const sky = oasisSkywalkY(x, z);
  if (sky > 0.01) return oasisTerrain(-55, 71) + sky;
  if (onOasisBridge(x, z) && oasisLakeFactor(x, z) < 1.12) return max(0.28, oasisTerrain(x, z));
  return max(-0.08, oasisTerrain(x, z));
}

// 18 位生物手账元数据（全部栖息于 5.7 万㎡ 湿地绿洲 6 大生态区 + 井巷橘猫柚皮）
const faunaMeta = [
  ["caicaibei", "踩踩背", "亚洲象", "绿洲西南 · 热带疏林大草原", "在辽阔金绿大草原漫步、爱在榕树遮阳棚下帮街坊轻踩松肩，雨天会快乐甩水珠。"],
  ["gaogao", "高高", "长颈鹿", "绿洲西南 · 3.2 米天空栈道", "四周环绕高大金合欢树，走上 3.2 米天空观景台正好与它四目平视！"],
  ["zhupi", "猪皮", "小猪", "绿洲西北 · 阳光风车大牧场", "在专属围栏大牧场里撒欢的粉扑扑小猪，喂完零食会陪你在园内散步，到了大闸门会懂事停步目送。"],
  ["maoqiu", "毛球", "安第斯羊驼", "绿洲西北 · 阳光牧场草丘", "圆滚滚奶油卷毛，在宽阔牧场草坡上悠闲溜达，梳毛开心时会连蹦三下吐泡泡。"],
  ["rabbits", "三只垂耳兔", "垂耳兔", "绿洲西北 · 三叶草兔丘群", "住在整片三叶草山丘木洞里，听见胡萝卜脆响会三只一起蹦跳围拢过来。"],
  ["youdun", "柚墩墩与小橘", "南美水豚一家", "绿洲东南 · 岩石温泉溪谷", "大水豚顶大柚子、小水豚顶小橘子，泡在整片冒热气的露天温泉石池里稳如泰山。"],
  ["qiaoqiao", "敲敲", "海獭", "中央白鹭湿地大湖 · 浮木湾", "在宽阔湿地大湖木桩旁仰泳拍肚皮，递给它一枚贝壳就会叮叮当当敲起来。"],
  ["ducks", "荷塘小鸭群", "水鸭", "中央白鹭湿地大湖 · 睡莲滩", "四只圆滚滚的小鸭在 60 米大湖的睡莲与木栈桥间慢悠悠画圈游水。"],
  ["flamingos", "粉红火烈鸟群", "热带火烈鸟", "绿洲东南 · 红树浅水泻湖", "五只优雅单脚站立的粉红火烈鸟，投喂小虾后会同步展开粉色双翼轻舞。"],
  ["pingping", "平平", "澳洲鸭嘴兽", "绿洲东南 · 鹅卵石清溪", "来自南半球的珍稀萌宠，在清澈溪谷与鹅卵石间悠然游弋，轻点水面就翻身仰泳。"],
  ["penguins", "摇摇与晃晃", "冰岩企鹅家族", "绿洲东南 · 南极冰岩海湾", "金眉跳岩企鹅与毛绒幼崽守着整座冰岩海湾，抛一条小银鱼就会从长冰滑梯哧溜滑进海里！"],
  ["tuantuan", "团团", "中国大熊猫", "绿洲东北 · 翠竹海溪谷", "栖息在郁郁葱葱的大片青竹山谷里，递一根鲜竹笋就会抱在怀里幸福打滚。"],
  ["hongdou", "红豆", "小熊猫", "绿洲东北 · 树冠木桥廊", "蓬松条纹大尾巴，举起甜苹果就会在竹林高木廊桥上直立起身双爪讨食。"],
  ["tiaotiao", "条条", "马达加斯加环尾狐猴", "绿洲东北 · 猴面包树阳光坡", "高翘黑白环纹长尾，最爱在大猴面包树石台上张开双臂盘腿面朝太阳打坐！"],
  ["taitai", "苔苔与小鹿", "东亚梅花鹿", "绿洲东北 · 35 米秋枫鹿林", "一大一小两只背带奶油斑点的梅花鹿，在连绵红枫林斜坡优雅漫步，喂食后会温柔鞠躬点头。"],
  ["kiwi", "毛猕猴", "新西兰奇异鸟", "绿洲东北 · 蕨类苔藓幽谷", "罕见圆绒毛无翅长嘴萌鸟，在静谧蕨类幽谷里嗒嗒啄食并吹起清脆口哨。"],
  ["gugu", "咕咕", "树屋猫头鹰", "绿洲东北 · 林间守望树屋", "栖息在俯瞰山谷的高大松木树屋里，天黑亮灯后睁大金黄圆眼分享城中趣事。"],
  ["youpi", "柚皮", "橘猫", "城内 · 井巷 16 号门前", "井巷最爱眯眼打呼噜的橘猫老朋友，始终守在 16 号温暖的门廊前。"],
];

let oasisRoot = null;
let parkState = null;

// ======================== 平滑无抖动动物巡游引擎（彻底消除鹿角与四肢高频启停抖动） ========================
function smoothAngleStep(cur, target, maxRate, dt) {
  const diff = atan2(sin(target - cur), cos(target - cur));
  const step = clamp(diff, -maxRate * dt, maxRate * dt);
  return cur + step;
}

function createWanderAI(x, z, boxBounds, waitMin = 3.0, waitMax = 6.0) {
  return {
    tx: x,
    tz: z,
    bounds: boxBounds, // [x1, x2, z1, z2]
    wait: 1.2 + rand() * 2.8,
    waitMin,
    waitMax,
    moving: false,
    blend: 0,
  };
}

function pickWanderTarget(obj, ai) {
  const [x1, x2, z1, z2] = ai.bounds;
  for (let tries = 0; tries < 10; tries++) {
    const nx = x1 + rand() * (x2 - x1);
    const nz = z1 + rand() * (z2 - z1);
    if (hypot(nx - obj.position.x, nz - obj.position.z) >= min(6.5, hypot(x2 - x1, z2 - z1) * 0.35)) {
      if (oasisLakeFactor(nx, nz) > 1.18) {
        ai.tx = nx;
        ai.tz = nz;
        return;
      }
    }
  }
  ai.tx = (x1 + x2) * 0.5;
  ai.tz = (z1 + z2) * 0.5;
}

function stepWander(obj, speed, turnRate, dt, overrideTarget = null) {
  const ai = obj.ai;
  if (overrideTarget) {
    ai.tx = overrideTarget.x;
    ai.tz = overrideTarget.z;
    const d0 = hypot(ai.tx - obj.position.x, ai.tz - obj.position.z);
    // 滞回区间防启停抖动（超过 2.3m 才起步，进入 1.3m 才停稳）
    if (!ai.moving && d0 > (overrideTarget.startDist ?? 2.2)) ai.moving = true;
    else if (ai.moving && d0 < (overrideTarget.stopDist ?? 1.25)) ai.moving = false;
  } else {
    if (!ai.moving) {
      ai.wait -= dt;
      if (ai.wait <= 0) {
        pickWanderTarget(obj, ai);
        ai.moving = true;
      }
    } else {
      const d = hypot(ai.tx - obj.position.x, ai.tz - obj.position.z);
      if (d < 0.55) {
        ai.moving = false;
        ai.wait = ai.waitMin + rand() * (ai.waitMax - ai.waitMin);
      }
    }
  }
  // 步态权重平滑淡入淡出（永不瞬间硬切 0/1）
  ai.blend += ((ai.moving ? 1 : 0) - ai.blend) * min(1, dt * 3.8);
  const dx = ai.tx - obj.position.x, dz = ai.tz - obj.position.z;
  const dist = hypot(dx, dz);
  if (dist > 0.35 && ai.blend > 0.02) {
    const desiredYaw = atan2(dx, dz);
    obj.rotation.y = smoothAngleStep(obj.rotation.y, desiredYaw, turnRate, dt);
    const step = min(dist, speed * ai.blend * dt);
    obj.position.x += (dx / dist) * step;
    obj.position.z += (dz / dist) * step;
  }
  // 贴合绿洲起伏地形高度
  obj.position.y = oasisFootY(obj.position.x, obj.position.z) + 0.04;
  return ai.blend;
}

// ======================== 动物程序化建模（全部采用平滑 blend 步态，杜绝抖动） ========================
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
  o.tick = (t, blend, rain, night, dt = 0.016) => {
    const massaging = t < o.massageUntil;
    const happy = t < o.happyUntil || massaging;
    const sleep = night && !happy && blend < 0.1;
    const targetBodyY = sleep ? 0.84 + 0.025 * sin(t * 1.4) : 1.12 + (massaging ? 0.07 * abs(sin(t * 6.5)) : 0.025 * sin(t * 2.0));
    body.position.y += (targetBodyY - body.position.y) * min(1, dt * 6);
    const targetHeadX = sleep ? 0.22 : happy ? -0.15 + 0.08 * sin(t * 5) : 0.04 * sin(t * 1.4);
    head.rotation.x += (targetHeadX - head.rotation.x) * min(1, dt * 5);
    head.rotation.y = sleep ? 0 : 0.16 * sin(t * 0.75);
    bird.position.y = 0.84 + (happy ? 0.09 * abs(sin(t * 7)) : 0.02 * sin(t * 2.8));
    for (const [e, s] of ears) {
      const flap = happy ? 0.38 * sin(t * 6.5) : sleep ? 0.04 * sin(t * 1.2) : 0.14 * sin(t * 1.8);
      e.rotation.y = s * (-0.28 + flap);
    }
    for (let i = 0; i < trunk.length; i++) {
      const tx = happy ? -0.32 - 0.16 * sin(t * 6 + i * 0.5)
        : rain ? -0.14 + 0.14 * sin(t * 4 + i * 0.4)
        : sleep ? 0.22 + 0.05 * sin(t * 1.4 + i)
        : 0.08 + 0.1 * sin(t * 1.6 + i * 0.6);
      trunk[i].rotation.x += (tx - trunk[i].rotation.x) * min(1, dt * 6);
    }
    tail.rotation.z = 0.22 * sin(t * (happy ? 5.5 : 2.2));
    for (const [lg, ph, frontLeg] of legs) {
      if (sleep) { lg.rotation.x += ((frontLeg ? -0.55 : 0.55) - lg.rotation.x) * min(1, dt * 5); lg.position.y = 0.44; }
      else if (massaging && frontLeg) {
        const lift = max(0, sin(t * 6.5 + (ph > 0 ? 0 : P)));
        lg.rotation.x = -0.65 * lift;
        lg.position.y = 0.62 + 0.2 * lift;
      } else {
        lg.rotation.x = blend * 0.32 * sin(t * 3.8 + ph);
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
  const body = group(o, 0, 1.9, 0);
  ball(body, gold, 0, 0, 0, 0.88, 0.78, 1.48);
  for (const [sx, sy, sz] of [[-0.38, 0.12, -0.25], [0.38, 0.08, 0.15], [-0.36, -0.05, 0.3], [0.34, 0.18, -0.35], [0, 0.36, 0.1]])
    ball(body, spot, sx, sy, sz, 0.2, 0.15, 0.24);
  const neck = group(body, 0, 0.28, 0.6);
  cyl(neck, gold, 0, 1.12, 0.18, 0.28, 2.3, 0.78);
  for (let i = 0; i < 5; i++) ball(neck, spot, (i % 2 ? 1 : -1) * 0.12, 0.35 + i * 0.42, 0.2 + i * 0.02, 0.13, 0.15, 0.12);
  const head = group(neck, 0, 2.28, 0.28);
  ball(head, gold, 0, 0.04, 0.16, 0.4, 0.36, 0.64);
  ball(head, spot, 0, 0.02, 0.48, 0.16, 0.13, 0.12);
  for (const s of [-1, 1]) {
    ball(head, ink, s * 0.18, 0.11, 0.25, 0.055);
    rod(head, spot, [s * 0.09, 0.18, 0.02], [s * 0.11, 0.44, 0], 0.036);
    ball(head, spot, s * 0.11, 0.46, 0, 0.085);
    ball(head, gold, s * 0.25, 0.12, -0.04, 0.18, 0.09, 0.09);
  }
  for (const [lx, lz] of [[-0.26, 0.48], [0.26, 0.48], [-0.26, -0.48], [0.26, -0.48]]) {
    cyl(o, gold, lx, 0.96, lz, 0.15, 1.92, 0.85);
    cyl(o, spot, lx, 0.08, lz, 0.16, 0.16);
  }
  portrait = false;
  shade(o, 0, 0, 1.5, 2.2, 0.02);
  o.happyUntil = 0;
  o.tick = (t, dt = 0.016) => {
    const happy = t < o.happyUntil;
    const tn = happy ? 0.38 + 0.07 * sin(t * 4.5) : 0.06 + 0.06 * sin(t * 0.9);
    neck.rotation.x += (tn - neck.rotation.x) * min(1, dt * 4);
    head.rotation.y = happy ? 0.2 * sin(t * 3.5) : 0.24 * sin(t * 0.65);
    head.rotation.x += ((happy ? -0.22 : 0.05 * sin(t * 1.2)) - head.rotation.x) * min(1, dt * 4);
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
  o.tick = (t, blend, rain, sleep, dt = 0.016) => {
    const happy = t < o.happyUntil;
    leafHat.visible = !!rain;
    const by = sleep ? 0.24 + 0.014 * sin(t * 2)
      : 0.34 + (happy ? 0.11 * abs(sin(t * 9.5)) : blend * 0.03 * abs(sin(t * 9)) + (1 - blend) * 0.014 * sin(t * 2.8));
    body.position.y += (by - body.position.y) * min(1, dt * 8);
    const hx = sleep ? 0.26 : happy ? -0.16 + 0.12 * sin(t * 8) : blend * 0.06 + (1 - blend) * 0.12 * sin(t * 2.0);
    head.rotation.x += (hx - head.rotation.x) * min(1, dt * 6);
    head.rotation.z = happy ? 0.14 * sin(t * 7.5) : 0.04 * sin(t * 1.8);
    tail.rotation.z = sin(t * (happy ? 13 : 5.5)) * 0.5;
    for (const [lg, ph] of legs) {
      const targetLeg = sleep ? -0.58 : max(blend, happy ? 0.8 : 0) * 0.48 * sin(t * 10.5 + ph);
      lg.rotation.x += (targetLeg - lg.rotation.x) * min(1, dt * 10);
    }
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
  const legs = [[-0.18, 0.28, 1], [0.18, 0.28, -1], [-0.18, -0.28, -1], [0.18, -0.28, 1]].map(([lx, lz, ph]) => {
    const lg = group(o, lx, 0.68, lz);
    cyl(lg, wool, 0, -0.34, 0, 0.13, 0.72);
    return [lg, ph];
  });
  portrait = false;
  shade(o, 0, 0, 1.0, 1.3, 0.02);
  o.happyUntil = 0;
  o.bubbleStart = -99;
  o.tick = (t, blend = 0) => {
    const happy = t < o.happyUntil;
    body.position.y = 0.78 + (happy ? 0.18 * abs(sin(t * 8)) : blend * 0.025 * abs(sin(t * 5.2)));
    neck.rotation.z = happy ? 0.1 * sin(t * 6) : 0.035 * sin(t * 1.4);
    head.rotation.y = 0.2 * sin(t * 0.85);
    for (const [lg, ph] of legs) lg.rotation.x = blend * 0.34 * sin(t * 5.2 + ph);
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
    head.rotation.x = happy ? -0.14 + 0.1 * sin(t * 6) : 0.04 * sin(t * 1.2);
    yuzu.rotation.y = t * (happy ? 2.2 : 0.35);
  };
  return o;
}

function buildOtter(parent) {
  portrait = true;
  const o = group(parent);
  const fur = 0x7c5a44, chest = 0xdcc3a1;
  const body = group(o, 0, 0.18, 0);
  ball(body, fur, 0, 0, 0, 0.34, 0.26, 0.72);
  ball(body, chest, 0, 0.07, 0.06, 0.24, 0.16, 0.44);
  ball(body, fur, 0, 0.1, 0.42, 0.26, 0.24, 0.26);
  ball(body, chest, 0, 0.08, 0.52, 0.14, 0.1, 0.08);
  ball(body, ink, 0, 0.11, 0.57, 0.045);
  for (const s of [-1, 1]) {
    ball(body, ink, s * 0.08, 0.16, 0.52, 0.03);
    ball(body, fur, s * 0.11, 0.21, 0.38, 0.07);
  }
  const shell = ball(body, cream, 0, 0.21, 0.12, 0.14, 0.06, 0.16);
  const paws = [-1, 1].map((s) => ball(body, fur, s * 0.12, 0.18, 0.16, 0.08, 0.08, 0.11));
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.z = happy ? sin(t * 3) * 0.12 : sin(t * 1.6) * 0.06;
    const tap = happy ? abs(sin(t * 11)) * 0.08 : abs(sin(t * 3.5)) * 0.025;
    paws[0].position.y = 0.18 + tap;
    paws[1].position.y = 0.18 + (happy ? 0.08 - tap : tap);
    shell.position.y = 0.21 + tap * 0.5;
  };
  return o;
}

function buildFlamingo(parent) {
  portrait = true;
  const o = group(parent);
  const pink = 0xf48498, deep = 0xe35d78;
  cyl(o, deep, 0, 0.46, 0, 0.04, 0.92);
  const leg2 = cyl(o, deep, 0.09, 0.58, 0.04, 0.035, 0.44);
  leg2.rotation.x = 0.7;
  const body = group(o, 0, 0.96, 0);
  ball(body, pink, 0, 0, 0, 0.38, 0.32, 0.56);
  const wings = [-1, 1].map((s) => {
    const w = group(body, s * 0.19, 0.04, -0.02);
    ball(w, deep, s * 0.04, 0, 0, 0.1, 0.24, 0.44);
    return [w, s];
  });
  const neck = group(body, 0, 0.12, 0.24);
  cyl(neck, pink, 0, 0.34, 0.04, 0.075, 0.68);
  ball(neck, pink, 0, 0.68, 0.08, 0.16, 0.15, 0.18);
  box(neck, ink, 0, 0.64, 0.21, 0.06, 0.07, 0.14, 0.02);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t, ph = 0) => {
    const happy = t < o.happyUntil;
    neck.rotation.x = happy ? 0.25 * sin(t * 5 + ph) : 0.12 * sin(t * 1.4 + ph);
    for (const [w, s] of wings) w.rotation.z = happy ? s * (0.65 + 0.35 * sin(t * 8 + ph)) : 0;
    body.position.y = 0.96 + (happy ? 0.05 * abs(sin(t * 6 + ph)) : 0.015 * sin(t * 1.6 + ph));
  };
  return o;
}

function buildPlatypus(parent) {
  portrait = true;
  const o = group(parent);
  const fur = 0x6b4c3b, bill = 0x4b535c;
  const body = group(o, 0, 0.14, 0);
  ball(body, fur, 0, 0, 0, 0.34, 0.2, 0.58);
  box(body, bill, 0, -0.01, 0.38, 0.2, 0.055, 0.28, 0.02);
  box(body, fur, 0, -0.01, -0.4, 0.18, 0.055, 0.36, 0.02);
  for (const s of [-1, 1]) ball(body, ink, s * 0.1, 0.06, 0.2, 0.028);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.z = happy ? P * 0.95 + 0.15 * sin(t * 7) : 0.08 * sin(t * 2.8);
    body.position.y = 0.14 + 0.02 * sin(t * 3.5);
  };
  return o;
}

function buildPenguin(parent, baby = false) {
  portrait = true;
  const o = group(parent);
  const s = baby ? 0.65 : 1;
  const coat = baby ? 0x8d959e : 0x24313f, belly = 0xfffaf2;
  const body = group(o, 0, 0.38 * s, 0);
  ball(body, coat, 0, 0, 0, 0.42 * s, 0.66 * s, 0.38 * s);
  ball(body, belly, 0, -0.03 * s, 0.09 * s, 0.32 * s, 0.52 * s, 0.24 * s);
  ball(body, coat, 0, 0.36 * s, 0.02 * s, 0.32 * s, 0.3 * s, 0.3 * s);
  box(body, yolk, 0, 0.34 * s, 0.2 * s, 0.09 * s, 0.06 * s, 0.14 * s, 0.02);
  for (const side of [-1, 1]) {
    ball(body, ink, side * 0.09 * s, 0.4 * s, 0.14 * s, 0.03 * s);
    if (!baby) box(body, yolk, side * 0.11, 0.46, 0.11, 0.1, 0.03, 0.03, 0.01);
  }
  const wings = [-1, 1].map((side) => {
    const w = group(body, side * 0.22 * s, 0.08 * s, 0);
    box(w, coat, side * 0.03 * s, -0.1 * s, 0, 0.07 * s, 0.32 * s, 0.14 * s, 0.03);
    return [w, side];
  });
  for (const side of [-1, 1]) box(o, yolk, side * 0.11 * s, 0.04 * s, 0.06 * s, 0.13 * s, 0.05 * s, 0.18 * s, 0.02);
  portrait = false;
  o.happyUntil = 0;
  o.tick = (t, ph = 0) => {
    const happy = t < o.happyUntil;
    body.rotation.z = sin(t * (happy ? 10 : 3.2) + ph) * (happy ? 0.2 : 0.09);
    for (const [w, side] of wings) w.rotation.z = side * (happy ? 0.72 + 0.32 * sin(t * 11 + ph) : 0.18);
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
  const bamboo = cyl(body, 0x67a855, 0.12, 0.05, 0.44, 0.075, 0.75);
  bamboo.rotation.z = 0.35;
  portrait = false;
  shade(o, 0, 0, 1.35, 1.35, 0.02);
  o.happyUntil = 0;
  o.tick = (t) => {
    const happy = t < o.happyUntil;
    body.rotation.z = happy ? sin(t * 6.5) * 0.38 : sin(t * 1.3) * 0.055;
    head.rotation.x = happy ? -0.1 + 0.1 * sin(t * 8) : 0.05 * sin(t * 2.2);
    bamboo.rotation.z = 0.35 + 0.1 * sin(t * (happy ? 9 : 2.8));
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
  o.tick = (t, dt = 0.016) => {
    const happy = t < o.happyUntil;
    body.rotation.x += ((happy ? -0.65 : 0.04 * sin(t * 2)) - body.rotation.x) * min(1, dt * 6);
    body.position.y += ((happy ? 0.44 + 0.04 * sin(t * 8) : 0.28) - body.position.y) * min(1, dt * 6);
    tail.rotation.y = sin(t * (happy ? 8 : 2.8)) * 0.32;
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
  const tail = group(body, 0, -0.08, -0.14);
  for (let i = 0; i < 9; i++) {
    const p = i / 8;
    ball(tail, i % 2 ? b : w, 0, p * 0.72, -0.18 * sin(p * P * 0.85) - p * 0.1, 0.085);
  }
  portrait = false;
  shade(o, 0, 0, 0.65, 0.65, 0.02);
  o.sunUntil = 0;
  o.tick = (t, dt = 0.016) => {
    const sunning = t < o.sunUntil;
    for (const [a, s] of arms) {
      const target = s * (sunning ? 1.25 : 0.22 + 0.07 * sin(t * 1.8));
      a.rotation.z += (target - a.rotation.z) * min(1, dt * 5);
    }
    body.position.y = sunning ? 0.28 : 0.34 + 0.02 * sin(t * 2.2);
    tail.rotation.z = sin(t * (sunning ? 1.8 : 3.5)) * 0.2;
    head.rotation.x += ((sunning ? -0.24 : 0.05 * sin(t * 1.5)) - head.rotation.x) * min(1, dt * 4);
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
  // 平滑阻尼步态与柔和头部动作：彻底杜绝鹿角颤抖
  o.tick = (t, blend, dt = 0.016) => {
    const happy = t < o.happyUntil;
    const targetNeck = happy ? 0.52 + 0.14 * sin(t * 5.5) : (1 - blend) * 0.08 * sin(t * 0.9);
    neck.rotation.x += (targetNeck - neck.rotation.x) * min(1, dt * 4.5);
    body.position.y = 0.8 + (happy ? 0.035 * abs(sin(t * 5.5)) : blend * 0.02 * abs(sin(t * 5.0)) + (1 - blend) * 0.012 * sin(t * 1.6));
    const targetHeadY = happy ? 0 : 0.22 * sin(t * 0.75);
    head.rotation.y += (targetHeadY - head.rotation.y) * min(1, dt * 3.5);
    for (const [lg, ph] of legs) {
      lg.rotation.x = blend * 0.38 * sin(t * 5.2 + ph);
    }
  };
  return o;
}

function buildKiwi(parent) {
  portrait = true;
  const o = group(parent);
  const brown = 0x876348, beak = 0xe8c796;
  const body = group(o, 0, 0.24, 0);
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
  o.tick = (t, blend, dt = 0.016) => {
    const happy = t < o.happyUntil;
    const targetX = happy ? 0.34 * abs(sin(t * 11)) : blend * 0.08 * sin(t * 6.5) + (1 - blend) * 0.04 * sin(t * 1.8);
    body.rotation.x += (targetX - body.rotation.x) * min(1, dt * 8);
    body.position.y = 0.24 + (happy ? 0.05 * abs(sin(t * 9)) : 0);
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
    head.rotation.y = awake ? 0.5 * sin(t * 1.2) : 0.05 * sin(t * 0.7);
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

// ======================== 生物手账与定位 ========================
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
  if (id === "youpi") return [-147, -19.89];
  if (!state.inPark) return [52, 35.4]; // 城内点击动物先导览至绿洲南主闸门
  if (!parkState) return [0, 0];
  const m = {
    caicaibei: [parkState.elephant.position.x, parkState.elephant.position.z],
    gaogao: [-64, 71],
    zhupi: [parkState.pig.position.x, parkState.pig.position.z],
    maoqiu: [parkState.alpaca.position.x, parkState.alpaca.position.z],
    rabbits: [-46, -48],
    youdun: [44, 48],
    qiaoqiao: [16, 17],
    ducks: [14, -12],
    flamingos: [68, 44],
    pingping: [46, 78],
    penguins: [84, 80],
    tuantuan: [34, -46],
    hongdou: [52, -46],
    tiaotiao: [38, -82],
    taitai: [parkState.deer.position.x, parkState.deer.position.z],
    kiwi: [parkState.kiwi.position.x, parkState.kiwi.position.z],
    gugu: [88, -32],
  };
  return m[id] || [0, 0];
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
            [id !== "youpi" && !state.inPark ? "前往绿洲巴士总站乘车进园" : "标记位置", () => {
              exit();
              if (id !== "youpi" && !state.inPark) pin("绿洲观光巴士总站", 52, 35.4, true);
              else pin(name, tx, tz, !state.inPark);
            }],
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
    "全部 17 位野生与萌宠伙伴栖息在城郊 57,600㎡「柚灯湿地绿洲生态半岛」（乘城内观光接驳巴士直达），井巷 16 号还有老朋友橘猫柚皮！",
    [
      ...(typeof aquaBook === "function" ? [[`🐟 切换查看白沙水族图鉴（馆藏 ${aqCount} / ${aqTotal}）`, aquaBook]] : []),
      ...rows,
    ],
  );
}

// 柔和乘车转场微过场（0.45s 轻柔淡出，建立“跨海乘车抵达城郊生态半岛”的空间感，绝不卡住交互与截图）
function flashTransitVeil(headline, detail) {
  let el = document.getElementById("transitVeil");
  if (!el) {
    el = document.createElement("div");
    el.id = "transitVeil";
    el.style.cssText = "position:fixed;inset:0;z-index:26;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(24,52,44,.52),rgba(14,34,30,.72));opacity:0;transition:opacity .28s ease;font:600 15px/1.6 system-ui,-apple-system,sans-serif;color:#fff8e6;text-align:center;";
    el.innerHTML = '<div style="padding:14px 24px;border-radius:16px;background:rgba(28,62,52,.92);border:1px solid rgba(255,244,210,.35);box-shadow:0 12px 34px rgba(0,0,0,.28)"><div class="tv-h" style="font-size:17px;letter-spacing:.04em"></div><div class="tv-d" style="font-size:12.5px;opacity:.88;margin-top:3px"></div></div>';
    document.body.appendChild(el);
  }
  el.querySelector(".tv-h").textContent = headline;
  el.querySelector(".tv-d").textContent = detail;
  el.style.opacity = "1";
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.opacity = "0"; }, 340);
}

// ======================== 乘观光接驳专线进出城郊 57,600㎡ 湿地绿洲半岛 ========================
function enterOasis(gateId = "south") {
  const g = OASIS_GATES.find((x) => x.id === gateId) || OASIS_GATES[0];
  auto = false;
  seat = false;
  ride = false;
  state.upper = false;
  until = 0;
  fx("bell");
  captureCamera();
  state.inPark = true;
  state.inRoom = false;
  state.layer = 0;
  state.goal = null;
  routePath = [];
  restoreCamera(false);
  space();
  // 站到对应游客站内侧 13.5m 处，面朝大湖中心，确保俯视跟随镜头完全避开门楼横梁与牌匾
  const inX = g.ox === 0 ? 0 : g.ox - Math.sign(g.ox) * 13.5;
  const inZ = g.oz === 0 ? 0 : g.oz - Math.sign(g.oz) * 13.5;
  state.x = inX;
  state.z = inZ;
  state.facing = atan2(-inX, -inZ);
  invalidateCamera();
  flashTransitVeil(`🚌 ${g.line} · 驶过湿地跨海生态桥`, `已抵达城郊 5.7 万㎡ 湿地绿洲半岛（${g.name}）`);
  tell(`乘坐「${g.line}」跨海抵达城郊 5.7 万㎡ 湿地绿洲半岛（${g.name}）！`, 4.4);
  save();
}

function exitOasis(gateId = "south") {
  const g = OASIS_GATES.find((x) => x.id === gateId) || OASIS_GATES[0];
  // 若小猪猪皮正在跟随，强制在闸门内侧自动脱离，绝不跑上马路！
  if (parkState && elapsed < parkState.pig.followUntil) {
    parkState.pig.followUntil = 0;
  }
  auto = false;
  seat = false;
  state.upper = false;
  until = 0;
  fx("bell");
  captureCamera();
  state.inPark = false;
  state.goal = null;
  routePath = [];
  restoreCamera(false);
  space();
  state.facing = 0;
  locate(g.exitX, g.exitZ);
  invalidateCamera();
  flashTransitVeil(`🚌 返城接驳专线 · 离开湿地绿洲半岛`, `已回到城区 · ${g.cityLabel}`);
  tell(`已乘「${g.line}」从${g.name}返回城区 · ${g.cityLabel}（园内小动物已安心留在绿洲半岛）`, 4.4);
  save();
}

// ======================== 实体双开木闸门组件（支持推开旋转 + 自动关合 + 真实碰撞控制） ========================
function buildSwingGate(parent, x, z, rot, labelText, width = 4.6) {
  const y = oasisTerrain(x, z);
  const g = group(parent, x, y, z, rot);
  const half = width / 2;
  for (const s of [-1, 1]) {
    cyl(g, bark, s * (half + 0.25), 1.9, 0, 0.26, 3.8);
    box(g, teal, s * (half + 0.25), 3.75, 0, 0.7, 0.24, 0.7, 0.06);
  }
  box(g, wood, 0, 3.65, 0, width + 1.2, 0.34, 0.42, 0.06, "wood");
  box(g, teal, 0, 4.02, 0, width + 1.6, 0.24, 0.88, 0.08);
  sign(g, labelText, 0, 3.52, 0.28, min(5.4, width + 0.6), 0.62);
  const sgBack = group(g, 0, 3.52, -0.28, P);
  sign(sgBack, labelText, 0, 0, 0, min(5.4, width + 0.6), 0.62);
  lamp(g, -half + 0.3, 3.22, 0.24, 0.26);
  lamp(g, half - 0.3, 3.22, 0.24, 0.26);
  // 两扇实体双开木栅门翼
  const leftLeaf = group(g, -half, 0.9, 0);
  const rightLeaf = group(g, half, 0.9, 0);
  for (const [leaf, dir] of [[leftLeaf, 1], [rightLeaf, -1]]) {
    box(leaf, oak, dir * (half * 0.48), 0, 0, half * 0.92, 1.38, 0.14, 0.03, "wood");
    for (let i = -1; i <= 1; i++)
      flat(leaf, cream, dir * (half * 0.48 + i * 0.48), 0, 0, 0.12, 1.22, 0.18);
  }
  return { root: g, leftLeaf, rightLeaf, x, z, rot, width, openUntil: 0, angle: 0 };
}

// 碰撞检测（仅在 state.inPark === true 时启用）
const oasisBlocks = [];
const ranchGates = [];

function oasisBlock(x, z, w, d) {
  oasisBlocks.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
}

function oasisValid(x, z, rad = 0.28) {
  if (abs(x) > OASIS_HALF - 4.5 - rad || abs(z) > OASIS_HALF - 4.5 - rad) return false;
  // 中央湿地大湖深水区阻挡（十字木栈桥与湖心岛畅行无阻）
  if (oasisLakeFactor(x, z) < 0.96 && !onOasisBridge(x, z)) return false;
  // 牧场实体木闸门闭合时阻挡通行，推开后放行
  for (const rg of ranchGates) {
    if (elapsed < rg.openUntil) continue;
    const dx = x - rg.x, dz = z - rg.z;
    const c = cos(-rg.rot), s = sin(-rg.rot);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (abs(lx) < rg.width / 2 + rad && abs(lz) < 0.38 + rad) return false;
  }
  for (const [a, b, c, d] of oasisBlocks)
    if (x > a - rad && x < c + rad && z > b - rad && z < d + rad) return false;
  return true;
}

// 城内复古绿洲观光接驳巴士模型（停靠于中央街心公园总站，建立清晰真实的城郊接驳逻辑）
function buildOasisShuttle(parent, x, z, rot = 0) {
  const bus = group(parent, x, 0.08, z, rot);
  // 车身（奶油白 + 森林绿生态专线涂装）
  box(bus, 0x2f7d58, 0, 1.02, 0, 5.4, 1.12, 2.15, 0.22);
  box(bus, cream, 0, 1.88, 0, 5.2, 0.96, 2.08, 0.24);
  box(bus, yolk, 0, 2.42, 0, 4.4, 0.22, 1.75, 0.08);
  // 观景玻璃车窗
  box(bus, 0x4b879a, 2.52, 1.86, 0, 0.22, 0.78, 1.82, 0.08, "glass");
  for (const s of [-1, 1]) {
    box(bus, 0x4b879a, 0.1, 1.88, s * 1.02, 4.1, 0.72, 0.12, 0.04, "glass");
    for (const wx of [-1.65, 1.65]) {
      const wh = cyl(bus, ink, wx, 0.44, s * 1.02, 0.76, 0.28);
      wh.rotation.x = P / 2;
      ball(bus, cream, wx, 0.44, s * 1.15, 0.36, 0.36, 0.08);
    }
    ball(bus, yolk, 2.66, 0.96, s * 0.68, 0.18, 0.22, 0.14);
  }
  sign(bus, "🌿 城郊湿地绿洲观光专线", 0, 1.12, 1.12, 3.8, 0.46, "#215a42", "#fff7da");
  const bk = group(bus, 0, 1.12, -1.12, P);
  sign(bk, "🌿 城郊湿地绿洲观光专线", 0, 0, 0, 3.8, 0.46, "#215a42", "#fff7da");
  shade(parent, x, z, 6.4, 3.0, 0.03);
  return bus;
}

// ======================== 搭建城市街心花园与 4 座绿洲观光接驳站 + 城郊 57,600㎡ 湿地绿洲半岛 ========================
function animalPark() {
  // ---------------- A. 市中心中央街心公园 + 4 座城郊绿洲观光接驳站（告别“任意门”与静态假象！） ----------------
  // 1. 中央街心公园（真实定位：42×27.6m 精致街心花园 + 2.2m 观星台 + 花坛喷泉 + 城郊绿洲观光巴士总站）
  const ps = group(cell(PARK_X, PARK_Z));
  grass(PARK_X, PARK_Z, 42, 27.6, 0);
  flat(ps, 0xe8d5b3, 52, 0.082, 22.5, 6.4, 0.03, 24.0, "paving");
  // 中央花坛与叠水小喷泉（替代原来的假小象，让街心公园清新治愈）
  cyl(ps, 0xd8c3a5, 52, 0.24, 21.5, 5.2, 0.42);
  cyl(ps, 0x56b9c2, 52, 0.42, 21.5, 4.3, 0.12);
  cyl(ps, cream, 52, 0.88, 21.5, 0.65, 0.96);
  cyl(ps, cream, 52, 1.38, 21.5, 1.6, 0.16);
  ball(ps, 0xa8e8f0, 52, 1.66, 21.5, 0.52, 0.56, 0.52);
  block(52, 21.5, 5.0, 5.0);
  // 街心花园桂花树、环喷泉对称休憩长椅与暖色花簇
  for (const [bx, bz] of [[44.2, 21.5], [59.8, 21.5], [52.0, 14.2]]) bench(ps, bx, bz);
  for (const [tx, tz] of [[36.5, 13.5], [66.5, 13.5], [66.5, 29.0]]) grove(tx, tz, 4.8);
  garden(ps, 46.2, 14.8, 4.8, 3.2, 16);
  garden(ps, 58.2, 14.8, 4.8, 3.2, 16);
  // 2.2m 观星望远高台（x∈[32.6, 38.6], z∈[24.0, 29.6] + 东侧缓坡木梯，兼容 v1.4.0 晴夜许愿）
  flat(ps, 0xc99660, 35.6, 2.15, 26.8, 6.0, 0.18, 5.6, "wood");
  for (const [px, pz] of [[32.9, 24.3], [38.3, 24.3], [32.9, 29.3], [38.3, 29.3]])
    cyl(ps, bark, px, 1.08, pz, 0.2, 2.2);
  for (let i = 0; i < 14; i++) {
    const t = i / 13, rx = mix(45.0, 38.8, t), ry = t * 2.12;
    flat(ps, 0xc79563, rx, ry + 0.08, 27.0, 0.56, 0.14, 3.0, "wood");
  }
  sign(ps, "街心观星与望远高台", 35.6, 3.05, 24.0, 3.2, 0.48);
  // 总站停靠的复古绿洲观光接驳巴士（停在东侧宽敞车位，彻底让开西侧「雨水观察廊」视线！）
  buildOasisShuttle(ps, 61.2, 30.8, -0.06);
  block(61.2, 30.8, 5.6, 2.4);
  action(52, 29.2, "乘观光巴士前往城郊 5.7 万㎡ 湿地绿洲半岛", () => enterOasis("south"), 3.6);
  action(47.2, 34.0, "查看柚灯生物手账", faunaBook, 2.5);
  kiln(ps);
  // 北苑街心绿地（真实定位：42×19m 社区小绿地 + 北环接驳站）
  grass(NORTH_PARK_X, NORTH_PARK_Z, 42, 19.0, 0);
  const np = group(cell(NORTH_PARK_X, NORTH_PARK_Z));
  flat(np, 0xe6d5b8, 52, 0.082, -16.5, 5.6, 0.03, 14.0, "paving");
  for (const [bx, bz] of [[44.5, -18.5], [59.5, -18.5]]) bench(np, bx, bz);
  for (const [tx, tz] of [[37.5, -24.5], [66.5, -24.5]]) grove(tx, tz, 4.6);
  garden(np, 52, -23.5, 8.5, 3.2, 20);
  kiln(np);
  // 4 座城内「绿洲生态接驳候车亭」（合乎现实交通逻辑，且全部静态合批降低 DrawCall！）
  for (const g of OASIS_GATES) {
    const cp = cell(g.cx, g.cz);
    const stopGroup = group(cp, g.cx, 0.06, g.cz, 0);
    // 候车台石砖垫层
    flat(stopGroup, 0xe4d2b4, 0, 0.06, 0, 5.8, 0.12, 2.6, "paving");
    // 复古绿顶玻璃候车棚（后置立柱，不挡正面视野与穿行）
    for (const s of [-1, 1]) {
      cyl(stopGroup, teal, s * 2.25, 1.55, -0.75, 0.12, 3.1);
      cyl(stopGroup, teal, s * 2.25, 1.55, 0.35, 0.09, 3.0);
    }
    box(stopGroup, teal, 0, 3.15, -0.2, 5.4, 0.2, 2.0, 0.06);
    box(stopGroup, yolk, 0, 3.3, -0.2, 4.8, 0.1, 1.5, 0.04);
    // 后侧玻璃挡风背板与生态专线线路图
    flat(stopGroup, 0x8cc7cf, 0, 1.55, -0.82, 4.3, 2.2, 0.08, "glass");
    sign(stopGroup, `🚌 ${g.line} → 城郊湿地绿洲`, 0, 2.82, 0.85, 4.9, 0.56, "#215a42", "#fff8dc");
    // 站牌立柱与候车长凳
    cyl(stopGroup, bark, 2.75, 1.35, 0.55, 0.09, 2.7);
    box(stopGroup, 0x2f8c56, 2.75, 2.45, 0.55, 0.82, 0.82, 0.12, 0.06);
    box(stopGroup, oak, 0, 0.52, -0.45, 3.2, 0.12, 0.48, 0.03, "wood");
    lamp(stopGroup, -2.0, 2.85, 0.55, 0.22);
    lamp(stopGroup, 2.0, 2.85, 0.55, 0.22);
    kiln(stopGroup);
    block(g.cx, g.cz - 0.82, 5.0, 0.42);
    action(g.cx, g.cz, `乘${g.line} · 前往城郊 5.7 万㎡ 湿地绿洲`, () => enterOasis(g.id), 3.6);
  }

  // ---------------- B. 独立超大 57,600㎡「柚灯城市湿地绿洲大公园」（240m × 240m） ----------------
  oasisRoot = group(scene);
  oasisRoot.visible = false;

  // 1. 连续起伏 3D 绿洲地形网格（按生态区顶点着色，视野极度开阔自然）
  const terrGeo = new T.PlaneGeometry(256, 256, 72, 72).rotateX(-P / 2);
  const posAttr = terrGeo.attributes.position;
  const colArr = new Float32Array(posAttr.count * 3);
  const tmpCol = new T.Color();
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i), vz = posAttr.getZ(i);
    const vy = oasisTerrain(vx, vz);
    posAttr.setY(i, vy);
    const lf = oasisLakeFactor(vx, vz);
    if (lf < 1.05 && hypot(vx, vz) > 9.5) tmpCol.setHex(0xc8b992); // 湿地浅沙湖床
    else if (vx < -14 && vz > 14) tmpCol.setHex(0xb8c86e); // 西南热带疏林金绿草原
    else if (vx < -14 && vz < -14) tmpCol.setHex(0x8bc16f); // 西北阳光萌宠暖绿草丘
    else if (vx > 50 && vz > 50) tmpCol.setHex(0xc9dfe8); // 东南极地冰岩白蓝海湾
    else if (vx > 14 && vz > 14) tmpCol.setHex(0x7cb87e); // 东南湿地温泉水泽
    else if (vx > 48 && vz < -40) tmpCol.setHex(0xa89b5d); // 东北秋枫鹿林暖棕绿坡
    else if (vx > 14 && vz < -14) tmpCol.setHex(0x6da868); // 东北东方青竹海山谷
    else tmpCol.setHex(0x91be72); // 主环道周边湿地绿坡
    colArr[i * 3] = tmpCol.r;
    colArr[i * 3 + 1] = tmpCol.g;
    colArr[i * 3 + 2] = tmpCol.b;
  }
  terrGeo.setAttribute("color", new T.BufferAttribute(colArr, 3));
  terrGeo.computeVertexNormals();
  const terrMat = new T.MeshLambertMaterial({ vertexColors: true });
  terrMat.customProgramCacheKey = () => "oasisTerr";
  terrMat.onBeforeCompile = (s) => {
    s.uniforms.worldCurve = worldCurve;
    s.vertexShader = `uniform vec3 worldCurve; varying vec3 vOtPos;
      ` + s.vertexShader.replace("#include <project_vertex>", `
      vec4 p0 = modelMatrix * vec4(transformed, 1.);
      vOtPos = p0.xyz;
      ${T.ShaderChunk.project_vertex.replace("gl_Position =", `
        float run = max(length(p0.xz - worldCurve.xy) - 9., 0.);
        float arc = min(run, 60.);
        mvPosition.xyz -= viewMatrix[1].xyz * (worldCurve.z * arc * (2. * run - arc));
        gl_Position =`)}`);
    s.fragmentShader = `varying vec3 vOtPos;
      float otHash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
      float otNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(otHash(i),otHash(i+vec2(1.,0.)),f.x),mix(otHash(i+vec2(0.,1.)),otHash(i+1.),f.x),f.y);}
      ` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      float gLo = otNoise(vOtPos.xz * 0.28);
      float gHi = otNoise(vOtPos.xz * 2.4);
      diffuseColor.rgb *= 0.84 + 0.22 * gLo + 0.12 * gHi;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.56, 0.34), smoothstep(0.76, 0.96, gLo) * 0.26);`);
  };
  const terrMesh = new T.Mesh(terrGeo, terrMat);
  terrMesh.receiveShadow = true;
  oasisRoot.add(terrMesh);

  // 2. 中央 60m × 48m「白鹭湿地大湖」流动焦散水面 + 湖心观鸟小岛 + 十字亲水木栈桥
  const lakeWater = new T.Mesh(
    new T.CircleGeometry(37, 48).rotateX(-P / 2),
    causticWaterMat(0x36b5c2, 0.86),
  );
  lakeWater.scale.set(1.0, 1, 0.78);
  lakeWater.position.set(0, -0.26, 0);
  oasisRoot.add(lakeWater);

  // 十字宽阔主石径 + 环湖 56m 游园观光大环道（连贯串联 6 大生态区，再也不怕迷路或一片空草！）
  const paths = group(oasisRoot);
  for (let z = -110; z <= 110; z += 4) {
    if (abs(z) < 30) continue;
    flat(paths, 0xe8d7b7, 0, oasisTerrain(0, z) + 0.04, z, 5.6, 0.06, 4.1, "paving");
    if (abs(z) % 16 === 0) {
      lamp(paths, -3.5, oasisTerrain(-3.5, z) + 2.4, z, 0.24);
      cyl(paths, bark, -3.5, oasisTerrain(-3.5, z) + 1.2, z, 0.09, 2.4);
    }
  }
  for (let x = -110; x <= 110; x += 4) {
    if (abs(x) < 37) continue;
    flat(paths, 0xe8d7b7, x, oasisTerrain(x, 0) + 0.04, 0, 4.1, 0.06, 5.6, "paving");
    if (abs(x) % 16 === 0) {
      lamp(paths, x, oasisTerrain(x, -3.5) + 2.4, -3.5, 0.24);
      cyl(paths, bark, x, oasisTerrain(x, -3.5) + 1.2, -3.5, 0.09, 2.4);
    }
  }
  // 环绕大湖的 56m 半径连续贴地 3D 观光大环道（顶点精确贴合 oasisTerrain，彻底消除离散方砖的锯齿与浮空边角！）
  const ringSegs = 96;
  const ringPos = [], ringIdx = [];
  for (let i = 0; i <= ringSegs; i++) {
    const a = (i / ringSegs) * TAU;
    for (const dr of [-2.85, 2.85]) {
      const rx = cos(a) * (56 + dr), rz = sin(a) * (54 + dr);
      ringPos.push(rx, oasisTerrain(rx, rz) + 0.065, rz);
    }
    if (i < ringSegs) {
      const k = i * 2;
      ringIdx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }
  const ringGeo = new T.BufferGeometry();
  ringGeo.setAttribute("position", new T.Float32BufferAttribute(ringPos, 3));
  ringGeo.setIndex(ringIdx);
  ringGeo.computeVertexNormals();
  const ringMat = mat("paving").clone();
  ringMat.customProgramCacheKey = mat("paving").customProgramCacheKey;
  ringMat.onBeforeCompile = mat("paving").onBeforeCompile;
  ringMat.color.copy(color(0xe5d1ad));
  const ringRoad = new T.Mesh(ringGeo, ringMat);
  ringRoad.receiveShadow = true;
  oasisRoot.add(ringRoad);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const lx = cos(a) * 59.8, lz = sin(a) * 57.8, ly = oasisTerrain(lx, lz);
    cyl(paths, bark, lx, ly + 1.25, lz, 0.09, 2.5);
    lamp(paths, lx, ly + 2.55, lz, 0.24);
    oasisBlock(lx, lz, 0.35, 0.35);
  }
  // 清晰多向景区木路牌（每个十字路口一眼看清所有动物在哪！）
  const guidePost = (gx, gz, rot, text) => {
    const gy = oasisTerrain(gx, gz);
    const gg = group(paths, gx, gy, gz, rot);
    cyl(gg, bark, 0, 1.35, 0, 0.14, 2.7);
    sign(gg, text, 0, 2.25, 0.12, 5.8, 0.68, "#285d4b", "#fff6d4");
  };
  guidePost(0, 96, 0, "← 大象草原/长颈鹿   ↑ 白鹭大湖   水豚温泉/企鹅 →");
  guidePost(0, 34, 0, "← 西南草原(踩踩背/高高)  ·  东南温泉与企鹅 →");
  guidePost(0, -34, P, "← 东北青竹海/秋枫鹿林  ·  西北萌宠牧场(猪皮) →");
  guidePost(-56, 4, P / 2, "← 阳光牧场(猪皮/羊驼/兔)  ·  疏林大草原 →");
  guidePost(56, 4, -P / 2, "← 温泉水豚/火烈鸟/企鹅  ·  竹海熊猫/红枫鹿 →");
  // 湖上东西/南北四条亲水木栈长桥（y = 0.28）
  flat(paths, 0xc79563, 0, 0.24, 0, 5.8, 0.16, 66, "wood");
  flat(paths, 0xc79563, 0, 0.24, 0, 78, 0.16, 5.8, "wood");
  for (let d = -30; d <= 30; d += 5) {
    if (abs(d) < 10) continue;
    for (const s of [-1, 1]) {
      cyl(paths, bark, s * 2.8, 0.65, d, 0.09, 1.0);
      cyl(paths, bark, d * 1.15, 0.65, s * 2.8, 0.09, 1.0);
    }
  }
  // 湖心观鸟凉亭（0, 0）
  cyl(paths, 0xc89966, 0, 0.28, 0, 14.0, 0.16);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    cyl(paths, bark, cos(a) * 3.8, 1.9, sin(a) * 3.8, 0.16, 3.2);
  }
  cyl(paths, teal, 0, 3.7, 0, 9.2, 0.35, 0.2);
  lamp(paths, 0, 3.2, 0, 0.34);
  sign(paths, "白鹭湿地湖心亭 · 5.7万㎡绿洲中心", 0, 2.95, 3.6, 4.6, 0.56);
  // 湖面睡莲荷花与芦苇
  for (let i = 0; i < 24; i++) {
    const a = i * 2.399, rr = 12 + (i % 5) * 4.2;
    const lx = cos(a) * rr * 1.18, lz = sin(a) * rr * 0.85;
    if (onOasisBridge(lx, lz)) continue;
    cyl(paths, 0x529c59, lx, -0.22, lz, 1.2 + (i % 3) * 0.3, 0.05);
    if (i % 3 === 0) ball(paths, rose, lx, -0.1, lz, 0.34, 0.22, 0.34);
  }
  // 海獭浮木湾（16, 17）
  flat(paths, 0xb88654, 16, -0.14, 17, 4.2, 0.18, 2.8, "wood");
  cyl(paths, bark, 14.3, 0.15, 16.0, 0.18, 0.9);
  cyl(paths, bark, 17.7, 0.15, 18.0, 0.18, 0.9);
  // 沿主石径与白鹭大湖岸线补齐湿地灌木、花丛、芦苇与临湖木凳（让绿洲一步一景，告别空草坪感！）
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU + 0.15;
    const bx = cos(a) * 41.5, bz = sin(a) * 32.5;
    if (abs(bx) < 6.5 || abs(bz) < 6.5) continue;
    const by = oasisTerrain(bx, bz);
    mesh(paths, tuft, pick([0x5a9e58, 0x76b05c, 0x488854]), bx, by + 0.55, bz, 2.2, 1.5, 2.2, "canopy");
    if (i % 3 === 0) {
      ball(paths, pick([yolk, rose, milk]), bx + 0.9, by + 0.55, bz + 0.6, 0.42, 0.32, 0.42);
      ball(paths, pick([milk, yolk, rose]), bx - 0.8, by + 0.48, bz - 0.5, 0.36, 0.28, 0.36);
    }
  }
  for (const [gx, gz] of [[-9.5, 76], [9.5, 76], [-9.5, 48], [9.5, 48], [-9.5, -48], [9.5, -48], [-48, -9.5], [48, -9.5]]) {
    const gy = oasisTerrain(gx, gz);
    cyl(paths, bark, gx, gy + 1.45, gz, 0.22, 2.9);
    mesh(paths, tuft, pick([0x5c9b57, 0x79b25d]), gx, gy + 3.4, gz, 3.8, 3.2, 3.8, "canopy");
    ball(paths, pick([yolk, rose, milk]), gx + 1.4, gy + 0.32, gz + 0.9, 0.55, 0.35, 0.55);
    oasisBlock(gx, gz, 0.65, 0.65);
  }
  for (const [bx, bz] of [[-6.5, 39], [6.5, 39], [-6.5, -39], [6.5, -39]]) {
    const by = oasisTerrain(bx, bz);
    box(paths, oak, bx, by + 0.52, bz, 2.2, 0.14, 0.56, 0.04, "wood");
    box(paths, teal, bx - 0.8, by + 0.26, bz, 0.14, 0.5, 0.5, 0.03);
    box(paths, teal, bx + 0.8, by + 0.26, bz, 0.14, 0.5, 0.5, 0.03);
    oasisBlock(bx, bz, 2.2, 0.65);
  }
  kiln(paths);

  // 3. 周边浓密双层森林包围环 + 连续木栅栏 + 东/南/西/北四座实体双开木闸门（极强包围感，绝不接马路！）
  const rimGroup = group(oasisRoot);
  for (let i = -114; i <= 114; i += 7) {
    if (abs(i) > 7) {
      for (const [tx, tz, off] of [[i, -115, -6], [i, 115, 6], [-115, i, -6], [115, i, 6]]) {
        const ty = oasisTerrain(tx, tz);
        cyl(rimGroup, bark, tx, ty + 1.6, tz, 0.3, 3.2);
        mesh(rimGroup, tuft, pick([0x5c9658, 0x73aa5c, 0x4b8756]), tx, ty + 4.0, tz, 5.0, 4.8, 5.0, "canopy");
        // 第二层外圈森林树冠增强绿洲环抱感
        const tx2 = abs(tx) > 100 ? tx + off : tx + sin(i) * 2;
        const tz2 = abs(tz) > 100 ? tz + off : tz + cos(i) * 2;
        const ty2 = oasisTerrain(tx2, tz2);
        mesh(rimGroup, tuft, pick([0x497e4c, 0x5c9455]), tx2, ty2 + 5.2, tz2, 7.2, 6.4, 7.2, "canopy");
      }
      // 双横杆原木围栏连成全园防逃逸外边界
      for (const fy of [0.55, 1.05]) {
        flat(rimGroup, oak, i, oasisTerrain(i, 112) + fy, 112, 7.1, 0.14, 0.14, "wood");
        flat(rimGroup, oak, i, oasisTerrain(i, -112) + fy, -112, 7.1, 0.14, 0.14, "wood");
        flat(rimGroup, oak, -112, oasisTerrain(-112, i) + fy, i, 0.14, 0.14, 7.1, "wood");
        flat(rimGroup, oak, 112, oasisTerrain(112, i) + fy, i, 0.14, 0.14, 7.1, "wood");
      }
    }
  }
  const perimeterGates = OASIS_GATES.map((g) => ({
    meta: g,
    gate: buildSwingGate(oasisRoot, g.ox, g.oz, g.orot, `${g.name} → ${g.cityLabel}`, 5.4),
  }));
  // 绿洲南游客总站旁停靠的生态观光接驳巴士（与城内中央街心公园总站巴士首尾呼应，空间逻辑 100% 闭环）
  const oasisBus = buildOasisShuttle(oasisRoot, 9.2, 107.2, -0.18);
  oasisBus.position.y = oasisTerrain(9.2, 107.2) + 0.04;
  kiln(oasisBus);
  kiln(rimGroup);
  oasisBlock(9.2, 107.2, 5.6, 2.4);

  // 4. 西北 · 阳光萌宠大牧场（x∈[-104, -14], z∈[-104, -14]，带实体围栏 + 两扇可推开牧场木闸门！）
  const nw = group(oasisRoot);
  // 牧场围栏（东边 x=-14 与南边 z=-14，留出东闸门 (-14, -46) 与南闸门 (-54, -14)）
  for (let z = -102; z <= -16; z += 4) {
    if (abs(z + 46) < 3.2) continue;
    const fy = oasisTerrain(-14, z);
    cyl(nw, bark, -14, fy + 0.55, z, 0.11, 1.1);
    flat(nw, oak, -14, fy + 0.75, z, 0.14, 0.12, 4.0, "wood");
    oasisBlock(-14, z, 0.45, 4.0);
  }
  for (let x = -102; x <= -16; x += 4) {
    if (abs(x + 54) < 3.2) continue;
    const fy = oasisTerrain(x, -14);
    cyl(nw, bark, x, fy + 0.55, -14, 0.11, 1.1);
    flat(nw, oak, x, fy + 0.75, -14, 4.0, 0.12, 0.14, "wood");
    oasisBlock(x, -14, 4.0, 0.45);
  }
  ranchGates.length = 0;
  ranchGates.push(
    buildSwingGate(oasisRoot, -14, -46, P / 2, "萌宠牧场 · 东木闸门", 4.6),
    buildSwingGate(oasisRoot, -54, -14, 0, "萌宠牧场 · 南木闸门", 4.6),
  );
  // 猪皮风车木屋与泥塘
  const py0 = oasisTerrain(-76, -74);
  box(nw, cream, -76, py0 + 1.8, -74, 5.2, 3.6, 4.4, 0.12, "plaster");
  gable(nw, -76, py0 + 4.2, -74, 5.8, 5.0, 1.4, cream, red);
  sign(nw, "猪皮的风车大牧场", -76, py0 + 2.6, -71.6, 3.6, 0.52);
  oasisBlock(-76, -74, 5.2, 4.4);
  // 羊驼干草垛 & 垂耳兔三叶草洞丘
  for (const [hx, hz] of [[-86, -34], [-82, -32], [-44, -84]]) {
    const hy = oasisTerrain(hx, hz);
    cyl(nw, yolk, hx, hy + 0.55, hz, 1.3, 1.1).rotation.z = P / 2;
    oasisBlock(hx, hz, 1.4, 1.4);
  }
  const ry0 = oasisTerrain(-46, -48);
  ball(nw, 0x77b058, -46, ry0 + 0.45, -48, 6.2, 1.7, 5.6);
  box(nw, bark, -46, ry0 + 0.55, -45.2, 1.2, 1.0, 0.5, 0.1);
  oasisBlock(-46, -48, 5.0, 4.6);
  kiln(nw);

  // 5. 西南 · 热带疏林大草原（x∈[-106, -16], z∈[16, 104]，45m大象草原 + 3.2m长颈鹿天空栈道！）
  const sw = group(oasisRoot);
  // 金合欢平顶草原大树群
  for (const [ax, az, sc] of [[-88, 36, 1.3], [-48, 34, 1.15], [-92, 78, 1.4], [-34, 86, 1.2], [-76, 86, 1.35], [-66, 62, 1.45]]) {
    const ay = oasisTerrain(ax, az);
    cyl(sw, bark, ax, ay + 2.5 * sc, az, 0.34 * sc, 5.0 * sc);
    cyl(sw, 0x6ea34e, ax, ay + 4.9 * sc, az, 5.8 * sc, 0.9 * sc, 0.72);
    cyl(sw, 0x7db358, ax + 0.6, ay + 5.3 * sc, az - 0.4, 4.2 * sc, 0.7 * sc, 0.75);
    oasisBlock(ax, az, 0.8, 0.8);
  }
  // 大象踩踩背的大榕树遮阳亭（-53, 54）与东侧开阔暖草编按摩垫（-43.5, 54），木柱加实体碰撞且与大象巡游区彻底零穿模！
  const ey0 = oasisTerrain(-53, 54);
  for (const [dx, dz] of [[-3.4, -2.6], [3.4, -2.6], [-3.4, 2.6], [3.4, 2.6]]) {
    cyl(sw, bark, -53 + dx, ey0 + 1.9, 54 + dz, 0.2, 3.8);
    oasisBlock(-53 + dx, 54 + dz, 0.5, 0.5);
  }
  gable(sw, -53, ey0 + 4.2, 54, 7.6, 6.0, 1.3, oak, rust);
  flat(sw, 0xebd29a, -43.5, oasisTerrain(-43.5, 54) + 0.08, 54, 5.4, 0.1, 4.2, "felt");
  sign(sw, "踩踩背大草原 · 轻踩松肩草垫", -53, ey0 + 3.2, 57.1, 4.8, 0.56);
  // 3.2m 长颈鹿天空观景栈台（x∈[-74, -62], z∈[66, 76] + 东侧 14m 缓坡木梯）
  const gyBase = oasisTerrain(-55, 71);
  flat(sw, 0xc99660, -68, gyBase + 3.12, 71, 12.2, 0.22, 10.2, "wood");
  for (const [px, pz] of [[-73.5, 66.4], [-62.5, 66.4], [-73.5, 75.6], [-62.5, 75.6]])
    cyl(sw, bark, px, gyBase + 1.56, pz, 0.24, 3.2);
  // 通透木栏杆
  for (const pz of [66.2, 75.8]) {
    flat(sw, oak, -68, gyBase + 4.05, pz, 12.0, 0.1, 0.1, "wood");
    for (let px = -73.5; px <= -62.5; px += 2.2) cyl(sw, bark, px, gyBase + 3.65, pz, 0.07, 0.9);
  }
  for (let i = 0; i < 24; i++) {
    const t = i / 23, rx = mix(-48.2, -61.8, t), ry = gyBase + t * 3.1;
    flat(sw, 0xc79563, rx, ry + 0.08, 71, 0.65, 0.14, 5.0, "wood");
  }
  sign(sw, "3.2m 长颈鹿天空观景台 · 晴夜观星", -68, gyBase + 4.3, 66.1, 4.8, 0.56);
  kiln(sw);

  // 6. 东南 · 温泉水泽与南极冰岩海湾（x∈[16, 106], z∈[16, 104]）
  const se = group(oasisRoot);
  // 水豚岩石大温泉池（44, 48，14m × 10m）
  const cy0 = oasisTerrain(44, 48);
  cyl(se, 0x8e9597, 44, cy0 + 0.22, 48, 13.8, 0.48);
  cyl(se, 0x62c5be, 44, cy0 + 0.34, 48, 12.2, 0.28);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    ball(se, 0x9aa2a4, 44 + cos(a) * 6.4, cy0 + 0.55, 48 + sin(a) * 4.8, 1.6, 0.9, 1.4);
  }
  oasisBlock(44, 48, 10.6, 8.6);
  const steam = [];
  for (let i = 0; i < 5; i++) {
    const sb = ball(oasisRoot, milk, 44 + (i - 2) * 1.6, cy0 + 0.7, 48 + sin(i) * 1.4, 1);
    steam.push(sb);
  }
  // 火烈鸟红树浅滩（68, 44，18m × 12m）
  const fy0 = oasisTerrain(68, 44);
  cyl(se, 0x69c7cc, 68, fy0 + 0.08, 44, 17.5, 0.14);
  // 澳洲鹅卵石清溪（46, 78）
  const ply0 = oasisTerrain(46, 78);
  cyl(se, 0x5ab8c2, 46, ply0 + 0.08, 78, 12.6, 0.16);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    ball(se, 0xbab3a4, 46 + cos(a) * 5.8, ply0 + 0.25, 78 + sin(a) * 4.6, 1.2, 0.55, 1.0);
  }
  // 南极极地冰岩海湾（84, 80，26m × 20m + 长冰滑梯 + 岸边冰礁与木观景栏）
  const pgy0 = oasisTerrain(84, 80);
  cyl(se, 0x3b8fb8, 84, pgy0 + 0.1, 80, 22.0, 0.2);
  box(se, 0xe8f6fc, 91, pgy0 + 1.5, 78, 8.5, 3.0, 7.2, 0.45);
  box(se, 0xd8eff9, 94, pgy0 + 2.8, 76, 5.2, 2.6, 5.0, 0.4);
  for (const [ix, iz, isc] of [[72, 71, 1.2], [75, 92, 1.4], [96, 89, 1.3], [79, 68, 0.9]])
    ball(se, 0xeef8fc, ix, pgy0 + 0.5 * isc, iz, 2.4 * isc, 1.2 * isc, 2.0 * isc);
  flat(se, 0xc79563, 73, pgy0 + 0.22, 81, 3.2, 0.16, 10.5, "wood");
  const iceSlide = box(se, 0xc3eaf7, 86.2, pgy0 + 1.25, 79.4, 6.2, 0.3, 2.2, 0.1);
  iceSlide.rotation.z = 0.36;
  oasisBlock(91, 78, 8.4, 7.2);
  kiln(se);

  // 7. 东北 · 东方竹海山谷 + 35m 秋枫鹿林 + 猴面包树坡 + 蕨类幽谷（x∈[16, 106], z∈[-104, -16]）
  const ne = group(oasisRoot);
  // 四川翠竹海（38 根高大青竹！）
  for (let i = 0; i < 38; i++) {
    const bx = 22 + (i % 8) * 4.8 + sin(i * 1.7) * 1.2;
    const bz = -24 - Math.floor(i / 8) * 6.2 + cos(i * 2.1) * 1.4;
    if (hypot(bx - 34, bz + 46) < 4.5) continue;
    const by = oasisTerrain(bx, bz), bh = 4.6 + (i % 4) * 1.1;
    cyl(ne, 0x5da353, bx, by + bh / 2, bz, 0.18, bh);
    mesh(ne, tuft, 0x6cb55e, bx, by + bh + 0.3, bz, 2.0, 1.5, 2.0, "canopy");
  }
  // 小熊猫树冠高木桥（52, -46）
  const rby = oasisTerrain(52, -46);
  for (const sx of [-3.4, 3.4]) cyl(ne, bark, 52 + sx, rby + 1.2, -46, 0.22, 2.4);
  flat(ne, 0xb98552, 52, rby + 2.3, -46, 7.6, 0.22, 1.4, "wood");
  // 马达加斯加猴面包树阳光坡（38, -82）
  const bby = oasisTerrain(38, -82);
  cyl(ne, 0x99795c, 38, bby + 2.6, -82, 2.4, 5.2, 0.68);
  mesh(ne, tuft, 0x6ea858, 38, bby + 5.6, -82, 7.6, 2.8, 6.8, "canopy");
  cyl(ne, 0xd6c7a8, 38, bby + 0.32, -77.5, 4.2, 0.65);
  oasisBlock(38, -82, 2.6, 2.6);
  // 35 米秋枫大鹿林（x∈[58, 102], z∈[-96, -46]）
  for (let i = 0; i < 18; i++) {
    const mx = 60 + (i % 5) * 9.5 + sin(i * 2.3) * 2.2;
    const mz = -94 + Math.floor(i / 5) * 13 + cos(i * 1.9) * 2.2;
    const my = oasisTerrain(mx, mz);
    cyl(ne, bark, mx, my + 2.0, mz, 0.26, 4.0);
    mesh(ne, tuft, i % 2 ? 0xd96b38 : 0xe5963e, mx, my + 4.4, mz, 5.0, 3.8, 5.0, "canopy");
    oasisBlock(mx, mz, 0.7, 0.7);
  }
  // 新西兰奇异鸟蕨类苔藓幽谷（86, -24）与守望猫头鹰树屋（88, -34）
  const ky0 = oasisTerrain(82, -24);
  const klog = cyl(ne, 0x6d513b, 82, ky0 + 0.35, -24, 0.62, 4.8);
  klog.rotation.z = P / 2;
  for (let i = 0; i < 8; i++) {
    const fx = 76 + i * 2.2, fz = -21 - (i % 3) * 3.4;
    mesh(ne, tuft, 0x45854d, fx, oasisTerrain(fx, fz) + 0.35, fz, 1.8, 0.9, 1.5, "canopy");
  }
  const oy0 = oasisTerrain(88, -34);
  cyl(ne, bark, 88, oy0 + 1.8, -34, 0.42, 3.6);
  box(ne, wood, 88, oy0 + 3.65, -34, 2.2, 0.24, 2.0, 0.05, "wood");
  gable(ne, 88, oy0 + 4.6, -34, 2.5, 2.3, 0.85, cream, teal);
  lamp(ne, 88, oy0 + 4.2, -32.8, 0.32);
  oasisBlock(88, -34, 1.8, 1.8);
  kiln(ne);

  // ---------------- C. 创建 17 位核心动物 + 迎宾鹿/羊驼/草原同伴（进门沿主道 20m 内即可一眼见到生动动物群！） ----------------
  const elephant = buildElephant(oasisRoot);
  at(elephant, -43.2, oasisFootY(-43.2, 54), 54);
  elephant.ai = createWanderAI(-43.2, 54, [-45.5, -18, 34, 82], 3.5, 6.5);

  const giraffe = buildGiraffe(oasisRoot);
  at(giraffe, -68, oasisFootY(-68, 60), 60);
  giraffe.rotation.y = 0.08;
  // 南门迎宾草坡两侧增添长颈鹿同伴、草坪羊驼同伴与湖畔粉红火烈鸟，进门即见生机盎然！
  const giraffeFriend = buildGiraffe(oasisRoot);
  at(giraffeFriend, -22, oasisFootY(-22, 82), 82);
  giraffeFriend.scale.setScalar(0.82);
  giraffeFriend.rotation.y = 0.9;
  const welcomeDeer = buildDeer(oasisRoot, 0.95);
  at(welcomeDeer, 18, oasisFootY(18, 80), 80);
  welcomeDeer.ai = createWanderAI(18, 80, [10, 36, 68, 96], 3.2, 6.0);

  const pig = buildPig(oasisRoot);
  at(pig, -64, oasisFootY(-64, -56), -56);
  pig.ai = createWanderAI(-64, -56, [-96, -24, -92, -24], 2.6, 5.2);

  const alpaca = buildAlpaca(oasisRoot);
  at(alpaca, -78, oasisFootY(-78, -38), -38);
  alpaca.ai = createWanderAI(-78, -38, [-98, -56, -64, -22], 3.2, 6.0);

  const rabbits = [
    [buildRabbit(oasisRoot, 0xfff8ef), -41, -48, 0],
    [buildRabbit(oasisRoot, 0xe8c7a0), -46, -42, 2.1],
    [buildRabbit(oasisRoot, 0xcfc7be), -51, -49, 4.2],
  ];
  rabbits.forEach(([r, rx, rz]) => at(r, rx, oasisFootY(rx, rz), rz));

  const capy = buildCapybara(oasisRoot, 1.08, yolk);
  at(capy, 42.5, cy0 + 0.36, 47.4);
  capy.rotation.y = -0.35;
  const capyBaby = buildCapybara(oasisRoot, 0.68, 0xf28d35);
  at(capyBaby, 45.2, cy0 + 0.4, 48.2);
  capyBaby.rotation.y = -0.65;

  const otter = buildOtter(oasisRoot);
  at(otter, 16, -0.02, 17);
  otter.rotation.y = 0.3;

  const ducks = [0, 1, 2, 3].map((i) => buildDuck(oasisRoot, i % 2 === 1));

  const flamingos = [
    [buildFlamingo(oasisRoot), 65.5, 42.5, 0],
    [buildFlamingo(oasisRoot), 68.5, 43.2, 1.3],
    [buildFlamingo(oasisRoot), 70.6, 45.2, 2.6],
    [buildFlamingo(oasisRoot), 66.8, 46.6, 3.9],
    [buildFlamingo(oasisRoot), 71.8, 41.8, 5.1],
  ];
  flamingos.forEach(([f, fx, fz]) => at(f, fx, fy0 + 0.14, fz));

  const platypus = buildPlatypus(oasisRoot);
  at(platypus, 46, ply0 + 0.16, 78);

  const penguins = [
    [buildPenguin(oasisRoot, false), 89.2, pgy0 + 2.95, 79.4, 0],
    [buildPenguin(oasisRoot, true), 82.0, pgy0 + 0.22, 82.5, 1.6],
    [buildPenguin(oasisRoot, false), 84.8, pgy0 + 0.22, 76.2, 3.1],
  ];
  penguins.forEach(([pg, px, py, pz]) => at(pg, px, py, pz));

  const panda = buildPanda(oasisRoot);
  at(panda, 34, oasisFootY(34, -46), -46);
  panda.rotation.y = 0.25;

  const redPanda = buildRedPanda(oasisRoot);
  at(redPanda, 52, rby + 2.42, -46);
  redPanda.rotation.y = 0.12;

  const lemur = buildLemur(oasisRoot);
  at(lemur, 38, bby + 0.65, -77.5);

  const deer = buildDeer(oasisRoot, 1.08);
  at(deer, 74, oasisFootY(74, -68), -68);
  deer.ai = createWanderAI(74, -68, [58, 98, -92, -48], 3.5, 6.5);

  const fawn = buildDeer(oasisRoot, 0.68);
  at(fawn, 76.4, oasisFootY(76.4, -70), -70);
  fawn.ai = createWanderAI(76.4, -70, [58, 98, -92, -48], 2.0, 4.0);

  const kiwi = buildKiwi(oasisRoot);
  at(kiwi, 80, oasisFootY(80, -24), -24);
  kiwi.ai = createWanderAI(80, -24, [72, 96, -30, -18], 2.8, 5.2);

  const owl = buildOwl(oasisRoot);
  at(owl, 88, oy0 + 3.82, -34);

  parkState = {
    elephant, giraffe, giraffeFriend, welcomeDeer, pig, alpaca, rabbits, capy, capyBaby, otter, ducks,
    flamingos, platypus, penguins, panda, redPanda, lemur, deer, fawn, kiwi, owl, steam,
    perimeterGates, cy0, pgy0, ply0,
    rabbitHappy: 0, penguinSlide: -99,
  };
}

// ======================== 动物深度互动面板 ========================
function interactElephant() {
  const el = parkState.elephant;
  const foods = ["甜苹果", "胡萝卜条", "柚子", "豆乳面包"].filter((k) => (state.item[k] || 0) > 0);
  const feedName = foods[0];
  panel(
    "亚洲象 · 踩踩背（西南疏林大草原）",
    "灰蓝色的大象踩踩背在 45 米宽的阳光草原上慢悠悠扇着耳朵，旁边榕树棚下铺着暖暖草编按摩垫。",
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
          tell(first ? "踩踩背轻手轻脚帮你松了松肩，还送了你一枚「踩踩背纪念章」！" : "踩踩背轻手轻脚帮你松了松肩，浑身轻松多了！");
          exit();
        },
      ],
      [
        feedName ? `喂它吃 ${feedName}（余 ${state.item[feedName]}）` : "摸摸长鼻子",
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
  const following = elapsed < pig.followUntil;
  panel(
    "自由小猪 · 猪皮（阳光风车大牧场）",
    "粉扑扑的小猪猪皮系着青绿领巾，摇着螺旋小尾巴仰头看你。它可以在整座湿地绿洲里陪你散步，到了公园大闸门会自动停下目送哦！",
    [
      [
        feedName ? `喂 ${feedName} · 一起在园内散步 3 分钟` : "挠挠圆肚皮 · 喊它一起在园内散步",
        () => {
          if (feedName) state.item[feedName]--;
          pig.happyUntil = elapsed + 3.5;
          pig.followUntil = elapsed + 180;
          pose("wave", 1.8);
          fx("card");
          const first = logFauna("zhupi");
          tell(first ? "结识了小猪「猪皮」！它开心原地转圈，决定陪你逛遍大公园~" : "猪皮哼哼两声，颠颠地跟上你在大公园散步！");
          exit();
        },
      ],
      ...(following ? [["让猪皮回牧场自己玩", () => {
        pig.followUntil = 0;
        tell("猪皮摇摇小尾巴，蹦蹦跳跳回风车牧场玩去啦。");
        exit();
      }]] : []),
      ["查看生物手账", faunaBook],
    ],
  );
}

// ======================== 绿洲内交互仲裁（含四座大门闸门 + 牧场闸门 + 全部 17 动物） ========================
function parkOptions() {
  if (!parkState || !state.inPark || state.inRoom || state.layer || aboard) return [];
  const list = [];
  const { elephant, giraffe, pig, alpaca, deer, kiwi, perimeterGates } = parkState;

  // 1. 东南西北四座返城观光接驳站（乘车返回城区对应站点）
  for (const { meta } of perimeterGates) {
    if (hypot(state.x - meta.ox, state.z - meta.oz) < 5.8) {
      list.push({
        x: meta.ox,
        z: meta.oz,
        name: `乘${meta.line}（${meta.name}）→ 回${meta.cityLabel}`,
        fn: () => exitOasis(meta.id),
      });
    }
  }
  // 2. 牧场内部双开木闸门（推开通行，防动物随意乱串）
  for (const rg of ranchGates) {
    if (hypot(state.x - rg.x, state.z - rg.z) < 4.2) {
      const isOpen = elapsed < rg.openUntil;
      list.push({
        x: rg.x,
        z: rg.z,
        name: isOpen ? "关上牧场木闸门" : "推开牧场木闸门",
        fn: () => {
          rg.openUntil = isOpen ? 0 : elapsed + 4.5;
          fx("door");
          tell(isOpen ? "咔哒一声合上了木闸门。" : "推开了牧场木闸门，4 秒后会自动轻合。");
        },
      });
    }
  }
  // 3. 动态漫步动物交互
  if (distance(elephant.position) < 5.5)
    list.push({ x: elephant.position.x, z: elephant.position.z, name: "跟大象踩踩背玩", fn: interactElephant });
  if (distance(pig.position) < 3.0)
    list.push({ x: pig.position.x, z: pig.position.z, name: "摸摸小猪猪皮", fn: interactPig });
  if (distance(alpaca.position) < 3.2)
    list.push({
      x: alpaca.position.x, z: alpaca.position.z, name: "给羊驼毛球梳毛",
      fn: () => {
        alpaca.happyUntil = elapsed + 3.6;
        alpaca.bubbleStart = elapsed;
        pose("wave", 1.8); fx("bell");
        const first = logFauna("maoqiu");
        tell(first ? "结识安第斯羊驼「毛球」！它开心连蹦，吐出一串亮晶晶小泡泡！" : "毛球蓬松的卷毛软乎乎的，冲你吐出彩虹小泡泡。");
      },
    });
  if (distance(deer.position) < 4.0)
    list.push({
      x: deer.position.x, z: deer.position.z, name: "喂红枫林梅花鹿一家",
      fn: () => {
        deer.happyUntil = parkState.fawn.happyUntil = elapsed + 3.6;
        pose("wave", 1.8); fx("card");
        const first = logFauna("taitai");
        tell(first ? "结识秋枫林梅花鹿家族「苔苔与小鹿」！它们优雅地鞠躬点头。" : "大鹿和小鹿温柔点头致谢，秋枫林沙沙作响。");
      },
    });
  if (distance(kiwi.position) < 3.2)
    list.push({
      x: kiwi.position.x, z: kiwi.position.z, name: "喂奇异鸟毛猕猴",
      fn: () => {
        kiwi.happyUntil = elapsed + 3.6;
        pose("wave", 1.8); fx("bell");
        const first = logFauna("kiwi");
        tell(first ? "结识新西兰奇异鸟「毛猕猴」！圆滚滚的它嗒嗒啄食还吹了声口哨！" : "毛猕猴摇着圆身子，欢快啄起苔藓虫干。");
      },
    });
  // 4. 定点展区互动（长颈鹿天空栈道、兔丘、水豚温泉、海獭、荷塘鸭、火烈鸟、鸭嘴兽、企鹅、熊猫、小熊猫、狐猴、猫头鹰、零食补给车）
  const fixedSpots = [
    [-68, 66.8, 7.5, "喂长颈鹿 · 高高", () => {
      giraffe.happyUntil = elapsed + 4;
      const onDeck = oasisSkywalkY(state.x, state.z) > 2.0;
      pose("wave", 2); fx("card");
      const first = logFauna("gaogao");
      tell(onDeck
        ? (first ? "站在 3.2 米天空栈道与长颈鹿「高高」四目平视！它温柔轻蹭你的手心。" : "高高从金合欢树间探过长脖子，温柔吃掉嫩树叶！")
        : "走上旁边 3.2 米天空木栈道，就能和长颈鹿高高面对面平视哦！");
    }],
    [-46, -44, 5.2, "喂三叶草兔丘的垂耳兔", () => {
      parkState.rabbitHappy = elapsed + 3.6; pose("wave", 1.8); fx("bell");
      const first = logFauna("rabbits");
      tell(first ? "结识三只垂耳兔！它们齐刷刷竖起耳朵蹦过来。" : "三只小兔子啃着胡萝卜，小尾巴一抖一抖。");
    }],
    [44, 41.5, 6.2, "摸摸温泉水豚一家", () => {
      parkState.capy.happyUntil = parkState.capyBaby.happyUntil = elapsed + 3.4; pose("wave", 1.8); fx("card");
      const first = logFauna("youdun");
      tell(first ? "结识水豚一家「柚墩墩与小橘」！泡在温泉石池里稳如泰山。" : "一大一小两只水豚眯眼点头，头顶的柚子和橘子纹丝不动。");
    }],
    [16, 17, 5.5, "递贝壳给湿地海獭敲敲", () => {
      parkState.otter.happyUntil = elapsed + 4.2; pose("wave", 1.8); fx("bell");
      const first = logFauna("qiaoqiao");
      tell(first ? "结识海獭「敲敲」！它翻身仰躺，把贝壳放在肚皮上叮当敲响！" : "敲敲在湿地大湖里仰泳拍肚皮，敲出清脆节拍。");
    }],
    [0, 0, 5.2, "在湖心亭喂荷塘小鸭 / 看手账", () => {
      pose("wave", 1.8); fx("bell"); logFauna("ducks");
      panel("白鹭湿地湖心亭", "四面都是 60 米宽阔的碧绿湖水与荷花滩，微风阵阵，可以静坐看云或翻看生物手账。", [
        ["撒一把谷粒喂荷塘小鸭", () => { fx("card"); tell("四只小鸭嘎嘎游到木栈桥下，溅起一串亮晶晶的水花！"); exit(); }],
        ["打开《柚灯生物手账》", faunaBook],
        ["买动物零食（甜苹果/胡萝卜条）", () => market("绿洲补给亭", 0, 24, ["甜苹果", 4], ["胡萝卜条", 3])],
      ]);
    }],
    [64, 44, 7.5, "喂红树滩火烈鸟群看起舞", () => {
      parkState.flamingos.forEach(([f]) => (f.happyUntil = elapsed + 4)); pose("wave", 2); fx("card");
      const first = logFauna("flamingos");
      tell(first ? "结识五只粉红火烈鸟！它们同步展开粉色双翼在浅滩翩翩起舞。" : "五只火烈鸟齐刷刷抖开粉色羽毛，像一片绯红的云。");
    }],
    [46, 72.5, 6.2, "轻点溪面找澳洲鸭嘴兽平平", () => {
      parkState.platypus.happyUntil = elapsed + 4; pose("wave", 1.8); fx("bell");
      const first = logFauna("pingping");
      tell(first ? "结识澳洲鸭嘴兽「平平」！它在清溪里翻身仰泳溅起水花。" : "平平晃着宽扁鸭嘴，在鹅卵石清溪里悠闲转圈。");
    }],
    [82, 74, 7.5, "抛小银鱼给冰岩企鹅家族", () => {
      parkState.penguins.forEach(([pg]) => (pg.happyUntil = elapsed + 4.2));
      parkState.penguinSlide = elapsed; pose("wave", 2); fx("card");
      const first = logFauna("penguins");
      tell(first ? "结识极地冰岩企鹅家族！摇摇拍着翅膀从长冰滑梯哧溜滑进了深蓝海湾！" : "企鹅们摇摇摆摆接住小银鱼，开心连拍小翅膀。");
    }],
    [34, -41.5, 5.5, "递鲜竹笋给大熊猫团团", () => {
      parkState.panda.happyUntil = elapsed + 4.2; pose("wave", 2); fx("card");
      const first = logFauna("tuantuan");
      tell(first ? "结识竹海大熊猫「团团」！它抱着鲜竹笋左右摇晃幸福打滚！" : "团团在竹海里咔嚓咔嚓啃着竹笋，圆耳朵一抖一抖。");
    }],
    [52, -41.8, 5.2, "举苹果吸引树冠小熊猫红豆", () => {
      parkState.redPanda.happyUntil = elapsed + 4; pose("wave", 2); fx("bell");
      const first = logFauna("hongdou");
      tell(first ? "结识小熊猫「红豆」！它在高木廊桥上直立起身双爪讨苹果！" : "红豆甩着蓬松条纹大尾巴，好奇凑近闻苹果香。");
    }],
    [38, -74.5, 5.5, "陪环尾狐猴条条晒太阳", () => {
      parkState.lemur.sunUntil = elapsed + 5.5; pose("sit", 3.5); tickClock(0.25); fx("card");
      const first = logFauna("tiaotiao");
      tell(first ? "结识环尾狐猴「条条」！它立刻盘腿张开双臂面朝太阳打坐！" : "条条在猴面包树下张臂晒太阳，长尾巴悠哉轻摇。");
    }],
    [88, -31.5, 5.0, "听守望树屋猫头鹰咕咕讲趣事", () => {
      parkState.owl.happyUntil = elapsed + 4.5; fx("bell");
      const first = logFauna("gugu");
      tell((first ? "结识树屋猫头鹰「咕咕」！" : "") + "咕咕眨眨金黄圆眼：这片 5.7 万㎡ 的城郊湿地绿洲半岛有 4 条观光专线连通全城，晴夜站上西南 3.2 米长颈鹿天空栈道还能看流星哦！");
    }],
  ];
  for (const [fx, fz, reach, name, fn] of fixedSpots) {
    if (hypot(state.x - fx, state.z - fz) < reach) list.push({ x: fx, z: fz, name, fn });
  }
  return list;
}

// ======================== 每帧动画（仅在绿洲可见时更新，全员零抖动平滑步态） ========================
function tickPark(dt) {
  if (!parkState || !state.inPark) return;
  const t = elapsed, rain = state.weather === 1, night = state.time >= 21 || state.time < 6;
  const {
    elephant, giraffe, pig, alpaca, rabbits, capy, capyBaby, otter, ducks,
    flamingos, platypus, penguins, panda, redPanda, lemur, deer, fawn, kiwi, owl, steam,
    cy0, pgy0, ply0,
  } = parkState;

  // 0. 牧场实体双开木闸门平滑旋转动画
  for (const rg of ranchGates) {
    const targetAng = elapsed < rg.openUntil ? 1.38 : 0;
    rg.angle += (targetAng - rg.angle) * min(1, dt * 6);
    rg.leftLeaf.rotation.y = rg.angle;
    rg.rightLeaf.rotation.y = -rg.angle;
  }

  // 1. 大象踩踩背：西南 45m 疏林大草原平滑漫步（按摩时稳稳走回草垫）
  let elOverride = null;
  if (t < elephant.massageUntil) elOverride = { x: -45.2, z: 54.0, startDist: 0.8, stopDist: 0.45 };
  else if (rain) elOverride = { x: -48.0, z: 54.0, startDist: 1.2, stopDist: 0.6 };
  const elBlend = stepWander(elephant, 1.25, 1.3, dt, elOverride);
  if (t < elephant.massageUntil && elBlend < 0.2) {
    elephant.rotation.y = smoothAngleStep(elephant.rotation.y, atan2(-42 - elephant.position.x, 54 - elephant.position.z), 2.5, dt);
  }
  elephant.tick(t, elBlend, rain, night, dt);

  // 2. 长颈鹿高高 & 南门迎宾动物
  giraffe.tick(t, dt);
  if (parkState.giraffeFriend) parkState.giraffeFriend.tick(t + 1.2, dt);
  if (parkState.welcomeDeer) {
    const wb = stepWander(parkState.welcomeDeer, 0.95, 1.35, dt);
    parkState.welcomeDeer.tick(t + 0.8, wb, dt);
  }

  // 3. 小猪猪皮：大牧场自由巡游 / 牧场内跟随（一旦玩家走出牧场木闸门或靠近大闸门，自动在门内停步告别脱离，绝不跑出围栏！）
  let pigOverride = null;
  let pigSleep = false;
  if (t < pig.followUntil) {
    const leftRanch = state.x > -12.5 || state.z > -12.5;
    const distHero = hypot(state.x - pig.position.x, state.z - pig.position.z);
    if (leftRanch) {
      pig.followUntil = 0;
      pig.happyUntil = t + 2.5;
      tell("猪皮在牧场木闸门内停下摇了摇小尾巴，目送你走出去啦（它不会跑出围栏哦~）", 4.2);
    } else if (distHero > 34) {
      pig.followUntil = 0;
    } else {
      const tx = clamp(state.x, -100, -16), tz = clamp(state.z, -100, -16);
      pigOverride = { x: tx, z: tz, startDist: 2.3, stopDist: 1.45 };
    }
  } else if (night) {
    pigOverride = { x: -72, z: -70, startDist: 1.5, stopDist: 0.7 };
    pigSleep = hypot(pig.position.x + 72, pig.position.z + 70) < 1.2;
  }
  const pigBlend = stepWander(pig, pigOverride && t < pig.followUntil ? 2.8 : 1.35, 2.2, dt, pigOverride);
  // 硬约束：猪皮坐标始终保持在西北阳光牧场围栏内
  pig.position.x = clamp(pig.position.x, -102, -15.5);
  pig.position.z = clamp(pig.position.z, -102, -15.5);
  pig.tick(t, pigBlend, rain, pigSleep, dt);

  // 4. 羊驼毛球（大草坡平滑巡游）+ 三只垂耳兔
  const alpBlend = stepWander(alpaca, 1.05, 1.6, dt);
  alpaca.tick(t, alpBlend);
  const rabHappy = t < parkState.rabbitHappy;
  for (let i = 0; i < rabbits.length; i++) {
    const [r, rx, rz, ph] = rabbits[i];
    const hop = abs(sin(t * (rabHappy ? 8 : 2.6) + ph));
    const nx = rx + sin(t * 0.35 + ph) * 1.4, nz = rz + cos(t * 0.3 + ph) * 1.2;
    at(r, nx, oasisFootY(nx, nz) + 0.04 + hop * (rabHappy ? 0.24 : 0.06), nz);
    r.rotation.y = smoothAngleStep(r.rotation.y, atan2(cos(t * 0.35 + ph) * 1.4, -sin(t * 0.3 + ph) * 1.2), 2.5, dt);
  }

  // 5. 水豚温泉 + 海獭 + 湿地大湖四只小鸭 + 五只火烈鸟 + 鸭嘴兽 + 极地冰岩企鹅
  capy.tick(t);
  capyBaby.tick(t + 0.7);
  for (let i = 0; i < steam.length; i++) {
    const phase = (t * 0.38 + i * 0.22) % 1;
    steam[i].position.y = cy0 + 0.52 + phase * 1.05;
    steam[i].scale.setScalar(0.14 + 0.1 * sin(phase * P));
  }
  otter.tick(t);
  for (let i = 0; i < ducks.length; i++) {
    const ang = t * (0.28 + i * 0.06) + i * 1.57;
    const dx = cos(ang) * (16 + i * 2.8), dz = sin(ang) * (12 + i * 1.8);
    at(ducks[i], dx, -0.22 + 0.015 * sin(t * 3.5 + i), dz);
    ducks[i].rotation.y = atan2(-sin(ang) * (16 + i * 2.8), cos(ang) * (12 + i * 1.8));
  }
  flamingos.forEach(([f, , , ph]) => f.tick(t, ph));
  const plAng = t * 0.42;
  at(platypus, 46 + cos(plAng) * 3.2, ply0 + 0.16, 78 + sin(plAng) * 2.2);
  platypus.rotation.y = atan2(-sin(plAng) * 3.2, cos(plAng) * 2.2);
  const slideAge = t - parkState.penguinSlide;
  if (slideAge >= 0 && slideAge < 2.6) {
    const sp = min(1, slideAge / 1.3);
    at(penguins[0][0], mix(89.2, 83.2, sp), mix(pgy0 + 2.95, pgy0 + 0.22, sp), mix(79.4, 80.2, sp));
    penguins[0][0].rotation.y = -1.45;
  } else {
    at(penguins[0][0], 89.2, pgy0 + 2.95, 79.4);
    penguins[0][0].rotation.y = -0.9;
  }
  penguins.forEach(([pg, , , , ph]) => pg.tick(t, ph));

  // 6. 东北竹海山谷 + 35m 秋枫鹿林（大鹿 + 小鹿丝滑无抖动！）+ 奇异鸟 + 猫头鹰
  panda.tick(t);
  redPanda.tick(t, dt);
  lemur.tick(t, dt);
  const deerBlend = stepWander(deer, 1.05, 1.35, dt);
  deer.tick(t, deerBlend, dt);
  const fawnBlend = stepWander(fawn, 1.12, 1.5, dt, {
    x: deer.position.x - sin(deer.rotation.y) * 2.2,
    z: deer.position.z - cos(deer.rotation.y) * 2.2,
    startDist: 2.6,
    stopDist: 1.45,
  });
  fawn.tick(t, fawnBlend, dt);
  const kiwiBlend = stepWander(kiwi, 0.95, 1.8, dt);
  kiwi.tick(t, kiwiBlend, dt);
  owl.tick(t, night);
}
