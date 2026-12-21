const homes = [
  ["许渔 · 16 号印刷间", 1.6, -1, 1.9, 2.42],
  ["韩梅 · 12 号花房", 11.46, -4, 3, 3],
  ["小林 · 27 号合租间", -33, -1.37, 2.22, 2.56],
  ["周岑 · 8 号听潮厅", 12, 29.4, 4.72, 3.79],
];
const rooms = [],
  collectibles = [],
  flowers = [],
  roomLamp = new T.PointLight(0xffbf71, 6, 32);
function furnish() {
  const original = group(inside);
  for (let o of inside.children.slice()) if (o !== original) original.add(o);
  rooms.push({
    o: original,
    blocks: interiorWalls.slice(),
    walls: sides.slice(),
  });
  for (let k = 1; k <= 3; k++) {
    let [title, x, z, w, d] = homes[k],
      o = group(inside),
      p = group(o),
      walls = [],
      blocks = [];
    const barrier = (x, z, a, b) =>
      blocks.push([x - a / 2, z - b / 2, x + a / 2, z + b / 2]);
    const wool = [0, 0x799f76, 0x437b84, 0x8b5146][k];
    box(p, bark, 0, -0.105, 0, 2 * w + 0.4, 0.22, 2 * d + 0.4, 0.06);
    for (let j = 0; j < 18; j++)
      box(
        p,
        color(k === 3 ? 0xc28c66 : oak, 0.93 + jitter(0.09)),
        0,
        0.01,
        d * ((j + 0.5) / 9 - 1),
        2 * w,
        0.083,
        d / 9 - 0.008,
        0,
        "wood",
      );
    for (let i of [-1, 1])
      for (let j of [0, 1]) {
        let q = group(
            o,
            j ? i * (w + 0.08) : 0,
            0,
            j ? 0 : i * (d + 0.08),
            j ? (-i * P) / 2 : i === 1 ? P : 0,
          ),
          l = j ? d : w;
        walls.push({ o: q, x: j ? i : 0, z: j ? 0 : i });
        box(
          q,
          j ? cream : k === 2 ? 0xb4cecb : 0xf6d6a0,
          0,
          1.65,
          0,
          l * 2 + 0.29,
          3.28,
          0.158,
          0.065,
          "plaster",
        );
        for (let y of [0.16, 3.19])
          box(q, bark, 0, y, 0.1, l * 2 + 0.26, 0.14, 0.105, 0.02, "wood");
        if (!j && i === 1) entry(q, 0, 0, wool, ["", "12", "27", "8"][k]);
        else if (!j || i < 0) {
          windowSet(q, 0, 1.94, 0.091, l * 1.18, 1.89, wool, 2);
          for (let s of [-1, 1])
            for (let h = 0; h < 5; h++)
              box(
                q,
                h % 2 ? linen : wool,
                s * (0.63 * l + h * 0.091),
                1.877,
                0.32 + (h % 2) * 0.05,
                0.148,
                2.29,
                0.08,
                0.04,
                "felt",
              );
        } else
          for (let t of [-1, 0, 1]) {
            box(q, bark, t, 2, 0.14, 0.86, 0.96, 0.1, 0.05);
            box(q, milk, t, 2, 0.2, 0.78, 0.88, 0.06);
            box(q, sea, t, 2, 0.24, 0.66, 0.68, 0.03);
            ball(q, yolk, t + 0.09, 2.1, 0.27, 0.23, 0.23, 0.04);
            ball(q, green, t, 1.81, 0.27, 0.67, 0.27, 0.048);
          }
        batch(q);
      }
    box(p, wool, 0, 0.064, 0.226, w * 1.07, 0.036, d * 1.181, 0.07, "felt");
    for (let i of [-1, 1])
      for (let j = 0; j < 3; j++)
        box(
          p,
          linen,
          0,
          0.09,
          0.226 + i * (d * 0.51 - j * 0.104),
          w,
          0.016,
          0.043,
          0,
        );
    if (k === 1) {
      for (let j = 0; j < 6; j++) {
        planter(
          p,
          -2.48 + j * 0.968,
          0.65,
          -d + 0.6,
          0.66,
          [rust, sea, milk][j % 3],
        );
        box(
          p,
          wood,
          -2.48 + j * 0.968,
          0.36,
          -d + 0.6,
          0.94,
          0.58,
          0.8,
          0.043,
          "wood",
        );
      }
      barrier(0, -d + 0.6, 5.85, 0.88);
      for (let j of [-1, 1]) {
        box(p, oak, j * 1.8, 0.4, 0.74, 1.14, 0.69, 1.46, 0.1, "wood");
        box(p, green, j * 1.8, 0.778, 0.74, 1.117, 0.18, 1.36, 0.082, "felt");
        box(p, wool, j * 2.23, 1.03, 0.74, 0.3, 1.06, 1.41, 0.12, "felt");
        barrier(j * 1.8, 0.74, 1.23, 1.48);
      }
      cyl(p, wood, 0, 0.37, 0.39, 1.22, 0.63, 1, "wood");
      barrier(0, 0.39, 1.2, 1.2);
      for (let x of [-0.33, 0, 0.33])
        cyl(p, milk, x, 0.8, 0.39, 0.21, 0.214, 0.95);
      ball(p, teal, 0.1, 0.847, 0.048, 0.413, 0.36, 0.416);
      ring(p, teal, 0.294, 0.87, 0.079, 0.118, 0.024);
    } else if (k === 2) {
      for (let j of [0, 1]) {
        let y = 0.56 + 1.31 * j;
        box(p, bark, -1.51, y, -0.68, 1.236, 0.166, 2.76, 0.04, "wood");
        box(
          p,
          j ? sea : rust,
          -1.51,
          y + 0.159,
          -0.46,
          1.18,
          0.21,
          2.18,
          0.082,
          "felt",
        );
        box(p, milk, -1.51, y + 0.187, -1.69, 1, 0.232, 0.55, 0.09, "felt");
        for (let s of [-1, 1])
          box(
            p,
            oak,
            -1.51 + s * 0.6,
            1.19,
            -0.68 + (j ? 1 : -1) * 1.34,
            0.1,
            2.4,
            0.1,
            0.021,
          );
      }
      barrier(-1.5, -0.68, 1.34, 2.84);
      let bike = cycle(p);
      at(bike, 1.636, 0.089, 0.5);
      barrier(1.63, 0.5, 0.83, 2.11);
      for (let j = 0; j < 3; j++) {
        box(
          p,
          j === 2 ? yolk : oak,
          1.52,
          j * 0.47 + 0.307,
          -1.744,
          1,
          0.46,
          0.81,
          0.04,
        );
        box(p, milk, 1.52, j * 0.47 + 0.307, -1.31, 0.59, 0.19, 0.05);
      }
      barrier(1.52, -1.74, 1.01, 0.862);
      ring(p, ink, 0, 2.36, -d + 0.4, 0.402, 0.047);
    } else {
      for (let j of [-1, 0, 1]) {
        box(
          p,
          0xc08556,
          j * 1.43,
          0.434,
          1.49,
          1.45,
          0.736,
          1.374,
          0.146,
          "felt",
        );
        box(p, linen, j * 1.43, 1, 2, 1.43, 1.04, 0.448, 0.167, "felt");
        box(
          p,
          wool,
          j * 1.43,
          0.97,
          1.61,
          0.71,
          0.65,
          0.26,
          0.12,
          "felt",
        ).rotation.z = j * 0.34;
      }
      barrier(0, 1.5, 4.48, 1.51);
      for (let j of [-1, 1]) {
        box(p, ink, j * 2, 1, -d + 0.65, 0.87, 1.9, 0.84, 0.062);
        for (let h of [0.65, 1.38]) {
          cyl(p, bark, j * 2, h, -d + 1.083, 0.56, 0.09).rotation.x = P / 2;
          ball(p, ink, j * 2, h, -d + 1.15, 0.33, 0.33, 0.077);
        }
      }
      box(p, wood, 0, 0.546, -d + 0.684, 3.22, 1.06, 0.85, 0.074, "wood");
      barrier(0, -d + 0.684, 5, 0.94);
      cyl(p, ink, 0, 1.108, -d + 0.684, 0.743, 0.052);
      cyl(p, yolk, 0, 1.145, -d + 0.684, 0.22, 0.036);
      for (let j = 0; j < 17; j++)
        box(
          p,
          pick([rose, cream, mint, blue]),
          -1.41 + 0.049 * j,
          1.41,
          -d + 0.564,
          0.044,
          0.67,
          0.55,
          0,
        );
      for (let j of [-1, 1]) planter(p, j * 3.56, 0.09, -2, 1.38);
    }
    batch(p);
    rooms.push({ o, blocks, walls });
    action(x, z, "拜访 " + title, () => enter(true, k), 2.08);
  }
  inside.add(roomLamp);
  at(roomLamp, 0, 2.58, -0.5);
  let ledge = group(original, 1.58, 1.268, 1.482);
  for (let j of [2, 4, 5]) {
    let o = group(ledge);
    collectibles.push([j, o]);
    if (j === 2) planter(o, 0, 0, 0, 0.357);
    else if (j === 4)
      for (let n = 0; n < 4; n++)
        box(o, n % 2 ? rose : cream, 0, n * 0.049, 0, 0.35, 0.046, 0.386);
    else {
      cyl(o, ink, 0, 0.045, 0, 0.379, 0.07);
      cyl(o, red, 0, 0.086, 0, 0.113, 0.026);
    }
  }
  for (let j = 0; j < 5; j++) {
    let o = group(original, -1.54 + j * 0.49, 1.018, -2.211);
    box(o, milk, 0, 0, 0, 0.414, 0.289, 0.02);
    ball(o, [teal, rose, oak][j % 3], 0, 0, 0.022, 0.193, 0.19, 0.024);
    collectibles.push([-j - 1, o]);
  }
  const parcel = group(outside, -145, 0.099 + terrain(-145, -50), -50);
  box(parcel, wood, 0, 0.1, 0, 3.08, 0.18, 1.16, 0.061, "wood");
  box(parcel, bark, 0, 0.188, 0, 2.93, 0.06, 1.042, 0.025);
  block(-145, -50, 3.08, 1.16);
  for (let i of [-1, 0, 1]) {
    let o = group(parcel, i, 0.2, 0);
    flowers.push(o);
    for (let j = 0; j < 5; j++) {
      let x = jitter(0.32),
        z = jitter(0.31);
      cyl(o, leaf, x, 0.27, z, 0.04, 0.55);
      for (let u = 0; u < 6; u++)
        ball(
          o,
          i === 0 ? rose : yolk,
          x + 0.11 * cos((u * P) / 3),
          0.54 + 0.11 * sin((u * P) / 3),
          z,
          0.181,
          0.16,
          0.11,
        );
      ball(o, milk, x, 0.54, z + 0.05, 0.134);
    }
  }
  action(-145, -50, "照料花床", gardenMenu, 2.11);
  action(
    -145,
    -55,
    "摘一枚柚子",
    () => {
      if (state.harvest === state.day) return tell("今天留些给别人吧");
      state.harvest = state.day;
      mark("柚子");
      pose("work");
      tell("一枚柚子 · 可以送给陆岚");
    },
    1.37,
  );
}
function showHome() {
  if (typeof lastRoomVisited !== "undefined" && lastRoomVisited !== state.roomId) {
    lastRoomVisited = state.roomId;
    if (typeof roomFloor !== "undefined") roomFloor = 0;
    if (state.roomId >= 4 && rooms[state.roomId] && rooms[state.roomId].floor !== 0) {
      release(rooms[state.roomId].o);
      rooms[state.roomId] = null;
    }
  }
  if (!rooms[state.roomId]) suite(state.roomId);
  rooms.forEach((q, i) => q && (q.o.visible = i === state.roomId));
  sides = rooms[state.roomId].walls;
  if (state.inRoom && typeof roomFloor !== "undefined" && roomFloor === 0 && state.roomId < 4) dress5(state.roomId);
  else if (state.inRoom && state.roomId < 13 && rooms[state.roomId]?.floorMeta?.key === "apartment") dress5(state.roomId);
}
function gardenMenu() {
  let count = state.plots.filter(Boolean).length;
  panel(
    "果园 · 花床",
    count +
      " / 3 已种下 · " +
      (state.watered ? "浇过水了" : "浇水或下雨后，隔天长高。两晚后可收获。"),
    [
      [
        "种一株",
        () => {
          if (count === 3 || !state.item.花种)
            return tell("需要空位与花种 · 去便利店看看");
          state.plots[state.plots.indexOf(0)] = 1;
          mark("花种", -1);
          pose("work");
        },
      ],
      [
        "浇水",
        () => {
          state.watered = 1;
          pose("work");
          tell("土壤湿润了");
        },
      ],
      [
        "摘桂花",
        () => {
          let j = state.plots.indexOf(3);
          if (j < 0) return tell("再等几天");
          mark("桂花");
          state.plots[j] = 0;
          tell("收获了桂花");
        },
      ],
    ],
  );
}
function roomThings() {
  let k = state.roomId;
  if (!state.inRoom) {
    flowers.forEach((o, i) => {
      o.visible = !!state.plots[i];
      o.scale.setScalar(state.plots[i] / 3);
    });
    return;
  }
  for (let a of socialProps)
    if (a.k === k) {
      a.host.visible =
        !a.s.goods || (state.time >= a.s.open && state.time < a.s.end);
      a.client.visible = a.host.visible && distance(a.client.position) > 1.05;
      a.host.act(elapsed, 0, 0.033, sin(elapsed) > 0 ? "work" : "talk");
      a.client.act(elapsed, 0, 0.033, sin(elapsed) > 0 ? "talk" : "shop");
    }
  collectibles.forEach(
    ([j, o]) =>
      (o.visible =
        j < 0
          ? state.mail.filter((l) => l.reply).length >= -j
          : state.decor === j),
  );
  breeze.forEach((o, j) => {
    o.scale.x = state.curtain ? 2.39 : 1;
    o.position.x = -0.5 + (j ? 1 : -1) * (state.curtain ? 0.53 : 0.903);
  });
  roomLamp.intensity = state.light ? 5 : 0;
}
function houseMenu() {
  if (state.roomId >= 4) return roomService(state.roomId);
  let k = state.roomId;
  panel(
    homes[k][0],
    '<div class="meta-pills"><span class="pill warm">我的落脚处</span><span class="pill mint">' +
      (state.light ? "暖灯亮着" : "夜灯已歇") +
      '</span></div><div class="lead">' +
      [
        "两只温润陶杯，留给清晨油墨与傍晚归家的不同时刻。",
        "薄荷枝下压着泛黄车票，案头清茶还留着余温。",
        "窗边贴着一张手绘骑行地图，总替晚风留着一道缝隙。",
        "黑胶唱片封套背面，记着大家挤在沙发听歌的那个夜晚。",
      ][k] +
      "</div>",
    [
      [
        state.light ? "关灯" : "开灯",
        () => {
          state.light = !state.light;
        },
      ],
      ...(k
        ? []
        : [
            [
              state.curtain ? "拉开窗帘" : "合上窗帘",
              () => {
                state.curtain = !state.curtain;
              },
            ],
            ["整理陈列", () => bag()],
            ["收起陈列", () => (state.decor = 0)],
            ["睡到明早", rest],
            [
              "换一件外套",
              () => {
                state.coat = ((state.coat || 0) + 1) % 4;
                choose(state.id);
              },
            ],
          ]),
      ["观察旧物", () => panel("物件背面", bios[[1, 9, 8, 3][k]][7])],
    ],
  );
}
function rest() {
  tickClock(31 - state.time);
  dirty = true;
  tell("第 " + state.day + " 天 · 早安！按 B 查信");
}
function market(title, open, close, ...items) {
  if (state.time < open || state.time >= close)
    return tell(title + " · " + open + " 至 " + close + " 点营业");
  panel(
    title,
    `<div class="meta-pills"><span class="pill mint">营业 ${open}:00–${close}:00</span><span class="pill warm">随身零钱 ${state.wallet[state.id]} C</span></div><div class="lead">挑一件合心意的小物带回街巷吧。</div>`,
    items.map(([g, c]) => [
      g + " · " + c + " C",
      () => spend(g, c, open, close),
    ]),
  );
}
