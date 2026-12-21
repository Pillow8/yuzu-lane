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
  // 中央白鹭湿地大湖盆地 + 微微隆起的湖心观鸟岛
  const basin = lf < 1.18 ? -1.18 * grade(1.18 - lf, 0, 0.42) * (1 - isl) : 0;
  const islandLift = isl * 0.46;
  // 远离主十字路与大湖处自然隆起成层叠山丘、缓坡与台地（告别“大平层”）
  const clearAxis = grade(min(abs(x), abs(z)), 5.8, 17);
  const clearLake = grade(lf, 1.06, 1.46);
  const nwHill = x < 0 && z < 0
    ? grade(-x, 16, 84) * grade(-z, 16, 84) * (1.85 + 0.72 * sin(x * 0.062 + 0.5) * cos(z * 0.058))
    : 0;
  const neValley = x > 0 && z < 0
    ? grade(x, 16, 94) * grade(-z, 16, 94) * (3.25 + 1.05 * sin(x * 0.052 + z * 0.048) + 0.45 * cos(x * 0.09 - z * 0.08))
    : 0;
  const swSavanna = x < 0 && z > 0
    ? grade(-x, 18, 92) * grade(z, 18, 92) * (1.45 + 0.52 * sin(x * 0.055 - z * 0.052))
    : 0;
  const seCoast = x > 0 && z > 0
    ? grade(x, 20, 96) * grade(z, 20, 96) * (0.95 + 0.58 * grade(hypot(x - 94, z - 84), 28, 8) + 0.32 * sin(x * 0.07) * cos(z * 0.07))
    : 0;
  // 外围柔和环抱山脊（在进园视野边缘营造山谷绿洲的包裹层次感）
  const rim = grade(max(abs(x), abs(z)), 104, 124) * 2.4;
  return basin + islandLift + clearAxis * clearLake * (nwHill + neValley + swSavanna + seCoast) + rim;
}
function oasisFootY(x, z) {
  const sky = oasisSkywalkY(x, z);
  if (sky > 0.01) return oasisTerrain(-55, 71) + sky;
  if (onOasisBridge(x, z) && oasisLakeFactor(x, z) < 1.12) return max(0.28, oasisTerrain(x, z));
  // 极地冰湾观景木栈台与火烈鸟红树观景栈道脚底精准抬升（杜绝双脚陷入木板）
  if (x >= 71.2 && x <= 74.8 && z >= 75.2 && z <= 86.8) return max(oasisTerrain(x, z), oasisTerrain(84, 80) + 0.34);
  if (x >= 58.0 && x <= 61.0 && z >= 39.2 && z <= 48.8) return max(oasisTerrain(x, z), oasisTerrain(68, 44) + 0.34);
  return max(-0.08, oasisTerrain(x, z));
}

// 21 位生物手账元数据（全部栖息于 5.7 万㎡ 湿地绿洲 16 处分区栖息地 + 井巷橘猫柚皮）
const faunaMeta = [
  ["caicaibei", "踩踩背与小踩", "亚洲象母子", "绿洲西南 · 大象榕荫保护区", "在围栏大象栖息地漫步、爱在榕树亭旁帮街坊轻踩松肩，如今还带着圆滚滚的小象「小踩」。"],
  ["gaogao", "高高与长颈鹿群", "长颈鹿家族", "绿洲西南 · 3.2m 金合欢天空栈道", "三只高矮各异的长颈鹿栖息在金合欢林院落里，走上 3.2 米天空观景台正好与高高四目平视！"],
  ["zebras", "斑斑斑马群", "草原斑马", "绿洲西南 · 斑马疏林牧场", "三匹黑白条纹鲜明的草原斑马拥有独立的木栅饮水牧场，阳光下甩着马鬃悠闲吃草。"],
  ["zhupi", "猪皮与小猪仔", "牧场小猪一家", "绿洲西北 · 风车红屋小猪院", "在风车红屋和泥塘边撒欢的小猪一家，喂完零食猪皮会陪你逛遍牧场，到木闸门会懂事停步目送。"],
  ["maoqiu", "毛球与羊驼群", "安第斯羊驼", "绿洲西北 · 羊驼干草坡", "三只奶油、焦糖与可可色卷毛羊驼在干草棚山坡上悠闲散步，梳毛开心时会连蹦吐泡泡。"],
  ["rabbits", "五只垂耳兔", "垂耳兔群", "绿洲西北 · 霍比特三叶草兔丘", "住在带圆木门的草坡洞屋里，听见胡萝卜脆响会五只一起蹦跳围拢过来。"],
  ["sheep", "云朵绵羊群", "云朵绵羊", "绿洲西北 · 白栅栏绵羊圈", "四只像软绵绵白云一样的小绵羊，安安静静住在白色木栅栏和牧羊小屋里打盹吃草。"],
  ["youdun", "柚墩墩水豚一家", "南美水豚家族", "绿洲东南 · 阶梯岩石温泉谷", "四只大小水豚顶着柚子和橘子，泡在竹筒流水的双层露天石池温泉里稳如泰山。"],
  ["qiaoqiao", "敲敲海獭伴侣", "湿地海獭", "中央白鹭湿地大湖 · 浮木湾", "一对海獭在木桩浮台旁仰泳拍肚皮，递给它一枚贝壳就会叮叮当当敲起来。"],
  ["ducks", "荷塘水鸭群", "绿头与小黄鸭", "中央白鹭湿地大湖 · 睡莲滩", "六只圆滚滚的小鸭在 60 米大湖的睡莲、锦鲤与垂柳栈桥间慢悠悠画圈游水。"],
  ["egrets", "湿地白鹭群", "生态白鹭", "中央白鹭湿地大湖 · 芦苇沙洲", "优雅修长的雪白鹭鸟栖息在湖心芦苇小洲与高空，是这片湿地绿洲的生态名片。"],
  ["flamingos", "粉红火烈鸟群", "热带火烈鸟", "绿洲东南 · 红树浅水泻湖", "七只优雅单脚站立的粉红火烈鸟住在红树林浅滩，投喂小虾后会同步展开粉色双翼轻舞。"],
  ["pingping", "平平鸭嘴兽伴侣", "澳洲鸭嘴兽", "绿洲东南 · 鹅卵石拱桥清溪", "一对来自南半球的珍稀萌宠，在木拱桥下的鹅卵石清溪里悠然游弋、翻身仰泳。"],
  ["penguins", "摇摇晃晃企鹅家族", "极地跳岩企鹅", "绿洲东南 · 南极冰洞海湾", "六只大人与绒毛企鹅宝宝守着拱形冰洞与长冰滑梯，抛条小银鱼就会哧溜滑进蓝海！"],
  ["tuantuan", "团团与圆圆", "中国大熊猫母子", "绿洲东北 · 翠竹海熊猫谷", "栖息在七十多株高竹环绕的竹海谷地里，妈妈团团抱着鲜竹笋，宝宝圆圆在木架旁打滚。"],
  ["hongdou", "红豆与栗子", "树冠小熊猫", "绿洲东北 · 树冠索桥木屋", "两只蓬松条纹大尾巴的小熊猫住在高架木桥树屋上，举起甜苹果就会直立双爪讨食。"],
  ["tiaotiao", "条条狐猴群", "环尾狐猴", "绿洲东北 · 猴面包树阳光石台", "三只高翘黑白环纹长尾的狐猴，最爱在大猴面包树石台上排排坐张开双臂晒太阳！"],
  ["taitai", "苔苔梅花鹿家族", "东亚梅花鹿", "绿洲东北 · 秋枫鹿林山坡", "公鹿、母鹿与两只斑点小鹿在连绵三色红枫山坡和木棚间优雅漫步，喂食后会温柔鞠躬。"],
  ["kiwi", "毛猕猴奇异鸟", "新西兰奇异鸟", "绿洲东北 · 蕨类苔藓幽谷", "两只罕见圆绒毛无翅长嘴萌鸟，在倒木与蕨类幽谷里嗒嗒啄食并吹起清脆口哨。"],
  ["gugu", "咕咕", "树屋猫头鹰", "绿洲东北 · 双层松木守望塔", "栖息在俯瞰山谷的双层松木观景塔里，天黑亮灯后睁大金黄圆眼分享城中趣事。"],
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
  if(obj.animal?.visit && !obj.animal.visit.leave) {
    ai.blend*=Math.exp(-dt*7);
    return ai.blend;
  }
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

// ======================== Clay wildlife ========================
function mane(a, col, from, to, n) {
  for (let i = 0; i < n; i++) {
    const u = i / n;
    sculpt(
      a.neck,
      col,
      0,
      mix(from[0], to[0], u),
      mix(from[1], to[1], u),
      0.097,
      ((to[0] - from[0]) / n) * 2.1,
      0.155,
      "ear",
      10,
    ).rotation.x = -0.48;
  }
}
function switchTail(a, col, len) {
  taper(a.tail, a.coat, [
    [0, 0, 0, 0.042],
    [0, -len * 0.33, -0.143, 0.035],
    [0.012, -len * 0.86, -0.195, 0.024],
  ]);
  sculpt(a.tail, col, 0.012, -len * 0.88, -0.197, 0.108, len * 0.38, 0.102, "petal", 12);
}
function fringe(p, col, w, y, z, n = 5) {
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1) - 0.5;
    sculpt(
      p,
      col,
      u * w,
      y - u * u * w * 0.29,
      z - 0.08 * u * u,
      w * 0.38,
      w * (0.38 + 0.075 * cos(i * 4)),
      w * 0.32,
      "pear",
      10,
    ).rotation.z = 0.34 + u;
  }
}
function woolly(a) {
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      const u = (TAU * (i + j * 0.5)) / 12,
        r = j === 1 ? 0.424 : 0.373;
      sculpt(
        a.body,
        a.coat,
        sin(u) * a.w * r,
        (j - 1) * a.h * 0.237 + 0.024 * sin(u * 3),
        cos(u) * a.d * r,
        a.w * 0.31,
        a.h * 0.38,
        a.w * 0.38,
        "cheek",
        10,
      ).rotation.z = 0.4 * sin(u);
    }
  fringe(a.face, a.coat, 0.78, 0.393, 0.214);
}
function fountain(a, bubbles) {
  const drops = Array.from({ length: bubbles ? 5 : 8 }, (_, i) => {
    const drop = group(a.head);
    ball(drop, i % 3 ? 0x94dbe9 : milk, 0, 0, 0, 0.092);
    drop.scale.setScalar(0);
    return drop;
  });
  return () => {
    const age = elapsed - (bubbles ? a.o.bubbleStart : a.o.sprayStart);
    for (let i = 0; i < drops.length; i++) {
      const u = (age * 0.91 + i * 0.139) % 1,
        d = drops[i];
      d.scale.setScalar(age >= 0 && age < 2.25 ? sin(P * u) : 0);
      d.position.set(
        (i - drops.length * 0.5) * u * 0.157,
        bubbles ? u * 0.66 : u * 1.75 - u * u * 1.43 - 0.31,
        (bubbles ? 0.24 : 1.26) + u * 0.67,
      );
    }
  };
}
function buildElephant(parent, baby = false) {
  const blue = baby ? 0x91b1bf : 0x7998ad;
  const a = faunaRig(parent, "elephant", blue, 1.087, 1.47, 1.42, 2.06, 1.47, 0.875, 1.14, 1.06, 1.035);
  animalFace(a, blue, 0.098, 0.275);
  animalEars(a, blue, 0xe2ad9e, 0.735, 0.984, 1.88, 0.356, 0.164, "petal");
  for (const s of [-1, 1]) {
    sculpt(a.face, 0xe4aa96, s * 0.32, -0.057, 0.362, 0.128, 0.058, 0.049);
    if (!baby)
      taper(
        a.head,
        milk,
        [
          [s * 0.222, -0.119, 0.392, 0.078],
          [s * 0.264, -0.295, 0.557, 0.059],
          [s * 0.276, -0.305, 0.769, 0.002],
        ],
        11,
      );
  }
  const nose = group(a.head, 0, 0, 0.413);
  taper(
    nose,
    blue,
    [
      [0, 0.149, -0.064, 0.151],
      [0, -0.035, 0.066, 0.159],
      [0, -0.43, 0.146, 0.117],
      [0, -0.843, 0.253, 0.09],
      [0, -0.943, 0.462, 0.084],
      [0, -0.865, 0.605, 0.103],
    ],
    16,
    32,
  );
  for (const s of [-1, 1]) ball(nose, ink, 0.039 * s, -0.852, 0.621, 0.049, 0.032, 0.051);
  for (let i = 0; i < 3; i++) {
    const y = -0.137 - i * 0.098;
    taper(
      nose,
      0x648799,
      [
        [-0.08, y, 0.206 + i * 0.011, 0.003],
        [0, y - 0.02, 0.235 + i * 0.01, 0.01],
        [0.08, y, 0.206 + i * 0.011, 0.003],
      ],
      6,
    );
  }
  if (!baby) {
    for (let j = -2; j <= 2; j++)
      taper(a.body, [teal, red, yolk, red, teal][j + 2], [
        [-0.62, 0.384, j * 0.148, 0.083],
        [-0.389, 0.59, j * 0.148, 0.085],
        [0, 0.676, j * 0.148, 0.09],
        [0.389, 0.59, j * 0.148, 0.085],
        [0.62, 0.384, j * 0.148, 0.083],
      ]);
    sculpt(a.body, yolk, 0.124, 0.836, 0, 0.212, 0.222, 0.264, "pear");
    sculpt(a.body, red, 0.124, 0.852, 0.134, 0.076, 0.053, 0.084);
    for (const s of [-1, 1]) ball(a.body, furInk, 0.124 + s * 0.061, 0.874, 0.076, 0.03);
  }
  paws(a, 0.203, blue, true);
  for (const { l, hip } of a.legs)
    for (let i = -1; i <= 1; i++)
      sculpt(l, 0xcdd8d6, i * 0.093, -hip + 0.075, 0.224 - 0.028 * abs(i), 0.097, 0.113, 0.076, "pad", 9);
  switchTail(a, ink, 0.69);
  const spray = fountain(a, false);
  a.rate = 3.85;
  a.bow = 0.035;
  a.animate = (t, joy, eat, pet, groom, rain) => {
    const press = elapsed < a.o.massageUntil;
    nose.rotation.x = -joy * (press ? 0.258 : 0.506 - 0.216 * pet) - 0.07 * rain + 0.071 * sin(t * (press ? 6.5 : 2));
    nose.rotation.z = 0.107 * sin(t * 2) + 0.16 * joy * sin(t * 4);
    a.head.rotation.x -= 0.26 * eat;
    if (press) {
      a.head.rotation.x += 0.083;
      nose.rotation.z = 0.251 * sin(t * 4.9);
    }
    if (press)
      for (const { l, ph, end } of a.legs)
        if (end > 0) {
          const lift = max(0, ph * sin(t * 6.5));
          l.rotation.x = -0.54 * lift;
          l.position.y += 0.13 * lift;
        }
    spray();
  };
  return finishFauna(a, baby ? 0.56 : 1, baby);
}
function buildGiraffe(parent) {
  const gold = 0xf2bd5f,
    brown = 0x99502a;
  const a = faunaRig(parent, "giraffe", gold, 1.86, 0.897, 0.955, 1.63, 4.49, 0.942, 0.514, 0.491, 0.655, false, 52);
  const spots = (x, y, z) =>
    cos(17 * z + 2 * sin(y * 5)) + sin(y * 19 + x * 6) + cos(17 * x + y * 3) > 0.48 ? brown : null;
  a.torso.paint = spots;
  taper(
    a.neck,
    gold,
    [
      [0, -0.14, -0.111, 0.296],
      [0, 0.446, 0.04, 0.226],
      [0, 1.465, 0.176, 0.166],
      [0, 2.236, 0.245, 0.145],
      [0, 2.62, 0.388, 0.174],
    ],
    20,
    68,
  ).paint = spots;
  mane(a, brown, [0.37, -0.16], [2.58, 0.171], 17);
  animalFace(a, gold, 0.144, 0.27);
  animalEars(a, gold, 0xdb8d61, 0.39, 0.617, 1.19);
  const lip = muzzle(a, 0xfdd99c, brown, 0.74, 0.594);
  for (const s of [-1, 1]) {
    ball(lip, brown, s * 0.16, 0.082, 0.24, 0.068);
    taper(a.head, brown, [
      [s * 0.103, 0.144, -0.061, 0.054],
      [s * 0.127, 0.294, -0.08, 0.033],
      [s * 0.135, 0.398, -0.096, 0.045],
    ]);
    sculpt(a.head, bark, s * 0.135, 0.405, -0.096, 0.115, 0.105, 0.11);
  }
  paws(a, 0.093, bark, true, gold, 0.254, 0.28);
  switchTail(a, brown, 0.796);
  a.height = 5;
  a.bow = 0.177;
  a.animate = (t, joy, eat) => {
    a.neck.rotation.x += 0.046 * sin(t * 0.85);
    a.head.rotation.x -= 0.16 * eat;
  };
  return finishFauna(a);
}
function buildPig(parent, baby = false, scarfCol = teal) {
  const pink = baby ? 0xfbc4bc : 0xf6afa8;
  const a = faunaRig(parent, "pig", pink, 0.356, 0.597, 0.556, 0.836, 0.492, 0.351, 0.55, 0.502, 0.511);
  animalFace(a);
  animalEars(a, pink, 0xdd7977, 0.354, 0.438, 0.58);
  const snout = (a.jaw = group(a.face, 0, -0.135, 0.489));
  sculpt(snout, 0xe88283, 0, 0, 0.04, 0.492, 0.211, 0.324, "pad").rotation.x = P / 2;
  for (const s of [-1, 1]) {
    sculpt(snout, 0x92484c, s * 0.105, 0, 0.146, 0.068, 0.136, 0.027);
    sculpt(a.face, 0xf28383, s * 0.34, -0.089, 0.356, 0.16, 0.088, 0.068);
  }
  if (!baby) {
    ring(a.body, scarfCol, 0, 0.031, 0.244, 0.249, 0.044).rotation.x = -0.28;
    sculpt(a.body, scarfCol, 0.204, -0.069, 0.315, 0.157, 0.245, 0.085, "ear").rotation.z = -2.55;
  }
  const hat = group(a.head, 0, 0.235, 0);
  sculpt(hat, 0x7eb34b, 0, 0.008, 0, 0.426, 0.071, 0.34, "petal").rotation.z = -0.095;
  taper(hat, green, [
    [0, 0, 0, 0.022],
    [0.023, 0.081, 0, 0.015],
    [0.071, 0.115, 0, 0.006],
  ]);
  taper(a.tail, 0xe57b77, [
    [0, 0, 0, 0.026],
    [0.044, 0.045, -0.105, 0.023],
    [0.022, 0.12, -0.133, 0.02],
    [-0.054, 0.09, -0.141, 0.018],
    [-0.015, 0.039, -0.142, 0.014],
    [0.013, 0.074, -0.146, 0.006],
  ]);
  paws(a, 0.064, 0x7e4c48, true);
  a.o.followUntil = 0;
  a.rate = 10;
  a.animate = (t, joy, eat, pet, groom, rain) => {
    hat.scale.setScalar(rain ? 1 : 0);
    a.tail.rotation.z += 0.446 * sin(t * 9);
  };
  return finishFauna(a, baby ? 0.58 : 1, baby + "/" + scarfCol);
}
function buildAlpaca(parent, wool = 0xfff5e2, scale = 1) {
  const a = faunaRig(parent, "alpaca", wool, 0.76, 0.691, 0.689, 1.029, 1.637, 0.474, 0.433, 0.451, 0.449);
  taper(
    a.neck,
    wool,
    [
      [0, -0.115, -0.06, 0.242],
      [0, 0.244, 0.071, 0.206],
      [0, 0.586, 0.093, 0.154],
      [0, 0.877, 0.19, 0.171],
    ],
    14,
  );
  animalFace(a, wool);
  animalEars(a, wool, 0xe4aa8b, 0.248, 0.654, 0.139);
  muzzle(a, 0xf1d2ad, bark, 0.62, 0.454);
  woolly(a);
  paws(a, 0.079, bark, true);
  sculpt(a.tail, wool, 0, 0.042, -0.073, 0.167, 0.256, 0.18, "pear").rotation.x = -0.64;
  const bubble = fountain(a, true);
  a.animate = (t, joy, eat, pet, groom) => {
    a.neck.rotation.z = 0.116 * joy * sin(t * 5) + 0.036 * sin(t * 1.48);
    a.body.position.y += 0.12 * (joy - groom) * abs(sin(t * 7));
    bubble();
  };
  return finishFauna(a, scale);
}
function buildRabbit(parent, col = 0xfff8ef) {
  const a = faunaRig(parent, "rabbit", col, 0.186, 0.332, 0.331, 0.418, 0.337, 0.155, 0.325, 0.305, 0.295);
  animalFace(a, col, 0.158);
  animalEars(a, col, 0xf5ac9a, 0.328, 0.996, 2.784, 0.388, 0.256, "petal");
  muzzle(a, milk, 0xd97472);
  paws(a, 0.047, milk);
  for (const s of [-1, 1]) sculpt(a.body, col, s * 0.119, -0.045, -0.09, 0.155, 0.216, 0.206, "pear").rotation.x = 0.39;
  sculpt(a.tail, milk, 0, 0.028, -0.045, 0.155, 0.163, 0.155, "petal");
  a.animate = (t, joy) => {
    for (const { e, s } of a.ears) e.rotation.z += s * joy * 1.94;
  };
  return finishFauna(a);
}
function buildSheep(parent, scale = 1, woolCol = 0xfffaf0) {
  const a = faunaRig(parent, "sheep", woolCol, 0.456, 0.658, 0.603, 0.845, 0.606, 0.389, 0.417, 0.432, 0.405);
  animalFace(a, 0x9a6955);
  animalEars(a, 0x896151, peach, 0.322, 0.551, 1.897, 0.354, 0.144, "petal");
  muzzle(a, 0xe4b58e);
  woolly(a);
  paws(a, 0.074, furInk, true, 0x9a6955);
  sculpt(a.tail, woolCol, 0, -0.01, -0.074, 0.184, 0.214, 0.163);
  a.animate = (t, joy, eat, pet, groom) => {
    a.head.rotation.z += 0.17 * groom * cos(t * 5);
  };
  return finishFauna(a, scale);
}
function buildZebra(parent, scale = 1) {
  const a = faunaRig(parent, "zebra", milk, 0.934, 0.711, 0.775, 1.387, 1.678, 0.766, 0.448, 0.472, 0.573, false, 56);
  const stripe = 0x382e38;
  a.torso.paint = (x, y, z) => (y > -0.27 && cos(33 * z + sin(8 * y) * 1.36 + z * y * 9) > 0.04 ? stripe : null);
  taper(
    a.neck,
    milk,
    [
      [0, -0.13, -0.12, 0.261],
      [0, 0.202, 0.009, 0.259],
      [0, 0.547, 0.148, 0.19],
      [0, 0.771, 0.303, 0.177],
    ],
    18,
    44,
  ).paint = (x, y, z) => (cos(34 * y + 9 * z) > 0.074 ? stripe : null);
  mane(a, stripe, [0.18, -0.21], [0.937, 0.181], 11);
  animalFace(a);
  animalEars(a, milk, stripe, 0.297, 0.561, 0.298);
  muzzle(a, 0x665358, furInk, 0.796, 0.648);
  for (let i = -1; i <= 1; i++)
    taper(a.face, stripe, [
      [i * 0.22, 0.39, -0.193, 0.061],
      [i * 0.18, 0.435, 0.166, 0.055],
      [i * 0.093, 0.25, 0.413, 0.013],
    ]);
  paws(a, 0.083, stripe, true, milk);
  for (const { l, hip } of a.legs)
    for (let i = 0; i < 3; i++) sculpt(l, stripe, 0, -hip * (0.43 + i * 0.139), 0, 0.157, 0.052, 0.178, "pad", 10);
  switchTail(a, stripe, 0.694);
  a.bow = 0.737;
  return finishFauna(a, scale);
}
function buildDeer(parent, scale = 1, antlers = scale > 0.92) {
  const brown = 0xc37a45;
  const a = faunaRig(parent, "deer", brown, 0.799, 0.514, 0.547, 1.086, 1.418, 0.566, 0.388, 0.395, 0.444, false, 52);
  a.torso.paint = (x, y, z) =>
    y < -0.17 || z < -0.44 || (y > 0.008 && sin(35 * z + sin(y * 23)) + cos(46 * y + z * 5) > 1.38) ? cream : null;
  taper(
    a.neck,
    brown,
    [
      [0, -0.076, -0.07, 0.172],
      [0, 0.198, 0.042, 0.175],
      [0, 0.409, 0.132, 0.132],
      [0, 0.622, 0.231, 0.131],
    ],
    14,
  ).paint = (x, y, z) => (z > 0.17 + y * 0.25 ? cream : null);
  animalFace(a, brown, 0.173, 0.241);
  animalEars(a, brown, 0xf0be9a, 0.421, 0.726, 1.05);
  muzzle(a, cream, furInk, 0.6, 0.498);
  if (antlers)
    for (const s of [-1, 1]) {
      const ant = group(a.head, s * 0.098, 0.139, -0.033);
      taper(
        ant,
        bark,
        [
          [0, 0, 0, 0.038],
          [s * 0.04, 0.198, -0.07, 0.032],
          [s * 0.158, 0.351, -0.103, 0.025],
          [s * 0.214, 0.521, -0.045, 0.002],
        ],
        10,
      );
      taper(ant, bark, [
        [s * 0.021, 0.127, -0.044, 0.027],
        [s * 0.041, 0.235, 0.059, 0.021],
        [s * 0.059, 0.349, 0.135, 0.001],
      ]);
      taper(ant, bark, [
        [s * 0.135, 0.326, -0.102, 0.025],
        [s * 0.096, 0.436, -0.139, 0.017],
        [s * 0.081, 0.564, -0.121, 0.001],
      ]);
    }
  paws(a, 0.059, furInk, true);
  sculpt(a.tail, milk, 0, 0.064, -0.068, 0.125, 0.285, 0.104, "ear").rotation.x = -0.88;
  a.bow = 0.649;
  a.height = antlers ? 2.128 : 1.69;
  return finishFauna(a, scale, antlers);
}
function buildCapybara(parent, scale = 1, fruitCol = yolk) {
  const a = faunaRig(parent, "capy", 0xb87b50, 0.294, 0.628, 0.59, 0.99, 0.526, 0.415, 0.544, 0.486, 0.57);
  animalFace(a, a.coat, 0.114, 0.285);
  animalEars(a, 0x855339, 0xbe805c, 0.231, 0.29, 0.52, 0.338, 0.38, "petal");
  const lip = muzzle(a, 0x80503a, furInk, 0.734, 0.501);
  for (const s of [-1, 1]) ball(lip, furInk, s * 0.113, 0.054, 0.225, 0.052);
  paws(a, 0.076, bark);
  sculpt(a.head, fruitCol, 0, 0.319, -0.043, 0.225, 0.196, 0.216);
  sculpt(a.head, leaf, 0.062, 0.416, -0.042, 0.084, 0.152, 0.046, "petal").rotation.z = -1.13;
  a.animate = (t, joy, eat) => {
    a.head.rotation.y *= 0.4;
    a.head.rotation.x -= 0.39 * eat;
    a.body.position.y += 0.018 * sin(t * 2);
    a.body.rotation.x = -0.235 * eat;
  };
  return finishFauna(a, scale, fruitCol, 0);
}
function webFoot(p, c, x, y, z, size) {
  const foot = group(p, x, y, z);
  foot.scale.setScalar(size);
  sculpt(foot, c, 0, 0, 0.27, 1, 0.226, 1.235, "petal", 12).rotation.y = 0.13;
  for (let i = -1; i <= 1; i++)
    taper(
      foot,
      c,
      [
        [0, 0, -0.14, 0.11],
        [i * 0.23, 0.044, 0.43, 0.113],
        [i * 0.481, 0, 0.952 - abs(i) * 0.121, 0.032],
      ],
      7,
    );
  return foot;
}
function buildOtter(parent) {
  const a = faunaRig(parent, "otter", 0x875338, 0.165, 0.445, 0.373, 1.02, 0.354, 0.413, 0.429, 0.383, 0.385);
  a.torso.paint = (x, y, z) => (y > 0.079 && z > -0.335 ? 0xe9c494 : null);
  animalFace(a, 0xb57a48, 0.144);
  animalEars(a, bark, 0xdda07a, 0.255, 0.294, 0.84, 0.382, 0.235, "petal");
  muzzle(a, cream, furInk, 0.67, 0.369);
  const shell = group(a.body, 0, 0.221, 0.02),
    arms = [];
  sculpt(shell, 0xf0b995, 0, 0, 0, 0.197, 0.083, 0.168, "petal");
  for (const s of [-1, 1]) {
    const arm = group(a.body, s * 0.155, 0.078, 0.158);
    taper(arm, bark, [
      [0, 0, 0, 0.068],
      [s * 0.033, 0.106, -0.076, 0.062],
      [-s * 0.061, 0.164, -0.139, 0.052],
    ]);
    arms.push(arm);
    webFoot(a.body, bark, s * 0.122, 0.058, -0.444, 0.115).rotation.x = -2.1;
    for (let i = 0; i < 3; i++)
      taper(
        a.face,
        cream,
        [
          [s * 0.24, -0.127 - i * 0.046, 0.49, 0.009],
          [s * 0.44, -0.127 - i * 0.061, 0.447, 0.006],
          [s * 0.615, -0.096 - i * 0.08, 0.409, 0.002],
        ],
        5,
      );
  }
  taper(a.tail, bark, [
    [0, 0, 0, 0.112],
    [0, -0.03, -0.266, 0.088],
    [0.096, -0.058, -0.475, 0.003],
  ]);
  a.animate = (t, joy) => {
    const tap = joy * sin(t * 16);
    arms[0].rotation.x = 0.36 * tap;
    arms[1].rotation.x = -0.36 * tap;
    shell.position.y = 0.221 + 0.046 * abs(tap);
    a.body.rotation.z = 0.094 * sin(t * 2.45);
    a.head.rotation.x -= 0.36;
  };
  return finishFauna(a, 1, "", 0);
}
function buildPlatypus(parent) {
  const a = faunaRig(parent, "platypus", 0x855039, 0.15, 0.427, 0.342, 0.885, 0.241, 0.364, 0.328, 0.29, 0.374);
  animalFace(a, a.coat, 0.123, 0.279);
  sculpt(a.face, 0x596475, 0, -0.166, 0.674, 0.801, 0.29, 0.983, "petal");
  for (const s of [-1, 1]) {
    ball(a.face, ink, s * 0.157, -0.036, 0.858, 0.057);
    for (const z of [-0.296, 0.258]) webFoot(a.body, 0x615245, s * 0.174, -0.095, z, 0.145).rotation.y = s * 0.799;
  }
  sculpt(a.tail, 0x654031, 0, 0, -0.206, 0.317, 0.13, 0.632, "petal");
  a.animate = (t, joy, eat, pet) => {
    a.body.rotation.z = 0.079 * sin(t * 3) + max(0, joy - pet) * P;
  };
  return finishFauna(a, 1, "", 0);
}
function plumage(a, top, tips, length, depth) {
  for (const s of [-1, 1]) {
    const wing = group(a.body, s * a.w * 0.403, a.h * 0.17, 0);
    for (let j = 0; j < 5; j++) {
      const u = j / 4;
      const feather = sculpt(
        wing,
        j > 2 ? tips : top,
        s * 0.017 * (4 - j),
        -length * (0.227 + 0.176 * u),
        depth * (0.199 - 0.592 * u),
        a.w * (0.223 - 0.024 * u),
        length * (0.78 + 0.19 * u),
        depth * 0.399,
        "ear",
        11,
      );
      feather.rotation.x = 0.32 + u * 0.386;
      feather.rotation.z = P;
    }
    a.wings.push({ wing, s });
  }
}
function buildDuck(parent, greenHead) {
  const a = faunaRig(
    parent,
    "duck",
    greenHead ? 0x9f7357 : 0xf4bd43,
    0.144,
    0.384,
    0.367,
    0.648,
    0.372,
    0.206,
    0.328,
    0.329,
    0.327,
  );
  animalFace(a, greenHead ? 0x246a55 : 0xffd65d, 0.128, 0.276);
  sculpt(a.face, 0xef8929, 0, -0.134, 0.509, 0.67, 0.267, 0.633, "petal");
  if (greenHead) sculpt(a.neck, milk, 0, 0.093, 0.035, 0.289, 0.128, 0.312);
  plumage(a, greenHead ? 0x887264 : 0xffdb76, greenHead ? 0x2c5769 : 0xf7a531, 0.249, 0.51);
  for (const s of [-1, 1]) webFoot(a.body, 0xe07d29, s * 0.087, -0.132, -0.123, 0.101);
  sculpt(a.tail, a.coat, 0, 0.047, -0.021, 0.217, 0.273, 0.128, "ear").rotation.x = -1.039;
  a.bow = 0.55;
  return finishFauna(a, 1, greenHead, 0);
}
function wader(parent, pink, scale) {
  const col = pink ? 0xffa1ac : 0xfffcf1,
    dark = pink ? 0xcb5966 : 0x485345;
  const a = faunaRig(
    parent,
    pink ? "flamingo" : "egret",
    col,
    pink ? 0.971 : 0.733,
    0.442,
    0.421,
    0.831,
    pink ? 1.863 : 1.49,
    0.458,
    0.278,
    0.273,
    0.309,
  );
  animalFace(a, col, 0.152, 0.281);
  const neckHeight = a.hy - a.y;
  taper(
    a.neck,
    col,
    [
      [0, -0.066, -0.087, 0.154],
      [0, 0.211, 0.083, 0.101],
      [0, 0.422, 0.011, 0.063],
      [0, neckHeight * 0.784, -0.021, 0.061],
      [0, neckHeight, 0.159, 0.085],
    ],
    12,
    29,
  );
  if (pink) {
    taper(
      a.head,
      cream,
      [
        [0, -0.02, 0.081, 0.07],
        [0, -0.053, 0.188, 0.057],
        [0, -0.129, 0.24, 0.052],
        [0, -0.216, 0.205, 0.007],
      ],
      12,
      18,
    ).paint = (x, y) => (y < -0.098 ? furInk : null);
  } else {
    taper(a.head, 0xeb9b28, [
      [0, -0.021, 0.099, 0.057],
      [0, -0.028, 0.249, 0.039],
      [0, -0.043, 0.568, 0.002],
    ]);
    for (const s of [-1, 1])
      taper(a.head, milk, [
        [s * 0.044, 0.09, -0.025, 0.032],
        [s * 0.061, 0.118, -0.154, 0.019],
        [s * 0.058, 0.061, -0.281, 0.001],
      ]);
  }
  for (const s of [-1, 1]) {
    const bent = pink && s === 1,
      x = s * 0.073,
      y = bent ? 0.476 : 0.035,
      z = bent ? 0.243 : 0.035;
    taper(a.o, dark, [
      [x, a.y, 0, 0.034],
      [x, a.y * 0.56, -0.077, 0.023],
      [x, y, z, 0.017],
    ]);
    webFoot(a.o, pink ? dark : yolk, x, y, z, 0.12);
  }
  plumage(a, col, pink ? 0xe65e7d : 0xc4d9dd, 0.384, 0.758);
  a.bow = 0.62;
  a.animate = (t, joy, eat) => {
    a.neck.rotation.x += 0.129 * sin(t * 1.66) + 0.155 * joy * sin(t * 5);
  };
  return finishFauna(a, scale, "", 0);
}
function buildEgret(parent, scale = 1) {
  return wader(parent, false, scale);
}
function buildFlamingo(parent) {
  return wader(parent, true, 1);
}
function buildPenguin(parent, baby = false) {
  const col = baby ? 0x8a9da6 : 0x26354a;
  const a = faunaRig(parent, "penguin", col, 0.422, 0.562, 0.79, 0.497, 0.726, 0.023, 0.49, 0.46, 0.435, true, 26);
  a.torso.paint = (x, y, z) => (z > 0.094 + 0.47 * y * y ? milk : null);
  animalFace(a, col, 0.15, 0.223);
  for (const s of [-1, 1]) {
    sculpt(a.face, milk, s * 0.183, -0.063, 0.337, 0.491, 0.68, 0.233, "petal");
    const eye = a.eyes[s === 1 ? 1 : 0];
    eye.eyes.position.z = 0.052;
    eye.lid.position.z = 0.082;
    if (!baby)
      taper(a.face, yolk, [
        [s * 0.083, 0.241, 0.403, 0.012],
        [s * 0.303, 0.304, 0.296, 0.048],
        [s * 0.65, 0.322, 0.053, 0.002],
      ]);
    webFoot(a.o, 0xe38a36, s * 0.136, 0.04, 0.094, 0.189);
  }
  sculpt(a.face, 0xf79b2d, 0, -0.084, 0.487, 0.362, 0.214, 0.34, "ear").rotation.x = P / 2;
  plumage(a, col, col, 0.503, 0.33);
  a.animate = (t, joy) => {
    a.body.rotation.z = (0.062 + 0.138 * joy) * sin(t * 4.7);
  };
  return finishFauna(a, baby ? 0.634 : 1, baby, 0);
}
function buildKiwi(parent) {
  const a = faunaRig(parent, "kiwi", 0x946341, 0.269, 0.377, 0.43, 0.499, 0.362, 0.187, 0.252, 0.241, 0.246);
  animalFace(a, a.coat, 0.165, 0.278);
  taper(
    a.head,
    0xe4ba84,
    [
      [0, 0.002, 0.067, 0.037],
      [0, -0.077, 0.23, 0.026],
      [0, -0.198, 0.419, 0.006],
    ],
    10,
  );
  a.bow = 0.037;
  a.nod = 0.04;
  for (const s of [-1, 1]) {
    taper(a.o, bark, [
      [s * 0.077, 0.176, 0, 0.031],
      [s * 0.079, 0.068, -0.026, 0.024],
      [s * 0.083, 0.031, 0.016, 0.017],
    ]);
    webFoot(a.o, oak, s * 0.086, 0.025, 0.013, 0.096);
    for (let i = 0; i < 4; i++)
      sculpt(
        a.body,
        i % 2 ? 0x84573c : 0xa87b50,
        s * (0.155 - 0.01 * abs(1 - i)),
        0.025,
        0.062 - 0.049 * i,
        0.069,
        0.155,
        0.103,
        "ear",
        10,
      ).rotation.x = -1.236;
  }
  a.animate = (t, joy, eat) => {
    a.body.rotation.x = 0.063 - eat * (0.174 + 0.114 * sin(t * 11));
  };
  return finishFauna(a);
}
function buildOwl(parent) {
  const a = faunaRig(parent, "owl", 0x84563f, 0.292, 0.549, 0.59, 0.442, 0.555, 0.03, 0.601, 0.488, 0.463, true);
  animalFace(a, 0x966345, 0.216, 0.225, cream);
  for (const s of [-1, 1]) {
    sculpt(a.face, yolk, s * 0.228, 0.056, 0.439, 0.291, 0.365, 0.108, "petal");
    taper(a.face, bark, [
      [s * 0.164, 0.325, 0.309, 0.058],
      [s * 0.373, 0.386, 0.117, 0.077],
      [s * 0.496, 0.596, 0, 0.002],
    ]);
    webFoot(a.o, oak, s * 0.12, 0.026, 0.096, 0.135);
  }
  for (let i = -1; i <= 1; i++)
    for (let j = 0; j < 2; j++)
      sculpt(
        a.body,
        cream,
        i * 0.094,
        -0.054 - j * 0.104,
        0.199 - abs(i) * 0.019,
        0.092,
        0.116,
        0.042,
        "ear",
        10,
      ).rotation.z = P;
  sculpt(a.face, yolk, 0, -0.123, 0.498, 0.161, 0.296, 0.177, "ear").rotation.z = P;
  plumage(a, bark, 0x693f34, 0.402, 0.335);
  a.animate = (t, joy) => {
    a.head.rotation.y += 0.58 * sin(t * 0.867);
  };
  return finishFauna(a, 1, "", 0);
}
function sittingPaws(a, col) {
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = group(a.body, s * a.w * 0.384, a.h * 0.233, 0.028);
    taper(
      arm,
      col,
      [
        [0, 0, 0, 0.137],
        [-s * 0.01, -0.196, 0.128, 0.119],
        [-s * 0.147, -0.276, 0.368, 0.1],
        [-s * 0.19, -0.26, 0.423, 0.008],
      ],
      12,
    );
    arms.push(arm);
    sculpt(a.body, col, s * a.w * 0.344, -a.y + 0.16, 0.233, 0.329, 0.34, 0.416, "pad");
    sculpt(a.body, 0x81565a, s * a.w * 0.344, -a.y + 0.152, 0.423, 0.18, 0.141, 0.053, "petal");
  }
  return arms;
}
function buildPanda(parent, scale = 1) {
  const charcoal = 0x302d36;
  const a = faunaRig(parent, "panda", milk, 0.534, 0.938, 1.046, 0.857, 1.126, 0.107, 0.936, 0.822, 0.772, true);
  a.torso.paint = (x, y) => (y > 0.119 ? charcoal : null);
  animalFace(a, milk, 0.114, 0.219, charcoal);
  animalEars(a, charcoal, 0x59434a, 0.314, 0.359, 0.595, 0.354, 0.358, "petal");
  muzzle(a, milk, furInk, 0.427, 0.261);
  const arms = sittingPaws(a, charcoal);
  const shoot = group(a.body, 0, 0.032, 0.439);
  taper(shoot, 0x89a643, [
    [0, -0.292, 0, 0.043],
    [0, 0.06, 0, 0.042],
    [0, 0.39, 0, 0.028],
  ]);
  for (let i = -1; i <= 1; i++) sculpt(shoot, 0x577e39, 0, i * 0.205, 0, 0.096, 0.038, 0.095, "pad", 9);
  for (const s of [-1, 1]) sculpt(shoot, leaf, s * 0.055, 0.303, 0, 0.084, 0.263, 0.038, "ear").rotation.z = -s * 0.637;
  a.animate = (t, joy, eat) => {
    shoot.rotation.z = 0.39 + 0.173 * sin(t * 4);
    a.body.rotation.z += 0.116 * joy * sin(t * 4);
    for (const arm of arms) arm.rotation.x = -eat * (0.252 + 0.095 * sin(t * 9));
  };
  return finishFauna(a, scale);
}
function bandTail(a, redPanda) {
  const knots = redPanda
    ? [
        [0, 0, 0, 0.096],
        [0.033, -0.059, -0.263, 0.128],
        [0.184, 0.02, -0.537, 0.123],
        [0.303, 0.162, -0.675, 0.098],
        [0.372, 0.236, -0.704, 0],
      ]
    : [
        [0, 0, 0, 0.062],
        [0.206, 0.129, -0.279, 0.071],
        [0.356, 0.596, -0.347, 0.066],
        [0.265, 1.006, -0.283, 0.059],
        [0.144, 1.08, -0.197, 0],
      ];
  taper(a.tail, redPanda ? 0xa34024 : furInk, knots, 12, 60).paint = (x, y, z, i) =>
    Math.floor(i / (12 * (redPanda ? 7 : 5))) % 2 ? (redPanda ? 0xf3af69 : milk) : null;
}
function buildRedPanda(parent) {
  const auburn = 0xb64423,
    dark = 0x452a2a;
  const a = faunaRig(parent, "redPanda", auburn, 0.313, 0.47, 0.458, 0.748, 0.535, 0.312, 0.567, 0.474, 0.432);
  a.torso.paint = (x, y) => (y < -0.044 ? dark : null);
  animalFace(a, auburn, 0.135, 0.228, 0x783524);
  animalEars(a, milk, 0x754237, 0.348, 0.396, 0.48);
  muzzle(a, milk);
  for (const s of [-1, 1]) {
    sculpt(a.face, cream, s * 0.261, 0.225, 0.344, 0.191, 0.097, 0.104, "petal").rotation.z = s * 0.268;
    sculpt(a.face, milk, s * 0.331, -0.171, 0.329, 0.191, 0.351, 0.09, "ear").rotation.z = -s * 0.54;
  }
  paws(a, 0.076, dark, false, dark);
  bandTail(a, true);
  a.animate = (t, joy) => {
    a.body.rotation.x = -0.768 * joy;
    a.body.position.y += 0.147 * joy;
    a.head.rotation.x += 0.28 * joy;
    for (const { l, end } of a.legs)
      if (end > 0) {
        l.position.y += 0.369 * joy;
        l.rotation.x -= joy * (1.71 + 0.248 * sin(t * 7));
      }
  };
  return finishFauna(a);
}
function buildLemur(parent) {
  const a = faunaRig(parent, "lemur", 0x968e87, 0.336, 0.41, 0.591, 0.398, 0.687, 0.053, 0.397, 0.379, 0.347, true);
  animalFace(a, milk, 0.157, 0.223, furInk);
  animalEars(a, milk, 0x72616a, 0.374, 0.363, 1.052, 0.399, 0.184, "petal");
  muzzle(a, 0x71666a, furInk, 0.449, 0.459);
  a.torso.paint = (x, y, z) => (z > 0.132 ? milk : null);
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = group(a.body, s * 0.158, 0.145, 0);
    taper(arm, a.coat, [
      [0, 0, 0, 0.072],
      [s * 0.049, -0.153, 0.038, 0.052],
      [0, -0.286, 0.136, 0.045],
    ]);
    sculpt(arm, furInk, 0, -0.303, 0.15, 0.102, 0.127, 0.099, "pad");
    arms.push(arm);
    sculpt(a.body, 0x61585c, s * 0.132, -0.237, 0.11, 0.182, 0.197, 0.278, "pad");
  }
  bandTail(a, false);
  a.height = 1.4;
  a.animate = (t, joy) => {
    arms[0].rotation.z = -(arms[1].rotation.z = 0.178 + joy * 1.581);
    a.head.rotation.x -= joy * 0.27;
  };
  return finishFauna(a);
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
    zebras: parkState.zebras?.[0] ? [parkState.zebras[0].position.x, parkState.zebras[0].position.z] : [-30, 82],
    zhupi: [parkState.pig.position.x, parkState.pig.position.z],
    maoqiu: [parkState.alpaca.position.x, parkState.alpaca.position.z],
    rabbits: [-46, -48],
    sheep: parkState.sheep?.[0] ? [parkState.sheep[0].position.x, parkState.sheep[0].position.z] : [-36, -82],
    youdun: [44, 48],
    qiaoqiao: [16, 17],
    ducks: [14, -12],
    egrets: [-21, 16],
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
    "全部 20 个物种、50+ 位野生与萌宠伙伴分区栖息在城郊 57,600㎡「柚灯湿地绿洲生态半岛」（乘城内观光接驳巴士直达），井巷 16 号还有老朋友橘猫柚皮！",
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
function buildSwingGate(parent, x, z, rot, labelText, width = 4.6, moving = true) {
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
  if (moving) kiln(g);
  // 两扇实体双开木栅门翼
  const leftLeaf = group(g, -half, 0.9, 0);
  const rightLeaf = group(g, half, 0.9, 0);
  for (const [leaf, dir] of [[leftLeaf, 1], [rightLeaf, -1]]) {
    box(leaf, oak, dir * (half * 0.48), 0, 0, half * 0.92, 1.38, 0.14, 0.03, "wood");
    for (let i = -1; i <= 1; i++)
      flat(leaf, cream, dir * (half * 0.48 + i * 0.48), 0, 0, 0.12, 1.22, 0.18);
    if (moving) kiln(leaf);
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
// A wide view across the lake can include every habitat. Keep text at its
// original resolution, but draw all the static sign faces from one atlas.
function batchHabitatDetails(root) {
  root.updateWorldMatrix(true, true);
  const labels = [], lights = new Map(), shadows = [];
  root.traverse((m) => {
    if (!m.isMesh || m.isInstancedMesh) return;
    if (m.material === shadow) shadows.push(m);
    else if (m.geometry === plane && m.material.map?.isCanvasTexture) labels.push(m);
    else if (m.material.isMeshBasicMaterial && lamps.includes(m.material)) {
      if (!lights.has(m.geometry)) lights.set(m.geometry, []);
      lights.get(m.geometry).push(m);
    }
  });
  for (const [geometry, bulbs] of lights) {
    const batch = new T.InstancedMesh(geometry, bulbs[0].material, bulbs.length);
    bulbs.forEach((bulb, i) => {
      batch.setMatrixAt(i, bulb.matrixWorld);
      bulb.removeFromParent();
      if (i) lamps.splice(lamps.indexOf(bulb.material), 1);
    });
    root.add(batch);
  }
  const pos = [], uv = [], index = [], point = new V();
  const images = [...new Set(labels.map((m) => m.material.map.image))];
  const width = 4 * 400, height = Math.ceil(images.length / 4) * 132;
  const atlas = brush(width, height, (ctx) => {
    images.forEach((img, i) => ctx.drawImage(img, 8 + (i % 4) * 400, 8 + Math.floor(i / 4) * 132));
  });
  for (const label of labels) {
    const img = label.material.map.image, cell = images.indexOf(img);
    const x = 8 + (cell % 4) * 400, y = 8 + Math.floor(cell / 4) * 132, base = pos.length / 3;
    for (let j = 0; j < 4; j++) {
      point.fromBufferAttribute(plane.attributes.position, j).applyMatrix4(label.matrixWorld);
      pos.push(point.x, point.y, point.z);
      uv.push((x + (j % 2) * img.width) / width, 1 - (y + (j >> 1) * img.height) / height);
    }
    for (const j of plane.index.array) index.push(base + j);
    label.removeFromParent();
  }
  const boards = new T.BufferGeometry();
  boards.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  boards.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  boards.setIndex(index);
  mesh(root, boards, new T.MeshBasicMaterial({ map: atlas }), 0, 0, 0, 1, 1, 1);

  // Contact shadows follow the same joints as the feet, including approaches.
  const pads = new T.InstancedMesh(plane, shadow, shadows.length);
  pads.instanceMatrix.setUsage(T.DynamicDrawUsage);
  pads.frustumCulled = false;
  root.add(pads);
  const anchors = shadows.map((m) => {
    const parent = m.parent;
    m.removeFromParent();
    return { parent, local: m.matrix };
  });
  const transform = new T.Matrix4();
  return () => {
    for (let i = 0; i < anchors.length; i++) {
      const anchor = anchors[i];
      anchor.parent.updateWorldMatrix(true, false);
      pads.setMatrixAt(i, transform.multiplyMatrices(anchor.parent.matrixWorld, anchor.local));
    }
    pads.instanceMatrix.needsUpdate = true;
  };
}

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

  // ---------------- B. 独立超大 57,600㎡「柚灯城市湿地绿洲大公园」（240m × 240m 生态活态绿洲） ----------------
  oasisRoot = group(scene);
  oasisRoot.visible = false;

  // 复用工具：极简动森风原木指路牌、低矮栖息地铭牌、垂柳、伞状金合欢、三色红枫、多节青竹、地形贴合围栏与汀步石径
  const fingerPost = (parent, gx, gz, rot, arms) => {
    const gy = oasisTerrain(gx, gz);
    const gg = group(parent, gx, gy, gz, rot);
    cyl(gg, bark, 0, 1.18, 0, 0.12, 2.36);
    cyl(gg, oak, 0, 2.38, 0, 0.2, 0.12);
    ball(gg, yolk, 0, 2.52, 0, 0.18, 0.16, 0.18);
    ball(gg, leaf, 0.06, 2.62, 0, 0.08, 0.04, 0.06);
    arms.forEach(([label, dir, yawOff = 0], idx) => {
      const y = 2.12 - idx * 0.42;
      const ag = group(gg, 0, y, 0, yawOff);
      const w = clamp(0.65 + label.length * 0.19, 1.35, 2.05);
      const offX = dir === 0 ? 0 : dir * (w * 0.42);
      box(ag, 0xe8d5b3, offX, 0, 0, w, 0.34, 0.075, 0.03, "wood");
      // 箭头尖端木契
      if (dir !== 0) {
        const tip = box(ag, 0xd4b686, offX + dir * (w * 0.5 + 0.05), 0, 0, 0.22, 0.22, 0.068, 0.02, "wood");
        tip.rotation.z = P / 4;
      }
      const tex = brush(256, 60, (b, cw, ch) => {
        b.fillStyle = "#f7ecd5";
        b.fillRect(0, 0, cw, ch);
        b.strokeStyle = "#b9925e";
        b.lineWidth = 3;
        b.strokeRect(4, 4, cw - 8, ch - 8);
        b.fillStyle = "#1f4f3d";
        b.textAlign = "center";
        b.textBaseline = "middle";
        b.font = '800 30px "PingFang SC",system-ui';
        b.fillText(label, cw / 2, ch * 0.52, cw - 16);
      });
      const front = mesh(ag, plane, new T.MeshBasicMaterial({ map: tex }), offX, 0, 0.042, w - 0.08, 0.27, 1);
      const back = mesh(ag, plane, new T.MeshBasicMaterial({ map: tex }), offX, 0, -0.042, w - 0.08, 0.27, 1);
      back.rotation.y = P;
      front.castShadow = back.castShadow = false;
    });
    oasisBlock(gx, gz, 0.34, 0.34);
  };

  const habitatPlaque = (parent, gx, gz, rot, title, sub = "") => {
    const gy = oasisTerrain(gx, gz);
    const gg = group(parent, gx, gy, gz, rot);
    for (const s of [-0.46, 0.46]) cyl(gg, bark, s, 0.52, 0, 0.075, 1.04);
    const board = group(gg, 0, 1.04, 0.04);
    board.rotation.x = -0.26;
    box(board, bark, 0, 0, 0, 1.44, 0.54, 0.08, 0.03, "wood");
    const tex = brush(320, 116, (b, cw, ch) => {
      b.fillStyle = "#245443";
      b.fillRect(0, 0, cw, ch);
      b.strokeStyle = "#e8cf94";
      b.lineWidth = 4;
      b.beginPath();
      b.roundRect(7, 7, cw - 14, ch - 14, 12);
      b.stroke();
      b.fillStyle = "#fff7de";
      b.textAlign = "center";
      b.textBaseline = "middle";
      b.font = '800 32px "PingFang SC",system-ui';
      b.fillText(title, cw / 2, sub ? ch * 0.38 : ch * 0.52, cw - 24);
      if (sub) {
        b.fillStyle = "#d9ecd7";
        b.font = '600 21px "PingFang SC",system-ui';
        b.fillText(sub, cw / 2, ch * 0.73, cw - 24);
      }
    });
    const m = mesh(board, plane, new T.MeshBasicMaterial({ map: tex }), 0, 0, 0.046, 1.34, 0.46, 1);
    m.castShadow = false;
    oasisBlock(gx, gz, 1.25, 0.35);
  };

  const buildWillow = (parent, x, z, sc = 1) => {
    const y = oasisTerrain(x, z);
    cyl(parent, 0x6b4b34, x, y + 1.55 * sc, z, 0.36 * sc, 3.1 * sc, 0.72);
    mesh(parent, tuft, 0x5da459, x, y + 3.55 * sc, z, 4.4 * sc, 2.5 * sc, 4.4 * sc, "canopy");
    mesh(parent, tuft, 0x76bc63, x + 0.4 * sc, y + 4.15 * sc, z - 0.3 * sc, 3.1 * sc, 1.9 * sc, 3.1 * sc, "canopy");
    // 垂柳丝帘（10 条柔和垂坠青绿柳条）
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU + (x * 0.13);
      const r = 1.65 * sc, len = (1.65 + (i % 3) * 0.38) * sc;
      cyl(parent, i % 2 ? 0x6eb65e : 0x589f53, x + cos(a) * r, y + 3.0 * sc - len * 0.5, z + sin(a) * r, 0.16 * sc, len, 0.45, "canopy", 6);
    }
    oasisBlock(x, z, 0.65 * sc, 0.65 * sc);
  };

  const buildAcacia = (parent, x, z, sc = 1) => {
    const y = oasisTerrain(x, z);
    cyl(parent, 0x765038, x, y + 1.45 * sc, z, 0.38 * sc, 2.9 * sc, 0.74);
    for (const [bx, bz, bh, cw] of [[-1.15, -0.45, 4.4, 4.5], [1.15, 0.35, 4.8, 5.2], [0.1, -0.95, 5.25, 4.2]]) {
      rod(parent, 0x765038, [x, y + 2.5 * sc, z], [x + bx * sc, y + bh * sc, z + bz * sc], 0.18 * sc, 0.72);
      cyl(parent, 0x6ba24a, x + bx * sc, y + (bh + 0.25) * sc, z + bz * sc, cw * sc, 0.62 * sc, 0.72, "canopy", 12);
      cyl(parent, 0x82b858, x + bx * sc, y + (bh + 0.58) * sc, z + bz * sc, cw * 0.72 * sc, 0.46 * sc, 0.78, "canopy", 12);
    }
    oasisBlock(x, z, 0.75 * sc, 0.75 * sc);
  };

  const buildMaple = (parent, x, z, sc = 1, tone = 0) => {
    const y = oasisTerrain(x, z);
    const cols = [[0xd65632, 0xe87b35], [0xe68c32, 0xf2b444], [0xc24234, 0xdf6a3d]][tone % 3];
    cyl(parent, 0x674634, x, y + 1.8 * sc, z, 0.3 * sc, 3.6 * sc, 0.72);
    mesh(parent, tuft, cols[0], x, y + 4.1 * sc, z, 4.6 * sc, 3.2 * sc, 4.6 * sc, "canopy");
    mesh(parent, tuft, cols[1], x + 0.9 * sc, y + 4.6 * sc, z - 0.6 * sc, 3.3 * sc, 2.4 * sc, 3.3 * sc, "canopy");
    mesh(parent, tuft, cols[0], x - 0.85 * sc, y + 3.55 * sc, z + 0.75 * sc, 2.8 * sc, 2.1 * sc, 2.8 * sc, "canopy");
    oasisBlock(x, z, 0.65 * sc, 0.65 * sc);
  };

  const buildFenceRun = (parent, pts, style = "wood", solid = true) => {
    const postCol = style === "white" ? 0xf8f3e8 : style === "bamboo" ? 0x6aa854 : bark;
    const railCol = style === "white" ? 0xffffff : style === "bamboo" ? 0x80bc66 : oak;
    const postH = style === "white" ? 0.92 : style === "bamboo" ? 1.12 : 1.02;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i], [x2, z2] = pts[i + 1];
      const dist = hypot(x2 - x1, z2 - z1);
      const segs = max(1, Math.round(dist / 3.4));
      for (let k = 0; k < segs; k++) {
        const t0 = k / segs, t1 = (k + 1) / segs;
        const ax = mix(x1, x2, t0), az = mix(z1, z2, t0), ay = oasisTerrain(ax, az);
        const bx = mix(x1, x2, t1), bz = mix(z1, z2, t1), by = oasisTerrain(bx, bz);
        cyl(parent, postCol, ax, ay + postH * 0.5, az, style === "white" ? 0.1 : 0.12, postH);
        if (k === segs - 1 && i === pts.length - 2)
          cyl(parent, postCol, bx, by + postH * 0.5, bz, style === "white" ? 0.1 : 0.12, postH);
        for (const ry of [0.36, 0.76]) {
          rod(parent, railCol, [ax, ay + ry, az], [bx, by + ry, bz], style === "white" ? 0.08 : 0.095, 1, "wood");
        }
        if (solid) {
          const mx = (ax + bx) * 0.5, mz = (az + bz) * 0.5;
          const bw = max(0.42, abs(bx - ax) + 0.25), bd = max(0.42, abs(bz - az) + 0.25);
          oasisBlock(mx, mz, bw, bd);
        }
      }
    }
  };

  const buildSteppingStones = (parent, pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i], [x2, z2] = pts[i + 1];
      const steps = max(2, Math.round(hypot(x2 - x1, z2 - z1) / 1.9));
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const sx = mix(x1, x2, t) + sin(k * 2.1 + i) * 0.16;
        const sz = mix(z1, z2, t) + cos(k * 1.9 + i) * 0.16;
        const sy = oasisTerrain(sx, sz);
        cyl(parent, k % 2 ? 0xe5d3b2 : 0xdcc7a1, sx, sy + 0.045, sz, 1.25 + (k % 3) * 0.15, 0.08, 0.94, "paving", 8);
      }
    }
  };

  // 1. 连续起伏 96×96 精细 3D 绿洲地形网格（柔和生态区渐变着色 + 地貌高低层次，彻底告别“大平层”）
  const terrGeo = new T.PlaneGeometry(256, 256, 96, 96).rotateX(-P / 2);
  const posAttr = terrGeo.attributes.position;
  const colArr = new Float32Array(posAttr.count * 3);
  const cBase = new T.Color(), cBlend = new T.Color();
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i), vz = posAttr.getZ(i);
    const vy = oasisTerrain(vx, vz);
    posAttr.setY(i, vy);
    const lf = oasisLakeFactor(vx, vz);
    // 柔顺生态区过渡，彻底告别僵硬方块色块
    const wSav = grade(-vx, 8, 28) * grade(vz, 8, 28);
    const wRanch = grade(-vx, 8, 28) * grade(-vz, 8, 28);
    const wSe = grade(vx, 8, 28) * grade(vz, 8, 28);
    const wPolar = grade(vx, 52, 72) * grade(vz, 52, 72);
    const wBamboo = grade(vx, 8, 28) * grade(-vz, 8, 28);
    const wMaple = grade(vx, 48, 66) * grade(-vz, 38, 56);
    cBase.setHex(0x88bc6d); // 湿地主草绿
    if (wSav > 0) cBase.lerp(cBlend.setHex(0xc4cc6a), wSav); // 西南暖金疏林草原
    if (wRanch > 0) cBase.lerp(cBlend.setHex(0x88c468), wRanch); // 西北翠绿阳光牧场
    if (wSe > 0) cBase.lerp(cBlend.setHex(0x74b57e), wSe); // 东南温泉湿地水泽
    if (wPolar > 0) cBase.lerp(cBlend.setHex(0xd4e8f2), wPolar); // 东南极地霜雪冰湾
    if (wBamboo > 0) cBase.lerp(cBlend.setHex(0x63a360), wBamboo); // 东北青竹深翠谷
    if (wMaple > 0) cBase.lerp(cBlend.setHex(0xb89652), wMaple * 0.88); // 东北红枫落叶金棕坡
    // 湖岸沙滩自然过渡
    const shore = lf < 1.15 && hypot(vx, vz) > 9.0 ? grade(1.15 - lf, 0, 0.22) : 0;
    if (shore > 0) cBase.lerp(cBlend.setHex(0xd4c397), shore);
    // 高坡微微提亮增强山丘立体感
    if (vy > 1.2) cBase.lerp(cBlend.setHex(0xb2cc86), clamp((vy - 1.2) * 0.08, 0, 0.22));
    colArr[i * 3] = cBase.r;
    colArr[i * 3 + 1] = cBase.g;
    colArr[i * 3 + 2] = cBase.b;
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
      float gLo = otNoise(vOtPos.xz * 0.22);
      float gMd = otNoise(vOtPos.xz * 0.95);
      float gHi = otNoise(vOtPos.xz * 3.1);
      diffuseColor.rgb *= 0.85 + 0.18 * gLo + 0.10 * gMd + 0.08 * gHi;
      float clover = smoothstep(0.68, 0.92, gHi) * smoothstep(0.35, 0.75, gMd);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.72, 0.36), clover * 0.16);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.68, 0.60, 0.36), smoothstep(0.76, 0.96, gLo) * 0.22);`);
  };
  const terrMesh = new T.Mesh(terrGeo, terrMat);
  terrMesh.receiveShadow = true;
  oasisRoot.add(terrMesh);

  // 2. 中央 60m × 48m「白鹭湿地大湖」流动焦散水面 + 湖心观鸟亭 + 4 座亲水观鸟栈台 + 3 座芦苇白鹭沙洲
  const lakeWater = new T.Mesh(
    new T.CircleGeometry(37.5, 56).rotateX(-P / 2),
    causticWaterMat(0x36b5c2, 0.84),
  );
  lakeWater.scale.set(1.0, 1, 0.78);
  lakeWater.position.set(0, -0.26, 0);
  oasisRoot.add(lakeWater);

  // 十字宽阔主石径 + 56m 贴地连续环湖大环道 + 南门迎宾花坛广场 + 各栖息地汀步支线
  const paths = group(oasisRoot);
  for (let z = -110; z <= 110; z += 4) {
    if (abs(z) < 30) continue;
    flat(paths, 0xe8d7b7, 0, oasisTerrain(0, z) + 0.045, z, 5.4, 0.06, 4.1, "paving");
    if (abs(z) % 16 === 0 && abs(z) < 104) {
      const side = z > 0 ? -3.4 : 3.4;
      const ly = oasisTerrain(side, z);
      cyl(paths, bark, side, ly + 1.2, z, 0.09, 2.4);
      lamp(paths, side, ly + 2.42, z, 0.23);
    }
  }
  for (let x = -110; x <= 110; x += 4) {
    if (abs(x) < 37) continue;
    flat(paths, 0xe8d7b7, x, oasisTerrain(x, 0) + 0.045, 0, 4.1, 0.06, 5.4, "paving");
    if (abs(x) % 16 === 0 && abs(x) < 104) {
      const ly = oasisTerrain(x, -3.4);
      cyl(paths, bark, x, ly + 1.2, -3.4, 0.09, 2.4);
      lamp(paths, x, ly + 2.42, -3.4, 0.23);
    }
  }
  // 56m 连续贴地 3D 观光大环道
  const ringSegs = 96;
  const ringPos = [], ringIdx = [];
  for (let i = 0; i <= ringSegs; i++) {
    const a = (i / ringSegs) * TAU;
    for (const dr of [-2.75, 2.75]) {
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
    lamp(paths, lx, ly + 2.55, lz, 0.23);
    oasisBlock(lx, lz, 0.35, 0.35);
  }

  // 南门迎宾景观圆盘广场（拱门退至 z=107.2 绝不遮挡 (0, 98.5) 镜头，前庭左右垂柳花木层叠框景！）
  const syWel = oasisTerrain(0, 92);
  cyl(paths, 0xe7d4b3, 0, syWel + 0.04, 92, 13.5, 0.08, 1, "paving", 24);
  cyl(paths, 0xd8c199, 0, syWel + 0.055, 92, 5.2, 0.07, 1, "paving", 16);
  for (const s of [-1, 1]) {
    // 两侧对称弧形低石花坛 + 盛开灌木花簇
    const fx = s * 8.4, fz = 93.5, fy = oasisTerrain(fx, fz);
    cyl(paths, 0xcab99b, fx, fy + 0.24, fz, 4.6, 0.48, 0.94, "clay", 12);
    cyl(paths, 0x6ea858, fx, fy + 0.46, fz, 4.0, 0.16, 1, "canopy", 12);
    mesh(paths, tuft, 0x5ca156, fx, fy + 0.95, fz, 2.5, 1.35, 2.5, "canopy");
    for (let k = 0; k < 7; k++) {
      const fa = k * 0.92;
      ball(paths, pick([rose, yolk, milk, 0xc4a2e8]), fx + cos(fa) * 1.35, fy + 0.88 + (k % 2) * 0.22, fz + sin(fa) * 1.35, 0.34, 0.26, 0.34);
    }
    oasisBlock(fx, fz, 4.2, 4.2);
    // 前庭木花架迎宾门廊（设在广场北缘 z=84.5，入园即正面仰望迎宾木花架与柳荫花林，彻底不挡镜头！）
    const py = oasisTerrain(s * 3.8, 84.5);
    cyl(paths, bark, s * 3.8, py + 2.25, 84.5, 0.22, 4.5);
    oasisBlock(s * 3.8, 84.5, 0.5, 0.5);
    // 南门林荫花树（樱粉/桂花暖树点缀前庭山坡）
    const tx = s * 11.2, tz = 76.5, ty = oasisTerrain(tx, tz);
    cyl(paths, bark, tx, ty + 1.5, tz, 0.28, 3.0);
    mesh(paths, tuft, s < 0 ? 0xf2b5c4 : 0x6db358, tx, ty + 3.55, tz, 4.2, 3.0, 4.2, "canopy");
    mesh(paths, tuft, s < 0 ? 0xf7cdd7 : 0x86c466, tx + s * 0.8, ty + 4.1, tz - 0.5, 2.8, 2.1, 2.8, "canopy");
    oasisBlock(tx, tz, 0.7, 0.7);
  }
  box(paths, oak, 0, oasisTerrain(0, 84.5) + 4.42, 84.5, 8.6, 0.22, 0.55, 0.05, "wood");
  for (let gx = -3.4; gx <= 3.4; gx += 1.36)
    box(paths, wood, gx, oasisTerrain(0, 84.5) + 4.6, 84.5, 0.18, 0.14, 1.3, 0.03, "wood");
  // 两侧垂柳迎接游人
  for (const [wx, wz, sc] of [[-12.2, 86, 1.05], [12.2, 86, 1.05], [-10.5, 65, 0.95], [10.5, 65, 0.95], [-10.5, 44, 0.95], [10.5, 44, 0.95]]) {
    buildWillow(paths, wx, wz, sc);
  }

  // 简洁清爽的动森风原木多向指路牌（放在路边不挡路，每条指示精简 4~5 字）
  fingerPost(paths, -4.6, 94.5, 0, [
    ["← 象群草原", -1, 0],
    ["温泉企鹅 →", 1, 0],
    ["↑ 白鹭大湖", 0, 0],
  ]);
  fingerPost(paths, 4.6, 35.5, 0, [
    ["← 踩踩背/高高", -1, 0],
    ["水豚温泉 →", 1, 0],
  ]);
  fingerPost(paths, -4.6, -35.5, P, [
    ["← 竹海/枫鹿", -1, 0],
    ["阳光牧场 →", 1, 0],
  ]);
  fingerPost(paths, -56, 4.8, P / 2, [
    ["← 萌宠牧场", -1, 0],
    ["大象长颈鹿 →", 1, 0],
  ]);
  fingerPost(paths, 56, 4.8, -P / 2, [
    ["← 温泉冰湾", -1, 0],
    ["熊猫鹿林 →", 1, 0],
  ]);
  fingerPost(paths, -4.8, 56.5, 0, [
    ["← 斑马/大象", -1, 0],
    ["温泉/冰湾 →", 1, 0],
  ]);

  // 汀步石支线：精准对准每个栖息地围栏敞开入口，绝不穿插围栏！
  buildSteppingStones(paths, [[-22, 54], [-34, 54], [-44, 54]]); // 大象区正门
  buildSteppingStones(paths, [[-31, 64.8], [-31, 71.2]]); // 斑马牧场北入口
  buildSteppingStones(paths, [[-44, 71], [-48, 71]]); // 长颈鹿天空栈道梯口
  buildSteppingStones(paths, [[38, 36.8], [44, 36.8]]); // 水豚温泉观景亭
  buildSteppingStones(paths, [[55, 44], [58.5, 44]]); // 火烈鸟观景栈道
  buildSteppingStones(paths, [[62, 76], [70.2, 79]]); // 极地冰湾观景台
  buildSteppingStones(paths, [[28, -36], [34, -41]]); // 熊猫竹谷
  buildSteppingStones(paths, [[46, -36], [52, -41]]); // 小熊猫木桥
  buildSteppingStones(paths, [[62, -56], [74, -64]]); // 秋枫鹿林小径
  buildSteppingStones(paths, [[-54, -22], [-52, -38], [-46, -43]]); // 牧场南门进兔丘
  buildSteppingStones(paths, [[-22, -46], [-40, -56], [-62, -54.5]]); // 牧场东门进风车小猪院
  buildSteppingStones(paths, [[-46, -60], [-36, -67]]); // 兔丘去云朵羊圈

  // 湖上东西/南北四条亲水木栈长桥（y = 0.28）+ 连续原木横栏扶手
  flat(paths, 0xc79563, 0, 0.24, 0, 5.8, 0.16, 66, "wood");
  flat(paths, 0xc79563, 0, 0.24, 0, 78, 0.16, 5.8, "wood");
  for (let d = -30; d <= 30; d += 5) {
    if (abs(d) < 10) continue;
    for (const s of [-1, 1]) {
      cyl(paths, bark, s * 2.8, 0.65, d, 0.09, 1.0);
      cyl(paths, bark, d * 1.15, 0.65, s * 2.8, 0.09, 1.0);
    }
  }
  for (const s of [-1, 1]) {
    for (const seg of [-20, 20]) {
      flat(paths, oak, s * 2.8, 1.02, seg, 0.1, 0.09, 21.0, "wood");
      flat(paths, oak, seg * 1.22, 1.02, s * 2.8, 25.0, 0.09, 0.1, "wood");
    }
  }
  // 湖心双檐八角观鸟凉亭（0, 0）
  cyl(paths, 0xc89966, 0, 0.28, 0, 14.4, 0.16, 1, "wood", 24);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    cyl(paths, bark, cos(a) * 4.0, 1.9, sin(a) * 4.0, 0.16, 3.2);
    // 亭内临湖休息木凳
    if (i % 2 === 0) {
      const bn = box(paths, oak, cos(a + 0.52) * 3.1, 0.66, sin(a + 0.52) * 3.1, 1.7, 0.12, 0.45, 0.03, "wood");
      bn.rotation.y = -(a + 0.52) + P / 2;
    }
  }
  cyl(paths, teal, 0, 3.68, 0, 9.6, 0.35, 0.24);
  cyl(paths, yolk, 0, 4.08, 0, 2.2, 0.32, 0.12);
  lamp(paths, 0, 3.22, 0, 0.34);
  sign(paths, "白鹭湿地湖心亭", 0, 2.95, 3.8, 3.2, 0.5);

  // 3 座自然芦苇沙洲小岛（停靠优雅白鹭）+ 湖岸垂柳群 + 临湖观景长椅
  for (const [ix, iz, r] of [[-21, 16, 4.4], [-22, -14, 3.8], [22, -13, 4.0]]) {
    cyl(paths, 0xc9bc94, ix, -0.18, iz, r * 2, 0.42, 0.78, "clay", 12);
    cyl(paths, 0x6ea858, ix, 0.04, iz, r * 1.55, 0.16, 0.85, "canopy", 12);
    for (let k = 0; k < 4; k++) {
      const ra = k * 1.57 + 0.3;
      ball(paths, 0x9aa29c, ix + cos(ra) * (r * 0.62), 0.12, iz + sin(ra) * (r * 0.62), 1.1, 0.65, 0.95);
    }
  }
  // 湖畔 8 株垂柳与花灌木（环抱白鹭湖，彻底告别秃岸线！）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.38;
    const wx = cos(a) * 41.2, wz = sin(a) * 32.8;
    if (abs(wx) < 6.5 || abs(wz) < 6.5) continue;
    buildWillow(paths, wx, wz, 0.92 + (i % 2) * 0.18);
  }
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU + 0.12;
    const bx = cos(a) * 39.2, bz = sin(a) * 30.8;
    if (abs(bx) < 5.5 || abs(bz) < 5.5) continue;
    const by = oasisTerrain(bx, bz);
    mesh(paths, tuft, pick([0x5a9e58, 0x76b05c, 0x488854]), bx, by + 0.48, bz, 2.0, 1.35, 2.0, "canopy");
    if (i % 2 === 0) ball(paths, pick([yolk, rose, milk, 0xc9a9ec]), bx + 0.85, by + 0.48, bz + 0.55, 0.42, 0.3, 0.42);
  }
  // 湖面睡莲荷花
  for (let i = 0; i < 32; i++) {
    const a = i * 2.399, rr = 11.5 + (i % 6) * 3.8;
    const lx = cos(a) * rr * 1.18, lz = sin(a) * rr * 0.85;
    if (onOasisBridge(lx, lz) || hypot(lx + 21, lz - 16) < 4.5 || hypot(lx + 22, lz + 14) < 4.2 || hypot(lx - 22, lz + 13) < 4.2) continue;
    cyl(paths, 0x4e9956, lx, -0.22, lz, 1.15 + (i % 3) * 0.32, 0.05);
    if (i % 3 === 0) ball(paths, i % 6 === 0 ? milk : rose, lx, -0.1, lz, 0.34, 0.22, 0.34);
  }
  // 海獭浮木湾（16, 17）
  flat(paths, 0xb88654, 16, -0.14, 17, 4.8, 0.18, 3.2, "wood");
  cyl(paths, bark, 14.0, 0.15, 15.8, 0.18, 0.95);
  cyl(paths, bark, 18.0, 0.15, 18.2, 0.18, 0.95);
  // 湖畔木凳与林荫休息角
  for (const [bx, bz] of [[-6.5, 39], [6.5, 39], [-6.5, -39], [6.5, -39], [-44, 6.5], [44, 6.5]]) {
    const by = oasisTerrain(bx, bz);
    box(paths, oak, bx, by + 0.52, bz, 2.2, 0.14, 0.56, 0.04, "wood");
    box(paths, teal, bx - 0.8, by + 0.26, bz, 0.14, 0.5, 0.5, 0.03);
    box(paths, teal, bx + 0.8, by + 0.26, bz, 0.14, 0.5, 0.5, 0.03);
    oasisBlock(bx, bz, 2.2, 0.65);
  }
  // 东南入口花丘观景露台（替代原来乱逛的小鹿，让进门右侧视野明丽开阔！）
  const flTerY = oasisTerrain(21, 82);
  cyl(paths, 0xd8c3a5, 21, flTerY + 0.2, 82, 9.2, 0.4, 0.94, "clay", 16);
  cyl(paths, 0x5cc0c6, 21, flTerY + 0.34, 82, 6.8, 0.16, 1, "clay", 16);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    ball(paths, 0x9aa29c, 21 + cos(a) * 3.8, flTerY + 0.5, 82 + sin(a) * 3.8, 1.0, 0.58, 0.9);
  }
  habitatPlaque(paths, 15.2, 82, -P / 2, "🌸 湿地花镜小池", "东南温泉与冰湾入口");
  oasisBlock(21, 82, 8.2, 8.2);
  kiln(paths);

  // 3. 周边浓密双层森林包围环 + 连续木栅栏 + 东/南/西/北四座实体双开木闸门
  const rimGroup = group(oasisRoot);
  for (let i = -114; i <= 114; i += 7) {
    if (abs(i) > 7) {
      for (const [tx, tz, off] of [[i, -115, -6], [i, 115, 6], [-115, i, -6], [115, i, 6]]) {
        const ty = oasisTerrain(tx, tz);
        cyl(rimGroup, bark, tx, ty + 1.6, tz, 0.3, 3.2);
        mesh(rimGroup, tuft, pick([0x5c9658, 0x73aa5c, 0x4b8756]), tx, ty + 4.0, tz, 5.0, 4.8, 5.0, "canopy");
        const tx2 = abs(tx) > 100 ? tx + off : tx + sin(i) * 2;
        const tz2 = abs(tz) > 100 ? tz + off : tz + cos(i) * 2;
        const ty2 = oasisTerrain(tx2, tz2);
        mesh(rimGroup, tuft, pick([0x497e4c, 0x5c9455]), tx2, ty2 + 5.2, tz2, 7.2, 6.4, 7.2, "canopy");
      }
      for (const fy of [0.55, 1.05]) {
        flat(rimGroup, oak, i, oasisTerrain(i, 112) + fy, 112, 7.1, 0.14, 0.14, "wood");
        flat(rimGroup, oak, i, oasisTerrain(i, -112) + fy, -112, 7.1, 0.14, 0.14, "wood");
        flat(rimGroup, oak, -112, oasisTerrain(-112, i) + fy, i, 0.14, 0.14, 7.1, "wood");
        flat(rimGroup, oak, 112, oasisTerrain(112, i) + fy, i, 0.14, 0.14, 7.1, "wood");
      }
    }
  }
  // Only the ranch leaves pivot. Bake the four fixed shuttle entrances with the perimeter.
  const perimeterGates = OASIS_GATES.map((g) => ({
    meta: g,
    gate: buildSwingGate(rimGroup, g.ox, g.oz, g.orot, `${g.name} → ${g.cityLabel}`, 5.4, false),
  }));
  const oasisBus = buildOasisShuttle(rimGroup, 9.2, 107.2, -0.18);
  oasisBus.position.y = oasisTerrain(9.2, 107.2) + 0.04;
  kiln(rimGroup);
  oasisBlock(9.2, 107.2, 5.6, 2.4);

  // 4. 西北 · 阳光萌宠大牧场（外圈保留双木闸门，内部清晰划为 4 大专属分圈：风车小猪院 / 羊驼干草坡 / 霍比特兔丘 / 白栅栏云朵羊圈）
  const nw = group(oasisRoot);
  // 外围牧场木围栏（保留东闸门 (-14, -46) 与南闸门 (-54, -14)）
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

  // NW-1: 猪皮风车红屋小猪院（精致半木构红顶谷仓 + 暖窗花箱 + 荷兰风车旋转木叶 + 泥塘）
  const py0 = oasisTerrain(-76, -74);
  box(nw, cream, -76, py0 + 1.85, -74, 5.8, 3.7, 4.6, 0.12, "plaster");
  gable(nw, -76, py0 + 4.35, -74, 6.6, 5.4, 1.55, cream, red);
  // 谷仓双开木门、交叉木梁、两侧暖光花窗与门廊灯
  box(nw, rust, -76, py0 + 1.25, -71.65, 2.0, 2.3, 0.12, 0.04, "wood");
  box(nw, cream, -76, py0 + 1.25, -71.56, 0.12, 2.2, 0.08, 0.02);
  box(nw, bark, -76, py0 + 2.52, -71.6, 5.85, 0.16, 0.14, 0.02, "wood");
  for (const s of [-1, 1]) {
    box(nw, bark, -76 + s * 2.75, py0 + 1.85, -71.62, 0.18, 3.6, 0.16, 0.02, "wood");
    box(nw, 0xffe09c, -76 + s * 1.85, py0 + 1.75, -71.64, 0.85, 0.85, 0.1, 0.02, "glass");
    box(nw, wood, -76 + s * 1.85, py0 + 1.22, -71.48, 0.96, 0.24, 0.3, 0.03, "wood");
    ball(nw, s < 0 ? rose : yolk, -76 + s * 1.85, py0 + 1.42, -71.46, 0.32, 0.22, 0.24);
  }
  lamp(nw, -76, py0 + 2.72, -71.38, 0.22);
  // 荷兰木风车塔体（附着在谷仓西侧，叶片单独挂在 oasisRoot 实时慢转！）
  cyl(nw, 0xf2e4c8, -80.4, py0 + 3.4, -74, 2.5, 6.8, 0.62, "plaster", 10);
  cyl(nw, red, -80.4, py0 + 7.25, -74, 2.1, 1.15, 0.12, "clay", 10);
  oasisBlock(-77.5, -74, 8.8, 4.8);
  const windmillBlades = group(oasisRoot, -80.4, py0 + 5.75, -72.55);
  cyl(windmillBlades, bark, 0, 0, 0, 0.36, 0.32).rotation.x = P / 2;
  for (let i = 0; i < 4; i++) {
    const arm = group(windmillBlades);
    arm.rotation.z = (i * P) / 2;
    box(arm, bark, 0, 1.6, 0.1, 0.14, 3.1, 0.08, 0.02, "wood");
    box(arm, 0xfff3d4, 0.32, 1.9, 0.1, 0.56, 2.2, 0.05, 0.02, "felt");
  }
  kiln(windmillBlades);
  // 小猪泥塘与木食槽
  const mudY = oasisTerrain(-68.5, -66.5);
  cyl(nw, 0x8a6548, -68.5, mudY + 0.07, -66.5, 4.6, 0.14, 0.92, "clay", 14);
  box(nw, wood, -71.5, oasisTerrain(-71.5, -62.5) + 0.32, -62.5, 2.2, 0.45, 0.72, 0.06, "wood");
  buildFenceRun(nw, [[-90, -52], [-72, -52]], "wood", true);
  buildFenceRun(nw, [[-90, -52], [-90, -88], [-58, -88], [-58, -64]], "wood", true);
  habitatPlaque(nw, -60.5, -52.5, 0.3, "🐷 小猪风车院", "猪皮与小猪仔");

  // NW-2: 羊驼干草山坡（开放式木结构草棚 + 堆叠金黄干草垛 + 牧草槽）
  const ay0 = oasisTerrain(-91, -30);
  for (const [dx, dz] of [[-2.6, -2.0], [2.6, -2.0], [-2.6, 2.0], [2.6, 2.0]])
    cyl(nw, bark, -91 + dx, ay0 + 1.55, -30 + dz, 0.18, 3.1);
  gable(nw, -91, ay0 + 3.45, -30, 6.2, 4.8, 1.15, oak, 0xc78942);
  oasisBlock(-91, -30, 5.4, 4.2);
  for (const [hx, hz] of [[-84, -34], [-82.2, -32.2], [-84.5, -26.5], [-71, -24]]) {
    const hy = oasisTerrain(hx, hz);
    cyl(nw, yolk, hx, hy + 0.52, hz, 1.25, 1.1).rotation.z = P / 2;
    oasisBlock(hx, hz, 1.35, 1.35);
  }
  buildFenceRun(nw, [[-98, -48], [-66, -48]], "wood", true);
  habitatPlaque(nw, -68, -22, 0, "🦙 羊驼干草坡", "毛球与伙伴们");

  // NW-3: 霍比特三叶草兔丘（青草土丘 + 圆形木门 + 门口小暖灯 + 胡萝卜木筐）
  const ry0 = oasisTerrain(-46, -48);
  ball(nw, 0x6ea854, -46, ry0 + 0.65, -48, 7.0, 2.4, 6.2, "canopy");
  ball(nw, 0x7cb65d, -48.5, ry0 + 0.35, -49.5, 4.4, 1.6, 4.2, "canopy");
  // 圆拱霍比特木门与黄铜门把
  cyl(nw, bark, -46, ry0 + 0.72, -45.0, 1.55, 0.32).rotation.x = P / 2;
  cyl(nw, 0xc77d3b, -46, ry0 + 0.72, -44.9, 1.28, 0.32).rotation.x = P / 2;
  ball(nw, yolk, -45.55, ry0 + 0.72, -44.7, 0.14);
  lamp(nw, -46, ry0 + 1.65, -44.8, 0.18);
  // 矮柳条花园矮栅与胡萝卜篮
  box(nw, wood, -43.5, oasisTerrain(-43.5, -44.6) + 0.25, -44.6, 0.85, 0.42, 0.65, 0.05, "wood");
  for (let c = 0; c < 4; c++) cyl(nw, 0xe87330, -43.7 + c * 0.14, oasisTerrain(-43.5, -44.6) + 0.5, -44.6, 0.09, 0.36, 0.3);
  oasisBlock(-46, -48, 5.8, 5.2);
  habitatPlaque(nw, -41.5, -41.2, -0.35, "🐰 三叶草兔丘", "五只垂耳兔");

  // NW-4: 白栅栏云朵绵羊圈（独立洁白木栅栏 + 蓝顶童话牧羊小屋 + 花窗与饮水槽）
  const shy0 = oasisTerrain(-36, -90);
  box(nw, 0xfbf6ea, -36, shy0 + 1.35, -90, 4.4, 2.7, 3.6, 0.1, "plaster");
  gable(nw, -36, shy0 + 3.2, -90, 5.2, 4.4, 1.25, 0xfbf6ea, sea);
  box(nw, oak, -36, shy0 + 0.9, -88.1, 1.5, 1.7, 0.14, 0.03, "wood");
  box(nw, sea, -36, shy0 + 1.92, -87.95, 2.1, 0.16, 0.6, 0.03);
  for (const s of [-1, 1]) {
    box(nw, 0xffe2a2, -36 + s * 1.45, shy0 + 1.5, -88.14, 0.68, 0.68, 0.1, 0.02, "glass");
    box(nw, bark, -36 + s * 2.12, shy0 + 1.35, -88.15, 0.14, 2.65, 0.14, 0.02, "wood");
  }
  lamp(nw, -36, shy0 + 2.15, -87.8, 0.18);
  oasisBlock(-36, -90, 4.6, 3.8);
  box(nw, 0x7cb6c4, -44, oasisTerrain(-44, -84) + 0.3, -84, 2.0, 0.45, 0.78, 0.05, "wood");
  // 白色牧场围栏（南侧留出宽 5m 观景入口）
  buildFenceRun(nw, [[-52, -68], [-52, -96], [-20, -96], [-20, -68], [-32, -68]], "white", true);
  buildFenceRun(nw, [[-52, -68], [-40, -68]], "white", true);
  habitatPlaque(nw, -41.2, -66.5, 0, "🐑 云朵绵羊圈", "白栅栏小羊牧场");
  // 西北牧场缀以几株暖绿乔木增添田园层次
  for (const [tx, tz, sc] of [[-96, -86, 1.1], [-94, -56, 1.0], [-24, -26, 0.95], [-60, -92, 1.05]]) {
    const ty = oasisTerrain(tx, tz);
    cyl(nw, bark, tx, ty + 1.5 * sc, tz, 0.28 * sc, 3.0 * sc);
    mesh(nw, tuft, pick([0x5fa156, 0x76b45c]), tx, ty + 3.5 * sc, tz, 4.2 * sc, 3.4 * sc, 4.2 * sc, "canopy");
    oasisBlock(tx, tz, 0.65, 0.65);
  }
  kiln(nw);

  // 5. 西南 · 热带疏林大草原（清晰分区：大象榕荫保护区 / 3.2m 长颈鹿金合欢院 / 斑马疏林牧场，互不干扰不打架！）
  const sw = group(oasisRoot);
  // 多枝伞状金合欢大树群
  for (const [ax, az, sc] of [[-90, 36, 1.25], [-46, 30, 1.05], [-92, 78, 1.35], [-20, 68, 1.05], [-82, 88, 1.28], [-64, 58, 1.38], [-86, 56, 1.2], [-42, 92, 1.15]]) {
    buildAcacia(sw, ax, az, sc);
  }

  // SW-1: 大象榕荫保护区（-53, 54 榕树遮阳亭 + -43.5, 54 草编按摩垫 + -38, 45 泥浴小水塘 + 原木分区栅栏）
  const ey0 = oasisTerrain(-53, 54);
  for (const [dx, dz] of [[-3.4, -2.6], [3.4, -2.6], [-3.4, 2.6], [3.4, 2.6]]) {
    cyl(sw, bark, -53 + dx, ey0 + 1.9, 54 + dz, 0.2, 3.8);
    oasisBlock(-53 + dx, 54 + dz, 0.5, 0.5);
  }
  gable(sw, -53, ey0 + 4.2, 54, 7.8, 6.2, 1.35, oak, rust);
  // 亭檐垂挂暖绿榕树藤条细节
  for (let i = 0; i < 6; i++) {
    cyl(sw, 0x568f4c, -56.4 + i * 1.3, ey0 + 3.2, 51.3, 0.09, 1.25, 0.5, "canopy", 6);
  }
  flat(sw, 0xebd29a, -43.5, oasisTerrain(-43.5, 54) + 0.08, 54, 5.4, 0.1, 4.2, "felt");
  // 大象专属泥浴小水塘与蹭背大原木桩
  const ePondY = oasisTerrain(-37.5, 45.5);
  cyl(sw, 0x998c72, -37.5, ePondY + 0.08, 45.5, 6.8, 0.16, 0.94, "clay", 14);
  cyl(sw, 0x5ab2b5, -37.5, ePondY + 0.14, 45.5, 5.4, 0.12, 1, "clay", 14);
  cyl(sw, bark, -34.2, oasisTerrain(-34.2, 49.5) + 1.1, 49.5, 0.42, 2.2);
  oasisBlock(-34.2, 49.5, 0.65, 0.65);
  // 大象栖息区三面原木围栏（东侧 (-33, 51..57) 与西侧 (-46, 54.5) 敞开观景通道，彻底隔开斑马与长颈鹿！）
  buildFenceRun(sw, [[-58, 40], [-32, 40], [-32, 50]], "wood", true);
  buildFenceRun(sw, [[-32, 58], [-32, 63], [-56, 63]], "wood", true);
  habitatPlaque(sw, -33.2, 50.8, P / 2, "🐘 亚洲象保护区", "踩踩背 · 小踩");

  // SW-2: 3.2m 长颈鹿天空观景栈台与金合欢院落（保留精确坐标：主台 [-74,-62]×[66,76]，木梯 [-62,-48]×[68.5,73.5]）
  const gyBase = oasisTerrain(-55, 71);
  flat(sw, 0xc99660, -68, gyBase + 3.12, 71, 12.2, 0.22, 10.2, "wood");
  for (const [px, pz] of [[-73.5, 66.4], [-62.5, 66.4], [-73.5, 75.6], [-62.5, 75.6], [-68, 66.4], [-68, 75.6]])
    cyl(sw, bark, px, gyBase + 1.56, pz, 0.24, 3.2);
  // 精致木护栏 + 西角高挑木凉棚（高于视点不挡镜）+ 嫩叶喂食高架篮
  for (const pz of [66.2, 75.8]) {
    flat(sw, oak, -68, gyBase + 4.05, pz, 12.0, 0.1, 0.1, "wood");
    for (let px = -73.5; px <= -62.5; px += 2.2) cyl(sw, bark, px, gyBase + 3.65, pz, 0.07, 0.9);
  }
  flat(sw, oak, -73.8, gyBase + 4.05, 71, 0.1, 0.1, 9.6, "wood");
  for (let pz = 66.5; pz <= 75.5; pz += 2.25) cyl(sw, bark, -73.8, gyBase + 3.65, pz, 0.07, 0.9);
  lamp(sw, -62.6, gyBase + 4.35, 66.3, 0.24);
  lamp(sw, -62.6, gyBase + 4.35, 75.7, 0.24);
  // 嫩叶喂食篮（靠近高高处）
  cyl(sw, bark, -68, gyBase + 3.7, 65.4, 0.16, 1.3);
  box(sw, oak, -68, gyBase + 4.25, 65.4, 1.4, 0.55, 0.7, 0.05, "wood");
  mesh(sw, tuft, 0x6cb455, -68, gyBase + 4.65, 65.4, 1.3, 0.6, 0.8, "canopy");
  for (let i = 0; i < 24; i++) {
    const t = i / 23, rx = mix(-48.2, -61.8, t), ry = gyBase + t * 3.1;
    flat(sw, 0xc79563, rx, ry + 0.08, 71, 0.65, 0.14, 5.0, "wood");
  }
  // 长颈鹿院落低矮岩石与木栏边界（不挡天空栈道入口）
  buildFenceRun(sw, [[-94, 54], [-94, 88], [-58, 88]], "wood", true);
  habitatPlaque(sw, -47.2, 67.5, P / 2, "🦒 长颈鹿天空栈道", "3.2m 平视高高");

  // SW-3: 斑马疏林牧场（全新独立围栏牧场：x∈[-46,-16], z∈[66,98]，茅草遮阳棚 + 饮水槽 + 三匹斑马）
  const zby = oasisTerrain(-24, 92);
  for (const [dx, dz] of [[-2.2, -1.6], [2.2, -1.6], [-2.2, 1.6], [2.2, 1.6]])
    cyl(sw, bark, -24 + dx, zby + 1.45, 92 + dz, 0.16, 2.9);
  gable(sw, -24, zby + 3.25, 92, 5.2, 4.0, 1.05, 0xd9b36c, 0xb88642);
  oasisBlock(-24, 92, 4.6, 3.4);
  box(sw, 0x62b7c2, -29, oasisTerrain(-29, 86) + 0.28, 86, 2.4, 0.45, 0.85, 0.05, "wood");
  oasisBlock(-29, 86, 2.4, 0.9);
  buildFenceRun(sw, [[-44, 78], [-44, 96], [-18, 96], [-18, 68], [-27, 68]], "wood", true);
  buildFenceRun(sw, [[-44, 68], [-35, 68]], "wood", true);
  habitatPlaque(sw, -34.5, 67.2, 0, "🦓 斑马疏林牧场", "三匹草原斑马");
  kiln(sw);

  // 6. 东南 · 温泉溪谷、红树泻湖与南极冰洞海湾（各物种由石砌温泉台地、红树浅滩、木拱桥与冰岩峡湾自然分隔）
  const se = group(oasisRoot);
  // SE-1: 水豚双层阶梯岩石温泉谷（44, 48）+ 竹筒惊鹿流水 + 杉木观景亭 + 石灯笼
  const cy0 = oasisTerrain(44, 48);
  cyl(se, 0x8a9294, 44, cy0 + 0.22, 48, 14.4, 0.48, 0.95, "clay", 18);
  cyl(se, 0x5ec7be, 44, cy0 + 0.34, 48, 12.8, 0.28, 1, "clay", 18);
  // 上层高泉小石池与竹筒出水口
  cyl(se, 0x7e878a, 47.2, cy0 + 0.72, 45.4, 5.2, 0.68, 0.92, "clay", 14);
  cyl(se, 0x76d6cf, 47.2, cy0 + 0.92, 45.4, 4.1, 0.36, 1, "clay", 14);
  const spout = cyl(se, 0x6ea854, 46.2, cy0 + 1.38, 46.5, 0.14, 1.45);
  spout.rotation.z = 0.65;
  cyl(se, 0xa8eff0, 45.7, cy0 + 0.92, 46.5, 0.09, 0.72);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    ball(se, i % 2 ? 0x959ea0 : 0x7f888c, 44 + cos(a) * 6.8, cy0 + 0.58, 48 + sin(a) * 5.2, 1.55 + (i % 3) * 0.25, 0.85 + (i % 2) * 0.35, 1.4);
  }
  // 日式杉木温泉观景凉亭（移至温泉北侧 (44, 36.8)，彻底让开 56m 环道与正面看水豚泡汤视野！）
  const pgyOns = oasisTerrain(44, 36.8);
  flat(se, 0xc79563, 44, pgyOns + 0.14, 36.8, 4.8, 0.24, 4.0, "wood");
  for (const [dx, dz] of [[-2.0, -1.6], [2.0, -1.6], [-2.0, 1.6], [2.0, 1.6]])
    cyl(se, bark, 44 + dx, pgyOns + 1.55, 36.8 + dz, 0.14, 3.0);
  gable(se, 44, pgyOns + 3.4, 36.8, 5.4, 4.6, 0.95, oak, 0x456b5d);
  for (const [lx, lz] of [[38.5, 42.8], [38.5, 53.2]]) {
    const ly = oasisTerrain(lx, lz);
    cyl(se, 0x9da3a0, lx, ly + 0.55, lz, 0.36, 1.1);
    box(se, 0x9da3a0, lx, ly + 1.35, lz, 0.65, 0.18, 0.65, 0.04);
    lamp(se, lx, ly + 1.15, lz, 0.22);
  }
  habitatPlaque(se, 38.2, 40.6, 0.35, "🍊 水豚温泉溪谷", "柚墩墩一家四口");
  oasisBlock(44, 48, 11.4, 9.2);
  const steam = new T.InstancedMesh(oval, mat("clay"), 7);
  steam.instanceMatrix.setUsage(T.DynamicDrawUsage);
  steam.boundingSphere = new T.Sphere(new V(44, cy0 + 1.1, 48), 5);
  for (let i = 0; i < steam.count; i++) steam.setColorAt(i, color(milk));
  oasisRoot.add(steam);

  // SE-2: 火烈鸟红树浅滩（68, 44）+ 支柱根红树林 + 临滩观鸟木栈道
  const fy0 = oasisTerrain(68, 44);
  cyl(se, 0x69c7cc, 68, fy0 + 0.08, 44, 19.2, 0.14, 1, "clay", 20);
  flat(se, 0xc79563, 59.5, fy0 + 0.24, 44, 2.8, 0.16, 9.4, "wood");
  // 红树支柱根树丛
  for (const [mx, mz] of [[75.5, 39.5], [76.2, 48.5], [71.0, 36.2], [65.0, 52.2]]) {
    const my = oasisTerrain(mx, mz);
    for (let r = 0; r < 4; r++) {
      const ra = (r / 4) * TAU;
      rod(se, 0x694c38, [mx + cos(ra) * 0.85, my, mz + sin(ra) * 0.85], [mx, my + 1.15, mz], 0.12);
    }
    cyl(se, 0x694c38, mx, my + 1.65, mz, 0.22, 1.3);
    mesh(se, tuft, 0x4b9458, mx, my + 2.85, mz, 3.2, 2.1, 3.2, "canopy");
  }
  habitatPlaque(se, 57.6, 44, -P / 2, "🦩 火烈鸟红树滩", "七只热带火烈鸟");

  // SE-3: 澳洲鹅卵石清溪（46, 78）+ 弧形原木小拱桥
  const ply0 = oasisTerrain(46, 78);
  cyl(se, 0x5ab8c2, 46, ply0 + 0.08, 78, 13.4, 0.16, 1, "clay", 18);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    ball(se, i % 2 ? 0xbab3a4 : 0x9c968b, 46 + cos(a) * 6.2, ply0 + 0.26, 78 + sin(a) * 4.8, 1.25, 0.56, 1.05);
  }
  // 跨溪小木拱桥（点缀景观，靠近南缘）
  for (let i = 0; i < 7; i++) {
    const t = i / 6, bx = mix(41.5, 50.5, t), archY = sin(t * P) * 0.55;
    flat(se, oak, bx, ply0 + 0.3 + archY, 72.6, 1.5, 0.14, 1.8, "wood");
  }
  habitatPlaque(se, 40.5, 71.8, 0.3, "🇦🇺 鸭嘴兽清溪", "平平与安安");

  // SE-4: 南极极地冰岩海湾（84, 80）+ 中空拱形极地冰洞庇护所 + 棱角冰峰 + 长冰滑梯 + 实体木桩科研栈道
  const pgy0 = oasisTerrain(84, 80);
  const polarWater = new T.Mesh(
    new T.CircleGeometry(11.6, 28).rotateX(-P / 2),
    causticWaterMat(0x2884b5, 0.9),
  );
  polarWater.position.set(84, pgy0 + 0.18, 80);
  oasisRoot.add(polarWater);
  cyl(se, 0x1e6088, 84, pgy0 + 0.04, 80, 23.2, 0.14, 1, "clay", 22);
  // 拱形极地冰洞庇护所（两侧厚冰墙 + 冰拱顶 + 后冰崖 + 垂挂冰棱）
  box(se, 0xe8f6fc, 91.2, pgy0 + 1.55, 74.6, 7.6, 3.1, 2.2, 0.35);
  box(se, 0xe8f6fc, 91.2, pgy0 + 1.55, 81.4, 7.6, 3.1, 2.2, 0.35);
  box(se, 0xd8eff9, 94.5, pgy0 + 2.35, 78.0, 3.2, 4.6, 9.2, 0.4);
  box(se, 0xf2fafe, 91.0, pgy0 + 3.25, 78.0, 8.2, 1.15, 8.8, 0.35);
  for (let ic = 0; ic < 5; ic++) {
    cyl(se, 0xdcf4fc, 87.1, pgy0 + 2.48, 75.8 + ic * 1.1, 0.24, 0.65, 0.05, "clay", 6);
  }
  // 冰川尖峰剪影
  cyl(se, 0xd6eef9, 95.5, pgy0 + 5.2, 75.5, 4.2, 4.2, 0.08, "clay", 6);
  cyl(se, 0xe6f6fc, 93.2, pgy0 + 4.8, 82.2, 3.4, 3.5, 0.08, "clay", 6);
  cyl(se, 0xc9e9f7, 92.0, pgy0 + 4.4, 73.2, 2.8, 2.9, 0.08, "clay", 6);
  // 浮冰块与冰礁
  for (const [ix, iz, isc] of [[72, 71, 1.2], [75, 92, 1.4], [96, 89, 1.3], [79, 68, 0.95], [81.5, 86.2, 1.05]])
    ball(se, 0xeef8fc, ix, pgy0 + 0.45 * isc, iz, 2.4 * isc, 1.05 * isc, 2.0 * isc);
  // 科研木栈道：加厚落地裙边 + 8 根实体木桩，彻底杜绝山坡悬空阴影！
  flat(se, 0xc79563, 73, pgy0 + 0.24, 81, 3.4, 0.2, 11.4, "wood");
  for (const px of [71.5, 74.5]) {
    for (let pz = 75.8; pz <= 86.2; pz += 3.4) {
      cyl(se, bark, px, pgy0 - 0.15, pz, 0.18, 0.95);
    }
  }
  for (let rz = 76; rz <= 86; rz += 2.5) cyl(se, bark, 74.5, pgy0 + 0.78, rz, 0.09, 0.95);
  rod(se, oak, [74.5, pgy0 + 1.12, 76], [74.5, pgy0 + 1.12, 86], 0.07);
  const iceSlide = box(se, 0xc3eaf7, 86.2, pgy0 + 1.35, 79.4, 6.2, 0.3, 2.2, 0.1);
  iceSlide.rotation.z = 0.38;
  habitatPlaque(se, 70.6, 74.6, -P / 2, "🐧 南极冰洞海湾", "六只极地企鹅");
  oasisBlock(91.5, 78, 8.6, 8.2);
  kiln(se);

  // 7. 东北 · 76 株青竹熊猫谷 + 树冠索桥小熊猫 + 多枝猴面包树阳光台 + 26 株三色红枫鹿林 + 蕨类奇异鸟谷 + 双层猫头鹰守望塔
  const ne = group(oasisRoot);
  // NE-1: 四川翠竹海熊猫谷（严格避开 56m 环道！绝不长在石子路上）
  for (let i = 0; i < 88; i++) {
    const col = i % 11, row = Math.floor(i / 11);
    const bx = 17.5 + col * 3.1 + sin(i * 1.9) * 1.0;
    const bz = -19.5 - row * 4.8 + cos(i * 2.3) * 1.15;
    if (abs(hypot(bx / 56, bz / 54) - 1.0) < 0.088) continue; // 严格避开 56m 环湖石道！
    if (hypot(bx - 34, bz + 46) < 6.4 || hypot(bx - 30, bz + 52) < 4.5) continue;
    if (bx > 45 && bz > -52 && bz < -38) continue; // 给小熊猫木桥留出视线
    const by = oasisTerrain(bx, bz), bh = 4.4 + (i % 5) * 1.05;
    cyl(ne, i % 3 === 0 ? 0x4f9548 : 0x5fa854, bx, by + bh * 0.5, bz, 0.16 + (i % 2) * 0.04, bh, 0.85, "clay", 7);
    mesh(ne, tuft, i % 2 ? 0x6cb85d : 0x559d4e, bx, by + bh + 0.35, bz, 2.2, 1.55, 2.2, "canopy");
  }
  // 熊猫原木攀爬栖架与饮水小石池（移至竹谷内部 (35.5, -52.5)，彻底远离环道并配石圈沉入地面！）
  const pClimY = oasisTerrain(29.5, -51.5);
  for (const [dx, dz] of [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]])
    cyl(ne, bark, 29.5 + dx, pClimY + 1.0, -51.5 + dz, 0.18, 2.0);
  flat(ne, oak, 29.5, pClimY + 2.05, -51.5, 3.8, 0.2, 3.0, "wood");
  rod(ne, oak, [31.3, pClimY + 2.0, -51.5], [34.2, oasisTerrain(34.2, -51.5) + 0.15, -51.5], 0.22);
  const pPoolY = oasisTerrain(36.2, -52.2);
  cyl(ne, 0x8e9692, 36.2, pPoolY + 0.06, -52.2, 3.8, 0.28, 0.94, "clay", 12);
  cyl(ne, 0x5ab7bf, 36.2, pPoolY + 0.14, -52.2, 3.1, 0.2, 1, "clay", 12);
  oasisBlock(29.5, -51.5, 3.8, 3.0);
  buildFenceRun(ne, [[24, -44], [24, -56], [42, -56], [42, -48]], "bamboo", true);
  habitatPlaque(ne, 34, -39.2, 0, "🐼 翠竹熊猫谷", "团团与宝宝圆圆");

  // NE-2: 小熊猫树冠高木桥与树屋窝（52, -46）
  const rby = oasisTerrain(52, -46);
  for (const sx of [-3.6, 0, 3.6]) cyl(ne, bark, 52 + sx, rby + 1.25, -46, 0.22, 2.5);
  flat(ne, 0xb98552, 52, rby + 2.38, -46, 8.2, 0.22, 1.5, "wood");
  // 小熊猫高架树屋巢箱
  box(ne, wood, 55.2, rby + 3.15, -46, 1.7, 1.35, 1.45, 0.08, "wood");
  gable(ne, 55.2, rby + 4.15, -46, 2.1, 1.8, 0.65, oak, rust);
  rod(ne, 0xd8b47c, [48.4, rby + 3.1, -45.3], [55.4, rby + 3.1, -45.3], 0.05);
  habitatPlaque(ne, 52, -40.2, 0, "🍎 树冠小熊猫", "红豆与栗子");

  // NE-3: 马达加斯加多枝猴面包树阳光石台（38, -82）
  const bby = oasisTerrain(38, -82);
  cyl(ne, 0x99795c, 38, bby + 2.6, -82, 2.8, 5.2, 0.65, "clay", 12);
  for (const [bx, bz, bh, cw] of [[-2.0, -1.2, 5.4, 4.4], [2.2, -0.8, 5.7, 4.6], [0.2, 1.8, 5.2, 4.2]]) {
    rod(ne, 0x99795c, [38, bby + 4.2, -82], [38 + bx, bby + bh, -82 + bz], 0.55, 0.55);
    mesh(ne, tuft, 0x69a453, 38 + bx, bby + bh + 0.65, -82 + bz, cw, 2.2, cw, "canopy");
  }
  // 阶梯状暖石晒太阳平台（3 只环尾狐猴排排晒太阳）
  cyl(ne, 0xd6c7a8, 38, bby + 0.34, -77.5, 5.2, 0.68, 0.92, "clay", 12);
  cyl(ne, 0xe2d4b7, 38, bby + 0.72, -77.8, 3.0, 0.42, 0.92, "clay", 12);
  habitatPlaque(ne, 38, -72.8, 0, "🇲🇬 猴面包树石台", "条条狐猴群");
  oasisBlock(38, -82, 3.0, 3.0);

  // NE-4: 35m 三色秋枫梅花鹿林（26 株红/橙/金三色枫树 + 杉木鹿舍避雨棚 + 舔盐木桩 + 低木围栏）
  for (let i = 0; i < 26; i++) {
    const mx = 58 + (i % 6) * 8.2 + sin(i * 2.3) * 2.1;
    const mz = -96 + Math.floor(i / 6) * 11.2 + cos(i * 1.9) * 2.0;
    if (hypot(mx - 74, mz + 65) < 4.8 || hypot(mx - 94, mz + 76) < 5.2) continue;
    buildMaple(ne, mx, mz, 0.92 + (i % 3) * 0.14, i);
  }
  // 梅花鹿专属林间木棚庇护所（94, -76）与舔盐木桩
  const dShY = oasisTerrain(94, -76);
  for (const [dx, dz] of [[-2.4, -1.8], [2.4, -1.8], [-2.4, 1.8], [2.4, 1.8]])
    cyl(ne, bark, 94 + dx, dShY + 1.5, -76 + dz, 0.18, 3.0);
  gable(ne, 94, dShY + 3.4, -76, 5.8, 4.4, 1.1, oak, 0x9e4b34);
  box(ne, yolk, 94, dShY + 0.32, -76, 3.6, 0.35, 2.4, 0.08, "felt");
  oasisBlock(94, -76, 5.0, 3.8);
  cyl(ne, bark, 83, oasisTerrain(83, -64) + 0.55, -64, 0.24, 1.1);
  box(ne, milk, 83, oasisTerrain(83, -64) + 1.18, -64, 0.34, 0.28, 0.34, 0.05);
  habitatPlaque(ne, 66.5, -56.5, 0.35, "🦌 秋枫梅花鹿林", "苔苔家族四口");

  // NE-5: 奇异鸟蕨类苔藓幽谷（82, -24）+ 双层松木猫头鹰守望塔（88, -34）
  const ky0 = oasisTerrain(82, -24);
  const klog = cyl(ne, 0x6d513b, 82, ky0 + 0.38, -24, 0.72, 5.2);
  klog.rotation.z = P / 2;
  for (let i = 0; i < 14; i++) {
    const fx = 74 + (i % 7) * 2.6 + sin(i) * 0.6, fz = -20 - Math.floor(i / 7) * 5.2 + cos(i) * 1.2;
    mesh(ne, tuft, i % 2 ? 0x3e7d47 : 0x529254, fx, oasisTerrain(fx, fz) + 0.38, fz, 2.0, 1.0, 1.7, "canopy");
  }
  habitatPlaque(ne, 75.5, -26.5, -0.4, "🇳🇿 奇异鸟蕨类谷", "两只毛猕猴");
  const oy0 = oasisTerrain(88, -34);
  for (const [dx, dz] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]])
    cyl(ne, bark, 88 + dx, oy0 + 2.1, -34 + dz, 0.16, 4.2);
  flat(ne, oak, 88, oy0 + 2.2, -34, 2.9, 0.18, 2.9, "wood");
  box(ne, wood, 88, oy0 + 4.05, -34, 2.8, 0.24, 2.6, 0.05, "wood");
  gable(ne, 88, oy0 + 5.15, -34, 3.2, 3.0, 1.05, cream, teal);
  lamp(ne, 88, oy0 + 4.65, -32.4, 0.32);
  habitatPlaque(ne, 84.5, -31.8, -0.5, "🦉 守望猫头鹰塔", "夜游向导咕咕");
  oasisBlock(88, -34, 2.5, 2.5);
  kiln(ne);

  // ---------------- B2. 高密度实例化生态植被与活态自然层（InstancedMesh 仅 ~6 DrawCall，彻底消除“大平层”荒芜感！） ----------------
  const isClearForFlora = (fx, fz) => {
    if (abs(fx) < 4.8 || abs(fz) < 4.8) return false; // 避开十字主道
    const lf = oasisLakeFactor(fx, fz);
    if (lf < 1.08) return false; // 避开大湖水面
    const rRing = hypot(fx / 56, fz / 54);
    if (abs(rRing - 1.0) < 0.075) return false; // 避开 56m 环湖大环道
    if (hypot(fx, fz - 92) < 9.5) return false; // 避开南门迎宾广场
    if (fx > 56 && fz > 56) return false; // 极地冰湾不长青草花朵
    if (hypot(fx - 44, fz - 48) < 8.5 || hypot(fx - 68, fz - 44) < 10.5 || hypot(fx - 46, fz - 78) < 7.8) return false;
    if (fx >= -75 && fx <= -47 && fz >= 64 && fz <= 77) return false; // 避开天空栈道下方
    return true;
  };
  const _floraDummy = new T.Object3D();
  const _floraCol = new T.Color();

  // 1) 920 丛 6 叶向外舒展柔美野草簇（告别尖刺小金字塔，真正柔和茂盛的宫崎骏草甸！）
  const grassBladeGeo = memo("oasisGrassTuftV2", () => {
    const g = new T.BufferGeometry();
    const v = [], n = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + (k % 2) * 0.22, ca = cos(a), sa = sin(a);
      const px = -sa, pz = ca;
      const bw = 0.065, h = 0.22 + (k % 3) * 0.075, lean = 0.14 + (k % 2) * 0.08;
      const ox = ca * 0.05, oz = sa * 0.05;
      v.push(
        ox - px * bw, 0, oz - pz * bw,
        ox + px * bw, 0, oz + pz * bw,
        ox + ca * lean, h, oz + sa * lean,
      );
      n.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    }
    g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(n, 3));
    return g;
  });
  const grassPts = [];
  for (let i = 0; i < 1450 && grassPts.length < 920; i++) {
    const gx = sin(i * 12.9898) * 43758.5453;
    const gz = sin(i * 78.233 + 1.7) * 43758.5453;
    const fx = ((gx - Math.floor(gx)) * 2 - 1) * 105;
    const fz = ((gz - Math.floor(gz)) * 2 - 1) * 105;
    if (isClearForFlora(fx, fz)) grassPts.push([fx, fz, i]);
  }
  const grassMat = mat("canopy").clone();
  grassMat.customProgramCacheKey = mat("canopy").customProgramCacheKey;
  grassMat.onBeforeCompile = mat("canopy").onBeforeCompile;
  grassMat.side = T.DoubleSide;
  const instGrass = new T.InstancedMesh(grassBladeGeo, grassMat, grassPts.length);
  instGrass.frustumCulled = false;
  instGrass.receiveShadow = true;
  grassPts.forEach(([fx, fz, seed], idx) => {
    const fy = oasisTerrain(fx, fz);
    const sc = 0.9 + (seed % 5) * 0.18;
    _floraDummy.position.set(fx, fy - 0.02, fz);
    _floraDummy.rotation.set(0, seed * 1.13, 0);
    _floraDummy.scale.set(sc, sc * (fx < 0 && fz > 0 ? 1.25 : 0.95), sc);
    _floraDummy.updateMatrix();
    instGrass.setMatrixAt(idx, _floraDummy.matrix);
    const hex = fx < 0 && fz > 0 ? (seed % 2 ? 0xd2d665 : 0xb8c858)
      : fx > 48 && fz < -40 ? (seed % 2 ? 0xd9a24c : 0xb2b656)
      : fx > 0 && fz < 0 ? (seed % 2 ? 0x6eb85e : 0x5ca456)
      : (seed % 2 ? 0x86c762 : 0x72b658);
    instGrass.setColorAt(idx, _floraCol.setHex(hex));
  });
  instGrass.instanceMatrix.needsUpdate = true;
  if (instGrass.instanceColor) instGrass.instanceColor.needsUpdate = true;
  oasisRoot.add(instGrass);

  // 2) 420 簇立体五瓣多花朵野花丛（真正花簇建模 + 绿叶托底，告别“散落彩蛋石子”感！）
  const flowerClusterGeo = memo("oasisFlowerCluster", () => {
    const g = new T.BufferGeometry();
    const pos = [], norm = [];
    const addBlob = (cx, cy, cz, rx, ry, rz) => {
      const s = new T.IcosahedronGeometry(1, 0);
      const p = s.attributes.position, n = s.attributes.normal;
      for (let i = 0; i < p.count; i++) {
        pos.push(p.getX(i) * rx + cx, p.getY(i) * ry + cy, p.getZ(i) * rz + cz);
        norm.push(n.getX(i), n.getY(i), n.getZ(i));
      }
      s.dispose();
    };
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * TAU;
      addBlob(cos(a) * 0.16, 0.16 + (k % 2) * 0.05, sin(a) * 0.16, 0.095, 0.065, 0.095);
    }
    addBlob(0, 0.21, 0, 0.1, 0.07, 0.1);
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(norm, 3));
    return g;
  });
  const flowerPts = [];
  for (let i = 0; i < 820 && flowerPts.length < 420; i++) {
    const a = sin(i * 45.164 + 3.1) * 29183.1;
    const b = sin(i * 93.719 + 7.4) * 19384.7;
    const fx = ((a - Math.floor(a)) * 2 - 1) * 102;
    const fz = ((b - Math.floor(b)) * 2 - 1) * 102;
    if (isClearForFlora(fx, fz)) flowerPts.push([fx, fz, i]);
  }
  const instFlowers = new T.InstancedMesh(flowerClusterGeo, mat("clay"), flowerPts.length);
  instFlowers.frustumCulled = false;
  const flowerPalette = [0xffd858, 0xf9a4b8, 0xfffaf0, 0xd4b8f4, 0xffaa74];
  flowerPts.forEach(([fx, fz, seed], idx) => {
    const fy = oasisTerrain(fx, fz);
    const sc = 0.85 + (seed % 4) * 0.22;
    _floraDummy.position.set(fx, fy, fz);
    _floraDummy.rotation.set(0, seed * 0.7, 0);
    _floraDummy.scale.setScalar(sc);
    _floraDummy.updateMatrix();
    instFlowers.setMatrixAt(idx, _floraDummy.matrix);
    instFlowers.setColorAt(idx, _floraCol.setHex(flowerPalette[seed % flowerPalette.length]));
  });
  instFlowers.instanceMatrix.needsUpdate = true;
  if (instFlowers.instanceColor) instFlowers.instanceColor.needsUpdate = true;
  oasisRoot.add(instFlowers);

  // 2b) 190 丛圆润低矮生态灌木丛（沿围栏、湖岸、坡地错落分布，大幅提升绿化丰度与层次感！）
  const shrubPts = [];
  for (let i = 0; i < 420 && shrubPts.length < 190; i++) {
    const a = sin(i * 23.71 + 9.1) * 31415.9;
    const b = sin(i * 59.17 + 2.4) * 27182.8;
    const fx = ((a - Math.floor(a)) * 2 - 1) * 102;
    const fz = ((b - Math.floor(b)) * 2 - 1) * 102;
    if (!isClearForFlora(fx, fz)) continue;
    if (hypot(fx + 43.5, fz - 54) < 8 || hypot(fx + 64, fz + 54.5) < 6 || hypot(fx - 74, fz + 65) < 6) continue;
    shrubPts.push([fx, fz, i]);
  }
  const instShrubs = new T.InstancedMesh(tuft, mat("canopy"), shrubPts.length);
  instShrubs.frustumCulled = false;
  instShrubs.receiveShadow = true;
  shrubPts.forEach(([fx, fz, seed], idx) => {
    const fy = oasisTerrain(fx, fz);
    const sc = 0.95 + (seed % 4) * 0.34;
    _floraDummy.position.set(fx, fy + sc * 0.34, fz);
    _floraDummy.rotation.set(0, seed * 0.85, 0);
    _floraDummy.scale.set(sc * 1.45, sc * 0.85, sc * 1.35);
    _floraDummy.updateMatrix();
    instShrubs.setMatrixAt(idx, _floraDummy.matrix);
    const hex = fx > 48 && fz < -40 ? (seed % 2 ? 0xd98038 : 0xb39a48)
      : fx < 0 && fz > 0 ? (seed % 2 ? 0x8db650 : 0x76a64d)
      : (seed % 2 ? 0x5ea356 : 0x74b55c);
    instShrubs.setColorAt(idx, _floraCol.setHex(hex));
  });
  instShrubs.instanceMatrix.needsUpdate = true;
  if (instShrubs.instanceColor) instShrubs.instanceColor.needsUpdate = true;
  oasisRoot.add(instShrubs);

  // 3) 170 株环湖与溪畔摇曳芦苇（白鹭湿地大湖 + 红树泻湖 + 鹅卵石清溪岸线）
  const reedPts = [];
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * TAU + sin(i * 1.7) * 0.04;
    const rr = 0.99 + (i % 4) * 0.032;
    const rx = cos(a) * 35.2 * rr, rz = sin(a) * 27.2 * rr;
    if (abs(rx) < 4.2 || abs(rz) < 4.2) continue;
    reedPts.push([rx, rz, i]);
  }
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU;
    reedPts.push([68 + cos(a) * 9.8, 44 + sin(a) * 8.6, i + 200]);
  }
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU;
    reedPts.push([46 + cos(a) * 6.8, 78 + sin(a) * 5.6, i + 300]);
  }
  const reedGeo = memo("oasisReed", () => new T.CylinderGeometry(0.03, 0.075, 1.35, 5));
  const instReeds = new T.InstancedMesh(reedGeo, mat("canopy"), reedPts.length);
  instReeds.frustumCulled = false;
  reedPts.forEach(([rx, rz, seed], idx) => {
    const ry = max(-0.22, oasisTerrain(rx, rz));
    const h = 0.8 + (seed % 4) * 0.22;
    _floraDummy.position.set(rx, ry + h * 0.55, rz);
    _floraDummy.rotation.set(sin(seed) * 0.14, seed * 0.9, cos(seed) * 0.14);
    _floraDummy.scale.set(1, h, 1);
    _floraDummy.updateMatrix();
    instReeds.setMatrixAt(idx, _floraDummy.matrix);
    instReeds.setColorAt(idx, _floraCol.setHex(seed % 3 === 0 ? 0x8ea854 : 0x5c9652));
  });
  instReeds.instanceMatrix.needsUpdate = true;
  if (instReeds.instanceColor) instReeds.instanceColor.needsUpdate = true;
  oasisRoot.add(instReeds);

  // 4) 130 块湖岸与山坡青苔景观石块
  const rockPts = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU + 0.05;
    const rx = cos(a) * 37.2, rz = sin(a) * 28.8;
    if (abs(rx) < 4.8 || abs(rz) < 4.8) continue;
    rockPts.push([rx, rz, 0.85 + (i % 3) * 0.35, i]);
  }
  for (let i = 0; i < 58; i++) {
    const a = sin(i * 31.7 + 2.2) * 18371.1, b = sin(i * 67.3 + 4.9) * 24193.3;
    const rx = ((a - Math.floor(a)) * 2 - 1) * 98;
    const rz = ((b - Math.floor(b)) * 2 - 1) * 98;
    if (isClearForFlora(rx, rz)) rockPts.push([rx, rz, 0.7 + (i % 4) * 0.28, i + 100]);
  }
  const instRocks = new T.InstancedMesh(fleck, mat("clay"), rockPts.length);
  instRocks.frustumCulled = false;
  instRocks.receiveShadow = true;
  rockPts.forEach(([rx, rz, sc, seed], idx) => {
    const ry = oasisTerrain(rx, rz);
    _floraDummy.position.set(rx, ry + sc * 0.16, rz);
    _floraDummy.rotation.set(seed * 0.4, seed * 1.1, seed * 0.3);
    _floraDummy.scale.set(sc * 1.35, sc * 0.65, sc * 1.15);
    _floraDummy.updateMatrix();
    instRocks.setMatrixAt(idx, _floraDummy.matrix);
    instRocks.setColorAt(idx, _floraCol.setHex(seed % 2 ? 0x9aa09a : 0x858d86));
  });
  instRocks.instanceMatrix.needsUpdate = true;
  if (instRocks.instanceColor) instRocks.instanceColor.needsUpdate = true;
  oasisRoot.add(instRocks);

  // 5) 48 条白鹭湿地大湖游弋锦鲤（InstancedMesh，站在栈桥低头可见红白金鲤！）
  const koiCount = 48;
  const instKoi = new T.InstancedMesh(instFishGeo(), mat("clay"), koiCount);
  instKoi.frustumCulled = false;
  const koiData = [];
  const koiColors = [0xf26430, 0xfff5e4, 0xffb830, 0xe84b3c, 0xf8d478];
  for (let i = 0; i < koiCount; i++) {
    const r = 11.5 + (i % 7) * 2.9;
    const spd = (0.14 + (i % 5) * 0.03) * (i % 2 ? 1 : -1);
    const ph = (i / koiCount) * TAU;
    koiData.push({ r, spd, ph, y: -0.44 - (i % 3) * 0.07, sc: 0.72 + (i % 4) * 0.15 });
    instKoi.setColorAt(i, _floraCol.setHex(koiColors[i % koiColors.length]));
  }
  if (instKoi.instanceColor) instKoi.instanceColor.needsUpdate = true;
  oasisRoot.add(instKoi);

  // 6) 36 只花丛翩跹蝴蝶 + 10 只高空盘旋生态白鹭（InstancedMesh，零 GC 动画！）
  const wingGeo = memo("oasisWingV", () => {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      0, 0, 0.16, -0.35, 0.14, 0.06, -0.26, 0.08, -0.18,
      0, 0, 0.16, 0.26, 0.08, -0.18, 0.35, 0.14, 0.06,
    ], 3));
    g.computeVertexNormals();
    return g;
  });
  const bflyMat = mat("clay").clone();
  bflyMat.customProgramCacheKey = mat("clay").customProgramCacheKey;
  bflyMat.onBeforeCompile = mat("clay").onBeforeCompile;
  bflyMat.side = T.DoubleSide;
  const bflyCount = 36;
  const instButterflies = new T.InstancedMesh(wingGeo, bflyMat, bflyCount);
  instButterflies.frustumCulled = false;
  const bflyAnchors = [
    [-8, 92], [8, 92], [-46, -46], [-36, -78], [-64, -56], [-42, 54], [-30, 80],
    [34, 48], [21, 82], [34, -46], [74, -65], [14, 34], [-14, 34], [14, -34], [-14, -34], [0, 68],
  ];
  const bflyData = [];
  const bflyCols = [0xffd84d, 0xff9ec4, 0x9ce3ff, 0xfff8e6, 0xd4a8ff];
  for (let i = 0; i < bflyCount; i++) {
    const [ax, az] = bflyAnchors[i % bflyAnchors.length];
    bflyData.push({ ax, az, r: 2.2 + (i % 4) * 1.1, spd: 0.7 + (i % 5) * 0.22, ph: i * 1.37 });
    instButterflies.setColorAt(i, _floraCol.setHex(bflyCols[i % bflyCols.length]));
  }
  if (instButterflies.instanceColor) instButterflies.instanceColor.needsUpdate = true;
  oasisRoot.add(instButterflies);

  const skyBirdCount = 10;
  const instSkyBirds = new T.InstancedMesh(wingGeo, bflyMat, skyBirdCount);
  instSkyBirds.frustumCulled = false;
  const skyBirdData = [];
  for (let i = 0; i < skyBirdCount; i++) {
    skyBirdData.push({ r: 24 + (i % 5) * 11, h: 12.5 + (i % 4) * 2.4, spd: 0.16 + (i % 3) * 0.04, ph: (i / skyBirdCount) * TAU });
    instSkyBirds.setColorAt(i, _floraCol.setHex(0xfffdf8));
  }
  if (instSkyBirds.instanceColor) instSkyBirds.instanceColor.needsUpdate = true;
  oasisRoot.add(instSkyBirds);

  // ---------------- C. 54+ 位分区栖息活态动物家族（每个物种在专属领地内自由生活，零混居零打架！） ----------------
  // SW-1 亚洲象母子（踩踩背 + 小踩）
  const elephant = buildElephant(oasisRoot, false);
  at(elephant, -43.5, oasisFootY(-43.5, 54), 54);
  elephant.ai = createWanderAI(-43.5, 54, [-45.5, -35.5, 45, 60], 4.8, 7.5);
  elephant.ai.wait = 5.2;
  const babyElephant = buildElephant(oasisRoot, true);
  at(babyElephant, -40.8, oasisFootY(-40.8, 52), 52);
  babyElephant.ai = createWanderAI(-40.8, 52, [-45.5, -35.5, 45, 60], 2.2, 4.2);

  // SW-2 长颈鹿家族（高高 + 长长 + 幼崽点点，全部栖息在金合欢院落）
  const giraffe = buildGiraffe(oasisRoot);
  at(giraffe, -68, oasisFootY(-68, 60), 60);
  giraffe.rotation.y = 0.08;
  const giraffe2 = buildGiraffe(oasisRoot);
  at(giraffe2, -78, oasisFootY(-78, 64), 64);
  giraffe2.scale.setScalar(0.88);
  giraffe2.rotation.y = 0.72;
  const giraffe3 = buildGiraffe(oasisRoot);
  at(giraffe3, -75, oasisFootY(-75, 81), 81);
  giraffe3.scale.setScalar(0.66);
  giraffe3.rotation.y = -0.85;
  const giraffes = [giraffe, giraffe2, giraffe3];

  // SW-3 草原斑马群（3 匹，专属围栏牧场 [-42,-20]×[70,93]）
  const zebras = [
    [buildZebra(oasisRoot, 1.04), -31, 78, [-42, -20, 70, 92]],
    [buildZebra(oasisRoot, 0.96), -25, 83, [-42, -20, 70, 92]],
    [buildZebra(oasisRoot, 0.74), -35, 85, [-42, -20, 70, 92]],
  ].map(([zObj, zx, zz, bnd]) => {
    at(zObj, zx, oasisFootY(zx, zz), zz);
    zObj.ai = createWanderAI(zx, zz, bnd, 2.8, 5.8);
    return zObj;
  });

  // NW-1 小猪一家（猪皮 + 2 只小猪仔，栖息于风车小猪院 [-88,-58]×[-84,-53]）
  const pig = buildPig(oasisRoot, false, teal);
  at(pig, -64, oasisFootY(-64, -54.5), -54.5);
  pig.ai = createWanderAI(-64, -54.5, [-86, -59, -82, -53.5], 4.2, 6.8);
  pig.ai.wait = 5.0;
  const piglets = [
    [buildPig(oasisRoot, true), -67.5, -60.5],
    [buildPig(oasisRoot, true), -71.0, -58.0],
  ].map(([pObj, px, pz]) => {
    at(pObj, px, oasisFootY(px, pz), pz);
    pObj.ai = createWanderAI(px, pz, [-86, -60, -82, -54], 2.2, 4.5);
    return pObj;
  });

  // NW-2 安第斯羊驼群（毛球 + 焦糖羊驼 + 可可羊驼，栖息于羊驼干草坡 [-98,-67]×[-46,-20]）
  const alpaca = buildAlpaca(oasisRoot, 0xfff5e2, 1.04);
  at(alpaca, -78, oasisFootY(-78, -36), -36);
  alpaca.ai = createWanderAI(-78, -36, [-96, -68, -46, -21], 3.2, 6.0);
  const alpacaFriends = [
    [buildAlpaca(oasisRoot, 0xe8c394, 0.94), -84, -26],
    [buildAlpaca(oasisRoot, 0xc79c73, 0.78), -74, -28],
  ].map(([aObj, ax, az]) => {
    at(aObj, ax, oasisFootY(ax, az), az);
    aObj.ai = createWanderAI(ax, az, [-96, -68, -46, -21], 3.0, 5.8);
    return aObj;
  });

  // NW-3 霍比特三叶草兔丘（5 只垂耳兔）
  const rabbits = [
    [buildRabbit(oasisRoot, 0xfff8ef), -41.5, -47.5, 0],
    [buildRabbit(oasisRoot, 0xe8c7a0), -46.0, -42.5, 1.3],
    [buildRabbit(oasisRoot, 0xcfc7be), -50.8, -48.5, 2.6],
    [buildRabbit(oasisRoot, 0xd8a888), -44.2, -43.2, 3.9],
    [buildRabbit(oasisRoot, 0xf5e8d8), -48.6, -44.0, 5.1],
  ];
  rabbits.forEach(([r, rx, rz]) => at(r, rx, oasisFootY(rx, rz), rz));

  // NW-4 白栅栏云朵绵羊圈（4 只绵羊，严格留在 [-50,-22]×[-94,-70] 内）
  const sheep = [
    [buildSheep(oasisRoot, 1.05, 0xfffaf0), -36, -78],
    [buildSheep(oasisRoot, 0.98, 0xf7eedd), -29, -82],
    [buildSheep(oasisRoot, 0.92, 0xfffcf5), -42, -76],
    [buildSheep(oasisRoot, 0.68, 0xfff8ea), -33, -75],
  ].map(([sObj, sx, sz]) => {
    at(sObj, sx, oasisFootY(sx, sz), sz);
    sObj.ai = createWanderAI(sx, sz, [-50, -22, -88, -70], 3.2, 6.2);
    return sObj;
  });

  // 中央白鹭湿地大湖（2 只海獭 + 6 只荷塘水鸭 + 4 只沙洲白鹭）
  const otter = buildOtter(oasisRoot);
  at(otter, 16, -0.02, 17);
  otter.rotation.y = 0.3;
  const otter2 = buildOtter(oasisRoot);
  at(otter2, 17.5, -0.02, 16.2);
  otter2.rotation.y = -0.5;
  otter2.scale.setScalar(0.86);

  const ducks = [0, 1, 2, 3, 4, 5].map((i) => buildDuck(oasisRoot, i % 2 === 1));

  const egrets = [
    [buildEgret(oasisRoot, 1.05), -21.2, 0.08, 16.0, 0.2],
    [buildEgret(oasisRoot, 0.95), -19.6, 0.08, 15.2, 1.8],
    [buildEgret(oasisRoot, 1.02), -22.2, 0.08, -14.0, 3.1],
    [buildEgret(oasisRoot, 0.98), 22.0, 0.08, -12.8, 4.6],
  ];
  egrets.forEach(([eg, ex, ey, ez, ph]) => { at(eg, ex, ey, ez); eg.rotation.y = ph; });

  // SE-1 水豚温泉一家四口（大爸、大妈、两只小水豚分别顶柚子、青柚、红橘、金桔）
  const capys = [
    [buildCapybara(oasisRoot, 1.12, yolk), 42.4, cy0 + 0.36, 47.4, -0.35],
    [buildCapybara(oasisRoot, 1.0, 0xb8d959), 46.8, cy0 + 0.95, 45.4, -0.8],
    [buildCapybara(oasisRoot, 0.68, 0xf28d35), 45.2, cy0 + 0.4, 48.4, -0.65],
    [buildCapybara(oasisRoot, 0.58, yolk), 41.2, cy0 + 0.4, 49.6, 0.4],
  ];
  capys.forEach(([c, cx, cy, cz, rot]) => { at(c, cx, cy, cz); c.rotation.y = rot; });
  const capy = capys[0][0], capyBaby = capys[2][0];

  // SE-2 火烈鸟群（7 只）
  const flamingos = [
    [buildFlamingo(oasisRoot), 65.5, 42.5, 0],
    [buildFlamingo(oasisRoot), 68.5, 43.2, 1.1],
    [buildFlamingo(oasisRoot), 70.6, 45.2, 2.2],
    [buildFlamingo(oasisRoot), 66.8, 46.6, 3.3],
    [buildFlamingo(oasisRoot), 71.8, 41.8, 4.4],
    [buildFlamingo(oasisRoot), 64.2, 45.2, 5.2],
    [buildFlamingo(oasisRoot), 69.2, 47.8, 0.6],
  ];
  flamingos.forEach(([f, fx, fz], i) => {
    at(f, fx, fy0 + 0.14, fz);
    if (i >= 5) f.scale.setScalar(0.84);
  });

  // SE-3 鸭嘴兽伴侣（平平 + 安安）
  const platypus = buildPlatypus(oasisRoot);
  at(platypus, 46, ply0 + 0.16, 78);
  const platypus2 = buildPlatypus(oasisRoot);
  platypus2.scale.setScalar(0.86);
  at(platypus2, 44, ply0 + 0.16, 79);

  // SE-4 南极冰洞企鹅家族（6 只：滑梯大人 + 冰洞口伴侣 + 2 只绒毛幼崽 + 2 只岸边与游泳企鹅）
  const penguins = [
    [buildPenguin(oasisRoot, false), 89.2, pgy0 + 2.95, 79.4, 0],
    [buildPenguin(oasisRoot, true), 82.0, pgy0 + 0.22, 82.5, 1.4],
    [buildPenguin(oasisRoot, false), 84.8, pgy0 + 0.22, 76.2, 2.8],
    [buildPenguin(oasisRoot, true), 83.2, pgy0 + 0.22, 83.4, 4.1],
    [buildPenguin(oasisRoot, false), 88.4, pgy0 + 0.24, 77.6, 5.0],
    [buildPenguin(oasisRoot, false), 78.5, pgy0 + 0.16, 80.5, 2.0], // 环游冰湾企鹅
  ];
  penguins.forEach(([pg, px, py, pz]) => at(pg, px, py, pz));

  // NE-1 翠竹熊猫母子（团团 + 宝宝圆圆）
  const panda = buildPanda(oasisRoot, 1.05);
  at(panda, 34, oasisFootY(34, -46), -46);
  panda.rotation.y = 0.25;
  const babyPanda = buildPanda(oasisRoot, 0.64);
  at(babyPanda, 36.2, oasisFootY(36.2, -48.5), -48.5);
  babyPanda.rotation.y = -0.6;

  // NE-2 树冠小熊猫一对（红豆 + 栗子）
  const redPanda = buildRedPanda(oasisRoot);
  at(redPanda, 50.8, rby + 2.48, -46);
  redPanda.rotation.y = 0.12;
  const redPanda2 = buildRedPanda(oasisRoot);
  redPanda2.scale.setScalar(0.84);
  at(redPanda2, 53.2, rby + 2.48, -46);
  redPanda2.rotation.y = -0.35;

  // NE-3 环尾狐猴晒太阳三人组（条条 + 2 只同伴）
  const lemurs = [
    [buildLemur(oasisRoot), 38.0, bby + 0.94, -77.8, 0],
    [buildLemur(oasisRoot), 36.6, bby + 0.68, -76.9, 0.3],
    [buildLemur(oasisRoot), 39.4, bby + 0.68, -76.9, -0.3],
  ];
  lemurs.forEach(([lm, lx, ly, lz, rot]) => { at(lm, lx, ly, lz); lm.rotation.y = rot; });
  const lemur = lemurs[0][0];

  // NE-4 秋枫梅花鹿家族（公鹿苔苔 + 无角母鹿枫枫 + 2 只斑点小鹿）
  const deer = buildDeer(oasisRoot, 1.08, true);
  at(deer, 74, oasisFootY(74, -68), -68);
  deer.ai = createWanderAI(74, -68, [60, 96, -92, -48], 3.5, 6.5);
  const doe = buildDeer(oasisRoot, 0.96, false);
  at(doe, 79, oasisFootY(79, -73), -73);
  doe.ai = createWanderAI(79, -73, [60, 96, -92, -48], 3.2, 6.0);
  const fawn = buildDeer(oasisRoot, 0.66, false);
  at(fawn, 76.4, oasisFootY(76.4, -70), -70);
  fawn.ai = createWanderAI(76.4, -70, [60, 96, -92, -48], 2.0, 4.0);
  const fawn2 = buildDeer(oasisRoot, 0.62, false);
  at(fawn2, 81.2, oasisFootY(81.2, -74.5), -74.5);
  fawn2.ai = createWanderAI(81.2, -74.5, [60, 96, -92, -48], 2.2, 4.2);

  // NE-5 奇异鸟一对 + 猫头鹰咕咕
  const kiwi = buildKiwi(oasisRoot);
  at(kiwi, 80, oasisFootY(80, -24), -24);
  kiwi.ai = createWanderAI(80, -24, [73, 95, -30, -18], 2.8, 5.2);
  const kiwi2 = buildKiwi(oasisRoot);
  kiwi2.scale.setScalar(0.84);
  at(kiwi2, 84, oasisFootY(84, -22), -22);
  kiwi2.ai = createWanderAI(84, -22, [73, 95, -30, -18], 2.5, 5.0);

  const owl = buildOwl(oasisRoot);
  at(owl, 88, oy0 + 4.22, -34);

  parkState = {
    elephant, babyElephant, giraffe, giraffes, zebras, pig, piglets, alpaca, alpacaFriends,
    rabbits, sheep, capy, capyBaby, capys, otter, otter2, ducks, egrets,
    flamingos, platypus, platypus2, penguins, panda, babyPanda, redPanda, redPanda2,
    lemur, lemurs, deer, doe, fawn, fawn2, kiwi, kiwi2, owl, steam, windmillBlades,
    instKoi, koiData, instButterflies, bflyData, instSkyBirds, skyBirdData,
    perimeterGates, cy0, pgy0, ply0, alpacas: [alpaca,...alpacaFriends],
    updatePads: batchHabitatDetails(oasisRoot),
    rabbitHappy: 0, penguinSlide: -99,
  };
}

const _oasisDummy = new T.Object3D();

// ======================== 动物深度互动面板 ========================
const snackProps = { 甜苹果: "apple", 胡萝卜条: "carrot", 柚子: "yuzu", 豆乳面包: "bread" };
function nearestFauna(group) {
  let best = null,
    gap = Infinity;
  for (const entry of group) {
    const o = Array.isArray(entry) ? entry[0] : entry,
      d = distance(o.position);
    if (d < gap) {
      best = o;
      gap = d;
    }
  }
  return best;
}
function interactElephant() {
  const el = parkState.elephant;
  const foods = ["甜苹果", "胡萝卜条", "柚子", "豆乳面包"].filter((k) => (state.item[k] || 0) > 0);
  const feedName = foods[0];
  panel(
    "亚洲象母子 · 踩踩背与小踩（大象榕荫保护区）",
    "灰蓝色的大象踩踩背带着小象「小踩」在专属大象保护区里悠闲扇耳朵，榕树亭旁铺着暖暖草编按摩垫。",
    [
      [
        "请踩踩背松松肩（15 分钟）",
        () => {
          el.massageUntil = elapsed + 4.5;
          el.sprayStart = elapsed;
          if (parkState.babyElephant) parkState.babyElephant.happyUntil = elapsed + 4.5;
          greetAnimal(el, "massage", null, 4.5);
          tickClock(0.25);
          fx("card");
          const first = logFauna("caicaibei");
          if (!state.item["踩踩背纪念章"]) mark("踩踩背纪念章");
          tell(
            first
              ? "踩踩背轻手轻脚帮你松了松肩，还送了你一枚「踩踩背纪念章」！"
              : "踩踩背轻手轻脚帮你松了松肩，浑身轻松多了！",
          );
          exit();
        },
      ],
      [
        feedName ? `喂母子俩吃 ${feedName}（余 ${state.item[feedName]}）` : "摸摸长鼻子",
        () => {
          if (feedName) state.item[feedName]--;
          el.happyUntil = elapsed + 4;
          el.sprayStart = elapsed;
          if (parkState.babyElephant) parkState.babyElephant.happyUntil = elapsed + 4;
          greetAnimal(el, feedName ? "feed_mid" : "pet_low", snackProps[feedName], 3.8);
          if (feedName) parkState.babyElephant.eatUntil = elapsed + 4;
          fx("bell");
          logFauna("caicaibei");
          tell(
            feedName
              ? `踩踩背和小踩卷起长鼻子接过${feedName}，开心地喷出一串晶莹小水花！`
              : "踩踩背用长鼻子轻轻碰了碰你的手心，小踩在旁边甩着小耳朵。",
          );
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
    "牧场小猪一家 · 猪皮（风车红屋小猪院）",
    "粉扑扑的小猪猪皮系着青绿领巾，和小猪仔们一起住在风车红屋旁。它可以在牧场里陪你散步，到了牧场木闸门会自动停下目送哦！",
    [
      [
        feedName ? `喂 ${feedName} · 一起在牧场散步 3 分钟` : "挠挠圆肚皮 · 喊它一起在牧场散步",
        () => {
          if (feedName) state.item[feedName]--;
          pig.happyUntil = elapsed + 3.5;
          pig.followUntil = elapsed + 180;
          if (parkState.piglets) parkState.piglets.forEach((p) => (p.happyUntil = elapsed + 3.5));
          greetAnimal(pig, feedName ? "feed_low" : "pet_low", snackProps[feedName]);
          fx("card");
          const first = logFauna("zhupi");
          tell(
            first ? "结识了小猪「猪皮」！它开心原地转圈，决定陪你逛遍阳光牧场~" : "猪皮哼哼两声，颠颠地跟上你在牧场散步！",
          );
          exit();
        },
      ],
      ...(following
        ? [
            [
              "让猪皮回风车院自己玩",
              () => {
                pig.followUntil = 0;
                greetAnimal(pig, "pet_low");
                tell("猪皮摇摇小尾巴，蹦蹦跳跳回风车红屋找小猪仔玩去啦。");
                exit();
              },
            ],
          ]
        : []),
      ["查看生物手账", faunaBook],
    ],
  );
}

// ======================== 绿洲内交互仲裁（含四座大门闸门 + 牧场闸门 + 全部 20 物种） ========================
function parkOptions() {
  if (!parkState || !state.inPark || state.inRoom || state.layer || aboard) return [];
  const list = [];
  const { elephant, giraffe, pig, deer, kiwi, perimeterGates } = parkState;
  const alpaca = nearestFauna(parkState.alpacas);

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
  // 2. 牧场实体双开木闸门（推开通行，防动物随意乱串）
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
  // 3. 动态漫步动物交互（在大象草垫或风车小猪院附近也贴心响应）
  if (distance(elephant.position) < 6.2 || hypot(state.x + 45.5, state.z - 54.2) < 4.2)
    list.push({ x: elephant.position.x, z: elephant.position.z, name: "跟大象踩踩背玩", fn: interactElephant });
  if (distance(pig.position) < 3.6 || hypot(state.x + 64, state.z + 54.5) < 3.4)
    list.push({ x: pig.position.x, z: pig.position.z, name: "摸摸小猪猪皮", fn: interactPig });
  if (distance(alpaca.position) < 3.6)
    list.push({
      x: alpaca.position.x,
      z: alpaca.position.z,
      name: "给羊驼毛球梳毛",
      fn: () => {
        parkState.alpacas.forEach((a) => {
          a.happyUntil = elapsed + 3.6;
          a.bubbleStart = elapsed;
        });
        greetAnimal(alpaca, "brush", "brush", 3.6);
        fx("bell");
        const first = logFauna("maoqiu");
        tell(
          first
            ? "结识安第斯羊驼群「毛球与伙伴」！它们开心连蹦，吐出一串亮晶晶小泡泡！"
            : "毛球和焦糖羊驼蓬松的卷毛软乎乎的，冲你吐出彩虹小泡泡。",
        );
      },
    });
  const nearZebra = nearestFauna(parkState.zebras);
  if (distance(nearZebra.position) < 4.5 || hypot(state.x + 31, state.z - 69) < 4.5)
    list.push({
      x: nearZebra.position.x,
      z: nearZebra.position.z,
      name: "喂草原斑马群吃嫩草",
      fn: () => {
        for (const z of parkState.zebras) z.eatUntil = z.happyUntil = elapsed + 3.8;
        greetAnimal(nearZebra, "feed_mid", "grass");
        fx("card");
        const first = logFauna("zebras");
        tell(
          first
            ? "结识草原斑马群「斑斑」！三匹斑马甩着黑白马鬃欢快小跑过来。"
            : "斑马们咔嚓咔嚓嚼着青草，甩起长尾巴表示友好。",
        );
      },
    });
  const nearSheep = nearestFauna(parkState.sheep);
  if (distance(nearSheep.position) < 3.8 || hypot(state.x + 36, state.z + 68) < 4.2)
    list.push({
      x: nearSheep.position.x,
      z: nearSheep.position.z,
      name: "摸摸白栅栏里的云朵绵羊",
      fn: () => {
        parkState.sheep.forEach((s) => (s.happyUntil = elapsed + 3.8));
        panel("白栅栏 · 云朵绵羊", "小羊把蓬松的脑袋凑过来，木栏上挂着一把小木梳。", [
          [
            "摸摸软绵绵的额头",
            () => {
              greetAnimal(nearSheep, "pet_low");
              fx("bell");
              logFauna("sheep");
              tell("云朵绵羊眯起眼蹭蹭手心。");
            },
          ],
          [
            "给云朵绵羊梳毛",
            () => {
              greetAnimal(nearSheep, "brush", "brush");
              fx("bell");
              logFauna("sheep");
              tell("小羊随着木梳左右轻晃，羊毛软得像棉花糖！");
            },
          ],
        ]);
      },
    });
  if (distance(deer.position) < 4.4 || distance(parkState.doe.position) < 4.4)
    list.push({
      x: deer.position.x,
      z: deer.position.z,
      name: "喂红枫林梅花鹿家族",
      fn: () => {
        for (const animal of [deer, parkState.doe, parkState.fawn, parkState.fawn2])
          animal.eatUntil = animal.happyUntil = elapsed + 3.8;
        greetAnimal(nearestFauna([deer, parkState.doe]), "feed_mid", "carrot");
        fx("card");
        const first = logFauna("taitai");
        tell(
          first
            ? "结识秋枫林梅花鹿家族「苔苔与小鹿」！一家四口优雅地鞠躬点头。"
            : "大鹿和小鹿们温柔点头致谢，三色红枫沙沙作响。",
        );
      },
    });
  if (distance(kiwi.position) < 3.5 || distance(parkState.kiwi2.position) < 3.5)
    list.push({
      x: kiwi.position.x,
      z: kiwi.position.z,
      name: "喂奇异鸟毛猕猴",
      fn: () => {
        kiwi.happyUntil = parkState.kiwi2.happyUntil = elapsed + 3.6;
        const bird = nearestFauna([kiwi, parkState.kiwi2]);
        panel("奇异鸟 · 毛猕猴", "细长的喙在苔藓间点了点，像在跟你打招呼。", [
          [
            "喂一口苹果",
            () => {
              greetAnimal(bird, "feed_low", "apple");
              logFauna("kiwi");
              fx("bell");
              tell("毛猕猴嗒嗒啄起苹果，吹了声清脆的口哨。");
            },
          ],
          [
            "轻轻摸摸绒毛",
            () => {
              greetAnimal(bird, "pet_low");
              logFauna("kiwi");
              fx("bell");
              tell("毛猕猴歪了歪脑袋。");
            },
          ],
        ]);
      },
    });
  // 4. 定点展区互动（长颈鹿天空栈道、兔丘、水豚温泉、海獭、荷塘鸭、白鹭、火烈鸟、鸭嘴兽、企鹅、熊猫、小熊猫、狐猴、猫头鹰）
  const fixedSpots = [
    [
      -68,
      66.8,
      7.8,
      "喂长颈鹿 · 高高与伙伴",
      () => {
        const onDeck = oasisSkywalkY(state.x, state.z) > 2.0;
        for (const g of parkState.giraffes) g.eatUntil = g.happyUntil = elapsed + 4;
        greetAnimal(giraffe, "feed_high", "leaf", 3.9);
        fx("card");
        const first = logFauna("gaogao");
        tell(
          onDeck
            ? first
              ? "站在 3.2 米天空栈道与长颈鹿「高高」四目平视！三只长颈鹿温柔探过长脖子。"
              : "高高和伙伴从金合欢树间探过长脖子，温柔吃掉嫩树叶！"
            : "走上旁边 3.2 米天空木栈道，就能和长颈鹿高高面对面平视哦！",
        );
      },
    ],
    [
      -46,
      -43.5,
      5.6,
      "喂三叶草兔丘的五只垂耳兔",
      () => {
        const cuddle = (feed) => {
          parkState.rabbitHappy = elapsed + 3.8;
          for (const [r] of parkState.rabbits) r.happyUntil = parkState.rabbitHappy;
          greetAnimal(nearestFauna(parkState.rabbits), feed ? "feed_low" : "pet_low", feed ? "carrot" : null);
          fx("bell");
          logFauna("rabbits");
          tell(feed ? "小兔子啃着胡萝卜，小尾巴一抖一抖。" : "垂耳兔把毛茸茸的小额头贴在你的手上。");
        };
        panel("三叶草兔丘", "五只小兔从圆木门旁蹦了过来。", [
          ["喂垂耳兔胡萝卜", () => cuddle(true)],
          ["摸摸垂耳兔", () => cuddle(false)],
        ]);
      },
    ],
    [
      44,
      41.5,
      6.8,
      "摸摸阶梯温泉水豚一家",
      () => {
        const soak = (feed) => {
          for (const [c] of parkState.capys) c.happyUntil = elapsed + 3.6;
          greetAnimal(nearestFauna(parkState.capys), feed ? "feed_mid" : "pet_low", feed ? "yuzu" : null);
          fx("card");
          logFauna("youdun");
          tell("四只大小水豚眯眼点头，头顶的柚子和橘子纹丝不动。");
        };
        panel("阶梯温泉 · 柚墩墩", "水豚顶着柚子，慢悠悠地抬起头。", [
          ["摸摸水豚", () => soak(false)],
          ["递一颗香柚", () => soak(true)],
        ]);
      },
    ],
    [
      16,
      17,
      5.8,
      "递贝壳给湿地海獭敲敲",
      () => {
        parkState.otter.happyUntil = parkState.otter2.happyUntil = elapsed + 4.2;
        greetAnimal(nearestFauna([parkState.otter, parkState.otter2]), "toss", "shell");
        fx("bell");
        const first = logFauna("qiaoqiao");
        tell(
          first
            ? "结识湿地海獭伴侣「敲敲」！它们翻身仰躺，把贝壳放在肚皮上叮当敲响！"
            : "两只海獭在浮木湾仰泳拍肚皮，敲出清脆节拍。",
        );
      },
    ],
    [
      0,
      0,
      5.6,
      "在湖心亭喂荷塘小鸭与锦鲤 / 看手账",
      () => {
        fx("bell");
        logFauna("ducks");
        panel(
          "白鹭湿地湖心亭",
          "四面都是 60 米宽阔的碧绿湖水、垂柳沙洲与成群锦鲤，微风阵阵，可以静坐看白鹭盘旋或翻看生物手账。",
          [
            [
              "撒一把谷粒喂荷塘小鸭与锦鲤",
              () => {
                for (const duck of parkState.ducks) duck.happyUntil = duck.eatUntil = elapsed + 4;
                greetAnimal(nearestFauna(parkState.ducks), "toss", "grain");
                fx("card");
                tell("六只小鸭嘎嘎游到木栈桥下，水底红白锦鲤也争相涌来翻起银色水花！");
                exit();
              },
            ],
            [
              "观察芦苇沙洲上的湿地白鹭",
              () => {
                parkState.egrets.forEach(([eg]) => (eg.happyUntil = elapsed + 4.2));
                fx("bell");
                greetAnimal(nearestFauna(parkState.egrets), "idle", null, 4.2);
                const first = logFauna("egrets");
                tell(
                  first
                    ? "点亮「湿地白鹭群」手账！雪白鹭鸟在芦苇小洲上优雅展翅，天空也有白鹭盘旋。"
                    : "雪白鹭鸟舒展双翼掠过睡莲湖面，格外清幽治愈。",
                );
                exit();
              },
            ],
            ["打开《柚灯生物手账》", faunaBook],
            ["买动物零食（甜苹果/胡萝卜条）", () => market("绿洲补给亭", 0, 24, ["甜苹果", 4], ["胡萝卜条", 3])],
          ],
        );
      },
    ],
    [
      62,
      44,
      7.8,
      "喂红树滩七只火烈鸟看起舞",
      () => {
        parkState.flamingos.forEach(([f]) => (f.happyUntil = elapsed + 4));
        greetAnimal(nearestFauna(parkState.flamingos), "toss", "shrimp");
        fx("card");
        const first = logFauna("flamingos");
        tell(
          first
            ? "结识七只粉红火烈鸟！它们在红树浅滩同步展开粉色双翼翩翩起舞。"
            : "七只火烈鸟齐刷刷抖开粉色羽毛，像一片绯红的云。",
        );
      },
    ],
    [
      46,
      72.5,
      6.2,
      "在拱桥边找澳洲鸭嘴兽伴侣",
      () => {
        parkState.platypus.happyUntil = parkState.platypus2.happyUntil = elapsed + 4;
        greetAnimal(nearestFauna([parkState.platypus, parkState.platypus2]), "pet_low");
        fx("bell");
        const first = logFauna("pingping");
        tell(
          first
            ? "结识澳洲鸭嘴兽伴侣「平平与安安」！它们在拱桥清溪里翻身仰泳溅起水花。"
            : "两只鸭嘴兽晃着宽扁鸭嘴，在鹅卵石清溪里悠闲追逐。",
        );
      },
    ],
    [
      82,
      74,
      8.2,
      "抛小银鱼给冰洞企鹅家族",
      () => {
        parkState.penguins.forEach(([pg]) => (pg.happyUntil = elapsed + 4.2));
        parkState.penguinSlide = elapsed;
        greetAnimal(nearestFauna(parkState.penguins), "toss", "fish");
        fx("card");
        const first = logFauna("penguins");
        tell(
          first
            ? "结识极地冰洞企鹅家族！摇摇拍着翅膀从长冰滑梯哧溜滑进了深蓝海湾！"
            : "六只企鹅摇摇摆摆接住小银鱼，开心连拍小翅膀。",
        );
      },
    ],
    [
      34,
      -41.5,
      5.8,
      "递鲜竹笋给大熊猫母子",
      () => {
        parkState.panda.happyUntil = parkState.babyPanda.happyUntil = elapsed + 4.2;
        parkState.babyPanda.eatUntil = elapsed + 4;
        greetAnimal(parkState.panda, "feed_mid", "bamboo");
        fx("card");
        const first = logFauna("tuantuan");
        tell(
          first
            ? "结识翠竹海大熊猫母子「团团与圆圆」！母子俩抱着鲜竹笋幸福打滚！"
            : "团团和宝宝圆圆在七十多株高竹间咔嚓啃着竹笋，圆耳朵一抖一抖。",
        );
      },
    ],
    [
      52,
      -41.5,
      5.5,
      "举苹果吸引树冠小熊猫一对",
      () => {
        parkState.redPanda.happyUntil = parkState.redPanda2.happyUntil = elapsed + 4;
        greetAnimal(nearestFauna([parkState.redPanda, parkState.redPanda2]), "feed_high", "apple");
        fx("bell");
        const first = logFauna("hongdou");
        tell(
          first
            ? "结识树冠小熊猫「红豆与栗子」！两只小家伙在木桥上齐刷刷直立讨苹果！"
            : "红豆和栗子甩着蓬松条纹大尾巴，好奇凑近闻苹果香。",
        );
      },
    ],
    [
      38,
      -74.5,
      5.8,
      "陪猴面包树狐猴群晒太阳",
      () => {
        parkState.lemurs.forEach(([lm]) => (lm.happyUntil = elapsed + 5.5));
        greetAnimal(nearestFauna(parkState.lemurs), "sit", null, 5.5);
        tickClock(0.25);
        fx("card");
        const first = logFauna("tiaotiao");
        tell(
          first
            ? "结识环尾狐猴群「条条」！三只狐猴在猴面包树石台上齐齐盘腿张臂晒太阳！"
            : "三只狐猴张臂晒着暖阳，黑白环纹长尾巴悠哉轻摇。",
        );
      },
    ],
    [
      88,
      -31.5,
      5.4,
      "听守望塔猫头鹰咕咕讲趣事",
      () => {
        greetAnimal(parkState.owl, "talk", null, 4.5);
        fx("bell");
        const first = logFauna("gugu");
        tell(
          (first ? "结识守望塔猫头鹰「咕咕」！" : "") +
            "咕咕眨眨金黄圆眼：全园 20 个物种各自住在不同围栏和生态地形里和平共处，晴夜站上 3.2 米长颈鹿天空栈道还能看流星哦！",
        );
      },
    ],
  ];
  for (const [fx, fz, reach, name, fn] of fixedSpots) {
    if (hypot(state.x - fx, state.z - fz) < reach) list.push({ x: fx, z: fz, name, fn });
  }
  return list;
}
// ======================== 每帧动画（仅在绿洲可见时更新，全员零抖动平滑步态 + 零 GC 实例化动画） ========================
function tickPark(dt) {
  if (!parkState || !state.inPark) return;
  const t = elapsed, rain = state.weather === 1, night = state.time >= 21 || state.time < 6;
  const {
    elephant, babyElephant, giraffes, zebras, pig, piglets, alpaca, alpacaFriends,
    rabbits, sheep, capys, otter, otter2, ducks, egrets,
    flamingos, platypus, platypus2, penguins, panda, babyPanda, redPanda, redPanda2,
    lemurs, deer, doe, fawn, fawn2, kiwi, kiwi2, owl, steam, windmillBlades,
    instKoi, koiData, instButterflies, bflyData, instSkyBirds, skyBirdData,
    cy0, pgy0, ply0,
  } = parkState;

  // 0. 牧场实体双开木闸门平滑旋转 + 荷兰风车缓慢旋转
  for (const rg of ranchGates) {
    const targetAng = elapsed < rg.openUntil ? 1.38 : 0;
    rg.angle += (targetAng - rg.angle) * min(1, dt * 6);
    rg.leftLeaf.rotation.y = rg.angle;
    rg.rightLeaf.rotation.y = -rg.angle;
  }
  if (windmillBlades) windmillBlades.rotation.z -= dt * 0.65;

  // 1. 西南 · 大象母子（踩踩背 + 小踩紧随妈妈）
  let elOverride = null;
  if (rain) elOverride = { x: -48.0, z: 54.0, startDist: 1.2, stopDist: 0.6 };
  const elBlend = stepWander(elephant, 1.15, 1.3, dt, elOverride);
  elephant.tick(t, elBlend, rain, night, dt);
  const babyElBlend = stepWander(babyElephant, 1.18, 1.6, dt, {
    x: clamp(elephant.position.x - sin(elephant.rotation.y) * 2.8, -45.5, -34.5),
    z: clamp(elephant.position.z - cos(elephant.rotation.y) * 2.8, 43, 61),
    startDist: 2.9,
    stopDist: 1.75,
  });
  babyElephant.tick(t + 0.6, babyElBlend, rain, night, dt);

  // 2. 西南 · 长颈鹿家族 & 草原斑马群
  giraffes.forEach((g, i) => g.tick(t + i * 1.15));
  for (let i = 0; i < zebras.length; i++) {
    const zb = zebras[i];
    const zBlend = stepWander(zb, 1.2 + (i === 2 ? 0.12 : 0), 1.65, dt);
    zb.tick(t + i * 0.9, zBlend, dt);
  }

  // 3. 西北 · 小猪猪皮一家（硬约束在阳光牧场围栏内，出闸门自动脱离告别！）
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
    pigOverride = { x: -72, z: -69, startDist: 1.5, stopDist: 0.7 };
    pigSleep = hypot(pig.position.x + 72, pig.position.z + 69) < 1.2;
  }
  const pigBlend = stepWander(pig, pigOverride && t < pig.followUntil ? 2.8 : 1.25, 2.2, dt, pigOverride);
  pig.position.x = clamp(pig.position.x, -102, -15.5);
  pig.position.z = clamp(pig.position.z, -102, -15.5);
  pig.tick(t, pigBlend, rain, pigSleep, dt);
  for (let i = 0; i < piglets.length; i++) {
    const pl = piglets[i];
    const plB = stepWander(pl, 1.32, 2.4, dt);
    pl.tick(t + 0.8 + i * 1.1, plB, rain, night, dt);
  }

  // 4. 西北 · 羊驼群 + 五只垂耳兔 + 四只白栅栏云朵绵羊
  const alpBlend = stepWander(alpaca, 1.05, 1.6, dt);
  alpaca.tick(t, alpBlend);
  alpacaFriends.forEach((a, i) => a.tick(t + 1.1 + i * 0.9, stepWander(a, 0.95, 1.5, dt)));
  const rabHappy = t < parkState.rabbitHappy;
  for (let i = 0; i < rabbits.length; i++) {
    const [r, rx, rz, ph] = rabbits[i];
    const hop = abs(sin(t * (rabHappy ? 8 : 2.6) + ph));
    const nx = rx + sin(t * 0.35 + ph) * 1.45, nz = rz + cos(t * 0.3 + ph) * 1.25;
    at(r, nx, oasisFootY(nx, nz) + 0.04 + hop * (rabHappy ? 0.24 : 0.06), nz);
    r.rotation.y = smoothAngleStep(r.rotation.y, atan2(cos(t * 0.35 + ph) * 1.45, -sin(t * 0.3 + ph) * 1.25), 2.5, dt);
    r.tick(t + ph, rabHappy ? .86 : .26);
  }
  for (let i = 0; i < sheep.length; i++) {
    const sh = sheep[i];
    const shB = stepWander(sh, 0.85, 1.5, dt);
    sh.tick(t + i * 0.85, shB, dt);
  }

  // 5. 中央湖与东南 · 水豚一家 + 双海獭 + 六只水鸭 + 四只沙洲白鹭 + 七只火烈鸟 + 双鸭嘴兽 + 六只极地企鹅
  capys.forEach(([c], i) => c.tick(t + i * 0.65));
  for (let i = 0; i < steam.count; i++) {
    const phase = (t * 0.38 + i * 0.16) % 1;
    _oasisDummy.position.set(44 + (i - 3) * 1.4, cy0 + 0.52 + phase * 1.15, 48 + sin(i * 1.4) * 1.5);
    _oasisDummy.scale.setScalar(0.14 + 0.11 * sin(phase * P));
    _oasisDummy.updateMatrix();
    steam.setMatrixAt(i, _oasisDummy.matrix);
  }
  steam.instanceMatrix.needsUpdate = true;
  otter.tick(t);
  otter2.tick(t + 1.1);
  for (let i = 0; i < ducks.length; i++) {
    const ang = t * (0.24 + (i % 3) * 0.05) * (i % 2 ? 1 : -1) + i * 1.05;
    const rx = 14 + (i % 4) * 3.1, rz = 11 + (i % 4) * 2.1;
    at(ducks[i], cos(ang) * rx, -0.22 + 0.015 * sin(t * 3.5 + i), sin(ang) * rz);
    ducks[i].rotation.y = atan2(-sin(ang) * rx * (i % 2 ? 1 : -1), cos(ang) * rz * (i % 2 ? 1 : -1));
    ducks[i].tick(t + i);
  }
  egrets.forEach(([eg, , , , ph]) => eg.tick(t + ph));
  flamingos.forEach(([f, , , ph]) => f.tick(t + ph));
  const plAng = t * 0.42;
  at(platypus, 46 + cos(plAng) * 3.2, ply0 + 0.16, 78 + sin(plAng) * 2.2);
  platypus.rotation.y = atan2(-sin(plAng) * 3.2, cos(plAng) * 2.2);
  const plAng2 = -t * 0.36 + 2.1;
  at(platypus2, 46 + cos(plAng2) * 2.4, ply0 + 0.16, 78 + sin(plAng2) * 1.8);
  platypus2.rotation.y = atan2(sin(plAng2) * 2.4, -cos(plAng2) * 1.8);
  platypus.tick(t);
  platypus2.tick(t + 1.17);
  const slideAge = t - parkState.penguinSlide;
  if (slideAge >= 0 && slideAge < 2.6) {
    const sp = min(1, slideAge / 1.3);
    at(penguins[0][0], mix(89.2, 83.2, sp), mix(pgy0 + 2.95, pgy0 + 0.22, sp), mix(79.4, 80.2, sp));
    penguins[0][0].rotation.y = -1.45;
  } else {
    at(penguins[0][0], 89.2, pgy0 + 2.95, 79.4);
    penguins[0][0].rotation.y = -0.9;
  }
  // 第 6 只企鹅绕极地蓝湾游泳
  const swAng = t * 0.45;
  at(penguins[5][0], 80.5 + cos(swAng) * 3.6, pgy0 + 0.12, 81.5 + sin(swAng) * 3.2);
  penguins[5][0].rotation.y = atan2(-sin(swAng) * 3.6, cos(swAng) * 3.2);
  penguins.forEach(([pg, , , , ph]) => pg.tick(t + ph));

  // 6. 东北 · 熊猫母子 + 双小熊猫 + 狐猴三人组 + 梅花鹿四口之家 + 双奇异鸟 + 猫头鹰
  panda.tick(t);
  babyPanda.tick(t + 1.2);
  redPanda.tick(t);
  redPanda2.tick(t + 0.9);
  lemurs.forEach(([lm], i) => lm.tick(t + i * 0.5));
  const deerBlend = stepWander(deer, 1.05, 1.35, dt);
  deer.tick(t, deerBlend, dt);
  const doeBlend = stepWander(doe, 1.0, 1.35, dt);
  doe.tick(t + 0.7, doeBlend, dt);
  const fawnBlend = stepWander(fawn, 1.12, 1.5, dt, {
    x: deer.position.x - sin(deer.rotation.y) * 2.2,
    z: deer.position.z - cos(deer.rotation.y) * 2.2,
    startDist: 2.6,
    stopDist: 1.45,
  });
  fawn.tick(t + 0.4, fawnBlend, dt);
  const fawn2Blend = stepWander(fawn2, 1.1, 1.5, dt, {
    x: doe.position.x - sin(doe.rotation.y) * 2.1,
    z: doe.position.z - cos(doe.rotation.y) * 2.1,
    startDist: 2.5,
    stopDist: 1.4,
  });
  fawn2.tick(t + 1.2, fawn2Blend, dt);
  kiwi.tick(t, stepWander(kiwi, 0.95, 1.8, dt), dt);
  kiwi2.tick(t + 0.9, stepWander(kiwi2, 0.9, 1.8, dt), dt);
  owl.tick(t, 0, false, !night);
  parkState.updatePads();

  // 7. 活态大生态实例化动画：48 条湖底锦鲤 + 36 只花丛蝴蝶 + 10 只高空盘旋白鹭
  for (let i = 0; i < koiData.length; i++) {
    const k = koiData[i];
    const a = t * k.spd + k.ph;
    const kx = cos(a) * k.r * 1.12, kz = sin(a) * k.r * 0.78;
    const vx = -sin(a) * k.r * 1.12 * k.spd, vz = cos(a) * k.r * 0.78 * k.spd;
    _oasisDummy.position.set(kx, k.y + 0.02 * sin(t * 2.4 + i), kz);
    _oasisDummy.rotation.set(0, atan2(vx, vz) + sin(t * 6.5 + i) * 0.14, 0);
    _oasisDummy.scale.setScalar(k.sc);
    _oasisDummy.updateMatrix();
    instKoi.setMatrixAt(i, _oasisDummy.matrix);
  }
  instKoi.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < bflyData.length; i++) {
    const b = bflyData[i];
    const a = t * b.spd + b.ph;
    const bx = b.ax + cos(a) * b.r, bz = b.az + sin(a * 1.2) * b.r * 0.85;
    const by = oasisTerrain(bx, bz) + 0.85 + 0.35 * sin(t * 2.4 + b.ph);
    const flap = 0.4 + 0.6 * abs(sin(t * 14 + b.ph));
    _oasisDummy.position.set(bx, by, bz);
    _oasisDummy.rotation.set(0.18, atan2(-sin(a), cos(a * 1.2)), sin(t * 5 + b.ph) * 0.25);
    _oasisDummy.scale.set(0.55, 0.55 * flap, 0.55);
    _oasisDummy.updateMatrix();
    instButterflies.setMatrixAt(i, _oasisDummy.matrix);
  }
  instButterflies.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < skyBirdData.length; i++) {
    const sb = skyBirdData[i];
    const a = t * sb.spd + sb.ph;
    const sx = cos(a) * sb.r * 1.15, sz = sin(a) * sb.r * 0.88;
    const flap = 0.45 + 0.55 * sin(t * 4.2 + sb.ph);
    _oasisDummy.position.set(sx, sb.h + sin(t * 0.7 + sb.ph) * 1.1, sz);
    _oasisDummy.rotation.set(0, atan2(-sin(a) * 1.15, cos(a) * 0.88), -0.18);
    _oasisDummy.scale.set(2.4, 1.5 * (0.55 + 0.45 * flap), 2.1);
    _oasisDummy.updateMatrix();
    instSkyBirds.setMatrixAt(i, _oasisDummy.matrix);
  }
  instSkyBirds.instanceMatrix.needsUpdate = true;
}
