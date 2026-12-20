let onboard = false;
function fitout(o, w, c, boat) {
  // Real open window bays. The central gangway stays clear.
  flat(o, 0xa7835d, 0, 0.67, 0, w - 0.16, 0.14, 2.28, "wood");
  for (let s of [-1, 1]) {
    box(o, cream, 0, 2.73, 1.16 * s, w - 0.21, 0.36, 0.125);
    box(o, c, 0, 1, 1.16 * s, w, 0.72, 0.126);
    rod(o, oak, [-w * 0.41, 2.61, 0.53 * s], [w * 0.41, 2.61, 0.53 * s], 0.067);
    for (let i = -Math.floor(w / 2) + 1; i <= Math.floor(w / 2) - 1; i++) {
      if (!i) continue;
      flat(o, cream, i, 1.97, 1.17 * s, 0.109, 1.55, 0.144);
      ring(o, yolk, i, 2.43, s * 0.53, 0.112, 0.024);
      if (abs(i) < 2 || abs(i) > w / 2 - 0.65) continue;
      box(o, c, i, 1.04, s * 0.84, 0.95, 0.26, 0.6, 0.086);
      box(o, 0x326575, i, 1.42, s * 1.07, 0.95, 0.92, 0.16, 0.082);
      if ((i + s * 3) % 3 === 1 || (i === -2 && s === 1)) {
        let a = citizen(o, (i + 11) % 10);
        at(a, i, 0.73, s * 0.82);
        a.rotation.y = s > 0 ? P : 0;
        a.scale.setScalar(0.91);
        a.act(2, 0, 0.02, "sit");
      }
    }
    for (let i of [-1, 1]) cyl(o, yolk, i * 1.31, 1.66, 0.57 * s, 0.068, 1.92);
    flat(o, cream, (w / 2 - 0.12) * s, 1.76, 0, 0.15, 2.12, 2.31);
  }
  flat(o, linen, 0, 2.76, 0, w - 0.18, 0.12, 2.19);
  for (let j of [-1, 1]) flat(o, milk, 0, 2.68, 0.52 * j, w * 0.81, 0.05, 0.21);
}
