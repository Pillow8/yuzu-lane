let prevLight = -999,
  quality = -1;
function resize() {
  let w = innerWidth,
    h = innerHeight;
  if (w < 1 || h < 1) return;
  quality = state.quality;
  r.setPixelRatio(
    min(
      devicePixelRatio,
      [0.84, 1.05, 1.45][quality],
      [1024, 1480, 2112][quality] / w,
    ),
  );
  r.setSize(w, h, false);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
  let mobile = w < 720 || document.body.classList.contains("touchLane");
  let res = mobile ? (quality >= 2 ? 1536 : 1024) : [1024, 2048, 2048][quality];
  if (sun.shadow.mapSize.x !== res) {
    sun.shadow.mapSize.set(res, res);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
  dirty = true;
}
const _cSunGold = new T.Color(0xff9853),
  _cSunNight = new T.Color(0x92afff),
  _cHemiGold = new T.Color(0xffd3ab),
  _cHemiNight = new T.Color(0x829ded),
  _cGndNight = new T.Color(0x916a9e),
  _cBgGold = new T.Color(0xffad80),
  _cBgNight = new T.Color(0x253860),
  _cBgDim = new T.Color(0xb1bdc4),
  _cBgDawn = new T.Color(0x7087b4),
  _cHemiDawn = new T.Color(0x899fe7);
const cloudLight = new T.Color(0xe0ecff),
  duskGround = new T.Color(0xf19e8b);
function lightPalette(room) {
  const hr = hours5.value = state.time,
    a = ((hr - 6) * P) / 12,
    day = clamp((sin(a) + .19) * 3.04, 0, 1),
    gold = clamp(1 - abs(sin(a)) / .569, 0, 1),
    rain = state.rain,
    cloud = rain ? .74 : state.weather === 3 ? .44 : state.weather === 4 ? .62 : 0;
  r.toneMappingExposure = 1.06 + .11*(1-day) + .055*gold + .045*cloud;
  sun.color.set(0xffebc6).lerp(_cSunGold, gold).lerp(cloudLight, cloud).lerp(_cSunNight, 1-day);
  hemi.color.set(0xd5e6ff).lerp(_cHemiGold, gold*.56).lerp(_cHemiNight, 1-day);
  hemi.groundColor.set(0xffc8ac).lerp(duskGround, gold*.67).lerp(_cGndNight, 1-day);
  fill.color.set(0xffe3cd).lerp(cloudLight, .57+cloud*.4).lerp(_cSunNight, 1-day);
  sun.intensity = (1.03+day*1.79)*(1-cloud*.89);
  hemi.intensity = 1.29+day*(.14+.6*cloud);
  fill.intensity = .29+day*.24;
  if (room) {
    r.toneMappingExposure = state.light ? 1.12 : 1.17;
    sun.intensity = (state.curtain ? .39 : 1.62)*(.38+.62*day);
    if (state.light) {
      hemi.color.set(0xffefd9);
      hemi.groundColor.set(0xffc3a4);
      fill.color.set(0xffdeaf);
    }
    hemi.intensity = state.light ? 1.77 : .86+.23*day;
    fill.intensity = state.light ? .55 : .28;
  }
  glowU.value = 1 - day + day * gold * 0.52;
  wetU.value = rain ? 1 : 0;
  scene.fog.density = slice
    ? 0.0021
    : room
      ? 0.022
      : state.inAqua
        ? 0.0085
        : state.inPark
          ? 0.0042
          : vista || lens?.eye[1] > 20
            ? 0.00055
            : activeCamera().mode === 1
              ? 0.006
              : 0.0105;

  if (fairRide) scene.fog.density *= mix(1, .44, grade(hero.position.y, 3, 20));
  shadowCard.visible = false;
  for (let a of glints) a.material.opacity = glowU.value * 0.86;
  for (let m of lamps) m.color.set(day < 0.65 ? 0xffcd5b : 0xffecb0);
  scene.background
    .set(room ? 0xf3d7b0 : rain ? 0xb3cbd0 : 0xa2dce9)
    .lerp(_cBgGold, gold * 0.61)
    .lerp(_cBgNight, 1 - day);
  if (state.inAqua) {
    scene.background.set(0x0a2845);
    r.toneMappingExposure = 1.18;
    sun.color.set(0xacf1ff);
    sun.intensity = 2.08;
    hemi.color.set(0x7acfe9);
    hemi.groundColor.set(0x285383);
    hemi.intensity = 1.75;
    fill.color.set(0x99daff);
    fill.intensity = .66;
  } else if (state.layer || slice) {
    scene.background.set(0x354959);
    hemi.intensity = 1.89;
    sun.intensity = slice ? 1.72 : 0.91;
  }
  if (!room && !state.layer && !slice && !state.inAqua) {
    scene.background.lerp(_cBgDim, cloud*(.35+.48*day));
    if (state.weather === 4) scene.fog.density *= 2.3;
    const dawn = clamp(1-abs(hr-5.42)/.94,0,1);
    scene.background.lerp(_cBgDawn,dawn*.72);
    hemi.color.lerp(_cHemiDawn,dawn*.54);
  }
  scene.fog.color.copy(scene.background);
}

// paneView renders linear colour into its target before the room pass.
// Give that camera the outdoor palette even after spending an hour inside.
scene.onBeforeRender = (renderer, scene, camera) => {
  if (camera === paneCam) {
    lightPalette(false);
    smokePuffs.visible = false;
  }
};
function sunlight() {
  const room = state.inRoom, hr = state.time, a = ((hr - 6) * P) / 12;
  lightPalette(room);
  if (
    !room &&
    !vista &&
    hypot(
      sun.target.position.x - (aboard || state).x,
      sun.target.position.z - (aboard || state).z,
    ) > 12
  )
    dirty = true;
  if (dirty || abs(prevLight - hr) > 0.1) {
    prevLight = hr;
    sun.position.set(
      room ? 3 : -32 * cos(a),
      room ? 7 : 18 + 32 * max(sin(a), 0),
      room ? 4 : 23,
    );
    let X = room || vista ? 0 : (aboard || state).x,
      Z = room || vista ? 0 : (aboard || state).z;
    sun.position.x += X;
    sun.position.z += Z;
    sun.target.position.set(
      X,
      room || state.inAqua ? 0 : state.layer ? levels[state.layer] : state.inPark ? oasisFootY(X, Z) : terrain(X, Z),
      Z,
    );
    let roomHalf = room && homes[state.roomId] ? max(homes[state.roomId][3], homes[state.roomId][4]) : 4;
    let range = room ? max(6.4, roomHalf + 3.2) : state.inPark || state.inAqua ? 48 : 36;
    Object.assign(sun.shadow.camera, {
      left: -range,
      right: range,
      top: range,
      bottom: -range,
    });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.normalBias = room ? 0.008 : 0.026;
    r.shadowMap.needsUpdate = true;
    dirty = false;
  }
}
// One shared, non-shadow-casting pool. Keep hidden buildings from smoking
// through the camera cutaway, and reuse the same matrix for every puff.
const puffOffsets = [0, .088, .32, .54, .645, .83],
  puffsPerChimney = puffOffsets.length,
  smokePuffs = new T.InstancedMesh(fineBud, mat("clay"), chimneyTops.length*puffsPerChimney),
  puffMatrix = new T.Matrix4();
smokePuffs.frustumCulled = false;
smokePuffs.instanceMatrix.setUsage(T.DynamicDrawUsage);
smokePuffs.visible = false;
const puffCream = color(0xfff1d6);
for (let i = 0; i < smokePuffs.count; i++) smokePuffs.setColorAt(i, puffCream);
outside.add(smokePuffs);
function driftSmoke(t) {
  smokePuffs.visible = false;
  if (state.inRoom || state.inPark || state.inAqua || !outside.visible) return;
  let count = 0;
  for (let i = 0; i < chimneyTops.length; i++) {
    const { owner, top } = chimneyTops[i];
    if (!owner.visible) continue;
    for (let j = 0; j < puffsPerChimney; j++) {
      const age = (t*(.145+.009*(i%4)) + i*.618 + puffOffsets[j]) % 1;
      const size = (.73+.13*cos(j*4.1)) * min(1,age*9) * (1-age*age);
      if (size < .004) continue;
      const sway = t*1.19 + i*2.4 - age*5.;
      puffMatrix.makeScale(size, size*.91, size*.95);
      puffMatrix.setPosition(top.x + age*(1.24+.48*sin(sway)) + size*.21*sin(j*4.), top.y + age*3.43,
        top.z + age*(.38*cos(sway)+.26));
      smokePuffs.setMatrixAt(count++,puffMatrix);
    }
  }
  smokePuffs.count = count;
  smokePuffs.visible = count > 0;
  smokePuffs.instanceMatrix.needsUpdate = true;
}
outside.traverse(prepareCurveMesh);
oasisRoot.traverse(prepareCurveMesh);

let curveBlend = 0;
function updateCurve(x, z, dt) {
  const separateWorld = state.inRoom || state.layer || state.inAqua;
  const enabled = state.curveWorld && !separateWorld && !vista && !slice && !lens;
  // Keep the old anchor while fading out: overview and photo targets can jump
  // hundreds of metres. A newly loaded interior must never inherit the bend.
  const c = worldCurve.value;
  if (enabled) {
    c.x = x;
    c.y = z;
  }
  const target = enabled ? (fairRide ? 1 - grade(hero.position.y, 3, 20) * .74 : 1) : 0;
  curveBlend += clamp(target - curveBlend, -dt / .42, dt / .42);
  c.z = separateWorld ? 0 : .004 * curveBlend * curveBlend * (3 - 2 * curveBlend);
}

// Static vertex-colour batches already own their materials. Isolate any shared
// pieces once per occluder, keeping the original shader hooks and texture maps.
function prepareFade(item, root) {
  const local = new Map();
  item.fadeMaterials = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    const m = o.material;
    if (!m.vertexColors) {
      if (!local.has(m)) {
        const copy = m.clone();
        copy.onBeforeCompile = m.onBeforeCompile;
        copy.customProgramCacheKey = m.customProgramCacheKey;
        local.set(m, copy);
      }
      o.material = local.get(m);
    }
    item.fadeMaterials.push(o.material);
  });
}
function fadeOccluder(item, target, dt) {
  const previous = item.coverage ?? 1;
  const amount = dt / (target < previous ? .22 : .34);
  const next = previous + clamp(target - previous, -amount, amount);
  if (next === previous) return;
  item.coverage = next;
  const alpha = next * next * (3 - 2 * next);
  for (let i = 0; i < item.fadeMaterials.length; i++)
    item.fadeMaterials[i].opacity = alpha;
}
for (const t of crowns) prepareFade(t, t.a);
const look = new V();
let actualYaw = state.yaw;
// Test both the intended and the displayed line of sight during a turn.
function wallLimit(x, z, yaw, limit) {
  const dx = sin(yaw), dz = cos(yaw);
  for (const o of stock) {
    const u = x - o.x, v = z - o.z;
    if (abs(u) > 22 + o.w / 2 || abs(v) > 22 + o.d / 2 || u * dx + v * dz >= 0) continue;
    if (o.k === "site" && !(state.mask & 4)) continue;
    const c = cos(o.rot), s = sin(o.rot);
    const near = max(abs(u*c - v*s) - o.w/2, abs(u*s + v*c) - o.d/2);
    if (near >= 3.5) continue;
    const m = grade(3.5 - near, 0, 3.25);
    limit.distance = min(limit.distance, 12 - 4*m);
    limit.tilt = max(limit.tilt, 0.47 + 0.38*m);
  }
}
function frame(dt = 0) {
  let room = state.inRoom,
    camera = activeCamera(),
    mode = camera.mode,
    first = mode === 3 && !vista;
  hero.visible = !first && !aboard;
  let a = camera.yaw,
    b = clamp(camera.tilt, 0.18, 1.25),
    d = camera.zoom,
    fov = 34,
    h = 0.86;
  if (mode === 1) {
    fov = 13;
    d *= 2.6;
    b = max(0.65, b);
  }
  if (mode === 2) {
    d = 3.33 * camera.zoom / 10;
    fov = 55;
    b = clamp(b * 0.45, 0.147, 0.619);
    h = 1.21;
  }
  if (room && !first) {
    b = max(0.496, b);
    d = mode === 1 ? 26.9 * camera.zoom / 10
      : mode === 2 ? 3.24 * camera.zoom / 10
      : max(6.65, camera.zoom * 0.634);
    fov = mode === 1 ? 13 : 44;
  }
  if (!room) h += state.layer ? levels[state.layer] : footY(state.x, state.z);
  if (ride && !first) d *= 1.19;
  // Apply portrait framing before collision limits. Never change the stored camera.
  const portrait = !lens && !vista && !slice && cam.aspect < 1
    ? clamp((1 - cam.aspect) / 0.54, 0, 1) : 0;
  if (!first && !aboard) {
    fov += portrait * (room ? [5, 3, 6][mode] : [18, 7, 10][mode]);
    d *= 1 + portrait * (room ? 0.035 : [0.09, 0.04, 0.12][mode]);
  }
  if (vista) {
    d = state.inAqua ? max(165, 200 / cam.aspect) : state.inPark ? max(310, 380 / cam.aspect) : max(646, 826 / cam.aspect);
    fov = 34;
    a = state.orbit ?? 0.21;
    b = 0.821;
    h = 1;
  }
  let x = vista ? 0 : state.x,
    z = vista ? 0 : state.z;
  if (room && !first && mode !== 2) {
    d *= homes[state.roomId][3] ** 0.68 / 1.9 ** 0.68;
    x *= 0.18;
    z *= 0.132;
    h = 1.11;
  }
  if (first) {
    // 第一人称保持水平眼睛高度，不随跳跃上下弹跳（显著减少晕 3D）
    const baseGround = room
      ? 0.072
      : (state.layer ? levels[state.layer] : footY(state.x, state.z)) + 0.081;
    h = baseGround + (ride ? 1.69 : 1.397);
    d = 0.003;
    b = camera.tilt;
    fov = state.comfort
      ? 58 + portrait * (room ? 5 : 7)
      : 67 + portrait * (room ? 6 : 9);
  }
  if (fairRide && !vista && !slice && !lens) {
    const wheel = fairRide.w === fairWheel;
    h = hero.position.y + (first ? 1.397 : .97);
    if (first) {
      // 眼点固定在座内，镜头转向不改变眼点高度。
      if (wheel) z -= .32;
      else a += state.facing + P;
      b = clamp(camera.tilt, -.47, .69);
    } else {
      if (!wheel && !state.comfort) a += state.facing - P / 2;
      d = wheel ? clamp(camera.zoom * .66, 4.4, 12) : clamp(camera.zoom * .45, 3.5, 4.7);
      b = clamp(camera.tilt, .1, wheel ? .48 : .36);
      fov = (state.comfort ? 39 : 46) + portrait * 10;
    }
  }
  if (aboard && !vista) {
    x = aboard.x;
    z = aboard.z;
    h = levels[state.layer] + 1.6 + (state.layer ? 0 : terrain(x, z));
    d = 1.9 * camera.zoom;
    b = clamp(camera.tilt, 0.24, 1.19);
    first = false;
    fov = (state.comfort ? 38 : 44) + portrait * 7;
  }
  if (aboard && onboard) {
    first = true;
    d = 0.002;
    b = clamp(camera.tilt - 0.22, -0.45, 0.54);
    h = levels[state.layer] + aboard.root.position.y + 1.98;
    a = camera.yaw + aboard.root.rotation.y;
    // 收窄车厢视野角防止横向眩晕，配合静止车窗框参照
    fov = state.comfort ? 58 : 68;
  }
  if (slice) {
    x = 0;
    z = 42;
    h = -4;
    a = 0.14;
    b = 0.145;
    d = 106;
    fov = 37;
  }

  // 发呆模式：坐长椅静默 8 秒后缓慢环绕观景
  if (typeof zenMode !== "undefined" && zenMode && seat && !first && !vista && !slice && !lens) {
    a += zenOrbit;
    b = mix(b, 0.42, 0.35);
    d = max(d, 10.5);
  }
  const follow = (!first || fairRide) && !aboard && !lens && !vista && !slice;
  const previous = dt > 0 && follow && framing?.mode === mode ? framing : null;
  const limit = { distance: d, tilt: -Infinity };
  const wallsNear = follow && !fairRide && !room && !state.layer && !state.inPark && !state.inAqua && mode === 0;
  if (wallsNear) wallLimit(x, z, a, limit);
  if (previous) {
    const rate = state.comfort ? 11 : 16;
    const k = 1 - Math.exp(-dt * rate);
    // 乘坐时只缓动角度和焦距，座位平移不可滞后，尤其不能让眼点落在舱外。
    if (!fairRide) {
      x = mix(previous.x, x, k);
      z = mix(previous.z, z, k);
      h = mix(previous.h, h, k);
    }
    const arc = a - previous.a;
    a = previous.a + atan2(sin(arc), cos(arc)) * k;
    b = mix(previous.b, b, k);
    if (wallsNear) wallLimit(x, z, a, limit);
    // 舒适模式下靠墙缩近也带柔和缓动，避免视角突发跳缩；普通模式维持即时安全缩近
    const inRate = state.comfort ? 1 - Math.exp(-dt * 12) : 1;
    const outRate = 1 - Math.exp(-dt * 6);
    d = limit.distance < previous.d
      ? mix(previous.d, limit.distance, inRate)
      : mix(previous.d, limit.distance, outRate);
  } else d = limit.distance;
  b = max(b, limit.tilt);
  framing = follow ? { mode, x, z, h, a, b, d } : null;
  // 车厢防晕窗框 & 舒适模式动态微暗角
  const cf = $("cabinFrame");
  if (cf) {
    const showFrame = !!(aboard && onboard && !vista && !lens);
    if (cf.hidden === showFrame) cf.hidden = !showFrame;
  }
  const vig = $("vignette");
  if (vig) {
    const movingFast = state.comfort && !vista && !slice && !lens && (
      ride && abs(pace) > 2.5 ||
      (held.has("ShiftLeft") || held.has("ShiftRight") || joy.run) && (held.size > 0 || joy.active) ||
      (aboard && onboard) || (fairRide && first)
    );
    const targetOp = movingFast ? "0.34" : "0";
    if (vig.style.opacity !== targetOp) vig.style.opacity = targetOp;
  }

  let height = d * sin(b);
  at(cam, x + sin(a) * d * cos(b), h + height, z + cos(a) * d * cos(b));
  look.set(x, h, z);
  if (first)
    look.set(x - sin(a) * cos(b) * 4, h - 4 * sin(b), z - cos(a) * cos(b) * 4);
  if (lens) {
    cam.position.fromArray(lens.eye);
    look.fromArray(lens.look);
    fov = lens.fov;
    hero.visible = lens.hero !== false;
  }
  if (cam.fov !== fov) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  actualYaw = a;
  cam.lookAt(look);
  updateCurve(x, z, dt);
  if (lens) {
    x = look.x;
    z = look.z;
    h = look.y;
  }
  const deltaX = cam.position.x - x, deltaZ = cam.position.z - z;
  height = cam.position.y - h;
  sight.value.set(
    x,
    h,
    z,
    first || fairRide || state.inRoom || vista || slice || lens || aboard || state.layer
      ? 0
      : 1,
  );
  seasonU.value = state.season || 0;
  stream(x, z, h, height, first || (fairRide && cam.position.z < 108));
  let site = front.get("studio");
  if (!(state.mask & 4)) {
    site.o.visible = false;
    if (site.trim) site.trim.visible = false;
  }

  sunwalk.visible = true;
  for (let i = 0; i < crowns.length; i++) {
    const t = crowns[i];
    const distance = hypot(t.x - x, t.z - z);
    const range = vista || lens ? 1 : clamp((77 - distance) / 8, 0, 1);
    if (!range && !t.a.visible) continue;
    let u = clamp(
      ((t.x - x) * deltaX + (t.z - z) * deltaZ) /
        (deltaX * deltaX + deltaZ * deltaZ + 0.01),
      0.01,
      1,
    );
    const blocked =
      !first &&
      !room &&
      !lens &&
      !vista &&
      !slice &&
      hypot(x + u * deltaX - t.x, z + u * deltaZ - t.z) < t.h * 0.41 &&
      h + height * u > t.a.position.y + t.h * 0.29 &&
      h + height * u < t.a.position.y + t.h * 1.13;
    // Keep the entire tree in the shadow pass even at minimum coverage.
    fadeOccluder(t, blocked ? .2 : range, dt);
    const visible = t.coverage !== 0;
    if (t.a.visible !== visible) {
      t.a.visible = visible;
      dirty = true;
    }
  }
}
// The window plane is attached lazily by paneView. Include it in the same fade
// as its wall, and start each room with the camera-facing wall already cut away.
let lastWalls = null;
function fadeWalls(dt) {
  if (!state.inRoom) {
    lastWalls = null;
    return;
  }
  const first = activeCamera().mode === 3 && !vista;
  const curHome = homes[state.roomId];
  for (let i = 0; i < sides.length; i++) {
    const a = sides[i];
    const wallSpan = curHome ? (a.x ? curHome[3] : curHome[4]) : 2.5;
    const show = first || cam.position.x * a.x + cam.position.z * a.z < max(1.88, wallSpan - 0.55);
    if (!a.fadeMaterials) prepareFade(a, a.o);
    fadeOccluder(a, show ? 1 : 0, sides === lastWalls ? dt : 1);
    const visible = a.coverage !== 0;
    if (visible !== a.o.visible) {
      a.o.visible = visible;
      dirty = true;
    }
  }
  lastWalls = sides;
}
window.addEventListener("resize", resize);
resize();
let frameStamp = 0,
  logicStamp = 0,
  lastHud = 0;
function play(t) {
  requestAnimationFrame(play);
  if (paper.open || document.hidden) return;
  let stepTime = state.eco ? 1000 / 30 : 1000 / 60;
  if (t - frameStamp < stepTime - 1.8) return;
  frameStamp = t - clamp(t - frameStamp - stepTime, -1, stepTime * 0.66);
  let dt = min(0.08, max(0.001, (t - logicStamp) / 1000));
  logicStamp = t;
  elapsed += dt;
  timeU.value = elapsed;
  if (!paused) tickClock((dt * speed) / 60);
  if (!vista && !slice) step(dt);
  world(dt);
  frame(dt);
  updateMini();
  paneView();
  fadeWalls(dt);
  sunlight();
  driftSmoke(elapsed);
  updateRigs();
  if (elapsed - lastHud > 0.139) {
    lastHud = elapsed;
    redraw();
  }
  if (elapsed - recent > 12) {
    save();
    recent = elapsed;
  }
  r.render(scene, cam);
  countFrames++;
  if (photoQueued) savePhoto();
  if (countFrames === 2) $("splash").hidden = true;
}

// Compile the room + window render path under the loading card. No tick, visit or save.
function warmDoor() {
  if (state.inRoom || state.layer || state.upper) return;
  let before = state;
  try {
    state = {
      ...before,
      inRoom: true,
      roomId: 0,
      x: 0,
      z: 1.62,
      mode: 0,
      tilt: 0.72,
    };
    space();
    frame(0);
    paneView(true);
    fadeWalls(0);
    sunlight();
    r.render(scene, cam);
  } finally {
    lastWalls = null;
    state = before;
    invalidateCamera();
    space();
    dirty = true;
  }
}
