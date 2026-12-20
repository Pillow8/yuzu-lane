const ways = [],
  lifts = [],
  parking = [],
  racks = [
    [-143, -20.04],
    [-148, 5],
    [-7, 20],
    [26, 30],
    [46, 66],
    [-54, 33],
    [122, -29],
    [40, 97],
    [-140, -86],
    [112, 36],
    [-52, -5],
  ];
function lift(x, z, i, j, label, X = x, Z = z) {
  lifts.push({ x, z, i, j, label, X, Z });
  let o = group(layers[i], x, 0, z - 1.06);
  box(o, teal, 0, 1.42, 0, 2.7, 2.84, 1.47, 0.22);
  for (let s of [-1, 1])
    box(o, mint, s * 0.47, 1.27, 0.76, 0.91, 2.31, 0.18, 0.076, "glass");
  sign(o, label, 0, 2.68, 0.89, 2.89, 0.66);
  kiln(o);
}
function infra() {
  lift(26.5, 32, 0, 1, "M1  潮门  Quay", 26.5, 34);
  lift(26.5, 34, 1, 0, "↑ 公园", 26.5, 32);
  lift(-24, 32, 0, 1, "M1  西口", -24, 34);
  lift(-24, 34, 1, 0, "↑ 西口", -24, 32);
  lift(4, 42, 1, 2, "↓ M1 站台", 4, 42);
  lift(4, 42, 2, 1, "↑ 站厅");
  lift(-51, 32, 0, 3, "B1  单车库");
  lift(-51, 32, 3, 0, "↑ 共耕园");
  lift(44, 29, 0, 4, "雨水观察廊");
  lift(44, 29, 4, 0, "↑ 公园");
  for (let [i, x, z, w, d] of [
    [1, 0, 42, 64, 21.4],
    [2, 0, 42, 64, 7.82],
    [3, -51, 26, 27, 19],
    [4, 44, 26, 16, 12],
  ]) {
    let p = group(layers[i]);
    box(p, 0xe4c293, x, -0.23, z, w, 0.52, d, 0.09, "paving");
    for (let u of [-1, 1])
      flat(p, 0x465d67, x + (u * w) / 2, 1.29, z, 0.25, 2.56, d);
    flat(p, 0x729d96, x, 1.57, z - d / 2, w, 3.12, 0.25);
    for (let k = 0; k < w - 1; k += 2.05)
      flat(p, cream, x - w * 0.5 + k, 0.039, z, 0.039, 0.012, d);
    for (let t of [-1, 1]) {
      flat(p, yolk, x, 0.055, z + t * (d * 0.5 - 0.57), w, 0.028, 0.26);
      for (let u = x - w / 2 + 2; u < x + w / 2; u += 7) {
        if (i === 2 && t > 0) continue;
        let Z = z + t * (d * 0.5 - 2);
        cyl(p, teal, u, 1.87, Z, 0.42, 3.8);
        cyl(p, linen, u, 3.41, Z, 1.41, 0.35);
        flat(p, cream, u, 3.68, Z, 6.98, 0.22, 0.68);
        lamp(p, u, 3.15, Z, 0.51);
      }
    }
    if(i===2){
 for(let j=-31;j<=31;j++){
 flat(p,j%3?0x2a6664:0x94c7b7,j,.69,38.28,.965,1.25,.09)
 for(let k of [-1,1])flat(p,cream,j+k*.24,.091,45.28,.25,.036,.107)
 if(!(j%4))flat(p,yolk,j,.113,44.99,.67,.035,.049)
 }
 for(let s of [-1,1])for(let j=1;j<5;j++){
 let a=group(p,7*j*s,3.16,41.9)
 flat(a,ink,0,0,0,4.1,.69,.19)
 for(let h of [-1,1])rod(a,ink,[h*1.52,.22,0],[h*1.52,.62,-2],.061)
 sign(a,j%2?'东郊  →   站台 2':'↑ 出口    潮门',0,.02,.12,3.85,.51,'#183c4d')
 }
 }
 if (i === 1 || i === 2) {
      for (let j = -28; j <= 28; j += 7) {
        sign(
          p,
          j % 2 ? "看一场展  /  旧纺织场" : "潮门  QUAY    M1  ›",
          j,
          2.19,
          z - d * 0.5 + 0.24,
          4.89,
          1,
          j % 2 ? "#9a4430" : "#236977",
        );
        for (let k = 0; k < 3; k++) {
          box(
            p,
            j % 2 ? red : teal,
            j + k * 0.82,
            0.53,
            z - 1,
            0.77,
            0.26,
            0.79,
            0.099,
          );
          box(p, oak, j + k * 0.82, 0.91, z - 1.36, 0.73, 0.91, 0.19, 0.089);
        }
      }
      if (i === 1) {
        for (let j = -3; j <= 3; j++)
          box(p, sea, j * 1.32, 1, 38, 0.53, 1.4, 1.97, 0.16);
        for (let j of [-17, -15, 15, 17]) {
          box(p, red, j, 1.08, 35, 1.4, 2.15, 0.69, 0.17);
          flat(p, ink, j, 1.47, 35.36, 0.96, 0.56, 0.1);
          sign(p, "票  TICKETS", j, 2.36, 35.3, 1.68, 0.48);
        }
        box(p, wood, 15, 0.63, 47, 7, 1.23, 1);
        canopy(p, 15, 3, 46.7, 7.2, red);
        sign(p, "地下书摊", 15, 1.19, 47.7, 2.7, 0.65);
        for (let j = 0; j < 20; j++)
          box(
            p,
            pick([mint, rose, yolk]),
            12 + j * 0.31,
            1.56,
            47,
            0.26,
            0.64,
            0.38,
          );
      }
    } else if (i === 3) {
      for (let j = -61; j < -40; j += 3.5) {
        flat(p, cream, j, 0.052, 22, 0.14, 0.01, 6);
        let a = group(p, j + 1.68, 0, 22, P / 2);
        box(a, pick([blue, yolk, red, sea]), 0, 0.7, 0, 4.2, 0.98, 1.87, 0.41);
        box(a, sea, -0.23, 1.29, 0, 2.69, 1.06, 1.72, 0.39, "glass");
        for (let t of [-1, 1])
          for (let k of [-1, 1])
            ball(a, ink, k * 1.25, 0.42, t * 0.9, 0.72, 0.79, 0.35);
      }
      for (let j = -60; j < -55; j++) {
        let o = cycle(p);
        at(o, j, 0.08, 30);
      }
      sign(p, "B1  /  自行车  ·  共享车", -52, 2.33, 16.8, 6, 0.73);
    } else {
      box(p, teal, 44, 0.24, 24, 8.38, 0.52, 6.16);
      flat(p, 0x55aeb1, 44, 0.51, 24, 8, 0.1, 5.8, "water");
      for (let j = 0; j < 5; j++)
        rod(
          p,
          j % 2 ? red : teal,
          [38 + j * 2, 2.9, 21],
          [38 + j * 2, 0.31, 24],
          0.37,
        );
      sign(p, "调蓄池  8 × 5.8 m", 44, 2.34, 21, 5, 0.94);
    }
    kiln(p);
  }
  let p = group(layers[2]);
  flat(p, linen, 230, -0.24, 42, 51, 0.55, 7.81, "paving");
  flat(p, yolk, 230, 0.06, 45.59, 51, 0.035, 0.28);
  flat(p, teal, 230, 1.6, 38.42, 51, 3.21, 0.33);
  for (let x = 208; x <= 252; x += 7) {
    sign(p, "东郊  /  M1  ←  潮门", x, 2.19, 38.69, 4.82, 0.87);
    box(p, oak, x, 0.53, 39.5, 3, 0.56, 0.88);
    lamp(p, x, 3.15, 39, 0.46);
  }

  for (let z of [36.52, 47.48]) {
    flat(p, ink, 0, -1.28, z, 512, 0.22, 4);
    for (let x = -248; x < 249; x += 1.24)
      flat(p, bark, x, -1.07, z, 0.27, 0.21, 2.58);
    for (let s of [-1, 1])
      flat(p, sea, 0, -0.94, z + s * 0.72, 506, 0.18, 0.14);
    for (let x = -252; x < 252; x += 4)
      if (abs(x) > 32 && abs(x - 230) > 26) {
        flat(p, ink, x, 0.39, z - 2, 4, 4, 0.33);
        rod(p, sea, [x, -1, z - 1.75], [x, 2.4, z - 1.75], 0.29);
        if (x % 12 === 0) flat(p, yolk, x, 1.6, z - 1.71, 2, 0.24, 0.2);
      }
  }
  kiln(p);
  for (let [i, c] of [blue, red, teal, yolk].entries()) {
    let y = [-0.81, -1.68, -2.41, -3.14][i];
    rod(sections, c, [-192, y, 39 + i], [192, y, 39 + i], 0.42);
    rod(sections, c, [37 + i, y, -165], [37 + i, y, 68], 0.34);
  }
  kiln(sections);
  for (let [x, z] of racks) {
    let p = group(outside, x, terrain(x, z), z);
    for (let i = -1; i < 2; i++)
      box(p, teal, i * 0.75, 0.38, 0, 0.11, 0.78, 0.28);
    if (x !== -143) {
      let o = cycle(p);
      at(o, 0, 0.09, 0);
    }
    kiln(p);
  }
}
function underground(x, z, r) {
  let i = state.layer;
  if (
    lifts.some(
      (l) =>
        l.i === i &&
        abs(x - l.x) < 1.38 + r &&
        z > l.z - 1.78 - r &&
        z < l.z - 0.29 - r,
    )
  )
    return false;
  if (i === 1)
    return (
      abs(x) < 31.7 - r &&
      abs(z - 42) < 10.31 - r &&
      !(abs(x) < 4.3 && abs(z - 38) < 1.1 && abs(x % 1.32) < 0.48) &&
      !(abs(x - 15) < 3.68 && abs(z - 47) < 0.73)
    );
  if (i === 2)
    return (
      (abs(x) < 31.7 - r || abs(x - 230) < 25 - r) && abs(z - 42) < 3.64 - r
    );
  if (i === 3) return abs(x + 51) < 13 - r && abs(z - 26) < 9 - r && z > 24.6;
  return (
    abs(x - 44) < 7.51 - r &&
    abs(z - 26) < 5.75 - r &&
    !(abs(x - 44) < 4.4 && z < 27.28)
  );
}
function service(code, name, col, layer, hours, v, stops) {
  let root = group(layers[layer]),
    metro = code === "M1",
    boat = code === "F1",
    w = metro ? 13.4 : boat ? 6.2 : 9.3,
    doors = [],
    wheels = [];
  for (let j of metro ? [-1, 0, 1] : [0]) {
    let q = group(root, j * 13.7, 0, 0),
      o = group(q);
    if (boat) {
      ball(o, cream, 0, 0.03, 0, 9, 1.23, 3.8);
      box(o, wood, 0, 0.49, 0, 7.4, 0.32, 3.1, 0.19);
    }
    fitout(o, w, col, boat);
    box(o, col, 0, 2.96, 0, w + 0.03, 0.26, 2.54, 0.16);
    for (let s of [-1, 1]) {
      box(o, ink, s * (w / 2 - 0.071), 2, 0, 0.2, 1.21, 2.02, 0.096, "glass");
      for (let k of [-1, 1])
        ball(o, yolk, (s * w) / 2, 1, k * 0.82, 0.19, 0.28, 0.28);
      let face = group(o, 0, 0, 0, s < 0 ? P : 0);
      sign(face, code + "  " + name, 0, 2.92, 1.28, 3, 0.51);
      for (let t of [-1, 1]) {
        let a = group(q, t * 0.43, 0, 1.26 * s);
        box(a, sea, 0, 1.56, 0, 0.85, 2.21, 0.14);
        flat(a, ink, 0, 1.93, s * 0.081, 0.73, 1.14, 0.066, "glass");
        doors.push([a, t]);
        if (!boat) {
          let b = group(q, t * w * 0.31, 0.47, s * 1.14);
          cyl(b, ink, 0, 0, 0, 0.94, 0.29).rotation.x = P / 2;
          box(b, linen, 0, 0, 0.16 * s, 0.51, 0.14, 0.09);
          wheels.push(b);
        }
      }
    }
    kiln(o);
  }
  const route = {
    root,
    code,
    name,
    layer,
    hours,
    v,
    stops,
    doors,
    wheels,
    index: 0,
    wait: 7,
    x: stops[0][0],
    z: stops[0][1],
    open: true,
  };
  ways.push(route);
  for (let [x, z, title, z0] of stops) {
    if (!title || metro) continue;
    let p = group(layers[layer], x, 0, z0);
    if (boat) flat(p, oak, 0, -0.09, 0, 6, 0.31, 3.1, "wood");
    for (let s of [-1, 1]) cyl(p, teal, s * 2.1, 1.54, 0, 0.17, 3.1);
    box(p, col, 0, 3.18, 0, 5.2, 0.29, 2.19, 0.14);
    for (let t of [0, P])
      sign(
        group(p, 0, 0, 0, t),
        code + "  " + title,
        0,
        2.76,
        0.19,
        3.88,
        0.66,
      );
    kiln(p);
  }
  return route;
}
function routes() {
  tram = service("T1", "柚灯线", teal, 0, [5, 24], 10, [
    [-148, 0, "井巷", 3.4],
    [-52, 0, "联排", 3.4],
    [19, 0, "花市", 3.4],
    [123, 0, "潮门", 3.4],
    [170, 0, "万语", 3.4],
    [123, 0],
    [19, 0],
    [-52, 0],
  ]).root;
  service("B2", "港湾", red, 0, [5, 23], 8, [
    [123, 40, "潮门", 37.5],
    [23, 40, "公园", 37.5],
    [11, 42],
    [23, 44, "西码头", 46.7],
    [123, 44, "午市", 46.7],
    [174, 44, "东埠", 46.7],
    [184, 42],
    [174, 40, "东埠", 37.5],
  ]);
  service("F1", "白沙渡", blue, 0, [6, 22], 4, [
    [19, 70.1, "北码头", 67.4],
    [42, 95.9, "南堤", 98.5],
  ]);
  service("M1", "Quay", 0xd5983f, 2, [5, 24], 16, [
    [0, 47.48, "潮门", 45],
    [230, 47.48, "东郊折返站", 45],
  ]);
}
function transit(dt) {
  for (let l of ways) {
    let { root: o, stops: s, index: i } = l,
      b = s[i],
      a = s[(i + 1) % s.length];
    if (l.code === "T1" && i >= 5) b = s[8 - i];
    l.open =
      aboard === l || (state.time >= l.hours[0] && state.time < l.hours[1]);
    o.visible = l.open;
    if (!l.open) continue;
    l.wait = max(0, l.wait - dt);
    if (!l.wait) {
      let d = hypot(a[0] - l.x, a[1] - l.z),
        t = min(1, (l.v * dt) / max(d, 0.001));
      l.x = mix(l.x, a[0], t);
      l.z = mix(l.z, a[1], t);
      if (t === 1) {
        l.index = (i + 1) % s.length;
        if(aboard===l&&port(l,l.index)[2]){tell(l.code+" · "+port(l,l.index)[2]+" 到站",4);note(660,.22,.071);note(495,.35,.063,2,"sine",.23)}
        l.wait = a[2] || l.code === "T1" ? 6 : 0;
      }
      for (let w of l.wheels) w.rotation.z -= dt * l.v * 2;
    }
    at(
      o,
      l.x,
      l.code === "M1"
        ? -1.21
        : l.code === "F1"
          ? 0.05 * sin(elapsed * 2)
          : 0.045 + terrain(l.x, l.z),
      l.z,
    );
    if (l.code === "F1") o.rotation.y = -0.839;
    if (l.code === "B2" && !l.wait)
      o.rotation.y = -atan2(a[1] - b[1], a[0] - b[0]);
    for (let [d, t] of l.doors)
      d.position.x = mix(
        d.position.x,
        t * (l.wait > 0.48 ? 1.16 : 0.43),
        min(1, dt * 7),
      );
  }
  halt = ways[0].wait ? ways[0].index : -1;
}
function port(l, j) {
  return l.code === "T1" && j >= 5 ? l.stops[8 - j] : l.stops[j];
}
function travel() {
  if (state.inRoom || ride) return;
  for (let l of ways)
    if (l.layer === state.layer) {
      let s = port(l, l.index),
        here = l.wait > 0.42 && s[2];
      if (aboard === l)
        return [
          {
            k: "E",
            name: here
              ? "在 " + s[2] + " 下车"
              : l.code === "M1" && abs(l.x) > 190
                ? "市界外 · 东郊折返段"
                : l.code + " " + l.name + " · 行驶中",
            fn: () => {
              if (!here) return tell("请等车辆停稳");
              onboard = false;
              aboard = null;
              locate(s[0], s[3]);
              save();
              fx("bell");
            },
          },
        ];
      if (aboard) continue;
      for (let a of l.stops)
        if (a[2] && hypot(state.x - a[0], state.z - a[3]) < 3) {
          let ok = l.open && here && s === a;
          return [
            {
              k: "E",
              name:
                l.code +
                " " +
                a[2] +
                (ok ? " · 上车" : l.open ? " · 候车" : " · 停运"),
              fn: () => {
                if (!ok)
                  return tell(
                    l.name +
                      " · " +
                      l.hours.join("—") +
                      " 时  /  " +
                      l.stops
                        .filter((v) => v[2])
                        .map((v) => v[2])
                        .join(" → "),
                  );
                auto = false;
                aboard = l;
                onboard = false;
                tell("按 V 看车厢 · 拖动旋转视线");
                fx("bell");
                mark(l.code);
                state.mode = 0;
                state.tilt = 0.51;
              },
            },
          ];
        }
    }
  for (let a of lifts)
    if (a.i === state.layer && hypot(a.x - state.x, a.z - state.z) < 1.95)
      return [
        {
          k: "E",
          name: a.label,
          fn: () => {
            auto = false;
            state.layer = a.j;
            locate(a.X, a.Z + 0.69);
            space();
            fx("door");
            save();
            tell(floorNames[a.j]);
          },
        },
      ];
  if (state.layer === 1 && distance({ x: 15, z: 48 }) < 3)
    return [
      {
        k: "E",
        name: "地下书摊",
        fn: () => market("地下书摊", 6, 22, ["旧画报", 7]),
      },
    ];
  if (state.layer) return [];
}
