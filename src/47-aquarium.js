// 白沙海底世界 · 珠海长隆级超大地下海洋王国（140m × 96m 河底深海世界 · 40m 鲸鲨巨幕厅 · 360° 河心海底隧道 · 梦幻水母万花筒 · 极地白鲸池 · 活体捐赠长廊）
let aquaRoot = null;
let aquaState = null;
const aquaBlocks = [];

function aquaBlock(x, z, w, d) {
  aquaBlocks.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
}

function aquaValid(x, z, rad = 0.28) {
  // 允许通行的五大连贯大厅与海底隧道区域：
  const inMainHall = x >= -28 + rad && x <= 28 - rad && z >= -14.5 + rad && z <= 14.5 - rad;
  const inWestWing = x >= -58 + rad && x <= -24 + rad && z >= -12 + rad && z <= 18 - rad;
  const inEastWing = x >= 24 - rad && x <= 58 - rad && z >= -12 + rad && z <= 18 - rad;
  const inTunnel = abs(x) <= 4.6 - rad && z >= 12 && z <= 38;
  const inRiverDome = hypot(x, z - 41) <= 7.6 - rad;
  if (!(inMainHall || inWestWing || inEastWing || inTunnel || inRiverDome)) return false;
  for (const [a, b, c, d] of aquaBlocks)
    if (x > a - rad && x < c + rad && z > b - rad && z < d + rad) return false;
  return true;
}

// ======================== 大型海洋生物程序化建模 ========================
function buildWhaleShark(parent, scale = 1) {
  const o = group(parent);
  const back = 0x2d5373, belly = 0xdff2fa, spot = 0xeaf8ff;
  // 流线巨躯（体长约 9.5m）
  ball(o, back, 0, 0.2, 0.4, 2.5, 1.8, 6.2);
  ball(o, belly, 0, -0.35, 0.5, 2.2, 1.0, 5.6);
  // 标志性宽平大嘴
  box(o, back, 0, 0.05, 3.4, 2.3, 0.9, 1.3, 0.35);
  box(o, 0x162b40, 0, -0.15, 3.98, 1.9, 0.32, 0.25, 0.08);
  for (const s of [-1, 1]) {
    ball(o, ink, s * 1.05, 0.12, 3.3, 0.14);
    // 宽大流线胸鳍
    const pf = group(o, s * 1.15, -0.25, 1.2);
    pf.rotation.z = -s * 0.22;
    pf.rotation.y = -s * 0.35;
    box(pf, back, s * 1.4, 0, -0.2, 2.8, 0.22, 1.35, 0.08);
  }
  // 背鳍
  box(o, back, 0, 1.45, -0.4, 0.24, 1.4, 1.2, 0.08).rotation.x = -0.35;
  // 标志性星斑条纹点缀
  for (let i = 0; i < 12; i++) {
    const sx = ((i % 4) - 1.5) * 0.62, sz = 2.4 - Math.floor(i / 4) * 1.4;
    ball(o, spot, sx, 1.06 - abs(sx) * 0.12, sz, 0.17, 0.06, 0.17);
  }
  // 柔和摆动大尾鳍
  const tail = group(o, 0, 0.05, -2.6);
  ball(tail, back, 0, 0, -1.1, 1.1, 1.05, 2.6);
  const fin = group(tail, 0, 0.1, -2.3);
  box(fin, back, 0, 0.9, -0.5, 0.22, 2.4, 1.0, 0.08).rotation.x = -0.42;
  box(fin, belly, 0, -0.65, -0.4, 0.2, 1.5, 0.85, 0.08).rotation.x = 0.42;
  o.scale.setScalar(scale);
  o.userData.tail = tail;
  o.userData.fin = fin;
  return o;
}

function buildMantaRay(parent, scale = 1) {
  const o = group(parent);
  const top = 0x1c3752, bot = 0xdff5ff;
  ball(o, top, 0, 0.06, 0, 1.4, 0.34, 2.1);
  ball(o, bot, 0, -0.06, 0, 1.25, 0.24, 1.85);
  const wings = [-1, 1].map((s) => {
    const w = group(o, s * 0.55, 0, 0.1);
    box(w, top, s * 1.15, 0.03, -0.1, 2.3, 0.14, 1.75, 0.06);
    box(w, bot, s * 1.1, -0.04, -0.1, 2.1, 0.1, 1.55, 0.05);
    return [w, s];
  });
  // 细长鞭尾与头鳍
  rod(o, top, [0, 0, -1.0], [0, -0.05, -3.1], 0.045);
  for (const s of [-1, 1]) box(o, top, s * 0.45, 0, 1.2, 0.18, 0.18, 0.55, 0.05);
  o.scale.setScalar(scale);
  o.userData.wings = wings;
  return o;
}

function buildSeaTurtle(parent, scale = 1) {
  const o = group(parent);
  const shell = 0x4e825e, skin = 0x76ab72;
  ball(o, shell, 0, 0.1, 0, 1.15, 0.48, 1.4);
  ball(o, 0xc9b37e, 0, -0.08, 0, 0.96, 0.24, 1.16);
  ball(o, skin, 0, 0.06, 0.85, 0.38, 0.32, 0.48);
  for (const s of [-1, 1]) ball(o, ink, s * 0.14, 0.12, 1.02, 0.045);
  const flippers = [-1, 1].map((s) => {
    const f = group(o, s * 0.52, 0, 0.38);
    box(f, skin, s * 0.48, 0, -0.08, 0.96, 0.11, 0.36, 0.04);
    return [f, s];
  });
  for (const s of [-1, 1]) box(o, skin, s * 0.36, -0.04, -0.72, 0.36, 0.09, 0.42, 0.03);
  o.scale.setScalar(scale);
  o.userData.flippers = flippers;
  return o;
}

function buildBeluga(parent, scale = 1) {
  const o = group(parent);
  const white = 0xf4fbff, shadow = 0xdbeff8;
  ball(o, white, 0, 0.1, 0, 1.25, 1.15, 3.1);
  // 标志性圆滚滚额隆（瓜头）与可爱微笑
  ball(o, white, 0, 0.28, 1.48, 0.88, 0.82, 0.92);
  ball(o, shadow, 0, -0.1, 1.85, 0.52, 0.32, 0.42);
  for (const s of [-1, 1]) {
    ball(o, ink, s * 0.38, 0.12, 1.62, 0.065);
    const f = group(o, s * 0.58, -0.22, 0.52);
    f.rotation.z = -s * 0.42;
    box(f, shadow, s * 0.35, 0, -0.1, 0.72, 0.14, 0.48, 0.05);
  }
  const tail = group(o, 0, 0.05, -1.55);
  ball(tail, white, 0, 0, -0.45, 0.52, 0.48, 1.15);
  box(tail, shadow, 0, 0, -1.05, 1.45, 0.14, 0.62, 0.05);
  o.scale.setScalar(scale);
  o.userData.tail = tail;
  o.happyUntil = 0;
  return o;
}

// ======================== 进入 / 离开 地下海底世界 ========================
function enterAquariumWorld() {
  auto = false;
  seat = false;
  ride = false;
  state.upper = false;
  until = 0;
  fx("door");
  captureCamera();
  state.inAqua = true;
  state.inPark = false;
  state.inRoom = false;
  state.layer = 0;
  state.goal = null;
  routePath = [];
  restoreCamera(false);
  space();
  state.x = 0;
  state.z = -3.2;
  state.yaw = 0;
  state.facing = P; // 进厅瞬间正对 40m 巨型鲸鲨深海全景幕墙！
  invalidateCamera();
  tell("潜入白沙河底 14 米 · 欢迎来到「白沙海底世界」巨型海洋馆！", 4.5);
  save();
}

function exitAquariumWorld() {
  auto = false;
  seat = false;
  until = 0;
  fx("door");
  captureCamera();
  state.inAqua = false;
  state.goal = null;
  routePath = [];
  restoreCamera(false);
  space();
  state.facing = 0;
  locate(AQUA_X, AQUA_Z + 4.8);
  invalidateCamera();
  tell("乘坐全景玻璃扶梯回到白沙河北岸地面！");
  save();
}

// ======================== 搭建 140m × 96m 珠海长隆级地下海洋王国 ========================
function initAquariumWorld() {
  aquaRoot = group(scene);
  aquaRoot.visible = false;
  aquaBlocks.length = 0;

  const deepFloor = 0x162b40, trimBlue = 0x265b7d, neonCyan = 0x62d9f2, goldTrim = 0xe8c47a;
  const waterMat = (hex, opacity = 0.28) => causticWaterMat(hex, opacity);
  const glowMat = (hex, opacity = 0.72) =>
    new T.MeshBasicMaterial({ color: hex, transparent: true, opacity });

  const arch = group(aquaRoot);

  // ---------------- 1. 地面与深海镜面主展厅地砖 ----------------
  flat(arch, deepFloor, 0, -0.05, 0, 124, 0.14, 34);
  flat(arch, 0x1b3650, 0, 0.02, 0, 56, 0.04, 29);
  flat(arch, 0x18304a, -41, 0.02, 3, 34, 0.04, 30);
  flat(arch, 0x18344e, 41, 0.02, 3, 34, 0.04, 30);
  // 360° 海底隧道与河心圆厅地面
  flat(arch, 0x1c3a56, 0, 0.02, 25, 10.4, 0.05, 28);
  cyl(arch, 0x1c3d5c, 0, 0.02, 41, 16.4, 0.08);
  ring(arch, neonCyan, 0, 0.07, 41, 7.6, 0.12, true);
  // 地面流光引导灯带
  for (const sx of [-4.6, 4.6]) flat(arch, neonCyan, sx, 0.05, 25, 0.18, 0.03, 26);
  flat(arch, neonCyan, 0, 0.05, 0, 92, 0.03, 0.22);

  // ---------------- 2. 鲸鲨巨幕中央大厅（40m 宽 × 11m 高弧形全景深海幕墙！） ----------------
  // 深海巨型水族箱发光背幕、沙床、珊瑚礁群与上升光柱（长隆标志性湛蓝深海背光！）
  const backGlow = new T.Mesh(
    new T.PlaneGeometry(52, 13),
    new T.MeshBasicMaterial({ color: 0x166494 }),
  );
  backGlow.position.set(0, 5.5, -40.5);
  aquaRoot.add(backGlow);
  box(arch, 0x0e3859, -26, 5.5, -29, 1.0, 13, 26);
  box(arch, 0x0e3859, 26, 5.5, -29, 1.0, 13, 26);
  flat(arch, 0x356c8a, 0, 0.08, -29, 52, 0.2, 24);
  // 巨型海底礁石、发光海葵群与深海海草剪影（增加巨幕池纵深层次）
  for (const [rx, rz, rw, rh] of [[-16, -26, 5.5, 3.6], [-6, -32, 7.2, 4.8], [8, -28, 6.4, 4.1], [18, -25, 5.0, 3.2], [0, -23, 4.2, 2.2]]) {
    ball(arch, 0x2a4e68, rx, rh * 0.45, rz, rw, rh, rw * 0.8);
    ball(arch, pick([rose, yolk, 0x5ee0d4, 0x9b7be8]), rx + 0.8, rh * 0.88, rz + 0.5, 1.2, 0.8, 1.2);
    ball(arch, pick([0x72f0dc, 0xff9ec7, 0xffe478]), rx - 0.9, rh * 0.72, rz + 0.8, 0.85, 0.65, 0.85);
    for (let k = -1; k <= 1; k++)
      cyl(arch, 0x276e66, rx + k * 1.4, rh * 0.6 + 1.1, rz + 1.6, 0.12, 2.4 + abs(k) * 0.7);
  }
  // 40m × 11m 巨型透明亚克力观景幕墙 + 流线金属框架（无低顶遮挡镜头！）
  const giantGlass = new T.Mesh(new T.BoxGeometry(48, 10.6, 0.35), waterMat(0x2899cc, 0.24));
  giantGlass.position.set(0, 5.5, -16.2);
  aquaRoot.add(giantGlass);
  // 幕墙上下发光框与竖向观景框柱
  box(arch, 0x10283d, 0, 0.45, -16.0, 50, 0.9, 1.2, 0.08);
  box(arch, 0x163854, 0, 11.1, -16.0, 50, 0.8, 1.4, 0.08);
  flat(arch, neonCyan, 0, 0.95, -15.4, 48, 0.08, 0.14);
  sign(arch, "🐋 白沙鲸鲨巨幕厅 · 40米全景深海", 0, 10.9, -15.2, 10.5, 0.95, "#0d324d", "#dff8ff");
  // 三排深海阶梯观景长椅（坐下看鲸鲨！）
  for (const [bx, bz] of [[-8, -9.5], [0, -9.5], [8, -9.5], [-5, -5.2], [5, -5.2]]) {
    box(arch, 0x224c6b, bx, 0.42, bz, 4.2, 0.55, 0.9, 0.12, "felt");
    box(arch, goldTrim, bx, 0.14, bz, 4.0, 0.16, 0.8, 0.04);
    aquaBlock(bx, bz, 4.2, 0.9);
  }
  // 鲸鲨幕墙内的活体巨兽与鱼群 + 8 道上升发光气泡柱
  const sharks = [
    { m: buildWhaleShark(aquaRoot, 1.08), r: 14.5, cz: -29, y: 6.2, spd: 0.14, ph: 0 },
    { m: buildWhaleShark(aquaRoot, 0.78), r: 11.0, cz: -27, y: 3.8, spd: -0.18, ph: 3.1 },
  ];
  const mantas = [
    { m: buildMantaRay(aquaRoot, 1.05), cx: -4, cz: -25, rx: 14, rz: 6.5, y: 7.4, spd: 0.24, ph: 0.5 },
    { m: buildMantaRay(aquaRoot, 0.82), cx: 6, cz: -31, rx: 12, rz: 5.5, y: 4.8, spd: -0.28, ph: 2.3 },
    { m: buildMantaRay(aquaRoot, 0.9), cx: 0, cz: 24, rx: 4.2, rz: 10.0, y: 5.4, spd: 0.22, ph: 1.4 }, // 游过 360° 海底隧道头顶！
  ];
  // 120 尾深海鱼群 InstancedMesh 单批合批（80 尾巨幕厅鲹鱼风暴 + 40 尾环绕 360° 海底隧道与河心圆厅鱼群，仅 1 DrawCall！）
  const schoolCount = 120;
  const schoolInst = new T.InstancedMesh(instFishGeo(), mat("clay"), schoolCount);
  schoolInst.instanceMatrix.setUsage(T.DynamicDrawUsage);
  schoolInst.frustumCulled = false;
  const school = [];
  const sCol = new T.Color();
  const sPal = [yolk, 0x79e2f5, 0xfff0a6, 0xff9a62, 0x7df5d4, 0xc3eaff];
  for (let i = 0; i < schoolCount; i++) {
    sCol.setHex(sPal[i % sPal.length]);
    schoolInst.setColorAt(i, sCol);
    if (i < 80) {
      school.push({
        zone: 0,
        ph: (i / 80) * TAU + (i % 7) * 0.29,
        rx: 10.5 + (i % 8) * 1.45,
        rz: 4.0 + (i % 5) * 1.15,
        cx: ((i % 3) - 1) * 2.2,
        cz: -28.5 + ((i % 5) - 2) * 1.3,
        y: 2.1 + (i % 7) * 1.08,
        spd: 0.3 + (i % 5) * 0.045,
        dir: i % 4 === 0 ? -1 : 1,
        sc: 0.85 + (i % 4) * 0.22,
      });
    } else {
      const k = i - 80;
      const inDome = k >= 22;
      school.push({
        zone: inDome ? 2 : 1,
        ph: (k / 40) * TAU * 2.1,
        rx: inDome ? 9.4 + (k % 3) * 1.1 : 5.6 + (k % 3) * 0.9,
        rz: inDome ? 9.4 + (k % 3) * 1.1 : 10.8 + (k % 4) * 0.9,
        cx: 0,
        cz: inDome ? 41 : 25,
        y: 3.2 + (k % 5) * 0.92,
        spd: 0.28 + (k % 4) * 0.055,
        dir: k % 2 ? 1 : -1,
        sc: 0.78 + (k % 3) * 0.2,
      });
    }
  }
  if (schoolInst.instanceColor) schoolInst.instanceColor.needsUpdate = true;
  aquaRoot.add(schoolInst);
  // 24 颗上升发光气泡 InstancedMesh 合批（24 DrawCalls -> 1 DrawCall！）
  const bubbleCount = 24;
  const bubbleInst = new T.InstancedMesh(
    memo("aquaBub", () => new T.SphereGeometry(0.18, 6, 6)),
    glowMat(0xbdf6ff, 0.55),
    bubbleCount,
  );
  bubbleInst.instanceMatrix.setUsage(T.DynamicDrawUsage);
  bubbleInst.frustumCulled = false;
  aquaRoot.add(bubbleInst);
  const bubbles = [];
  for (let i = 0; i < bubbleCount; i++) {
    bubbles.push({ x: -18 + (i % 8) * 5.2, z: -20 - (i % 3) * 3.5, ph: i * 0.37, sc: 0.78 + (i % 3) * 0.36 });
  }

  // ---------------- 3. 360° 透明海底拱形玻璃隧道 → 白沙河心水底圆厅（z=12..46） ----------------
  // 隧道外侧深蓝海幕与拱形发光金属肋骨（共享几何与材质，高 5.8m 通透浪漫！）
  const ribGeo = memo("aquaRib", () => new T.TorusGeometry(5.1, 0.16, 8, 28, P));
  const ribMat = new T.MeshLambertMaterial({ color: 0x3b86ab });
  for (let z = 14; z <= 36; z += 3.6) {
    const rib = new T.Mesh(ribGeo, ribMat);
    rib.position.set(0, 0.1, z);
    aquaRoot.add(rib);
  }
  const tunnelShell = new T.Mesh(
    new T.CylinderGeometry(5.0, 5.0, 24, 24, 1, true, 0, P).rotateZ(P / 2).rotateY(P / 2),
    waterMat(0x2fa8d8, 0.22),
  );
  tunnelShell.position.set(0, 0.1, 25);
  aquaRoot.add(tunnelShell);
  // 白沙河心水底观景圆厅（z=41，半径 8.2m 透明海景玻璃环墙）
  const domeWall = new T.Mesh(
    new T.CylinderGeometry(8.2, 8.2, 7.2, 32, 1, true),
    waterMat(0x2899cc, 0.22),
  );
  domeWall.position.set(0, 3.6, 41);
  aquaRoot.add(domeWall);
  // 河心观景圆厅抬头可见的水面光晕与漂浮柚子河灯投影
  const surfaceDisc = new T.Mesh(new T.CircleGeometry(14, 32).rotateX(P / 2), glowMat(0x63d6eb, 0.22));
  surfaceDisc.position.set(0, 9.8, 41);
  aquaRoot.add(surfaceDisc);
  const domeSignG = group(arch, 0, 3.6, 48.2, P);
  sign(domeSignG, "🌊 白沙河心 · 360° 水底圆厅", 0, 0, 0, 6.2, 0.72, "#0e3854", "#e3faff");
  // 隧道与河心上空畅游的 3 只绿海龟！
  const turtles = [
    { m: buildSeaTurtle(aquaRoot, 1.05), cx: 0, cz: 25, rx: 5.5, rz: 10.5, y: 6.4, spd: 0.26, ph: 0 },
    { m: buildSeaTurtle(aquaRoot, 0.85), cx: 0, cz: 41, rx: 10.5, rz: 10.5, y: 4.8, spd: -0.22, ph: 2.1 },
    { m: buildSeaTurtle(aquaRoot, 0.92), cx: 0, cz: 41, rx: 9.2, rz: 9.2, y: 7.2, spd: 0.18, ph: 4.2 },
  ];

  // ---------------- 4. 梦幻水母万花筒殿堂（西翼 x=-41, z=3） ----------------
  const jellyTowers = [];
  const jellyColors = [0xff8ed6, 0x72e2ff, 0xffe078, 0xb596ff];
  const jCenter = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 7.4, 20), waterMat(0x5b3fa6, 0.36));
  jCenter.position.set(-41, 3.8, 3);
  aquaRoot.add(jCenter);
  cyl(arch, 0x1d2b4f, -41, 0.45, 3, 5.4, 0.9);
  aquaBlock(-41, 3, 5.2, 5.2);
  sign(arch, "🪼 梦幻水母万花筒殿堂", -41, 8.2, 3, 6.4, 0.72, "#2d1d57", "#ffe4fa");
  const jellyMats = jellyColors.map((col) => glowMat(col, 0.88));
  const jDomeGeo = memo("aquaJDome", () => new T.SphereGeometry(0.46, 10, 8));
  const jTenGeo = memo("aquaJTen", () => new T.CylinderGeometry(0.025, 0.012, 0.72, 5));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const tx = -41 + cos(a) * 11.5, tz = 3 + sin(a) * 10.5;
    const col = jellyColors[i % jellyColors.length];
    const cylMesh = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 6.2, 16), waterMat(col, 0.3));
    cylMesh.position.set(tx, 3.4, tz);
    aquaRoot.add(cylMesh);
    cyl(arch, 0x1a2744, tx, 0.4, tz, 3.0, 0.8);
    aquaBlock(tx, tz, 2.9, 2.9);
    // 每座塔内放 2 只发光漂浮水母（共享几何与材质，零冗余显存！）
    for (let k = 0; k < 2; k++) {
      const jm = group(aquaRoot);
      const jMat = jellyMats[i % jellyMats.length];
      const dome = new T.Mesh(jDomeGeo, jMat);
      dome.scale.set(1 - k * 0.22, (1 - k * 0.22) * 0.65, 1 - k * 0.22);
      jm.add(dome);
      for (let t = 0; t < 4; t++) {
        const ta = (t / 4) * TAU;
        const ten = new T.Mesh(jTenGeo, jMat);
        ten.position.set(cos(ta) * 0.16, -0.42, sin(ta) * 0.16);
        jm.add(ten);
      }
      jellyTowers.push({ m: jm, x: tx, z: tz, y0: 2.2 + k * 2.1, ph: i * 1.1 + k * 2.7, cylMesh });
    }
  }

  // ---------------- 5. 极地白鲸剧场大池（东翼 x=41, z=3） ----------------
  const belugaPool = new T.Mesh(new T.BoxGeometry(16, 6.2, 20), waterMat(0x4bc3e6, 0.25));
  belugaPool.position.set(50, 3.4, 3);
  aquaRoot.add(belugaPool);
  box(arch, 0x14334d, 50, 0.45, 3, 16.6, 0.9, 20.6, 0.08);
  flat(arch, 0xbfefff, 50, 0.92, 3, 15.6, 0.08, 19.6);
  aquaBlock(50, 3, 16.4, 20.4);
  sign(arch, "🐳 极地白鲸剧场 · 小白与浪浪", 41.5, 6.8, 3, 6.8, 0.76, "#144969", "#eefbff").rotation.y = -P / 2;
  const belugas = [
    { m: buildBeluga(aquaRoot, 1.05), cx: 50, cz: 3, rx: 4.8, rz: 7.2, y: 3.4, spd: 0.34, ph: 0 },
    { m: buildBeluga(aquaRoot, 0.82), cx: 50, cz: 3, rx: 4.0, rz: 5.8, y: 2.3, spd: -0.38, ph: 2.8 },
  ];

  // ---------------- 6. 入口全景玻璃扶梯大厅（位于东侧入口，不挡中央鲸鲨巨幕视线） & 活体捐赠珊瑚展缸 ----------------
  const esc = group(aquaRoot, 22, 0, 12.2, P);
  box(esc, 0x1b4c6b, 0, 2.0, 0, 5.4, 4.0, 2.0, 0.12);
  box(esc, 0x58cbe6, 0, 2.0, 1.05, 4.2, 3.2, 0.2, 0.05, "glass");
  sign(esc, "↑ 玻璃扶梯 · 返回地面", 0, 4.3, 1.12, 5.2, 0.68, "#195c6e", "#fff8de");
  aquaBlock(22, 12.2, 5.4, 2.2);
  // 左右两座活体捐赠珊瑚展缸（同步展示玩家钓起并捐赠的 10 种白沙水产！）
  for (const sx of [-16, 10]) {
    box(arch, 0x15364d, sx, 0.45, 11.8, 11.2, 0.9, 3.4, 0.06);
    const dt = new T.Mesh(new T.BoxGeometry(10.8, 3.6, 3.0), waterMat(0x36bdd6, 0.26));
    dt.position.set(sx, 2.7, 11.8);
    aquaRoot.add(dt);
    aquaBlock(sx, 11.8, 11.2, 3.4);
  }
  const donatedGroup = group(aquaRoot);
  kiln(arch);

  aquaState = {
    sharks, mantas, school, schoolInst, bubbles, bubbleInst, turtles, jellyTowers, belugas,
    donatedGroup, donatedFish: [], donatedKey: "",
    jellyPalette: 0,
  };
}

function syncUnderwaterDonated() {
  if (!aquaState || !aquaState.donatedGroup) return;
  const list = state.aquarium || [];
  const sig = list.join(",");
  if (sig === aquaState.donatedKey) return;
  aquaState.donatedKey = sig;
  while (aquaState.donatedGroup.children.length) aquaState.donatedGroup.remove(aquaState.donatedGroup.children[0]);
  aquaState.donatedFish.length = 0;
  list.forEach((id, idx) => {
    const sp = aquaInfo(id);
    if (!sp) return;
    const side = idx % 2 === 0 ? -16 : 10;
    for (let c = 0; c < 2; c++) {
      const m = buildFishMesh(aquaState.donatedGroup, sp);
      m.scale.setScalar(1.35);
      aquaState.donatedFish.push({ m, cx: side, cz: 11.8, rx: 4.8, rz: 0.95, y: 2.2 + (idx % 3) * 0.65, ph: idx * 1.7 + c * 3.1, spd: 0.48 + (idx % 3) * 0.14 });
    }
  });
}

function aquaOptions() {
  if (!aquaState || !state.inAqua) return [];
  const list = [];
  if (hypot(state.x - 22, state.z - 9.8) < 5.0)
    list.push({ x: 22, z: 11.5, name: "乘玻璃扶梯 · 返回白沙河地面", fn: exitAquariumWorld });
  if (hypot(state.x, state.z + 11.2) < 10)
    list.push({
      x: 0, z: -12, name: "🐋 坐下静静观赏 40 米鲸鲨巨幕",
      fn: () => {
        seat = true;
        standPoint = { x: state.x, z: state.z, outdoor: true };
        state.x = 0; state.z = -9.2; state.facing = P;
        pose("sit", 10000);
        tell("坐在鲸鲨巨幕前听深海呼吸…静坐 8 秒自动进入发呆环绕模式（E 起身）", 4.5);
      },
    });
  if (hypot(state.x, state.z - 41) < 6.5)
    list.push({
      x: 0, z: 41, name: "🌊 在白沙河心水底圆厅许愿",
      fn: () => {
        fx("card");
        pose("wave", 2.2);
        tell("抬头望见头顶白沙河面波光粼粼，海龟与魔鬼鱼正从你头顶温柔滑过 ✨", 4.5);
      },
    });
  if (hypot(state.x + 41, state.z - 3) < 14)
    list.push({
      x: -41, z: 3, name: "🪼 切换水母万花筒殿堂灯效",
      fn: () => {
        aquaState.jellyPalette = (aquaState.jellyPalette + 1) % 4;
        const cols = [0xff8ed6, 0x72e2ff, 0xffe078, 0xb596ff];
        const names = ["梦幻珊瑚粉", "深海极光蓝", "暖柚琥珀金", "星夜梦幻紫"];
        const target = cols[aquaState.jellyPalette];
        aquaState.jellyTowers.forEach((j, idx) => j.cylMesh.material.color.setHex(idx % 2 ? target : cols[(aquaState.jellyPalette + 1) % 4]));
        fx("bell");
        tell(`水母万花筒已切换为「${names[aquaState.jellyPalette]}」主题光影！`);
      },
    });
  if (hypot(state.x - 36, state.z - 3) < 10)
    list.push({
      x: 41, z: 3, name: "🐳 跟极地白鲸「小白与浪浪」互动",
      fn: () => {
        aquaState.belugas.forEach((b) => (b.m.happyUntil = elapsed + 4.5));
        pose("wave", 2.2);
        fx("card");
        tell("雪白圆润的白鲸「小白与浪浪」游到玻璃前点头微笑，吐出一串发光泡泡圈！", 4.4);
      },
    });
  if (hypot(state.x - 12, state.z - 8) < 7 || hypot(state.x + 12, state.z - 8) < 7)
    list.push({ x: state.x, z: 10, name: "🐟 捐赠水产 / 查看白沙水族图鉴", fn: openAquarium });
  return list;
}

function tickAquariumWorld(dt) {
  if (!aquaState || !state.inAqua) return;
  syncUnderwaterDonated();
  const t = elapsed;
  // 1. 巨型鲸鲨优雅巡游
  for (const s of aquaState.sharks) {
    const a = t * s.spd + s.ph;
    const x = cos(a) * s.r * 1.45, z = s.cz + sin(a) * s.r * 0.52;
    at(s.m, x, s.y + sin(t * 0.6 + s.ph) * 0.45, z);
    const vx = -sin(a) * s.r * 1.45 * s.spd, vz = cos(a) * s.r * 0.52 * s.spd;
    s.m.rotation.y = atan2(vx, vz);
    s.m.userData.tail.rotation.y = 0.22 * sin(t * 2.2 + s.ph);
    s.m.userData.fin.rotation.y = 0.28 * sin(t * 2.2 + s.ph - 0.6);
  }
  // 2. 巨型蝠鲼（魔鬼鱼）波浪振翅滑翔
  for (const mt of aquaState.mantas) {
    const a = t * mt.spd + mt.ph;
    const x = mt.cx + cos(a) * mt.rx, z = mt.cz + sin(a) * mt.rz;
    at(mt.m, x, mt.y + sin(t * 0.9 + mt.ph) * 0.5, z);
    mt.m.rotation.y = atan2(-sin(a) * mt.rx * mt.spd, cos(a) * mt.rz * mt.spd);
    for (const [w, s] of mt.m.userData.wings) w.rotation.z = s * 0.32 * sin(t * 2.8 + mt.ph);
  }
  // 3. 120 尾深海鱼群 InstancedMesh 合批游动（巨幕厅风暴 + 360° 隧道环游，零 GC 分配）
  if (aquaState.schoolInst) {
    const scList = aquaState.school;
    for (let i = 0; i < scList.length; i++) {
      const f = scList[i];
      const a = t * f.spd * f.dir + f.ph;
      const fx = f.cx + cos(a) * f.rx;
      const fz = f.cz + sin(a) * f.rz;
      const fy = f.y + sin(t * 1.6 + f.ph) * 0.32;
      const vx = -sin(a) * f.rx * f.dir, vz = cos(a) * f.rz * f.dir;
      _fishPos.set(fx, fy, fz);
      _fishEuler.set(0, atan2(vx, vz) + 0.15 * sin(t * 7.5 + f.ph), 0);
      _fishQuat.setFromEuler(_fishEuler);
      _fishScale.setScalar(f.sc);
      _fishMat4.compose(_fishPos, _fishQuat, _fishScale);
      aquaState.schoolInst.setMatrixAt(i, _fishMat4);
    }
    aquaState.schoolInst.instanceMatrix.needsUpdate = true;
  }
  // 4. 发光上升气泡柱（InstancedMesh 零 GC 单批更新）
  if (aquaState.bubbleInst) {
    _fishQuat.identity();
    for (let i = 0; i < aquaState.bubbles.length; i++) {
      const b = aquaState.bubbles[i];
      const py = ((t * 1.6 + b.ph * 2.5) % 9.5) + 0.8;
      _fishPos.set(b.x + sin(t * 2 + b.ph) * 0.25, py, b.z);
      _fishScale.setScalar(b.sc);
      _fishMat4.compose(_fishPos, _fishQuat, _fishScale);
      aquaState.bubbleInst.setMatrixAt(i, _fishMat4);
    }
    aquaState.bubbleInst.instanceMatrix.needsUpdate = true;
  }
  // 5. 海底隧道与河心圆厅绿海龟
  for (const tu of aquaState.turtles) {
    const a = t * tu.spd + tu.ph;
    const x = tu.cx + cos(a) * tu.rx, z = tu.cz + sin(a) * tu.rz;
    at(tu.m, x, tu.y + sin(t * 0.8 + tu.ph) * 0.35, z);
    tu.m.rotation.y = atan2(-sin(a) * tu.rx * tu.spd, cos(a) * tu.rz * tu.spd);
    for (const [fl, s] of tu.m.userData.flippers) fl.rotation.z = s * 0.38 * sin(t * 2.6 + tu.ph);
  }
  // 6. 水母万花筒优雅脉动
  for (const j of aquaState.jellyTowers) {
    const pulse = 1 + 0.14 * sin(t * 2.2 + j.ph);
    j.m.scale.set(pulse, 1 / pulse, pulse);
    at(j.m, j.x + sin(t * 0.7 + j.ph) * 0.35, j.y0 + sin(t * 0.85 + j.ph) * 0.65, j.z + cos(t * 0.7 + j.ph) * 0.35);
  }
  // 7. 极地白鲸游动与贴窗互动
  for (const b of aquaState.belugas) {
    const happy = t < b.m.happyUntil;
    const a = t * (happy ? b.spd * 1.4 : b.spd) + b.ph;
    const x = happy ? 44.2 : b.cx + cos(a) * b.rx;
    const z = happy ? 3 + sin(t * 2 + b.ph) * 2.2 : b.cz + sin(a) * b.rz;
    at(b.m, x, b.y + sin(t * 1.4 + b.ph) * 0.35, z);
    b.m.rotation.y = happy ? -P / 2 : atan2(-sin(a) * b.rx * b.spd, cos(a) * b.rz * b.spd);
    b.m.userData.tail.rotation.x = 0.28 * sin(t * (happy ? 6 : 3.2) + b.ph);
  }
  // 8. 玩家捐赠活体水产展缸
  for (const f of aquaState.donatedFish) {
    const a = t * f.spd + f.ph;
    const x = f.cx + cos(a) * f.rx, z = f.cz + sin(a) * f.rz;
    at(f.m, x, f.y + sin(t * 1.3 + f.ph) * 0.32, z);
    f.m.rotation.y = atan2(-sin(a) * f.rx, cos(a) * f.rz);
  }
}
