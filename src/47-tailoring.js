// Streets share a biscuit-coloured kerb, with a different grain inside each parcel.
function finishing() {
  for (let [i, p] of A.places.entries())
    for (let [x, y, u, v] of p.box) {
      let c =
        [
          0xb4ac94, 0xd5af95, 0xbf9b80, 0xcabe93, 0xe2cea6, 0xd6c9b0, 0xd6a17a,
          0xabbcb2, 0xcbaf8a, 0xa0c37d, 0xdaba97, 0xb5ac99, 0xdeb990, 0xe6c69a,
        ][i] || [0xcaba9c, 0xb3c779, 0xc0afa0][i % 3];
      let o = cell((x + u) / 2, -(y + v) / 2);
      flat(
        o,
        c,
        (x + u) / 2,
        0.018,
        -(y + v) / 2,
        u - x - 0.2,
        0.007,
        v - y - 0.2,
        "paving",
      );
    }
  for (let b of stock) {
    let { x, z, k, id, w, d, num, dx, dz, rot, h } = b;
    if (k === "site") continue;
    let o = cell(x, z),
      a = group(o, x, 0, z, rot);
    flat(a, 0xae9277, 0, 0.024, 0, w + 0.96, 0.003, d + 0.95, "paving");
    if (id === "lane") continue;
    if (id === "villa") {
      for (let s of [-1, 1]) {
        box(a, cream, s * w * 0.28, 3.42, -d / 2 - 0.81, w * 0.43, 0.22, 1.95);
        for (let i = 0; i <= 8; i++)
          flat(
            a,
            teal,
            s * w * 0.28 + w * 0.047 * (i - 4),
            3.96,
            -d / 2 - 1.65,
            0.07,
            1.08,
            0.07,
          );
        box(a, teal, s * w * 0.28, 4.53, -d / 2 - 1.65, w * 0.43, 0.16, 0.16);
      }
    }
    if (w > 13 && id !== "NL") {
      for (let t of [-1, 1]) {
        let u = t * w * 0.36,
          v = d * 0.5 + 1.18;
        box(a, cream, u, 0.29, v, w * 0.18, 0.45, 1.07, 0.12);
        for (let i = -2; i <= 2; i++)
          mesh(
            a,
            tuft,
            i % 2 ? leaf : green,
            u + i * w * 0.032,
            0.74 + jitter(0.11),
            v,
            w * 0.059,
            0.92,
            0.89,
            "canopy",
          );
      }
    }
  }
  for (let [a, b, n] of [
    [-184, 131, 10],
    [91, 130, 10],
    [-73, 145, 15],
    [-182, -89, 9],
    [94, -89, 9],
    [94, 145, 10],
    [88, -4.9, 10],
    [-71, -29, 4],
    [-68, 38, 5],
    [8, 4.9, 6],
    [-68, -77, 5],
    [98, 6, 7],
    [-185, 6.1, 8],
  ]) {
    for (let i = 0; i < n; i++) {
      let x = a + 9.4 * i;
      if (abs(abs(x) - 82) < 5 || abs(x) < 5) continue;
      grove(x, b, 3.72 + jitter(1));
      if (i % 2 === 1) grass(x, b, 4.35, 1.67, 4);
    }
  }
  for (let [x, z] of [
    [-101, -119],
    [-39, -146],
    [124, -137],
    [100, -119],
    [-66, 51],
    [176, 35],
    [-42, 102],
    [92, 105],
    [57, 134],
    [167, 131],
    [-117, 132],
    [60, -26],
  ])
    van(cell(x, z), x, z);
  for (let x of [-65, -20, 31, 101, 145])
    for (let z of [-79, 137]) {
      let o = cell(x, z);
      for (let j = 0; j < 3; j++)
        flat(o, cream, x + 5 * j, 0.054, z, 0.099, 0.013, 1.9);
    }
  for (let x of [102, 128, 162, -41, -114])
    for (let z of [-80, 138]) {
      let a = group(cell(x, z), x, 0, z);
      box(a, pick([red, sea, mint, linen]), 0, 0.61, 0, 4.24, 0.88, 1.9, 0.29);
      box(a, ink, 0.18, 1.17, 0, 2.65, 0.86, 1.72, 0.33, "glass");
      box(a, milk, 0.21, 1.62, 0, 2.21, 0.14, 1.67, 0.068);
      for (let i of [-1, 1])
        for (let j of [-1, 1]) {
          ball(a, ink, 1.29 * i, 0.46, j * 0.89, 0.82, 0.82, 0.38);
          ball(a, linen, 1.29 * i, 0.46, j * 1.03, 0.46, 0.46, 0.09);
        }
      block(x, z, 4.23, 1.87);
    }
  for (let x of [-187, -176, -159, -142, -116, -94]) {
    let p = cell(x, -42);
    for (let z of [-38, -42]) flat(p, cream, x, 0.043, z, 3.91, 0.009, 0.087);
  }
  for (let x of [-173, -107, -134]) {
    let a = cell(x, 38);
    box(a, yolk, x, 0.67, 38, 2.4, 1.11, 1.5, 0.21);
    for (let t of [-1, 1]) {
      for (let i of [-1, 1])
        ball(a, ink, x + 0.77 * i, 0.4, 38 + t * 0.67, 0.73, 0.8, 0.39);
      flat(a, ink, x + 1.26, 1.36, 38 + t * 0.49, 0.12, 2.66, 0.14);
      flat(a, ink, x + 2, 0.22, 38 + t * 0.49, 1.5, 0.11, 0.17);
    }
    box(a, teal, x - 0.3, 2.54, 38, 2.18, 0.13, 1.5);
    block(x, 38, 2.48, 1.5);
  }
  for (let [x, z] of [
    [-31, -15],
    [36, 15],
    [66, 54],
    [165, -43],
    [174, 102],
    [-161, -85],
    [-172, 130],
    [-65, -113],
    [31, -111],
  ]) {
    let o = group(cell(x, z), x, 0.09, z);
    cycle(o);
    let a = cycle(o);
    at(a, 1, 0, 0);
  }
  // Pavement rhythms, a planted cut-through and a shared square
  for (let [x, z, w, d] of [
    [-145, -21, 98, 2],
    [-144, -42, 96, 3],
    [138, -30, 96, 3],
    [141, -37, 97, 3],
    [-42, 51, 60, 2],
    [45, 51, 60, 2],
    [-142, 32, 96, 4],
    [51, -29, 46, 4],
    [137, 130, 97, 3],
    [42, 1, 3, 1],
  ]) {
    let a = cell(x, z);
    flat(a, 0xe5c397, x, 0.036, z, w, 0.009, d, "paving");
    for (let i = -w / 2 + 2; i < w / 2; i += 2)
      flat(a, 0xb59a7a, x + i, 0.043, z, 0.026, 0.004, d);
  }
  for (let [x, z] of [
    [40, 38],
    [-45, -93],
    [-66, -156],
    [138, -114],
  ]) {
    let o = cell(x, z);
    cyl(o, cream, x, 0.24, z, 5.1, 0.52);
    cyl(o, 0x57a19c, x, 0.52, z, 4.67, 0.15, 1, "water");
    cyl(o, cream, x, 1.21, z, 0.57, 1.52);
    cyl(o, linen, x, 1.59, z, 1.41, 0.51, 1.58);
    ball(o, teal, x, 2.21, z, 0.67, 0.85, 0.67);
    block(x, z, 4.11, 4.11);
  }
  for (let [x, z] of [
    [-161, -47],
    [-124, -36],
    [-108, -59],
    [-173, -58],
    [-153, -19.95],
  ]) {
    let a = cell(x, z);
    for (let j = 0; j < 3; j++) planter(a, x + j * 0.58, 0, z, 0.52 + j * 0.16);
  }
  // Character-scale street cutout diorama under the four walls.
  for (let b of stock)
    if (b.id === "lane" || b.id === "east" || b.id === "west") {
      let p = group(cell(b.x, b.z), b.x, 0, b.z, b.rot);
      for (let s of [-1, 1])
        flat(
          p,
          wood,
          s * (b.w / 2 - 0.21),
          b.h / 2,
          -b.d / 2 - 0.19,
          0.13,
          b.h,
          0.21,
        );
      for (let j = 1; j < b.n; j += 2) {
        let x = ((j % 4) - 1.8) * 1.4;
        box(
          p,
          sea,
          x,
          j * 3.23 + 0.74,
          -b.d * 0.5 - 0.42,
          2.37,
          0.27,
          0.81,
          0.088,
        );
        for (let i = -2; i <= 2; i++)
          ball(
            p,
            leaf,
            x + 0.42 * i,
            j * 3.23 + 0.99,
            -b.d * 0.5 - 0.61,
            0.51,
            0.37,
            0.41,
          );
      }
    }
}
function surround(k, p, w, d) {
  let t =
    k === 3 || k === 8 ? 0x99b674 : k === 2 || k === 5 ? 0xb79679 : 0xd8ba93;
  box(p, wood, 0, -0.42, 0, w * 2 + 3.25, 0.53, d * 2 + 3.25, 0.22, "wood");
  box(p, t, 0, -0.219, 0, w * 2 + 3.21, 0.21, d * 2 + 3.21, 0.1, "paving");
  for (let s of [-1, 1]) {
    box(p, cream, s * (w + 0.94), 0.13, 0, 0.96, 0.42, 2 * d + 2.22, 0.17);
    for (let j = -d; j <= d; j += 0.53) {
      mesh(
        p,
        tuft,
        s === 1 ? green : leaf,
        s * (w + 0.94),
        0.49,
        j,
        0.78,
        0.67,
        0.84,
        "canopy",
      );
      ball(p, k % 2 ? rose : yolk, s * (w + 0.91), 0.79, j, 0.206);
    }
    planter(p, s * (w - 0.31), -0.08, d + 0.81, 0.92);
  }
  for (let j = -1; j <= 1; j++)
    flat(p, oak, 0, -0.069, d + 0.51 + j * 0.3, 1.94, 0.12, 0.28, "wood");
}
