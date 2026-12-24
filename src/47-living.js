// 柚灯生活拓展（拾木旧物家具行 · 16 款可摆家具 · 白沙水族馆 · 亲水垂钓栈桥 · 夜间放柚子河灯与河灯节）

const FURN_SHOP_X = -22.5, FURN_SHOP_Z = 56.5;
const AQUA_X = 4.5, AQUA_Z = 56.2;
const BOUTIQUE_X = 24.5, BOUTIQUE_Z = 55.2;
const PIER_FISH_X = 8.5, PIER_FISH_Z = 66.5;
const PIER_LANTERN_X = -0.5, PIER_LANTERN_Z = 66.5;

// ======================== 1. 16 款可购买 & 可自由摆放家居目录 ========================
const CATALOG_FURN = [
  { id: "vinyl", name: "黑胶唱机柜", price: 36, tag: "影音", desc: "胡桃木唱机矮柜配慢转黑胶盘，放在客厅立刻有暖暖老时光感。" },
  { id: "bookshelf", name: "弧顶松木书架", price: 32, tag: "书房", desc: "三层松木小书架，塞满彩色画报、旧小说和书立。" },
  { id: "teaset", name: "矮腿柚木茶桌", price: 28, tag: "会客", desc: "温润矮脚茶几配青瓷壶与两只茶杯，适合请邻居坐一小时。" },
  { id: "catTower", name: "橘猫剑麻猫爬架", price: 34, tag: "萌宠", desc: "双层剑麻立柱加奶油绒软顶窝，柚皮看了都要打呼噜。" },
  { id: "floorLamp", name: "折纸落地暖灯", price: 24, tag: "照明", desc: "细木支架配暖黄折纸灯罩，傍晚点亮整间屋子都柔和下来。" },
  { id: "globe", name: "黄铜旧地球仪", price: 26, tag: "摆件", desc: "木底座配倾斜蔚蓝地球仪，轻轻一拨就能环游世界。" },
  { id: "sofa", name: "焦糖灯芯绒沙发", price: 42, tag: "会客", desc: "软乎乎焦糖色单人扶手椅，还带一只奶油色小抱枕。" },
  { id: "monstera", name: "龟背竹釉面盆栽", price: 22, tag: "绿植", desc: "宽叶热带龟背竹配青白釉面瓷盆，免打理又显生机。" },
  { id: "easel", name: "画室原木画架", price: 30, tag: "手作", desc: "三角松木画架上摆着一幅刚画好的白沙河黄昏风景油画。" },
  { id: "aquabox", name: "桌面迷你生态缸", price: 38, tag: "水族", desc: "透亮小玻璃水箱里游着两尾金红小鱼，自带柔和蓝绿水光。" },
  { id: "clock", name: "复古摇摆落地钟", price: 44, tag: "经典", desc: "深胡桃木高身座钟，黄铜钟摆和奶油表盘沉稳又耐看。" },
  { id: "rugRound", name: "手织柚花圆地毯", price: 18, tag: "织物", desc: "平铺柔软的手织圆毯，不挡走路，让木地板多一层暖意。", flat: true },
  { id: "coffeeBar", name: "手冲咖啡角推车", price: 35, tag: "饮食", desc: "双层带滚轮木餐车，摆着细嘴手冲壶、滤杯和陶瓷马克杯。" },
  { id: "guitarStand", name: "民谣原木吉他架", price: 29, tag: "影音", desc: "一把暖金色木吉他斜靠在原木支架上，随时拨响和弦。" },
  { id: "radio", name: "奶油复古收音机", price: 25, tag: "影音", desc: "圆角奶油色老式收音机小柜，带金属旋钮和细长拉杆天线。" },
  { id: "yuzuLantern", name: "手工柚子纸灯架", price: 20, tag: "照明", desc: "竹框纸灯笼里藏着一只圆圆柚子灯影，柚灯里人气伴手礼。" },
];

function furnInfo(id) {
  return CATALOG_FURN.find((f) => f.id === id);
}

function buildFurnMesh(p, id) {
  if (id === "vinyl") {
    // 复古胡桃木斜腿黑胶唱机柜 + 唱臂 + 音箱格栅
    for (const j of [-1, 1])
      for (const n of [-1, 1])
        rod(p, bark, [0.28 * j, 0, 0.18 * n], [0.23 * j, 0.32, 0.14 * n], 0.052, 0.85, "wood");
    box(p, wood, 0, 0.49, 0, 0.72, 0.36, 0.46, 0.06, "wood");
    box(p, oak, 0, 0.71, 0, 0.66, 0.11, 0.42, 0.035, "wood");
    flat(p, 0xcba672, -0.18, 0.49, 0.232, 0.24, 0.24, 0.015, "felt");
    flat(p, 0x9c6840, 0.16, 0.49, 0.232, 0.26, 0.24, 0.015, "wood");
    cyl(p, ink, -0.06, 0.785, 0, 0.32, 0.024, 1, "glaze", 18);
    cyl(p, red, -0.06, 0.802, 0, 0.095, 0.015);
    taper(p, cream, [[0.23, 0.8, -0.12, 0.014], [0.16, 0.83, -0.03, 0.012], [0.06, 0.82, 0.05, 0.01]], 7, 8, "steel");
  } else if (id === "bookshelf") {
    // 弧顶松木书架（圆拱檐顶 + 暖木隔层 + 错落书册与小盆栽）
    box(p, wood, 0, 0.72, 0, 0.74, 1.38, 0.36, 0.055, "wood");
    sculpt(p, wood, 0, 1.42, 0, 0.76, 0.28, 0.36, "pad", 12, "wood");
    for (let i = 0; i < 3; i++) {
      const y = 0.26 + i * 0.41;
      flat(p, oak, 0, y, 0.05, 0.64, 0.045, 0.3, "wood");
      for (let j = -2; j <= 2; j++) {
        box(
          p,
          [teal, rose, yolk, blue, green][(i + j + 5) % 5],
          j * 0.112,
          y + 0.15,
          0.07,
          0.088,
          0.22 + ((i + j) & 1) * 0.065,
          0.21,
          0.018,
        );
      }
    }
  } else if (id === "teaset") {
    // 弧腿矮柚木茶桌 + 青瓷鼓腹茶壶（曲嘴弧把）+ 两只釉面茶杯
    for (const j of [-1, 1])
      for (const n of [-1, 1])
        taper(p, bark, [[0.3 * j, 0, 0.2 * n, 0.028], [0.27 * j, 0.16, 0.17 * n, 0.034], [0.25 * j, 0.3, 0.16 * n, 0.036]], 8, 6, "wood");
    sculpt(p, oak, 0, 0.33, 0, 0.82, 0.11, 0.56, "pad", 14, "wood");
    sculpt(p, teal, -0.09, 0.45, -0.02, 0.22, 0.18, 0.22, "pear", 12, "glaze");
    sculpt(p, teal, -0.09, 0.55, -0.02, 0.075, 0.06, 0.075, "cheek", 10, "glaze");
    taper(p, teal, [[-0.01, 0.45, -0.02, 0.022], [0.06, 0.51, -0.02, 0.018], [0.09, 0.55, -0.02, 0.012]], 7, 6, "glaze");
    taper(p, bark, [[-0.18, 0.44, -0.02, 0.015], [-0.24, 0.51, -0.02, 0.015], [-0.15, 0.55, -0.02, 0.014]], 7, 8, "wood");
    for (const s of [-1, 1]) sculpt(p, cream, 0.18, 0.43, s * 0.11, 0.11, 0.1, 0.11, "pear", 10, "glaze");
  } else if (id === "catTower") {
    // 奶油绒双层猫爬架（圆拱猫窝洞 + 麻绳立柱 + 蓬松顶窝 + 吊球玩具）
    sculpt(p, oak, 0, 0.06, 0, 0.68, 0.11, 0.62, "pad", 12, "felt");
    sculpt(p, cream, -0.14, 0.28, 0, 0.4, 0.38, 0.38, "pad", 12, "felt");
    cyl(p, ink, -0.14, 0.25, 0.18, 0.2, 0.03, 1, "felt", 12).rotation.x = P / 2;
    cyl(p, 0xcfa774, 0.16, 0.66, -0.04, 0.13, 1.18, 1, "wood", 12);
    sculpt(p, cream, -0.14, 0.84, 0, 0.46, 0.11, 0.42, "pad", 12, "felt");
    sculpt(p, yolk, 0.16, 1.29, -0.04, 0.48, 0.16, 0.48, "pad", 14, "felt");
    ring(p, cream, 0.16, 1.38, -0.04, 0.21, 0.05, true);
    rod(p, bark, [0.32, 1.24, 0.04], [0.35, 1.04, 0.08], 0.012);
    sculpt(p, rose, 0.35, 1.0, 0.08, 0.09, 0.09, 0.09, "cheek", 10, "felt");
  } else if (id === "floorLamp") {
    // 优雅弯颈原木折纸落地暖灯
    sculpt(p, bark, 0, 0.05, 0, 0.42, 0.09, 0.42, "pad", 14, "wood");
    taper(p, wood, [[0, 0.08, 0, 0.032], [-0.04, 0.85, 0, 0.028], [0.02, 1.48, 0, 0.024], [0.16, 1.56, 0, 0.02]], 8, 12, "wood");
    sculpt(p, yolk, 0.18, 1.4, 0, 0.46, 0.38, 0.46, "pear", 14, "felt");
    ball(p, cream, 0.18, 1.34, 0, 0.16);
  } else if (id === "globe") {
    // 车木底座 + 黄铜半弧经纬架 + 釉面蔚蓝地球仪
    sculpt(p, bark, 0, 0.32, 0, 0.32, 0.64, 0.32, "pear", 12, "wood");
    sculpt(p, wood, 0, 0.66, 0, 0.46, 0.08, 0.46, "pad", 12, "wood");
    cyl(p, yolk, 0, 0.78, 0, 0.06, 0.2, 0.75, "steel", 12);
    ring(p, yolk, 0, 1.03, 0, 0.245, 0.024);
    sculpt(p, sea, 0, 1.03, 0, 0.4, 0.4, 0.4, "cheek", 16, "glaze");
    sculpt(p, green, 0.09, 1.09, 0.13, 0.15, 0.11, 0.09, "pad", 10);
    sculpt(p, green, -0.1, 0.97, 0.11, 0.14, 0.1, 0.08, "pad", 10);
  } else if (id === "sofa") {
    // 软乎乎焦糖灯芯绒圆润单人沙发（鼓包扶手 + 簇绒靠背 + 斜靠抱枕）
    for (const j of [-1, 1]) for (const n of [-1, 1]) cyl(p, bark, 0.27 * j, 0.1, 0.23 * n, 0.065, 0.2, 0.78, "wood", 10);
    sculpt(p, 0xcc824c, 0, 0.32, 0.03, 0.78, 0.32, 0.68, "pad", 14, "felt");
    sculpt(p, 0xbc703b, 0, 0.66, -0.24, 0.8, 0.56, 0.26, "cheek", 14, "felt");
    for (const s of [-1, 1]) sculpt(p, 0xc17640, s * 0.36, 0.5, 0.02, 0.2, 0.36, 0.66, "pad", 12, "felt");
    sculpt(p, cream, 0.07, 0.54, -0.05, 0.3, 0.26, 0.14, "pad", 12, "felt").rotation.z = -0.2;
  } else if (id === "monstera") {
    // 釉面鼓肚青白瓷盆 + 弧形茎干 + 6 片舒展龟背竹宽叶
    sculpt(p, teal, 0, 0.23, 0, 0.44, 0.44, 0.44, "pear", 14, "glaze");
    ring(p, cream, 0, 0.42, 0, 0.19, 0.028, true);
    cyl(p, bark, 0, 0.42, 0, 0.32, 0.04);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      const hLeaf = 0.86 + (i % 2) * 0.18;
      taper(p, green, [[0, 0.42, 0, 0.022], [cos(a) * 0.12, hLeaf * 0.76, sin(a) * 0.12, 0.018], [cos(a) * 0.26, hLeaf, sin(a) * 0.26, 0.012]], 6, 8, "canopy");
      const lf = sculpt(p, i % 2 ? green : leaf, cos(a) * 0.3, hLeaf + 0.04, sin(a) * 0.3, 0.28, 0.34, 0.06, "petal", 12, "canopy");
      lf.rotation.set(0.85, -a + P / 2, 0);
    }
  } else if (id === "easel") {
    for (const s of [-1, 1]) rod(p, wood, [s * 0.26, 0.02, 0.18], [0, 1.48, -0.04], 0.044, 0.85, "wood");
    rod(p, wood, [0, 0.02, -0.32], [0, 1.46, -0.04], 0.04, 0.85, "wood");
    box(p, oak, 0, 0.72, 0.14, 0.62, 0.065, 0.11, 0.025, "wood");
    const cv = group(p, 0, 1.04, 0.06);
    cv.rotation.x = -0.18;
    box(cv, cream, 0, 0, 0, 0.56, 0.66, 0.055, 0.02);
    flat(cv, sea, 0, 0.1, 0.03, 0.47, 0.35, 0.01);
    sculpt(cv, yolk, 0.11, 0.17, 0.036, 0.13, 0.13, 0.02, "cheek", 10);
    flat(cv, green, 0, -0.14, 0.03, 0.47, 0.18, 0.01);
  } else if (id === "aquabox") {
    box(p, wood, 0, 0.34, 0, 0.7, 0.66, 0.44, 0.05, "wood");
    box(p, 0x62cad8, 0, 0.86, 0, 0.62, 0.39, 0.35, 0.035, "glass");
    flat(p, 0xe8d5a8, 0, 0.69, 0, 0.54, 0.04, 0.28);
    sculpt(p, red, -0.12, 0.86, 0.03, 0.12, 0.075, 0.055, "petal", 10, "glaze").rotation.z = P / 2;
    sculpt(p, yolk, 0.12, 0.9, -0.02, 0.11, 0.07, 0.05, "petal", 10, "glaze").rotation.z = -P / 2;
    box(p, ink, 0, 1.07, 0, 0.64, 0.055, 0.37, 0.02, "steel");
  } else if (id === "clock") {
    // 弧顶复古摇摆落地钟 + 黄铜钟摆 + 暖奶油表盘
    box(p, bark, 0, 0.88, 0, 0.48, 1.72, 0.36, 0.05, "wood");
    sculpt(p, bark, 0, 1.76, 0, 0.5, 0.28, 0.36, "pad", 12, "wood");
    box(p, wood, 0, 0.9, 0.15, 0.32, 0.86, 0.06, 0.025, "wood");
    cyl(p, yolk, 0, 0.86, 0.17, 0.035, 0.54, 1, "steel", 10);
    sculpt(p, yolk, 0, 0.6, 0.18, 0.15, 0.15, 0.06, "cheek", 12, "glaze");
    cyl(p, cream, 0, 1.48, 0.17, 0.33, 0.05, 1, "glaze", 18).rotation.x = P / 2;
    ring(p, yolk, 0, 1.48, 0.195, 0.165, 0.018);
    flat(p, ink, 0, 1.52, 0.2, 0.02, 0.1, 0.015);
    flat(p, ink, 0.04, 1.48, 0.2, 0.09, 0.02, 0.015);
  } else if (id === "rugRound") {
    cyl(p, 0xead7b0, 0, 0.015, 0, 1.28, 0.026, 1, "felt", 24);
    ring(p, teal, 0, 0.03, 0, 0.49, 0.036, true);
    ring(p, yolk, 0, 0.032, 0, 0.25, 0.036, true);
    sculpt(p, rose, 0, 0.031, 0, 0.18, 0.03, 0.18, "pad", 12, "felt");
  } else if (id === "coffeeBar") {
    // 圆润带滚轮木餐车 + 细嘴手冲壶 + 陶瓷马克杯
    for (const j of [-1, 1]) for (const n of [-1, 1]) {
      cyl(p, wood, 0.28 * j, 0.42, 0.18 * n, 0.045, 0.76, 1, "wood", 10);
      cyl(p, ink, 0.28 * j, 0.06, 0.18 * n, 0.11, 0.045, 1, "steel", 12).rotation.z = P / 2;
    }
    sculpt(p, oak, 0, 0.28, 0, 0.68, 0.07, 0.46, "pad", 12, "wood");
    sculpt(p, oak, 0, 0.74, 0, 0.7, 0.08, 0.48, "pad", 12, "wood");
    sculpt(p, ink, -0.14, 0.89, 0, 0.18, 0.22, 0.18, "pear", 12, "glaze");
    taper(p, ink, [[-0.08, 0.86, 0, 0.015], [-0.01, 0.94, 0, 0.012], [0.03, 0.99, 0, 0.008]], 6, 6, "steel");
    sculpt(p, cream, 0.15, 0.84, 0.06, 0.12, 0.12, 0.12, "pear", 10, "glaze");
    sculpt(p, rose, 0.15, 0.84, -0.09, 0.12, 0.12, 0.12, "pear", 10, "glaze");
  } else if (id === "guitarStand") {
    // 葫芦曲面民谣原木吉他 + 音孔饰环 + 琴头弦钮
    for (const s of [-1, 1]) rod(p, bark, [s * 0.2, 0.02, 0.14], [0, 0.64, -0.12], 0.04, 0.85, "wood");
    const gt = group(p, 0, 0.44, 0.02);
    gt.rotation.x = -0.16;
    sculpt(gt, 0xdc984c, 0, -0.08, 0, 0.38, 0.42, 0.14, "cheek", 14, "wood");
    sculpt(gt, 0xdc984c, 0, 0.15, 0, 0.27, 0.27, 0.13, "cheek", 14, "wood");
    cyl(gt, bark, 0, 0.05, 0.066, 0.1, 0.02, 1, "wood", 14).rotation.x = P / 2;
    ring(gt, cream, 0, 0.05, 0.074, 0.056, 0.009);
    box(gt, bark, 0, 0.56, 0, 0.068, 0.58, 0.045, 0.014, "wood");
    box(gt, bark, 0, 0.88, 0, 0.105, 0.14, 0.042, 0.018, "wood");
  } else if (id === "radio") {
    // 圆润奶油复古收音机小桌 + 织布音网 + 天线
    for (const j of [-1, 1]) for (const n of [-1, 1]) rod(p, wood, [0.24 * j, 0, 0.16 * n], [0.2 * j, 0.44, 0.13 * n], 0.048, 0.85, "wood");
    sculpt(p, oak, 0, 0.46, 0, 0.62, 0.08, 0.4, "pad", 12, "wood");
    sculpt(p, cream, 0, 0.66, 0, 0.48, 0.3, 0.24, "pad", 14, "glaze");
    flat(p, 0xc8a36c, -0.08, 0.66, 0.118, 0.22, 0.18, 0.02, "felt");
    cyl(p, teal, 0.14, 0.66, 0.122, 0.09, 0.035, 1, "glaze", 14).rotation.x = P / 2;
    rod(p, ink, [0.18, 0.79, -0.04], [0.34, 1.18, -0.06], 0.014, 0.7, "steel");
  } else {
    // 手工弧形竹架柚子纸灯笼（弯竹悬臂 + 鼓圆柚子灯身 + 绿叶灯蒂）
    sculpt(p, bark, 0, 0.05, 0, 0.38, 0.09, 0.38, "pad", 14, "wood");
    taper(p, wood, [[0, 0.08, 0, 0.028], [-0.03, 0.68, 0, 0.024], [0.06, 1.08, 0, 0.02], [0.22, 1.12, 0, 0.016]], 8, 12, "wood");
    sculpt(p, yolk, 0.22, 0.9, 0, 0.31, 0.27, 0.31, "cheek", 14, "felt");
    cyl(p, green, 0.22, 1.05, 0, 0.075, 0.055, 0.8, "glaze", 10);
    sculpt(p, leaf, 0.29, 1.07, 0, 0.11, 0.06, 0.07, "petal", 10, "canopy").rotation.z = 0.4;
  }
}

function dailyFurnIds() {
  const n = CATALOG_FURN.length;
  const start = ((state.day - 1) * 5) % n;
  const out = [];
  for (let i = 0; i < 6; i++) out.push(CATALOG_FURN[(start + i * 2) % n].id);
  return out;
}

function buyFurniture(f, express = false) {
  const cost = f.price + (express ? 4 : 0);
  if (state.ownedFurn.includes(f.id)) return tell(`家里仓库已经有「${f.name}」了，回住宅按 I 就能摆放！`);
  if (state.wallet[state.id] < cost) return tell(`余额不足（需要 ${cost} C），去白沙栈桥钓鱼或兼职赚一点吧！`);
  state.wallet[state.id] -= cost;
  state.ownedFurn.push(f.id);
  fx("card");
  save();
  tell(`购入「${f.name}」（-${cost} C）！回 16 号或自家按 I 即可摆进屋里。`, 4.2);
}

function openFurnShop() {
  const closed = state.time < 7 || state.time >= 22;
  const featured = dailyFurnIds().map(furnInfo);
  const ownedCount = (state.ownedFurn || []).length;
  if (closed) {
    return panel(
      "拾木旧物家具行 · 已打烊",
      `营业时间 07:00–22:00。店主把新收来的二手好家具都摆在门口木廊里，天亮后再来挑吧！（已收藏 ${ownedCount} / ${CATALOG_FURN.length} 件）`,
      [["查看已拥有家具清单", () => {
        const list = (state.ownedFurn || []).map((id) => furnInfo(id)?.name).filter(Boolean);
        panel("我的家具仓库", list.length ? "已购入：" + list.join("、") + "。<p>走进 16 号或自家住宅后按 I（或手机端「布置」）即可摆放最多 12 件家具。</p>" : "还没有从家具行添置新家具。", [["返回", openFurnShop]]);
      }]],
    );
  }
  const fishBag = AQUA_META.filter((a) => (state.item[a.name] || 0) > 0);
  const opts = [
    ...featured.map((f) => {
      const has = state.ownedFurn.includes(f.id);
      return [
        `${has ? "✓ 已拥有" : `${f.price} C`} · ${f.name}（${f.tag}）`,
        () => panel(
          `${f.name} · ${f.tag}`,
          `<p>${f.desc}</p><p>今日特选价：<strong>${f.price} C</strong>　·　当前余额：${state.wallet[state.id]} C</p>`,
          [
            ...(has ? [] : [[`买下「${f.name}」（${f.price} C）`, () => { buyFurniture(f, false); openFurnShop(); }]]),
            ["返回今日展区", openFurnShop],
          ],
        ),
      ];
    }),
    ["📖 浏览全部 16 款家具图录（现货调货 +4 C）", () => {
      panel(
        `拾木家具全图录 · 已收藏 ${ownedCount} / ${CATALOG_FURN.length}`,
        "除今日特选外，也可以直接请店主从仓库调货（+4 C 搬运费）。",
        [
          ...CATALOG_FURN.map((f) => {
            const has = state.ownedFurn.includes(f.id);
            const pCost = featured.some((x) => x.id === f.id) ? f.price : f.price + 4;
            return [
              `${has ? "✓" : `${pCost} C`} · ${f.name}（${f.tag}）`,
              () => {
                if (has) return tell(`已经拥有「${f.name}」，回住宅按 I 即可摆放。`);
                buyFurniture(f, !featured.some((x) => x.id === f.id));
                openFurnShop();
              },
            ];
          }),
          ["返回今日展区", openFurnShop],
        ],
      );
    }],
    ...(fishBag.length ? [["🧺 寄卖背包里的鱼获换金币", sellFishMenu]] : []),
  ];
  panel(
    `拾木旧物家具行 · 营业中（07–22 时）`,
    `河畔的阳光旧物与手作家具工坊，每天轮换 6 件现货。<p>已收藏 <strong>${ownedCount} / ${CATALOG_FURN.length}</strong> 件 · 当前余额 <strong>${state.wallet[state.id]} C</strong> · 买完回 16 号或自家按 I 最多可摆 12 件！</p>`,
    opts,
  );
}

// ======================== 2. 白沙河水产图鉴、垂钓栈桥、放河灯与白沙水族馆 ========================
const AQUA_META = [
  { id: "yuzucarp", name: "柚金锦鲤", tank: 0, rarity: "常见", price: 10, col: 0xf09b3a, col2: 0xfff3d4, size: 1.05, when: "全天 · 白沙河", desc: "背上带着柚子般金黄斑纹的胖锦鲤，最喜欢在阳光下绕着木桩转圈。" },
  { id: "silverfish", name: "白沙银鱼", tank: 0, rarity: "常见", price: 8, col: 0xd4eaf0, col2: 0x8cc7d6, size: 0.72, when: "全天 · 白沙河", desc: "成群游动的半透明小银鱼，水波一晃就像一串碎银。" },
  { id: "loach", name: "溪纹泥鳅", tank: 0, rarity: "常见", price: 9, col: 0x8a7554, col2: 0xd9c296, size: 0.86, when: "清晨与雨天", desc: "贴着河底鹅卵石钻来钻去的小泥鳅，两撇小胡须抖得很快。" },
  { id: "shrimp", name: "水晶河虾", tank: 0, rarity: "常见", price: 11, col: 0xf4a896, col2: 0xffe4d6, size: 0.62, when: "全天 · 木栈桥下", desc: "晶莹粉嫩的小河虾，一受惊就弹着尾巴往后蹦。" },
  { id: "clownfish", name: "橙白小丑鱼", tank: 1, rarity: "稀有", price: 18, col: 0xee6c35, col2: 0xffffff, size: 0.78, when: "白天 · 涨潮入海口", desc: "橙白条纹鲜亮活泼，捐进珊瑚缸后总爱贴着玻璃跟游人打招呼。" },
  { id: "blueTang", name: "蔚蓝吊鱼", tank: 1, rarity: "稀有", price: 22, col: 0x2d74c4, col2: 0xf3d44a, size: 0.92, when: "晴朗午后", desc: "宝石蓝身体配明黄色小尾鳍，在珊瑚缸里游过一道亮蓝弧线。" },
  { id: "puffer", name: "圆鼓鼓河豚", tank: 1, rarity: "稀有", price: 24, col: 0xdfc178, col2: 0xfff8e2, size: 0.95, when: "黄昏 · 16–20 时", desc: "平时像个带斑点的小糯米团，开心时会鼓成圆溜溜的小气球。" },
  { id: "seahorse", name: "金穗海马", tank: 2, rarity: "珍稀", price: 30, col: 0xe6b44c, col2: 0xfff0b5, size: 0.85, when: "夜晚或雨天", desc: "直立着微微前倾漂浮的小海马，卷曲尾巴爱勾住水草。" },
  { id: "jelly", name: "月光海月水母", tank: 2, rarity: "珍稀", price: 34, col: 0xa9e4ff, col2: 0xe6f8ff, size: 1.05, when: "夜晚 · 19–05 时", desc: "半透明发光伞盖一收一放，在深蓝水箱里像飘浮的小月亮。" },
  { id: "lanternFish", name: "柚灯灯笼鱼", tank: 2, rarity: "传说", price: 48, col: 0x3b5880, col2: 0xffe36e, size: 1.08, when: "晴夜或柚子河灯节", desc: "额前悬着一盏柚子般金黄的小灯笼，传说追着白沙河灯游进河口。" },
];

function aquaInfo(id) {
  return AQUA_META.find((a) => a.id === id);
}

function isLanternFestival() {
  return state.day % 4 === 0 && (state.time >= 18.5 || state.time < 1);
}

// 构建 3D 活体水生模型（便于 Codex C3 后续升级合批）
function buildFishMesh(parent, sp) {
  const o = group(parent);
  const s = sp.size || 0.85;
  if (sp.id === "jelly") {
    ball(o, sp.col, 0, 0.08 * s, 0, 0.34 * s, 0.24 * s, 0.34 * s);
    ball(o, sp.col2, 0, 0.1 * s, 0, 0.22 * s, 0.14 * s, 0.22 * s);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * P * 2;
      cyl(o, sp.col2, cos(a) * 0.07 * s, -0.14 * s, sin(a) * 0.07 * s, 0.025 * s, 0.3 * s);
    }
    o.userData.jelly = true;
  } else if (sp.id === "seahorse") {
    ball(o, sp.col, 0, 0.08 * s, 0, 0.14 * s, 0.24 * s, 0.14 * s);
    ball(o, sp.col, 0, 0.24 * s, 0.05 * s, 0.12 * s, 0.11 * s, 0.16 * s);
    ball(o, sp.col2, 0, -0.1 * s, -0.04 * s, 0.08 * s, 0.16 * s, 0.08 * s);
    o.userData.seahorse = true;
  } else if (sp.id === "puffer") {
    ball(o, sp.col, 0, 0, 0, 0.28 * s, 0.25 * s, 0.3 * s);
    ball(o, sp.col2, 0, -0.06 * s, 0, 0.23 * s, 0.14 * s, 0.24 * s);
    const tail = group(o, 0, 0, -0.16 * s);
    flat(tail, sp.col2, 0, 0, -0.06 * s, 0.03 * s, 0.12 * s, 0.11 * s);
    o.userData.tail = tail;
  } else {
    ball(o, sp.col, 0, 0, 0, 0.16 * s, 0.2 * s, 0.42 * s);
    ball(o, sp.col2, 0, 0.01 * s, 0.02 * s, 0.17 * s, 0.14 * s, 0.14 * s);
    const tail = group(o, 0, 0, -0.22 * s);
    flat(tail, sp.col2, 0, 0, -0.07 * s, 0.03 * s, 0.18 * s, 0.14 * s);
    o.userData.tail = tail;
    if (sp.id === "lanternFish") {
      rod(o, sp.col, [0, 0.09 * s, 0.14 * s], [0, 0.17 * s, 0.3 * s], 0.015);
      ball(o, yolk, 0, 0.15 * s, 0.32 * s, 0.09 * s);
    }
  }
  return o;
}

const livingState = {
  waterMeshes: [],
  tankFish: [],
  ambientSchool: null,
  ambientFishData: [],
  tankGroup: null,
  donatedKey: "",
  riverLanterns: [],
  festLanterns: [],
  festBanners: null,
  fishTimer: 0,
};
const _fishMat4 = new T.Matrix4(),
  _fishPos = new T.Vector3(),
  _fishQuat = new T.Quaternion(),
  _fishScale = new T.Vector3(),
  _fishEuler = new T.Euler();

function syncAquariumTanks() {
  if (!livingState.tankGroup) return;
  const list = state.aquarium || [];
  const sig = list.join(",");
  if (sig === livingState.donatedKey) return;
  livingState.donatedKey = sig;
  while (livingState.tankGroup.children.length) {
    livingState.tankGroup.remove(livingState.tankGroup.children[0]);
  }
  livingState.tankFish.length = 0;
  // 三个展缸的世界空间中心与游动范围（敞开式河景中庭）：
  // 0: 淡水生态缸（西翼 x=-2.9, z=56.5）
  // 1: 珊瑚浅海缸（北主缸 x=4.5, z=53.1）
  // 2: 深蓝月光水母缸（东翼 x=11.9, z=56.5）
  const bounds = [
    { cx: AQUA_X - 7.4, cy: 1.55, cz: AQUA_Z + 0.3, rx: 0.42, rz: 1.8, ry: 0.42 },
    { cx: AQUA_X, cy: 1.66, cz: AQUA_Z - 3.1, rx: 3.3, rz: 0.45, ry: 0.46 },
    { cx: AQUA_X + 7.4, cy: 1.6, cz: AQUA_Z + 0.3, rx: 0.42, rz: 1.8, ry: 0.44 },
  ];
  list.forEach((id, idx) => {
    const sp = aquaInfo(id);
    if (!sp) return;
    const b = bounds[sp.tank];
    const copies = sp.rarity === "常见" ? 2 : 1;
    for (let c = 0; c < copies; c++) {
      const m = buildFishMesh(livingState.tankGroup, sp);
      livingState.tankFish.push({
        m,
        b,
        ph: idx * 1.9 + c * 3.1,
        spd: 0.42 + (idx % 4) * 0.12 + c * 0.08,
        dir: c % 2 ? 1 : -1,
      });
    }
  });
}

function buildRiverLantern(parent, big = false) {
  const o = group(parent);
  const s = big ? 1.25 : 1;
  cyl(o, oak, 0, 0.02, 0, 0.34 * s, 0.05 * s);
  ball(o, yolk, 0, 0.16 * s, 0, 0.24 * s, 0.21 * s, 0.24 * s);
  ball(o, cream, 0, 0.18 * s, 0, 0.14 * s);
  cyl(o, green, 0, 0.28 * s, 0, 0.06 * s, 0.04 * s);
  return o;
}

function initLiving() {
  // ---------------- 1. 拾木旧物家具行（x=-22.5, z=56.5） ----------------
  const pf = group(cell(FURN_SHOP_X, FURN_SHOP_Z));
  flat(pf, 0xe4cda5, FURN_SHOP_X, 0.06, FURN_SHOP_Z + 1.2, 15.2, 0.04, 11.4, "paving");
  // 主木构展棚（北半部建筑 + 南半部露天阳光展示廊）
  box(pf, cream, FURN_SHOP_X, 1.8, FURN_SHOP_Z - 1.2, 12.6, 3.4, 5.2, 0.12, "plaster");
  gable(pf, FURN_SHOP_X, 3.9, FURN_SHOP_Z - 1.2, 13.4, 6.2, 1.4, cream, rust);
  box(pf, wood, FURN_SHOP_X, 1.55, FURN_SHOP_Z + 1.45, 11.4, 2.3, 0.14, 0.05, "wood");
  box(pf, sea, FURN_SHOP_X - 2.6, 1.75, FURN_SHOP_Z + 1.52, 4.4, 1.85, 0.08, 0.04, "glass");
  box(pf, sea, FURN_SHOP_X + 2.8, 1.75, FURN_SHOP_Z + 1.52, 4.2, 1.85, 0.08, 0.04, "glass");
  sign(pf, "拾木旧物家具行 · 每日轮换", FURN_SHOP_X, 3.18, FURN_SHOP_Z + 1.65, 6.6, 0.68);
  // 户外木廊遮阳棚与四件实景样板家具展示
  for (const sx of [-5.8, -1.8, 1.8, 5.8]) cyl(pf, bark, FURN_SHOP_X + sx, 1.35, FURN_SHOP_Z + 4.3, 0.14, 2.7);
  flat(pf, 0xd8a862, FURN_SHOP_X, 2.74, FURN_SHOP_Z + 3.0, 12.2, 0.1, 3.1, "felt");
  for (const [dx, fid] of [[-4.2, "sofa"], [-1.6, "vinyl"], [1.8, "catTower"], [4.4, "floorLamp"]]) {
    const sample = group(pf, FURN_SHOP_X + dx, 0.08, FURN_SHOP_Z + 2.9);
    buildFurnMesh(sample, fid);
  }
  lamp(pf, FURN_SHOP_X - 4.4, 2.55, FURN_SHOP_Z + 4.1, 0.28);
  lamp(pf, FURN_SHOP_X + 4.4, 2.55, FURN_SHOP_Z + 4.1, 0.28);
  block(FURN_SHOP_X, FURN_SHOP_Z - 1.1, 12.4, 5.1);
  kiln(pf);
  action(FURN_SHOP_X, FURN_SHOP_Z + 4.6, "逛拾木旧物家具行", openFurnShop, 3.2);

  // ---------------- 1.5 白沙亲水休憩角（家具行与水族馆之间的滨水茶座花坛，消除空地单调感！） ----------------
  const pr = group(cell(-10.5, 59.0));
  flat(pr, 0xebd8b8, -10.5, 0.065, 59.2, 8.2, 0.04, 6.2, "paving");
  patio(pr, -12.2, 59.8, true);
  patio(pr, -8.4, 58.6, true);
  garden(pr, -10.5, 55.8, 6.8, 2.2, 18);
  cyl(pr, bark, -14.2, 1.25, 56.2, 0.16, 2.5);
  mesh(pr, tuft, 0x5c9b57, -14.2, 2.9, 56.2, 2.9, 2.5, 2.9, "canopy");
  for (const [ox, oy, oz] of [[-0.7, 2.7, 0.6], [0.6, 3.1, 0.5], [0.1, 2.5, -0.7]])
    ball(pr, yolk, -14.2 + ox, oy, 56.2 + oz, 0.24);
  block(-14.2, 56.2, 0.7, 0.7);
  kiln(pr);

  // ---------------- 2. 白沙水族馆（x=4.5, z=56.2，露天晴空中庭三座活体大水箱，无顶棚遮挡） ----------------
  const pa = group(cell(AQUA_X, AQUA_Z));
  flat(pa, 0xdce6e4, AQUA_X, 0.06, AQUA_Z + 0.8, 18.6, 0.05, 11.4, "paving");
  // 环绕式海岸白蓝花架门廊（中央天空中庭完全敞开，俯视/跟随镜头一览无余！）
  for (const sx of [-8.2, -3.6, 3.6, 8.2]) {
    cyl(pa, teal, AQUA_X + sx, 1.9, AQUA_Z - 4.1, 0.2, 3.7);
    if (abs(sx) > 5) cyl(pa, teal, AQUA_X + sx, 1.9, AQUA_Z + 4.2, 0.2, 3.7);
  }
  // 仅在北侧主展缸与东西展缸正上方架设檐梁，不遮挡中央步行区
  box(pa, 0x266575, AQUA_X, 3.75, AQUA_Z - 3.3, 17.2, 0.26, 2.3, 0.1);
  box(pa, 0x3b96a8, AQUA_X - 7.5, 3.55, AQUA_Z + 0.5, 2.1, 0.22, 8.2, 0.08);
  box(pa, 0x3b96a8, AQUA_X + 7.5, 3.55, AQUA_Z + 0.5, 2.1, 0.22, 8.2, 0.08);
  sign(pa, "白沙水族馆 · 活体生态中庭", AQUA_X, 3.75, AQUA_Z - 2.1, 7.2, 0.72);
  // 北侧主壁与三座巨型发光玻璃水箱
  box(pa, 0x204d5c, AQUA_X, 1.85, AQUA_Z - 4.1, 16.8, 3.5, 0.34, 0.08);
  // 辅助：创建可旋转的完整木牌（边框 + 文字一起朝向）
  const boardSign = (parent, text, x, y, z, w, h, rot = 0) => {
    const g = group(parent, x, y, z, rot);
    sign(g, text, 0, 0, 0, w, h);
    return g;
  };
  const tankWater = (parent, hex, x, y, z, w, h, d) => {
    const m = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      causticWaterMat(hex, 0.3),
    );
    m.position.set(x, y, z);
    parent.add(m);
    // 顶部水波亮边线与玻璃框架
    flat(parent, 0x9ef0f7, x, y + h / 2, z, w, 0.04, d);
    return m;
  };
  // 展缸 0：西翼「淡水生态缸」
  box(pa, 0x275766, AQUA_X - 7.4, 0.48, AQUA_Z + 0.3, 1.45, 0.92, 5.4, 0.06);
  const w0 = tankWater(pa, 0x45cfc7, AQUA_X - 7.4, 1.66, AQUA_Z + 0.3, 1.24, 1.48, 5.0);
  flat(pa, 0xe4d2a4, AQUA_X - 7.4, 0.96, AQUA_Z + 0.3, 1.16, 0.08, 4.8);
  for (let i = -1.8; i <= 1.8; i += 1.2) mesh(pa, tuft, green, AQUA_X - 7.55, 1.24, AQUA_Z + 0.3 + i, 0.42, 0.7, 0.42, "canopy");
  boardSign(pa, "淡水生态缸", AQUA_X - 6.62, 0.56, AQUA_Z + 0.3, 1.7, 0.34, P / 2);
  // 展缸 1：北侧巨型「珊瑚浅海缸」
  box(pa, 0x234c63, AQUA_X, 0.52, AQUA_Z - 3.1, 9.2, 0.96, 1.55, 0.06);
  const w1 = tankWater(pa, 0x2cb9df, AQUA_X, 1.78, AQUA_Z - 3.1, 8.8, 1.62, 1.32);
  flat(pa, 0xf2dfc0, AQUA_X, 1.02, AQUA_Z - 3.1, 8.5, 0.08, 1.2);
  for (const [cx, col] of [[-2.8, rose], [-0.9, yolk], [1.1, red], [2.9, rose]])
    ball(pa, col, AQUA_X + cx, 1.22, AQUA_Z - 3.15, 0.55, 0.42, 0.45);
  boardSign(pa, "珊瑚浅海缸", AQUA_X, 0.58, AQUA_Z - 2.26, 2.2, 0.38, 0);
  // 展缸 2：东翼「深蓝月光水母缸」
  box(pa, 0x1a3552, AQUA_X + 7.4, 0.48, AQUA_Z + 0.3, 1.45, 0.92, 5.4, 0.06);
  const w2 = tankWater(pa, 0x1e6bb3, AQUA_X + 7.4, 1.66, AQUA_Z + 0.3, 1.24, 1.48, 5.0);
  flat(pa, 0x3b5875, AQUA_X + 7.4, 0.96, AQUA_Z + 0.3, 1.16, 0.08, 4.8);
  boardSign(pa, "月光水母缸", AQUA_X + 6.62, 0.56, AQUA_Z + 0.3, 1.7, 0.34, -P / 2);
  livingState.waterMeshes.push(w0, w1, w2);
  // 露天三座展缸 InstancedMesh 合批原生观赏鱼群（36 尾多彩小鱼仅占 1 DrawCall，零 GC 更新）
  const ambBounds = [
    { cx: AQUA_X - 7.4, cy: 1.55, cz: AQUA_Z + 0.3, rx: 0.36, rz: 1.85, ry: 0.38, n: 12, cols: [0x78e8e0, 0xfff2a8, 0xa8f2d8] },
    { cx: AQUA_X, cy: 1.72, cz: AQUA_Z - 3.1, rx: 3.4, rz: 0.38, ry: 0.42, n: 16, cols: [0xff9a52, 0xffe46b, 0x62d9f2, 0xff8ab8] },
    { cx: AQUA_X + 7.4, cy: 1.62, cz: AQUA_Z + 0.3, rx: 0.36, rz: 1.85, ry: 0.38, n: 8, cols: [0x9be6ff, 0xd4b8ff, 0x76c7ff] },
  ];
  const ambTotal = ambBounds.reduce((s, b) => s + b.n, 0);
  const ambInst = new T.InstancedMesh(instFishGeo(), mat("clay"), ambTotal);
  ambInst.instanceMatrix.setUsage(T.DynamicDrawUsage);
  ambInst.frustumCulled = false;
  const tmpC = new T.Color();
  let ambIdx = 0;
  for (const b of ambBounds) {
    for (let i = 0; i < b.n; i++) {
      tmpC.setHex(b.cols[i % b.cols.length]);
      ambInst.setColorAt(ambIdx, tmpC);
      livingState.ambientFishData.push({
        b,
        ph: (i / b.n) * TAU + ambIdx * 0.37,
        spd: 0.48 + (i % 4) * 0.11,
        dir: i % 2 ? 1 : -1,
        sc: 0.65 + (i % 3) * 0.18,
        yOff: ((i % 5) - 2) * 0.14,
      });
      ambIdx++;
    }
  }
  if (ambInst.instanceColor) ambInst.instanceColor.needsUpdate = true;
  outside.add(ambInst);
  livingState.ambientSchool = ambInst;
  // 庭院暖灯与馆长捐赠服务台
  for (const lx of [-4.2, 0, 4.2]) lamp(pa, AQUA_X + lx, 3.42, AQUA_Z - 2.3, 0.28);
  box(pa, wood, AQUA_X - 3.6, 0.55, AQUA_Z + 3.6, 2.1, 1.0, 0.85, 0.05, "wood");
  box(pa, cream, AQUA_X - 3.6, 1.08, AQUA_Z + 3.6, 2.2, 0.1, 0.92, 0.03);
  sign(pa, "水产捐赠台", AQUA_X - 3.6, 0.62, AQUA_Z + 4.08, 1.8, 0.36);
  bench(pa, AQUA_X + 2.8, AQUA_Z + 3.5);
  block(AQUA_X, AQUA_Z - 3.4, 16.6, 2.1);
  block(AQUA_X - 7.4, AQUA_Z + 0.3, 1.6, 5.6);
  block(AQUA_X + 7.4, AQUA_Z + 0.3, 1.6, 5.6);
  block(AQUA_X - 3.6, AQUA_Z + 3.6, 2.1, 0.9);
  block(AQUA_X + 2.8, AQUA_Z + 0.6, 3.6, 3.6);
  // 中央气派潜海玻璃升降通道（一键潜入 140m × 96m 珠海长隆级地下海底世界！）
  const portal = group(pa, AQUA_X + 2.8, 0.08, AQUA_Z + 0.6);
  cyl(portal, 0x164a66, 0, 2.2, 0, 3.6, 4.4);
  const pGlass = new T.Mesh(
    new T.CylinderGeometry(1.9, 1.9, 3.6, 20),
    causticWaterMat(0x52d4f0, 0.38),
  );
  pGlass.position.y = 2.0;
  portal.add(pGlass);
  ring(portal, 0x7ef2ff, 0, 4.35, 0, 1.95, 0.14, true);
  boardSign(pa, "↓ 潜入地下巨型海底世界", AQUA_X + 2.8, 4.7, AQUA_Z + 2.5, 4.8, 0.62, 0);
  kiln(pa);
  action(AQUA_X + 2.8, AQUA_Z + 3.2, "🐋 潜入白沙海底世界（长隆级地下海洋馆）", () => enterAquariumWorld(), 3.6);
  action(AQUA_X - 3.4, AQUA_Z + 4.8, "白沙水族馆 · 捐赠与导览", openAquarium, 2.6);

  // ---------------- 2.5 织云裁缝与自由穿搭工坊（服装店 x=24.5, z=55.2） ----------------
  const pb = group(cell(BOUTIQUE_X, BOUTIQUE_Z));
  flat(pb, 0xf2dfc2, BOUTIQUE_X, 0.06, BOUTIQUE_Z + 1.2, 11.4, 0.04, 10.6, "paving");
  box(pb, 0xfff5e4, BOUTIQUE_X, 1.8, BOUTIQUE_Z - 1.1, 9.6, 3.4, 4.8, 0.12, "plaster");
  gable(pb, BOUTIQUE_X, 3.9, BOUTIQUE_Z - 1.1, 10.4, 5.6, 1.35, 0xfff5e4, rose);
  box(pb, 0xe89ca6, BOUTIQUE_X, 2.75, BOUTIQUE_Z + 2.3, 9.2, 0.14, 2.4, 0.04, "felt");
  for (const sx of [-4.2, 4.2]) cyl(pb, wood, BOUTIQUE_X + sx, 1.38, BOUTIQUE_Z + 3.3, 0.13, 2.7);
  sign(pb, "👗 织云穿搭工坊 · 自由换装", BOUTIQUE_X, 3.22, BOUTIQUE_Z + 1.5, 5.8, 0.66, "#8c3b55", "#fff7e0");
  // 橱窗前三套缤纷穿搭展示架
  for (const [dx, topC, hatC] of [[-2.4, teal, yolk], [0, rose, 0xf2d18c], [2.4, 0x5677b8, rose]]) {
    cyl(pb, wood, BOUTIQUE_X + dx, 0.65, BOUTIQUE_Z + 2.2, 0.12, 1.3);
    box(pb, topC, BOUTIQUE_X + dx, 1.05, BOUTIQUE_Z + 2.2, 0.62, 0.72, 0.34, 0.1, "felt");
    ball(pb, hatC, BOUTIQUE_X + dx, 1.62, BOUTIQUE_Z + 2.2, 0.42, 0.24, 0.42);
  }
  lamp(pb, BOUTIQUE_X - 3.2, 2.55, BOUTIQUE_Z + 3.2, 0.26);
  lamp(pb, BOUTIQUE_X + 3.2, 2.55, BOUTIQUE_Z + 3.2, 0.26);
  block(BOUTIQUE_X, BOUTIQUE_Z - 1.1, 9.5, 4.7);
  kiln(pb);
  action(BOUTIQUE_X, BOUTIQUE_Z + 3.8, "👗 逛织云服装店 · 自由定制造型与穿搭", () => openWardrobe(true), 3.4);

  // 动态活体鱼群层（放在 outside 下，首帧 tickLiving 读取存档后自动同步）
  livingState.tankGroup = group(outside);

  // ---------------- 3. 白沙亲水垂钓栈桥 & 放柚子河灯木台（z=64.5..71.2，完全无遮挡河景） ----------------
  const pp = group(cell(PIER_FISH_X, PIER_FISH_Z));
  flat(pp, 0xc79563, 4.2, 0.14, 66.6, 18.6, 0.16, 4.4, "wood");
  for (const px of [PIER_LANTERN_X, PIER_FISH_X]) {
    flat(pp, 0xb98552, px, 0.12, 69.8, 5.4, 0.16, 3.6, "wood");
    for (const sx of [-2.3, 2.3]) {
      cyl(pp, bark, px + sx, -0.45, 71.2, 0.22, 1.6);
      cyl(pp, bark, px + sx, 0.72, 68.5, 0.1, 1.1);
      cyl(pp, bark, px + sx, 0.72, 71.2, 0.1, 1.1);
      rod(pp, cream, [px + sx, 1.18, 68.5], [px + sx, 1.18, 71.2], 0.05);
    }
    lamp(pp, px + 2.3, 1.48, 71.2, 0.26);
  }
  cyl(pp, oak, PIER_FISH_X + 1.6, 0.42, 68.6, 0.45, 0.56);
  rod(pp, bark, [PIER_FISH_X - 1.5, 0.25, 68.4], [PIER_FISH_X - 1.1, 1.85, 71.5], 0.035);
  bench(pp, PIER_FISH_X + 2.6, 65.2);
  cyl(pp, bark, PIER_FISH_X - 2.1, 0.72, 68.4, 0.09, 1.4);
  boardSign(pp, "白沙垂钓台", PIER_FISH_X - 2.1, 1.45, 68.4, 2.0, 0.42, P);
  for (let i = -1; i <= 1; i++) {
    const lt = buildRiverLantern(pp, false);
    at(lt, PIER_LANTERN_X + i * 0.58, 0.22, 68.5);
  }
  cyl(pp, bark, PIER_LANTERN_X - 2.1, 0.72, 68.4, 0.09, 1.4);
  boardSign(pp, "放柚子河灯", PIER_LANTERN_X - 2.1, 1.45, 68.4, 2.0, 0.42, P);
  kiln(pp);

  action(PIER_FISH_X, PIER_FISH_Z, "白沙栈桥 · 抛竿垂钓", openFishing, 2.9);
  action(PIER_LANTERN_X, PIER_LANTERN_Z, "河畔木台 · 放柚子河灯", openLanterns, 2.9);

  // ---------------- 4. 柚子河灯节预建池（12 盏节庆河灯 + 岸边彩灯，零 GC） ----------------
  const fg = group(outside);
  for (let i = 0; i < 12; i++) {
    const fl = buildRiverLantern(fg, i % 3 === 0);
    fl.visible = false;
    livingState.festLanterns.push({
      m: fl,
      x0: -48 + i * 11,
      z0: 71.6 + (i % 4) * 2.3,
      spd: 0.55 + (i % 3) * 0.16,
      ph: i * 1.3,
    });
  }
  for (let i = 0; i < 10; i++) {
    const ul = buildRiverLantern(fg, true);
    ul.visible = false;
    livingState.riverLanterns.push({ m: ul, active: false, x: 0, z: 72, age: 0 });
  }
  livingState.festBanners = group(outside);
  for (let i = 0; i < 9; i++) {
    const bx = -14 + i * 4.2;
    lamp(livingState.festBanners, bx, 3.2 + 0.18 * sin(i), 64.9, 0.34);
  }
  livingState.festBanners.visible = false;
}

function pickCatchSpecies() {
  const night = state.time >= 19 || state.time < 5;
  const dusk = state.time >= 16 && state.time < 20;
  const rain = state.weather === 1;
  const fest = isLanternFestival();
  const pool = [];
  for (const sp of AQUA_META) {
    let w = sp.rarity === "常见" ? 16 : sp.rarity === "稀有" ? 8 : sp.rarity === "珍稀" ? 4 : 1;
    if (sp.id === "loach" && (rain || state.time < 9)) w += 10;
    if (sp.id === "clownfish" && !night) w += 6;
    if (sp.id === "blueTang" && !night && !rain) w += 7;
    if (sp.id === "puffer" && dusk) w += 12;
    if (sp.id === "seahorse" && (night || rain)) w += 10;
    if (sp.id === "jelly" && night) w += 12;
    if (sp.id === "lanternFish" && (fest || (night && !rain))) w += fest ? 18 : 8;
    for (let i = 0; i < w; i++) pool.push(sp);
  }
  return pick(pool);
}

function recordCatch(sp) {
  state.caught = state.caught || {};
  state.caught[sp.id] = (state.caught[sp.id] || 0) + 1;
}

function donateSpecies(sp, fromBag = false) {
  state.aquarium = state.aquarium || [];
  if (state.aquarium.includes(sp.id)) {
    return tell(`白沙水族馆里已经有「${sp.name}」在展出了！`);
  }
  if (fromBag && (state.item[sp.name] || 0) > 0) state.item[sp.name]--;
  state.aquarium.push(sp.id);
  state.wallet[state.id] += 15;
  syncAquariumTanks();
  fx("card");
  save();
  const n = state.aquarium.length;
  if (n >= AQUA_META.length && !state.item["白沙海洋之星"]) mark("白沙海洋之星");
  tell(`「${sp.name}」已入驻白沙水族馆！（馆长谢礼 +15 C · 当前馆藏 ${n}/${AQUA_META.length}）`, 4.4);
}

function sellFishMenu() {
  const bag = AQUA_META.filter((a) => (state.item[a.name] || 0) > 0);
  if (!bag.length) return panel("鱼获回收", "背包里暂时没有可出售的水产，去白沙栈桥钓几尾吧！", [["返回", openFishing]]);
  const total = bag.reduce((s, a) => s + a.price * state.item[a.name], 0);
  panel(
    "鱼获回收 · 换取金币",
    `当前背包共有 ${bag.length} 种鱼获，全部售出可得 <strong>${total} C</strong>。`,
    [
      [`全部售出（+${total} C）`, () => {
        for (const a of bag) state.item[a.name] = 0;
        state.wallet[state.id] += total;
        fx("card");
        save();
        tell(`鱼获全部售出，收入 +${total} C！买新家具更轻松啦。`);
        exit();
      }],
      ...bag.map((a) => [
        `卖出 1 条${a.name}（+${a.price} C · 余 ${state.item[a.name]}）`,
        () => {
          state.item[a.name]--;
          state.wallet[state.id] += a.price;
          fx("bell");
          save();
          tell(`卖出「${a.name}」+${a.price} C`);
          sellFishMenu();
        },
      ]),
    ],
  );
}

function openFishing() {
  clearTimeout(livingState.fishTimer);
  const bagCount = AQUA_META.reduce((s, a) => s + (state.item[a.name] || 0), 0);
  const caughtSpecies = Object.keys(state.caught || {}).length;
  const fest = isLanternFestival();
  panel(
    "白沙亲水垂钓栈桥",
    `<p>微风拂过白沙河面，栈桥下隐约有鱼影游过。${fest ? "<strong>今晚正是柚子河灯节，传说中的「柚灯灯笼鱼」格外容易上钩！</strong>" : "清晨、黄昏、夜晚与雨天会钓起不同珍稀水产。"}</p>` +
    `<p>已钓图鉴：<strong>${caughtSpecies} / ${AQUA_META.length}</strong> · 水族馆藏：<strong>${(state.aquarium || []).length} / ${AQUA_META.length}</strong>${bagCount ? ` · 背包鱼获：${bagCount} 条` : ""}</p>`,
    [
      ["🎣 抛竿垂钓（轻松等鱼咬钩）", startCast],
      ...(bagCount ? [["💰 卖掉背包鱼获换金币", sellFishMenu]] : []),
      ["🏛 查看白沙水族馆图鉴", aquaBook],
    ],
  );
}

function startCast() {
  clearTimeout(livingState.fishTimer);
  pose("work", 3.5);
  fx("bell");
  const sp = pickCatchSpecies();
  let bitten = false;
  panel(
    "🎣 浮漂在水面轻轻晃动…",
    `<p id="bobberStatus">正在静候鱼儿咬钩，深吸一口白沙河的微风吧…</p>`,
    [
      ["⏳ 静候浮漂下沉…", () => {
        if (!bitten) {
          tell("浮漂还没沉呢，稍微等一两秒再拉竿！");
          return;
        }
        clearTimeout(livingState.fishTimer);
        recordCatch(sp);
        tickClock(0.15);
        fx("card");
        save();
        const alreadyDonated = (state.aquarium || []).includes(sp.id);
        panel(
          `🎉 钓到了【${sp.rarity}】${sp.name}！`,
          `<p>${sp.desc}</p><p>出没规律：${sp.when} · 回收价 <strong>${sp.price} C</strong></p>`,
          [
            ...(alreadyDonated ? [] : [[`🏛 直接捐赠给白沙水族馆（馆长谢礼 +15 C）`, () => { donateSpecies(sp, false); exit(); }]]),
            [`💰 现场售给河畔鱼商（+${sp.price} C）`, () => {
              state.wallet[state.id] += sp.price;
              fx("bell");
              save();
              tell(`卖出了「${sp.name}」，收入 +${sp.price} C！`);
              openFishing();
            }],
            ["🧺 收入随身背包", () => {
              mark(sp.name);
              save();
              tell(`把「${sp.name}」放进了背包，之后可捐赠给水族馆或出售。`);
              openFishing();
            }],
            ["继续抛下一竿", startCast],
          ],
        );
      }],
      ["收竿歇息", () => { clearTimeout(livingState.fishTimer); openFishing(); }],
    ],
  );
  const waitMs = 1200 + Math.floor(rand() * 900);
  livingState.fishTimer = setTimeout(() => {
    if (!paper.open) return;
    bitten = true;
    fx("bell");
    const st = $("bobberStatus");
    if (st) st.innerHTML = "<strong>💧 浮漂咚地一下沉下去啦！快点击「提竿」！</strong>";
    const btn = paper.querySelector('button[data-option="0"]');
    if (btn) {
      btn.textContent = "✨ 浮漂下沉！立刻提竿！";
      btn.classList.add("on");
    }
  }, waitMs);
}

function spawnPlayerLantern() {
  const slot = livingState.riverLanterns.find((x) => !x.active) || livingState.riverLanterns[0];
  slot.active = true;
  slot.x = PIER_LANTERN_X + jitter(1.5);
  slot.z = 71.8 + rand() * 2.2;
  slot.age = 0;
  slot.m.visible = true;
  at(slot.m, slot.x, -0.35, slot.z);
}

function openLanterns() {
  const fest = isLanternFestival();
  const night = state.time >= 18 || state.time < 5;
  const cost = fest ? 0 : 2;
  const wishes = [
    "愿今晚白沙河的风一直这么温柔",
    "愿踩踩背、猪皮和柚皮天天开心",
    "愿早日把 16 号布置成最暖的小家",
    "愿每一班电车与渡船都准时平安",
  ];
  panel(
    fest ? "🏮 柚子河灯节 · 免费放灯！" : "🏮 河畔木台 · 放柚子河灯",
    `<p>${fest ? "<strong>每 4 天一次的「柚子河灯节」正在白沙河畔举行！</strong>整条河面都飘满温暖的柚子灯光，今晚放灯免费！" : night ? "夜色落进白沙河，点一盏手工柚子纸灯放进水里，它会载着心愿顺流东去。" : "白天也可以放一盏祈愿柚子灯；到了 18:00 后或每第 4 天「柚子河灯节」夜晚更梦幻！"}</p>` +
    `<p>累计已放河灯：<strong>${state.lanterns || 0} 盏</strong></p>`,
    [
      ...wishes.map((w) => [
        `${cost ? `${cost} C · ` : "免费 · "}放灯「${w}」`,
        () => {
          if (cost && state.wallet[state.id] < cost) return tell("需要 2 C 购买河灯蜡烛哦！");
          if (cost) state.wallet[state.id] -= cost;
          state.lanterns = (state.lanterns || 0) + 1;
          spawnPlayerLantern();
          pose("wave", 2.2);
          fx("card");
          save();
          tell(`柚子河灯载着「${w}」顺着白沙河缓缓飘向远方…`, 4.4);
          exit();
        },
      ]),
    ],
  );
}

function openAquarium() {
  const don = state.aquarium || [];
  const bagDonatable = AQUA_META.filter((a) => (state.item[a.name] || 0) > 0 && !don.includes(a.id));
  const opts = [
    ["🐋 搭乘潜海通道 · 进入地下巨型白沙海底世界！", () => { exit(); enterAquariumWorld(); }],
    ...bagDonatable.map((sp) => [
      `🎁 捐赠「${sp.name}」进展缸（谢礼 +15 C）`,
      () => { donateSpecies(sp, true); openAquarium(); },
    ]),
    ["📖 查看白沙水族馆全部 10 种馆藏", aquaBook],
    ["🎣 前往门口白沙栈桥垂钓", () => { exit(); pin("白沙垂钓台", PIER_FISH_X, PIER_FISH_Z, true); }],
    ["🐾 切换查看 18 种陆地生物手账", faunaBook],
  ];
  panel(
    `白沙水族馆 · 馆藏 ${don.length} / ${AQUA_META.length}`,
    `<p>三座敞开式河景大水箱分别展出<strong>淡水生态</strong>、<strong>珊瑚浅海</strong>与<strong>深蓝月光水母</strong>。你亲手捐赠的每一种鱼，都会立刻在身后的 3D 水箱里活灵活现地游起来！</p>` +
    (bagDonatable.length ? `<p>✨ 背包里有 <strong>${bagDonatable.length}</strong> 种尚未展出的新物种，快捐进水箱吧！</p>` : "<p>去门前白沙栈桥钓鱼，发现新物种可直接捐赠领 15 C 谢礼。</p>"),
    opts,
  );
}

function aquaBook() {
  const don = state.aquarium || [];
  const caught = state.caught || {};
  const tanks = ["淡水生态缸", "珊瑚浅海缸", "月光水母缸"];
  panel(
    `白沙水族图鉴 · 馆藏 ${don.length} / ${AQUA_META.length}`,
    "★ = 已入驻白沙水族馆实景展出　○ = 已钓起过　☆ = 未发现。去白沙栈桥（白沙河北岸）垂钓即可收集！",
    [
      ...AQUA_META.map((sp) => {
        const inTank = don.includes(sp.id);
        const cnt = caught[sp.id] || 0;
        const icon = inTank ? "★" : cnt ? "○" : "☆";
        return [
          `${icon} ${sp.name}（${sp.rarity} · ${tanks[sp.tank]}）`,
          () => panel(
            `${sp.name} · ${sp.rarity}`,
            `<p><strong>展缸：</strong>${tanks[sp.tank]}　·　<strong>出没：</strong>${sp.when}</p><p>${sp.desc}</p><p>钓起次数：${cnt} · 水族馆状态：${inTank ? "已入驻游动中 ✨" : "尚未捐赠"}</p>`,
            [
              ["带路去白沙垂钓台", () => { exit(); pin("白沙垂钓台", PIER_FISH_X, PIER_FISH_Z, true); }],
              ["返回水族图鉴", aquaBook],
            ],
          ),
        ];
      }),
      ["🐾 切换查看 18 种动物园生物手账", faunaBook],
    ],
  );
}

function tickLiving(dt) {
  syncAquariumTanks();
  const t = elapsed;
  // 1. 水族馆三座展缸活体鱼群 + InstancedMesh 观赏鱼群平滑游动（零 GC）
  if (!state.inRoom && !state.layer && !state.inPark && !state.inAqua) {
    if (livingState.ambientSchool) {
      livingState.ambientSchool.visible = true;
      const list = livingState.ambientFishData;
      for (let i = 0; i < list.length; i++) {
        const f = list[i], b = f.b;
        const a = t * f.spd * f.dir + f.ph;
        const fx = b.cx + cos(a) * b.rx;
        const fz = b.cz + sin(a) * b.rz;
        const fy = b.cy + f.yOff + sin(t * 1.9 + f.ph) * b.ry * 0.45;
        const vx = -sin(a) * b.rx * f.dir, vz = cos(a) * b.rz * f.dir;
        _fishPos.set(fx, fy, fz);
        _fishEuler.set(0, atan2(vx, vz) + 0.14 * sin(t * 8.5 + f.ph), 0);
        _fishQuat.setFromEuler(_fishEuler);
        _fishScale.setScalar(f.sc);
        _fishMat4.compose(_fishPos, _fishQuat, _fishScale);
        livingState.ambientSchool.setMatrixAt(i, _fishMat4);
      }
      livingState.ambientSchool.instanceMatrix.needsUpdate = true;
    }
    for (const f of livingState.tankFish) {
      const { m, b, ph, spd, dir } = f;
      const a = t * spd * dir + ph;
      const x = b.cx + cos(a) * b.rx * 0.86;
      const z = b.cz + sin(a) * b.rz * 0.86;
      const y = b.cy + sin(t * 1.4 + ph) * b.ry * 0.55;
      at(m, x, y, z);
      if (m.userData.jelly) {
        const pulse = 1 + 0.14 * sin(t * 2.8 + ph);
        m.scale.set(pulse, 1 / pulse, pulse);
      } else if (m.userData.seahorse) {
        m.rotation.y = a + P;
        m.rotation.z = 0.08 * sin(t * 3 + ph);
      } else {
        const vx = -sin(a) * b.rx * dir, vz = cos(a) * b.rz * dir;
        m.rotation.y = atan2(vx, vz);
        if (m.userData.tail) m.userData.tail.rotation.y = 0.42 * sin(t * 9 + ph);
      }
    }
  } else if (livingState.ambientSchool) {
    livingState.ambientSchool.visible = false;
  }
  // 2. 柚子河灯节（每 4 天晚 18:30–次日 01:00）与玩家放飞河灯顺流漂浮
  const fest = isLanternFestival();
  if (livingState.festBanners) livingState.festBanners.visible = fest && !state.inRoom && !state.layer;
  for (const fl of livingState.festLanterns) {
    fl.m.visible = fest && !state.inRoom && !state.layer;
    if (!fl.m.visible) continue;
    const x = -65 + ((fl.x0 + 65 + t * fl.spd) % 148);
    at(fl.m, x, -0.34 + 0.035 * sin(t * 2.1 + fl.ph), fl.z0 + 0.35 * sin(t * 0.5 + fl.ph));
    fl.m.rotation.y = t * 0.3 + fl.ph;
  }
  for (const ul of livingState.riverLanterns) {
    if (!ul.active) continue;
    ul.age += dt;
    ul.x += dt * 0.62;
    if (ul.x > 80 || ul.age > 160) {
      ul.active = false;
      ul.m.visible = false;
      continue;
    }
    ul.m.visible = !state.inRoom && !state.layer && !state.inPark && !state.inAqua;
    at(ul.m, ul.x, -0.34 + 0.04 * sin(t * 2.3 + ul.age), ul.z + 0.25 * sin(t * 0.7 + ul.age));
    ul.m.rotation.y = ul.age * 0.4;
  }
}

// ======================== 3. 自由穿搭与「织云服装工坊」系统 ========================
const OUTFIT_HATS = [
  ["none", "不戴帽子（露出发型）"],
  ["yuzu", "🍊 软萌小柚子头套"],
  ["straw", "👒 海边宽檐草帽"],
  ["bunny", "🐰 可爱垂耳兔发箍"],
  ["beret", "🎨 画家贝雷帽"],
  ["cap", "🧢 街角鸭舌帽"],
  ["crown", "👑 迷你星光小皇冠"],
];
const OUTFIT_STYLES = ["经典暖绒开衫", "连帽袋鼠兜卫衣", "海军水手大翻领", "复古撞色背带装", "极简纯棉 T 恤（默认）"];
const OUTFIT_COLORS = [
  [0x317f7c, "青瓷松绿"],
  [0xe2777a, "草莓珊瑚粉"],
  [0xf0a63a, "暖阳柚子黄"],
  [0x3d6899, "深海蔚蓝"],
  [0x6b9c5e, "森林青草绿"],
  [0x8a64a6, "薰衣草紫"],
  [0xd96b43, "焦糖砖橘"],
  [0xfff2dc, "奶油米白"],
  [0x353b45, "酷黑炭灰"],
  [0x6c4a38, "栗子深棕"],
];
const OUTFIT_PRESETS = [
  ["👕 极简日常 T 恤（无帽无包）", { custom: true, hat: "none", bag: false, hatCol: 0xf0a63a, topCol: 0xfff2dc, pantsCol: 0x3d6899, hairCol: 0x542e29, bagCol: 0xd96b43, style: 4 }],
  ["🍊 柚灯星光旅人", { custom: true, hat: "yuzu", bag: true, hatCol: 0xf0a63a, topCol: 0x317f7c, pantsCol: 0x353b45, hairCol: 0x6c4a38, bagCol: 0xd96b43, style: 1 }],
  ["🌊 海底世界水手", { custom: true, hat: "straw", bag: false, hatCol: 0x3d6899, topCol: 0x3d6899, pantsCol: 0xfff2dc, hairCol: 0x353b45, bagCol: 0xf0a63a, style: 2 }],
  ["🐰 草莓奶油兔兔", { custom: true, hat: "bunny", bag: true, hatCol: 0xfff2dc, topCol: 0xe2777a, pantsCol: 0xfff2dc, hairCol: 0x6c4a38, bagCol: 0xf0a63a, style: 3 }],
  ["🌿 湿地森林探险家", { custom: true, hat: "cap", bag: true, hatCol: 0x6b9c5e, topCol: 0xd96b43, pantsCol: 0x6c4a38, hairCol: 0x353b45, bagCol: 0x6b9c5e, style: 0 }],
  ["👑 星空小王子", { custom: true, hat: "crown", bag: false, hatCol: 0xf0a63a, topCol: 0x8a64a6, pantsCol: 0x353b45, hairCol: 0xfff2dc, bagCol: 0x3d6899, style: 1 }],
];

function applyOutfitPatch(patch) {
  state.outfit = {
    custom: true,
    hat: "none",
    bag: false,
    hatCol: 0xf0a63a,
    topCol: 0xfff2dc,
    pantsCol: 0x3d6899,
    hairCol: 0x542e29,
    bagCol: 0xd96b43,
    style: 4,
    ...(state.outfit?.custom ? state.outfit : {}),
    ...patch,
  };
  choose(state.id);
  fx("bell");
  save();
}

function openWardrobe(fromShop = false) {
  const cur = state.outfit?.custom
    ? state.outfit
    : { custom: false, hat: "none", bag: false, style: 4 };
  const hatName = OUTFIT_HATS.find(([k]) => k === cur.hat)?.[1] || "不戴帽子";
  const styleName = OUTFIT_STYLES[cur.style ?? 4];
  const bagText = cur.bag ? "已背双肩包" : "未背背包";
  panel(
    fromShop ? "👗 织云穿搭工坊 · 自由定制造型" : "👗 我的自由穿搭衣橱",
    `<p>所有帽子与背包都可自由穿脱！当前：<strong>${styleName} · ${hatName} · ${bagText}</strong></p>`,
    [
      ["✨ 精选主题套装（一键换装）", () => panel("精选主题套装", "选一套喜欢的主题立刻穿在身上，之后仍可单独脱帽、脱包或改色：", [
        ...OUTFIT_PRESETS.map(([name, cfg]) => [name, () => { applyOutfitPatch(cfg); tell("已换上「" + name + "」！"); openWardrobe(fromShop); }]),
        ["返回穿搭工坊", () => openWardrobe(fromShop)],
      ])],
      [`🎩 帽子 / 头饰：${hatName}`, () => panel("挑选或脱掉帽子", "选择「不戴帽子」即可完全脱掉头饰：", [
        ...OUTFIT_HATS.map(([k, label]) => [(cur.hat === k ? "✓ " : "") + label, () => { applyOutfitPatch({ hat: k }); openWardrobe(fromShop); }]),
        ["返回穿搭工坊", () => openWardrobe(fromShop)],
      ])],
      [`🎒 双肩背包：${cur.bag ? "已背上（点击脱掉）" : "已脱掉（点击背上）"}`, () => {
        const nextBag = !cur.bag;
        applyOutfitPatch({ bag: nextBag });
        tell(nextBag ? "已背上双肩包！" : "已脱掉双肩包，一身轻松~");
        openWardrobe(fromShop);
      }],
      ["👕 切换上衣版型（含极简 T 恤共 5 款）", () => panel("切换上衣版型", "支持极简纯棉 T 恤、开衫、连帽卫衣、水手大翻领与复古背带装：", [
        ...OUTFIT_STYLES.map((label, idx) => [((cur.style ?? 4) === idx ? "✓ " : "") + label, () => { applyOutfitPatch({ style: idx }); openWardrobe(fromShop); }]),
        ["返回穿搭工坊", () => openWardrobe(fromShop)],
      ])],
      ["🎨 自定义上衣 / 裤子 / 发色", () => panel("自由改色", "选择想要调色的部位：", [
        ["上衣颜色", () => colorPickerMenu("上衣颜色", "topCol", fromShop)],
        ["裤子颜色", () => colorPickerMenu("裤子颜色", "pantsCol", fromShop)],
        ["头发颜色", () => colorPickerMenu("头发颜色", "hairCol", fromShop)],
        ["帽子主色", () => colorPickerMenu("帽子主色", "hatCol", fromShop)],
        ["背包颜色", () => colorPickerMenu("背包颜色", "bagCol", fromShop)],
        ["返回穿搭工坊", () => openWardrobe(fromShop)],
      ])],
      ["🎲 随机来一套灵感穿搭", () => {
        applyOutfitPatch({
          custom: true,
          hat: pick(OUTFIT_HATS)[0],
          bag: rand() > 0.45,
          hatCol: pick(OUTFIT_COLORS)[0],
          topCol: pick(OUTFIT_COLORS)[0],
          pantsCol: pick(OUTFIT_COLORS)[0],
          hairCol: pick(OUTFIT_COLORS.slice(6))[0],
          bagCol: pick(OUTFIT_COLORS)[0],
          style: Math.floor(rand() * OUTFIT_STYLES.length),
        });
        tell("🎲 换上了一套全新的随机灵感穿搭！");
        openWardrobe(fromShop);
      }],
      ["🧼 脱掉全部配饰 · 恢复极简初始装（T 恤+长裤+鞋）", () => {
        state.outfit = { custom: false, hat: "none", bag: false, style: 4 };
        state.ribbon = false;
        choose(state.id);
        save();
        tell("已脱掉全部帽包配饰，回到清爽 T 恤 + 长裤 + 鞋子的初始状态！");
        openWardrobe(fromShop);
      }],
    ],
  );
}

function colorPickerMenu(title, field, fromShop) {
  panel(
    `选择${title}`,
    "点击色卡立刻实时试穿：",
    [
      ...OUTFIT_COLORS.map(([hex, label]) => [
        `● ${label}`,
        () => {
          applyOutfitPatch({ [field]: hex });
          tell(`已将${title}换为「${label}」！`);
          openWardrobe(fromShop);
        },
      ]),
      ["返回穿搭工坊", () => openWardrobe(fromShop)],
    ],
  );
}
