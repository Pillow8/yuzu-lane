function planter(p, x, y, z, w = 0.53, c = 0xd4774c, flowers = true) {
  // 弧肚釉面陶花盆 + 卷边盆口 + 弧面舒展叶片与五瓣花朵
  let o = group(p, x, y, z);
  sculpt(o, c, 0, w * 0.39, 0, w * 0.94, w * 0.78, w * 0.94, "pear", 12, "glaze");
  ring(o, color(c, 1.06), 0, w * 0.74, 0, w * 0.44, w * 0.068, true);
  cyl(o, bark, 0, w * 0.75, 0, w * 0.82, 0.05 * w);
  if (w > 0.38) {
    for (let j = 0; j < 3; j++)
      pinwheel5(o, (j - 1) * w * 0.26, w * (1.32 + 0.14 * cos(j * 4 + x)), w * 0.22, j % 2 ? cream : rose);
    ring(o, cream, 0, w * 0.56, 0, w * 0.46, w * 0.025, true);
  }
  for (let i = 0; i < 7; i++) {
    let a = i * 2.4,
      t = group(o, 0, w * 0.78, 0, a);
    sculpt(
      t,
      pick([leaf, green, 0x84ae48]),
      w * 0.26,
      w * 0.24,
      0,
      w * 0.32,
      w * 0.72,
      w * 0.2,
      "petal",
      10,
    ).rotation.z = -0.68;
    if (i % 3 === 0 && flowers)
      sculpt(
        t,
        pick([rose, cream, yolk]),
        0.31 * w,
        w * 0.58,
        0,
        w * 0.32,
        w * 0.24,
        w * 0.32,
        "cheek",
        10,
      );
  }
}
function flowersBox(o, x, y, z, w) {
  box(o, wood, x, y, z, w, 0.28, 0.4, 0.045, "wood");
  for (let i = 0; i < w / 0.25; i++) {
    let u = x - w * 0.5 + 0.12 + i * 0.24;
    ball(o, pick([leaf, green]), u, y + 0.19, z, 0.41, 0.29, 0.4);
    ball(
      o,
      pick([cream, rose, yolk]),
      u,
      y + 0.32 + jitter(0.07),
      z + 0.09,
      0.16,
    );
  }
}
function windowSet(p, x, y, z, w, h, c, kind = 0) {
  let o = group(p, x, y, z);
  box(o, bark, 0, 0, 0, w + 0.19, h + 0.16, 0.16, 0.072);
  box(o, cream, 0, 0, 0.046, w + 0.15, h + 0.1, 0.17, 0.07);
  box(
    o,
    kind === 2 ? 0x416e79 : 0x6ca5b1,
    0,
    0,
    0.137,
    w - 0.1,
    h - 0.13,
    0.044,
    0.02,
    "glass",
  );
  for (let s of [-1, 1]) {
    if (kind === 1) {
      box(o, c, s * (w * 0.65 + 0.15), 0, 0, w * 0.27, h, 0.14, 0.044, "wood");
      for (let k = -2; k < 3; k++)
        box(
          o,
          color(c, 1.17),
          s * (w * 0.65 + 0.15),
          k * h * 0.153,
          0.08,
          w * 0.21,
          0.062,
          0.062,
          0.02,
        );
    } else if (kind !== 2)
      box(
        o,
        0xffc587,
        s * (w * 0.43 - 0.05),
        0.04,
        0.166,
        w * 0.13,
        h * 0.79,
        0.034,
        0.015,
        "felt",
      );
  }
  box(o, cream, 0, 0, 0.177, 0.073, h, 0.06, 0.02);
  box(o, cream, 0, h * 0.169, 0.18, w, 0.067, 0.058, 0.02);
  box(o, cream, 0, -h * 0.5 - 0.072, 0.059, w + 0.34, 0.125, 0.37, 0.035);
  if (kind === 1 || kind === 3)
    flowersBox(o, 0, -h * 0.5 - 0.045, 0.32, w * 0.9);
}
function entry(o, x, z, c, num) {
  // 暖木小屋门廊：雕花顶檐线脚 + 温润木门与圆润铜把 + 圆角石阶 + 暖黄壁灯
  const a = group(o, x, 0, z);
  box(a, cream, 0, 1.29, 0, 1.96, 2.58, 0.28, 0.13);
  box(a, cream, 0, 2.64, 0.09, 2.22, 0.18, 0.44, 0.075);
  box(a, bark, 0, 1.216, 0.12, 1.63, 2.42, 0.17, 0.08);
  box(a, c, 0, 1.209, 0.213, 1.46, 2.285, 0.12, 0.056, "wood");
  box(a, 0x385f63, 0, 1.637, 0.286, 1.117, 1.024, 0.056, 0.027, "glass");
  for (let i of [-0.2, 0.2])
    box(a, linen, i, 1.64, 0.324, 0.048, 1.05, 0.049, 0.02);
  box(a, linen, 0, 1.65, 0.326, 1.12, 0.05, 0.034, 0.015);
  box(a, color(c, 0.77), 0, 0.62, 0.276, 1.07, 0.68, 0.09, 0.045, "wood");
  sculpt(a, yolk, 0.53, 0.98, 0.38, 0.17, 0.17, 0.15, "cheek", 10);
  box(a, 0xd8bb96, 0, 0.085, 0.42, 2.08, 0.19, 0.88, 0.095, "paving");
  lamp(a, -1.17, 2.09, 0.2, 0.3);
  if (num) sign(a, num, 1.23, 1.77, 0.108, 0.61, 0.45);
}
function canopy(p, x, y, z, w, c) {
  // 动森波浪花边布艺雨棚 + 优雅弧形锻铁托架
  let a = group(p, x, y, z),
    n = Math.ceil(w / 0.437) | 1;
  for (let i = 0; i < n; i++) {
    let t = i % 2 ? cream : c,
      u = w * ((i + 0.5) / n - 0.5);
    box(
      a,
      t,
      u,
      -0.196,
      0.626,
      w / n + 0.016,
      0.13,
      1.46,
      0.052,
      "felt",
    ).rotation.x = 0.316;
    box(a, t, u, -0.49, 1.283, w / n + 0.015, 0.3, 0.12, 0.055, "felt");
    sculpt(a, t, u, -0.628, 1.28, (w / n) * 0.98, 0.24, 0.13, "cheek", 10, "felt");
    flat(a, linen, u, -0.52, 1.348, w / n, 0.036, 0.022);
    flat(a, color(t, 0.77), u - (w / n) * 0.46, -0.193, 0.62, 0.025, 0.14, 1.42, "felt").rotation.x = 0.316;
  }
  for (let j of [-1, 1]) {
    const bx = w * 0.457 * j;
    taper(
      a,
      bark,
      [
        [bx, -0.92, 0.02, 0.036],
        [bx, -0.68, 0.58, 0.033],
        [bx, -0.46, 1.22, 0.03],
      ],
      7,
      8,
    );
  }
}
function railing(p, x, y, z, w, c) {
  box(p, cream, x, y, z, w, 0.2, 1.02, 0.076);
  for (let i = 0; i <= 10; i++)
    box(
      p,
      c,
      x + w * (i / 10 - 0.5) * 0.95,
      y + 0.54,
      z + 0.445,
      0.069,
      0.87,
      0.08,
      0.022,
    );
  box(p, c, x, y + 0.962, z + 0.45, w, 0.112, 0.14, 0.038);
  for (let s of [-1, 1])
    box(p, c, x + w * 0.48 * s, y + 0.962, z, 0.11, 0.111, 0.92, 0.03);
}
function gable(p, x, y, z, w, d, h, c, roof) {
  const a = group(p, x, y, z);
  let sh = new T.Shape();
  sh.moveTo(-w / 2, 0);
  sh.lineTo(w / 2, 0);
  sh.lineTo(0, h);
  sh.closePath();
  const geo = new T.ExtrudeGeometry(sh, {
    depth: d,
    bevelThickness: 0.024,
    bevelSize: 0.015,
    bevelSegments: 1,
  });
  mesh(a, geo, c, 0, 0, -d / 2, 1, 1, 1, "plaster");
  const L = hypot(h, w / 2) + 0.52;
  for (let s of [-1, 1]) {
    let b = group(a);
    b.rotation.z = -s * atan2(h, w / 2);
    b.position.y = h;
    box(b, cream, (s * L) / 2, 0.048, 0, L, 0.251, d + 0.74, 0.084);
    box(
      b,
      color(roof, 0.78),
      (s * L) / 2,
      0.195,
      0,
      L + 0.042,
      0.165,
      d + 0.84,
      0.058,
      "roof",
    );
    const rows = Math.ceil(L / 0.55),
      cols = Math.ceil((d + 0.95) / 0.63);
    for (let j = 0; j < rows; j++) {
      let t = ((j + 0.51) * L) / rows;
      box(
        b,
        color(roof, 1 + Math.round(jitter(2)) * .03),
        s * t,
        0.31,
        0,
        L / rows + 0.073,
        0.127,
        d + 0.89,
        0.05,
        "roof",
      );
      for (let i = 0; i < cols; i++) {
        let u = ((i + 0.5 - cols / 2) * (d + 0.89)) / cols;
        box(
          b,
          color(roof, 1 + Math.round(jitter(4)) * .03),
          s * t,
          0.365,
          u,
          L / rows + 0.025,
          0.089,
          (d + 0.89) / cols - 0.018,
          0.038,
          "roof",
        ).rotation.z = -s * 0.06;
      }
    }
    for (let v of [-1, 1])
      box(
        b,
        color(roof, 0.84),
        (s * L) / 2,
        0.241,
        v * (d / 2 + 0.494),
        L + 0.13,
        0.23,
        0.143,
        0.065,
        "roof",
      );
  }
  // 圆润釉面脊瓦与两端封脊宝顶
  const ridge = cyl(a, color(roof, 0.92), 0, h + 0.42, 0, 0.42, d + 1.24, 1, "roof", 12);
  ridge.rotation.x = P / 2;
  for (const sgn of [-1, 1])
    sculpt(a, color(roof, 0.98), 0, h + 0.44, sgn * (d / 2 + 0.64), 0.36, 0.36, 0.32, "cheek", 10);
}
const chimneyTops = [];
function chimney(p, x, y, z) {
  // The shell is static. Capture the opening before kiln removes its pieces.
  chimneyTops.push({ owner: p, top: p.localToWorld(new V(x, y + 1.1165, z)) });
  box(p, 0xb76742, x, y, z, 0.74, 1.94, 0.82, 0.085, "brick");
  box(p, cream, x, y + 0.78, z, 0.95, 0.179, 0.96, 0.078);
  box(p, rust, x, y + 0.99, z, 0.85, 0.253, 0.87, 0.076);
}
