paving();
cultures();
districts();
animalPark();
if (typeof initLiving === "function") initLiving();
if (typeof initAquariumWorld === "function") initAquariumWorld();
interiors();
infra();
routes();
marks4(); evening5();
flyway();
initFair();
const key = "Cozy.World.5",
  held = new Set(),
  pad = $("stage"),
  hud = $("hud"),
  paper = $("paper");
const def = () => ({
  ...family(), forum:{},flat5:{},hearts:residents.map((a,i)=>({what:"出门",mood:"自在",place:stops5[i],company:stamp5(i),food:stamp5(9,i),rest:.27,bond:0,recent:[]})),
  id: 1,
  time: 9.35,
  layer: 0,
  mask: 0,
  seen: [],
  goal: null,
  x: -145,
  z: -20.99,
  yaw: -0.32,
  tilt: 0.55,
  zoom: 10,
  mode: 0,
  camLock: false,
  camOutdoor: null,
  camIndoor: null,
  miniMap: !matchMedia("(pointer:coarse)").matches && !navigator.maxTouchPoints,
  miniZoom: true,
  comfort: false,
  curveWorld: true,
  fauna: {},
  sprites: [],
  wish: "",
  wishDay: 0,
  lastNoteDay: 0,
  ownedFurn: [],
  aquarium: ["yuzucarp", "silverfish", "clownfish"],
  caught: {},
  lanterns: 0,
  outfit: { custom: false, hat: "none", bag: false, style: 4 },
  rain: false,
  item: {},
  wallet: residents.map((a) => a.versions[0].balance),
  quality: 1,
  eco: !!(matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints),
  bike: null,
  facing: 2.68,
  inRoom: false,
  inPark: false,
  inAqua: false,
});
let state = def(),
  auto = false,
  routePath = [];
const record = v => !!v && typeof v === "object" && !Array.isArray(v);
const point = v => record(v) && Number.isFinite(v.x) && Number.isFinite(v.z);
const indexOfList = (list, i) => Number.isInteger(i) && i >= 0 && i < list.length;
function cameraFields(v, fallback) {
  return {
    mode: [0, 1, 2, 3].includes(v?.mode) ? v.mode : fallback.mode,
    yaw: Number.isFinite(v?.yaw) ? v.yaw : fallback.yaw,
    tilt: Number.isFinite(v?.tilt) && v.tilt >= -0.82 && v.tilt <= 1.28 ? v.tilt : fallback.tilt,
    zoom: Number.isFinite(v?.zoom) && v.zoom >= 7.4 && v.zoom <= 23.8 ? v.zoom : fallback.zoom,
  };
}
function readSave(raw) {
  const v = JSON.parse(raw), defaults = def();
  const ten = (a, check) => Array.isArray(a) && a.length === residents.length && a.every(check);
  if (!record(v) || !indexOfList(residents, v.id) || !indexOfList(homes, v.roomId) ||
      !indexOfList(levels, v.layer) || typeof v.inRoom !== "boolean" || (v.inRoom && v.layer) ||
      !Number.isInteger(v.mask) || v.mask < 0 || v.mask > 7 ||
      !Number.isSafeInteger(v.day) || v.day < 1 || !Number.isFinite(v.time) || v.time < 0 || v.time >= 24 ||
      !point(v) || abs(v.x) >= (v.layer === 2 ? 257 : 194) || abs(v.z) >= 194 ||
      ![0, 1, 2].includes(v.quality) || !ten(v.wallet, Number.isFinite) ||
      !ten(v.memories, m => record(m) && [m.days, m.sent, m.gifts].every(Array.isArray)) ||
      !Array.isArray(v.visits)) throw Error("无效的居民或场景记录");
  const out = { ...defaults, ...v, ...cameraFields(v, defaults) };
  for (const name of ["vehicleCamera", "rideYaw", "joy", "aboard", "onboard"]) delete out[name];
  if (![out.item, out.forum, out.plots4, out.flat5, out.visitedStalls].every(record) ||
      ![out.seen, out.mail, out.photos, out.plots, out.volume].every(Array.isArray) ||
      out.volume.length !== 3 || !out.volume.every(Number.isFinite) ||
      out.plots.length !== 3 || !out.plots.every(Number.isFinite) ||
      !Object.values(out.item).every(Number.isFinite) ||
      !Object.entries(out.plots4).every(([k, q]) => indexOfList(serials, +k) && record(q) &&
        indexOfList(residents, q.by) && [0, 1].includes(q.k)) ||
      !Object.entries(out.forum).every(([k, q]) => indexOfList(forums5, +k) && record(q) &&
        (q.by === -1 || indexOfList(residents, q.by)) && [0, 1, 2].includes(q.choice)) ||
      !out.mail.every(l => record(l) && indexOfList(residents, l.i)) ||
      !ten(out.hearts, h => record(h) && Array.isArray(h.recent) && indexOfList(pockets, h.place) &&
        [h.food, h.company, h.rest, h.bond].every(Number.isFinite)) ||
      !Object.entries(out.flat5).every(([k, f]) => indexOfList(homes, +k) && record(f) &&
        Array.isArray(f.stuff) && f.stuff.length === 4 &&
        f.stuff.every(a => a === null || (point(a) && Number.isInteger(a.r))) &&
        (f.extra === undefined || (Array.isArray(f.extra) && f.extra.length <= 8 &&
          f.extra.every(a => record(a) && typeof a.id === "string" && point(a) && Number.isInteger(a.r) && a.r >= 0 && a.r <= 3))) &&
        (!f.guest || (point(f.guest) && indexOfList(residents, f.guest.id))))) throw Error("无效的生活记录");
  for (const k of ["camLock", "miniMap", "miniZoom", "comfort", "curveWorld", "inPark", "inAqua"])
    if (typeof out[k] !== "boolean") out[k] = defaults[k];
  if (out.inPark && (out.inRoom || out.layer)) out.inPark = false;
  if (out.inAqua && (out.inRoom || out.layer || out.inPark)) out.inAqua = false;
  out.outfit = record(v.outfit) && typeof v.outfit.custom === "boolean"
    ? {
        custom: v.outfit.custom,
        hat: typeof v.outfit.hat === "string" ? v.outfit.hat : "none",
        bag: typeof v.outfit.bag === "boolean" ? v.outfit.bag : false,
        hatCol: Number.isInteger(v.outfit.hatCol) ? v.outfit.hatCol : 0xf0a63a,
        topCol: Number.isInteger(v.outfit.topCol) ? v.outfit.topCol : 0xfff2dc,
        pantsCol: Number.isInteger(v.outfit.pantsCol) ? v.outfit.pantsCol : 0x3d6899,
        hairCol: Number.isInteger(v.outfit.hairCol) ? v.outfit.hairCol : 0x542e29,
        bagCol: Number.isInteger(v.outfit.bagCol) ? v.outfit.bagCol : 0xd96b43,
        style: [0, 1, 2, 3, 4].includes(v.outfit.style) ? v.outfit.style : 4,
      }
    : { custom: false, hat: "none", bag: false, style: 4 };
  out.fauna = record(v.fauna)
    ? Object.fromEntries(Object.entries(v.fauna).filter(([k, n]) => typeof k === "string" && Number.isSafeInteger(n) && n >= 0))
    : {};
  out.sprites = Array.isArray(v.sprites) ? v.sprites.filter((n) => Number.isInteger(n) && n >= 0 && n < 24) : [];
  out.wish = typeof v.wish === "string" ? v.wish.slice(0, 60) : "";
  out.wishDay = Number.isSafeInteger(v.wishDay) && v.wishDay >= 0 ? v.wishDay : 0;
  out.lastNoteDay = Number.isSafeInteger(v.lastNoteDay) && v.lastNoteDay >= 0 ? v.lastNoteDay : 0;
  out.ownedFurn = Array.isArray(v.ownedFurn) ? [...new Set(v.ownedFurn.filter((id) => typeof id === "string"))] : [];
  out.aquarium = Array.isArray(v.aquarium) ? [...new Set(v.aquarium.filter((id) => typeof id === "string"))] : defaults.aquarium;
  out.caught = record(v.caught)
    ? Object.fromEntries(Object.entries(v.caught).filter(([k, n]) => typeof k === "string" && Number.isSafeInteger(n) && n >= 0))
    : {};
  out.lanterns = Number.isSafeInteger(v.lanterns) && v.lanterns >= 0 ? v.lanterns : 0;
  for (const k of ["camOutdoor", "camIndoor"])
    out[k] = record(v[k]) ? cameraFields(v[k], out) : null;
  if (!Number.isFinite(out.facing)) out.facing = defaults.facing;
  if (!Number.isFinite(out.orbit)) delete out.orbit;
  if (!point(out.bike)) out.bike = null;
  if (!point(out.goal) || typeof out.goal.name !== "string" || /[<>]/.test(out.goal.name)) out.goal = null;
  return out;
}
try {
  const raw = localStorage.getItem(key);
  if (raw !== null) state = readSave(raw);
} catch { /* Keep the playable defaults when storage is unavailable or corrupt. */ }

const joy = { x: 0, y: 0, run: false, active: false };
let resetTouch, syncTouch;
let vehicleCamera = null, rideYaw = 0, framing = null;
const activeCamera = () => fairRide?.camera || vehicleCamera || state;
function captureCamera() {
  if (!state.camLock && !vehicleCamera && !fairRide)
    state[state.inRoom ? "camIndoor" : "camOutdoor"] = cameraFields(state, state);
}
function restoreCamera(indoor) {
  const saved = indoor ? state.camIndoor : state.camOutdoor;
  if (!state.camLock && saved) Object.assign(state, saved);
  invalidateCamera();
}
function invalidateCamera() {
  framing = null;
  clearInput();
}
function clearJoy() {
  joy.x = joy.y = 0;
  joy.active = joy.run = false;
}
function clearInput() {
  held.clear();
  clearJoy();
  resetTouch?.();
}
function setLens(next) {
  lens = next;
  invalidateCamera();
  dirty = true;
}
function leaveVehicle() {
  detachFair();
  aboard = vehicleCamera = null;
  onboard = false;
  invalidateCamera();
}
let hero,
  ride = false,
  seat = false,
  pace = 0,
  anim = 0,
  gesture = "",
  until = 0,
  notice = 0,
  elapsed = 0,
  paused = false,
  dirty = true,
  vista = false,
  speed = 1,
  steps = 0,
  vY = 0,
  jump = 0,
  heroBounce = 0,
  recent = 0,
  lens = null,
  countFrames = 0;
const npc = [],
  rack = { x: -143, z: -20.04 },
  bike = cycle(outside),
  kitty = cat(outside),
  other = cat(outside);
kitty.rotation.y=2;
let loading5=false;
function save() {
  if(loading5)return;
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        ...state,
        ...fairRide?.landing,
        bike: ride ? { x: state.x, z: state.z } : state.bike,
      }),
    );
    return true;
  } catch {tell("无法写入存档，请检查浏览器本地存储。");return false}
}
function tell(s, t = 3.3) {
  $("toast").textContent = s;
  $("toast").hidden = false;
  notice = elapsed + t;
}
const touchPoses = new Set(["pet_low", "feed_low", "feed_mid", "feed_high", "brush", "toss", "massage"]);
let targeting = null;
const affection = (() => {
  const heart = new T.Shape();
  heart.moveTo(0, -0.52);
  heart.bezierCurveTo(-0.9, 0.06, -0.4, 0.78, 0, 0.29);
  heart.bezierCurveTo(0.4, 0.78, 0.9, 0.06, 0, -0.52);
  const star = new T.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 0.155 : 0.61;
    star[i ? "lineTo" : "moveTo"](cos((i * P) / 4) * r, sin((i * P) / 4) * r);
  }
  const pools = [heart, star].map((shape, i) => {
    const m = new T.MeshBasicMaterial({ color: i ? 0xffe284 : 0xff5572, side: T.DoubleSide });
    m.onBeforeCompile = curvePlainShader;
    const inst = new T.InstancedMesh(new T.ShapeGeometry(shape, 8), m, 12);
    inst.instanceMatrix.setUsage(T.DynamicDrawUsage);
    inst.frustumCulled = false;
    inst.count = 0;
    scene.add(inst);
    return inst;
  });
  const motes = Array.from({ length: 24 }, () => ({ end: -1 })),
    dummy = new T.Object3D();
  let next = 0;
  return {
    burst(anchor, delay) {
      for (let i = 0; i < 8; i++) {
        const p = motes[next++ % motes.length];
        p.anchor = anchor;
        p.park = state.inPark;
        p.start = elapsed + delay + i * 0.116;
        p.end = p.start + 1.27;
        p.angle = i * 2.4;
      }
    },
    tick() {
      pools[0].count = pools[1].count = 0;
      for (let i = 0; i < motes.length; i++) {
        const p = motes[i];
        if (elapsed >= p.end || elapsed < p.start || p.park !== state.inPark || state.inRoom || state.inAqua) continue;
        const u = (elapsed - p.start) / 1.27,
          pool = pools[i % 2],
          a = p.anchor;
        a.head.getWorldPosition(dummy.position);
        dummy.position.x += cos(p.angle) * (0.145 + u * 0.334);
        dummy.position.y += a.fh * a.o.scale.y * 0.67 + 0.13 + u * 0.798;
        dummy.position.z += sin(p.angle) * (0.173 + 0.214 * u);
        dummy.quaternion.copy(cam.quaternion);
        dummy.rotateZ(0.27 * sin(p.angle + u * 5));
        dummy.scale.setScalar((i % 2 ? 0.148 : 0.194) * sin(P * u) ** 0.57);
        dummy.updateMatrix();
        pool.setMatrixAt(pool.count++, dummy.matrix);
      }
      for (let i = 0; i < 2; i++) {
        const pool = pools[i];
        pool.visible = pool.count > 0;
        if (pool.count) pool.instanceMatrix.needsUpdate = true;
      }
    },
  };
})();
function pose(name, d = 1.71, opts = null) {
  gesture = name;
  until = elapsed + d;
  const physical = touchPoses.has(name);
  targeting = opts || physical ? { ...opts, name, start: elapsed, end: until, physical } : null;
  if (opts?.burst?.animal) affection.burst(opts.burst.animal, opts.feedbackAt ?? 0.53);
  if (physical || name === "shop" || name === "wave" || name === "work") heroBounce = 0.085;
}
function greetAnimal(o, name, prop = null, d = 3.25) {
  const a = o.animal,
    p = o.position,
    dx = p.x - state.x,
    dz = p.z - state.z;
  const gap = hypot(dx, dz),
    angle = gap > 0.01 ? atan2(dx, dz) : state.facing;
  const toss = name === "toss",
    groom = name === "brush",
    massage = name === "massage";
  const canopy = a.kind === "redPanda",
    pet = name === "pet_low";
  const contact = touchPoses.has(name) && !toss && !canopy;
  // Standoff in metres, including the bowed neck or outstretched trunk.
  const reach =
    {
      elephant: massage ? 2.12 : pet ? 2.65 : 2.84,
      giraffe: 2.116,
      zebra: 2.05,
      deer: 1.79,
      pig: pet ? 0.94 : 1.193,
      youpi: pet ? 0.914 : 1.106,
      alpaca: 0.872,
      sheep: groom ? 0.833 : 0.959,
      rabbit: pet ? 0.737 : 0.913,
      kiwi: pet ? 0.759 : 0.987,
      panda: 1.249,
      capy: pet ? 1.015 : 1.389,
      platypus: 0.934,
    }[a.kind] ?? 1.12;
  const approach = contact ? clamp(abs(gap - reach) * 0.264, 0.42, 1.64) : 0.48;
  d += max(0, approach - 0.69);
  pose(name, d, {
    targetX: state.x + sin(angle) * max(gap, 0.1),
    targetZ: state.z + cos(angle) * max(gap, 0.1),
    targetY: p.y + a.hy * o.scale.y,
    prop,
    burst: o,
    feedbackAt: toss ? 1.57 : canopy ? 1.86 : approach,
  });
  o.petUntil = o.eatUntil = o.brushUntil = o.massageUntil = 0;
  o.happyUntil = until;
  o.biteAt = elapsed + (toss ? 1.57 : canopy ? 1.86 : approach * 0.81);
  if (name === "pet_low") o.petUntil = until;
  if (groom) o.brushUntil = until;
  if (massage) o.massageUntil = until;
  if (name.startsWith("feed_") || (toss && prop !== "shell")) o.eatUntil = until;
  a.visit = {
    action: targeting,
    angle,
    reach,
    approach,
    contact,
    x: state.x,
    z: state.z,
    yaw: o.rotation.y + a.stage.rotation.y,
    park: state.inPark,
  };
}
// Work in world space until the last step. The parent may turn while following
// its path, and the same gesture can start anywhere inside a prompt radius.
function visitHand(a, walk, dt) {
  const { o, stage, visit: v } = a,
    action = v.action,
    p = o.position,
    yaw = o.rotation.y;
  if (
    !v.leave &&
    (targeting !== action || elapsed >= until || state.inPark !== v.park || hypot(state.x - v.x, state.z - v.z) > 0.3)
  )
    v.leave = elapsed;
  const u = T.MathUtils.smoothstep(elapsed - action.start, 0, v.approach);
  const blend = u * (v.leave ? 1 - T.MathUtils.smoothstep(elapsed - v.leave, 0, v.approach) : 1);
  if (v.leave && blend <= 0) {
    stage.position.set(0, 0, 0);
    stage.rotation.y = 0;
    a.visit = null;
    return walk;
  }
  const targetYaw = v.angle + (action.name === "brush" ? P / 2 : P);
  v.yaw = smoothAngleStep(v.yaw, targetYaw, 5.9, dt);
  stage.rotation.y = atan2(sin(v.yaw - yaw), cos(v.yaw - yaw)) * (v.leave ? blend : 1);
  if (!v.contact) return walk;
  const x = v.x + sin(v.angle) * v.reach,
    z = v.z + cos(v.angle) * v.reach;
  const dx = x - p.x,
    dz = z - p.z,
    sc = blend / o.scale.x;
  let floor = p.y;
  if (v.park) {
    if (a.kind === "giraffe") floor = oasisTerrain(x, z);
    else if (a.kind === "capy") floor = oasisFootY(x, z) + 0.092;
    else floor = oasisFootY(x, z) + 0.038;
  }
  stage.position.set((dx * cos(yaw) - dz * sin(yaw)) * sc, (floor - p.y) * sc, (dx * sin(yaw) + dz * cos(yaw)) * sc);
  return mix(walk, 0, blend) + min(1, hypot(dx, dz)) * sin(blend * P);
}
function choose(id) {
  invalidateCamera();
  if (hero) hero.removeFromParent();
  state.id = id;
  hero = citizen(scene, id, true);
  hero.traverse((a) => (a.castShadow = false));
  streamRig(hero);
}
function space() {
  if (fairRide && !fairAvailable()) {
    if (slice) leaveFair();
    else detachFair();
  }
  layers.forEach(
    (o, i) => (o.visible = !state.inRoom && !state.inPark && !state.inAqua && (slice || state.layer === i)),
  );
  sections.visible = slice && !state.inPark && !state.inAqua;
  r.clippingPlanes = slice && !state.inPark && !state.inAqua ? [new T.Plane(new V(0, 0, -1), 48)] : [];
  inside.visible = state.inRoom;
  if (typeof oasisRoot !== "undefined" && oasisRoot) oasisRoot.visible = !!state.inPark;
  if (typeof aquaRoot !== "undefined" && aquaRoot) aquaRoot.visible = !!state.inAqua;
  showHome();
  dirty = true;
}
function spawn(id, x, z, yaw, mode = "idle", route = 0) {
  let o = citizen(people, id);
  o.rotation.y = yaw;
  at(o, x, 0.079, z);
  o.traverse((a) => (a.castShadow = false));
  streamRig(o);
  let n = { id, o, x, z, mode, route, until: -1 };
  npc.push(n);
}
for (let i = 0; i < 10; i++) spawn(i, 0, 0, 0);
choose(state.id);
space();
function valid(x, z, rad = 0.277, yard = false) {
  if (!yard && state.inPark && typeof oasisValid === "function") return oasisValid(x, z, rad);
  if (!yard && state.inAqua && typeof aquaValid === "function") return aquaValid(x, z, rad);
  if (!yard && climb(x, z, rad)) return true;
  if (!yard && state.upper && abs(state.x) < 12) return false;
  if (!yard && !state.inRoom && state.layer) return underground(x, z, rad);
  if (state.inRoom && !yard) {
    if(overlaps5(state.roomId,x,z,rad))return false;
    if (
      abs(x) > homes[state.roomId][3] - rad ||
      abs(z) > homes[state.roomId][4] - rad
    )
      return false;
  } else {
    if (
      abs(x) > 191.8 - rad ||
      z < -191.8 + rad ||
      z > 167.8 - rad ||
      (z > 67.96 - rad &&
        z < 98.04 + rad &&
        abs(abs(x) - 82) > 5.69 - rad &&
        (!(state.mask & 2) || abs(x + 10) > 1.85 - rad))
    )
      return false;
    if (
      !(state.mask & 1) &&
      abs(x + 139) < 2.5 + rad &&
      abs(z + 39) < 0.21 + rad
    )
      return false;
    if ((state.mask & 4) && abs(x - 164) < 17 + rad && abs(z + 58) < 11.5 + rad) return false;
    if (
      lifts.some(
        (l) =>
          !l.i && abs(x - l.x) < 1.4 + rad && abs(z - l.z + 1) < 0.69 + rad,
      )
    )
      return false;
  }
  for (let [a, b, c, d] of state.inRoom && !yard
    ? rooms[state.roomId].blocks
    : walls)
    if (x > a - rad && x < c + rad && z > b - rad && z < d + rad) return false;
  return true;
}
function locate(x, z) {
  if (valid(x, z)) {
    state.x = x;
    state.z = z;
    return;
  }
  for (let r = 0.21; r < 6; r += 0.174)
    for (let t = 0; t < TAU; t += 0.33)
      if (valid(x + r * cos(t), z + r * sin(t)))
        return locate(x + r * cos(t), z + r * sin(t));
  state.x = 0;
  state.z = 0;
}
locate(state.x, state.z);
const distance = (a, b = state) => hypot(a.x - b.x, a.z - b.z);
function enter(flag, k = 0) {
  auto = false;
  seat = false;
  state.upper = false;
  until = 0;
  fx("door");
  const home = homes[flag ? k : state.roomId];
  state.roomId = k;
  if (flag && !state.visits.includes(k)) state.visits.push(k);
  captureCamera();
  state.inRoom = flag;
  restoreCamera(flag);
  space();
  state.facing = flag ? P : 0;
  locate(flag ? 0 : home[1], flag ? home[4] - 0.69 : home[2]);
  heroBounce = 0.11;
  if (typeof spawnPuff === "function")
    spawnPuff(state.x, flag ? 0.09 : footY(state.x, state.z) + 0.08, state.z, 3, 0.35, 0xfff6dc, 1.05);
  tell(flag ? home[0] + " · R 看看屋里" : "回到" + zones[zone()]);
  save();
}
function mark(k, n = 1) {
  state.item[k] = (state.item[k] || 0) + n;
}
function spend(g, c, a, b) {
  if (state.time < a || state.time >= b)
    return tell("店休 · " + a + " 点至 " + b + " 点营业，按 T 调整时间");
  if (state.wallet[state.id] < c) return tell("随身的钱不够了");
  state.wallet[state.id] -= c;
  fx("shop");
  mark(g);
  if (g === "南风咖啡") state.memories[4].visits++;
  pose("shop");
  tell(g + " × " + state.item[g] + "　−" + c + " C");
  save();
}

action(0, 2.21, "回到街上", () => enter(false), 1.287, true);
action(-1.32, -0.79, "印明信片", printCard, 1.51, true);
action(
  1.28,
  -1.15,
  "休息",
  () =>
    panel("休息", "明早会收到来信。", [
      ["睡到明早", rest],
      ["午睡一小时", () => tickClock(1)],
    ]),
  1.32,
  true,
);
action(-147, -19.89, "摸摸柚皮", () => {
  function befriend(feed) {
    greetAnimal(kitty, feed ? "feed_low" : "pet_low", feed ? "fish" : null);
    mark("摸猫");
    logFauna("youpi");
    fx("cat");
    tell(feed ? "柚皮低头小口嚼着鱼干，胡须一颤一颤。" : "柚皮拱起背蹭蹭手心，眯着眼咕噜咕噜。");
  }
  panel("井巷的橘猫 · 柚皮", "柚皮把尾巴弯成了小问号。门廊的小罐子里还留着它爱吃的鱼干。", [
    ["蹲下来，挠挠下巴", () => befriend(false)],
    ["喂柚皮一条小鱼干", () => befriend(true)],
  ]);
});
bench(cell(58.5, 35.8), 58.5, 35.8);
action(58.5, 35.8, "坐在树下", () => {
  seat = true;
  state.x = 58.5;
  state.z = 35.75;
  state.facing = 0;
  pose("sit", 10000);
});
function bikePoint() {
  let a = [
    ...racks.map(([x, z]) => ({ x, z })),
    ...(state.bike ? [state.bike] : []),
  ];
  return a.sort((a, b) => distance(a) - distance(b))[0];
}
function canBorrow() {
  return !state.inRoom && !state.inPark && !state.inAqua && state.layer === 0 && !state.upper && !aboard && !ride && !seat &&
    distance(bikePoint()) < 2.322;
}
function options() {
  const fair = fairOption();
  if (fair) return [fair];
  if (state.inAqua) {
    if (seat) return [{ k: "E", name: "起身", fn: rise }];
    const spot = (typeof aquaOptions === "function" ? aquaOptions() : [])
      .sort((a, b) => distance(a) - distance(b))[0];
    return spot ? [{ ...spot, k: "E" }] : [];
  }
  if (state.inPark) {
    if (seat) return [{ k: "E", name: "起身", fn: rise }];
    const spot = [
      ...parkOptions(),
      ...(typeof cozyOptions === "function" ? cozyOptions() : []),
    ].sort((a, b) => distance(a) - distance(b))[0];
    return spot ? [{ ...spot, k: "E" }] : [];
  }
  if (state.upper)
    return [
      {
        k: "E",
        name: "升降梯下街",
        fn: () => changeLevel(false, Math.sign(state.x) || 1),
      },
    ];
  if (ride) return [{ k: "F", name: "停车", fn: mount }];
  if (seat) return [{ k: "E", name: "起身", fn: rise }];
  if (state.inRoom && state.roomId) {
    const [, , , rw, rd] = homes[state.roomId];
    const s = suites[state.roomId];
    const floors = s && typeof suiteFloors === "function" ? suiteFloors(s) : [];
    const nearExit = state.z > rd - 1.32;
    const nearElev = floors.length > 1 && state.x > rw - 2.95 && state.z < -rd + 2.65;
    const nearStair = floors.length > 1 && state.x < -rw + 2.95 && state.z < -rd + 3.55;
    return [
      {
        k: "E",
        name: nearExit
          ? "回到街上"
          : nearElev
            ? "🛗 乘电梯 / 切换楼层"
            : nearStair
              ? "🪜 走楼梯 / 切换楼层"
              : "看看屋里",
        fn: nearExit ? () => enter(false) : houseMenu,
      },
    ];
  }
  const transitAction = travel();
  if (aboard || state.layer !== 0)
    return transitAction ? [{ ...transitAction, k: "E" }] : [];

  const spot = transitAction || [
    ...places.filter(a => (state.mask & 4 || !a.name.includes("更新住宅")) &&
      a.room === state.inRoom && distance(a) <= a.reach),
    ...parkOptions(),
    ...(typeof cozyOptions === "function" ? cozyOptions() : []),
  ].sort((a, b) => distance(a) - distance(b))[0];
  const res = spot ? [{ ...spot, k: "E" }] : [];
  if (!state.inRoom) {
    const near = npc.filter(n => n.o.visible && distance(n.o.position) < 1.86)
      .sort((a, b) => distance(a.o.position) - distance(b.o.position))[0];
    if (near) res.push({
      k: spot ? "Q" : "E",
      name: "跟" + who(near.id) + "打招呼",
      fn: () => chat(near),
    });
  }
  if (canBorrow()) res.push({ k: "F", name: "骑上单车", fn: mount });
  return res;
}
let standPoint;
function sitDown(k) {
  standPoint = { x: state.x, z: state.z };
  const [x, z] = { 24: [1.82, 1.66], 26: [-1.06, 0.33], 28: [1.02, 1.86] }[
    k
  ] || [state.x, state.z];
  seat = true;
  state.x = x;
  state.z = z;
  state.facing = k === 24 ? 0 : k === 28 ? P / 2 : -P / 2;
  pose("sit", 10000);
  tickClock(0.25);
  tell("歇了十五分钟 · E 起身");
}
function rise() {
  seat = false;
  until = 0;
  if (state.inRoom && standPoint) locate(standPoint.x, standPoint.z);
  else if(standPoint?.outdoor){locate(standPoint.x,standPoint.z);standPoint=null}
  else locate(49, 26.87);
}
function mount() {
  if (!ride) {
    if (!canBorrow()) return;
    const offset = bikePoint();
    // first prefer a marked spot on the side of the rack facing the road
    let found = false;
    for (let range of [0.72, 0.48, 0.93, 1.1, 1.29, 1.55, 0.25, 0]) {
      let x = offset.x,
        z = offset.z - range;

      if (valid(x, z, 0.435) && distance({ x, z }) < 2.58) {
        state.x = x;
        state.z = z;
        found = true;
        break;
      }
    }
    if (!found)
      for (let j = 0; j < 12; j++) {
        let angle = (j * P) / 6,
          x = state.x + 0.57 * cos(angle),
          z = state.z + 0.57 * sin(angle);
        if (valid(x, z, 0.44)) {
          state.x = x;
          state.z = z;
          found = true;
          break;
        }
      }
    if (!found) return tell("靠近车道一侧再试");
  }
  auto = false;
  ride = !ride;
  pace = 0;
  state.bike = { x: state.x, z: state.z };
  if (ride) rideYaw = state.yaw;
  state.facing = P + rideYaw;
  invalidateCamera();
  if (ride) tell("W 加速　S 刹车或倒车　A / D 转向　F 停车");
  else {
    let x = state.x,
      z = state.z;
    for (let i = 0; i < 10; i++) {
      let k =
        state.facing + P / 2 + (i % 2 ? -1 : 1) * Math.floor(i / 2) * 0.72;
      if (valid(x + sin(k) * 0.78, z + cos(k) * 0.78)) {
        locate(x + sin(k) * 0.78, z + cos(k) * 0.78);
        break;
      }
    }
  }
  save();
}
function step(dt) {
  const down = (k) => Number(held.has(k)),
    keyboard = down("KeyD") || down("KeyA") || down("KeyW") || down("KeyS"),
    a = keyboard ? down("KeyD") - down("KeyA") : joy.x,
    b = keyboard ? down("KeyW") - down("KeyS") : ride && abs(joy.y) < 0.14 ? 0 : joy.y;
  const camera = activeCamera();
  camera.yaw += dt * 1.76 * (down("ArrowLeft") - down("ArrowRight"));
  camera.tilt = clamp(
    camera.tilt + dt * (down("ArrowDown") - down("ArrowUp")),
    -0.82,
    1.28,
  );
  if (aboard || fairRide) return;
  const run = keyboard ? down("ShiftLeft") || down("ShiftRight") : joy.run;
  const s = dt * (run ? 4.64 : 2.25) / (keyboard ? max(hypot(a, b), 1) : 1);
  if (ride) {
    const turn = a * dt * (1.74 - 0.082 * abs(pace));
    rideYaw -= turn;
    if (!state.camLock) state.yaw -= turn;
    pace = clamp(
      pace +
        dt * (4.43 * b - (b ? 0 : Math.sign(pace) * min(3.41, abs(pace) / dt))),
      -2.4,
      7.76,
    );
  }
  let f = ride ? dt * pace : b * s,
    q = ride ? 0 : a * s,
    y = ride ? rideYaw : state.yaw,
    dx = q * cos(y) - f * sin(y),
    dz = -q * sin(y) - f * cos(y);
  if (seat) {
    dx = dz = 0;
  }
  if (auto) {
    if (a || b || ride || seat || state.layer || state.inRoom) auto = false;
    else if (routePath.length) {
      let [u, v] = routePath[0],
        gap = hypot(u - state.x, v - state.z),
        k = min(1, (dt * 4.3) / max(gap, 0.01));
      dx = (u - state.x) * k;
      dz = (v - state.z) * k;
      if (k === 1) routePath.shift();
    } else auto = false;
  }
  if (!state.inRoom && !state.layer && hypot(dx, dz) > 0.001) {
    let gradeNow =
      (footY(state.x + dx, state.z + dz) - footY(state.x, state.z)) /
      hypot(dx, dz);
    let rate = 1 / (1 + max(0, gradeNow) * (ride ? 2.5 : 1.32));
    if (!auto) {
      dx *= rate;
      dz *= rate;
    }
  }
  let cnt = max(1, Math.ceil(hypot(dx, dz) / 0.071)),
    x = state.x,
    z = state.z,
    rad = ride ? 0.371 : 0.272;
  for (let i = 0; i < cnt; i++) {
    let xx = state.x + dx / cnt;
    if (valid(xx, state.z, rad)) {
      if (!state.inRoom && !state.layer && !ride && !auto) {
        if (climb(xx, state.z, rad) && abs(xx) < 12) state.upper = true;
        if (abs(xx) >= 12) state.upper = false;
      }
      state.x = xx;
    }
    if (valid(state.x, state.z + dz / cnt, rad)) state.z += dz / cnt;
  }
  let d = hypot(state.x - x, state.z - z);
  if (auto && d < 0.001 && hypot(dx, dz) > 0.01) {
    auto = false;
    tell("路边有障碍，试试绕一步。");
  }
  stepTick += d;
  if (stepTick > (ride ? 1.1 : 0.82) && !jump) {
    stepTick = 0;
    const onWood = state.inRoom || (state.inPark && typeof onOasisBridge === "function" && onOasisBridge(state.x, state.z)) || (!state.inPark && !state.inAqua && state.z > 64.5 && state.z < 72 && abs(state.x - 4.2) < 9.5);
    const onGrass = (state.inPark && !onWood) || (!state.inPark && !state.inRoom && !state.inAqua && abs(state.x - 52) < 21 && ((state.z > 6.5 && state.z < 34.5) || (state.z > -29.5 && state.z < -10.5)));
    const wetStep = state.weather === 1 && !state.inRoom && !state.inAqua && !state.layer;
    if (ride) {
      note(82, 0.13, 0.09, 2, "triangle", 0, 55);
    } else if (wetStep) {
      note(420 + (rand() - 0.5) * 60, 0.065, 0.11, 2, "sine", 0, 680);
      note(165, 0.07, 0.11, 2, "triangle", 0, 75);
    } else if (onWood) {
      note(245 + (rand() - 0.5) * 24, 0.075, 0.15, 2, "triangle", 0, 105);
    } else if (onGrass) {
      note(310 + (rand() - 0.5) * 35, 0.055, 0.09, 2, "sine", 0, 175);
    } else {
      note(152 + (rand() - 0.5) * 18, 0.082, 0.145, 2, "triangle", 0, 58);
    }
    // 奔跑、绿洲草地或雨天漫步时在脚后扬起轻盈卡通小粉尘/水珠
    if (typeof spawnPuff === "function" && (held.has("ShiftLeft") || held.has("ShiftRight") || ride || wetStep || onGrass)) {
      const py = state.inRoom ? 0.09 : (state.layer ? levels[state.layer] : footY(state.x, state.z)) + 0.08;
      const puffCol = wetStep ? 0xd9f5ff : onGrass ? 0xf5f7d8 : 0xfff3d6;
      spawnPuff(state.x - sin(state.facing) * 0.18, py, state.z - cos(state.facing) * 0.18, ride ? 2 : 1, 0.28, puffCol, ride ? 0.95 : 0.78);
    }
  }
  if (ride) {
    state.facing = rideYaw + P;
    if (d === 0) pace *= 0.65;
  } else if (d > 0.0001) {
    let a = atan2(dx, dz) - state.facing;
    state.facing += atan2(sin(a), cos(a)) * min(1, dt * 16);
    until = 0;
  }
  const prevJump = jump;
  jump = max(0, jump + dt * vY);
  vY = jump ? vY - dt * 12 : 0;
  // 起跳拉伸、落地柔软回弹（动森 Squash & Stretch 触感）
  if (prevJump === 0 && jump > 0) {
    heroBounce = -0.15;
    if (typeof spawnPuff === "function")
      spawnPuff(state.x, state.inRoom ? 0.09 : footY(state.x, state.z) + 0.08, state.z, 3, 0.42, 0xfff6dc, 1.05);
  } else if (prevJump > 0 && jump === 0) {
    heroBounce = 0.16;
    if (typeof spawnPuff === "function")
      spawnPuff(state.x, state.inRoom ? 0.09 : footY(state.x, state.z) + 0.08, state.z, 4, 0.55, state.weather === 1 ? 0xd9f5ff : 0xfff4d4, 1.12);
  }
  heroBounce *= Math.exp(-dt * 11.5);
  if (abs(heroBounce) < 0.002) heroBounce = 0;
  const sy = 1 - heroBounce;
  const sxz = 1 + heroBounce * 0.55;
  hero.scale.set(sxz, sy, sxz);
  let mode = ride
    ? "bike"
    : seat
      ? "sit"
      : jump
        ? "jump"
        : elapsed < until
          ? gesture
          : "idle";
  let h = state.inRoom
    ? 0.072
    : (state.layer ? levels[state.layer] : footY(state.x, state.z)) + 0.081 + 0;
  at(hero, state.x, h + jump, state.z);
  const action = elapsed < until && mode === targeting?.name ? targeting : null;
  if (action && Number.isFinite(action.targetX) && Number.isFinite(action.targetZ)) {
    if (action.burst?.animal && (action.name === "toss" || action.burst.animal.kind === "redPanda")) {
      const p = action.burst.position;
      action.targetX = p.x;
      action.targetZ = p.z;
      const a = action.burst.animal;
      action.targetY = p.y + (a.hy + (a.kind === "redPanda" ? 0.39 : 0)) * action.burst.scale.y;
    }
    const facing = atan2(action.targetX - state.x, action.targetZ - state.z);
    state.facing = smoothAngleStep(state.facing, facing, 7.4, dt);
  }
  hero.rotation.y = state.facing;
  hero.act(elapsed, d, dt, mode, action);
  if (!state.inRoom && !state.inPark && !state.inAqua) {
    bike.visible = true;
    let a = ride ? state : state.bike || rack;
    at(bike, a.x, ride ? h : 0.08 + archY(a.x, a.z), a.z);
    if (ride) {
      bike.rotation.y = state.facing;
      bike.spin(d);
    }
  } else {
    bike.visible = false;
  }
}
function world(dt) {
  tickFair(dt);
  const inWorld = !state.inPark && !state.inAqua;
  if (inWorld) {
    transit(dt);
    incidents();stage5();
    swoop();
    roomThings();visitor5();
  }
  const t = elapsed;
  if (inWorld) {
    hearts5();life(dt);textureSound5();
  }
  sounds();
  neighbourhoodSound();
  if (inWorld) {
    if (!state.item.摸猫 || state.item.摸猫 < 2) at(kitty, -147, 0.08, -19.89);
    kitty.tick(t,state.item.摸猫>=2&&distance(kitty.position)>1&&distance(kitty.position)<4.6&&!ride?1:0);
    at(other, 40 + 0.8 * sin(t), 0.09, 103);
    other.rotation.y=smoothAngleStep(other.rotation.y,cos(t)>0?P/2:-P/2,4,dt);
    other.tick(t,abs(cos(t))*.8);
  }
  tickPark(dt);
  affection.tick();
  if (typeof tickAquariumWorld === "function") tickAquariumWorld(dt);
  if (typeof tickLiving === "function" && inWorld) tickLiving(dt);
  if (typeof tickCozy === "function") tickCozy(dt);
  if (inWorld) {
    gate.visible = !(state.mask & 1);
    passage.visible = !gate.visible;
    link.visible = !!(state.mask & 2);
    let site = front.get("studio");
    site.empty.visible = !(state.mask & 4);
  }
  if (!state.inRoom && inWorld && !state.layer && !aboard && !vista) {
    let j = zone(),
      p = A.places[j];
    if (
      !state.seen.includes(j) &&
      p.box.some(
        ([a, b, c, d]) =>
          a <= state.x && c >= state.x && b <= -state.z && d >= -state.z,
      )
    ) {
      state.seen.push(j);
      tell("初访 · " + p.name + "   " + state.seen.length + "/23");
    }
    if (state.goal && distance(state.goal) < 2.48) {
      tell("抵达 · " + state.goal.name);
      state.goal = null;
      fx("card");
    }
  }
  for (let [j, o] of breeze.entries()) o.rotation.x = 0.074 * sin(t * 1.77 + j);
}
