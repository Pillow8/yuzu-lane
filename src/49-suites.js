const suites = [null, null, null, null];
let roomFloor = 0;
let lastRoomVisited = -1;

// 按建筑外部真实体量计算合理的室内尺度（彻底告别“30 米高楼进去是个小单间”）
function proportionalSize(b, fallbackW = 8, fallbackD = 7) {
  if (!b) return [fallbackW / 2, fallbackD / 2];
  const rw = clamp(b.w * 0.44, 4.4, 11.6);
  const rd = clamp(b.d * 0.44, 4.4, 8.6);
  return [rw, rd];
}

// 根据建筑体量、类型与楼层数生成合乎逻辑的多层平面清单（住宅楼绝不一进门就在床边！）
function suiteFloors(s) {
  const b = s.building;
  const n = max(1, b?.n || 1);
  const k = b?.k || s.type || "flat";
  const isRes =
    s.type === "flat" ||
    s.type === "salon" ||
    ["flat", "coop", "rent", "tower", "lane", "site", "deck", "loft"].includes(k);

  if (k === "glass" || k === "office" || s.id === "office") {
    const out = [{ key: "atrium", label: "1F · 挑高迎宾大堂", elev: 0, H: 5.2 }];
    if (n >= 2)
      out.push({
        key: "office",
        label: `${max(2, Math.round(n * 0.5))}F · 联合办公与设计工作室`,
        elev: (max(2, Math.round(n * 0.5)) - 1) * 3.23,
        H: 4.1,
      });
    if (n >= 4)
      out.push({
        key: "sky",
        label: `${n}F · 云端全景会客厅`,
        elev: (n - 1) * 3.23,
        H: 4.5,
      });
    return out;
  }
  if (k === "clinic" || s.id === "clinic") {
    const out = [{ key: "clinic", label: "1F · 社区医疗大厅与诊室", elev: 0, H: 4.4 }];
    if (n >= 2)
      out.push({ key: "rehab", label: "2F · 康复阳光阅览廊", elev: 3.23, H: 3.8 });
    return out;
  }
  if (k === "library" || s.id === "library") {
    const out = [{ key: "library", label: "1F · 中心阅览与藏书大厅", elev: 0, H: 4.9 }];
    if (n >= 2)
      out.push({ key: "archive", label: "2F · 珍本藏书与安静自习阁楼", elev: 3.4, H: 4.0 });
    return out;
  }
  if (k === "school") {
    const out = [{ key: "school_hall", label: "1F · 校园迎宾门厅", elev: 0, H: 4.4 }];
    if (n >= 2)
      out.push({ key: "classroom", label: "2F · 阳光教室与黑板讲台", elev: 3.23, H: 3.9 });
    return out;
  }
  if (["mill", "shed", "hall"].includes(k) || s.id === "print" || s.id === "cargo") {
    return [
      { key: "workshop", label: "1F · 挑高砖构大车间", elev: 0, H: 5.2 },
      { key: "mezzanine", label: "2F · 工业夹层画廊与档案台", elev: 3.4, H: 3.8 },
    ];
  }
  if (
    s.type === "shop" ||
    s.type === "cafe" ||
    s.type === "service" ||
    ["shophouse", "shop", "cafe"].includes(k)
  ) {
    const out = [{ key: "shop", label: "1F · 临街商铺大厅", elev: 0, H: 4.2 }];
    if (n >= 2)
      out.push({
        key: s.type === "cafe" || /咖啡|茶|面|食|书|Koffie|Kopi|Pain|Bakery/i.test(s.name) ? "upstairs_lounge" : "apartment",
        label:
          s.type === "cafe" || /咖啡|茶|面|食|书|Koffie|Kopi|Pain|Bakery/i.test(s.name)
            ? "2F · 临窗二楼雅座与书架"
            : "2F · 店主生活起居阁楼",
        elev: 3.23,
        H: 3.7,
      });
    if (n >= 4)
      out.push({ key: "sky", label: `${n}F · 顶层街景露台`, elev: (n - 1) * 3.23, H: 3.9 });
    return out;
  }
  if (k === "villa" || ["US", "JP", "UK", "DE", "FR", "NL", "ES"].includes(b?.id)) {
    const out = [{ key: "villa_living", label: "1F · 门廊玄关与挑高客厅", elev: 0, H: 4.2 }];
    if (n >= 2)
      out.push({ key: "apartment", label: "2F · 独立主卧与观景书房", elev: 3.23, H: 3.7 });
    return out;
  }
  if (isRes && n >= 2) {
    const out = [
      {
        key: k === "deck" ? "void_deck" : "lobby",
        label: k === "deck" ? "1F · 架空层邻里门厅" : "1F · 建筑门厅大堂（信箱/电梯）",
        elev: 0,
        H: 4.3,
      },
      {
        key: "apartment",
        label: `${min(n, max(2, Math.round(n * 0.5)))}F · 住户玄关/客厅/隔断套房`,
        elev: (min(n, max(2, Math.round(n * 0.5))) - 1) * 3.23,
        H: 3.7,
      },
    ];
    if (n >= 4)
      out.push({
        key: "sky",
        label: `${n}F · 顶层观景空中花园`,
        elev: (n - 1) * 3.23,
        H: 4.0,
      });
    return out;
  }
  return [{ key: "apartment", label: "1F · 玄关客厅与居室", elev: 0, H: 3.8 }];
}

function autoBuildingName(b) {
  if (b.title) return b.title;
  const place = A.places.find((p) => p.id === b.id);
  const district = place?.name || "柚灯里";
  const kindMap = {
    shed: "旧港工坊",
    hall: "港湾老厂",
    office: "写字楼",
    glass: "晴光大厦",
    lane: "里弄小楼",
    mill: "红砖织坊",
    loft: "阁楼画坊",
    flat: "社区公寓",
    cafe: "街角茶咖",
    school: "社区学堂",
    library: "街区书馆",
    coop: "邻里小楼",
    tower: "观景塔楼",
    shophouse: "骑楼商铺",
    rent: "暖灯公寓",
    villa: "临水公馆",
    shop: "街坊小铺",
    clinic: "健康驿站",
    deck: "柱廊门厅",
  };
  const suffix = kindMap[b.k] || "小楼";
  return `${district} · ${b.num + 1} 号${suffix}`;
}

function interiors() {
  const used = new Set();
  for (let [i, key] of ["lane", "floral", "guest", "music"].entries()) {
    let b = front.get(key);
    if (b) {
      homes[i][1] = b.dx;
      homes[i][2] = b.dz;
      used.add(b);
    }
  }
  room();
  furnish();
  rooms.forEach(({ o }, i) => {
    let p = group(o);
    surround(i, p, homes[i][3], homes[i][4]);
    kiln(p);
  });
  for (let s of [...doors.slice(1), ...retail.values()]) {
    let b = front.get(s.id),
      k = homes.length;
    if (b) used.add(b);
    const [pw, pd] = proportionalSize(b, s.w, s.d);
    const spec = { ...s, building: b };
    homes.push([s.name, b.dx, b.dz, pw, pd]);
    suites.push(spec);
    rooms.push(null);
    action(b.dx, b.dz, "进入 " + s.name, () => enter(true, k), 2.35);
  }
  // 让城内其余全部建筑都拥有可进入的真实门厅、商铺或工坊（按需懒加载 + LRU 回收，零启动开销）
  for (let b of stock) {
    if (used.has(b) || b.k === "site") continue;
    const k = homes.length;
    const name = autoBuildingName(b);
    const [pw, pd] = proportionalSize(b, 8, 7);
    const place = A.places.find((p) => p.id === b.id);
    const placeIdx = place ? A.places.indexOf(place) : -1;
    const goods = b.streetGoods || null;
    const isShopLike = !!goods || ["shophouse", "shop", "cafe"].includes(b.k);
    const spec = {
      id: b.key || `b_${b.num}`,
      name,
      w: pw * 2,
      d: pd * 2,
      type: isShopLike ? (b.k === "cafe" ? "cafe" : "shop") : b.k,
      accent: b.accent || [sea, red, green, blue, oak][k % 5],
      open: goods ? 6 : undefined,
      end: goods ? 22 : undefined,
      goods: goods ? goods[0][0] : undefined,
      cost: goods ? goods[0][1] : undefined,
      streetGoods: goods,
      placeIdx,
      text: (place ? place.use + "。" : "") + "窗外能望见街坊日常与城市风景。",
      building: b,
      auto: true,
    };
    homes.push([name, b.dx, b.dz, pw, pd]);
    suites.push(spec);
    rooms.push(null);
    const trigX = b.x + (b.d / 2 + 0.08) * sin(b.rot);
    const trigZ = b.z + (b.d / 2 + 0.08) * cos(b.rot);
    action(trigX, trigZ, "进入 " + name, () => enter(true, k), 1.18);
  }
  action(-145, -22.26, "走进 16 号", () => enter(true), 1.91);
}

// 切换楼层（乘电梯或走楼梯，自动重建当前楼层空间并刷新对应高度的真实外景窗）
function switchFloor(nextFloor) {
  const k = state.roomId;
  const s = suites[k];
  if (!s) return;
  const floors = suiteFloors(s);
  const clamped = clamp(nextFloor, 0, floors.length - 1);
  if (clamped === roomFloor) return;
  roomFloor = clamped;
  if (rooms[k]) {
    release(rooms[k].o);
    rooms[k] = null;
  }
  fx("door");
  suite(k);
  showHome();
  const [, , , , d] = homes[k];
  state.x = 0;
  state.z = d - 1.55;
  state.facing = P;
  lastPane = "";
  paneView(true);
  tell(`已抵达 ${floors[roomFloor].label}`, 3.2);
}

// 室内精致楼梯间 + 电梯核心筒（实体可见、贴合墙角不挡中心动线）
function buildVerticalCore(p, w, d, H, hasElevator, c, solid) {
  const sx = -w + 1.45,
    sz = -d + 1.75;
  // 实木踏步、侧梁与扶手楼梯（带实心底梁与踏板，杜绝悬空薄片感）
  const steps = 9;
  const maxY = min(2.35, H * 0.56);
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const ty = 0.22 + t * maxY;
    const tz = sz + 1.55 - t * 2.55;
    box(p, oak, sx, ty, tz, 1.85, 0.16, 0.36, 0.03, "wood");
    // 实木梯下立柱/底板承托
    box(p, color(wood, 0.92), sx, ty * 0.5, tz, 1.72, ty, 0.28, 0.02, "wood");
  }
  rod(p, bark, [sx + 0.88, 0.95, sz + 1.55], [sx + 0.88, maxY + 0.95, sz - 1.0], 0.065);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const ty = 0.55 + t * min(2.1, H * 0.5);
    const tz = sz + 1.55 - t * 2.55;
    cyl(p, bark, sx + 0.88, ty, tz, 0.055, 0.95);
  }
  sign(p, "楼梯间 ↑", sx, maxY + 0.72, sz - 1.12, 1.45, 0.42, "#2a5d52", "#fff6d8");
  solid(sx, sz + 0.25, 2.0, 2.9);

  if (hasElevator) {
    const ex = w - 1.45,
      ez = -d + 0.46;
    box(p, 0x5c6d78, ex, 1.45, ez, 2.15, 2.85, 0.55, 0.06, "steel");
    for (const sgn of [-1, 1]) {
      box(p, 0x9eb3be, ex + sgn * 0.44, 1.24, ez + 0.26, 0.82, 2.38, 0.08, 0.02, "steel");
    }
    flat(p, ink, ex, 1.24, ez + 0.31, 0.05, 2.38, 0.02);
    box(p, ink, ex, 2.68, ez + 0.29, 0.72, 0.26, 0.05, 0.02);
    ball(p, yolk, ex + 0.18, 2.68, ez + 0.33, 0.09);
    sign(p, "电梯厅 🛗", ex, 3.16, ez + 0.31, 1.55, 0.42, "#244759", "#fff4cf");
    solid(ex, ez, 2.25, 0.85);
  }
}

// 通用木格栅玄关隔断 / 空间分区矮墙（让住宅和诊所/办公拥有真正的隐私与动线层次！）
function buildPartition(p, x, z, len, h, alongZ, col, solid) {
  const bw = alongZ ? 0.16 : len,
    bd = alongZ ? len : 0.16;
  box(p, col, x, 0.52, z, bw, 1.04, bd, 0.03, "wood");
  const count = max(3, Math.round(len / 0.32));
  for (let i = 0; i < count; i++) {
    const u = ((i + 0.5) / count - 0.5) * (len - 0.18);
    box(
      p,
      oak,
      alongZ ? x : x + u,
      1.04 + (h - 1.04) * 0.5,
      alongZ ? z + u : z,
      0.08,
      h - 1.04,
      0.08,
      0.015,
      "wood",
    );
  }
  box(p, bark, x, h, z, bw + 0.04, 0.1, bd + 0.04, 0.02, "wood");
  solid(x, z, bw + 0.12, bd + 0.12);
}

// 温馨沙发组 + 茶几 + 地毯
function buildLoungeSet(p, cx, cz, c, solid, rotY = 0) {
  const g = group(p, cx, 0, cz, rotY);
  flat(g, color(c, 0.88), 0, 0.068, 0.2, 3.2, 0.025, 2.4, "felt");
  box(g, c, 0, 0.42, -0.78, 2.5, 0.64, 0.92, 0.16, "felt");
  box(g, color(c, 0.82), 0, 0.82, -1.12, 2.5, 0.72, 0.28, 0.12, "felt");
  for (const sgn of [-1, 1]) {
    box(g, color(c, 0.86), sgn * 1.15, 0.58, -0.78, 0.28, 0.48, 0.88, 0.1, "felt");
    ball(g, cream, sgn * 0.72, 0.78, -0.82, 0.42, 0.36, 0.24, "felt");
  }
  box(g, oak, 0, 0.42, 0.46, 1.55, 0.12, 0.86, 0.04, "wood");
  for (const sx of [-0.62, 0.62])
    for (const sz of [0.16, 0.76]) cyl(g, bark, sx, 0.21, sz, 0.08, 0.42);
  cyl(g, milk, -0.25, 0.58, 0.46, 0.2, 0.2);
  cyl(g, teal, 0.25, 0.6, 0.44, 0.26, 0.24);
  solid(cx, cz - 0.55, rotY ? 1.4 : 2.6, rotY ? 2.6 : 1.5);
  solid(cx, cz + 0.46, 1.6, 0.92);
}

// 4 人餐桌 / 洽谈桌
function buildDiningSet(p, cx, cz, c, solid) {
  box(p, wood, cx, 0.74, cz, 2.0, 0.12, 1.25, 0.05, "wood");
  for (const sx of [-0.82, 0.82])
    for (const sz of [-0.46, 0.46]) cyl(p, bark, cx + sx, 0.37, cz + sz, 0.09, 0.74);
  for (const sx of [-0.52, 0.52]) {
    for (const sz of [-0.88, 0.88]) {
      box(p, c, cx + sx, 0.46, cz + sz, 0.48, 0.1, 0.48, 0.03, "wood");
      box(p, c, cx + sx, 0.76, cz + sz + Math.sign(sz) * 0.21, 0.48, 0.56, 0.09, 0.03, "wood");
    }
  }
  cyl(p, milk, cx - 0.32, 0.9, cz, 0.18, 0.2);
  ball(p, yolk, cx + 0.28, 0.9, cz, 0.24, 0.18, 0.24);
  solid(cx, cz, 2.2, 2.2);
}

// 室内建筑吊灯阵（让 20m 大厅也有温暖通透的光感层次）
function buildCeilingLamps(p, w, d, H) {
  const xs = w > 7.5 ? [-w * 0.42, 0, w * 0.42] : w > 4.8 ? [-w * 0.35, w * 0.35] : [0];
  const zs = d > 6.2 ? [-d * 0.32, d * 0.26] : [-0.4];
  for (const lx of xs)
    for (const lz of zs) {
      cyl(p, bark, lx, H - 0.34, lz, 0.05, 0.68);
      cyl(p, cream, lx, H - 0.68, lz, 0.62, 0.26, 0.36, "felt");
      lamp(p, lx, H - 0.84, lz, 0.32);
    }
}

function suite(k) {
  let s = suites[k],
    [title, , , w, d] = homes[k],
    b = s.building,
    floors = suiteFloors(s),
    fl = floors[clamp(roomFloor, 0, floors.length - 1)] || floors[0],
    H = fl.H || 3.8,
    o = group(inside),
    p = group(o),
    blocks = [],
    walls = [],
    c = s.accent || [sea, red, green, blue, oak][k % 5];

  function solid(x, z, a, bb) {
    blocks.push([x - a / 2, z - bb / 2, x + a / 2, z + bb / 2]);
  }

  // 1. 按建筑风格与楼层性质铺设地板材质（大理石大厅 / 红砖工业地坪 / 暖木人字地板 / 榻榻米）
  const isStoneFloor = ["atrium", "lobby", "void_deck", "clinic", "workshop", "school_hall", "shop"].includes(fl.key);
  const floorCol =
    fl.key === "atrium" || fl.key === "clinic"
      ? 0xf2ebe0
      : fl.key === "workshop"
        ? 0xb5a898
        : fl.key === "lobby" || fl.key === "void_deck"
          ? 0xe4d4b7
          : s.tatami && fl.key === "apartment"
            ? 0xd1bd78
            : isStoneFloor
              ? linen
              : oak;
  box(p, wood, 0, -0.14, 0, w * 2 + 0.45, 0.34, d * 2 + 0.45, 0.12);
  const strips = max(14, Math.round(d * 2.4));
  for (let j = 0; j < strips; j++)
    flat(
      p,
      color(floorCol, j % 2 ? 0.97 : 1.0),
      0,
      0.046,
      ((j + 0.5) * (d * 2)) / strips - d,
      w * 2,
      0.043,
      (d * 2) / strips - 0.015,
      isStoneFloor ? "paving" : "wood",
    );

  // 2. 四面合乎比例的建筑围墙 + 全景外景大窗（北墙主窗接入实时 3D 城市/河景 paneView！）
  const wallStyle = fl.key === "workshop" ? "brick" : "plaster";
  const wallTint =
    fl.key === "workshop"
      ? 0xc68b6b
      : fl.key === "atrium" || fl.key === "sky" || fl.key === "office"
        ? 0xf6f0e4
        : fl.key === "clinic" || fl.key === "rehab"
          ? 0xedf6f1
          : cream;
  const winH = min(H - 1.15, fl.key === "sky" || fl.key === "atrium" ? 3.1 : 2.15);
  const winY = fl.key === "sky" || fl.key === "atrium" ? 1.92 : 1.98;
  for (let i = 0; i < 4; i++) {
    let a = (i * P) / 2,
      t = i % 2 ? w : d,
      u = i % 2 ? d : w,
      q = group(o, -sin(a) * (t + 0.09), 0, -cos(a) * (t + 0.09), a);
    walls.push({ o: q, x: -sin(a), z: -cos(a) });
    box(
      q,
      i === 0 ? color(fl.key === "sky" ? 0xeef5f7 : c, fl.key === "sky" ? 1 : 0.92) : wallTint,
      0,
      H * 0.5,
      0,
      2 * u + 0.28,
      H,
      0.19,
      0.075,
      wallStyle,
    );
    for (let y of [0.21, H - 0.16]) flat(q, wood, 0, y, 0.13, u * 2, 0.18, 0.16, "wood");
    if (i === 2) {
      entry(q, 0, 0.14, c, fl.elev > 0 ? "楼" : "出");
    } else if (i === 0) {
      // 北侧外景主窗（宽幅通透，paneView 会在此精准叠加与建筑朝向和楼层高度同步的实时 3D 城景！）
      const panW = clamp(u * 1.45, 2.8, min(u * 1.72, 13.5));
      windowSet(q, 0, winY, 0.22, panW, winH, c, 2);
      q.userData.winW = panW;
      q.userData.winH = winH;
      q.userData.winY = winY;
    } else if (i === 1) {
      windowSet(q, 0, winY, 0.22, min(u * 1.15, 7.6), winH * 0.92, c, 2);
    } else {
      // 西侧装饰墙标与画廊
      if (k > 12) sign(q, `${title} · ${fl.label}`, 0, min(H - 0.9, 2.75), 0.27, min(u * 1.35, 6.2), 0.72);
    }
    kiln(q);
  }

  function shelf(x, z, books) {
    box(p, bark, x, 1.21, z, 1.71, 2.34, 0.58, 0.063, "wood");
    solid(x, z, 1.75, 0.7);
    for (let i = 0; i < 4; i++) {
      let y = 0.29 + i * 0.55;
      flat(p, oak, x, y, z + 0.15, 1.72, 0.084, 0.57, "wood");
      for (let j = -3; j <= 3; j++) {
        let m = pick([rose, cream, teal, mint, yolk]);
        if (books)
          flat(p, m, x + j * 0.219, y + 0.19, z + 0.23, 0.184, 0.3 + rand() * 0.16, 0.36);
        else cyl(p, m, x + j * 0.22, y + 0.23, z + 0.23, 0.187, 0.39, 0.74);
      }
    }
  }

  const hasStairs = floors.length > 1;
  const hasElevator = (b?.n || 1) >= 4 && hasStairs;

  // 3. 按楼层逻辑与建筑代表性搭建高精细分区场景！
  if (fl.key === "lobby" || fl.key === "void_deck") {
    // 住宅一楼公共门厅大堂 / 组屋架空层（彻底杜绝“推门直撞床边”！）
    buildVerticalCore(p, w, d, H, hasElevator, c, solid);
    // 迎宾地垫与礼宾/物业服务台
    flat(p, c, 0, 0.065, d - 1.15, 2.4, 0.02, 1.25, "felt");
    box(p, wood, 0, 0.58, -d + 1.95, min(w * 0.9, 4.2), 1.1, 0.95, 0.08, "wood");
    box(p, cream, 0, 1.16, -d + 1.95, min(w * 0.9 + 0.14, 4.35), 0.12, 1.02, 0.04);
    sign(p, `${title} · 门厅`, 0, 0.76, -d + 2.48, min(w * 0.75, 3.2), 0.48);
    solid(0, -d + 1.95, min(w * 0.9, 4.2), 1.05);
    // 邻里信箱墙与社区公告栏
    const mx = w - 0.75;
    box(p, bark, mx, 1.38, 0.4, 0.45, 2.0, 2.6, 0.05, "wood");
    for (let r = 0; r < 3; r++)
      for (let col = 0; col < 3; col++)
        box(p, col % 2 ? oak : cream, mx - 0.22, 0.88 + r * 0.48, -0.45 + col * 0.78, 0.1, 0.36, 0.62, 0.02);
    solid(mx, 0.4, 0.6, 2.7);
    // 门厅等候沙发与茶几 + 绿植
    if (w >= 5.5) buildLoungeSet(p, 0, 0.95, c, solid);
    else buildLoungeSet(p, 0.8, 0.85, c, solid);
    for (const sx of [-w + 0.85, w - 0.85]) planter(p, sx, 0.09, d - 1.0, 1.05);
    if (fl.key === "void_deck") {
      // 组屋架空层邻里下棋石桌与遮阴柱
      for (const px of [-w * 0.45, w * 0.45]) {
        cyl(p, cream, px, H * 0.5, -0.4, 0.62, H);
        solid(px, -0.4, 0.7, 0.7);
      }
      buildDiningSet(p, -w * 0.48, 2.1, teal, solid);
    }
    staff(o, s, k, 0, -d + 1.05);
    solid(0, -d + 1.05, 0.55, 0.55);
  } else if (fl.key === "atrium") {
    // 摩天写字楼 1F 挑高迎宾中庭（5.2m 层高 + 弧形前台 + 闸机 + 中庭树池 + 咖啡吧 + 双梯厅）
    buildVerticalCore(p, w, d, H, true, c, solid);
    // 大型石材弧形迎宾前台
    box(p, 0x3b5868, 0, 0.6, -d + 2.4, min(w * 0.95, 5.6), 1.15, 1.05, 0.14, "wood");
    box(p, cream, 0, 1.2, -d + 2.4, min(w * 0.95 + 0.2, 5.8), 0.14, 1.16, 0.06);
    sign(p, `${title} · 迎宾大堂`, 0, 0.78, -d + 2.98, min(w * 0.8, 4.2), 0.52);
    solid(0, -d + 2.4, min(w * 0.95, 5.6), 1.15);
    // 门禁闸机翼门（保留宽阔中庭通道）
    for (const gx of [-2.4, -1.0, 1.0, 2.4]) {
      box(p, 0x738794, gx, 0.55, 1.8, 0.26, 1.02, 1.15, 0.04, "steel");
      solid(gx, 1.8, 0.3, 1.15);
    }
    // 中庭生态景观大树池 + 会客沙发 + 落地楼层导览牌 + 咖啡外带吧
    cyl(p, cream, -w * 0.45, 0.36, 0.2, 2.8, 0.62);
    cyl(p, bark, -w * 0.45, 1.85, 0.2, 0.32, 2.6);
    mesh(p, tuft, green, -w * 0.45, 3.25, 0.2, 2.9, 2.2, 2.9, "canopy");
    solid(-w * 0.45, 0.2, 2.8, 2.8);
    buildLoungeSet(p, w * 0.42, 0.8, c, solid, -0.35);
    // 落地楼层导览索引牌（电梯厅前侧）
    if (w > 6.5) {
      box(p, bark, w - 3.3, 0.95, -d + 2.2, 1.05, 1.75, 0.18, 0.04, "wood");
      sign(p, "1F 大堂 · 8F 办公 · 顶层云廊", w - 3.3, 1.38, -d + 2.32, 0.96, 0.62, "#213f4d", "#fff6da");
      solid(w - 3.3, -d + 2.2, 1.1, 0.35);
      // 东前侧大堂咖啡外带吧 + 两侧高盆栽，填实大空间层次
      box(p, oak, w - 2.3, 0.54, d - 2.8, 2.6, 1.05, 0.92, 0.06, "wood");
      cyl(p, ink, w - 2.8, 1.32, d - 2.8, 0.42, 0.48);
      for (let m = 0; m < 3; m++) cyl(p, milk, w - 1.8 + m * 0.28, 1.18, d - 2.8, 0.14, 0.2);
      sign(p, "大堂咖啡", w - 2.3, 0.62, d - 2.31, 1.6, 0.34);
      solid(w - 2.3, d - 2.8, 2.7, 1.0);
      planter(p, -w + 1.1, 0.09, d - 1.6, 1.05);
      planter(p, w - 0.95, 0.09, -0.6, 0.95);
    }
    staff(o, s, k, 0, -d + 1.45);
    solid(0, -d + 1.45, 0.55, 0.55);
  } else if (fl.key === "office") {
    // 中层联合办公与设计工作室（长条协作桌 + 双屏显示器 + 玻璃会议隔间 + 咖啡茶水台）
    buildVerticalCore(p, w, d, H, hasElevator, c, solid);
    for (const rowZ of [-1.2, 1.9]) {
      box(p, oak, 0, 0.74, rowZ, min(w * 1.1, 7.2), 0.12, 1.45, 0.05, "wood");
      for (const lx of [-2.6, 0, 2.6]) {
        if (abs(lx) > w * 0.55) continue;
        cyl(p, ink, lx, 0.37, rowZ, 0.1, 0.74);
        box(p, ink, lx, 1.15, rowZ - 0.15, 0.86, 0.56, 0.1, 0.03);
        flat(p, sea, lx, 1.16, rowZ - 0.09, 0.76, 0.44, 0.02);
        box(p, c, lx, 0.46, rowZ + 0.98, 0.52, 0.56, 0.52, 0.08, "felt");
      }
      solid(0, rowZ, min(w * 1.1, 7.2), 1.65);
    }
    // 东侧玻璃茶水吧与书架
    box(p, wood, w - 1.1, 0.58, 0.5, 1.1, 1.1, 3.2, 0.06, "wood");
    cyl(p, ink, w - 1.1, 1.38, -0.2, 0.45, 0.5);
    for (let m = 0; m < 3; m++) cyl(p, milk, w - 1.1, 1.24, 0.7 + m * 0.36, 0.18, 0.22);
    solid(w - 1.1, 0.5, 1.2, 3.3);
    staff(o, s, k, -1.2, -2.2);
    solid(-1.2, -2.2, 0.55, 0.55);
  } else if (fl.key === "sky") {
    // 顶层云端观景廊 / 空中花园（全景窗直望高空真实城景 + 观景望远镜 + 休闲卡座 + 绿植花箱）
    buildVerticalCore(p, w, d, H, hasElevator, c, solid);
    buildLoungeSet(p, -w * 0.28, 0.8, c, solid, 0.25);
    buildDiningSet(p, w * 0.32, 0.9, teal, solid);
    // 窗边落地黄铜观景望远镜 + 景致吧台
    box(p, oak, 0, 0.96, -d + 0.85, min(w * 1.1, 6.4), 0.12, 0.76, 0.04, "wood");
    for (const bx of [-2.2, 0, 2.2]) {
      if (abs(bx) > w * 0.5) continue;
      cyl(p, bark, bx, 0.48, -d + 0.85, 0.09, 0.96);
      cyl(p, c, bx, 0.64, -d + 1.48, 0.42, 0.64);
    }
    // 望远镜
    cyl(p, bark, 0, 0.65, -d + 1.9, 0.1, 1.3);
    const scope = cyl(p, yolk, 0, 1.38, -d + 1.82, 0.16, 0.92, 0.72);
    scope.rotation.x = P / 2 - 0.18;
    solid(0, -d + 0.9, min(w * 1.1, 6.4), 1.0);
    for (const px of [-w + 0.9, w - 0.9]) planter(p, px, 0.09, 0.2, 1.05);
  } else if (fl.key === "clinic") {
    // 社区医疗大厅与分区诊室（分诊台 + 候诊长椅 + 透明药房 + 2 间木格栅隔断诊室！）
    buildVerticalCore(p, w, d, H, false, c, solid);
    // 前台分诊与发药柜台
    box(p, mint, -1.2, 0.58, -d + 2.1, min(w * 0.75, 5.2), 1.12, 1.0, 0.08, "wood");
    box(p, milk, -1.2, 1.18, -d + 2.1, min(w * 0.75 + 0.14, 5.35), 0.12, 1.08, 0.04);
    sign(p, `${title} · 分诊与药房`, -1.2, 0.76, -d + 2.66, 3.6, 0.48);
    solid(-1.2, -d + 2.1, min(w * 0.75, 5.2), 1.1);
    // 候诊长椅区（左前区）
    for (const wz of [0.8, 2.4]) {
      box(p, sea, -w * 0.42, 0.46, wz, 3.4, 0.14, 0.68, 0.04, "felt");
      box(p, sea, -w * 0.42, 0.82, wz - 0.3, 3.4, 0.62, 0.12, 0.04, "felt");
      solid(-w * 0.42, wz, 3.5, 0.8);
    }
    // 东侧隔断诊疗间（隔断墙 + 诊疗床 + 医生桌 + 视力表）
    buildPartition(p, w * 0.18, 0.6, min(d * 1.05, 5.2), 2.55, true, mint, solid);
    for (const ez of [-1.0, 2.0]) {
      box(p, cream, w - 1.8, 0.62, ez, 2.3, 0.86, 1.05, 0.1);
      box(p, mint, w - 1.8, 1.08, ez, 2.1, 0.12, 0.92, 0.06, "felt");
      solid(w - 1.8, ez, 2.4, 1.15);
    }
    staff(o, s, k, -1.2, -d + 1.15);
    solid(-1.2, -d + 1.15, 0.55, 0.55);
  } else if (fl.key === "rehab") {
    buildVerticalCore(p, w, d, H, false, c, solid);
    buildLoungeSet(p, -w * 0.3, 0.5, mint, solid);
    buildDiningSet(p, w * 0.3, 0.5, oak, solid);
    for (const px of [-w + 1, 0, w - 1]) planter(p, px, 0.09, -d + 1.1, 1.05);
  } else if (fl.key === "library" || fl.key === "archive") {
    // 中心阅览大厅 / 2F 藏书自习阁楼（借阅台 + 6 座平行高大书架走廊 + 窗边带台灯自习长桌 + 绘本阅读毯）
    buildVerticalCore(p, w, d, H, false, c, solid);
    box(p, wood, 0, 0.58, d - 2.6, 3.6, 1.08, 0.92, 0.08, "wood");
    sign(p, fl.key === "library" ? `${title} · 借阅服务台` : "珍本档案与静读区", 0, 0.76, d - 2.08, 3.0, 0.46);
    solid(0, d - 2.6, 3.7, 1.0);
    // 平行高大藏书架阵列（形成真实的逛书架走道）
    const cols = w >= 7 ? [-w * 0.55, 0, w * 0.55] : [-w * 0.42, w * 0.42];
    for (const bx of cols) {
      for (const bz of [-d * 0.35, d * 0.05]) {
        if (bx < -w + 2.6 && bz < -d + 3.2) continue; // 避开楼梯间
        shelf(bx, bz, true);
      }
    }
    // 窗边阅读长桌 + 复古绿罩银行家台灯
    box(p, oak, 1.4, 0.74, -d + 1.35, min(w * 0.9, 5.4), 0.12, 1.15, 0.04, "wood");
    for (const lx of [-0.6, 1.4, 3.4]) {
      if (lx > w - 1.2) continue;
      cyl(p, bark, lx, 0.37, -d + 1.35, 0.09, 0.74);
      cyl(p, green, lx, 1.05, -d + 1.35, 0.36, 0.2, 0.5);
      lamp(p, lx, 0.96, -d + 1.35, 0.18);
    }
    solid(1.4, -d + 1.35, min(w * 0.9, 5.4), 1.25);
    staff(o, s, k, 0, d - 3.55);
    solid(0, d - 3.55, 0.55, 0.55);
  } else if (fl.key === "school_hall" || fl.key === "classroom") {
    buildVerticalCore(p, w, d, H, false, c, solid);
    if (fl.key === "school_hall") {
      box(p, oak, w - 1.1, 0.95, 0.4, 0.75, 1.85, 4.4, 0.05, "wood");
      solid(w - 1.1, 0.4, 0.9, 4.5);
      buildLoungeSet(p, 0.4, 0.8, yolk, solid);
      sign(p, `${title} · 迎宾门厅`, 0.4, 2.35, -d + 0.32, 3.8, 0.58);
    } else {
      // 2F 阳光教室：绿黑板 + 讲台 + 3×3 课桌椅
      box(p, 0x2a5a44, 0.8, 2.0, -d + 0.22, min(w * 1.1, 5.6), 1.65, 0.12, 0.03);
      box(p, wood, 0.8, 0.46, -d + 1.65, 1.8, 0.88, 0.85, 0.05, "wood");
      solid(0.8, -d + 1.65, 1.9, 0.95);
      for (const rx of [-2.2, 0.6, 3.4]) {
        if (abs(rx) > w - 1.4) continue;
        for (const rz of [-0.5, 1.2, 2.9]) {
          if (rz > d - 1.6) continue;
          box(p, oak, rx, 0.68, rz, 1.3, 0.1, 0.72, 0.03, "wood");
          box(p, c, rx, 0.42, rz + 0.58, 0.52, 0.44, 0.46, 0.04, "wood");
          solid(rx, rz + 0.18, 1.38, 1.15);
        }
      }
    }
  } else if (fl.key === "workshop" || fl.key === "mezzanine") {
    // 工业红砖大厂房 / 版画室 / 分拣仓（外露顶桁架 + 长条工作台 + 挂画/布晾架 + 货箱区 + 2F 夹层画廊）
    buildVerticalCore(p, w, d, H, false, c, solid);
    // 工业屋顶木钢桁架横梁
    for (const tz of [-d * 0.45, 0, d * 0.45]) {
      box(p, bark, 0, H - 0.35, tz, w * 1.96, 0.22, 0.22, 0.02, "wood");
    }
    if (fl.key === "workshop") {
      // 中央大工作台（版画压印机/织机/分拣桌）
      box(p, wood, 0.6, 0.76, 0.2, min(w * 0.95, 6.2), 0.16, 1.85, 0.05, "wood");
      for (const sx of [-2.2, 0.6, 3.4]) {
        if (abs(sx) > w - 1.6) continue;
        cyl(p, ink, sx, 0.38, 0.2, 0.14, 0.76);
        box(p, milk, sx, 0.9, 0.2, 0.95, 0.08, 0.72, 0.02);
        ball(p, [teal, rust, yolk][Math.abs(Math.round(sx)) % 3], sx, 1.0, 0.2, 0.32, 0.12, 0.32);
      }
      solid(0.6, 0.2, min(w * 0.95, 6.2), 1.95);
      // 右侧堆叠木货箱与晾画架
      for (let i = 0; i < 3; i++) {
        box(p, oak, w - 1.45, 0.54 + i * 0.96, -1.2, 1.45, 0.92, 1.65, 0.04, "wood");
      }
      solid(w - 1.45, -1.2, 1.6, 1.8);
      for (const dz of [-0.4, 1.4]) {
        rod(p, bark, [w - 1.4, 2.25, dz], [w - 1.4, 2.25, dz + 1.2], 0.06);
        flat(p, dz > 0 ? teal : rose, w - 1.4, 1.55, dz + 0.6, 0.06, 1.25, 1.05, "felt");
      }
      staff(o, s, k, 0.6, -1.4);
      solid(0.6, -1.4, 0.55, 0.55);
    } else {
      // 2F 工业夹层画廊与档案展台
      for (let i = -2; i <= 2; i++) {
        const gx = i * 2.1;
        if (abs(gx) > w - 1.6) continue;
        box(p, wood, gx, 1.15, -d + 1.2, 1.4, 1.5, 0.12, 0.03, "wood");
        flat(p, cream, gx, 1.25, -d + 1.28, 1.18, 1.25, 0.03);
        ball(p, [teal, rose, yolk, sea, rust][i + 2], gx, 1.28, -d + 1.32, 0.52, 0.52, 0.05);
      }
      buildLoungeSet(p, 0.4, 1.2, c, solid);
    }
  } else if (fl.key === "shop") {
    // 1F 临街商铺大厅（保留 k=24..30 精品租户专属布局并匹配大尺度，其余商铺配备完整收银吧台+货架+临窗雅座+后厨隔断）
    if (hasStairs) buildVerticalCore(p, w, d, H, false, c, solid);
    if (k >= 24 && k <= 30) {
      let [sx, sz] = tenantRoom(p, s, w, d, solid, shelf);
      staff(o, s, k, sx, sz);
      solid(sx, sz, 0.55, 0.55);
    } else {
      const cx = hasStairs ? 1.1 : 0;
      counter(p, cx, -d + 2.2, min(w * 0.85, 4.4), c, solid);
      sign(p, s.name, cx, 0.78, -d + 2.74, min(w * 0.75, 3.2), 0.48);
      // 两侧陈列货架与临窗卡座
      shelf(w - 1.15, -d + 1.1, /书|杂志|阅览|影/.test(s.name));
      shelf(w - 1.15, 0.8, /书|杂志|阅览|影/.test(s.name));
      if (s.goods || /咖啡|茶|面|食|早餐|面包/.test(s.name)) {
        cafeTable(p, -w * 0.42, 1.2, c, solid);
        if (w >= 6.5) cafeTable(p, w * 0.25, 1.6, oak, solid);
        for (let i = -2; i <= 2; i++)
          ball(p, i % 2 ? oak : linen, cx + i * 0.36, 1.38, -d + 2.18, 0.3, 0.26, 0.38);
      } else {
        buildLoungeSet(p, 0.2, 1.2, c, solid);
      }
      staff(o, s, k, cx, -d + 1.25);
      solid(cx, -d + 1.25, 0.55, 0.55);
    }
  } else if (fl.key === "upstairs_lounge") {
    // 商铺 2F 临窗雅座与书架茶吧
    buildVerticalCore(p, w, d, H, false, c, solid);
    cafeTable(p, -w * 0.32, 0.8, c, solid);
    cafeTable(p, w * 0.34, 0.8, oak, solid);
    shelf(w - 1.15, -d + 1.0, true);
    buildLoungeSet(p, 0.2, -d + 2.3, c, solid);
  } else if (fl.key === "villa_living") {
    // 独栋公馆 / 别墅 1F（清晰分区的玄关 + 挑高会客厅 + 临水餐茶区，绝不把床摆在大门边！）
    if (hasStairs) buildVerticalCore(p, w, d, H, false, c, solid);
    // 进门玄关格栅屏风（清晰划分玄关与客厅隐私）
    buildPartition(p, 1.8, d - 2.35, 2.3, 2.25, false, bark, solid);
    buildLoungeSet(p, -w * 0.28, 0.4, c, solid);
    buildDiningSet(p, w * 0.36, -0.4, oak, solid);
    shelf(w - 1.15, -d + 0.9, true);
    // 临窗茶几与绿植
    for (const px of [-w + 0.9, w - 0.9]) planter(p, px, 0.09, d - 1.0, 0.95);
  } else {
    // 逻辑分区的标准住宅套房（玄关门廊 + 木格栅隐私隔断 + 开放客厅餐厨 + 独立隔断卧室！）
    if (hasStairs) buildVerticalCore(p, w, d, H, hasElevator, c, solid);
    // 1. 玄关鞋柜与木格栅隐私隔断（进门先到玄关，不直接面对床！）
    buildPartition(p, -w * 0.22, d - 2.25, min(w * 0.65, 2.8), 2.25, false, bark, solid);
    box(p, oak, w - 1.1, 0.52, d - 1.45, 1.25, 0.96, 0.48, 0.04, "wood");
    solid(w - 1.1, d - 1.45, 1.35, 0.58);

    // 2. 独立隔断卧房区（位于左后角，以木格栅半墙与客厅优雅分隔）
    const bedW = s.double ? 2.02 : 1.36;
    const bx = -w + bedW / 2 + 0.45;
    const bz = hasStairs ? 0.55 : -d + 1.95;
    // 卧室与客厅之间的隔断屏风
    buildPartition(p, bx + bedW * 0.5 + 0.62, bz, 2.65, 2.35, true, oak, solid);
    if (s.type === "salon" || s.id === "US") {
      buildLoungeSet(p, bx + 0.3, bz, c, solid, P / 2);
    } else {
      for (let j = 0; j <= (s.bunk ? 1 : 0); j++) {
        let y = (s.tatami ? 0.18 : 0.43) + j * 1.34;
        box(p, bark, bx, y, bz, bedW, 0.21, 2.55, 0.088, "wood");
        box(p, c, bx, y + 0.21, bz + 0.12, bedW, 0.29, 2.15, 0.14, "felt");
        box(p, milk, bx, y + 0.23, bz - 0.88, bedW * 0.83, 0.22, 0.56, 0.11);
      }
      if (s.bunk)
        for (let u of [-1, 1])
          for (let t of [-1, 1])
            cyl(p, wood, bx + u * bedW * 0.49, 1, bz + t * 1.22, 0.11, 2.1);
      solid(bx, bz, bedW + 0.1, 2.6);
    }

    // 3. 右侧明亮客厅、书桌与小餐厨区
    if (w >= 6.0) {
      buildLoungeSet(p, w * 0.32, 0.45, c, solid);
      buildDiningSet(p, w * 0.28, -d + 2.2, oak, solid);
    } else {
      let h = s.tatami ? 0.34 : 0.74;
      box(p, wood, w - 0.92, h, -0.1, 1.3, 0.14, 1.9, 0.08, "wood");
      solid(w - 0.92, -0.1, 1.35, 1.95);
      for (let t of [-1, 1]) {
        flat(p, wood, w - 0.92, h / 2, -0.1 + t * 0.74, 0.95, h, 0.11);
        cyl(p, milk, w - 0.88, h + 0.21, -0.1 + t * 0.41, 0.24, 0.24);
      }
      flat(p, c, 0.35, 0.08, d * 0.36, 1.85, 0.02, 1.25, "felt");
    }
    if (w > 3.2) {
      if (hasElevator) shelf(w - 1.15, min(d - 2.35, 1.75), s.books || s.id === "court" || !s.auto);
      else shelf(w - 1.15, -d + 0.65, s.books || s.id === "court" || !s.auto);
    }
  }

  planter(p, -w + 0.6, 0.09, d - 0.7, 0.88);
  if (k < 24 && fl.key === "apartment") stillLife(p, s, w, d, c, solid);
  if (fl.key === "apartment" || fl.key === "shop") keepsakes(p, s.id, w, d);
  if (fl.elev === 0) {
    surround(k, p, w, d);
  } else {
    // 高楼层（2F–16F）采用清爽建筑悬挑阳台栏板，避免高空出现“地面围墙花坛”的违和感
    box(p, 0xd8d1c5, 0, -0.26, 0, w * 2 + 1.4, 0.36, d * 2 + 1.4, 0.08, "paving");
    for (const sgn of [-1, 1]) {
      box(p, 0x89b7c4, sgn * (w + 0.55), 0.42, 0, 0.08, 0.92, d * 2 + 1.1, 0.02, "glass");
      flat(p, bark, sgn * (w + 0.55), 0.9, 0, 0.14, 0.08, d * 2 + 1.2, "wood");
    }
  }
  buildCeilingLamps(p, w, d, H);
  kiln(p);
  rooms[k] = { o, walls, blocks, floor: roomFloor, floorMeta: fl };
  if (k >= 4) pruneSuites(k);
}

const suiteLRU = [];
function pruneSuites(keepId) {
  const idx = suiteLRU.indexOf(keepId);
  if (idx >= 0) suiteLRU.splice(idx, 1);
  suiteLRU.push(keepId);
  while (suiteLRU.length > 6) {
    const oldId = suiteLRU.shift();
    if (oldId === state.roomId || !rooms[oldId]) continue;
    release(rooms[oldId].o);
    rooms[oldId] = null;
  }
}

function roomService(k) {
  let s = suites[k],
    floors = suiteFloors(s),
    curFl = floors[clamp(roomFloor, 0, floors.length - 1)] || floors[0],
    items = [];

  // 顶部优先提供真实楼梯 / 电梯上下楼切换（多层建筑全员互通！）
  if (floors.length > 1) {
    const icon = (s.building?.n || 1) >= 4 ? "🛗 乘电梯去 " : "🪜 走楼梯去 ";
    floors.forEach((f, idx) => {
      if (idx !== roomFloor) {
        items.push([icon + f.label, () => { exit(); switchFloor(idx); }]);
      }
    });
  }

  if (s.streetGoods && s.streetGoods.length) {
    items.push([
      `🛍️ 浏览 ${s.name} 商品`,
      () => market(s.name, 6, 22, ...s.streetGoods),
    ]);
  } else if (s.goods) {
    items.push([
      "买 " + s.goods + " · " + s.cost + " C",
      () => spend(s.goods, s.cost, s.open ?? 6, s.end ?? 22),
    ]);
  }
  if (s.id === "shop") {
    items.push([
      "店里的其他东西",
      () => market("早安便利店", 5, 23, ["花种", 2], ["旧画报", 7]),
    ]);
    if (state.item.包裹)
      items.push([
        "交包裹 +18 C",
        () => {
          state.wallet[state.id] += 18;
          mark("包裹", -1);
          tell("已签收 · 18 C");
        },
      ]);
  }
  if (s.action)
    items.push([
      s.action,
      () => {
        if (s.id === "cargo") {
          state.item.包裹 = 1;
          let b = front.get("shop");
          pin("早安便利店", b.dx, b.dz);
        }
        if (s.id === "office") {
          tickClock(0.5);
          state.wallet[state.id] += 14;
        }
        let gift = {
          library: "两岸之间",
          clinic: "随身急救包",
          print: "岸线明信片",
        }[s.id];
        if (gift) mark(gift);
        tell(gift || s.action);
        pose("work");
      },
    ]);
  if (s.id === "print")
    items.push(["参加征印", littlePress], ["印明信片", printCard]);
  if (curFl.key === "sky") {
    items.push([
      "🔭 倚窗俯瞰全城与白沙河",
      () => {
        pose("sit", 3.5);
        tell(`站在 ${curFl.label} 临窗远眺，白沙河波光与街巷烟火尽收眼底。`, 4.2);
        exit();
      },
    ]);
  }
  if (!items.length || (floors.length > 1 && items.length === floors.length - 1)) {
    items.push([
      "坐下来歇一会儿",
      () => {
        pose("sit", 3);
        tickClock(0.25);
        tell("在窗边坐下听了一会儿街风。", 3);
        exit();
      },
    ]);
  }
  const poeticNotes = {
    lane: "窗台落着晚风与淡淡油墨香，书桌、暖灯和刚印好的柚枝明信片都在手边。",
    shop: "晨光刚照亮门帘，第一炉豆乳面包还带着温热，夜班归来也能恰好赶上。",
    north: "拉上遮光帘，就能把喧嚣留在巷外；台灯与热茶静静候着夜归的人。",
    east: "楼下飘着白沙河的潮风，窗台晒着薄荷与柚皮，清晨能望见对岸灯火渐醒。",
    studio: "推窗便是市集的灯火与香料微香，早起出摊再也不必匆忙赶第一班船。",
    villa: "黑胶在唱机上缓缓旋转，窗外一整片白沙河水光悄悄落进宽敞的客厅。",
    strand: "木餐台上总摆着一杯刚试冲好的手冲咖啡，杯边压着清晨第一班渡船的时刻。",
    court: "书香与饭菜香在同一盏暖灯下汇合，宽敞客厅留足了晚饭后的闲话时光。",
    commons: "窗边一角专门留给邻里换书，推门便是共享庭院的树影与微风。",
    west: "不同班次的工装折得整整齐齐，小窗外总能听见码头清晨的汽笛声。",
    SG: "楼下通透的架空柱廊像一间露天客厅，任外面落雨，楼下依旧从容喝茶。",
    CN: "穿过安静的门厅上楼，阳台边挤满邻里细心养大的绿萝与月季。",
    US: "走过洒满阳光的前廊，客厅宽阔敞亮，午后风吹过窗纱轻轻扬起。",
    JP: "踩上温润的榻榻米，一扇面向窄巷的素窗把整片清净安放在屋里。",
    cafe: "七点开炉时满街都是黄油与烘焙豆香，临窗坐下正好听电车叮当驶过。",
    supper: "入夜后串灯次第亮起，鲜橙与暖汤的香气把整条街的晚风都染甜了。",
    clinic: "阳光穿过绿意盎然的诊室窗台，候诊的片刻也能安心歇上一口气。",
    library: "高大书架间静得能听见翻页声，窗边放着记录渡口旧事的《两岸之间》。",
    cargo: "早班开始前货箱码得整齐利落，顺路帮街坊捎一件包裹去巷口便利店吧。",
    office: "落地窗外云影缓缓游走，泡一杯热茶，顺手替街坊整理半小时的小账单。",
    print: "老车间留着厚重的木印台，蘸一点暖色油墨，印一张属于今天的滨水明信片。",
  };
  const floorMood = {
    atrium: "挑高中庭里洒满天光，绿树、咖啡香与往来脚步把白昼拉得舒展明快。",
    office: "窗外城景铺展成一幅浅色画卷，长桌旁偶有键盘轻响与咖啡微香。",
    sky: "推窗即是整座柚灯里的屋顶、白沙河与远山云影，风在这里格外轻柔。",
    lobby: "温暖的公共门厅候着归家的人，信箱里或许正躺着一张带着远方风声的明信片。",
    void_deck: "四面透风的架空层永远替路人留着阴凉与板凳，阵雨落下来也不慌张。",
    clinic: "淡淡草木气息配着明净阳光，候诊长椅与隔断诊室井然有序。",
    rehab: "二楼阳光洒在安静的康复榻与药草架上，窗外树影摇曳。",
    library: "满墙藏书与临窗长桌安静守候，最适合挑一个午后慢慢读完半本书。",
    archive: "二楼阁楼收着旧地图与泛黄画报，连风翻动书页都放轻了声音。",
    school_hall: "校园门厅贴满孩子们的涂鸦与晴雨表，下课铃仿佛随时会响起。",
    classroom: "阳光斜斜照在黑板与木课桌上，空气里留着粉笔灰与青草的记忆。",
    workshop: "高挑砖墙下回荡着旧日手作的温度，每件器物都带着时间的包浆。",
    mezzanine: "沿着木梯登上二层夹层，画作、旧样册与窗外厂区风景静静相望。",
    shop: "柜台后的暖灯一直亮着，推门进来歇歇脚，挑一件带走的小确幸吧。",
    upstairs_lounge: "二楼临窗雅座比街面更安静三分，捧一杯热饮正好细看楼下行人如织。",
    villa_living: "穿过温润的木格栅玄关，挑高客厅把窗外日光与水景悉数拥入怀中。",
    apartment: "玄关隔断轻轻滤去外界喧闹，客厅与卧房各自安然，满屋都是自在的烟火气。",
  };
  let closed = s.goods && s.open != null && (state.time < s.open || state.time >= s.end);
  const pills = ['<div class="meta-pills">'];
  pills.push(`<span class="pill warm">${curFl.label}</span>`);
  if (s.building) pills.push(`<span class="pill">共 ${s.building.n} 层</span>`);
  if (s.goods && s.open != null) {
    pills.push(
      `<span class="pill ${closed ? "" : "mint"}">${closed ? "已打烊" : "营业中"} · ${s.open}:00–${s.end}:00</span>`,
    );
  }
  pills.push("</div>");
  const vignette =
    (roomFloor === 0 && poeticNotes[s.id]) ||
    floorMood[curFl.key] ||
    (s.text || "窗外望得见街坊日常与温柔天色。").replace("按 P", "按 U");
  panel(
    s.name,
    pills.join("") + `<div class="lead">${vignette}</div>`,
    (closed ? items.filter(([lbl]) => lbl.includes("乘电梯") || lbl.includes("走楼梯")) : items).concat(
      k <= 30 ? serving(k, s) : [],
    ),
  );
}

// 实时外景窗渲染：精准匹配当前建筑真实经纬坐标、窗向与所在楼层海拔（16F 云端观景廊真的俯瞰全城 3D 实景！）
let lastPane = "",
  paneDefer = false;
const paneRT = new T.WebGLRenderTarget(512, 320),
  paneMat = new T.MeshBasicMaterial({ map: paneRT.texture }),
  paneCam = new T.PerspectiveCamera(68, 16 / 10, 0.12, 160);

function paneView(immediate = false) {
  if (!state.inRoom) {
    lastPane = "";
    paneDefer = false;
    return;
  }
  let k = state.roomId,
    s = suites[k],
    floors = s ? suiteFloors(s) : null,
    fl = floors ? floors[clamp(roomFloor, 0, floors.length - 1)] : null,
    elev = fl ? fl.elev : 0,
    stamp = [k, roomFloor, Math.floor(state.time), state.weather].join("/");
  if (stamp === lastPane) return;
  let [, x, z, w] = homes[k],
    b = s?.building || stock.find((a) => a.dx === x && a.dz === z);
  if (!b) return;
  let q = sides.find((side) => side.z < -0.9)?.o;
  if (!q) return;
  if (!q.userData.pane) {
    let w0 = k === 0 ? 1.61 : q.userData.winW ? q.userData.winW - 0.16 : 1.16 * w - 0.14;
    let h0 = k === 0 ? 1.32 : q.userData.winH ? q.userData.winH - 0.14 : 1.68;
    let y0 = k === 0 ? 1.97 : q.userData.winY || 1.95;
    let z0 = k === 0 ? 0.367 : k < 4 ? 0.305 : 0.43;
    mesh(q, plane, paneMat, k === 0 ? -0.499 : 0, y0, z0, w0, h0, 1);
    const mullions = w0 > 6 ? [-0.33, 0, 0.33] : [-0.25, 0.25];
    for (let t of mullions)
      flat(q, cream, (k === 0 ? -0.499 : 0) + w0 * t, y0, z0 + 0.02, 0.055, h0 - 0.08, 0.04);
    q.userData.pane = true;
  }
  // 首入室将离屏窗景渲染推迟 1 帧，拆峰避免与建房/室内阴影编译撞在同一帧形成长帧
  if (!immediate && !lastPane && !paneDefer) {
    paneDefer = true;
    return;
  }
  paneDefer = false;
  lastPane = stamp;
  const baseY = terrain(b.x, b.z) + elev + 2.05;
  // 将相机推到建筑外墙外侧一点，确保绝不被自身外墙遮挡，看到真实街景/河景/天际线！
  const outDist = b.d * 0.5 + 0.75;
  const camX = b.x + sin(b.rot) * outDist;
  const camZ = b.z + cos(b.rot) * outDist;
  at(paneCam, camX, baseY, camZ);
  if (paneCam.far < 340) {
    paneCam.far = 360;
    paneCam.updateProjectionMatrix();
  }
  const viewDrop =
    elev > 20 ? min(15.5, elev * 0.36) : elev > 6 ? min(7.2, elev * 0.3) : 0.45;
  paneCam.lookAt(
    camX + sin(b.rot) * 24,
    max(1.0, baseY - viewDrop),
    camZ + cos(b.rot) * 24,
  );
  outside.visible = true;
  inside.visible = false;
  // 按窗口真实建筑坐标与楼层海拔刷新室外 168m 全景可见集，确保高楼俯瞰窗外绝不缺楼缺河！
  if (typeof stream === "function") stream(camX, camZ, baseY, 0, true);
  const prevCurve = worldCurve.value.z;
  worldCurve.value.z = 0;
  const prevShadows = r.shadowMap.enabled;
  r.shadowMap.enabled = false;
  r.setRenderTarget(paneRT);
  r.render(scene, paneCam);
  r.setRenderTarget(null);
  r.shadowMap.enabled = prevShadows;
  worldCurve.value.z = prevCurve;
  outside.visible = false;
  inside.visible = true;
}
