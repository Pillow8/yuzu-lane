function grove(x,z,h=5,palm=false){
 bough5(cell(x,z),x,z,h,palm);block(x,z,.36,.36)
}
function grass(x, z, w, d, n = 6) {
  let a = cell(x, z);
  box(a, 0xb3c86e, x, 0.027, z, w, 0.087, d, 0.04, "grass");
  for (let j = 0; j < n; j++) {
    let X = x + jitter(w * 0.46),
      Z = z + jitter(d * 0.46);
    mesh(
      a,
      tuft,
      pick([leaf, 0x92b546, 0x77a254]),
      X,
      0.196,
      Z,
      1.2,
      0.59,
      0.81,
      "canopy",
    );
    for (let i = 0; i < 3; i++)
      ball(
        a,
        pick([cream, rose, yolk]),
        X + jitter(0.42),
        0.46 + jitter(0.07),
        Z + jitter(0.22),
        0.18,
      );
  }
}
function vending(x, z, c = red) {
  let o = cell(x, z);
  box(o, c, x, 1.13, z, 1.45, 2.2, 0.68, 0.13);
  flat(o, cream, x, 1.59, z + 0.35, 1.23, 0.96, 0.1);
  for (let i = -2; i <= 2; i++)
    for (let j of [0, 1])
      cyl(
        o,
        pick([teal, red, yolk]),
        x + i * 0.221,
        1.42 + j * 0.38,
        z + 0.419,
        0.14,
        0.28,
      );
  flat(o, ink, x, 0.42, z + 0.35, 1, 0.33, 0.07);
  block(x, z, 1.45, 0.71);
}
function lodge(x, z, title, goods, c = teal, open = 6, end = 22) {
  let p = cell(x, z),
    o = group(p, x, 0, z);
  for (let j of [-1, 1]) cyl(o, wood, j * 1.45, 1.39, 0, 0.115, 2.67);
  box(o, oak, 0, 0.54, 0, 3, 1.04, 1, 0.09, "wood");
  canopy(o, 0, 2.88, -0.68, 3.56, c);
  sign(o, title, 0, 1, 0.57, 2.29, 0.53);
  for (let j = -4; j <= 4; j++)
    for (let i = 0; i < 3; i++)
      ball(
        o,
        [rose, yolk, leaf][(j + 6) % 3],
        j * 0.302,
        1.24 + i * 0.06,
        0.29 - i * 0.29,
        0.34,
      );
  block(x, z, 3, 1.08);
  action(x, z + 1, title, () => market(title, open, end, ...goods), 2.07);
}
function postBox(x, z) {
  let o = cell(x, z);
  cyl(o, red, x, 0.72, z, 0.61, 1.34);
  ball(o, red, x, 1.39, z, 0.7, 0.35, 0.7);
  flat(o, cream, x, 1.17, z + 0.28, 0.46, 0.24, 0.085);
  flat(o, ink, x, 1.17, z + 0.33, 0.36, 0.082, 0.028);
  action(x, z, "寄明信片", post, 1.79);
}
function cultures() {
  let i = 110;
  function add(id, x, z, w, d, n, title = "", a = 0, key = "", k = "home") {
    building(id, k, x, z, w, d, n, i++, title, a, key);
  }
  add("CN", -17.5, -21, 18.8, 10.8, 7, "梧桐里", 0, "CN");
  let a = cell(-18, -9);
  for (let x of [-26, -10]) {
    grass(x, -11, 3.5, 6);
    tree(a, x, -11, 5.1, 1);
  }
  for (let x of [-20, -15])
    box(a, rust, x, 1.37, -8, 1, 2.74, 1, 0.11, "brick");
  box(a, wood, -17.5, 2.84, -8, 7, 0.28, 1.52);
  sign(a, "梧桐里  ·  邻里食堂", -17.5, 2.72, -7.21, 4, 0.62);
  vending(-13, -13, yolk);
  lodge(
    -22.5,
    -12,
    "弄堂早饭",
    [
      ["葱油饼", 4],
      ["汤面", 8],
    ],
    red,
    5,
    14,
  );
  add("US", 19, 15.3, 10.2, 10, 2, "", -P / 2, "US");
  grass(10.1, 16.5, 5.4, 16, 3);
  grass(26, 17, 3.6, 20);
  fence(cell(16, 27), 9, 27, 18);
  a = cell(22, 23);
  box(a, mint, 21, 1.58, 23.44, 6, 3.14, 5.47);
  gable(a, 21, 3.11, 23.44, 6, 5.6, 1.32, mint, blue);
  block(21, 23.44, 6, 5.47);
  for (let j = 0; j < 8; j++)
    flat(a, cream, 17.97, 0.22 + j * 0.32, 23.44, 0.13, 0.29, 4);
  van(a, 14, 23.3);
  cyl(a, ink, 9, 25 * 0.064, 25, 0.13, 3.2);
  box(a, milk, 9, 3.07, 25, 1.5, 1, 0.12);
  ring(a, red, 9, 2.71, 24.6, 0.39, 0.052, true);
  postBox(8.1, 12.1);
  grove(11, 10);
  for (let j = 0; j < 3; j++)
    add(
      "JP",
      -16.5,
      10.45 + j * 6.26,
      5.35,
      11,
      j === 0 ? 2 : 3,
      ["小町便当", "", "纸伞屋"][j],
      P / 2,
      j === 1 ? "JP" : "",
    );
  for (let z of [9, 24]) cyl(cell(-8, z), bark, -8, 3.5, z, 0.2, 7);
  for (let j of [0, 1, 2])
    for (let u = 0; u < 10; u++) {
      let pt = (v) => [
        -8 + j * 0.21,
        6.42 - 0.61 * sin((P * v) / 10),
        9 + v * 1.5,
      ];
      rod(cell(-8, 12), ink, pt(u), pt(u + 1), 0.029);
    }
  vending(-9.62, 20.5);
  action(-9.62, 21.5, "自販機", () => spend("柚子", 3, 0, 24));
  add("FR", 17.7, -15.4, 19.6, 11.6, 5, "Fleurs  ·  花舍", 0, "blooms");
  add("FR", 13, -24.35, 9.94, 6.21, 5, "Pain", P / 2);
  patio(cell(22, -7), 23, -7.34);
  tree(cell(10, -7), 10, -7.1, 4.7);
  for (let j = 0; j < 6; j++) {
    let x = -68.5 + j * 6.28;
    add(
      "UK",
      x,
      -17,
      6.02,
      11.6,
      j === 5 ? 3 : 2,
      j === 0 ? "The Reed · 麦穗" : "",
      0,
      j === 0 ? "pub" : "",
    );
    grass(x - 1.93, -9.3, 1.96, 3.3, 2);
    if (j % 2) grove(x - 2, -9, 3.55);
  }
  for (let j = 0; j < 6; j++)
    for (let s of [-1, 1]) {
      let x = (35 + j * 6.5) * s;
      add(
        "NL",
        x,
        59.46,
        5.92,
        8.6,
        3 + (j % 3),
        j === 2 ? "Koffie" : "",
        P,
        j === 2 ? "quay" + s : "",
      );
      grass(x - 1.2, 65.7, 1.6, 1.37, 2);
      if (j % 2) grove(x + 1, 66, 3.99);
    }
  for (let x of [-55, -22]) {
    add(
      "SG",
      x,
      -53,
      28,
      12,
      8,
      "街坊客厅",
      0,
      x === -22 ? "SG" : "floral",
      "deck",
    );
    add("SG", x, -68, 26, 8, 6, "", 0, "", "deck");
    for (let t of [-11, -6, 8]) grove(x + t, -44, 5.88, true);
  }
  for (let j = 0; j < 9; j++)
    cyl(cell(-38, -61), milk, -68 + 7 * j, 1.4, -61, 0.24, 2.8);
  box(cell(-38, -61), sea, -40, 2.87, -61, 58, 0.3, 2.7);
  lodge(
    -45,
    -46,
    "Kopi · 食阁",
    [
      ["南风咖啡", 12],
      ["汤面", 8],
    ],
    red,
  );
  add("ES", 51, -67, 35, 9, 5, "Patio");
  for (let s of [-1, 1])
    add("ES", 51 + s * 16.3, -50, 22, 8, 5, "", (-s * P) / 2);
  add("ES", 44, -37, 9, 7.4, 5, "Pan y Sal", 0, "tapas");
  add("ES", 58, -37, 9, 7.4, 5, "Flor");
  for (let s of [-1, 1])
    add("ES", 51 + s * 13.57, -38.5, 7.14, 6.86, 5, "", (s * P) / 4);
  grass(51, -52, 16, 11, 14);
  grove(48, -52, 6);
  grove(55, -55, 4);
  patio(cell(53, -44), 53, -44);
  for (let x of [-63, -41]) {
    add("DE", x, 15, 15, 11, 3, "Sonne", P);
    for (let j = -1; j <= 1; j++) {
      grass(x + 3 * j, 28, 2.27, 6.4, 8);
      flat(cell(x, 28), wood, x + 3 * j, 0.21, 31.2, 2.49, 0.37, 0.14);
    }
    tree(cell(x, 22), x, 22, 4.5, 1);
  }
  grass(-52, 22, 5, 16);
  bench(cell(-49, 26), -49, 26);
  action(-41, 31.2, "共耕园 · 领花种", () => {
    mark("花种");
    tell("带回井巷的花床。");
  });
}
