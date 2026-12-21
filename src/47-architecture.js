// Each recipe separates skyline, occupied floors and the pedestrian register.
const palettes = {
  CN: [cream, linen],
  US: [0x93bfb7],
  JP: [cream, 0xb5b8ac, 0xecc396],
  FR: [0xffe6bf],
  UK: [0xbf6652, 0xd67b54, 0xb35a43],
  NL: [0xb95538, 0xf2bc6c, 0x4b7f89, 0xbf6950, 0x8ea387],
  SG: [0x9accc2, 0xffc682, cream],
  ES: [0xf2a478, linen, 0xeab366],
  DE: [oak, 0xf6d791, 0x8bb596],
  works: [0x91aeb2, 0xd59260],
  lane: [linen, 0xc3c59d, 0xd68e69, 0x94b8b3, 0xffcf8f],
  mill: [0xbb6850, 0xcb8158],
  court: [0xdbc286, 0xc2b5a0, 0xe99972],
  commons: [mint, linen, cream],
  heights: [cream, 0xb8d8d3],
  bazaar: [rose, 0xffc171, 0x99bfa2, 0xe69460],
  bank: [0x94c5c8, 0x95b2be],
  west: [0xb5c8ba, 0xca7b50],
  villa: [milk, linen],
  east: [0xc6b39e, 0xedb582],
  yards: [0xcc7453, 0x96baba],
  strand: [0x87b6ab, 0xf1a45f, 0xe58669],
  clinic: [cream, mint],
};
function solar(o, x, y, z, w, d) {
  let a = group(o, x, y, z);
  a.rotation.x = 0.24;
  box(a, cream, 0, 0, 0, w, 0.17, d, 0.06);
  flat(a, blue, 0, 0.102, 0, w - 0.17, 0.044, d - 0.17);
  for (let i = 1; i < w; i++)
    flat(a, mint, i - w / 2, 0.14, 0, 0.035, 0.02, d - 0.2);
  for (let j = 1; j < d; j++)
    flat(a, mint, 0, 0.14, j - d / 2, w - 0.2, 0.02, 0.03);
}
function shell(b) {
  let { id, k, w, d, n, num, h, o } = b,
    f = d / 2,
    c = (b.c = b.paint ?? pick(palettes[id])),
    accent = (b.accent = pick([teal, maroon, red, green, blue, wood]));
  let plant = (b.plant = ["mill", "shed", "hall"].includes(k)),
    glass = (b.glass = [
      "glass",
      "tower",
      "library",
      "office",
      "clinic",
    ].includes(k));
  let wall = ["mill", "UK", "NL", "west", "yards"].includes(id)
    ? "brick"
    : ["DE", "US", "JP"].includes(id)
      ? "wood"
      : "plaster";
  if (k === "site") {
    b.empty = group(outside, b.x, 0, b.z);
    let v = b.empty;
    for (let i = -2; i <= 2; i++)
      for (let j of [-7, 7]) flat(v, 0xb69875, i * 7, 2, j, 0.6, 4, 0.6);
    flat(v, oak, 0, 4, 0, 30, 0.35, 16);
    flat(v, teal, 0, 1, 11, 34, 2, 0.2);
    sign(v, "万语街  /  住宅更新工地", 0, 1.2, 11.2, 6, 0.75);
    for (let a of [0, 2, 4, 6, 8, 10, 12, 14]) {
      box(v, yolk, 10, a + 1, 0, 1, 2.04, 1);
      flat(v, ink, 10, a, 0, 1.2, 0.14, 1.2);
    }
    box(v, yolk, 1, 16, 0, 29, 0.65, 1.34);
    rod(v, ink, [-12, 16, 0], [-12, 8, 0], 0.1);
    kiln(v);
  }
  if (terrain(b.x, b.z)) flat(o, 0x9b8069, 0, -0.48, 0, w, 1.08, d, "brick");
  let deck = k === "deck" ? 3.12 : 0;
  box(o, c, 0, (h + deck) / 2, 0, w, h - deck, d, glass ? 0.67 : 0.145, wall);
  if (deck) {
    for (let x = -w / 2 + 0.8; x < w / 2; x += 4)
      for (let t of [-1, 1])
        box(o, cream, x, 1.6, t * (f - 0.8), 0.55, 3.2, 0.55, 0.12);
    box(o, teal, 0, 1.6, 0, w * 0.25, 3.2, d * 0.8);
  }
  box(o, cream, 0, h, 0, w + 0.59, 0.36, d + 0.61, 0.156);
  box(
    o,
    glass ? sea : 0x9d765b,
    0,
    h + 0.22,
    0,
    w + 0.24,
    0.19,
    d + 0.3,
    0.072,
  );
  if (plant) {
    let m = Math.ceil(w / 8),
      l = w / m;
    for (let i = 0; i < m; i++) {
      let x = (i + 0.5) * l - w / 2;
      box(
        o,
        id === "mill" ? rust : sea,
        x,
        h + 1,
        0,
        l + 0.1,
        0.36,
        d + 0.6,
        0.1,
      ).rotation.z = 0.26;
      flat(o, teal, x + l * 0.46, h + 0.74, 0, 0.23, 1.43, d, "glass");
      for (let s of [-1, 1])
        flat(o, cream, x - l / 2, h * 0.5, s * f, 0.34, h, 0.39);
    }
    for (let j of [-1, 1]) {
      let g = group(o, j * w * 0.28, 0, f);
      flat(g, ink, 0, 2.1, 0, 4.6, 4.2, 0.24);
      for (let i = 0; i < 11; i++)
        flat(g, j > 0 ? teal : wood, 0, 0.22 + i * 0.37, 0.19, 4.38, 0.34, 0.1);
      box(g, oak, 0, 4.36, 0.59, 5.4, 0.21, 1.8);
    }
  } else if (["US", "JP", "UK", "DE", "villa"].includes(id)) {
    let l = id === "UK" ? 1.46 : id === "villa" ? 1.8 : 2.21;
    gable(
      o,
      0,
      h + 0.15,
      0,
      w,
      d,
      l,
      c,
      id === "JP" ? ink : id === "UK" ? blue : id === "villa" ? 0xb87359 : rust,
    );
    chimney(o, -w * 0.31, h + l + 0.37, -f * 0.59);
    if (["DE", "US"].includes(id)) {
      let g = group(o, w * 0.22, h + l * 0.67 + 1, 0, -P / 2);
      solar(g, 0, 0, 0, d * 0.66, w * 0.37);
    }
    if (id === "US")
      gable(o, -w * 0.18, h + 0.28, f - 0.83, w * 0.49, 3.14, 1.64, c, blue);
  } else if (id === "NL") {
    gable(o, 0, h, 0, w, d, 2.97, c, rust);
    for (let s of [-1, 1])
      for (let j = 0; j < 4; j++) {
        let width = w * (1 - j * 0.208);
        flat(
          o,
          c,
          0,
          h + 0.47 + 0.83 * j,
          s * (f + 0.47),
          width,
          0.92,
          0.23,
          "brick",
        );
        box(
          o,
          cream,
          0,
          h + 0.92 + 0.83 * j,
          s * (f + 0.47),
          width + 0.27,
          0.18,
          0.43,
        );
      }
  } else if (id === "FR") {
    box(o, blue, 0, h + 1.26, 0, w, 2.45, d, 0.46);
    box(o, ink, 0, h + 2.4, 0, w - 0.69, 0.25, d - 0.63);
    for (let i = -w / 2 + 1.6; i < w / 2 - 1; i += 3.1) {
      box(o, cream, i, h + 1.17, f, 1.49, 1.96, 0.71, 0.21);
      flat(o, teal, i, h + 1.21, f + 0.36, 1.13, 1.57, 0.11, "glass");
      box(o, ink, i, h + 2.1, f, 1.76, 0.25, 1.02);
    }
    for (let j of [-1, 1]) chimney(o, j * w * 0.38, h + 3, -f * 0.64);
  } else {
    box(
      o,
      glass ? sea : linen,
      -w * 0.21,
      h + 0.95,
      -f * 0.31,
      w * 0.34,
      1.73,
      d * 0.46,
      0.32,
    );
    if (glass) {
      for (let j of [-1, 1])
        box(
          o,
          cream,
          j * w * 0.447,
          h * 0.52,
          0,
          w * 0.064,
          h * 1.04,
          d + 0.41,
          0.6,
        );
      if (k === "glass") cyl(o, ink, 0, h + 2.7, 0, 0.46, 6, 0.29);
    } else if (num % 3 === 0 || k === "coop")
      solar(o, w * 0.18, h + 1.12, 1, w * 0.43, d * 0.39);
    else {
      cyl(o, sea, w * 0.3, h + 1, 0, 1.78, 1.52);
      cyl(o, cream, w * 0.3, h + 1.8, 0, 1.93, 0.15);
    }
  }
  for (let side = 0; side < 4; side++) {
    let a = group(o, 0, 0, 0, (side * P) / 2),
      l = side % 2 ? d : w,
      F = (side % 2 ? w : d) / 2;
    let m = Math.max(2, Math.round(l / (glass ? 3.7 : 3.04))),
      stride = l / m;
    for (let j = deck ? 1 : 0; j < n; j++) {
      let y = plant ? 5.61 : j * 3.23 + 1.65;
      if (glass) {
        box(
          a,
          num % 2 ? 0x558799 : 0x497880,
          0,
          y,
          F,
          l - 0.33,
          2.6,
          0.18,
          0.08,
          "glass",
        );
        flat(a, j % 4 ? cream : oak, 0, y - 1.4, F, l + 0.23, 0.26, 0.66);
        if (!j)
          for (let i = 1; i < m; i++)
            flat(a, cream, i * stride - l / 2, h / 2, F + 0.13, 0.18, h, 0.29);
        continue;
      }
      if (j && ["SG", "lane", "east", "FR", "ES", "CN", "US"].includes(id))
        flat(
          a,
          id === "US" ? milk : cream,
          0,
          y - 1.38,
          F,
          l + 0.14,
          0.19,
          0.33,
        );
      if (!side && !j && !plant && l < 11) continue;
      if (!side && !j && !plant && l >= 11) {
        for (let s of [-1, 1])
          for (let i = 4; i < l / 2 - 1; i += 3) {
            flat(a, cream, i * s, 1.52, F, 2.36, 2.42, 0.23);
            flat(a, sea, i * s, 1.51, F + 0.16, 2.12, 2.14, 0.083, "glass");
          }
        continue;
      }
      for (let i = 0; i < m; i++) {
        let x = (i + 0.5) * stride - l / 2,
          W = stride * (plant ? 0.82 : id === "FR" ? 0.49 : 0.59),
          H = id === "FR" ? 2.21 : 1.46+.44*stamp5(num,side);
        let blind = (num * 31 + i * 7 + j * 19 + side * 5) % 11;
        if (!plant && blind < 4) {
          flat(
            a,
            [linen, 0x9fc6ab, 0xcc8165,0x8797b2][blind],
            x,
            y + 0.13,
            F + 0.22,
            W * 0.91,
            H * 0.76,
            0.08,
            "felt",
          );
          for (let t of [-1, 1])
            flat(
              a,
              cream,
              x + t * W * 0.34,
              y + 0.13,
              F + 0.27,
              0.058,
              H * 0.71,
              0.035,
            );
        }
        let bay = id === "UK" && !side ? 0.44 : 0;
        flat(a, cream, x, y, F, W + 0.21, H + 0.27, 0.19 + bay * 2);
        flat(
          a,
          pick([0x416576, 0x629395, 0x417484, 0x588598]),
          x,
          y,
          F + 0.134 + bay,
          W,
          H,
          0.105,
          "glass",
        );
        if(!plant && (!side||side===2) && blind%3!==0){
 flat(a,blind%2?bark:milk,x,y-H*.5-.098,F+.213+bay,W+.38,.123,.41)
 if(blind===6||blind===4)for(let s of [-1,1])flat(a,accent,x+s*W*.49,y,F+.22+bay,.17,H,.09)
 }
 flat(a, cream, x, y, F + 0.207 + bay, 0.084, H, 0.08);
        if ((i + j + num) % 3 === 0 && !plant)
          flat(a, accent, x, y + H * 0.334, F + bay + 0.24, W, 0.35, 0.09);
        if (
          !side &&
          !plant &&
          [
            "SG",
            "CN",
            "ES",
            "FR",
            "east",
            "west",
            "lane",
            "bazaar",
            "court",
            "commons",
            "strand",
            "villa",
          ].includes(id) &&
          (id === "FR" || (i + j + num) % 3)
        ) {
          flat(a, cream, x, y - 1.07, F + 0.39, stride - 0.17, 0.2, 1.14);
          flat(a, accent, x, y - 0.32, F + 0.89, stride - 0.19, 0.12, 0.14);
          for (let t = -2; t <= 2; t++)
            flat(
              a,
              accent,
              x + t * stride * 0.21,
              y - 0.71,
              F + 0.89,
              0.072,
              0.76,
              0.08,
            );
          if ((i + j) % 3 === 0) {
            flat(
              a,
              pick([cream, rose, sea, yolk]),
              x + 0.19,
              y - 0.44,
              F + 1,
              0.84,
              0.87,
              0.1,
              "felt",
            );
          }
        } else if (id === "ES")
          for (let s of [-1, 1])
            flat(a, teal, x + s * W * 0.61, y, F + 0.13, 0.34, H, 0.14, "wood");
      }
    }
  }
  if (w < 11 && !plant && !deck && !glass)
    for (let i of [-1, 1])
      flat(o, teal, i * w * 0.31, 1.5, f, 0.34 * w, 1.7, 0.15, "glass");
  if (k === "clinic") {
    let a = group(o, -w * 0.34, h + 0.6, f + 0.49);
    box(a, teal, 0, 0.28, 0, 3.31, 3.31, 0.32, 0.28);
    for (let j = 0; j < 2; j++)
      box(
        a,
        cream,
        0,
        0.28,
        0.21,
        j ? 0.69 : 2.34,
        j ? 2.34 : 0.69,
        0.16,
        0.067,
      );
  }
  if (k === "school") {
    let a = group(o, 0, h + 0.57, f);
    box(a, red, 0, 0, 0, 3.72, 2.39, 0.51, 0.16);
    cyl(a, cream, 0, 0.26, 0.36, 2.11, 0.19).rotation.x = P / 2;
    rod(a, bark, [0, 0.26, 0.54], [-0.52, 0.72, 0.54], 0.11);
    rod(a, bark, [0, 0.26, 0.54], [0, 1.02, 0.54], 0.084);
  }
  if (b.id === "heights" && num % 2 === 0) {
    for (let t of [-1, 1])
      for (let j = 1; j < n; j += 2)
        box(o, cream, t * w * 0.38, 3.23 * j, f + 0.43, 4.81, 0.39, 1.5, 0.18);
  }
  if (k === "coop" || k === "library") {
    for (let j = 0; j < 7; j++)
      mesh(
        o,
        tuft,
        j % 2 ? leaf : green,
        w * (j / 9 - 0.29),
        h + 0.71,
        -f * 0.72,
        2.94,
        1.39,
        2.01,
        "canopy",
      );
  }
  if (b.title || b.key) {
    box(o, accent, 0, 2.93, f + 0.48, min(w - 0.24, 7), 0.24, 1.48, 0.11);
  }
}
function detail(b) {
  const { id, k, n, w, d, title, num, plant, glass, accent } = b,
    o = b.trim,
    f = k === "deck" ? d * 0.4 : d / 2;
  let a = group(o, 0, 0, f);
  const shop =
    title &&
    ![
      "lane",
      "SG",
      "US",
      "JP",
      "villa",
      "north",
      "east",
      "court",
      "commons",
      "west",
      "strand",
      "studio",
      "CN",
      "guest",
      "floral",
      "music",
    ].includes(b.key);
  entry(a, 0, 0.12, accent, b.key === "lane" ? "16" : String(num + 1));
  if (
    title ||
    { JP: "こもれび", US: "Cedar Lane", floral: "12 号花房" }[b.key] ||
    b.key
  )
    sign(
      a,
      (title ||
        { JP: "こもれび", US: "Cedar Lane", floral: "12 号花房" }[b.key] ||
        b.key) +
        "  " +
        (homes.some((h) => h[1] === b.dx && h[2] === b.dz) ? "◆" : ""),
      0,
      3.39,
      0.77,
      min(6.7, w - 0.45),
      0.81,
      ["#2c6659", "#894339", "#315968", "#996431"][num % 4],
    );
  if (k === "deck") return;
  if (shop && id !== "NL" && id !== "FR")
    canopy(a, 0, 2.87, 0.6, min(6.4, w - 0.59), num % 2 ? red : teal);
  if (id === "FR" || id === "NL") {
    box(
      a,
      id === "NL" ? teal : green,
      0,
      2.73,
      0.67,
      min(w - 0.28, 6.8),
      0.15,
      1.37,
      0.06,
    ).rotation.x = 0.17;
    flat(a, cream, 0, 2.54, 1.32, min(w - 0.28, 6.8), 0.091, 0.12);
  }
  if (
    !title &&
    !shop &&
    !plant &&
    !glass &&
    !b.key &&
    id !== "US" &&
    id !== "villa"
  )
    gable(a, 0, 2.69, 0.68, 2.09, 1, 0.66, cream, accent);
  for (let t of [-1, 1]) {
    planter(a, t * 1.69, 0.07, 0.67, 0.55 + rand() * 0.37);
    if (!plant && w > 5.1) {
      let x = t * w * 0.32;
      windowSet(
        a,
        x,
        1.56,
        0.14,
        min(3.5, w * 0.33),
        1.76,
        accent,
        shop ? 2 : 3,
      );
      if (id === "JP" || id === "DE")
        for (let j = 0; j < 6; j++)
          flat(
            a,
            wood,
            x - 0.64 + j * 0.25,
            1.53,
            0.38,
            0.069,
            1.91,
            0.09,
            "wood",
          );
      if (shop) {
        box(a, oak, x, 0.49, 0.51, 1.94, 0.75, 0.71, 0.053, "wood");
        for (let i = -3; i <= 3; i++)
          for (let j = 0; j < 2; j++)
            ball(
              a,
              pick([rose, red, yolk, leaf, linen]),
              x + i * 0.241,
              0.99 + j * 0.141,
              0.72 - j * 0.208,
              0.267,
              0.243,
              0.269,
            );
      } else if (id === "UK" || id === "NL") flowersBox(a, x, 3.94, 0.81, 1.64);
    }
    if (!plant && !glass) {
      flat(a, cream, t * (w * 0.5 - 0.22), b.h / 2, 0.21, 0.109, b.h, 0.137);
      for (let j = 1; j < min(4, n); j++) {
        if ((j + t + num) % 2 === 0)
          flowersBox(a, t * w * 0.26, j * 3.23 + 0.89, 1, 1.56);
        else if (id === "lane" || id === "CN") {
          box(
            a,
            cream,
            t * w * 0.35,
            j * 3.23 + 0.5,
            0.42,
            0.87,
            0.64,
            0.53,
            0.077,
          );
          cyl(
            a,
            ink,
            t * w * 0.35,
            j * 3.23 + 0.5,
            0.701,
            0.47,
            0.071,
          ).rotation.x = P / 2;
        }
      }
    }
  }
  if (id === "US" || id === "villa") {
    box(a, oak, 0, 0.12, 1.22, w * 0.72, 0.28, 2.65, 0.092, "wood");
    for (let t of [-1, 1]) cyl(a, cream, t * w * 0.3, 1.51, 2.2, 0.21, 2.96);
    box(a, sea, 0, 2.97, 1.22, w * 0.73, 0.26, 2.75, 0.11);
  }
}
