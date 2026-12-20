const suites = [null, null, null, null];
function interiors() {
  for (let [i, key] of ["lane", "floral", "guest", "music"].entries()) {
    let b = front.get(key);
    homes[i][1] = b.dx;
    homes[i][2] = b.dz;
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
    homes.push([s.name, b.dx, b.dz, s.w / 2, s.d / 2]);
    suites.push(s);
    rooms.push(null);
    action(b.dx, b.dz, "进入 " + s.name, () => enter(true, k), 2.21);
  }
  action(-145, -22.26, "走进 16 号", () => enter(true), 1.91);
}
function suite(k) {
  let s = suites[k],
    [title, , , w, d] = homes[k],
    o = group(inside),
    p = group(o),
    blocks = [],
    walls = [],
    c = s.accent || [sea, red, green, blue, oak][k % 5];
  function solid(x, z, a, b) {
    blocks.push([x - a / 2, z - b / 2, x + a / 2, z + b / 2]);
  }
  let store = s.type !== "flat" && s.type !== "salon";
  box(p, wood, 0, -0.14, 0, w * 2 + 0.41, 0.34, d * 2 + 0.41, 0.12);
  for (let j = 0; j < 18; j++)
    flat(
      p,
      store ? linen : s.tatami ? 0xd1bd78 : oak,
      0,
      0.046,
      ((j + 0.5) * d) / 9 - d,
      w * 2,
      0.043,
      d / 9 - 0.018,
      store ? "paving" : "wood",
    );
  for (let i = 0; i < 4; i++) {
    let a = (i * P) / 2,
      t = i % 2 ? w : d,
      u = i % 2 ? d : w,
      q = group(o, -sin(a) * (t + 0.09), 0, -cos(a) * (t + 0.09), a);
    walls.push({ o: q, x: -sin(a), z: -cos(a) });
    box(
      q,
      i === 0 ? color(c, 0.96) : cream,
      0,
      1.68,
      0,
      2 * u + 0.27,
      3.38,
      0.187,
      0.078,
      "plaster",
    );
    for (let y of [0.21, 3.22])
      flat(q, wood, 0, y, 0.13, u * 2, 0.18, 0.16, "wood");
    if (i === 2) entry(q, 0, 0.14, c, "出");
    else if (i !== 3) windowSet(q, 0, 1.97, 0.22, u * 1.19, 1.77, c, 2);
    else if(k>12)sign(q, s.name, 0, 2.26, 0.27, u * 1.51, 0.76);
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
          flat(
            p,
            m,
            x + j * 0.219,
            y + 0.19,
            z + 0.23,
            0.184,
            0.3 + rand() * 0.16,
            0.36,
          );
        else cyl(p, m, x + j * 0.22, y + 0.23, z + 0.23, 0.187, 0.39, 0.74);
      }
    }
  }
  if (k >= 24) {
    let [x, z] = tenantRoom(p, s, w, d, solid, shelf);
    staff(o, s, k, x, z);
    solid(x, z, 0.55, 0.51);
  } else if (store) {
    let warehouse = s.id === "cargo",
      bakery = s.goods,
      desk = s.id === "office",
      books = s.id === "library";
    box(p, c, 0, 0.62, -1.21, w * 1.26, 1.13, 1.05, 0.12, "wood");
    solid(0, -1.21, w * 1.28, 1.11);
    box(p, cream, 0, 1.21, -1.21, w * 1.31, 0.13, 1.11);
    sign(p, s.name, 0, 0.75, -0.63, w * 1.14, 0.54);
    for (let j of [-1, 1]) {
      if (warehouse) {
        for (let i = 0; i < 3; i++) {
          box(p, oak, j * (w - 1), 0.57 + i, 0, 1.32, 0.94, 1.63);
          flat(p, cream, j * (w - 1), 0.57 + i, 0.81, 0.18, 0.94, 0.062);
        }
        solid(j * (w - 1), 0, 1.32, 1.63);
      } else
        shelf(j * (w - 1.03), -d + 0.61, books || desk || s.id === "print");
      if (bakery)
        for (let i = 1; i <= 5; i++)
          ball(
            p,
            i % 2 ? oak : linen,
            i * j * 0.31,
            1.45,
            -1.13,
            0.34,
            0.31,
            0.48,
          );
      else if (desk || s.id === "print") {
        box(p, ink, j * 1.34, 1.72, -1.36, 1.25, 0.87, 0.173);
        flat(p, sea, j * 1.34, 1.75, -1.27, 1.18, 0.69, 0.03);
      } else if (s.id === "clinic") {
        box(p, cream, j * 2.91, 0.66, 0.72, 1.11, 1.17, 2.65, 0.13);
        box(p, mint, j * 2.91, 1.23, 0.84, 1.11, 0.16, 1.71);
        solid(j * 2.91, 0.72, 1.11, 2.65);
      }
    }
    if (books || bakery) {
      cyl(p, wood, w - 1.12, 0.5, 1.34, 1.46, 0.86);
      solid(w - 1.12, 1.34, 1.47, 1.47);
    }
    staff(o, s, k, 0, -2.18);
    solid(0, -2.18, 0.5, 0.5);
  } else {
    let bedW = s.double ? 2.02 : 1.34,
      x = -w + bedW / 2 + 0.28,
      z = -d + 1.83;
    if (s.type === "salon" || s.id === "US") {
      box(p, c, x, 0.48, z, 1.36, 0.88, 2.81, 0.28, "felt");
      box(p, c, x - 0.51, 0.94, z, 0.48, 1.02, 2.72, 0.19);
      solid(x, z, 1.47, 2.81);
    } else {
      for (let j = 0; j <= (s.bunk ? 1 : 0); j++) {
        let y = (s.tatami ? 0.18 : 0.43) + j * 1.34;
        box(p, bark, x, y, z, bedW, 0.21, 2.63, 0.088, "wood");
        box(p, c, x, y + 0.21, z + 0.12, bedW, 0.29, 2.23, 0.14, "felt");
        box(p, milk, x, y + 0.23, z - 0.92, bedW * 0.83, 0.22, 0.59, 0.11);
      }
      if (s.bunk)
        for (let u of [-1, 1])
          for (let t of [-1, 1])
            cyl(p, wood, x + u * bedW * 0.49, 1, z + t * 1.27, 0.11, 2.1);
      solid(x, z, bedW, 2.66);
    }
    if (w > 2.4) shelf(w - 1.16, -d + 0.61, s.books || s.id === "court");
    let h = s.tatami ? 0.34 : 0.74;
    box(p, wood, w - 0.79, h, 0.01, 1.22, 0.143, 1.84, 0.086, "wood");
    solid(w - 0.79, 0, 1.22, 1.84);
    for (let t of [-1, 1]) {
      flat(p, wood, w - 0.79, h / 2, t * 0.74, 0.91, h, 0.11);
      cyl(p, milk, w - 0.77, h + 0.21, t * 0.41, 0.26, 0.25);
    }
    flat(p, c, 0, 0.08, d * 0.42, 1.53, 0.02, 1.12, "felt");
    if (s.id === "strand")
      cyl(p, teal, w - 0.56, h + 0.42, 0, 0.42, 0.72, 0.79);
  }
  planter(p, -w + 0.55, 0.09, d - 0.66, 0.87);
  if (k < 24) stillLife(p, s, w, d, c, solid);
  keepsakes(p, s.id, w, d);
  surround(k, p, w, d);
  lamp(p, 0, 2.91, -0.68, 0.51);
  kiln(p);
  rooms[k] = { o, walls, blocks };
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
    items = [];
  if (s.goods)
    items.push([
      "买 " + s.goods + " · " + s.cost + " C",
      () => spend(s.goods, s.cost, s.open, s.end),
    ]);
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
  if (!items.length)
    items.push([
      "坐下来歇一会儿",
      () => {
        pose("sit", 3);
        tickClock(0.25);
      },
    ]);
  let closed = s.goods && (state.time < s.open || state.time >= s.end);
  panel(
    s.name,
    (s.goods
      ? (closed ? "已打烊 · " : "营业中 · ") + s.open + "–" + s.end + " 时<p>"
      : "") + s.text.replace("按 P", "按 U"),
    (closed ? [] : items).concat(serving(k, s)),
  );
}
// One local view through the back window, rendered on entry and after a change of light.
let lastPane = "",
  paneDefer = false;
const paneRT = new T.WebGLRenderTarget(320, 192),
  paneMat = new T.MeshBasicMaterial({ map: paneRT.texture }),
  paneCam = new T.PerspectiveCamera(67, 5 / 3, 0.12, 86);
function paneView(immediate = false) {
  if (!state.inRoom) {
    lastPane = "";
    paneDefer = false;
    return;
  }
  let k = state.roomId,
    stamp = [k, Math.floor(state.time), state.weather].join("/");
  if (stamp === lastPane) return;
  let [, x, z, w] = homes[k],
    b = stock.find((a) => a.dx === x && a.dz === z);
  if (!b) return;
  let q = sides.find((s) => s.z < -0.9).o;
  if (!q.userData.pane) {
    let w0 = k === 0 ? 1.61 : 1.16 * w - 0.14;
    mesh(
      q,
      plane,
      paneMat,
      k === 0 ? -0.499 : 0,
      k === 0 ? 1.97 : 1.95,
      k === 0 ? 0.367 : k < 4 ? 0.305 : 0.43,
      w0,
      k === 0 ? 1.32 : 1.68,
      1,
    );
    for (let t of [-1, 1])
      flat(
        q,
        cream,
        (k === 0 ? -0.499 : 0) + w0 * 0.25 * t,
        1.95,
        k === 0 ? 0.385 : k < 4 ? 0.322 : 0.45,
        0.05,
        1.48,
        0.04,
      );
    q.userData.pane = true;
  }
  // 首入室将离屏窗景渲染推迟 1 帧，拆峰避免与建房/室内阴影编译撞在同一帧形成长帧
  if (!immediate && !lastPane && !paneDefer) {
    paneDefer = true;
    return;
  }
  paneDefer = false;
  lastPane = stamp;
  at(paneCam, x, terrain(x, z) + 2.1, z);
  paneCam.lookAt(x + sin(b.rot) * 6, terrain(x, z) + 1.68, z + cos(b.rot) * 6);
  outside.visible = true;
  inside.visible = false;
  stream(x, z, 2, 0, false);
  const prevShadow = r.shadowMap.enabled;
  r.shadowMap.enabled = false;
  r.setRenderTarget(paneRT);
  r.render(scene, paneCam);
  r.setRenderTarget(null);
  r.shadowMap.enabled = prevShadow;
  inside.visible = true;
  outside.visible = false;
}
