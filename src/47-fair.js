// 白沙河南岸 · 东岸租屋北侧。楼墙从 z=109 起，河岸在 z=98。
// 避开 x=127 的晾架、(137,100) 的树和东侧花床，沿堤保留东西向步道。
const fairWheel = { name: "柚灯摩天轮", x: 143, z: 105.35, gate: { x: 143, z: 102 }, seats: [] };
const fairRound = { name: "旋转木马", x: 131.7, z: 102, gate: { x: 132, z: 106 }, seats: [] };
const fairHub = 14.35, fairRadius = 11.45;
let fairRide = null, fairRoot;
const fairLight = new T.MeshBasicMaterial({ vertexColors: true });
const fairGold = 0xffc35c, fairCoral = 0xe96550, fairJade = 0x247c7b;
const fairPalette = [fairGold, 0xff8976, 0x69e5cd, 0xffdfa1];

// 每组灯珠与所属刚体一起合批。仅调整共享发光材质，不逐灯更新或添加点光源。
function fairFinish(p, bulbs) {
  kiln(bulbs);
  bulbs.traverse(o => { if (o.isMesh) o.material = fairLight; });
  kiln(p);
  p.traverse(o => { if (o.isMesh) o.castShadow = false; });
}

function fairCabin(parent, i, x, y) {
  const pivot = group(parent, x, y, 0);
  const p = group(pivot, 0, -2.36, 0);
  const trim = [fairCoral, fairJade, 0xe68b34, 0xb84d54][i % 4];
  const bulbs = group(p);
  // 柚皮裙板、敞窗、软垫和脚踏；座位朝北，车顶在吊轴下方。
  cyl(p, trim, 0, -.067, 0, 1.67, .13, 1.08, "clay", 24);
  const shell = memo("fairBasket", () => new T.CylinderGeometry(1.03, .89, .4, 24, 1, true));
  mesh(p, shell, trim, 0, .19, 0, 1, 1, 1);
  const band = memo("fairBand", () => new T.CylinderGeometry(1, 1.03, .25, 24, 1, true));
  mesh(bulbs, band, i % 2 ? 0xff953a : 0xffb359, 0, .5, 0, 1, 1, 1);
  ring(p, trim, 0, .38, 0, 1, .044, true);
  ring(p, trim, 0, .64, 0, 1.01, .063, true);
  ring(p, fairGold, 0, .36, 0, 1.015, .033, true);
  box(p, trim, 0, .435, .14, 1.47, .15, .54, .07);
  box(p, linen, 0, .235, -.22, .72, .1, .34);
  box(p, oak, 0, .19, .14, 1.14, .39, .43);
  for (let j = 0; j < 12; j++) {
    const a = j * TAU / 12;
    rod(p, trim, [.89 * sin(a), 0, .89 * cos(a)], [sin(a), .64, cos(a)], .043);
  }
  for (const s of [-1, 1]) {
    for (const t of [-1, 1])
      cyl(p, trim, s * .95, 1.35, t * .26, .075, 1.48);
    ball(bulbs, 0xffedaa, s * .95, 1.98, -.26, .14);
    ball(p, green, s * .21, 2.24, -.27, .59, .12, .25).rotation.z = s * .28;
  }
  // 中央拱顶空出兔耳帽的高度。
  mesh(p, memo("fairEaves", () => new T.CylinderGeometry(.54, 1.14, .25, 24, 1, true)),
    trim, 0, 2.145, 0, 1, 1, 1);
  cyl(p, yolk, 0, 2.285, 0, 1.1, .04, .94, "clay", 24);
  ring(bulbs, 0xffda85, 0, 2.015, 0, 1.1, .044, true);
  rod(p, bark, [0, 2.36, -1.34], [0, 2.36, 1.34], .14);
  for (const s of [-1, 1]) ball(bulbs, fairGold, 0, 2.36, s * 1.36, .31);
  fairFinish(p, bulbs);
  return { pivot, anchor: group(p, 0, 0, .13, P) };
}

function buildFairWheel(root) {
  const w = fairWheel, p = group(root, w.x, 0, w.z);
  const lights = group(p);
  // 静止基座和前后两副 A 架在轮辋外侧，支脚之间封闭低空扫掠区。
  box(p, fairJade, 0, .12, 0, 14.6, .22, 4.48, .1);
  box(p, oak, 0, .25, 0, 14.4, .08, 4.38, .04, "wood");
  block(w.x, w.z, 14.6, 4.48);
  for (const side of [-1, 1]) {
    const z = side * 1.87;
    for (const s of [-1, 1]) {
      box(p, fairCoral, s * 6, .58, z, 1.39, .69, .72, .12);
      rod(p, fairJade, [s * 6, .6, z], [0, fairHub, z], .61, .65);
      rod(p, cream, [s * 6, .6, z + side * .26], [0, fairHub, z + side * .19], .15);
      for (let j = 1; j < 15; j++)
        ball(lights, fairGold, s * 6 * (1 - j / 15), mix(.6, fairHub, j / 15), z + side * .31, .115);
      for (let j = 0; j < 4; j++) {
        const x = s * (3.55 + j * 1.13);
        cyl(p, fairJade, x, .72, side * 2.12, .1, .89);
        ball(lights, fairGold, x, 1.2, side * 2.12, .18);
      }
      flat(p, cream, 5.25 * s, .92, side * 2.12, 3.44, .1, .1);
    }
    const badge = group(p, 0, fairHub, side * 2.21, side > 0 ? 0 : P);
    ball(badge, fairJade, 0, 0, 0, 3.34, 3.34, .62);
    ring(badge, cream, 0, 0, .2, 1.47, .09);
    ball(lights, 0xff9a2a, 0, fairHub - .12, side * 2.54, 2.05, 1.82, .41);
    ball(badge, mint, .38, .77, .37, 1.12, .43, .22).rotation.z = .45;
    for (const s of [-1, 1]) {
      ball(badge, bark, .35 * s, -.13, .54, .135, .2, .09);
      ball(badge, rose, .57 * s, -.35, .51, .31, .15, .08);
    }
    for (let j = 0; j < 20; j++)
      ball(lights, fairGold, 1.31 * sin(j * P / 10), fairHub + 1.31 * cos(j * P / 10), side * 2.53, .13);
  }
  rod(p, fairJade, [0, fairHub, -2.1], [0, fairHub, 2.1], .88);
  const board = group(p, 4.55, 1.95, -2.19, P);
  sign(board, "柚灯摩天轮", 0, 0, 0, 3.4, .73, "#a74135");
  for (const i of [-1, 1]) cyl(board, bark, i * 1.36, -.91, 0, .1, 1.64);
  fairFinish(p, lights);

  const drum = w.rotor = group(p, 0, fairHub, 0), bulbs = group(drum);
  for (const s of [-1, 1]) {
    const z = s * 1.28;
    ring(drum, fairCoral, 0, 0, z, fairRadius, .15);
    // 靠河一侧只保留外圈，辐条和斜撑落在背轮，给前窗留出完整视野。
    for (let j = 0; j < 96; j++) {
      const a = j * TAU / 96;
      ball(bulbs, fairPalette[Math.floor(j / 4) % 4], 11.43 * sin(a), -11.43 * cos(a), z + s * .17, .22);
    }
    if (s < 0) continue;
    ring(drum, cream, 0, 0, z, 10.68, .087);
    ring(bulbs, 0xf39551, 0, 0, z + s * .11, 10.68, .038);
    ring(drum, fairGold, 0, 0, z, 4.08, .086);
    for (let j = 0; j < 24; j++) {
      const a = (j + .5) * TAU / 24, b = a + TAU / 24;
      const point = (r, t) => [r * sin(t), -r * cos(t), z];
      rod(drum, j % 2 ? cream : fairJade, [0, 0, z], point(fairRadius, a), .104);
      rod(drum, linen, point(10.68, a), point(fairRadius, b), .076);
      ball(bulbs, fairGold, ...point(4.08, a), .22);
    }
  }
  fairFinish(drum, bulbs);
  // 合批完成后再挂独立的吊舱，不能将吊舱烘焙进转轮。
  for (let i = 0; i < 12; i++) {
    const a = TAU * i / 12;
    w.seats.push(fairCabin(drum, i, fairRadius * sin(a), -fairRadius * cos(a)));
  }
}

function fairPony(parent, i) {
  const p = group(parent, 0, 0, 0, P / 2), bulbs = group(p);
  const coat = [milk, 0xf2bb84, 0xffddd1][i % 3], mane = [oak, bark, fairCoral][i % 3];
  const trim = i % 2 ? fairCoral : fairJade;
  ball(p, coat, 0, 0, 0, .46, .5, 1.16);
  ball(p, trim, 0, .17, -.09, .53, .22, .58);
  ball(p, maroon, 0, .255, -.09, .45, .12, .43);
  ball(p, mane, 0, -.09, -.63, .28, .6, .26).rotation.x = -.56;
  ball(p, coat, 0, .34, .47, .35, .86, .4).rotation.x = .26;
  ball(p, coat, 0, .71, .59, .44, .45, .54);
  ball(p, 0xf5b897, 0, .62, .835, .39, .28, .32);
  for (let j = 0; j < 5; j++) ball(p, mane, 0, .32 + .13 * j, .29 + j * .039, .33, .24, .21);
  for (const s of [-1, 1]) {
    ball(p, coat, .13 * s, .942, .54, .13, .26, .14).rotation.z = -s * .3;
    ball(p, ink, .196 * s, .745, .65, .073);
    ball(p, rose, .196 * s, .652, .623, .085, .052, .085);
    ball(bulbs, fairGold, .196 * s, .46, .49, .088);
    for (const t of [-1, 1]) {
      const z = t * .39 + s * .12;
      rod(p, coat, [s * .135, -.07, t * .32], [s * .145, -.53, z], .16, .72);
      ball(p, mane, s * .145, -.55, z, .18, .15, .21);
      ball(bulbs, fairGold, s * .23, .13, t * .13 - .09, .067);
    }
  }
  fairFinish(p, bulbs);
  return { pivot: p, anchor: group(p, 0, -.20, -.12) };
}

function buildFairRound(root) {
  const w = fairRound, base = group(root, w.x, 0, w.z);
  cyl(base, fairJade, 0, .14, 0, 5.66, .25, 1, "wood", 40);
  block(w.x, w.z, 5.66, 5.66);
  const p = w.rotor = group(base), top = group(p, 0, .32, 0), bulbs = group(top);
  cyl(p, oak, 0, .31, 0, 5.54, .17, 1, "wood", 40);
  ring(p, cream, 0, .37, 0, 2.74, .05, true);
  cyl(p, fairCoral, 0, 2.07, 0, .92, 3.42);
  for (const y of [.56, 3.25]) cyl(p, fairGold, 0, y, 0, 1.25, .23);
  // 拼色帐篷、扇贝花边、柚子风向标。
  for (let i = 0; i < 18; i++) {
    const a = i * TAU / 18, g = group(top, 0, 0, 0, a);
    const c = i % 2 ? cream : fairCoral;
    mesh(g, memo("fairTent", () => new T.CylinderGeometry(.28, 3, 1.06, 3, 1, true, -P / 18, TAU / 18)),
      c, 0, 4.19, 0, 1, 1, 1);
    ball(g, c, 0, 3.59, 2.89, 1.06, .54, .22);
    ball(bulbs, fairPalette[i % 4], 2.99 * sin(a), 3.52, 2.99 * cos(a), .161);
    cyl(g, cream, 0, 1.81, .46, .066, 3.02);
  }
  cyl(top, fairJade, 0, 3.55, 0, 5.89, .23, 1, "clay", 40);
  ring(bulbs, fairGold, 0, 3.75, 0, 2.83, .047, true);
  ball(bulbs, fairGold, 0, 4.93, 0, .68, .61, .68);
  ball(top, green, .18, 5.24, 0, .53, .17, .24).rotation.z = .44;
  const arms = [];
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6;
    const arm = group(p, 1.93 * sin(a), 0, 1.93 * cos(a), a);
    cyl(arm, fairGold, .46, 2.05, 0, .059, 3.45);
    arms.push(arm);
  }
  fairFinish(p, bulbs);
  arms.forEach((arm, i) => w.seats.push(fairPony(arm, i)));
}

function initFair() {
  fairRoot = group(outside);
  buildFairWheel(fairRoot);
  buildFairRound(fairRoot);
  const plaza = group(fairRoot), bulbs = group(plaza);
  for (const w of [fairWheel, fairRound]) {
    const { x, z } = w.gate;
    box(plaza, 0xe6b780, x, .037, z, 5.6, .067, 2.04, .028, "paving");
    for (const s of [-1, 1]) {
      flat(plaza, fairCoral, x + s * 2.45, .074, z, .11, .006, 2);
      for (let j = -1; j <= 1; j++)
        flat(plaza, cream, x + s * 1.79, .075, z + j * .58, .31, .006, .31).rotation.y = P / 4;
    }
    ring(plaza, cream, x, .069, z, .79, .011, true);
  }
  sign(plaza, "旋转木马", 131.7, 3.89, 105.11, 2.83, .58, "#9c463e");
  for (const s of [-1, 1]) ball(bulbs, fairGold, 131.7 + 1.54 * s, 3.91, 105.1, .25);
  const signpost = group(plaza, 138.85, 0, 103.22, P);
  cyl(signpost, bark, 0, 1.08, 0, .18, 2.19);
  sign(signpost, "白沙滨水游园广场", 0, 1.89, .14, 3.18, .64);
  ball(bulbs, fairGold, 138.85, 2.41, 103.22, .43);
  block(138.85, 103.22, .25, .25);
  fairFinish(plaza, bulbs);
  // 乘坐中拦截起跳与切镜，实体键、触控快捷键共用，保留原有 K 和菜单处理。
  addEventListener("keydown", e => {
    if (!fairRide || paper.open) return;
    if (e.code === "Space") {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (e.code !== "KeyV") return;
    e.stopImmediatePropagation();
    if (e.repeat) return;
    const r = fairRide;
    r.camera = r.camera === r.inside ? r.orbit : r.inside;
    invalidateCamera();
    tell(r.camera === r.inside ? "观景视角 · 拖动环顾" : "环绕跟随");
  });
}

function fairAvailable() {
  return !state.inRoom && !state.layer && !state.upper && !state.inPark && !state.inAqua &&
    !ride && !aboard && !seat && !slice && !vista && !lens;
}
function fairOption() {
  if (fairRide) return { k: "E", name: "返回站台　·　V 切换观景", fn: leaveFair };
  if (!fairAvailable() || jump) return;
  const w = [fairWheel, fairRound].find(w => distance(w.gate) < 2.15);
  if (w) return { k: "E", name: "乘坐" + w.name, fn: () => boardFair(w) };
}
function fairCamera(mode, yaw, pitch) {
  return {
    mode, yaw, zoom: 10,
    get tilt() { return pitch; },
    set tilt(value) { if (!state.camLock) pitch = value; },
  };
}
function boardFair(w) {
  if (fairRide || !fairAvailable() || jump || distance(w.gate) >= 2.15) return;
  const wheel = w === fairWheel;
  // 选择最接近站台的实体，不重置全轮相位。锁定同一个局部坐标系直至下车。
  w.rotor.updateWorldMatrix(true, true);
  const seat = w.seats.reduce((a, b) =>
    (wheel ? b.anchor.matrixWorld.elements[13] < a.anchor.matrixWorld.elements[13]
      : distanceToGate(b) < distanceToGate(a)) ? b : a);
  function distanceToGate(s) {
    const m = s.anchor.matrixWorld.elements;
    return hypot(m[12] - w.gate.x, m[14] - w.gate.z);
  }
  const orbit = fairCamera(0, wheel ? P + .36 : .47, wheel ? .19 : .24);
  fairRide = {
    w, seat, orbit, camera: orbit,
    inside: fairCamera(3, wheel ? .89 : 0, wheel ? .24 : .12),
    landing: { ...w.gate, facing: wheel ? P : 0 },
  };
  auto = false;
  routePath = [];
  jump = vY = until = 0;
  invalidateCamera();
  syncFairRider(.1);
  fx("bell");
  tell(w.name + " · V 切换观景，E 返回站台");
}
function detachFair() {
  if (fairRide?.legs) for (const leg of fairRide.legs) leg.rotation.z = 0;
  fairRide = null;
}
function leaveFair() {
  const { landing } = fairRide;
  detachFair();
  auto = false;
  routePath = [];
  jump = vY = until = 0;
  locate(landing.x, landing.z);
  state.facing = landing.facing;
  invalidateCamera();
  at(hero, state.x, footY(state.x, state.z) + .081, state.z);
  hero.rotation.y = state.facing;
  hero.act(elapsed, 0, .1);
  hero.visible = state.mode !== 3;
  save();
  tell("已回到白沙滨水游园广场");
}
function syncFairRider(dt) {
  const { anchor } = fairRide.seat;
  anchor.getWorldPosition(hero.position);
  state.x = hero.position.x;
  state.z = hero.position.z;
  const m = anchor.matrixWorld.elements;
  hero.rotation.y = state.facing = atan2(m[8], m[10]);
  hero.act(elapsed, 0, dt, "sit");
  if (fairRide.w === fairRound && fairRide.rider !== hero) {
    // citizen 的坐姿将双腿前伸。沿髋关节向两侧分开，让靴子落在鞍外。
    fairRide.rider = hero;
    fairRide.legs = [];
    hero.traverse(joint => {
      if (joint.isGroup && joint.rotation.x < -1.5 && joint.position.y === 0) {
        joint.rotation.z = Math.sign(joint.position.x) * 1.06;
        fairRide.legs.push(joint);
      }
    });
  }
}
function tickFair(dt) {
  if (fairRide && !fairAvailable()) leaveFair();
  fairRoot.visible = !state.inRoom && !state.layer && !state.inPark && !state.inAqua &&
    (vista || slice || !!lens || distance(fairWheel, aboard || state) < 158);
  if (!fairRoot.visible) return;
  // 直接由绝对相位求值，不累积增量。父轮 Rz(θ) × 吊轴 Rz(-θ) 恒为单位旋转。
  const angle = elapsed * TAU / 48;
  fairWheel.rotor.rotation.z = angle;
  for (const s of fairWheel.seats) s.pivot.rotation.z = -angle;
  const turn = elapsed * TAU / 18;
  fairRound.rotor.rotation.y = turn;
  fairRound.seats.forEach((s, i) => {
    s.pivot.position.y = 1.29 + .19 * sin(turn * 5 + i * P);
  });
  fairLight.color.setScalar(.62 + 1.25 * glowU.value);
  if (fairRide) syncFairRider(dt);
}
