const crowns = [];
// Plump, silky Animal Crossing-style cloud-pillow canopy clusters & smooth curved leaves.
const tuft = new T.SphereGeometry(0.5, 16, 12),
  blade = new T.SphereGeometry(0.5, 8, 6);
for (let g of [tuft, blade]) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    if (g === tuft) {
      let billow =
        1 +
        0.055 * sin(x * 11 + z * 5) * cos(y * 7 - z * 9) +
        0.036 * cos(z * 12 - x * 6);
      // Soft flat-bottom cloud silhouette that pillows gracefully on top
      let py = y < 0 ? y * 0.82 : y * 1.04;
      let widen = 1 + 0.14 * (1 - abs(y) * 1.6);
      p.setXYZ(i, x * billow * widen, py * billow, z * billow * widen);
    } else p.setXYZ(i, x, y + 0.85 * x * x - 0.35 * abs(z), z * (1 - 0.9 * x));
  }
  g.computeVertexNormals();
}
function tree(p,x,z,h,style=0){
 const a=group(outside,0,terrain(x,z),0);bough5(a,x,z,h)
 block(x,z,.45,.45);shade(p,x,z,h*.94,h*.77,.082)
 crowns.push({a,x,z,h});kiln(a)
}
function bush(p, x, z, w) {
  // 动森饱满云朵灌木：底层深绿托底 + 顶层嫩绿膨圆云团 + 零星淡粉/奶黄小花点缀
  const cols = [0x4c9452, 0x3b8352, 0x76ad4c, 0x5ca156];
  mesh(p, tuft, 0x3f844e, x, 0.27 * w, z, 0.96 * w, 0.72 * w, 0.92 * w, "canopy");
  for (let i = 0; i < 5; i++) {
    let a = i * 1.26 + x * 0.7;
    mesh(
      p,
      tuft,
      cols[i % cols.length],
      x + cos(a) * w * 0.28,
      (0.24 + (i % 2) * 0.08) * w,
      z + sin(a) * w * 0.28,
      0.62 * w,
      (0.54 + (i % 2) * 0.14) * w,
      0.6 * w,
      "canopy",
    );
    if (i % 2 === 0) {
      ball(
        p,
        [rose, cream, yolk][(i + Math.abs(Math.round(x))) % 3],
        x + cos(a + 0.35) * w * 0.44,
        0.38 * w,
        z + sin(a + 0.35) * w * 0.44,
        0.13 * w,
      );
    }
  }
}
function garden(p, x, z, w, d, n) {
  for (let i = 0; i < n; i++) {
    let u = x + jitter(w / 2),
      v = z + jitter(d / 2),
      a = rand();
    if (a < 0.14) {
      let c = pick([milk, 0xffce46, rose, 0xf7eed6]),
        h = 0.2 + rand() * 0.16;
      cyl(p, leaf, u, h / 2, v, 0.032, h);
      ball(p, yolk, u, h, v, 0.096);
      for (let k = 0; k < 5; k++)
        ball(
          p,
          c,
          u + cos((k * TAU) / 5) * 0.081,
          h + 0.02,
          v + sin((k * TAU) / 5) * 0.081,
          0.109,
          0.075,
          0.109,
        );
    } else if (a < 0.177) {
      cyl(p, cream, u, 0.134, v, 0.099, 0.21);
      ball(p, red, u, 0.245, v, 0.267, 0.176, 0.267);
      for (let j of [-1, 1]) ball(p, cream, u + j * 0.067, 0.317, v, 0.054);
    } else if (a < 0.7) {
      for (let j of [-1, 1])
        ball(
          p,
          pick([0x88b545, 0xdfd769, 0x81a443]),
          u + 0.052 * j,
          0.139,
          v,
          0.071,
          0.232,
          0.093,
        ).rotation.z = -j * 0.56;
    } else
      ball(
        p,
        pick([0xffc557, 0x8da743, 0xc2cd68]),
        u,
        0.09,
        v,
        0.19,
        0.023,
        0.103,
      ).rotation.y = i;
  }
}
function fence(p, x, z, l, dir = 0) {
  let a = group(p, x, 0, z, dir);
  for (let i = 0; i < l; i += 0.475)
    box(a, cream, i, 0.478, 0, 0.29, 0.96, 0.13, 0.062, "wood");
  for (let y of [0.31, 0.71])
    box(a, linen, l / 2 - 0.08, y, -0.06, l, 0.11, 0.14, 0.046, "wood");
  block(
    x + (cos(dir) * l) / 2,
    z - (sin(dir) * l) / 2,
    abs(cos(dir)) * l + 0.14,
    abs(sin(dir)) * l + 0.14,
  );
}
function lightPost(p, x, z) {
  // 动森童话风弯臂铁艺柚子路灯（弧形底座 + 雕花灯柱 + 优雅弯颈 + 柚叶灯帽）
  const g = group(p, x, 0, z);
  sculpt(g, teal, 0, 0.28, 0, 0.42, 0.56, 0.42, "pear", 12);
  cyl(g, ink, 0, 0.56, 0, 0.24, 0.09, 0.85, "steel", 12);
  cyl(g, ink, 0, 1.56, 0, 0.115, 2.1, 0.78, "steel", 12);
  ring(g, yolk, 0, 2.44, 0, 0.085, 0.022, true);
  taper(
    g,
    ink,
    [
      [0, 2.42, 0, 0.048],
      [0.08, 2.74, 0, 0.042],
      [0.34, 2.94, 0, 0.036],
      [0.52, 2.78, 0, 0.028],
    ],
    8,
    10,
  );
  // 精致柚子小灯笼与顶盖
  cyl(g, teal, 0.52, 2.66, 0, 0.34, 0.08, 0.45, "glaze", 12);
  lamp(g, 0.52, 2.44, 0, 0.42);
  ball(g, leaf, 0.57, 2.74, 0, 0.14, 0.06, 0.09).rotation.z = 0.45;
  block(x, z, 0.24, 0.24);
}
function bench(p, x, z) {
  // 动森圆润弧背公园木长椅（温润曲木板条 + 铁艺弧形扶手 + 圆角脚垫）
  const g = group(p, x, 0, z);
  for (let i = -1; i < 2; i++)
    box(g, oak, 0, 0.495 - i * 0.012, 0.19 * i, 2.28, 0.11, 0.17, 0.045, "wood");
  for (let i = 0; i < 2; i++) {
    const slat = box(g, oak, 0, 0.79 + i * 0.21, -0.32 - i * 0.045, 2.28, 0.175, 0.11, 0.045, "wood");
    slat.rotation.x = -0.18;
  }
  for (let s of [-1, 1]) {
    const lx = s * 0.92;
    taper(
      g,
      teal,
      [
        [lx, 0.04, 0.26, 0.048],
        [lx, 0.48, 0.24, 0.044],
        [lx, 0.67, 0.22, 0.046],
        [lx, 0.69, -0.26, 0.044],
        [lx, 0.04, -0.26, 0.048],
      ],
      8,
      14,
    );
    taper(
      g,
      teal,
      [
        [lx, 0.48, -0.26, 0.044],
        [lx, 0.82, -0.34, 0.04],
        [lx, 1.06, -0.39, 0.036],
      ],
      8,
      8,
    );
    box(g, wood, lx, 0.71, -0.02, 0.12, 0.055, 0.56, 0.025, "wood");
  }
  shade(p, x, z, 3, 1.48, 0.096);
  block(x, z, 2.24, 0.68);
}
function patio(p, x, z, umbrella = true) {
  cyl(p, bark, x, 0.48, z, 0.135, 0.941);
  cyl(p, cream, x, 0.952, z, 1.32, 0.115, 1, "wood", 28);
  for (let k of [-1, 1]) {
    let u = x + k * 1.139;
    cyl(p, teal, u, 0.352, z, 0.412, 0.57);
    cyl(p, oak, u, 0.62, z, 0.682, 0.118);
    box(p, teal, u + k * 0.261, 0.908, z, 0.14, 0.662, 0.58, 0.066);
    cyl(p, milk, x + k * 0.367, 1.09, z, 0.217, 0.18);
    cyl(p, bark, x + k * 0.367, 1.186, z, 0.17, 0.014);
  }
  if (umbrella) {
    cyl(p, bark, x, 1.55, z, 0.077, 3.12);
    for (let i = 0; i < 12; i++) {
      let t = (i * P) / 6,
        a = group(p, x, 2.86, z, t);
      mesh(
        a,
        memo(
          "wedge",
          () =>
            new T.CylinderGeometry(
              0.036,
              1.596,
              0.64,
              4,
              1,
              false,
              -P / 12,
              P / 6,
            ),
        ),
        i % 2 ? cream : red,
        0,
        0,
        0,
        1,
        1,
        1,
        "felt",
      );
      ball(a, i % 2 ? cream : red, 0, -0.31, 1.485, 0.826, 0.273, 0.257);
    }
    ball(p, yolk, x, 3.238, z, 0.206);
  }
  shade(p, x, z, 3.27, 2.11, 0.059);
  block(x, z, 2.78, 1.25);
}
function van(p, x, z) {
  let a = group(p, x, 0, z);
  box(a, 0xe69746, 0, 0.777, 0, 4.08, 0.931, 1.85, 0.31);
  box(a, cream, -0.34, 1.43, 0, 3.37, 1.23, 1.89, 0.36);
  box(a, teal, 1.262, 1.54, 0, 0.29, 0.725, 1.65, 0.141, "glass");
  for (let s of [-1, 1]) {
    box(a, teal, 0.746, 1.53, 0.915 * s, 0.911, 0.681, 0.12, 0.057, "glass");
    box(a, mint, -0.887, 1.536, 0.916 * s, 1.827, 0.669, 0.101, 0.048);
    for (let k of [-1, 1]) {
      let t = cyl(a, ink, 1.262 * k, 0.45, s * 0.84, 0.817, 0.31);
      t.rotation.x = P / 2;
      ball(a, cream, k * 1.262, 0.452, s * 1, 0.473, 0.473, 0.099);
    }
    ball(a, cream, 2, 0.842, s * 0.557, 0.188, 0.334, 0.362);
  }
  sign(a, "早安配送", -0.842, 1.536, 1.002, 1.411, 0.487);
  box(a, bark, 2.021, 0.485, 0, 0.189, 0.17, 1.694, 0.083);
  shade(p, x, z, 5.9, 2.93);
  block(x, z, 4.17, 2);
}
