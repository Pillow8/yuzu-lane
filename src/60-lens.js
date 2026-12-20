let prevLight = -999,
  quality = -1,
  framing = null;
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
  let res = [1024, 2048, 2048][quality];
  if (sun.shadow.mapSize.x !== res) {
    sun.shadow.mapSize.set(res, res);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
  dirty = true;
}
function sunlight() {
  hours5.value=state.time;let hr = state.time,
    a = ((hr - 6) * P) / 12,
    day = clamp((sin(a) + 0.19) * 3.04, 0, 1),
    gold = clamp(1 - abs(sin(a)) / 0.569, 0, 1),
    rain = state.rain;
  let room = state.inRoom;
  sun.color
    .set(0xffedcd)
    .lerp(color(0xff9960), gold)
    .lerp(color(0x8097e1), 1 - day);
  hemi.color
    .set(0xcaddff)
    .lerp(color(0xffddb5), gold * 0.46)
    .lerp(color(0x788cd3), 1 - day);
  hemi.groundColor.set(0xe9af93).lerp(color(0x8861a4), 1 - day);
  sun.intensity = room
    ? state.curtain
      ? 0.42
      : 1.25
    : (rain ? 0.81 : 2.36) * (0.4 + 0.6 * day);
  hemi.intensity = room ? (state.light ? 1.94 : 0.81) : 1.53 + day * 0.179;
  fill.intensity = room ? 0.42 : 0.26 + day * 0.21;
  glowU.value = 1 - day + day * gold * 0.52;
  wetU.value = rain ? 1 : 0;
  scene.fog.density = slice
    ? 0.0021
    : room
      ? 0.022
      : vista || lens?.eye[1] > 20
        ? 0.00055
        : state.mode === 1
          ? 0.006
          : 0.012;

  shadowCard.visible = false;
  for (let a of glints) a.material.opacity = glowU.value * 0.86;
  for (let m of lamps) m.color.set(day < 0.65 ? 0xffcd5b : 0xffecb0);
  scene.background
    .set(room ? 0xf3d7b0 : rain ? 0xb3cbd0 : 0xbadad6)
    .lerp(color(0xf7b795), gold * 0.61)
    .lerp(color(0x2b426c), 1 - day);
  if (state.layer || slice) {
    scene.background.set(0x354959);
    hemi.intensity = 1.89;
    sun.intensity = slice ? 1.72 : 0.91;
  }
  if(!room&&!state.layer&&!slice){
 let dim=state.weather===3?.37:state.weather===4?.54:state.weather===1?.24:0
 scene.background.lerp(color(0xb1bdc4),dim)
 sun.intensity*=1-dim;hemi.intensity*=.97+dim*.17
 if(state.weather===4)scene.fog.density*=2.3
 const dawn=clamp(1-abs(hr-5.42)/.94,0,1)
 scene.background.lerp(color(0x7087b4),dawn*.83)
 hemi.color.lerp(color(0x899fe7),dawn*.64)
 }
 scene.fog.color.copy(scene.background);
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
      room ? 0 : state.layer ? levels[state.layer] : terrain(X, Z),
      Z,
    );
    let range = room ? 6.4 : 36;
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
const look = new V();
function frame() {
  let room = state.inRoom,
    mode = state.mode,
    first = mode === 3 && !vista;
  hero.visible = !first && !aboard;
  let a = state.yaw,
    b = clamp(state.tilt, 0.18, 1.25),
    d = state.zoom,
    fov = 34,
    h = 0.86;
  if (mode === 1) {
    fov = 13;
    d *= 2.6;
    b = max(0.65, b);
  }
  if (mode === 2) {
    d = 3.33;
    fov = 55;
    b = clamp(b * 0.45, 0.147, 0.619);
    h = 1.21;
  }
  if (room && !first) {
    b = max(0.496, b);
    d = mode === 1 ? 26.9 : mode === 2 ? 3.24 : max(6.65, state.zoom * 0.634);
    fov = mode === 1 ? 13 : 44;
  }
  if (!room) h += state.layer ? levels[state.layer] : footY(state.x, state.z);
  if (ride && !first) d *= 1.19;
  if (!first && !room && !state.layer && !vista && !slice && !aboard && !lens) {
    // Lift the view before a wall is reached, then cut only where necessary.
    let X = state.x,
      Z = state.z;
    for (let o of stock) {
      if (abs(o.x - X) > 22 + o.w / 2 || abs(o.z - Z) > 22 + o.d / 2) continue;
      let u = X - o.x,
        v = Z - o.z,
        c = cos(o.rot),
        s = sin(o.rot);
      let near = max(
        abs(u * c - v * s) - o.w / 2,
        abs(u * s + v * c) - o.d / 2,
      );
      if (near < 3.5 && u * sin(a) + v * cos(a) < 0 && mode === 0) {
        let m = grade(3.5 - near, 0, 3.25);
        d = min(d, 12 - 4 * m);
        b = max(b, 0.47 + 0.38 * m);
      }
    }
  }
  if (vista) {
    d = max(646, 826 / cam.aspect);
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
    h = hero.position.y + (ride ? 1.69 : 1.397);
    d = 0.003;
    b = state.tilt;
    fov = 67;
  }
  if (aboard && !vista) {
    x = aboard.x;
    z = aboard.z;
    h = levels[state.layer] + 1.6 + (state.layer ? 0 : terrain(x, z));
    d = 19;
    b = clamp(state.tilt, 0.24, 1.19);
    first = false;
    fov = 44;
  }
  if (aboard && onboard) {
    first = true;
    d = 0.002;
    b = clamp(state.tilt - 0.22, -0.45, 0.54);
    h = levels[state.layer] + aboard.root.position.y + 1.98;
    a = state.yaw + aboard.root.rotation.y;
    fov = 81;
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
  cam.lookAt(look);
  let deltaX = cam.position.x - x,
    deltaZ = cam.position.z - z;
  if (lens) {
    x = look.x;
    z = look.z;
  }
  sight.value.set(
    state.x,
    hero.position.y + 0.89,
    state.z,
    first || state.inRoom || vista || slice || lens || aboard || state.layer
      ? 0
      : 1,
  );
  seasonU.value = state.season || 0;
  stream(x, z, h, height, first);
  let site = front.get("studio");
  if (!(state.mask & 4)) {
    site.o.visible = false;
    if (site.trim) site.trim.visible = false;
  }

  sunwalk.visible = true;
  for (let t of crowns) {
    let u = clamp(
      ((t.x - x) * deltaX + (t.z - z) * deltaZ) /
        (deltaX * deltaX + deltaZ * deltaZ + 0.01),
      0.01,
      1,
    );
    let hide =
      !first &&
      !room &&
      !lens &&
      !vista &&
      hypot(x + u * deltaX - t.x, z + u * deltaZ - t.z) < t.h * 0.41 &&
      h + height * u > t.a.position.y + t.h * 0.29 &&
      h + height * u < t.a.position.y + t.h * 1.13;
    if (hypot(t.x - x, t.z - z) > 77 && !vista && !lens) hide = true;
    if (t.a.visible === hide) {
      t.a.visible = !hide;
      dirty = true;
    }
  }
  for (let a of sides) {
    let show = first || cam.position.x * a.x + cam.position.z * a.z < 1.88;
    if (!vista && !room && hypot(a.x - x, a.z - z) > 73) show = false;
    if (show !== a.o.visible) {
      a.o.visible = show;
      dirty = true;
    }
  }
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
  frame();
  paneView();
  sunlight();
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
    frame();
    paneView();
    sunlight();
    r.render(scene, cam);
  } finally {
    state = before;
    space();
    dirty = true;
  }
}
