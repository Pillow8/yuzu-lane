paving();
cultures();
districts();
interiors();
infra();
routes();
marks4(); evening5();
flyway();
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
  rain: false,
  item: {},
  wallet: residents.map((a) => a.versions[0].balance),
  quality: 1,
  eco: true,
  bike: null,
  facing: 2.68,
  inRoom: false,
});
let state = def(),
  auto = false,
  routePath = [];
try {
  let v = JSON.parse(localStorage.getItem(key));
  if (
    v &&
    residents[v.id] &&
    Number.isFinite(v.x + v.z + v.yaw + v.tilt + v.zoom + v.time) &&
    abs(v.x) < (v.layer === 2 ? 257 : 194) &&
    abs(v.z) < 194 &&
    Array.isArray(v.memories) &&
    v.memories.length === 10 &&
    Array.isArray(v.visits) &&
    homes[v.roomId] &&
    v.wallet?.length === 10 &&
    [0, 1, 2].includes(v.quality)
  )
    state = { ...state, ...v };
} catch {}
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
  recent = 0,
  lens = null,
  countFrames = 0;
const npc = [],
  rack = { x: -143, z: -20.04 },
  bike = cycle(outside),
  kitty = cat(outside),
  other = cat(outside);
let loading5=false;
function save() {
  if(loading5)return;
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        ...state,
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
function pose(name, d = 1.71) {
  gesture = name;
  until = elapsed + d;
}
function choose(id) {
  if (hero) hero.removeFromParent();
  state.id = id;
  hero = citizen(scene, id, true);
  hero.traverse((a) => (a.castShadow = false));
  streamRig(hero);
}
function space() {
  layers.forEach(
    (o, i) => (o.visible = !state.inRoom && (slice || state.layer === i)),
  );
  sections.visible = slice;
  r.clippingPlanes = slice ? [new T.Plane(new V(0, 0, -1), 48)] : [];
  inside.visible = state.inRoom;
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
    if (abs(x - 164) < 17 + rad && abs(z + 58) < 11.5 + rad) return false;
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
  state.inRoom = flag;
  space();
  state.yaw = flag ? -0.22 : -0.32;
  state.tilt = flag ? 0.721 : 0.55;
  state.mode = 0;
  state.facing = flag ? P : 0;
  locate(flag ? 0 : home[1], flag ? home[4] - 0.69 : home[2]);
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
  pose("wave");
  kitty.happy = elapsed + 3;
  mark("摸猫");
  fx("cat");
  tell("柚皮眯起眼，咕噜咕噜。");
});
action(49, 26, "坐在树下", () => {
  seat = true;
  state.x = 49;
  state.z = 25.95;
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
function options() {
  if (state.upper)
    return [
      {
        k: "E",
        name: "升降梯下街",
        fn: () => changeLevel(false, Math.sign(state.x) || 1),
      },
    ];
  const train = travel();
  if (train) return train;
  if (ride) return [{ k: "F", name: "停车", fn: mount }];
  if (seat) return [{ k: "E", name: "起身", fn: rise }];
  if (state.inRoom && state.roomId)
    return [
      {
        k: "E",
        name: state.z > homes[state.roomId][4] - 1.32 ? "回到街上" : "看看屋里",
        fn:
          state.z > homes[state.roomId][4] - 1.32
            ? () => enter(false)
            : houseMenu,
      },
    ];
  let all = places.filter(
    (a) =>
      (state.mask & 4 || !a.name.includes("更新住宅")) &&
      a.room === state.inRoom &&
      distance(a) <= a.reach,
  );
  if (!state.inRoom) {
    for (let n of npc)
      if (n.o.visible) {
        let a = { x: n.o.position.x, z: n.o.position.z };
        if (distance(a) < 1.86)
          all.push({
            ...a,
            name: "跟" + residents[n.id].name + "打招呼",
            fn: () => {
              chat(n);
            },
          });
      }
  }
  all.sort((a, b) => distance(a) - distance(b));
  let near = all.find((t) => t.name.startsWith("跟")),
    spot = all.find((t) => t !== near && !t.name.startsWith("跟"));
  let res = all.length ? [{ k: "E", ...(spot || near) }] : [];
  if (spot && near) res.push({ k: "Q", ...near });
  if (!state.inRoom && distance(bikePoint()) < 2.322)
    res.push({ k: "F", name: "骑上单车", fn: mount });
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
  state.facing = P + state.yaw;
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
    a = down("KeyD") - down("KeyA"),
    b = down("KeyW") - down("KeyS");
  state.yaw += dt * 1.76 * (down("ArrowLeft") - down("ArrowRight"));
  state.tilt = clamp(
    state.tilt + dt * (down("ArrowDown") - down("ArrowUp")),
    -0.52,
    1.28,
  );
  if (aboard) return;
  let s =
    (dt * (down("ShiftLeft") || down("ShiftRight") ? 4.64 : 2.25)) /
    max(hypot(a, b), 1);
  if (ride) {
    state.yaw -= a * dt * (1.74 - 0.082 * abs(pace));
    pace = clamp(
      pace +
        dt * (4.43 * b - (b ? 0 : Math.sign(pace) * min(3.41, abs(pace) / dt))),
      -2.4,
      7.76,
    );
  }
  let f = ride ? dt * pace : b * s,
    q = ride ? 0 : a * s,
    y = state.yaw,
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
    note(
      ride ? 82 : state.inRoom || state.z > 12.8 ? 235 : 146,
      ride ? 0.13 : 0.089,
      ride ? 0.09 : 0.172,
      2,
      "triangle",
      0,
      55,
    );
  }
  if (ride) {
    state.facing = state.yaw + P;
    if (d === 0) pace *= 0.65;
  } else if (d > 0.0001) {
    let a = atan2(dx, dz) - state.facing;
    state.facing += atan2(sin(a), cos(a)) * min(1, dt * 16);
    until = 0;
  }
  jump = max(0, jump + dt * vY);
  vY = jump ? vY - dt * 12 : 0;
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
  hero.rotation.y = state.facing;
  hero.act(elapsed, d, dt, mode);
  if (!state.inRoom) {
    let a = ride ? state : state.bike || rack;
    at(bike, a.x, ride ? h : 0.08 + archY(a.x, a.z), a.z);
    if (ride) {
      bike.rotation.y = state.facing;
      bike.spin(d);
    }
  }
}
function world(dt) {
  transit(dt);
  incidents();stage5();
  swoop();
  roomThings();visitor5();
  const t = elapsed;
  hearts5();life(dt);textureSound5();
  sounds();
  neighbourhoodSound();
  if (!state.item.摸猫 || state.item.摸猫 < 2) at(kitty, -147, 0.08, -19.89);
  kitty.tick(t * (kitty.happy > t ? 3 : 1));
  kitty.rotation.y = 2;
  at(other, 40 + 0.8 * sin(t), 0.09, 103);
  other.tick(t);
  gate.visible = !(state.mask & 1);
  passage.visible = !gate.visible;
  link.visible = !!(state.mask & 2);
  let site = front.get("studio");
  site.empty.visible = !(state.mask & 4);
  if (!state.inRoom && !state.layer && !aboard && !vista) {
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
