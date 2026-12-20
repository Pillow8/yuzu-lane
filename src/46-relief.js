// Metres in Three coordinates. Keep the water and the Quay datum fixed.
function grade(v, start, end) {
  return clamp((v - start) / (end - start), 0, 1);
}
function terrain(x, z) {
  const west = grade(-x, 74, 93);
  return (
    2.28 * grade(-z, 72, 91) +
    west * (1.26 * grade(-z, 36, 44) + 3.12 * grade(-z, 143, 161)) +
    1.78 * grade(z, 130, 148) +
    0.72 *
      max(0, 1 - abs(x - 82) / 12) *
      grade(z, 20, 35) *
      grade(62 - z, 0, 15)
  );
}
function bank(x, s) {
  const gap = min(abs(abs(x) - 82), abs(x + 10), abs(x - (s === 1 ? 42 : 19)));
  return (
    grade(gap, 7, 19) * (2.5 + 1.9 * sin(x * 0.078 + s) + 0.57 * sin(x * 0.29))
  );
}
function pierY(x) {
  return 4.2 * grade(12 - abs(x), 0, 6.5);
}
function groundY(x, z) {
  return (
    terrain(x, z) +
    (abs(z - 83) < 15 && abs(abs(x) - 82) < 6
      ? 0.49 * cos(((z - 83) * P) / 30)
      : 0)
  );
}
function footY(x, z) {
  if (typeof state !== "undefined" && state?.inAqua) return 0;
  if (typeof state !== "undefined" && state?.inPark && typeof oasisFootY === "function")
    return oasisFootY(x, z);
  return (
    groundY(x, z) +
    (state.upper && abs(z + 148) < 2.12 ? pierY(x) : 0) +
    (typeof parkDeckY === "function" ? parkDeckY(x, z) : 0)
  );
}
// Subdivide horizontal ribbons at grade breaks; rigid furniture remains plumb.
function drape(p) {
  p.updateWorldMatrix(true, true);
  for (let o of [...p.children]) {
    if (o.userData.absolute) continue;
    let { x, z } = o.position;
    if (o.userData.street) {
      drape(o);
      continue;
    }
    let loc = o.getWorldPosition(new V()),
      h = terrain(loc.x, loc.z);
    if (
      o.isMesh &&
      o.scale.y < 0.13 &&
      o.position.y < 0.3 &&
      (o.scale.x > 1 || o.scale.z > 1) &&
      o.material.userData.style
    ) {
      let w = o.scale.x,
        d = o.scale.z,
        high = o.position.y + o.scale.y / 2;
      let a = o.localToWorld(new V(-0.5, 0, -0.5)),
        b = o.localToWorld(new V(0.5, 0, 0.5));
      if (
        min(a.z, b.z) < -34 ||
        max(a.z, b.z) > 129 ||
        (max(a.x, b.x) > 69 && min(a.x, b.x) < 95)
      ) {
        // Split exactly where the piecewise linear landscape changes slope.
        function cuts(l, r, lines) {
          return [
            0,
            ...lines
              .map((t) => (t - l) / (r - l))
              .filter((t) => t > 0 && t < 1)
              .sort((a, b) => a - b),
            1,
          ];
        }
        const xc = cuts(a.x, b.x, [
            -93,
            -74,
            70,
            82,
            94,
            ...(p.userData.avenue
              ? Array.from({ length: 96 }, (_, i) => i * 4 - 191)
              : []),
          ]),
          zc = cuts(
            a.z,
            b.z,
            [-161, -143, -91, -72, -44, -36, 20, 35, 47, 62, 130, 148],
          );
        const swap = abs(o.matrixWorld.elements[0]) < 0.01,
          U = swap ? zc : xc,
          W = swap ? xc : zc;
        let g = new T.PlaneGeometry(1, 1, U.length - 1, W.length - 1).rotateX(
            -P / 2,
          ),
          v = g.attributes.position;
        for (let i = 0; i < v.count; i++) {
          v.setXYZ(
            i,
            U[i % U.length] - 0.5,
            0,
            W[Math.floor(i / U.length)] - 0.5,
          );
          let pt = new V()
            .fromBufferAttribute(v, i)
            .applyMatrix4(o.matrixWorld);
          if (p.userData.avenue) {
            let dz = sinuous(pt.x, p.userData.avenue);
            v.setZ(i, v.getZ(i) + dz / d);
            pt.z += dz;
          }
          v.setY(i, terrain(pt.x, pt.z));
        }
        g.computeVertexNormals();
        o.scale.y = 1;
        o.position.y = high;
        o.geometry = g;
        continue;
      }
    }
    o.position.y += h;
  }
}
function sinuous(x, z) {
  return (z === 140 ? 1.86 : 1.48) * sin(x * 0.078) * sin((x * P) / 82) ** 2;
}
function landform(p) {
  for (let [z, d] of [
    [-62, 260],
    [133, 70],
  ])
    flat(p, 0xe7cfa9, 0, -0.03, z, 384, 0.078, d, "paving");
  flat(p, 0x40979d, 0, -0.68, 83, 3900, 0.58, 3900, "water");
  // Irregular spits, tidal steps, reed beds and landing gaps.
  for (let s of [-1, 1])
    for (let x = -192; x < 192; x++) {
      let y = s > 0 ? 98 : 68,
        l = bank(x + 0.5, s),
        z = y - s * l;
      flat(
        p,
        0xb79e80,
        x + 0.5,
        -0.42,
        y - s * (l / 2 - 0.08),
        1.04,
        0.87,
        l + 0.44,
        "brick",
      );
      if (l > 1.1) {
        flat(
          p,
          0x91ad66,
          x + 0.5,
          0.034,
          z + s * l * 0.5,
          1.04,
          0.027,
          l,
          "grass",
        );
        if (rand() < 0.55)
          mesh(
            p,
            tuft,
            pick([leaf, green, 0xaeba57]),
            x,
            0.12,
            z,
            1.7,
            0.53 + rand(),
            1.38,
            "canopy",
          );
        if (rand() < 0.38)
          mesh(p, seedGeo, 0xc7b594, x, -0.36, z - s * 0.75, 1.3, 0.63, 1.5);
      } else if (x % 5 === 0) cyl(p, bark, x, 0.02, y, 0.32, 0.88);
    }
}
// Intertidal headlands continue past the old rectangular plot limits.
function shore() {
  let p = group(outside);
  for (let s of [-1, 1])
    for (let q of [-1, 1]) {
      let g = new T.PlaneGeometry(334, 336, 94, 88).rotateX(-P / 2),
        v = g.attributes.position;
      for (let i = 0; i < v.count; i++) {
        let x = v.getX(i) + q * 167,
          z = v.getZ(i) + (s > 0 ? 266 : -100);
        let r = max(abs(x) - 192, z - 168, -192 - z);
        let t =
          0.8 * sin(x * 0.063 + z * 0.046) +
          0.53 * cos(z * 0.147 - x * 0.07) +
          0.29 * sin(x * 0.21 - z * 0.13);
        let edge = r - 30 - 15 * t - 14 * sin(z * 0.04);
        let h = terrain(x, z) - 0.19;
        if (r < 0) h -= 0.041;
        else
          h +=
            grade(r, 1, 21) *
              (2.2 +
                2.5 * t +
                max(0, -z - 137) * 0.11 +
                max(0, x - 195) * 0.08) -
            max(0, edge) * 0.74;
        v.setXYZ(i, x, h, z);
      }
      g.computeVertexNormals();
      mesh(p, g, 0x98b56a, 0, 0, 0, 1, 1, 1, "grass");
    }
  for (let i = 0; i < 2500; i++) {
    let x = jitter(233),
      z = jitter(220) - 11,
      r = max(abs(x) - 192, z - 168, -192 - z);
    if (
      r < 3 ||
      r > 30 ||
      abs(z - 83) < 21 ||
      abs(abs(x) - 82) < 7 ||
      min(abs(z), abs(z + 82), abs(z - 140), abs(z - 42)) < 7
    )
      continue;
    let h = terrain(x, z),
      k = rand() * 6;
    mesh(
      p,
      tuft,
      pick([0x70985e, 0x94b764, 0x629169, 0xb5c672]),
      x,
      h - 0.8,
      z,
      7 + k,
      7 + rand() * 14,
      6 + k,
      "canopy",
    );
  }
  kiln(p);
}
function skyStreet() {
  let p = group(outside, 0, terrain(0, -148), -148);
  for (let s of [-1, 1]) {
    for (let i = 0; i < 24; i++) {
      let u = 12 - ((i + 0.5) * 6.5) / 24,
        y = (i + 1) * 0.175;
      flat(
        p,
        i % 3 ? 0xd0b394 : linen,
        u * s,
        y / 2,
        0,
        0.276,
        y,
        3.82,
        "paving",
      );
      for (let e of [-1, 1])
        flat(p, cream, u * s, y + 0.13, e * 1.9, 0.28, 0.32, 0.2);
    }
    for (let e of [-1, 1]) {
      rod(p, teal, [12 * s, 1, e * 1.86], [5.5 * s, 5.2, e * 1.86], 0.11);
      for (let x of [6, 8, 10, 11.9])
        cyl(p, teal, x * s, pierY(x) + 0.52, e * 1.86, 0.09, 1.09);
      flat(p, oak, 4.89 * s, 2, e * 1.44, 0.46, 4, 0.53, "wood");
    }
    // lift alcove, facing the bridge
    let t = group(p, s * 6, 0, -3.12);
    box(t, teal, 0, 2.72, 0, 2.34, 5.44, 2.34, 0.22);
    for (let y of [0, 4.2]) {
      box(t, teal, 0, 5.75, 0, 2.34, 1, 2.34);
      flat(t, sea, 0, y + 1.04, 1.18, 1.57, 2, 0.12, "glass");
      cyl(t, cream, 0, y + 1.04, 1.26, 0.055, 2);
    }
    box(t, cream, 0, 6.34, 0, 2.59, 0.24, 2.6);
    block(6 * s, -151.12, 2.35, 2.32);
    action(4 * s, -151, "乘升降梯上晒台", () => changeLevel(true, s), 1.73);
    block(8.8 * s, -148, 6.45, 3.77);
  }
  box(p, cream, 0, 4.01, 0, 11.16, 0.4, 4, 0.09);
  for (let e of [-1, 1]) {
    for (let j = -5; j <= 5; j++) cyl(p, teal, j, 4.7, 1.86 * e, 0.089, 1);
    box(p, teal, 0, 5.19, e * 1.86, 11, 0.122, 0.15);
    for (let j = -4; j <= 4; j += 2) planter(p, j, 4.2, 1.51 * e, 1.16);
  }
  for (let i of [-3.4, 3.4]) cyl(p, wood, i, 5.73, -1.71, 0.12, 3.2);
  rod(p, bark, [-3.4, 7.25, -1.71], [3.4, 7.25, -1.71], 0.04);
  for (let i = -3; i <= 3; i++)
    flat(
      p,
      [teal, blue, linen, mint][(i + 4) % 4],
      i,
      6.66,
      -1.71,
      0.86,
      1.14,
      0.055,
      "felt",
    );
  kiln(p);
  sunwalk = p;
}
let sunwalk;
function changeLevel(up, s) {
  invalidateCamera();
  auto = false;
  state.upper = up;
  locate(s * 4, up ? -148 : -151);
  tell(up ? "晒蓝廊 · 沿东西两端下阶" : "回到松庭北街");
  save();
}
function climb(x, z, r) {
  if (state.inRoom || state.layer || ride || auto) return false;
  if (state.upper) return abs(z + 148) < 1.69 && abs(x) < 12.6;
  return (
    abs(z + 148) < 1.6 &&
    abs(x) > 11.45 &&
    abs(x) < 12.6 &&
    abs(state.x) >= 11.45
  );
}
