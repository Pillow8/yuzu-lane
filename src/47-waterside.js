const swifts = [];
function flyway() {
  for (let j = 0; j < 7; j++) {
    let p = group(outside),
      w = [];
    mesh(p, seedGeo, milk, 0, 0, 0, 0.25, 0.21, 0.61);
    for (let s of [-1, 1]) {
      let a = group(p);
      w.push(a);
      mesh(a, blade, cream, s * 0.31, 0, 0, 0.79, 0.09, 0.33);
      mesh(a, blade, ink, s * 0.67, 0, 0.04, 0.32, 0.068, 0.26);
    }
    swifts.push({ p, w });
  }
  for (let s of [-1, 1])
    for (let j = 0; j < 9; j++) {
      let x = -176 + 43 * j + 8 * s;
      if (
        abs(x - 19) < 10 ||
        abs(x - 42) < 10 ||
        abs(abs(x) - 82) < 8 ||
        abs(x + 10) < 6
      )
        continue;
      let p = group(outside, x, 0.03, 83 + s * 12.8);
      for (let t of [-1, 1]) cyl(p, bark, t * 1.84, -0.75, 0, 0.26, 2.06);
      for (let k = 0; k < 13; k++)
        flat(p, wood, (k - 6) * 0.326, 0, 0, 0.305, 0.13, 1.63, "wood");
      for (let i = 0; i < 7; i++)
        ring(p, oak, 1.14, 0.11 + i * 0.049, 0, 0.39, 0.036, true);
      ring(p, red, -1, 0.49, 0, 0.44, 0.085);
      rod(p, linen, [-1.84, 0.28, 0], [1.84, 0.28, 0], 0.047);
      kiln(p);
    }
}
function swoop() {
  for (let [j, { p, w }] of swifts.entries()) {
    let t = elapsed * 0.18 + j * 3.15;
    p.position.set(
      119 * sin(t * 0.32) + j,
      6 + sin(t) + j * 0.47,
      82 + 7 * cos(t * 0.64) + j * 0.72,
    );
    p.rotation.y = 1.57 + 2.93 * grade(-cos(t * 0.32), -0.1, 0.1);
    w[0].rotation.z = 0.36 * sin(t * 21);
    w[1].rotation.z = -w[0].rotation.z;
  }
}
