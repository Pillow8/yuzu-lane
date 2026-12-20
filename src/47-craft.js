// Fragments at three reading distances. Shell additions share the original draw batches.
function lintels(b) {
  let { o, w, d, h, n, id, k, accent: c, num: i, glass, plant } = b,
    f = d / 2;
  if (plant) {
    for (let s of [-1, 1]) {
      let a = group(o, s * w * 0.35, 0, f + 0.51);
      for (let j = 0; j < 3; j++)
        flat(a, j === 1 ? yolk : ink, 0, 0.3 + j * 0.46, 0, 0.2, 0.47, 0.2);
      flat(a, teal, 0, 3.37, 0, 3.45, 0.2, 1.51);
    }
    for (let x = -w / 2 + 2; x < w / 2; x += 5)
      flat(o, 0x804638, x, h * 0.46, -f, 0.36, h, 0.47);
  } else if (glass) {
    if (id === "bank")
      for (let x = -w / 2 + 2; x < w / 2; x += 4.1)
        flat(o, 0xd5bd8e, x, h * 0.51, f + 0.45, 0.34, h * 1.02, 0.92);
    else
      for (let y = 3; y < n; y += 4) {
        flat(o, cream, 0, y * 3.23, f, w + 1, 0.41, 2.9);
        for (let x = -w / 2 + 1; x < w / 2; x += 3.5)
          mesh(
            o,
            tuft,
            leaf,
            x,
            y * 3.23 + 0.52,
            f + 0.87,
            3.6,
            1.28,
            1.22,
            "canopy",
          );
      }
  } else {
    for (let rear of [1, -1]) {
      let a = group(o, 0, 0, 0, rear === 1 ? 0 : P);
      let X = w * 0.5 - 0.32;
      flat(a, 0x695644, -X, h * 0.5, f + 0.19, 0.146, h, 0.18);
      flat(a, c, 0, h - 0.22, f + 0.25, w + 0.25, 0.15, 0.21);
      for (let j = 1; j < n; j++) {
        let y = j * 3.23;
        if ((i + j) % 3 === 1 && id !== "FR") {
          let u = (i % 2 ? 1 : -1) * w * 0.22;
          flat(a, c, u, y + 2.64, f + 0.41, 2.6, 0.12, 1.02).rotation.x = 0.16;
          for (let t = -1; t <= 1; t++)
            flat(
              a,
              cream,
              u + 0.63 * t,
              y + 2.72,
              f + 0.41,
              0.22,
              0.029,
              1,
            ).rotation.x = 0.16;
        }
        if (
          rear < 0 &&
          (j + i) % 2 === 0 &&
          ["west", "east", "lane", "court", "strand", "CN", "commons"].includes(
            id,
          )
        ) {
          flat(a, bark, 0, y + 2.27, f + 0.64, 4.13, 0.066, 0.07);
          for (let l = -2; l <= 2; l++)
            flat(
              a,
              [rose, linen, sea, mint, cream][(l + i + 2) % 5],
              l * 0.78,
              y + 1.86,
              f + 0.64,
              0.61,
              0.84,
              0.06,
              "felt",
            );
          for (let t of [-2, 2])
            flat(a, bark, t, y + 2.27, f + 0.32, 0.05, 0.07, 0.68);
        }
      }
    }
    if (
      [
        "east",
        "west",
        "SG",
        "lane",
        "commons",
        "court",
        "strand",
        "clinic",
        "bazaar",
      ].includes(id)
    ) {
      let a = group(o, -w * 0.21, h + 1.92, -d * 0.155);
      for (let j = 0; j < 4; j++)
        flat(a, wood, 0, 0.11 + j * 0.15, 0, w * 0.33, 0.075, d * 0.42, "wood");
      for (let j = 0; j < 5; j++)
        flat(a, teal, w * 0.07 * (j - 2), 0.37, d * 0.211, 0.067, 1, 0.1);
      if (i % 2) {
        for (let j = 0; j < 4; j++)
          flat(
            o,
            bark,
            (j % 2 ? 1 : -1) * w * 0.32,
            h + 1,
            (j < 2 ? 0.25 : 0.41) * d,
            0.11,
            1.61,
            0.11,
          );
        flat(o, cream, 0, h + 1.8, d * 0.33, w * 0.7, 0.16, d * 0.24);
        for (let j = -3; j <= 3; j++)
          mesh(
            o,
            tuft,
            j % 2 ? green : leaf,
            j * w * 0.085,
            h + 0.74,
            0.38 * d,
            w * 0.114,
            0.91,
            1.31,
            "canopy",
          );
      }
    }
  }
}
function basket(p, x, y, z, c, kind = 0) {
  let o = group(p, x, y, z);
  flat(o, bark, 0, 0.058, 0, 1, 0.11, 0.68);
  for (let t of [-1, 1]) {
    for (let i = 0; i < 2; i++)
      flat(o, oak, 0, 0.11 + 0.15 * i, t * 0.325, 1, 0.115, 0.06, "wood");
    flat(o, wood, t * 0.48, 0.19, 0, 0.075, 0.31, 0.65);
  }
  for (let j = -1; j <= 1; j++)
    for (let k = -1; k <= 1; k++) {
      let h = 0.33 + rand() * 0.1;
      if (kind)
        flat(
          o,
          pick([linen, rose, mint, sea]),
          0.29 * j,
          h,
          0.19 * k,
          0.251,
          0.27 + rand() * 0.4,
          0.127,
          "felt",
        ).rotation.z = 0.12 * j;
      else
        mesh(
          o,
          seedGeo,
          color(c, 0.8 + rand() * 0.32),
          0.29 * j,
          h,
          0.19 * k,
          0.32,
          0.29,
          0.26,
        );
    }
}
function drying(p, x, y, z, n) {
  let a = group(p, x, y, z);
  rod(a, wood, [-1.56, 0, 0], [1.56, 0, 0], 0.04);
  for (let j = 0; j < 5; j++) {
    let t = (j - 2) * 0.583;
    flat(
      a,
      [linen, blue, milk, mint, rose][(j + n) % 5],
      t,
      -0.34,
      0.03,
      0.48,
      0.72,
      0.036,
      "felt",
    ).rotation.z = 0.036 * (j - 2);
    for (let s of [-1, 1])
      flat(a, oak, t + s * 0.14, -0.03, 0.052, 0.038, 0.135, 0.036);
  }
}
function heirloom(b) {
  let { id, num: i, trim: o, w, d, n, h, accent: c } = b;
  let a = group(o, 0, 0, d / 2),
    u = w * 0.39;
  if (!b.plant && !b.glass) {
    box(a, i % 2 ? teal : red, 0.98, 1.19, 0.28, 0.36, 0.43, 0.23, 0.07);
    flat(a, ink, 0.98, 1.28, 0.41, 0.27, 0.04, 0.034);
    ball(a, yolk, 0.31, 1, 0.26, 0.115);
    if (i % 2 || id === "lane") lamp(a, -1, 2.05, 0.42, 0.23);
  }
  if (id === "lane") {
    if (i === 16) {
      canopy(a, 0, 2.72, 0.29, 5.68, teal);
      drying(a, 2.35, 4.69, 1.14, 1);
      for (let s of [-1, 1]) {
        let book = s === 1;
        box(a, wood, 2.76 * s, 0.37, 0.53, 1.26, 0.71, 0.67, 0.051, "wood");
        basket(a, 2.76 * s, 0.72, 0.53, rose, book);
        lamp(a, 2.61 * s, 2.13, 0.7, 0.47);
      }
      for (let j = 0; j < 4; j++)
        flat(
          a,
          [red, teal, yolk, mint][j],
          -1.3 + j * 0.31,
          1.64,
          0.34,
          0.23,
          0.33,
          0.03,
        );
    } else if (i % 3) {
      let v = (i % 2 ? 1 : -1) * u;
      basket(a, v, 0.065, 0.47, pick([yolk, rose, leaf]));
      if (n > 1) drying(a, 0, 5.18, 1.14, i);
      box(a, cream, -v, 0.61, 0.53, 0.83, 1.13, 0.84, 0.11);
      cyl(a, sea, -v, 0.62, 0.99, 0.62, 0.071).rotation.x = P / 2;
      flat(a, teal, -v, 1.035, 0.98, 0.53, 0.145, 0.06);
    }
  }
  if (id === "UK") {
    let p = group(a, 1.79, 0, 2.48);
    for (let j = -4; j <= 4; j++) cyl(p, ink, j * 0.247, 0.48, 0, 0.047, 0.95);
    flat(p, ink, 0, 0.9, 0, 2.11, 0.075, 0.08);
    for (let s of [-1, 1])
      box(p, rust, s * 1.09, 0.54, 0, 0.32, 1.05, 0.34, 0.035, "brick");
    for (let j = 0; j < 3; j++)
      planter(
        p,
        (j - 1) * 0.59,
        0.06,
        -0.57,
        0.44 + rand() * 0.19,
        i % 2 ? sea : oak,
      );
    box(a, cream, 0, 2.57, 0.48, 2.2, 0.18, 1);
  }
  if (id === "NL") {
    flat(o, bark, 0, h + 1.15, -d / 2 - 0.68, 0.17, 0.19, 1.57);
    rod(
      o,
      bark,
      [0, h + 1.16, -d / 2 - 1.33],
      [0, h + 0.32, -d / 2 - 1.33],
      0.05,
    );
    ring(o, ink, 0, h + 0.26, -d / 2 - 1.33, 0.14, 0.034);
    for (let j of [-1, 1])
      flat(a, cream, j * w * 0.4, 1.58, 0.21, 0.16, 3.16, 0.23);
  }
  if (id === "FR") {
    for (let j = 1; j < n; j++) {
      flat(a, ink, 0, j * 3.23 + 0.96, 0.92, w - 0.15, 0.093, 0.13);
      for (let t of [-1, 1])
        for (let k = 0; k < 3; k++) {
          let u = (3 + k * 1.23) * t;
          ring(a, ink, u, j * 3.23 + 0.66, 0.947, 0.244, 0.026);
          flat(a, ink, u, j * 3.23 + 0.67, 0.93, 0.054, 0.57, 0.093);
        }
    }
    for (let j = 1; j < n; j++)
      for (let k = -3; k <= 3; k++)
        ring(a, ink, k * 0.42, j * 3.23 + 0.84, 1, 0.17, 0.025);
  }
  if (b.plant || id === "yards") {
    for (let j = 0; j < 5; j++) {
      flat(a, oak, -u, 0.14 + j * 0.146, 0.87, 2, 0.09, 1.22, "wood");
      flat(a, wood, -u, 0.21 + j * 0.146, 0.87, 1.53, 0.07, 0.98);
    }
    for (let j of [-1, 1])
      flat(a, ink, u + j * 0.36, 2.68, 0.38, 0.082, 5.36, 0.12);
    for (let j = 0; j < 14; j++)
      flat(a, teal, u, 0.28 + j * 0.37, 0.38, 0.8, 0.065, 0.12);
  } else if (
    ["east", "west", "court", "CN", "strand", "commons", "bazaar"].includes(id)
  ) {
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 4; j++) {
        let t = u - 0.54 + j * 0.36;
        flat(
          a,
          i % 2 ? teal : cream,
          t,
          0.76 + 0.31 * i,
          0.41,
          0.33,
          0.289,
          0.46,
        );
        flat(a, bark, t, 0.79 + 0.31 * i, 0.65, 0.18, 0.036, 0.035);
      }
    if (n > 1) drying(a, 0, 4.9, 1.12, i);
  }
}
