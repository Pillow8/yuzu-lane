// A small household still life uses each room's free perimeter and keeps a clear return aisle.
function stillLife(p, s, w, d, c, solid) {
  const atWall = group(p, 0, 0, -d + 0.54),
    n = s.id;
  function papers(a, x, y, z) {
    for (let i = 0; i < 4; i++)
      box(
        a,
        [mint, cream, rose, linen][i],
        x,
        y + 0.034 * i,
        z,
        0.59,
        0.029,
        0.48,
        0.012,
      ).rotation.y = i * 0.083;
  }
  function tea(a, x, y, z) {
    cyl(a, cream, x, y + 0.13, z, 0.2, 0.23);
    ring(a, wood, x + 0.108, y + 0.14, z, 0.067, 0.019);
    cyl(a, bark, x, y + 0.249, z, 0.158, 0.01);
  }
  function stool(x, z, h = 0.51) {
    cyl(p, wood, x, h / 2, z, 0.36, h, 0.69);
    cyl(p, c, x, h, z, 0.76, 0.16, 1, "felt");
    solid(x, z, 0.68, 0.68);
  }
  if (["court", "commons", "SG", "CN", "US", "villa", "studio"].includes(n)) {
    let x = 0.08,
      z = -d + 1;
    box(p, oak, x, 0.75, z, 1.88, 0.13, 0.94, 0.08, "wood");
    for (let i of [-1, 1])
      flat(p, wood, x + i * 0.71, 0.41, z, 0.13, 0.74, 0.68);
    solid(x, z, 1.86, 0.94);
    stool(x - 0.22, z + 0.93);
    if (n === "SG" || n === "CN") {
      planter(p, x + 0.47, 0.84, z, 0.54);
      tea(p, x - 0.4, 0.84, z);
    } else if (n === "US" || n === "villa") {
      box(p, ink, 0.16, 1.29, z, 1.18, 0.78, 0.15, 0.075);
      flat(p, sea, 0.16, 1.29, z + 0.09, 1.05, 0.62, 0.035, "glass");
      tea(p, -0.63, 0.84, z);
      for (let i = -1; i < 2; i++)
        box(
          p,
          [rose, linen, cream][i + 1],
          -w + 1.08,
          0.99,
          -d + 1.94 + i * 0.71,
          0.76,
          0.21,
          0.59,
          0.098,
          "felt",
        );
    } else {
      papers(p, x - 0.29, 0.84, z);
      tea(p, x + 0.56, 0.84, z);
    }
    for (let j = -1; j <= 1; j++)
      flat(
        p,
        [cream, sea, rose][j + 1],
        w - 0.79,
        1.07 + 0.06 * j,
        0.04 + 0.28 * j,
        0.42,
        0.58,
        0.061,
      );
  }
  if (s.bunk) {
    for (let j = 0; j < 4; j++)
      flat(p, wood, -w + 1.64, 0.43 + 0.34 * j, -d + 2.67, 0.083, 0.074, 0.73);
    for (let j = 0; j < 3; j++)
      box(
        p,
        [sea, red, cream][j],
        -w + 0.26,
        1.57,
        0.64 + j * 0.39,
        0.149,
        0.64,
        0.33,
        0.064,
        "felt",
      );
    box(p, oak, -w + 0.22, 2.17, 1, 0.26, 0.14, 1.33);
  }
  if (n === "JP") {
    for (let i = 0; i < 4; i++)
      flat(p, 0xe9ce8b, -0.86 + i * 0.57, 0.088, 1, 0.54, 0.059, 2.32, "felt");
    for (let j of [-1, 1])
      box(p, teal, j * 0.54, 0.19, 1.51, 0.76, 0.16, 0.61, 0.075, "felt");
  }
  if (n === "strand") {
    stool(w - 1.97, 0.24);
    planter(atWall, -0.13, 0.079, 0.28, 0.83);
    papers(p, w - 0.75, 0.85, 0.64);
  }
  if (["library", "shop", "supper", "cafe"].includes(n)) {
    let x = w - 1.12,
      z = 1.34;
    if (n === "library") {
      papers(p, x, 0.99, z);
      for (let u of [-1, 1]) shelfRow(p, -w + 0.44, u * 1.29, solid);
    } else {
      tea(p, x, 0.99, z);
      ball(p, oak, x + 0.34, 1.11, z, 0.33, 0.22, 0.28);
    }
    stool(x - 0.91, z + 0.51);
    if (n === "shop") shelfRow(p, -w + 0.39, 1.32, solid);
    if (n === "supper")
      for (let j of [-1, 1]) {
        cyl(p, teal, j * 1.82, 1.57, -1.03, 0.69, 0.54, 1.12);
        cyl(p, wood, j * 1.82, 1.88, -1.03, 0.82, 0.11);
      }
  }
  if (n === "print") {
    box(p, wood, -w + 1.43, 0.62, 1, 2, 1.08, 1.52, 0.092, "wood");
    solid(-w + 1.43, 1, 2, 1.52);
    for (let j of [-1, 1]) {
      cyl(p, ink, -w + 1.43, 1.51, 1 + j * 0.32, 0.39, 1.74).rotation.z = P / 2;
    }
    ring(p, teal, -w + 1.42, 1.54, 1.89, 0.67, 0.075);
    papers(p, -w + 1.38, 1.21, 1.22);
  }
  if (n === "clinic")
    for (let j of [-1, 1]) {
      let x = j * 3.63;
      cyl(p, sea, x, 1.14, 1.91, 0.085, 2.21);
      box(p, milk, x, 2.14, 1.91, 0.33, 0.48, 0.19);
      flat(p, red, x, 2.12, 2.02, 0.23, 0.13, 0.019);
    }
  if (n === "office") {
    for (let i = 0; i < 3; i++) stool(-2 + i * 2, 0.18);
    planter(p, 3.62, 0.08, 1.33, 1.45);
  }
  if (n === "cargo")
    for (let j = 0; j < 4; j++)
      flat(p, yolk, -3.54, 0.089, -1 + j * 1.14, 0.15, 0.016, 0.76);
}
function shelfRow(p, x, z, solid) {
  box(p, bark, x, 1.12, z, 0.71, 2.12, 1.82, 0.061, "wood");
  solid(x, z, 0.76, 1.82);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 6; j++)
      flat(
        p,
        [teal, rose, linen, red, mint][(j + i) % 5],
        x + 0.22,
        0.33 + i * 0.47,
        z - 0.69 + j * 0.27,
        0.49,
        0.38,
        0.21,
      );
}
