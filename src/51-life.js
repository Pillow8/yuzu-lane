const shelters = [];
function parasol(i) {
  let q = group(people);
  cyl(q, bark, 0.251, 1.376, 0, 0.033, 1.33);
  cyl(q, [rose, teal, yolk][i % 3], 0, 2.073, 0, 1.54, 0.34, 0.11, "felt", 10);
  for (let j = 0; j < 10; j++)
    ball(
      q,
      [rose, teal, yolk][i % 3],
      0.651 * cos((j * TAU) / 10),
      1.91,
      0.651 * sin((j * TAU) / 10),
      0.48,
      0.161,
      0.476,
    );
  batch(q);
  return q;
}

for (let n of npc) shelters[n.id] = parasol(n.id);
// 主角专属手作「小柚子雨伞」（雨天在城市与湿地绿洲步行时自动撑起，进室内/骑车/坐游乐设施自动优雅收起）
const heroParasol = (function buildHeroParasol() {
  const q = group(scene);
  cyl(q, bark, 0.24, 1.38, 0.04, 0.034, 1.34);
  cyl(q, 0x2c8379, 0, 2.08, 0, 1.62, 0.36, 0.12, "felt", 12);
  for (let j = 0; j < 12; j++) {
    const col = j % 2 ? 0xfff5d6 : 0x2c8379;
    ball(q, col, 0.68 * cos((j * TAU) / 12), 1.92, 0.68 * sin((j * TAU) / 12), 0.44, 0.16, 0.44);
  }
  ball(q, yolk, 0, 2.32, 0, 0.2, 0.18, 0.2);
  ball(q, leaf, 0.09, 2.42, 0.02, 0.12, 0.06, 0.08).rotation.z = 0.45;
  batch(q);
  q.visible = false;
  return q;
})();
const drops = new T.BufferGeometry(),
  drips = new Float32Array(840 * 6);
drops.setAttribute("position", new T.BufferAttribute(drips, 3));
const shower = new T.LineSegments(
  drops,
  new T.LineBasicMaterial({
    color: 0xdff6ff,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  }),
);
shower.frustumCulled = false;
scene.add(shower);
// 雨天地面与河面动态扩散涟漪（40 枚 InstancedMesh 仅 1 DrawCall，零 GC）
const rippleCount = 40;
const rippleInst = new T.InstancedMesh(
  memo("rainRipple", () => new T.RingGeometry(0.16, 0.24, 14).rotateX(-P / 2)),
  new T.MeshBasicMaterial({ color: 0xe6f8ff, transparent: true, opacity: 0.42, depthWrite: false }),
  rippleCount,
);
rippleInst.instanceMatrix.setUsage(T.DynamicDrawUsage);
rippleInst.frustumCulled = false;
rippleInst.visible = false;
scene.add(rippleInst);
const _ripMat = new T.Matrix4(),
  _ripPos = new T.Vector3(),
  _ripQuat = new T.Quaternion(),
  _ripSc = new T.Vector3(),
  _ripEul = new T.Euler(),
  _ripCol = new T.Color();

// 动森脚步小粉尘 & 落地/推门弹跳烟云（单批 24 枚零 GC InstancedMesh，仅 +1 DrawCall）
const PUFF_MAX = 24;
const puffMat = new T.MeshLambertMaterial({ color: 0xffffff });
puffMat.onBeforeCompile = curvePlainShader;
const puffInst = new T.InstancedMesh(
  memo("cozyPuff", () => new T.SphereGeometry(0.14, 9, 7)),
  puffMat,
  PUFF_MAX,
);
puffInst.instanceMatrix.setUsage(T.DynamicDrawUsage);
puffInst.frustumCulled = false;
puffInst.visible = false;
scene.add(puffInst);
const puffPool = Array.from({ length: PUFF_MAX }, () => ({
  life: 0,
  dur: 0.45,
  x: 0,
  y: 0,
  z: 0,
  vx: 0,
  vy: 0,
  vz: 0,
  s: 1,
  col: 0xfff5e0,
}));
let puffCursor = 0;
function spawnPuff(x, y, z, count = 2, spread = 0.24, col = 0xfff5e0, scale = 1) {
  for (let i = 0; i < count; i++) {
    const p = puffPool[puffCursor];
    puffCursor = (puffCursor + 1) % PUFF_MAX;
    const ang = rand() * TAU;
    const spd = (0.35 + rand() * 0.65) * spread;
    p.life = 0.001;
    p.dur = 0.36 + rand() * 0.22;
    p.x = x + cos(ang) * 0.1;
    p.y = y + 0.08 + rand() * 0.06;
    p.z = z + sin(ang) * 0.1;
    p.vx = cos(ang) * spd;
    p.vy = 0.52 + rand() * 0.38;
    p.vz = sin(ang) * spd;
    p.s = (0.72 + rand() * 0.56) * scale;
    p.col = col;
  }
}

// 动森四季树梢微风漂浮花瓣 / 蒲公英绒毛 / 秋枫落叶 / 冬日轻雪（单批 36 枚零 GC InstancedMesh，仅 +1 DrawCall）
const BREEZE_MAX = 36;
const breezeMat = new T.MeshLambertMaterial({ color: 0xffffff, side: T.DoubleSide });
breezeMat.onBeforeCompile = curvePlainShader;
const breezeInst = new T.InstancedMesh(
  memo("breezePetal", () => {
    const g = new T.PlaneGeometry(0.16, 0.11, 2, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i);
      pos.setZ(i, 0.025 * (px * px * 28 - py * py * 12));
    }
    g.computeVertexNormals();
    return g;
  }),
  breezeMat,
  BREEZE_MAX,
);
breezeInst.instanceMatrix.setUsage(T.DynamicDrawUsage);
breezeInst.frustumCulled = false;
breezeInst.visible = false;
scene.add(breezeInst);
let lastBreezeSeason = -1;
function updateCozyParticles(dt, openAir, rain) {
  // 1. 脚步与落地粉尘粒子
  let activePuffs = 0;
  for (let i = 0; i < PUFF_MAX; i++) {
    const p = puffPool[i];
    if (p.life <= 0) continue;
    p.life += dt;
    if (p.life >= p.dur) {
      p.life = 0;
      continue;
    }
    const u = p.life / p.dur;
    p.x += p.vx * dt;
    p.y += p.vy * dt * (1 - u * 0.65);
    p.z += p.vz * dt;
    const sc = p.s * sin(u * P) * (1.15 - 0.35 * u);
    _ripPos.set(p.x, p.y, p.z);
    _ripQuat.identity();
    _ripSc.set(sc, sc * 0.85, sc);
    _ripMat.compose(_ripPos, _ripQuat, _ripSc);
    puffInst.setMatrixAt(activePuffs, _ripMat);
    puffInst.setColorAt(activePuffs, _ripCol.setHex(p.col));
    activePuffs++;
  }
  puffInst.count = activePuffs;
  puffInst.visible = activePuffs > 0;
  if (activePuffs > 0) {
    puffInst.instanceMatrix.needsUpdate = true;
    if (puffInst.instanceColor) puffInst.instanceColor.needsUpdate = true;
  }

  // 2. 树梢与微风四季漂浮粒子（晴天/多云露天城内与绿洲自动飘落）
  const showBreeze = openAir && !rain && activeCamera().mode !== 3;
  breezeInst.visible = showBreeze;
  if (!showBreeze) return;
  const cx = aboard ? aboard.x : state.x;
  const cz = aboard ? aboard.z : state.z;
  const baseY = state.inPark && typeof oasisFootY === "function" ? oasisFootY(cx, cz) : terrain(cx, cz);
  const ssn = state.season || 0;
  if (lastBreezeSeason !== ssn) {
    lastBreezeSeason = ssn;
    const pals = [
      [0xfff8dc, 0xffe8a3, 0xd8f0b8], // 夏：蒲公英白绒与金光花粉
      [0xffc6d6, 0xffe4ec, 0xf8a7be], // 春：柔和樱粉花瓣
      [0xf2934b, 0xe86d42, 0xf5c452], // 秋：金橙红枫落叶
      [0xf5fbff, 0xe4f3ff, 0xffffff], // 冬：轻盈绒雪
    ][ssn % 4];
    for (let i = 0; i < BREEZE_MAX; i++) {
      breezeInst.setColorAt(i, _ripCol.setHex(pals[i % pals.length]));
    }
    if (breezeInst.instanceColor) breezeInst.instanceColor.needsUpdate = true;
  }
  const t = elapsed;
  for (let i = 0; i < BREEZE_MAX; i++) {
    const ph = i * 1.731;
    const cycle = (t * (0.095 + (i % 5) * 0.012) + ph) % 1;
    const driftX = cx + sin(i * 13.7 + Math.floor(t * (0.095 + (i % 5) * 0.012) + ph) * 3.1) * 14.5 + sin(t * 0.75 + ph) * 1.4;
    const driftZ = cz + cos(i * 17.3 + Math.floor(t * (0.095 + (i % 5) * 0.012) + ph) * 2.7) * 14.5 + cos(t * 0.62 + ph) * 1.2;
    const py = baseY + 0.4 + (1 - cycle) * 6.8 + sin(t * 1.9 + ph) * 0.25;
    const fade = sin(cycle * P);
    const sc = (ssn === 0 ? 0.68 : 1.05) * fade;
    _ripPos.set(driftX, py, driftZ);
    _ripEul.set(t * 1.4 + ph, t * 1.1 + i, sin(t * 1.8 + ph) * 0.8);
    _ripQuat.setFromEuler(_ripEul);
    _ripSc.set(sc, sc, sc);
    _ripMat.compose(_ripPos, _ripQuat, _ripSc);
    breezeInst.setMatrixAt(i, _ripMat);
  }
  breezeInst.instanceMatrix.needsUpdate = true;
}
function life(dt) {
  const t = elapsed,
    hr = state.time,
    rain = state.weather === 1;
  if (rain) state.watered = 1;
  const openAir = !vista && !slice && !state.inRoom && !state.inAqua && !state.layer;
  shower.visible = rain && openAir;
  if (shower.visible) {
    const cx = aboard ? aboard.x : state.x;
    const cz = aboard ? aboard.z : state.z;
    const baseY = state.inPark && typeof oasisFootY === "function" ? oasisFootY(cx, cz) : terrain(cx, cz);
    for (let i = 0; i < drips.length; i += 6) {
      const spd = i % 12 === 0 ? 15.5 : 11.8;
      let y = baseY + 13.5 - ((i * 3.77 + t * spd) % 13.5);
      drips[i] = drips[i + 3] = cx + sin(i * 31.223) * 14;
      drips[i + 1] = y;
      drips[i + 4] = y + (i % 12 === 0 ? 0.44 : 0.32);
      drips[i + 2] = cz + sin(i * 8.159) * 14 + 0.16 * y;
      drips[i + 5] = drips[i + 2] + 0.085;
    }
    drops.attributes.position.needsUpdate = true;
    // 更新 40 枚扩散落雨涟漪（自动贴合河面、城市路面与绿洲起伏草地）
    rippleInst.visible = true;
    for (let i = 0; i < rippleCount; i++) {
      const lifeP = (t * 1.45 + i * 0.271) % 1;
      const rx = cx + sin(i * 19.37 + Math.floor(t * 1.45 + i * 0.271) * 7.13) * 12.5;
      const rz = cz + cos(i * 27.91 + Math.floor(t * 1.45 + i * 0.271) * 5.47) * 12.5;
      const ry = state.inPark
        ? max(-0.22, oasisTerrain(rx, rz) + 0.05)
        : (rz > 68 && rz < 98 ? -0.36 : groundY(rx, rz) + 0.055);
      const s = (0.35 + lifeP * 1.85) * (1 - lifeP * 0.18);
      _ripPos.set(rx, ry, rz);
      _ripSc.set(s, 1, s);
      _ripMat.compose(_ripPos, _ripQuat, _ripSc);
      rippleInst.setMatrixAt(i, _ripMat);
    }
    rippleInst.instanceMatrix.needsUpdate = true;
  } else {
    rippleInst.visible = false;
  }
  // 主角撑伞同步（仅雨天露天步行可见，避免第一人称视角遮挡）
  const showHeroUmbrella =
    rain && openAir && !ride && !aboard && !seat && !(typeof fairRide !== "undefined" && fairRide) &&
    activeCamera().mode !== 3 && hero?.visible;
  heroParasol.visible = !!showHeroUmbrella;
  if (showHeroUmbrella) {
    heroParasol.position.copy(hero.position);
    heroParasol.rotation.y = hero.rotation.y;
    heroParasol.rotation.z = 0.045 * sin(t * 3.6);
  }
  updateCozyParticles(dt, openAir, rain);
  for (let n of npc) {
    let i = n.id,
      q = n.o;
    if (elapsed > (n.refresh || 0) && n.until < elapsed) {
      let a = breakTime(i, hr) || errand5(i,hr) || window.journey(i, state.mask, hr * 60);
      n.refresh = elapsed + (distance(q.position) < 32 ? 0.17 : 1.2);
      let x = a.x,
        z = -a.y;
      if (!valid(x, z, 0.16, true))
        scan: for (let u = 0.4; u < 12; u += 0.46)
          for (let v = 0; v < TAU; v += 0.57) {
            if (valid(x + u * cos(v), z + u * sin(v), 0.16, true)) {
              x += u * cos(v);
              z += u * sin(v);
              break scan;
            }
          }
      n.x = x;
      n.z = z;
      n.mode = a.custom
        ? a.custom
        : a.moving
          ? "idle"
          : a.service === 0
            ? "work"
            : a.service === 2
              ? "shop"
              : "idle";
    }
    let d = hypot(q.position.x - n.x, q.position.z - n.z),
      t0 = min(1, d > 5 ? 1 : dt * 7);
    if(d>.04){let diff=atan2(n.x-q.position.x,n.z-q.position.z)-q.rotation.y;q.rotation.y+=atan2(sin(diff),cos(diff))*min(1,dt*9)}
    at(
      q,
      mix(q.position.x, n.x, t0),
      0.081 + groundY(mix(q.position.x,n.x,t0),mix(q.position.z,n.z,t0)),
      mix(q.position.z, n.z, t0),
    );
    let gap = distance(q.position, aboard || state);
    if (gap < 2.1)
      q.rotation.y = atan2(state.x - q.position.x, state.z - q.position.z);
    q.visible =
      !state.layer && !state.inRoom && !vista && i !== state.id && gap < 43;
    if (q.visible) q.act(t, d * t0, dt, n.until > t ? "wave" : n.mode);
    shelters[i].visible = rain && q.visible;
    shelters[i].position.copy(q.position);
  }
  extras(dt);
  let k = kitty.position;
  if (!kitty.position.y) at(kitty, -147, 0.08, -19.89);
  if (!state.inRoom && state.item.摸猫 >= 2 && distance(k) < 4.6 && !ride) {
    let d = distance(k),
      a = atan2(state.x - k.x, state.z - k.z);
    let x = k.x + sin(a) * dt,
      z = k.z + cos(a) * dt;
    if (d > 1 && valid(x, z, 0.14)) {
      k.x = x;
      k.z = z;
    }
    kitty.rotation.y = a;
    const place = places.find((a) => a.name === "摸摸柚皮");
    place.x = k.x;
    place.z = k.z;
  }
  other.visible = hr > 6 && hr < 20 && !rain;
}
let ac,
  gains = [],
  master,
  meter,
  soundTick = 0,
  musicTick = 0,
  lastBell = -1,
  stepTick = 0,
  bit = 0;
function soundStart() {
  if (ac) {
    if (ac.state === "suspended") ac.resume();
    return;
  }
  ac = new AudioContext();
  master = ac.createGain();
  meter = ac.createAnalyser();
  master.connect(meter);
  meter.connect(ac.destination);
  gains = state.volume.map(() => {
    let g = ac.createGain();
    g.connect(master);
    return g;
  });
  let buf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
    data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  let src = ac.createBufferSource(),
    filter = ac.createBiquadFilter();
  src.buffer = buf;
  src.loop = true;
  src.connect(filter);
  filter.connect(gains[0]);
  src.start();
  ac.wind = filter;
  volumes();
}
function volumes() {
  if (!ac) return;
  master.gain.value = state.mute || document.hidden ? 0 : 0.45;
  gains.forEach((g, i) => (g.gain.value = state.volume[i] / 100));
}
function note(
  f,
  len = 0.17,
  amp = 0.18,
  chan = 2,
  type = "sine",
  delay = 0,
  end = f,
) {
  if (!ac || state.mute || !state.volume[chan]) return;
  let o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime + delay;
  o.type = type;
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(end, t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(amp, t + 0.009);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g);
  g.connect(gains[chan]);
  o.start(t);
  o.stop(t + len + 0.02);
}
function fx(name) {
  if (name === "cat") {
    note(650, 0.33, 0.21, 2, "triangle", 0, 411);
    return;
  }
  let f =
    { door: 189, bell: 1221, shop: 784, chat: 447, card: 533 }[name] || 654;
  note(f, 0.192, 0.26, 2, "triangle");
  note(1.5 * f, 0.32, 0.17, 2, "sine", 0.09);
}
function sounds() {
  if (!ac) return;
  let t = ac.currentTime,
    d = state.inRoom || state.inPark || state.inAqua ? 99 : hypot(state.x - tram.position.x, state.z),
    close = 1 / (1 + d * 0.086);
  ac.wind.frequency.setTargetAtTime(
    state.inRoom
      ? 79
      : state.weather === 1
        ? 2944
        : state.z > 65 && state.z < 102
          ? 978
          : aboard
            ? 620
            : 260 + sin(t) * 54,
    t,
    0.25,
  );
  if (lastBell !== halt) {
    lastBell = halt;
    if (halt >= 0 && d < 29) {
      note(885, 0.512, 0.52 * close, 0);
      note(660, 0.73, 0.4 * close, 0, "sine", 0.24);
    }
  }
  if (t > soundTick) {
    soundTick = t + 1.82 + Math.random() * 2.7;
    if (aboard || state.layer || [0, 2, 11].includes(zone())) {
      note(aboard?.code === "M1" ? 49 : 85, 0.93, 0.11, 0, "triangle", 0, 64);
      note(132, 0.15, 0.07, 0, "triangle", 0.36, 82);
    } else if (!state.inRoom && !aboard) {
      if ([1, 6, 12].includes(zone())) {
        for (let i = 0; i < 4; i++)
          note(206 + i * 41, 0.191, 0.051, 0, "triangle", i * 0.141, 166);
      } else
        for (let i = 0; i < 3; i++)
          note(
            state.time > 19 ? 3370 : 1750,
            0.12,
            0.052,
            0,
            "sine",
            i * 0.161,
            state.time > 19 ? 3120 : 2410,
          );
    }
  }
  if (t > musicTick) {
    // 24 小时分时段 lo-fi 小调：清晨清亮 / 午后温暖大七 / 黄昏夕阳小调 / 蓝夜八音盒
    const hr = state.time;
    const slot = hr >= 5 && hr < 9 ? 0 : hr >= 9 && hr < 17 ? 1 : hr >= 17 && hr < 20 ? 2 : 3;
    const scales = [
      [0, 4, 7, 12, 14, 16, 12, 7, 4, 7, 9, 12, 7, 4, 2, 0],     // 清晨清亮五声
      [0, 7, 12, 14, 16, 7, 4, 2, 0, 4, 11, 7, -3, 2, 4, 7],     // 午后温暖大七
      [0, 3, 7, 10, 12, 10, 7, 5, 3, 7, 10, 14, 10, 7, 3, 0],    // 黄昏夕阳小调
      [12, 7, 4, 0, 7, 11, 12, 16, 14, 11, 7, 4, 2, 7, 11, 12],  // 蓝夜八音盒
    ];
    const roots = [220, 196, 174.61, 164.81];
    const n = scales[slot][bit++ % 16];
    const slow = (typeof zenMode !== "undefined" && zenMode) || (aboard && onboard);
    musicTick = t + (bit % 4 === 0 ? (slow ? 2.8 : 2.3) : (slow ? 1.05 : 0.84));
    note(roots[slot] * 2 ** (n / 12), slot === 3 ? 2.3 : 1.88, slot === 3 ? 0.28 : 0.34, 1, slot === 3 ? "sine" : "triangle");
    if (bit % 4 === 1) note(roots[slot] * 0.5, 2.5, 0.25, 1, "triangle");
  }
}
for (let k of ["pointerdown", "keydown"])
  addEventListener(k, soundStart, { capture: true });
document.addEventListener("visibilitychange", volumes);
function audioMenu() {
  sheet(
    "声音与距离",
    ["巷子里的风和雨", "音乐", "脚步与动作"]
      .map(
        (s, i) =>
          "<p>" +
          s +
          ' <input aria-label="' +
          s +
          '" data-v="' +
          i +
          '" type="range" value="' +
          state.volume[i] +
          '"></p>',
      )
      .join("") +
      '<button id="mute">' +
      (state.mute ? "恢复声音" : "全部静音") +
      "</button>",
  );
  paper.querySelectorAll("[data-v]").forEach(
    (el) =>
      (el.oninput = () => {
        state.volume[+el.dataset.v] = +el.value;
        volumes();
        save();
      }),
  );
  $("mute").onclick = () => {
    state.mute = !state.mute;
    volumes();
    audioMenu();
  };
}
const towns = [
  [-149, -21],
  [-157, -21],
  [-145, -48],
  [-142, 32],
  [-162, -92],
  [-25, -9],
  [21, -7],
  [-53, -9],
  [-21, -44],
  [48, -45],
  [-50, 25],
  [42, 13],
  [46, 50],
  [22, 63],
  [-52, 52],
  [42, -91],
  [61, -115],
  [-51, -112],
  [122, -88],
  [123, -30],
  [125, -28],
  [129, -31],
  [112, -36],
  [136, -31],
  [110, 34],
  [120, 35],
  [150, 36],
  [119, 47],
  [131, 146],
  [-140, 146],
  [-130, 131],
  [105, 130],
  [20, 102],
  [21, 146],
  [15, 41, 1],
  [9, 43, 2],
  [-2, 44, 2],
  [-5, 36, 1],
  [-9, 43, 2],
  [13, 16],
  [-11, 18],
];
// 13 位街头漫步街坊各自独立穿搭与微差身高（彻底告别批量复制居民外观！）
const walkerWardrobe = [
  { hair: 0x3b2824, coat: 0xe6886e, tr: 0x39506b, hat: "straw", hatCol: 0x2c7a74, skin: 0xf4be8d, style: 2, acc: "satchel", bagCol: 0xc27b42, scaleH: 0.97 },
  { hair: 0x5c3a29, coat: 0x568f68, tr: 0x4b423b, hat: "beret", hatCol: 0xc85549, skin: 0xe8a572, style: 1, bag: true, bagCol: 0x8f5634, scaleH: 1.03 },
  { hair: 0x2b2430, coat: 0xf0b548, tr: 0x2d4862, hat: "cap", hatCol: 0x2b6e6c, skin: 0xf1b484, style: 3, acc: "camera", scaleH: 1.01 },
  { hair: 0x7a4b35, coat: 0x8e6ba8, tr: 0x3e3b52, hat: "bob", skin: 0xf7c598, style: 0, acc: "shawl", scaleH: 0.95 },
  { hair: 0x3c2c28, coat: 0x44859c, tr: 0x614c3b, hat: "specs", skin: 0xd99265, style: 0, acc: "tie", scaleH: 1.04 },
  { hair: 0xc9b2a1, coat: 0x739166, tr: 0x52463d, hat: "bun", skin: 0xeba97d, style: 0, acc: "shawl", scaleH: 0.96 },
  { hair: 0x452d26, coat: 0xd96b52, tr: 0x34465c, hat: "none", skin: 0xf0b789, style: 1, acc: "satchel", bagCol: 0x3a6e6b, scaleH: 1.02 },
  { hair: 0x2e2524, coat: 0x5275a3, tr: 0x403e4d, hat: "beret", hatCol: 0xe6a642, skin: 0xe29d6e, style: 2, scaleH: 0.98 },
  { hair: 0x6b412d, coat: 0x3b8f82, tr: 0x5c4438, hat: "straw", hatCol: 0xd95f4a, skin: 0xf4c090, style: 3, bag: true, bagCol: 0xb8683a, scaleH: 0.99 },
  { hair: 0x3a2a33, coat: 0xc97488, tr: 0x3c4b61, hat: "bun", skin: 0xf2ba8a, style: 0, acc: "apron", scaleH: 0.96 },
  { hair: 0x4a3428, coat: 0xb88f46, tr: 0x33474e, hat: "cap", hatCol: 0x9c463d, skin: 0xcf8459, style: 1, acc: "stripe", scaleH: 1.04 },
  { hair: 0x2d242b, coat: 0x69998a, tr: 0x4d4354, hat: "specs", skin: 0xf5c394, style: 2, acc: "satchel", bagCol: 0x994a42, scaleH: 0.98 },
  { hair: 0x5e3b2e, coat: 0xdf9444, tr: 0x2f4d63, hat: "bob", skin: 0xe6a273, style: 3, bag: true, bagCol: 0x416e78, scaleH: 1.0 },
];
const walkers = Array.from({ length: 13 }, (_, i) => {
  let o = citizen(outside, i % 10, false, walkerWardrobe[i]);
  streamRig(o);
  return o;
});
function extras(dt) {
  let j = 0,
    a = aboard || state;
  if (!state.inRoom && !state.layer && !vista)
    for (let [i, [x, z]] of pockets.entries()) {
      if (
        !eventOpen(i) ||
        hypot(x - a.x, z - a.z) > 25 ||
        j > walkers.length - 2
      )
        continue;
      for (let s of [-1, 1]) {
        let o = walkers[j++],
          X = x + 0.83 * s,
          Z = z + 0.49 + (state.rain ? -0.68 : 0.13 * sin(elapsed));
        if (!valid(X, Z, 0.15, true)) {
          o.visible = false;
          continue;
        }
        o.visible = true;
        at(o, X, 0.09 + groundY(X, Z), Z);
        o.rotation.y = -s * 1.57;
        o.act(
          elapsed,
          0,
          dt,
          s * sin(elapsed * 1.5) > 0 ? "talk" : i % 3 ? "work" : "wave",
        );
      }
    }
  j=rush5(dt,j);j=passers5(dt,j);for (let [x, z, i = 0] of towns) {
    if (
      (state.time<5||state.time>22.6)&&x%4!==0||
      i !== state.layer ||
      state.inRoom ||
      vista ||
      hypot(x - a.x, z - a.z) > 30 ||
      j >= walkers.length
    )
      continue;
    let o = walkers[j++],
      u = elapsed * 0.63 + x;
    at(
      o,
      x + sin(u) * 1.6,
      levels[i] + 0.09 + (i ? 0 : terrain(x + sin(u) * 1.6, z)),
      z,
    );
    o.rotation.y = cos(u) > 0 ? 1.44 : -1.46;
    o.visible = (i!==0||valid(o.position.x,z,.18,true))&&hypot(state.x-o.position.x,state.z-z)>.72;
    o.act(elapsed, abs(cos(u)) * dt, dt, j % 2 ? "talk" : "idle");
  }
  for (; j < walkers.length; j++) walkers[j].visible = false;
}
let nextAmbience = 0;
function neighbourhoodSound() {
  if (!ac || elapsed < nextAmbience) return;
  nextAmbience = elapsed + 1.48;
  const a = aboard || state;
  if (state.inRoom) {
    if ([17, 18, 20, 21, 22, 23].includes(state.roomId))
      note(360, 0.16, 0.05, 0, "triangle", 0.17, 210);
    return;
  }
  for (let l of ways)
    if (l.layer === state.layer && l.open) {
      let d = hypot(a.x - l.x, a.z - l.z);
      if (d < 36) {
        let f = { M1: 55, B2: 77, T1: 123, F1: 98 }[l.code];
        note(
          l.wait ? 2 * f : f,
          1.42,
          0.11 / (1 + d * 0.25),
          0,
          "triangle",
          0,
          l.wait ? f : f * 1.2,
        );
      }
    }
  // 白沙海底世界专属深海空灵声景（轻柔水波回响与梦幻深海低频）
  if (state.inAqua) {
    const hz = [196, 246.9, 293.7, 392][Math.floor(elapsed * 0.5) % 4];
    note(hz, 1.4, 0.032, 0, "sine", 0, hz * 1.04);
    note(hz * 2, 0.85, 0.018, 0, "sine", 0.25, hz * 1.98);
    return;
  }
  // 5.7 万㎡ 湿地绿洲专属生态声景：林间鸟鸣、湖畔微风与夜间猫头鹰（完全隔绝城市车声）
  if (state.inPark) {
    if (state.time >= 5 && state.time < 20) {
      const chirp = 1950 + (Math.floor(elapsed * 7) % 5) * 210;
      note(chirp, 0.09, 0.036, 0, "sine", 0, chirp * 1.18);
      note(chirp * 1.12, 0.11, 0.028, 0, "sine", 0.13, chirp * 0.96);
    } else {
      note(440, 0.26, 0.032, 0, "sine", 0, 392);
    }
    return;
  }
  let n = zone(a.x, a.z);
  // 靠近街头艺人时混入柔和吉他分解和弦
  if (typeof buskerPos !== "undefined" && buskerPos && !state.layer) {
    const bd = hypot(a.x - buskerPos[0], a.z - buskerPos[1]);
    if (bd < 18) {
      const gain = 0.065 * (1 - bd / 18);
      const chord = [261.6, 329.6, 392, 493.9];
      chord.forEach((hz, idx) => note(hz, 0.55, gain, 1, "triangle", idx * 0.16));
    }
  }
  if (n >= 14 && state.time > 6 && state.time < 21) {
    let hz = [311, 392, 740, 587, 220, 165, 466, 523, 659][n - 14];
    note(hz, 0.16, 0.028, 0, n % 2 ? "sine" : "triangle", 0.07, hz * 0.94);
    if (eventOpen(n)) note(hz * 1.5, 0.24, 0.026, 0, "sine", 0.31);
  }
  let f = [0, 2, 11].includes(n)
    ? 112
    : [6, 12, 20, 17].includes(n)
      ? 298
      : n === 7
        ? 523
        : abs(a.z - 83) < 30
          ? 175
          : 0;
  if (f && state.time < 22)
    for (let j = 0; j < 3; j++)
      note(f * (1 + 0.04 * j), 0.21, 0.039, 0, "sine", j * 0.22, f * 0.76);
}
